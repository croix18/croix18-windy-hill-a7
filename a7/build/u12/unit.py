# A7 Unit 12 — Relations and Functions: Reference Sheet, Unit Review (home Fri 5 Feb with 12.07; A7 has no review day)
# and the assessment as THE PRACTICE TEST ALONE (ruling 49): the unit test is a random set of the practice page, so
# this paper is the test's blueprint — its sixteen questions in this order with these points are what the page
# generates with new numbers and what the master sheet maps. One period (ruling 51; Tue 9 Feb): 16 questions,
# 20 points, sections by benchmark in teaching order F.1.1 · F.1.3 · F.1.2 with AR.3.1, tracker 8 · 5 · 7 — exactly
# the outline's "The test" (reviewed 4 Dec). No transfer items and no Form A/B.
#
# The unit's standing decisions hold on every page: relation, domain, range, function, independent and dependent
# named once and used every day; domain and range are a list in braces (each value once, least to greatest) or an
# inequality with two closed ends; "Each input is paired with exactly one output", and a "no" names the input and its
# two outputs; the vertical line test is named in no question; never f(x); intervals are named by x-values; "could"
# of a table; "It is also proportional when y is 0 when x is 0."
#
# Numbers: the practice paper's are the outline's own (reserved for it). The Review uses its own — none of the
# paper's and none a lesson shows: the stories of a delivery van, an elevator, a hot-air balloon and a water bottle;
# the rules y = 3x − 7, y = 9 − 2x, y = x² + 4, y = 2x − 6, y = 6x − 1, y = 8/x (its curve) and, of its own, y = −6, y = 2x²,
# y = 10/x, y = −3x + 10 (a table), y = 2x + 1 (a segment), y = −(3/2)x + 9 and y = (3/4)x (the SSDD table). The
# Reference Sheet works the lessons' own Notes examples (what the class saw).
#
# Every check is sympy over exact rationals: a function is checked pair by pair (no input with two outputs), a domain
# or a range as a set, an interval by the sign of its piece's slope, a table by its rule at every x, and a wrong
# option is held to be NOT the key by its own "!=" clause.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction as Fr
import figs12 as figs         # its own name: every unit's gates run in one process

BLANK = figs.BLANK
# A blank in a sentence ("The independent variable is ____ and …"). Two runs of underscores in one stem would be read
# as the kit's __vocab__ markup, so the underscores stand one at a time, joined by no-break spaces: the blank never
# breaks across a line.
BL = "\u00a0".join("_" * 8)


def _q(v):
    """A number as a sympy-ready exact string."""
    if isinstance(v, Fr):
        return f"F({v.numerator},{v.denominator})"
    return f"F('{v}')"


def rates(xs, ys, m):
    """The change in y divided by the change in x is m between every two consecutive pairs (a table that could be
    linear)."""
    return ("many",) + tuple(("eq", f"({_q(y1)} - {_q(y0)})/({_q(x1)} - {_q(x0)})", _q(m))
                             for x0, y0, x1, y1 in zip(xs, ys, xs[1:], ys[1:]))


def rule_of(expr, xs, ys):
    """Each y of a table is the rule's value at its x: `expr` in X, e.g. "X**2 - 3"."""
    return ("many",) + tuple(("eq", expr.replace("X", f"({_q(x)})"), _q(y)) for x, y in zip(xs, ys))


def is_function(pairs):
    """Each input is paired with exactly one output: any two pairs with the same input have the same output."""
    out = []
    for i in range(len(pairs)):
        for j in range(i + 1, len(pairs)):
            (a, b), (c, d) = pairs[i], pairs[j]
            out.append(("true", f"({a} != {c}) or ({b} == {d})"))
    return ("many",) + tuple(out)


def two_outputs(pairs, x, y1, y2):
    """The relation is not a function: the input x is paired with y1 and with y2, two different outputs."""
    P = repr([tuple(p) for p in pairs])
    return ("true", f"({x}, {y1}) in {P} and ({x}, {y2}) in {P} and {y1} != {y2}")


def as_set(vals, keyed):
    """The values, each once, are exactly the keyed list, and the keyed list runs from least to greatest."""
    return ("many", ("true", f"sp.FiniteSet(*{list(vals)!r}) == sp.FiniteSet(*{list(keyed)!r})"),
            ("true", " < ".join(str(v) for v in keyed)))


def on_piece(p, q, x, y):
    """(x, y) lies on the straight piece from p to q."""
    (x0, y0), (x1, y1) = p, q
    return ("many", ("true", f"{x0} <= {x} <= {x1}"), ("eq", f"{y0} + F({y1 - y0}, {x1 - x0})*({x} - {x0})", str(y)))


def sign(p, q):
    """The sign of the slope of the piece from p to q, as a sympy expression: 1 increasing, 0 constant, −1 decreasing."""
    (x0, y0), (x1, y1) = p, q
    return f"sp.sign(F({y1 - y0}, {x1 - x0}))"


def stack(specs, gap=3.6):
    """Figures of figs12 set one above another as ONE picture (the kit prints one figure per item), each centred
    across, `gap` units apart — a graph over its matching grid (question 7), a table over nothing else. (Unit 10's
    helper.) The result is sized by figs.fit, so one unit is one em of the paper's lettering."""
    sh, top = [], 0.0
    for s in specs:
        x0, x1, y0, y1 = figs._extent(s["shapes"])
        dx, dy = -(x0 + x1) / 2.0, top - y1
        for e in s["shapes"]:
            e = dict(e)
            if e["t"] == "seg":
                e["a"] = (e["a"][0] + dx, e["a"][1] + dy); e["b"] = (e["b"][0] + dx, e["b"][1] + dy)
            elif e["t"] == "circle":
                e["c"] = (e["c"][0] + dx, e["c"][1] + dy)
            elif e["t"] == "text":
                e["xy"] = (e["xy"][0] + dx, e["xy"][1] + dy)
            sh.append(e)
        top -= (y1 - y0) + gap
    return figs.fit(dict(kind="shapes", fs=22, shapes=sh), pt=9.5)


# ------------------------------------------------------------------ the practice paper's figures
Q1_PAIRS = [(-3, 4), (0, 4), (2, -1), (2, 7)]

Q2_CORNERS = [(-4, 2), (0, -2), (6, 4)]
Q2_FIG = figs.plane((-5, 7), (-3, 5), paths=[figs.path(Q2_CORNERS, label=True)], inches=3.9)

# question 3: four tables of four pairs (the state's item 12, its shape); the key is D
Q3_T = [([4, 4, 6, 8], [7, 3, 3, 10]), ([2, 4, 2, 4], [7, 3, 3, 10]), ([6, 6, 6, 6], [7, 3, 9, 10]), ([2, 4, 6, 8], [7, 3, 3, 10])]
Q3_FIG = figs.tables4(Q3_T, pt=9.5)

Q4_PAIRS = [(-2, 5), (1, 0), (3, 5), (6, 8)]
Q4_FIG = figs.mapping(Q4_PAIRS)

Q5_PTS = [(-3, 1), (-1, 4), (2, 4), (2, -2), (3, 0), (5, 3)]
Q5_FIG = figs.plane((-5, 6), (-4, 6), points=[(x, y, "") for x, y in Q5_PTS], inches=3.8)

# question 7: the train (the state's item 14, its shape): the graph over the matching grid; the key checks one box a row
Q7_CORNERS = [(0, 0), (4, 60), (15, 60), (20, 0)]
Q7_ROWS = ["0 to 4 minutes", "4 to 15 minutes", "15 to 20 minutes"]
Q7_COLS = ["constant", "increasing", "decreasing"]
_q7g = figs.grow(figs.plane((0, 20), (0, 70), ys=10, xstep=2, ystep=1, aspect=2.2, xname="time in minutes",
                            yname="speed in miles per hour", paths=[figs.path(Q7_CORNERS)]), 1.6)
_q7m, _q7k = figs.match_pair(Q7_ROWS, Q7_COLS, ["increasing", "constant", "decreasing"])
Q7_FIG, Q7_KEY = stack([_q7g, _q7m]), stack([_q7g, _q7k])

Q8_CORNERS = [(0, 1), (2, 5), (5, 5), (6, 8), (9, 2), (12, 2)]
Q8_FIG = figs.plane((0, 12), (0, 9), xname="hours after sunrise", yname="temperature in degrees Celsius",
                    paths=[figs.path(Q8_CORNERS)], inches=3.9)

