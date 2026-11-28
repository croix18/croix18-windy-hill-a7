"""A7 Unit 10 practice: the independent check.   python3 verify.py   (reads dump.json, written by u10_check.js)
Nothing of the engine's arithmetic is trusted here. Every question is read back from the HTML a student sees — its words, its
math, its tables, its graphs' SVG, its choices — and worked again exactly in sympy: a table's rate of change and its value at
x = 0 (and whether it is proportional), the select-all's equations put at x = 0, which of four graphs is a line through the
origin (its dots on one line through (0, 0), or its drawn line's own b), two points' slope, a story graph's slope from its two
marked points and the meaning its key names, a slope triangle scaled, the line to graph read from its equation and its grid
points counted, a story's table and its segment's ends, a money equation's two numbers and the meanings keyed to them, a story
table's slope and its start, an equation's slope and what its key sentence says, a graph's or a table's or two points' or a
story's equation. Then every worked line and every Hint step ("What is 15 − 12?"): each chain of numbers joined by = is true;
every all-multiple-choice wrong answer (never the key, never twice, at least three) and every wrong line to graph (never the
key, never twice). Ruling 43 is held from the specs themselves (shown10.py reads l01–l10.py and unit.py again): no set asks a
line, two points, a table, a story, a curve or a slope triangle a lesson, the review or the practice paper showed. Finally the
test itself (a7/build/u10/unit.py): the page has its sections, in its order, with its points (ruling 49: the test is a random
set of this page)."""
import json, os, re, sys
from fractions import Fraction as Fr
import sympy as sp
from sympy import Rational as Q
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, rationalize

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import shown10

DUMP = json.load(open(os.path.join(HERE, "dump.json"), encoding="utf-8"))
TR = standard_transformations + (implicit_multiplication_application, rationalize)
bad = []
def no(where, msg): bad.append("%s: %s" % (where, msg))
n = dict(keys=0, lines=0, claims=0, steps=0, graphs=0, tables=0, choices=0, lgwrong=0, shown=0, planes=0)

def text(h):
    t = re.sub(r'<span class="xdef"[^>]*>[\s\S]*?</span>', "", str(h or "")).replace("<i>", "").replace("</i>", "")
    t = re.sub(r'<span class="fr"><span class="nu">([^<]*)</span><span class="de">([^<]*)</span></span>', r"((\1)/(\2))", t)
    t = re.sub(r"<svg[\s\S]*?</svg>", " ", t)
    t = re.sub(r"<[^>]+>", "", t).replace("&nbsp;", " ").replace(" ", " ").replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")
    return re.sub(r"\s+", " ", t).strip()
def maths(h):
    """the kit's math spans of a piece of html, whole, as plain text"""
    s, out, k = str(h), [], 0
    while True:
        k = s.find('<span class="m"', k)
        if k < 0: return out
        depth, j = 0, k
        for m in re.finditer(r"<span\b|</span>", s[k:]):
            if m.group(0) == "</span>":
                depth -= 1
                if depth == 0: j = k + m.end(); break
            else: depth += 1
        out.append(text(s[s.index(">", k) + 1:j - 7])); k = j
def expr(t, letters=""):
    t = t.replace("−", "-").replace("·", "*").replace("÷", "/")
    t = re.sub(r"(\d),(?=\d{3}(?!\d))", r"\1", t)
    loc = {c: sp.Symbol(c) for c in letters}
    return parse_expr(t, local_dict=loc, transformations=TR)
def num(s):
    s = str(s).replace("−", "-").replace("$", "").replace(",", "").strip()
    return sp.Rational(sp.nsimplify(parse_expr(s, transformations=TR), rational=True))
def line(t):
    """'c = 3.50w + 1.50' → (y letter, x letter, m, b)"""
    m = re.match(r"^([A-Za-z])\s*=\s*(.+)$", t.strip())
    if not m: raise ValueError("not an equation: " + t)
    letters = sorted(set(re.findall(r"[a-z]", m.group(2))))
    if len(letters) > 1: raise ValueError("two letters: " + t)
    xv = letters[0] if letters else "x"; x = sp.Symbol(xv)
    e = sp.expand(expr(m.group(2), xv))
    if sp.degree(e, x) > 1: raise ValueError("not a line: " + t)
    return m.group(1), xv, sp.Rational(e.coeff(x, 1)), sp.Rational(e.coeff(x, 0))
