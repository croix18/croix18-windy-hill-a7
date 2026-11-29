"""A7 Unit 7 practice: ruling 43 — what the lessons, the review and the practice paper SHOW, read out of the specs themselves
(a7/build/u7/l01–l07.py and unit.py), never from a list in the engine. Used by verify.py (every generated set is held to it
again, on its own) and by `python3 shown7.py --emit`, which writes shown.js for the engine to steer by and u7_check.js to
hold every set to.

The specs are run (runpy) with figs7's figure makers wrapped, so every figure a spec draws is recorded with the numbers it was
drawn from — a table's pairs, a plane's lines and marked points, a curve's coefficient, a slope triangle's corners — and every
string of every block is read for what it prints:
  - a line: an equation in two letters, linear, with numbers ("c = 8.5n", "y = (2/5)x", "w = 8.3g", "y = 3x + 2"), a plane's
    drawn line, a linear table, two points named in one string, a rate told in words ("4 yards cost $10.00") → "m,b", the line's
    constant and its value at x = 0;
  - a point pair: two points named in one string, or marked on one plane → "x1,y1;x2,y2" (sorted);
  - a table: its numeric pairs → "x:y|x:y|…" (sorted);
  - a story: a string with money, "every", "per" or "each" in it → the numbers it prints;
  - a curve y = a·x² → "a"; a triangle drawn on a line → "rise,run" (none in Unit 7's specs; read as Unit 10's are);
  - and, apart, what the planes draw: their drawn lines ("m,b") and the point pairs marked on one plane — the figures the
    four-graph question (Q2) and Q7's two small graphs are held to: a question of graphs re-asks a graph, not an equation.
A practice-page question may not ask what these show: not their lines, point pairs, tables, curves or stories with their numbers
(ruling 43; the lead's rulings for this page, 27 Nov 2026)."""
import os, re, runpy, sys, json
from fractions import Fraction as Fr

HERE = os.path.dirname(os.path.abspath(__file__))
BUILD = os.path.normpath(os.path.join(HERE, "..", "..", "build"))
UNIT = os.path.join(BUILD, "u7")


def kstr(q):
    """an exact number as the engine writes it in a key: 3, -1.5, 5/3 (a fraction only when it never ends)"""
    q = Fr(q)
    d = q.denominator
    while d % 2 == 0: d //= 2
    while d % 5 == 0: d //= 5
    if d != 1: return "%d/%d" % (q.numerator, q.denominator)
    if q.denominator == 1: return str(q.numerator)
    k = 0; n = abs(q)
    while (n * 10 ** k).denominator != 1: k += 1
    v = int(n * 10 ** k); s = str(v).rjust(k + 1, "0"); s = s[:-k] + "." + s[-k:]
    return ("-" if q < 0 else "") + s


def linekey(m, b): return kstr(m) + "," + kstr(b)
def ptskey(p, q): return ";".join(sorted([kstr(p[0]) + "," + kstr(p[1]), kstr(q[0]) + "," + kstr(q[1])]))
def tabkey(pairs): return "|".join(sorted(kstr(x) + ":" + kstr(y) for x, y in pairs))


# ------------------------------------------------------------------ the figures: figs7 wrapped while the specs run
REC = {"lines": [], "pts": [], "tables": [], "curves": [], "tris": []}
WHERE = ["?"]


def _num(v):
    try:
        if isinstance(v, str):
            t = v.replace("−", "-").replace(",", "").strip()
            if not re.match(r"^-?\d+(\.\d+)?$", t): return None
            return Fr(t)
        return Fr(v).limit_denominator(100000)
    except Exception:
        return None


