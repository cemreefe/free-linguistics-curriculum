"""``flc`` — the command line for the curriculum."""

from __future__ import annotations

import argparse
import os
import sys
import textwrap
from pathlib import Path

import yaml

from . import extract as extract_mod
from . import sources as src
from .exercise import EXERCISES, Exercise, ExerciseError, check, load_exercises
from .sources import REPO

CURRICULUM = REPO / "curriculum.yml"
PROGRESS = REPO / ".progress.yml"

_COLOUR = sys.stdout.isatty() and os.environ.get("NO_COLOR") is None


def paint(text: str, code: str) -> str:
    return f"\033[{code}m{text}\033[0m" if _COLOUR else text


def dim(t): return paint(t, "2")
def bold(t): return paint(t, "1")
def green(t): return paint(t, "32")
def red(t): return paint(t, "31")
def yellow(t): return paint(t, "33")
def cyan(t): return paint(t, "36")


def load_curriculum() -> dict:
    if not CURRICULUM.exists():
        return {"stages": []}
    return yaml.safe_load(CURRICULUM.read_text(encoding="utf-8")) or {}


def all_modules(curriculum: dict | None = None) -> list[dict]:
    curriculum = curriculum or load_curriculum()
    out = []
    for stage in curriculum.get("stages", []):
        for module in stage.get("modules", []):
            out.append({**module, "stage": stage.get("stage"),
                        "level": stage.get("level")})
    return out


def resolve_module(name: str, modules: list[dict]) -> dict | None:
    name = name.strip()
    for module in modules:
        if name.lower() in (module["id"].lower(), module.get("dir", "").lower()):
            return module
    matches = [m for m in modules
               if name.lower() in m["id"].lower()
               or name.lower() in m.get("title", "").lower()]
    return matches[0] if len(matches) == 1 else None


def module_library(module: dict) -> Path:
    return extract_mod.LIBRARY / (module.get("dir") or module["id"])


def load_progress() -> dict:
    if PROGRESS.exists():
        return yaml.safe_load(PROGRESS.read_text(encoding="utf-8")) or {}
    return {}


def save_progress(data: dict) -> None:
    PROGRESS.write_text(yaml.safe_dump(data, allow_unicode=True, sort_keys=True),
                        encoding="utf-8")


# --------------------------------------------------------------------------
# Commands
# --------------------------------------------------------------------------

def cmd_path(args) -> int:
    curriculum = load_curriculum()
    sources = src.load_sources()
    print()
    print(bold(curriculum.get("title", "Curriculum")))
    if curriculum.get("claim"):
        print(dim(textwrap.fill(curriculum["claim"], 76)))
    for stage in curriculum.get("stages", []):
        print()
        print(bold(f"  {stage['stage'].upper()}") + dim(f"  ({stage.get('aim','')})"))
        for module in stage.get("modules", []):
            have = [s for s in sources.values() if module["id"] in s.modules]
            ready = sum(1 for s in have if s.fetched)
            mark = green("●") if ready else (yellow("○") if have else red("·"))
            count = f"{len(have)} source(s)" if have else "no source yet"
            got = f", {ready} fetched" if ready else ""
            print(f"    {mark} {module['id']:<12} {module['title'][:44]:<45}"
                  + dim(f"{count}{got}"))
    print()
    print(dim("  ● material fetched   ○ sources registered, not fetched   "
              "· not yet sourced"))
    print(dim("  flc get <module>   fetch and extract everything for a module"))
    print()
    return 0


def cmd_sources(args) -> int:
    sources = src.load_sources()
    rows = list(sources.values())
    if args.module:
        rows = [s for s in rows if any(args.module.upper() in m.upper()
                                       for m in s.modules)]
    if args.language:
        rows = [s for s in rows if s.language == args.language]
    if args.kind:
        rows = [s for s in rows if s.kind == args.kind]
    if args.redistributable:
        rows = [s for s in rows if s.redistributable]
    if not rows:
        print("No source matches.")
        return 1
    print()
    for s in sorted(rows, key=lambda s: (s.kind, s.id)):
        mark = green("●") if s.fetched else dim("○")
        lic = s.licence.get("name", "?")
        flag = green(lic) if s.redistributable else yellow(lic)
        print(f"  {mark} {bold(s.id)}")
        print(f"      {s.title}")
        meta = [s.institution, s.data.get('year', ''), s.language, s.kind]
        print(dim("      " + " · ".join(str(m) for m in meta if m))
              + f"  [{flag}]")
        if s.modules:
            print(dim("      modules: " + ", ".join(s.modules)))
        print(dim(f"      {s.url}"))
        print()
    print(dim(f"  {len(rows)} source(s). "
              f"{sum(1 for s in rows if s.redistributable)} openly licensed."))
    print()
    return 0


