"""A7 Unit 7 practice: planted errors.   python3 plant_check.py [--dry]
Each plant is one edit a careless change could make to the sources. On a copy of this folder (never the sources themselves),
the unit's checks (u7_check.js on 300 sets; then, if it passes, verify.py on the 100 it writes out; then mc_check.js on 300;
then review_check.js on 300, its rules for each set — the shares across sets need 2,000 sets or more; then rulings7_check.js on
300 with --sets, the Unit 7 review's rules for each set)
must fail on every plant, and pass on the copy with none. (U7_FAST makes u7_check stop at its first failing set.)
--dry only proves that every plant applies (its text found exactly once); --only "A|B" runs the plants whose names hold A or B."""
import os, shutil, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
PRACTICE = os.path.dirname(HERE)
A7 = os.path.dirname(PRACTICE)
FILES = ["shown.js", "shown7.py", "engine.js", "coach.js", "help.js", "fig.js", "fig.css", "unit.js", "u7_check.js", "verify.py", "mc_check.js", "review_check.js", "rulings7_check.js"]   # fig.css: ruling 46's print rule
PLANTS = [
    # a wrong key in every question
    ("Q1(a)'s costs a cent too much", "engine.js", "ans: blanks.map(i => ys[i]), T: Tc, sto, key: keyOf('costTab', prm)", "ans: blanks.map(i => qadd(ys[i], Q(1, 100))), T: Tc, sto, key: keyOf('costTab', prm)"),
    ("Q1(b)'s line a dollar up", "engine.js", "line: { m: kstr(p), b: '0' }, domain: [0, isInt(xe)", "line: { m: kstr(p), b: '1' }, domain: [0, isInt(xe)"),
    ("Q2 keyed one graph over", "engine.js", "correct: graphs.findIndex(g => g.ok), key: keyOf('graph4', prm)", "correct: (graphs.findIndex(g => g.ok) + 1) % 4, key: keyOf('graph4', prm)"),
    ("Q3 keyed to the line of the ratio turned over", "engine.js", "correct: L.findIndex(z => z.ok), key: keyOf('lines4', prm)", "correct: L.findIndex(z => z.id === 'rev'), key: keyOf('lines4', prm)"),
    ("Q3's letters one line over on the grid", "engine.js", "L.forEach((z, i) => { z.b = ZERO; z.lab = LET[i]; });", "L.forEach((z, i) => { z.b = ZERO; z.lab = LET[(i + 1) % 4]; });"),
    ("Q4's constant upside down", "engine.js", "ans: k, unitAfter: st.rate, key: keyOf('constTab', prm)", "ans: qdiv(ONE, k), unitAfter: st.rate, key: keyOf('constTab', prm)"),
    ("Q5(a)'s constant halved", "engine.js", "ans: k, unitAfter: flip ? st.us + ' per dollar' : 'dollars per ' + st.u, key: keyOf('constGraph', prm)", "ans: qdiv(k, Q(2)), unitAfter: flip ? st.us + ' per dollar' : 'dollars per ' + st.u, key: keyOf('constGraph', prm)"),
    ("Q5(b) keyed to the start (and the clean rule lets it)", [("engine.js", "correct: ids.indexOf(flip ? 'rev' : 'each'), key: keyOf('constMean', prm)", "correct: ids.indexOf('start'), key: keyOf('constMean', prm)"),
      ("coach.js", "      if (truth && (p.ids.filter(id => truth[id]).length !== 1 || !truth[p.ids[p.correct]])) return false;", "      if (truth && p.ids.filter(id => truth[id]).length !== 1) return false;")]),
    ("Q6's constant with its sign lost", "engine.js", "part: numPart({ fam: 'constNeg', prm, xs: xs.map(v => Q(v)), ys, k, ans: k,", "part: numPart({ fam: 'constNeg', prm, xs: xs.map(v => Q(v)), ys, k, ans: qneg(k),"),
    ("Q7 keys option A too (and the clean rule lets it)", [("engine.js", "correct: options.map((o, i) => o.ok ? i : -1).filter(i => i >= 0), key: keyOf('selAll', prm)", "correct: options.map((o, i) => o.ok || i === 0 ? i : -1).filter(i => i >= 0), key: keyOf('selAll', prm)"),
      ("coach.js", "    return it.options.every((o, i) => (it.correct.indexOf(i) >= 0) === truth(o) && truth(o) === !!o.ok); }", "    return true; }")]),
    ("Q8(a) keyed to \"does not start at 0\" (and the clean rule lets it)", [("engine.js", "correct: ids.indexOf(prop ? 'yes' : 'no'), key: keyOf('rowOffA', prm)", "correct: ids.indexOf('zero'), key: keyOf('rowOffA', prm)"),
      ("coach.js", "      if (truth && (p.ids.filter(id => truth[id]).length !== 1 || !truth[p.ids[p.correct]])) return false;", "      if (truth && p.ids.filter(id => truth[id]).length !== 1) return false;")]),
    ("Q8(b) keyed to the cost of the next row", "engine.js", "ans: prop ? null : mulx(p, Q(xs[o])), money: true, key: keyOf('rowOffB', prm)", "ans: prop ? null : mulx(p, Q(xs[(o + 1) % 4])), money: true, key: keyOf('rowOffB', prm)"),
    ("Q9 keyed to \"both\" (and the clean rule lets it)", [("engine.js", "correct: ids.indexOf('origin'), key: keyOf('linProp', prm)", "correct: ids.indexOf('both'), key: keyOf('linProp', prm)"),
      ("coach.js", "    if (it.fam === 'linProp') return it.ids[it.correct] === 'origin' && it.b.n !== 0n;", "    if (it.fam === 'linProp') return it.b.n !== 0n;")]),
    ("Q10's constant upside down", "engine.js", "part: eqPart({ fam: 'eqTab', prm, y: st.y, x: st.x, xs: xs.map(v => Q(v)), ys, k, ans: k,", "part: eqPart({ fam: 'eqTab', prm, y: st.y, x: st.x, xs: xs.map(v => Q(v)), ys, k: qdiv(ONE, k), ans: qdiv(ONE, k),"),
    ("Q11's constant one too big", "engine.js", "part: eqPart({ fam: 'eqGraph', prm, y: 'y', x: 'x', P1, P2, k, ans: k,", "part: eqPart({ fam: 'eqGraph', prm, y: 'y', x: 'x', P1, P2, k: qadd(k, ONE), ans: qadd(k, ONE),"),
    ("Q12(a)'s letters swapped", "engine.js", "eqPart({ label: 'a', fam: 'eqStory', stem: st.a(nm), prm, y: st.y, x: st.x,", "eqPart({ label: 'a', fam: 'eqStory', stem: st.a(nm), prm, y: st.x, x: st.y,"),
    ("Q12(b) not turned the other way round", "engine.js", "prm, y: st.x, x: st.y, k: qdiv(ONE, k), k0: k, n, T: Tt, sto, ans: qdiv(ONE, k)", "prm, y: st.x, x: st.y, k: k, k0: k, n, T: Tt, sto, ans: k"),
    ("Q13's last box, found backward, one off", "engine.js", "ans: [y1, y2, Q(x3)]", "ans: [y1, y2, Q(x3 + 1)]"),
    ("Q14(a)'s two constants swapped", "engine.js", "ans: [kA, kB], key: keyOf('twoK', prm)", "ans: [kB, kA], key: keyOf('twoK', prm)"),
    ("Q14(b) the two distances added", "engine.js", "gap = qabs(qsub(kA, kB)), ans = qmul(gap, Q(t));", "gap = qabs(qsub(kA, kB)), ans = qmul(qadd(kA, kB), Q(t));"),
    ("Q15 one too many", "engine.js", "ans: xT, unitAfter: st.xu, key: keyOf('pastGrid', prm)", "ans: qadd(xT, ONE), unitAfter: st.xu, key: keyOf('pastGrid', prm)"),
    # judging
    ("a named mistake marked right (a number)", "coach.js", "  if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule(), step: hit[0].step == null ? null : hit[0].step };", "  if (hit.length) return { v: 'right', what: [] };"),
    ("a rounded constant accepted", "coach.js", "  if (places(ans) < 0 && roundedTo(ans, typed)) return { v: 'wrong',", "  if (places(ans) < 0 && roundedTo(ans, typed)) return { v: 'right',"),
    ("Q8(b): \"none\" accepted", "coach.js", "  if (isNone) return p.none ? { v: 'right', what: [] } : { v: 'wrong',", "  if (isNone) return p.none || true ? { v: 'right', what: [] } : { v: 'wrong',"),
    ("a table's last box not judged (Q1(a), Q13)", "coach.js", "  if (vals.every((v, k) => qeq(v, p.ans[k]))) return { v: 'right', what: [] };", "  if (vals.slice(0, 2).every((v, k) => qeq(v, p.ans[k]))) return { v: 'right', what: [] };"),
    ("Q14(a): one constant right is right", "coach.js", "  if (okA && okB) return { v: 'right', what: [] };", "  if (okA) return { v: 'right', what: [] };"),
    ("a line with a start added marked right (y = kx + b)", "coach.js", "  if (sameLine(got, K) && r.letter != null) {", "  if (qeq(got.m, K.m) && r.letter != null) {"),
    ("an equation in other letters than the story's marked right", "coach.js", "    if (!letterOk || !depOk) return { v: 'form',", "    if (false) return { v: 'form',"),
    ("Q12(b) from a wrong (a) not followed through on the test", "coach.js", "if (f && sameLine(got, f.want) && r.letter === X && depOk) return ctx.mode === 'test' ? { v: 'right', follow: true,", "if (f && sameLine(got, f.want) && r.letter === X && depOk) return ctx.mode === 'test' ? { v: 'wrong', follow: true,"),
    ("a choice part's next option marked right too", "coach.js", "  if (k === x.correct) return { v: 'right', what: [] };", "  if (k === x.correct || k === (x.correct + 1) % x.opts.length) return { v: 'right', what: [] };"),
    ("select all: a right pick missed is right", "coach.js", "  if (!wrongPicks.length && !missed.length) return { v: 'right', what: [] };", "  if (!wrongPicks.length) return { v: 'right', what: [] };"),
    ("a line to graph: a missed origin left to the kit's words", "coach.js", "  if (which === 'start') return 'Your line does not pass through the [[origin]].", "  if (false) return 'Your line does not pass through the [[origin]]."),
    ("the paper's wrong answers include the key", "coach.js", "  const out = [], seen = [keyHtml(p)];", "  const out = [keyHtml(p)], seen = [];"),
    ("the paper's wrong lines include the key", "coach.js", "  if (p.kind === 'lgraph') return lgChoices(p).map(z => ({ m: kstr(z.m), b: kstr(z.b) }));", "  if (p.kind === 'lgraph') return [{ m: p.p, b: ZERO }].concat(lgChoices(p)).map(z => ({ m: kstr(z.m), b: kstr(z.b) }));"),
    # the readers (the review's rulings 1, 3, 16 and the unit words)
    ("ruling 1: the number boxes refuse a thousands comma", "engine.js", "  let t = dropThousands(tidy(raw));\n  /* a point (0, b)", "  let t = tidy(raw);\n  /* a point (0, b)"),
    ("ruling 3: after a minus, only the whole part negative (−1 1/2 as −1 + 1/2)", "engine.js", "return { val: m[1] ? qneg(v) : v, shape: 'mixed' }; }", "return { val: m[1] ? qadd(qneg(Q(m[2])), Q(m[3], m[4])) : v, shape: 'mixed' }; }"),
    ("ruling 3: a mixed number in an equation read as a product (2 1/2x as (2/2)x)", "engine.js", "toks.push('#' + (BigInt(x) * d + r) + '/' + d); k += 3; continue; }", "toks.push('#' + (BigInt(x) * r) + '/' + d); k += 3; continue; }"),
    ("ruling 16: a leading + is not the number", [("engine.js", "  s = s.trim().replace(/^\\+\\s*(?=[\\d.(])/, '');", "  s = s.trim();"),
      ("engine.js", "  t = String(t).trim().replace(/^\\+\\s*/, '');", "  t = String(t).trim();")]),
    ("a $ or a unit word in a box unread", "engine.js", "  t = dropWords(t.replace(GLUED, '$1 ').replace(/\\$/g, ' ').replace(/¢/g, ' cents ')).replace(/[°%]/g, ' ').replace(/\\s+/g, ' ').trim();", "  t = t.replace(/[°%]/g, ' ').replace(/\\s+/g, ' ').trim();"),
    ("2/5x read as 2/(5x)", "engine.js", "      else if (x === '/') { i++; a = vdiv(a, unary()); }", "      else if (x === '/') { i++; a = vdiv(a, term()); }"),
    # figures
    ("a line drawn one unit too high", "fig.js", "  (f.lines || []).forEach((l, i) => { const c = clip(l, w); if (!c) return;", "  (f.lines || []).forEach((l, i) => { const c = clip({ m: l.m, b: E.qadd(qv(l.b), qv(1)) }, w); if (!c) return;"),
    ("the y-axis numbered one step off", "fig.js", "  for (let j = sy; j <= ny; j += sy) { const y = w.y0 + j * ys, t = numT(y), tw = tbw(t, FS);", "  for (let j = sy; j <= ny; j += sy) { const y = w.y0 + j * ys, t = numT(y + ys), tw = tbw(t, FS);"),
    ("a marked point drawn half a square off", "fig.js", "cx=\"' + f1(x) + '\" cy=\"' + f1(y) + '\" r=\"4.5\"/>'", "cx=\"' + f1(x + k / 2) + '\" cy=\"' + f1(y) + '\" r=\"4.5\"/>'"),
    ("a small graph's dots drawn a unit high", "fig.js", "cy=\"' + f1(PY(qnum(P[1]))) + '\" r=\"4\"/>'", "cy=\"' + f1(PY(qnum(P[1]) + 1)) + '\" r=\"4\"/>'"),
    ("a small graph's words leave a marked point out", "fig.js", "' marked at ' + and(g.pts) : '')", "' marked at ' + and(g.pts.slice(1)) : '')"),
    ("a table's numbers one more than its pairs", "fig.js", "'<td>' + (fmt === 'money' ? E.M(esc(E.d2(qv(v)))) : E.M(nHtml(v))) + '</td>'", "'<td>' + (fmt === 'money' ? E.M(esc(E.d2(qv(v)))) : E.M(nHtml(E.qadd(qv(v), qv(1))))) + '</td>'"),
    ("the grid too small for a phone", "fig.js", "  const PLOT = o.plot || (story ? 225 : 255), k = Math.min(PLOT / nx, PLOT / ny), PX = x =>", "  const PLOT = o.plot || (story ? 100 : 118), k = Math.min(PLOT / nx, PLOT / ny), PX = x =>"),
    # ruling 43 (Unit 7's numbers stay off the page) and the glossary's own numbers
    ("ruling 43: the engine stops steering by the lessons' lines", "engine.js", "const SH = { lines: new Set(SHOWN.lines),", "const SH = { lines: new Set(),"),
    ("ruling 43: the lessons' stories come back", "engine.js", "  v = (SSI().get(ks[0]) || []).some(set => {", "  v = [].some(set => {"),
    ("the glossary's example lines come back as questions", "engine.js", "[SH.lines, GL.lines].forEach(L =>", "[SH.lines].forEach(L =>"),
    ("a card's example a lesson's line (y = 3x)", "engine.js", "const GLOSS_EX = { prop: [[17, 5], 0],", "const GLOSS_EX = { prop: [[3, 1], 0],"),
    # the help
    ("a Hint states its own answer", "coach.js", "  return sign + posHint(t, qabs(x), qabs(y));", "  return sign + posHint(t, qabs(x), qabs(y)) + ' It comes to ' + n(OPV[t](x, y)) + '.';"),
    ("a walkthrough step divides by multiplying", "coach.js", "const OPV = { add: qadd, sub: qsub, mul: qmul, div: qdiv };", "const OPV = { add: qadd, sub: qsub, mul: qmul, div: qmul };"),
    ("a product written with ×", "coach.js", "const kMul = (k, x) => nc(k) + '(' + n(x) + ')';", "const kMul = (k, x) => nc(k) + ' × ' + n(x);"),
    ("a wrong option without its reason", "coach.js", "const ch = (label, ok, why) => ({ label, ok: !!ok, why: why || '' });", "const ch = (label, ok, why) => ({ label, ok: !!ok, why: '' });"),
    ("Q14(a)'s Hint 3 ends without its check", "coach.js", "    { say: 'Check ' + p.sto.B + ' with another marked point: ' + divT(p.P[1][1], p.P[1][0]) + ' = ' + n(p.kB) + '.' }],", "    { say: 'So ' + p.sto.B + '’s constant is ' + divT(p.P[1][1], p.P[1][0]) + ' = ' + n(p.kB) + '.' }],"),
    ("\"slope\" on a Unit 7 page (Q14(a)'s Hint 1)", "help.js", "notice: p => 'Compare the [[constProp|constants of proportionality]], each in '", "notice: p => 'Compare the [[constProp|constants of proportionality]], the slopes, each in '"),
    ("Hint 1 names a number the page does not print", "help.js", "'. For ' + p.sto.A + ', divide a distance by its hours. For '", "'. For ' + p.sto.A + ', divide a distance by its hours, like ' + n(qmul(p.kA, Q(11))) + ' miles in 11 hours. For '"),
    ("ruling 42: a line to graph's Hint 1 draws the line", "help.js", "X.fig(FG.helpPlane({ w: gridOf(p), story: true, every: lgEvery(p), plot: 225, names: [p.grid.xname, p.grid.yname], marks: [{ x: ZERO, y: ZERO, t: '(0, 0)' }],", "X.fig(FG.helpPlane({ w: gridOf(p), story: true, every: lgEvery(p), plot: 225, names: [p.grid.xname, p.grid.yname], lines: [{ m: p.p, b: ZERO, cls: 'ln1 xs1' }], marks: [{ x: ZERO, y: ZERO, t: '(0, 0)' }],"),
    ("a glossary definition over 15 words", "help.js", "unitRate: { word: 'unit rate', def: 'the amount of y for 1 of x',", "unitRate: { word: 'unit rate', def: 'the amount of y that you get for each 1 of x, in a table, a graph, an equation or a story',"),
    ("a card's arithmetic false", "help.js", "'. Check: ' + mm(kR + '(2) = 5.4') + ', and 2 pounds cost $5.40.'", "'. Check: ' + mm(kR + '(2) = 5.5') + ', and 2 pounds cost $5.40.'"),
    ("a Watch out of three items", "help.js", "const two = (a, b) => '<ul><li>' + a + '</li><li>' + b + '</li></ul>';", "const two = (a, b) => '<ul><li>' + a + '</li><li>' + b + '</li><li>Check your work, not just the answer.</li></ul>';"),
    ("a Watch out with no wrong result joined by not", "help.js", "'), the constant is ' + mm(yP(2) + ' ÷ 2 = ' + kP) + ', not ' + mm('2 ÷ ' + yP(2)) + '.',", "'), the constant is ' + mm(yP(2) + ' ÷ 2 = ' + kP) + '.',"),
    ("a card's picture marks a point off its line", "help.js", "{ x: Q(5), y: Q(17), t: '(5, 17)', left: true }", "{ x: Q(5), y: Q(18), t: '(5, 17)', left: true }"),
    # the review's rulings: what review_check.js and the unit's checks prove
    ("ruling 4: a fraction spoken \"slash\"", "engine.js", "  t = t.replace(/(\\d)\\s*\\/\\s*(?=[−-]?\\d)/g, '$1 over ');\n", ""),
    ("ruling 5: the check point says the question's value for the typed line's (\"gives 250, not 250\")", "coach.js", "your equation gives ' + Y + ' = ' + n(qmul(got.m, P[0]))", "your equation gives ' + Y + ' = ' + n(P[1])"),
    ("ruling 10: a hyphen for minus (Q6's table, its key and its help)", "engine.js", "function nHtml(q) { q = qv(q); const a = qabs(q); return (q.n < 0n ? '−' : '')", "function nHtml(q) { q = qv(q); const a = qabs(q); return (q.n < 0n ? '-' : '')"),
    ("ruling 12: a number of 1,000 or more without its comma", "engine.js", "const withCommas = s => s.replace(/^(\\d+)/, m => m.length > 3 ? m.replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',') : m);", "const withCommas = s => s;"),
    ("ruling 14: two points on the y-axis not called an up-and-down line", "coach.js", "  if (P.length >= 2 && P.every(z => qeq(z[0], P[0][0]))) return 'Your points are on one up-and-down line.", "  if (false) return 'Your points are on one up-and-down line."),
    ("ruling 21: Q1(b)'s window ends at the key's last grid point", "engine.js", "w = { x0: 0, x1, y0: 0, y1: qnum(qmul(Q(c.NY), ysq)), xs: c.xs, ys: qnum(ysq) };", "w = { x0: 0, x1, y0: 0, y1: qnum(mulx(p, Q(x1))), xs: c.xs, ys: qnum(ysq) };"),
    ("ruling 33: two questions may share a subject", "engine.js", "const clash = (subj, used) => [].concat(subj).some(v => used.has(v));", "const clash = (subj, used) => false;"),
    ("ruling 44: Q1(b)'s line stops short of the window", "engine.js", "domain: [0, isInt(xe) ? qnum(xe) : kstr(xe)], exit: c.ex,", "domain: [0, qnum(xe) - c.xs], exit: c.ex,"),
    ("ruling 46: Q3's four things at any speed (a wind-up toy at 45 inches a second)", "engine.js", "const out = [], v0 = st.v[0] - 1e-9, v1 = st.v[1] + 1e-9;", "const out = [], v0 = 1e-6, v1 = 60;"),
    ("ruling 46: Q15's time and amount past what its thing can do (rain for 60 hours)", "engine.js", "if (yT <= ny * ys || xT > st.tmax || yT > st.ymax) continue;", "if (yT <= ny * ys) continue;"),
    ("ruling 46: a speed no boat or plane goes", "engine.js", "if (kA >= st.k[0] && kA <= st.k[1] && !shownKnd(kA, 1) && !storyShownN(kA)) ok.push(Q14D(d));", "if (kA > 0 && !shownKnd(kA, 1) && !storyShownN(kA)) ok.push(Q14D(d));"),
    ("ruling 49: Q1(b)'s axis numbers on every line (they crowd)", [("engine.js", "out.push({ X, NY, ex, sp, tmax, yn: NY > 8 ? 2 : 1 }); }", "out.push({ X, NY, ex, sp, tmax, yn: 1 }); }"),
      ("engine.js", "if (xn === undefined) { xn = q1xn(z.X, z.NY, xs, +ys, z.yn); XN1.set(xk, xn); }", "if (xn === undefined) { xn = 1; XN1.set(xk, xn); }")]),
    ("ruling 49: a plane's numbers on every line (they crowd)", "fig.js", "sx: [1, 2, 5].find(s => s * k >= xwid + 4) || 10, sy: [1, 2, 5].find(s => s * k >= FS + 4) || 10 };", "sx: 1, sy: 1 };"),
    ("ruling 29: a plane's words say the wrong count", "fig.js", "every === 1 ? 'the ' + axis + '-axis counting by ' + numT(st)", "every === 1 ? 'the ' + axis + '-axis counting by ' + numT(st * 2)"),
    ("Q5: an axis that counts by 1 (both axes scaled, the paper's point)", "engine.js", "const Q5SX = [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40, 50], Q5SY = [2,", "const Q5SX = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40, 50], Q5SY = [1, 2,"),
    ("Q7's stem says how many are right", "engine.js", "stem: 'Select all the relationships that are proportional.'", "stem: 'Select the two relationships that are proportional.'"),
    # the Unit 7 review's rulings 12 and 13 (rulings7_check.js --sets) and 31 (R4's six real faults, not named mistakes: the clean
    # rule lets each through, so a check that reads the page must catch it)
    ("ruling 12: a gallons story explained in dollars (Q7)", "coach.js", ": 'The tank starts with ' + n(o.f) + ' gallons, so the gallons are not ' + n(o.k) + ' times the number of ' + o.xn)", ": cap(cash(o.f)) + ' is added at the start, so the total is not ' + cash(o.k) + ' times the number of ' + o.xn)"),
    ("ruling 12: a count without its noun (Q12(a): \"That is for 6.\")", "coach.js", "as the constant. That is for ' + p.n + ' ' + p.sto.xw + 's: divide by ' + p.n }]),", "as the constant. That is for ' + p.n + ': divide by ' + p.n }]),"),
    ("ruling 13: a help picture numbered on every line where the question numbers every second", "help.js", "const lgEvery = p => [p.grid.xn || 1, p.grid.yn || 1];", "const lgEvery = p => [1, 1];"),
    ("ruling 13: Q5(a)'s Hint 1 picture drops the marked points", "help.js", "step: scaleStep(p.w, q5X(p), q5Y(p)), dots: [p.P1, p.P2],", "step: scaleStep(p.w, q5X(p), q5Y(p)),"),
    ("ruling 13: a point's name two squares from its dot", "fig.js", "const off = (mk.left ? [L0, L1, R0, R1] : mk.below ?", "const off = [[9, -60]].concat(mk.left ? [L0, L1, R0, R1] : mk.below ?"),
    ("ruling 31: Q4's constant half a unit too big", "engine.js", "ans: k, unitAfter: st.rate, key: keyOf('constTab', prm)", "ans: qadd(k, Q(1, 2)), unitAfter: st.rate, key: keyOf('constTab', prm)"),
    ("ruling 31: Q6's constant one too negative", "engine.js", "part: numPart({ fam: 'constNeg', prm, xs: xs.map(v => Q(v)), ys, k, ans: k,", "part: numPart({ fam: 'constNeg', prm, xs: xs.map(v => Q(v)), ys, k, ans: qsub(k, ONE),"),
    ("ruling 31: Q8(b)'s cost ten cents too much", "engine.js", "ans: prop ? null : mulx(p, Q(xs[o])), money: true, key: keyOf('rowOffB', prm)", "ans: prop ? null : qadd(mulx(p, Q(xs[o])), Q(1, 10)), money: true, key: keyOf('rowOffB', prm)"),
    ("ruling 31: Q12(b) turned over from the constant plus one", "engine.js", "prm, y: st.x, x: st.y, k: qdiv(ONE, k), k0: k, n, T: Tt, sto, ans: qdiv(ONE, k)", "prm, y: st.x, x: st.y, k: qdiv(ONE, qadd(k, ONE)), k0: k, n, T: Tt, sto, ans: qdiv(ONE, qadd(k, ONE))"),
    ("ruling 31: Q14(a)'s B constant five too big", "engine.js", "ans: [kA, kB], key: keyOf('twoK', prm)", "ans: [kA, qadd(kB, Q(5))], key: keyOf('twoK', prm)"),
    ("ruling 31: Q14(b) for one hour more", "engine.js", "gap = qabs(qsub(kA, kB)), ans = qmul(gap, Q(t));", "gap = qabs(qsub(kA, kB)), ans = qmul(gap, Q(t + 1));"),
    # ruling 53: the tables built as the unit loads (only the load's time shows it)
    ("ruling 53: every table built as the unit loads", "engine.js", "if (node) module.exports = api; else root.Practice = api;",
     "if (node) module.exports = api; else root.Practice = api;\n[api.Q1C, api.Q2C, api.Q3C, api.Q5C, api.Q6K, api.Q9C, api.Q11C, api.Q15C].forEach(f => f());"),
    # the second look's rulings (29 Nov 2026), each set's rules: the paper's wrong answers (32), Q9's balanced four (33), a can't-read
    # line naming the question's numbers (35), a rate past two places (39), money with one place (40), a printed constant that is
    # another question's answer (42)
    ("ruling 48: Q8(a)'s four by the case again", "engine.js", "const ids = T.shuffle(['yes', 'no', 'two', 'zero']), sto", "const ids = T.shuffle(prop ? ['yes', 'no', 'rise', 'zero'] : ['no', 'two', 'rise', 'zero']), sto"),
    ("ruling 33: Q9's four not balanced", "engine.js", "const ids = T.shuffle(['both', 'wrong', 'origin', 'neither'])", "const ids = T.shuffle(['both', 'start', 'origin', 'neither'])"),
    ("ruling 35: the can't-read examples as they were", "coach.js", "  if (r && r.v === 'unread') r.what = r.what.map(t => unreadEx(p, t));", "  if (r && r.v === 'unread') r.what = r.what.slice();"),
    ("ruling 39: a rate to four places in the help", "coach.js", "const kx = (k, x) => E.coefT(k, x || 'x', fk(k) ? 'frac' : 'dec');", "const kx = (k, x) => E.coefT(k, x || 'x', places(k) < 0 ? 'frac' : 'dec');"),
    ("ruling 40: money with one place", "coach.js", "const mq = (p, v) => isMoney(p) ? E.m2(v) : n(v);", "const mq = (p, v) => n(v);"),
    ("ruling 50: Q8(a)'s two rows the first two that agree", "engine.js", "[g1, g2] = T.shuffle(good.slice()).slice(0, 2).sort((a, b) => a - b);", "[g1, g2] = good;"),
    ("ruling 52: Q5(b)'s before option opening as the key does", "engine.js", "startW = T.r() < 0.5 ? sAmt : sCost;", "startW = flip ? sAmt : sCost;"),
    ("ruling 42: Q2's equation may print another question's answer", "engine.js", "  const Q2 = take(q2(seed, used)); prints(Q2.k);", "  const Q2 = take(q2(seed, used));"),
]

