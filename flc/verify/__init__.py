"""
The verification engine.

Each module checks one kind of linguistic analysis mechanically, so that a
learner working without an instructor can find out whether they are right.

  features       IPA segments <-> distinctive features; natural classes
  phonology      ordered rules, derivations, crucial ordering, redundancy
  morphology     segmentation, glossing, generation on held-out data
  semantics      typed lambda calculus, beta reduction, tree composition
  syntax         trees, c-command, binding theory, movement locality
  historical     sound change and the comparative method
  transcription  IPA transcription marked feature by feature

The engine diagnoses; it does not solve. Where an answer is wrong it says which
form breaks, at which segment, and on which feature - and then stops, because
working out the fix is the part that teaches.
"""

from . import features, historical, morphology, phonology, semantics, syntax, transcription  # noqa: F401

__all__ = ["features", "phonology", "morphology", "semantics", "syntax",
           "historical", "transcription"]