def _targets(name: str, sources: dict) -> list[src.Source]:
    if name in ("all", "*"):
        return list(sources.values())
    if name in sources:
        return [sources[name]]
    modules = all_modules()
    module = resolve_module(name, modules)
    key = module["id"] if module else name.upper()
    hits = [s for s in sources.values()
            if any(key.upper() == m.upper() for m in s.modules)]
    if not hits:
        hits = [s for s in sources.values() if name.lower() in s.id.lower()]
    return hits


def cmd_fetch(args) -> int:
    sources = src.load_sources()
    targets = _targets(args.target, sources)
    if not targets:
        print(red(f"Nothing matches {args.target!r}."))
        print(dim("Try `flc sources` to see what is registered."))
        return 1
    failures = 0
    for source in targets:
        print(f"  {bold(source.id)}  {dim(source.title[:56])}")
        result = src.fetch(source, force=args.force, quiet=args.quiet)
        if result.ok:
            print(f"    {green('ok')} {result.message}")
        else:
            failures += 1
            print(f"    {yellow('skip') if source.method == 'manual' else red('fail')}"
                  f" {result.message}")
    return 1 if failures and args.strict else 0


def cmd_extract(args) -> int:
    sources = src.load_sources()
    targets = [s for s in _targets(args.target, sources) if s.fetched]
    if not targets:
        print(yellow("Nothing fetched to extract. Run `flc fetch` first."))
        return 1
    total = 0
    notices = 0
    for source in targets:
        print(f"  {bold(source.id)}")
        result = extract_mod.extract(source, quiet=args.quiet)
        total += len(result.written)
        notices += result.rights_notices
        for path, why in result.skipped:
            print(dim(f"    skipped {path.name}: {why}"))
    print()
    print(f"  {green(str(total))} file(s) written to "
          f"{dim(str(extract_mod.LIBRARY.relative_to(REPO)))}/")
    if notices:
        print(dim(f"  {notices} third-party rights notice(s) seen; the figures "
                  f"they mark stay in the original PDFs and are not extracted."))
    return 0


def cmd_get(args) -> int:
    rc = cmd_fetch(args)
    print()
    cmd_extract(args)
    return rc


def cmd_study(args) -> int:
    modules = all_modules()
    module = resolve_module(args.module, modules)
    if module is None:
        print(red(f"No module matches {args.module!r}."))
        return 1
    sources = [s for s in src.load_sources().values() if module["id"] in s.modules]
    library = module_library(module)
    files = sorted(library.rglob("*.md")) if library.exists() else []
    exercises = [e for e in load_exercises().values() if e.module == module["id"]]
    progress = load_progress().get(module["id"], {})
    done = set(progress.get("read", []))

    print()
    print(bold(f"{module['id']} — {module['title']}"))
    if module.get("aim"):
        print(dim(textwrap.fill(module["aim"], 76)))
    print()
    print(bold("  Sources"))
    for s in sources:
        mark = green("●") if s.fetched else dim("○")
        print(f"    {mark} {s.title[:60]}")
        print(dim(f"      {s.institution} · {s.licence.get('name','?')}"))
    if not sources:
        print(dim("    none registered yet"))

    if files:
        print()
        print(bold(f"  Reading ({len(files)} file(s) in "
                   f"{library.relative_to(REPO)})"))
        for path in files[:40]:
            mark = green("✓") if path.stem in done else " "
            print(f"    {mark} {path.stem}")
        if len(files) > 40:
            print(dim(f"    … and {len(files) - 40} more"))
    elif sources:
        print()
        print(dim(f"  Nothing extracted yet — run: flc get {module['id']}"))

    if exercises:
        print()
        print(bold(f"  Verifiable exercises ({len(exercises)})"))
        for e in exercises:
            mark = green("✓") if e.id in set(progress.get("solved", [])) else " "
            print(f"    {mark} {e.id:<40} {dim(e.skill)}")
        print(dim(f"    flc show <id>    to see the brief"))
    print()
    return 0


def cmd_exercises(args) -> int:
    exercises = list(load_exercises().values())
    if args.module:
        exercises = [e for e in exercises
                     if args.module.upper() in e.module.upper()]
    if args.skill:
        exercises = [e for e in exercises if e.skill == args.skill]
    if not exercises:
        print("No exercise matches.")
        return 1
    solved = {e for m in load_progress().values() for e in m.get("solved", [])}
    print()
    by_skill: dict[str, list[Exercise]] = {}
    for e in exercises:
        by_skill.setdefault(e.skill, []).append(e)
    for skill in sorted(by_skill):
        print(bold(f"  {skill}"))
        for e in sorted(by_skill[skill], key=lambda e: e.id):
            mark = green("✓") if e.id in solved else " "
            level = dim(f"[{e.level}]") if e.level else ""
            print(f"    {mark} {e.id:<44} {dim(e.module):<14} {level}")
        print()
    print(dim(f"  {len(exercises)} exercise(s). "
              f"flc show <id> · flc check <id> answer.yml"))
    print()
    return 0