def pairs(s):
    return [(num(a), num(b)) for a, b in re.findall(r"\((−?-?[\d.,]+), (−?-?[\d.,]+)\)", s)]
def slope(P, R2): return (R2[1] - P[1]) / (R2[0] - P[0])
def table(html):
    t = re.search(r'<table class="vt">([\s\S]*?)</table>', html or "")
    if not t: return None
    n["tables"] += 1
    rows = []
    for name, body in re.findall(r'<tr><th scope="row">([\s\S]*?)</th>([\s\S]*?)</tr>', t.group(1)):
        vals = [None if cls == "tblank" else num(text(c)) for cls, c in re.findall(r'<td(?: class="([^"]*)")?>([\s\S]*?)</td>', body)]
        rows.append((text(name), vals))
    return rows
def linear(xs, ys, where):
    m = slope((xs[0], ys[0]), (xs[1], ys[1]))
    for i in range(1, len(xs)):
        if slope((xs[i - 1], ys[i - 1]), (xs[i], ys[i])) != m: no(where, "the table is not linear")
    return m, ys[0] - m * xs[0]
def ktext(q):
    return shown10.kstr(Fr(int(q.p), int(q.q)))

# ---------------------------------------------------------------- every claim in a line of work, and every Hint step
def claims(where, h):
    t = text(h).replace("−", "-")
    t = re.sub(r"\.(?=\s|$)", ";", t)
    for m in re.finditer(r"[\d.()+\-*/·÷,\s]*\d[\d.()+\-*/·÷,\s=]*", t):
        run = m.group(0)
        if "=" not in run: continue
        before, after = t[:m.start()].rstrip(), t[m.end():].lstrip()
        if re.search(r"(^|[^A-Za-z])[A-Za-z]$|[□’']$", before) or re.match(r"[A-Za-z□](?![A-Za-z])", after): continue
        run = re.sub(r",(?!\d{3}(?!\d))", " ", run)
        def trim(x):
            x = x.strip()
            if x.startswith("(") and ")" not in x: x = x.lstrip("(")
            if x.endswith(")") and "(" not in x: x = x.rstrip(")")
            return x.strip()
        segs = [trim(x) for x in run.split("=")]
        if any(not x for x in segs): continue
        try: vals = [sp.nsimplify(expr(x), rational=True) for x in segs]
        except Exception: continue
        if any(v.free_symbols for v in vals): continue
        n["claims"] += 1
        if any(v != vals[0] for v in vals): no(where, "a false claim: %s  «%s»" % (run.strip(), t[:140]))
def check_sol(where, sol):
    for i, l in enumerate(sol or []):
        n["lines"] += 1
        say = l["say"] if isinstance(l, dict) else l
        claims(where + " line %d" % (i + 1), say)
        if isinstance(l, dict) and l.get("ex"): claims(where + " line %d ex" % (i + 1), l["ex"])
def check_steps(where, steps):
    for s in steps or []:
        n["steps"] += 1
        a = str(s["ask"]); wi = a.lower().rfind("what is "); q2 = a.find("?", wi) if wi >= 0 else -1
        runs = [r for r in (maths(a[wi:q2]) if wi >= 0 and q2 >= 0 else []) if not re.search(r"[a-z]", r) and re.search(r"\d", r)]
        if runs:
            try: v = sp.nsimplify(expr(runs[-1]), rational=True)
            except Exception: continue
            if v != num(s["ans"]): no(where, "a Hint step asks %s; its answer is %s" % (runs[-1], s["ans"]))
