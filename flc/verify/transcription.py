"""
IPA transcription checking with feature-level feedback.

Marking a transcription right or wrong teaches nothing. What a learner needs is
*which feature* they missed: that they heard the place but not the voicing, that
they are consistently missing aspiration, that they transcribed a tap as a stop.
This module aligns an attempt against a reference and reports exactly that, plus
a per-feature error profile across a whole set - which is how you find out that
your problem is vowel height rather than "transcription".
"""

from __future__ import annotations

from collections import Counter
from dataclasses import dataclass, field

from .features import FEATURES, Segment, describe, feature_diff, parse_string
from .historical import align


@dataclass
class SegmentError:
    position: int
    attempt: str | None
    reference: str | None
    features: dict[str, tuple[int, int]] = field(default_factory=dict)

    def describe(self) -> str:
        if self.attempt is None:
            return f"position {self.position}: omitted {self.reference}"
        if self.reference is None:
            return f"position {self.position}: inserted {self.attempt}"
        detail = ", ".join(
            f"{f} should be {'+' if b == 1 else '-' if b == -1 else '0'}"
            for f, (a, b) in list(self.features.items())[:3])
        return (f"position {self.position}: wrote {self.attempt}, "
                f"expected {self.reference} — {detail}")


@dataclass
class TranscriptionResult:
    item: str
    attempt: str
    reference: str
    errors: list[SegmentError]
    segments: int

    @property
    def correct(self) -> int:
        return self.segments - len([e for e in self.errors])

    @property
    def ok(self) -> bool:
        return not self.errors


@dataclass
class TranscriptionReport:
    results: list[TranscriptionResult]

    @property
    def ok(self) -> bool:
        return all(r.ok for r in self.results)

    def feature_profile(self) -> list[tuple[str, int]]:
        """Which features you get wrong most often, across the whole set."""
        counter: Counter = Counter()
        for result in self.results:
            for err in result.errors:
                for feature in err.features:
                    counter[feature] += 1
                if err.attempt is None:
                    counter["(omission)"] += 1
                elif err.reference is None:
                    counter["(insertion)"] += 1
        return counter.most_common()

    def summary(self) -> str:
        total = sum(r.segments for r in self.results)
        wrong = sum(len(r.errors) for r in self.results)
        lines = [("PASS  " if self.ok else "FAIL  ")
                 + f"{total - wrong}/{total} segments correct across "
                 + f"{len(self.results)} item(s)"]
        for result in self.results:
            if result.ok:
                continue
            lines.append("")
            lines.append(f"  {result.item or result.reference}: "
                         f"wrote [{result.attempt}], expected [{result.reference}]")
            for err in result.errors:
                lines.append("    " + err.describe())
        profile = [(f, n) for f, n in self.feature_profile() if n > 1]
        if profile:
            lines.append("")
            lines.append("  Recurring error pattern (worth drilling):")
            for feature, count in profile[:6]:
                lines.append(f"    {feature}: {count} time(s)")
        return "\n".join(lines)


def compare(attempt: str, reference: str, item: str = "",
            convention: str = "hayes",
            ignore: set[str] | None = None,
            digraphs: bool = True) -> TranscriptionResult:
    """Align one transcription against a reference and locate the errors.

    ``digraphs`` defaults to True here, unlike elsewhere: people type "dʒ" for
    an affricate far more often than they reach for a tie bar, and marking that
    wrong would teach typing rather than phonetics.
    """
    ignore = ignore or set()
    a = parse_string(attempt, convention, digraphs)
    b = parse_string(reference, convention, digraphs)
    errors: list[SegmentError] = []
    for i, (x, y) in enumerate(align(a, b), start=1):
        if x is None or y is None:
            errors.append(SegmentError(i, str(x) if x else None,
                                       str(y) if y else None))
            continue
        if str(x) == str(y):
            continue
        diff = {f: v for f, v in feature_diff(x, y).items() if f not in ignore}
        if not diff:
            continue
        errors.append(SegmentError(i, str(x), str(y), diff))
    return TranscriptionResult(item, attempt, reference, errors, len(b))


def check_transcriptions(attempts: dict[str, str], reference: dict[str, str],
                         convention: str = "hayes",
                         ignore: set[str] | None = None,
                         digraphs: bool = True) -> TranscriptionReport:
    """Check a set of transcriptions keyed by item (a word, or a file name)."""
    results = []
    for key, ref in reference.items():
        got = attempts.get(key)
        if got is None:
            continue
        results.append(compare(got, ref, key, convention, ignore, digraphs))
    return TranscriptionReport(results)