def cmd_show(args) -> int:
    exercises = load_exercises()
    exercise = exercises.get(args.exercise)
    if exercise is None:
        matches = [e for k, e in exercises.items() if args.exercise in k]
        if len(matches) != 1:
            print(red(f"No exercise called {args.exercise!r}."))
            print(dim("Run `flc exercises` for the list."))
            return 1
        exercise = matches[0]
    text = exercise.render_brief()
    if args.write:
        path = Path(args.write)
        path.write_text(exercise.template + "\n", encoding="utf-8")
        print(text)
        print()
        print(green(f"Answer template written to {path}"))
        return 0
    print()
    print(text)
    print()
    return 0


def cmd_check(args) -> int:
    exercises = load_exercises()
    exercise = exercises.get(args.exercise)
    if exercise is None:
        matches = [e for k, e in exercises.items() if args.exercise in k]
        if len(matches) != 1:
            print(red(f"No exercise called {args.exercise!r}."))
            return 1
        exercise = matches[0]

    path = Path(args.answer)
    if not path.exists():
        print(red(f"{path} does not exist."))
        print(dim(f"Get a template with: flc show {exercise.id} --write {path}"))
        return 1
    try:
        answer = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    except yaml.YAMLError as exc:
        print(red(f"{path} is not valid YAML:\n{exc}"))
        return 1

    try:
        result = check(exercise, answer)
    except ExerciseError as exc:
        print(red(str(exc)))
        return 1
    except Exception as exc:                                     # noqa: BLE001
        print(red(f"{type(exc).__name__}: {exc}"))
        print(dim("That is usually a notation slip in the answer file. "
                  f"Compare it with: flc show {exercise.id}"))
        return 1

    print()
    print(bold(f"{exercise.id} — {exercise.title}"))
    print()
    body = result.report
    if _COLOUR:
        body = body.replace("PASS", green("PASS")).replace("FAIL", red("FAIL"))
        body = body.replace("  ok  ", "  " + green("ok") + "  ")
        body = body.replace("WRONG", red("WRONG")).replace("MISSING",
                                                           yellow("MISSING"))
    print(body)
    print()
    if result.ok:
        progress = load_progress()
        entry = progress.setdefault(exercise.module or exercise.id, {})
        solved = set(entry.get("solved", []))
        solved.add(exercise.id)
        entry["solved"] = sorted(solved)
        save_progress(progress)
        print(green("  Recorded as solved."))
        print()
    return 0 if result.ok else 2


def cmd_read(args) -> int:
    modules = all_modules()
    module = resolve_module(args.module, modules)
    if module is None:
        print(red(f"No module matches {args.module!r}."))
        return 1
    progress = load_progress()
    entry = progress.setdefault(module["id"], {})
    read = set(entry.get("read", []))
    read.add(args.item)
    entry["read"] = sorted(read)
    save_progress(progress)
    print(green(f"Marked {args.item} as read in {module['id']}."))
    return 0


def cmd_progress(args) -> int:
    progress = load_progress()
    modules = all_modules()
    exercises = load_exercises()
    print()
    total_read = total_solved = 0
    for module in modules:
        entry = progress.get(module["id"], {})
        read, solved = len(entry.get("read", [])), len(entry.get("solved", []))
        available = len([e for e in exercises.values()
                         if e.module == module["id"]])
        library = module_library(module)
        files = len(list(library.rglob("*.md"))) if library.exists() else 0
        total_read += read
        total_solved += solved
        if not (read or solved or files):
            continue
        bar = ""
        if files:
            bar = f"read {read}/{files}"
        if available:
            bar += ("  " if bar else "") + f"solved {solved}/{available}"
        print(f"  {module['id']:<12} {module['title'][:38]:<40} {bar}")
    print()
    print(dim(f"  {total_read} file(s) read, {total_solved} exercise(s) solved."))
    print()
    return 0


