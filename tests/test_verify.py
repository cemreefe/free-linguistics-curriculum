"""Tests for the verification engine.

These are checks on the *checker*: if these pass, a learner can trust a PASS.
"""

import pytest

from flc.verify import features as F
from flc.verify import historical as H
from flc.verify import morphology as M
from flc.verify import phonology as P
from flc.verify import semantics as S
from flc.verify import syntax as Y
from flc.verify import transcription as T


# ---------------------------------------------------------------- features

def test_segments_describe_correctly():
    assert F.describe(F.parse_segment("p")) == "voiceless bilabial stop"
    assert F.describe(F.parse_segment("ŋ")) == "voiced velar nasal"
    assert F.describe(F.parse_segment("i")) == "high front unrounded vowel"
    assert "aspirated" in F.describe(F.parse_segment("pʰ"))
    assert "nasalized" in F.describe(F.parse_segment("ã"))


def test_affricates_stay_whole_with_a_tie_bar():
    segs = F.parse_string("t͡ʃɪkən")
    assert [str(s) for s in segs] == ["t͡ʃ", "ɪ", "k", "ə", "n"]


def test_bare_digraphs_are_clusters_unless_opted_in():
    assert len(F.parse_string("tʃi")) == 3
    assert len(F.parse_string("tʃi", digraphs=True)) == 2


def test_natural_classes_use_principled_features():
    eng = list("pbtdkgfvszʃʒθðmnŋlɹjwhiɪeɛæuʊoɔɑʌə")
    assert F.defining_features(list("mnŋ"), eng) == {"nasal": 1}
    assert F.defining_features(list("pbm"), eng) == {"continuant": -1, "labial": 1}
    assert F.defining_features(list("pi"), eng) is None, "not a natural class"


def test_feature_change_picks_the_economical_spelling():
    d = F.parse_segment("d").with_changes({"voice": -1})
    assert str(d) == "t"
    a = F.parse_segment("a").with_changes({"long": 1})
    assert str(a) == "aː", "should not become the featurally identical æː"


def test_conventions_differ_where_textbooks_differ():
    assert F.parse_segment("l", convention="hayes")["continuant"] == 1
    assert F.parse_segment("l", convention="spe")["continuant"] == -1


def test_registered_archiphonemes_are_never_used_as_spellings():
    with F.extra_symbols({"A": {"base": "ɑ", "features": {"back": 0}}}):
        assert "A" in F.BASE_TABLE
        assert str(F.parse_segment("d").with_changes({"voice": -1})) == "t"
    assert "A" not in F.BASE_TABLE


# --------------------------------------------------------------- phonology

@pytest.mark.parametrize("rule,ur,sr", [
    ("[-son] -> [-voice] / _ #", "hund", "hunt"),
    ("n -> [+labial, -coronal, +anterior, 0distributed] / _ [+labial]",
     "inpossible", "impossible"),
    ("V -> [+long] / _ [+voice] #", "bad", "baːd"),
    ("t -> ɾ / V _ V", "batɪŋ", "baɾɪŋ"),
    ("V -> 0 / V C _ C V", "kamila", "kamla"),
    ("0 -> ə / C _ C #", "aktr", "aktər"),
    ("C -> [alpha voice] / _ [alpha voice]", "asba", "azba"),
    ("V -> [+nasal] / _ N", "kant", "kãnt"),
    ("k -> s / _ {i,e}", "kikake", "sikase"),
])
def test_rules_apply(rule, ur, sr):
    assert P.derive(ur, [P.parse_rule(rule)]).surface == sr


def test_left_context_is_read_outward_in():
    rule = P.parse_rule("V -> 0 / V C _ C V")
    assert P.derive("kamila", [rule]).surface == "kamla"
    assert P.derive("kmila", [rule]).surface == "kmila", "left context unmet"


def test_crucial_ordering_is_detected():
    rules = P.parse_rules("""
        Raising: a -> ʌ / _ j [-voice]
        Flapping: {t,d} -> ɾ / {V,j} _ V
    """)
    data = [
        {"underlying": "rajt", "surface": "rʌjt", "gloss": "write"},
        {"underlying": "rajd", "surface": "rajd", "gloss": "ride"},
        {"underlying": "rajtɪŋ", "surface": "rʌjɾɪŋ", "gloss": "writing"},
        {"underlying": "rajdɪŋ", "surface": "rajɾɪŋ", "gloss": "riding"},
    ]
    report = P.check_analysis(rules, data)
    assert report.ok
    assert ("Raising", "Flapping") in report.crucial

    wrong = P.check_analysis(list(reversed(rules)), data)
    assert not wrong.ok
    assert wrong.correct == 3


def test_unfired_and_redundant_rules_are_reported():
    rules = P.parse_rules("""
        Devoicing: [-son] -> [-voice] / _ #
        Never: q -> ʔ / _ #
    """)
    data = [{"underlying": "hund", "surface": "hunt"}]
    report = P.check_analysis(rules, data)
    assert report.ok
    assert "Never" in report.unfired
    assert "Never" in report.redundant
    assert "Devoicing" not in report.redundant


