# A7 12.01+02 Relations; Domain and Range (MA.8.F.1.1), from the unit's Lesson Outlines §12.01+02.
# The unit's first day: a relation as ordered pairs, a table, a mapping diagram and a graph; its domain and range as a
# list in braces (each value once, least to greatest) or, for a path, as an inequality "≤ … ≤" (standing decision 3).
# Whether a relation is a function is 12.03's: nothing here asks it.
# Checks build every set from the pairs (dom / rng) and every inequality from a path's corner points (pdom / prng):
# a path of straight pieces runs between its corners, so its least and greatest x and y are corners'.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction as Fr
import figs12 as figs          # the unit's figure module (u12/figs12.py)
S = figs.slide


def _py(pairs):
    return "[" + ", ".join("(%s, %s)" % (a, b) for a, b in pairs) + "]"


def _set(vals):
    return "sp.FiniteSet(" + ", ".join(str(v) for v in vals) + ")"


def dom(pairs, vals):
    """The domain built from the pairs, as a set (each input once) — equal to the keyed list."""
    return ("true", "sp.FiniteSet(*[p[0] for p in " + _py(pairs) + "]) == " + _set(vals))


def rng(pairs, vals):
    """The range built from the pairs, as a set (each output once) — equal to the keyed list."""
    return ("true", "sp.FiniteSet(*[p[1] for p in " + _py(pairs) + "]) == " + _set(vals))


def pdom(corners, lo, hi):
    """A path's domain lo ≤ x ≤ hi: its least and greatest x (straight pieces: both are corners')."""
    return ("true", "sp.Min(*[c[0] for c in " + _py(corners) + "]) == " + str(lo) + " and sp.Max(*[c[0] for c in "
            + _py(corners) + "]) == " + str(hi))


def prng(corners, lo, hi):
    """A path's range lo ≤ y ≤ hi: its lowest and highest y."""
    return ("true", "sp.Min(*[c[1] for c in " + _py(corners) + "]) == " + str(lo) + " and sp.Max(*[c[1] for c in "
            + _py(corners) + "]) == " + str(hi))


def xs_are(corners, vals):
    """The corner points' x-values, as a set (a wrong option that lists them)."""
    return ("true", "sp.FiniteSet(*[c[0] for c in " + _py(corners) + "]) == " + _set(vals))


def xmax_not(corners, v):
    """The right end is not at x = v (a wrong option that stops at the turn)."""
    return ("true", "sp.Max(*[c[0] for c in " + _py(corners) + "]) != " + str(v))


def M18(m, reserve=0.75):
    return figs.fit(m, pt=18, reserve=reserve)


def PL(xr, yr, inches=4.2, pt=18, **kw):
    return figs.plane(xr, yr, inches=inches, pt=pt, **kw)


def B(p, inches=4.2, reserve=0.75):
    return S(p, inches=inches, pt=18, reserve=reserve)


# ---- the notes
REL = [(-2, 3), (0, 1), (1, 3), (4, -1)]
NOTES1 = figs.fit(figs.row([figs.vtable([-2, 0, 1, 4], [3, 1, 3, -1]), figs.mapping(REL, span=4.0),
                            figs.grow(figs.plane((-3, 5), (-2, 4), points=[(a, b, "") for a, b in REL]), 1.5)],
                           gap=2.5), pt=16, reserve=1.0)
NOTES2 = M18(figs.mapping(REL, heads=("Domain", "Range")), reserve=1.0)
SEG = [(1, 2), (5, 6)]
VEE = [(-3, 4), (0, 1), (2, 5)]
NOTES3 = figs.fit(figs.row([figs.plane((-1, 6), (-1, 7), step=1, aspect=0.7, paths=[figs.path(SEG, label=True)]),
                            figs.plane((-4, 4), (-2, 6), step=1, aspect=0.7,
                                       paths=[figs.path(VEE, names=[("(−3, 4)", "ur"), ("(0, 1)", "r+"), ("(2, 5)", "r")])])], gap=3.0,
                           titles=["1 ≤ x ≤ 5  and  2 ≤ y ≤ 6", "−3 ≤ x ≤ 2  and  1 ≤ y ≤ 5"]),
                  pt=16, unit=1.4, reserve=1.5)

# ---- Example 1: a mapping diagram; Your Turn 1 the same with new numbers
EX1P = [(2, 4), (5, 0), (7, 4), (9, 6)]
YT1P = [(-5, 6), (-1, 10), (3, -2), (8, 6)]
EX1 = M18(figs.mapping(EX1P))
EX1W = figs.fit(figs.mapping(EX1P, span=4.0), pt=16, reserve=0.9)
YT1 = M18(figs.mapping(YT1P))
YT1A = figs.fit(figs.mapping(YT1P, span=4.0), pt=16, reserve=0.95)

# ---- Example 2: a path down and up; Your Turn 2 the same with new numbers
EX2C = [(-2, 5), (3, 0), (6, 2)]
YT2C = [(-4, 3), (1, -2), (5, 1)]
EX2N = [("(−2, 5)", "u"), None, None]   # (−2, 5) above its dot, on a plane that starts at −4: clear of the axis numbers and of the path
EX2 = B(PL((-4, 7), (-1, 6), paths=[figs.path(EX2C, label=True, names=EX2N)]))
EX2W = S(PL((-4, 7), (-1, 6), paths=[figs.path(EX2C, label=True, names=EX2N)], inches=4.2), inches=4.2, pt=18, reserve=0.9)   # 4.2 in: the label clears the y-axis
YT2 = B(PL((-5, 6), (-4, 4), paths=[figs.path(YT2C, label=True)]))
YT2A = S(PL((-5, 6), (-4, 4), paths=[figs.path(YT2C, label=True)], inches=4.0), inches=4.0, pt=18, reserve=0.95)

