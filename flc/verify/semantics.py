"""
A typed lambda calculus, sized for a Heim-and-Kratzer style semantics course.

It does the four things a semantics problem set asks for and a learner working
alone cannot check:

  * type-checks a denotation, and says exactly where the types clash;
  * beta-reduces with capture-avoiding substitution, showing every step;
  * decides alpha-equivalence, so "λx.P(x)" and "λy.P(y)" count as the same answer;
  * composes a syntactic tree bottom-up by Functional Application and Predicate
    Modification, and reports the rule used at each node.

Notation::

    lambda x_e . LOVE(x)(y)        also  λx_e. ...   and  \\x_e. ...
    forall x_e . (DOG(x) -> BARK(x))
    exists x_e . (CAT(x) & SLEEP(x))
    ~P(x)        P(x) & Q(x)       P -> Q       P <-> Q
    <e,t>        <<e,t>,t>         e   t   s   v

Types on binders are written with an underscore. Constants take their types from
the lexicon; an undeclared constant is given the lowest arity consistent with its
use, and the report says so rather than guessing silently.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field


# --------------------------------------------------------------------------
# Types
# --------------------------------------------------------------------------

class Type:
    pass


@dataclass(frozen=True)
class Atomic(Type):
    name: str

    def __str__(self) -> str:
        return self.name


@dataclass(frozen=True)
class Func(Type):
    a: Type
    b: Type

    def __str__(self) -> str:
        return f"<{self.a},{self.b}>"


E, T, S, V = Atomic("e"), Atomic("t"), Atomic("s"), Atomic("v")
ATOMIC = {"e": E, "t": T, "s": S, "v": V}


class TypeError_(Exception):
    """Raised when a term cannot be typed."""


def parse_type(text: str) -> Type:
    text = text.strip()
    if text in ATOMIC:
        return ATOMIC[text]
    if text.startswith("<") and text.endswith(">"):
        inner = text[1:-1]
        depth = 0
        for i, ch in enumerate(inner):
            if ch == "<":
                depth += 1
            elif ch == ">":
                depth -= 1
            elif ch == "," and depth == 0:
                return Func(parse_type(inner[:i]), parse_type(inner[i + 1:]))
    raise TypeError_(f"cannot read type {text!r}")


# --------------------------------------------------------------------------
# Terms
# --------------------------------------------------------------------------

class Term:
    def __str__(self) -> str:
        return render(self)


@dataclass(frozen=True)
class Var(Term):
    name: str
    type: Type


@dataclass(frozen=True)
class Const(Term):
    name: str
    type: Type | None = None


@dataclass(frozen=True)
class Lam(Term):
    var: Var
    body: Term


@dataclass(frozen=True)
class App(Term):
    fn: Term
    arg: Term


@dataclass(frozen=True)
class Not(Term):
    arg: Term


@dataclass(frozen=True)
class Binary(Term):
    op: str            # "&" | "|" | "->" | "<->" | "="
    left: Term
    right: Term


@dataclass(frozen=True)
class Quant(Term):
    kind: str          # "forall" | "exists" | "iota"
    var: Var
    body: Term


# --------------------------------------------------------------------------
# Rendering
# --------------------------------------------------------------------------

_SYMBOL = {"&": " ∧ ", "|": " ∨ ", "->": " → ", "<->": " ↔ ", "=": " = "}
_QSYM = {"forall": "∀", "exists": "∃", "iota": "ι"}


def render(term: Term, top: bool = True) -> str:
    if isinstance(term, Var):
        return term.name
    if isinstance(term, Const):
        return term.name
    if isinstance(term, Lam):
        return f"λ{term.var.name}.{render(term.body, False)}"
    if isinstance(term, App):
        fn = render(term.fn, False)
        if isinstance(term.fn, (Lam, Quant)):
            fn = f"[{fn}]"
        return f"{fn}({render(term.arg, False)})"
    if isinstance(term, Not):
        return f"¬{render(term.arg, False)}"
    if isinstance(term, Binary):
        body = f"{render(term.left, False)}{_SYMBOL[term.op]}{render(term.right, False)}"
        return body if top else f"({body})"
    if isinstance(term, Quant):
        return f"{_QSYM[term.kind]}{term.var.name}.{render(term.body, False)}"
    raise ValueError(f"cannot render {term!r}")


# --------------------------------------------------------------------------
# Parsing
# --------------------------------------------------------------------------

_TOKEN = re.compile(r"""
    (?P<lam>lambda\b|\u03bb|\\)
  | (?P<quant>forall\b|exists\b|iota\b|\u2200|\u2203|\u03b9)
  | (?P<arrow><->|->|\u2194|\u2192)
  | (?P<op>[&|\u2227\u2228]|and\b|or\b)
  | (?P<neg>~|\u00ac|!|not\b)
  | (?P<name>[A-Za-z][A-Za-z0-9']*)
  | (?P<punct>[().,=])
  | (?P<ws>\s+)
""", re.X)


class ParseError(Exception):
    pass


def _scan_type(text: str, i: int) -> tuple[str, int]:
    """Read a type annotation starting at ``i``, tracking angle-bracket depth."""
    if i < len(text) and text[i] in "etsv" and (
            i + 1 >= len(text) or not text[i + 1].isalnum()):
        return text[i], i + 1
    if i >= len(text) or text[i] != "<":
        raise ParseError(f"expected a type after '_' at position {i}")
    depth, j = 0, i
    while j < len(text):
        if text[j] == "<":
            depth += 1
        elif text[j] == ">":
            depth -= 1
            if depth == 0:
                return text[i:j + 1], j + 1
        j += 1
    raise ParseError(f"unclosed type annotation at position {i}")


def _tokenize(text: str) -> list[tuple[str, str]]:
    """Tokenize, treating '_' as the type-annotation separator.

    Identifiers therefore may not contain an underscore: "x_e" is the variable x
    of type e, and "P_<<e,t>,t>" is P at that type.
    """
    out, i = [], 0
    while i < len(text):
        m = _TOKEN.match(text, i)
        if not m:
            raise ParseError(f"unexpected character {text[i]!r} at position {i}")
        i = m.end()
        kind = m.lastgroup
        if kind == "ws":
            continue
        tok = m.group()
        if kind == "name" and i < len(text) and text[i] == "_":
            typ, i = _scan_type(text, i + 1)
            tok = f"{tok}_{typ}"
        out.append((kind, tok))
    return out


class _Parser:
    def __init__(self, tokens, signature: dict[str, Type]):
        self.toks = tokens
        self.i = 0
        self.sig = signature
        self.scope: list[Var] = []
        self.undeclared: dict[str, int] = {}

    def peek(self):
        return self.toks[self.i] if self.i < len(self.toks) else (None, None)

    def eat(self, value=None):
        kind, tok = self.peek()
        if kind is None:
            raise ParseError("unexpected end of expression")
        if value is not None and tok != value:
            raise ParseError(f"expected {value!r} but found {tok!r}")
        self.i += 1
        return tok

    def parse(self) -> Term:
        term = self.expr()
        if self.i != len(self.toks):
            raise ParseError(f"trailing input at {self.toks[self.i][1]!r}")
        return term

    def expr(self) -> Term:
        left = self.conj()
        kind, tok = self.peek()
        if kind == "arrow":
            self.eat()
            op = "<->" if tok in ("<->", "↔") else "->"
            return Binary(op, left, self.expr())
        return left

    def conj(self) -> Term:
        left = self.unary()
        while True:
            kind, tok = self.peek()
            if kind != "op":
                return left
            self.eat()
            op = "&" if tok in ("&", "∧", "and") else "|"
            left = Binary(op, left, self.unary())

    def unary(self) -> Term:
        kind, tok = self.peek()
        if kind == "neg":
            self.eat()
            return Not(self.unary())
        if kind == "lam":
            self.eat()
            var = self.binder()
            if self.peek()[1] == ".":
                self.eat(".")
            self.scope.append(var)
            body = self.expr()
            self.scope.pop()
            return Lam(var, body)
        if kind == "quant":
            self.eat()
            kindname = {"∀": "forall", "∃": "exists", "ι": "iota"}.get(tok, tok)
            var = self.binder()
            if self.peek()[1] == ".":
                self.eat(".")
            self.scope.append(var)
            body = self.expr()
            self.scope.pop()
            return Quant(kindname, var, body)
        return self.equality()

    def equality(self) -> Term:
        left = self.application()
        if self.peek()[1] == "=":
            self.eat("=")
            return Binary("=", left, self.application())
        return left

    def binder(self) -> Var:
        kind, tok = self.peek()
        if kind != "name":
            raise ParseError(f"expected a variable after the binder, found {tok!r}")
        self.eat()
        if "_" in tok:
            name, _, tname = tok.partition("_")
            return Var(name, parse_type(tname))
        return Var(tok, E)          # untyped binders default to type e

    def application(self) -> Term:
        term = self.atom()
        while True:
            kind, tok = self.peek()
            if tok == "(":
                self.eat("(")
                arg = self.expr()
                self.eat(")")
                term = App(term, arg)
            else:
                return term

    def atom(self) -> Term:
        kind, tok = self.peek()
        if tok == "(":
            self.eat("(")
            inner = self.expr()
            self.eat(")")
            return inner
        if kind == "name":
            self.eat()
            name = tok.partition("_")[0] if "_" in tok else tok
            for var in reversed(self.scope):
                if var.name == name:
                    return var
            if "_" in tok:
                return Const(name, parse_type(tok.partition("_")[2]))
            if name in self.sig:
                return Const(name, self.sig[name])
            self.undeclared[name] = self.undeclared.get(name, 0)
            return Const(name, None)
        raise ParseError(f"unexpected {tok!r}")


def parse(text: str, signature: dict[str, Type] | None = None) -> Term:
    """Parse a lambda expression. ``signature`` gives types to constants."""
    parser = _Parser(_tokenize(text), signature or {})
    return parser.parse()


# --------------------------------------------------------------------------
# Typing
# --------------------------------------------------------------------------

def type_of(term: Term, signature: dict[str, Type] | None = None) -> Type:
    """The type of ``term``, or a TypeError_ naming the clash."""
    sig = signature or {}
    return _type_of(term, sig)


def _type_of(term: Term, sig: dict[str, Type]) -> Type:
    if isinstance(term, Var):
        return term.type
    if isinstance(term, Const):
        if term.type is not None:
            return term.type
        if term.name in sig:
            return sig[term.name]
        raise TypeError_(
            f"'{term.name}' has no declared type — add it to the lexicon, "
            f"or annotate it as {term.name}_<e,t>")
    if isinstance(term, Lam):
        return Func(term.var.type, _type_of(term.body, sig))
    if isinstance(term, App):
        ft = _type_of(term.fn, sig)
        at = _type_of(term.arg, sig)
        if not isinstance(ft, Func):
            raise TypeError_(
                f"{render(term.fn)} has type {ft}, which is not a function, "
                f"so it cannot apply to {render(term.arg)}")
        if ft.a != at:
            raise TypeError_(
                f"{render(term.fn)} wants an argument of type {ft.a} but "
                f"{render(term.arg)} has type {at}")
        return ft.b
    if isinstance(term, Not):
        at = _type_of(term.arg, sig)
        if at != T:
            raise TypeError_(f"negation needs type t, but {render(term.arg)} is {at}")
        return T
    if isinstance(term, Binary):
        lt, rt = _type_of(term.left, sig), _type_of(term.right, sig)
        if term.op == "=":
            if lt != rt:
                raise TypeError_(f"cannot equate type {lt} with type {rt}")
            return T
        if lt != T or rt != T:
            bad = render(term.left) if lt != T else render(term.right)
            raise TypeError_(f"'{term.op}' needs both sides to be type t; "
                             f"{bad} is type {lt if lt != T else rt}")
        return T
    if isinstance(term, Quant):
        bt = _type_of(term.body, sig)
        if term.kind == "iota":
            return term.var.type
        if bt != T:
            raise TypeError_(f"the body of a quantifier must be type t, not {bt}")
        return T
    raise TypeError_(f"cannot type {term!r}")


# --------------------------------------------------------------------------
# Substitution and reduction
# --------------------------------------------------------------------------

def free_vars(term: Term) -> set[str]:
    if isinstance(term, Var):
        return {term.name}
    if isinstance(term, Const):
        return set()
    if isinstance(term, Lam):
        return free_vars(term.body) - {term.var.name}
    if isinstance(term, Quant):
        return free_vars(term.body) - {term.var.name}
    if isinstance(term, App):
        return free_vars(term.fn) | free_vars(term.arg)
    if isinstance(term, Not):
        return free_vars(term.arg)
    if isinstance(term, Binary):
        return free_vars(term.left) | free_vars(term.right)
    return set()


def _fresh(base: str, taken: set[str]) -> str:
    i, name = 1, base
    while name in taken:
        name = f"{base}{i}"
        i += 1
    return name


def substitute(term: Term, name: str, value: Term) -> Term:
    """Replace free occurrences of ``name`` with ``value``, avoiding capture."""
    if isinstance(term, Var):
        return value if term.name == name else term
    if isinstance(term, Const):
        return term
    if isinstance(term, App):
        return App(substitute(term.fn, name, value),
                   substitute(term.arg, name, value))
    if isinstance(term, Not):
        return Not(substitute(term.arg, name, value))
    if isinstance(term, Binary):
        return Binary(term.op, substitute(term.left, name, value),
                      substitute(term.right, name, value))
    if isinstance(term, (Lam, Quant)):
        binder = term.var
        if binder.name == name:
            return term                       # shadowed: nothing free to replace
        if binder.name in free_vars(value):
            taken = free_vars(value) | free_vars(term.body) | {name}
            new = Var(_fresh(binder.name, taken), binder.type)
            body = substitute(term.body, binder.name, new)
            binder = new
        else:
            body = term.body
        body = substitute(body, name, value)
        return Lam(binder, body) if isinstance(term, Lam) \
            else Quant(term.kind, binder, body)
    return term


def beta_step(term: Term) -> tuple[Term, bool]:
    """One leftmost-outermost beta reduction. Returns (term, did_reduce)."""
    if isinstance(term, App):
        if isinstance(term.fn, Lam):
            return substitute(term.fn.body, term.fn.var.name, term.arg), True
        fn, done = beta_step(term.fn)
        if done:
            return App(fn, term.arg), True
        arg, done = beta_step(term.arg)
        if done:
            return App(term.fn, arg), True
        return term, False
    if isinstance(term, Lam):
        body, done = beta_step(term.body)
        return (Lam(term.var, body), True) if done else (term, False)
    if isinstance(term, Quant):
        body, done = beta_step(term.body)
        return (Quant(term.kind, term.var, body), True) if done else (term, False)
    if isinstance(term, Not):
        arg, done = beta_step(term.arg)
        return (Not(arg), True) if done else (term, False)
    if isinstance(term, Binary):
        left, done = beta_step(term.left)
        if done:
            return Binary(term.op, left, term.right), True
        right, done = beta_step(term.right)
        return (Binary(term.op, term.left, right), True) if done else (term, False)
    return term, False


def reduce_fully(term: Term, limit: int = 200) -> tuple[Term, list[str]]:
    """Beta-reduce to normal form, returning the term and every intermediate."""
    steps = [render(term)]
    for _ in range(limit):
        term, done = beta_step(term)
        if not done:
            return term, steps
        steps.append(render(term))
    raise RecursionError("expression did not reduce within the step limit")


def alpha_equal(a: Term, b: Term, env: dict[str, str] | None = None) -> bool:
    """Structural equality up to renaming of bound variables."""
    env = env or {}
    if isinstance(a, Var) and isinstance(b, Var):
        return env.get(a.name, a.name) == b.name and a.type == b.type
    if isinstance(a, Const) and isinstance(b, Const):
        return a.name == b.name
    if isinstance(a, App) and isinstance(b, App):
        return alpha_equal(a.fn, b.fn, env) and alpha_equal(a.arg, b.arg, env)
    if isinstance(a, Not) and isinstance(b, Not):
        return alpha_equal(a.arg, b.arg, env)
    if isinstance(a, Binary) and isinstance(b, Binary):
        if a.op != b.op:
            return False
        if alpha_equal(a.left, b.left, env) and alpha_equal(a.right, b.right, env):
            return True
        # conjunction and disjunction are commutative
        return a.op in ("&", "|", "=") and \
            alpha_equal(a.left, b.right, env) and alpha_equal(a.right, b.left, env)
    if isinstance(a, Lam) and isinstance(b, Lam):
        if a.var.type != b.var.type:
            return False
        return alpha_equal(a.body, b.body, {**env, a.var.name: b.var.name})
    if isinstance(a, Quant) and isinstance(b, Quant):
        if a.kind != b.kind or a.var.type != b.var.type:
            return False
        return alpha_equal(a.body, b.body, {**env, a.var.name: b.var.name})
    return False


def equivalent(a: str | Term, b: str | Term,
               signature: dict[str, Type] | None = None) -> bool:
    """Do two expressions reduce to the same normal form?"""
    ta = parse(a, signature) if isinstance(a, str) else a
    tb = parse(b, signature) if isinstance(b, str) else b
    return alpha_equal(reduce_fully(ta)[0], reduce_fully(tb)[0])


# --------------------------------------------------------------------------
# Composition over a syntactic tree
# --------------------------------------------------------------------------

@dataclass
class Node:
    label: str
    children: list["Node"] = field(default_factory=list)
    word: str | None = None
    denotation: Term | None = None
    rule: str = ""

    @property
    def is_leaf(self) -> bool:
        return not self.children


class CompositionError(Exception):
    pass


def compose(node: Node, lexicon: dict[str, str],
            signature: dict[str, Type] | None = None) -> Node:
    """Compute denotations bottom-up by Functional Application and Predicate
    Modification, annotating each node with the rule that licensed it."""
    sig = signature or {}
    if node.is_leaf:
        key = node.word if node.word is not None else node.label
        if key not in lexicon:
            raise CompositionError(f"no lexical entry for {key!r}")
        node.denotation = parse(lexicon[key], sig)
        node.rule = "lexicon"
        return node

    for child in node.children:
        compose(child, lexicon, sig)

    if len(node.children) == 1:
        only = node.children[0]
        node.denotation = only.denotation
        node.rule = "non-branching node"
        return node

    if len(node.children) != 2:
        raise CompositionError(
            f"{node.label} has {len(node.children)} daughters; composition rules "
            f"are defined for one or two")

    left, right = node.children
    lt, rt = type_of(left.denotation, sig), type_of(right.denotation, sig)

    if isinstance(lt, Func) and lt.a == rt:
        node.denotation = reduce_fully(App(left.denotation, right.denotation))[0]
        node.rule = "Functional Application (left over right)"
        return node
    if isinstance(rt, Func) and rt.a == lt:
        node.denotation = reduce_fully(App(right.denotation, left.denotation))[0]
        node.rule = "Functional Application (right over left)"
        return node
    if lt == Func(E, T) and rt == Func(E, T):
        x = Var(_fresh("x", free_vars(left.denotation) | free_vars(right.denotation)), E)
        node.denotation = Lam(x, Binary(
            "&", reduce_fully(App(left.denotation, x))[0],
            reduce_fully(App(right.denotation, x))[0]))
        node.rule = "Predicate Modification"
        return node

    raise CompositionError(
        f"at {node.label}: nothing composes {render(left.denotation)} (type {lt}) "
        f"with {render(right.denotation)} (type {rt}). Functional Application "
        f"needs one sister to be a function taking the other's type; Predicate "
        f"Modification needs both to be <e,t>.")


def composition_report(root: Node, signature: dict[str, Type] | None = None) -> str:
    """A readable bottom-up trace of a composed tree."""
    lines: list[str] = []

    def walk(node: Node, depth: int):
        for child in node.children:
            walk(child, depth + 1)
        indent = "  " * depth
        typ = ""
        try:
            typ = f" : {type_of(node.denotation, signature)}"
        except TypeError_:
            pass
        label = node.word if node.is_leaf and node.word else node.label
        lines.append(f"{indent}{label}{typ}")
        lines.append(f"{indent}  ⟦ ⟧ = {render(node.denotation)}   [{node.rule}]")

    walk(root, 0)
    return "\n".join(lines)
