# A7 12.06 Sketching Graphs from Descriptions (MA.8.F.1.3), from the unit's Lesson Outlines §12.06.
# Standing decisions 8, 9 and 10: every graph is time on the x-axis, straight pieces, read from left to right; the
# whiteboards choose, read and name points; the Independent Set draws on three printed empty grids (figs.pair, the
# key's graph on fig_key), and Your Turn 2 IS the handout's question 1, drawn in class.
# A story's four graphs are the qualitative kind (named axes, no numbers, no grid); fig_a is the right one alone.
# Checks: each piece's direction is the sign of its rate of change, computed from the corner points the figure draws
# (signs / steeper below); each time is the durations added.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction as Fr
import figs12 as figs          # the unit's figure module (u12/figs12.py)
S = figs.slide

LETTERS = list("ABCD")         # a four-graph choice: its options are the letters, in the figure's order (not shuffled)


def _rate(p, q):
    return "F(" + str(q[1] - p[1]) + ", " + str(q[0] - p[0]) + ")"


def signs(corners, want):
    """Each piece of the path rises (1), is level (0) or falls (−1), in order: the sign of its rate of change."""
    rates = [_rate(p, q) for p, q in zip(corners, corners[1:])]
    return ("true", "[sp.sign(r) for r in [" + ", ".join(rates) + "]] == " + str(want))


def not_signs(corners, want):
    rates = [_rate(p, q) for p, q in zip(corners, corners[1:])]
    return ("true", "[sp.sign(r) for r in [" + ", ".join(rates) + "]] != " + str(want))


def steeper(a, b):
    """Piece a (two corners) is steeper than piece b: its rate of change is larger in size."""
    return ("true", "abs(" + _rate(*a) + ") > abs(" + _rate(*b) + ")")


def twice(a, b):
    """Piece a is at least twice as steep as piece b: the difference is plain at print size."""
    return ("true", "abs(" + _rate(*a) + ") >= 2*abs(" + _rate(*b) + ")")


def ends(corners, y):
    return ("eq", str(corners[-1][1]), str(y))


def PATH(c):
    """A path with every corner's coordinates printed, except a corner on the x-axis, which the axis numbers name
    (its label would sit on the axis)."""
    return figs.path(c, names=[("" if y == 0 else None) for x, y in c])


def LOW(p, yname=None):
    """A wide, short plane for a slide with words over it: the x-axis's name stands at the right end of the axis, as
    "x" does, instead of on a row of its own under the numbers; with `yname` (the name broken in two), the y-axis's
    name stands at the left of its numbers, half-way up, instead of on a row over the plane. The plane takes the
    height of the rows it gives up."""
    p = dict(p, shapes=[dict(sh) for sh in p["shapes"]])
    segs = [sh for sh in p["shapes"] if sh.get("t") == "seg" and sh.get("color") == figs.GRID]     # the grid's lines
    x0 = min(min(q["a"][0], q["b"][0]) for q in segs)
    x1 = max(max(q["a"][0], q["b"][0]) for q in segs)
    y0 = min(min(q["a"][1], q["b"][1]) for q in segs)
    y1 = max(max(q["a"][1], q["b"][1]) for q in segs)
    texts = [sh for sh in p["shapes"] if sh.get("t") == "text"]
    xn = [sh for sh in texts if sh.get("va") == "top" and sh.get("off") == (0, -1.75)]
    yn = [sh for sh in texts if sh.get("va") == "bottom" and sh.get("ha") == "left" and sh.get("off") == (-1.2, 0.45)]
    if len(xn) != 1 or (yname and len(yn) != 1):
        raise ValueError("LOW: the axis names are not where figs12 sets them")
    xn[0].update(xy=(x1, 0), ha="left", va="center", off=(0.35, 0))
    if yname:
        nums = [sh for sh in texts if sh.get("ha") == "right" and sh.get("off") == (-0.35, 0)]
        w = max(figs._width(sh["s"]) for sh in nums)
        yn[0].update(s=yname, xy=(x0, (y0 + y1) / 2), ha="right", va="center", off=(-(0.35 + w + 0.6), 0))
    return p


# ---- story graphs: named axes, no numbers, no grid
def SK(corners, xname="time", yname="distance\nfrom home", xr=(0, 10), yr=(0, 8)):
    """One story graph, sized for an answer slide or a worked slide."""
    return figs.sketch(corners, xname=xname, yname=yname.replace("\n", " "), xr=xr, yr=yr, inches=4.2, pt=18)


def ROW4(cs, yname="distance\nfrom home", xr=(0, 10), yr=(0, 8), slide=True, aspect=None, pt=18):
    W = dict(xr=xr, yr=yr, grid=False, numbers=False, xname="time", yname=yname)
    if aspect:
        W["aspect"] = aspect
    g = figs.graphs4(W, [dict(paths=[figs.path(c, dots=False)]) for c in cs],
                     **(dict(pt=pt) if slide else dict(pt=9.5, inches=6.4, each=1.4)))
    return S(g, inches=14.0, pt=pt, reserve=0.75) if slide else g


def ALONE(corners, letter, yname="distance\nfrom home", xr=(0, 10), yr=(0, 8), reserve=0.9):
    return S(figs.row([SK(corners, yname=yname, xr=xr, yr=yr)], titles=[letter], inches=4.2, pt=18),
             inches=4.2, pt=18, reserve=reserve)


# ---- the notes
TUB = [(0, 2), (3, 14), (5, 14), (12, 0)]
NOTES2 = S(figs.plane((0, 12), (0, 16), ys=2, xname="minutes", yname="gallons",
                      paths=[figs.path(TUB, names=[("(0, 2)", "r"), ("(3, 14)", "u"), ("(5, 14)", "ur"), ""])], inches=4.2, pt=18), inches=4.2, pt=18, reserve=1.3)
NOTES3 = S(figs.plane((0, 8), (0, 8), xname="minutes", yname="gallons",
                      paths=[figs.path([(0, 0), (2, 6)], names=["", None]), figs.path([(0, 0), (6, 6)], names=["", None])],
                      inches=4.0, pt=18), inches=4.0, pt=18, reserve=1.7)

# ---- Example 1 (Lena, home faster) and its Your Turn (Omar, home more slowly)
LENA = [[(0, 0), (2, 6), (5, 6), (10, 0)],      # A: home slower
        [(0, 0), (3, 4), (6, 4), (9, 8)],       # B: home drawn as more distance
        [(0, 0), (4, 6), (7, 6), (9, 0)],       # C: the key — home steeper
        [(0, 0), (3, 6), (6, 0), (9, 0)]]       # D: the order changed
OMAR = [[(0, 0), (2, 5), (5, 5), (8, 8)],       # A: home drawn as more distance
        [(0, 0), (2, 6), (4, 6), (10, 0)],      # B: the key — home less steep
        [(0, 0), (4, 6), (8, 6), (10, 0)],      # C: home faster
        [(0, 0), (3, 6), (7, 0), (10, 0)]]      # D: the order changed
