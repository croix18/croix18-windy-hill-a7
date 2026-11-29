"""A7 Unit 10 practice: planted errors.   python3 plant_check.py
Each plant is one edit a careless change could make to the sources. On a copy of this folder (never the sources themselves),
the unit's checks (u10_check.js on 300 sets; then, if it passes, verify.py on the 100 it writes out; then mc_check.js on 300;
then review_check.js on 300, its rules for each set — the shares across sets need 2,000 sets or more)
must fail on every plant, and pass on the copy with none. (U10_FAST makes each stop at its first failing set.)"""
import os, shutil, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
PRACTICE = os.path.dirname(HERE)
A7 = os.path.dirname(PRACTICE)
FILES = ["shown.js", "shown10.py", "engine.js", "coach.js", "help.js", "fig.js", "unit.js", "u10_check.js", "verify.py", "mc_check.js", "review_check.js"]
PLANTS = [
    # a wrong key in every question
    ("Q1's start one too big", "engine.js", "ys, l: { m, b }, ans: [b, b.n === 0n ? 'yes' : 'no']", "ys, l: { m, b: qadd(b, ONE) }, ans: [b, b.n === 0n ? 'yes' : 'no']"),
    ("Q1: a proportional table judged not proportional", "coach.js", "const yOk = qeq(r.q, p.l.b), want = p.l.b.n === 0n;", "const yOk = qeq(r.q, p.l.b), want = false;"),
    ("Q1's key says no for a proportional table", "unit.js", "p.kind === 'start' ? [E.kstr(p.l.b), p.l.b.n === 0n ? 'yes' : 'no']", "p.kind === 'start' ? [E.kstr(p.l.b), 'no']"),
    ("Q2 keys option A too (and the clean rule lets it)", [("engine.js", "correct: all.map((o, i) => o.ok ? i : -1).filter(i => i >= 0), key: keyOf('selProp', prm)", "correct: all.map((o, i) => o.ok || i === 0 ? i : -1).filter(i => i >= 0), key: keyOf('selProp', prm)"),
      ("coach.js", "    return it.options.every((o, i) => (it.correct.indexOf(i) >= 0) === (o.b.n === 0n)); }", "    return true; }")]),
    ("Q3 keyed one graph over", "engine.js", "correct: graphs.findIndex(g => g.ok), key: keyOf('graphProp', prm)", "correct: (graphs.findIndex(g => g.ok) + 1) % 4, key: keyOf('graphProp', prm)"),
    ("Q4's slope with its sign lost", "engine.js", "part: numPart({ fam: 'slope2', prm, P1, P2, l, ans: l.m, key:", "part: numPart({ fam: 'slope2', prm, P1, P2, l, ans: qneg(l.m), key:"),
    ("Q5's slope halved", "engine.js", "ys, l, ans: m, key: keyOf('slopeTab', prm)", "ys, l, ans: qdiv(m, Q(2)), key: keyOf('slopeTab', prm)"),
    ("Q6(a)'s slope positive", "engine.js", "prm, l, P1, P2, ys, st: sto, ans: l.m, key: keyOf('fallA', prm)", "prm, l, P1, P2, ys, st: sto, ans: qneg(l.m), key: keyOf('fallA', prm)"),
    ("Q6(b) keyed to the other way (a falling story's amount added)", "engine.js", "correct: ord.findIndex(o => o.id === (rise ? 'add' : 'lose'))", "correct: ord.findIndex(o => o.id === (rise ? 'lose' : 'add'))"),
    ("Q7's side one too long", "engine.js", "ans: Q(giveH ? V : H), imode: 'decimal', key: keyOf('tri', prm)", "ans: Q(giveH ? V + 1 : H + 1), imode: 'decimal', key: keyOf('tri', prm)"),
    ("Q8's line to graph one unit up", "engine.js", "line: { m: fstr(m), b: fstr(b) }, l, gp: pts", "line: { m: fstr(m), b: fstr(qadd(b, ONE)) }, l, gp: pts"),
    ("Q9(a)'s last box one off", "engine.js", "ans: yv, sto: { id: st.id, x: st.x, y: st.y, dir: st.dir }", "ans: yv.map((v, k) => k === 3 ? qadd(v, ONE) : v), sto: { id: st.id, x: st.x, y: st.y, dir: st.dir }"),
    ("Q9(b)'s segment one short", "engine.js", "domain: [0, xe], gp, key: keyOf('graphStory', prm)", "domain: [0, xe - 1], gp, key: keyOf('graphStory', prm)"),
    ("Q10's two meanings swapped", "engine.js", "correct: ids.indexOf(which === 'm' ? 'each' : 'start')", "correct: ids.indexOf(which === 'm' ? 'start' : 'each')"),
    ("Q11(a)'s slope with its sign turned", "engine.js", "unitAfter: st.rate, ans: m, key: keyOf('storySlope', prm)", "unitAfter: st.rate, ans: qneg(m), key: keyOf('storySlope', prm)"),
    ("Q11(b)'s start the first pair's value", "engine.js", "unitAfter: st.unit, ans: b, imode: 'decimal', key: keyOf('storyStart', prm)", "unitAfter: st.unit, ans: ys[0], imode: 'decimal', key: keyOf('storyStart', prm)"),
    ("Q12 keyed to the proportional reading", "engine.js", "correct: ids.indexOf('key'), key: keyOf('slopeMeaning', prm)", "correct: ids.indexOf('prop'), key: keyOf('slopeMeaning', prm)"),
    ("Q13's b with its sign lost", "engine.js", "part: eqPart({ fam: 'graphEq', prm, l, P0, P1, ans: l,", "part: eqPart({ fam: 'graphEq', prm, l: { m: l.m, b: qneg(l.b) }, P0, P1, ans: l,"),
    ("Q14's slope upside down", "engine.js", "part: eqPart({ fam: 'tableEq', prm, l, xs:", "part: eqPart({ fam: 'tableEq', prm, l: { m: qdiv(ONE, l.m), b: l.b }, xs:"),
    ("Q15's b one too big", "engine.js", "part: eqPart({ fam: 'pointsEq', prm, l, P1, P2,", "part: eqPart({ fam: 'pointsEq', prm, l: { m: l.m, b: qadd(l.b, ONE) }, P1, P2,"),
    ("Q16's letters swapped", "engine.js", "part: eqPart({ fam: 'storyEq', prm, l, y: st.y, x: st.x,", "part: eqPart({ fam: 'storyEq', prm, l, y: st.x, x: st.y,"),
    # judging
    ("a rounded slope accepted (an equation)", "coach.js", "    if (tv === Math.round(kv) || tv === Math.trunc(kv)) return { v: 'wrong', what: ['That is what you get if you rounded the slope.", "    if (tv === Math.round(kv) || tv === Math.trunc(kv)) return { v: 'right', what: ['That is what you get if you rounded the slope."),
    ("a rounded slope accepted (a number)", "coach.js", "  if (places(ans) < 0 && roundedTo(ans, typed)) return { v: 'wrong',", "  if (places(ans) < 0 && roundedTo(ans, typed)) return { v: 'right',"),
    ("a named mistake marked right", "coach.js", "  if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule(), step: hit[0].step == null ? null : hit[0].step };", "  if (hit.length) return { v: 'right', what: [] };"),
    ("Q1's empty Proportional? box is a try", "coach.js", "  if (!String(t[1] || '').trim()) return { v: 'unread', what: ['Fill in every box: the Proportional? box is still empty.'] };", "  if (!String(t[1] || '').trim()) return { v: 'wrong', what: ['Fill in every box.'] };"),
    ("Q9(a): a wrong last box accepted", "coach.js", "  if (vals.every((v, k) => qeq(v, p.ans[k]))) return { v: 'right', what: [] };", "  if (vals.slice(0, 3).every((v, k) => qeq(v, p.ans[k]))) return { v: 'right', what: [] };"),
    ("an equation not in slope-intercept form marked right", "coach.js", "    if (!r.si) return { v: 'form',", "    if (false) return { v: 'form',"),
    ("Q16 in the wrong letters marked right", "coach.js", "    if (!letterOk || !depOk) return { v: 'form',", "    if (!letterOk && !depOk) return { v: 'form',"),
    ("'n' read as yes", "engine.js", "  const yes = m[1][0] === 'y', rest", "  const yes = m[1] !== 'no', rest"),
    ("5/3x read as 5/(3x)", "engine.js", "      else if (x === '/') { i++; a = vdiv(a, unary()); }", "      else if (x === '/') { i++; a = vdiv(a, term()); }"),
    ("a line to graph: its key point off the line", "engine.js", "if (isInt(qdiv(y, Q(ys))) && qnum(y) >= w.y0 - 1e-9 && qnum(y) <= w.y1 + 1e-9) out.push([Q(x), y]); }", "if (isInt(qdiv(y, Q(ys))) && qnum(y) >= w.y0 - 1e-9 && qnum(y) <= w.y1 + 1e-9) out.push([Q(x), x > 0 ? qadd(y, Q(ys)) : y]); }"),
    ("a line to graph: the key among its wrong lines", "coach.js", "  if (p.kind === 'lgraph') return lgWrongs(p).map(", "  if (p.kind === 'lgraph') return [{ m: p.l.m, b: p.l.b }].concat(lgWrongs(p)).map("),
    ("a story's wrong line that cannot be drawn on its grid", "coach.js", "if (sameLine(z, l) || out.some(o => sameLine(o, z)) || gridPts(z, w, p.domain).length < 2) return;", "if (sameLine(z, l) || out.some(o => sameLine(o, z))) return;"),
    ("the paper's wrong answers include the key", "coach.js", "  const out = [], seen = [keyHtml(p)];", "  const out = [keyHtml(p)], seen = [];"),
    # figures
    ("a line drawn one unit too high", "fig.js", "  (f.lines || []).forEach((l, i) => { const c = clip(l, w, l.from, l.to); if (!c) return;", "  (f.lines || []).forEach((l, i) => { const c = clip({ m: l.m, b: qadd(qv(l.b), Q(1)) }, w, l.from, l.to); if (!c) return;"),
    ("the y-axis numbered one step off", "fig.js", "const t = numT(y), tw = tbw(t, FS);", "const t = numT(y + ys), tw = tbw(t, FS);"),
    ("the slope triangle's rise numbered one too many", "fig.js", "data-side=\"rise\" data-v=\"' + T.rise + '\"", "data-side=\"rise\" data-v=\"' + (T.rise + 1) + '\""),
    ("a marked point drawn half a square off", "fig.js", "cx=\"' + f1(x) + '\" cy=\"' + f1(y) + '\" r=\"4.5\"/>'", "cx=\"' + f1(x + k / 2) + '\" cy=\"' + f1(y) + '\" r=\"4.5\"/>'"),
    ("the grid too small for a phone", "fig.js", "const PLOT = (o && o.plot) || (story ? 225 : 265), k = Math.min(PLOT / nx, PLOT / ny)", "const PLOT = (o && o.plot) || (story ? 100 : 118), k = Math.min(PLOT / nx, PLOT / ny)"),
    ("Q3's dots drawn a unit high", "fig.js", "cy=\"' + f1(PY(qnum(P[1]))) + '\" r=\"4\"/>'", "cy=\"' + f1(PY(qnum(P[1]) + 1)) + '\" r=\"4\"/>'"),
    ("Q3's words for a screen reader leave a dot out", "fig.js", "'The points ' + and(g.pts)", "'The points ' + and(g.pts.slice(1))"),
    # ruling 43 and the glossary's own numbers
    ("ruling 43: the engine stops steering by the lessons' lines", "engine.js", "const SH = { lines: new Set(SHOWN.lines),", "const SH = { lines: new Set(),"),
    ("ruling 43: Q4 may ask the lessons' two points", "engine.js", "    if (shownPts(P1, P2) || shownLine(l.m, l.b)) return { bad: true };\n    const prm = { p: [x1, y1, x2, y2] };", "    const prm = { p: [x1, y1, x2, y2] };"),
    ("ruling 43: Q7 may draw the paper's slope triangle", "engine.js", "|| SH.tris.has(a + ',' + b) || GL.tris.has(a + ',' + b)) continue;", "|| GL.tris.has(a + ',' + b)) continue;"),
    ("Q7 may draw the glossary card's slope triangle", "engine.js", "|| SH.tris.has(a + ',' + b) || GL.tris.has(a + ',' + b)) continue;", "|| SH.tris.has(a + ',' + b)) continue;"),
    ("the glossary's example lines come back as questions", "engine.js", "const shownLine = (m, b) => SH.lines.has(lineKey(m, b)) || GL.lines.has(lineKey(m, b));", "const shownLine = (m, b) => SH.lines.has(lineKey(m, b));"),
    ("Q1 in other words than the paper's", "engine.js", "stem: 'A table of a linear relationship is shown. What is y when x is 0? Is the relationship also proportional?'", "stem: 'A table of a linear relationship is shown. Find y when x is 0. Is the relationship also proportional?'"),
    # the help
    ("a Hint states its own answer", "coach.js", "  return sign + posHint(t, qabs(x), qabs(y));", "  return sign + posHint(t, qabs(x), qabs(y)) + ' It comes to = ' + n(OPV[t](x, y)) + '.';"),
    ("a Hint step divides by multiplying", "coach.js", "const OPV = { add: qadd, sub: qsub, mul: qmul, div: qdiv };", "const OPV = { add: qadd, sub: qsub, mul: qmul, div: qmul };"),
    ("a worked check line's slope one off", "coach.js", "+ ' ÷ ' + par(dx) + ' = ' + (mode === 'dec' ? n(m) : sl(m));", "+ ' ÷ ' + par(dx) + ' = ' + (mode === 'dec' ? n(qadd(m, ONE)) : sl(qadd(m, ONE)));"),
    ("a product written with ×", "coach.js", "const mulT = (m, x) => (isInt(m) ? n(m) : '(' + fracS(m) + ')') + '(' + n(x) + ')';", "const mulT = (m, x) => (isInt(m) ? n(m) : '(' + fracS(m) + ')') + ' × ' + n(x);"),
    ("a wrong option without its reason", "coach.js", "const ch = (label, ok, why) => ({ label, ok: !!ok, why: why || '' });", "const ch = (label, ok, why) => ({ label, ok: !!ok, why: '' });"),
    ("Q5's Hint 3 ends without its check", "coach.js", "      { say: 'Check with two other pairs: ' + slopeChain(c, d) + ', the same.',", "      { say: 'So the slope is ' + sl(p.ans) + ', from ' + slopeChain(c, d) + '.',"),
    ("1 units", "coach.js", "const units = v => n(v) + (qeq(qv(v), ONE) ? ' unit' : ' units');", "const units = v => n(v) + ' units';"),
    ("Q6(b)'s Hint 2 repeats Hint 1", "help.js", "  first: x => x.st.dir > 0 ? { say: 'Look at the line: it rises from left to right, so the slope you found in part (a) is positive.', why: 'a positive slope says the amount goes up for every 1 ' + x.st.x1 + '.' }\n    : { say: 'Look at the line: it falls from left to right, so the slope you found in part (a) is negative.', why: 'a negative slope says the amount goes down for every 1 ' + x.st.x1 + '.' } };", "  first: x => C0.MC.fallB.sol(x)[0] };"),
    ("a glossary definition over 15 words", "help.js", "rise: { word: 'rise', def: 'the vertical change between two points on a line',", "rise: { word: 'rise', def: 'the vertical change, up or down, that you count between any two of the points on a line',"),
    ("a glossary example's arithmetic false", "help.js", "mm('(15 − 9) ÷ (3 − 1) = 6 ÷ 2 = 3')", "mm('(15 − 9) ÷ (3 − 1) = 6 ÷ 2 = 4')"),
    # the glossary's cards (the lead, 27 Nov 2026: every Watch out to the rule; every example's numbers its own, its arithmetic proved)
    ("a Watch out of three items", "help.js", "const two = (a, b) => '<ul><li>' + a + '</li><li>' + b + '</li></ul>';", "const two = (a, b) => '<ul><li>' + a + '</li><li>' + b + '</li><li>Check your work, not just the answer: 2 + 2 = 4.</li></ul>';"),
    ("a Watch out with no right result joined by not", "help.js", "the rate of change is ' + mm('6 ÷ 2 = 3') + ', not 6.',", "the rate of change is ' + mm('6 ÷ 2 = 3') + '.',"),
    ("a Watch out over 25 words", "help.js", "'Start a graph at the origin only when b is 0. '", "'Start a graph at the origin only when b, the y-intercept of the line you are graphing on the grid, is 0. '"),
    ("a Watch out that does not say what to do", "help.js", "watch: () => 'Put the run on the bottom. A rise", "watch: () => 'The run belongs on the bottom. A rise"),
    ("a Watch out with a vague it", "help.js", "'Keep the sign of b. In '", "'Keep it with b. In '"),
    ("a Watch out with a colon (X: Y)", "help.js", "'Subtract both changes in the same order. '", "'Subtract both changes in the same order: '"),
    ("a Watch out with a lone that", "help.js", "'Put the run on the bottom. A rise", "'Put the run on the bottom of that. A rise"),
    ("a card's wrong result not the mistake it names", "help.js", "the rate of change is ' + mm('6 ÷ 2 = 3') + ', not 6.',", "the rate of change is ' + mm('6 ÷ 2 = 3') + ', not 7.',"),
    ("a card's claim false (the y-intercept)", "help.js", "' crosses the y-axis at (0, −4), so its y-intercept is −4.'", "' crosses the y-axis at (0, −3), so its y-intercept is −3.'"),
    ("a card's picture draws another line", "help.js", "lines: [GLn('yint')], marks: [{ x: ZERO, y: Q(-4), t: '(0, −4)' }]", "lines: [{ m: Q(2), b: Q(-3) }], marks: [{ x: ZERO, y: Q(-3), t: '(0, −4)' }]"),
    ("a card's table shows other pairs", "help.js", "FG.tabPic({ xs: [Q(1), Q(3)], ys: [Q(9), Q(15)]", "FG.tabPic({ xs: [Q(1), Q(3)], ys: [Q(9), Q(16)]"),
    ("a card's slope triangles drawn other than its words", "help.js", "FG.triPair({ a: 3, b: 5, rise: 3, run: 5, bigRise: '6', bigRun: '10'", "FG.triPair({ a: 3, b: 5, rise: 3, run: 5, bigRise: '8', bigRun: '10'"),
    ("a card's example a lesson's line (y = 5x)", "engine.js", "origin: [[6, 1], 0]", "origin: [[5, 1], 0]"),
    ("the page may ask a card's line", "engine.js", "const shownLine = (m, b) => SH.lines.has(lineKey(m, b)) || GL.lines.has(lineKey(m, b));", "const shownLine = (m, b) => SH.lines.has(lineKey(m, b)) || (GL.lines.has(lineKey(m, b)) && lineKey(m, b) !== '2/3,0');"),
    # the graph parts' help, and the unit's words
    ("Q8's move with the slope may leave the grid", "engine.js", "    if (Math.abs(qnum(b) + (qsign(m) < 0 ? -p : p)) > R) return { bad: true };\n", ""),
    ("a story graph's Hint 3 ends at the wrong point", "coach.js", "out.push({ say: 'The line is drawn from ' + pairT(ZERO, l.b) + ' to ' + pairT(xe, ye)", "out.push({ say: 'The line is drawn from ' + pairT(ZERO, l.b) + ' to ' + pairT(xe, qadd(ye, ONE))"),
    ("a story graph's Hint 2 does not read the scales first", "coach.js", "  if (story) out.push({ say: 'Read the scales first. ' + scaleWords(p)", "  if (false) out.push({ say: 'Read the scales first. ' + scaleWords(p)"),
    ("a pair called a column", "help.js", "'The ' + c3('boxed pair') + ' has x = 0.", "'The ' + c3('boxed column') + ' has x = 0."),
    ("the coefficient called the number that multiplies x", "coach.js", "' is the coefficient of ' + s.x + ', so it is the [[slope]]: the rate.';", "' is the number that multiplies ' + s.x + ', so it is the [[slope]]: the rate.';"),
    ("a story's y-axis name anchored by its attribute alone (the CSS centers it, off the card)", "fig.js", "el.push('<text class=\"axn axs\" x=", "el.push('<text class=\"axn\" x="),
    ("a figure's dots in the kit's class pt (printed tests count 31 point labels for 20 parts)", "fig.js", "    el.push('<circle class=\"fdot\" data-x=", "    el.push('<circle class=\"pt\" data-x="),
    # the help's pictures: every label inside its picture, none on another, every table value inside its cell
    ("a help table's names column fixed at 58 units (the old one: \"minutes\" past its cell)", "fig.js", "  const head = Math.max(58, Math.ceil(Math.max(...o.names.map(nm => tw0(nm, nf)))) + 12);", "  const head = 58;"),
    ("the help planes' label placer switched off", "fig.js", "  const pick = (cands, inside) => cands.find(bx => inside(bx) && !clear(bx)) || null;", "  const pick = (cands, inside) => cands[0];"),
    ("Q3's Hint 1 captions on one line (they run together)", "fig.js", "['straight', 'through', '(0, 0)']);", "['straight', 'through (0, 0)']);"),
    ("a label at its box's left edge, not its center (the kit's part L: off center, uneven padding)", "fig.js", "TX(bx[0] + bx[2] / 2, bx[1] + bx[3] / 2, t, cls, 'middle'); };", "TX(bx[0] + 3, bx[1] + bx[3] / 2, t, cls, 'start'); };"),
    ("a label's box from 0.58 em a letter (wider than its text: the box does not hug it)", "fig.js", "const LPAD = 4, lw = (s, px, bold) => twL(s, px, bold) + 2 * LPAD;", "const LPAD = 4, lw = (s, px, bold) => String(s).length * px * 0.58 + 6;"),
    ("the slope-triangle pair at a fixed scale (the larger one off the picture)", "fig.js", "k2 = 2, s = Math.min(18, (W - 20 - 44 - 36) / (b * (1 + k2)), 120 / (a * k2))", "k2 = 2, s = 18"),
    # the review's rulings (28 Nov 2026): the readers, and what review_check.js proves
    ("ruling 1: the equation reader refuses a thousands comma (13,000)", "engine.js", "let t = tidy(dropThousands(tidy(raw)).replace(/\\$/g, ' ')", "let t = tidy(tidy(raw).replace(/\\$/g, ' ')"),
    ("ruling 1: the number boxes refuse a thousands comma", "engine.js", "  let t = dropThousands(tidy(raw));\n  /* a point (0, b)", "  let t = tidy(raw);\n  /* a point (0, b)"),
    ("ruling 3: a mixed number in an equation read as a product (1 2/3x as (2/3)x)", "engine.js", "toks.push('#' + (BigInt(x) * d + r) + '/' + d); k += 3; continue; }", "toks.push('#' + (BigInt(x) * r) + '/' + d); k += 3; continue; }"),
    ("ruling 3: after a minus, only the whole part negative (−1 1/2 as −1 + 1/2)", "engine.js", "return { val: m[1] ? qneg(v) : v, shape: 'mixed' }; }", "return { val: m[1] ? qadd(qneg(Q(m[2])), Q(m[3], m[4])) : v, shape: 'mixed' }; }"),
    ("ruling 16: a leading + is not the number (+13 Almost)", [("engine.js", "  s = s.trim().replace(/^\\+\\s*(?=[\\d.(])/, '');\n", "  s = s.trim();\n"),
      ("engine.js", "  t = String(t).trim().replace(/^\\+\\s*/, '');\n", "  t = String(t).trim();\n")]),
    ("ruling 33: Q11 holds no subject (Q12 may tell the same story)", "engine.js", "    return { type: 'parts', subjects: subjOf('q11', st.id), stem: st.intro,", "    return { type: 'parts', stem: st.intro,"),
    ("ruling 22: Q1's four options on the all-multiple-choice paper one answer", "coach.js", "out.push(startKey(ys[0], yes), flip, startKey(ys[1], !yes));", "out.push(startKey(ys[0], yes), startKey(ys[1], yes), startKey(ys[2] || qadd(b, Q(7)), yes));"),
    ("ruling 12: a fraction's bottom without its comma (−1/1300t)", "engine.js", "(isInt(a) ? cw(a.n) : fr(cw(a.n), cw(a.d))) : withCommas(decPlain(a));", "(isInt(a) ? cw(a.n) : fr(String(a.n), String(a.d))) : withCommas(decPlain(a));"),
    ("ruling 43 of the review: Q1's tables fall in about two sets in three", "engine.js", "const sg = KIT.draw(UNIT_ID, seed, 'q1sign', T => (T.r() < 0.5 ? -1 : 1), () => true);", "const sg = KIT.draw(UNIT_ID, seed, 'q1sign', T => (T.r() < 0.67 ? -1 : 1), () => true);"),
    ("ruling 44: a growing story's window with spare columns again (its graph judged against an end the question never gives)", "engine.js", "const X = st.dir < 0 ? Math.max(6, xe + T.ri(1, 3)) : xe,", "const X = Math.max(6, xe + T.ri(1, 3)),"),
    ("ruling 45: a run on the x-axis numbered under it, among the axis numbers", "fig.js", "    if (w.y0 === qnum(T.p[1])) { const hyp", "    if (false) { const hyp"),
    ("ruling 46: a kettle past boiling", "engine.js", "    if (st.hi && ys.some(v => qnum(v) > st.hi)) return { bad: true };\n", ""),
    ("ruling 47: Q3's constant-rate dots drawn without their lean (falling in most sets)", "engine.js", "cd = T.pick(cdUp.length && (T.r() < 0.75 || !cdDn.length) ? cdUp : cdDn);", "cd = T.pick(C.cdots);"),
    ("ruling 48: a point's name placed without its own side", "fig.js", "own = !near || boxD(bx, near) - boxD(bx, [x, y]) >= 10,", "own = true,"),
    ("ruling 49: a grid wider than −6…6 numbered on every line (−8−7−6−5 runs together)", "engine.js", "xn: R > 6 ? 2 : 1, yn: R > 6 ? 2 : 1,", "xn: 1, yn: 1,"),
    ("ruling 50: Q1's rate a third in about half the sets", "engine.js", "const Q1KIND = [[1, 0.5], [2, 0.15], [3, 0.2], [4, 0.15]];", "const Q1KIND = [[1, 0.2], [2, 0.15], [3, 0.5], [4, 0.15]];"),
    ("ruling 52: the kiddie pool \"holds\" its water again", "engine.js", "'A kiddie pool has ' + S + ' gallons of water in it.", "'A kiddie pool holds ' + S + ' gallons of water."),
    ("ruling 4: a fraction typed with a slash spoken \"slash\" (a step's 3(4/3))", "engine.js", "  t = t.replace(/(\\d)\\s*\\/\\s*(?=[−-]?\\d)/g, '$1 over ');\n", ""),
    # ruling 53: the same tables, built as the unit loads again (only the load's time shows it)
    ("ruling 53: every table built as the unit loads", "engine.js", "if (node) module.exports = api; else root.Practice = api;",
     "JSON.stringify([api.Q1OK, api.Q3W, api.FALLC, api.RISEC, api.Q7C, api.Q9C], (k, v) => typeof v === 'bigint' ? String(v) : v);\nif (node) module.exports = api; else root.Practice = api;"),
]

