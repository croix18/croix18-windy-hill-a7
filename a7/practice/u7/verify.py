"""A7 Unit 7 practice: the independent check.   python3 verify.py   (reads dump.json, written by u7_check.js)
Nothing of the engine's arithmetic is trusted here, nor u7_check.js's reading. Every question is read back from what a student
sees — its words, its tables, its graphs' drawn data (each line's own k, each marked dot, each axis number), its choices — and
worked again exactly in sympy: Q1 a table's missing costs from its one given pair, and the line to graph from them (through the
origin, over the whole window); Q2 which of four graphs is the stem's equation on its scaled axes; Q3 which lettered line passes
through "a every b"; Q4 and Q6 a table's y ÷ x; Q5 the constant from two bare marked points and the one true meaning; Q7 which
tables, graphs and descriptions are proportional; Q8 the pair that does not fit and what it should cost, and the one true
reason; Q9 which of two parallel lines passes through the origin; Q10, Q11, Q12 an equation from a table, a graph and a story,
and Q12(b) that equation solved for the other letter; Q13 the table from an equation, its last x found backward; Q14 two
constants and how much farther the faster goes; Q15 a value past the edge of the grid. Every key is compared with what the
page keys (the boxes' typed answers, the choice keyed). Then every worked line and every Hint step: each chain of numbers joined
by = is true, and a step's answer is the arithmetic it asks; every all-multiple-choice wrong answer (never the key, never twice,
at least three) and every wrong line to graph (never the key, never twice, crossing the window). Ruling 43 is held from the
specs themselves (shown7.py reads l01–l07.py and unit.py again): no set asks a line, two points, a table or a story a lesson,
the review or the practice paper showed. Finally the test itself (a7/build/u7/unit.py): the page has its sections, in its
order, with its points (ruling 49: the test is a random set of this page)."""
import json, os, re, sys, runpy
from fractions import Fraction as Fr
import sympy as sp
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, rationalize

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import shown7

DUMP = json.load(open(os.path.join(HERE, "dump.json"), encoding="utf-8"))
TR = standard_transformations + (implicit_multiplication_application, rationalize)
bad = []
NONE8 = re.compile(r"^none: (the cost is proportional( to the number of [a-z]+)?|cost ÷ [a-z]+ is the same for every pair)$")   # Q8(b)'s "none" on the paper, in words (rulings 51 and 30)
def no(where, msg): bad.append("%s: %s" % (where, msg))
n = dict(keys=0, lines=0, claims=0, steps=0, graphs=0, tables=0, choices=0, lgwrong=0, shown=0, planes=0, options=0)

def text(h):
    t = re.sub(r'<span class="fr"><span class="nu">([^<]*)</span><span class="de">([^<]*)</span></span>', r"((\1)/(\2))", str(h or ""))
    t = re.sub(r"<svg[\s\S]*?</svg>", " ", t)
    t = re.sub(r"<[^>]+>", "", t).replace("&nbsp;", " ").replace(" ", " ").replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")
    return re.sub(r"\s+", " ", t).strip()
def num(s):
    s = str(s).replace("−", "-").replace("$", "").replace(",", "").strip()
    m = re.match(r"^(-?)\(?\(?(\d+)\)?/\(?(\d+)\)?\)?$", s)
    if m: return (-1 if m.group(1) else 1) * sp.Rational(int(m.group(2)), int(m.group(3)))
    return sp.Rational(s)
def expr(t, letters=""):
    t = t.replace("−", "-").replace("·", "*").replace("÷", "/")
    t = re.sub(r"(\d),(?=\d{3}(?!\d))", r"\1", t)
    loc = {c: sp.Symbol(c) for c in letters}
    return parse_expr(t, local_dict=loc, transformations=TR)
def line_of(t):
    """'c = 8.5n' → (y letter, x letter, k, b)"""
    m = re.match(r"^([A-Za-z])\s*=\s*(.+)$", t.strip())
    if not m: raise ValueError("not an equation: " + t)
    rhs = m.group(2)
    letters = sorted(set(re.findall(r"[a-z]", rhs)))
    if len(letters) > 1: raise ValueError("two letters: " + t)
    x = letters[0] if letters else "x"
    e = sp.expand(expr(rhs, x)); X = sp.Symbol(x)
    if sp.degree(e, X) > 1: raise ValueError("not a line: " + t)
    return m.group(1), x, sp.Rational(e.coeff(X, 1)), sp.Rational(e.subs(X, 0))