EX1 = ROW4(LENA)
EX1W = S(SK(LENA[2]), inches=4.2, pt=18, reserve=0.9)
YT1 = ROW4(OMAR)
YT1A = ALONE(OMAR[1], "B", reserve=1.1)

# ---- Example 2 (the pool) and Your Turn 2 = the handout's question 1 (the hot plate)
POOL = [(0, 4), (2, 1), (5, 1), (9, 5)]
POOLW = dict(xname="hours", yname="depth (feet)")
EX2 = S(figs.plane((0, 10), (0, 6), **POOLW, inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.9)
EX2W = S(figs.plane((0, 10), (0, 6), **POOLW, paths=[figs.path(POOL, names=[None, None, ("(5, 1)", "r"), None])], inches=4.2, pt=18),
         inches=4.2, pt=18, reserve=0.9)
PLATE = [(0, 20), (4, 100), (10, 100), (15, 40)]
PLATEW = dict(xs=1, ys=10, xstep=2, xname="minutes", yname="temperature (°C)")
PLATES = dict(PLATEW, xstep=4, ystep=4)    # on a slide, every fourth minute numbered: at 18 pt, 10 12 14 16 run together
IS1_G, IS1_K = figs.pair((0, 16), (0, 120), paths=[figs.path(PLATE, label=True)], **PLATEW, inches=5.4)
YT2 = S(LOW(figs.plane((0, 16), (0, 120), **PLATES, aspect=0.7, inches=5.6, pt=18), "temperature\n(°C)"), inches=5.6, pt=18, reserve=0.9)
YT2A = S(LOW(figs.plane((0, 16), (0, 120), **PLATES, aspect=0.8,
                        paths=[figs.path(PLATE, names=[("(0, 20)", "r"), ("(4, 100)", "u"), ("(10, 100)", "ur"), ("(15, 40)", "r")])], inches=5.2, pt=18), "temperature\n(°C)"),
         inches=5.2, pt=18, reserve=0.9)

# ---- the boards
KETTLE = [[(0, 2), (5, 2), (10, 7)],            # A: the order changed
          [(0, 2), (5, 7), (10, 2)],            # B: "stays" drawn as cooling
          [(0, 2), (10, 7)],                    # C: the level part left out
          [(0, 2), (5, 7), (10, 7)]]            # D: the key
C5 = ROW4(KETTLE, yname="temperature", aspect=0.9, pt=20)
C5A = ALONE(KETTLE[3], "D", yname="temperature", reserve=1.4)
PHONE = [(0, 50), (4, 50), (6, 0)]
P6 = figs.plane((0, 8), (0, 70), ys=10, xname="hours", yname="charge (percent)",
                paths=[figs.path(PHONE, names=[("(0, 50)", "ur"), ("(4, 50)", "ur"), None])], inches=4.2, pt=18)
PLANT = [(0, 3), (5, 13), (9, 13)]
P8 = figs.plane((0, 10), (0, 14), ys=1, ystep=4, aspect=0.45, xname="weeks", yname="height (cm)",
                paths=[figs.path(PLANT, names=[("(0, 3)", "r"), ("(5, 13)", "dr"), ("(9, 13)", "r")])],
                inches=4.2, pt=18)

# ---- the Independent Set: three empty grids, each with its key (figs.pair)
CANDLE = [(0, 10), (4, 6), (7, 6), (11, 2)]
IS2_G, IS2_K = figs.pair((0, 12), (0, 12), paths=[PATH(CANDLE)], xname="hours", yname="height (inches)",
                         inches=3.8)
PITCHER = [(0, 0), (4, 2), (7, 8), (10, 8)]
IS3_G, IS3_K = figs.pair((0, 12), (0, 10), paths=[PATH(PITCHER)], xname="seconds", yname="ounces of water",
                         inches=3.8)
SKATE = [[(0, 0), (3, 6), (6, 6), (9, 3)],      # A: does not slow to a stop
         [(0, 0), (3, 4), (6, 4), (9, 8)],      # B: slowing down drawn as rising
         [(0, 0), (3, 6), (6, 6), (9, 0)],      # C: the key — speeds up, constant, slows to a stop
         [(0, 0), (3, 6), (6, 0), (9, 0)]]      # D: the order changed
IS4 = ROW4(SKATE, yname="speed", slide=False)
SNOWMAN = [(0, 60), (3, 60), (7, 20), (10, 20)]
IS6 = figs.plane((0, 10), (0, 70), ys=10, xname="days", yname="height (inches)", paths=[PATH(SNOWMAN)],
                 inches=3.6)

# ---- the banks' figures
TEA = [(0, 80), (6, 50), (8, 80), (12, 60)]
QB6_G, QB6_K = figs.pair((0, 14), (0, 100), ys=10, xname="minutes", yname="temperature (°C)",
                         paths=[PATH(TEA)], inches=4.6)
COASTER = [(0, 0), (30, 60), (40, 60), (45, 0)]
QB7_G, QB7_K = figs.pair((0, 50), (0, 70), xs=5, ys=10, xname="seconds", yname="height (meters)",
                         paths=[PATH(COASTER)], inches=3.4)
CANDLE4 = [[(0, 8), (2, 4), (5, 4), (10, 0)],   # A: falls slower the second time
           [(0, 8), (3, 5), (6, 5), (8, 0)],    # B: the key — falls, level, falls faster
           [(0, 8), (3, 5), (6, 5), (9, 8)],    # C: lit again drawn as growing
           [(0, 8), (3, 8), (6, 6), (8, 0)]]    # D: the order changed
QB8 = ROW4(CANDLE4, yname="height", slide=False)
SKATE_G = [(0, 0), (4, 12), (10, 12)]
QB9 = figs.plane((0, 12), (0, 14), ys=2, xname="seconds", yname="speed (mph)", paths=[PATH(SKATE_G)],
                 inches=3.8)
SNOW2 = [(0, 0), (2, 6), (5, 6), (9, 2)]
QB10 = figs.plane((0, 10), (0, 8), xname="hours", yname="height (feet)", paths=[PATH(SNOW2)], inches=3.4)
FERRY = [(0, 0), (10, 4), (16, 4), (26, 0)]
QB11 = figs.plane((0, 28), (0, 5), xs=2, xname="minutes", yname="miles from the dock", paths=[PATH(FERRY)],
                  inches=4.4)

TEA2 = [(0, 90), (5, 60), (7, 90), (13, 70)]
QA6_G, QA6_K = figs.pair((0, 14), (0, 100), ys=10, xname="minutes", yname="temperature (°C)",
                         paths=[PATH(TEA2)], inches=4.6)
COASTER2 = [(0, 0), (20, 40), (35, 40), (40, 0)]
QA7_G, QA7_K = figs.pair((0, 45), (0, 50), xs=5, ys=10, xname="seconds", yname="height (meters)",
                         paths=[PATH(COASTER2)], inches=3.4)
CANDLE4B = [[(0, 8), (1, 5), (4, 5), (10, 0)],  # A: the second burning drawn less steep
            [(0, 8), (2, 6), (5, 6), (9, 8)],   # B: lit again drawn as growing
            [(0, 8), (3, 8), (5, 6), (7, 0)],   # C: the order changed
            [(0, 8), (4, 6), (7, 6), (9, 0)]]   # D: the key — falls, level, falls faster
QA8 = ROW4(CANDLE4B, yname="height", slide=False)
SKATE_G2 = [(0, 0), (3, 9), (11, 9)]
QA9 = figs.plane((0, 12), (0, 11), ys=1, ystep=2, xname="seconds", yname="speed (mph)", paths=[PATH(SKATE_G2)],
                 inches=3.8)
SNOW3 = [(0, 0), (3, 6), (7, 6), (10, 3)]
QA10 = figs.plane((0, 10), (0, 8), xname="hours", yname="height (feet)", paths=[PATH(SNOW3)], inches=3.4)
FERRY2 = [(0, 0), (8, 3), (18, 3), (24, 0)]
QA11 = figs.plane((0, 26), (0, 4), xs=2, xname="minutes", yname="miles from the dock", paths=[PATH(FERRY2)],
                  inches=4.4)


L = dict(
    code="12.06", unit=12, lesson_no=6,
    title="Sketching Graphs from Descriptions",
    unit_title="Relations and Functions",
    benchmark="MA.8.F.1.3",
    benchmark_text="Analyze a real-world written description or graphical representation of a functional relationship between two quantities and identify where the function is increasing, decreasing or constant.",
    target="I can sketch the graph of a function from a written description, and choose the graph that matches a story.",
    essential="How does each part of a story become one piece of its graph?",
    building_on="Lessons 12.04–05 named the intervals where a graph is increasing, decreasing or constant, read from left to right and named by their x-values. Lesson 10.06 graphed a linear relationship from a written description.",
    working_toward="Lesson 12.07 moves between a function's equation, its table and its graph. The unit test asks for a graph from a story and the story of a graph.",
    vocab=[],
    vocab_slide=False,
    ixl=["Identify graphs: word problems — HWC"],
    closure="Whiteboard question 9 is answered in writing and serves as the exit ticket. A complete answer says that the graph has three pieces: it rises while you walk to the board, it is level while you write, and it falls back to a distance of 0 when you reach your desk, so it ends on the x-axis.",

    mtr=[("MTR.2.1", "Students move between a written description and its graph in both directions: they sketch a graph from a story and they write the story a graph tells."),
         ("MTR.4.1", "On whiteboard questions 5 and 6, a divided class has one minute to convince a neighbor and then votes again."),
         ("MTR.7.1", "Students model real situations, such as a bathtub, a pool and a hot plate, with graphs of straight pieces.")],
    hoq=[("Why does the time always go on the x-axis?", "DOK 1"),
         ("The car holds its speed for 30 seconds. Why does that part end at 40 seconds and not at 30?", "DOK 2"),
         ("Two pieces rise the same amount. How can you tell from the graph which one changed faster?", "DOK 2"),
         ("Lena walks home faster than she came. Which piece of her graph must be steeper, and why?", "DOK 3")],
    differentiation=[
        ("ESE / 504", "Students receive a copy of Notes I, the words for increasing, constant and decreasing, and they underline each part of a story and number it before they draw its piece."),
        ("ELL", "The words rises, stays, falls, fills, drains and hovers are posted with a small picture of each piece, and the teacher points to the picture while reading each story aloud."),
        ("Enrichment", "Students who finish early write their own three-part story with numbers, trade it with a neighbor, and each draws the other's graph and names its corner points.")],

    warmup=[
        dict(stem="A graph rises from (0, 2) to (5, 9) and is horizontal from (5, 9) to (8, 9). Over which interval is it constant?",
             answer="From x = 5 to x = 8",
             check=("many", signs([(0, 2), (5, 9), (8, 9)], [1, 0]))),
        dict(stem="A table has the x-values 1, 2, 2, 3 and the y-values 5, 6, 7, 8. Is the relation a function?",
             answer="No: 2 is paired with 6 and 7.",
             check=("true", "sp.FiniteSet(*[pv for iv, pv in [(1, 5), (2, 6), (2, 7), (3, 8)] if iv == 2]) == sp.FiniteSet(6, 7)")),
        dict(stem="A tank holds 8 gallons and gains 3 gallons every minute. How many gallons does it hold after 4 minutes?",
             answer="20 gallons",
             check=("eq", "8 + 3*4", "20")),
        dict(stem="A line starts at (0, 20) and falls 4 units for every 1 unit to the right. What is y when x is 3?",
             answer="8",
             check=("eq", "20 - 4*3", "8")),
    ],

    notes=[
        dict(numeral="I", head="What the words look like", min=3,
             items=[("Increasing", "rises, fills, grows, heats"),
                    ("Constant", "stays, waits, holds, hovers"),
                    ("Decreasing", "falls, drains, cools, returns")],
             items2=["At a constant rate is a straight piece.", "Read the graph from left to right."],
             letters=False),
        dict(numeral="II", head="One piece for each part of the story", min=4,
             fig=NOTES2,
             text=["A bathtub holds 2 gallons of water. It fills at a constant rate for 3 minutes until it holds 14 gallons, is left for 2 minutes, and then drains at a constant rate and is empty 7 minutes later."],
             items2=["Time, the input, on the x-axis. Mark the start, then where each piece ends."],
             letters=False),
        dict(numeral="III", head="Durations add, and steeper means faster", min=3,
             fig=NOTES3,
             items2=["Durations add.  “For 3 minutes,” then “for 2 minutes,” ends at minute 5.",
                     "The 2-minute piece is steeper. Steeper means faster."],
             letters=False),
    ],

    examples=[
        dict(title="Example 1", min_q=2,
             prompt=["Lena walks to a store at a constant rate, shops, and then walks home faster than she came."],
             fig=EX1, ask="Which graph shows Lena's distance from home versus time?",
             worked=[dict(min=2,
                          rows=[("\\text{to the store: rises}", "her distance from home grows"),
                                ("\\text{shops: level}", "her distance stays the same"),
                                ("\\text{home faster: falls, steeper}", "steeper means faster"),
                                ("\\text{home: ends at } 0", "A falls less steeply; B, D in the wrong order")],
                          fig=EX1W, answer="C")],
             check=("many", signs(LENA[2], [1, 0, -1]), ends(LENA[2], 0), steeper(LENA[2][2:4], LENA[2][0:2]),
                    signs(LENA[0], [1, 0, -1]), steeper(LENA[0][0:2], LENA[0][2:4]),
                    not_signs(LENA[1], [1, 0, -1]), not_signs(LENA[3], [1, 0, -1])),
             your_turn=dict(min=2,
                            prompt=["Omar rides his bike to a park at a constant rate, plays, and then rides home more slowly than he came."],
                            ask="Which graph shows Omar's distance from home versus time?",
                            fig=YT1, fig_a=YT1A,
                            steps=["rises, level, then a less steep fall to 0"],
                            answer="B"),
             yt_check=("many", signs(OMAR[1], [1, 0, -1]), ends(OMAR[1], 0), steeper(OMAR[1][0:2], OMAR[1][2:4]),
                       signs(OMAR[2], [1, 0, -1]), steeper(OMAR[2][2:4], OMAR[2][0:2]),
                       not_signs(OMAR[0], [1, 0, -1]), not_signs(OMAR[3], [1, 0, -1]))),
        dict(title="Example 2", min_q=1,
             prompt=["A pool has 4 feet of water. It drains at a constant rate for 2 hours until it has 1 foot, stays at 1 foot for 3 hours while it is cleaned, and then fills at a constant rate and reaches 5 feet 4 hours later."],
             fig=EX2, ask="Name the corner points of its graph.",
             worked=[dict(min=2,
                          rows=[("(0, 4)", "the start"),
                                ("(2, 1)", "drains for 2 hours"),
                                ("2 + 3 = 5:\\quad (5, 1)", "stays for 3 hours: durations add"),
                                ("5 + 4 = 9:\\quad (9, 5)", "fills for 4 more hours")],
                          fig=EX2W, answer="(0, 4), (2, 1), (5, 1) and (9, 5)")],
             check=("many", ("eq", "2 + 3", "5"), ("eq", "5 + 4", "9"), signs(POOL, [-1, 0, 1])),
             # standing decision 10: this Your Turn IS the Independent Set's question 1 — hand the set out now; every
             # student draws question 1 on its grid while the teacher circulates.
             your_turn=dict(min=5,
                            prompt=["Handout, question 1: a hot plate at 20°C heats to 100°C in 4 minutes, stays at 100°C for 6 minutes, then cools to 40°C in 5 minutes."],
                            ask="Graph its temperature versus time. Each change is at a constant rate.",
                            fig=YT2, fig_a=YT2A,
                            steps=["start $(0, 20)$;   heats to $(4, 100)$",
                                   "$4 + 6 = 10$;   $10 + 5 = 15$"],
                            answer="(0, 20), (4, 100), (10, 100), (15, 40)"),
             yt_check=("many", ("eq", "4 + 6", "10"), ("eq", "10 + 5", "15"), signs(PLATE, [1, 0, -1]))),
    ],

    # The round: two times from one story, the durations added (1, 2); the endpoints of a one-piece story (3); where a
    # two-piece story ends (4); a vote on four graphs of a story (5) and on four stories of a graph (6); the bus, its
    # 40 passengers the extra number (7); backwards, a graph's story completed (8); a graph described in writing (9).
    whiteboard=[
        dict(text=["A car speeds up for 10 seconds, holds a constant speed for",
                   "30 seconds, and then slows down for 5 seconds until it stops.",
                   "**At what time does the car start to slow down?"],
             steps=["speeds up:   from 0 to 10 seconds", "constant speed for 30 seconds:   $10 + 30 = 40$"],
             answer="At 40 seconds",
             check=("eq", "10 + 30", "40"),
             wrong="30 seconds — the length of the middle part read as a time [Notes III: durations add]; 10 seconds — where the constant speed starts, not where it ends [Notes II: mark where each piece ends]"),
        # repeat_ok: the plan's own pair — the same story, one thing changed (the question)
        dict(repeat_ok=True,
             text=["A car speeds up for 10 seconds, holds a constant speed for",
                   "30 seconds, and then slows down for 5 seconds until it stops.",
                   "**At what time does the car stop?"],
             steps=["slows down for 5 seconds:   $10 + 30 + 5 = 45$"],
             answer="At 45 seconds",
             check=("eq", "10 + 30 + 5", "45"),
             wrong="5 seconds — the length of the last part read as a time [Notes III: durations add]; 40 seconds — where the slowing starts [Notes II: mark where each piece ends]"),
        # repeat_ok: the plan's own numbers; 12 and 6 match Notes II's bathtub (14 gallons at 3 minutes, empty at 12)
        # only as a coincidence of values — a one-piece falling story is asked nowhere above.
        dict(repeat_ok=True, text=["A block of ice weighs 12 pounds. It melts at a constant rate",
                   "and is gone 6 hours later.",
                   "**Name the two endpoints of the graph of its weight versus time."],
             steps=["start:   $(0, 12)$", "gone after 6 hours:   $(6, 0)$"],
             answer="(0, 12) and (6, 0)",
             check=("many", ("eq", "12 - F(12, 6)*6", "0"), signs([(0, 12), (6, 0)], [-1])),
             wrong="(12, 0) and (0, 6) — the coordinates swapped, the time put on the y-axis [Notes II: time, the input, on the x-axis]; (0, 12) and (6, 12) — melting drawn as a level piece [Notes I: falls — decreasing]"),
        dict(text=["A helicopter rises from the ground at a constant rate to 600 feet",
                   "in 3 minutes, and then hovers for 4 minutes.",
                   "**Name the point where its graph ends."],
             steps=["rises:   from $(0, 0)$ to $(3, 600)$", "hovers for 4 minutes:   $3 + 4 = 7$,  so  $(7, 600)$"],
             answer="(7, 600)",
             check=("many", ("eq", "3 + 4", "7"), signs([(0, 0), (3, 600), (7, 600)], [1, 0])),
             wrong="(4, 600) — the 4 minutes of hovering read as a time [Notes III: durations add]; (7, 0) — hovering drawn as a return to the ground [Notes I: hovers — constant]"),
        dict(kind="mc", text=["Water in a kettle heats at a constant rate, then stays at a boil.",
                              "**Which graph shows the water's temperature versus time?"],
             qtext="Water in a kettle heats at a constant rate, then stays at a boil. Four graphs of temperature versus time. Which graph shows the water's temperature versus time?",
             fig=C5, fig_a=C5A,
             steps=["heated:   rises", "boils, then stays:   level"],
             choices=LETTERS, correct=3, answer="D",
             errors={"A": "level, then rising: the order of the story changed [Notes II: one piece for each part of the story]",
                     "B": "rising, then falling: “stays” drawn as cooling [Notes I: stays — constant]",
                     "C": "one rising line: the level part left out [Notes II: one piece for each part of the story]"},
             check=("many", signs(KETTLE[3], [1, 0]), not_signs(KETTLE[0], [1, 0]), not_signs(KETTLE[1], [1, 0]),
                    signs(KETTLE[2], [1]), not_signs(KETTLE[2], [1, 0]))),
        dict(kind="mc", text=["**Which story matches the graph of a phone's charge?"],
             qtext="The graph shows a phone's charge, in percent, versus time, in hours, through (0, 50), (4, 50) and (6, 0). Which story matches the graph?",
             fig=S(P6, inches=4.2, pt=18, reserve=0.75), fig_a=S(P6, inches=4.2, pt=18, reserve=1.3),
             steps=["from 0 to 4 hours:   level at 50 percent", "from 4 to 6 hours:   falls to 0;   $6 - 4 = 2$"],
             choices=["At 4% for 50 hours, then falls", "At 50% for 4 hours, then 0% 2 hours later",
                      "Falls for 4 hours, then stays for 2 hours", "At 50% for 4 hours, then 0% 6 hours later"],
             correct=1, answer="B",
             errors={"A": "the two axes read the wrong way around [Notes II: time, the input, on the x-axis]", "C": "the order of the pieces changed [Notes I: read the graph from left to right]", "D": "the 6 at the graph's end read as a length of time [Notes III: durations add]"},
             check=("many", signs(PHONE, [0, -1]), ("eq", "6 - 4", "2"), ("true", "6 - 4 != 6"), ends(PHONE, 0))),
        dict(text=["A bus with 40 passengers travels at a constant speed",
                   "for 15 minutes, stops for 2 minutes, and then travels",
                   "at the same speed for 10 more minutes.",
                   "**How many minutes after the start does the graph of its distance versus time end?"],
             unneeded="40",
             steps=["$15 + 2 + 10 = 27$"],
             answer="27 minutes",
             check=("eq", "15 + 2 + 10", "27"),
             wrong="67 — the 40 passengers added in [an extra number, included on purpose]; 25 — the stop left out [Notes III: durations add]"),
        dict(text=["The plant is $□$ cm tall. It grows at a constant rate for $□$ weeks",
                   "to 13 cm, and then stays that height for $□$ weeks.",
                   "**Complete the story of the plant's height."],
             qtext="The graph shows a plant's height, in centimeters, versus time, in weeks, through (0, 3), (5, 13) and (9, 13). Complete the story with the three missing numbers: how tall the plant is at the start, for how many weeks it grows at a constant rate until it is 13 centimeters tall, and for how many weeks it then stays the same height.",
             fig=S(LOW(P8, "height\n(cm)"), inches=4.7, pt=18, reserve=0.75), fig_a=S(LOW(P8, "height\n(cm)"), inches=4.35, pt=18, reserve=0.95),
             steps=["grows $5 - 0 = 5$ weeks", "level $9 - 5 = 4$ weeks"],
             answer="3; 5; 4",
             check=("many", ("eq", str(PLANT[0][1]), "3"), ("eq", "5 - 0", "5"), ("eq", "9 - 5", "4"), signs(PLANT, [1, 0])),
             wrong="9 weeks for the level part — the time where the graph ends read as a length of time [Notes III: durations add]; 13 for the start — the height after growing [Notes II: mark the start]"),
        dict(kind="written",
             text=["You walk from your desk to the board, stop to write, and walk",
                   "back to your desk.",
                   "**Write a description of the graph of your distance from your",
                   "**desk versus time: how many pieces it has, what each piece",
                   "**does, and where it ends."],
             qtext="You walk from your desk to the board, stop to write, and walk back to your desk. Write a description of the graph of your distance from your desk versus time: how many pieces it has, what each piece does, and where it ends.",
             steps=["to the board, rises;   writing, level", "back to your desk:   falls to 0"],
             answer="Three pieces: rises, level, falls to 0.",
             ack="a description in words: three pieces, rising, level and falling to 0",
             wrong="'it ends back where it started, at the y-axis' — walking back drawn as going back in time [Notes II: time, the input, on the x-axis]; 'two pieces' — the stop to write left out [Notes II: one piece for each part of the story]"),
    ],

    # The six: question 1 IS Your Turn 2, drawn in class (decision 10); a story that starts by decreasing, to graph (2);
    # the pitcher, two rising pieces at different rates (3); which of four graphs (4); Rosa's bucket, the time each part
    # ends (5); the break — a graph, write its story (6). Questions 1–3 print empty grids; the key draws each graph.
    independent=[
        # repeat_ok: standing decision 10 — this question IS Your Turn 2, drawn in class with the teacher circulating.
        dict(repeat_ok=True,
             stem="A hot plate at 20°C heats at a constant rate for 4 minutes to 100°C, stays at 100°C for 6 minutes, and then cools at a constant rate to 40°C in 5 minutes. Graph its temperature versus time.",
             fig=IS1_G, fig_key=IS1_K,
             answer="Straight pieces through (0, 20), (4, 100), (10, 100) and (15, 40)",
             why="It starts at (0, 20). Heating ends at (4, 100). Durations add: 4 + 6 = 10 gives (10, 100), and 10 + 5 = 15 gives (15, 40).",
             check=("many", ("eq", "4 + 6", "10"), ("eq", "10 + 5", "15"), signs(PLATE, [1, 0, -1])), space=0.2),
        dict(stem="A candle is 10 inches tall. It burns at a constant rate to 6 inches in 4 hours, is blown out for 3 hours, and then burns at the same rate to 2 inches. Graph its height versus time.",
             fig=IS2_G, fig_key=IS2_K,
             answer="Straight pieces through (0, 10), (4, 6), (7, 6) and (11, 2)",
             why="It burns 1 inch every hour. It starts at (0, 10) and burns to (4, 6). Blown out: 4 + 3 = 7 gives (7, 6). It burns 4 more inches at 1 inch every hour, so 7 + 4 = 11 gives (11, 2).",
             check=("many", ("eq", "F(6 - 10, 4)", "-1"), ("eq", "4 + 3", "7"), ("eq", "7 + (6 - 2)/1", "11"),
                    ("eq", _rate(CANDLE[2], CANDLE[3]), _rate(CANDLE[0], CANDLE[1])), signs(CANDLE, [-1, 0, -1])),
             space=0.2),
        dict(stem="An empty pitcher fills at a constant rate to 2 ounces in 4 seconds, then faster, at a constant rate, to 8 ounces in 3 seconds, and is full for 3 seconds. Graph the ounces of water versus time.",
             fig=IS3_G, fig_key=IS3_K,
             answer="Straight pieces through (0, 0), (4, 2), (7, 8) and (10, 8)",
             why="It starts empty at (0, 0) and reaches (4, 2). Durations add: 4 + 3 = 7 gives (7, 8), and 7 + 3 = 10 gives (10, 8). The second piece is steeper: it fills faster.",
             check=("many", ("eq", "4 + 3", "7"), ("eq", "7 + 3", "10"), signs(PITCHER, [1, 1, 0]),
                    steeper(PITCHER[1:3], PITCHER[0:2])), space=0.2),
        dict(stem="A skateboarder speeds up at a constant rate, rides at a constant speed, and then slows at a constant rate to a stop. Which graph shows her speed versus time?",
             fig=IS4,
             choices=LETTERS, correct=2, answer="C",
             why="Speeds up: rises. Constant speed: level. Slows down until she stops: falls to a speed of 0.",
             errors={"B": "rising, level, rising: slowing down drawn as more speed [Notes I: falls — decreasing]",
                     "A": "the last piece ends above 0: “until she stops” not read [Notes II: mark where each piece ends]",
                     "D": "rising, falling, level: the order of the story changed [Notes II: one piece for each part of the story]"},
             check=("many", signs(SKATE[2], [1, 0, -1]), ends(SKATE[2], 0), not_signs(SKATE[1], [1, 0, -1]),
                    ("true", str(SKATE[0][-1][1]) + " != 0"), not_signs(SKATE[3], [1, 0, -1]))),
        # repeat_ok: the plan's own numbers; 1, 2, 5, 7 and 8 match the warm-up's table and Notes III's durations only as
        # a coincidence of values — the times three parts of a story end are asked nowhere above.
        dict(repeat_ok=True, stem="Rosa fills a bucket for 2 minutes, carries it for 5 minutes and pours it out in 1 minute. At what time does each part end?",
             answer="At 2 minutes, at 7 minutes and at 8 minutes",
             why="Durations add: filling ends at 2, carrying at 2 + 5 = 7, and pouring at 7 + 1 = 8.",
             check=("many", ("eq", "2", "2"), ("eq", "2 + 5", "7"), ("eq", "2 + 5 + 1", "8")), space=0.5),
        dict(stem="The graph shows a snowman's height versus time. Write a story that the graph could tell.",
             fig=IS6,
             answer="A snowman is 60 inches tall and stays that height for 3 days. Then it melts at a constant rate to 20 inches in 4 days, and it stays 20 inches tall for 3 days.",
             why="Level from 0 to 3 days at 60 inches; falling from 3 to 7 days, 7 − 3 = 4 days, to 20 inches; level from 7 to 10 days, 10 − 7 = 3 days.",
             check=("many", signs(SNOWMAN, [0, -1, 0]), ("eq", "7 - 3", "4"), ("eq", "10 - 7", "3")), lines=2),
    ],

    # Bank: times and points from a story (1–4), steeper means faster (5), two stories to graph on empty grids (6–7),
    # which of four graphs (8), which story matches a graph (9), a graph read for a duration (10), a graph's story
    # written (11), and a select-all of the parts drawn as a level piece (12). The additional bank mirrors it.
    bank=[
        dict(heading="Use the story."),
        dict(stem="A ferry travels at a constant speed for 25 minutes, waits at an island for 15 minutes, and then travels for 20 more minutes. How many minutes after it starts does the ferry leave the island?",
             answer="40 minutes", why="Durations add: 25 + 15 = 40.",
             check=("eq", "25 + 15", "40"), space=0.5),
        dict(stem="A skateboarder starts at the top of a ramp 8 feet high and rolls down at a constant rate to the bottom in 2 seconds. Name the two endpoints of the graph of her height versus time.",
             answer="(0, 8) and (2, 0)", why="She starts 8 feet high at time 0 and is at height 0 after 2 seconds.",
             check=("many", ("eq", "8 - F(8, 2)*2", "0"), signs([(0, 8), (2, 0)], [-1])), space=0.5),
        dict(stem="A swimmer swims away from a dock at a constant rate for 6 minutes, rests for 2 minutes, and then swims back to the dock in 8 minutes. Name the point where the graph of her distance from the dock versus time ends.",
             answer="(16, 0)", why="Durations add: 6 + 2 + 8 = 16. Back at the dock, her distance is 0.",
             check=("eq", "6 + 2 + 8", "16"), space=0.5),
        dict(stem="A savings jar holds \\$12. Money is added at a constant rate for 5 weeks until it holds \\$42, and then nothing is added for 3 weeks. Name the corner points of the graph of the money in the jar versus time.",
             answer="(0, 12), (5, 42) and (8, 42)", why="It starts at (0, 12) and reaches (5, 42). Durations add: 5 + 3 = 8 gives (8, 42).",
             check=("many", ("eq", "5 + 3", "8"), signs([(0, 12), (5, 42), (8, 42)], [1, 0])), space=0.5),
        dict(stem="Two swimmers each swim 100 meters at a constant rate. Kai takes 50 seconds and Jo takes 80 seconds. On one graph of distance versus time, whose piece is steeper?",
             answer="Kai's", why="Steeper means faster. Kai swims 100 meters in less time, 2 meters per second against 1.25 meters per second.",
             check=("many", ("eq", "F(100, 50)", "2"), ("eq", "F(100, 80)", "F(5, 4)"), steeper([(0, 0), (50, 100)], [(0, 0), (80, 100)])),
             space=0.5),
        dict(heading="Graph the story on the grid."),
        dict(stem="A cup of tea is at 80 degrees Celsius. It cools at a constant rate to 50 degrees in 6 minutes, is warmed at a constant rate to 80 degrees in 2 minutes, and then cools at a constant rate to 60 degrees in 4 minutes. Graph its temperature versus time.",
             fig=QB6_G, fig_key=QB6_K,
             answer="Straight pieces through (0, 80), (6, 50), (8, 80) and (12, 60)",
             why="It starts at (0, 80). Durations add: 6, then 6 + 2 = 8, then 8 + 4 = 12.",
             check=("many", ("eq", "6 + 2", "8"), ("eq", "8 + 4", "12"), signs(TEA, [-1, 1, -1])), space=0.2),
        dict(stem="A roller coaster car climbs from the ground at a constant rate for 30 seconds to a height of 60 meters, waits at the top for 10 seconds, and then drops at a constant rate to the ground in 5 seconds. Graph its height versus time.",
             fig=QB7_G, fig_key=QB7_K,
             answer="Straight pieces through (0, 0), (30, 60), (40, 60) and (45, 0)",
             why="Durations add: 30, then 30 + 10 = 40, then 40 + 5 = 45. The drop is the steepest piece: it is the fastest.",
             check=("many", ("eq", "30 + 10", "40"), ("eq", "40 + 5", "45"), signs(COASTER, [1, 0, -1]),
                    steeper(COASTER[2:4], COASTER[0:2])), space=0.2),
        dict(heading="Choose one."),
        dict(stem="A candle burns at a constant rate, is blown out for a while, and then is lit again and burns faster than before. Which graph shows its height versus time?",
             fig=QB8, choices=LETTERS, correct=1, answer="B",
             why="Burns: falls. Blown out: level. Burns faster: falls, and steeper.",
             errors={"A": "the second burning drawn less steep: faster read as slower [Notes III: steeper means faster]",
                     "C": "lit again drawn as growing [Notes I: falls — decreasing]",
                     "D": "level first: the order of the story changed [Notes II: one piece for each part of the story]"},
             check=("many", signs(CANDLE4[1], [-1, 0, -1]), steeper(CANDLE4[1][2:4], CANDLE4[1][0:2]),
                    steeper(CANDLE4[0][0:2], CANDLE4[0][2:4]), not_signs(CANDLE4[2], [-1, 0, -1]),
                    not_signs(CANDLE4[3], [-1, 0, -1]),
                    twice(CANDLE4[1][2:4], CANDLE4[1][0:2]), twice(CANDLE4[0][0:2], CANDLE4[0][2:4]),
                    twice(CANDLE4[3][2:4], CANDLE4[3][1:3]))),
        dict(stem="The graph shows a skateboarder's speed, in miles per hour, versus time, in seconds. Which story matches the graph?",
             fig=QB9,
             choices=["Her speed rises to 12 miles per hour in 4 seconds, then stays the same for 6 seconds.", "Her speed rises to 4 miles per hour in 12 seconds, then stays the same.", "Her speed stays at 12 miles per hour for 4 seconds, then rises for 6 seconds.", "Her speed rises to 12 miles per hour in 4 seconds, then stays the same for 10 seconds."],
             correct=0, answer="A",
             why="From 0 to 4 seconds the speed rises to 12; from 4 to 10 seconds it is level, 10 − 4 = 6 seconds.",
             errors={"B": "the two axes read the wrong way around [Notes II: time, the input, on the x-axis]", "C": "the order of the pieces changed [Notes I: read the graph from left to right]", "D": "the 10 at the graph's end read as a length of time [Notes III: durations add]"},
             check=("many", signs(SKATE_G, [1, 0]), ("eq", "10 - 4", "6"), ("true", "10 - 4 != 10"))),
        dict(heading="Use the graph."),
        dict(stem="The graph shows a snowman's height while it is built and while it melts. For how many hours does its height stay the same?",
             fig=QB10, answer="3 hours", why="It is level from 2 to 5 hours: 5 − 2 = 3.",
             check=("many", signs(SNOW2, [1, 0, -1]), ("eq", "5 - 2", "3")), space=0.5),
        dict(stem="The graph shows a ferry's distance from the dock versus time. Write a story that the graph could tell.",
             fig=QB11,
             answer="A ferry travels away from the dock at a constant rate to 4 miles in 10 minutes, waits for 6 minutes, and then returns to the dock at a constant rate in 10 minutes.",
             why="Rising from 0 to 10 minutes to 4 miles; level from 10 to 16 minutes, 16 − 10 = 6 minutes; falling to 0 from 16 to 26 minutes, 26 − 16 = 10 minutes.",
             check=("many", signs(FERRY, [1, 0, -1]), ("eq", "16 - 10", "6"), ("eq", "26 - 16", "10")), lines=3),
        dict(heading="Select all that apply."),
        dict(stem="A graph shows the money in a savings jar versus time. Select all the parts of the story that are drawn as a level piece.",
             choices=["\\$3 is taken out every day.", "The money stays at \\$30 for a month.", "\\$5 is added every week.", "\\$2 is added every day, faster than before.", "Nothing is added or taken out for 2 weeks."],
             correct=[1, 4], answer="B, E",
             why="A level piece is a constant amount: B and E. C and D rise; A falls.",
             errors={"A": "taking money out drawn as level [Notes I: falls — decreasing]", "C": "adding money drawn as level [Notes I: grows — increasing]", "D": "a faster change taken for no change [Notes III: steeper means faster]"},
             check=("many", ("eq", "F(0, 2)", "0"), ("eq", "F(30 - 30, 4)", "0"), ("true", "F(-3, 1) != 0"),
                    ("true", "F(5, 1) != 0"), ("true", "F(2, 1) != 0"))),
    ],

    additional=[
        dict(heading="Use the story."),
        dict(stem="A ferry travels at a constant speed for 35 minutes, waits at an island for 10 minutes, and then travels for 30 more minutes. How many minutes after it starts does the ferry leave the island?",
             answer="45 minutes", why="Durations add: 35 + 10 = 45.",
             check=("eq", "35 + 10", "45"), space=0.5),
        dict(stem="A skateboarder starts at the top of a ramp 6 feet high and rolls down at a constant rate to the bottom in 3 seconds. Name the two endpoints of the graph of her height versus time.",
             answer="(0, 6) and (3, 0)", why="She starts 6 feet high at time 0 and is at height 0 after 3 seconds.",
             check=("many", ("eq", "6 - F(6, 3)*3", "0"), signs([(0, 6), (3, 0)], [-1])), space=0.5),
        dict(stem="A swimmer swims away from a dock at a constant rate for 9 minutes, rests for 3 minutes, and then swims back to the dock in 11 minutes. Name the point where the graph of his distance from the dock versus time ends.",
             answer="(23, 0)", why="Durations add: 9 + 3 + 11 = 23. Back at the dock, his distance is 0.",
             check=("eq", "9 + 3 + 11", "23"), space=0.5),
        dict(stem="A savings jar holds \\$15. Money is added at a constant rate for 4 weeks until it holds \\$35, and then nothing is added for 6 weeks. Name the corner points of the graph of the money in the jar versus time.",
             answer="(0, 15), (4, 35) and (10, 35)", why="It starts at (0, 15) and reaches (4, 35). Durations add: 4 + 6 = 10 gives (10, 35).",
             check=("many", ("eq", "4 + 6", "10"), signs([(0, 15), (4, 35), (10, 35)], [1, 0])), space=0.5),
        dict(stem="Two swimmers each swim 200 meters at a constant rate. Ana takes 160 seconds and Ben takes 100 seconds. On one graph of distance versus time, whose piece is steeper?",
             answer="Ben's", why="Steeper means faster. Ben swims 200 meters in less time, 2 meters per second against 1.25 meters per second.",
             check=("many", ("eq", "F(200, 100)", "2"), ("eq", "F(200, 160)", "F(5, 4)"), steeper([(0, 0), (100, 200)], [(0, 0), (160, 200)])),
             space=0.5),
        dict(heading="Graph the story on the grid."),
        dict(stem="A cup of tea is at 90 degrees Celsius. It cools at a constant rate to 60 degrees in 5 minutes, is warmed at a constant rate to 90 degrees in 2 minutes, and then cools at a constant rate to 70 degrees in 6 minutes. Graph its temperature versus time.",
             fig=QA6_G, fig_key=QA6_K,
             answer="Straight pieces through (0, 90), (5, 60), (7, 90) and (13, 70)",
             why="It starts at (0, 90). Durations add: 5, then 5 + 2 = 7, then 7 + 6 = 13.",
             check=("many", ("eq", "5 + 2", "7"), ("eq", "7 + 6", "13"), signs(TEA2, [-1, 1, -1])), space=0.2),
        dict(stem="A roller coaster car climbs from the ground at a constant rate for 20 seconds to a height of 40 meters, waits at the top for 15 seconds, and then drops at a constant rate to the ground in 5 seconds. Graph its height versus time.",
             fig=QA7_G, fig_key=QA7_K,
             answer="Straight pieces through (0, 0), (20, 40), (35, 40) and (40, 0)",
             why="Durations add: 20, then 20 + 15 = 35, then 35 + 5 = 40. The drop is the steepest piece: it is the fastest.",
             check=("many", ("eq", "20 + 15", "35"), ("eq", "35 + 5", "40"), signs(COASTER2, [1, 0, -1]),
                    steeper(COASTER2[2:4], COASTER2[0:2])), space=0.2),
        dict(heading="Choose one."),
        dict(stem="A candle burns at a constant rate, is blown out for a while, and then is lit again and burns faster than before. Which graph shows its height versus time?",
             fig=QA8, choices=LETTERS, correct=3, answer="D",
             why="Burns: falls. Blown out: level. Burns faster: falls, and steeper.",
             errors={"A": "the second burning drawn less steep: faster read as slower [Notes III: steeper means faster]",
                     "B": "lit again drawn as growing [Notes I: falls — decreasing]",
                     "C": "level first: the order of the story changed [Notes II: one piece for each part of the story]"},
             check=("many", signs(CANDLE4B[3], [-1, 0, -1]), steeper(CANDLE4B[3][2:4], CANDLE4B[3][0:2]),
                    steeper(CANDLE4B[0][0:2], CANDLE4B[0][2:4]), not_signs(CANDLE4B[1], [-1, 0, -1]),
                    not_signs(CANDLE4B[2], [-1, 0, -1]),
                    twice(CANDLE4B[3][2:4], CANDLE4B[3][0:2]), twice(CANDLE4B[0][0:2], CANDLE4B[0][2:4]),
                    twice(CANDLE4B[1][0:2], CANDLE4B[1][2:4]), twice(CANDLE4B[2][2:4], CANDLE4B[2][1:3]))),
        dict(stem="The graph shows a skateboarder's speed, in miles per hour, versus time, in seconds. Which story matches the graph?",
             fig=QA9,
             choices=["Her speed rises to 3 miles per hour in 9 seconds, then stays the same.", "Her speed stays at 9 miles per hour for 3 seconds, then rises for 8 seconds.", "Her speed rises to 9 miles per hour in 3 seconds, then stays the same for 11 seconds.", "Her speed rises to 9 miles per hour in 3 seconds, then stays the same for 8 seconds."],
             correct=3, answer="D",
             why="From 0 to 3 seconds the speed rises to 9; from 3 to 11 seconds it is level, 11 − 3 = 8 seconds.",
             errors={"A": "the two axes read the wrong way around [Notes II: time, the input, on the x-axis]", "B": "the order of the pieces changed [Notes I: read the graph from left to right]", "C": "the 11 at the graph's end read as a length of time [Notes III: durations add]"},
             check=("many", signs(SKATE_G2, [1, 0]), ("eq", "11 - 3", "8"), ("true", "11 - 3 != 11"))),
        dict(heading="Use the graph."),
        dict(stem="The graph shows a snowman's height while it is built and while it melts. For how many hours does its height stay the same?",
             fig=QA10, answer="4 hours", why="It is level from 3 to 7 hours: 7 − 3 = 4.",
             check=("many", signs(SNOW3, [1, 0, -1]), ("eq", "7 - 3", "4")), space=0.5),
        dict(stem="The graph shows a ferry's distance from the dock versus time. Write a story that the graph could tell.",
             fig=QA11,
             answer="A ferry travels away from the dock at a constant rate to 3 miles in 8 minutes, waits for 10 minutes, and then returns to the dock at a constant rate in 6 minutes.",
             why="Rising from 0 to 8 minutes to 3 miles; level from 8 to 18 minutes, 18 − 8 = 10 minutes; falling to 0 from 18 to 24 minutes, 24 − 18 = 6 minutes.",
             check=("many", signs(FERRY2, [1, 0, -1]), ("eq", "18 - 8", "10"), ("eq", "24 - 18", "6")), lines=3),
        dict(heading="Select all that apply."),
        dict(stem="A graph shows the money in a savings jar versus time. Select all the parts of the story that are drawn as a level piece.",
             choices=["\\$6 is taken out every week.", "The money stays at \\$25 for 3 weeks.", "Nothing is added or taken out for 10 days.", "\\$1 is added every day, more slowly than before.", "\\$4 is added every week."],
             correct=[1, 2], answer="B, C",
             why="A level piece is a constant amount: B and C. D and E rise; A falls.",
             errors={"A": "taking money out drawn as level [Notes I: falls — decreasing]", "D": "a slower change taken for no change [Notes III: steeper means faster]", "E": "adding money drawn as level [Notes I: grows — increasing]"},
             check=("many", ("eq", "F(0, 10)", "0"), ("eq", "F(25 - 25, 3)", "0"), ("true", "F(-6, 1) != 0"),
                    ("true", "F(1, 1) != 0"), ("true", "F(4, 1) != 0"))),
    ],

    te=dict(
        must="Students analyze a real-world written description of a function of time and sketch its graph as straight pieces, and they choose the graph or write the description that matches, identifying where the function is increasing, decreasing or constant (MA.8.F.1.3 and its clarification on sketching a graph from a written description).",
        must_not="Every function is continuous, as the benchmark's boundary requires, and every graph is made of straight pieces with time on the x-axis. No question asks what kind of curve a graph is, and function notation is not used.",
        read_first=[
            "Built from the benchmark and the B1G-M first (the unit's Lesson Outlines, §12.06, standing decisions 8, 9 and 10). No new vocabulary: the words increasing, decreasing, constant and interval are from 12.04–05.",
            "The whiteboards choose, read and name points; nobody draws a graph on a whiteboard. Right after Example 2, hand out the Independent Set: Your Turn 2 is its question 1 (the hot plate), and every student draws it on the handout's grid while you circulate. The key draws each graph on the student's own grid.",
            "A story's four graphs have named axes, no numbers and no grid; the answer slide shows the right graph alone."],
        materials="Whiteboards and markers, rulers, and the Independent Set, one per student, handed out at Example 2's Your Turn so that question 1 is drawn in class.",
        variation="Whiteboard questions 1 and 2 ask two times from one story, one thing changed; 3 names the endpoints of a one-piece story; 4 names where a two-piece story ends. Questions 5 and 6 are votes, on four graphs of a story and on four stories of a graph. The pattern breaks at 7, which carries the bus's 40 passengers as the extra number; 8 runs backwards, from a graph to its story; 9 is written. The set: question 1 drawn in class, then a story that starts by decreasing, a pitcher with two rising pieces at different rates, a choice of four graphs, the time each part of a story ends, and a graph whose story is written.",
        audit=["Every piece's direction is checked by sympy as the sign of its rate of change, computed from the corner points the figure draws; every time is checked as the durations added; every \"faster\" is checked as the larger rate in size.",
               "Every graph with numbers is drawn by u12/figs12.py from its corner points, which it refuses off the grid."],
        changes=["Whiteboard question 9 asks students to write a description, the unit's verb, where the outline said \"describe\"."],
    ),
)
