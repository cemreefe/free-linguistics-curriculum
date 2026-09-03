"""
Ordered phonological rules: parsing, application, and analysis checking.

Rule notation is the usual SPE shape::

    A -> B / C _ D

where A and B may be segments, feature bundles, or the null sign, and the context
may contain segments, bundles, shorthand classes, boundaries, alternatives and
quantifiers. Some rules a learner can write today::

    [-son] -> [-voice] / _ #                 final devoicing
    n -> [+labial] / _ [+labial]             nasal place assimilation
    V -> [+long] / _ [+voice] #              pre-voiced lengthening
    0 -> i / # _ s C                         prothesis
    V -> 0 / _ C V                           syncope
    C -> [alpha voice] / _ [alpha voice]     voicing agreement (alpha notation)
    t -> tap / V _ V                         flapping

The checker does four things with a learner's rule set, in increasing order of
usefulness:

1. derives every underlying form and compares against the attested surface form;
2. reports rules that never fire (an unmotivated rule is usually a wrong one);
3. reports rules that can be deleted with no loss (a redundant rule); and
4. reports which orderings are *crucial* - the single question a phonology problem
   set is usually really asking, and the one a learner cannot otherwise check.
"""

from __future__ import annotations

import itertools
import re
from dataclasses import dataclass, field

from .features import (
    Segment, UnknownSegment, canonical_feature, describe, extra_symbols,
    feature_diff, format_bundle, nearest_symbol, parse_bundle, parse_segment,
    parse_string,
)

# --------------------------------------------------------------------------
# Matchers
# --------------------------------------------------------------------------

BOUNDARY = "#"

#: Single-letter shorthand available in rules. An exercise may extend or override.
SHORTHAND: dict[str, dict[str, int]] = {
    "C": {"consonantal": 1},
    "V": {"syllabic": 1},
    "N": {"nasal": 1, "consonantal": 1},
    "O": {"sonorant": -1},          # obstruent
    "S": {"sonorant": 1},           # sonorant
    "L": {"approximant": 1, "consonantal": 1},   # liquid
    "G": {"consonantal": -1, "syllabic": -1},    # glide
}

NULL_TOKENS = {"0", "∅", "Ø", "null"}

#: Named bundles of features that spread together. Writing `[alpha place]` in an
#: environment binds every place feature of the trigger, and `[alpha place]` in
#: the change copies them all — which is how place assimilation is one rule and
#: not one rule per place of articulation.
FEATURE_GROUPS: dict[str, list[str]] = {
    "place": ["labial", "labiodental", "round", "coronal", "anterior",
              "distributed", "dorsal", "high", "low", "front", "back",
              "pharyngeal"],
    "laryngeal": ["voice", "spread_gl", "constr_gl"],
    "manner": ["continuant", "nasal", "lateral", "delayed_release", "strident",
               "tap", "trill"],
}
_ALPHA_NAMES = ("alpha", "beta", "gamma", "α", "β", "γ")


class RuleSyntaxError(ValueError):
    pass