def _wrap(figs):
    plane0, table0, square0 = figs.plane, figs.table, figs.square

    def plane(xr, yr, lines=(), points=(), *a, **k):
        for ln in lines:
            m, b = _num(ln[0]), _num(ln[1])
            if m is not None and b is not None: REC["lines"].append((m, b, WHERE[0] + " (a drawn line)"))
        P = [(_num(p[0]), _num(p[1])) for p in points]
        P = [p for p in P if p[0] is not None and p[1] is not None]
        for i in range(len(P)):
            for j in range(i + 1, len(P)):
                REC["pts"].append((P[i], P[j], WHERE[0] + " (marked points)"))
        for t in k.get("triangles") or ():
            p, q = t["p"], t["q"]
            REC["tris"].append((abs(Fr(q[1]) - Fr(p[1])), abs(Fr(q[0]) - Fr(p[0])), WHERE[0]))
        for c in k.get("curves") or ():
            pts = [(Fr(x), Fr(y)) for x, y in c if Fr(x) != 0]
            if pts:
                a0 = pts[-1][1] / pts[-1][0] ** 2
                if all(y == a0 * x * x for x, y in pts): REC["curves"].append((a0, WHERE[0]))
        return plane0(xr, yr, lines, points, *a, **k)

    def table(rows, *a, **k):
        for t in rows:
            xs, ys = t[0], t[1]
            pairs = [(_num(x), _num(y)) for x, y in zip(xs, ys)]
            pairs = [p for p in pairs if p[0] is not None and p[1] is not None]
            if len(pairs) >= 2: REC["tables"].append((pairs, WHERE[0]))
        return table0(rows, *a, **k)

    figs.plane, figs.table = plane, table


def _load():
    sys.path.insert(0, UNIT); sys.path.insert(0, BUILD)
    import figs7
    if not getattr(figs7, "_shown7", False):
        _wrap(figs7); figs7._shown7 = True
    return figs7


# ------------------------------------------------------------------ the words
def plain(s):
    """TeX or the kit's plain math → plain text a reader can parse: fractions as ((a)/(b)), − as -, thousands commas out"""
    t = str(s)
    for _ in range(4):
        t = re.sub(r"\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}", r"((\1)/(\2))", t)
    t = t.replace("\\left", "").replace("\\right", "").replace("\\cdot", "*").replace("\\times", "*").replace("\\div", "/")
    t = t.replace("{,}", "").replace("\\$", "$").replace("\\%", "%")
    t = re.sub(r"\\text\{([^{}]*)\}", r" \1 ", t)
    t = re.sub(r"\\(qquad|quad|,|;|!| )", " ", t)
    t = t.replace("\\square", "□").replace("\\Box", "□").replace("▢", "□")
    t = t.replace("−", "-").replace("–", "-").replace("½", "(1/2)").replace("⅓", "(1/3)").replace("¼", "(1/4)").replace("⅔", "(2/3)").replace("¾", "(3/4)")
    t = t.replace("·", "*").replace("×", "*").replace("÷", "/").replace("$", " $ ").replace("**", "")
    t = re.sub(r"(\d),(\d{3})(?!\d)", r"\1\2", t)
    return t


def numbers(t):
    return [kstr(Fr(x)) for x in re.findall(r"\d+(?:\.\d+)?", t)]


# a linear expression in at most one letter, exactly: tokens, + − * / ( ), implicit products, a fraction bar binding left to right
def lin(expr):
    """→ {letter: Fr, '': Fr} or None"""
    toks = re.findall(r"\d+\.\d+|\d+|\.\d+|[A-Za-z]|[-+*/()]", expr)
    if "".join(toks) != re.sub(r"\s+", "", expr): return None
    i = [0]

    def peek(): return toks[i[0]] if i[0] < len(toks) else None

    def add(A, B, s=1):
        o = dict(A)
        for k2, v in B.items(): o[k2] = o.get(k2, 0) + s * v
        return {k2: v for k2, v in o.items() if v != 0}

    def mul(A, B):
        o = {}
        for ka, va in A.items():
            for kb, vb in B.items():
                if ka and kb: raise ValueError("square")
                k2 = ka or kb; o[k2] = o.get(k2, 0) + va * vb
        return {k2: v for k2, v in o.items() if v != 0}

    def expr_():
        a = term()
        while peek() in ("+", "-"):
            op = toks[i[0]]; i[0] += 1; b = term(); a = add(a, b, 1 if op == "+" else -1)
        return a

    def term():
        a = unary()
        while True:
            c = peek()
            if c == "*": i[0] += 1; a = mul(a, unary())
            elif c == "/":
                i[0] += 1; b = unary()
                if set(b) - {""} or not b.get(""): raise ValueError("divide by a letter")
                a = mul(a, {"": 1 / b[""]})
            elif c is not None and (re.match(r"[\d.(A-Za-z]", c)): a = mul(a, atom())
            else: return a

    def unary():
        if peek() == "-": i[0] += 1; return mul({"": Fr(-1)}, unary())
        if peek() == "+": i[0] += 1; return unary()
        return atom()

    def atom():
        c = peek()
        if c is None: raise ValueError("end")
        if re.match(r"^[\d.]", c): i[0] += 1; return {"": Fr(c)}
        if c == "(":
            i[0] += 1; e = expr_()
            if peek() != ")": raise ValueError(")")
            i[0] += 1; return e
        if re.match(r"^[A-Za-z]$", c): i[0] += 1; return {c: Fr(1)}
        raise ValueError(c)
    try:
        e = expr_()
        if i[0] != len(toks): return None
        if len([k2 for k2 in e if k2]) > 1: return None
        return e
    except (ValueError, ZeroDivisionError):
        return None


