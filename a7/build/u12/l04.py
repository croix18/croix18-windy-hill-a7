# A7 12.04+05 Describing Graphs: Increasing, Decreasing, Constant (MA.8.F.1.3) — Wed 3 Feb, a 43-minute day. Built
# from the unit's Lesson Outlines, §12.04+05, and standing decision 8: continuous functions of real-world quantities,
# read from left to right; an interval is named by its x-values with their unit, never by y-values and never past the
# graph's ends. Every graph is a path of straight pieces through marked corner points, or a smooth arc where the answer
# is only "increasing" or "decreasing". Checks re-derive each piece's kind from the sign of its slope between its
# corner points (and an arc's from the sign of its derivative), never from the keyed words.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction as Fr
import figs12 as figs
S = figs.slide

X = "sp.Symbol('u', real=True)"


def _n(v):
    f = Fr(str(v))
    return "F(%d,%d)" % (f.numerator, f.denominator)


def sl(p, q):
    """The slope of the piece from corner p to corner q."""
    return "(" + _n(q[1]) + " - " + _n(p[1]) + ")/(" + _n(q[0]) + " - " + _n(p[0]) + ")"


SIGN = {"inc": " > 0", "dec": " < 0", "con": " == 0"}


def _ix(c, a, b):
    xs = [p[0] for p in c]
    return xs.index(a), xs.index(b)


def over(c, a, b, kind):
    """On the path c, from x = a to x = b (both corner points), every piece has the slope sign of `kind`, and the
    pieces just outside (if any) do not: the whole interval, no more and no less."""
    i, j = _ix(c, a, b)
    out = [("true", "(" + sl(c[k], c[k + 1]) + ")" + SIGN[kind]) for k in range(i, j)]
    if i > 0:
        out.append(("true", "not ((" + sl(c[i - 1], c[i]) + ")" + SIGN[kind] + ")"))
    if j < len(c) - 1:
        out.append(("true", "not ((" + sl(c[j], c[j + 1]) + ")" + SIGN[kind] + ")"))
    return ("many",) + tuple(out)


def notover(c, a, b, kind):
    """On the path c, from x = a to x = b (corner points), the pieces' slope signs are not all those of `kind` — a
    wrong option."""
    i, j = _ix(c, a, b)
    want = {"inc": "1", "dec": "-1", "con": "0"}[kind]
    return ("true", "[" + ", ".join("sp.sign(" + sl(c[k], c[k + 1]) + ")" for k in range(i, j)) + "] != ["
            + ", ".join(want for k in range(i, j)) + "]")


def ends(c, a, b):
    """The graph's ends are x = a and x = b."""
    return ("many", ("eq", _n(c[0][0]), _n(a)), ("eq", _n(c[-1][0]), _n(b)))


def arc(a, h, k, lo, hi, up_to=None):
    """y = a(x − h)² + k for x from lo to hi: increasing from lo to h and decreasing from h to hi (a < 0), read from
    the sign of the derivative on the graph's own x-values."""
    e = "(" + _n(a) + ")*(" + X + " - " + _n(h) + ")**2 + " + _n(k)
    return ("many",
            ("true", "sp.solveset(sp.diff(" + e + ", " + X + ") > 0, " + X + ", sp.Interval(" + _n(lo) + ", " + _n(hi) + ")) == sp.Interval.Ropen(" + _n(lo) + ", " + _n(h) + ")"),
            ("true", "sp.solveset(sp.diff(" + e + ", " + X + ") < 0, " + X + ", sp.Interval(" + _n(lo) + ", " + _n(hi) + ")) == sp.Interval.Lopen(" + _n(h) + ", " + _n(hi) + ")"))


def at(a, h, k, x, y):
    e = "(" + _n(a) + ")*(" + _n(x) + " - " + _n(h) + ")**2 + " + _n(k)
    return ("eq", e, _n(y))


def stack(top, bottom, gap=3.0):
    """Two figures of figs12 one above the other, centred, `gap` units apart: a graph over its matching grid on paper
    (figs12 has `row` only; a graph beside a matching grid is wider than the page). Units are ems, as in `row`."""
    out = []
    t0, t1, ty0, ty1 = figs._extent(top["shapes"])
    b0, b1, by0, by1 = figs._extent(bottom["shapes"])
    mid_t, mid_b = (t0 + t1) / 2.0, (b0 + b1) / 2.0
    for spec, dx, dy in ((top, -mid_t, -ty0), (bottom, -mid_b, -by1 - gap)):
        for sh in spec["shapes"]:
            sh = dict(sh)
            if sh["t"] == "seg":
                sh["a"] = (sh["a"][0] + dx, sh["a"][1] + dy); sh["b"] = (sh["b"][0] + dx, sh["b"][1] + dy)
            elif sh["t"] == "circle":
                sh["c"] = (sh["c"][0] + dx, sh["c"][1] + dy)
            elif sh["t"] == "text":
                sh["xy"] = (sh["xy"][0] + dx, sh["xy"][1] + dy)
            out.append(sh)
    return dict(kind="shapes", fs=22, pt=9.5, **{"in": 6.0}, shapes=out)


def MATCH(c, xr, yr, xname, yname, rows, marks, k=2.0, **kw):
    """A paper graph over its matching grid (columns in the state's order): (the student's, the key's). The graph's
    corners are read off its numbered grid lines; the grid's rows name the intervals."""
    g = figs.grow(PP(c, xr, yr, xname, yname, label=False, inches=3.2, **kw), k)
    a, b = figs.match_pair(rows, ["constant", "increasing", "decreasing"], marks)
    return figs.fit(stack(g, a)), figs.fit(stack(g, b))


def ARC(a, h, k, lo, hi, xr, yr, xname, yname, **kw):
    """A paper arc y = a(x − h)² + k from lo to hi, its ends and top marked with their coordinates."""
    return figs.plane(xr, yr, xname=xname, yname=yname,
                      curves=[figs.curve("U", a, h, k, x=(lo, hi), marks=[(h, k, None)])],
                      inches=3.6, **kw)


def mc_dec(c, key, ys_named, lowlevel, joined, unit):
    """The decreasing vote's checks: the key is the whole decreasing interval; the y-values named are the graph's
    y-values at the key's ends; the level piece and the joined interval are not decreasing."""
    i, j = _ix(c, key[0], key[1])
    return ("many", over(c, key[0], key[1], "dec"),
            ("true", "(" + _n(c[i][1]) + ", " + _n(c[j][1]) + ") == (" + _n(ys_named[0]) + ", " + _n(ys_named[1]) + ")"),
            notover(c, lowlevel[0], lowlevel[1], "dec"), notover(c, joined[0], joined[1], "dec"))