@dataclass
class Matcher:
    """One element of a rule's target or context."""
    kind: str                       # "segment" | "features" | "boundary" | "any"
    symbol: str | None = None
    spec: dict[str, int] = field(default_factory=dict)
    alphas: dict[str, tuple[str, int]] = field(default_factory=dict)
    quantifier: str = "1"           # "1" | "?" | "*" | "+"
    alternatives: list["Matcher"] = field(default_factory=list)
    negated: bool = False

    def matches(self, seg: Segment | str, bindings: dict[str, int]) -> bool:
        ok = self._matches_positive(seg, bindings)
        return (not ok) if self.negated else ok

    def _matches_positive(self, seg: Segment | str, bindings: dict[str, int]) -> bool:
        if self.alternatives:
            return any(m.matches(seg, bindings) for m in self.alternatives)
        if self.kind == "boundary":
            return seg == BOUNDARY
        if seg == BOUNDARY:
            return False
        if self.kind == "any":
            return True
        if self.kind == "segment":
            return str(seg) == self.symbol
        for feat, (var, polarity) in self.alphas.items():
            if feat in FEATURE_GROUPS:
                observed = {f: seg.features.get(f, 0) for f in FEATURE_GROUPS[feat]}
                slot = f"{var}:{feat}"
                if slot in bindings:
                    if bindings[slot] != observed:
                        return False
                else:
                    bindings[slot] = observed
                continue
            value = seg.features.get(feat, 0)
            if var in bindings:
                if bindings[var] * polarity != value:
                    return False
            elif value == 0:
                return False
            else:
                bindings[var] = value * polarity
        return seg.matches(self.spec)

    def __str__(self) -> str:
        if self.alternatives:
            body = "{" + ",".join(str(m) for m in self.alternatives) + "}"
        elif self.kind == "boundary":
            body = "#"
        elif self.kind == "any":
            body = "X"
        elif self.kind == "segment":
            body = self.symbol or "?"
        else:
            parts = dict(self.spec)
            text = format_bundle(parts) if parts else "[]"
            if self.alphas:
                extra = ", ".join(
                    f"{'-' if p < 0 else ''}{v}{f}"
                    for f, (v, p) in self.alphas.items())
                text = text[:-1] + (", " if parts else "") + extra + "]"
            body = text
        if self.negated:
            body = "~" + body
        return body + ("" if self.quantifier == "1" else self.quantifier)


# --------------------------------------------------------------------------
# Parsing
# --------------------------------------------------------------------------

_BUNDLE_RE = re.compile(r"\[[^\]]*\]")


def _split_top(text: str, sep: str) -> list[str]:
    """Split on ``sep`` at bracket depth zero."""
    out, depth, buf = [], 0, ""
    for ch in text:
        if ch in "[{(":
            depth += 1
        elif ch in "]})":
            depth -= 1
        if ch == sep and depth == 0:
            out.append(buf)
            buf = ""
        else:
            buf += ch
    out.append(buf)
    return out


_BUNDLE_ITEM_RE = re.compile(
    r"(?:[+\-\u2212]?(?:alpha|beta|gamma|[\u03b1\u03b2\u03b3])|[+\-\u2212 0])"
    r"\s*[A-Za-z_][A-Za-z_]*")


def _parse_alphas(inner: str) -> tuple[dict[str, int], dict[str, tuple[str, int]]]:
    """Separate ordinary +/- specs from alpha-variable specs inside a bundle.

    Accepts comma- or space-separated items, and both "alpha voice" and "avoice".
    """
    spec: dict[str, int] = {}
    alphas: dict[str, str] = {}
    tokens = _BUNDLE_ITEM_RE.findall(inner)
    for tok in tokens:
        m = re.match(r"^([+\-\u2212]?)(alpha|beta|gamma|[\u03b1\u03b2\u03b3])\s*(.+)$", tok)
        if m:
            polarity = -1 if m.group(1) in ("-", "\u2212") else 1
            name = m.group(3).strip().lower()
            key = name if name in FEATURE_GROUPS else canonical_feature(name)
            alphas[key] = (m.group(2), polarity)
            continue
        m = re.match(r"^([+\-\u2212 0])\s*(.+)$", tok)
        if not m:
            raise RuleSyntaxError(f"cannot read {tok!r} inside a feature bundle")
        value = 1 if m.group(1) == "+" else (0 if m.group(1) == "0" else -1)
        spec[canonical_feature(m.group(2))] = value
    if not tokens and inner.strip():
        raise RuleSyntaxError(f"cannot read feature bundle [{inner}]")
    return spec, alphas