# question 9: four story graphs on one window (named axes, no numbers, no grid), each from (0, 0); the key is D
_story = dict(xr=(0, 10), yr=(0, 8), grid=False, numbers=False, xname="time", yname="height")
Q9_C = [[(0, 0), (3, 6), (6, 3), (9, 3)],            # rises, falls, level: the order changed
        [(0, 3), (3, 3), (6, 6), (9, 0)],            # level, rises, falls: the hover put first (it starts at 3, not
                                                     # (0, 0): a level piece at 0 would lie on the x-axis, unseen)
        [(0, 0), (3, 4), (6, 4), (9, 7)],            # rises, level, rises: landing drawn as more height
        [(0, 0), (3, 6), (6, 6), (9, 0)]]            # rises, level, falls to 0: the key
Q9_FIG = figs.graphs4(_story, [dict(paths=[figs.path(c, dots=False)]) for c in Q9_C], pt=9.5, inches=7.0)

# question 10: the oven: the empty grid, and the key's copy with the three pieces drawn and the corners named
Q10_CORNERS = [(0, 100), (10, 400), (35, 400), (55, 100)]
Q10_GRID, Q10_KEY = figs.pair((0, 60), (0, 450), xs=5, ys=50, xstep=2, ystep=1, aspect=0.7, xname="time in minutes",
                              yname="temperature in °F", paths=[figs.path(Q10_CORNERS, label=True)], inches=4.4)

# question 11: four graphs on one window; the key is C, the U with its lowest point at (2, −1)
_w11 = dict(xr=(-2, 6), yr=(-2, 6), step=2)
Q11_FIG = figs.graphs4(_w11, [dict(lines=[(Fr(-1, 2), 3, "")]), dict(lines=[(0, 2, "")]),
                              dict(curves=[figs.curve("U", 1, 2, -1, x=(-0.4, 4.4), ends=False,
                                                      marks=[(0, 3), (1, 0), (2, -1), (3, 0), (4, 3)])]),
                              dict(lines=[(2, 0, "")])], pt=9.5, inches=7.0)

Q13_X, Q13_Y = [1, 3, 4, 8], [5, 11, 14, 26]
Q13_FIG = figs.table([(Q13_X, Q13_Y)])

Q14_X, Q14_Y = [-2, 0, 1, 3], [1, -3, -2, 6]
Q14_FIG = figs.table([(Q14_X, [BLANK] * 4)])
Q14_KEY = figs.table([(Q14_X, Q14_Y)])

Q15_CORNERS = [(0, 2), (4, 10), (10, 13)]
Q15_FIG = figs.plane((0, 10), (0, 14), ystep=2, paths=[figs.path(Q15_CORNERS)], inches=3.2)


def _f11():
    # repeat_ok: unit_repeats (rule D) matches only the digits 0, 1, 2, 3, 4, 7 against the coordinates on four lessons' Notes
    # (12.01 III, 12.06 III, 12.07 III, 12.08 II); no lesson shows this relation.
    q1 = dict(repeat_ok=True, stem="A relation is shown.   {(−3, 4), (0, 4), (2, −1), (2, 7)}",
              parts=[dict(label="a", stem="Write the domain of the relation.", answer="{−3, 0, 2}",
                          why="The domain is the set of all the inputs. List each value once, from least to greatest: 2 is an input twice and is written once. The values in any order, each once, earn the point.",
                          check=as_set([x for x, _ in Q1_PAIRS], [-3, 0, 2]), space=0.5),
                     dict(label="b", stem="Write the range of the relation.", answer="{−1, 4, 7}",
                          why="The range is the set of all the outputs: 4 is an output twice and is written once. The values in any order, each once, earn the point.",
                          check=as_set([y for _, y in Q1_PAIRS], [-1, 4, 7]), space=0.5),
                     dict(label="c", stem="Is the relation a function? Explain.", answer="No: 2 is paired with −1 and 7.",
                          why="One point: \"no\" and the input 2 with its two outputs. Each input is paired with exactly one output in a function. The output 4 is shared by −3 and 0, and two inputs may share an output, so 4 is not the reason.",
                          check=("many", two_outputs(Q1_PAIRS, 2, -1, 7), ("true", "(-3 != 0) and (4 == 4)")), space=0.6)])
    q2 = dict(stem="The graph of a function is shown. Which inequality represents the range of the function?", fig=Q2_FIG,
              choices=["−4 ≤ x ≤ 6", "2 ≤ y ≤ 4", "−2 ≤ y ≤ 4", "−2 ≤ y ≤ 2"], correct=2, answer="C", space=0.3,
              errors={"A": "the domain given: the x-values of the ends [MA.8.F.1.1: the domain and the range exchanged]",
                      "B": "the two endpoints' y-values, the lowest point missed [Notes III, 12.01–12.02: the range runs from the lowest y-value to the highest]",
                      "D": "the first piece only, from (−4, 2) to (0, −2) [Notes III, 12.01–12.02: the whole path read]"},
              why="C. The range runs from the lowest y-value to the highest. The lowest point of the path is (0, −2) and the highest is (6, 4), so −2 ≤ y ≤ 4. The path is not a list of points: it has too many values to list, so the range is an inequality, in y.",
              check=("many", ("eq", "sp.Min(2, -2, 4)", "-2"), ("eq", "sp.Max(2, -2, 4)", "4"),
                     ("true", "sp.Min(2, 4) != -2"), ("true", "sp.Max(2, -2) != 4")))
    q3 = dict(stem="Which table shows y as a function of x?", fig=Q3_FIG,
              choices=["Table A", "Table B", "Table C", "Table D"], correct=3, answer="D", space=0.3,
              errors={"A": "4 is paired with 7 and 3: a repeated input allowed because its two pairs differ [MA.8.F.1.1: an input with two outputs]",
                      "B": "2 is paired with 7 and 3, and 4 with 3 and 10, in rows that are not neighbors: only neighboring rows checked [Notes II, 12.03: look for an input that repeats with a different output]",
                      "C": "the only table with no repeated output, but 6 is paired with four outputs: the definition turned over [Notes I, 12.03: two inputs may share an output]"},
              why="D. Its inputs 2, 4, 6 and 8 are each paired with exactly one output. The output 3 is shared by 4 and 6: two inputs may share an output. A pairs 4 with 7 and 3; B pairs 2 with 7 and 3; C pairs 6 with four outputs.",
              check=("many", is_function(list(zip(*Q3_T[3]))),
                     two_outputs(list(zip(*Q3_T[0])), 4, 7, 3), two_outputs(list(zip(*Q3_T[1])), 2, 7, 3),
                     two_outputs(list(zip(*Q3_T[1])), 4, 3, 10), two_outputs(list(zip(*Q3_T[2])), 6, 7, 9)))
    q4 = dict(stem="A mapping diagram is shown. Is the relation a function?", fig=Q4_FIG,
              choices=["No, because the output 5 is paired with two different inputs.",
                       "Yes, because each input is paired with exactly one output.",
                       "No, because there are four inputs and only three outputs.",
                       "Yes, because every output has an arrow."],
              correct=1, answer="B", space=0.3,
              errors={"A": "the definition turned over: two inputs, −2 and 3, may share the output 5 [Notes I, 12.03: two inputs may share an output]",
                      "C": "counted, not paired: the number of inputs and outputs decides nothing [MA.8.F.1.1: each input paired with exactly one output]",
                      "D": "the right answer for a reason that is not the definition: every output of any mapping diagram has an arrow [MA.8.F.1.1: each input paired with exactly one output]"},
              why="B. Each input has exactly one arrow: −2 to 5, 1 to 0, 3 to 5 and 6 to 8. Two inputs may share an output, so 5 with two arrows into it does not stop it being a function.",
              check=("many", is_function(Q4_PAIRS), ("true", "(-2, 5) in [(-2, 5), (3, 5)] and (3, 5) in [(-2, 5), (3, 5)] and -2 != 3")))
    q5 = dict(stem=f"The graph of a relation is shown. The relation is not a function. Which x-value shows this?      x = {BL}",
              fig=Q5_FIG, answer="x = 2",
              why="Two points with the same x-value are one input with two outputs: (2, 4) and (2, −2), one above the other. 4 is a y-value that repeats, and two inputs may share an output; −1 is an x-value with one point.",
              check=("many", two_outputs(Q5_PTS, 2, 4, -2), is_function([p for p in Q5_PTS if p[0] != 2])), space=0.4)
    q6 = dict(stem=f"A plumber is paid \\$75 for each hour of a job. The charge is c dollars for a job of h hours. Complete the sentence.      The independent variable is {BL} and the dependent variable is {BL}.",
              answer="h; c   (the independent variable is h, the hours, and the dependent variable is c, the charge)",
              why="One point for both. The dependent variable depends on the independent variable: the charge depends on the number of hours, 75 times it. The two turned around does not earn the point.",
              check=("many", ("eq", "75*2", "150"), ("eq", "75*3", "225")), space=0.3)
    return [q1, q2, q3, q4, q5, q6]