def check_choices(where, p, key_text):
    ch = [text(c) for c in (p.get("choices") or [])]
    n["choices"] += len(ch)
    if len(ch) < 3: no(where, "fewer than three wrong answers for the paper: %s" % ch)
    if len(set(ch)) != len(ch): no(where, "two wrong answers the same")
    if text(key_text) in ch: no(where, "a wrong answer is the key: %s" % text(key_text))

SHOWN, U = shown10.shown()
def held43(where, lines=(), pts=(), tab=None, story=(), curves=(), tri=None, drawn=(), marked=()):
    for m, b in lines:
        k = shown10.linekey(Fr(int(m.p), int(m.q)), Fr(int(b.p), int(b.q)))
        if k in SHOWN["lines"]: n["shown"] += 1; no(where, "the line y = %sx + %s, which %s showed" % (m, b, SHOWN["lines"][k]))
    for m, b in drawn:
        k = shown10.linekey(Fr(int(m.p), int(m.q)), Fr(int(b.p), int(b.q)))
        if k in SHOWN["drawn"]: n["shown"] += 1; no(where, "draws the line y = %sx + %s, which %s drew" % (m, b, SHOWN["drawn"][k]))
    fr = lambda P: (Fr(int(P[0].p), int(P[0].q)), Fr(int(P[1].p), int(P[1].q)))
    for P, R2 in pts:
        k = shown10.ptskey(fr(P), fr(R2))
        if k in SHOWN["pts"]: n["shown"] += 1; no(where, "the points %s and %s, which %s showed" % (P, R2, SHOWN["pts"][k]))
    for P, R2 in marked:
        k = shown10.ptskey(fr(P), fr(R2))
        if k in SHOWN["marked"]: n["shown"] += 1; no(where, "marks %s and %s, which %s marked" % (P, R2, SHOWN["marked"][k]))
    if tab:
        k = shown10.tabkey([fr(P) for P in zip(*tab)])
        if k in SHOWN["tables"]: n["shown"] += 1; no(where, "the table %s, which %s showed" % (k, SHOWN["tables"][k]))
    for nums in story:
        w = shown10.story_hit([ktext(v) for v in nums], SHOWN["stories"])
        if w: n["shown"] += 1; no(where, "a story with the numbers %s, which %s told" % ([str(v) for v in nums], w))
    for a in curves:
        if ktext(a) in SHOWN["curves"]: n["shown"] += 1; no(where, "the curve y = %sx², which %s showed" % (a, SHOWN["curves"][ktext(a)]))
    if tri and tri in SHOWN["tris"]: n["shown"] += 1; no(where, "the slope triangle %s, which %s showed" % (tri, SHOWN["tris"][tri]))

def plane(where, html):
    """the plane's window, its drawn line(s) from their own m and b, its points and their names, its triangle"""
    m = re.search(r'data-win="([^"]+)" data-px="([^"]+)"', html or "")
    if not m: no(where, "no plane"); return None
    n["planes"] += 1
    x0, x1, y0, y1, ys = [Fr(v) for v in m.group(1).split()]; k = Fr(m.group(2))
    ls = [(num(a), num(b), [Fr(v) for v in (c, d, e, f)]) for a, b, c, d, e, f in re.findall(r'<line class="ln1" data-line="\d+" data-m="([^"]+)" data-b="([^"]+)" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/>', html)]
    for mm, bb, seg in ls:
        for px, py in ((seg[0], seg[1]), (seg[2], seg[3])):
            xv = x0 + px / k; yv = y1 - py / k * ys
            if abs(float(mm) * float(xv) + float(bb) - float(yv)) > (abs(float(mm)) + 1) * float(ys) * 0.06 / float(k) + 1e-6: no(where, "a drawn line is off its equation")
    names = [(num(a), num(b), t) for a, b, t in re.findall(r'<text class="plab" data-for="(-?[\d./]+),(-?[\d./]+)"[^>]*>([^<]*)</text>', html)]
    for a, b, t in names:
        if pairs(t) != [(a, b)]: no(where, "a point's name %s is not its numbers" % t)
    dots = [(num(a), num(b)) for a, b in re.findall(r'<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)"', html)]
    tri = re.search(r'<path class="tri" d="M([-\d.]+) ([-\d.]+)H([-\d.]+)V([-\d.]+)"/>', html)
    T = None
    if tri:
        a, b, c, d = [Fr(v) for v in tri.groups()]
        T = (round(float((b - d) / k * ys)), round(float((c - a) / k)))
    return dict(win=(x0, x1, y0, y1, ys), lines=[(mm, bb) for mm, bb, _ in ls], names=names, dots=dots, tri=T)