def lines_of(text):
    """the lines an equation in a string prints: (m, b) for each 'P = linear in Q', or a linear equation in x and y"""
    out = []
    t = plain(text)
    runs = re.findall(r"\$([^$]*)\$", str(text).replace("\\$", "")) if str(text).replace("\\$", "").count("$") >= 2 else [str(text)]
    for r in runs:
        r = plain(r)
        for seg in re.split(r"\s{2,}|,(?![^()]*\))|;|\band\b|\bor\b|:|\bso\b|\bwhich is\b|\bis\b", r):
            if seg.count("=") != 1 or "□" in seg: continue
            L, R = [x.strip() for x in seg.split("=")]
            mL = re.search(r"[\d\s.+\-*/()A-Za-z]*$", L); mR = re.match(r"^[\d\s.+\-*/()A-Za-z]*", R)
            L, R = mL.group(0).strip(), mR.group(0).strip()
            # words are not letters: keep only the run of math at the edges (a single letter, numbers, signs)
            L = re.sub(r"^.*\b[A-Za-z]{2,}\b\s*", "", L).strip(); R = re.sub(r"\s*\b[A-Za-z]{2,}\b.*$", "", R).strip()
            if not L or not R: continue
            letters = set(re.findall(r"[A-Za-z]", L + R))
            if len(letters) != 2: continue
            if re.fullmatch(r"[A-Za-z]", L) or re.fullmatch(r"[A-Za-z]", R):
                dep, ex = (L, R) if re.fullmatch(r"[A-Za-z]", L) else (R, L)
                e = lin(ex)
                if e is None or dep in e: continue
                ks = [k2 for k2 in e if k2]
                m = e.get(ks[0], Fr(0)) if ks else Fr(0); b = e.get("", Fr(0))
                if ks or True: out.append((m, b))
            elif "y" in letters and "x" in letters:
                # standard form: solve for y
                eL, eR = lin_two(L), lin_two(R)
                if eL is None or eR is None: continue
                d = {k2: eL.get(k2, 0) - eR.get(k2, 0) for k2 in set(eL) | set(eR)}
                if not d.get("y"): continue
                out.append((-d.get("x", 0) / d["y"], -d.get("", 0) / d["y"]))
    return out


def lin_two(expr):
    """a linear expression in x and y (a standard-form side) → {x, y, ''} or None"""
    toks = re.findall(r"\d+\.\d+|\d+|[xy]|[-+]", expr.replace(" ", ""))
    if "".join(toks) != expr.replace(" ", ""): return None
    out, sign, i = {}, 1, 0
    while i < len(toks):
        t = toks[i]
        if t in "+-": sign = 1 if t == "+" else -1; i += 1; continue
        c = Fr(1)
        if re.match(r"\d", t): c = Fr(t); i += 1; t = toks[i] if i < len(toks) else ""
        if t in ("x", "y"): out[t] = out.get(t, 0) + sign * c; i += 1
        else: out[""] = out.get("", 0) + sign * c
        sign = 1
    return out


PT = re.compile(r"\((-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)\)")