def _f13():
    q7 = dict(stem="The graph shows the speed, y, in miles per hour, of a train x minutes after it leaves a station. Identify whether the train's speed is increasing, constant or decreasing over each interval. Mark one box in each row.",
              fig=Q7_FIG, fig_key=Q7_KEY,
              answer="0 to 4 minutes: increasing.   4 to 15 minutes: constant.   15 to 20 minutes: decreasing.",
              why="One point for all three rows. Read the graph from left to right: it rises from (0, 0) to (4, 60), is level at 60 from 4 to 15 minutes, and falls to (20, 0).",
              check=("many", ("eq", sign(*Q7_CORNERS[0:2]), "1"), ("eq", sign(*Q7_CORNERS[1:3]), "0"), ("eq", sign(*Q7_CORNERS[2:4]), "-1")),
              space=0.2)
    q8 = dict(stem="The graph shows the temperature, y, in degrees Celsius, in a greenhouse x hours after sunrise.", fig=Q8_FIG,
              parts=[dict(label="a", stem="Select all the intervals over which the temperature is increasing.",
                          choices=["from 0 to 2 hours", "from 2 to 5 hours", "from 5 to 6 hours", "from 6 to 9 hours", "from 9 to 12 hours"],
                          correct=[0, 2], answer="A, C",
                          errors={"B": "the level piece at 5 degrees read as increasing [Vocabulary, 12.04–12.05: constant — the graph is horizontal]",
                                  "D": "the falling piece read as increasing [Notes I, 12.04–12.05: read the graph from left to right]",
                                  "E": "the level piece at 2 degrees read as increasing [Vocabulary, 12.04–12.05: constant — the graph is horizontal]"},
                          why="One point for exactly A and C. Read the graph from left to right: it rises from 0 to 2 hours (1 to 5 degrees) and from 5 to 6 hours (5 to 8 degrees). It is constant from 2 to 5 and from 9 to 12 hours, and it falls from 6 to 9 hours.",
                          check=("many", ("eq", sign(*Q8_CORNERS[0:2]), "1"), ("eq", sign(*Q8_CORNERS[2:4]), "1"),
                                 ("true", f"{sign(*Q8_CORNERS[1:3])} != 1"), ("true", f"{sign(*Q8_CORNERS[3:5])} != 1"),
                                 ("true", f"{sign(*Q8_CORNERS[4:6])} != 1")), space=0.2),
                     dict(label="b", stem=f"Complete the sentence.      The temperature starts to decrease at x = {BL} and stops decreasing at x = {BL}.",
                          answer="6; 9   (it starts to decrease at x = 6 and stops decreasing at x = 9)",
                          why="One point for both. An interval is named by its x-values: the graph falls from (6, 8) to (9, 2). 8 and 2 are temperatures, the y-values.",
                          check=("many", ("eq", sign(*Q8_CORNERS[2:4]), "1"), ("eq", sign(*Q8_CORNERS[3:5]), "-1"), ("eq", sign(*Q8_CORNERS[4:6]), "0")),
                          space=0.3)])
    q9 = dict(stem="A drone rises at a constant rate, hovers at the same height, and then lands. Which graph shows the drone's height versus time?",
              fig=Q9_FIG, choices=["Graph A", "Graph B", "Graph C", "Graph D"], correct=3, answer="D", space=0.3,
              errors={"A": "rises, falls, then level: the order changed [Notes II, 12.06: one piece for each part of the story, in order]",
                      "B": "level, rises, then falls: the hover put first [Notes II, 12.06: one piece for each part of the story, in order]",
                      "C": "rises, level, then rises: landing drawn as more height [Notes I, 12.06: returns, falls: decreasing]"},
              why="D. One piece for each part of the story, in order: rises (increasing), hovers (constant, above the ground), lands (decreasing to a height of 0). At a constant rate is a straight piece.",
              check=("many", ("eq", sign(*Q9_C[3][0:2]), "1"), ("eq", sign(*Q9_C[3][1:3]), "0"), ("eq", sign(*Q9_C[3][2:4]), "-1"),
                     ("eq", str(Q9_C[3][3][1]), "0"), ("true", f"{Q9_C[3][1][1]} > 0"),
                     ("true", f"{sign(*Q9_C[0][1:3])} != 0"), ("true", f"{sign(*Q9_C[1][0:2])} != 1"), ("true", f"{sign(*Q9_C[2][2:4])} != -1")))
    q10 = dict(stem="An oven is at 100 degrees Fahrenheit (°F). It heats at a constant rate to 400°F in 10 minutes, stays at 400°F for 25 minutes, and then cools at a constant rate to 100°F in 20 minutes. Graph the oven's temperature versus time on the grid.",
               fig=Q10_GRID, fig_key=Q10_KEY,
               answer="Three straight pieces through (0, 100), (10, 400), (35, 400) and (55, 100)",
               why="One point: all four corner points and three straight pieces between them. Start with the axes: time is the input, on the x-axis. Durations add: the level piece ends at 10 + 25 = 35 minutes, and the oven is back at 100°F at 35 + 20 = 55 minutes. At a constant rate is a straight piece.",
               check=("many", ("eq", "0 + 10", "10"), ("eq", "10 + 25", "35"), ("eq", "35 + 20", "55"),
                      ("eq", sign(*Q10_CORNERS[0:2]), "1"), ("eq", sign(*Q10_CORNERS[1:3]), "0"), ("eq", sign(*Q10_CORNERS[2:4]), "-1")),
               space=0.2)
    return [q7, q8, q9, q10]