def mc_con(c, key, rise, rise_in, level_y):
    """The constant vote's checks: the key is the whole level interval; the rise and the rise with the level piece are
    not constant; the y-value named is the level piece's own height."""
    i, j = _ix(c, key[0], key[1])
    return ("many", over(c, key[0], key[1], "con"), notover(c, rise[0], rise[1], "con"),
            notover(c, rise_in[0], rise_in[1], "con"),
            ("true", "(" + _n(c[i][1]) + ", " + _n(c[j][1]) + ") == (" + _n(level_y) + ", " + _n(level_y) + ")"))


# ---- figures. A board's graph: B() on the question slide, BA() on the reveal, BM() beside four options.
def B(spec):
    return S(spec, inches=4.2, pt=18, reserve=0.75)


def BA(spec):
    return S(spec, inches=4.2, pt=18, reserve=0.95)


def BM(spec):
    return S(spec, inches=4.2, pt=18, reserve=0.75)


def P(c, xr, yr, xname, yname, xs=1, ys=1, label=True, inches=4.2, pt=18, names=None, **k):
    """A story's path on a slide: every corner a closed dot, named by its coordinates."""
    return figs.plane(xr, yr, xs=xs, ys=ys, xname=xname, yname=yname, paths=[figs.path(c, label=label, names=names)],
                      inches=inches, pt=pt, **k)


def PP(c, xr, yr, xname, yname, xs=1, ys=1, label=True, inches=3.6, names=None, **k):
    """A story's path on paper."""
    return figs.plane(xr, yr, xs=xs, ys=ys, xname=xname, yname=yname, paths=[figs.path(c, label=label, names=names)],
                      inches=inches, **k)


# ---- the lesson's graphs (the plan's numbers)
SINK = [(0, 0), (3, 6), (7, 6), (10, 0)]
CYC = [(0, 0), (2, 20), (3, 20), (5, 0)]
SNOW = [(0, 2), (4, 8), (9, 8), (12, 5)]
TAB = [(0, 100), (5, 40), (7, 100), (10, 100)]
TRUCK = [(0, 12), (2, 12), (5, 0), (8, 9)]
KITE = [(0, 0), (4, 40), (9, 40), (12, 10)]
TANK = [(0, 10), (2, 30), (5, 30), (6, 40), (10, 40)]
RIVER = [(0, 8), (3, 2), (6, 2), (9, 11)]
BUCKET = [(0, 0), (2, 6), (7, 6), (8, 0)]
DEV = [(0, 0), (10, 800), (25, 800), (35, 0)]
BOARD8 = [(0, 3), (4, 11), (10, 11)]

NOTES1 = S(P(SINK, (0, 10), (0, 8), "minutes", "gallons", ystep=2, aspect=0.6, inches=5.6, pt=17), inches=5.6, pt=17, reserve=2.0)
NOTES3 = S(figs.plane((0, 5), (0, 10), aspect=0.4, xname="seconds", yname="height (feet)", ystep=2,
                      curves=[figs.curve("U", -2, 2, 9, x=(0, 4), marks=[(2, 9, None)])], inches=4.4, pt=17),
           inches=4.4, pt=17, reserve=2.0)

EX1 = S(P(CYC, (0, 5), (0, 25), "hours", "miles", ys=5, aspect=0.7,
          names=[("(0, 0)", "dl"), ("(2, 20)", "ul"), ("(3, 20)", "ur"), ("(5, 0)", "ur")]), inches=4.2, pt=18, reserve=1.35)
EX1W = S(P(CYC, (0, 5), (0, 25), "hours", "miles", ys=5, inches=4.4, pt=17), inches=4.4, pt=17, reserve=1.6)
YT1 = S(P(SNOW, (0, 12), (0, 10), "hours", "inches", ystep=2), inches=4.2, pt=18, reserve=0.75)
YT1A = S(P(SNOW, (0, 12), (0, 10), "hours", "inches", ystep=2), inches=4.2, pt=18, reserve=0.95)
TABN = ["", ("(5, 40)", "r"), ("(7, 100)", "dr"), ""]
EX2 = S(P(TAB, (0, 10), (0, 110), "hours", "charge (percent)", ys=10, ystep=2, names=TABN, aspect=0.75), inches=4.2, pt=18, reserve=1.35)
EX2W = S(P(TAB, (0, 10), (0, 110), "hours", "charge (percent)", ys=10, ystep=2, names=TABN, inches=4.4, pt=16), inches=4.4, pt=16, reserve=1.5)
YT2 = S(P(TRUCK, (0, 8), (0, 14), "hours", "tons", ystep=2, aspect=0.6), inches=4.2, pt=18, reserve=0.75)
YT2A = S(P(TRUCK, (0, 8), (0, 14), "hours", "tons", ystep=2, aspect=0.6), inches=4.2, pt=18, reserve=0.95)

G_KITE = P(KITE, (0, 12), (0, 50), "seconds", "height (feet)", ys=10, ystep=1, aspect=2.0)
G_TANK = P(TANK, (0, 10), (0, 50), "minutes", "water (gallons)", ys=10, ystep=1, names=[("(0, 10)", "r"), None, None, None, None], aspect=1.8)
G_BALL = figs.plane((0, 6), (0, 22), ys=2, aspect=0.5, xname="seconds", yname="height (meters)",
                    curves=[figs.curve("U", -2, 3, 20, x=(0, 6), marks=[(0, 2, None), (3, 20, None), (6, 2, None)])],
                    inches=4.2, pt=18)
G_RIVER = P(RIVER, (0, 9), (0, 12), "days", "feet", ystep=2, pt=18, label=False, aspect=0.55)
G_BUCKET = P(BUCKET, (0, 8), (0, 8), "minutes", "liters", ystep=2, pt=18, label=False, aspect=0.7)
G_DEV = P(DEV, (0, 35), (0, 900), "minutes", "distance from home (meters)", xs=5, ys=100, ystep=2, aspect=0.45)
G_DEV_A = P(DEV, (0, 35), (0, 900), "minutes", "distance from home (meters)", xs=5, ys=100, ystep=2, aspect=0.4, label=False,
            inches=3.4, pt=16)   # beside the steps on the answer slide

