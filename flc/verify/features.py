"""
IPA segments <-> distinctive feature bundles.

The feature inventory follows Hayes, *Introductory Phonology* (2009), which is the
most widely used convention in current undergraduate teaching. Two places where
textbooks genuinely disagree are configurable, because a learner should never fail
a check for picking the convention their course happens to use:

  * laterals: Hayes treats /l/ as [+continuant]; SPE and much of the Kenstowicz
    tradition treat it as [-continuant].
  * laryngeals: Hayes treats /h/ and /ʔ/ as [-sonorant]; several intro texts
    treat them as [+sonorant].

Pass ``convention="spe"`` (or set ``feature_system:`` in an exercise) to flip both.

Feature values are +1, -1, or 0 (not applicable / unspecified). 0 never matches a
+ or - specification, so [+round] does not pick out /t/ merely because /t/ has no
rounding specification.
"""

from __future__ import annotations

import re
import unicodedata
from contextlib import contextmanager
from contextlib import contextmanager
from dataclasses import dataclass, field

# --------------------------------------------------------------------------
# The feature inventory, in the conventional display order.
# --------------------------------------------------------------------------

FEATURES = [
    # major class
    "syllabic", "consonantal", "sonorant", "approximant",
    # laryngeal
    "voice", "spread_gl", "constr_gl",
    # manner
    "continuant", "nasal", "strident", "lateral", "delayed_release",
    "tap", "trill",
    # place: labial
    "labial", "round", "labiodental",
    # place: coronal
    "coronal", "anterior", "distributed",
    # place: dorsal
    "dorsal", "high", "low", "front", "back", "tense",
    # place: pharyngeal / laryngeal
    "pharyngeal",
    # prosodic
    "long", "stress",
    # non-standard, but needed for English r-colouring
    "rhotic",
]

FEATURE_SET = set(FEATURES)

# Common abbreviations accepted in rule notation.
FEATURE_ALIASES = {
    "syl": "syllabic", "cons": "consonantal", "son": "sonorant",
    "approx": "approximant", "vce": "voice", "voiced": "voice",
    "sg": "spread_gl", "cg": "constr_gl", "spread": "spread_gl",
    "constricted": "constr_gl",
    "cont": "continuant", "nas": "nasal", "strid": "strident",
    "lat": "lateral", "dr": "delayed_release", "del_rel": "delayed_release",
    "lab": "labial", "rnd": "round", "rounded": "round",
    "labiodent": "labiodental", "cor": "coronal", "ant": "anterior",
    "dist": "distributed", "dors": "dorsal", "pharyngeal": "pharyngeal",
    "atr": "tense", "ATR": "tense",
}


def canonical_feature(name: str) -> str:
    key = name.strip().replace("-", "_").replace(" ", "_")
    if key in FEATURE_SET:
        return key
    low = key.lower()
    if low in FEATURE_SET:
        return low
    if low in FEATURE_ALIASES:
        return FEATURE_ALIASES[low]
    if key in FEATURE_ALIASES:
        return FEATURE_ALIASES[key]
    raise KeyError(f"unknown feature {name!r}")


# --------------------------------------------------------------------------
# Place and manner primitives, from which the consonant chart is generated.
# Generating the table beats typing ~200 bundles by hand: it is far harder to
# introduce a silent inconsistency.
# --------------------------------------------------------------------------

PLACE = {
    "bilabial":     {"labial": 1, "labiodental": -1, "coronal": -1, "dorsal": -1},
    "labiodental":  {"labial": 1, "labiodental": 1, "coronal": -1, "dorsal": -1},
    "dental":       {"labial": -1, "coronal": 1, "anterior": 1, "distributed": 1, "dorsal": -1},
    "alveolar":     {"labial": -1, "coronal": 1, "anterior": 1, "distributed": -1, "dorsal": -1},
    "postalveolar": {"labial": -1, "coronal": 1, "anterior": -1, "distributed": 1, "dorsal": -1},
    "retroflex":    {"labial": -1, "coronal": 1, "anterior": -1, "distributed": -1, "dorsal": -1},
    "alveolopalatal": {"labial": -1, "coronal": 1, "anterior": -1, "distributed": 1,
                       "dorsal": 1, "high": 1, "low": -1, "back": -1, "front": 1},
    "palatal":      {"labial": -1, "coronal": 1, "anterior": -1, "distributed": 1,
                     "dorsal": 1, "high": 1, "low": -1, "back": -1, "front": 1},
    "velar":        {"labial": -1, "coronal": -1, "dorsal": 1,
                     "high": 1, "low": -1, "back": 1, "front": -1},
    "uvular":       {"labial": -1, "coronal": -1, "dorsal": 1,
                     "high": -1, "low": -1, "back": 1, "front": -1},
    "pharyngeal":   {"labial": -1, "coronal": -1, "dorsal": -1, "pharyngeal": 1},
    "glottal":      {"labial": -1, "coronal": -1, "dorsal": -1, "pharyngeal": -1},
}

