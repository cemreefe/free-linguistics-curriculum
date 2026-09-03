"""
Morphological analysis checking: segmentation, glossing, and generation.

The standard intro-morphology task is: here are forty glossed forms in a language
you have never seen; segment them, state the morphemes, and then *generate* forms
you were not given. That last step is the whole point, and it is also the part a
learner cannot check alone. This module checks all of it:

  * **coverage** - every datum in the set has an analysis;
  * **concatenation** - the morphs proposed actually spell the attested word,
    after any phonological rules the learner states (the rules are run by
    :mod:`flc.verify.phonology`, so a morphology answer can carry real phonology);
  * **consistency** - one gloss maps to one morpheme and one morph to one gloss,
    unless allomorphy or homophony is declared;
  * **ordering** - the morph order is consistent across the data;
  * **generation** - held-out items must come out right, which is the property
    that distinguishes an analysis from a list;
  * **overgeneration** - forms the data rules out must not be derivable.

Answer file shape (YAML)::

    morphemes:
      - {gloss: house, form: iglu, type: root}
      - {gloss: PL,    form: t,    type: suffix}
    rules:
      - "t -> ʔ / _ #"
    analysis:
      - {surface: iglut, morphs: "iglu-t", gloss: "house-PL"}
"""

from __future__ import annotations

import re
from collections import defaultdict
from dataclasses import dataclass, field

from .features import extra_symbols
from .phonology import Rule, derive, parse_rules


def _norm(text: str) -> str:
    import unicodedata
    return unicodedata.normalize("NFC", str(text).strip())


@dataclass
class Morpheme:
    gloss: str
    form: str
    type: str = ""
    allomorphs: list[dict] = field(default_factory=list)

    @property
    def all_forms(self) -> list[str]:
        return [_norm(self.form)] + [_norm(a["form"]) for a in self.allomorphs]


@dataclass
class Issue:
    kind: str
    where: str
    message: str

    def __str__(self) -> str:
        return f"[{self.kind}] {self.where}: {self.message}"


@dataclass
class MorphologyReport:
    issues: list[Issue]
    checked: int
    generated_ok: int
    generated_total: int
    morph_index: dict[str, list[str]]

    @property
    def ok(self) -> bool:
        return not self.issues

    def summary(self) -> str:
        head = ("PASS  " if self.ok else "FAIL  ") + \
            f"{self.checked} form(s) analysed"
        if self.generated_total:
            head += (f"; {self.generated_ok}/{self.generated_total} "
                     f"held-out form(s) generated correctly")
        lines = [head]
        by_kind: dict[str, list[Issue]] = defaultdict(list)
        for issue in self.issues:
            by_kind[issue.kind].append(issue)
        order = ["coverage", "concatenation", "inventory", "consistency",
                 "ordering", "generation", "overgeneration", "allomorphy"]
        for kind in order + [k for k in by_kind if k not in order]:
            if kind not in by_kind:
                continue
            lines.append("")
            lines.append(f"  {kind}:")
            for issue in by_kind[kind]:
                lines.append(f"    - {issue.where}: {issue.message}")
        return "\n".join(lines)


def _split_morphs(text: str) -> list[str]:
    return [p for p in re.split(r"[-=+.‑]", _norm(text)) if p]


def check_morphology(answer: dict, dataset: list[dict],
                     holdout: list[dict] | None = None,
                     convention: str = "hayes",
                     symbols: dict | None = None) -> MorphologyReport:
    """Check a morphological analysis against the data it was built from.

    ``dataset`` items are ``{"form": ..., "gloss": ...}``. ``holdout`` items are
    the same shape but were not shown to the learner; they test generation.
    """
    with extra_symbols(symbols or answer.get("symbols")):
        return _check(answer, dataset, holdout, convention)