def lgraph(where, p, want, story=False):
    """a line to graph, to the contract: its line, its grid, its key's grid points, its key text, its wrong lines"""
    g = p["grid"]; L = (num(p["lineSpec"]["m"]), num(p["lineSpec"]["b"]))
    if L != want: no(where, "the line to graph is y = %sx + %s; the question gives %s" % (L[0], L[1], want))
    xs, ys = Q(g.get("xs", 1)), Q(g.get("ys", 1))
    dom = p.get("domain") or [g["x"][0], g["x"][1]]
    gp = [(Q(x), L[0] * x + L[1]) for x in range(int(dom[0]), int(dom[1]) + 1) if (L[0] * x + L[1]) % ys == 0 and g["y"][0] <= L[0] * x + L[1] <= g["y"][1] and Q(x) % xs == 0]
    if len(gp) < 2: no(where, "fewer than two of the key's points on grid intersections")
    m = re.match(r"^lgraph:(-?[\d./]+),(-?[\d./]+)\|(-?[\d./]+),(-?[\d./]+)$", p["keyText"] or "")
    if not m: no(where, "the key text %s" % p["keyText"])
    else:
        A, B = (num(m.group(1)), num(m.group(2))), (num(m.group(3)), num(m.group(4)))
        if A[1] != L[0] * A[0] + L[1] or B[1] != L[0] * B[0] + L[1]: no(where, "the key's points are off its line")
        if p.get("domain") and (A[0] != p["domain"][0] or B[0] != p["domain"][1]): no(where, "the key text is not the segment's ends")
    seen = [L]
    for c in p.get("choices") or []:
        n["lgwrong"] += 1; W = (num(c["m"]), num(c["b"]))
        if W in seen: no(where, "a wrong line is the key or another wrong line: %s" % (c,))
        seen.append(W)
        pts = [x for x in range(int(dom[0]), int(dom[1]) + 1) if (W[0] * x + W[1]) % ys == 0 and g["y"][0] <= W[0] * x + W[1] <= g["y"][1]]
        if len(pts) < 2: no(where, "a wrong line cannot be drawn on the grid: %s" % (c,))
    if len(p.get("choices") or []) < (3 if story else 1): no(where, "too few named wrong lines")
    return gp

