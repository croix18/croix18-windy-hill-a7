# A7 12.07 Functions from Equations, Tables and Graphs (MA.8.F.1.2), from the unit's Lesson Outlines §12.07.
# Standing decision 11: the bridge day — substitute an input into a rule, read a graph both ways, and see that a
# table's rows are the graph's points. Never f(x) (decision 6). Every value a student reads from a graph is at a
# lattice point of its grid. Tables stand up (figs.vtable): a table's rows are its pairs.
# Checks are sympy over the REAL numbers: sat / fails / table_of / path_y / path_x below.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction as Fr
import figs12 as figs          # the unit's figure module (u12/figs12.py)
S = figs.slide
BL = figs.BLANK

X = "sp.Symbol('u', real=True)"


def _u(e):
    import re
    return re.sub(r"\bu\b", X, e)


def sat(rhs, x, y):
    """(x, y) makes y = rhs true (rhs in u)."""
    return ("true", "sp.simplify((" + _u(rhs) + ").subs(" + X + ", " + str(x) + ") - (" + str(y) + ")) == 0")


def fails(rhs, x, y):
    """(x, y) makes y = rhs false."""
    return ("true", "sp.simplify((" + _u(rhs) + ").subs(" + X + ", " + str(x) + ") - (" + str(y) + ")) != 0")


def table_of(rhs, xs, ys):
    """Each y of a table is rhs at its x."""
    return ("many",) + tuple(sat(rhs, a, b) for a, b in zip(xs, ys))


def solves(rhs, y, x):
    """y = rhs has exactly one solution for the given output y, and it is x."""
    return ("true", "sp.solve(sp.Eq(" + _u(rhs) + ", " + str(y) + "), " + X + ") == [" + str(x) + "]")


def _piece(p, q):
    """The piece of a path from corner p to corner q as an expression in u: y0 + (rise/run)(u − x0)."""
    return "(" + str(p[1]) + " + sp.Rational(" + str(q[1] - p[1]) + ", " + str(q[0] - p[0]) + ")*(" + X + " - " + str(p[0]) + "))"


def path_y(corners, x, y):
    """The path through `corners` has the value y at x: the piece whose x-values hold x, evaluated there."""
    for p, q in zip(corners, corners[1:]):
        if p[0] <= x <= q[0]:
            return ("true", "(" + str(p[0]) + " <= " + str(x) + " <= " + str(q[0]) + ") and sp.simplify(" + _piece(p, q)
                    + ".subs(" + X + ", " + str(x) + ") - (" + str(y) + ")) == 0")
    raise ValueError("path_y: x is off the path")


def path_table(corners, xs, ys):
    return ("many",) + tuple(path_y(corners, a, b) for a, b in zip(xs, ys))


def path_x(corners, y, x):
    """The path reaches the value y at exactly one x, and it is x: on each piece, either the piece's equation solved
    for u gives x inside the piece, or y lies outside the piece's y-values (and no other piece gives a second x)."""
    out = []
    for p, q in zip(corners, corners[1:]):
        lo, hi = min(p[1], q[1]), max(p[1], q[1])
        if lo <= y <= hi:
            out.append(("true", "sp.solve(sp.Eq(" + _piece(p, q) + ", " + str(y) + "), " + X + ") == [" + str(x) + "]"))
            out.append(("true", str(p[0]) + " <= " + str(x) + " <= " + str(q[0])))
        else:
            out.append(("true", "not (" + str(lo) + " <= " + str(y) + " <= " + str(hi) + ")"))
    return ("many",) + tuple(out)


# ---- sizes: a board's graph as large as the slide allows
def PL(xr, yr, **kw):
    return figs.plane(xr, yr, inches=5.4, pt=18, **kw)


def B(spec):
    return S(spec, inches=5.4, pt=18, reserve=0.75)


def BA(spec):
    return S(spec, inches=5.4, pt=18, reserve=0.95)


def VT(xs, ys, title=None):
    return figs.vtable(xs, ys, title=title)


# ---- the notes
NOTES1 = figs.fit(VT([-1, 0, 4], [-7, -5, 3], title="y = 2x − 5"), pt=18, reserve=0.9)
U1 = figs.curve("U", 1, 0, -1, x=(-2, 2), marks=[(-2, 3), (-1, 0), (0, -1), (1, 0), (2, 3)])
NOTES2 = figs.fit(figs.row([VT([-2, -1, 0, 1, 2], [3, 0, -1, 0, 3], title="y = x² − 1"),
                            figs.grow(figs.plane((-3, 3), (-2, 4), curves=[U1]), 2.0)], gap=2.5), pt=18, reserve=1.0)
P3C = [(0, 1), (3, 7), (8, 9)]
NOTES3 = S(figs.plane((0, 9), (0, 10), paths=[figs.path(P3C)], points=[(1, 3, ""), (2, 5, "")],
                      guides=[(2, 5), (8, 9)], inches=4.4, pt=18), inches=4.4, pt=18, reserve=1.3)

# ---- Example 1 and its Your Turn: tables from a rule
EX1 = figs.fit(VT([-2, 0, 1, 5], [BL, BL, BL, BL]), pt=18, reserve=0.9)
EX1W = figs.fit(VT([-2, 0, 1, 5], [10, 4, 1, -11]), pt=18, reserve=0.9)
YT1 = figs.fit(VT([-2, 0, 1, 3], [BL, BL, BL, BL]), pt=18, reserve=0.9)
YT1A = figs.fit(VT([-2, 0, 1, 3], [11, 3, -1, -9]), pt=18, reserve=0.95)