# ---- the boards
R1 = [(3, 8), (-1, 2), (6, 8), (0, -4)]
T3X, T3Y = [4, 7, 10, 13], [9, 9, 9, 9]
B3T = figs.table([(T3X, T3Y)], cw=1.8, rh=1.5)
P4 = [(-3, 2), (-1, -2), (2, 2), (4, 5), (5, 0)]
B4F = PL((-4, 6), (-3, 6), points=[(a, b, "") for a, b in P4])
P5C = [(-5, 3), (-1, -1), (4, 6)]
B5F = PL((-6, 5), (-2, 7), paths=[figs.path(P5C, label=True)])
P6 = [(1, 7), (3, 2), (3, 5), (8, 7)]
B6M = figs.mapping(P6)
P7 = [(10, 3), (12, 0), (12, 7), (15, 3)]

# ---- the Independent Set
IS1 = [(8, -2), (-4, 6), (2, 0), (-6, 6)]
IS2X, IS2Y = [-4, 0, 2, 6], [2, 8, 2, -6]
IS2 = list(zip(IS2X, IS2Y))
IS2G, IS2K = figs.mapping_pair(IS2, span=3.5)
IS3 = [(-6, 4), (-2, 12), (4, 0), (4, 8)]
IS4 = [(-4, 2), (-2, -4), (2, 4), (2, -2), (6, 2)]
IS5C = [(-4, 2), (2, 6), (6, -2)]
IS6 = [(-4, 2), (0, 6), (6, 8), (8, 2)]

# ---- the banks
QB1 = [(2, -6), (8, 4), (-4, 0), (6, 10)]
QA1 = [(4, -2), (-8, 6), (10, 0), (-2, 12)]
QB2 = [(-6, 4), (0, -8), (2, 4), (10, -8)]
QA2 = [(-10, 2), (4, -6), (6, 2), (8, -6)]
QB3X, QB3Y = [-6, -2, 4, 8], [6, 0, 6, -4]
QA3X, QA3Y = [-8, -4, 2, 12], [10, -2, 10, 0]
QB4 = [(-8, 6), (-2, -4), (4, 6), (14, 0)]
QA4 = [(-10, -2), (2, 8), (6, 8), (12, 4)]
QB5 = [(0, -6), (2, 4), (2, 10), (8, 4)]
QA5 = [(-6, 2), (-6, 12), (4, -8), (10, 2)]
QB6 = [(-4, -2), (-2, 4), (0, -4), (2, 2), (2, 6)]
QA6 = [(-4, 4), (-2, -2), (0, 2), (2, -4), (2, 4)]
QB7C = [(-2, 6), (2, -4), (6, 4)]
QA7C = [(-6, 4), (0, -4), (4, 2)]
QB8C = [(-4, 6), (2, -2)]
QA8C = [(-6, 2), (2, -6)]
QB9 = [(-6, 4), (2, 10), (8, 4), (10, 12)]
QA9 = [(-2, 8), (0, -6), (6, 14), (12, 8)]
QB10C = [(-6, -2), (0, 6), (4, 2)]
QA10C = [(-4, 4), (2, -4), (6, 2)]
QB11 = [(-2, 10), (4, 0), (4, 8), (6, 10)]
QA11 = [(-6, 6), (0, 2), (0, 12), (8, 6)]
QB12 = [(2, 10), (6, -4), (8, 10)]
QA12 = [(-2, 6), (4, 0), (10, 6)]


def GP(xr, yr, pts, inches=3.4):
    return figs.plane(xr, yr, points=[(a, b, "") for a, b in pts], inches=inches)


def GPath(xr, yr, corners, inches=3.8):
    return figs.plane(xr, yr, paths=[figs.path(corners, label=True)], inches=inches)