MANNER = {
    "plosive":   {"consonantal": 1, "sonorant": -1, "approximant": -1, "syllabic": -1,
                  "continuant": -1, "nasal": -1, "lateral": -1, "delayed_release": -1,
                  "tap": -1, "trill": -1},
    "affricate": {"consonantal": 1, "sonorant": -1, "approximant": -1, "syllabic": -1,
                  "continuant": -1, "nasal": -1, "lateral": -1, "delayed_release": 1,
                  "tap": -1, "trill": -1},
    "fricative": {"consonantal": 1, "sonorant": -1, "approximant": -1, "syllabic": -1,
                  "continuant": 1, "nasal": -1, "lateral": -1, "delayed_release": 1,
                  "tap": -1, "trill": -1},
    "lateral_fricative": {"consonantal": 1, "sonorant": -1, "approximant": -1, "syllabic": -1,
                          "continuant": 1, "nasal": -1, "lateral": 1, "delayed_release": 1,
                          "tap": -1, "trill": -1},
    "nasal":     {"consonantal": 1, "sonorant": 1, "approximant": -1, "syllabic": -1,
                  "continuant": -1, "nasal": 1, "lateral": -1, "strident": -1,
                  "tap": -1, "trill": -1},
    "trill":     {"consonantal": 1, "sonorant": 1, "approximant": 1, "syllabic": -1,
                  "continuant": 1, "nasal": -1, "lateral": -1, "strident": -1,
                  "tap": -1, "trill": 1},
    "tap":       {"consonantal": 1, "sonorant": 1, "approximant": 1, "syllabic": -1,
                  "continuant": 1, "nasal": -1, "lateral": -1, "strident": -1,
                  "tap": 1, "trill": -1},
    "approximant": {"consonantal": 1, "sonorant": 1, "approximant": 1, "syllabic": -1,
                    "continuant": 1, "nasal": -1, "lateral": -1, "strident": -1,
                    "tap": -1, "trill": -1},
    "lateral_approximant": {"consonantal": 1, "sonorant": 1, "approximant": 1, "syllabic": -1,
                            "continuant": 1, "nasal": -1, "lateral": 1, "strident": -1,
                            "tap": -1, "trill": -1},
    "glide":     {"consonantal": -1, "sonorant": 1, "approximant": 1, "syllabic": -1,
                  "continuant": 1, "nasal": -1, "lateral": -1, "strident": -1,
                  "tap": -1, "trill": -1},
}

# Stridency is a property of particular obstruents, not of place alone.
STRIDENT_SEGMENTS = set("szʃʒfvʂʐɕʑ") | {"t͡s", "d͡z", "t͡ʃ", "d͡ʒ", "t͡ɕ", "d͡ʑ", "ts", "dz", "tʃ", "dʒ"}