# ---- Example 2 and its Your Turn: a table from a graph
E2C = [(0, 6), (2, 2), (6, 4), (8, 10)]
EX2 = figs.fit(figs.row([figs.grow(figs.plane((0, 9), (0, 11), paths=[figs.path(E2C)]), 1.4),
                         VT([0, 2, 6, 8], [BL, BL, BL, BL])], gap=2.5), pt=18, reserve=0.9)
EX2W = figs.fit(figs.row([figs.grow(figs.plane((0, 9), (0, 11), paths=[figs.path(E2C)], guides=[(2, 2), (6, 4), (8, 10)]), 1.2),
                          VT([0, 2, 6, 8], [6, 2, 4, 10])], gap=2.0), pt=16, reserve=0.9)
Y2C = [(0, 3), (3, 9), (5, 9), (9, 1)]
YT2 = figs.fit(figs.row([figs.grow(figs.plane((0, 10), (0, 10), paths=[figs.path(Y2C)]), 1.4),
                         VT([0, 3, 5, 9], [BL, BL, BL, BL])], gap=2.5), pt=18, reserve=0.9)
YT2A = figs.fit(figs.row([figs.grow(figs.plane((0, 10), (0, 10), paths=[figs.path(Y2C)]), 1.1),
                          VT([0, 3, 5, 9], [3, 9, 9, 1])], gap=2.0), pt=18, reserve=0.95)

# ---- the boards
B4C = [(0, 8), (4, 0), (10, 6)]
P4 = PL((0, 10), (0, 8), paths=[figs.path(B4C)])
P4A = PL((0, 10), (0, 8), paths=[figs.path(B4C)], guides=[(7, 3)])
B8C = [(0, 1), (6, 4), (10, 12)]
P8 = PL((0, 10), (0, 12), paths=[figs.path(B8C)], ystep=2)
P8A = PL((0, 10), (0, 12), paths=[figs.path(B8C)], ystep=2, guides=[(9, 10)])
# Board 6: four tables of x −1, 0, 1, 2; the keyed one is C (the options are the tables, so they are placed by hand)
B6X = [-1, 0, 1, 2]
B6 = figs.fit(figs.tables4([(B6X, [1, 2, 3, 6]), (B6X, [0, 2, 4, 6]), (B6X, [3, 2, 3, 6]), (B6X, [1, 0, 1, 4])]),
              pt=18, reserve=0.75)
B6A = figs.fit(figs.vtable(B6X, [3, 2, 3, 6], title="C"), pt=18, reserve=0.9)
LETTERS = list("ABCD")     # a figure's letters: computed, so shuffle_choices leaves them where the tables are


# ---- the Independent Set and the banks (paper)
def GP(xr, yr, corners, inches=3.4, **kw):
    return figs.plane(xr, yr, paths=[figs.path(corners)], inches=inches, **kw)


def GT(xr, yr, corners, xs, ys, **kw):
    """A graph beside its table, for "complete the table" from a graph."""
    return figs.row([figs.plane(xr, yr, paths=[figs.path(corners)], inches=3.4, **kw), VT(xs, ys)], gap=1.8, inches=5.6)


IS3C = [(0, 7), (2, 3), (8, 6)]
IS4C = [(0, 1), (4, 9), (10, 6)]
IS5C = [(0, 5), (3, 2), (7, 10)]
QB5C = [(0, 3), (4, 7), (9, 2)]
QB6C = [(0, 2), (3, 8), (9, 10)]
QB7C = [(0, 8), (2, 4), (8, 7)]
QA5C = [(0, 6), (3, 0), (9, 4)]
QA6C = [(0, 10), (4, 2), (9, 3)]
QA7C = [(0, 1), (4, 9), (8, 5)]
QB11X = [-2, -1, 0, 3]
QB11 = figs.tables4([(QB11X, [-14, -11, -10, -1]), (QB11X, [4, 1, 0, 9]), (QB11X, [-14, -12, -10, -4]), (QB11X, [-6, -9, -10, -1])], pt=9.5)
QA11X = [-3, -1, 0, 2]
QA11 = figs.tables4([(QA11X, [-21, -13, -12, -8]), (QA11X, [-3, -11, -12, -8]), (QA11X, [9, 1, 0, 4]), (QA11X, [-18, -14, -12, -8])], pt=9.5)


