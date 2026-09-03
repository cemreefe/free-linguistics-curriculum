"""
Verifiable exercises: the format, and the runner that marks them.

An exercise is one YAML file in ``exercises/``. It carries the data, the brief,
an answer template, and — the part that makes it different from a problem set in
a PDF — a ``kind`` naming the checker that can decide whether an answer is right.

    id: phonology-german-final-devoicing
    module: LING-103
    skill: phonology
    kind: phonology.rules
    brief: |
      ...what the learner is asked to do...
    data:
      - {underlying: hunde, surface: hundə, gloss: "dogs"}
      - {underlying: hund,  surface: hunt,  gloss: "dog"}

The learner writes an answer file and runs ``flc check <id> answer.yml``. The
report says which forms derive, where a wrong one goes wrong and on which
feature, which rules never fired, and which orderings the data actually forces.

Exercises hold *data and a brief*, never an answer key. Nothing here has to be
kept secret, and there is nothing to look up: the check is a computation over the
data, so it stays honest even though the repository is public.
"""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path

import yaml

from .sources import REPO
from .verify import features as F
from .verify import historical as H
from .verify import morphology as M
from .verify import phonology as P
from .verify import semantics as S
from .verify import syntax as Y
from .verify import transcription as T

EXERCISES = REPO / "exercises"


class ExerciseError(RuntimeError):
    pass


@dataclass
class Exercise:
    id: str
    path: Path
    data: dict

    @property
    def kind(self) -> str:
        return self.data.get("kind", "")

    @property
    def module(self) -> str:
        return self.data.get("module", "")

    @property
    def skill(self) -> str:
        return self.data.get("skill", self.kind.split(".")[0])

    @property
    def title(self) -> str:
        return self.data.get("title", self.id)

    @property
    def level(self) -> str:
        return self.data.get("level", "")

    @property
    def brief(self) -> str:
        return self.data.get("brief", "").rstrip()

    @property
    def template(self) -> str:
        return self.data.get("answer_template", "").rstrip()

    def render_brief(self) -> str:
        lines = [f"# {self.title}", ""]
        if self.module:
            lines.append(f"*{self.module} · {self.skill} · checked by "
                         f"`{self.kind}`*")
            lines.append("")
        lines.append(self.brief)
        data = self.data.get("data") or self.data.get("dataset")
        if data and self.data.get("show_data", True):
            lines += ["", "## Data", ""]
            lines.append(_render_data(data))
        if self.template:
            lines += ["", "## Answer template", "",
                      "Save this as a `.yml` file, fill it in, then run:", "",
                      f"    flc check {self.id} my-answer.yml", "",
                      "```yaml", self.template, "```"]
        return "\n".join(lines)


def _render_data(data) -> str:
    if isinstance(data, dict):
        return "\n".join(f"- **{k}** — {v}" for k, v in data.items())
    if not isinstance(data, list) or not data:
        return str(data)
    if not isinstance(data[0], dict):
        return "\n".join(f"{i}. {d}" for i, d in enumerate(data, 1))
    columns = list(dict.fromkeys(k for row in data for k in row))
    head = "| " + " | ".join(columns) + " |"
    rule = "| " + " | ".join("---" for _ in columns) + " |"
    body = ["| " + " | ".join(str(row.get(c, "")) for c in columns) + " |"
            for row in data]
    return "\n".join([head, rule, *body])


def load_exercises(directory: Path | None = None) -> dict[str, Exercise]:
    directory = directory or EXERCISES
    out: dict[str, Exercise] = {}
    if not directory.exists():
        return out
    for path in sorted(directory.rglob("*.yml")):
        if path.name.startswith("_"):
            continue
        data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
        eid = data.get("id") or path.stem
        out[eid] = Exercise(eid, path, data)
    return out


# --------------------------------------------------------------------------
# The runner
# --------------------------------------------------------------------------

@dataclass
class Result:
    ok: bool
    report: str


def check(exercise: Exercise, answer: dict) -> Result:
    """Mark an answer against its exercise. Dispatches on ``kind``."""
    handler = _HANDLERS.get(exercise.kind)
    if handler is None:
        raise ExerciseError(
            f"exercise {exercise.id!r} has kind {exercise.kind!r}, which no "
            f"checker handles. Known kinds: {', '.join(sorted(_HANDLERS))}")
    return handler(exercise, answer)


def _phonology_rules(ex: Exercise, answer: dict) -> Result:
    rules_text = answer.get("rules")
    if not rules_text:
        raise ExerciseError("the answer file needs a `rules:` list")
    symbols = {**(ex.data.get("symbols") or {}), **(answer.get("symbols") or {})}
    convention = answer.get("convention") or ex.data.get("convention", "hayes")
    with F.extra_symbols(symbols):
        rules = P.parse_rules(rules_text, convention=convention)
        report = P.check_analysis(
            rules, ex.data["data"], convention=convention,
            digraphs=ex.data.get("digraphs", False),
            overgeneration_probes=ex.data.get("overgeneration_probes"))
    return Result(report.ok, report.summary())


