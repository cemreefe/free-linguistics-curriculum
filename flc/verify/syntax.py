"""
Syntactic trees: bracket parsing, structural relations, and binding theory.

The point is not to parse sentences - it is to check claims a learner makes
*about* a structure they have drawn, which is what a syntax problem set actually
grades. Given a labelled bracketing it will:

  * report dominance, sisterhood, precedence and c-command between any two nodes;
  * check X-bar well-formedness (every phrase has a head; no more than binary
    branching, unless the exercise allows otherwise);
  * evaluate Binding Principles A, B and C against the coindexations drawn, and
    compare the prediction with the attested grammaticality judgement - so a
    wrong tree announces itself;
  * check that a movement chain obeys c-command and does not cross an island.

Bracket notation::

    [TP [DP John_i ] [T' [T did ] [VP [V criticise ] [DP himself_i ] ] ] ]

An index is written with an underscore on a terminal, or on a label as ``DP-i``.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field


class TreeError(ValueError):
    pass


@dataclass
class Tree:
    label: str
    children: list["Tree"] = field(default_factory=list)
    index: str | None = None
    parent: "Tree | None" = field(default=None, repr=False, compare=False)

    # ---- basic shape -----------------------------------------------------

    @property
    def is_leaf(self) -> bool:
        return not self.children

    @property
    def category(self) -> str:
        """The label without a bar level or index: DP, T', V0 all give D/T/V."""
        base = self.label.split("-")[0]
        return re.sub(r"(''|'|°|P|max|\d)$", "", base) or base

    def leaves(self) -> list["Tree"]:
        if self.is_leaf:
            return [self]
        return [leaf for c in self.children for leaf in c.leaves()]

    def nodes(self) -> list["Tree"]:
        out = [self]
        for c in self.children:
            out.extend(c.nodes())
        return out

    def find(self, label: str) -> list["Tree"]:
        return [n for n in self.nodes() if n.label == label]

    def find_index(self, index: str) -> list["Tree"]:
        return [n for n in self.nodes() if n.index == index]

    @property
    def text(self) -> str:
        return " ".join(leaf.label for leaf in self.leaves())

    # ---- structural relations -------------------------------------------

    def path_to_root(self) -> list["Tree"]:
        out, node = [], self
        while node is not None:
            out.append(node)
            node = node.parent
        return out

    def dominates(self, other: "Tree") -> bool:
        return self is not other and self in other.path_to_root()

    def sisters(self) -> list["Tree"]:
        if self.parent is None:
            return []
        return [c for c in self.parent.children if c is not self]

    def c_commands(self, other: "Tree") -> bool:
        """Standard definition: neither dominates the other, and the first
        branching node dominating self also dominates other."""
        if self is other or self.dominates(other) or other.dominates(self):
            return False
        node = self.parent
        while node is not None and len(node.children) < 2:
            node = node.parent
        return node is not None and node.dominates(other)

    def precedes(self, other: "Tree") -> bool:
        order = self.root().leaves()
        mine = [order.index(l) for l in self.leaves()]
        theirs = [order.index(l) for l in other.leaves()]
        return bool(mine) and bool(theirs) and max(mine) < min(theirs)

    def root(self) -> "Tree":
        return self.path_to_root()[-1]

    def depth(self) -> int:
        return len(self.path_to_root()) - 1

    # ---- display ---------------------------------------------------------

    def bracket(self) -> str:
        tag = self.label + (f"_{self.index}" if self.index else "")
        if self.is_leaf:
            return tag
        return "[" + tag + " " + " ".join(c.bracket() for c in self.children) + "]"

    def pretty(self, indent: int = 0) -> str:
        tag = self.label + (f"_{self.index}" if self.index else "")
        line = "  " * indent + tag
        if self.is_leaf:
            return line
        return "\n".join([line] + [c.pretty(indent + 1) for c in self.children])

    def __str__(self) -> str:
        return self.bracket()


# --------------------------------------------------------------------------
# Parsing
# --------------------------------------------------------------------------

_INDEX_RE = re.compile(r"^(.*?)(?:_|-)([ijkmn]|\d+)$")


def _split_label(token: str) -> tuple[str, str | None]:
    m = _INDEX_RE.match(token)
    if m and m.group(1):
        return m.group(1), m.group(2)
    return token, None