def points_of(text):
    t = plain(text)
    return [(Fr(a), Fr(b)) for a, b in PT.findall(t)]


UNITW = r"(?:weeks?|months?|days?|hours?|minutes?|seconds?|miles?|years?|games?|rides?|class(?:es)?|lessons?|visits?|guests?|tickets?|toppings?|cups?|box(?:es)?|batch(?:es)?|texts?|sessions?|rounds?|photos?|prints?|loads?|pounds?|gallons?|feet|foot|inches|inch|yards?|meters?|kilometers?|centimeters?|liters?|degrees?|ounces?|percent|students?|songs?|laps?|pages?|copies|copy|labels?|eggs?|cartons?|bags?|bottles?|notebooks?|pencils?|pens?|words?|tons?|bricks?|passengers?|seats?|rooms?|cars?|sheets?|marbles?|kayaks?|cookies?|rows?)"
STORYW = re.compile(r"\$\s*\d|\b(?:every|each|per|a|an)\s+" + UNITW + r"\b", re.I)


def texts(x, skip=("check", "yt_check", "fig", "fig_key", "fig_a", "te", "source", "band", "mtr", "hoq", "ixl", "differentiation", "vocab", "vocab_note")):
    if isinstance(x, str): return [x]
    if isinstance(x, dict): return [t for k, v in x.items() if k not in skip for t in texts(v, skip)]
    if isinstance(x, (list, tuple)): return [t for v in x for t in texts(v, skip)]
    return []


ASK = ("stem", "text", "prompt", "ask", "qtext", "choices", "head", "heading", "items", "items2", "rows", "math", "table", "lead", "lines", "options")


def asked(x, k0=None):
    """the strings of a block that a student is asked or told (a stem, a prompt, a choice, a note's lines) — not its answers, its
    reasons or its worked steps: a story is what a question tells"""
    if isinstance(x, str): return [x] if k0 in ASK else []
    if isinstance(x, dict): return [t for k, v in x.items() if k not in ("fig", "fig_key", "fig_a", "check", "yt_check") for t in asked(v, k)]
    if isinstance(x, (list, tuple)): return [t for v in x for t in asked(v, k0)]
    return []


def blocks():
    """(where, [strings], [the strings it asks or tells]) for every block of every spec — run with figs7 wrapped, so the figures
    are recorded too"""
    figs7 = _load()
    for k in REC: REC[k].clear()
    out = []
    for f in sorted(os.listdir(UNIT)):
        if not re.match(r"^l\d\d\.py$", f): continue
        WHERE[0] = f
        L = runpy.run_path(os.path.join(UNIT, f))["L"]
        for sec in ("warmup", "notes", "examples", "whiteboard", "independent", "bank", "additional"):
            for i, b in enumerate(L.get(sec) or []):
                out.append(("%s %s %d" % (L["code"], sec, i + 1), texts(b), asked(b)))
        out.append(("%s's other words" % L["code"], texts({k: v for k, v in L.items() if k not in ("warmup", "notes", "examples", "whiteboard", "independent", "bank", "additional")}), []))
    WHERE[0] = "unit.py"
    U = runpy.run_path(os.path.join(UNIT, "unit.py"))["U"]
    for i, sec in enumerate(U["reference"]):
        for j, b in enumerate(sec["blocks"]): out.append(("the reference sheet %d.%d" % (i + 1, j + 1), texts(b), texts(b)))
    for si, sec in enumerate(U["review"]):
        for i, it in enumerate(sec["items"]): out.append(("the review %d.%d" % (si + 1, i + 1), texts(it), asked(it)))
    for si, sec in enumerate(U["assessment"]["forms"]["practice"]):
        for i, it in enumerate(sec["items"]): out.append(("the practice paper %s %d" % (sec["benchmark"], i + 1), texts(it), asked(it)))
    return out, U