def cmd_doctor(args) -> int:
    problems = 0
    print()
    print(bold("  Curriculum"))
    curriculum = load_curriculum()
    modules = all_modules(curriculum)
    ids = [m["id"] for m in modules]
    print(f"    {len(modules)} module(s), {len(set(ids))} unique id(s)")
    if len(ids) != len(set(ids)):
        print(red("    duplicate module ids"))
        problems += 1

    print()
    print(bold("  Sources"))
    sources = src.load_sources()
    unknown = {m for s in sources.values() for m in s.modules} - set(ids)
    print(f"    {len(sources)} registered, "
          f"{sum(1 for s in sources.values() if s.fetched)} fetched, "
          f"{sum(1 for s in sources.values() if s.redistributable)} openly licensed")
    if unknown:
        print(red(f"    sources point at unknown modules: "
                  f"{', '.join(sorted(unknown))}"))
        problems += 1
    orphans = [m for m in ids if not any(m in s.modules for s in sources.values())]
    if orphans:
        print(yellow(f"    modules with no source: {', '.join(orphans)}"))

    print()
    print(bold("  Exercises"))
    exercises = load_exercises()
    from .exercise import KINDS
    bad = [e.id for e in exercises.values() if e.kind not in KINDS]
    print(f"    {len(exercises)} exercise(s) across "
          f"{len({e.skill for e in exercises.values()})} skill(s)")
    if bad:
        print(red(f"    unknown checker kind: {', '.join(bad)}"))
        problems += 1
    no_module = [e.id for e in exercises.values() if e.module not in ids]
    if no_module:
        print(red(f"    exercises on unknown modules: {', '.join(no_module)}"))
        problems += 1

    print()
    print(bold("  Redistribution safety"))
    leaked = []
    for path in REPO.glob("courses/**/*.md"):
        text = path.read_text(encoding="utf-8", errors="ignore").lower()
        if "excluded from our creative commons" in text:
            leaked.append(path.relative_to(REPO))
    if leaked:
        print(red(f"    {len(leaked)} committed file(s) carry a third-party "
                  f"rights notice:"))
        for path in leaked[:5]:
            print(red(f"      {path}"))
        problems += 1
    else:
        print(green("    no committed file carries a third-party rights notice"))

    print()
    print((green("  All checks passed.") if not problems
           else red(f"  {problems} problem(s).")))
    print()
    return 1 if problems else 0


def cmd_verify_selftest(args) -> int:
    """Run the engine's own test suite, so a learner can trust a PASS."""
    import subprocess
    result = subprocess.run(
        [sys.executable, "-m", "pytest", str(REPO / "tests"), "-q"],
        cwd=REPO)
    return result.returncode


# --------------------------------------------------------------------------

def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="flc",
        description="A self-study linguistics curriculum that can mark your work.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=textwrap.dedent("""
            typical session:
              flc path                       see the whole curriculum
              flc get LING-103               fetch and extract its sources
              flc study LING-103             what to read, what to solve
              flc show phonology-... -w a.yml   read a brief, get a template
              flc check phonology-... a.yml     get it marked
        """))
    sub = parser.add_subparsers(dest="command")

    sub.add_parser("path", help="the whole curriculum, and what is fetched")\
        .set_defaults(func=cmd_path)

    p = sub.add_parser("sources", help="browse the source registry")
    p.add_argument("-m", "--module")
    p.add_argument("-l", "--language")
    p.add_argument("-k", "--kind")
    p.add_argument("-r", "--redistributable", action="store_true",
                   help="only openly licensed sources")
    p.set_defaults(func=cmd_sources)

    for name, func, helptext in (
            ("fetch", cmd_fetch, "download sources for a module or source id"),
            ("extract", cmd_extract, "convert fetched sources to readable text"),
            ("get", cmd_get, "fetch then extract, in one step")):
        p = sub.add_parser(name, help=helptext)
        p.add_argument("target", help="module id, source id, or 'all'")
        p.add_argument("-f", "--force", action="store_true")
        p.add_argument("-q", "--quiet", action="store_true")
        p.add_argument("--strict", action="store_true",
                       help="exit non-zero if anything failed")
        p.set_defaults(func=func)

    p = sub.add_parser("study", help="what to read and solve in a module")
    p.add_argument("module")
    p.set_defaults(func=cmd_study)

    p = sub.add_parser("exercises", help="list verifiable exercises")
    p.add_argument("-m", "--module")
    p.add_argument("-s", "--skill")
    p.set_defaults(func=cmd_exercises)

    p = sub.add_parser("show", help="print an exercise brief")
    p.add_argument("exercise")
    p.add_argument("-w", "--write", metavar="FILE",
                   help="also write the answer template to FILE")
    p.set_defaults(func=cmd_show)

    p = sub.add_parser("check", help="mark an answer file")
    p.add_argument("exercise")
    p.add_argument("answer")
    p.set_defaults(func=cmd_check)

    p = sub.add_parser("read", help="mark a reading as done")
    p.add_argument("module")
    p.add_argument("item")
    p.set_defaults(func=cmd_read)

    sub.add_parser("progress", help="what you have read and solved")\
        .set_defaults(func=cmd_progress)
    sub.add_parser("doctor", help="check the repository's own consistency")\
        .set_defaults(func=cmd_doctor)
    sub.add_parser("selftest", help="run the verification engine's test suite")\
        .set_defaults(func=cmd_verify_selftest)
    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    if not getattr(args, "func", None):
        return cmd_path(args)
    try:
        return args.func(args)
    except KeyboardInterrupt:
        return 130


if __name__ == "__main__":
    sys.exit(main())