# (symbol, place, manner, voice)
_CONSONANTS = [
    # plosives
    ("p", "bilabial", "plosive", -1), ("b", "bilabial", "plosive", 1),
    ("t̪", "dental", "plosive", -1), ("d̪", "dental", "plosive", 1),
    ("t", "alveolar", "plosive", -1), ("d", "alveolar", "plosive", 1),
    ("ʈ", "retroflex", "plosive", -1), ("ɖ", "retroflex", "plosive", 1),
    ("c", "palatal", "plosive", -1), ("ɟ", "palatal", "plosive", 1),
    ("k", "velar", "plosive", -1), ("g", "velar", "plosive", 1),
    ("ɡ", "velar", "plosive", 1),
    ("q", "uvular", "plosive", -1), ("ɢ", "uvular", "plosive", 1),
    ("ʔ", "glottal", "plosive", -1),
    # nasals
    ("m", "bilabial", "nasal", 1), ("ɱ", "labiodental", "nasal", 1),
    ("n", "alveolar", "nasal", 1), ("n̪", "dental", "nasal", 1),
    ("ɳ", "retroflex", "nasal", 1), ("ɲ", "palatal", "nasal", 1),
    ("ŋ", "velar", "nasal", 1), ("ɴ", "uvular", "nasal", 1),
    # trills and taps
    ("ʙ", "bilabial", "trill", 1), ("r", "alveolar", "trill", 1),
    ("ʀ", "uvular", "trill", 1),
    ("ɾ", "alveolar", "tap", 1), ("ɽ", "retroflex", "tap", 1),
    # fricatives
    ("ɸ", "bilabial", "fricative", -1), ("β", "bilabial", "fricative", 1),
    ("f", "labiodental", "fricative", -1), ("v", "labiodental", "fricative", 1),
    ("θ", "dental", "fricative", -1), ("ð", "dental", "fricative", 1),
    ("s", "alveolar", "fricative", -1), ("z", "alveolar", "fricative", 1),
    ("ʃ", "postalveolar", "fricative", -1), ("ʒ", "postalveolar", "fricative", 1),
    ("ʂ", "retroflex", "fricative", -1), ("ʐ", "retroflex", "fricative", 1),
    ("ɕ", "alveolopalatal", "fricative", -1), ("ʑ", "alveolopalatal", "fricative", 1),
    ("ç", "palatal", "fricative", -1), ("ʝ", "palatal", "fricative", 1),
    ("x", "velar", "fricative", -1), ("ɣ", "velar", "fricative", 1),
    ("χ", "uvular", "fricative", -1), ("ʁ", "uvular", "fricative", 1),
    ("ħ", "pharyngeal", "fricative", -1), ("ʕ", "pharyngeal", "fricative", 1),
    ("h", "glottal", "fricative", -1), ("ɦ", "glottal", "fricative", 1),
    # lateral fricatives
    ("ɬ", "alveolar", "lateral_fricative", -1), ("ɮ", "alveolar", "lateral_fricative", 1),
    # approximants
    ("ʋ", "labiodental", "approximant", 1), ("ɹ", "alveolar", "approximant", 1),
    ("ɻ", "retroflex", "approximant", 1), ("j", "palatal", "glide", 1),
    ("ɰ", "velar", "approximant", 1), ("w", "velar", "glide", 1),
    ("ɥ", "palatal", "glide", 1),
    # lateral approximants
    ("l", "alveolar", "lateral_approximant", 1), ("l̪", "dental", "lateral_approximant", 1),
    ("ɭ", "retroflex", "lateral_approximant", 1), ("ʎ", "palatal", "lateral_approximant", 1),
    ("ʟ", "velar", "lateral_approximant", 1),
    # affricates (both tie-bar and bare digraph spellings)
    ("t͡s", "alveolar", "affricate", -1), ("d͡z", "alveolar", "affricate", 1),
    ("t͡ʃ", "postalveolar", "affricate", -1), ("d͡ʒ", "postalveolar", "affricate", 1),
    ("t͡ɕ", "alveolopalatal", "affricate", -1), ("d͡ʑ", "alveolopalatal", "affricate", 1),
    ("p͡f", "labiodental", "affricate", -1), ("t͡ɬ", "alveolar", "affricate", -1),
    ("k͡x", "velar", "affricate", -1),
]

# Vowels: (symbol, height, backness, round, tense)
# height in {high, mid_high, mid, mid_low, low}
_VOWELS = [
    ("i", "high", "front", -1, 1), ("y", "high", "front", 1, 1),
    ("ɨ", "high", "central", -1, 1), ("ʉ", "high", "central", 1, 1),
    ("ɯ", "high", "back", -1, 1), ("u", "high", "back", 1, 1),
    ("ɪ", "mid_high", "front", -1, -1), ("ʏ", "mid_high", "front", 1, -1),
    ("ʊ", "mid_high", "back", 1, -1),
    ("e", "mid_high", "front", -1, 1), ("ø", "mid_high", "front", 1, 1),
    ("ɘ", "mid_high", "central", -1, 1), ("ɵ", "mid_high", "central", 1, 1),
    ("ɤ", "mid_high", "back", -1, 1), ("o", "mid_high", "back", 1, 1),
    ("ə", "mid", "central", -1, -1),
    ("ɚ", "mid", "central", -1, -1), ("ɝ", "mid_low", "central", -1, -1),
    ("ɛ", "mid_low", "front", -1, -1), ("œ", "mid_low", "front", 1, -1),
    ("ɜ", "mid_low", "central", -1, -1), ("ɞ", "mid_low", "central", 1, -1),
    ("ʌ", "mid_low", "back", -1, -1), ("ɔ", "mid_low", "back", 1, -1),
    ("æ", "low", "front", -1, -1), ("ɐ", "mid_low", "central", -1, -1),
    ("a", "low", "front", -1, -1), ("ɶ", "low", "front", 1, -1),
    ("ɑ", "low", "back", -1, -1), ("ɒ", "low", "back", 1, -1),
]

