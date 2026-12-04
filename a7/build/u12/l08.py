# A7 12.08+09  Is It Linear? — MA.8.F.1.2 with MA.8.AR.3.1. Mon 8 Feb 2027, 53 minutes; the unit's last lesson
# (the test is Tue 9 Feb). Built from the unit's Lesson Outlines, section 12.08+09, and standing decisions 12, 13, 14:
# "could" of every table; the rate of change between each pair of rows; "It is also proportional when y is 0 when x is 0."
# Checks: a table's rate of change is computed between each pair of neighboring rows; an equation is linear when its
# second derivative in x is 0 (y = mx + b, m may be 0) and nonlinear when it is not.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction as Fr
import figs12 as figs
S = figs.slide

X = "sp.Symbol('u', real=True)"


def _u(e):
    import re
    return re.sub(r"\bu\b", X, e)


def _q(v):
    return "F('" + str(v) + "')"


def ne(a, b):
    return ("true", "sp.simplify((" + a + ") - (" + b + ")) != 0")


def sat(rhs, x, y):
    """(x, y) makes y = rhs true (rhs in u)."""
    return ("true", "sp.simplify((" + _u(rhs) + ").subs(" + X + ", " + x + ") - (" + y + ")) == 0")


def table_of(rhs, xs, ys):
    """Each y of a printed table is rhs at its x."""
    return ("many",) + tuple(sat(rhs, str(a), str(b)) for a, b in zip(xs, ys))


def _rate(xs, ys, i):
    return "(" + _q(ys[i + 1]) + " - " + _q(ys[i]) + ")/(" + _q(xs[i + 1]) + " - " + _q(xs[i]) + ")"


def rates(xs, ys, r):
    """A constant rate of change: between each pair of neighboring rows, (change in y) ÷ (change in x) = r."""
    return ("many",) + tuple(("eq", _rate(xs, ys, i), r) for i in range(len(xs) - 1))


def rate_list(xs, ys, rs):
    """The rate of change between each pair of neighboring rows is rs[i], in order."""
    return ("many",) + tuple(("eq", _rate(xs, ys, i), r) for i, r in enumerate(rs))


def _differ(exprs):
    """The expressions are not all one number."""
    return ("true", "sp.FiniteSet(" + ", ".join(exprs) + ") != sp.FiniteSet(" + exprs[0] + ")")


def not_const(xs, ys):
    """The rates of change between neighboring rows are NOT all one number."""
    return _differ([_rate(xs, ys, i) for i in range(len(xs) - 1)])


def dy_uneven(ys):
    """The changes in y alone are not all one number (a wrong option's fact)."""
    return _differ([_q(ys[i + 1]) + " - " + _q(ys[i]) for i in range(len(ys) - 1)])


def dx_uneven(xs):
    """The x-values do not increase by one amount (a wrong option's fact)."""
    return _differ([_q(xs[i + 1]) + " - " + _q(xs[i]) for i in range(len(xs) - 1)])


def ratio_uneven(xs, ys):
    """y ÷ x is not one number for every pair (a wrong option's fact)."""
    return _differ([_q(y) + "/" + _q(x) for x, y in zip(xs, ys)])


def distinct(inputs):
    """No input is written twice: each input is paired with exactly one output (the pairs' inputs all differ)."""
    return ("many",) + tuple(("true", str(a) + " != " + str(b)) for i, a in enumerate(inputs) for b in inputs[i + 1:])


def lin(rhs):
    """y = rhs (in u) is linear: it can be written y = mx + b (its second derivative in x is 0; m may be 0)."""
    return ("true", "sp.simplify(sp.diff(" + _u(rhs) + ", " + X + ", 2)) == 0")


def nonlin(rhs):
    """y = rhs (in u) is NOT linear."""
    return ("true", "sp.simplify(sp.diff(" + _u(rhs) + ", " + X + ", 2)) != 0")


def prop_eq(rhs):
    """y = rhs is linear and proportional: y is 0 when x is 0."""
    return ("many", lin(rhs), ("true", "sp.simplify((" + _u(rhs) + ").subs(" + X + ", 0)) == 0"))


def not_prop_eq(rhs):
    """y = rhs is linear and NOT proportional: y is not 0 when x is 0."""
    return ("many", lin(rhs), ("true", "sp.simplify((" + _u(rhs) + ").subs(" + X + ", 0)) != 0"))


def T(xs, ys):
    """A board's table, on the question slide."""
    return figs.fit(figs.vtable(xs, ys), pt=20, reserve=0.75)


def TA(xs, ys):
    """The same table on the answer slide, beside the steps."""
    return figs.fit(figs.vtable(xs, ys), pt=18, reserve=0.95)


def PT(xs, ys):
    """A table on paper."""
    return figs.vtable(xs, ys)


# ---- the notes
NOTES1 = figs.fit(figs.row([figs.plane((-4, 4), (-4, 6), xs=1, ys=2, xstep=2, ystep=2, aspect=1.0, lines=[(2, -3), (-1, 0), (0, 4)]),
                            figs.plane((-3, 3), (0, 9), ys=3, aspect=1.6, curves=[figs.curve("U", 1, 0, 0, x=(-3, 3))]),
                            figs.plane((0, 12), (0, 12), xs=2, ys=2, xstep=2, ystep=2, aspect=0.8,
                                       curves=[figs.curve("recip", c=12, x=(1, 12))])],
                           gap=1.5, titles=[None, "y = x²", "y = 12/x"]), pt=18, unit=1.45, reserve=0.95)
NOTES2 = figs.fit(figs.row([figs.vtable([0, 2, 5, 6], [1, 7, 16, 19]), figs.vtable([0, 1, 2, 3], [0, 1, 4, 9])],
                           gap=6.0, titles=["could be linear", "not linear"]), pt=18, reserve=1.6)