# ---- the Independent Set (paper)
RES = [(0, 30), (4, 50), (10, 20), (14, 20)]
LAP = [(0, 90), (3, 30), (5, 30), (7, 80)]
HIKE = [(0, 300), (3, 500), (4, 500), (5, 400), (7, 700), (9, 200)]
HIKE2 = [(0, 300), (2, 600), (5, 600), (6, 200)]
SUB5 = [(0, 0), (4, 60), (14, 60), (19, 20)]          # the description's corners; it rises after minute 14 (19 and 20 stand for any later time and lesser depth)
SET1, SET1K = MATCH(RES, (0, 14), (0, 60), "days", "feet", ["0 to 4 days", "4 to 10 days", "10 to 14 days"],
                   ["increasing", "decreasing", "constant"], ys=10, ystep=2, aspect=2.0)

# ---- the Question Bank and the Additional Question Bank: one shape, two sets of numbers (position by position).
def _iv(a, b, unit):
    return "From %s to %s %s" % (a, b, unit)


def _hr(v):
    return "%s hour%s" % (v, "" if v == 1 else "s")


def _abcd(order, opts, errs):
    """The four options in the bank's order (roles), the keyed index, and each wrong letter's error, which follows its option."""
    L = "ABCD"
    return [opts[r] for r in order], order.index("key"), {L[i]: errs[r] for i, r in enumerate(order) if r != "key"}