_VOWEL_HEIGHT = {
    "high":     {"high": 1, "low": -1},
    "mid_high": {"high": -1, "low": -1},
    "mid":      {"high": -1, "low": -1},
    "mid_low":  {"high": -1, "low": -1},
    "low":      {"high": -1, "low": 1},
}
_VOWEL_BACKNESS = {
    "front":   {"front": 1, "back": -1},
    "central": {"front": -1, "back": -1},
    "back":    {"front": -1, "back": 1},
}


def _build_table() -> dict[str, dict[str, int]]:
    table: dict[str, dict[str, int]] = {}
    for sym, place, manner, voice in _CONSONANTS:
        bundle = {f: 0 for f in FEATURES}
        bundle.update(MANNER[manner])
        bundle.update(PLACE[place])
        bundle["voice"] = voice
        bundle["spread_gl"] = 1 if sym in ("h", "ɦ") else -1
        bundle["constr_gl"] = 1 if sym == "ʔ" else -1
        bundle["round"] = 1 if sym in ("w", "ɥ") else -1
        if sym in ("w",):  # labial-velar: doubly articulated
            bundle["labial"] = 1
        if "strident" not in MANNER[manner]:
            bundle["strident"] = 1 if sym in STRIDENT_SEGMENTS else -1
        bundle["long"] = -1
        bundle["stress"] = 0
        table[sym] = bundle

    for sym, height, backness, rnd, tense in _VOWELS:
        bundle = {f: 0 for f in FEATURES}
        bundle.update({
            "syllabic": 1, "consonantal": -1, "sonorant": 1, "approximant": 1,
            "continuant": 1, "nasal": -1, "lateral": -1, "strident": -1,
            "delayed_release": 0, "tap": -1, "trill": -1,
            "voice": 1, "spread_gl": -1, "constr_gl": -1,
            "coronal": -1, "dorsal": 1, "pharyngeal": -1,
            "labial": 1 if rnd == 1 else -1, "labiodental": -1,
            "round": rnd, "tense": tense, "long": -1, "stress": -1,
        })
        bundle.update(_VOWEL_HEIGHT[height])
        bundle.update(_VOWEL_BACKNESS[backness])
        if sym in ("ɚ", "ɝ"):
            bundle["rhotic"] = 1
        table[sym] = bundle
    return table


BASE_TABLE = _build_table()

# Diacritics, applied after the base segment is looked up.
DIACRITICS: dict[str, dict[str, int]] = {
    "\u02B0": {"spread_gl": 1},                     # aspirated
    "\u02BC": {"constr_gl": 1},                     # ejective
    "\u02B2": {"dorsal": 1, "high": 1, "front": 1, "back": -1},   # palatalized
    "\u02B7": {"labial": 1, "round": 1},            # labialized
    "\u02E0": {"dorsal": 1, "high": 1, "back": 1, "front": -1},   # velarized
    "\u02E4": {"pharyngeal": 1, "low": 1},          # pharyngealized
    "\u0303": {"nasal": 1},                         # nasalized
    "\u0325": {"voice": -1},                        # voiceless
    "\u032C": {"voice": 1},                         # voiced
    "\u0329": {"syllabic": 1},                      # syllabic
    "\u032F": {"syllabic": -1},                     # non-syllabic
    "\u0308": {"front": -1, "back": -1},            # centralized
    "\u031F": {"anterior": 1},                      # advanced
    "\u0320": {"anterior": -1},                     # retracted
    "\u0324": {"spread_gl": 1, "voice": 1},         # breathy
    "\u0330": {"constr_gl": 1, "voice": 1},         # creaky
    "\u02D0": {"long": 1},                          # long
    "\u02D1": {"long": 1},                          # half-long
    "\u0301": {"stress": 1},                        # acute
    "\u02C8": {"stress": 1},                        # primary stress
    "\u02CC": {"stress": -1},                       # secondary stress
    "\u02DE": {"rhotic": 1},                        # r-coloured
}