def shown():
    """→ ({'lines': {key: where}, 'pts': {key: where}, 'tables': {key: where}, 'stories': [(nums, where)], 'curves': {a: where},
          'tris': {key: where}}, U)"""
    bl, U = blocks()
    LI, PTS, TAB, ST, CU, TR, DR, MK = {}, {}, {}, [], {}, {}, {}, {}
    for where, ts, told in bl:
        for t in told:
            # a story is told a sentence or two at a time ("A candle is 12 inches tall. It burns down 1.5 inches every hour."):
            # each sentence with money or a rate in it, read with the sentence before it
            prose = re.sub(r"(?<!\\)\$[^$]*(?<!\\)\$", " ", str(t)) if str(t).replace("\\$", "").count("$") >= 2 else str(t)
            sents = [x for x in re.split(r"(?<=[.?!])\s+(?=[A-Z$\\])", plain(prose)) if x.strip()]
            for k, snt in enumerate(sents):
                if not STORYW.search(snt): continue
                ns = numbers((sents[k - 1] + " " if k else "") + snt)
                if len(ns) >= 2: ST.append((ns, where))
        for t in list(ts) + list(told):
            for m, b in moments_of(t): LI.setdefault(linekey(m, b), where + " (moments told in words)")
            for m in rates_of(t): LI.setdefault(linekey(m, 0), where + " (a rate told in words)")
        for t in ts:
            for m, b in lines_of(t): LI.setdefault(linekey(m, b), where)
            P = points_of(t)
            for i in range(len(P)):
                for j in range(i + 1, len(P)):
                    p, q = P[i], P[j]
                    if p == q: continue
                    PTS.setdefault(ptskey(p, q), where)
                    if p[0] != q[0]:
                        m = (q[1] - p[1]) / (q[0] - p[0]); LI.setdefault(linekey(m, p[1] - m * p[0]), where + " (two points)")
    for m, b, w in REC["lines"]: LI.setdefault(linekey(m, b), w); DR.setdefault(linekey(m, b), w)
    for p, q, w in REC["pts"]:
        if p != q: PTS.setdefault(ptskey(p, q), w); MK.setdefault(ptskey(p, q), w)
        # the line through a plane's marked points is shown too, drawn or not (ruling 31: the paper's Q3 graph D, y = 2x + 2)
        if p[0] != q[0]: m = (q[1] - p[1]) / (q[0] - p[0]); LI.setdefault(linekey(m, p[1] - m * p[0]), w + " (the line through its marked points)")
    for pairs, w in REC["tables"]:
        TAB.setdefault(tabkey(pairs), w)
        for m, b, agree in table_lines(pairs): LI.setdefault(linekey(m, b), w + (" (a table)" if agree else " (a table's agreeing rows)"))
    for a, w in REC["curves"]: CU.setdefault(kstr(a), w)
    for rise, run, w in REC["tris"]: TR.setdefault(kstr(rise) + "," + kstr(run), w)
    return {"lines": LI, "pts": PTS, "tables": TAB, "stories": ST, "curves": CU, "tris": TR, "drawn": DR, "marked": MK}, U


# ------------------------------------------------------------------ moments told in words (the review's ruling 31, 28 Nov 2026)
# "$86.00 after 2 weeks", "A 2-hour rental costs $30", "Four sessions cost $110, and ten cost $230", "after 2 hours her elevation
# is 5,400": two moments of one sentence are two points of a line, which the lessons show as surely as an equation (R3's patterns,
# number words included)
NUMW = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10, "eleven": 11, "twelve": 12}
MN = r"(\d[\d,]*(?:\.\d+)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)"
MU = r"(?:weeks?|hours?|days?|months?|minutes?|years?|games?|coffees?|sessions?|lessons?|visits?|miles?|rides?|cups?|seconds?|texts?|tickets?|loads?|laps?|pages?|smoothies?|snacks?|classes|class)"
MOMENTS = [re.compile(r"\$\s?" + MN + r"(?:\.\d\d)?\s+(?:left\s+)?(?:after|for|in)\s+" + MN + r"\s+" + MU, re.I),           # $86.00 after 2 weeks
           re.compile(MN + r"[- ]" + MU + r"\s+(?:\w+\s+){0,2}costs?\s+\$\s?" + MN, re.I),                                # a 2-hour rental costs $30
           re.compile(r"after\s+" + MN + r"\s+" + MU + r"[^.;]{0,40}?\bis\s+\$?\s?" + MN, re.I),                         # after 2 hours … is 5,400
           re.compile(r"\b" + MN + r"\s+cost\s+\$\s?" + MN, re.I)]                                                      # ten cost $230