def ktext(q):
    q = sp.Rational(q)
    if q.q == 1: return str(q.p)
    d = q.q
    while d % 2 == 0: d //= 2
    while d % 5 == 0: d //= 5
    if d == 1:
        s = format(sp.Float(q, 30), "f").rstrip("0")
        return s.rstrip(".") if "." in s else s
    return "%d/%d" % (q.p, q.q)
def same(a, b): return sp.Rational(a) == sp.Rational(b)

# ---------------------------------------------------------------- the figures, from their drawn data
def tables(html):
    out = []
    for t in re.finditer(r'(?:<figure class="tt"><figcaption>([^<]*)</figcaption>)?<table class="vt">([\s\S]*?)</table>', html or ""):
        rows = []
        for r in re.finditer(r'<tr><th scope="row">([\s\S]*?)</th>([\s\S]*?)</tr>', t.group(2)):
            cells = [None if c.group(1) == "tblank" else text(c.group(2)) for c in re.finditer(r'<td(?: class="([^"]*)")?>([\s\S]*?)</td>', r.group(2))]
            rows.append((text(r.group(1)), cells))
        out.append((t.group(1) or "", rows)); n["tables"] += 1
    return out
def vals(cells): return [None if c is None else num(c) for c in cells]
def planes(html):
    out = []
    for sv in re.finditer(r'<svg class="fig plane"[^>]*data-win="([^"]+)" data-px="([^"]+)" data-every="([^"]+)">([\s\S]*?)</svg>', html or ""):
        body = sv.group(4); n["planes"] += 1
        lines = [(m.group(1), num(m.group(2)), num(m.group(3))) for m in re.finditer(r'<line class="ln1(?: ln1b)?" data-line="([^"]+)" data-m="([^"]+)" data-b="([^"]+)"', body)]
        dots = [(num(m.group(1)), num(m.group(2))) for m in re.finditer(r'<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)"', body)]
        names = [m.group(1) for m in re.finditer(r'<text class="plab"[^>]*>([^<]*)</text>', body)]
        win = [num(v) for v in sv.group(1).split()]
        out.append(dict(win=win, lines=lines, dots=dots, names=names))
    return out
def smalls(html):
    out = []
    for f in re.finditer(r'<figure class="g4"><figcaption>Graph ([A-D])</figcaption><svg class="fig small"[^>]*data-win="([^"]+)"[^>]*>([\s\S]*?)</svg><span class="vh">([^<]*)</span>', html or ""):
        body = f.group(3); n["graphs"] += 1
        ln = re.search(r'<line class="ln1" data-m="([^"]+)" data-b="([^"]+)"', body); cv = re.search(r'data-a="([^"]+)"', body)
        dots = [(num(m.group(1)), num(m.group(2))) for m in re.finditer(r'<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)"', body)]
        out.append(dict(lab=f.group(1), win=f.group(2), line=(num(ln.group(1)), num(ln.group(2))) if ln else None, curve=num(cv.group(1)) if cv else None, dots=dots))
    return out
def ratio_all(xs, ys):
    k = ys[0] / xs[0]
    return k if all(y / x == k for x, y in zip(xs, ys)) else None

# ---------------------------------------------------------------- every claim in a line of work, and every Hint step
CHAIN = re.compile(r"[\d.()+\-*/·÷\s]*\d[\d.()+\-*/·÷\s=]*")
def claims(where, t):
    s = t.replace("−", "-").replace("$", "")
    s = re.sub(r"(\d),(?=\d{3}(?!\d))", r"\1", s)
    s = re.sub(r"\.(?=\s|$)", ";", s)
    for m in CHAIN.finditer(s):
        for run in re.split(r",\s+", m.group(0)):
            if "=" not in run: continue
            before, after = s[:m.start()].rstrip(), s[m.end():].lstrip()
            if re.search(r"(^|[^A-Za-z])[A-Za-z]$|[’']$", before) or re.match(r"^[A-Za-z](?![A-Za-z])", after): continue
            segs = [x.strip() for x in run.split("=")]
            segs = [x.lstrip("(") if x.startswith("(") and ")" not in x else x for x in segs]
            segs = [x.rstrip(")") if x.endswith(")") and "(" not in x else x for x in segs]
            if any(not x for x in segs): continue
            try: vs = [sp.Rational(sp.nsimplify(expr(x), rational=True)) for x in segs]
            except Exception: continue
            n["claims"] += 1
            if any(v != vs[0] for v in vs): no(where, "a claim is false: %s  «%s»" % (run.strip(), t[:140]))