# Bare-digraph spellings of affricates. Consulted only when a caller opts in,
# because "ts" is genuinely ambiguous between an affricate and a /t/+/s/ cluster;
# datasets that mean the affricate should use a tie bar.
DIGRAPH_ALIASES = {
    "ts": "t\u0361s", "dz": "d\u0361z", "t\u0283": "t\u0361\u0283",
    "d\u0292": "d\u0361\u0292", "t\u0255": "t\u0361\u0255",
    "d\u0291": "d\u0361\u0291", "pf": "p\u0361f",
    "t\u026C": "t\u0361\u026C", "kx": "k\u0361x",
}

LENGTH_MARKS = {"\u02D0", "\u02D1"}
STRESS_MARKS = {"\u02C8", "\u02CC"}
TIE_BARS = {"\u0361", "\u035C"}

# Characters that attach to a preceding base segment when scanning a string.
_COMBINING = set(DIACRITICS) | TIE_BARS

# Table keyed by NFD form, so a longest-match scan finds "t\u0361\u0283" before "t".
_NFD_TABLE: dict[str, str] = {}
_MAX_KEY = 1

#: Symbols added by :func:`register_symbol`. They are never chosen as the
#: spelling of a fully specified segment, since they exist to be resolved away.
_REGISTERED: set[str] = set()


def _reindex() -> None:
    global _NFD_TABLE, _MAX_KEY
    _NFD_TABLE = {unicodedata.normalize("NFD", k): k for k in BASE_TABLE}
    _MAX_KEY = max(len(k) for k in _NFD_TABLE)


_reindex()


def register_symbol(symbol: str, spec: dict[str, int] | str,
                    base: str | None = None) -> None:
    """Add a symbol to the segment inventory.

    Used for archiphonemes and other underspecified underlying segments - the
    /A/ of a vowel-harmony analysis, the /N/ of an unspecified nasal. Features
    left unmentioned are 0 (unspecified), which is what makes them archiphonemes:
    a rule must fill them in before the segment can be spelled.
    """
    if isinstance(spec, str):
        spec = parse_bundle(spec)
    bundle = dict(BASE_TABLE[base]) if base else {f: 0 for f in FEATURES}
    bundle.update({canonical_feature(f): v for f, v in spec.items()})
    BASE_TABLE[symbol] = bundle
    _REGISTERED.add(symbol)
    _reindex()


def unregister_symbol(symbol: str) -> None:
    BASE_TABLE.pop(symbol, None)
    _REGISTERED.discard(symbol)
    _reindex()


@contextmanager
def extra_symbols(mapping: dict | None):
    """Temporarily extend the inventory with exercise-declared symbols.

    Each value is either a feature spec, or ``{"base": "ɑ", "features": {...}}``
    to start from an existing segment and unspecify or override some features.
    """
    added: list[str] = []
    try:
        for sym, spec in (mapping or {}).items():
            if isinstance(spec, dict) and "base" in spec:
                register_symbol(sym, spec.get("features", {}), spec["base"])
            else:
                register_symbol(sym, spec)
            added.append(sym)
        yield
    finally:
        for sym in added:
            unregister_symbol(sym)


@dataclass(frozen=True)
class Segment:
    """One IPA segment with its resolved feature bundle."""
    symbol: str
    features: dict[str, int] = field(hash=False, compare=True)

    def __getitem__(self, feature: str) -> int:
        return self.features[canonical_feature(feature)]

    def matches(self, spec: dict[str, int]) -> bool:
        return all(self.features.get(f, 0) == v for f, v in spec.items())

    def with_changes(self, spec: dict[str, int]) -> "Segment":
        """Apply a feature change, naming the result as economically as possible.

        Prefers to keep this segment's own base symbol plus a diacritic, so that
        /a/ + [+long] is written "aː" and not the featurally identical "æː".
        """
        new = dict(self.features)
        new.update({canonical_feature(f): v for f, v in spec.items()})
        if new == self.features:
            return self
        # An exact plain symbol is the best name for the result (/d/ + [-voice]
        # is "t", not "d" with a devoicing diacritic).
        exact = exact_symbol(new)
        if exact is not None:
            return Segment(exact, new)
        # Otherwise keep this segment's own base and add diacritics, so /a/ plus
        # [+long] is "aː" and not the featurally identical "æː".
        rebuilt = _respell(self.symbol, new)
        return Segment(rebuilt if rebuilt else nearest_symbol(new), new)

    def __str__(self) -> str:
        return self.symbol


class UnknownSegment(ValueError):
    pass