def _mnum(t):
    t = t.replace(",", "").lower()
    return Fr(NUMW[t]) if t in NUMW else Fr(t)


def moments_of(text):
    """the lines a sentence tells by its moments: [(m, b)]"""
    out = []
    for sent in re.split(r"(?<=[.?!])\s+", plain(str(text)).replace("\\$", "$")):
        mo = []
        for k, pat in enumerate(MOMENTS):
            for m in pat.finditer(sent):
                try: x, y = (_mnum(m.group(2)), _mnum(m.group(1))) if k == 0 else (_mnum(m.group(1)), _mnum(m.group(2)))
                except Exception: continue
                mo.append((m.start(), x, y))
        mo = sorted(set(mo))
        for i in range(len(mo)):
            for j in range(i + 1, len(mo)):
                (_, x1, y1), (_, x2, y2) = mo[i], mo[j]
                if x1 != x2: m_ = (y2 - y1) / (x2 - x1); out.append((m_, y1 - m_ * x1))
    return out


# ------------------------------------------------------------------ a rate told in words (Unit 7): one moment of a proportional story
# is its line y = (y/x)x — "4 yards cost $10.00", "$240 for 12 hours", "135 miles in 3 hours", "150 miles on 6 gallons", "3 meters
# every 2 seconds", "$2.00 a foot", "$0.85 each", "8 copies every minute", "y = 7.5x". Read wide on purpose: a rate a lesson tells is
# off the page in any story (a fee's rate, "$3 a mile", counts too)
RN = r"(\d[\d,]*(?:\.\d+)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)"
RATES = [re.compile(r"\$\s?" + RN + r"(?:\s+\w+){0,3}?\s+(?:for|in|on)\s+" + RN + r"\s+" + UNITW, re.I),             # $240 for 12 hours
         re.compile(RN + r"\s+" + UNITW + r"(?:\s+of\s+\w+){0,1}\s+(?:\w+\s+){0,1}(?:in|on|every|for)\s+" + RN + r"\s+" + UNITW, re.I),   # 135 miles in 3 hours
         re.compile(RN + r"\s+" + UNITW + r"(?:\s+of\s+[\w-]+){0,1}\s+costs?\s+\$\s?" + RN, re.I),                              # 4 yards cost $10.00
         re.compile(r"\b" + RN + r"\s+(?:\w+\s+)?cost\s+\$\s?" + RN, re.I),                                                     # twelve pencils cost $3
         re.compile(RN + r"\s+" + UNITW + r"(?:\s+of\s+[\w-]+){0,1}\s+for\s+\$\s?" + RN, re.I)]                                 # 2 pounds for $6.40 (ruling 11)
# what a dollar buys is a rate both ways (the review's ruling 11): "$1.00 buys 0.3 pounds", "Each dollar buys 1.6 pounds" — the
# amount per dollar and the cost per unit
BUYS = [re.compile(r"\$\s?" + RN + r"\s+buys\s+" + RN + r"\s+" + UNITW, re.I),
        re.compile(r"\b(?:each|a|one|every|per)\s+dollar\s+buys\s+" + RN + r"\s+" + UNITW, re.I)]
RATE1 = [re.compile(r"\$\s?" + RN + r"\s+(?:per|a|an|each|for each|for every|every|for 1)\b", re.I),                          # $2.00 a foot, $0.85 each
         re.compile(RN + r"\s+" + UNITW + r"\s+(?:per|a|an|each|every|for each|for every)\s+" + UNITW, re.I)]                  # 8 copies every minute