def copy():
    d = tempfile.mkdtemp(prefix="a7u10plant-")
    os.makedirs(os.path.join(d, "a7", "practice", "u10"))
    os.symlink(os.path.join(PRACTICE, "kit"), os.path.join(d, "a7", "practice", "kit"))
    os.symlink(os.path.join(A7, "build"), os.path.join(d, "a7", "build"))
    for f in FILES:
        shutil.copy(os.path.join(HERE, f), os.path.join(d, "a7", "practice", "u10", f))
    return d, os.path.join(d, "a7", "practice", "u10")

def first(out):
    return ([l for l in out.splitlines() if l.startswith("  ")] or out.strip().splitlines()[-1:] or ["?"])[0].strip()[:110]

ENV = dict(os.environ, U10_FAST="1")
def checks(ud):
    r = subprocess.run(["node", "u10_check.js", "300", "100"], cwd=ud, capture_output=True, text=True, env=ENV)
    if r.returncode: return "u10_check: " + first(r.stdout + r.stderr)
    r = subprocess.run([sys.executable, "verify.py"], cwd=ud, capture_output=True, text=True, env=ENV)
    if r.returncode: return "verify: " + first(r.stdout + r.stderr)
    r = subprocess.run(["node", "mc_check.js", "300"], cwd=ud, capture_output=True, text=True, env=ENV)
    if r.returncode: return "mc_check: " + first(r.stdout + r.stderr)
    r = subprocess.run(["node", "review_check.js", "300"], cwd=ud, capture_output=True, text=True, env=ENV)
    if r.returncode: return "review_check: " + first(r.stdout + r.stderr)
    return None