def _apply_convention(bundle: dict[str, int], symbol: str, convention: str) -> dict[str, int]:
    if convention == "spe":
        if bundle.get("lateral") == 1 and bundle.get("sonorant") == 1:
            bundle["continuant"] = -1
        if symbol in ("h", "\u0266", "\u0294"):
            bundle["sonorant"] = 1
    return bundle


def _match_base(nfd: str, start: int, digraphs: bool) -> tuple[str, int] | None:
    """Longest base-segment match in ``nfd`` at ``start``; returns (table key, end)."""
    upper = min(len(nfd), start + _MAX_KEY + 2)
    for end in range(upper, start, -1):
        chunk = nfd[start:end]
        if chunk in _NFD_TABLE:
            return _NFD_TABLE[chunk], end
        if digraphs:
            composed = unicodedata.normalize("NFC", chunk)
            if composed in DIGRAPH_ALIASES:
                return DIGRAPH_ALIASES[composed], end
    return None


def parse_segment(text: str, convention: str = "hayes", digraphs: bool = True) -> Segment:
    """Resolve a single IPA segment (base plus any diacritics) to a feature bundle."""
    nfd = unicodedata.normalize("NFD", text)
    hit = _match_base(nfd, 0, digraphs)
    if hit is None:
        raise UnknownSegment(f"unknown IPA segment: {text!r}")
    base, end = hit
    bundle = dict(BASE_TABLE[base])
    for ch in nfd[end:]:
        if ch in DIACRITICS:
            bundle.update(DIACRITICS[ch])
        elif ch in TIE_BARS:
            continue
        else:
            raise UnknownSegment(
                f"unknown diacritic {ch!r} (U+{ord(ch):04X}) in {text!r}")
    bundle = _apply_convention(bundle, base, convention)
    return Segment(unicodedata.normalize("NFC", nfd), bundle)


def parse_string(text: str, convention: str = "hayes",
                 digraphs: bool = False) -> list[Segment]:
    """Segment an IPA string into a list of Segments.

    Greedy longest-match, so tie-barred affricates and diacritic clusters stay
    whole. Spaces, ".", and hyphens are dropped. Set ``digraphs=True`` to read a
    bare "ts"/"t\u0283" as an affricate rather than as a cluster.
    """
    nfd = unicodedata.normalize("NFD", text)
    out: list[Segment] = []
    i = 0
    while i < len(nfd):
        if nfd[i] in " .-\u200b":
            i += 1
            continue
        hit = _match_base(nfd, i, digraphs)
        if hit is None:
            raise UnknownSegment(
                f"could not parse {nfd[i]!r} (U+{ord(nfd[i]):04X}) "
                f"at position {i} of {text!r}")
        base, end = hit
        bundle = dict(BASE_TABLE[base])
        while end < len(nfd) and nfd[end] in _COMBINING:
            if nfd[end] in DIACRITICS:
                bundle.update(DIACRITICS[nfd[end]])
            end += 1
        bundle = _apply_convention(bundle, base, convention)
        out.append(Segment(unicodedata.normalize("NFC", nfd[i:end]), bundle))
        i = end
    return out


#: Symbols added by :func:`register_symbol`; never chosen as the spelling of a
#: fully specified segment, since they exist precisely to be resolved away.
_REGISTERED: set[str] = set()


def exact_symbol(bundle: dict[str, int]) -> str | None:
    """The first plain IPA symbol whose features are exactly ``bundle``."""
    for sym, feats in BASE_TABLE.items():
        if sym in _REGISTERED:
            continue
        if all(feats.get(f, 0) == bundle.get(f, 0) for f in FEATURES):
            return sym
    return None


def _respell(symbol: str, bundle: dict[str, int]) -> str | None:
    """Re-spell ``symbol`` so its features equal ``bundle``, using diacritics.

    Returns None when the change is not expressible as a diacritic on this base -
    e.g. a place change, where a different symbol really is wanted.
    """
    nfd = unicodedata.normalize("NFD", symbol)
    hit = _match_base(nfd, 0, True)
    if hit is None:
        return None
    base, end = hit
    candidate = dict(BASE_TABLE[base])
    marks = ""
    for ch in nfd[end:]:
        if ch in DIACRITICS:
            candidate.update(DIACRITICS[ch])
            marks += ch
        elif ch in TIE_BARS:
            marks += ch
    # Which optional diacritics would close the remaining gap?
    for mark in ("\u0303", "\u02D0", "\u02B0", "\u02BC", "\u0329",
                 "\u0325", "\u032C", "\u02B2", "\u02B7"):
        need = {f: v for f, v in DIACRITICS[mark].items()
                if candidate.get(f, 0) != v and bundle.get(f, 0) == v}
        if need and need == DIACRITICS[mark]:
            candidate.update(DIACRITICS[mark])
            marks += mark
    # And drop marks whose effect the change has undone.
    if all(candidate.get(f, 0) == bundle.get(f, 0) for f in FEATURES):
        return unicodedata.normalize("NFC", base + marks)
    return None