def parse_matcher(token: str, shorthand: dict[str, dict[str, int]] | None = None,
                  convention: str = "hayes") -> Matcher:
    shorthand = shorthand or SHORTHAND
    token = token.strip()
    if not token:
        raise RuleSyntaxError("empty element in rule")

    quant = "1"
    if token[-1] in "?*+" and len(token) > 1:
        quant, token = token[-1], token[:-1].strip()

    negated = False
    if token.startswith("~") or token.startswith("!"):
        negated, token = True, token[1:].strip()

    if token.startswith("(") and token.endswith(")"):
        inner = parse_matcher(token[1:-1], shorthand, convention)
        inner.quantifier = "?" if quant == "1" else quant
        inner.negated = negated
        return inner

    if token.startswith("{") and token.endswith("}"):
        alts = [parse_matcher(t, shorthand, convention)
                for t in _split_top(token[1:-1], ",")]
        return Matcher("alt", alternatives=alts, quantifier=quant, negated=negated)

    if token == BOUNDARY:
        return Matcher("boundary", quantifier=quant, negated=negated)

    if token in ("X", "."):
        return Matcher("any", quantifier=quant, negated=negated)

    if token.startswith("["):
        if not token.endswith("]"):
            raise RuleSyntaxError(f"unclosed feature bundle: {token!r}")
        spec, alphas = _parse_alphas(token[1:-1])
        return Matcher("features", spec=spec, alphas=alphas,
                       quantifier=quant, negated=negated)

    if token in shorthand:
        return Matcher("features", spec=dict(shorthand[token]),
                       quantifier=quant, negated=negated)

    # A literal segment, or a run of them (e.g. "st" in a context).
    try:
        segs = parse_string(token, convention)
    except UnknownSegment as exc:
        raise RuleSyntaxError(str(exc)) from exc
    if len(segs) == 1:
        return Matcher("segment", symbol=str(segs[0]), quantifier=quant, negated=negated)
    raise RuleSyntaxError(
        f"{token!r} is several segments; separate context elements with spaces")


def _tokenize_context(text: str) -> list[str]:
    """Split a context string into elements, keeping bracketed groups whole."""
    out, buf, depth = [], "", 0
    for ch in text:
        if ch in "[{(":
            if depth == 0 and buf.strip():
                out.append(buf.strip())
                buf = ""
            depth += 1
        if ch == " " and depth == 0:
            if buf.strip():
                out.append(buf.strip())
            buf = ""
            continue
        buf += ch
        if ch in "]})":
            depth -= 1
            if depth == 0:
                # a trailing quantifier belongs to this group
                continue
    if buf.strip():
        out.append(buf.strip())
    # re-attach quantifiers that ended up as their own token
    merged: list[str] = []
    for tok in out:
        if tok in "?*+" and merged:
            merged[-1] += tok
        else:
            merged.append(tok)
    return merged


@dataclass
class Rule:
    name: str
    target: Matcher | None                  # None for insertion
    change: dict[str, int] | str | None     # spec, literal symbol, or None to delete
    change_alphas: dict[str, tuple[str, int]] = field(default_factory=dict)
    left: list[Matcher] = field(default_factory=list)
    right: list[Matcher] = field(default_factory=list)
    direction: str = "simultaneous"         # or "left-to-right" / "right-to-left"
    source: str = ""

    def __str__(self) -> str:
        a = str(self.target) if self.target else "∅"
        if self.change is None:
            b = "∅"
        elif isinstance(self.change, str):
            b = self.change
        else:
            b = format_bundle(self.change)
            if self.change_alphas:
                extra = ", ".join(
                    f"{'-' if p < 0 else ''}{v}{f}"
                    for f, (v, p) in self.change_alphas.items())
                b = b[:-1] + (", " if self.change else "") + extra + "]"
        env = ""
        if self.left or self.right:
            lhs = " ".join(str(m) for m in self.left)
            rhs = " ".join(str(m) for m in self.right)
            env = f" / {lhs} _ {rhs}".rstrip()
        return f"{a} -> {b}{env}"