def check_lines(where, sol):
    for i, l in enumerate(sol or []): n["lines"] += 1; claims("%s line %d" % (where, i + 1), l)
def check_steps(where, steps):
    for i, st in enumerate(steps or []):
        w = "%s step %d" % (where, i + 1); n["steps"] += 1
        if st["type"] == "choice":
            if sum(1 for o in st["opts"] if o["ok"]) != 1: no(w, "not one right option")
            continue
        m = re.search(r"What is ([^?]+)\?$", st["ask"])
        if m and not re.search(r"[a-z]", m.group(1)):
            try:
                v = sp.Rational(sp.nsimplify(expr(m.group(1)), rational=True))
                if v != num(st["ans"]): no(w, "asks %s, its answer %s" % (m.group(1), st["ans"]))
            except Exception as e: no(w, "a step does not read: %s (%s)" % (st["ask"], e))
def check_choices(where, p, keyval, read):
    """the all-multiple-choice paper's wrong answers: at least three, never the key, never twice (each read by `read`)"""
    ch = p.get("choices") or []; n["choices"] += 1
    if len(ch) < 3: no(where, "only %d wrong answers" % len(ch)); return
    seen = []
    for c in ch:
        try: v = read(c)
        except Exception as e: no(where, "a wrong answer does not read: %s (%s)" % (c, e)); continue
        if v == keyval: no(where, "a wrong answer is the key: " + c)
        if v in seen: no(where, "a wrong answer twice: " + c)
        seen.append(v)
def check_lg_choices(where, p, k):
    ch = p.get("choices") or []; g = p["grid"]; x1, y1 = num(g["x"][1]), num(g["y"][1])
    if len(ch) < 3: no(where, "only %d wrong lines" % len(ch))
    seen = [(k, 0)]
    for z in ch:
        L = (num(z["m"]), num(z["b"])); n["lgwrong"] += 1
        if L in seen: no(where, "a wrong line is the key or another: %s" % (L,))
        seen.append(L)
        ya, yb = L[1], L[0] * x1 + L[1]
        if max(ya, yb) < 0 or min(ya, yb) > y1: no(where, "a wrong line misses the window: %s" % (L,))

# ---------------------------------------------------------------- ruling 43, from the specs
SHOWN, _U = shown7.shown()
def F(q): q = sp.Rational(q); return Fr(int(q.p), int(q.q))
def held43(where, lines=(), pts=(), tab=None, story=()):
    for m, b in lines:
        k = shown7.linekey(F(m), F(b))
        if k in SHOWN["lines"]: n["shown"] += 1; no(where, "the line y = %sx + %s, which %s showed" % (m, b, SHOWN["lines"][k]))
    for P, R2 in pts:
        k = shown7.ptskey((F(P[0]), F(P[1])), (F(R2[0]), F(R2[1])))
        if k in SHOWN["pts"]: n["shown"] += 1; no(where, "the points %s and %s, which %s showed" % (P, R2, SHOWN["pts"][k]))
    if tab:
        pairs = [(F(x), F(y)) for x, y in zip(*tab)]
        k = shown7.tabkey(pairs)
        if k in SHOWN["tables"]: n["shown"] += 1; no(where, "the table %s, which %s showed" % (k, SHOWN["tables"][k]))
        # the Unit 7 review's ruling 11: two pairs past (0, 0) shared with a shown table ask that table
        mine = set(shown7.two_rows(pairs))
        for t, w0 in SHOWN["tables"].items():
            both = mine & set(p for p in t.split("|") if p != "0:0")
            if len(both) >= 2: n["shown"] += 1; no(where, "the table %s shares %s with %s, which %s showed" % (k, sorted(both), t, w0)); break
    for nums in story:
        w = shown7.story_hit([ktext(v) for v in nums], SHOWN["stories"])
        if w: n["shown"] += 1; no(where, "a story with the numbers %s, which %s told" % ([str(v) for v in nums], w))