def _check(answer, dataset, holdout, convention) -> MorphologyReport:
    issues: list[Issue] = []

    morphemes = [Morpheme(gloss=_norm(m["gloss"]), form=_norm(m.get("form", "")),
                          type=m.get("type", ""),
                          allomorphs=m.get("allomorphs", []) or [])
                 for m in answer.get("morphemes", [])]
    by_gloss: dict[str, Morpheme] = {}
    for m in morphemes:
        if m.gloss in by_gloss:
            issues.append(Issue("inventory", m.gloss,
                                "declared twice; merge them or mark one as a "
                                "distinct homophonous morpheme"))
        by_gloss[m.gloss] = m

    form_to_glosses: dict[str, set[str]] = defaultdict(set)
    for m in morphemes:
        for f in m.all_forms:
            form_to_glosses[f].add(m.gloss)

    rules: list[Rule] = []
    if answer.get("rules"):
        rules = parse_rules(answer["rules"], convention=convention)

    analyses = {_norm(a["surface"]): a for a in answer.get("analysis", [])}

    # --- coverage
    for datum in dataset:
        surface = _norm(datum["form"])
        if surface not in analyses:
            issues.append(Issue("coverage", surface, "no analysis given"))

    order_templates: dict[str, list[str]] = {}
    checked = 0

    for datum in dataset:
        surface = _norm(datum["form"])
        attested_gloss = _norm(datum.get("gloss", ""))
        entry = analyses.get(surface)
        if entry is None:
            continue
        checked += 1
        morphs = _split_morphs(entry.get("morphs", ""))
        glosses = _split_morphs(entry.get("gloss", attested_gloss))

        if len(morphs) != len(glosses):
            issues.append(Issue(
                "consistency", surface,
                f"{len(morphs)} morph(s) but {len(glosses)} gloss label(s); "
                f"they must line up one to one"))
            continue

        # --- concatenation (with the learner's own phonological rules)
        underlying = "".join(morphs)
        got = _norm(derive(underlying, rules, convention).surface) if rules \
            else _norm(underlying)
        if got != surface:
            detail = (f"morphs {'-'.join(morphs)} give /{underlying}/ "
                      f"-> [{got}], but the attested form is [{surface}]")
            if not rules:
                detail += "; a phonological rule may be missing"
            issues.append(Issue("concatenation", surface, detail))

        # --- inventory and gloss consistency
        for morph, gloss in zip(morphs, glosses):
            morpheme = by_gloss.get(gloss)
            if morpheme is None:
                issues.append(Issue("inventory", surface,
                                    f"gloss {gloss!r} is used but not declared "
                                    f"in the morpheme list"))
                continue
            if morph not in morpheme.all_forms:
                issues.append(Issue(
                    "inventory", surface,
                    f"{morph!r} is glossed {gloss!r}, but that morpheme is "
                    f"declared as {'/'.join(morpheme.all_forms)}; "
                    f"declare it as an allomorph or derive it with a rule"))
            others = form_to_glosses.get(morph, set()) - {gloss}
            if others:
                issues.append(Issue(
                    "consistency", surface,
                    f"{morph!r} is glossed {gloss!r} here but also "
                    f"{', '.join(sorted(others))} elsewhere"))

        # --- morph ordering
        key = "+".join(sorted(glosses))
        template = order_templates.setdefault(key, glosses)
        if template != glosses:
            issues.append(Issue(
                "ordering", surface,
                f"order {'-'.join(glosses)} conflicts with "
                f"{'-'.join(template)} used for the same set of morphemes"))

    # --- allomorph environments must be stated, and must not overlap
    for m in morphemes:
        envs = [a.get("env", "") for a in m.allomorphs]
        if m.allomorphs and any(not e for e in envs):
            issues.append(Issue(
                "allomorphy", m.gloss,
                "an allomorph is listed with no environment; an allomorph "
                "without a stated conditioning environment is not an analysis"))
        if len(set(envs)) != len(envs):
            issues.append(Issue("allomorphy", m.gloss,
                                "two allomorphs share an environment"))

    # --- generation on held-out data
    generated_ok = 0
    holdout = holdout or []
    for datum in holdout:
        want = _norm(datum["form"])
        gloss = _norm(datum["gloss"])
        built = _generate(gloss, by_gloss, order_templates, rules, convention)
        if built is None:
            issues.append(Issue("generation", gloss,
                                "cannot be built from the declared morphemes"))
        elif built != want:
            issues.append(Issue("generation", gloss,
                                f"analysis generates [{built}], "
                                f"attested is [{want}]"))
        else:
            generated_ok += 1

    # --- overgeneration probes
    for probe in answer.get("overgeneration_probes", []) or []:
        gloss = _norm(probe.get("gloss", ""))
        forbidden = _norm(probe.get("must_not_be", ""))
        built = _generate(gloss, by_gloss, order_templates, rules, convention)
        if built and built == forbidden:
            issues.append(Issue("overgeneration", gloss,
                                f"generates [{built}], which the data rules out"))

    return MorphologyReport(issues, checked, generated_ok, len(holdout),
                            {m.gloss: m.all_forms for m in morphemes})


def _generate(gloss: str, by_gloss: dict[str, Morpheme],
              templates: dict[str, list[str]], rules: list[Rule],
              convention: str) -> str | None:
    labels = _split_morphs(gloss)
    if any(l not in by_gloss for l in labels):
        return None
    key = "+".join(sorted(labels))
    order = templates.get(key, labels)
    if sorted(order) != sorted(labels):
        order = labels
    underlying = "".join(by_gloss[l].form for l in order)
    out = derive(underlying, rules, convention).surface if rules else underlying
    return _norm(out)