NOTES3 = figs.fit(figs.row([figs.plane((0, 3), (0, 10), ys=2, aspect=0.45, lines=[figs.prop(3, ""), (3, 1, "")]),
                            figs.plane((0, 4), (0, 4), aspect=0.55, vlines=[figs.vline(3, "x = 3")])],
                           gap=2.5, titles=[[("y = 3x", figs.BLUE), ("y = 3x + 1", figs.ORANGE)], "not a function"]), pt=18, unit=3.1, reserve=0.95)

# ---- the examples
EX1 = T([2, 3, 6, 10], [9, 7, 1, -7])
EX1W = TA([2, 3, 6, 10], [9, 7, 1, -7])
YT1 = T([1, 4, 5, 9], [2, 14, 18, 34])
YT1A = TA([1, 4, 5, 9], [2, 14, 18, 34])

# ---- board 5: four graphs on one window, written in the plan's order (the key first; shuffle_choices letters them)
W5 = dict(xr=(-3, 5), yr=(-4, 6), step=2)
C5_OK = dict(curves=[figs.curve("U", -1, 0, 4, x=(-2, 2))])
C5_FLAT = dict(lines=[(0, -1, "")])
C5_FALL = dict(lines=[(-1, 5, "")])
C5_SEG = dict(paths=[figs.path([(0, -3), (4, 5)])])
C5 = figs.graphs4(W5, [C5_FLAT, C5_FALL, C5_OK, C5_SEG], gap=3.4)
C5A = S(figs.row([figs.plane((-3, 5), (-4, 6), step=2, inches=3.6, pt=18,
                              curves=[figs.curve("U", -1, 0, 4, x=(-2, 2), marks=[(-1, 3), (0, 4), (1, 3)])])],
                 titles=["C"], inches=3.6, pt=18), inches=3.6, pt=18, reserve=1.1)

# ---- the Independent Set and the banks: paper figures
WS1 = dict(xr=(0, 8), yr=(0, 10), xs=2, ys=2, step=4)
IS1 = figs.graphs4(WS1, [dict(paths=[figs.path([(2, 4), (4, 9)], lattice=False)]),
                         dict(lines=[(-1, 9, "")]),
                         dict(lines=[(0, 6, "")]),
                         dict(curves=[figs.curve("recip", c=20, x=(2, 8))])], pt=9.5, inches=7.2, each=2.0, gap=1.5)
BK4 = figs.plane((0, 6), (0, 8), curves=[figs.curve("U", 1, 3, 2, x=(1, 5), marks=[(1, 6), (3, 2), (5, 6)])], inches=2.4)
AD4 = figs.plane((0, 12), (0, 12), xs=2, ys=2, curves=[figs.curve("recip", c=24, x=(2, 12), marks=[(2, 12), (4, 6), (6, 4), (12, 2)])],
                 inches=2.4)


TB = "Could the table represent a linear function? Explain."