def copy():
    d = tempfile.mkdtemp(prefix="a7u7plant-", dir=os.environ.get("PLANT_TMP") or None)
    os.makedirs(os.path.join(d, "a7", "practice", "u7"))
    os.symlink(os.path.join(PRACTICE, "kit"), os.path.join(d, "a7", "practice", "kit"))
    os.symlink(os.path.join(A7, "build"), os.path.join(d, "a7", "build"))
    for f in FILES:
        shutil.copy(os.path.join(HERE, f), os.path.join(d, "a7", "practice", "u7", f))
    return d, os.path.join(d, "a7", "practice", "u7")

def first(out):
    """the first failure a check prints (rulings7_check prints its numbers first, two spaces in too: its failures say "ruling")"""
    ls = out.splitlines()
    return ([l for l in ls if l.startswith("  ruling ")] or [l for l in ls if l.startswith("  ")] or out.strip().splitlines()[-1:] or ["?"])[0].strip()[:110]

ENV = dict(os.environ, U7_FAST="1")
# plants whose fault is rare enough to need more of rulings7_check's sets than 300 (ruling 49's wider Q2: a printed constant that
# is a later answer first comes at set 432, 18 times in 3,000)
SETS7 = {"ruling 42: Q2's equation may print another question's answer": "3000"}
def checks(ud, n7="300"):
    r = subprocess.run(["node", "u7_check.js", "300", "100"], cwd=ud, capture_output=True, text=True, env=ENV)
    if r.returncode: return "u7_check: " + first(r.stdout + r.stderr)
    r = subprocess.run([sys.executable, "verify.py"], cwd=ud, capture_output=True, text=True, env=ENV)
    if r.returncode: return "verify: " + first(r.stdout + r.stderr)
    r = subprocess.run(["node", "mc_check.js", "300"], cwd=ud, capture_output=True, text=True, env=ENV)
    if r.returncode: return "mc_check: " + first(r.stdout + r.stderr)
    r = subprocess.run(["node", "review_check.js", "300"], cwd=ud, capture_output=True, text=True, env=ENV)
    if r.returncode: return "review_check: " + first(r.stdout + r.stderr)
    r = subprocess.run(["node", "rulings7_check.js", n7, "30", "--sets"], cwd=ud, capture_output=True, text=True, env=ENV)
    if r.returncode: return "rulings7_check: " + first(r.stdout + r.stderr)
    return None