def BANK(d):
    r1, r2, h3, a4, s5, h6, f7, r8, l9, s10, r11, l12 = (d[k] for k in ("r1", "l2", "h3", "a4", "s5", "h6", "f7", "r8", "l9", "s10", "r11", "l12"))
    m_f, m_k = MATCH(s10["c"], s10["xr"], (0, 60), "minutes", "meters", s10["rows"], s10["marks"], ys=10, ystep=2, aspect=1.3)
    a, h, k, lo, hi = a4
    c8, k8, e8 = _abcd(r8["order"], dict(key=_iv(*r8["key"], "days"), ys="From %s to %s feet" % r8["ys"], low=_iv(*r8["low"], "days"),
                                         joined=_iv(*r8["joined"], "days")),
                       dict(ys="the y-values named [B1G-M, F.1.3: domain and range inverted]",
                            low="the low, level part read as decreasing [Notes III: constant is slope 0]",
                            joined="the rise included with the fall [Notes I: read the graph from left to right]"))
    c9, k9, e9 = _abcd(l9["order"], dict(key=_iv(*l9["key"], "hours"), rise=_iv(*l9["rise"], "hours"), rise_in=_iv(*l9["rise_in"], "hours"),
                                         level_y="At %s percent" % l9["level_y"]),
                       dict(rise="the steady rise read as constant [Notes III: constant is slope 0]",
                            rise_in="the rise included with the level part [Notes I: read the graph from left to right]",
                            level_y="the y-value named [Notes II: an interval is named by its x-values]"))
    out = [
        dict(heading="For questions 1 to 4, use the graph. Name each interval by its x-values, with their unit."),
        dict(stem="The graph shows a reservoir's water level, in feet, versus time, in days. Over which interval is the water level constant?",
             fig=PP(r1["c"], r1["xr"], (0, 40), "days", "feet", ys=5, ystep=2),
             answer=_iv(*r1["key"], "days") + ".",
             why="From %s to %s days the graph is level at %s feet: the slope is 0." % (r1["key"] + (r1["c"][1][1],)),
             check=over(r1["c"], r1["key"][0], r1["key"][1], "con"), space=0.4),
        dict(stem="The graph shows a laptop's battery charge, in percent, versus time, in hours. Over which interval is the charge decreasing?",
             fig=PP(r2["c"], r2["xr"], (0, 100), "hours", "percent", ys=10, ystep=2),
             answer=_iv(*r2["key"], "hours") + ".",
             why="From %s to %s hours the graph falls, from %s to %s percent." % (r2["key"] + (r2["c"][2][1], r2["c"][3][1])),
             check=over(r2["c"], r2["key"][0], r2["key"][1], "dec"), space=0.4),
        dict(stem="The graph shows a hiker's elevation, in meters, versus time, in hours. Over which intervals is the elevation increasing?",
             fig=PP(h3["c"], h3["xr"], (0, 900), "hours", "meters", ys=100, ystep=2, aspect=0.8),
             answer=_iv(*h3["keys"][0], "hours") + " and f" + _iv(*h3["keys"][1], "hours")[1:] + ".",
             why="The graph rises on two pieces, from %s to %s hours and from %s to %s hours; it falls before the first and is level between them." % (h3["keys"][0] + h3["keys"][1]),
             check=("many", over(h3["c"], *h3["keys"][0], "inc"), over(h3["c"], *h3["keys"][1], "inc")), space=0.4),
        dict(stem="The graph shows a hawk's height above a field, in meters, versus time, in minutes. Over which interval is the height decreasing?",
             fig=ARC(a, h, k, lo, hi, (0, hi), (0, (k // 10 + 1) * 10), "minutes", "height (meters)", ys=10, ystep=2, aspect=0.45),
             answer=_iv(h, hi, "minutes") + ".",
             why="The height is greatest at %s minutes, %s meters. After that the curve falls: the hawk comes down toward the field." % (h, k),
             check=("many", arc(a, h, k, lo, hi), at(a, h, k, lo, a * (lo - h) ** 2 + k), at(a, h, k, hi, a * (hi - h) ** 2 + k)), space=0.4),
        dict(heading="Identify where the function is increasing, decreasing and constant."),
        dict(stem="The graph shows the temperature of a bowl of soup, in degrees Celsius, versus time, in minutes.",
             fig=PP(s5["c"], s5["xr"], (0, 100), "minutes", "degrees Celsius", ys=10, ystep=2, inches=s5.get("inches", 3.6)),
             answer="Constant from 0 to %s minutes; increasing from %s to %s minutes; decreasing from %s to %s minutes." % (s5["c"][1][0], s5["c"][1][0], s5["c"][2][0], s5["c"][2][0], s5["c"][3][0]),
             why="Level at %s degrees, then rising to %s degrees, then falling to %s degrees." % (s5["c"][0][1], s5["c"][2][1], s5["c"][3][1]),
             check=("many", over(s5["c"], 0, s5["c"][1][0], "con"), over(s5["c"], s5["c"][1][0], s5["c"][2][0], "inc"),
                    over(s5["c"], s5["c"][2][0], s5["c"][3][0], "dec")), space=0.6),
        dict(heading="Use the description."),
        dict(stem="A hiker climbs for %s, walks on level ground for %s, and then walks down for %s. For how many hours is her elevation decreasing?" % tuple(_hr(v) for v in h6),
             answer="%s." % _hr(h6[2]), why="Walking down is the decreasing part: it lasts %s. The climb is increasing and the level ground is constant." % _hr(h6[2]),
             check=("eq", "(%s + %s + %s) - (%s + %s)" % (h6 + h6[:2]), str(h6[2])), space=0.5),
        dict(heading="Find the missing value."),
        dict(stem="A function is constant from x = 0 to x = %s and decreasing from x = %s to x = %s. Its graph passes through (0, %s) and (%s, %s). What is y when x is %s?" % (f7[0], f7[0], f7[1], f7[2], f7[1], f7[3], f7[4]),
             answer="y = %s" % f7[2], why="x = %s is between 0 and %s, where the function is constant: y stays at %s, its value at x = 0." % (f7[4], f7[0], f7[2]),
             check=("many", ("eq", "%s + 0*(%s - 0)" % (f7[2], f7[4]), str(f7[2])), ("true", "0 <= %s and %s <= %s" % (f7[4], f7[4], f7[0]))), space=0.5),
        dict(heading="Choose one."),
        dict(stem="The graph shows a reservoir's water level, in feet, versus time, in days. Over which interval is the water level decreasing?",
             fig=PP(r8["c"], r8["xr"], (0, 50), "days", "feet", ys=5, ystep=2),
             choices=c8, correct=k8, answer="ABCD"[k8],
             why="The graph falls from %s to %s days. The other options name y-values, a level piece, or a rise and a fall together." % r8["key"],
             errors=e8,
             check=mc_dec(r8["c"], r8["key"], r8["ys"], r8["low"], r8["joined"], "days")),
        dict(stem="The graph shows a laptop's battery charge, in percent, versus time, in hours. Over which interval is the charge constant?",
             fig=PP(l9["c"], l9["xr"], (0, 100), "hours", "percent", ys=10, ystep=2),
             choices=c9, correct=k9, answer="ABCD"[k9],
             why="The graph is level from %s to %s hours: the slope is 0." % l9["key"],
             errors=e9,
             check=mc_con(l9["c"], l9["key"], l9["rise"], l9["rise_in"], l9["level_y"])),
        dict(heading="Mark one box in each row."),
        dict(stem="The graph shows a submarine's depth, in meters, versus time, in minutes. Identify whether the depth is increasing, decreasing or constant over each interval.",
             fig=m_f, fig_key=m_k,
             answer="  ".join("%s: %s." % (r, m) for r, m in zip(s10["rows"], s10["marks"])),
             why="Level, then falling (the submarine rises), then rising (it dives again).",
             check=("many",) + tuple(over(s10["c"], s10["c"][i][0], s10["c"][i + 1][0], {"constant": "con", "increasing": "inc", "decreasing": "dec"}[m])
                                     for i, m in enumerate(s10["marks"])), space=0.2),
        dict(heading="Select all that apply."),
        dict(stem="The graph shows a reservoir's water level, in feet, versus time, in days. Select all the intervals over which the water level is increasing.",
             fig=PP(r11["c"], r11["xr"], (0, 60), "days", "feet", ys=5, ystep=2, aspect=0.85, names=r11.get("names")),
             choices=[_iv(r11["c"][i][0], r11["c"][i + 1][0], "days") for i in range(5)], correct=[1, 3],
             answer="B, D",
             why="The graph rises from %s to %s days and from %s to %s days. It falls on the first and last pieces and is level in the middle." % (r11["c"][1][0], r11["c"][2][0], r11["c"][3][0], r11["c"][4][0]),
             errors={"A": "a falling piece read as rising, from the right [Notes I: read the graph from left to right]",
                     "C": "the level piece read as increasing [Notes III: constant is slope 0]",
                     "E": "the highest point taken to start an increase [Notes I: read the graph from left to right]"},
             check=("many",) + tuple(over(r11["c"], r11["c"][i][0], r11["c"][i + 1][0], kd)
                                     for i, kd in ((1, "inc"), (3, "inc"))) + tuple(notover(r11["c"], r11["c"][i][0], r11["c"][i + 1][0], "inc") for i in (0, 2, 4)),
             space=0.2),
        dict(heading="Write a description."),
        dict(stem="The graph shows a laptop's battery charge, in percent, versus time, in hours. Write a description of the graph.",
             fig=PP(l12["c"], l12["xr"], (0, 110), "hours", "charge (percent)", ys=10, ystep=2, names=l12.get("names"), aspect=0.75),
             answer="The charge falls from %s percent to %s percent in the first %s hours. It stays at %s percent from hour %s to hour %s, and it rises to %s percent from hour %s to hour %s."
                    % (l12["c"][0][1], l12["c"][1][1], l12["c"][1][0], l12["c"][1][1], l12["c"][1][0], l12["c"][2][0], l12["c"][3][1], l12["c"][2][0], l12["c"][3][0]),
             why="Read from left to right: falling, then level, then rising.",
             check=("many", over(l12["c"], 0, l12["c"][1][0], "dec"), over(l12["c"], l12["c"][1][0], l12["c"][2][0], "con"),
                    over(l12["c"], l12["c"][2][0], l12["c"][3][0], "inc")), space=1.0),
    ]
    return out


BANK_A = dict(
    r1=dict(c=[(0, 20), (3, 35), (7, 35), (10, 25)], xr=(0, 10), key=(3, 7)),
    l2=dict(c=[(0, 40), (2, 100), (6, 100), (9, 40)], xr=(0, 9), key=(6, 9)),
    h3=dict(c=[(0, 500), (2, 300), (3, 500), (6, 500), (7, 700)], xr=(0, 7), keys=((2, 3), (6, 7))),
    a4=(-3, 4, 58, 0, 8),
    s5=dict(c=[(0, 20), (3, 20), (6, 80), (10, 40)], xr=(0, 10)),
    h6=(3, 2, 4),
    f7=(5, 9, 6, 2, 3),
    r8=dict(c=[(0, 10), (4, 10), (6, 30), (9, 15)], xr=(0, 9), key=(6, 9), ys=(30, 15), low=(0, 4), joined=(4, 9),
            order=["key", "ys", "low", "joined"]),
    l9=dict(c=[(0, 20), (3, 80), (8, 80), (10, 50)], xr=(0, 10), key=(3, 8), rise=(0, 3), rise_in=(0, 8), level_y=80,
            order=["rise", "rise_in", "key", "level_y"]),
    s10=dict(c=[(0, 30), (3, 30), (5, 10), (8, 50)], xr=(0, 8), rows=["0 to 3 minutes", "3 to 5 minutes", "5 to 8 minutes"],
             marks=["constant", "decreasing", "increasing"]),
    r11=dict(c=[(0, 30), (2, 20), (4, 40), (5, 40), (8, 55), (10, 45)], xr=(0, 10)),
    l12=dict(c=[(0, 90), (4, 20), (6, 20), (8, 60)], xr=(0, 8), names=[None, ("(4, 20)", "d"), ("(6, 20)", "d"), None]),
)
BANK_B = dict(
    r1=dict(c=[(0, 15), (2, 30), (8, 30), (10, 20)], xr=(0, 10), key=(2, 8)),
    l2=dict(c=[(0, 30), (3, 90), (5, 90), (9, 50)], xr=(0, 9), key=(5, 9)),
    h3=dict(c=[(0, 700), (1, 400), (3, 600), (5, 600), (7, 800)], xr=(0, 7), keys=((1, 3), (5, 7))),
    a4=(-2, 5, 50, 0, 10),
    s5=dict(c=[(0, 30), (2, 30), (6, 90), (9, 60)], xr=(0, 9), inches=3.3),     # nine columns: lettered at the page's size
    h6=(4, 1, 3),
    f7=(6, 10, 9, 1, 4),
    r8=dict(c=[(0, 15), (3, 15), (5, 40), (9, 20)], xr=(0, 9), key=(5, 9), ys=(40, 20), low=(0, 3), joined=(3, 9),
            order=["ys", "low", "key", "joined"]),     # keyed C, not the Question Bank's A

    l9=dict(c=[(0, 30), (2, 70), (7, 70), (10, 40)], xr=(0, 10), key=(2, 7), rise=(0, 2), rise_in=(0, 7), level_y=70,
            order=["rise", "key", "rise_in", "level_y"]),     # keyed B, not the Question Bank's C

    s10=dict(c=[(0, 40), (4, 40), (6, 20), (9, 50)], xr=(0, 9), rows=["0 to 4 minutes", "4 to 6 minutes", "6 to 9 minutes"],
             marks=["constant", "decreasing", "increasing"]),
    r11=dict(c=[(0, 40), (3, 25), (4, 35), (6, 35), (7, 50), (10, 30)], xr=(0, 10), names=[None, None, ("(4, 35)", "ul"), None, None, None]),
    l12=dict(c=[(0, 100), (5, 50), (7, 50), (9, 90)], xr=(0, 9)),
)


L = dict(
    code="12.04", unit=12, lesson_no="4–5", label="Lessons 4–5",
    title="Describing Graphs: Increasing, Decreasing, Constant",
    unit_title="Relations and Functions",
    benchmark="MA.8.F.1.3",
    benchmark_text="Analyze a real-world written description or graphical representation of a functional relationship between two quantities and identify where the function is increasing, decreasing or constant.",
    target="I can read the graph of a real-world function from left to right and identify where it is increasing, decreasing or constant.",
    essential="How does a graph read from left to right tell you where a quantity is going up, going down or staying the same?",
    building_on="In lesson 12.03, students decided whether a relation is a function: each input is paired with exactly one output. In Unit 10, they found the slope of a line and learned that a line with slope 0 is horizontal.",
    working_toward="In lesson 12.06, students sketch the graph of a function from a written description and choose the graph that matches a story. On the unit test, they identify where a function is increasing, decreasing or constant.",
    vocab=[("increasing", "as x increases, y increases: the graph rises from left to right"),
           ("decreasing", "as x increases, y decreases: the graph falls"),
           ("constant", "as x increases, y stays the same: the graph is horizontal"),
           ("interval", "the x-values from one value to another")],
    ixl=["Identify graphs: word problems — HWC"],
    closure="Whiteboard question 9 is answered in writing and is the exit evidence. A full answer says that Dev is not correct, because the graph shows his distance from home and not the shape of the ground. It then describes the graph from left to right: Dev walks away from home for 10 minutes, stays 800 meters from home from minute 10 to minute 25, and walks back home from minute 25 to minute 35.",

    mtr=[("MTR.2.1", "Students read the same kind of change from a graph and from a written description, and they write a description of a graph in words."),
         ("MTR.4.1", "On whiteboard questions 5 and 6, a divided class has one minute to convince a neighbor and then votes again."),
         ("MTR.6.1", "Students check each interval by its x-values and its unit, and they check that no interval goes past the graph's ends.")],
    hoq=[("Why is \"from 3 to 7 minutes\" the answer, and not \"at 6 gallons\"?", "DOK 1"),
         ("How does the slope of a piece tell you whether the quantity is increasing, decreasing or constant?", "DOK 2"),
         ("A graph of distance from home rises, stays level and falls. Why is it not a picture of a hill?", "DOK 3"),
         ("Why can an interval not start before the graph starts or end after it ends?", "DOK 2")],
    differentiation=[
        ("ESE / 504", "Students keep a printed card with three small graphs labeled increasing, decreasing and constant, and they trace each piece of a graph with a finger from left to right before they answer."),
        ("ELL", "Before the Notes, the teacher points to the words rises, falls, stays the same and interval on the slide, and students write the sentence frame \"The ___ is increasing from ___ to ___.\""),
        ("Enrichment", "After whiteboard question 9, students draw a graph of their own with four pieces, one of them constant, and write its description with every interval named by its x-values and its unit.")],

    warmup=[
        dict(stem="Is {(4, 1), (6, 1), (4, 3)} a function? Explain.", answer="No: 4 is paired with 1 and 3.",
             check=("true", "sp.FiniteSet(*[p[1] for p in [(4, 1), (6, 1), (4, 3)] if p[0] == 4]) == sp.FiniteSet(1, 3)")),
        dict(stem="Write the domain of {(−2, 7), (0, 7), (5, 3)}.", answer="{−2, 0, 5}",
             check=("true", "sp.FiniteSet(*[p[0] for p in [(-2, 7), (0, 7), (5, 3)]]) == sp.FiniteSet(-2, 0, 5)")),
        dict(stem="Find the slope of the line through $(2, 9)$ and $(6, 1)$.", answer="−2",
             check=("eq", sl((2, 9), (6, 1)), "-2")),
        dict(stem="A line passes through $(0, 4)$ and $(3, 4)$. What is its slope?", answer="0",
             check=("eq", sl((0, 4), (3, 4)), "0")),
    ],

    notes=[
        dict(numeral="I", head="Read the graph from left to right.", min=3,
             fig=NOTES1,
             text=["The water in a sink, in gallons, versus time, in minutes:",
                   "increasing from 0 to 3 minutes;  constant from 3 to 7 minutes;",
                   "decreasing from 7 to 10 minutes."],
             letters=False),
        dict(numeral="II", head="An interval is named by its x-values.", min=3,
             fig=NOTES1,
             text=["The water is constant from 3 to 7 minutes, not \"at 6\":",
                   "6 is the amount of water, a y-value.",
                   "The graph runs from 0 to 10 minutes: no interval goes past them.",
                   "A graph is not a picture of the path: it shows how a quantity changes."],
             letters=False),
        dict(numeral="III", head="The slope's sign", min=3,
             fig=NOTES3,
             text=["Increasing: a positive slope.   Decreasing: a negative slope.",
                   "Constant: slope 0.   A curve can be increasing too.",
                   "Increasing from 0 to 2 seconds; decreasing from 2 to 4 seconds."],
             letters=False),
    ],

    examples=[
        dict(title="Example 1", min_q=1,
             prompt=["The graph shows a cyclist's distance from home versus time."], fig=EX1,
             ask="Identify where the distance is increasing, constant and decreasing.",
             worked=[dict(min=2,
                          rows=["0 to 2 hours:   $\\frac{20 - 0}{2 - 0} = 10$,   increasing",
                                "2 to 3 hours:   $\\frac{20 - 20}{3 - 2} = 0$,   constant",
                                "3 to 5 hours:   $\\frac{0 - 20}{5 - 3} = -10$,   decreasing"],
                          fig=EX1W, answer="From 0 to 2, 2 to 3 and 3 to 5 hours")],
             check=("many", over(CYC, 0, 2, "inc"), over(CYC, 2, 3, "con"), over(CYC, 3, 5, "dec"), ends(CYC, 0, 5)),
             your_turn=dict(min=3,
                            prompt=["Where is the depth of snow increasing, constant and decreasing?"], fig=YT1, fig_a=YT1A, ask="",
                            steps=["0 to 4 hours:   increasing", "4 to 9 hours:   constant", "9 to 12 hours:   decreasing"],
                            answer="From 0 to 4, 4 to 9 and 9 to 12 hours"),
             yt_check=("many", over(SNOW, 0, 4, "inc"), over(SNOW, 4, 9, "con"), over(SNOW, 9, 12, "dec"), ends(SNOW, 0, 12))),
        dict(title="Example 2", min_q=1,
             prompt=["The graph shows a tablet's charge versus time."], fig=EX2,
             ask="Write a description of the graph.",
             worked=[dict(min=2,
                          rows=["0 to 5 hours:   falls from 100 to 40 percent",
                                "5 to 7 hours:   rises back to 100 percent",
                                "7 to 10 hours:   stays at 100 percent"],
                          fig=EX2W, answer="It falls, rises, then stays full.")],
             check=("many", over(TAB, 0, 5, "dec"), over(TAB, 5, 7, "inc"), over(TAB, 7, 10, "con"), ends(TAB, 0, 10)),
             your_turn=dict(min=3,
                            prompt=["Write a description of the graph of a truck's load."], fig=YT2, fig_a=YT2A, ask="",
                            steps=["0 to 2 hours:   stays at 12 tons", "2 to 5 hours:   falls to 0 tons",
                                   "5 to 8 hours:   rises to 9 tons"],
                            answer="It stays, falls, then rises."),
             yt_check=("many", over(TRUCK, 0, 2, "con"), over(TRUCK, 2, 5, "dec"), over(TRUCK, 5, 8, "inc"), ends(TRUCK, 0, 8))),
    ],

    # The round: a constant interval (1), then the same graph with one thing changed, the question (2); the pattern
    # breaks at 3 — two increasing intervals; a smooth curve (4, the day's only curve, kept on the 43-minute day); two
    # votes (5, 6); the plane story with its height as the extra number (7, the second cut); backwards (8, the first cut);
    # Dev's "hill", written (9).
    whiteboard=[
        dict(text=["**Over which interval is the kite's height constant?"],
             qtext="The graph shows a kite's height, in feet, versus time, in seconds: (0, 0), (4, 40), (9, 40), (12, 10). Over which interval is the height constant?",
             fig=B(G_KITE), fig_a=BA(G_KITE),
             steps=["4 to 9 seconds:   $\\frac{40 - 40}{9 - 4} = 0$", "level:   the height stays at 40 feet"],
             answer="From 4 to 9 seconds",
             check=over(KITE, 4, 9, "con"),
             wrong="'at 40 feet' — the interval named by its y-value [B1G-M, F.1.3: domain and range inverted]; 'from 4 to 12 seconds' — the falling piece included [Notes I: read the graph from left to right]"),
        # repeat_ok: the plan's own design — the same graph as board 1, and only the question changes.
        dict(repeat_ok=True, text=["**Over which interval is the kite's height decreasing?"],
             qtext="The graph shows a kite's height, in feet, versus time, in seconds: (0, 0), (4, 40), (9, 40), (12, 10). Over which interval is the height decreasing?",
             fig=B(G_KITE), fig_a=BA(G_KITE),
             steps=["9 to 12 seconds:   $\\frac{10 - 40}{12 - 9} = -10$", "falls:   from 40 feet to 10 feet"],
             answer="From 9 to 12 seconds",
             check=over(KITE, 9, 12, "dec"),
             wrong="'from 40 to 10' — the y-values named [B1G-M, F.1.3: domain and range inverted]; 'from 9 to 14 seconds' — past the graph's end [B1G-M, F.1.3: intervals with values outside the domain]"),
        dict(text=["**Over which intervals is the water in the fish tank increasing?"],
             qtext="The graph shows the water in a fish tank, in gallons, versus time, in minutes: (0, 10), (2, 30), (5, 30), (6, 40), (10, 40). Over which intervals is the amount of water increasing?",
             fig=B(G_TANK), fig_a=BA(G_TANK),
             steps=["0 to 2 minutes:   $\\frac{30 - 10}{2 - 0} = 10$", "5 to 6 minutes:   $\\frac{40 - 30}{6 - 5} = 10$",
                    "2 to 5 and 6 to 10 minutes:   level"],
             answer="From 0 to 2 and 5 to 6 minutes",
             check=("many", over(TANK, 0, 2, "inc"), over(TANK, 5, 6, "inc"), over(TANK, 2, 5, "con"), over(TANK, 6, 10, "con")),
             wrong="'from 0 to 6 minutes' — the level piece between them included [Notes I: read the graph from left to right]; 'from 0 to 2 minutes' only — the reading stopped at the first level piece [Notes I: read the graph from left to right]"),
        dict(text=["**Over which interval is the ball's height increasing?"],
             qtext="The graph shows a ball's height, in meters, versus time, in seconds: a smooth arc from (0, 2) up to (3, 20) and down to (6, 2). Over which interval is the height increasing?",
             fig=B(G_BALL), fig_a=BA(G_BALL),
             steps=["rises:   from $(0, 2)$ to the top, $(3, 20)$", "falls:   from $(3, 20)$ to $(6, 2)$"],
             answer="From 0 to 3 seconds",
             check=("many", arc(-2, 3, 20, 0, 6), at(-2, 3, 20, 0, 2), at(-2, 3, 20, 6, 2)),
             wrong="'from 2 to 20' — the heights named [B1G-M, F.1.3: domain and range inverted]; 'not increasing: it is a curve' — only straight pieces taken as increasing [Notes III: a curve can be increasing too]"),
        dict(kind="mc", text=["**Over which interval is the river's water level decreasing?"],
             qtext="The graph shows a river's water level, in feet, versus time, in days: (0, 8), (3, 2), (6, 2), (9, 11). Over which interval is the water level decreasing?",
             fig=BM(G_RIVER), fig_a=BA(G_RIVER),
             steps=["0 to 3 days:   $\\frac{2 - 8}{3 - 0} = -2$", "3 to 6 days:   level, slope 0"],
             choices=["From 8 to 2 feet", "From 0 to 3 days", "From 3 to 6 days", "From 0 to 6 days"], correct=1,
             answer="B — From 0 to 3 days",
             errors={"A": "the y-values named: the level falls from 8 feet to 2 feet [B1G-M, F.1.3: domain and range inverted]", "C": "the low, level part read as decreasing [Notes III: constant is slope 0]", "D": "the level part included with the fall [Notes I: read the graph from left to right]"},
             check=("many", over(RIVER, 0, 3, "dec"), notover(RIVER, 3, 6, "dec"), notover(RIVER, 0, 6, "dec"),
                    ("true", "(" + _n(RIVER[0][1]) + ", " + _n(RIVER[1][1]) + ") == (8, 2)"))),
        # repeat_ok: the plan's own numbers. The bucket shares only the corner (7, 6), the window's axis numbers and the
        # answer's 7 with Notes I's sink (0, 0), (3, 6), (7, 6), (10, 0); its graph and its constant interval are new.
        dict(repeat_ok=True, kind="mc", text=["**Over which interval is the water in the bucket constant?"],
             qtext="The graph shows the water in a bucket, in liters, versus time, in minutes: (0, 0), (2, 6), (7, 6), (8, 0). Over which interval is the amount of water constant?",
             fig=BM(G_BUCKET), fig_a=BA(G_BUCKET),
             steps=["2 to 7 minutes:   $\\frac{6 - 6}{7 - 2} = 0$", "0 to 2:   rises;   7 to 8:   falls"],
             choices=["At 6 liters", "From 0 to 2 minutes", "From 0 to 7 minutes", "From 2 to 7 minutes"], correct=3,
             answer="D — From 2 to 7 minutes",
             errors={"A": "the y-value named [Notes II: an interval is named by its x-values]", "B": "the steady rise read as constant [Notes III: constant is slope 0]", "C": "the rise included with the level part [Notes I: read the graph from left to right]"},
             check=("many", over(BUCKET, 2, 7, "con"), notover(BUCKET, 0, 2, "con"), notover(BUCKET, 0, 7, "con"),
                    ("true", "(" + _n(BUCKET[1][1]) + ", " + _n(BUCKET[2][1]) + ") == (6, 6)"))),
        dict(text=["A plane climbs for 20 minutes to 30,000 feet, flies at that height",
                   "for 90 minutes, and comes down for 25 minutes.",
                   "**For how many minutes is its height decreasing?"],
             unneeded="30,000",
             steps=["climbs:   increasing for 20 minutes", "flies at 30,000 feet:   constant for 90 minutes",
                    "comes down:   decreasing for 25 minutes"],
             answer="For 25 minutes",
             check=("eq", "(20 + 90 + 25) - (20 + 90)", "25"),
             wrong="135 — all three times added [Notes I: read the graph from left to right]; 30,000 — the plane's height [an extra number, included on purpose]"),
        dict(text=["A function is increasing from x = 0 to x = 4 and constant",
                   "from x = 4 to x = 10. Its graph passes through $(0, 3)$ and $(4, 11)$.",
                   "**What is y when x is 7?"],
             steps=["constant from x = 4 to x = 10:   y stays at 11", "x = 7 is between 4 and 10:   $y = 11$"],
             answer="y is 11 when x is 7.",
             check=("many", ("eq", "11 + 0*(7 - 4)", "11"), ("true", "4 <= 7 and 7 <= 10")),
             wrong="17 — y kept rising 2 for every 1 past x = 4 [Notes III: constant is slope 0]; 3 — the y-value at x = 0 [Notes II: an interval is named by its x-values]"),
        dict(kind="written",
             text=["The graph shows Dev's distance from home versus time. Dev says it shows him walking up a hill, across and down.",
                   "**Is Dev correct? Explain what the graph shows."],
             qtext="The graph shows Dev's distance from home, in meters, versus time, in minutes: (0, 0), (10, 800), (25, 800), (35, 0). Dev says it shows him walking up a hill, across and down. Is Dev correct? Explain what the graph shows.",
             fig=S(G_DEV, inches=5.6, pt=18, reserve=0.75), fig_a=S(G_DEV_A, inches=3.4, pt=16, reserve=0.85),
             steps=["0 to 10 minutes: walks 800 meters away", "10 to 25 minutes: stays 800 meters away",
                    "25 to 35 minutes: walks back home"],
             answer="No. It shows his distance from home.",
             check=("many", over(DEV, 0, 10, "inc"), over(DEV, 10, 25, "con"), over(DEV, 25, 35, "dec"), ("eq", _n(DEV[0][1]), "0"),
                    ("eq", _n(DEV[1][1]), "800"), ("eq", _n(DEV[2][1]), "800"), ("eq", _n(DEV[-1][1]), "0")),
             wrong="'yes' — the graph read as a picture of the path he walked, not his distance versus time [Notes I: read the graph from left to right]"),
    ],

    # The six: a three-piece graph in a matching grid (1); a graph that starts by decreasing (2); a five-piece graph,
    # select all the increasing intervals (3); a smooth curve (4); a written description, its constant interval (5);
    # a graph to describe in writing (6).
    independent=[
        dict(stem="Is the reservoir's water level increasing, decreasing or constant over each interval? Mark one box in each row.",
             fig=SET1, fig_key=SET1K,
             answer="0 to 4 days: increasing.  4 to 10 days: decreasing.  10 to 14 days: constant.",
             why="0 to 4 days: the level rises from 30 to 50 feet. 4 to 10 days: it falls from 50 to 20 feet. 10 to 14 days: it stays at 20 feet.",
             check=("many", over(RES, 0, 4, "inc"), over(RES, 4, 10, "dec"), over(RES, 10, 14, "con")), space=0.2),
        dict(stem="Identify where the laptop's battery charge is decreasing, constant and increasing.",
             fig=PP(LAP, (0, 7), (0, 100), "hours", "percent", ys=10, ystep=2, inches=3.2, aspect=0.7),
             answer="Decreasing from 0 to 3 hours; constant from 3 to 5 hours; increasing from 5 to 7 hours.",
             why="From 0 to 3 hours the charge falls from 90 to 30 percent; from 3 to 5 hours it stays at 30 percent; from 5 to 7 hours it rises to 80 percent.",
             check=("many", over(LAP, 0, 3, "dec"), over(LAP, 3, 5, "con"), over(LAP, 5, 7, "inc")), space=0.6),
        dict(stem="Select all the intervals over which the hiker's elevation is increasing.",
             fig=PP(HIKE, (0, 9), (0, 800), "hours", "meters", ys=100, ystep=2, inches=3.6,
                    names=[None, None, "", None, None, None]),
             choices=["From 4 to 5 hours", "From 3 to 4 hours", "From 5 to 7 hours", "From 0 to 3 hours", "From 7 to 9 hours"],
             correct=[2, 3], answer="C, D",
             why="The graph rises from 0 to 3 hours (300 to 500 meters) and from 5 to 7 hours (400 to 700 meters). It is level from 3 to 4 hours and falls from 4 to 5 hours and from 7 to 9 hours.",
             errors={"A": "a falling piece read as rising, from the right [Notes I: read the graph from left to right]", "B": "the level piece at the top read as increasing [Notes III: constant is slope 0]", "E": "the highest point, at 7 hours, taken to start an increase [Notes I: read the graph from left to right]"},
             check=("many", over(HIKE, 0, 3, "inc"), over(HIKE, 5, 7, "inc"), notover(HIKE, 3, 4, "inc"),
                    notover(HIKE, 4, 5, "inc"), notover(HIKE, 7, 9, "inc")), space=0.2),
        dict(stem="Identify where the soup's temperature is increasing and where it is decreasing.",
             fig=figs.plane((0, 10), (0, 80), ys=10, ystep=2, xname="minutes", yname="degrees Celsius",
                            curves=[figs.curve("U", -2, 5, 70, x=(0, 10), marks=[(0, 20, None), (5, 70, None), (10, 20, None)])],
                            inches=3.6),
             answer="Increasing from 0 to 5 minutes; decreasing from 5 to 10 minutes.",
             why="The curve rises from (0, 20) to its highest point, (5, 70), and falls from there to (10, 20).",
             check=("many", arc(-2, 5, 70, 0, 10), at(-2, 5, 70, 0, 20), at(-2, 5, 70, 10, 20)), space=0.6),
        dict(stem="A submarine dives to a depth of 60 meters in the first 4 minutes. It stays at that depth until minute 14 and then rises. Over which interval is its depth constant?",
             answer="From 4 to 14 minutes.",
             why="The depth is 60 meters from minute 4 to minute 14: name the interval by its times, not by the depth, 60.",
             check=("many", ("eq", sl(SUB5[1], SUB5[2]), "0"), ("true", "(" + sl(SUB5[0], SUB5[1]) + ") != 0"),
                    ("true", "(" + sl(SUB5[2], SUB5[3]) + ") != 0")), space=0.6),
        dict(stem="Write a description of the graph of a hiker's elevation.",
             fig=PP(HIKE2, (0, 6), (0, 700), "hours", "meters", ys=100, ystep=2, inches=3.0, names=[("(0, 300)", "dr"), None, None, None]),
             answer="The elevation rises from 300 meters to 600 meters in the first 2 hours. It stays at 600 meters from hour 2 to hour 5, and it falls to 200 meters from hour 5 to hour 6.",
             why="Read from left to right: rising from 0 to 2 hours, level from 2 to 5 hours, falling from 5 to 6 hours.",
             check=("many", over(HIKE2, 0, 2, "inc"), over(HIKE2, 2, 5, "con"), over(HIKE2, 5, 6, "dec")), space=1.0),
    ],

    bank=BANK(BANK_A),
    additional=BANK(BANK_B),

    te=dict(
        must="Students analyze a real-world graph or written description of a function of two quantities and identify where it is increasing, decreasing or constant. They also write a description of a graph (MA.8.F.1.3, Clarification 2).",
        must_not="Every function is continuous, as the benchmark requires. An interval is named by its x-values with their unit, never by its y-values and never past the graph's ends. No question asks what kind of curve a graph is, and sketching a graph from a description is taught in lesson 12.06.",
        materials="Whiteboards and markers. On this 43-minute day, skip whiteboard question 8 first (the missing y-value) and then whiteboard question 7 (the plane). Shorten the warm-up to 4 minutes, and the Independent Set goes home. Do not cut whiteboard questions 5 and 6 (the two votes), question 4 (the ball's curve) or question 9.",
        variation="Whiteboard questions 1 and 2 read one graph, and only the question changes (constant, then decreasing). The pattern breaks at question 3, which has two increasing intervals, and question 4 is the day's only curve. Questions 5 and 6 are the two votes, question 7 is a written description with the plane's height as the extra number, question 8 runs backwards from two points and the kinds of the pieces, and question 9 is written. The Independent Set gives a matching grid, a graph that starts by decreasing, a select-all on a five-piece graph, a curve, a description and a graph to describe.",
        audit=["Every interval is re-derived by sympy at build time from the slopes of the pieces between its corner points, and each answer is checked to be the whole interval: the pieces just outside it are of another kind. Every arc is checked by the sign of its derivative on the graph's own x-values, and every marked point on an arc is checked on its equation. Every graph is drawn from its corner points by u12/figs12.py, which refuses a corner off the grid."],
        changes=["Built from the benchmark, the B1G-M and the unit's Lesson Outlines, §12.04+05, with the plan's numbers for the warm-up, the Notes, the Examples and the nine whiteboard questions."],
        read_first=[
            "The 43-minute day (Wed 3 Feb). The kit's timing table must total 53, so the table is the full lesson, and the cut is under Materials in the Lesson Plan: whiteboard question 8 first, then question 7. Neither cut is a vote, and question 4 (the only curve) stays.",
            "Standing decision 8 holds every page: continuous functions of real-world quantities, read from left to right; an interval is named by its x-values with their unit, never by its y-values and never past the graph's ends. Where one piece meets the next, the corner belongs to both, and no question turns on it. A smooth curve appears only where the answer is increasing or decreasing.",
            "Example 2 is the only place before whiteboard question 9 where writing a description of a graph (the benchmark's clarification) is taught, so it is not cut. 'Steeper means faster' is lesson 12.06's and is not said today."],
    ),
)