def test_failure_explains_itself_featurally():
    rules = P.parse_rules("Devoicing: [-son] -> [-voice] / _ #")
    data = [{"underlying": "hund", "surface": "hund", "gloss": "dog"}]
    report = P.check_analysis(rules, data)
    assert not report.ok
    assert "voice" in report.items[0].divergence


def test_overgeneration_probe():
    rules = P.parse_rules("Voicing: t -> d / V _ V")
    report = P.check_analysis(
        rules, [{"underlying": "ata", "surface": "ada"}],
        overgeneration_probes=[{"underlying": "atta", "must_not_be": "adda"}])
    assert report.ok, "the probe should not fire here"


def test_vowel_harmony_with_an_archiphoneme():
    symbols = {"A": {"base": "ɑ", "features": {"back": 0, "front": 0}}}
    with F.extra_symbols(symbols):
        rules = P.parse_rules(
            "Harmony: A -> [alpha back, -alpha front] / [alpha back] C* _")
        assert P.derive("tɑloA", rules).surface == "tɑloɑ"
        assert P.derive("kylæA", rules).surface == "kylææ"


# -------------------------------------------------------------- morphology

FINNISH_DATA = [
    {"form": "tɑlo", "gloss": "house"},
    {"form": "tɑloɑ", "gloss": "house-PART"},
    {"form": "kylæ", "gloss": "village"},
    {"form": "kylææ", "gloss": "village-PART"},
]
FINNISH_ANSWER = {
    "symbols": {"A": {"base": "ɑ", "features": {"back": 0, "front": 0}}},
    "morphemes": [{"gloss": "house", "form": "tɑlo"},
                  {"gloss": "village", "form": "kylæ"},
                  {"gloss": "PART", "form": "A"}],
    "rules": ["Harmony: A -> [alpha back, -alpha front] / [alpha back] C* _"],
    "analysis": [{"surface": "tɑlo", "morphs": "tɑlo", "gloss": "house"},
                 {"surface": "tɑloɑ", "morphs": "tɑlo-A", "gloss": "house-PART"},
                 {"surface": "kylæ", "morphs": "kylæ", "gloss": "village"},
                 {"surface": "kylææ", "morphs": "kylæ-A", "gloss": "village-PART"}],
}


def test_correct_morphological_analysis_passes():
    report = M.check_morphology(FINNISH_ANSWER, FINNISH_DATA)
    assert report.ok, report.summary()


def test_generation_on_held_out_data():
    report = M.check_morphology(
        FINNISH_ANSWER, FINNISH_DATA,
        holdout=[{"form": "kylææ", "gloss": "village-PART"}])
    assert report.generated_ok == 1


def test_wrong_morpheme_form_is_caught():
    bad = dict(FINNISH_ANSWER)
    bad["morphemes"] = [{"gloss": "house", "form": "tɑlo"},
                        {"gloss": "village", "form": "kyla"},
                        {"gloss": "PART", "form": "A"}]
    report = M.check_morphology(bad, FINNISH_DATA)
    assert not report.ok
    assert any(i.kind == "inventory" for i in report.issues)


def test_missing_analysis_is_reported_as_a_coverage_gap():
    thin = dict(FINNISH_ANSWER)
    thin["analysis"] = FINNISH_ANSWER["analysis"][:2]
    report = M.check_morphology(thin, FINNISH_DATA)
    assert any(i.kind == "coverage" for i in report.issues)


# --------------------------------------------------------------- semantics

SIG = {"LOVE": S.parse_type("<e,<e,t>>"), "DOG": S.parse_type("<e,t>"),
       "BARK": S.parse_type("<e,t>"), "BROWN": S.parse_type("<e,t>"),
       "john": S.E, "mary": S.E}


def test_beta_reduction_and_capture_avoidance():
    term = S.parse("(lambda x_e. lambda y_e. LOVE(y)(x))(mary)(john)", SIG)
    result, steps = S.reduce_fully(term)
    assert S.render(result) == "LOVE(john)(mary)"
    assert len(steps) == 3

    inner = S.parse("lambda y_e. LOVE(y)(x)", SIG)
    captured = S.substitute(inner, "x", S.Var("y", S.E))
    assert S.render(captured) != "λy.LOVE(y)(y)", "y must be renamed"


def test_alpha_equivalence():
    assert S.equivalent("lambda x_e. DOG(x)", "lambda z_e. DOG(z)", SIG)
    assert not S.equivalent("lambda x_e. DOG(x)", "lambda x_e. BARK(x)", SIG)


def test_type_errors_name_the_clash():
    with pytest.raises(S.TypeError_) as exc:
        S.type_of(S.parse("DOG(BARK)", SIG), SIG)
    assert "type e" in str(exc.value)


def test_composition_of_a_quantified_sentence():
    tree = S.Node("S", [S.Node("DP", [S.Node("D", word="every"),
                                      S.Node("N", word="dog")]),
                        S.Node("VP", word="barks")])
    lexicon = {"dog": "lambda x_e. DOG(x)", "barks": "lambda x_e. BARK(x)",
               "every": "lambda P_<e,t>. lambda Q_<e,t>. forall x_e. (P(x) -> Q(x))"}
    S.compose(tree, lexicon, SIG)
    assert S.render(tree.denotation) == "∀x.(DOG(x) → BARK(x))"