L = dict(
    code="12.07", unit=12, lesson_no=7,
    title="Functions from Equations, Tables and Graphs",
    unit_title="Relations and Functions",
    benchmark="MA.8.F.1.2",
    benchmark_text="Given a function defined by a graph or an equation, determine whether the function is a linear function. Given an input-output table, determine whether it could represent a linear function.",
    target="I can find the outputs of a function from its equation and from its graph, and show one function as an equation, a table and a graph.",
    essential="How do an equation, a table and a graph show the same function?",
    building_on="Lesson 12.06 sketched graphs from written descriptions, and Lessons 12.04–05 named the intervals where a graph is increasing, decreasing or constant. Lesson 12.03 defined a function: each input is paired with exactly one output. Unit 10 graphed lines from equations and tables of values.",
    working_toward="Lessons 12.08–09 decide whether a function is linear from its graph, its equation or its table, and whether a linear function is also proportional. The Unit Review goes home today, and the unit test is on Tuesday, 9 February.",
    vocab=[("rule", "the equation of a function: it gives the output for every input")],
    ixl=["Complete a function table from an equation — ESE", "Complete a table for a function graph — 7EK",
         "Find values using function graphs — 7N2"],
    closure="Whiteboard question 9 is answered in writing and serves as the exit ticket. A complete answer says that Kim squared 3 and then kept the negative sign, and that the output is 9 because (−3)² = (−3)(−3) = 9. An answer of 9 with no explanation of Kim's mistake is not complete.",

    mtr=[("MTR.2.1", "Students show one function as an equation, a table and a graph, and they move from each form to the others."),
         ("MTR.4.1", "On whiteboard questions 5 and 6, a divided class has one minute to convince a neighbor and then votes again."),
         ("MTR.6.1", "Students check each value they read from a graph by finding the point where two grid lines cross on the graph.")],
    hoq=[("Why does an equation such as y = 2x − 5 give exactly one output for each input?", "DOK 2"),
         ("A table and a graph are said to show the same function. How can you check?", "DOK 2"),
         ("In whiteboard question 8, why can the first piece of the graph never give the answer?", "DOK 3"),
         ("Why is (−3)² positive, while the input −3 is negative?", "DOK 2")],
    differentiation=[
        ("ESE / 504", "Provide a printed table with the x-values already written, and an index card to lay along the grid lines when reading a graph. Keep Notes III on display from whiteboard question 4 on."),
        ("ELL", "**Input**: the x-value you put in. **Output**: the y-value that comes out. **Rule**: the equation that turns each input into its output. **Substitute**: put the number in place of x, in parentheses."),
        ("Enrichment", "Students who finish whiteboard question 6 early find both inputs that give the output 10 for y = x² − 6 and explain why y = 4x − 9 has only one input for each output. The inputs are 4 and −4, because 4² and (−4)² are both 16, and each output of y = 4x − 9 comes from one input, because 4x − 9 grows as x grows.")],

    warmup=[
        dict(stem="A tank fills for 5 minutes and is then left alone for 3 minutes. At what time does the level piece of its graph end?",
             answer="At 8 minutes", check=("eq", "5 + 3", "8")),
        dict(stem="A graph rises from $(0, 1)$ to $(4, 7)$, then falls to $(6, 2)$. Over which interval is it decreasing?",
             answer="From x = 4 to x = 6",
             check=("many", ("true", "sp.Rational(2 - 7, 6 - 4) < 0"), ("true", "sp.Rational(7 - 1, 4 - 0) > 0"))),
        dict(stem="What are the slope and the y-intercept of  $y = 7 - 3x$?", answer="−3 and 7",
             check=("many", ("eq", "sp.diff(7 - 3*" + X + ", " + X + ")", "-3"), ("eq", "(7 - 3*" + X + ").subs(" + X + ", 0)", "7"))),
        dict(stem="Find the value of $x^2$ when x is −5.", answer="25",
             check=("eq", "(-5)**2", "25")),
    ],

    notes=[
        dict(numeral="I", head="From an equation to a table", min=3,
             fig=NOTES1,
             text=["Substitute the input; the result is the output."],
             math=["$2(-1) - 5 = -7,\\qquad 2(0) - 5 = -5,\\qquad 2(4) - 5 = 3$"],
             items2=["Each input gives exactly one output: this equation is a function's rule.",
                     "To find the input for an output, solve:  $2x - 5 = 7$,  so  $x = 6$."],
             letters=False),
        dict(numeral="II", head="From a table to a graph", min=3,
             fig=NOTES2,
             text=["A table's rows are the graph's points."],
             items2=["$y = x^2 - 1$:   when x is −2, y is 3, because $(-2)^2$ is 4."],
             letters=False),
        dict(numeral="III", head="Reading a graph both ways", min=3,
             fig=NOTES3,
             items2=["y when x is 2:  go up from 2 on the x-axis to the graph, then across:  5.",
                     "x when y is 9:  go across from 9 on the y-axis to the graph, then down:  8."],
             letters=False),
    ],

    examples=[
        dict(title="Example 1", min_q=2,
             prompt=["$y = -3x + 4$"], fig=EX1, ask="Complete the table.",
             worked=[dict(min=2,
                          rows=[("x = -2:\\quad -3(-2) + 4 = 10", "substitute the input, in parentheses"),
                                ("x = 0:\\quad -3(0) + 4 = 4", "the output when x is 0"),
                                ("x = 1:\\quad -3(1) + 4 = 1", ""),
                                ("x = 5:\\quad -3(5) + 4 = -11", "")],
                          fig=EX1W, answer="10, 4, 1, −11")],
             check=table_of("-3*u + 4", [-2, 0, 1, 5], [10, 4, 1, -11]),
             your_turn=dict(min=3,
                            prompt=["Complete the table for  $y = -4x + 3$."], fig=YT1, fig_a=YT1A, ask="",
                            steps=["$x = -2$:   $-4(-2) + 3 = 11$", "$x = 0$:   $-4(0) + 3 = 3$",
                                   "$x = 1$:   $-4(1) + 3 = -1$", "$x = 3$:   $-4(3) + 3 = -9$"],
                            answer="11, 3, −1, −9"),
             yt_check=table_of("-4*u + 3", [-2, 0, 1, 3], [11, 3, -1, -9])),
        dict(title="Example 2", min_q=1,
             prompt=["The graph shows a function."], fig=EX2, ask="Complete the table.",
             worked=[dict(min=2,
                          rows=[("x = 0:\\quad y = 6", "up from 0, then across"),
                                ("x = 2:\\quad y = 2", "up from 2, then across"),
                                ("x = 6:\\quad y = 4", "up from 6, then across"),
                                ("x = 8:\\quad y = 10", "up from 8, then across")],
                          fig=EX2W, answer="6, 2, 4, 10")],
             check=path_table(E2C, [0, 2, 6, 8], [6, 2, 4, 10]),
             # repeat_ok: rule D matches only the grid's axis numbers (0 to 10) and small table values; the path
             # (0, 3), (3, 9), (5, 9), (9, 1) appears nowhere above.
             your_turn=dict(repeat_ok=True, min=3,
                            prompt=["The graph shows a function. Complete the table."], fig=YT2, fig_a=YT2A, ask="",
                            steps=["$x = 0$:   $y = 3$", "$x = 3$:   $y = 9$", "$x = 5$:   $y = 9$", "$x = 9$:   $y = 1$"],
                            answer="3, 9, 9, 1"),
             yt_check=path_table(Y2C, [0, 3, 5, 9], [3, 9, 9, 1])),
    ],

    # The round: a rule's output (1); one thing changes, a negative input (2); a squared negative input (3); a graph
    # read at a point that is not marked (4); a vote on a subtraction rule with a negative input (5); a vote on four
    # tables of one x² rule (6); the taxi, the driver's hours the extra number (7); the graph read backwards (8);
    # Kim's (−3)², written (9).
    whiteboard=[
        dict(text=["**For $y = 4x - 9$, find y when x is 5."],
             qtext="For y = 4x − 9, find y when x is 5.",
             steps=["$4(5) - 9 = 11$"],
             answer="11",
             check=sat("4*u - 9", 5, 11),
             wrong="29 — 4(5) + 9, the subtraction taken as addition [Notes I: Substitute the input; the result is the output.]; 36 — 45 − 9, the 4 and the 5 written side by side [Notes I: Substitute the input; the result is the output.]"),
        # repeat_ok: the plan's "one thing changes" — board 1's rule again, with a negative input.
        dict(repeat_ok=True, text=["**For $y = 4x - 9$, find y when x is −2."],
             qtext="For y = 4x − 9, find y when x is −2.",
             steps=["$4(-2) - 9 = -8 - 9$", "$-8 - 9 = -17$"],
             answer="−17",
             check=sat("4*u - 9", -2, -17),
             wrong="−1 — 8 − 9, the product's sign lost [Example 1: x = −2:  −3(−2) + 4 = 10]; 1 — −8 + 9, the subtraction taken as addition [Notes I: Substitute the input; the result is the output.]"),
        dict(text=["**For $y = x^2 - 6$, find y when x is −3."],
             qtext="For y = x² − 6, find y when x is −3.",
             steps=["$(-3)^2 = (-3)(-3) = 9$", "$9 - 6 = 3$"],
             answer="3",
             check=("many", sat("u**2 - 6", -3, 3), ("eq", "(-3)*(-3)", "9")),
             wrong="−15 — (−3)² taken as −9 [Notes II: (−2)² is 4]; −12 — x² taken as 2x: 2(−3) − 6 [Notes II: (−2)² is 4]"),
        # repeat_ok: rule D matches only the grid's axis numbers (0 to 10) and the answer's digit; the path
        # (0, 8), (4, 0), (10, 6) and the reading at x = 7 appear nowhere above.
        dict(repeat_ok=True, text=["**What is y when x is 7?"],
             qtext="The graph of a function is a path from (0, 8) to (4, 0) to (10, 6), on a grid, with only those three points marked. What is y when x is 7?",
             fig=B(P4), fig_a=BA(P4A),
             steps=["up from 7 on the x-axis to the graph", "across to the y-axis:   $y = 3$"],
             answer="3",
             check=path_y(B4C, 7, 3),
             wrong="6 — the y of the nearest marked point, (10, 6) [Notes III: go up from the input to the graph, then across]; 0 — the y of the marked point (4, 0) [Notes III: go up from the input to the graph, then across]"),
        dict(kind="mc", text=["**For $y = 10 - 2x$, what is y when x is −3?"],
             qtext="For y = 10 − 2x, what is y when x is −3?",
             steps=["$-2(-3) = 6$", "$10 + 6 = 16$"],
             choices=["4", "5", "−24", "16"], correct=3, answer="D — 16",
             errors={"A": "the product's sign lost: 10 − 6 [Example 1: x = −2:  −3(−2) + 4 = 10]", "B": "substituted without parentheses: 10 − 2 − 3 [Example 1: x = −2:  −3(−2) + 4 = 10]", "C": "the subtraction done first: 8 · (−3) [Example 1: x = −2:  −3(−2) + 4 = 10]"},
             check=("many", sat("10 - 2*u", -3, 16), ("true", "10 - 6 != 16"), ("eq", "(10 - 2)*(-3)", "-24"),
                    ("true", "(10 - 2)*(-3) != 16"), ("eq", "10 - 2 - 3", "5"), ("true", "10 - 2 - 3 != 16"))),
        dict(kind="mc", text=["**Which table is the table of $y = x^2 + 2$?"],
             qtext="Four tables, A to D, each with the x-values −1, 0, 1 and 2. A: y = 1, 2, 3, 6. B: y = 0, 2, 4, 6. C: y = 3, 2, 3, 6. D: y = 1, 0, 1, 4. Which table is the table of y = x² + 2?",
             fig=B6, fig_a=B6A,
             steps=["$(-1)^2 + 2 = 3$,   $0^2 + 2 = 2$", "$1^2 + 2 = 3$,   $2^2 + 2 = 6$"],
             choices=LETTERS, correct=2, answer="C — 3, 2, 3, 6",
             errors={"A": "(−1)² taken as −1, so y is 1 when x is −1 [Notes II: (−2)² is 4]",
                     "B": "x² taken as 2x: 2x + 2 [Notes II: (−2)² is 4]",
                     "D": "the 2 left off: the table of x² [Notes I: Substitute the input; the result is the output.]"},
             check=("many", table_of("u**2 + 2", B6X, [3, 2, 3, 6]),
                    ("eq", "-1 + 2", "1"), fails("u**2 + 2", -1, 1),
                    table_of("2*u + 2", B6X, [0, 2, 4, 6]), fails("u**2 + 2", -1, 0),
                    table_of("u**2", B6X, [1, 0, 1, 4]), fails("u**2 + 2", 0, 0))),
        dict(text=["A taxi ride of d miles costs c dollars, where $c = 2.5d + 4$.", "A driver works 8 hours.",
                   "**What does a 6-mile ride cost?"],
             qtext="A taxi ride of d miles costs c dollars, where c = 2.5d + 4. A driver works 8 hours. What does a 6-mile ride cost?",
             unneeded="8",
             steps=["$2.5(6) + 4 = 15 + 4$", "$15 + 4 = 19$"],
             answer="A 6-mile ride costs \\$19.",
             check=sat("F(5,2)*u + 4", 6, 19),
             wrong="\\$24 — 2.5(8) + 4, the driver's hours used [an extra number, included on purpose]; \\$15 — 2.5(6), the 4 left off [Notes I: Substitute the input; the result is the output.]"),
        dict(text=["**For which value of x is y equal to 10?"],
             qtext="The graph of a function is a path from (0, 1) to (6, 4) to (10, 12), on a grid, with the three points marked. For which value of x is y equal to 10?",
             fig=B(P8), fig_a=BA(P8A),
             steps=["across from 10 on the y-axis to the graph", "the first piece never reaches 10",
                    "down to the x-axis:   $x = 9$"],
             answer="x = 9",
             check=path_x(B8C, 10, 9),
             wrong="12 — y read when x is 10, the input and the output turned around [Notes III: x when y is 9 — across, then down]; 10 — the output copied as the input [Notes III: reading a graph both ways]"),
        dict(kind="written", text=["Kim completes a table for $y = x^2$. For $x = -3$, she writes $y = -9$.",
                                   "**What did Kim do wrong? Find the output."],
             qtext="Kim completes a table for y = x². For x = −3, she writes y = −9. What did Kim do wrong? Find the output.",
             steps=["Kim squared 3 and kept the negative sign", "$(-3)^2 = (-3)(-3) = 9$"],
             answer="Kim kept the negative sign. The output is 9.",
             check=("many", sat("u**2", -3, 9), ("eq", "(-3)*(-3)", "9"), fails("u**2", -3, -9)),
             wrong="'−9 is right, because the input is negative' — the square of a negative taken as negative [Notes II: (−2)² is 4]; −6 — x² taken as 2x [Notes II: (−2)² is 4]"),
    ],

    # The six (the plan's kinds, in its order): a table from a linear rule with a fraction (1); a table from an x²
    # rule (2); a graph read for y (3) and read backwards for x (4); a table from a graph, two of its x's not at a
    # corner (5); the pattern breaks — an equation run backwards, the input for an output (6).
    independent=[
        dict(stem="Complete the table for $y = \\frac{1}{2}x - 3$.",
             fig=VT([-4, 0, 2, 6], [BL, BL, BL, BL]), fig_key=VT([-4, 0, 2, 6], [-5, -3, -2, 0]),
             answer="−5, −3, −2, 0",
             why="½(−4) − 3 = −5, ½(0) − 3 = −3, ½(2) − 3 = −2 and ½(6) − 3 = 0.",
             check=table_of("F(1,2)*u - 3", [-4, 0, 2, 6], [-5, -3, -2, 0]), space=0.3),
        dict(stem="Complete the table for $y = x^2 - 9$.",
             fig=VT([-3, -1, 0, 2], [BL, BL, BL, BL]), fig_key=VT([-3, -1, 0, 2], [0, -8, -9, -5]),
             answer="0, −8, −9, −5",
             why="(−3)² − 9 = 9 − 9 = 0, (−1)² − 9 = 1 − 9 = −8, 0² − 9 = −9 and 2² − 9 = 4 − 9 = −5.",
             check=table_of("u**2 - 9", [-3, -1, 0, 2], [0, -8, -9, -5]), space=0.3),
        # repeat_ok (questions 3–5): rule D matches only the grids' axis numbers (0 to 10) and single digits; each
        # path is new.
        dict(repeat_ok=True, stem="The graph shows a function. What is y when x is 6?",
             fig=GP((0, 9), (0, 8), IS3C),
             answer="5", why="Go up from 6 on the x-axis to the graph, then across: the graph passes through (6, 5).",
             check=path_y(IS3C, 6, 5), space=0.3),
        dict(repeat_ok=True, stem="The graph shows a function. For which value of x is y equal to 5?",
             fig=GP((0, 10), (0, 10), IS4C, inches=3.7),
             answer="x = 2", why="Go across from 5 on the y-axis to the graph, then down: the graph passes through (2, 5). The second piece stays between 6 and 9, so it never reaches 5.",
             check=path_x(IS4C, 5, 2), space=0.3),
        dict(repeat_ok=True, stem="The graph shows a function. Complete the table.",
             fig=GT((0, 8), (0, 10), IS5C, [0, 1, 3, 5], [BL, BL, BL, BL], ystep=2),
             fig_key=GT((0, 8), (0, 10), IS5C, [0, 1, 3, 5], [5, 4, 2, 6], ystep=2),
             answer="5, 4, 2, 6", why="The graph passes through (0, 5), (1, 4), (3, 2) and (5, 6).",
             check=path_table(IS5C, [0, 1, 3, 5], [5, 4, 2, 6]), space=0.3),
        dict(stem="For $y = 3x + 2$, which input gives the output 20?",
             answer="x = 6", why="Solve 3x + 2 = 20 for x: 3x = 18, so x = 6. Check: 3(6) + 2 = 20.",
             check=solves("3*u + 2", 20, 6), space=0.6),
    ],

    # Bank: a rule's output, linear then x² (1–2); tables from a linear rule with a fraction and from an x² rule
    # (3–4); a graph read for y, read backwards, and read into a table (5–7); the input for an output (8); a story's
    # rule (9); two diagnostics, a negative input and four tables (10–11); a select-all of the points on an x² rule
    # (12). The additional bank mirrors it position by position with new numbers.
    bank=[
        dict(heading="For questions 1 and 2, find y for the given x."),
        dict(stem="For $y = 5x - 8$, find y when x is 3.", answer="7", why="5(3) − 8 = 15 − 8 = 7.",
             check=sat("5*u - 8", 3, 7), space=0.4),
        dict(stem="For $y = x^2 + 9$, find y when x is −3.", answer="18", why="(−3)² = 9, and 9 + 9 = 18.",
             check=sat("u**2 + 9", -3, 18), space=0.4),
        dict(heading="For questions 3 and 4, complete the table for the equation."),
        dict(stem="$y = \\frac{3}{2}x + 4$",
             fig=VT([-2, 0, 2, 4], [BL, BL, BL, BL]), fig_key=VT([-2, 0, 2, 4], [1, 4, 7, 10]),
             answer="1, 4, 7, 10", why="(3/2)(−2) + 4 = 1, (3/2)(0) + 4 = 4, (3/2)(2) + 4 = 7 and (3/2)(4) + 4 = 10.",
             check=table_of("F(3,2)*u + 4", [-2, 0, 2, 4], [1, 4, 7, 10]), space=0.4),
        dict(stem="$y = x^2 + 5$",
             fig=VT([-2, -1, 0, 3], [BL, BL, BL, BL]), fig_key=VT([-2, -1, 0, 3], [9, 6, 5, 14]),
             answer="9, 6, 5, 14", why="(−2)² + 5 = 9, (−1)² + 5 = 6, 0² + 5 = 5 and 3² + 5 = 14.",
             check=table_of("u**2 + 5", [-2, -1, 0, 3], [9, 6, 5, 14]), space=0.4),
        dict(heading="For questions 5, 6 and 7, the graph shows a function."),
        dict(stem="What is y when x is 6?", fig=GP((0, 10), (0, 8), QB5C),
             answer="5", why="Go up from 6 on the x-axis to the graph, then across: the graph passes through (6, 5).",
             check=path_y(QB5C, 6, 5), space=0.4),
        dict(stem="For which value of x is y equal to 6?", fig=GP((0, 10), (0, 10), QB6C),
             answer="x = 2", why="Go across from 6 on the y-axis to the graph, then down: the graph passes through (2, 6). The second piece stays between 8 and 10.",
             check=path_x(QB6C, 6, 2), space=0.4),
        dict(stem="Complete the table.",
             fig=GT((0, 9), (0, 9), QB7C, [0, 1, 2, 6], [BL, BL, BL, BL]),
             fig_key=GT((0, 9), (0, 9), QB7C, [0, 1, 2, 6], [8, 6, 4, 6]),
             answer="8, 6, 4, 6", why="The graph passes through (0, 8), (1, 6), (2, 4) and (6, 6).",
             check=path_table(QB7C, [0, 1, 2, 6], [8, 6, 4, 6]), space=0.4),
        dict(heading="Find the input."),
        dict(stem="For $y = 4x + 7$, which input gives the output 31?", answer="x = 6",
             why="Solve 4x + 7 = 31 for x: 4x = 24, so x = 6. Check: 4(6) + 7 = 31.",
             check=solves("4*u + 7", 31, 6), space=0.5),
        dict(heading="Solve the problem."),
        dict(stem="A bike rental costs c dollars for h hours, where $c = 6h + 5$. What does a 4-hour rental cost?",
             answer="A 4-hour rental costs \\$29.", why="6(4) + 5 = 24 + 5 = 29.",
             check=sat("6*u + 5", 4, 29), space=0.5),
        dict(heading="Choose one."),
        dict(stem="For $y = 7 - 5x$, what is y when x is −2?",
             choices=["0", "17", "−3", "−4"], correct=1, answer="B",
             why="−5(−2) = 10, and 7 + 10 = 17.",
             check=("many", sat("7 - 5*u", -2, 17), ("true", "7 - 10 != 17"), ("eq", "(7 - 5)*(-2)", "-4"),
                    ("true", "(7 - 5)*(-2) != 17"), ("eq", "7 - 5 - 2", "0"), ("true", "7 - 5 - 2 != 17")),
             errors={"A": "substituted without parentheses: 7 − 5 − 2 [Example 1: x = −2:  −3(−2) + 4 = 10]", "C": "the product's sign lost: 7 − 10 [Example 1: x = −2:  −3(−2) + 4 = 10]", "D": "the subtraction done first: 2 · (−2) [Example 1: x = −2:  −3(−2) + 4 = 10]"}),
        dict(stem="Which table is the table of $y = x^2 - 10$?", fig=QB11,
             choices=LETTERS, correct=3, answer="D",
             why="(−2)² − 10 = −6, (−1)² − 10 = −9, 0² − 10 = −10 and 3² − 10 = −1.",
             check=("many", table_of("u**2 - 10", QB11X, [-6, -9, -10, -1]),
                    ("eq", "-4 - 10", "-14"), ("eq", "-1 - 10", "-11"), ("eq", "0 - 10", "-10"), ("eq", "3**2 - 10", "-1"),
                    fails("u**2 - 10", -2, -14),
                    table_of("u**2", QB11X, [4, 1, 0, 9]), fails("u**2 - 10", 0, 0),
                    table_of("2*u - 10", QB11X, [-14, -12, -10, -4]), fails("u**2 - 10", -1, -12)),
             errors={"A": "(−2)² and (−1)² taken as −4 and −1 [Notes II: (−2)² is 4]",
                     "B": "the 10 left off: the table of x² [Notes I: Substitute the input; the result is the output.]",
                     "C": "x² taken as 2x: 2x − 10 [Notes II: (−2)² is 4]"}),
        dict(heading="Select all that apply."),
        dict(stem="Select all the points on the graph of $y = x^2 - 5$.",
             choices=["$(0, -5)$", "$(-1, -6)$", "$(3, 4)$", "$(3, 1)$", "$(-2, -1)$"], correct=[0, 2, 4], answer="A, C and E",
             why="(−2)² − 5 = −1, 0² − 5 = −5 and 3² − 5 = 4. (−1)² − 5 is −4, not −6, and 3² − 5 is 4, not 1.",
             check=("many", sat("u**2 - 5", -2, -1), sat("u**2 - 5", 0, -5), sat("u**2 - 5", 3, 4),
                    fails("u**2 - 5", -1, -6), fails("u**2 - 5", 3, 1)),
             errors={"B": "(−1)² taken as −1 [Notes II: (−2)² is 4]", "D": "x² taken as 2x: 2(3) − 5 = 1 [Notes II: (−2)² is 4]"}),
    ],

    additional=[
        dict(heading="For questions 1 and 2, find y for the given x."),
        dict(stem="For $y = -6x + 1$, find y when x is 3.", answer="−17", why="−6(3) + 1 = −18 + 1 = −17.",
             check=sat("-6*u + 1", 3, -17), space=0.4),
        dict(stem="For $y = x^2 + 6$, find y when x is −4.", answer="22", why="(−4)² = 16, and 16 + 6 = 22.",
             check=sat("u**2 + 6", -4, 22), space=0.4),
        dict(heading="For questions 3 and 4, complete the table for the equation."),
        dict(stem="$y = -\\frac{3}{2}x + 1$",
             fig=VT([-2, 0, 2, 4], [BL, BL, BL, BL]), fig_key=VT([-2, 0, 2, 4], [4, 1, -2, -5]),
             answer="4, 1, −2, −5", why="−(3/2)(−2) + 1 = 4, −(3/2)(0) + 1 = 1, −(3/2)(2) + 1 = −2 and −(3/2)(4) + 1 = −5.",
             check=table_of("-F(3,2)*u + 1", [-2, 0, 2, 4], [4, 1, -2, -5]), space=0.4),
        dict(stem="$y = x^2 + 7$",
             fig=VT([-3, -1, 0, 2], [BL, BL, BL, BL]), fig_key=VT([-3, -1, 0, 2], [16, 8, 7, 11]),
             answer="16, 8, 7, 11", why="(−3)² + 7 = 16, (−1)² + 7 = 8, 0² + 7 = 7 and 2² + 7 = 11.",
             check=table_of("u**2 + 7", [-3, -1, 0, 2], [16, 8, 7, 11]), space=0.4),
        dict(heading="For questions 5, 6 and 7, the graph shows a function."),
        dict(stem="What is y when x is 6?", fig=GP((0, 10), (0, 7), QA5C),
             answer="2", why="Go up from 6 on the x-axis to the graph, then across: the graph passes through (6, 2).",
             check=path_y(QA5C, 6, 2), space=0.4),
        dict(stem="For which value of x is y equal to 4?", fig=GP((0, 10), (0, 11), QA6C),
             answer="x = 3", why="Go across from 4 on the y-axis to the graph, then down: the graph passes through (3, 4). The second piece stays between 2 and 3.",
             check=path_x(QA6C, 4, 3), space=0.4),
        dict(stem="Complete the table.",
             fig=GT((0, 9), (0, 10), QA7C, [0, 2, 4, 7], [BL, BL, BL, BL]),
             fig_key=GT((0, 9), (0, 10), QA7C, [0, 2, 4, 7], [1, 5, 9, 6]),
             answer="1, 5, 9, 6", why="The graph passes through (0, 1), (2, 5), (4, 9) and (7, 6).",
             check=path_table(QA7C, [0, 2, 4, 7], [1, 5, 9, 6]), space=0.4),
        dict(heading="Find the input."),
        dict(stem="For $y = 5x + 3$, which input gives the output 38?", answer="x = 7",
             why="Solve 5x + 3 = 38 for x: 5x = 35, so x = 7. Check: 5(7) + 3 = 38.",
             check=solves("5*u + 3", 38, 7), space=0.5),
        dict(heading="Solve the problem."),
        dict(stem="A pottery class costs c dollars for w weeks, where $c = 12w + 15$. What do 5 weeks cost?",
             answer="Five weeks cost \\$75.", why="12(5) + 15 = 60 + 15 = 75.",
             check=sat("12*u + 15", 5, 75), space=0.5),
        dict(heading="Choose one."),
        dict(stem="For $y = 8 - 3x$, what is y when x is −2?",
             choices=["3", "2", "14", "−10"], correct=2, answer="C",
             why="−3(−2) = 6, and 8 + 6 = 14.",
             check=("many", sat("8 - 3*u", -2, 14), ("true", "8 - 6 != 14"), ("eq", "(8 - 3)*(-2)", "-10"),
                    ("true", "(8 - 3)*(-2) != 14"), ("eq", "8 - 3 - 2", "3"), ("true", "8 - 3 - 2 != 14")),
             errors={"A": "substituted without parentheses: 8 − 3 − 2 [Example 1: x = −2:  −3(−2) + 4 = 10]", "B": "the product's sign lost: 8 − 6 [Example 1: x = −2:  −3(−2) + 4 = 10]", "D": "the subtraction done first: 5 · (−2) [Example 1: x = −2:  −3(−2) + 4 = 10]"}),
        dict(stem="Which table is the table of $y = x^2 - 12$?", fig=QA11,
             choices=LETTERS, correct=1, answer="B",
             why="(−3)² − 12 = −3, (−1)² − 12 = −11, 0² − 12 = −12 and 2² − 12 = −8.",
             check=("many", table_of("u**2 - 12", QA11X, [-3, -11, -12, -8]),
                    ("eq", "-9 - 12", "-21"), ("eq", "-1 - 12", "-13"), ("eq", "0 - 12", "-12"), ("eq", "2**2 - 12", "-8"),
                    fails("u**2 - 12", -3, -21),
                    table_of("u**2", QA11X, [9, 1, 0, 4]), fails("u**2 - 12", 0, 0),
                    table_of("2*u - 12", QA11X, [-18, -14, -12, -8]), fails("u**2 - 12", -3, -18)),
             errors={"A": "(−3)² and (−1)² taken as −9 and −1 [Notes II: (−2)² is 4]",
                     "C": "the 12 left off: the table of x² [Notes I: Substitute the input; the result is the output.]",
                     "D": "x² taken as 2x: 2x − 12 [Notes II: (−2)² is 4]"}),
        dict(heading="Select all that apply."),
        dict(stem="Select all the points on the graph of $y = x^2 - 4$.",
             choices=["$(2, 0)$", "$(3, 2)$", "$(0, -4)$", "$(-3, 5)$", "$(-2, -8)$"], correct=[0, 2, 3], answer="A, C and D",
             why="(−3)² − 4 = 5, 0² − 4 = −4 and 2² − 4 = 0. (−2)² − 4 is 0, not −8, and 3² − 4 is 5, not 2.",
             check=("many", sat("u**2 - 4", -3, 5), sat("u**2 - 4", 0, -4), sat("u**2 - 4", 2, 0),
                    fails("u**2 - 4", -2, -8), fails("u**2 - 4", 3, 2)),
             errors={"B": "x² taken as 2x: 2(3) − 4 = 2 [Notes II: (−2)² is 4]", "E": "(−2)² taken as −4 [Notes II: (−2)² is 4]"}),
    ],

    te=dict(
        must="Students find the outputs of a function from its equation, read the graph of a function both ways, and show one function as an equation, a table and a graph. This prepares the benchmark's task, deciding whether a function defined by a graph, an equation or a table is linear (MA.8.F.1.2), which Lessons 12.08–09 teach.",
        must_not="Function notation, such as f(x), is Algebra 1 and is not used. Whether a function is linear is not asked today. Every value a student reads from a graph is at a point where two grid lines cross, so no reading is an estimate.",
        read_first=[
            "Built from the benchmark and the B1G-M first (the unit's Lesson Outlines, §12.07, standing decisions 6 and 11). This is the bridge day: before a class can judge whether a function is linear, it must move between the three forms. A state-named misconception is not connecting a table to the graph of the same function; Notes II says the one sentence that answers it.",
            "Tables stand up, x beside y, so that a table's rows are the graph's points. Every graph a student reads is a path with closed endpoints, and every value read from it is at a lattice point of the grid: board 4 and Independent Set questions 3 and 5 read a point that is not marked.",
            "The Unit Review goes home today. Its last section (is it linear?) is taught on Monday in Lessons 12.08–09."],
        materials="Whiteboards and markers, and an index card for each student to lay along the grid lines. Hand out the Independent Set, one per student, after whiteboard question 9. The Unit Review goes home today, one per student.",
        variation="Whiteboard questions 1 to 3 substitute into a rule: a positive input, then one thing changes (a negative input), then a squared negative input. Question 4 reads a graph at a point that is not marked. Questions 5 and 6 are votes on a negative input in a subtraction rule and on four tables of one x² rule. Question 7 carries the driver's hours as the extra number. The pattern breaks at question 8, which reads the graph backwards, from y to x, where the first piece never reaches the output. Question 9 is written. The set runs a fraction rule, an x² rule, a graph read for y, then for x, a table from a graph, and breaks the pattern at question 6, an equation run backwards.",
        audit=["Every output is re-derived by sympy at build time from its rule; every value read from a path is re-derived from the piece of the path whose x-values hold it, and every value of x read backwards is checked to be the only one on the path; every graph is drawn by u12/figs12.py, which refuses a corner off the lattice and a guide to a point not on the graph."],
        changes=["Math Nation 12 was read for scope and test item shapes only; the lesson is built from the benchmark and the unit's plan."],
    ),
)