# ---------------------------------------------------------------- every set
q1prop = 0
for S in DUMP["sets"]:
    if os.environ.get("U10_FAST") and bad: break           # plant_check.py: the first set that fails is enough
    seed = S["seed"]
    for it in S["items"]:
        q = it["q"]; w = "set %d Q%d" % (seed, q); st = text(it["stem"]); M = maths(it["stem"])
        try:
            parts = it["parts"]
            if q == 1:
                p = parts[0]; (xn, xs), (yn, ys) = table(it["fig"]); m, b = linear(xs, ys, w)
                if 0 in xs: no(w, "a pair for x = 0")
                key = p["keyText"]; n["keys"] += 1; q1prop += b == 0
                if num(key[0]) != b or key[1] != ("yes" if b == 0 else "no"): no(w, "the table gives y = %s at x = 0 (%s); the key %s" % (b, "proportional" if b == 0 else "not", key))
                check_sol(w, p["sol"]); check_steps(w, p["steps"]); check_choices(w, p, p["key"]); held43(w, lines=[(m, b)], tab=(xs, ys))
            elif q == 2:
                right = []
                for i, o in enumerate(it["opts"]):
                    if i < 4:
                        _, _, m, b = line(maths(o)[0])
                        if b == 0: right.append(i)
                        if not (abs(m) == 1 and b == 0): held43(w, lines=[(m, b)])
                    else:
                        t = text(o); amts = [num(v) for v in re.findall(r"\$?(\d+(?:\.\d+)?)", t)]
                        if " plus " not in t: right.append(i)
                        held43(w, story=[amts])
                if right != it["correct"] or not 2 <= len(right) <= 3: no(w, "the proportional options are %s; the key %s" % (right, it["correct"]))
                check_sol(w, it.get("sol"))
            elif q == 3:
                figs = re.findall(r'<figure class="g4"><figcaption>Graph ([A-D])</figcaption><svg[^>]*data-win="([^"]+)"[^>]*>([\s\S]*?)</svg>', it["fig"])
                props = []
                for L_, win, body in figs:
                    n["graphs"] += 1
                    ln = re.search(r'<line class="ln1" data-m="([^"]+)" data-b="([^"]+)"', body); cv = re.search(r'data-a="([^"]+)"', body)
                    dots = [(num(a), num(b)) for a, b in re.findall(r'<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)"', body)]
                    if ln: mm, bb = num(ln.group(1)), num(ln.group(2)); props.append(bb == 0); held43(w, drawn=[(mm, bb)])
                    elif cv: props.append(False); held43(w, curves=[num(cv.group(1))])
                    else:
                        r0 = dots[0][1] / dots[0][0] if dots[0][0] != 0 else None
                        props.append(r0 is not None and all(P[0] != 0 and P[1] / P[0] == r0 for P in dots))
                        held43(w, marked=[(dots[i], dots[j]) for i in range(len(dots)) for j in range(i + 1, len(dots))])
                if len(figs) != 4 or len(set(f[1] for f in figs)) != 1: no(w, "not four graphs on the same scales")
                if [i for i, v in enumerate(props) if v] != [it["correct"]]: no(w, "the proportional graphs are %s; the key %s" % ([i for i, v in enumerate(props) if v], it["correct"]))
                check_sol(w, it.get("sol"))
            elif q in (4, 15):
                p = parts[0]; P = pairs(st)
                if len(P) != 2: raise ValueError("two points not read")
                m = slope(P[0], P[1]); b = P[0][1] - m * P[0][0]
                if q == 4:
                    if num(p["keyText"]) != m: no(w, "the slope is %s; the key %s" % (m, p["keyText"]))
                else:
                    _, _, km, kb = line("y = " + p["keyText"])
                    if (km, kb) != (m, b): no(w, "the line is y = %sx + %s; the key %s" % (m, b, p["keyText"]))
                n["keys"] += 1; check_sol(w, p["sol"]); check_steps(w, p["steps"]); check_choices(w, p, p["key"]); held43(w, lines=[(m, b)], pts=[(P[0], P[1])])
            elif q in (5, 14):
                p = parts[0]; (xn, xs), (yn, ys) = table(it["fig"]); m, b = linear(xs, ys, w)
                if q == 5:
                    if num(p["keyText"]) != m: no(w, "the table's slope is %s; the key %s" % (m, p["keyText"]))
                else:
                    _, _, km, kb = line("y = " + p["keyText"])
                    if (km, kb) != (m, b): no(w, "the table's line is y = %sx + %s; the key %s" % (m, b, p["keyText"]))
                n["keys"] += 1; check_sol(w, p["sol"]); check_steps(w, p["steps"]); check_choices(w, p, p["key"]); held43(w, lines=[(m, b)], tab=(xs, ys))
            elif q == 6:
                pa, pb = parts; pl = plane(w, it["fig"])
                (a1, b1, _), (a2, b2, _) = pl["names"][:2]; m = slope((a1, b1), (a2, b2))
                if pl["lines"] and (b1 != pl["lines"][0][0] * a1 + pl["lines"][0][1] or b2 != pl["lines"][0][0] * a2 + pl["lines"][0][1]): no(w, "a marked point is off the line")
                if num(pa["keyText"]) != m or m == 0: no(w + "a", "the marked points give the slope %s; the key %s" % (m, pa["keyText"]))
                key_b = pb["opts"][pb["correct"]]      # falling: the amount lost every unit; rising (ruling 7): the amount added
                want_b = r"(loses|burns|spends|eat|comes down|melt|goes down|shrinks)\b.*every [a-z]+$" if m < 0 else r"(added|gains|grows|rises|climbs|deeper)\b.*every [a-z]+$"
                if not re.search(want_b, key_b) or re.search(r"\btakes?\b", key_b): no(w + "b", "the key is not the amount %s every unit of time: %s" % ("lost" if m < 0 else "added", key_b))
                n["keys"] += 2; check_sol(w + "a", pa["sol"]); check_steps(w + "a", pa["steps"]); check_choices(w + "a", pa, pa["key"]); check_sol(w + "b", pb["sol"])
                held43(w, lines=pl["lines"], story=[[pl["lines"][0][1], -pl["lines"][0][0]], [b1, b2, a1, a2]])
            elif q == 7:
                p = parts[0]; pl = plane(w, it["fig"]); rise, run = pl["tri"]; mm = pl["lines"][0][0]
                if Q(rise, run) != mm: no(w, "the triangle's rise over run is not the line's slope")
                hm = re.search(r"horizontal side of (\d+)\.", st); vm = re.search(r"vertical side of (\d+)\.", st)
                ans = Q(int(hm.group(1)) * rise, run) if hm else Q(int(vm.group(1)) * run, rise)
                if num(p["keyText"]) != ans or not ans.is_integer: no(w, "the larger triangle's side is %s; the key %s" % (ans, p["keyText"]))
                n["keys"] += 1; check_sol(w, p["sol"]); check_steps(w, p["steps"]); check_choices(w, p, p["key"]); held43(w, lines=pl["lines"], tri="%d,%d" % (rise, run))
            elif q == 8:
                p = parts[0]; _, _, m, b = line(M[0]); g = p["grid"]
                if not (g["x"][0] == -g["x"][1] and g["y"][0] == -g["y"][1] and 6 <= g["x"][1] <= 8): no(w, "the grid is %s by %s" % (g["x"], g["y"]))
                lgraph(w, p, (m, b)); check_sol(w, p["sol"]); check_steps(w, p["steps"]); held43(w, lines=[(m, b)]); n["keys"] += 1
            elif q == 9:
                pa, pb = parts; sents = re.split(r"(?<=\.)\s+", st)
                S0 = num(re.search(r"(\d[\d,]*(?:\.\d+)?)", sents[0]).group(1)); r = num(re.search(r"(\d[\d,]*(?:\.\d+)?)", sents[1]).group(1))
                down = bool(re.search(r"\b(loses|melts|uses|drink)\b", sents[1])); m = -r if down else r
                (xn, xs), (yn, ys) = table(it["fig"])
                want = [S0 + m * x for x in xs]
                if [num(v) for v in pa["keyText"]] != want: no(w + "a", "the story gives %s; the key %s" % (want, pa["keyText"]))
                if any(v < 0 for v in want): no(w + "a", "a value below 0")
                gp = lgraph(w + "b", pb, (m, S0), story=True)
                g = pb["grid"]
                # a falling story ends where the amount reaches 0; a growing one runs over the whole window, to its right edge (ruling 44)
                xe = S0 / r if down else Q(g["x"][1])
                if pb.get("domain") != [0, int(xe)] or not xe.is_integer or (not down and not 6 <= xe <= 10): no(w + "b", "the domain is %s; the story runs from 0 to %s" % (pb.get("domain"), xe))
                top = S0 if down else S0 + m * xe          # ruling 21: 1 to 3 spare grid lines over the top; a falling story 1 to 3 spare columns too
                spare_x = g["x"][1] - xe
                if (not (1 <= spare_x <= 3 or (g["x"][1] == 6 and spare_x > 0)) if down else spare_x != 0) or not (1 <= (g["y"][1] - top) / g["ys"] <= 3): no(w + "b", "the window is not the graph with its spare lines: %s by %s, the graph to (%s, %s)" % (g["x"], g["y"], xe, top))
                if "percent" in it["stem"] and (g["y"][1] > 100 or top > 100): no(w + "b", "a charge past 100 percent (ruling 46): the grid to %s" % g["y"][1])
                n["keys"] += 2; check_sol(w + "a", pa["sol"]); check_steps(w + "a", pa["steps"]); check_choices(w + "a", pa, pa["key"]); check_sol(w + "b", pb["sol"]); check_steps(w + "b", pb["steps"])
                held43(w, lines=[(m, S0)], story=[[S0, r]])
            elif q == 10:
                yv, xv, m, b = line(M[0]); pa, pb = parts
                first = bool(re.match(r"^[a-z] = [\d.,]+ [+−-] ", text(M[0])))          # ruling 7: b first, asked in the order written
                if m == 1 or b == 0: no(w, "a slope of 1 or a y-intercept of 0 (ruling 17)")
                pm, pbp = (pb, pa) if first else (pa, pb)
                if num(text(pm["line"])) != m or num(text(pbp["line"])) != b: no(w, "the parts are not the slope's number and the y-intercept's, in the order written")
                ka, kb = pm["opts"][pm["correct"]], pbp["opts"][pbp["correct"]]
                if not re.match(r"^The amount each .+ adds to the cost$", ka): no(w + pm["label"], "the slope's key is %s" % ka)
                if not re.search(r"\bno |\b0 |before (?:the|any)\b", kb): no(w + pbp["label"], "the y-intercept's key is %s" % kb)
                n["keys"] += 2; check_sol(w + "a", pa["sol"]); check_sol(w + "b", pb["sol"]); held43(w, lines=[(m, b)], story=[[m, b]])
            elif q == 11:
                pa, pb = parts; (xn, xs), (yn, ys) = table(it["fig"]); m, b = linear(xs, ys, w)
                if 0 in xs: no(w, "a pair for x = 0")
                if num(pa["keyText"]) != m: no(w + "a", "the slope is %s; the key %s" % (m, pa["keyText"]))
                if num(pb["keyText"]) != b or b <= 0: no(w + "b", "the start is %s; the key %s" % (b, pb["keyText"]))
                if not text(pa["unit"]) or not text(pb["unit"]): no(w, "a box without its unit after it")
                n["keys"] += 2
                for p in (pa, pb): check_sol(w + p["label"], p["sol"]); check_steps(w + p["label"], p["steps"]); check_choices(w + p["label"], p, p["key"])
                held43(w, lines=[(m, b)], tab=(xs, ys), story=[[abs(m), b]])
            elif q == 12:
                yv, xv, m, b = line(M[0]); said = num(re.search(r"What does the slope, (−?-?[\d.]+), mean\?", st).group(1))
                if said != m: no(w, "the slope named is %s; the equation's is %s" % (said, m))
                if (m, b) == (Q(9, 5), 32): no(w, "F = 1.8C + 32")
                key = text(it["opts"][it["correct"]]).replace("−", "-")
                km = re.match(r"^For every increase of 1 [a-z ]+?, the .+? (increases|decreases) (-?[\d.]+)\b", key)
                if not km or num(km.group(2)) != abs(m) or (km.group(1) == "increases") != (m > 0): no(w, "the key sentence does not say the slope: %s" % key)
                n["keys"] += 1; check_sol(w, it.get("sol")); held43(w, lines=[(m, b)], story=[[abs(m), b]])
            elif q == 13:
                p = parts[0]; pl = plane(w, it["fig"]); (a1, b1, _), (a2, b2, _) = pl["names"][:2]
                m = slope((a1, b1), (a2, b2)); b = b1 - m * a1
                if (m, b) != pl["lines"][0]: no(w, "the marked points are not on the drawn line")
                _, _, km, kb = line("y = " + p["keyText"])
                if (km, kb) != (m, b): no(w, "the graph's line is y = %sx + %s; the key %s" % (m, b, p["keyText"]))
                n["keys"] += 1; check_sol(w, p["sol"]); check_steps(w, p["steps"]); check_choices(w, p, p["key"]); held43(w, lines=[(m, b)])
            elif q == 16:
                p = parts[0]; story = st[:st.index(" Write an equation")]
                ask = re.search(r"Write an equation for (?:the|her|its) [a-z ]*?([a-z]), in [a-z]+, .*?\b([a-z]) [a-z]+\.$", st)
                toks = re.findall(r"(\$)?(\d[\d,]*(?:\.\d+)?)(-hour| [a-z]+)?", story)
                X_ = [num(v) for d, v, u in toks if not d and re.match(r"^-?(hour|hours|minutes|weeks|sessions|months)$", u.strip())]
                Y_ = [num(v) for d, v, u in toks if d or not re.match(r"^-?(hour|hours|minutes|weeks|sessions|months)$", u.strip())]
                if len(X_) != 2 or len(Y_) != 2: raise ValueError("the two moments are not read: " + story)
                m = slope((X_[0], Y_[0]), (X_[1], Y_[1])); b = Y_[0] - m * X_[0]
                yv, xv, km, kb = line(ask.group(1) + " = " + p["keyText"])
                if (km, kb) != (m, b) or xv != ask.group(2): no(w, "the story's line is %s = %s%s + %s; the key %s" % (ask.group(1), m, ask.group(2), b, p["keyText"]))
                n["keys"] += 1; check_sol(w, p["sol"]); check_steps(w, p["steps"]); check_choices(w, p, p["key"])
                held43(w, lines=[(m, b)], story=[[X_[0], Y_[0], X_[1], Y_[1]], [abs(m), b]])
        except Exception as e:
            no(w, "could not check: %r" % (e,))