def nearest_symbol(bundle: dict[str, int]) -> str:
    """Find the IPA symbol whose bundle is closest to ``bundle``.

    Used after a rule changes features, to name the resulting segment.
    Diacritic-bearing results are reconstructed where a plain symbol will not do.
    """
    best_sym, best_cost = None, None
    for sym, feats in BASE_TABLE.items():
        if sym in _REGISTERED:
            continue
        cost = sum(1 for f in FEATURES if feats.get(f, 0) != bundle.get(f, 0))
        if best_cost is None or cost < best_cost:
            best_sym, best_cost = sym, cost
    if best_cost == 0:
        return best_sym
    # Try to express the residue with diacritics we know about.
    residue = {f: bundle.get(f, 0) for f in FEATURES
               if BASE_TABLE[best_sym].get(f, 0) != bundle.get(f, 0)}
    suffix = ""
    for mark, effect in (("̃", {"nasal": 1}), ("ː", {"long": 1}),
                         ("ʰ", {"spread_gl": 1}), ("ʼ", {"constr_gl": 1}),
                         ("̩", {"syllabic": 1}), ("̥", {"voice": -1})):
        if all(residue.get(f) == v for f, v in effect.items()):
            suffix += mark
            for f in effect:
                residue.pop(f, None)
    return unicodedata.normalize("NFC", best_sym + suffix)


def feature_diff(a: Segment, b: Segment) -> dict[str, tuple[int, int]]:
    """Features on which two segments differ, as {feature: (a_value, b_value)}."""
    return {f: (a.features.get(f, 0), b.features.get(f, 0))
            for f in FEATURES if a.features.get(f, 0) != b.features.get(f, 0)}


def describe(seg: Segment) -> str:
    """A short articulatory description, for feedback messages."""
    f = seg.features
    if f.get("syllabic") == 1 and f.get("consonantal") == -1:
        height = "high" if f["high"] == 1 else "low" if f["low"] == 1 else "mid"
        back = "front" if f["front"] == 1 else "back" if f["back"] == 1 else "central"
        rnd = "rounded" if f["round"] == 1 else "unrounded"
        marks = []
        if f.get("nasal") == 1:
            marks.append("nasalized")
        if f.get("long") == 1:
            marks.append("long")
        if f.get("stress") == 1:
            marks.append("stressed")
        prefix = (" ".join(marks) + " ") if marks else ""
        return f"{prefix}{height} {back} {rnd} vowel"
    voice = "voiced" if f.get("voice") == 1 else "voiceless"
    place = _place_name(f)
    manner = _manner_name(f)
    extra = []
    if f.get("spread_gl") == 1:
        extra.append("aspirated")
    if f.get("constr_gl") == 1 and manner != "glottal stop":
        extra.append("ejective")
    if f.get("long") == 1:
        extra.append("long")
    prefix = (" ".join(extra) + " ") if extra else ""
    return f"{prefix}{voice} {place} {manner}".strip()


def _place_name(f: dict[str, int]) -> str:
    if f.get("labial") == 1 and f.get("labiodental") == 1:
        return "labiodental"
    if f.get("labial") == 1 and f.get("dorsal") == 1:
        return "labial-velar"
    if f.get("labial") == 1:
        return "bilabial"
    if f.get("coronal") == 1 and f.get("dorsal") == 1:
        return "palatal"
    if f.get("coronal") == 1:
        if f.get("anterior") == 1:
            return "dental" if f.get("distributed") == 1 else "alveolar"
        return "postalveolar" if f.get("distributed") == 1 else "retroflex"
    if f.get("dorsal") == 1:
        return "velar" if f.get("high") == 1 else "uvular"
    if f.get("pharyngeal") == 1:
        return "pharyngeal"
    return "glottal"


def _manner_name(f: dict[str, int]) -> str:
    if f.get("nasal") == 1:
        return "nasal"
    if f.get("trill") == 1:
        return "trill"
    if f.get("tap") == 1:
        return "tap"
    if f.get("lateral") == 1:
        return "lateral fricative" if f.get("sonorant") == -1 else "lateral approximant"
    if f.get("sonorant") == -1:
        if f.get("continuant") == 1:
            return "fricative"
        return "affricate" if f.get("delayed_release") == 1 else "stop"
    if f.get("consonantal") == -1:
        return "glide"
    return "approximant"


