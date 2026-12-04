# A7 12.03 Is It a Function? (MA.8.F.1.1) — from the Unit 12 Lesson Outlines, section 12.03.
# Every "is it a function" check counts the outputs of each input from the pairs themselves (fn / notfn below); a
# graph's pairs are its marked points, a path's are tested piece by piece (on_path), a curve's from its equation.
# Choice items whose options are pictures (four tables, four graphs) keep their options in a computed list (LET), so
# shuffle_choices.py leaves them alone: their keyed letters are spread by hand.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction as Fr
import figs12 as figs
S = figs.slide

LET = list("ABCD")          # the options of a picture choice: the letters printed over the pictures
X = "sp.Symbol('u', real=True)"
Y = "sp.Symbol('v', real=True)"


def _P(pairs):
    return "[" + ", ".join(f"({a}, {b})" for a, b in pairs) + "]"


def _outs(pairs, a):
    """The set of the outputs paired with the input a, built from the pairs."""
    return f"sp.FiniteSet(*[q for (p, q) in {_P(pairs)} if p == {a}])"


def _counts(pairs):
    """The set of the number of outputs of each input."""
    P = _P(pairs)
    return f"sp.FiniteSet(*[sp.FiniteSet(*[q for (p, q) in {P} if p == r]).__len__() for (r, s) in {P}])"


def fn(pairs):
    """Each input is paired with exactly one output."""
    return ("true", _counts(pairs) + " == sp.FiniteSet(1)")


def notfn(pairs, a, ys):
    """Not a function: the input a is paired with exactly the outputs ys (two or more)."""
    return ("many", ("true", _outs(pairs, a) + " == sp.FiniteSet(" + ", ".join(map(str, ys)) + ")"),
            ("true", _counts(pairs) + " != sp.FiniteSet(1)"))


def rng(pairs, vals):
    return ("true", f"sp.FiniteSet(*[q for (p, q) in {_P(pairs)}]) == sp.FiniteSet({', '.join(map(str, vals))})")


def T(xs, ys):
    return list(zip(xs, ys))


def rises(corners):
    """A path whose corners' x-values strictly increase: each input is met once."""
    return ("true", " < ".join(str(c[0]) for c in corners))


def on_path(corners, x, y):
    """(x, y) lies on one of the path's straight pieces."""
    segs = []
    for (x1, y1), (x2, y2) in zip(corners, corners[1:]):
        segs.append(f"(({x}) - ({x1}))*(({y2}) - ({y1})) == (({y}) - ({y1}))*(({x2}) - ({x1})) and "
                    f"sp.Min({x1}, {x2}) <= {x} <= sp.Max({x1}, {x2}) and sp.Min({y1}, {y2}) <= {y} <= sp.Max({y1}, {y2})")
    return ("true", " or ".join("(" + s + ")" for s in segs))


def u_fn(a, h, k):
    """y = a(x − h)² + k gives one y for each x."""
    return ("true", f"sp.solve(sp.Eq({Y}, ({a})*({X} - ({h}))**2 + ({k})), {Y}).__len__() == 1")


def side(a, h, k, x, ys):
    """x = a(y − k)² + h: the input x is paired with exactly the outputs ys."""
    return ("true", f"sp.solveset(sp.Eq({x}, ({a})*({Y} - ({k}))**2 + ({h})), {Y}, sp.S.Reals) == sp.FiniteSet({', '.join(map(str, ys))})")


def sat(rhs, x, y):
    """(x, y) makes y = rhs true (rhs written in x)."""
    return ("true", "sp.simplify((" + rhs.replace("x", X) + ").subs(" + X + ", " + str(x) + ") - (" + str(y) + ")) == 0")


# ---- sizes
def B(spec):
    return S(spec, inches=4.2, pt=18, reserve=0.75)


def BA(spec):
    return S(spec, inches=4.2, pt=18, reserve=0.95)


def M(pairs, reserve=0.75):
    return figs.fit(figs.mapping(pairs), pt=18, reserve=reserve)


def VT(xs, ys, pt=18, reserve=0.75, title=None):
    return figs.fit(figs.vtable(xs, ys, title=title), pt=pt, reserve=reserve)


def G(xr, yr, **kw):
    """A graph on paper."""
    return figs.plane(xr, yr, inches=2.6, **kw)


# ---- notes
NOTES1 = figs.fit(figs.row([figs.mapping([(1, 4), (2, 4), (3, 9)]), figs.mapping([(1, 4), (1, 6), (3, 9)])], gap=3.0,
                           titles=["A function", "Not a function"]), pt=18, reserve=1.0)
NOTES2 = VT([-1, 0, 1, 2], [3, 3, 3, 3], pt=18, reserve=1.6)
NOTES3 = figs.fit(figs.row([figs.plane((-1, 7), (-2, 6), step=2, points=[(1, 2, ""), (3, 5, ""), (3, -1, ""), (6, 4, "")]),
                            figs.plane((-1, 5), (-4, 4), step=2, curves=[figs.curve("sideways", 1, 0, 0, y=(-2, 2),
                                                                            marks=[(1, 1), (1, -1), (4, 2), (4, -2)])],
                                       vlines=[figs.vline(1)]),
                            figs.plane((-1, 5), (-2, 6), step=2, lines=[(1, 0, "")])], gap=3.5,
                           titles=["Not a function", "Not a function", "A function"]), pt=18, unit=1.25, reserve=0.9)

# ---- examples
EX1_T = ([4, 6, 6, 9], [2, 5, 8, 2])
YT1_T = ([3, 5, 7, 5], [1, 4, 1, 0])