def _f12():
    q11 = dict(stem="Each graph shows a function. Which graph shows a function that is not linear?", fig=Q11_FIG,
               choices=["Graph A", "Graph B", "Graph C", "Graph D"], correct=2, answer="C", space=0.3,
               errors={"A": "a falling line taken for not linear: y = −(1/2)x + 3 has a constant rate of change [Notes I, 12.08–12.09: a straight line is linear]",
                       "B": "a constant function taken for not linear: y = 2 is y = 0x + 2, a horizontal line [Notes I, 12.08–12.09: m is 0]",
                       "D": "a line through the origin taken for something other than linear: y = 2x is linear and also proportional [Notes III, 12.08–12.09: linear, and also proportional]"},
               why="C. Its graph is not a straight line: from (0, 3) to (1, 0) it falls 3, from (1, 0) to (2, −1) it falls 1, and then it rises. Its rate of change is not constant. A, B and D are straight lines.",
               check=("many", ("eq", "(2 - 2)**2 - 1", "-1"), ("eq", "(0 - 2)**2 - 1", "3"), ("eq", "(1 - 2)**2 - 1", "0"),
                      ("eq", "(3 - 2)**2 - 1", "0"), ("eq", "(4 - 2)**2 - 1", "3"), ("true", "(0 - 3)/1 != (-1 - 0)/1"),
                      ("eq", "-F(1,2)*0 + 3", "3"), ("eq", "0*5 + 2", "2"), ("eq", "2*0", "0")))
    q12 = dict(stem="Select all the equations that define a linear function.",
               choices=["$y = 4 - 3x$", "$y = x^2 + 1$", "$y = \\frac{2}{5}x$", "$y = \\frac{6}{x}$", "$y = -8$"],
               correct=[0, 2, 4], answer="A, C, E", space=0.3,
               errors={"B": "an exponent on x taken for linear: y = x² + 1 has the rates of change 1, then 3 [Notes I, 12.08–12.09: x has an exponent]",
                       "D": "x in a denominator taken for linear: y = 6/x has the rates of change −3, then −1 [Notes I, 12.08–12.09: x is in a denominator]"},
               why="One point for exactly A, C and E. Each can be written as y = mx + b: A is y = −3x + 4; C is y = (2/5)x + 0; E is y = 0x − 8, a horizontal line (m is 0). B has an exponent on x and D has x in a denominator.",
               check=("many", ("eq", "(4 - 3*1) - (4 - 3*0)", "-3"), ("eq", "(4 - 3*2) - (4 - 3*1)", "-3"),
                      ("eq", "F(2,5)*1 - F(2,5)*0", "F(2,5)"), ("eq", "F(2,5)*2 - F(2,5)*1", "F(2,5)"),
                      ("eq", "-8 - (-8)", "0"),
                      ("true", "((1**2 + 1) - (0**2 + 1)) != ((2**2 + 1) - (1**2 + 1))"),
                      ("true", "(F(6,2) - F(6,1)) != (F(6,3) - F(6,2))")))
    q13 = dict(stem="A table is shown. Could this table represent a linear function?", fig=Q13_FIG,
               choices=["Yes, because the rate of change is constant.",
                        "No, because y does not change by the same amount from row to row.",
                        "No, because the x-values do not increase by the same amount.",
                        "No, because y ÷ x is not the same for every pair."],
               correct=0, answer="A", space=0.3,
               errors={"B": "the change in y alone: 6, 3 and 12, with the steps in x not used [Notes II, 12.08–12.09: find the rate of change between each pair of rows]",
                       "C": "unequal steps in x taken to rule it out [Notes II, 12.08–12.09: a table with unequal steps can be linear]",
                       "D": "the test for proportional used for linear: 5 ÷ 1 and 11 ÷ 3 differ, but a linear function need not be proportional [Notes III, 12.08–12.09: linear, and also proportional]"},
               why="A. Find the rate of change between each pair of rows:  $\\frac{11 - 5}{3 - 1} = 3$,  $\\frac{14 - 11}{4 - 3} = 3$,  $\\frac{26 - 14}{8 - 4} = 3$.  The rate of change is constant, so the table could represent a linear function.",
               check=("many", rates(Q13_X, Q13_Y, 3), ("true", "(11 - 5) != (14 - 11)"), ("true", "F(5,1) != F(11,3)")))
    q14 = dict(stem="A function is defined by  $y = x^2 - 3$.", fig=Q14_FIG, fig_key=Q14_KEY,
               parts=[dict(label="a", stem="Complete the table.", answer="1, −3, −2, 6",
                           why="One point for all four. Substitute the input; the result is the output:  $(-2)^2 - 3 = 4 - 3 = 1$,  $0^2 - 3 = -3$,  $1^2 - 3 = -2$,  $3^2 - 3 = 6$.",
                           check=rule_of("X**2 - 3", Q14_X, Q14_Y), space=0.2),
                      dict(label="b", stem="Is the function linear? Explain.",
                           answer="No. Any one of these earns the point: the rate of change is not constant (−2, then 1, then 4); x is squared, so the equation cannot be written as y = mx + b; its graph is not a straight line. A reason that uses only the change in y (−4, 1, 8) does not earn it: the steps in x are not equal.",
                           why="The rate of change between each pair of rows:  $\\frac{-3 - 1}{0 - (-2)} = -2$,  $\\frac{-2 - (-3)}{1 - 0} = 1$,  $\\frac{6 - (-2)}{3 - 1} = 4$.",
                           check=("many", ("eq", "F(-3 - 1, 0 - (-2))", "-2"), ("eq", "F(-2 - (-3), 1 - 0)", "1"), ("eq", "F(6 - (-2), 3 - 1)", "4"),
                                  ("true", "F(-3 - 1, 0 - (-2)) != F(-2 - (-3), 1 - 0)")), space=0.7)])
    q15 = dict(stem="The graph of a function is shown. What is y when x is 3?", fig=Q15_FIG, answer="8",
               why="Go up from 3 on the x-axis to the graph, then across: 8. The point (3, 8) is on the first piece, from (0, 2) to (4, 10), which rises 2 for every 1 unit of x:  $2 + 2(3) = 8$.",
               check=on_piece((0, 2), (4, 10), 3, 8), space=0.4)
    q16 = dict(stem="A function is defined by  $y = 4x - 4$.  Which statement is true?",
               choices=["The function is linear and proportional, because its rate of change is constant.",
                        "The function is linear but not proportional, because y is −4 when x is 0.",
                        "The function is not linear, because its graph does not pass through the origin.",
                        "The function is proportional, because its graph passes through (1, 0)."],
               correct=1, answer="B", space=0.3,
               errors={"A": "linear taken to mean proportional [Notes III, 12.08–12.09: it is also proportional only when y is 0 when x is 0]",
                       "C": "proportional's test used for linear: y = 4x − 4 is y = mx + b [Notes I, 12.08–12.09: an equation that can be written as y = mx + b is linear]",
                       "D": "the x-intercept taken for the origin: (1, 0) is on the graph, but (0, 0) is not [Notes III, 12.08–12.09: y is 0 when x is 0]"},
               why="B. It is y = mx + b with m = 4 and b = −4, so it is linear. It is also proportional when y is 0 when x is 0:  $4(0) - 4 = -4$,  so it is not proportional.",
               check=("many", ("eq", "4*0 - 4", "-4"), ("true", "4*0 - 4 != 0"), ("eq", "4*1 - 4", "0"),
                      ("eq", "(4*2 - 4) - (4*1 - 4)", "4")))
    return [q11, q12, q13, q14, q15, q16]


def _sections(form="practice"):
    """The practice test, the only form (ruling 49): the blueprint of the unit test."""
    assert form == "practice", "ruling 49: Unit 12's assessment is the practice test alone"
    return [dict(title="Relations, Domain and Range, and Functions", benchmark="MA.8.F.1.1", items=_f11()),
            dict(title="Increasing, Decreasing and Constant", benchmark="MA.8.F.1.3", items=_f13()),
            dict(title="Linear and Nonlinear Functions", benchmark="MA.8.F.1.2, MA.8.AR.3.1", items=_f12())]


# ------------------------------------------------------------------ the review's figures
R1_PAIRS = [(5, -2), (-4, 6), (7, -2), (5, 3)]

R2_CORNERS = [(-5, 1), (-1, 5), (4, -3)]
R2_FIG = figs.plane((-6, 6), (-4, 6), paths=[figs.path(R2_CORNERS, label=True)], inches=3.9)

# four tables; the key is C
R3_T = [([0, 5, 0, 5], [6, 2, 2, 9]), ([4, 4, 4, 4], [1, 6, 2, 9]), ([-1, 0, 3, 5], [6, 2, 2, 9]), ([-1, -1, 3, 5], [6, 2, 2, 9])]
R3_FIG = figs.tables4(R3_T, pt=9.5)

R4_PAIRS = [(-4, 2), (0, -1), (0, 9), (3, 9), (7, 2)]
R4_FIG = figs.mapping(R4_PAIRS)

R5_PTS = [(-5, -1), (-3, 4), (0, 2), (2, -3), (2, 1), (5, 2)]
R5_FIG = figs.plane((-6, 6), (-4, 5), points=[(x, y, "") for x, y in R5_PTS], inches=3.8)

# the elevator: the graph over its matching grid
R7_CORNERS = [(0, 40), (5, 10), (12, 10), (16, 30)]
R7_ROWS = ["0 to 5 seconds", "5 to 12 seconds", "12 to 16 seconds"]
_r7g = figs.grow(figs.plane((0, 16), (0, 45), ys=5, xstep=2, ystep=2, aspect=1.6, xname="time in seconds",
                            yname="height in feet", paths=[figs.path(R7_CORNERS)]), 1.8)
_r7m, _r7k = figs.match_pair(R7_ROWS, Q7_COLS, ["decreasing", "constant", "increasing"])
R7_FIG, R7_KEY = stack([_r7g, _r7m]), stack([_r7g, _r7k])

# the hot-air balloon: five pieces
R8_CORNERS = [(0, 20), (4, 140), (7, 60), (11, 60), (13, 100), (16, 100)]
R8_FIG = figs.plane((0, 16), (0, 160), ys=20, xstep=2, ystep=2, aspect=1.2, xname="time in minutes", yname="height in meters",
                    paths=[figs.path(R8_CORNERS)], inches=4.6)

# the water bottle: four story graphs; the key is A
_bottle = dict(xr=(0, 10), yr=(0, 8), grid=False, numbers=False, xname="time", yname="water\nin bottle")
R9_C = [[(0, 6), (3, 1), (6, 1), (9, 6)],            # falls, level, rises back to full: the key
        [(0, 6), (3, 1), (6, 6), (9, 6)],            # falls, rises, level: the pause put last
        [(0, 6), (3, 3), (6, 3), (9, 0)],            # falls, level, falls: refilling drawn as less water
        [(0, 0), (3, 6), (6, 6), (9, 0)]]            # rises, level, falls: the bottle drawn empty at the start
R9_FIG = figs.graphs4(_bottle, [dict(paths=[figs.path(c, dots=False)]) for c in R9_C], pt=9.5, inches=7.0)

# the delivery van: the empty grid and the key's drawn graph
R10_CORNERS = [(0, 0), (30, 12), (45, 12), (70, 0)]
R10_GRID, R10_KEY = figs.pair((0, 80), (0, 14), xs=5, ys=1, xstep=2, ystep=2, aspect=1.0, xname="time in minutes",
                              yname="miles from the warehouse", paths=[figs.path(R10_CORNERS, label=True, names=["", ("(30, 12)", "ul"), ("(45, 12)", "ur"), ""])], inches=4.4)