L = dict(
    code="12.01", unit=12, lesson_no="1–2", label="Lessons 1–2",
    title="Relations; Domain and Range",
    unit_title="Relations and Functions",
    benchmark="MA.8.F.1.1",
    benchmark_text="Given a set of ordered pairs, a table, a graph or mapping diagram, determine whether the relationship is a function. Identify the domain and range of the relation.",
    target="I can show a relation as ordered pairs, a table, a mapping diagram or a graph, and identify its domain and its range.",
    essential="How do you find every input and every output of a relation, whether it is a list of pairs or a graph?",
    building_on="Lesson 10.10 wrote the equation of a line from a graph, a table and a description. Unit 10 read ordered pairs from tables and graphs, and Unit 6 wrote a third side of a triangle as an inequality with two ends, such as 5 < x < 13.",
    working_toward="Lesson 12.03 asks whether a relation is a function: each input is paired with exactly one output. Lessons 12.04–05 name the intervals over which a graph is increasing, decreasing or constant.",
    vocab=[("relation", "a set of ordered pairs (x, y)"),
           ("input, output", "the x-value and the y-value of a pair"),
           ("domain", "the set of all the inputs"),
           ("range", "the set of all the outputs"),
           ("mapping diagram", "the inputs and the outputs in two lists, with an arrow from each input to its output")],
    ixl=["Relations: convert between mappings, tables, graphs, and ordered pairs — LQJ", "Domain and range of relations — T7P"],
    closure="Whiteboard question 9 is answered in writing and serves as the exit ticket. A complete answer says that Ana listed the outputs, which make the range, and that the domain is the set of the inputs, {4, 7, 9}.",

    mtr=[("MTR.2.1", "Students show one relation as ordered pairs, a table, a mapping diagram and a graph, and find its domain and range from each."),
         ("MTR.4.1", "On whiteboard questions 5 and 6, a divided class has one minute to convince a neighbor and then votes again."),
         ("MTR.6.1", "Students check a domain or a range by counting that each value is written once, from least to greatest.")],
    hoq=[("Why is 8 written only once in the range of whiteboard question 2?", "DOK 1"),
         ("Why can a range have only one value when the domain has four?", "DOK 2"),
         ("Why does a path need an inequality when a set of points needs a list?", "DOK 2"),
         ("How can you tell, from the domain alone, whether someone listed the inputs or the outputs?", "DOK 3")],
    differentiation=[
        ("ESE / 504", "Students receive a printed copy of Notes I, with the table, the mapping diagram and the graph of one relation side by side, and they keep it on the desk from whiteboard question 1 on."),
        ("ELL", "**Input**: the first number of a pair, the x-value. **Output**: the second number, the y-value. **Domain**: all the inputs. **Range**: all the outputs. The teacher points to each word on the mapping diagram of Notes II."),
        ("Enrichment", "Students who finish whiteboard question 6 early write a relation of four pairs whose domain is {−2, 0, 5} and whose range is {1, 4}. A possible answer is {(−2, 1), (0, 4), (5, 1), (5, 4)}.")],

    warmup=[
        dict(stem="A gym charges a \\$30 joining fee and \\$12 every month. Write an equation for the cost c, in dollars, after n months.",
             answer="c = 12n + 30",
             check=("many", ("eq", "30 + 12*n", "12*n + 30"), ("eq", "30 + 12*1", "42"), ("eq", "30 + 12*2", "54"))),
        dict(stem="What are the slope and the y-intercept of  $y = -2x + 7$?", answer="−2 and 7",
             check=("many", ("eq", "sp.diff(-2*x + 7, x)", "-2"), ("eq", "(-2*x + 7).subs(x, 0)", "7"))),
        dict(stem="A printer prints 90 pages in 4 minutes at a constant rate. Find the constant of proportionality in pages per minute.",
             answer="22.5", check=("eq", "F(90, 4)", "F(45, 2)")),
        dict(stem="In which quadrant is the point $(-3, 5)$?", answer="Quadrant II",
             check=("true", "-3 < 0 and 5 > 0")),
    ],

    notes=[
        dict(numeral="I", head="One relation, four ways", min=4,
             fig=NOTES1,
             items2=["A relation is a set of ordered pairs:   {(−2, 3), (0, 1), (1, 3), (4, −1)}",
                     "Each ordered pair is one row, one arrow and one point."],
             letters=False),
        dict(numeral="II", head="Domain and range as lists", min=3,
             fig=NOTES2,
             items2=["The domain is the set of all the inputs:   {−2, 0, 1, 4}",
                     "The range is the set of all the outputs:   {−1, 1, 3}",
                     "List each value once, from least to greatest."],
             letters=False),
        dict(numeral="III", head="Domain and range of a path", min=4,
             fig=NOTES3,
             text=["A graph that is a path has too many values to list: write an inequality.",
                     "The range runs from the lowest y-value to the highest.",
                     "−3 ≤ x ≤ 2 means x is from −3 to 2, both included."],
             letters=False),
    ],

    examples=[
        dict(title="Example 1", min_q=1,
             prompt=["The mapping diagram shows a relation."], fig=EX1,
             ask="Write the relation as ordered pairs, then its domain and its range.",
             worked=[dict(min=2,
                          rows=[("\\{(2, 4),\\ (5, 0),\\ (7, 4),\\ (9, 6)\\}", "one pair for each arrow"),
                                ("\\text{domain:}\\quad \\{2,\\ 5,\\ 7,\\ 9\\}", "the inputs"),
                                ("\\text{range:}\\quad \\{0,\\ 4,\\ 6\\}", "the outputs, 4 written once")],
                          fig=EX1W, answer="{(2,\u00a04),\u00a0(5,\u00a00),\u00a0(7,\u00a04),\u00a0(9,\u00a06)}; domain {2,\u00a05,\u00a07,\u00a09}; range {0,\u00a04,\u00a06}")],
             check=("many", dom(EX1P, [2, 5, 7, 9]), rng(EX1P, [0, 4, 6])),
             your_turn=dict(min=3,
                            prompt=["The mapping diagram shows a relation."], fig=YT1, fig_a=YT1A,
                            ask="Write the relation as ordered pairs, then its domain and its range.",
                            steps=["pairs:   {(−5, 6), (−1, 10), (3, −2), (8, 6)}",
                                   "domain {−5, −1, 3, 8};   range {−2, 6, 10}"],
                            answer="{(−5,\u00a06),\u00a0(−1,\u00a010),\u00a0(3,\u00a0−2),\u00a0(8,\u00a06)}; domain {−5,\u00a0−1,\u00a03,\u00a08}; range {−2,\u00a06,\u00a010}"),
             yt_check=("many", dom(YT1P, [-5, -1, 3, 8]), rng(YT1P, [-2, 6, 10]))),
        dict(title="Example 2", min_q=1,
             prompt=["The graph is a path from (−2, 5) down to (3, 0) and up to (6, 2)."], fig=EX2,
             ask="Write the domain and the range as inequalities.",
             worked=[dict(min=2,
                          rows=[("-2 \\leq x \\leq 6", "from the left end to the right end"),
                                ("0 \\leq y \\leq 5", "from the lowest y-value to the highest")],
                          fig=EX2W, answer="Domain −2 ≤ x ≤ 6; range 0 ≤ y ≤ 5")],
             check=("many", pdom(EX2C, -2, 6), prng(EX2C, 0, 5)),
             # repeat_ok: rule D matches only the grid's axis numbers (−5 to 6) and small answer digits; the path
            # (−4, 3), (1, −2), (5, 1) is the outline's twin of Example 2 and appears nowhere above.
            your_turn=dict(min=3, repeat_ok=True,
                            prompt=["The graph is a path from (−4, 3) down to (1, −2) and up to (5, 1)."], fig=YT2, fig_a=YT2A,
                            ask="Write the domain and the range as inequalities.",
                            steps=["domain, left end to right end:   $-4 \\leq x \\leq 5$",
                                   "range, lowest to highest:   $-2 \\leq y \\leq 3$"],
                            answer="Domain −4 ≤ x ≤ 5; range −2 ≤ y ≤ 3"),
             yt_check=("many", pdom(YT2C, -4, 5), prng(YT2C, -2, 3))),
    ],

    # The round: a domain from pairs (1); the same relation's range, 8 written once (2); the pattern breaks — a range
    # of one value (3); a graph of points (4); a vote on a path's domain (5); a vote on a mapping's pairs (6); the
    # coach, the team's 11 players the extra number (7); backwards, a missing output from a range (8); Ana (9).
    whiteboard=[
        dict(text=["A relation is {(3, 8), (−1, 2), (6, 8), (0, −4)}.", "**Write the domain of the relation."],
             qtext="A relation is {(3, 8), (−1, 2), (6, 8), (0, −4)}. Write the domain of the relation.",
             steps=["the inputs:   3, −1, 6, 0", "least to greatest:   {−1, 0, 3, 6}"],
             answer="{−1, 0, 3, 6}",
             check=dom(R1, [-1, 0, 3, 6]),
             wrong="{−4, 2, 8} — the outputs listed [Notes II: the domain is the set of all the inputs]; {3, −1, 6, 0} — the inputs in the order given [Notes II: list each value once, from least to greatest]"),
        # repeat_ok: the outline's own board — the same relation as board 1, and only the question changes.
        dict(repeat_ok=True, text=["A relation is {(3, 8), (−1, 2), (6, 8), (0, −4)}.", "**Write the range of the relation."],
             qtext="A relation is {(3, 8), (−1, 2), (6, 8), (0, −4)}. Write the range of the relation.",
             steps=["the outputs:   8, 2, 8, −4", "each once, least to greatest:   {−4, 2, 8}"],
             answer="{−4, 2, 8}",
             check=rng(R1, [-4, 2, 8]),
             wrong="{−4, 2, 8, 8} — 8 written twice [Notes II: list each value once, from least to greatest]; {−1, 0, 3, 6} — the inputs listed [Notes II: the range is the set of all the outputs]"),
        dict(text=["**Write the domain and the range of the relation in the table."],
             qtext="The table shows a relation: x is 4, 7, 10 and 13, and y is 9 each time. Write the domain and the range of the relation.",
             fig=S(B3T, inches=6.4, pt=20, reserve=0.75), fig_a=S(B3T, inches=5.6, pt=18, reserve=0.95),
             steps=["inputs:   {4, 7, 10, 13}", "outputs, 9 written once:   {9}"],
             answer="Domain {4, 7, 10, 13}; range {9}",
             check=("many", dom(list(zip(T3X, T3Y)), [4, 7, 10, 13]), rng(list(zip(T3X, T3Y)), [9])),
             wrong="range {9, 9, 9, 9} — the output written once for each pair [Notes II: list each value once, from least to greatest]; domain {9} and range {4, 7, 10, 13} — the two sets turned around [Notes II: the domain is the set of all the inputs]"),
        # repeat_ok: rule D matches only the grid's axis numbers (−4 to 6) and the answer's small digits; the five
        # points are the outline's and are graphed nowhere above.
        dict(repeat_ok=True, text=["**Write the domain and the range of the relation in the graph."],
             qtext="The graph shows a relation of five points. Write the domain and the range of the relation.",
             fig=B(B4F), fig_a=B(B4F, reserve=0.95),
             steps=["the points:   (−3, 2), (−1, −2), (2, 2), (4, 5), (5, 0)",
                    "domain:   {−3, −1, 2, 4, 5}", "range, 2 written once:   {−2, 0, 2, 5}"],
             answer="Domain {−3, −1, 2, 4, 5}; range {−2, 0, 2, 5}",
             check=("many", dom(P4, [-3, -1, 2, 4, 5]), rng(P4, [-2, 0, 2, 5])),
             wrong="range {−2, 0, 2, 2, 5} — 2 written twice [Notes II: list each value once, from least to greatest]; domain {2, −2, 2, 5, 0} — the y-values read as the inputs [Notes I: the x-value is the input]"),
        # repeat_ok: rule D matches only the grid's axis numbers (−6 to 7) and the answer's 4 and 5; the path
        # (−5, 3), (−1, −1), (4, 6) is the outline's and is drawn nowhere above.
        dict(repeat_ok=True, kind="mc", text=["**The graph is a path. What is its domain?"],
             qtext="The graph is a path from (−5, 3) down to (−1, −1) and up to (4, 6). What is its domain?",
             fig=B(B5F), fig_a=B(B5F, reserve=0.95),
             steps=["left end:   $x = -5$", "right end:   $x = 4$"],
             choices=["−5 ≤ x ≤ −1", "−1 ≤ y ≤ 6", "−5 ≤ x ≤ 4", "{−5, −1, 4}"], correct=2, answer="C — −5 ≤ x ≤ 4",
             errors={"A": "stopped at the turn, (−1, −1) [Example 2: from the left end to the right end]", "B": "the range given for the domain [Notes II: the domain is the set of all the inputs]", "D": "the marked points' x-values listed, a list for a path [Notes III: a graph that is a path has too many values to list]"},
             check=("many", pdom(P5C, -5, 4), prng(P5C, -1, 6), ("true", "(-1, 6) != (-5, 4)"),
                    xs_are(P5C, [-5, -1, 4]), xmax_not(P5C, -1))),
        dict(kind="mc", text=["**Which set of ordered pairs is the relation?"],
             qtext="A mapping diagram has the inputs 1, 3 and 8 and the outputs 2, 5 and 7, with arrows from 1 to 7, from 3 to 2, from 3 to 5 and from 8 to 7. Which set of ordered pairs is the relation?",
             fig=M18(B6M, reserve=1.2), fig_a=figs.fit(B6M, pt=16, reserve=0.95),
             steps=["one pair for each arrow:   four arrows, four pairs", "3 has two arrows:   (3, 2) and (3, 5)"],
             choices=["{(1, 7), (3, 2), (3, 5), (8, 7)}", "{(7, 1), (2, 3), (5, 3), (7, 8)}", "{(1, 7), (3, 2), (8, 7)}", "{(1, 2), (3, 5), (8, 7)}"],
             correct=0, answer="A — {(1, 7), (3, 2), (3, 5), (8, 7)}",
             errors={"B": "each pair turned around, the output written first [Notes I: the x-value is the input]", "C": "one arrow for each input, so (3, 5) is left out [Notes I: each ordered pair is one arrow]", "D": "the two lists paired across, top to top, and the arrows not followed [Notes I: each ordered pair is one arrow]"},
             check=("many", ("true", "sp.FiniteSet(*" + _py(P6) + ") == sp.FiniteSet((1, 7), (3, 2), (3, 5), (8, 7))"), dom(P6, [1, 3, 8]), rng(P6, [2, 5, 7]),
                    ("true", "[(b, a) for a, b in " + _py(P6) + "] != " + _py(P6)),
                    ("true", "(3, 5) in " + _py(P6)),
                    ("true", "(1, 2) not in " + _py(P6)))),
        dict(text=["A coach of 11 players writes (games played, goals) for four of them.",
                   "The pairs are (10, 3), (12, 0), (12, 7) and (15, 3).",
                   "**Write the range of the relation."],
             qtext="A coach of 11 players writes (games played, goals) for four of them. The pairs are (10, 3), (12, 0), (12, 7) and (15, 3). Write the range of the relation.",
             unneeded="11",
             steps=["the outputs, the goals:   3, 0, 7, 3", "each once, least to greatest:   {0, 3, 7}"],
             answer="{0, 3, 7}",
             check=rng(P7, [0, 3, 7]),
             wrong="{10, 12, 15} — the games played, the domain [Notes II: the range is the set of all the outputs]; {0, 3, 7, 11} — the team's 11 players added [an extra number, included on purpose]; {3, 0, 7, 3} — 3 written twice [Notes II: list each value once, from least to greatest]"),
        dict(text=["The range of {(1, 6), (4, n), (9, 6)} is {−2, 6}.", "**What is n?"],
             qtext="The range of the relation {(1, 6), (4, n), (9, 6)} is {−2, 6}. What is n?",
             steps=["the outputs:   6, n, 6", "the range has −2, and only n can be −2"],
             answer="n = −2",
             check=("many", rng([(1, 6), (4, -2), (9, 6)], [-2, 6]), rng([(1, 6), (4, 6), (9, 6)], [6])),
             wrong="n = 4 — the input of that pair [Notes II: the range is the set of all the outputs]; n = 6 — the output already in the range, which leaves the range {6} [Notes II: the range is the set of all the outputs]"),
        dict(kind="written", text=["Ana says the domain of {(4, 1), (7, 3), (9, 1)} is {1, 3}.",
                                   "**What did Ana do? Write the domain."],
             qtext="Ana says the domain of {(4, 1), (7, 3), (9, 1)} is {1, 3}. What did Ana do? Write the domain.",
             steps=["Ana's list:   the outputs 1 and 3,  the range", "the inputs:   4, 7, 9",
                    "domain:   {4, 7, 9}"],
             answer="Ana listed the outputs, which is the range. The domain is {4, 7, 9}.",
             check=("many", rng([(4, 1), (7, 3), (9, 1)], [1, 3]), dom([(4, 1), (7, 3), (9, 1)], [4, 7, 9])),
             wrong="'{1, 1, 3}: she missed a 1' — the range taken for the domain and 1 written twice [Notes II: the domain is the set of all the inputs]"),
    ],

    # The six: pairs to a domain and a range (1); a table to pairs and to a mapping diagram, drawn on a printed empty
    # one (2); a mapping with an input of two arrows to its pairs, domain and range (3); a graph of points to its pairs
    # and domain, one x twice (4); the pattern breaks — a path whose turn is its highest point (5); backwards (6).
    independent=[
        dict(stem="A relation is {(8, −2), (−4, 6), (2, 0), (−6, 6)}. Write its domain and its range.",
             answer="Domain {−6, −4, 2, 8}; range {−2, 0, 6}",
             why="The inputs, least to greatest, are −6, −4, 2 and 8. The outputs are −2, 6, 0 and 6: 6 is written once.",
             check=("many", dom(IS1, [-6, -4, 2, 8]), rng(IS1, [-2, 0, 6])), space=0.5),
        # repeat_ok: the even values (standing: 12.01+02 keeps its coordinates even) make the digits 0 to 8 common to
        # questions 1 and 2; the relations {(8, −2), (−4, 6), (2, 0), (−6, 6)} and the table here share no pair.
        dict(repeat_ok=True, stem="Write the relation in the table as ordered pairs. Then draw its arrows on the diagram.",
             fig=figs.row([figs.table([(IS2X, IS2Y)], cw=1.8, rh=1.5), IS2G], gap=2.0),
             fig_key=figs.row([figs.table([(IS2X, IS2Y)], cw=1.8, rh=1.5), IS2K], gap=2.0),
             answer="{(−4, 2), (0, 8), (2, 2), (6, −6)}, and one arrow for each pair",
             why="Each column of the table is one pair and one arrow. The output 2 has two arrows, from −4 and from 2.",
             check=("many", dom(IS2, [-4, 0, 2, 6]), rng(IS2, [-6, 2, 8])), space=0.5),
        dict(stem="Write the relation in the mapping diagram as ordered pairs. Then write its domain and its range.",
             fig=figs.mapping(IS3),
             answer="{(−6, 4), (−2, 12), (4, 0), (4, 8)}; domain {−6, −2, 4}; range {0, 4, 8, 12}",
             why="One pair for each arrow: 4 has two arrows, so it is in two pairs and is written once in the domain.",
             check=("many", dom(IS3, [-6, -2, 4]), rng(IS3, [0, 4, 8, 12])), space=0.5),
        # repeat_ok: rule D matches only the grid's axis numbers and the domain's small digits; these five points
        # are graphed nowhere above.
        dict(repeat_ok=True, stem="Write the relation in the graph as ordered pairs. Then write its domain.",
             fig=GP((-5, 7), (-5, 5), IS4, inches=4.6),
             answer="{(−4, 2), (−2, −4), (2, −2), (2, 4), (6, 2)}; domain {−4, −2, 2, 6}",
             why="Five points, five pairs. The x-value 2 has two points, so 2 is written once in the domain.",
             check=dom(IS4, [-4, -2, 2, 6]), space=0.5),
        # repeat_ok: rule D matches only the grid's axis numbers and the small ends of the answer; the path
        # (−4, 2), (2, 6), (6, −2) is drawn nowhere above, and its turn is its highest point (the break).
        dict(repeat_ok=True, stem="The graph is a path. Write its domain and its range as inequalities.",
             fig=GPath((-5, 7), (-3, 7), IS5C, inches=4.6),
             answer="Domain −4 ≤ x ≤ 6; range −2 ≤ y ≤ 6",
             why="The path runs from x = −4 to x = 6. Its lowest y-value is −2, at the right end, and its highest is 6, at the turn.",
             check=("many", pdom(IS5C, -4, 6), prng(IS5C, -2, 6)), space=0.5),
        dict(stem="The range of {(−4, 2), (0, k), (6, 8), (8, 2)} is {2, 6, 8}. What is k?",
             answer="k = 6",
             why="The outputs are 2, k, 8 and 2. The range has 6, and only k can be 6.",
             check=("many", rng([(-4, 2), (0, 6), (6, 8), (8, 2)], [2, 6, 8])), space=0.5),
    ],

    # Bank: pairs to a domain and a range (1), a repeated output (2); a table (3); a mapping diagram to pairs (4) and
    # to a domain and range, one input with two arrows (5); a graph of points (6); a path (7) and a segment (8) by
    # inequalities; a missing output (9); a path's domain (10) and a mapping's pairs (11) chosen; a range fixed (12).
    bank=[
        dict(heading="Write the domain and the range of each relation."),
        dict(stem="{(2, −6), (8, 4), (−4, 0), (6, 10)}",
             answer="Domain {−4, 2, 6, 8}; range {−6, 0, 4, 10}",
             why="The inputs, least to greatest: −4, 2, 6, 8. The outputs, least to greatest: −6, 0, 4, 10.",
             check=("many", dom(QB1, [-4, 2, 6, 8]), rng(QB1, [-6, 0, 4, 10])), space=0.4),
        dict(stem="{(−6, 4), (0, −8), (2, 4), (10, −8)}",
             answer="Domain {−6, 0, 2, 10}; range {−8, 4}",
             why="The outputs are 4, −8, 4 and −8: each is written once.",
             check=("many", dom(QB2, [-6, 0, 2, 10]), rng(QB2, [-8, 4])), space=0.4),
        dict(heading="Use the table."),
        dict(stem="Write the domain and the range of the relation in the table.",
             fig=figs.table([(QB3X, QB3Y)]),
             answer="Domain {−6, −2, 4, 8}; range {−4, 0, 6}",
             why="The x-values are the inputs; the y-values are the outputs, 6 written once.",
             check=("many", dom(list(zip(QB3X, QB3Y)), [-6, -2, 4, 8]), rng(list(zip(QB3X, QB3Y)), [-4, 0, 6])), space=0.4),
        dict(heading="Use each mapping diagram."),
        dict(stem="Write the relation as ordered pairs.",
             fig=figs.mapping(QB4),
             answer="{(−8, 6), (−2, −4), (4, 6), (14, 0)}",
             why="One pair for each arrow, the input first.",
             check=("many", dom(QB4, [-8, -2, 4, 14]), rng(QB4, [-4, 0, 6])), space=0.4),
        dict(stem="Write the domain and the range of the relation.",
             fig=figs.mapping(QB5),
             answer="Domain {0, 2, 8}; range {−6, 4, 10}",
             why="The inputs are 0, 2 and 8: 2 has two arrows and is written once. The outputs are −6, 4 and 10.",
             check=("many", dom(QB5, [0, 2, 8]), rng(QB5, [-6, 4, 10])), space=0.4),
        dict(heading="Use each graph."),
        dict(stem="Write the domain and the range of the relation.",
             fig=GP((-5, 4), (-5, 7), QB6),
             answer="Domain {−4, −2, 0, 2}; range {−4, −2, 2, 4, 6}",
             why="The points are (−4, −2), (−2, 4), (0, −4), (2, 2) and (2, 6): 2 is an input twice and is written once.",
             check=("many", dom(QB6, [-4, -2, 0, 2]), rng(QB6, [-4, -2, 2, 4, 6])), space=0.4),
        dict(stem="The graph is a path. Write its domain and its range as inequalities.",
             fig=GPath((-3, 7), (-5, 7), QB7C),
             answer="Domain −2 ≤ x ≤ 6; range −4 ≤ y ≤ 6",
             why="The path runs from x = −2 to x = 6. Its lowest y-value is −4, at the turn, and its highest is 6, at the left end.",
             check=("many", pdom(QB7C, -2, 6), prng(QB7C, -4, 6)), space=0.4),
        dict(stem="The graph is a segment. Write its domain and its range as inequalities.",
             fig=GPath((-5, 3), (-3, 7), QB8C),
             answer="Domain −4 ≤ x ≤ 2; range −2 ≤ y ≤ 6",
             why="The segment runs from x = −4 to x = 2. Its lowest y-value is −2, at the right end, and its highest is 6, at the left end.",
             check=("many", pdom(QB8C, -4, 2), prng(QB8C, -2, 6)), space=0.4),
        dict(heading="Find the missing number."),
        dict(stem="The range of {(−6, 4), (2, k), (8, 4), (10, 12)} is {4, 10, 12}. What is k?",
             answer="k = 10", why="The outputs are 4, k, 4 and 12. The range has 10, and only k can be 10.",
             check=rng([(-6, 4), (2, 10), (8, 4), (10, 12)], [4, 10, 12]), space=0.4),
        dict(heading="Choose one."),
        dict(stem="The graph is a path. What is its domain?",
             fig=GPath((-7, 5), (-3, 7), QB10C, inches=3.8),
             choices=["−6 ≤ x ≤ 0", "−2 ≤ y ≤ 6", "{−6, 0, 4}", "−6 ≤ x ≤ 4"], correct=3, answer="D",
             why="The path runs from its left end, x = −6, to its right end, x = 4.",
             errors={"A": "stopped at the turn, (0, 6) [Example 2: from the left end to the right end]", "B": "the range given for the domain [Notes II: the domain is the set of all the inputs]", "C": "the marked points' x-values listed, a list for a path [Notes III: a graph that is a path has too many values to list]"},
             check=("many", pdom(QB10C, -6, 4), prng(QB10C, -2, 6),
                    xs_are(QB10C, [-6, 0, 4]), xmax_not(QB10C, 0))),
        dict(stem="Which set of ordered pairs is the relation in the mapping diagram?",
             fig=figs.mapping(QB11),
             choices=["{(10, −2), (0, 4), (8, 4), (10, 6)}", "{(−2, 10), (4, 0), (4, 8), (6, 10)}", "{(−2, 0), (4, 8), (6, 10)}", "{(−2, 10), (4, 0), (6, 10)}"], correct=1, answer="B",
             why="One pair for each arrow: 4 has two arrows, so (4, 0) and (4, 8) are both pairs.",
             errors={"A": "each pair turned around, the output written first [Notes I: the x-value is the input]", "C": "the two lists paired across, top to top, and the arrows not followed [Notes I: each ordered pair is one arrow]", "D": "one arrow for each input, so (4, 8) is left out [Notes I: each ordered pair is one arrow]"},
             check=("many", dom(QB11, [-2, 4, 6]), rng(QB11, [0, 8, 10]),
                    ("true", "(0, 4) not in " + _py(QB11)), ("true", "(4, 8) in " + _py(QB11)),
                    ("true", "(-2, 0) not in " + _py(QB11)))),
        dict(heading="Explain."),
        dict(stem="Lia says the range of {(2, 10), (6, −4), (8, 10)} is {−4, 10, 10}. What did Lia do wrong? Write the range.",
             answer="Lia wrote 10 twice. Each value is listed once. The range is {−4, 10}.",
             why="List each value once, from least to greatest: the outputs are 10, −4 and 10.",
             check=rng(QB12, [-4, 10]), space=0.6),
    ],

    additional=[
        dict(heading="Write the domain and the range of each relation."),
        dict(stem="{(4, −2), (−8, 6), (10, 0), (−2, 12)}",
             answer="Domain {−8, −2, 4, 10}; range {−2, 0, 6, 12}",
             why="The inputs, least to greatest: −8, −2, 4, 10. The outputs, least to greatest: −2, 0, 6, 12.",
             check=("many", dom(QA1, [-8, -2, 4, 10]), rng(QA1, [-2, 0, 6, 12])), space=0.4),
        dict(stem="{(−10, 2), (4, −6), (6, 2), (8, −6)}",
             answer="Domain {−10, 4, 6, 8}; range {−6, 2}",
             why="The outputs are 2, −6, 2 and −6: each is written once.",
             check=("many", dom(QA2, [-10, 4, 6, 8]), rng(QA2, [-6, 2])), space=0.4),
        dict(heading="Use the table."),
        dict(stem="Write the domain and the range of the relation in the table.",
             fig=figs.table([(QA3X, QA3Y)]),
             answer="Domain {−8, −4, 2, 12}; range {−2, 0, 10}",
             why="The x-values are the inputs; the y-values are the outputs, 10 written once.",
             check=("many", dom(list(zip(QA3X, QA3Y)), [-8, -4, 2, 12]), rng(list(zip(QA3X, QA3Y)), [-2, 0, 10])), space=0.4),
        dict(heading="Use each mapping diagram."),
        dict(stem="Write the relation as ordered pairs.",
             fig=figs.mapping(QA4),
             answer="{(−10, −2), (2, 8), (6, 8), (12, 4)}",
             why="One pair for each arrow, the input first.",
             check=("many", dom(QA4, [-10, 2, 6, 12]), rng(QA4, [-2, 4, 8])), space=0.4),
        dict(stem="Write the domain and the range of the relation.",
             fig=figs.mapping(QA5),
             answer="Domain {−6, 4, 10}; range {−8, 2, 12}",
             why="The inputs are −6, 4 and 10: −6 has two arrows and is written once. The outputs are −8, 2 and 12.",
             check=("many", dom(QA5, [-6, 4, 10]), rng(QA5, [-8, 2, 12])), space=0.4),
        dict(heading="Use each graph."),
        dict(stem="Write the domain and the range of the relation.",
             fig=GP((-5, 4), (-5, 5), QA6),
             answer="Domain {−4, −2, 0, 2}; range {−4, −2, 2, 4}",
             why="The points are (−4, 4), (−2, −2), (0, 2), (2, −4) and (2, 4): 2 is an input twice and 4 an output twice, each written once.",
             check=("many", dom(QA6, [-4, -2, 0, 2]), rng(QA6, [-4, -2, 2, 4])), space=0.4),
        dict(stem="The graph is a path. Write its domain and its range as inequalities.",
             fig=GPath((-7, 5), (-5, 5), QA7C),
             answer="Domain −6 ≤ x ≤ 4; range −4 ≤ y ≤ 4",
             why="The path runs from x = −6 to x = 4. Its lowest y-value is −4, at the turn, and its highest is 4, at the left end.",
             check=("many", pdom(QA7C, -6, 4), prng(QA7C, -4, 4)), space=0.4),
        dict(stem="The graph is a segment. Write its domain and its range as inequalities.",
             fig=GPath((-7, 3), (-7, 3), QA8C),
             answer="Domain −6 ≤ x ≤ 2; range −6 ≤ y ≤ 2",
             why="The segment runs from x = −6 to x = 2. Its lowest y-value is −6, at the right end, and its highest is 2, at the left end.",
             check=("many", pdom(QA8C, -6, 2), prng(QA8C, -6, 2)), space=0.4),
        dict(heading="Find the missing number."),
        dict(stem="The range of {(−2, 8), (0, −6), (6, k), (12, 8)} is {−6, 8, 14}. What is k?",
             answer="k = 14", why="The outputs are 8, −6, k and 8. The range has 14, and only k can be 14.",
             check=rng([(-2, 8), (0, -6), (6, 14), (12, 8)], [-6, 8, 14]), space=0.4),
        dict(heading="Choose one."),
        dict(stem="The graph is a path. What is its domain?",
             fig=GPath((-5, 7), (-5, 5), QA10C, inches=3.8),
             choices=["−4 ≤ y ≤ 4", "{−4, 2, 6}", "−4 ≤ x ≤ 2", "−4 ≤ x ≤ 6"], correct=3, answer="D",
             why="The path runs from its left end, x = −4, to its right end, x = 6.",
             errors={"A": "the range given for the domain [Notes II: the domain is the set of all the inputs]", "B": "the marked points' x-values listed, a list for a path [Notes III: a graph that is a path has too many values to list]", "C": "stopped at the turn, (2, −4) [Example 2: from the left end to the right end]"},
             check=("many", pdom(QA10C, -4, 6), prng(QA10C, -4, 4),
                    xs_are(QA10C, [-4, 2, 6]), xmax_not(QA10C, 2))),
        dict(stem="Which set of ordered pairs is the relation in the mapping diagram?",
             fig=figs.mapping(QA11),
             choices=["{(−6, 6), (0, 2), (0, 12), (8, 6)}", "{(−6, 6), (0, 2), (8, 6)}", "{(−6, 2), (0, 6), (8, 12)}", "{(6, −6), (2, 0), (12, 0), (6, 8)}"], correct=0, answer="A",
             why="One pair for each arrow: 0 has two arrows, so (0, 2) and (0, 12) are both pairs.",
             errors={"B": "one arrow for each input, so (0, 12) is left out [Notes I: each ordered pair is one arrow]", "C": "the two lists paired across, top to top, and the arrows not followed [Notes I: each ordered pair is one arrow]", "D": "each pair turned around, the output written first [Notes I: the x-value is the input]"},
             check=("many", dom(QA11, [-6, 0, 8]), rng(QA11, [2, 6, 12]),
                    ("true", "(6, -6) not in " + _py(QA11)), ("true", "(0, 12) in " + _py(QA11)),
                    ("true", "(-6, 2) not in " + _py(QA11)))),
        dict(heading="Explain."),
        dict(stem="Omar says the range of {(−2, 6), (4, 0), (10, 6)} is {0, 6, 6}. What did Omar do wrong? Write the range.",
             answer="Omar wrote 6 twice. Each value is listed once. The range is {0, 6}.",
             why="List each value once, from least to greatest: the outputs are 6, 0 and 6.",
             check=rng(QA12, [0, 6]), space=0.6),
    ],

    te=dict(
        must="Students identify the domain and the range of a relation given as a set of ordered pairs, a table, a graph or a mapping diagram, and they write a relation in each of these forms (MA.8.F.1.1).",
        must_not="Domain and range are written as a list of numbers or as an inequality and in no other way: a list cannot represent a relation with infinitely many values, and an inequality cannot represent a set of separate points. Function notation, f(x), belongs to Algebra 1 and is not used. Whether a relation is a function is taught in Lesson 12.03, not today.",
        read_first=[
            "Built from the benchmark and the B1G-M first (the unit's Lesson Outlines, §12.01+02). Math Nation was read for scope and test item shapes only, and nothing is taken from it.",
            "Today's words are relation, input, output, domain, range and mapping diagram; they are used every day of the unit. A domain or a range is a list in braces, each value once, from least to greatest, or, for a path, an inequality with two closed ends. The word function is not said today: 12.03 asks whether each input is paired with exactly one output.",
            "The Independent Set's question 2 prints an empty mapping diagram with the values in the ovals; the student draws the arrows, and the key draws them."],
        materials="Whiteboards and markers, and the Independent Set, one per student.",
        variation="Whiteboard questions 1 and 2 ask the domain and then the range of one relation, so only the question changes; 3 breaks the pattern with a range of one value; 4 reads a graph of points; 5 votes on a path's domain and 6 on a mapping diagram's pairs; 7 carries the team's 11 players as the extra number; 8 runs backwards from a range; 9 is written. The set: ordered pairs, a table to pairs and to a mapping diagram, a mapping diagram with an input of two arrows, a graph of points with one x-value twice, then the break, a path whose turn is its highest point, and a missing output.",
        audit=["Every domain and range is rebuilt by sympy's checks at build time from the pairs, each value once, least to greatest; every path's inequality from its corner points; every mapping diagram, graph and path is drawn by u12/figs12.py from the same pairs, and the diagram refuses a value written twice or a value with no arrow."],
        changes=["Math Nation 12 was read for scope and test item shapes only; the lesson is built from the benchmark and the unit's plan."],
    ),
)