failed = 0
d, ud = copy()
try:
    base = checks(ud)
    if base:
        print("the unplanted copy fails: " + base); sys.exit(1)
    for plant in PLANTS:
        name, edits = plant[0], plant[1] if isinstance(plant[1], list) else [tuple(plant[1:])]
        srcs, ok = {}, True
        for f, old, new in edits:
            src = srcs.get(f) or open(os.path.join(HERE, f), encoding="utf-8").read()
            if src.count(old) != 1: print(f"PLANT NOT APPLIED ({src.count(old)} matches): {name}"); ok = False; break
            srcs[f] = src.replace(old, new)
        if not ok: failed += 1; continue
        for f, src in srcs.items(): open(os.path.join(ud, f), "w", encoding="utf-8").write(src)
        got = checks(ud)
        print(("caught  " if got else "MISSED  ") + name + ("  ←  " + got if got else ""), flush=True)
        if not got: failed += 1
        for f in srcs: shutil.copy(os.path.join(HERE, f), os.path.join(ud, f))
finally:
    shutil.rmtree(d, ignore_errors=True)
print(f"plant_check: {len(PLANTS) - failed} of {len(PLANTS)} planted errors caught" + ("" if failed else " — ALL CAUGHT"))
sys.exit(1 if failed else 0)
