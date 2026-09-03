"""
Historical linguistics: sound-change application and the comparative method.

Two tasks dominate an undergraduate historical course, and both are checkable:

  * **sound change** - given a proto-form and an ordered list of changes, does the
    attested reflex come out? This is the phonology engine with a different name,
    so relative chronology is checked the same way rule ordering is;
  * **the comparative method** - given cognate sets across daughter languages,
    extract the sound correspondences, see which are regular, and check whether a
    proposed reconstruction accounts for them. Exceptions are reported rather than
    smoothed over, because in real work the exceptions are the interesting part.

Cognates are aligned by feature distance rather than by position, so a set with a
lost or inserted segment still lines up.
"""

from __future__ import annotations

from collections import defaultdict
from dataclasses import dataclass, field

from .features import (
    FEATURES, Segment, UnknownSegment, describe, extra_symbols, parse_segment,
    parse_string,
)
from .phonology import Rule, derive, parse_rules

GAP = "-"


# --------------------------------------------------------------------------
# Alignment
# --------------------------------------------------------------------------

def segment_distance(a: Segment | None, b: Segment | None) -> float:
    """Feature-counting distance; a gap costs a fixed amount."""
    if a is None or b is None:
        return 4.0
    if str(a) == str(b):
        return 0.0
    return sum(1 for f in FEATURES
               if a.features.get(f, 0) != b.features.get(f, 0)) / 4.0