# ---- boards
B3P = [(-3, 1), (0, 6), (0, 7), (2, 9)]
B4P = [(-4, 1), (-2, 3), (0, 3), (1, -2), (3, 0), (3, 4)]
B4G = figs.plane((-5, 5), (-4, 5), points=[(a, b, "") for a, b in B4P], inches=4.2, pt=18)
# board 5: the four tables, keyed C by hand (the plan's A ✓ · B · C · D, set C · A · B · D)
B5_TABLES = [([1, 3, 1, 5], [4, 0, 0, 6]), ([1, 1, 5, 7], [4, 0, 4, 6]), ([1, 3, 5, 7], [4, 0, 4, 6]),
             ([3, 3, 3, 3], [4, 0, 6, 8])]
B5 = figs.fit(figs.tables4(B5_TABLES), pt=18, reserve=0.75)
B5A = VT([1, 3, 5, 7], [4, 0, 4, 6], reserve=0.95, title="C")
# board 6: four graphs, keyed B by hand (the plan's zigzag ✓ · points · sideways U · vertical segment, set A points,
# B zigzag, C sideways U, D the segment)
B6_ZZ = [(-3, -2), (-1, 2), (1, 0), (3, 3)]
B6_PTS = [(-2, 1), (0, 3), (0, -1), (3, 2)]
W6 = dict(xr=(-4, 4), yr=(-4, 4), step=2)
B6 = S(figs.graphs4(W6, [dict(points=[(a, b, "") for a, b in B6_PTS]), dict(paths=[figs.path(B6_ZZ)]),
                         dict(curves=[figs.curve("sideways", 1, -3, 0, y=(-2, 2))]),
                         dict(paths=[figs.path([(2, -3), (2, 4)])])]),
       inches=14.0, pt=18, reserve=0.75)