# the water bottle, to describe
R11_CORNERS = [(0, 4), (2, 20), (12, 20), (20, 8)]
R11_FIG = figs.plane((0, 20), (0, 24), xs=2, ys=4, xstep=1, ystep=1, aspect=0.8, xname="time in minutes", yname="water in ounces",
                     paths=[figs.path(R11_CORNERS)], inches=3.6)

R12_X, R12_Y = [-2, 0, 3, 5], [-13, -7, 2, 8]
R12_FIG = figs.table([(R12_X, [BLANK] * 4)])
R12_KEY = figs.table([(R12_X, R12_Y)])

R13_CORNERS = [(0, 1), (4, 3), (7, 12)]
R13_FIG = figs.plane((0, 8), (0, 13), paths=[figs.path(R13_CORNERS)], inches=3.0)

# four graphs, one window; the key is C, y = 8/x
_w14 = dict(xr=(0, 8), yr=(0, 10), step=2)
R14_FIG = figs.graphs4(_w14, [dict(paths=[figs.path([(0, 1), (4, 9)])]), dict(lines=[(0, 5, "")]),
                              dict(curves=[figs.curve("recip", c=8, x=(1, 8))]), dict(lines=[(Fr(-3, 2), 9, "")])],
                       pt=9.5, inches=7.0)

R16_X, R16_Y = [1, 2, 5, 9], [7, 4, -5, -17]
R16_FIG = figs.table([(R16_X, R16_Y)])

R17_X, R17_Y = [-3, -1, 0, 2], [13, 5, 4, 8]
R17_FIG = figs.table([(R17_X, [BLANK] * 4)])
R17_KEY = figs.table([(R17_X, R17_Y)])

R_SSDD_X, R_SSDD_Y = [-4, 0, 4, 12], [-3, 0, 3, 9]
R_SSDD_FIG = figs.table([(R_SSDD_X, R_SSDD_Y)])