# --------------------------------------------------------------------------
# Feature bundle notation: "[+voice, -continuant]" or "[+voi -cont]"
# --------------------------------------------------------------------------

_BUNDLE_ITEM = re.compile(r"([+\-−0])\s*([A-Za-z_][A-Za-z_ ]*)")


def parse_bundle(text: str) -> dict[str, int]:
    """Parse ``[+voice, -continuant]`` into ``{'voice': 1, 'continuant': -1}``."""
    inner = text.strip()
    if inner.startswith("["):
        inner = inner[1:]
    if inner.endswith("]"):
        inner = inner[:-1]
    spec: dict[str, int] = {}
    for sign, name in _BUNDLE_ITEM.findall(inner):
        value = 1 if sign == "+" else (0 if sign == "0" else -1)
        spec[canonical_feature(name)] = value
    if not spec and inner.strip():
        raise ValueError(f"could not parse feature bundle {text!r}")
    return spec


def format_bundle(spec: dict[str, int]) -> str:
    parts = [("+" if v == 1 else "0" if v == 0 else "-") + f for f, v in spec.items()]
    return "[" + ", ".join(parts) + "]"


def natural_class(spec: dict[str, int], inventory: list[str] | None = None,
                  convention: str = "hayes") -> list[str]:
    """Every symbol in ``inventory`` (default: the whole table) matching ``spec``."""
    syms = inventory if inventory is not None else list(BASE_TABLE)
    out = []
    for s in syms:
        try:
            seg = parse_segment(s, convention)
        except UnknownSegment:
            continue
        if seg.matches(spec):
            out.append(s)
    return out


# Features a linguist would reach for first, when several specs pick out the
# same set. Place-node and major-class features outrank their dependants.
_FEATURE_PREFERENCE = {
    "syllabic": 0, "consonantal": 0, "sonorant": 0, "approximant": 1,
    "voice": 0, "continuant": 0, "nasal": 0, "lateral": 0,
    "labial": 0, "coronal": 0, "dorsal": 0,
    "high": 1, "low": 1, "back": 1, "front": 1, "round": 1,
    "strident": 1, "delayed_release": 1, "spread_gl": 1, "constr_gl": 1,
    "tense": 1, "long": 1, "stress": 1, "tap": 2, "trill": 2,
    "anterior": 2, "distributed": 3, "labiodental": 3, "pharyngeal": 2,
}


def defining_features(symbols: list[str], inventory: list[str],
                      convention: str = "hayes") -> dict[str, int] | None:
    """Smallest feature spec picking out exactly ``symbols`` from ``inventory``.

    Returns None when the set is not a natural class over this inventory - which
    is itself one of the more useful things a learner can discover. Among specs of
    equal size the one built from the most standard features is preferred, so
    /p b m/ comes back as [+labial, -dorsal] rather than [-labiodental, -dorsal].
    """
    from itertools import combinations

    target = set(symbols)
    if not target <= set(inventory):
        raise ValueError("symbols must be drawn from the inventory")
    segs = {s: parse_segment(s, convention) for s in inventory}

    shared: dict[str, int] = {}
    for f in FEATURES:
        vals = {segs[s].features.get(f, 0) for s in target}
        if len(vals) == 1:
            v = vals.pop()
            if v != 0:
                shared[f] = v
    if {s for s in inventory if segs[s].matches(shared)} != target:
        return None

    names = list(shared)
    for size in range(1, min(len(names), 5) + 1):
        best, best_cost = None, None
        for combo in combinations(names, size):
            trial = {f: shared[f] for f in combo}
            if {s for s in inventory if segs[s].matches(trial)} != target:
                continue
            cost = sum(_FEATURE_PREFERENCE.get(f, 2) for f in combo)
            if best_cost is None or cost < best_cost:
                best, best_cost = trial, cost
        if best is not None:
            return best

    # More than five features needed: fall back to greedy pruning.
    minimal = dict(shared)
    for f in sorted(minimal, key=lambda k: -_FEATURE_PREFERENCE.get(k, 2)):
        trial = {k: v for k, v in minimal.items() if k != f}
        if {s for s in inventory if segs[s].matches(trial)} == target:
            del minimal[f]
    return minimal