B6A = S(figs.row([figs.plane((-4, 4), (-4, 4), step=2, paths=[figs.path(B6_ZZ)], inches=4.2, pt=18)], titles=["B"],
                 inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.95)

# ---- the Independent Set
S2_TABLES = [([3, 5, 3, 9], [1, 1, 5, 7]), ([3, 3, 7, 9], [1, 5, 5, 7]), ([5, 5, 5, 5], [1, 3, 7, 9]),
             ([3, 5, 7, 9], [1, 1, 5, 7])]
S3P = [(-3, 7), (1, -1), (5, 7), (9, 3)]
S4P = [(-2, 4), (0, 1), (1, 4), (3, -2), (5, 4)]
S5C = [(-3, 3), (1, 1), (1, -3), (5, -1)]

# ---- the banks
B10_TABLES = [([1, 5, 7, 9], [3, 3, 9, 1]), ([7, 7, 7, 7], [3, 5, 9, 1]), ([1, 5, 1, 9], [3, 3, 9, 1]),
              ([1, 1, 7, 9], [3, 9, 9, 1])]
A10_TABLES = [([3, 3, 3, 3], [5, 1, 7, 9]), ([-1, 3, 5, 7], [5, 1, 5, 9]), ([-1, -1, 5, 7], [5, 1, 1, 9]),
              ([-1, 3, -1, 7], [5, 1, 1, 9])]
B11_PTS = [(-3, -1), (1, 3), (1, -2), (3, 2)]
B11_ZZ = [(-3, 1), (-1, -3), (2, 3), (3, 0)]
A11_PTS = [(-3, 2), (-1, -1), (2, 3), (2, -2)]
A11_ZZ = [(-3, -1), (0, 3), (1, -2), (3, 2)]
W11 = dict(xr=(-3, 3), yr=(-3, 3), step=2)


def G4P(contents):
    return figs.graphs4(W11, contents, pt=9.5, gap=3.4, inches=8.0)


B7C = [(-3, -3), (3, 3), (-1, 5)]
A7C = [(-3, 3), (3, -3), (1, 5)]

FN_YES = "Yes: each input is paired with exactly one output."
FN_YES_SLIDE = "Yes: each input is paired with exactly\u00a0one\u00a0output."   # no one-word last line on the slide


L = dict(
    code="12.03", unit=12, lesson_no=3,
    title="Is It a Function?",
    unit_title="Relations and Functions",
    benchmark="MA.8.F.1.1",
    benchmark_text="Given a set of ordered pairs, a table, a graph or mapping diagram, determine whether the relationship is a function. Identify the domain and range of the relation.",
    target="I can decide whether a relation is a function and explain why, and I can identify the independent and the dependent variable.",
    essential="What does it mean for each input to be paired with exactly one output, and how do you see it in a set of pairs, a table, a mapping diagram and a graph?",
    building_on="Lessons 12.01–02 named a relation as a set of ordered pairs, its inputs and outputs, and its domain and range, in a set of pairs, a table, a mapping diagram and a graph.",
    working_toward="Lessons 12.04–05 read the graph of a function from left to right and identify where it is increasing, decreasing or constant, naming each interval by its x-values.",
    vocab=[("function", "a relation in which each input is paired with exactly one output"),
           ("y is a function of x", "each x-value is paired with exactly one y-value"),
           ("independent variable", "the input"),
           ("dependent variable", "the output: its value depends on the input")],
    ixl=["Identify functions — JT2", "Identify functions: graphs — AEB", "Identify independent and dependent variables — FSF"],
    closure="Whiteboard question 9 is answered in writing and serves as the exit ticket. A complete answer says that Sam is not correct, because each input, 1, 2 and 3, is paired with exactly one output, and two inputs may share an output. An answer of \"no\" with no reason is not complete.",

    mtr=[("MTR.2.1", "Students decide whether a relation is a function from a set of pairs, a table, a mapping diagram and a graph."),
         ("MTR.4.1", "On whiteboard questions 5 and 6, a divided class has one minute to convince a neighbor and then votes again."),
         ("MTR.5.1", "Students look for the one structure that decides every case: an input that repeats with a different output.")],
    hoq=[("Why may two inputs share an output, when one input may not have two outputs?", "DOK 2"),
         ("In a table, why must you compare every pair of rows, not only the rows next to each other?", "DOK 2"),
         ("On a graph, what do two points with the same x-value tell you about the relation?", "DOK 2"),
         ("Can a straight line on a graph fail to be a function? What would it look like?", "DOK 3")],
    differentiation=[
        ("ESE / 504", "Students circle each input that appears more than once and then compare its outputs. Keep Notes I on display from whiteboard question 1 on."),
        ("ELL", "**Input**: the x-value that goes in. **Output**: the y-value that comes out. **Paired with**: matched to. **Depends on**: changes when the other changes."),
        ("Enrichment", "Students who finish whiteboard question 6 early write a relation of four pairs that is a function with exactly two different outputs, and then change one pair so that it is not a function.")],

    warmup=[
        dict(stem="Write the range of {(0, 5), (2, −1), (3, 5), (8, 4)}.", answer="{−1, 4, 5}",
             check=rng([(0, 5), (2, -1), (3, 5), (8, 4)], [-1, 4, 5])),
        dict(stem="A line passes through (0, 3) and (2, 11). Write its equation.", answer="y = 4x + 3",
             check=("many", sat("4*x + 3", 0, 3), sat("4*x + 3", 2, 11))),
        dict(stem="Solve for x:  $3(x - 4) = 2x + 5$", answer="x = 17",
             check=("eq", "sp.solve(sp.Eq(3*(" + X + " - 4), 2*" + X + " + 5), " + X + ")[0]", "17")),
        dict(stem="Which point has the same x-value as (3,\u00a0−2): (−2,\u00a03), (3,\u00a05) or (5,\u00a0−2)?", answer="(3, 5)",
             check=("true", "(3 == 3) and (-2 != 3) and (5 != 3)")),
    ],

    notes=[
        dict(numeral="I", head="Each input is paired with exactly one output", min=3,
             fig=NOTES1,
             items2=["Two inputs may share an output.   In the second, 1 is paired with 4 and 6."],
             letters=False),
        dict(numeral="II", head="Tables and sets of pairs", min=3,
             fig=NOTES2,
             items2=["Look for an input that repeats with a different output.",
                     "{(2, 7), (5, 7), (5, 1)} is not a function, because 5 is paired with 7 and 1.",
                     "The table is a function. Its four inputs share the output 3."],
             letters=False),
        dict(numeral="III", head="On a graph", min=4,
             fig=NOTES3,
             items2=["Two points with the same x-value are one input with two outputs.",
                     "A vertical line marks one input (some call this the vertical line test)."],
             letters=False),
    ],

    examples=[
        dict(title="Example 1", min_q=1,
             prompt=["The table shows a relation."], fig=VT(*EX1_T), ask="Is the relation a function? Explain.",
             worked=[dict(min=2,
                          rows=[("4 \\to 2", "4 appears once"),
                                ("6 \\to 5 \\text{ and } 6 \\to 8", "6 appears twice, with two outputs"),
                                ("9 \\to 2", "9 appears once")],
                          fig=VT(*EX1_T, pt=16, reserve=0.9), answer="No: 6 is paired with 5 and 8.")],
             check=notfn(T(*EX1_T), 6, [5, 8]),
             # repeat_ok: rule D matches only small digits the Notes III graphs also carry; this table (the plan's)
             # appears nowhere above.
             your_turn=dict(min=3, repeat_ok=True,
                            prompt=["The table shows a relation."], fig=VT(*YT1_T), fig_a=VT(*YT1_T, pt=16, reserve=0.9),
                            ask="Is the relation a function? Explain.",
                            steps=["5 appears twice:   $(5, 4)$  and  $(5, 0)$", "one input with two outputs"],
                            answer="No: 5 is paired with 4 and 0."),
             yt_check=notfn(T(*YT1_T), 5, [0, 4])),
        dict(title="Example 2", min_q=1,
             prompt=["The number of pages, p, that a printer has printed depends",
                     "on the number of minutes, t, it has run."],
             ask="Identify the independent variable and the dependent variable. Is p a function of t?",
             worked=[dict(min=2,
                          rows=[("t:\\ \\text{the minutes}", "the input: the independent variable"),
                                ("p:\\ \\text{the pages}", "the output: it depends on t"),
                                ("\\text{one time} \\to \\text{one number of pages}", "a function"),
                                "No \u201cdepends\u201d in the story? Ask which quantity is found from the other."],
                          answer="Independent: t. Dependent: p. Yes, p is a function of t.")],
             ack="a verbal item: the variables named from the story's own word, depends",
             your_turn=dict(min=3,
                            prompt=["Apples cost \\$2 for every pound. The cost is c dollars",
                                    "for a bag that weighs w pounds."],
                            ask="Identify the independent variable and the dependent variable. Is c a function of w?",
                            steps=["input:   w, the weight in pounds", "output:   c, the cost in dollars",
                                   "each weight has exactly one cost"],
                            answer="Independent: w. Dependent: c. Yes."),
             yt_check=("true", "sp.solve(sp.Eq(c, 2*w), c) == [2*w]")),
    ],

    # The round: a set of pairs that is a function (1), then one input changed so that it is not (2); a mapping
    # diagram (3); a graph of points (4); the two votes, on four tables (5) and four graphs (6, where the vertical
    # segment is standing decision 13's x = 3 board); the car wash, its 12 minutes the extra number (7); backwards
    # (8); Sam's claim, written (9).
    whiteboard=[
        dict(text=["{(1, 5), (2, 8), (3, 5), (4, 0)}", "**Is the relation a function? Explain."],
             steps=["inputs:   1, 2, 3, 4 — none repeats", "5 twice is two inputs sharing an output"],
             answer=FN_YES_SLIDE,
             check=fn([(1, 5), (2, 8), (3, 5), (4, 0)]),
             wrong="no, because 5 repeats — the definition turned over [Notes I: two inputs may share an output]"),
        # repeat_ok: the pairs are board 1's with one input changed, on purpose (the plan: one thing changes).
        dict(repeat_ok=True, text=["{(1, 5), (2, 8), (2, 5), (4, 0)}", "**Is the relation a function? Explain."],
             steps=["input 2:   $(2, 8)$  and  $(2, 5)$", "one input with two outputs"],
             answer="No: 2 is paired with 8 and 5.",
             check=notfn([(1, 5), (2, 8), (2, 5), (4, 0)], 2, [5, 8]),
             wrong="yes, because no pair is written twice — the pairs compared, not the inputs [Notes II: look for an input that repeats with a different output]; no, because 5 is paired with 1 and 2 — the definition turned over [Notes I: two inputs may share an output]"),
        dict(text=["**Is the relation a function? Explain."],
             qtext="A mapping diagram: inputs −3, 0 and 2; outputs 1, 6, 7 and 9; arrows −3 to 1, 0 to 6, 0 to 7 and 2 to 9. Is the relation a function? Explain.",
             fig=M(B3P), fig_a=M(B3P, reserve=0.95),
             steps=["0 has two arrows:   to 6 and to 7", "one input with two outputs"],
             answer="No: 0 is paired with 6 and 7.",
             check=notfn(B3P, 0, [6, 7]),
             wrong="no, because there are more outputs than inputs — counted, not paired [Notes I: each input is paired with exactly one output]; yes, because every input has an arrow [Notes I: each input is paired with exactly one output]"),
        # repeat_ok: rule D matches only small digits that the warm-up's set and the Notes III graphs also carry (a
        # coincidence of values); these six points (the plan's) appear nowhere above.
        dict(repeat_ok=True, text=["**Is the relation a function? Explain."],
             qtext="A graph of six points: (−4, 1), (−2, 3), (0, 3), (1, −2), (3, 0) and (3, 4). Is the relation a function? Explain.",
             fig=B(B4G), fig_a=BA(B4G),
             steps=["$(3, 0)$  and  $(3, 4)$:   the same x-value", "one input with two outputs"],
             answer="No: 3 is paired with 0 and 4.",
             check=notfn(B4P, 3, [0, 4]),
             wrong="no, because (−2, 3) and (0, 3) share the y-value 3 — the definition turned over [Notes I: two inputs may share an output]; yes, because the points are not joined [Notes III: two points with the same x-value are one input with two outputs]"),
        dict(kind="mc", text=["**Which table shows y as a function of x?"],
             qtext="Four tables of four pairs: A x 1, 3, 1, 5 and y 4, 0, 0, 6; B x 1, 1, 5, 7 and y 4, 0, 4, 6; C x 1, 3, 5, 7 and y 4, 0, 4, 6; D x 3, 3, 3, 3 and y 4, 0, 6, 8. Which table shows y as a function of x?",
             fig=B5, fig_a=B5A,
             steps=["C:   the inputs 1, 3, 5, 7 each appear once", "4 twice is two inputs sharing an output"],
             choices=LET, correct=2, answer="C",
             errors={"A": "1 is paired with 4 and 0 in rows that are not neighbors: only neighboring rows checked [Notes II: look for an input that repeats with a different output]",
                     "B": "1 is paired with 4 and 0: a repeated input allowed because its two pairs differ [Notes I: each input is paired with exactly one output]",
                     "D": "the only table with no repeated output: the definition turned over [Notes I: two inputs may share an output]"},
             check=("many", fn(T(*B5_TABLES[2])), notfn(T(*B5_TABLES[0]), 1, [0, 4]), notfn(T(*B5_TABLES[1]), 1, [0, 4]),
                    notfn(T(*B5_TABLES[3]), 3, [0, 4, 6, 8]))),
        dict(kind="mc", text=["**Which graph shows y as a function of x?"],
             qtext="Four graphs, each on its own grid from −4 to 4 on both axes: A the points (−2, 1), (0, 3), (0, −1) and (3, 2); B a path through (−3, −2), (−1, 2), (1, 0) and (3, 3); C a sideways U, x = y² − 3; D the vertical segment from (2, −3) to (2, 4). Which graph shows y as a function of x?",
             fig=B6, fig_a=B6A,
             steps=["B:   each x-value has one point", "the path never doubles back"],
             choices=LET, correct=1, answer="B",
             errors={"A": "(0, 3) and (0, −1), one above the other, missed because the points are not joined [Notes III: two points with the same x-value are one input with two outputs]",
                     "C": "a smooth curve taken for a function: 1 is paired with 2 and −2 [Notes III: two points with the same x-value are one input with two outputs]",
                     "D": "a straight line taken for a function, as every line seen so far was one: 2 is paired with −3 and 4 [Notes III: two points with the same x-value are one input with two outputs]"},
             check=("many", rises(B6_ZZ), notfn(B6_PTS, 0, [-1, 3]), side(1, -3, 0, 1, [-2, 2]),
                    on_path([(2, -3), (2, 4)], 2, -3), on_path([(2, -3), (2, 4)], 2, 4))),
        dict(text=["A car wash with 12 washing bays charges by the minute.",
                   "The cost, c, in dollars, depends on the number of minutes, t.",
                   "**Identify the independent variable."],
             unneeded="12",
             steps=["t, the minutes:   the input", "c depends on t:   the dependent variable"],
             answer="The number of minutes, t.",
             ack="a verbal item: the independent variable named from the story's own word, depends",
             wrong="12 — the number of washing bays [an extra number, included on purpose]; c — the variables turned around [MA.8.F.1.1 clarification: the input is the independent variable]"),
        dict(text=["Remove one ordered pair from {(3, 2), (4, 6), (4, 9), (7, 2)} so that",
                   "the relation is a function with range {2, 6}.", "**Which pair do you remove?"],
             qtext="Remove one ordered pair from {(3, 2), (4, 6), (4, 9), (7, 2)} so that the relation is a function with range {2, 6}. Which pair do you remove?",
             steps=["4 is paired with 6 and 9:   remove one of them", "keep 6 for the range:   remove $(4, 9)$"],
             answer="(4, 9)",
             check=("many", fn([(3, 2), (4, 6), (7, 2)]), rng([(3, 2), (4, 6), (7, 2)], [2, 6]),
                    notfn([(3, 2), (4, 6), (4, 9), (7, 2)], 4, [6, 9]),
                    rng([(3, 2), (4, 9), (7, 2)], [2, 9]), notfn([(4, 6), (4, 9), (7, 2)], 4, [6, 9])),
             wrong="(4, 6) — a function, but its range is {2, 9} [12.01–02: the range is the set of all the outputs]; (3, 2) or (7, 2) — 4 is still paired with 6 and 9 [Notes II: look for an input that repeats with a different output]"),
        # repeat_ok: rule D matches the small inputs 1, 2, 3 that Notes I's diagrams and Notes III's graphs also
        # carry (a coincidence of values); this relation (the plan's) appears nowhere above.
        dict(repeat_ok=True, kind="written", text=["Sam says {(1, 6), (2, 6), (3, 6)} is not a function,", "because the output 6 repeats.",
                                   "**Is Sam correct? Explain."],
             qtext="Sam says {(1, 6), (2, 6), (3, 6)} is not a function, because the output 6 repeats. Is Sam correct? Explain.",
             steps=["inputs 1, 2, 3:   each appears once", "6 is shared:   two inputs may share an output"],
             answer="No. Each input is paired with exactly one output. Two inputs may share an output.",
             check=fn([(1, 6), (2, 6), (3, 6)]),
             wrong="'yes, 6 repeats' — the definition turned over [Notes I: two inputs may share an output]"),
    ],

    # The six, in the plan's order: a set of pairs, a function (1); four tables (2, keyed D); a mapping diagram with a
    # shared output, a function (3); five points whose y-value 4 repeats three times, a function (4); the pattern
    # breaks — a path with a vertical piece, not a function (5); a story's two variables (6).
    independent=[
        dict(stem="Is the relation {(−1, 3), (3, 9), (5, −3), (7, 1)} a function? Explain.",
             answer=FN_YES, why="The inputs −1, 3, 5 and 7 each appear once.",
             check=fn([(-1, 3), (3, 9), (5, -3), (7, 1)]), space=0.6),
        dict(stem="Which table shows y as a function of x?",
             fig=figs.tables4(S2_TABLES, pt=9.5),
             choices=LET, correct=3, answer="D",
             why="In D the inputs 3, 5, 7 and 9 each appear once; 1 twice is two inputs sharing an output.",
             errors={"A": "3 is paired with 1 and 5 in rows that are not neighbors: only neighboring rows checked [Notes II: look for an input that repeats with a different output]",
                     "B": "3 is paired with 1 and 5: a repeated input allowed because its two pairs differ [Notes I: each input is paired with exactly one output]",
                     "C": "the only table with no repeated output: the definition turned over [Notes I: two inputs may share an output]"},
             check=("many", fn(T(*S2_TABLES[3])), notfn(T(*S2_TABLES[0]), 3, [1, 5]), notfn(T(*S2_TABLES[1]), 3, [1, 5]),
                    notfn(T(*S2_TABLES[2]), 5, [1, 3, 7, 9])), space=0.3),
        dict(stem="Is the relation in the mapping diagram a function? Explain.",
             fig=figs.mapping(S3P),
             answer=FN_YES, why="Each input has one arrow. The inputs −3 and 5 share the output 7, and two inputs may share an output.",
             check=fn(S3P), space=0.6),
        dict(stem="Is the relation in the graph a function? Explain.",
             fig=figs.plane((-3, 6), (-3, 5), inches=3.2, points=[(a, b, "") for a, b in S4P]),
             answer=FN_YES, why="No two points share an x-value. The y-value 4 appears three times, and two inputs may share an output.",
             check=fn(S4P), space=0.6),
        # repeat_ok: rule D matches only small digits that the Notes III graphs also carry; this path appears
        # nowhere above.
        dict(repeat_ok=True, stem="Is the relation in the graph a function? Explain.",
             fig=figs.plane((-4, 6), (-4, 4), inches=3.5, paths=[figs.path(S5C)]),
             answer="No: 1 is paired with 1 and −3.",
             why="Any two outputs of the input 1 earn the point: on the vertical piece, 1 is paired with every value from −3 to 1.",
             check=("many", on_path(S5C, 1, 1), on_path(S5C, 1, -3)), space=0.6),
        dict(stem="A dog walker earns \\$9 for every dog she walks. She earns e dollars for walking d dogs. Identify the independent variable and the dependent variable.",
             answer="Independent: d, the number of dogs. Dependent: e, the dollars she earns.",
             why="The dollars she earns depend on the number of dogs she walks.",
             ack="a verbal item: the variables named from the story", space=0.6),
    ],

    # Bank: sets of pairs and a table, is it a function (1–3); a mapping diagram and a graph of points (4–5); a curve
    # and a path that doubles back (6–7); two stories' variables (8–9); the two diagnostics, four tables and four graphs
    # (10–11); backwards (12); a claim to explain (13). The additional bank mirrors it position by position.
    bank=[
        dict(heading="For questions 1 to 3, is the relation a function? Explain."),
        dict(stem="{(−5, 2), (−1, 4), (3, 2), (7, 8)}", answer=FN_YES,
             why="The inputs −5, −1, 3 and 7 each appear once; −5 and 3 share the output 2.",
             check=fn([(-5, 2), (-1, 4), (3, 2), (7, 8)]), space=0.5),
        dict(stem="{(1, 3), (3, 5), (1, −1), (9, 7)}", answer="No: 1 is paired with 3 and −1.",
             why="The input 1 appears twice, with two different outputs.",
             check=notfn([(1, 3), (3, 5), (1, -1), (9, 7)], 1, [-1, 3]), space=0.5),
        dict(stem="The table shows a relation.", fig=figs.vtable([-3, 1, 1, 5], [7, 3, -3, 7]),
             answer="No: 1 is paired with 3 and −3.", why="The input 1 appears twice, with two different outputs.",
             check=notfn(T([-3, 1, 1, 5], [7, 3, -3, 7]), 1, [-3, 3]), space=0.5),
        dict(heading="For questions 4 and 5, is the relation a function? Explain."),
        dict(stem="The mapping diagram shows a relation.", fig=figs.mapping([(1, 5), (3, 7), (3, 9), (5, 5)]),
             answer="No: 3 is paired with 7 and 9.", why="The input 3 has two arrows.",
             check=notfn([(1, 5), (3, 7), (3, 9), (5, 5)], 3, [7, 9]), space=0.5),
        dict(stem="The graph shows a relation.",
             fig=figs.plane((-4, 6), (-2, 6), inches=3.3, points=[(-3, 1, ""), (-1, 5, ""), (1, -1, ""), (3, 5, ""), (5, 3, "")]),
             answer=FN_YES, why="No two points share an x-value; −1 and 3 share the output 5.",
             check=fn([(-3, 1), (-1, 5), (1, -1), (3, 5), (5, 3)]), space=0.5),
        dict(heading="For questions 6 and 7, is the relation in the graph a function? Explain."),
        dict(stem="The graph is an upside-down U.",
             fig=G((-2, 4), (-1, 5), curves=[figs.curve("U", -1, 1, 4, x=(-1, 3), marks=[(0, 3), (1, 4), (2, 3)])]),
             answer=FN_YES, why="No two points of the curve share an x-value: from left to right it rises to (1, 4) and falls.",
             check=u_fn(-1, 1, 4), space=0.5),
        dict(stem="The graph is a path of two straight pieces.",
             fig=G((-4, 4), (-4, 6), paths=[figs.path(B7C)]),
             answer="No: −1 is paired with −1 and 5.",
             why="The path doubles back to the left: (−1, −1) is on the first piece and (−1, 5) ends the second.",
             check=("many", on_path(B7C, -1, -1), on_path(B7C, -1, 5)), space=0.5),
        dict(heading="For questions 8 and 9, identify the independent variable and the dependent variable."),
        dict(stem="A movie theater sells tickets for \\$9 each. Tickets for n people cost c dollars.",
             answer="Independent: n, the number of people. Dependent: c, the cost in dollars.",
             why="The cost depends on the number of people.", ack="a verbal item: the variables named from the story", space=0.5),
        dict(stem="The height, h, of a plant, in centimeters, depends on the number of weeks, w, since it was planted.",
             answer="Independent: w, the number of weeks. Dependent: h, the height in centimeters.",
             why="The height depends on the weeks.", ack="a verbal item: the variables named from the story's own word, depends", space=0.5),
        dict(heading="Choose one."),
        dict(stem="Which table shows y as a function of x?", fig=figs.tables4(B10_TABLES, pt=9.5),
             choices=LET, correct=0, answer="A",
             why="In A the inputs 1, 5, 7 and 9 each appear once; 1 and 5 share the output 3.",
             errors={"B": "the only table with no repeated output: the definition turned over [Notes I: two inputs may share an output]",
                     "C": "1 is paired with 3 and 9 in rows that are not neighbors: only neighboring rows checked [Notes II: look for an input that repeats with a different output]",
                     "D": "1 is paired with 3 and 9: a repeated input allowed because its two pairs differ [Notes I: each input is paired with exactly one output]"},
             check=("many", fn(T(*B10_TABLES[0])), notfn(T(*B10_TABLES[1]), 7, [1, 3, 5, 9]), notfn(T(*B10_TABLES[2]), 1, [3, 9]),
                    notfn(T(*B10_TABLES[3]), 1, [3, 9])), space=0.3),
        dict(stem="Which graph shows y as a function of x?",
             fig=G4P([dict(points=[(a, b, "") for a, b in B11_PTS]), dict(curves=[figs.curve("sideways", 1, -2, 0, y=(-2, 2))]),
                      dict(paths=[figs.path([(-1, -3), (-1, 3)])]), dict(paths=[figs.path(B11_ZZ)])]),
             choices=LET, correct=3, answer="D",
             why="D: from left to right the path never doubles back and has no vertical piece, so no two of its points share an x-value.",
             errors={"A": "(1, 3) and (1, −2), one above the other, missed because the points are not joined [Notes III: two points with the same x-value are one input with two outputs]",
                     "B": "a smooth curve taken for a function: 2 is paired with 2 and −2 [Notes III: two points with the same x-value are one input with two outputs]",
                     "C": "a straight line taken for a function: −1 is paired with −3 and 3 [Notes III: two points with the same x-value are one input with two outputs]"},
             check=("many", rises(B11_ZZ), notfn(B11_PTS, 1, [-2, 3]), side(1, -2, 0, 2, [-2, 2]),
                    on_path([(-1, -3), (-1, 3)], -1, -3), on_path([(-1, -3), (-1, 3)], -1, 3)), space=0.3),
        dict(heading="Solve the problem."),
        dict(stem="Remove one ordered pair from {(1, 4), (5, 3), (5, 7), (9, 4)} so that the relation is a function with range {3, 4}. Which pair do you remove?",
             answer="(5, 7)", why="5 is paired with 3 and 7, so one of them goes; the range {3, 4} keeps 3, so remove (5, 7).",
             check=("many", fn([(1, 4), (5, 3), (9, 4)]), rng([(1, 4), (5, 3), (9, 4)], [3, 4]),
                    notfn([(1, 4), (5, 3), (5, 7), (9, 4)], 5, [3, 7])), space=0.6),
        dict(heading="Explain."),
        dict(stem="Jay says {(−3, 5), (1, 5), (7, 5)} is not a function, because the output 5 repeats. Is Jay correct? Explain.",
             answer="No. Each input, −3, 1 and 7, is paired with exactly one output. Two inputs may share an output.",
             why="Each input appears once; the output 5 is shared, which a function allows.",
             check=fn([(-3, 5), (1, 5), (7, 5)]), space=0.8),
    ],

    additional=[
        dict(heading="For questions 1 to 3, is the relation a function? Explain."),
        dict(stem="{(−7, 3), (−3, 5), (1, 3), (9, 1)}", answer=FN_YES,
             why="The inputs −7, −3, 1 and 9 each appear once; −7 and 1 share the output 3.",
             check=fn([(-7, 3), (-3, 5), (1, 3), (9, 1)]), space=0.5),
        dict(stem="{(5, 1), (−1, 7), (3, 3), (5, 9)}", answer="No: 5 is paired with 1 and 9.",
             why="The input 5 appears twice, with two different outputs.",
             check=notfn([(5, 1), (-1, 7), (3, 3), (5, 9)], 5, [1, 9]), space=0.5),
        dict(stem="The table shows a relation.", fig=figs.vtable([9, 3, 7, 9], [5, -1, 5, 1]),
             answer="No: 9 is paired with 5 and 1.", why="The input 9 appears twice, with two different outputs.",
             check=notfn(T([9, 3, 7, 9], [5, -1, 5, 1]), 9, [1, 5]), space=0.5),
        dict(heading="For questions 4 and 5, is the relation a function? Explain."),
        dict(stem="The mapping diagram shows a relation.", fig=figs.mapping([(-1, 3), (1, -5), (7, 3), (7, 1)]),
             answer="No: 7 is paired with 1 and 3.", why="The input 7 has two arrows.",
             check=notfn([(-1, 3), (1, -5), (7, 3), (7, 1)], 7, [1, 3]), space=0.5),
        dict(stem="The graph shows a relation.",
             fig=figs.plane((-6, 4), (-4, 6), inches=3.3, points=[(-5, 3, ""), (-3, -1, ""), (-1, 3, ""), (1, 5, ""), (3, -3, "")]),
             answer=FN_YES, why="No two points share an x-value; −5 and −1 share the output 3.",
             check=fn([(-5, 3), (-3, -1), (-1, 3), (1, 5), (3, -3)]), space=0.5),
        dict(heading="For questions 6 and 7, is the relation in the graph a function? Explain."),
        dict(stem="The graph is a U.",
             fig=G((-2, 4), (-4, 2), curves=[figs.curve("U", 1, 1, -3, x=(-1, 3), marks=[(0, -2), (1, -3), (2, -2)])]),
             answer=FN_YES, why="No two points of the curve share an x-value: from left to right it falls to (1, −3) and rises.",
             check=u_fn(1, 1, -3), space=0.5),
        dict(stem="The graph is a path of two straight pieces.",
             fig=G((-4, 4), (-4, 6), paths=[figs.path(A7C)]),
             answer="No: 1 is paired with −1 and 5.",
             why="The path doubles back to the left: (1, −1) is on the first piece and (1, 5) ends the second.",
             check=("many", on_path(A7C, 1, -1), on_path(A7C, 1, 5)), space=0.5),
        dict(heading="For questions 8 and 9, identify the independent variable and the dependent variable."),
        dict(stem="A bookstore sells notebooks for \\$3 each. A stack of k notebooks costs t dollars.",
             answer="Independent: k, the number of notebooks. Dependent: t, the cost in dollars.",
             why="The cost depends on the number of notebooks.", ack="a verbal item: the variables named from the story", space=0.5),
        dict(stem="The number of gallons, g, in a fish tank depends on the number of minutes, t, it has been filling.",
             answer="Independent: t, the number of minutes. Dependent: g, the gallons in the tank.",
             why="The gallons depend on the minutes.", ack="a verbal item: the variables named from the story's own word, depends", space=0.5),
        dict(heading="Choose one."),
        dict(stem="Which table shows y as a function of x?", fig=figs.tables4(A10_TABLES, pt=9.5),
             choices=LET, correct=1, answer="B",
             why="In B the inputs −1, 3, 5 and 7 each appear once; −1 and 5 share the output 5.",
             errors={"A": "the only table with no repeated output: the definition turned over [Notes I: two inputs may share an output]",
                     "C": "−1 is paired with 5 and 1: a repeated input allowed because its two pairs differ [Notes I: each input is paired with exactly one output]",
                     "D": "−1 is paired with 5 and 1 in rows that are not neighbors: only neighboring rows checked [Notes II: look for an input that repeats with a different output]"},
             check=("many", fn(T(*A10_TABLES[1])), notfn(T(*A10_TABLES[0]), 3, [1, 5, 7, 9]), notfn(T(*A10_TABLES[2]), -1, [1, 5]),
                    notfn(T(*A10_TABLES[3]), -1, [1, 5])), space=0.3),
        dict(stem="Which graph shows y as a function of x?",
             fig=G4P([dict(paths=[figs.path([(3, -2), (3, 3)])]), dict(points=[(a, b, "") for a, b in A11_PTS]),
                      dict(paths=[figs.path(A11_ZZ)]), dict(curves=[figs.curve("sideways", -1, 2, 0, y=(-2, 2))])]),
             choices=LET, correct=2, answer="C",
             why="C: from left to right the path never doubles back and has no vertical piece, so no two of its points share an x-value.",
             errors={"A": "a straight line taken for a function: 3 is paired with −2 and 3 [Notes III: two points with the same x-value are one input with two outputs]",
                     "B": "(2, 3) and (2, −2), one above the other, missed because the points are not joined [Notes III: two points with the same x-value are one input with two outputs]",
                     "D": "a smooth curve taken for a function: −2 is paired with 2 and −2 [Notes III: two points with the same x-value are one input with two outputs]"},
             check=("many", rises(A11_ZZ), notfn(A11_PTS, 2, [-2, 3]), side(-1, 2, 0, -2, [-2, 2]),
                    on_path([(3, -2), (3, 3)], 3, -2), on_path([(3, -2), (3, 3)], 3, 3)), space=0.3),
        dict(heading="Solve the problem."),
        dict(stem="Remove one ordered pair from {(−3, 6), (−3, 2), (1, 8), (7, 6)} so that the relation is a function with range {6, 8}. Which pair do you remove?",
             answer="(−3, 2)", why="−3 is paired with 6 and 2, so one of them goes; the range {6, 8} has no 2, so remove (−3, 2).",
             check=("many", fn([(-3, 6), (1, 8), (7, 6)]), rng([(-3, 6), (1, 8), (7, 6)], [6, 8]),
                    notfn([(-3, 6), (-3, 2), (1, 8), (7, 6)], -3, [2, 6])), space=0.6),
        dict(heading="Explain."),
        dict(stem="Lena says {(5, −1), (7, −1), (9, −1), (11, −1)} is not a function, because the output −1 repeats. Is Lena correct? Explain.",
             answer="No. Each input, 5, 7, 9 and 11, is paired with exactly one output. Two inputs may share an output.",
             why="Each input appears once; the output −1 is shared, which a function allows.",
             check=fn([(5, -1), (7, -1), (9, -1), (11, -1)]), space=0.8),
    ],

    te=dict(
        must="Students determine whether a relation given as a set of ordered pairs, a table, a graph or a mapping diagram is a function. They refer to the input as the independent variable and to the output as the dependent variable (MA.8.F.1.1).",
        must_not="Function notation, f(x), belongs to Algebra 1 and is not used. The vertical line test is named once, as a picture of one input on Notes III, and is never given as a reason, because Florida cautions that it lets a student apply a rule without thinking.",
        read_first=[
            "Built from the benchmark and the B1G-M first (the unit's Lesson Outlines, section 12.03, standing decisions 4, 5, 7 and 13). Every \"no\" names the input and its two outputs, and every \"yes\" says that each input is paired with exactly one output.",
            "Notes III draws one dashed vertical line as a picture of one input and names the vertical line test once, in parentheses, because IXL uses the name. No question and no key gives it as a reason: the reason is always two points with the same x-value.",
            "Whiteboard question 6's vertical segment is the unit's one non-function that is a straight line. A pair written twice is on no page."],
        materials="Whiteboards and markers, and the Independent Set, one per student, handed out after whiteboard question 9.",
        variation="Boards 1 and 2 change one input, so that a function becomes a relation that is not one; 3 and 4 move to a mapping diagram and a graph. The votes at 5 and 6 put the named errors side by side, and 6 breaks the pattern with a straight line that is not a function. Board 7 carries an extra number, 8 runs backwards and 9 is written. The Independent Set breaks the pattern at question 5, a path with a vertical piece.",
        audit=["Every \"is it a function\" key is checked at build time by counting the outputs of each input from the pairs; every graph's pairs are checked on the path or curve that draws them; every range is built from the pairs."],
        changes=["Written from the plan's section 12.03; no Math Nation lesson is reproduced."],
    ),
)