def parse_rule(text: str, name: str = "", shorthand=None, convention="hayes") -> Rule:
    """Parse one rule written in the ``A -> B / C _ D`` notation."""
    source = text.strip()
    body = source
    if "//" in body:
        body = body.split("//", 1)[0].strip()
    body = body.replace("→", "->").replace("⇒", "->")

    if "->" not in body:
        raise RuleSyntaxError(f"rule has no '->': {source!r}")
    lhs, rhs = body.split("->", 1)

    env_left: list[Matcher] = []
    env_right: list[Matcher] = []
    if "/" in rhs:
        rhs, env = rhs.split("/", 1)
        if "_" not in env:
            raise RuleSyntaxError(f"environment has no '_': {source!r}")
        before, after = env.split("_", 1)
        env_left = [parse_matcher(t, shorthand, convention)
                    for t in _tokenize_context(before)]
        env_right = [parse_matcher(t, shorthand, convention)
                     for t in _tokenize_context(after)]

    lhs, rhs = lhs.strip(), rhs.strip()

    target = None if lhs in NULL_TOKENS or lhs == "" else \
        parse_matcher(lhs, shorthand, convention)

    change: dict[str, int] | str | None
    change_alphas: dict[str, str] = {}
    if rhs in NULL_TOKENS or rhs == "":
        change = None
    elif rhs.startswith("["):
        change, change_alphas = _parse_alphas(rhs[1:-1])
    elif rhs in (shorthand or SHORTHAND):
        change = dict((shorthand or SHORTHAND)[rhs])
    else:
        try:
            segs = parse_string(rhs, convention)
        except UnknownSegment as exc:
            raise RuleSyntaxError(f"cannot read output {rhs!r}: {exc}") from exc
        change = "".join(str(s) for s in segs)

    if target is None and change is None:
        raise RuleSyntaxError(f"rule deletes and inserts nothing: {source!r}")

    return Rule(name=name or source, target=target, change=change,
                change_alphas=change_alphas, left=env_left, right=env_right,
                source=source)


# --------------------------------------------------------------------------
# Application
# --------------------------------------------------------------------------

Form = list  # list[Segment | str]  where str is only BOUNDARY


def _to_form(text: str, convention: str = "hayes", digraphs: bool = False) -> Form:
    text = text.strip().strip("/[]").strip()
    parts: Form = [BOUNDARY]
    for chunk in text.split():
        parts.extend(parse_string(chunk, convention, digraphs))
        parts.append(BOUNDARY)
    if parts[-1] != BOUNDARY:
        parts.append(BOUNDARY)
    return parts


def _from_form(form: Form) -> str:
    return "".join("" if x == BOUNDARY else str(x) for x in form)


def _match_sequence(form: Form, start: int, matchers: list[Matcher],
                    bindings: dict[str, int], reverse: bool) -> bool:
    """Match ``matchers`` against ``form`` from ``start``, with backtracking.

    ``reverse`` walks leftwards, which is how left contexts are checked.
    """
    if not matchers:
        return True
    head, rest = matchers[0], matchers[1:]
    step = -1 if reverse else 1

    def at(i: int):
        return form[i] if 0 <= i < len(form) else None

    if head.quantifier == "1":
        cell = at(start)
        if cell is None:
            return False
        saved = dict(bindings)
        if head.matches(cell, bindings):
            if _match_sequence(form, start + step, rest, bindings, reverse):
                return True
        bindings.clear()
        bindings.update(saved)
        return False

    if head.quantifier == "?":
        saved = dict(bindings)
        cell = at(start)
        if cell is not None and head.matches(cell, bindings):
            if _match_sequence(form, start + step, rest, bindings, reverse):
                return True
        bindings.clear()
        bindings.update(saved)
        return _match_sequence(form, start, rest, bindings, reverse)

    # * and +: greedy with backtracking
    minimum = 1 if head.quantifier == "+" else 0
    positions = []
    i, saved = start, dict(bindings)
    while True:
        cell = at(i)
        if cell is None or not head.matches(cell, bindings):
            break
        positions.append(i)
        i += step
    for taken in range(len(positions), minimum - 1, -1):
        bindings.clear()
        bindings.update(saved)
        nxt = start + step * taken
        if taken and not all(
                head.matches(form[p], bindings) for p in positions[:taken]):
            continue
        if _match_sequence(form, nxt, rest, bindings, reverse):
            return True
    bindings.clear()
    bindings.update(saved)
    return False