def edits_of(plant):
    return plant[1] if isinstance(plant[1], list) else [tuple(plant[1:])]

def planted(plant):
    """the plant's sources, or None when its text is not found exactly once"""
    srcs = {}
    for f, old, new in edits_of(plant):
        src = srcs.get(f) or open(os.path.join(HERE, f), encoding="utf-8").read()
        if src.count(old) != 1: print(f"PLANT NOT APPLIED ({src.count(old)} matches): {plant[0]}"); return None
        srcs[f] = src.replace(old, new)
    return srcs

if "--dry" in sys.argv:
    bad = sum(1 for p in PLANTS if planted(p) is None)
    print(f"plant_check --dry: {len(PLANTS) - bad} of {len(PLANTS)} plants apply" + ("" if bad else " — ALL APPLY")); sys.exit(1 if bad else 0)

if "--only" in sys.argv:
    want = sys.argv[sys.argv.index("--only") + 1].split("|")
    PLANTS = [p for p in PLANTS if any(w in p[0] for w in want)]
failed = 0
d, ud = copy()
try:
    base = checks(ud)
    if base:
        print("the unplanted copy fails: " + base); sys.exit(1)
    for plant in PLANTS:
        srcs = planted(plant)
        if srcs is None: failed += 1; continue
        for f, src in srcs.items(): open(os.path.join(ud, f), "w", encoding="utf-8").write(src)
        got = checks(ud, SETS7.get(plant[0], "300"))
        print(("caught  " if got else "MISSED  ") + plant[0] + ("  ←  " + got if got else ""), flush=True)
        if not got: failed += 1
        for f in srcs: shutil.copy(os.path.join(HERE, f), os.path.join(ud, f))
finally:
    shutil.rmtree(d, ignore_errors=True)
print(f"plant_check: {len(PLANTS) - failed} of {len(PLANTS)} planted errors caught" + ("" if failed else " — ALL CAUGHT"))
sys.exit(1 if failed else 0)