L = dict(
    code="12.08", unit=12, lesson_no="8–9", label="Lessons 8–9",
    title="Is It Linear?",
    unit_title="Relations and Functions",
    benchmark="MA.8.F.1.2",
    benchmark_text="Given a function defined by a graph or an equation, determine whether the function is a linear function. Given an input-output table, determine whether it could represent a linear function.",
    benchmarks=[("MA.8.F.1.2", "Given a function defined by a graph or an equation, determine whether the function is a linear function. Given an input-output table, determine whether it could represent a linear function."),
                ("MA.8.AR.3.1", "Determine if a linear relationship is also a proportional relationship.")],
    target="I can decide whether a function is linear from its graph, its equation or its table, and whether a linear function is also proportional.",
    essential="A table shows only some of a function's pairs. What can a table tell you about whether the function is linear, and what can it not?",
    building_on="Lesson 12.07 moved a function between its equation, its table and its graph. Lesson 10.01 decided whether a linear relationship is also proportional, and Lessons 10.02 and 10.03 found the slope from two points and from a table.",
    working_toward="The unit test is on Tuesday, 9 February. In Algebra 1 (MA.912.F.1.1), students classify functions by type and write them in function notation.",
    vocab=[("linear function", "a function with a constant rate of change: its graph is a straight line, and its equation can be written as $y = mx + b$"),
           ("nonlinear function", "a function whose rate of change is not constant: its graph is not a straight line")],
    ixl=["Identify linear and nonlinear functions: graphs and equations — XB8", "Identify linear and nonlinear functions: tables — VGS"],
    closure="Whiteboard question 9 is answered in writing and serves as the exit ticket. A complete answer says that Mia is not correct and gives the reason: y = 6x − 6 is linear, but y is −6 when x is 0, and a linear function is also proportional only when y is 0 when x is 0. An answer of \"no\" with no reason is not complete.",

    mtr=[("MTR.2.1", "Students decide whether a function is linear from a graph, from an equation and from a table, and they see that each shows the same fact: a constant rate of change."),
         ("MTR.4.1", "On whiteboard questions 5 and 6, a divided class has one minute to convince a neighbor and then votes again."),
         ("MTR.6.1", "Students check every table by finding the rate of change between each pair of rows, not only the change in y.")],
    hoq=[("Why does a table only show that a function could be linear?", "DOK 2"),
         ("Whiteboard question 3's y-values change by 2, then 4, then 6. Why is the table still linear?", "DOK 2"),
         ("y = −4 has no x in it. How can it be a linear function?", "DOK 2"),
         ("The line x = 3 is straight. Why is it not a linear function?", "DOK 3")],
    differentiation=[
        ("ESE / 504", "Provide a printed table with a third column headed \"rate of change\" beside each pair of rows. Keep Notes II on display from whiteboard question 1 on."),
        ("ELL", "**Linear**: a straight line. **Nonlinear**: not a straight line, such as a curve. **Rate of change**: the change in y divided by the change in x. **Could**: it is possible, but the table does not show every pair."),
        ("Enrichment", "Students who finish whiteboard question 8 early write a table of four rows with unequal steps in x that could represent a linear function with a rate of change of −3, and then change one output so that it could not.")],

    warmup=[
        dict(stem="For  $y = x^2 - 4$,  find y when x is −3.", answer="5",
             check=("eq", "(-3)**2 - 4", "5")),
        dict(stem="Is the relation  {(2, 5), (3, 5), (4, 5)}  a function?",
             answer="Yes. Each input is paired with exactly one output.",
             check=distinct([p[0] for p in [(2, 5), (3, 5), (4, 5)]])),
        dict(stem="Find the slope of the line through (1, 5) and (4, 14).", answer="3",
             check=("eq", "F(14 - 5, 4 - 1)", "3")),
        dict(stem="A linear relationship has y = 6 when x = 0. Is it also proportional?",
             answer="No, because y is 6, not 0, when x is 0.",
             check=ne("6", "0")),
    ],

    notes=[
        dict(numeral="I", head="From a graph or an equation", min=4,
             fig=NOTES1,
             text=["Linear:  y = 2x − 3,  y = −x  and  y = 4  (m is 0: a horizontal line).",
                   "Nonlinear:  y = x²  (x has an exponent) and  y = 12/x  (x is in a denominator)."],
             letters=False),
        dict(numeral="II", head="From a table: find the rate of change between each pair of rows", min=4,
             fig=NOTES2,
             text=["First:  6 ÷ 2 = 3,  9 ÷ 3 = 3,  3 ÷ 1 = 3.",
                   "Constant, so the table could represent a linear function.",
                   "Second:  1, then 3, then 5.  Not constant, so it cannot.",
                   "Could: a table shows only some of the pairs."],
             letters=False),
        dict(numeral="III", head="Linear, and also proportional?", min=3,
             fig=NOTES3,
             text=["It is also proportional when y is 0 when x is 0:  y = 3x is,  y = 3x + 1 is not.",
                   "Check that it is a function first: the line x = 3 pairs the input 3 with every output."],
             letters=False),
    ],

    examples=[
        dict(title="Example 1", min_q=1,
             prompt=["The table shows a function."], fig=EX1, ask=TB,
             worked=[dict(min=2,
                          rows=[("\\frac{7 - 9}{3 - 2} = \\frac{-2}{1} = -2", "rows 1 and 2"),
                                ("\\frac{1 - 7}{6 - 3} = \\frac{-6}{3} = -2", "rows 2 and 3"),
                                ("\\frac{-7 - 1}{10 - 6} = \\frac{-8}{4} = -2", "rows 3 and 4")],
                          fig=EX1W, answer="Yes. The rate of change is always −2.")],
             check=("many", rates([2, 3, 6, 10], [9, 7, 1, -7], "-2"), table_of("-2*u + 13", [2, 3, 6, 10], [9, 7, 1, -7])),
             your_turn=dict(min=3,
                            prompt=["The table shows a function."], fig=YT1, fig_a=YT1A, ask=TB,
                            steps=["Rows 1 and 2:   $\\frac{14 - 2}{4 - 1} = \\frac{12}{3} = 4$",
                                   "Rows 2 and 3:   $\\frac{18 - 14}{5 - 4} = \\frac{4}{1} = 4$",
                                   "Rows 3 and 4:   $\\frac{34 - 18}{9 - 5} = \\frac{16}{4} = 4$"],
                            answer="Yes. The rate of change is always 4."),
             yt_check=("many", rates([1, 4, 5, 9], [2, 14, 18, 34], "4"), table_of("4*u - 2", [1, 4, 5, 9], [2, 14, 18, 34]))),
        dict(title="Example 2", min_q=1,
             prompt=["A function is defined by  $y = 5 - 2x$."], ask="Is it linear? Is it also proportional?",
             worked=[dict(min=2,
                          rows=[("y = 5 - 2x = -2x + 5", "y = mx + b:  linear"),
                                ("\\text{When } x = 0:\\quad y = 5 - 2(0) = 5", "y is 5 when x is 0:  not 0")],
                          answer="Linear, and not proportional.")],
             check=("many", not_prop_eq("5 - 2*u"), ("eq", _u("(5 - 2*u) - (-2*u + 5)"), "0"), sat("5 - 2*u", "0", "5")),
             your_turn=dict(min=3,
                            prompt=["A function is defined by  $y = 9 - 4x$."], ask="Is it linear? Is it also proportional?",
                            steps=["Write it as $y = mx + b$:   $y = -4x + 9$",
                                   "When $x = 0$:   $y = 9 - 4(0) = 9$"],
                            answer="Linear, and not proportional."),
             yt_check=("many", not_prop_eq("9 - 4*u"), ("eq", _u("(9 - 4*u) - (-4*u + 9)"), "0"), sat("9 - 4*u", "0", "9"))),
    ],

    # The round: a table with equal steps that could be linear (1); one output changed, so it cannot (2); unequal
    # steps — the pattern breaks: the changes in y are 2, 4, 6 and the rate is still 2 (3); four equations (4); the
    # diagnostic on four graphs (5); the diagnostic on four reasons for a table (6); the club's savings, its members
    # the extra number (7); backwards, a missing output (8); Mia's claim, written (9).
    whiteboard=[
        dict(text=["The table shows a function.", "**" + TB],
             qtext="The table shows a function: x 0, 1, 2, 3; y 4, 7, 10, 13. Could the table represent a linear function? Explain.",
             fig=T([0, 1, 2, 3], [4, 7, 10, 13]), fig_a=TA([0, 1, 2, 3], [4, 7, 10, 13]),
             steps=["$\\frac{7 - 4}{1} = 3$,   $\\frac{10 - 7}{1} = 3$,   $\\frac{13 - 10}{1} = 3$",
                    "constant rate of change:  3"],
             answer="Yes. The rate of change is always 3.",
             check=("many", rates([0, 1, 2, 3], [4, 7, 10, 13], "3"), table_of("3*u + 4", [0, 1, 2, 3], [4, 7, 10, 13])),
             wrong="'no, it is not proportional' — y is 4 when x is 0, so linear read as proportional [Florida B1G-M, AR.3.1: constant rate of change confused with constant ratio]; 'yes' with no reason [Notes II: find the rate of change between each pair of rows]"),
        dict(text=["The table shows a function.", "**" + TB],
             qtext="The table shows a function: x 0, 1, 2, 3; y 4, 7, 10, 14. Could the table represent a linear function? Explain.",
             fig=T([0, 1, 2, 3], [4, 7, 10, 14]), fig_a=TA([0, 1, 2, 3], [4, 7, 10, 14]),
             steps=["$\\frac{7 - 4}{1} = 3$,   $\\frac{10 - 7}{1} = 3$,   $\\frac{14 - 10}{1} = 4$",
                    "3, then 3, then 4:  not constant"],
             answer="No. The rate of change is 3, then 3, then 4.",
             check=("many", rate_list([0, 1, 2, 3], [4, 7, 10, 14], ["3", "3", "4"]), not_const([0, 1, 2, 3], [4, 7, 10, 14])),
             wrong="'yes' — the first two rates checked and the last one not [Notes II: find the rate of change between each pair of rows]"),
        dict(text=["The table shows a function.", "**" + TB],
             qtext="The table shows a function: x 1, 2, 4, 7; y 3, 5, 9, 15. Could the table represent a linear function? Explain.",
             fig=T([1, 2, 4, 7], [3, 5, 9, 15]), fig_a=TA([1, 2, 4, 7], [3, 5, 9, 15]),
             steps=["$\\frac{5 - 3}{2 - 1} = \\frac{2}{1} = 2$",
                    "$\\frac{9 - 5}{4 - 2} = \\frac{4}{2} = 2$",
                    "$\\frac{15 - 9}{7 - 4} = \\frac{6}{3} = 2$"],
             answer="Yes. The rate of change is always 2.",
             check=("many", rates([1, 2, 4, 7], [3, 5, 9, 15], "2"), table_of("2*u + 1", [1, 2, 4, 7], [3, 5, 9, 15]),
                    dy_uneven([3, 5, 9, 15])),
             wrong="'no, y changes by 2, then 4, then 6' — the change in y alone, with unequal steps in x [Notes II: find the rate of change between each pair of rows]"),
        dict(text=["$y = 7 - x$        $y = x^3$        $y = 0.5x$        $y = -4$",
                   "**Which of the four equations define a linear function?"],
             steps=["$y = 7 - x$ is $y = -x + 7$:  linear",
                    "$y = 0.5x$ is $y = 0.5x + 0$:  linear",
                    "$y = -4$ is $y = 0x - 4$:  linear, m is 0",
                    "$y = x^3$:  x has an exponent, nonlinear"],
             answer="y = 7 − x, y = 0.5x and y = −4",
             check=("many", lin("7 - u"), lin("F(1,2)*u"), lin("-4"), nonlin("u**3"),
                    ("eq", _u("(7 - u) - (-u + 7)"), "0")),
             wrong="y = −4 left out — a constant function taken for not linear [Notes I: y = 4, m is 0, a horizontal line]; y = x³ included — the exponent missed [Notes I: x has an exponent]"),
        dict(kind="mc", text=["**Each graph shows a function. Which one is not linear?"],
             qtext="Four graphs, each on its own axes with the same scales: A the horizontal line y = −1; B the line y = −x + 5; C an upside-down U with its highest point at (0, 4); D the segment of y = 2x − 3 from x = 0 to x = 4. Which graph shows a function that is not linear?",
             fig=S(C5, inches=14.0, pt=18, reserve=0.75), fig_a=C5A,
             steps=["C is a curve, not a straight line",
                    "(−1, 3), (0, 4), (1, 3):  1, then −1"],
             choices=["A", "B", "C", "D"], correct=2, answer="C",
             errors={"A": "a constant function taken for not linear [Notes I: y = 4, m is 0, a horizontal line]", "B": "a falling line taken for not linear [Notes I: y = −x is linear]", "D": "a graph that stops taken for not linear [Notes I: a linear function's graph is a straight line]"},
             check=("many", nonlin("-u**2 + 4"), table_of("-u**2 + 4", [-1, 0, 1], [3, 4, 3]),
                    rate_list([-1, 0, 1], [3, 4, 3], ["1", "-1"]),
                    lin("-1"), lin("-u + 5"), lin("2*u - 3"), table_of("2*u - 3", [0, 4], [-3, 5]))),
        dict(kind="mc", text=["The table shows a function.", "**Could the table represent a linear function?"],
             qtext="The table shows a function: x 1, 2, 5, 6; y 5, 7, 13, 15. Could the table represent a linear function?",
             fig=T([1, 2, 5, 6], [5, 7, 13, 15]), fig_a=TA([1, 2, 5, 6], [5, 7, 13, 15]),
             steps=["$\\frac{7 - 5}{2 - 1} = 2$,   $\\frac{13 - 7}{5 - 2} = 2$,   $\\frac{15 - 13}{6 - 5} = 2$",
                    "constant rate of change:  2"],
             choices=["No, because the change in y is not constant.", "Yes, because the rate of change is constant.", "No, because the steps in x are not equal.", "No, because y ÷ x is not always the same."],
             correct=1, answer="B — Yes. The rate of change is always 2.",
             errors={"A": "the change in y alone, 2, 6, 2, with unequal steps in x [Notes II: find the rate of change between each pair of rows]", "C": "unequal steps in x taken to rule it out [Notes II: find the rate of change between each pair of rows]", "D": "the test for proportional used for linear [Florida B1G-M, AR.3.1: constant rate of change confused with constant ratio]"},
             check=("many", rates([1, 2, 5, 6], [5, 7, 13, 15], "2"), table_of("2*u + 3", [1, 2, 5, 6], [5, 7, 13, 15]),
                    dy_uneven([5, 7, 13, 15]), dx_uneven([1, 2, 5, 6]), ratio_uneven([1, 2, 5, 6], [5, 7, 13, 15]))),
        dict(text=["A club with 25 members has \\$40 after 1 week, \\$80 after 2 weeks,",
                   "\\$160 after 3 weeks and \\$320 after 4 weeks.",
                   "**Could its savings be a linear function of the weeks? Explain."],
             unneeded="25",
             steps=["$\\frac{80 - 40}{1} = 40$,   $\\frac{160 - 80}{1} = 80$,   $\\frac{320 - 160}{1} = 160$",
                    "40, then 80, then 160:  not constant"],
             answer="No. The rate of change is 40,\u00a0then\u00a080,\u00a0then\u00a0160.",    # no-break spaces: the reveal wraps after "is", not before "160."
             check=("many", rate_list([1, 2, 3, 4], [40, 80, 160, 320], ["40", "80", "160"]), not_const([1, 2, 3, 4], [40, 80, 160, 320])),
             wrong="'yes, the savings go up every week' — increasing taken for linear [Notes II: find the rate of change between each pair of rows]; 25 used as the weeks or the rate [an extra number, included on purpose]"),
        dict(text=["The table shows a linear function.", "**Find n."],
             qtext="The table shows a linear function: x 1, 3, 5, 9; y 4, 10, n, 28. Find n.",
             fig=T([1, 3, 5, 9], [4, 10, "n", 28]), fig_a=TA([1, 3, 5, 9], [4, 10, "n", 28]),
             steps=["Rate of change:   $\\frac{10 - 4}{3 - 1} = 3$",
                    "From x = 3 to x = 5:   $10 + 2(3) = 16$",
                    "Check:   $\\frac{28 - 16}{9 - 5} = 3$",
                    "$n = 16$"],
             answer="16",
             check=("many", rates([1, 3, 5, 9], [4, 10, 16, 28], "3"), ("eq", "10 + 2*3", "16")),
             wrong="13 — the y-values taken to go up by 3 for each row, not for every 1 unit of x [Notes II: find the rate of change between each pair of rows]; 19 — 28 − 9, the last change taken as one step [Notes II: find the rate of change between each pair of rows]"),
        dict(kind="written", text=["A function is defined by  $y = 6x - 6$.  Mia says it is proportional,",
                                   "because it is linear.", "**Is Mia correct? Explain."],
             qtext="A function is defined by y = 6x − 6. Mia says it is proportional, because it is linear. Is Mia correct? Explain.",
             steps=["Linear:   $y = 6x - 6$ is $y = mx + b$",
                    "At $x = 0$:   $6(0) - 6 = -6$",
                    "−6 is not 0:  not proportional"],
             answer="No, because y is −6 when x is 0.",
             check=("many", not_prop_eq("6*u - 6"), sat("6*u - 6", "0", "-6")),
             wrong="'yes, it is linear' — linear taken to mean proportional [Florida B1G-M, AR.3.1: constant rate of change confused with constant ratio]"),
    ],

    # The six: four graphs, which is not linear (1); five equations sorted (2); a table with equal steps that is not
    # linear (3); unequal steps that could be linear, with the rate (4); linear and also proportional (5); a missing
    # output (6).
    independent=[
        dict(stem="Each graph shows a function. Which graph shows a function that is not linear?",
             fig=IS1,
             choices=["A", "B", "C", "D"], correct=3, answer="D",
             why="Graph D is a curve, not a straight line, so its rate of change is not constant. Graphs A, B and C are straight.",
             errors={"A": "a graph that stops taken for not linear [Notes I: a linear function's graph is a straight line]", "B": "a falling line taken for not linear [Notes I: y = −x is linear]", "C": "a constant function taken for not linear [Notes I: y = 4, m is 0, a horizontal line]"},
             check=("many", nonlin("20/u"), rate_list([2, 4, 5], [10, 5, 4], ["F(-5,2)", "-1"]),
                    lin("F(5,2)*u - 1"), table_of("F(5,2)*u - 1", [2, 4], [4, 9]), lin("-u + 9"), lin("6"))),
        dict(stem="Identify each equation as linear or nonlinear.   $y = \\frac{x}{3} + 2 \\qquad y = 3x^2 \\qquad y = 8x \\qquad y = x^3 + 1 \\qquad y = -6$",
             answer="Linear: y = x/3 + 2, y = 8x and y = −6. Nonlinear: y = 3x² and y = x³ + 1.",
             why="x/3 + 2 is (1/3)x + 2, 8x is 8x + 0 and −6 is 0x − 6: each can be written as y = mx + b. In 3x² and x³ + 1, x has an exponent.",
             check=("many", lin("u/3 + 2"), lin("8*u"), lin("-6"), nonlin("3*u**2"), nonlin("u**3 + 1")), space=0.5),
        dict(stem="The table shows a function. Could the table represent a linear function? Explain.",
             fig=PT([1, 2, 3, 4], [2, 6, 12, 20]),
             answer="No. The rate of change is 4, then 6, then 8.",
             why="The x-values go up by 1, so each rate of change is the change in y: 4 ÷ 1, 6 ÷ 1 and 8 ÷ 1. They are not the same.",
             check=("many", rate_list([1, 2, 3, 4], [2, 6, 12, 20], ["4", "6", "8"]), not_const([1, 2, 3, 4], [2, 6, 12, 20])), space=0.6),
        dict(stem="The table shows a function. Could the table represent a linear function? If it could, what is its rate of change?",
             fig=PT([1, 2, 4, 7], [7, 2, -8, -23]),
             answer="Yes. The rate of change is always −5.",
             why="(2 − 7) ÷ (2 − 1) = −5, (−8 − 2) ÷ (4 − 2) = −5 and (−23 − (−8)) ÷ (7 − 4) = −5.",
             check=("many", rates([1, 2, 4, 7], [7, 2, -8, -23], "-5"), table_of("-5*u + 12", [1, 2, 4, 7], [7, 2, -8, -23])), space=0.6),
        dict(stem="A function is defined by $y = \\frac{2}{3}x$. Is it linear? Is it also proportional? Explain.",
             answer="It is linear and proportional: y is 0 when x is 0.",
             why="(2/3)x is (2/3)x + 0, so it can be written as y = mx + b, and (2/3)(0) = 0.",
             check=prop_eq("F(2,3)*u"), space=0.5),
        dict(stem="The table shows a linear function. Find n.",
             fig=PT([2, 4, 7, 10], [5, 11, "n", 29]),
             answer="20",
             why="The rate of change is (11 − 5) ÷ (4 − 2) = 3. From x = 4 to x = 7 is 3 units: 11 + 3(3) = 20. Check: (29 − 20) ÷ (10 − 7) = 3.",
             check=("many", rates([2, 4, 7, 10], [5, 11, 20, 29], "3"), ("eq", "11 + 3*3", "20")), space=0.6),
    ],

    bank=[
        dict(heading="For questions 1 to 3, the table shows a function. Could the table represent a linear function? Explain."),
        dict(stem="", fig=PT([0, 1, 2, 3], [-4, 5, 14, 23]),
             answer="Yes. The rate of change is always 9.", why="Each x-step is 1 and each change in y is 9.",
             check=("many", rates([0, 1, 2, 3], [-4, 5, 14, 23], "9"), table_of("9*u - 4", [0, 1, 2, 3], [-4, 5, 14, 23])), space=0.4),
        dict(stem="", fig=PT([0, 1, 2, 3], [7, 8, 11, 16]),
             answer="No. The rate of change is 1, then 3, then 5.", why="Each x-step is 1, and the changes in y are 1, 3 and 5.",
             check=("many", rate_list([0, 1, 2, 3], [7, 8, 11, 16], ["1", "3", "5"]), not_const([0, 1, 2, 3], [7, 8, 11, 16])), space=0.4),
        dict(stem="", fig=PT([2, 3, 7, 9], [13, 17, 33, 41]),
             answer="Yes. The rate of change is always 4.", why="4 ÷ 1 = 4, 16 ÷ 4 = 4 and 8 ÷ 2 = 4.",
             check=("many", rates([2, 3, 7, 9], [13, 17, 33, 41], "4"), table_of("4*u + 5", [2, 3, 7, 9], [13, 17, 33, 41])), space=0.4),
        dict(heading="Use the graph."),
        dict(stem="The graph shows a function. Is the function linear? Explain.",
             fig=BK4,
             answer="No. Its graph is not a straight line.", why="Through (1, 6), (3, 2) and (5, 6), the rate of change is −2, then 2: not constant.",
             check=("many", nonlin("(u - 3)**2 + 2"), rate_list([1, 3, 5], [6, 2, 6], ["-2", "2"])), space=0.4),
        dict(heading="Select all that apply."),
        dict(stem="Select all the equations that define a linear function.",
             choices=["$y = \\frac{1}{4}x$", "$y = 4x^2$", "$y = \\frac{18}{x}$", "$y = 3$", "$y = 7x - 2$"],
             correct=[0, 3, 4], answer="A, D, E",
             why="A, D and E can be written as y = mx + b (D is y = 0x + 3). In B, x has an exponent; in C, x is in a denominator.",
             errors={"B": "the exponent missed [Notes I: x has an exponent]", "C": "x in a denominator read as a coefficient [Notes I: x is in a denominator]"},
             check=("many", lin("7*u - 2"), lin("F(1,4)*u"), lin("3"), nonlin("4*u**2"), nonlin("18/u"))),
        dict(heading="For questions 6 and 7, a function is defined by the equation. Is it linear? Is it also proportional? Explain."),
        dict(stem="$y = 10x$", answer="It is linear and proportional: y is 0 when x is 0.", why="10x is 10x + 0, and 10(0) = 0.",
             check=prop_eq("10*u"), space=0.4),
        dict(stem="$y = 7 - 6x$", answer="It is linear, and not proportional: y is 7 when x is 0.", why="7 − 6x is −6x + 7, and 7 − 6(0) = 7.",
             check=("many", not_prop_eq("7 - 6*u"), sat("7 - 6*u", "0", "7")), space=0.4),
        dict(heading="Choose one."),
        dict(stem="The table shows a function. Could the table represent a linear function?",
             fig=PT([1, 3, 4, 6], [7, 13, 16, 22]),
             choices=["Yes, because the rate of change is constant.", "No, because y does not change by the same amount from row to row.", "No, because y ÷ x is not the same for every pair.", "No, because the x-values do not increase by the same amount."],
             correct=0, answer="A", why="6 ÷ 2 = 3, 3 ÷ 1 = 3 and 6 ÷ 2 = 3: the rate of change is always 3.",
             errors={"B": "the change in y alone, 6, 3, 6, with unequal steps in x [Notes II: find the rate of change between each pair of rows]", "C": "the test for proportional used for linear [Florida B1G-M, AR.3.1: constant rate of change confused with constant ratio]", "D": "unequal steps in x taken to rule it out [Notes II: find the rate of change between each pair of rows]"},
             check=("many", rates([1, 3, 4, 6], [7, 13, 16, 22], "3"), dy_uneven([7, 13, 16, 22]), dx_uneven([1, 3, 4, 6]),
                    ratio_uneven([1, 3, 4, 6], [7, 13, 16, 22]))),
        dict(stem="A function is defined by $y = -3x + 8$. Which statement is true?",
             choices=["The function is not linear, because its graph does not pass through the origin.", "The function is linear and proportional, because its rate of change is constant.", "The function is linear but not proportional, because y is 8 when x is 0.", "The function is not linear, because its rate of change is negative."],
             correct=2, answer="C", why="−3x + 8 is y = mx + b, so it is linear; −3(0) + 8 = 8, not 0, so it is not proportional.",
             errors={"A": "the test for proportional used for linear [Notes III: it is also proportional when y is 0 when x is 0]", "B": "linear taken to mean proportional [Florida B1G-M, AR.3.1: constant rate of change confused with constant ratio]", "D": "a falling line taken for not linear [Notes I: y = −x is linear]"},
             check=("many", not_prop_eq("-3*u + 8"), sat("-3*u + 8", "0", "8"))),
        dict(heading="Find the missing number."),
        dict(stem="The table shows a linear function. Find n.", fig=PT([0, 2, 3, 6], [5, "n", 14, 23]),
             answer="11", why="The rate of change is (23 − 14) ÷ (6 − 3) = 3. From x = 0 to x = 2: 5 + 2(3) = 11. Check: (14 − 11) ÷ (3 − 2) = 3.",
             check=("many", rates([0, 2, 3, 6], [5, 11, 14, 23], "3"), ("eq", "5 + 2*3", "11")), space=0.5),
        dict(heading="Solve the problem."),
        dict(stem="A phone plan's total cost is \\$30 after 1 month, \\$55 after 2 months, \\$80 after 3 months and \\$105 after 4 months. Could the total cost be a linear function of the number of months? Explain.",
             answer="Yes. The rate of change is always 25 dollars per month.",
             why="55 − 30 = 25, 80 − 55 = 25 and 105 − 80 = 25, each for 1 month.",
             check=rates([1, 2, 3, 4], [30, 55, 80, 105], "25"), space=0.5),
        dict(heading="Explain."),
        dict(stem="Leo says the table with the x-values 1, 2, 3 and the y-values 2, 4, 8 could represent a linear function, because y increases every time. Is Leo correct? Explain.",
             answer="No. The rate of change is 2, then 4.",
             why="(4 − 2) ÷ 1 = 2 and (8 − 4) ÷ 1 = 4. Increasing is not the same as a constant rate of change.",
             check=("many", rate_list([1, 2, 3], [2, 4, 8], ["2", "4"]), not_const([1, 2, 3], [2, 4, 8])), space=0.6),
    ],

    additional=[
        dict(heading="For questions 1 to 3, the table shows a function. Could the table represent a linear function? Explain."),
        dict(stem="", fig=PT([0, 1, 2, 3], [1, 7, 13, 19]),
             answer="Yes. The rate of change is always 6.", why="Each x-step is 1 and each change in y is 6.",
             check=("many", rates([0, 1, 2, 3], [1, 7, 13, 19], "6"), table_of("6*u + 1", [0, 1, 2, 3], [1, 7, 13, 19])), space=0.4),
        dict(stem="", fig=PT([0, 1, 2, 3], [-2, -1, 6, 25]),
             answer="No. The rate of change is 1, then 7, then 19.", why="Each x-step is 1, and the changes in y are 1, 7 and 19.",
             check=("many", rate_list([0, 1, 2, 3], [-2, -1, 6, 25], ["1", "7", "19"]), not_const([0, 1, 2, 3], [-2, -1, 6, 25])), space=0.4),
        dict(stem="", fig=PT([1, 2, 6, 9], [2, 7, 27, 42]),
             answer="Yes. The rate of change is always 5.", why="5 ÷ 1 = 5, 20 ÷ 4 = 5 and 15 ÷ 3 = 5.",
             check=("many", rates([1, 2, 6, 9], [2, 7, 27, 42], "5"), table_of("5*u - 3", [1, 2, 6, 9], [2, 7, 27, 42])), space=0.4),
        dict(heading="Use the graph."),
        dict(stem="The graph shows a function. Is the function linear? Explain.",
             fig=AD4,
             answer="No. Its graph is not a straight line.", why="Through (2, 12), (4, 6) and (6, 4), the rate of change is −3, then −1: not constant.",
             check=("many", nonlin("24/u"), rate_list([2, 4, 6], [12, 6, 4], ["-3", "-1"])), space=0.4),
        dict(heading="Select all that apply."),
        dict(stem="Select all the equations that define a linear function.",
             choices=["$y = \\frac{10}{x}$", "$y = \\frac{4}{3}x$", "$y = 5x^2$", "$y = 3 + 5x$", "$y = -2$"],
             correct=[1, 3, 4], answer="B, D, E",
             why="B, D and E can be written as y = mx + b (E is y = 0x − 2). In C, x has an exponent; in A, x is in a denominator.",
             errors={"A": "x in a denominator read as a coefficient [Notes I: x is in a denominator]", "C": "the exponent missed [Notes I: x has an exponent]"},
             check=("many", lin("3 + 5*u"), lin("F(4,3)*u"), lin("-2"), nonlin("5*u**2"), nonlin("10/u"))),
        dict(heading="For questions 6 and 7, a function is defined by the equation. Is it linear? Is it also proportional? Explain."),
        dict(stem="$y = -7x$", answer="It is linear and proportional: y is 0 when x is 0.", why="−7x is −7x + 0, and −7(0) = 0.",
             check=prop_eq("-7*u"), space=0.4),
        dict(stem="$y = 4 - 9x$", answer="It is linear, and not proportional: y is 4 when x is 0.", why="4 − 9x is −9x + 4, and 4 − 9(0) = 4.",
             check=("many", not_prop_eq("4 - 9*u"), sat("4 - 9*u", "0", "4")), space=0.4),
        dict(heading="Choose one."),
        dict(stem="The table shows a function. Could the table represent a linear function?",
             fig=PT([2, 3, 5, 8], [11, 13, 17, 23]),
             choices=["No, because y ÷ x is not the same for every pair.", "No, because y does not change by the same amount from row to row.", "No, because the x-values do not increase by the same amount.", "Yes, because the rate of change is constant."],
             correct=3, answer="D", why="2 ÷ 1 = 2, 4 ÷ 2 = 2 and 6 ÷ 3 = 2: the rate of change is always 2.",
             errors={"A": "the test for proportional used for linear [Florida B1G-M, AR.3.1: constant rate of change confused with constant ratio]", "B": "the change in y alone, 2, 4, 6, with unequal steps in x [Notes II: find the rate of change between each pair of rows]", "C": "unequal steps in x taken to rule it out [Notes II: find the rate of change between each pair of rows]"},
             check=("many", rates([2, 3, 5, 8], [11, 13, 17, 23], "2"), dy_uneven([11, 13, 17, 23]), dx_uneven([2, 3, 5, 8]),
                    ratio_uneven([2, 3, 5, 8], [11, 13, 17, 23]))),
        dict(stem="A function is defined by $y = -4x + 7$. Which statement is true?",
             choices=["The function is linear and proportional, because its rate of change is constant.", "The function is linear but not proportional, because y is 7 when x is 0.", "The function is not linear, because its graph does not pass through the origin.", "The function is not linear, because its rate of change is negative."],
             correct=1, answer="B", why="−4x + 7 is y = mx + b, so it is linear; −4(0) + 7 = 7, not 0, so it is not proportional.",
             errors={"A": "linear taken to mean proportional [Florida B1G-M, AR.3.1: constant rate of change confused with constant ratio]", "C": "the test for proportional used for linear [Notes III: it is also proportional when y is 0 when x is 0]", "D": "a falling line taken for not linear [Notes I: y = −x is linear]"},
             check=("many", not_prop_eq("-4*u + 7"), sat("-4*u + 7", "0", "7"))),
        dict(heading="Find the missing number."),
        dict(stem="The table shows a linear function. Find n.", fig=PT([0, 3, 4, 7], [2, "n", 10, 16]),
             answer="8", why="The rate of change is (16 − 10) ÷ (7 − 4) = 2. From x = 0 to x = 3: 2 + 3(2) = 8. Check: (10 − 8) ÷ (4 − 3) = 2.",
             check=("many", rates([0, 3, 4, 7], [2, 8, 10, 16], "2"), ("eq", "2 + 3*2", "8")), space=0.5),
        dict(heading="Solve the problem."),
        dict(stem="A gym's total charge is \\$40 after 1 month, \\$60 after 2 months, \\$80 after 3 months and \\$100 after 4 months. Could the total charge be a linear function of the number of months? Explain.",
             answer="Yes. The rate of change is always 20 dollars per month.",
             why="60 − 40 = 20, 80 − 60 = 20 and 100 − 80 = 20, each for 1 month.",
             check=rates([1, 2, 3, 4], [40, 60, 80, 100], "20"), space=0.5),
        dict(heading="Explain."),
        dict(stem="Ava says the table with the x-values 1, 2, 3 and the y-values 3, 9, 27 could represent a linear function, because y increases every time. Is Ava correct? Explain.",
             answer="No. The rate of change is 6, then 18.",
             why="(9 − 3) ÷ 1 = 6 and (27 − 9) ÷ 1 = 18. Increasing is not the same as a constant rate of change.",
             check=("many", rate_list([1, 2, 3], [3, 9, 27], ["6", "18"]), not_const([1, 2, 3], [3, 9, 27])), space=0.6),
    ],

    te=dict(
        must="Students determine whether a function given by a graph or an equation is linear, and whether an input-output table could represent a linear function, by finding the rate of change between each pair of rows (MA.8.F.1.2). They determine whether a linear function is also proportional: it is when y is 0 when x is 0 (MA.8.AR.3.1).",
        must_not="Function notation is not used; it belongs to Algebra 1. The vertical line test is not named in any question or key. A table is never said to be linear, only to be able to represent a linear function, because a table shows only some of the pairs. Students are not asked to name the kind of a nonlinear function.",
        materials="Students need whiteboards and markers, and each student needs one copy of the Independent Set.",
        variation="Whiteboard questions 1 and 2 use one table with one output changed. The pattern breaks at question 3, where the steps in x are unequal and the changes in y are 2, 4 and 6, yet the rate of change is 2 between every pair of rows. Question 4 moves to equations and question 5 to graphs. Question 6 is a vote on four reasons for one table, question 7 is a story with an extra number, question 8 runs backwards to a missing output, and question 9 is written. The Independent Set moves from graphs to equations, then to a table with equal steps that is not linear, a table with unequal steps that could be, a proportional function and a missing output.",
        audit=["Every table's rate of change is computed by sympy at build time between each pair of neighboring rows; a table that could be linear is checked to have one rate and to lie on its line, and a table that is not linear is checked to have more than one rate.",
               "Every equation called linear is checked to have a second derivative of 0 in x, so it can be written as y = mx + b, and every equation called nonlinear is checked not to. Every proportional function is checked to give y = 0 at x = 0, and every function that is not proportional to give another value."],
        changes=["Nothing was taken from Math Nation; the lesson follows the unit's Lesson Outlines, section 12.08+09."],
        read_first=["A table is always asked with \"could\": a table shows only some of the pairs. The rate of change is found between each pair of rows, so a table with unequal steps in x is decided by the rate of change, not by the change in y.",
                    "Notes III closes with the line x = 3: it is straight, but it is not a function at all, because it pairs the input 3 with every output. It is one line of the notes and is not on the test."],
    ),
)