def eq_key(where, p, k, letters):
    """an equation part: its typed key reads as y = kx in the question's letters; its wrong answers never the key"""
    y, x, kk, b = line_of(p["letters"][0] + " = " + p["keyText"]); n["keys"] += 1
    if (y, x) != tuple(letters) or kk != k or b != 0: no(where, "the key %s = %s is not %s = %s%s" % (y, p["keyText"], letters[0], ktext(k), letters[1]))
    check_choices(where, p, (k, 0), two_forms)
def two_forms(c):
    """a wrong equation, or one in its two forms (Q12(b) when the constant is not whole: "n = m + 5.4, or n = m + 27/5"): each form
    read, and the two the same line"""
    ls = [tuple(line_of(f)[2:]) for f in c.split(", or ")]
    if any(l != ls[0] for l in ls): raise ValueError("its two forms differ: " + c)
    return ls[0]
def num_key(where, p, want):
    n["keys"] += 1
    if num(p["keyText"]) != want: no(where, "the key is %s, worked again %s" % (p["keyText"], ktext(want)))
    rd = lambda c: num(re.sub(r"[a-z ]+$", "", c.replace(",", "")).replace("$", ""))
    check_choices(where, p, want, rd)
def box_keys(where, p, want):
    n["keys"] += 1
    if [num(v) for v in p["keyText"]] != list(want): no(where, "the keys are %s, worked again %s" % (p["keyText"], [ktext(v) for v in want]))