def _apply_change(seg: Segment, rule: Rule, bindings: dict[str, int],
                  convention: str) -> list[Segment]:
    if rule.change is None:
        return []
    if isinstance(rule.change, str):
        return list(parse_string(rule.change, convention))
    spec = dict(rule.change)
    for feat, (var, polarity) in rule.change_alphas.items():
        if feat in FEATURE_GROUPS:
            slot = f"{var}:{feat}"
            if slot not in bindings:
                raise RuleSyntaxError(
                    f"{rule.name}: '{var} {feat}' is used in the change but the "
                    f"environment never binds it")
            spec.update(bindings[slot])
            continue
        if var not in bindings:
            raise RuleSyntaxError(
                f"{rule.name}: variable '{var}' is used in the change but never "
                f"bound in the environment")
        spec[feat] = bindings[var] * polarity
    return [seg.with_changes(spec)]


@dataclass
class RuleApplication:
    rule: str
    position: int
    before: str
    after: str


def apply_rule(form: Form, rule: Rule, convention: str = "hayes"
               ) -> tuple[Form, list[RuleApplication]]:
    """Apply one rule to a form. Returns the new form and what happened."""
    hits: list[RuleApplication] = []
    out: Form = list(form)
    # Collect all sites first, so the default is simultaneous application:
    # a rule cannot feed itself unless the learner asks for iteration.
    sites: list[tuple[int, dict[str, int]]] = []

    if rule.target is None:                      # insertion
        for i in range(len(form) + 1):
            bindings: dict[str, int] = {}
            if _match_sequence(form, i - 1, rule.left[::-1], bindings, True) and \
               _match_sequence(form, i, rule.right, bindings, False):
                sites.append((i, bindings))
    else:
        for i, cell in enumerate(form):
            if cell == BOUNDARY:
                continue
            bindings = {}
            if not rule.target.matches(cell, bindings):
                continue
            if not _match_sequence(form, i - 1, rule.left[::-1], bindings, True):
                continue
            if not _match_sequence(form, i + 1, rule.right, bindings, False):
                continue
            sites.append((i, bindings))

    if not sites:
        return out, hits

    if rule.direction == "right-to-left":
        sites.reverse()

    if rule.direction in ("left-to-right", "right-to-left"):
        # Re-scan after each application so the rule can feed itself.
        current = list(form)
        changed = True
        guard = 0
        while changed and guard < 200:
            changed, guard = False, guard + 1
            order = range(len(current)) if rule.direction == "left-to-right" \
                else range(len(current) - 1, -1, -1)
            for i in order:
                if i >= len(current) or current[i] == BOUNDARY:
                    continue
                bindings = {}
                if rule.target is None or not rule.target.matches(current[i], bindings):
                    continue
                if not _match_sequence(current, i - 1, rule.left[::-1], bindings, True):
                    continue
                if not _match_sequence(current, i + 1, rule.right, bindings, False):
                    continue
                new = _apply_change(current[i], rule, bindings, convention)
                if [str(x) for x in new] == [str(current[i])]:
                    continue
                hits.append(RuleApplication(rule.name, i, str(current[i]),
                                            "".join(str(x) for x in new) or "∅"))
                current[i:i + 1] = new
                changed = True
                break
        return current, hits

    # Simultaneous: build the output in one pass over the recorded sites.
    offset = 0
    for i, bindings in sites:
        if rule.target is None:
            new = list(parse_string(rule.change, convention)) \
                if isinstance(rule.change, str) else []
            if not new:
                continue
            hits.append(RuleApplication(rule.name, i, "∅",
                                        "".join(str(x) for x in new)))
            out[i + offset:i + offset] = new
            offset += len(new)
        else:
            seg = form[i]
            new = _apply_change(seg, rule, bindings, convention)
            if [str(x) for x in new] == [str(seg)]:
                continue
            hits.append(RuleApplication(rule.name, i, str(seg),
                                        "".join(str(x) for x in new) or "∅"))
            out[i + offset:i + offset + 1] = new
            offset += len(new) - 1
    return out, hits


@dataclass
class Derivation:
    underlying: str
    steps: list[tuple[str, str, list[RuleApplication]]]   # (rule name, form after, hits)
    surface: str

    def as_table(self) -> str:
        width = max([len(self.underlying)] + [len(s[1]) for s in self.steps] + [8])
        lines = [f"  {'/' + self.underlying + '/':<{width + 2}}  underlying"]
        for name, form, hits in self.steps:
            note = name if hits else f"{name} (did not apply)"
            lines.append(f"  {form:<{width + 2}}  {note}")
        lines.append(f"  {'[' + self.surface + ']':<{width + 2}}  surface")
        return "\n".join(lines)