def test_predicate_modification_fires_for_two_et_sisters():
    tree = S.Node("NP", [S.Node("AP", word="brown"), S.Node("N", word="dog")])
    S.compose(tree, {"brown": "lambda x_e. BROWN(x)",
                     "dog": "lambda x_e. DOG(x)"}, SIG)
    assert tree.rule == "Predicate Modification"


def test_composition_failure_is_explained():
    tree = S.Node("S", [S.Node("A", word="john"), S.Node("B", word="mary")])
    with pytest.raises(S.CompositionError) as exc:
        S.compose(tree, {"john": "john", "mary": "mary"}, SIG)
    assert "Predicate Modification" in str(exc.value)


# ------------------------------------------------------------------ syntax

REFLEXIVE = "[TP [DP John_i] [T' [T did] [VP [V criticise] [DP himself_i]]]]"


def test_c_command_is_asymmetric_where_it_should_be():
    tree = Y.parse_tree(REFLEXIVE)
    subject, object_ = tree.find("DP")
    assert subject.c_commands(object_)
    assert not object_.c_commands(subject)


def test_binding_principles_match_attested_judgements():
    data = [
        {"grammatical": True, "tree": REFLEXIVE},
        {"grammatical": False,
         "tree": "[TP [DP John_i] [T' [T did] [VP [V criticise] [DP him_i]]]]"},
        {"grammatical": False,
         "tree": "[TP [DP himself_i] [T' [T did] [VP [V criticise] [DP John_i]]]]"},
        {"grammatical": False,
         "tree": "[TP [DP he_i] [T' [T past] [VP [V said] [CP [C that] "
                 "[TP [DP John_i] [T' [T past] [VP left]]]]]]]"},
        {"grammatical": True,
         "tree": "[TP [DP John_i] [T' [T past] [VP [V said] [CP [C that] "
                 "[TP [DP Mary_j] [T' [T past] [VP [V criticise] "
                 "[DP him_i]]]]]]]]"},
    ]
    for result in Y.check_binding_dataset(data):
        assert result.agrees, f"{result.sentence}: {[d.reason for d in result.detail]}"


def test_constituency_claims():
    tree = Y.parse_tree(REFLEXIVE)
    assert Y.is_constituent(tree, "criticise himself")
    assert not Y.is_constituent(tree, "John did")


def test_movement_must_be_upward_and_island_free():
    good = Y.parse_tree("[CP [DP what_i] [C' [C did] [TP [DP you] "
                        "[VP [V see] [DP t_i]]]]]")
    assert Y.check_movement(good, "i").ok
    island = Y.parse_tree("[CP [DP what_i] [C' [C did] [TP [DP you] "
                          "[VP [V meet] [DP [D the] [NP [N man] "
                          "[CP_relative [C who] [VP [V bought] "
                          "[DP t_i]]]]]]]]]")
    assert not Y.check_movement(island, "i").ok


def test_malformed_trees_are_rejected():
    with pytest.raises(Y.TreeError):
        Y.parse_tree("[TP [DP John]")


# -------------------------------------------------------------- historical

def test_sound_changes_predict_reflexes():
    report = H.check_sound_changes(
        ["Lenition: [-voice, -son, -cont, -dr] -> [+voice] / V _ V"],
        [{"gloss": "life", "proto": "*vita", "reflexes": {"Spanish": "vida"}}],
        "Spanish")
    assert report.ok, report.summary()


def test_reconstruction_flags_unexplained_correspondences():
    cognates = [
        {"gloss": "two", "aligned": [["d", "d", "d"], ["u", "u", "v"]]},
        {"gloss": "ten", "aligned": [["d", "d", "d"], ["k", "k", "ɕ"]]},
    ]
    report = H.check_reconstruction(
        cognates, ["Latin", "Greek", "Sanskrit"], {"d : d : d": "d"})
    assert not report.ok
    assert len(report.unexplained) == 2


def test_reconstruction_flags_one_proto_for_two_correspondences():
    cognates = [
        {"gloss": "a", "aligned": [["p", "p", "p"]]},
        {"gloss": "b", "aligned": [["p", "b", "p"]]},
    ]
    report = H.check_reconstruction(
        cognates, ["L1", "L2", "L3"], {"p : p : p": "p", "p : b : p": "p"})
    assert report.conflicts


# ----------------------------------------------------------- transcription

def test_transcription_errors_are_reported_featurally():
    report = T.check_transcriptions(
        {"cat": "kæt", "ship": "sɪp"},
        {"cat": "kʰæt", "ship": "ʃɪp"})
    assert not report.ok
    text = report.summary()
    assert "spread_gl" in text
    assert "anterior" in text


def test_a_correct_transcription_passes():
    report = T.check_transcriptions({"cat": "kʰæt"}, {"cat": "kʰæt"})
    assert report.ok