def parse_tree(text: str) -> Tree:
    """Parse labelled bracketing into a Tree, linking parents."""
    tokens = re.findall(r"\[|\]|[^\s\[\]]+", text.strip())
    if not tokens:
        raise TreeError("empty tree")
    stack: list[Tree] = []
    root: Tree | None = None

    i = 0
    while i < len(tokens):
        tok = tokens[i]
        if tok == "[":
            if i + 1 >= len(tokens) or tokens[i + 1] in "[]":
                raise TreeError("a bracket must be followed by a label")
            label, index = _split_label(tokens[i + 1])
            node = Tree(label, index=index)
            if stack:
                node.parent = stack[-1]
                stack[-1].children.append(node)
            else:
                if root is not None:
                    raise TreeError("more than one root node")
                root = node
            stack.append(node)
            i += 2
            continue
        if tok == "]":
            if not stack:
                raise TreeError("unbalanced ']'")
            stack.pop()
            i += 1
            continue
        label, index = _split_label(tok)
        leaf = Tree(label, index=index)
        if not stack:
            raise TreeError(f"terminal {tok!r} outside any bracket")
        leaf.parent = stack[-1]
        stack[-1].children.append(leaf)
        i += 1

    if stack:
        raise TreeError("unbalanced '[' — {} bracket(s) left open".format(len(stack)))
    if root is None:
        raise TreeError("no root node")
    return root


# --------------------------------------------------------------------------
# X-bar well-formedness
# --------------------------------------------------------------------------

@dataclass
class Finding:
    node: str
    message: str


def check_xbar(tree: Tree, max_branching: int = 2,
               require_heads: bool = True) -> list[Finding]:
    """Structural sanity checks on a drawn tree."""
    out: list[Finding] = []
    for node in tree.nodes():
        if node.is_leaf:
            continue
        if len(node.children) > max_branching:
            out.append(Finding(node.label,
                               f"{node.label} has {len(node.children)} daughters; "
                               f"this exercise allows at most {max_branching}"))
    if require_heads:
        for node in tree.nodes():
            if node.is_leaf or not node.label.endswith("P"):
                continue
            if not _has_head(node):
                out.append(Finding(
                    node.label,
                    f"{node.label} contains no head of category {node.category} — "
                    f"every phrase should be a projection of some head"))
    return out


def _has_head(phrase: Tree) -> bool:
    want = phrase.category
    for node in phrase.nodes():
        if node is phrase:
            continue
        if node.category == want and (node.is_leaf or not node.label.endswith("P")):
            return True
    return False


# --------------------------------------------------------------------------
# Binding theory
# --------------------------------------------------------------------------

DEFAULT_ANAPHORS = {
    "himself", "herself", "itself", "themselves", "myself", "yourself",
    "ourselves", "yourselves", "oneself", "each other", "eachother",
    "one another", "sich", "zich", "kendisi", "kendini", "sig", "se",
}
DEFAULT_PRONOUNS = {
    "he", "him", "his", "she", "her", "hers", "it", "its", "they", "them",
    "their", "i", "me", "my", "we", "us", "our", "you", "your",
}


def _binding_domain(node: Tree) -> Tree:
    """The smallest clause (TP/S/IP/CP) containing ``node``; the root otherwise."""
    for ancestor in node.path_to_root()[1:]:
        if ancestor.label in ("TP", "IP", "S", "CP"):
            return ancestor
    return node.root()


@dataclass
class BindingResult:
    element: str
    index: str | None
    principle: str
    satisfied: bool
    reason: str


def check_binding(tree: Tree,
                  anaphors: set[str] | None = None,
                  pronouns: set[str] | None = None) -> list[BindingResult]:
    """Evaluate Principles A, B and C over the coindexations in the tree.

    A: an anaphor must be bound in its binding domain.
    B: a pronoun must be free in its binding domain.
    C: an R-expression must be free everywhere.
    """
    anaphors = {a.lower() for a in (anaphors or DEFAULT_ANAPHORS)}
    pronouns = {p.lower() for p in (pronouns or DEFAULT_PRONOUNS)}
    results: list[BindingResult] = []

    nominals = [n for n in tree.leaves()]
    for leaf in nominals:
        word = leaf.label.lower()
        binders = [o for o in nominals
                   if o is not leaf and o.index and o.index == leaf.index
                   and o.c_commands(leaf)]
        domain = _binding_domain(leaf)
        local = [b for b in binders if domain.dominates(b) or b is domain]

        if word in anaphors:
            ok = bool(local)
            reason = (f"bound by {local[0].label} within {domain.label}"
                      if ok else
                      f"nothing coindexed c-commands it inside {domain.label}")
            results.append(BindingResult(leaf.label, leaf.index, "A", ok, reason))
        elif word in pronouns:
            ok = not local
            reason = ("free in its binding domain" if ok else
                      f"bound by {local[0].label} inside {domain.label}, "
                      f"which Principle B forbids")
            results.append(BindingResult(leaf.label, leaf.index, "B", ok, reason))
        elif leaf.index:
            ok = not binders
            reason = ("free" if ok else
                      f"bound by {binders[0].label}, which Principle C forbids")
            results.append(BindingResult(leaf.label, leaf.index, "C", ok, reason))
    return results