# ---------------------------------------------------------------- every set
for G in DUMP:
    its = G["items"]; S = "set %d" % G["seed"]
    try:
        # Q1: the table's missing costs; the line through the origin and the given pair, over the whole window
        it = its[0]; w = S + " Q1"; m = re.search(r"and ([\d,]+) [a-z]+ cost \$([\d,]+\.\d\d)\.", it["stem"])
        (title, rows), = tables(it["fig"]); xs = vals(rows[0][1]); cs = vals(rows[1][1])
        xg, T = num(m.group(1)), num(m.group(2)); p0 = T / xg
        if [c for c in cs if c is not None] != [T] or xs[cs.index(T)] != xg: no(w, "the table's given pair is not the stem's")
        box_keys(w + "a", it["parts"][0], [p0 * x for x, c in zip(xs, cs) if c is None])
        pb = it["parts"][1]; n["keys"] += 1
        if (num(pb["line"]["m"]), num(pb["line"]["b"])) != (p0, 0): no(w + "b", "the line is y = %sx + %s, not y = %sx" % (pb["line"]["m"], pb["line"]["b"], p0))
        # ruling 44: the domain is the line's part of the window, to the right edge or to where it leaves by the top (the review's
        # ruling 9: by the top in about half the sets), with 1 to 3 spare grid lines or columns (ruling 21)
        g1 = pb["grid"]; x1, y1 = num(str(g1["x"][1])), num(str(g1["y"][1])); xe = min(x1, y1 / p0)
        if num(str(pb["domain"][0])) != 0 or num(str(pb["domain"][1])) != xe: no(w + "b", "the domain %s is not the line's part of the window, 0 to %s (ruling 44)" % (pb["domain"], ktext(xe)))
        X, NY, xs1, ys1 = x1 / num(str(g1["xs"])), y1 / num(str(g1["ys"])), num(str(g1["xs"])), num(str(g1["ys"]))
        spare = sp.floor(NY - p0 * x1 / ys1) if p0 * x1 < y1 else sp.floor(X - y1 / p0 / xs1)
        if p0 * x1 == y1 or not 1 <= spare <= 3: no(w + "b", "the line leaves its window with %s spare (ruling 21: 1 to 3, never a corner)" % spare)
        check_lg_choices(w + "b", pb, p0)
        held43(w, lines=[(p0, 0)], tab=(xs, [p0 * x for x in xs]), story=[(p0, xg, T), (xg, T)])
        # Q2: which graph is the stem's equation
        it = its[1]; w = S + " Q2"; eqm = re.search(r"The equation ([a-z] = [^ ]+) gives", it["stem"]); y_, x_, k, b0 = line_of(eqm.group(1))
        gs = smalls(it["fig"]); keyed = [i for i, g in enumerate(gs) if g["line"] == (k, 0)]; n["keys"] += 1
        if keyed != [it["correct"]]: no(w, "the graph of %s is %s, the key %s" % (eqm.group(1), keyed, it["correct"]))
        if len({g["win"] for g in gs}) != 1: no(w, "the graphs are not on the same axes")
        held43(w, lines=[(k, 0)])
        # Q3: which lettered line passes through (b, a)
        it = its[2]; w = S + " Q3"; m = re.search(r"travels (\d+(?:\.\d+)?) [a-z]+ every (\d+(?:\.\d+)?) seconds\?$", it["stem"]); a, b = num(m.group(1)), num(m.group(2))
        P, = planes(it["fig"]); hit = [lab for lab, mm, bb in P["lines"] if mm * b + bb == a]; n["keys"] += 1
        if hit != ["ABCD"[it["correct"]]]: no(w, "the line through (%s, %s) is %s, the key %s" % (b, a, hit, "ABCD"[it["correct"]]))
        held43(w, lines=[(a / b, 0)], story=[(a, b)])
        # Q4 and Q6: a table's y ÷ x
        for qi in (3, 5):
            it = its[qi]; w = S + " Q%d" % (qi + 1); (title, rows), = tables(it["fig"]); xs, ys = vals(rows[0][1]), vals(rows[1][1]); k = ratio_all(xs, ys)
            if k is None: no(w, "y ÷ x is not the same for every pair"); continue
            num_key(w, it["parts"][0], k); held43(w, lines=[(k, 0)], tab=(xs, ys))
        # Q5: the constant from two bare dots; the one true meaning
        it = its[4]; w = S + " Q5"; P, = planes(it["fig"]); (x1, y1), (x2, y2) = P["dots"]
        if P["names"]: no(w, "its marked points print their coordinates")
        k = y1 / x1
        if y2 / x2 != k: no(w, "the two marked points are not on one line through the origin")
        num_key(w + "a", it["parts"][0], k)
        # which quantity is y, from the stem: the cost, or (ruling 6) the amount, with dollars across; the key is then what one dollar buys
        flip = re.match(r"^The graph shows the (?:weight|length), in ", it["stem"]) is not None
        pb = it["parts"][1]; keyed = [i for i, o in enumerate(pb["opts"]) if re.match(r"^The [a-z]+ of [a-z ]+ one dollar buys$" if flip else r"^The cost of each [a-z]+ of ", o)]; n["options"] += 1
        if keyed != [pb["correct"]]: no(w + "b", "%s is option %s, the key %s" % ("what one dollar buys" if flip else "the cost of each unit", keyed, pb["correct"]))
        held43(w, lines=[(k, 0)], pts=[((x1, y1), (x2, y2))])
        # Q7: which are proportional
        it = its[6]; w = S + " Q7"; tb = tables(it["fig"]); gs = smalls(it["fig"])
        truth = [ratio_all(vals(r[0][1]), vals(r[1][1])) is not None for t, r in tb] + [g["line"] is not None and g["line"][1] == 0 for g in gs]
        truth += [not re.search(r" plus |^A fish tank has", o) for o in it["opts"][4:]]
        keyed = sorted(it["correct"]); n["keys"] += 1
        if [i for i, v in enumerate(truth) if v] != keyed: no(w, "the proportional options are %s, the key %s" % ([i for i, v in enumerate(truth) if v], keyed))
        for t, r in tb: held43(w, tab=(vals(r[0][1]), vals(r[1][1])))
        # Q8: the pair that does not fit, or (about 45% of sets) a proportional table whose (b) is "none" (rulings 5 and 51); on the
        # paper "none" in words of its choices' length (ruling 30)
        it = its[7]; w = S + " Q8"; (title, rows), = tables(it["fig"]); xs, cs = vals(rows[0][1]), vals(rows[1][1]); rs = [c / x for x, c in zip(xs, cs)]
        odd = [i for i, r in enumerate(rs) if rs.count(r) == 1]; same = len(set(rs)) == 1
        pa = it["parts"][0]; n["options"] += 1
        keyed = [i for i, t in enumerate(pa["opts"]) if t.startswith("Yes. Cost ÷" if same else "No. Cost ÷")]
        if keyed != [pa["correct"]]: no(w + "a", "the key is not the option that says cost ÷ x is %sthe same for every pair" % ("" if same else "not "))
        if same:
            pb = it["parts"][1]; n["keys"] += 1
            if pb["keyText"] != "none": no(w + "b", "a proportional table's key is %s, not none" % pb["keyText"])
            if any(re.match(r"^none\b", c) for c in (pb.get("choices") or [])): no(w + "b", "the paper offers none as a wrong answer when it is the key")
            held43(w, lines=[(rs[0], 0)], tab=(xs, cs))
        elif len(odd) != 1 or len(set(rs)) != 2: no(w, "not one pair off: %s" % rs)
        else:
            o = odd[0]; p0 = [r for r in rs if r != rs[o]][0]
            pb = it["parts"][1]; n["keys"] += 1
            if num(pb["keyText"]) != p0 * xs[o]: no(w + "b", "the key is %s, worked again %s" % (pb["keyText"], ktext(p0 * xs[o])))
            def rd8(c):
                """'$27.90, the cost of 9 bags': a cost and the row it changes (each wrong answer names its row, as the key does); or none"""
                if NONE8.match(c): return ("none",)
                m = re.match(r"^\$([\d,]+\.\d\d), the cost of ([\d,.]+) [a-z]+$", c)
                if not m: raise ValueError("not a cost and its row")
                x = num(m.group(2))
                if x not in xs: raise ValueError("no row for %s" % m.group(2))
                return (num(m.group(1)), x)
            if not any(NONE8.match(c) for c in (pb.get("choices") or [])[:3]): no(w + "b", "the paper does not offer none")
            check_choices(w + "b", pb, (p0 * xs[o], xs[o]), rd8); held43(w, lines=[(p0, 0)], tab=(xs, cs))
        # Q9: which line passes through the origin
        it = its[8]; w = S + " Q9"; P, = planes(it["fig"]); prop = [lab for lab, mm, bb in P["lines"] if bb == 0]; n["keys"] += 1
        want = "%s only, because its line passes through the origin." % prop[0] if len(prop) == 1 else None
        if not want or it["opts"][it["correct"]] != want: no(w, "the key is %r, worked again %r" % (it["opts"][it["correct"]], want))
        held43(w, lines=[(mm, bb) for lab, mm, bb in P["lines"]])
        # Q10: an equation from a table
        it = its[9]; w = S + " Q10"; (title, rows), = tables(it["fig"]); xs, ys = vals(rows[0][1]), vals(rows[1][1]); k = ratio_all(xs, ys)
        m = re.search(r"What equation gives ([a-z]) in terms of ([a-z])\?$", it["stem"]); eq_key(w, it["parts"][0], k, (m.group(1), m.group(2))); held43(w, lines=[(k, 0)], tab=(xs, ys))
        # Q11: an equation from a graph
        it = its[10]; w = S + " Q11"; P, = planes(it["fig"]); k = P["dots"][0][1] / P["dots"][0][0]
        if any(y / x != k for x, y in P["dots"]): no(w, "the marked points are not on one line through the origin")
        eq_key(w, it["parts"][0], k, ("y", "x")); held43(w, lines=[(k, 0)])
        # Q12: an equation from a story, and solved for the other letter
        it = its[11]; w = S + " Q12"; t = it["stem"].replace(",", "")
        m = re.search(r"(?:earns \$|fills |goes |uses )([\d.]+) .*?(?:for|in) (\d+) [a-z]+\.$", t)
        T, n0 = (num(m.group(1)), num(m.group(2))) if m else (num(re.search(r"hours,? ([\d.]+) inches", t).group(1)), num(re.search(r"In (\d+) hours", t).group(1)))
        k = T / n0; pa, pb = it["parts"]
        eq_key(w + "a", pa, k, pa["letters"]); eq_key(w + "b", pb, 1 / k, pb["letters"])
        if pb["letters"] != pa["letters"][::-1]: no(w + "b", "not part (a) the other way round")
        held43(w, lines=[(k, 0), (1 / k, 0)], story=[(T, n0)])
        # Q13: the table from an equation
        it = its[12]; w = S + " Q13"; y_, x_, k, b0 = line_of(re.search(r"The equation ([a-z] = [^ ]+) gives", it["stem"]).group(1))
        (title, rows), = tables(it["fig"]); xr, yr = vals(rows[0][1]), vals(rows[1][1])
        box_keys(w, it["parts"][0], [k * xr[0], k * xr[1], yr[2] / k])
        held43(w, tab=([xr[0], xr[1], yr[2] / k], [k * xr[0], k * xr[1], yr[2]]))
        # Q14: two constants, then how much farther the faster goes
        it = its[13]; w = S + " Q14"; (title, rows), = tables(it["fig"]); xs, ys = vals(rows[0][1]), vals(rows[1][1]); kA = ratio_all(xs, ys)
        P, = planes(it["fig"]); kB = P["dots"][0][1] / P["dots"][0][0]
        if any(y / x != kB for x, y in P["dots"]): no(w, "B's points are not on one line through the origin")
        box_keys(w + "a", it["parts"][0], [kA, kB]); tt = num(re.search(r"^After (\d+) hours", it["parts"][1]["stem"]).group(1))
        num_key(w + "b", it["parts"][1], abs(kA - kB) * tt); held43(w, lines=[(kA, 0), (kB, 0)], tab=(xs, ys))
        # Q15: past the edge of the grid
        it = its[14]; w = S + " Q15"; P, = planes(it["fig"]); k = P["dots"][0][1] / P["dots"][0][0]
        m = re.search(r"(?:to (?:put |climb |grow |hike |move |print )|take for )([\d,]+) [a-z]+", it["stem"]); yT = num(m.group(1))
        if yT <= P["win"][3]: no(w, "the value asked is inside the grid")
        num_key(w, it["parts"][0], yT / k); held43(w, lines=[(k, 0)], pts=[tuple(P["dots"])], story=[(yT,)])
    except Exception as e:
        no(S, "a question does not read: %r" % e)
    # every worked line and Hint step
    for qi, it in enumerate(its):
        w = "%s Q%d" % (S, qi + 1)
        check_lines(w, it.get("sol")); check_steps(w, it.get("steps"))
        for p in it["parts"]: check_lines(w + p["label"], p["sol"]); check_steps(w + p["label"], p["steps"])