def derive(underlying: str, rules: list[Rule], convention: str = "hayes",
           digraphs: bool = False, trace_all: bool = True) -> Derivation:
    """Run an ordered rule set over one underlying form."""
    form = _to_form(underlying, convention, digraphs)
    steps: list[tuple[str, str, list[RuleApplication]]] = []
    for rule in rules:
        form, hits = apply_rule(form, rule, convention)
        if hits or trace_all:
            steps.append((rule.name, _from_form(form), hits))
    return Derivation(_from_form(_to_form(underlying, convention, digraphs)),
                      steps, _from_form(form))


# --------------------------------------------------------------------------
# Checking a learner's analysis
# --------------------------------------------------------------------------

def _norm(text: str) -> str:
    import unicodedata
    return unicodedata.normalize("NFC", text.strip().strip("/[]").strip())


@dataclass
class ItemResult:
    gloss: str
    underlying: str
    expected: str
    derived: str
    ok: bool
    derivation: Derivation
    divergence: str = ""


@dataclass
class PhonologyReport:
    items: list[ItemResult]
    unfired: list[str]
    redundant: list[str]
    crucial: list[tuple[str, str]]
    non_crucial: list[tuple[str, str]]
    overgenerated: list[str]
    rules: list[Rule]

    @property
    def correct(self) -> int:
        return sum(1 for i in self.items if i.ok)

    @property
    def ok(self) -> bool:
        return self.correct == len(self.items) and not self.overgenerated

    def summary(self) -> str:
        lines = []
        head = f"{self.correct}/{len(self.items)} forms derive correctly"
        lines.append(("PASS  " if self.ok else "FAIL  ") + head)
        for item in self.items:
            if item.ok:
                continue
            lines.append("")
            lines.append(f"  {item.gloss or item.underlying}: "
                         f"/{item.underlying}/ derived [{item.derived}], "
                         f"attested [{item.expected}]")
            if item.divergence:
                lines.append("    " + item.divergence)
            lines.append(item.derivation.as_table())
        if self.overgenerated:
            lines.append("")
            lines.append("  Overgeneration:")
            for line in self.overgenerated:
                lines.append("    " + line)
        if self.unfired:
            lines.append("")
            lines.append("  Never applied to any form (so nothing in the data "
                         "motivates it):")
            for name in self.unfired:
                lines.append(f"    - {name}")
        if self.redundant:
            lines.append("")
            lines.append("  Removable without breaking any derivation:")
            for name in self.redundant:
                lines.append(f"    - {name}")
        if self.crucial:
            lines.append("")
            lines.append("  Crucially ordered (reversing them breaks a form):")
            for a, b in self.crucial:
                lines.append(f"    - {a}  must precede  {b}")
        if self.non_crucial and self.ok:
            lines.append("")
            lines.append("  Not crucially ordered by this data (either order "
                         "works, so the data does not support an ordering claim):")
            for a, b in self.non_crucial:
                lines.append(f"    - {a}  /  {b}")
        return "\n".join(lines)


def _divergence(derived: str, expected: str, convention: str) -> str:
    """A one-line account of where two forms first differ, in feature terms."""
    try:
        d = parse_string(derived, convention)
        e = parse_string(expected, convention)
    except UnknownSegment:
        return ""
    for i in range(max(len(d), len(e))):
        if i >= len(d):
            return f"missing {''.join(str(s) for s in e[i:])!r} at position {i + 1}"
        if i >= len(e):
            return f"extra {''.join(str(s) for s in d[i:])!r} at position {i + 1}"
        if str(d[i]) == str(e[i]):
            continue
        diff = feature_diff(d[i], e[i])
        if not diff:
            return f"position {i + 1}: {d[i]} vs {e[i]}"
        detail = ", ".join(
            f"{f} is {'+' if a == 1 else '-' if a == -1 else '0'} "
            f"but should be {'+' if b == 1 else '-' if b == -1 else '0'}"
            for f, (a, b) in list(diff.items())[:3])
        return (f"position {i + 1}: derived {d[i]} ({describe(d[i])}), "
                f"attested {e[i]} ({describe(e[i])}) — {detail}")
    return ""