def predicts_grammatical(tree: Tree, **kw) -> bool:
    return all(r.satisfied for r in check_binding(tree, **kw))


@dataclass
class BindingCheck:
    sentence: str
    attested: bool
    predicted: bool
    agrees: bool
    detail: list[BindingResult]


def check_binding_dataset(items: list[dict], **kw) -> list[BindingCheck]:
    """Compare binding-theory predictions with attested judgements.

    Each item: ``{"tree": "[TP ...]", "grammatical": true, "sentence": "..."}``.
    A mismatch means the tree, the indices, or the theory is wrong - which is
    exactly the thing a learner needs told.
    """
    out = []
    for item in items:
        tree = parse_tree(item["tree"])
        results = check_binding(tree, **kw)
        predicted = all(r.satisfied for r in results)
        attested = bool(item.get("grammatical", True))
        out.append(BindingCheck(
            sentence=item.get("sentence", tree.text),
            attested=attested, predicted=predicted,
            agrees=predicted == attested, detail=results))
    return out


# --------------------------------------------------------------------------
# Movement
# --------------------------------------------------------------------------

DEFAULT_ISLANDS = {
    "CP_relative": "relative clause",
    "AdjunctP": "adjunct",
    "CoordP": "coordinate structure",
    "DP_complex": "complex NP",
}


@dataclass
class ChainResult:
    ok: bool
    messages: list[str]


def check_movement(tree: Tree, index: str,
                   islands: dict[str, str] | None = None) -> ChainResult:
    """Check a movement chain marked by a shared index.

    Requires the higher copy to c-command the lower, and reports any island node
    crossed between them.
    """
    islands = islands or DEFAULT_ISLANDS
    members = tree.find_index(index)
    msgs: list[str] = []
    if len(members) < 2:
        return ChainResult(False, [f"index {index} marks only {len(members)} "
                                   f"position(s); a chain needs at least two"])
    members.sort(key=lambda n: n.depth())
    head, *rest = members
    ok = True
    for tail in rest:
        if not head.c_commands(tail):
            ok = False
            msgs.append(f"the higher copy ({head.label}) does not c-command the "
                        f"lower one ({tail.label}); movement must be upward")
            continue
        # Nodes crossed are those between the lower copy and the lowest node
        # containing both copies - not those the higher copy dominates, which
        # for a terminal is nothing at all.
        upward = tail.path_to_root()
        above_head = head.path_to_root()
        lca = next((n for n in upward if n in above_head), tree)
        crossed = [n for n in upward[:upward.index(lca)]
                   if n is not tail and n.label in islands]
        for node in crossed:
            ok = False
            msgs.append(f"the chain crosses a {islands[node.label]} island "
                        f"({node.label})")
    if ok:
        msgs.append(f"chain {index}: {len(members)} positions, upward, no island "
                    f"crossed")
    return ChainResult(ok, msgs)


# --------------------------------------------------------------------------
# Constituency
# --------------------------------------------------------------------------

def is_constituent(tree: Tree, words: str) -> bool:
    """Is the given word string a constituent of this tree?"""
    want = words.split()
    return any(n.leaves() and [l.label for l in n.leaves()] == want
               for n in tree.nodes())


def constituents(tree: Tree) -> list[str]:
    seen, out = set(), []
    for node in tree.nodes():
        text = node.text
        if text not in seen:
            seen.add(text)
            out.append(text)
    return out


def check_constituency_claims(tree: Tree, claims: list[dict]) -> list[dict]:
    """Check claims of the form {"string": "the dog", "constituent": true}."""
    out = []
    for claim in claims:
        got = is_constituent(tree, claim["string"])
        want = bool(claim.get("constituent", True))
        out.append({"string": claim["string"], "claimed": want,
                    "in_tree": got, "agrees": got == want,
                    "test": claim.get("test", "")})
    return out