def _morphology_analysis(ex: Exercise, answer: dict) -> Result:
    report = M.check_morphology(
        answer, ex.data["data"], holdout=ex.data.get("holdout"),
        convention=ex.data.get("convention", "hayes"),
        symbols={**(ex.data.get("symbols") or {}),
                 **(answer.get("symbols") or {})})
    return Result(report.ok, report.summary())


def _semantics_denotation(ex: Exercise, answer: dict) -> Result:
    signature = {k: S.parse_type(v)
                 for k, v in (ex.data.get("signature") or {}).items()}
    lines, ok = [], True
    for item in ex.data["data"]:
        key = item["item"]
        target = item["equivalent_to"]
        given = (answer.get("denotations") or {}).get(key)
        if given is None:
            lines.append(f"  MISSING  {key}")
            ok = False
            continue
        try:
            term = S.parse(given, signature)
            typ = S.type_of(term, signature)
        except (S.ParseError, S.TypeError_) as exc:
            lines.append(f"  ERROR    {key}: {exc}")
            ok = False
            continue
        if item.get("type") and str(typ) != item["type"]:
            lines.append(f"  WRONG    {key}: type is {typ}, "
                         f"expected {item['type']}")
            ok = False
            continue
        if S.equivalent(term, S.parse(target, signature), signature):
            lines.append(f"  ok       {key}: {S.render(term)} : {typ}")
        else:
            reduced, _ = S.reduce_fully(term)
            lines.append(f"  WRONG    {key}: reduces to {S.render(reduced)}")
            ok = False
    head = ("PASS  " if ok else "FAIL  ") + f"{len(ex.data['data'])} denotation(s)"
    return Result(ok, "\n".join([head, *lines]))


def _semantics_composition(ex: Exercise, answer: dict) -> Result:
    signature = {k: S.parse_type(v)
                 for k, v in (ex.data.get("signature") or {}).items()}
    lexicon = answer.get("lexicon") or {}
    lines, ok = [], True
    for item in ex.data["data"]:
        tree = _to_semantic_node(Y.parse_tree(item["tree"]))
        try:
            S.compose(tree, lexicon, signature)
        except (S.CompositionError, S.TypeError_, S.ParseError) as exc:
            lines.append(f"  ERROR    {item.get('sentence', item['tree'])}: {exc}")
            ok = False
            continue
        want = S.parse(item["equivalent_to"], signature)
        if S.equivalent(tree.denotation, want, signature):
            lines.append(f"  ok       {item.get('sentence', '')} "
                         f"= {S.render(tree.denotation)}")
        else:
            lines.append(f"  WRONG    {item.get('sentence', '')}")
            lines.append(f"           got  {S.render(tree.denotation)}")
            lines.append(f"           want {S.render(want)}")
            lines.append(S.composition_report(tree, signature))
            ok = False
    head = ("PASS  " if ok else "FAIL  ") + f"{len(ex.data['data'])} sentence(s)"
    return Result(ok, "\n".join([head, *lines]))


def _to_semantic_node(tree: Y.Tree) -> S.Node:
    if tree.is_leaf:
        return S.Node(tree.label, word=tree.label)
    return S.Node(tree.label, [_to_semantic_node(c) for c in tree.children])


def _syntax_binding(ex: Exercise, answer: dict) -> Result:
    items = []
    for datum in ex.data["data"]:
        tree = (answer.get("trees") or {}).get(datum["sentence"])
        if tree is None:
            return Result(False, f"no tree given for {datum['sentence']!r}")
        items.append({"tree": tree, "grammatical": datum["grammatical"],
                      "sentence": datum["sentence"]})
    results = Y.check_binding_dataset(items)
    ok = all(r.agrees for r in results)
    lines = [("PASS  " if ok else "FAIL  ")
             + f"{sum(r.agrees for r in results)}/{len(results)} "
             f"judgement(s) predicted"]
    for r in results:
        if r.agrees:
            continue
        lines.append("")
        lines.append(f"  {r.sentence}: attested "
                     f"{'grammatical' if r.attested else 'ungrammatical'}, "
                     f"your tree predicts "
                     f"{'grammatical' if r.predicted else 'ungrammatical'}")
        for d in r.detail:
            if not d.satisfied:
                lines.append(f"    Principle {d.principle}, {d.element}: {d.reason}")
    return Result(ok, "\n".join(lines))