def check_analysis(rules: list[Rule], data: list[dict], convention: str = "hayes",
                   digraphs: bool = False,
                   overgeneration_probes: list[dict] | None = None,
                   symbols: dict | None = None) -> PhonologyReport:
    """Run a learner's ordered rule set against a dataset and diagnose it.

    ``data`` items are dicts with ``underlying``, ``surface`` and optional
    ``gloss``. The report answers four questions the learner cannot answer alone:
    does it derive the data, does every rule earn its place, is any rule
    redundant, and which orderings the data actually forces.
    """
    with extra_symbols(symbols):
        return _check_analysis(rules, data, convention, digraphs,
                               overgeneration_probes)


def _check_analysis(rules, data, convention, digraphs, overgeneration_probes):
    items: list[ItemResult] = []
    fired: set[str] = set()

    for datum in data:
        ur = str(datum.get("underlying", datum.get("ur", "")))
        sr = _norm(str(datum.get("surface", datum.get("sr", ""))))
        gloss = str(datum.get("gloss", ""))
        deriv = derive(ur, rules, convention, digraphs)
        for _, _, hits in deriv.steps:
            for hit in hits:
                fired.add(hit.rule)
        got = _norm(deriv.surface)
        ok = got == sr
        items.append(ItemResult(
            gloss=gloss, underlying=_norm(ur), expected=sr, derived=got, ok=ok,
            derivation=deriv,
            divergence="" if ok else _divergence(got, sr, convention)))

    unfired = [r.name for r in rules if r.name not in fired]

    def all_correct(rule_list: list[Rule]) -> bool:
        for datum in data:
            ur = str(datum.get("underlying", datum.get("ur", "")))
            sr = _norm(str(datum.get("surface", datum.get("sr", ""))))
            if _norm(derive(ur, rule_list, convention, digraphs).surface) != sr:
                return False
        return True

    redundant: list[str] = []
    crucial: list[tuple[str, str]] = []
    non_crucial: list[tuple[str, str]] = []

    if all(i.ok for i in items):
        for idx, rule in enumerate(rules):
            trimmed = rules[:idx] + rules[idx + 1:]
            if all_correct(trimmed):
                redundant.append(rule.name)

        for i, j in itertools.combinations(range(len(rules)), 2):
            reordered = list(rules)
            moved = reordered.pop(i)
            reordered.insert(j, moved)          # A moved to just after B
            (crucial if not all_correct(reordered) else non_crucial).append(
                (rules[i].name, rules[j].name))

    overgenerated: list[str] = []
    for probe in overgeneration_probes or []:
        ur = str(probe.get("underlying", probe.get("ur", "")))
        forbidden = _norm(str(probe.get("must_not_be", "")))
        got = _norm(derive(ur, rules, convention, digraphs).surface)
        if forbidden and got == forbidden:
            overgenerated.append(
                f"/{ur}/ derives [{got}], which the data rules out"
                + (f" ({probe['why']})" if probe.get("why") else ""))

    return PhonologyReport(items, unfired, redundant, crucial, non_crucial,
                           overgenerated, rules)


def parse_rules(text: str | list[str], shorthand=None,
                convention: str = "hayes") -> list[Rule]:
    """Parse a rule block: one rule per line, ``name: rule`` optional."""
    lines = text.splitlines() if isinstance(text, str) else list(text)
    rules: list[Rule] = []
    for raw in lines:
        # '#' is the word-boundary symbol, so it is never a trailing comment.
        # A whole-line comment starts with '#'; an inline comment uses '//'.
        stripped = raw.strip()
        line = "" if (not stripped or stripped.startswith("#")) else stripped
        if not line:
            continue
        name = ""
        if ":" in line and "->" in line and line.index(":") < line.index("->"):
            name, line = line.split(":", 1)
            name, line = name.strip(), line.strip()
        rules.append(parse_rule(line, name, shorthand, convention))
    return rules