def align(a: list[Segment], b: list[Segment]) -> list[tuple]:
    """Needleman-Wunsch alignment weighted by featural similarity."""
    n, m = len(a), len(b)
    gap = 1.0
    score = [[0.0] * (m + 1) for _ in range(n + 1)]
    back = [[""] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        score[i][0] = i * gap
        back[i][0] = "up"
    for j in range(1, m + 1):
        score[0][j] = j * gap
        back[0][j] = "left"
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            options = [
                (score[i - 1][j - 1] + segment_distance(a[i - 1], b[j - 1]), "diag"),
                (score[i - 1][j] + gap, "up"),
                (score[i][j - 1] + gap, "left"),
            ]
            score[i][j], back[i][j] = min(options)
    out: list[tuple] = []
    i, j = n, m
    while i > 0 or j > 0:
        move = back[i][j] or ("up" if j == 0 else "left")
        if move == "diag":
            out.append((a[i - 1], b[j - 1]))
            i, j = i - 1, j - 1
        elif move == "up":
            out.append((a[i - 1], None))
            i -= 1
        else:
            out.append((None, b[j - 1]))
            j -= 1
    return list(reversed(out))


def align_many(forms: list[list[Segment]],
               anchor: list[Segment] | None = None) -> list[tuple]:
    """Align several forms against a common anchor.

    The anchor is the proto-form when one is known, and otherwise the longest
    reflex. Segments that do not align to an anchor position are dropped, so this
    is a first pass rather than a substitute for the learner's own alignment.
    """
    if not forms:
        return []
    if anchor is None:
        anchor = max(forms, key=len)
    columns: list[list] = [[] for _ in range(len(anchor))]
    extras: list[tuple[int, list]] = []
    for form in forms:
        pairs = align(anchor, form)
        col = 0
        for left, right in pairs:
            if left is None:
                extras.append((col, right))
                continue
            columns[col].append(right)
            col += 1
    return [tuple(c) for c in columns]


# --------------------------------------------------------------------------
# Sound change
# --------------------------------------------------------------------------

@dataclass
class ReflexResult:
    gloss: str
    proto: str
    predicted: str
    attested: str
    ok: bool
    derivation: object = None


@dataclass
class SoundChangeReport:
    language: str
    results: list[ReflexResult]
    unfired: list[str]

    @property
    def regular(self) -> int:
        return sum(1 for r in self.results if r.ok)

    @property
    def ok(self) -> bool:
        return self.regular == len(self.results)

    def summary(self) -> str:
        head = (f"{'PASS  ' if self.ok else 'FAIL  '}{self.language}: "
                f"{self.regular}/{len(self.results)} reflexes predicted")
        lines = [head]
        for r in self.results:
            if r.ok:
                continue
            lines.append(f"    {r.gloss}: *{r.proto} predicts [{r.predicted}], "
                         f"attested [{r.attested}]")
        if self.unfired:
            lines.append("    changes that never applied: "
                         + ", ".join(self.unfired))
        return "\n".join(lines)


def check_sound_changes(changes: list[str] | str, cognates: list[dict],
                        language: str, convention: str = "hayes",
                        symbols: dict | None = None) -> SoundChangeReport:
    """Apply an ordered list of sound changes to proto-forms and compare.

    ``cognates`` items look like
    ``{"gloss": "two", "proto": "*dwo", "reflexes": {"Latin": "duo"}}``.
    """
    with extra_symbols(symbols):
        rules = parse_rules(changes, convention=convention)
        results, fired = [], set()
        for entry in cognates:
            attested = entry.get("reflexes", {}).get(language)
            if attested is None:
                continue
            proto = str(entry["proto"]).lstrip("*")
            d = derive(proto, rules, convention)
            for _, _, hits in d.steps:
                for hit in hits:
                    fired.add(hit.rule)
            results.append(ReflexResult(
                gloss=entry.get("gloss", ""), proto=proto,
                predicted=d.surface, attested=attested,
                ok=d.surface == attested, derivation=d))
        unfired = [r.name for r in rules if r.name not in fired]
    return SoundChangeReport(language, results, unfired)


# --------------------------------------------------------------------------
# The comparative method
# --------------------------------------------------------------------------

@dataclass
class Correspondence:
    """One sound correspondence across languages, and the sets supporting it."""
    pattern: tuple[str, ...]
    languages: tuple[str, ...]
    support: list[str] = field(default_factory=list)
    reconstruction: str | None = None

    def __str__(self) -> str:
        cells = " : ".join(self.pattern)
        proto = f"  <  *{self.reconstruction}" if self.reconstruction else ""
        return f"{cells}{proto}   ({len(self.support)} set(s))"


def correspondences(cognates: list[dict], languages: list[str],
                    convention: str = "hayes") -> list[Correspondence]:
    """Extract sound correspondence sets from cognates.

    Alignment is automatic and therefore approximate: deciding which segments
    correspond is part of the analysis, not a preliminary to it. For real work
    give each cognate set an explicit ``aligned`` list, e.g.::

        {"gloss": "two", "aligned": [["d", "d", "d"], ["u", "u", "v"]]}

    and this function will use it verbatim.
    """
    table: dict[tuple, Correspondence] = {}
    for entry in cognates:
        reflexes = entry.get("reflexes", {})
        if entry.get("aligned"):
            columns = [tuple(col) for col in entry["aligned"]]
        else:
            if not all(l in reflexes for l in languages):
                continue
            forms = [parse_string(reflexes[l], convention) for l in languages]
            anchor = parse_string(str(entry["proto"]).lstrip("*"), convention) \
                if entry.get("proto") else None
            columns = align_many(forms, anchor)
        for column in columns:
            pattern = tuple(str(c) if c is not None else GAP for c in column)
            if len(pattern) != len(languages):
                continue
            key = pattern
            corr = table.setdefault(
                key, Correspondence(pattern, tuple(languages)))
            gloss = entry.get("gloss", "")
            if gloss not in corr.support:
                corr.support.append(gloss)
    return sorted(table.values(), key=lambda c: -len(c.support))


@dataclass
class ReconstructionReport:
    correspondences: list[Correspondence]
    unexplained: list[Correspondence]
    conflicts: list[str]
    languages: list[str]

    @property
    def ok(self) -> bool:
        return not self.unexplained and not self.conflicts

    def summary(self, min_support: int = 1) -> str:
        lines = [("PASS  " if self.ok else "FAIL  ")
                 + f"{len(self.correspondences)} correspondence set(s) over "
                 + ", ".join(self.languages)]
        lines.append("")
        for corr in self.correspondences:
            if len(corr.support) < min_support:
                continue
            lines.append("    " + str(corr))
        if self.unexplained:
            lines.append("")
            lines.append("  No proto-segment proposed for:")
            for corr in self.unexplained:
                lines.append(f"    {' : '.join(corr.pattern)} "
                             f"(seen in {', '.join(corr.support[:4])})")
        if self.conflicts:
            lines.append("")
            lines.append("  Conflicts:")
            for c in self.conflicts:
                lines.append("    " + c)
        return "\n".join(lines)


def check_reconstruction(cognates: list[dict], languages: list[str],
                         proposal: dict[str, str],
                         convention: str = "hayes") -> ReconstructionReport:
    """Check a proposed set of proto-phonemes against the correspondences.

    ``proposal`` maps a correspondence written as ``"d : t : t"`` to the proto
    segment reconstructed for it, e.g. ``{"d : t : t": "d"}``.
    """
    found = correspondences(cognates, languages, convention)
    normalised = {tuple(k.replace(" ", "").split(":")): v
                  for k, v in proposal.items()}
    unexplained, conflicts = [], []
    by_proto: dict[str, list[tuple]] = defaultdict(list)

    for corr in found:
        key = tuple(corr.pattern)
        if key in normalised:
            corr.reconstruction = normalised[key]
            by_proto[corr.reconstruction].append(key)
        else:
            unexplained.append(corr)

    for proto, keys in by_proto.items():
        if len(keys) > 1:
            rendered = "; ".join(" : ".join(k) for k in keys)
            conflicts.append(
                f"*{proto} is reconstructed for {len(keys)} different "
                f"correspondences ({rendered}) — either they are conditioned "
                f"variants, in which case state the conditioning environment, "
                f"or they reflect different proto-phonemes")
    return ReconstructionReport(found, unexplained, conflicts, languages)