# ---------------------------------------------------------------- the test itself: the practice is its blueprint (ruling 49)
paper = U["assessment"]["forms"]["practice"]
if [s["title"] for s in paper] != DUMP["TITLES"]: no("the test", "its sections %s are not the practice's %s" % ([s["title"] for s in paper], DUMP["TITLES"]))
pts = sum(len(it.get("parts", [])) or 1 for s in paper for it in s["items"])
if pts != U["assessment"]["total"] or pts != 20: no("the test", "its points add to %d, not %d" % (pts, U["assessment"]["total"]))
want_pts = [sum(len(it.get("parts", [])) or 1 for it in s["items"]) for s in paper]
if want_pts != [U["assessment"]["tracker"][b] for b in U["assessment"]["tracker_order"]]: no("the test", "its sections' points are not its tracker's")
for G in DUMP["sets"][:300]:
    mine = [len(it["parts"]) if it["type"] == "parts" else 1 for it in G["items"]]
    theirs = [len(it.get("parts", [])) or 1 for s in paper for it in s["items"]]
    if mine != theirs: no("set %d" % G["seed"], "its parts %s are not the test's %s" % (mine, theirs))
share = q1prop / max(1, len(DUMP["sets"]))
if len(DUMP["sets"]) >= 300 and not 0.18 <= share <= 0.34: no("Q1", "%d%% proportional, not about one in four" % round(100 * share))

print("%d sets: %d keys worked again, %d worked lines (%d claims) and %d Hint steps read back, %d small graphs, %d planes, %d tables, %d paper wrong answers, %d wrong lines to graph; ruling 43 from the specs: %d lines, %d point pairs, %d tables, %d stories, %d curves, %d slope triangles — %d hits; the test's %d questions and %d points matched: %s"
      % (len(DUMP["sets"]), n["keys"], n["lines"], n["claims"], n["steps"], n["graphs"], n["planes"], n["tables"], n["choices"], n["lgwrong"], len(SHOWN["lines"]), len(SHOWN["pts"]), len(SHOWN["tables"]), len(SHOWN["stories"]), len(SHOWN["curves"]), len(SHOWN["tris"]), n["shown"],
         sum(len(s["items"]) for s in paper), pts, "ALL SOUND" if not bad else "%d PROBLEMS" % len(bad)))
for b in bad[:40]: print("  " + b)
sys.exit(1 if bad else 0)