# ---------------------------------------------------------------- the test itself: the practice is its blueprint (ruling 49)
spec = open(os.path.join(HERE, "..", "..", "build", "u7", "unit.py"), encoding="utf-8").read()
titles = re.findall(r'dict\(title="([^"]+)", benchmark="(MA\.\d\.AR\.\d\.\d)", items=_ar\d\d\(\)\)', spec[spec.index("def _sections("):])
tracker = json.loads(re.search(r"tracker=(\{[^}]*\})", spec).group(1))
want_pts = [tracker[bm] for t, bm in titles]
if sum(want_pts) != 20: no("the test", "its tracker adds to %d, not 20" % sum(want_pts))
SECT_ITEMS = [3, 3, 2, 1, 4, 2]
for G in DUMP[:300]:
    its = G["items"]; k = 0; got = []
    for c in SECT_ITEMS:
        got.append(sum(max(1, len(it["parts"])) for it in its[k:k + c])); k += c
    if got != want_pts: no("set %d" % G["seed"], "its sections are worth %s, the test's %s" % (got, want_pts))
print("%d sets: %d keys worked again, %d options judged, %d worked lines (%d claims) and %d Hint steps read back, %d small graphs, %d planes, %d tables, %d paper wrong answers, %d wrong lines to graph; ruling 43 from the specs: %d lines, %d point pairs, %d tables, %d stories — %d hits; the test's %d sections and %d points matched: %s"
      % (len(DUMP), n["keys"], n["options"], n["lines"], n["claims"], n["steps"], n["graphs"], n["planes"], n["tables"], n["choices"], n["lgwrong"], len(SHOWN["lines"]), len(SHOWN["pts"]), len(SHOWN["tables"]), len(SHOWN["stories"]), n["shown"],
         len(titles), sum(want_pts), "ALL SOUND" if not bad else "%d PROBLEMS" % len(bad)))
for b in bad[:40]: print("  " + b)
sys.exit(1 if bad else 0)