U = dict(
    unit=12, title="Relations and Functions",
    reference_intro="Nothing in this unit is printed on the Grade 8 FAST reference sheet: relations, domain and range, functions, increasing and decreasing, and linear functions are all tested from memory. You may not use this sheet or the FAST reference sheet on the Unit 12 test.",

    reference=[
        dict(title="1.   Relations", right="Lessons 1–2 · one relation, four ways",
             blocks=["**A relation is a set of ordered pairs.**  In each pair (x, y), the x-value is the input and the y-value is the output.",
                     "**One relation, four ways.**  Each ordered pair is one row of the table, one arrow of the mapping diagram and one point of the graph.",
                     dict(table=([2340, 7020], [
                         ["Shown as", "The relation"],
                         ["ordered pairs", "{(−2, 3), (0, 1), (1, 3), (4, −1)}"],
                         ["a table", "x: −2, 0, 1, 4   and   y: 3, 1, 3, −1"],
                         ["a mapping diagram", "the inputs −2, 0, 1, 4 in one oval and the outputs −1, 1, 3 in the other, each written once, with an arrow from each input to its output"],
                         ["a graph", "four points: (−2, 3), (0, 1), (1, 3) and (4, −1)"]]))]),
        dict(title="2.   Domain and Range", right="Lessons 1–2 · a list or an inequality",
             blocks=["**The domain is the set of all the inputs; the range is the set of all the outputs.**  For {(−2, 3), (0, 1), (1, 3), (4, −1)}, the domain is {−2, 0, 1, 4} and the range is {−1, 1, 3}.",
                     "**List each value once, from least to greatest.**  The output 3 appears twice and is written once.",
                     "**A graph that is a path has too many values to list: write an inequality.**  The domain is an inequality in x and the range is an inequality in y. Every path in this unit has two closed endpoints, so each inequality is \"≤ … ≤\".",
                     dict(table=([4160, 2600, 2600], [
                         ["The path", "Its domain", "Its range"],
                         ["from (1, 2) to (5, 6)", "1 ≤ x ≤ 5", "2 ≤ y ≤ 6"],
                         ["from (−3, 4) down to (0, 1) and up to (2, 5)", "−3 ≤ x ≤ 2", "1 ≤ y ≤ 5"]])),
                     "**The range runs from the lowest y-value to the highest.**  The second path's lowest point is (0, 1) and its highest is (2, 5). −3 ≤ x ≤ 2 means x is from −3 to 2, both included."]),
        dict(title="3.   Is It a Function?", right="Lesson 3 · one input, one output",
             blocks=["**Each input is paired with exactly one output.**  That is what makes a relation a function. A relation is not a function when one input is paired with two different outputs: the answer names that input and its outputs.",
                     "**Two inputs may share an output.**  {(1, 6), (2, 6), (3, 6)} is a function.",
                     "**Two points with the same x-value are one input with two outputs.**  On a graph, look for two points one above the other.",
                     dict(table=([2400, 3480, 3480], [
                         ["Shown as", "A function", "Not a function"],
                         ["ordered pairs", "{(1, 5), (2, 8), (3, 5), (4, 0)}: the output 5 is shared", "{(2, 7), (5, 7), (5, 1)}: 5 is paired with 7 and 1"],
                         ["a table", "x: −1, 0, 1, 2   and   y: 3, 3, 3, 3", "x: 4, 6, 6, 9   and   y: 2, 5, 8, 2: 6 is paired with 5 and 8"],
                         ["a mapping diagram", "arrows from 1 to 4, from 2 to 4 and from 3 to 9", "arrows from 1 to 4, from 1 to 6 and from 3 to 9: 1 is paired with 4 and 6"],
                         ["a graph", "a slanted straight line", "the points (1, 2), (3, 5), (3, −1), (6, 4): 3 is paired with 5 and −1"]]))]),
        dict(title="4.   Independent and Dependent Variables", right="Lesson 3 · the input and the output",
             blocks=["**The dependent variable depends on the independent variable.**  The independent variable is the input, and the dependent variable is the output.",
                     "**A story.**  The number of pages, p, that a printer has printed depends on the number of minutes, t, it has run. The independent variable is t and the dependent variable is p. Each time has exactly one number of pages, so p is a function of t.",
                     "**When the story does not say \"depends\", ask which quantity is found from the other.**  Apples cost \\$2 for every pound, and the cost is c dollars for a bag that weighs w pounds: the cost is found from the weight, so w is independent and c is dependent."]),
        dict(title="5.   Increasing, Decreasing and Constant", right="Lessons 4–5 · read from left to right",
             blocks=["**Read the graph from left to right.**  Increasing: as x increases, y increases, and the graph rises (a positive slope). Decreasing: y decreases, and the graph falls (a negative slope). Constant: y stays the same, and the graph is horizontal (slope 0).",
                     "**An interval is named by its x-values.**  The graph of the water in a sink, in gallons, versus time, in minutes, joins (0, 0), (3, 6), (7, 6) and (10, 0):",
                     dict(table=([3120, 3120, 3120], [
                         ["The interval", "The graph", "The water"],
                         ["from 0 to 3 minutes", "rises from (0, 0) to (3, 6)", "increasing"],
                         ["from 3 to 7 minutes", "is level at 6 gallons", "constant"],
                         ["from 7 to 10 minutes", "falls from (7, 6) to (10, 0)", "decreasing"]])),
                     "**Not \"at 6\".**  The water is constant from 3 to 7 minutes: 6 is the amount of water, a y-value. The graph starts at 0 and ends at 10 minutes, so no interval goes past them.",
                     "**A curve can be increasing too.**  A ball's height that rises from (0, 1) to (2, 9) and falls to (4, 1) is increasing from 0 to 2 seconds and decreasing from 2 to 4 seconds."]),
        dict(title="6.   From a Story to a Graph", right="Lesson 6 · three steps",
             blocks=["**The words.**  Rises, fills, grows, heats: increasing. Stays, waits, holds, hovers: constant. Falls, drains, cools, returns: decreasing.",
                     dict(bullets=["**Name the axes.**  The input, time, goes on the x-axis; the quantity that changes goes on the y-axis.",
                                   "**Mark the start, then mark where each piece ends.**  Durations add.",
                                   "**Join the points.**  At a constant rate is a straight piece."]),
                     "**A story worked.**  A bathtub holds 2 gallons of water. It fills at a constant rate for 3 minutes until it holds 14 gallons, is left for 2 minutes, and then drains at a constant rate and is empty 7 minutes later. Mark (0, 2), (3, 14), (5, 14) and (12, 0), and join them. \"For 3 minutes\", then \"for 2 minutes\", ends at minute 5, not at minute 2.",
                     "**Steeper means faster.**  Two pieces that rise the same amount: the one that takes less time is steeper, and the quantity changes faster."]),
        dict(title="7.   An Equation, Its Table and Its Graph", right="Lesson 7 · one function, three ways",
             blocks=["**Substitute the input; the result is the output.**  For  $y = 2x - 5$:  when x is −1, y is  $2(-1) - 5 = -7$;  when x is 0, y is −5; when x is 4, y is 3. Each input gives exactly one output, so the equation is a function's rule.",
                     "**A table's rows are the graph's points.**  For y = x² − 1, x: −2, −1, 0, 1, 2 gives y: 3, 0, −1, 0, 3, since (−2)² is 4. Its five points lie on a U-shaped curve.",
                     "**A graph read both ways.**  For y when x is 2, go up from 2 on the x-axis to the graph, then across to the y-axis. For x when y is 9, go across from 9 on the y-axis to the graph, then down to the x-axis."]),
        dict(title="8.   Linear or Not?", right="Lessons 8–9 · a graph, an equation, a table",
             blocks=["**A linear function has a constant rate of change.**  Its graph is a straight line, and its equation can be written as y = mx + b.",
                     dict(table=([3120, 3120, 3120], [
                         ["Shown as", "Linear", "Not linear"],
                         ["a graph", "a straight line", "a curve"],
                         ["an equation", "y = 2x − 3,  y = −x,  y = 4 (m is 0),  y = 7 − 2x", "y = x² (x has an exponent),  y = 12/x (x is in a denominator)"]])),
                     "**Find the rate of change between each pair of rows.**  For x: 0, 2, 5, 6 and y: 1, 7, 16, 19, the steps in x are not equal:  $\\frac{7 - 1}{2 - 0} = 3$,  $\\frac{16 - 7}{5 - 2} = 3$,  $\\frac{19 - 16}{6 - 5} = 3$.  The rate of change is constant, so the table could represent a linear function. The change in y alone (6, 9, 3) is not the rate of change.",
                     "**Not constant.**  For x: 0, 1, 2, 3 and y: 0, 1, 4, 9, the rate of change is 1, then 3, then 5, so the table cannot represent a linear function.",
                     "**\"Could\" is used of a table.**  A table shows only some of the pairs, so a table with a constant rate of change could represent a linear function."]),
        dict(title="9.   Linear, and Also Proportional?", right="Lessons 8–9 · through the origin",
             blocks=["**It is also proportional when y is 0 when x is 0.**  The function  $y = 3x$  is linear and proportional. The function  $y = 3x + 1$  is linear and not proportional, because y is 1 when x is 0.",
                     "**Check that it is a function first.**  The line x = 3 is straight, but it pairs the input 3 with every output, so it is not a function at all."]),
        dict(title="10.   Vocabulary",
             blocks=[dict(vocab=[
                 ("relation", "a set of ordered pairs (x, y)"),
                 ("input, output", "the x-value and the y-value of a pair"),
                 ("domain", "the set of all the inputs"),
                 ("range", "the set of all the outputs"),
                 ("mapping diagram", "the inputs and the outputs in two lists, with an arrow from each input to its output"),
                 ("function", "a relation in which each input is paired with exactly one output"),
                 ("independent variable", "the input"),
                 ("dependent variable", "the output: its value depends on the input"),
                 ("increasing, decreasing, constant", "as x increases, y increases, decreases or stays the same: the graph rises, falls or is horizontal"),
                 ("interval", "the x-values from one value to another"),
                 ("linear function", "a function with a constant rate of change: its graph is a straight line, and its equation can be written as y = mx + b"),
                 ("nonlinear function", "a function whose rate of change is not constant: its graph is not a straight line")])]),
    ],

    # ------------------------------------------------------------------ unit review (unscored; home Fri 5 Feb with 12.07)
    review=[
        dict(title="Relations and Functions", lessons="Lessons 1–3", benchmark="MA.8.F.1.1", items=[
            # repeat_ok: unit_repeats (rule D) matches only the digits 2 to 7 against the coordinates on four lessons' Notes
            # (12.01 III, 12.06 III, 12.07 III, 12.08 II); no lesson shows this relation. It rehearses the test's 1(c):
            # the input 5 repeats with two outputs.
            dict(repeat_ok=True, stem="A relation is shown.   {(5, −2), (−4, 6), (7, −2), (5, 3)}",
                 parts=[dict(label="a", stem="Write the domain of the relation.", answer="{−4, 5, 7}",
                             why="The domain is the set of all the inputs. List each value once, from least to greatest: 5 is an input twice and is written once.",
                             check=as_set([x for x, _ in R1_PAIRS], [-4, 5, 7]), space=0.4),
                        dict(label="b", stem="Write the range of the relation.", answer="{−2, 3, 6}",
                             why="The range is the set of all the outputs: −2 is an output twice and is written once.",
                             check=as_set([y for _, y in R1_PAIRS], [-2, 3, 6]), space=0.4),
                        dict(label="c", stem="Is the relation a function? Explain.", answer="No: 5 is paired with −2 and 3.",
                             why="Each input is paired with exactly one output in a function. The output −2 is shared by 5 and 7, and two inputs may share an output, so −2 is not the reason.",
                             check=("many", two_outputs(R1_PAIRS, 5, -2, 3), ("true", "(5 != 7) and (-2 == -2)")), space=0.6)]),
            dict(stem="The graph of a function is shown.", fig=R2_FIG,
                 parts=[dict(label="a", stem="Write the domain as an inequality.", answer="−5 ≤ x ≤ 4",
                             why="A graph that is a path has too many values to list: write an inequality. The path runs from x = −5 to x = 4, both ends included.",
                             check=("many", ("eq", "sp.Min(-5, -1, 4)", "-5"), ("eq", "sp.Max(-5, -1, 4)", "4")), space=0.4),
                        dict(label="b", stem="Write the range as an inequality.", answer="−3 ≤ y ≤ 5",
                             why="The range runs from the lowest y-value to the highest: the lowest point is the end (4, −3) and the highest is the turn (−1, 5). The two ends' y-values, 1 and −3, are not enough.",
                             check=("many", ("eq", "sp.Min(1, 5, -3)", "-3"), ("eq", "sp.Max(1, 5, -3)", "5")), space=0.4)]),
            dict(stem="Which table shows y as a function of x?", fig=R3_FIG,
                 choices=["Table A", "Table B", "Table C", "Table D"], correct=2, answer="C", space=0.3,
                 errors={"A": "0 is paired with 6 and 2, and 5 with 2 and 9, in rows that are not neighbors: only neighboring rows checked [Notes II, 12.03: look for an input that repeats with a different output]",
                         "B": "the only table with no repeated output, but 4 is paired with four outputs: the definition turned over [Notes I, 12.03: two inputs may share an output]",
                         "D": "−1 is paired with 6 and 2: a repeated input allowed because its two pairs differ [MA.8.F.1.1: an input with two outputs]"},
                 why="C. Its inputs −1, 0, 3 and 5 are each paired with exactly one output; 0 and 3 share the output 2, and two inputs may share an output.",
                 check=("many", is_function(list(zip(*R3_T[2]))), two_outputs(list(zip(*R3_T[0])), 0, 6, 2),
                        two_outputs(list(zip(*R3_T[0])), 5, 2, 9), two_outputs(list(zip(*R3_T[1])), 4, 1, 6),
                        two_outputs(list(zip(*R3_T[3])), -1, 6, 2))),
            dict(stem="A mapping diagram is shown. Is the relation a function?", fig=R4_FIG,
                 choices=["Yes, because each input has an arrow.",
                          "No, because the input 0 is paired with −1 and with 9.",
                          "Yes, because there are more inputs than outputs.",
                          "No, because the output 9 is paired with two different inputs."],
                 correct=1, answer="B", space=0.3,
                 errors={"A": "the wrong answer for a reason that is not the definition: every input has an arrow, but 0 has two [MA.8.F.1.1: each input paired with exactly one output]",
                         "C": "counted, not paired: the number of inputs and outputs decides nothing [MA.8.F.1.1: each input paired with exactly one output]",
                         "D": "the definition turned over: two inputs, 0 and 3, may share the output 9 [Notes I, 12.03: two inputs may share an output]"},
                 why="B. The input 0 has two arrows, to −1 and to 9: one input with two outputs. The outputs 2 and 9 each have two arrows into them, and two inputs may share an output.",
                 check=("many", two_outputs(R4_PAIRS, 0, -1, 9), ("true", "(3, 9) in [(0, 9), (3, 9)] and 0 != 3"))),
            dict(stem=f"The graph of a relation is shown. The relation is not a function. Which x-value shows this?      x = {BL}",
                 fig=R5_FIG, answer="x = 2",
                 why="Two points with the same x-value are one input with two outputs: (2, 1) and (2, −3), one above the other. The y-value 2 is shared by two inputs, 0 and 5, which a function may do.",
                 check=("many", two_outputs(R5_PTS, 2, 1, -3), is_function([p for p in R5_PTS if p[0] != 2])), space=0.4),
            dict(stem=f"A delivery van's driver earns \\$3 for each package delivered. The driver earns e dollars for delivering k packages. Complete the sentence.      The independent variable is {BL} and the dependent variable is {BL}.",
                 answer="k; e   (the independent variable is k, the packages, and the dependent variable is e, the earnings)",
                 why="The dependent variable depends on the independent variable: the earnings depend on the number of packages, 3 times it. The earnings are found from the packages, not the packages from the earnings.",
                 check=("many", ("eq", "3*4", "12"), ("eq", "3*10", "30")), space=0.3),
        ]),
        dict(title="Increasing and Decreasing", lessons="Lessons 4–6", benchmark="MA.8.F.1.3", items=[
            dict(stem="The graph shows the height, y, in feet, of an elevator x seconds after a timer starts. Identify whether the elevator's height is increasing, constant or decreasing over each interval. Mark one box in each row.",
                 fig=R7_FIG, fig_key=R7_KEY,
                 answer="0 to 5 seconds: decreasing.   5 to 12 seconds: constant.   12 to 16 seconds: increasing.",
                 why="Read the graph from left to right: it falls from (0, 40) to (5, 10), is level at 10 feet from 5 to 12 seconds, and rises to (16, 30).",
                 check=("many", ("eq", sign(*R7_CORNERS[0:2]), "-1"), ("eq", sign(*R7_CORNERS[1:3]), "0"), ("eq", sign(*R7_CORNERS[2:4]), "1")),
                 space=0.2),
            dict(stem="The graph shows the height, y, in meters, of a hot-air balloon x minutes after a timer starts.", fig=R8_FIG,
                 parts=[dict(label="a", stem="Select all the intervals over which the height is increasing.",
                             choices=["from 0 to 4 minutes", "from 4 to 7 minutes", "from 7 to 11 minutes", "from 11 to 13 minutes", "from 13 to 16 minutes"],
                             correct=[0, 3], answer="A, D",
                             errors={"B": "the falling piece read as increasing [Notes I, 12.04–12.05: read the graph from left to right]",
                                     "C": "the level piece at 60 meters read as increasing [Vocabulary, 12.04–12.05: constant — the graph is horizontal]",
                                     "E": "the level piece at 100 meters, the highest level, read as increasing [Vocabulary, 12.04–12.05: constant — the graph is horizontal]"},
                             why="Exactly A and D. The graph rises from 0 to 4 minutes (20 to 140 meters) and from 11 to 13 minutes (60 to 100 meters).",
                             check=("many", ("eq", sign(*R8_CORNERS[0:2]), "1"), ("eq", sign(*R8_CORNERS[3:5]), "1"),
                                    ("true", f"{sign(*R8_CORNERS[1:3])} != 1"), ("true", f"{sign(*R8_CORNERS[2:4])} != 1"),
                                    ("true", f"{sign(*R8_CORNERS[4:6])} != 1")), space=0.2),
                        dict(label="b", stem=f"Complete the sentence.      The height starts to decrease at x = {BL} and stops decreasing at x = {BL}.",
                             answer="4; 7   (it starts to decrease at x = 4 and stops decreasing at x = 7)",
                             why="An interval is named by its x-values: the graph falls from (4, 140) to (7, 60). 140 and 60 are heights, the y-values.",
                             check=("many", ("eq", sign(*R8_CORNERS[0:2]), "1"), ("eq", sign(*R8_CORNERS[1:3]), "-1"), ("eq", sign(*R8_CORNERS[2:4]), "0")),
                             space=0.3)]),
            dict(stem="A water bottle is full. Mia drinks from it at a constant rate, sets it down for a while, and then refills it at a constant rate until it is full again. Which graph shows the amount of water in the bottle versus time?",
                 fig=R9_FIG, choices=["Graph A", "Graph B", "Graph C", "Graph D"], correct=0, answer="A", space=0.3,
                 errors={"B": "falls, rises, then level: the pause put last [Notes II, 12.06: one piece for each part of the story, in order]",
                         "C": "falls, level, then falls: refilling drawn as less water [Notes I, 12.06: fills: increasing]",
                         "D": "rises, level, then falls: the bottle drawn as empty at the start [Notes II, 12.06: mark the start]"},
                 why="A. The start is full. Drinking is decreasing, setting it down is constant, and refilling is increasing, back to the full height.",
                 check=("many", ("eq", sign(*R9_C[0][0:2]), "-1"), ("eq", sign(*R9_C[0][1:3]), "0"), ("eq", sign(*R9_C[0][2:4]), "1"),
                        ("eq", str(R9_C[0][3][1]), str(R9_C[0][0][1])),
                        ("true", f"{sign(*R9_C[1][1:3])} != 0"), ("true", f"{sign(*R9_C[2][2:4])} != 1"), ("true", f"{R9_C[3][0][1]} != {R9_C[0][0][1]}"))),
            dict(stem="A delivery van leaves its warehouse. It drives away at a constant speed for 30 minutes until it is 12 miles from the warehouse, stops for 15 minutes, and then drives back at a constant speed and reaches the warehouse 25 minutes later. Graph the van's distance from the warehouse versus time on the grid.",
                 fig=R10_GRID, fig_key=R10_KEY,
                 answer="Three straight pieces through (0, 0), (30, 12), (45, 12) and (70, 0)",
                 why="Start with the axes: time is the input, on the x-axis. Durations add: the stop ends at 30 + 15 = 45 minutes, and the van is back at 45 + 25 = 70 minutes. At a constant rate is a straight piece. The drive back is steeper: it covers 12 miles in 25 minutes, not 30.",
                 check=("many", ("eq", "30 + 15", "45"), ("eq", "45 + 25", "70"), ("eq", sign(*R10_CORNERS[0:2]), "1"),
                        ("eq", sign(*R10_CORNERS[1:3]), "0"), ("eq", sign(*R10_CORNERS[2:4]), "-1"), ("true", "F(12, 25) > F(12, 30)")),
                 space=0.2),
            dict(stem="The graph shows the amount of water in a bottle, in ounces, versus time, in minutes. Write a description of the graph.",
                 fig=R11_FIG, lines=4,
                 answer="The bottle holds 4 ounces at the start. It is filled to 20 ounces in the first 2 minutes, stays at 20 ounces from minute 2 to minute 12, and falls to 8 ounces from minute 12 to minute 20.",
                 why="Read the graph from left to right, one sentence for each piece: increasing from 0 to 2 minutes, constant from 2 to 12 minutes, decreasing from 12 to 20 minutes. Each interval is named by its x-values. Full credit: each piece's direction (rises, stays, falls) with its time interval. The values at the corners are welcome and not required.",
                 check=("many", ("eq", sign(*R11_CORNERS[0:2]), "1"), ("eq", sign(*R11_CORNERS[1:3]), "0"), ("eq", sign(*R11_CORNERS[2:4]), "-1"))),
        ]),
        dict(title="Equations, Tables and Graphs", lessons="Lesson 7", benchmark="MA.8.F.1.2", items=[
            dict(stem="A function is defined by  $y = 3x - 7$.  Complete the table.", fig=R12_FIG, fig_key=R12_KEY,
                 answer="−13, −7, 2, 8",
                 why="Substitute the input; the result is the output:  $3(-2) - 7 = -13$,  $3(0) - 7 = -7$,  $3(3) - 7 = 2$,  $3(5) - 7 = 8$.",
                 check=rule_of("3*X - 7", R12_X, R12_Y), space=0.2),
            dict(stem="The graph of a function is shown.", fig=R13_FIG,
                 parts=[dict(label="a", stem="What is y when x is 2?", answer="2",
                             why="Go up from 2 on the x-axis to the graph, then across: 2. The first piece rises 2 for every 4 units of x, from (0, 1) to (4, 3).",
                             check=on_piece((0, 1), (4, 3), 2, 2), space=0.3),
                        dict(label="b", stem="For which value of x is y equal to 9?", answer="6",
                             why="Go across from 9 on the y-axis to the graph, then down: 6. The first piece never reaches 9; the second rises 3 for every 1 unit of x from (4, 3), and 3 + 3(2) = 9.",
                             check=("many", on_piece((4, 3), (7, 12), 6, 9), ("true", "sp.Max(1, 3) < 9")), space=0.3)]),
        ]),
        dict(title="Is It Linear?", lessons="Lessons 8–9", benchmark="MA.8.F.1.2, MA.8.AR.3.1", items=[
            dict(heading="You will learn this section's ideas in class on Monday. Try it, and finish it after that lesson."),
            dict(stem="Each graph shows a function. Which graph shows a function that is not linear?", fig=R14_FIG,
                 choices=["Graph A", "Graph B", "Graph C", "Graph D"], correct=2, answer="C", space=0.3,
                 errors={"A": "a graph that stops taken for not linear: the segment from (0, 1) to (4, 9) is straight [Notes I, 12.08–12.09: a straight line is linear]",
                         "B": "a constant function taken for not linear: y = 5 is a horizontal line, m is 0 [Notes I, 12.08–12.09: m is 0]",
                         "D": "a falling line taken for not linear: its rate of change is constant [Notes I, 12.08–12.09: a straight line is linear]"},
                 why="C. Its graph is a curve, y = 8/x: from x = 1 to x = 2 it falls 4, and from x = 2 to x = 4 it falls 2, so its rate of change is not constant. A, B and D are straight.",
                 check=("many", ("eq", "F(8,2) - F(8,1)", "-4"), ("eq", "F(8,4) - F(8,2)", "-2"), ("true", "F(-4, 1) != F(-2, 2)"),
                        ("eq", "F(9 - 1, 4 - 0)", "2"), ("eq", "-F(3,2)*6 + 9", "0"))),
            dict(stem="Select all the equations that define a linear function.",
                 choices=["$y = 9 - 2x$", "$y = -6$", "$y = 2x^2$", "$y = 6x - 1$", "$y = \\frac{10}{x}$"],
                 correct=[0, 1, 3], answer="A, B, D", space=0.3,
                 errors={"C": "an exponent on x taken for linear: 2 is a coefficient, but x is squared [Notes I, 12.08–12.09: x has an exponent]",
                         "E": "x in a denominator taken for linear [Notes I, 12.08–12.09: x is in a denominator]"},
                 why="Exactly A, B and D: each can be written as y = mx + b. A is y = −2x + 9; B is y = 0x − 6 (m is 0); D is y = 6x − 1. C has an exponent on x, and E has x in a denominator.",
                 check=("many", ("eq", "(9 - 2*2) - (9 - 2*1)", "-2"), ("eq", "(9 - 2*1) - (9 - 2*0)", "-2"), ("eq", "-6 - (-6)", "0"),
                        ("eq", "(6*2 - 1) - (6*1 - 1)", "6"), ("eq", "(6*1 - 1) - (6*0 - 1)", "6"),
                        ("true", "(2*2**2 - 2*1**2) != (2*1**2 - 2*0**2)"), ("true", "(F(10,2) - F(10,1)) != (F(10,5) - F(10,2))/3"))),
            dict(stem="A table is shown. Could this table represent a linear function?", fig=R16_FIG,
                 choices=["No, because y does not change by the same amount from row to row.",
                          "No, because the x-values do not increase by the same amount.",
                          "No, because y ÷ x is not the same for every pair.",
                          "Yes, because the rate of change is constant."],
                 correct=3, answer="D", space=0.3,
                 errors={"A": "the change in y alone: −3, −9 and −12, with the steps in x not used [Notes II, 12.08–12.09: find the rate of change between each pair of rows]",
                         "B": "unequal steps in x taken to rule it out [Notes II, 12.08–12.09: a table with unequal steps can be linear]",
                         "C": "the test for proportional used for linear [Notes III, 12.08–12.09: linear, and also proportional]"},
                 why="D. Find the rate of change between each pair of rows:  $\\frac{4 - 7}{2 - 1} = -3$,  $\\frac{-5 - 4}{5 - 2} = -3$,  $\\frac{-17 - (-5)}{9 - 5} = -3$.",
                 check=("many", rates(R16_X, R16_Y, -3), ("true", "(4 - 7) != (-5 - 4)"), ("true", "F(7,1) != F(4,2)"))),
            dict(stem="A function is defined by  $y = x^2 + 4$.", fig=R17_FIG, fig_key=R17_KEY,
                 parts=[dict(label="a", stem="Complete the table.", answer="13, 5, 4, 8",
                             why="Substitute the input; the result is the output:  $(-3)^2 + 4 = 9 + 4 = 13$,  $(-1)^2 + 4 = 5$,  $0^2 + 4 = 4$,  $2^2 + 4 = 8$.",
                             check=rule_of("X**2 + 4", R17_X, R17_Y), space=0.2),
                        dict(label="b", stem="Is the function linear? Explain.",
                             answer="No. Any one of these earns the point: the rate of change is not constant (−4, then −1, then 2); x is squared, so the equation cannot be written as y = mx + b; its graph is not a straight line. A reason that uses only the change in y (−8, −1, 4) does not earn it: the steps in x are not equal.",
                             why="The rate of change between each pair of rows:  $\\frac{5 - 13}{-1 - (-3)} = -4$,  $\\frac{4 - 5}{0 - (-1)} = -1$,  $\\frac{8 - 4}{2 - 0} = 2$.",
                             check=("many", ("eq", "F(5 - 13, -1 - (-3))", "-4"), ("eq", "F(4 - 5, 0 - (-1))", "-1"), ("eq", "F(8 - 4, 2 - 0)", "2")),
                             space=0.6)]),
            dict(stem="A function is defined by  $y = 2x - 6$.  Which statement is true?",
                 choices=["The function is linear but not proportional, because y is −6 when x is 0.",
                          "The function is linear and proportional, because its rate of change is constant.",
                          "The function is not linear, because its graph does not pass through the origin.",
                          "The function is proportional, because its graph passes through (3, 0)."],
                 correct=0, answer="A", space=0.3,
                 errors={"B": "linear taken to mean proportional [Notes III, 12.08–12.09: it is also proportional only when y is 0 when x is 0]",
                         "C": "proportional's test used for linear: y = 2x − 6 is y = mx + b [Notes I, 12.08–12.09: an equation that can be written as y = mx + b is linear]",
                         "D": "the x-intercept taken for the origin: (3, 0) is on the graph, but (0, 0) is not [Notes III, 12.08–12.09: y is 0 when x is 0]"},
                 why="A. It is y = mx + b with m = 2 and b = −6, so it is linear. It is also proportional when y is 0 when x is 0, and  $2(0) - 6 = -6$.",
                 check=("many", ("eq", "2*0 - 6", "-6"), ("true", "2*0 - 6 != 0"), ("eq", "2*3 - 6", "0"))),
            # the SSDD block (§16 rule 3): ONE table asked four ways — its domain, is it a function, could it be linear, is
            # it also proportional. The name prints on the key only.
            dict(stem="A table is shown. Answer each part.",
                 key_stem="**SSDD.**   A table is shown. One table asked four ways: (a) its domain (12.01–12.02), (b) is it a function (12.03), (c) could it be linear (12.08–12.09), (d) is it also proportional (12.08–12.09). The student decides which kind each part is.",
                 fig=R_SSDD_FIG,
                 parts=[dict(label="a", stem="Write the domain.", answer="{−4, 0, 4, 12}",
                             why="The domain is the set of all the inputs, the x-values, listed from least to greatest.",
                             check=as_set(R_SSDD_X, [-4, 0, 4, 12]), space=0.4),
                        dict(label="b", stem="Is the relation a function? Explain.", answer="Yes. Each input is paired with exactly one output.",
                             why="No input repeats, so no input has two outputs.",
                             check=is_function(list(zip(R_SSDD_X, R_SSDD_Y))), space=0.4),
                        dict(label="c", stem="Could the table represent a linear function? Explain.",
                             answer="Yes. The rate of change is 3/4 between every pair of rows.",
                             why="$\\frac{0 - (-3)}{0 - (-4)} = \\frac{3}{4}$,  $\\frac{3 - 0}{4 - 0} = \\frac{3}{4}$,  $\\frac{9 - 3}{12 - 4} = \\frac{6}{8}$:  the rate of change is constant.",
                             check=rates(R_SSDD_X, R_SSDD_Y, Fr(3, 4)), space=0.5),
                        dict(label="d", stem="If the function is linear, is it also proportional? Explain.",
                             answer="Yes. y is 0 when x is 0.",
                             why="The table has the pair (0, 0). It is also proportional when y is 0 when x is 0.",
                             check=("many", ("true", "(0, 0) in %r" % list(zip(R_SSDD_X, R_SSDD_Y))), rule_of("F(3,4)*X", R_SSDD_X, R_SSDD_Y)), space=0.5)]),
        ]),
    ],

    # ------------------------------------------------------------------ the assessment: the practice test alone (ruling 49)
    assessment=dict(
        total=20,
        tracker_order=["MA.8.F.1.1", "MA.8.F.1.3", "MA.8.F.1.2, MA.8.AR.3.1"],
        tracker={"MA.8.F.1.1": 8, "MA.8.F.1.3": 5, "MA.8.F.1.2, MA.8.AR.3.1": 7},
        forms={"practice": _sections("practice")},
    ),
)