def rates_of(text):
    """the proportional lines a sentence tells by a rate: [m]"""
    out = []
    t = plain(str(text)).replace("\\$", "$")
    for k, pat in enumerate(RATES):
        for m in pat.finditer(t):
            g = [x for x in m.groups() if x is not None and re.match(RN + "$", x, re.I)]
            try:
                if k == 0: y, x = _mnum(g[0]), _mnum(g[1])
                elif k == 1: y, x = _mnum(g[0]), _mnum(g[1])
                else: x, y = _mnum(g[0]), _mnum(g[1])
            except Exception:
                continue
            if x: out.append(y / x)
    for pat in RATE1:
        for m in pat.finditer(t):
            try: out.append(_mnum(m.group(1)))
            except Exception: continue
    for k, pat in enumerate(BUYS):
        for m in pat.finditer(t):
            try: d, a = (_mnum(m.group(1)), _mnum(m.group(2))) if k == 0 else (Fr(1), _mnum(m.group(1)))
            except Exception: continue
            if d and a: out += [a / d, d / a]
    return out


def table_lines(pairs):
    """the lines a table shows (the Unit 7 review's ruling 11, 29 Nov 2026): the line through all its rows; the line through the
    rows that agree when one row is off (the paper's Q8 gas, 2:6.4|5:16|8:27.2|10:32, shows y = 3.2x as surely as a table that
    is right in every row); and y = (y ÷ x)x for any y ÷ x two rows share → [(m, b, every row on it)]"""
    out, n = {}, len(pairs)
    for i in range(n):
        for j in range(i + 1, n):
            (x0, y0), (x1, y1) = pairs[i], pairs[j]
            if x1 == x0: continue
            m = (y1 - y0) / (x1 - x0); b = y0 - m * x0
            on = sum(1 for x, y in pairs if y == m * x + b)
            if on >= max(2, n - 1): out[(m, b)] = on == n
    rs = [y / x for x, y in pairs if x != 0 and (x, y) != (0, 0)]
    for r in set(rs):
        if rs.count(r) >= 2: out.setdefault((r, Fr(0)), rs.count(r) == n)
    return [(m, b, a) for (m, b), a in out.items()]


def two_rows(pairs):
    """a table's pairs that are not (0, 0), as keys: a page table that shares two of them with a shown table asks that table
    (the review's ruling 11)"""
    return sorted({kstr(x) + ":" + kstr(y) for x, y in pairs if (x, y) != (0, 0)})


def story_hit(nums, ST):
    """every number of a story of the page is in one story the specs tell (as a multiset)"""
    for ns, where in ST:
        pool = list(ns); ok = True
        for x in nums:
            if x in pool: pool.remove(x)
            else: ok = False; break
        if ok: return where
    return None


def emit():
    S, _ = shown()
    data = {"lines": sorted(S["lines"]), "pts": sorted(S["pts"]), "tables": sorted(S["tables"]), "stories": [ns for ns, w in S["story" if False else "stories"]],
            "curves": sorted(S["curves"]), "tris": sorted(S["tris"]), "drawn": sorted(S["drawn"]), "marked": sorted(S["marked"])}
    js = ("/* GENERATED by `python3 shown7.py --emit` from the specs (a7/build/u7/l01–l07.py and unit.py) — do not edit by hand.\n"
          "   Ruling 43: what the lessons, the review and the practice paper show — lines (m,b), point pairs, tables (x:y), stories (their\n"
          "   numbers), curves (a in y = a·x²), slope triangles (rise,run), and the planes' drawn lines and marked point pairs. The engine\n"
          "   steers by it; u7_check.js holds every set to it;\n"
          "   verify.py reads the specs again on its own. */\n"
          "(function (root) { const S = " + json.dumps(data, separators=(",", ":")) + ";\n"
          "if (typeof module !== 'undefined' && module.exports) module.exports = S; else root.U7Shown = S; })(this);\n")
    open(os.path.join(HERE, "shown.js"), "w", encoding="utf-8").write(js)
    print("shown.js: %d lines, %d point pairs, %d tables, %d stories, %d curves, %d slope triangles; on the planes %d drawn lines and %d marked point pairs" % tuple(len(data[k]) for k in ("lines", "pts", "tables", "stories", "curves", "tris", "drawn", "marked")))


if __name__ == "__main__" and "--emit" in sys.argv:
    emit()
elif __name__ == "__main__":
    S, _ = shown()
    print({k: len(v) for k, v in S.items()})
    for k in ("lines", "pts", "tables", "curves", "tris"):
        print(k, list(S[k].items())[:8])
    print("stories", S["stories"][:8])