def _syntax_constituency(ex: Exercise, answer: dict) -> Result:
    lines, ok = [], True
    for datum in ex.data["data"]:
        given = (answer.get("trees") or {}).get(datum["sentence"])
        if given is None:
            lines.append(f"  MISSING  {datum['sentence']}")
            ok = False
            continue
        tree = Y.parse_tree(given)
        for finding in Y.check_xbar(tree, ex.data.get("max_branching", 2)):
            lines.append(f"  SHAPE    {datum['sentence']}: {finding.message}")
            ok = False
        for claim in Y.check_constituency_claims(tree, datum.get("claims", [])):
            if claim["agrees"]:
                lines.append(f"  ok       “{claim['string']}” "
                             f"{'is' if claim['claimed'] else 'is not'} a constituent")
            else:
                lines.append(
                    f"  WRONG    “{claim['string']}”: the {claim['test']} test says "
                    f"{'yes' if claim['claimed'] else 'no'}, but your tree says "
                    f"{'yes' if claim['in_tree'] else 'no'}")
                ok = False
    head = ("PASS  " if ok else "FAIL  ") + f"{len(ex.data['data'])} sentence(s)"
    return Result(ok, "\n".join([head, *lines]))


def _historical_changes(ex: Exercise, answer: dict) -> Result:
    changes = answer.get("changes") or answer.get("rules")
    if not changes:
        raise ExerciseError("the answer file needs a `changes:` list")
    reports = []
    ok = True
    for language in ex.data.get("languages", [ex.data.get("language")]):
        report = H.check_sound_changes(
            changes, ex.data["data"], language,
            symbols={**(ex.data.get("symbols") or {}),
                     **(answer.get("symbols") or {})})
        reports.append(report.summary())
        ok = ok and report.ok
    return Result(ok, "\n".join(reports))


def _historical_reconstruction(ex: Exercise, answer: dict) -> Result:
    report = H.check_reconstruction(
        ex.data["data"], ex.data["languages"],
        answer.get("reconstruction") or {})
    return Result(report.ok, report.summary())


def _transcription_ipa(ex: Exercise, answer: dict) -> Result:
    reference = {d["item"]: d["ipa"] for d in ex.data["data"]}
    report = T.check_transcriptions(
        answer.get("transcriptions") or {}, reference,
        ignore=set(ex.data.get("ignore_features") or []))
    return Result(report.ok, report.summary())


def _features_natural_class(ex: Exercise, answer: dict) -> Result:
    inventory = ex.data["inventory"]
    if isinstance(inventory, str):
        inventory = [str(s) for s in F.parse_string(inventory)]
    lines, ok = [], True
    for datum in ex.data["data"]:
        name = datum["name"]
        target = datum["segments"]
        if isinstance(target, str):
            target = [str(s) for s in F.parse_string(target)]
        given = (answer.get("classes") or {}).get(name)
        expected = F.defining_features(target, inventory)
        if given is None:
            lines.append(f"  MISSING  {name}")
            ok = False
            continue
        if isinstance(given, str) and given.strip().lower() in (
                "none", "not a natural class"):
            if expected is None:
                lines.append(f"  ok       {name}: correctly identified as not a "
                             f"natural class over this inventory")
            else:
                lines.append(f"  WRONG    {name}: it is a natural class, "
                             f"{F.format_bundle(expected)}")
                ok = False
            continue
        spec = F.parse_bundle(given) if isinstance(given, str) else given
        picked = set(F.natural_class(spec, inventory))
        if picked == set(target):
            extra = "" if expected is None or len(spec) <= len(expected) else \
                f"  (a shorter spec works: {F.format_bundle(expected)})"
            lines.append(f"  ok       {name}: {F.format_bundle(spec)}{extra}")
        else:
            over = sorted(picked - set(target))
            under = sorted(set(target) - picked)
            detail = []
            if over:
                detail.append("also picks out " + " ".join(over))
            if under:
                detail.append("misses " + " ".join(under))
            lines.append(f"  WRONG    {name}: {F.format_bundle(spec)} "
                         f"{'; '.join(detail)}")
            ok = False
    head = ("PASS  " if ok else "FAIL  ") + f"{len(ex.data['data'])} class(es)"
    return Result(ok, "\n".join([head, *lines]))


_HANDLERS = {
    "phonology.rules": _phonology_rules,
    "morphology.analysis": _morphology_analysis,
    "semantics.denotation": _semantics_denotation,
    "semantics.composition": _semantics_composition,
    "syntax.binding": _syntax_binding,
    "syntax.constituency": _syntax_constituency,
    "historical.changes": _historical_changes,
    "historical.reconstruction": _historical_reconstruction,
    "transcription.ipa": _transcription_ipa,
    "features.natural_class": _features_natural_class,
}

KINDS = sorted(_HANDLERS)
