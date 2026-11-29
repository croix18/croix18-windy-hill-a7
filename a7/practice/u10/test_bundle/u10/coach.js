/* A7 Unit 10 practice: the coach. For every kind of question: the mistakes students make (each with the exact value it gives and
   the words that finish "That is what you get if you …"), the rule (Hint 1), the worked solution (Hint 3, every line worked here
   from the question's own numbers), the step-by-step walk (Hint 2), the marking of a typed answer, the reasons for every wrong
   choice, the named wrong lines of a graph to draw (kind lgraph), and the three wrong answers of a typed part for the
   all-multiple-choice paper.
   The named mistakes are the unit's (the lesson outlines' and the B1G-M's): the first pair's y taken as the start; going back the
   wrong way; "a constant rate, so proportional"; the orders mixed (the sign); run over rise; the change in y alone; the first
   pair's y ÷ x; counting squares on a scaled axis; the slope read as the y-intercept, or turned over; slope triangle sides added
   instead of scaled, or swapped; the sign of the slope lost; rise and run swapped; b put on the x-axis; m and b traded; a point's
   y taken as b; a rounded slope; the rate from a total alone; the start left off; the story's letters swapped. Words are the
   unit's own ("The rate is the slope, and the start is the y-intercept."; "Go back to x = 0 at the rate of change."; "Subtract in
   the same order."; "Substitute a point and solve for b."; "An amount that goes down has a negative slope."). [[term]] marks a
   vocabulary word, made tappable by help.js. Multiplication is a dot or parentheses, never ×. Registers the clean rule. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports;
const E = node ? require('./engine.js') : root.Practice;
const KIT = node ? require('../kit/core.js') : root.Kit;
const { Q, qadd, qsub, qmul, qdiv, qneg, qabs, qeq, qlt, qnum, qsign, isInt, places, qv, qdec, kstr, fstr, numStr, fracS, money, m2, nHtml, fHtml, M, vi, pairH, pairT,
  yAt, onLine, lineThrough, lineH, lineT, rhsH, lineType, gridPts, ZERO, ONE } = E;
const n = numStr, LET = 'ABCDE';
const dot = s => String(s).replace(/\s*×\s*/g, ' · ');
const ch = (label, ok, why) => ({ label, ok: !!ok, why: why || '' });
const choice = (ask, opts, extra) => Object.assign({ type: 'choice', ask, opts, then: null }, extra || {});
const numS = (ask, ans, hint, extra) => Object.assign({ type: 'num', ask, ans, hint, then: null }, extra || {});
const joinSays = ms => 'That is what you get if you ' + ms[0].say + '.';
/* models with one value each: the first named for a value stands (two slips that give the same number are said once) */
const byValue = (ms, eq) => ms.filter((m, i) => ms.findIndex(z => eq(z, m)) === i);
const dedupV = ms => byValue(ms, (a, b) => qeq(a.v, b.v));
const par = q => qsign(q) < 0 ? '(' + n(q) + ')' : n(q);
const sl = q => isInt(q) ? n(q) : fracS(q);                                /* a slope as rise over run: −3/4, 5/3, 2 */
const slH = q => M(fHtml(q));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const units = v => n(v) + (qeq(qv(v), ONE) ? ' unit' : ' units');                     /* 1 unit, 3 units */
const cents = q => (qsign(q) < 0 ? '−' : '') + E.decPlain(qabs(q), 2);           /* a sum of money: 5.00, 15.25 */

/* ------------------------------------------------------------------ one smaller step of arithmetic, signs first (never the answer) */
function posHint(t, a, b) {
  if (t === 'add') return dot(KIT.hint.add(a, b));
  if (t === 'sub') return dot(KIT.hint.sub(a, b));
  if (t === 'mul') {
    if (qeq(a, ONE) || qeq(b, ONE)) return 'Multiplying by 1 leaves a number as it is.';
    if (a.n === 0n || b.n === 0n) return 'Any number times 0 is 0.';
    /* a fraction multiplies as a fraction (ruling 28: never "one digit at a time" for 2/3): by the top, then divide by the bottom */
    const fq = places(a) < 0 ? a : places(b) < 0 ? b : null;
    if (fq) { const o = fq === a ? b : a; return 'Multiply by the top, then divide by the bottom: work out ' + n(o) + ' · ' + n(Q(fq.n)) + ', then divide by ' + n(Q(fq.d)) + '.'; }
    return dot(KIT.hint.mul(a, b)).replace(/^(\d[^:]*): work out /, 'To find $1, work out ');   /* no sentence starts with a numeral (ruling 12) */
  }
  if (a.n === 0n) return 'Zero divided by any other number is 0.';
  if (qeq(b, ONE)) return 'Dividing by 1 leaves a number as it is.';
  if (qeq(a, b)) return 'Any number divided by itself is 1.';
  const h = places(qdiv(a, b)) < 0 ? 'Write it as a fraction: the first number on top, the second on the bottom, then simplify.' : dot(KIT.hint.div(a, b));
  return /^Half of [^:]*: what number added to itself/.test(h) ? 'Think: 2 · ? = ' + n(a) + '.' : h;
}
function arith(t, x, y) {                                               /* x t y, t one of add sub mul div */
  if ((t === 'add' || t === 'sub') && qv(y).n === 0n) return t === 'add' ? 'Adding 0 leaves a number as it is.' : 'Taking away 0 leaves a number as it is.';
  if (t === 'add' || t === 'sub') {
    const yy = t === 'sub' ? qneg(y) : y;
    if (t === 'sub' && qsign(y) < 0) return 'Subtracting a negative is adding: ' + n(x) + ' − (' + n(y) + ') is ' + n(x) + ' + ' + n(qabs(y)) + '. ' + (qsign(x) >= 0 ? posHint('add', x, qabs(y)) : 'The signs are different: take the smaller size from the larger, and keep the sign of the larger.');
    if (t === 'sub' && qsign(x) >= 0 && qsign(y) > 0 && qlt(x, y)) return 'The answer is negative, because ' + n(y) + ' is more than ' + n(x) + ': work out ' + n(y) + ' − ' + n(x) + ', then make it negative.';
    if (t === 'sub' && qsign(x) < 0 && qsign(y) > 0) return 'Taking ' + n(y) + ' away from a negative number goes further below 0: add ' + n(qabs(x)) + ' and ' + n(y) + ', and the answer is negative.';
    if (qsign(x) >= 0 && qsign(yy) >= 0) return posHint('add', x, yy);
    if (qsign(x) >= 0 && qsign(yy) < 0 && !qlt(x, qabs(yy))) return posHint('sub', x, qabs(yy));
    if (qsign(x) <= 0 && qsign(yy) <= 0) return 'Both numbers are negative: add ' + n(qabs(x)) + ' and ' + n(qabs(yy)) + ', and the answer is negative.';
    const bigq = qlt(qabs(yy), qabs(x)) ? x : yy, small = bigq === x ? yy : x;
    return 'The signs are different: take ' + n(qabs(small)) + ' away from ' + n(qabs(bigq)) + ', and keep the sign of ' + n(bigq) + '.';
  }
  const sx = qsign(x), sy = qsign(y);
  const sign = !sx || !sy ? '' : sx * sy < 0 ? 'The signs are different, so the answer is negative. ' : sx < 0 ? 'Two negatives make a positive. ' : '';
  return sign + posHint(t, qabs(x), qabs(y));
}
const OPV = { add: qadd, sub: qsub, mul: qmul, div: qdiv };
const OPT = { add: ' + ', sub: ' − ', div: ' ÷ ' };
function calcText(t, x, y) { return t === 'mul' ? n(x) + '(' + n(y) + ')' : n(x) + OPT[t] + (t === 'sub' || t === 'add' ? (qsign(y) < 0 ? '(' + n(y) + ')' : n(y)) : par(y)); }
/* a step that asks one operation; none with a 0 in it (the review's ruling 37: "What is 2 − 0?" is skipped), so walks filter(Boolean) */
function numCalc(t, x, y, ask) { if (qv(x).n === 0n || qv(y).n === 0n) return null; return numS(ask || 'What is ' + M(calcText(t, x, y)) + '?', OPV[t](x, y), arith(t, x, y)); }
/* a quotient as a fraction step: "(13 − 7) ÷ (4 − 2) = 6 ÷ 2 = 3", every part true */
const diffT = (a, b) => n(a) + ' − ' + par(b);
function slopeChain(p1, p2, mode) {
  const dy = qsub(p2[1], p1[1]), dx = qsub(p2[0], p1[0]), m = qdiv(dy, dx);
  return '(' + diffT(p2[1], p1[1]) + ') ÷ (' + diffT(p2[0], p1[0]) + ') = ' + n(dy) + ' ÷ ' + par(dx) + ' = ' + (mode === 'dec' ? n(m) : sl(m));
}
/* the slope between two points, worked as a stacked fraction: (y2 − y1)/(x2 − x1) = dy/dx = m (the middle left out when dx is 1).
   Each step is its own math, the "=" between them plain, so on a phone the line wraps between steps (A7 Unit 7's review, ruling
   U10-2, as its ruling 18: set 1 Q6(a)'s "(200 − 800)/(4 − 1) = −600/3 = −200", one span 227 px wide in a 179 px box, hid the slope) */
function slopeEx(p1, p2, mode) {
  const dy = qsub(p2[1], p1[1]), dx = qsub(p2[0], p1[0]), m = qdiv(dy, dx), mh = mode === 'dec' ? nHtml(m) : fHtml(m);
  /* never an "=" between two equal writings (the review's ruling 38: "= 5/2 = 5/2") */
  const mid = qeq(dx, ONE) ? '' : fr0(nHtml(dy), nHtml(dx));
  return [fr0(diffH(p2[1], p1[1]), diffH(p2[0], p1[0]))].concat(mid ? [mid] : [], mid === mh ? [] : [mh]).map(t => M(t)).join(' = ');
}
const fr0 = (a, b) => E.fr(a, b);
const diffH = (a, b) => nHtml(a) + ' − ' + (qsign(qv(b)) < 0 ? '(' + nHtml(b) + ')' : nHtml(b));

/* ------------------------------------------------------------------ the families of typed answers */
const F = {};
/* Q1 — y when x is 0, and also proportional? one part, two boxes: y = ▢ and Proportional? ▢ (one point for both) */
const firstStep = p => ({ dx: qsub(p.xs[1], p.xs[0]), dy: qsub(p.ys[1], p.ys[0]) });
F.start0 = {
  rule: p => 'A linear relationship has a constant rate of change. Find the rate of change, then go back to x = 0 at the rate of change. It is also proportional only when y is 0 when x is 0.',
  /* the y box's mistakes (and, apart, the yes or no box's) */
  models: p => { const x1 = p.xs[0], y1 = p.ys[0], m = p.l.m, { dx, dy } = firstStep(p), out = [];
    out.push({ v: y1, say: 'took the first pair’s y as the start. The first pair has x = ' + n(x1) + ', not 0, so go back to x = 0 at the [[rateChange]]', step: 1 });
    out.push({ v: qadd(y1, qmul(x1, m)), say: 'went the wrong way from the first pair: you added ' + n(x1) + ' times the rate. Going back to x = 0, y changes by −' + n(x1) + ' times the rate: subtract it', step: 1 });
    if (!qeq(dx, x1)) out.push({ v: qsub(y1, dy), say: 'went back one step of the table, ' + units(dx) + ' of x. From x = ' + n(x1) + ' to x = 0 is ' + units(x1) + ', so subtract ' + n(x1) + ' times the rate', step: 1 });
    if (!qeq(dx, ONE)) out.push({ v: qsub(y1, qmul(x1, dy)), say: 'used the change in y, ' + n(dy) + ', as the [[rateChange]]. That change is for ' + units(dx) + ' of x: divide by ' + n(dx) + ' to get the change for every 1 unit', step: 0 });
    return dedupV(out); },
  propModels: p => p.l.b.n === 0n
    ? [{ yes: false, say: 'found that y is 0 when x is 0, but said no. A [[linear]] is also [[proportional|proportional]] exactly when y is 0 when x is 0' }]
    : [{ yes: true, say: 'saw a constant [[rateChange]] and said yes. A constant rate makes it [[linear|linear]]; it is also [[proportional|proportional]] only when y is 0 when x is 0' }],
  sol: p => { const x1 = p.xs[0], y1 = p.ys[0], m = p.l.m, b = p.l.b, { dx, dy } = firstStep(p), last = p.xs.length - 1;
    const out = [{ say: 'Find the rate of change between the first two pairs: the change in y divided by the change in x.', why: 'a [[linear]] has a constant [[rateChange]]: the same change in y for every 1 unit of x.', ex: [fr0(diffH(p.ys[1], y1), diffH(p.xs[1], x1)), fr0(nHtml(dy), nHtml(dx))].concat(qeq(dx, ONE) || fr0(nHtml(dy), nHtml(dx)) === nHtml(m) ? [] : [nHtml(m)]).map(t => M(t)).join(' = ') }];   /* a span a step (A7 Unit 7's second look, ruling 38, as slopeEx) */
    out.push({ say: 'Go back to x = 0 at the rate of change: from x = ' + n(x1) + ', go back ' + units(x1) + '.', why: 'going back ' + units(x1) + ' of x takes away ' + n(x1) + ' times the rate of change.', ex: M(vi('y') + ' = ' + nHtml(y1) + ' − ' + nHtml(x1) + '(' + nHtml(m) + ')') + ' = ' + M(nHtml(b)) });
    out.push({ say: 'Decide: y is ' + n(b) + ' when x is 0.', why: 'a [[linear]] is also [[proportional|proportional]] only when y is 0 when x is 0: its line passes through the origin.', ex: b.n === 0n ? 'y is 0 when x is 0: proportional' : 'y is ' + n(b) + ', not 0, when x is 0: not proportional' });
    out.push({ say: 'Check with the last pair: ' + n(b) + ' + ' + n(p.xs[last]) + '(' + n(m) + ') = ' + n(p.ys[last]) + ', the table’s y.' });
    return out; },
  walk: p => { const x1 = p.xs[0], y1 = p.ys[0], m = p.l.m, b = p.l.b, { dx, dy } = firstStep(p);
    return [numCalc('sub', p.ys[1], y1, 'From the first pair to the second, x goes up ' + n(dx) + '. How much does y change? What is ' + M(calcText('sub', p.ys[1], y1)) + '?'),
      numCalc('div', dy, dx, 'The [[rateChange]] is the change in y for every 1 unit of x. What is ' + M(calcText('div', dy, dx)) + '?'),
      choice('From x = ' + n(x1) + ', how do you get to x = 0?', [ch('Go back ' + units(x1) + ': subtract ' + n(x1) + ' times the rate', 1),
        ch('Go forward: add the rate', 0, 'Going to x = 0 is going back, so y changes the other way: subtract.'),
        ch('Stop at the first pair: its y is the start', 0, 'The first pair has x = ' + n(x1) + ', not 0. The start is the value of y when x is 0.')]),
      /* two steps, one operation each, each with its own hint (the review's ruling 28: "What is 2 − 6(−1.5)?" with a hint for the
         product alone misled when the rate was negative) */
      numCalc('mul', x1, m, 'Going back ' + units(x1) + ' changes y by ' + n(x1) + ' times the rate. What is ' + M(calcText('mul', x1, m)) + '?'),
      numCalc('sub', y1, qmul(x1, m), 'Take that away from ' + n(y1) + ', the first pair’s y. What is ' + M(calcText('sub', y1, qmul(x1, m))) + '? That goes in the y box.'),
      choice('y is ' + n(b) + ' when x is 0. Is the relationship also [[proportional|proportional]]? That goes in the second box.', [ch(b.n === 0n ? 'Yes: y is 0 when x is 0' : 'No: y is ' + n(b) + ', not 0, when x is 0', 1),
        ch(b.n === 0n ? 'No: there is no pair for x = 0' : 'Yes: the rate of change is constant', 0, b.n === 0n ? 'A missing pair does not matter: going back gives y = 0 when x is 0, so the line passes through the origin.' : 'A constant rate makes it linear. It is also proportional only when y is 0 when x is 0.')])]; }
};
/* Q4 — the slope through two points */
const sameOrder = '[[slope|Slope]] is the change in y divided by the change in x. Subtract in the same order.';
function slopeMods(p, m, pts) {
  const out = [], [P1, P2] = pts, dy = qsub(P2[1], P1[1]), dx = qsub(P2[0], P1[0]);
  if (m.n !== 0n) out.push({ v: qneg(m), say: 'subtracted in different orders. Subtract in the same order: start both differences from the same point', step: 0 });
  if (m.n !== 0n && !qeq(qabs(m), ONE)) out.push({ v: qdiv(ONE, m), say: 'divided the change in x by the change in y. [[slope|Slope]] is the change in y divided by the change in x: [[rise]] over [[run]]', step: 0 });
  if (!qeq(dx, ONE) && !qeq(dx, qneg(ONE))) out.push({ v: dy, say: 'stopped at the change in y, ' + n(dy) + '. Divide it by the change in x, ' + n(dx), step: 1 });
  return out;
}
F.slope2 = {
  rule: p => sameOrder + ' Then simplify the fraction.',
  models: p => { const [P1, P2] = [p.P1, p.P2], out = slopeMods(p, p.ans, [P1, P2]);
    const d1 = qsub(P2[0], P1[1]); if (d1.n !== 0n) out.push({ v: qdiv(qsub(P2[1], P1[0]), d1), say: 'subtracted an x from a y: ' + n(P2[1]) + ' − ' + par(P1[0]) + '. Subtract y from y and x from x', step: 0 });
    return dedupV(out); },
  sol: p => { const [P1, P2] = [p.P1, p.P2], m = p.ans;
    return [{ say: 'Subtract in the same order, from ' + pairT(P1[0], P1[1]) + ' to ' + pairT(P2[0], P2[1]) + ': the change in y over the change in x.', why: 'the [[rise]] and the [[run]] must both start from the same point.', ex: slopeEx(P1, P2) },
      { say: 'The line ' + (qsign(m) < 0 ? 'falls' : 'rises') + ' from left to right, so its slope is ' + (qsign(m) < 0 ? 'negative' : 'positive') + ': ' + sl(m) + '.', why: 'a line that rises from left to right has a positive slope, and one that falls has a negative slope.' },
      { say: 'Check from the other point: ' + slopeChain(P2, P1) + ', the same.', why: 'any two points on the line give the same slope, in either order.' }]; },
  walk: p => { const [P1, P2] = [p.P1, p.P2], dy = qsub(P2[1], P1[1]), dx = qsub(P2[0], P1[0]);
    return [choice('[[slope|Slope]] is a change divided by a change. Which change goes on top?', [ch('The change in y, the [[rise]]', 1), ch('The change in x, the run', 0, 'The run goes on the bottom. Slope is rise over run.')]),
      numCalc('sub', P2[1], P1[1], 'Subtract the y-values, second point first: what is ' + M(calcText('sub', P2[1], P1[1])) + '?'),
      numCalc('sub', P2[0], P1[0], 'Subtract the x-values in the same order: what is ' + M(calcText('sub', P2[0], P1[0])) + '?'),
      numS('Divide: what is ' + M(calcText('div', dy, dx)) + '? Write a fraction in lowest terms if it does not divide evenly.', qdiv(dy, dx), arith('div', dy, dx))]; }
};
/* Q5 — the slope from a table */
F.slopeTab = {
  rule: p => 'The steps in x may not be the same. Divide each change in y by its own change in x. ' + sameOrder,
  models: p => { const out = slopeMods(p, p.ans, [[p.xs[0], p.ys[0]], [p.xs[1], p.ys[1]]]).filter(z => z.step !== 1);
    for (let k = 0; k < 3; k++) { const dy = qsub(p.ys[k + 1], p.ys[k]), dx = qsub(p.xs[k + 1], p.xs[k]); if (!qeq(dx, ONE)) out.push({ v: dy, say: 'used a change in y alone, ' + n(dy) + '. Divide it by its own change in x, ' + n(dx), step: 1 }); }
    if (p.xs[0].n !== 0n) out.push({ v: qdiv(p.ys[0], p.xs[0]), say: 'divided the first pair’s y by its x. That is the [[slope]] only when the line passes through the origin: use the change in y and the change in x', step: 0 });
    return dedupV(out); },
  sol: p => { const a = [p.xs[0], p.ys[0]], b = [p.xs[1], p.ys[1]], c = [p.xs[2], p.ys[2]], d = [p.xs[3], p.ys[3]];
    return [{ say: 'Take the first two pairs. Divide the change in y by the change in x.', why: '[[slope]] is the [[rateChange]] of a line: the change in y for every 1 unit of x.', ex: slopeEx(a, b) },
      { say: 'Check with two other pairs: ' + slopeChain(c, d) + ', the same.', why: 'a [[linear]] has the same rate of change between every two pairs, even when the steps in x differ.' }]; },
  walk: p => { const dy = qsub(p.ys[1], p.ys[0]), dx = qsub(p.xs[1], p.xs[0]);
    return [numCalc('sub', p.xs[1], p.xs[0], 'From the first pair to the second, what is the change in x, ' + M(calcText('sub', p.xs[1], p.xs[0])) + '?'),
      numCalc('sub', p.ys[1], p.ys[0], 'In the same order, what is the change in y, ' + M(calcText('sub', p.ys[1], p.ys[0])) + '?'),
      choice('Is ' + n(dy) + ' the slope?', [ch(qeq(dx, ONE) ? 'Yes: the change in x is 1, so the change in y is the change for 1 unit' : 'No: divide it by the change in x, ' + n(dx), 1),
        ch(qeq(dx, ONE) ? 'No: divide it by 2' : 'Yes: the change in y is the slope', 0, qeq(dx, ONE) ? 'The change in x here is 1. A change for 1 unit of x is the slope.' : 'The change in y is for ' + units(dx) + ' of x. The slope is the change for every 1 unit.')]),
      numS('What is ' + M(calcText('div', dy, dx)) + '? Write a fraction in lowest terms if it does not divide evenly.', qdiv(dy, dx), arith('div', dy, dx))]; }
};
/* Q6(a) — the slope of a falling story graph whose y-axis counts by more than 1 */
F.fallA = {
  rule: p => 'Read the scales first: the ' + p.st.yname + ' axis counts by ' + n(Q(p.ys)) + '. Find the slope from the two marked points: the change in y divided by the change in x.',
  models: p => { const m = p.ans, out = [], dy = qsub(p.P2[1], p.P1[1]), dx = qsub(p.P2[0], p.P1[0]);
    out.push({ v: qdiv(m, Q(p.ys)), say: 'counted squares up the side. Read the scales first: each square up is ' + n(Q(p.ys)) + ' ' + p.st.yu + ', so use the points’ coordinates', step: 0 });
    out.push({ v: qneg(m), say: qsign(m) < 0 ? 'left out the sign. An amount that goes down has a negative [[slope]]' : 'gave the slope a minus sign. An amount that goes up has a positive [[slope]]', step: 1 });
    out.push({ v: qdiv(ONE, m), say: 'divided the change in x by the change in y. [[slope|Slope]] is the change in y divided by the change in x', step: 1 });
    if (!qeq(dx, ONE)) out.push({ v: dy, say: 'stopped at the change in y, ' + n(dy) + '. Divide it by the change in x, ' + n(dx), step: 1 });
    [p.P1, p.P2].forEach(P => out.push({ v: qdiv(P[1], P[0]), say: 'divided one point’s y by its x. The line does not pass through the origin: use the change in y and the change in x', step: 0 }));
    out.push({ v: p.l.b, say: 'gave where the line starts on the y-axis. That is the [[yint]]; the slope is the [[rateChange]]', step: 0 });
    return dedupV(out); },
  sol: p => { const st = p.st;
    return [{ say: 'Read the scales first: each square up the side is ' + n(Q(p.ys)) + ' ' + st.yu + ', and each square across is 1 ' + st.x1 + '.', why: 'a slope on a scaled graph comes from the coordinates, never from counting squares.' },
      { say: 'Use the two marked points, ' + pairT(p.P1[0], p.P1[1]) + ' and ' + pairT(p.P2[0], p.P2[1]) + '. Divide the change in y by the change in x.', why: 'the [[slope]] is the [[rateChange]]: the change in y for every 1 unit of x.', ex: slopeEx(p.P1, p.P2, 'dec') },
      { say: qsign(p.ans) < 0 ? 'Check: an amount that goes down has a negative slope, and ' + st.what + ' goes down. The slope is ' + n(p.ans) + '.' : 'Check: an amount that goes up has a positive slope, and ' + st.what + ' goes up. The slope is ' + n(p.ans) + '.' }]; },
  walk: p => { const st = p.st, dy = qsub(p.P2[1], p.P1[1]), dx = qsub(p.P2[0], p.P1[0]);
    return [choice('Read the scales first. What does one square up the side stand for?', [ch(n(Q(p.ys)) + ' ' + st.yu, 1), ch('1 ' + st.y1, 0, 'Look at the numbers on the y-axis, ' + st.yname + ': they count by ' + n(Q(p.ys)) + '.')]),
      numCalc('sub', p.P2[1], p.P1[1], 'From ' + M(pairH(p.P1[0], p.P1[1])) + ' to ' + M(pairH(p.P2[0], p.P2[1])) + ', what is the change in y, ' + M(calcText('sub', p.P2[1], p.P1[1])) + '?'),
      numCalc('sub', p.P2[0], p.P1[0], 'What is the change in x, ' + M(calcText('sub', p.P2[0], p.P1[0])) + '?'),
      numS('What is ' + M(calcText('div', dy, dx)) + '?', qdiv(dy, dx), arith('div', dy, dx))]; }
};
/* Q7 — slope triangles: a larger triangle on the same line */
F.tri = {
  rule: p => 'Any two points on the line give the same slope, so every slope triangle on it has the same rise over run. Find how many times larger the new side is, then scale the other side the same way.',
  models: p => { const a = Q(p.a), b = Q(p.b), H = Q(p.H), V = Q(p.V), out = [];
    if (p.giveH) { out.push({ v: qadd(a, qsub(H, b)), say: 'added the same amount to both sides. Similar triangles are scaled: multiply both sides by the same number', step: 1 });
      out.push({ v: qdiv(qmul(H, b), a), say: 'swapped the sides: you used ' + p.b + ' over ' + p.a + '. The vertical side is the [[rise]], ' + p.a + ', and the horizontal side is the [[run]], ' + p.b, step: 0 });
      out.push({ v: qdiv(H, b), say: 'stopped at how many times larger the triangle is. Multiply the rise, ' + p.a + ', by that number', step: 2 }); }
    else { out.push({ v: qadd(b, qsub(V, a)), say: 'added the same amount to both sides. Similar triangles are scaled: multiply both sides by the same number', step: 1 });
      out.push({ v: qdiv(qmul(V, a), b), say: 'swapped the sides: you used ' + p.a + ' over ' + p.b + ' the other way up. The vertical side is the [[rise]], ' + p.a + ', and the horizontal side is the [[run]], ' + p.b, step: 0 });
      out.push({ v: qdiv(V, a), say: 'stopped at how many times larger the triangle is. Multiply the run, ' + p.b + ', by that number', step: 2 }); }
    return dedupV(out); },
  sol: p => { const k = p.prm.k, give = p.giveH ? p.H : p.V, side = p.giveH ? p.b : p.a, other = p.giveH ? p.a : p.b;
    return [{ say: 'Read the small triangle: its vertical side, the rise, is ' + p.a + ', and its horizontal side, the run, is ' + p.b + '.', why: 'a [[slopeTri]]’s vertical side is the [[rise]] and its horizontal side is the [[run]].' },
      { say: 'Find how many times larger the new ' + (p.giveH ? 'horizontal' : 'vertical') + ' side is: ' + give + ' ÷ ' + side + ' = ' + k + '.', why: 'any two points on the line give the same slope, so the two triangles are similar: every side is scaled by the same number.' },
      { say: 'Multiply the other side by the same number: ' + k + '(' + other + ') = ' + n(p.ans) + '.', ex: M(nHtml(Q(k)) + '(' + other + ')') + ' = ' + M(nHtml(p.ans)) },
      { say: 'Check: ' + (p.giveH ? n(p.ans) + ' ÷ ' + p.H : p.V + ' ÷ ' + n(p.ans)) + ' and ' + p.a + ' ÷ ' + p.b + ' are the same slope, ' + sl(Q(p.a, p.b)) + '.' }]; },
  walk: p => { const k = Q(p.prm.k), give = Q(p.giveH ? p.H : p.V), side = Q(p.giveH ? p.b : p.a), other = Q(p.giveH ? p.a : p.b);
    return [numS('The small triangle’s ' + (p.giveH ? 'horizontal side is the run' : 'vertical side is the rise') + '. How long is it?', side, 'Count the squares along that side of the small triangle.'),
      numCalc('div', give, side, 'How many times larger is ' + n(give) + ' than ' + n(side) + '? What is ' + M(calcText('div', give, side)) + '?'),
      choice('The triangles are similar. What happens to the other side?', [ch('It is multiplied by ' + n(k) + ' too', 1), ch('It grows by the same amount, ' + n(qsub(give, side)), 0, 'Similar triangles are scaled, not stretched by adding. Every side is multiplied by the same number.')]),
      numCalc('mul', k, other, 'What is ' + M(calcText('mul', k, other)) + '?')]; }
};
/* Q9(a) — complete the table: four boxes, one point for all four */
F.fillTab = {
  rule: p => 'The start is the value at 0 ' + p.sto.x + '. Every ' + one(p.sto.x) + ' ' + (p.sto.dir < 0 ? 'takes away' : 'adds') + ' the same amount, so multiply that amount by the ' + p.sto.x + ', then ' + (p.sto.dir < 0 ? 'subtract it from' : 'add it to') + ' the start.',
  models: p => { const S = p.l.b, m = p.l.m, out = [];
    const once = p.xs.map((x, k) => qadd(S, qmul(Q(k), m)));
    if (!p.xs.every((x, k) => qeq(x, Q(k)))) { const kk = p.xs.findIndex((x, k) => !qeq(x, Q(k)) && !qeq(once[k], qadd(S, qmul(x, m)))), xk = p.xs[kk];
      out.push({ vs: once, say: 'changed the amount by the rate once from each pair to the next. The rate is for every 1 ' + one(p.sto.x) + ': at ' + qty(xk, p.sto.x) + ' it is ' + n(xk) + ' times the rate' }); }
    out.push({ vs: p.xs.map(x => qsub(S, qmul(x, m))), say: (p.sto.dir < 0 ? 'added the rate when the amount goes down. Every ' + one(p.sto.x) + ' takes the rate away' : 'took the rate away when the amount grows. Every ' + one(p.sto.x) + ' adds the rate') });
    /* each change put onto the box before, not onto the start */
    const run = []; p.xs.forEach((x, k) => run.push(k ? qadd(run[k - 1], qmul(x, m)) : S));
    out.push({ vs: run, say: 'added each change to the box before it. Every amount starts from the start, ' + n(S) + ': at ' + qty(p.xs[2], p.sto.x) + ' it is ' + n(S) + (p.sto.dir < 0 ? ' − ' : ' + ') + n(p.xs[2]) + '(' + n(qabs(m)) + ')' });
    out.push({ vs: p.xs.map(x => qmul(x, qabs(m))), say: 'wrote the change, not the amount. Start at ' + n(S) + ', then ' + (p.sto.dir < 0 ? 'take the change away' : 'add the change') });
    return out; },
  sol: p => { const S = p.l.b, m = p.l.m, r = qabs(m), dn = p.sto.dir < 0;
    return [{ say: 'At 0 ' + p.sto.x + ' the amount is the start, ' + n(S) + '.', why: 'the start is the [[yint]]: the value when x is 0.', ex: M(nHtml(S)) }]
      .concat(p.xs.slice(1).map((x, k) => ({ say: 'At ' + qty(x, p.sto.x) + ': ' + n(x) + ' times ' + n(r) + ' is ' + n(qmul(x, r)) + ', ' + (dn ? 'taken from' : 'added to') + ' the start.', why: k ? '' : 'the [[rateChange]] is ' + qty(r, p.sto.y) + ' for every 1 ' + one(p.sto.x) + ', so multiply it by the number of ' + p.sto.x + '.', ex: M(nHtml(S) + (dn ? ' − ' : ' + ') + nHtml(x) + '(' + nHtml(r) + ')') + ' = ' + M(nHtml(p.ans[k + 1])) })))   /* two spans, so a phone wraps (A7 Unit 7's second look, ruling 38: "1,200 + 2(100) = 1,40") */
      .concat([(() => { const k = p.xs.length - 1, dx = qsub(p.xs[k], p.xs[k - 1]); return { say: 'Check: from ' + qty(p.xs[k - 1], p.sto.x) + ' to ' + qty(p.xs[k], p.sto.x) + ' is ' + qty(dx, p.sto.x) + ', and ' + n(p.ans[k - 1]) + (dn ? ' − ' : ' + ') + n(dx) + '(' + n(r) + ') = ' + n(p.ans[k]) + '.' }; })()]); },
  walk: p => { const S = p.l.b, m = p.l.m, r = qabs(m), x2 = p.xs[2];
    return [numS('What is the amount at 0 ' + p.sto.x + '? That goes in the first box.', S, 'At 0 ' + p.sto.x + ' nothing has changed yet: it is the start.'),
      choice('Every ' + one(p.sto.x) + ', does the amount go up or down?', [ch(p.sto.dir < 0 ? 'Down by ' + n(r) : 'Up by ' + n(r), 1), ch(p.sto.dir < 0 ? 'Up by ' + n(r) : 'Down by ' + n(r), 0, 'Read the story again: ' + (p.sto.dir < 0 ? 'the amount goes down.' : 'the amount grows.'))]),
      numCalc('mul', x2, r, 'At ' + qty(x2, p.sto.x) + ', the change is ' + n(x2) + ' times ' + n(r) + '. What is ' + M(calcText('mul', x2, r)) + '?'),
      numS('So what is the amount at ' + qty(x2, p.sto.x) + '? That goes in the third box.', p.ans[2], arith(p.sto.dir < 0 ? 'sub' : 'add', S, qmul(x2, r)))]; }
};
const one = u => ({ hours: 'hour', minutes: 'minute', days: 'day', weeks: 'week', years: 'year', months: 'month', seconds: 'second', sessions: 'session', centimeters: 'centimeter', quarts: 'quart', pounds: 'pound',
  liters: 'liter', gallons: 'gallon', inches: 'inch', feet: 'foot', miles: 'mile', degrees: 'degree' }[u] || u);
const qty = (v, u) => n(v) + ' ' + (qeq(qv(v), ONE) ? one(u) : u);
/* Q11(a) — a story table's slope, with its unit after the box */
F.storySlope = {
  rule: p => 'The steps in x are not the same. Divide the change in y by the change in x between two pairs. The slope’s unit is ' + p.sto.rate + '.',
  models: p => { const out = [], dy = qsub(p.ys[1], p.ys[0]), dx = qsub(p.xs[1], p.xs[0]), m = p.ans;
    if (!qeq(dx, ONE)) out.push({ v: dy, say: 'stopped at the change in y, ' + n(dy) + '. Divide it by the change in x, ' + n(dx), step: 1 });
    out.push({ v: qdiv(p.ys[0], p.xs[0]), say: 'divided the first pair’s y by its x. That works only when the start is 0: use the change in y and the change in x', step: 0 });
    if (!qeq(qabs(m), ONE)) out.push({ v: qdiv(ONE, m), say: 'divided the change in x by the change in y. The unit is ' + p.sto.rate + ', so divide the change in y by the change in x', step: 1 });
    if (m.n !== 0n) out.push({ v: qneg(m), say: (qsign(m) < 0 ? 'left out the sign. An amount that goes down has a negative slope' : 'subtracted in different orders. Subtract in the same order'), step: 1 });
    return dedupV(out); },
  sol: p => { const a = [p.xs[0], p.ys[0]], b = [p.xs[1], p.ys[1]], c = [p.xs[p.xs.length - 2], p.ys[p.ys.length - 2]], d = [p.xs[p.xs.length - 1], p.ys[p.ys.length - 1]];
    return [{ say: 'Divide the change in y by the change in x, between the first two pairs.', why: 'the [[slope]] is the [[rateChange]]: its unit is the y-unit per x-unit, ' + p.sto.rate + '.', ex: slopeEx(a, b, 'dec') },
      { say: 'Check with the last two pairs: ' + slopeChain(c, d, 'dec') + ', the same.' }]; },
  walk: p => { const dy = qsub(p.ys[1], p.ys[0]), dx = qsub(p.xs[1], p.xs[0]);
    return [numCalc('sub', p.xs[1], p.xs[0], 'From the first pair to the second, what is the change in x, ' + M(calcText('sub', p.xs[1], p.xs[0])) + '?'),
      numCalc('sub', p.ys[1], p.ys[0], 'In the same order, what is the change in y, ' + M(calcText('sub', p.ys[1], p.ys[0])) + '?'),
      numS('What is ' + M(calcText('div', dy, dx)) + '? That is ' + p.sto.rate + '.', qdiv(dy, dx), arith('div', dy, dx))]; }
};
/* Q11(b) — the value at the start, asked as the story asks it: go back to x = 0 at the rate of change. Its help keeps part (a)'s
   slope out of its lines while part (a) is not right yet (ctx.prevOk === false). */
F.storyStart = {
  rule: p => 'The start is the [[yint]]: the value when x is 0. The table has no pair for x = 0, so go back to x = 0 at the rate of change.',
  models: p => { const out = [], x1 = p.xs[0], y1 = p.ys[0], m = p.l.m, dx = qsub(p.xs[1], x1), dy = qsub(p.ys[1], y1);
    out.push({ v: y1, say: 'took the first pair’s value as the start. The first pair is at ' + qty(x1, p.sto.x) + ', not 0: go back to x = 0 at the [[rateChange]]', step: 0 });
    out.push({ v: qadd(y1, qmul(x1, m)), say: 'went the wrong way from the first pair. Going back to 0 ' + p.sto.x + ', subtract ' + n(x1) + ' times the rate', step: 1 });
    if (!qeq(x1, ONE)) out.push({ v: qsub(y1, m), say: 'went back 1 ' + one(p.sto.x) + ' instead of ' + n(x1) + '. From x = ' + n(x1) + ' to x = 0 is ' + qty(x1, p.sto.x), step: 1 });
    if (!qeq(dx, x1)) out.push({ v: qsub(y1, dy), say: 'went back ' + qty(dx, p.sto.x) + ', one step of the table. From x = ' + n(x1) + ' to x = 0 is ' + qty(x1, p.sto.x) + ', not ' + qty(dx, p.sto.x), step: 1 });
    out.push({ v: m, say: 'gave the [[slope]]. The question asks for the start, the value when x is 0', step: 0 });
    return dedupV(out); },
  sol: (p, ctx) => { const held = !!(ctx && ctx.prevOk === false), x1 = p.xs[0], y1 = p.ys[0], m = p.l.m, last = p.xs.length - 1;
    if (held) return [{ say: 'Use the slope you found in part (a): it is the change for every 1 ' + one(p.sto.x) + '.', why: 'the [[rateChange]] is the same everywhere on a line.' },
      { say: 'Go back to x = 0 at the rate of change: from ' + pairT(x1, y1) + ', subtract ' + n(x1) + ' times the slope from ' + n(y1) + '.', why: 'going back ' + qty(x1, p.sto.x) + ' takes away ' + n(x1) + ' times the rate.' },
      { say: 'Check: the value you get, plus ' + n(p.xs[last]) + ' times the slope, gives ' + n(p.ys[last]) + ', the table’s last value.' }];
    return [{ say: 'The slope is ' + n(m) + ' ' + p.sto.rate + '.', why: 'the [[rateChange]] is the same everywhere on a line.' },
      { say: 'Go back to x = 0 at the rate of change: from ' + pairT(x1, y1) + ', go back ' + qty(x1, p.sto.x) + '.', why: 'going back ' + qty(x1, p.sto.x) + ' takes away ' + n(x1) + ' times the rate.', ex: M(nHtml(y1) + ' − ' + nHtml(x1) + '(' + nHtml(m) + ')') + ' = ' + M(nHtml(p.ans)) },
      { say: 'Check with the last pair: ' + n(p.ans) + ' + ' + n(p.xs[last]) + '(' + n(m) + ') = ' + n(p.ys[last]) + ', the table’s value.' }]; },
  walk: (p, ctx) => { const held = !!(ctx && ctx.prevOk === false), x1 = p.xs[0], y1 = p.ys[0], m = p.l.m;
    const st = [choice('What does the question ask for?', [ch('The value when x is 0, the start', 1), ch('The slope', 0, 'The slope is part (a). This part asks for the start: the value at 0 ' + p.sto.x + '.')]),
      choice('The first pair is at ' + qty(x1, p.sto.x) + '. How do you get to 0 ' + p.sto.x + '?', [ch('Go back ' + qty(x1, p.sto.x) + ': subtract ' + n(x1) + ' times the rate', 1), ch('Use the first pair’s value: it is the start', 0, 'The first pair is at ' + qty(x1, p.sto.x) + ', not 0.')])];
    if (held) return st.concat([numS('Use your slope from part (a). From ' + n(y1) + ', take away ' + n(x1) + ' times the slope. What is the start?', p.ans, 'Multiply ' + n(x1) + ' by the slope, then subtract that from ' + n(y1) + '.')]);
    return st.concat([numCalc('mul', x1, m, 'What is ' + M(calcText('mul', x1, m)) + '?'), numS('What is ' + M(nHtml(y1) + ' − ' + par(qmul(x1, m))) + '? That is the start.', p.ans, arith('sub', y1, qmul(x1, m)))]); }
};

/* ---------- the equations (Q13–Q16): one box, y = ▢ (or the story's letter); the line read by engine.readLine */
const eqMods = p => { const m = p.l.m, b = p.l.b, out = [], story = p.fam === 'storyEq', fall = qsign(m) < 0, ratio = 'the change in ' + p.y + ' divided by the change in ' + p.x;
  if (!qeq(qabs(m), ONE) && m.n !== 0n) out.push({ m: qdiv(ONE, m), b, say: 'turned the slope upside down. ' + (story ? 'The rate is ' + ratio : '[[slope|Slope]] is ' + ratio + ': [[rise]] over [[run]]') });
  const dirW = story ? (fall ? 'The amount goes down, so the rate is negative' : 'The amount grows, so the rate is positive')
    : p.fam === 'graphEq' ? (fall ? 'The line falls from left to right, so its slope is negative' : 'The line rises from left to right, so its slope is positive')
    : (fall ? 'y goes down as x goes up, so the slope is negative' : 'y goes up as x goes up, so the slope is positive');
  if (m.n !== 0n) out.push({ m: qneg(m), b, say: (fall ? 'lost the sign of the slope. ' : 'gave the slope a minus sign. ') + dirW });
  if (!qeq(m, b)) out.push({ m: b, b: m, say: 'traded the slope and the y-intercept. In [[slopeInt]], ' + (story ? 'the rate is the [[coefX|coefficient of ' + p.x + ']] and the start is the number added' : 'y = mx + b, the [[slope]] is the [[coefX]] and b is the number added') });
  return out; };
const sameLine = (a, b) => qeq(a.m, b.m) && qeq(a.b, b.b);
const mulT = (m, x) => (isInt(m) ? n(m) : '(' + fracS(m) + ')') + '(' + n(x) + ')';
const plusB = b => b.n === 0n ? '' : qsign(b) < 0 ? ' − ' + n(qabs(b)) : ' + ' + n(b);
/* the move that solves y1 = m·x1 + b for b: take m·x1 from both sides (add it back when it is negative) */
const solveWord = mx => qsign(mx) < 0 ? 'add ' + n(qabs(mx)) + ' to both sides' : 'subtract ' + n(mx) + ' from both sides';
/* the product worked out before the move, so the number the move takes away is on the page: 15(3) = 45, then 54 = 45 + b */
const prodLine = (m, x, y1) => ({ say: 'Multiply: ' + mulT(m, x) + ' = ' + n(qmul(m, x)) + '.', ex: M(nHtml(y1) + ' = ' + nHtml(qmul(m, x)) + ' + ' + vi('b')) });
const solveB = (mx, b) => ({ say: cap(solveWord(mx)) + '.', why: 'the ' + (qsign(mx) < 0 ? 'Addition' : 'Subtraction') + ' Property of Equality keeps both sides equal.', ex: M(vi('b') + ' = ' + nHtml(b)) });
const wrongWay = (y1, mT, mx) => (qsign(mx) < 0 ? 'subtracted ' + n(qabs(mx)) + ' instead of adding it' : 'added ' + n(mx) + ' instead of subtracting it') + ' when you solved for b. In ' + n(y1) + ' = ' + mT + ' + b, ' + solveWord(mx);
F.graphEq = {
  rule: p => 'Read b where the line crosses the y-axis. Then find the slope between two marked points: the change in y divided by the change in x. Write y = mx + b.',
  models: p => { const out = eqMods(p), l = p.l;
    if (l.m.n !== 0n) { const xi = qdiv(qneg(l.b), l.m); if (!qeq(xi, l.b) && isInt(xi) && Math.abs(qnum(xi)) <= 6) out.push({ m: l.m, b: xi, say: 'read b where the line crosses the x-axis. The [[yint]] is where it crosses the y-axis, at x = 0' }); }
    out.push({ m: l.m, b: p.P1[1], say: 'took the other point’s y as b. The [[yint]] is the y of the point where x is 0' });
    return byValue(out, sameLine); },
  sol: p => { const l = p.l;
    return [{ say: 'Read the [[yint]]: the line crosses the y-axis at ' + pairT(ZERO, l.b) + ', so b = ' + n(l.b) + '.', why: 'the y-intercept is the value of y when x is 0.', ex: M(vi('b') + ' = ' + nHtml(l.b)) },
      { say: 'Find the slope from ' + pairT(ZERO, l.b) + ' to ' + pairT(p.P1[0], p.P1[1]) + ': the change in y divided by the change in x.', why: '[[slope]] is [[rise]] over [[run]] between any two points of the line.', ex: slopeEx(p.P0, p.P1) },
      { say: 'Write y = mx + b with the slope and the y-intercept.', why: 'in [[slopeInt]], m is the slope and b is the y-intercept.', ex: M(lineH(l)) },
      { say: 'Check with ' + pairT(p.P1[0], p.P1[1]) + ': ' + mulT(l.m, p.P1[0]) + plusB(l.b) + ' = ' + n(p.P1[1]) + '.' }]; },
  walk: p => { const l = p.l, dy = qsub(p.P1[1], l.b), dx = p.P1[0];
    return [choice('Where do you read b, the [[yint]]?', [ch('Where the line crosses the y-axis', 1), ch('Where the line crosses the x-axis', 0, 'b is the value of y when x is 0: on the y-axis.')]),
      numS('What is b?', l.b, 'Read the y of the marked point on the y-axis, sign and all.'),
      numCalc('sub', p.P1[1], l.b, 'From ' + M(pairH(ZERO, l.b)) + ' to ' + M(pairH(p.P1[0], p.P1[1])) + ', what is the change in y, ' + M(calcText('sub', p.P1[1], l.b)) + '?'),
      numS('The change in x is ' + n(dx) + '. What is the slope, ' + M(calcText('div', dy, dx)) + '?', l.m, arith('div', dy, dx))]; }
};
F.tableEq = {
  rule: p => (p.has0 ? 'The pair with x = 0 gives b. ' : 'The table has no pair for x = 0: substitute a point and solve for b. ') + 'Find the slope first: the change in y divided by the change in x.',
  models: p => { const out = eqMods(p), l = p.l, k0 = p.xs.findIndex(x => x.n === 0n);
    if (k0 !== 0) out.push({ m: l.m, b: p.ys[0], say: 'took the first pair’s y as b. b is the value of y when x is 0' + (k0 < 0 ? ': substitute a point and solve for b' : '') });
    const dy = qsub(p.ys[1], p.ys[0]), dx = qsub(p.xs[1], p.xs[0]); if (!qeq(dx, ONE)) out.push({ m: dy, b: l.b, say: 'used the change in y, ' + n(dy) + ', as the slope. Divide it by the change in x, ' + n(dx) });
    if (k0 < 0) { const mx = qmul(l.m, p.xs[0]); out.push({ m: l.m, b: qadd(p.ys[0], mx), say: wrongWay(p.ys[0], mulT(l.m, p.xs[0]), mx) }); }
    return byValue(out, sameLine); },
  sol: p => { const l = p.l, a = [p.xs[0], p.ys[0]], b = [p.xs[1], p.ys[1]], k0 = p.xs.findIndex(x => x.n === 0n), last = p.xs.length - 1;
    const s = [{ say: 'Find the slope from the first two pairs.', why: '[[slope]] is the change in y divided by the change in x.', ex: slopeEx(a, b) }];
    if (k0 >= 0) s.push({ say: 'The pair ' + pairT(ZERO, p.ys[k0]) + ' gives b = ' + n(p.ys[k0]) + '.', why: 'the [[yint]] is the value of y when x is 0.' });
    else s.push({ say: 'Substitute a point and solve for b, with ' + pairT(a[0], a[1]) + '.', why: 'the point is on the line, so its x and y make y = mx + b true.', ex: M(nHtml(a[1]) + ' = ' + fHtml(l.m) + '(' + nHtml(a[0]) + ') + ' + vi('b')) },
      prodLine(l.m, a[0], a[1]), solveB(qmul(l.m, a[0]), l.b));
    s.push({ say: 'Write y = mx + b.', why: 'in [[slopeInt]], m is the slope and b is the y-intercept.', ex: M(lineH(l)) });
    s.push({ say: 'Check with ' + pairT(p.xs[last], p.ys[last]) + ': ' + mulT(l.m, p.xs[last]) + plusB(l.b) + ' = ' + n(p.ys[last]) + '.' });
    return s; },
  walk: p => { const l = p.l, dy = qsub(p.ys[1], p.ys[0]), dx = qsub(p.xs[1], p.xs[0]), k0 = p.xs.findIndex(x => x.n === 0n);
    return [numS('What is the slope, ' + M(calcText('div', dy, dx)) + '?', l.m, arith('div', dy, dx)),
      choice('Does the table have a pair for x = 0?', [ch(k0 >= 0 ? 'Yes: that pair’s y is b' : 'No: substitute a point and solve for b', 1), ch(k0 >= 0 ? 'No: use the first pair’s y' : 'Yes: the first pair’s y is b', 0, k0 >= 0 ? 'Look again: one pair has x = 0. Its y is b.' : 'The first pair has x = ' + n(p.xs[0]) + ', not 0.')]),
      numS(k0 >= 0 ? 'What is b?' : 'Substitute ' + M(pairH(p.xs[0], p.ys[0])) + ' into y = ' + M(fHtml(l.m)) + 'x + b. What is b?', l.b, k0 >= 0 ? 'Read the y in the pair with x = 0.' : 'Work out ' + mulT(l.m, p.xs[0]) + ' first: it is ' + n(qmul(l.m, p.xs[0])) + '. Then ' + solveWord(qmul(l.m, p.xs[0])) + '.')]; }
};
F.pointsEq = {
  rule: p => 'Find the slope first: the change in y divided by the change in x. Neither point is on the y-axis, so substitute a point and solve for b.',
  models: p => { const out = eqMods(p), l = p.l;
    [p.P1, p.P2].forEach(P => out.push({ m: l.m, b: P[1], say: 'took a point’s y as b. b is the value of y when x is 0: substitute a point and solve for b' }));
    const mx = qmul(l.m, p.P1[0]); out.push({ m: l.m, b: qadd(p.P1[1], mx), say: wrongWay(p.P1[1], mulT(l.m, p.P1[0]), mx) });
    return byValue(out, sameLine); },
  sol: p => { const l = p.l, P1 = p.P1, P2 = p.P2;
    return [{ say: 'Find the slope: the change in y divided by the change in x.', why: '[[slope]] is [[rise]] over [[run]] between any two points of the line.', ex: slopeEx(P1, P2) },
      { say: 'Substitute a point and solve for b, with ' + pairT(P1[0], P1[1]) + '.', why: 'the point is on the line, so its x and y make y = mx + b true.', ex: M(nHtml(P1[1]) + ' = ' + fHtml(l.m) + '(' + nHtml(P1[0]) + ') + ' + vi('b')) },
      prodLine(l.m, P1[0], P1[1]), solveB(qmul(l.m, P1[0]), l.b),
      { say: 'Write y = mx + b.', why: 'in [[slopeInt]], m is the slope and b is the y-intercept.', ex: M(lineH(l)) },
      { say: 'Check with ' + pairT(P2[0], P2[1]) + ': ' + mulT(l.m, P2[0]) + plusB(l.b) + ' = ' + n(P2[1]) + '.' }]; },
  walk: p => { const l = p.l, P1 = p.P1, P2 = p.P2, dy = qsub(P2[1], P1[1]), dx = qsub(P2[0], P1[0]), mx = qmul(l.m, P1[0]);
    return [numCalc('sub', P2[1], P1[1], 'Subtract in the same order. What is the change in y, ' + M(calcText('sub', P2[1], P1[1])) + '?'),
      numS('The change in x is ' + n(dx) + '. What is the slope, ' + M(calcText('div', dy, dx)) + '?', l.m, arith('div', dy, dx)),
      choice('Neither point has x = 0. How do you find b?', [ch('Substitute a point and solve for b', 1), ch('Use a point’s y', 0, 'A point’s y is b only when its x is 0.')]),
      numS('Substitute ' + M(pairH(P1[0], P1[1])) + ': ' + M(nHtml(P1[1]) + ' = ' + nHtml(mx) + ' + ' + vi('b')) + '. What is b?', l.b, arith('sub', P1[1], mx))]; }
};
F.storyEq = {
  rule: p => 'The rate is the slope, and the start is the y-intercept. Find the rate from the two moments, then substitute a point and solve for b. Use the question’s letters.',
  models: p => { const out = eqMods(p), l = p.l, [P1, P2] = [p.P1, p.P2];
    [P2, P1].forEach(P => out.push({ m: qdiv(P[1], P[0]), b: ZERO, say: 'divided one total by its number of ' + p.sto.xu + ', ' + n(P[1]) + ' ÷ ' + n(P[0]) + '. That total includes the start: the rate is the change in the ' + p.sto.yn + ' divided by the change in ' + p.x }));
    out.push({ m: l.m, b: ZERO, say: 'left off the start. The rate is the slope, and the start is the [[yint]]: substitute a point and solve for b' });
    out.push({ m: l.m, b: P1[1], say: 'took a total as b. b is the value when ' + p.x + ' is 0: substitute a point and solve for b' });
    out.push({ m: l.m, b: qadd(P1[1], qmul(l.m, P1[0])), say: wrongWay(P1[1], n(l.m) + '(' + n(P1[0]) + ')', qmul(l.m, P1[0])) });
    return byValue(out, sameLine); },
  sol: p => { const l = p.l, [P1, P2] = [p.P1, p.P2], y = p.y, x = p.x;
    return [{ say: 'The rate is the slope: divide the change in ' + y + ' by the change in ' + x + '.', why: 'the [[rateChange]] is the change for every 1 unit of ' + x + '.', ex: slopeEx(P1, P2, 'dec') },
      { say: 'Substitute a point and solve for b, with ' + pairT(P1[0], P1[1]) + '.', why: 'the point is on the line, so it makes the equation true.', ex: M(nHtml(P1[1]) + ' = ' + nHtml(l.m) + '(' + nHtml(P1[0]) + ') + ' + vi('b')) },
      prodLine(l.m, P1[0], P1[1]), solveB(qmul(l.m, P1[0]), l.b),
      { say: 'Write the equation with the question’s letters, ' + y + ' and ' + x + '.', why: 'in [[slopeInt]] the rate is the slope and the start is the y-intercept.', ex: M(lineH(l, { y, x, mode: 'dec' })) },
      { say: 'Check with ' + pairT(P2[0], P2[1]) + ': ' + n(l.m) + '(' + n(P2[0]) + ')' + plusB(l.b) + ' = ' + n(P2[1]) + '.' }]; },
  walk: p => { const l = p.l, [P1, P2] = [p.P1, p.P2], dy = qsub(P2[1], P1[1]), dx = qsub(P2[0], P1[0]), mx = qmul(l.m, P1[0]);
    return [numCalc('sub', P2[1], P1[1], 'How much does the ' + p.sto.yn + ' change from ' + qty(P1[0], p.sto.xu) + ' to ' + qty(P2[0], p.sto.xu) + '? What is ' + M(calcText('sub', P2[1], P1[1])) + '?'),
      numS('That change is for ' + qty(dx, p.sto.xu) + '. What is the rate, ' + M(calcText('div', dy, dx)) + '?', l.m, arith('div', dy, dx)),
      numS('Substitute ' + M(pairH(P1[0], P1[1])) + ': ' + M(nHtml(P1[1]) + ' = ' + nHtml(mx) + ' + ' + vi('b')) + '. What is b?', l.b, arith('sub', P1[1], mx)),
      choice('Which letters does the equation use?', [ch(p.y + ' and ' + p.x + ', the question’s letters', 1), ch('y and x', 0, 'The question names its own letters: ' + p.y + ' for the ' + p.sto.yn + ' and ' + p.x + ' for the number of ' + p.sto.xu + '.')])]; }
};

/* ------------------------------------------------------------------ marking a typed answer */
const RULE = p => F[p.fam].rule(p);
/* a typed decimal that is a never-ending number rounded, or cut off, to the places the student typed */
function roundedTo(val, typed) {
  if (places(val) >= 0) return false;
  const m = /\.(\d+)/.exec(String(typed)); if (!m) return false;
  const f = Math.pow(10, m[1].length), x = qnum(val) * f, y = Number(String(typed).replace(/[^\d.\-−]/g, '').replace('−', '-')) * f;
  return Math.abs(Math.round(x) - y) < 1e-6 || Math.abs(Math.trunc(x) - y) < 1e-6;
}
/* a right fraction typed in other than lowest terms stays right (equivalent forms are right, the kit's rule), with a note under
   its ✓ (ruling 15): "In lowest terms, −6/4 is −3/2." */
const lowest = r => { const f = r && r.frac; if (!f) return []; const q = Q(f.n, f.d); if (q.d === f.d) return [];
  return ['In lowest terms, ' + (f.neg ? '−' : '') + f.n + '/' + f.d + ' is ' + fracS(f.neg ? qneg(q) : q) + '.']; };
function numFeedback(p, typed) {
  const r = E.readAns(typed, { point: p.fam === 'storyStart' }), rule = () => RULE(p), ans = p.ans;
  if (!r.ok) return r.blank ? { v: 'blank', what: [] } : { v: 'unread', what: [r.msg] };
  const val = r.q;
  if (qeq(val, ans)) return r.shape === 'expr' ? { v: 'form', what: ['That works out to the right number. Now finish the arithmetic and type it as one number.'], rule: '' } : { v: 'right', what: lowest(r) };
  if (places(ans) < 0 && roundedTo(ans, typed)) return { v: 'wrong', what: ['That is what you get if you rounded. The answer, ' + sl(ans) + ', never ends as a decimal, so write it as a fraction.'], rule: rule() };
  const mods = (F[p.fam].models(p) || []).filter(m => !qeq(m.v, ans)), hit = mods.filter(m => qeq(m.v, val) || roundedTo(m.v, typed));
  if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule(), step: hit[0].step == null ? null : hit[0].step };
  if (r.shape === 'expr') return { v: 'wrong', what: ['That works out to ' + n(val) + ', which isn’t the answer. Type just your final number.'], rule: rule() };
  if (qeq(val, qneg(ans))) return { v: 'wrong', what: ['The size is right, but the sign isn’t. ' + (qsign(ans) < 0 ? 'An amount that goes down, or a line that falls, has a negative slope.' : 'Subtract in the same order, and check whether the line rises or falls.') + ' Open Hint, then tap Step by step with me.'], rule: rule() };
  return { v: 'wrong', what: ['Open Hint, then tap Step by step with me.'], rule: rule() };
}
/* Q1: the two boxes, y = ▢ and Proportional? ▢, judged together */
function startFeedback(p, typed) {
  const t = Array.isArray(typed) ? typed : [typed, ''], rule = () => RULE(p);
  if (t.every(z => z == null || !String(z).trim())) return { v: 'blank', what: [] };
  if (!String(t[0] || '').trim()) return { v: 'unread', what: ['Fill in every box: the y box is still empty.'] };
  if (!String(t[1] || '').trim()) return { v: 'unread', what: ['Fill in every box: the Proportional? box is still empty.'] };
  const r = E.readAns(t[0], { point: true, word: 'The y box takes one number, like 4 or −2.5.' });
  if (!r.ok) return { v: 'unread', what: ['The y box: ' + r.msg] };
  if (r.letter && r.letter.toLowerCase() !== 'y') return { v: 'unread', what: ['The y box takes the value of y when x is 0.'] };
  const yn = E.readYN(t[1]);
  if (!yn.ok) return { v: 'unread', what: [yn.both ? 'The Proportional? box holds both yes and no. Type one of them.' : 'The Proportional? box: type yes or no.'] };
  const yOk = qeq(r.q, p.l.b), want = p.l.b.n === 0n;
  if (yOk && yn.yes === want) return r.shape === 'expr' ? { v: 'form', what: ['That works out to the right number. Type y as one number.'], rule: '' } : { v: 'right', what: lowest(r) };
  if (!yOk) {
    const hit = F.start0.models(p).filter(m => qeq(m.v, r.q));
    if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule(), step: hit[0].step };
    return { v: 'wrong', what: ['Look again at y when x is 0. Find the [[rateChange]] first, then go back to x = 0 at the rate of change. Open Hint, then tap Step by step with me.'], rule: rule() };
  }
  const pm = F.start0.propModels(p).filter(m => m.yes === yn.yes);
  return { v: 'wrong', what: ['Your y is right. ' + (pm.length ? joinSays(pm) : 'Now decide: is y 0 when x is 0?')], rule: rule(), step: 4 };
}
/* Q9(a): four boxes, the table's values, one point for all four */
function tabFeedback(p, typed) {
  const t = Array.isArray(typed) ? typed : [typed], rule = () => RULE(p), vals = [];
  if (t.every(z => z == null || !String(z).trim())) return { v: 'blank', what: [] };
  for (let k = 0; k < p.xs.length; k++) {
    const s = t[k] == null ? '' : String(t[k]);
    if (!s.trim()) return { v: 'unread', what: ['Fill in every box: the box for ' + qty(p.xs[k], p.sto.x) + ' is still empty.'] };
    const r = E.readAns(s); if (!r.ok) return { v: 'unread', what: ['The box for ' + qty(p.xs[k], p.sto.x) + ': ' + r.msg] };
    vals.push(r.q);
  }
  if (vals.every((v, k) => qeq(v, p.ans[k]))) return { v: 'right', what: [] };
  const hit = F.fillTab.models(p).filter(m => m.vs.every((v, k) => qeq(v, vals[k])));
  if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule() };
  const k = vals.findIndex((v, k2) => !qeq(v, p.ans[k2]));
  return { v: 'wrong', what: [(k > 0 && qeq(vals[0], p.ans[0]) ? 'The start is right. ' : '') + 'Look again at ' + qty(p.xs[k], p.sto.x) + ': start at ' + n(p.l.b) + ', then ' + (p.sto.dir < 0 ? 'take away ' : 'add ') + n(p.xs[k]) + ' times ' + n(qabs(p.l.m)) + '.'], rule: rule() };
}
/* Q13–Q16: an equation */
function eqFeedback(p, typed) {
  const r = E.readLine(typed, { y: p.y, x: p.x }), rule = () => RULE(p), l = p.l, Y = p.y, X = p.x;
  if (!r.ok) return r.blank ? { v: 'blank', what: [] } : { v: 'unread', what: [r.msg] };
  const got = { m: r.m, b: r.b };
  if (r.dep && r.dep !== Y && r.dep === X && (r.letter === Y || r.letter == null)) return { v: 'wrong', what: ['That is what you get if you swapped the letters. ' + cap(Y) + ' is the amount the question asks for: write ' + Y + ' = …, with ' + X + ' on the right side.'], rule: rule() };
  if (r.letter === Y && X !== Y) return { v: 'wrong', what: ['That is what you get if you swapped the letters. The right side uses ' + X + ', and the equation gives ' + Y + '.'], rule: rule() };
  const letterOk = r.letter == null || r.letter === X, depOk = !r.dep || r.dep === Y;
  if (sameLine(got, l) && (r.letter != null || l.m.n === 0n)) {
    if (!letterOk || !depOk) return { v: 'form', what: ['That is the right line. Write it with this question’s letters: ' + Y + ' = …, with ' + X + ' on the right side.'], rule: '' };
    if (r.ps) return { v: 'form', what: ['That is the right line, but not in slope-intercept form yet. Distribute, then get ' + Y + ' by itself, so it reads ' + Y + ' = m' + X + ' + b.'], rule: '' };
    if (!r.si) return { v: 'form', what: ['That is the right line, but not in slope-intercept form yet. Distribute and collect the like terms, so it reads ' + Y + ' = m' + X + ' + b.'], rule: '' };
    return { v: 'right', what: [] };
  }
  /* a never-ending slope rounded, or cut off, to the places typed: tenths as well as hundredths (ruling 14) */
  if (r.dec && !isInt(l.m) && places(l.m) < 0 && qeq(r.b, l.b) && places(r.m) > 0) { const f = Math.pow(10, places(r.m)), tv = Math.round(qnum(r.m) * f), kv = qnum(l.m) * f;
    if (tv === Math.round(kv) || tv === Math.trunc(kv)) return { v: 'wrong', what: ['That is what you get if you rounded the slope. The slope, ' + fracS(l.m) + ', never ends as a decimal: write it as the fraction ' + fracS(l.m) + '.'], rule: rule() }; }
  const hit = F[p.fam].models(p).filter(z => sameLine(z, got));
  if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule() };
  const lead = qeq(got.m, l.m) ? 'Your slope is right. Look again at b. ' : qeq(got.b, l.b) ? 'Your b is right. Look again at the slope. ' : '';
  /* the check point is one of the question's own points that the typed line misses, never (0, b) and never a point it passes
     through (ruling 5: "Check with (0, 9): your equation gives 9, not 9" is gone) */
  const given = p.fam === 'tableEq' ? p.xs.map((x0, k) => [x0, p.ys[k]]) : p.fam === 'graphEq' ? [p.P1] : [p.P1, p.P2];
  const P = given.find(Q0 => Q0[0].n !== 0n && !qeq(qadd(qmul(got.m, Q0[0]), got.b), Q0[1]));
  if (P) return { v: 'wrong', what: [lead + 'Check with ' + pairT(P[0], P[1]) + ': your equation gives ' + n(qadd(qmul(got.m, P[0]), got.b)) + ', not ' + n(P[1]) + '.'], rule: rule() };
  return { v: 'wrong', what: [lead + (Y === 'y' ? 'Your line crosses the y-axis at ' + pairT(ZERO, got.b) + ', and the line in the question crosses it at ' + pairT(ZERO, l.b) + '.'
    : 'Your equation starts at ' + n(got.b) + ', and the story starts at ' + n(l.b) + '.')], rule: rule() };
}
function feedback(p, typed, ctx) {
  if (p.kind === 'start') return startFeedback(p, typed);
  if (p.kind === 'tab') return tabFeedback(p, typed);
  if (p.kind === 'eq') return eqFeedback(p, typed);
  return numFeedback(p, Array.isArray(typed) ? typed[0] : typed);
}

/* ------------------------------------------------------------------ the choice questions */
const graphName = k => 'Graph ' + LET[k];
const MC = {
  /* Q3 — which graph shows a proportional relationship? */
  graphProp: {
    say: (x, k) => { const g = x.graphs[k], L = graphName(k);
      if (g.ok) return g.g === 'dots' ? L + '’s points ' + g.pts.map(P => pairT(P[0], P[1])).join(', ') + ' lie on one straight line that reaches (0, 0): y ÷ x is ' + n(g.m) + ' for each point.' : L + ' is a straight line through the origin, (0, 0).';
      if (g.wrong === 'lineNO') return L + ' is straight, but it does not pass through the origin: it crosses the y-axis at ' + pairT(ZERO, g.b) + '.';
      if (g.wrong === 'curve') return L + ' passes through the origin, but it is not straight: it curves.';
      if (g.wrong === 'cdots') { const [A, B] = g.pts; return L + '’s points go ' + (qsign(g.m) < 0 ? 'down' : 'up') + ' by the same amount each time, but y ÷ x is ' + n(qdiv(A[1], A[0])) + ' for ' + pairT(A[0], A[1]) + ' and ' + n(qdiv(B[1], B[0])) + ' for ' + pairT(B[0], B[1]) + ': their line crosses the y-axis at ' + n(g.b) + ', not 0.'; }
      const [A, B, C] = g.pts; return L + '’s points are not on one straight line: from ' + pairT(A[0], A[1]) + ' to ' + pairT(B[0], B[1]) + ' y goes up ' + n(qsub(B[1], A[1])) + ', then up ' + n(qsub(C[1], B[1])) + '.'; },
    why: (x, k) => MC.graphProp.say(x, k) + ' A [[proportional]] is a straight line through the [[origin]].',
    rule: () => 'A proportional relationship is linear first: its graph is a straight line, or points on one. And it passes through the origin, where y is 0 when x is 0.',
    sol: x => [{ say: 'A [[proportional]] is a straight line through the [[origin]], or points on one.', why: 'it is [[linear|linear]], and y is 0 when x is 0.' }]
      .concat(x.graphs.map((g, k) => ({ say: MC.graphProp.say(x, k) }))).concat([{ say: 'So the answer is ' + graphName(x.correct) + '.' }]),
    walk: x => x.graphs.map((g, k) => choice(graphName(k) + ': is it a straight line, or points on one, that passes through the origin?', [ch('Yes', g.ok, g.ok ? '' : MC.graphProp.say(x, k)), ch('No', !g.ok, g.ok ? MC.graphProp.say(x, k) : '')], { keep: true }))
      .concat([choice('So which graph shows a proportional relationship?', x.opts.map((o, k) => ch(o, k === x.correct, k === x.correct ? '' : MC.graphProp.say(x, k))), { keep: true })])
  },
  /* Q6(b) — what does the (negative) slope of the story graph tell you? */
  fallB: {
    why: (x, k) => { const id = x.ids[k], st = x.st;
      if (id === 'add') return 'That leaves out the sign. The slope is negative, so ' + st.what + ' goes down every ' + st.x1 + '. An amount that goes down has a negative slope.';
      if (id === 'lose') return 'That gives the slope the wrong sign. The slope is positive, so ' + st.what + ' goes up every ' + st.x1 + '. An amount that goes up has a positive slope.';
      if (id === 'start') return 'That is the [[yint]], where the line starts. The [[slope]] is the rate: how much the amount changes every ' + st.x1 + '.';
      return 'That turns the rate over: ' + st.xu + ' per ' + st.y1 + '. The [[slope]] is the y-unit per x-unit: ' + st.yu + ' per ' + st.x1 + '.'; },
    rule: x => 'The slope is a rate of change: its unit is the y-unit per x-unit, ' + x.st.yu + ' per ' + x.st.x1 + '. ' + (x.st.dir > 0 ? 'An amount that goes up has a positive slope.' : 'An amount that goes down has a negative slope.'),
    sol: x => [{ say: 'The slope is a rate of change: its unit is the y-unit per x-unit, ' + x.st.yu + ' per ' + x.st.x1 + '.', why: 'the [[slope]] is the change in y for every 1 unit of x.' },
      x.st.dir > 0 ? { say: 'The slope is positive, so ' + x.st.what + ' goes up every ' + x.st.x1 + '.', why: 'an amount that goes up has a positive slope.' } : { say: 'The slope is negative, so ' + x.st.what + ' goes down every ' + x.st.x1 + '.', why: 'an amount that goes down has a negative slope.' },
      { say: 'So the slope tells you ' + x.opts[x.correct].charAt(0).toLowerCase() + x.opts[x.correct].slice(1) + '. The answer is ' + LET[x.correct] + '.' }],
    walk: x => { const st = x.st;
      return [choice('What is the slope’s unit?', [ch(cap(st.yu) + ' per ' + st.x1, 1), ch(cap(st.xu) + ' per ' + st.y1, 0, 'That is turned over. The unit is the y-unit per x-unit.')]),
        st.dir > 0 ? choice('The slope is positive. What does that say about ' + st.what + '?', [ch('It goes up every ' + st.x1, 1), ch('It goes down every ' + st.x1, 0, 'A line that rises from left to right has a positive slope: the amount goes up.')])
          : choice('The slope is negative. What does that say about ' + st.what + '?', [ch('It goes down every ' + st.x1, 1), ch('It goes up every ' + st.x1, 0, 'A line that falls from left to right has a negative slope: the amount goes down.')]),
        choice('So what does the slope tell you?', x.opts.map((o, k) => ch(o, k === x.correct, k === x.correct ? '' : MC.fallB.why(x, k))), { keep: true })]; }
  },
  /* Q10 — the meaning of each number in a money equation: one family for both parts, each part's number its `which` (m or b). Two
     families, meanM and meanB, in the order the equation writes them (ruling 7), made two kinds of one question for the teacher's
     approvals ("meanM/meanB" in some sets, "meanB/meanM" in others: the kit's famKey) */
  mean: {
    why: (x, k) => meanWhy(x, k, x.which), rule: x => meanRule(x),
    sol: x => meanSol(x, x.which), walk: x => meanWalk(x, x.which)
  },
  /* Q12 — what does the slope mean? */
  slopeMeaning: {
    why: (x, k) => { const id = x.ids[k], s = x.sto, m = x.l.m, b = x.l.b;
      if (id === 'prop') return 'That reads it as proportional. When ' + s.x + ' is 0, ' + s.y + ' is ' + n(b) + ', not 0, so ' + s.y + ' is not ' + n(qabs(m)) + ' times ' + s.x + '.';
      if (id === 'yint') return 'That reads the slope as the [[yint]]. When ' + s.x + ' is 0, ' + s.y + ' is ' + n(b) + ', the number added.';
      return 'That turns the rate over. The [[slope]] is the change in ' + s.y + ' for every increase of 1 in ' + s.x + '.'; },
    rule: x => 'The slope is the coefficient of ' + x.sto.x + ': the change in ' + x.sto.y + ' for every increase of 1 in ' + x.sto.x + '. An amount that goes down has a negative slope.',
    sol: x => { const s = x.sto, l = x.l, m = l.m, b = l.b, x1 = qadd(b, m);
      return [{ say: 'The slope is the [[coefX|coefficient of ' + s.x + ']], ' + n(m) + '.', why: 'in y = mx + b, the slope m is the coefficient of x.' },
        { say: 'Compare ' + s.x + ' = 0 and ' + s.x + ' = 1: ' + n(m) + '(0) + ' + n(b) + ' = ' + n(b) + ' and ' + n(m) + '(1) + ' + n(b) + ' = ' + n(x1) + '.', why: 'the [[slope]] is the change in ' + s.y + ' for every increase of 1 in ' + s.x + '.' },
        { say: s.y + ' changes by ' + n(x1) + ' − ' + n(b) + ' = ' + n(m) + '.' + (qsign(m) < 0 ? ' An amount that goes down has a negative slope.' : '') },
        { say: 'So: ' + x.opts[x.correct] + ' The answer is ' + LET[x.correct] + '.' }]; },
    walk: x => { const s = x.sto, l = x.l, m = l.m, b = l.b;
      return [choice('Which number is the slope?', [ch(n(m) + ', the coefficient of ' + s.x, 1), ch(n(b) + ', the number added', 0, 'The number added is the y-intercept. The slope is the coefficient of ' + s.x + '.')]),
        numS('What is ' + s.y + ' when ' + s.x + ' is 0?', b, 'Put 0 in for ' + s.x + ': ' + n(m) + '(0) is 0.'),
        numS('What is ' + s.y + ' when ' + s.x + ' is 1?', qadd(b, m), arith('add', b, m)),
        choice('So what does ' + n(m) + ' mean?', x.opts.map((o, k) => ch(o, k === x.correct, k === x.correct ? '' : MC.slopeMeaning.why(x, k))), { keep: true })]; }
  }
};
function meanWhy(x, k, which) {
  const id = x.ids[k], s = x.sto, m = x.l.m, b = x.l.b, num = which === 'm' ? m : b;
  if (id === 'count') return 'That reads ' + m2(num) + ' as the value of ' + s.x + '. ' + s.x + ' is the variable: ' + s.count + '.';
  if (id === 'one') return 'The cost with one ' + s.unit1 + ' is ' + m2(m) + '(1) + ' + m2(b) + ' = ' + cents(qadd(m, b)) + ', not ' + m2(num) + '.';
  if (which === 'm') return 'That is the [[yint]]’s meaning. The number ' + m2(m) + ' is the coefficient of ' + s.x + ', so it is the [[slope]]: the rate.';
  return 'That is the [[slope]]’s meaning. The number ' + m2(b) + ' is added, so it is the [[yint]]: the start.';
}
const meanRule = x => 'The rate is the slope, and the start is the y-intercept. The coefficient of ' + x.sto.x + ' is the rate, and the number added is the start.';
function meanSol(x, which) {
  const s = x.sto, m = x.l.m, b = x.l.b, num = which === 'm' ? m : b;
  return [{ say: 'The rate is the slope, and the start is the y-intercept.', why: 'in y = mx + b, the slope m is the coefficient of x, and the y-intercept b is the number added.' },
    which === 'm' ? { say: 'The number ' + m2(m) + ' is the coefficient of ' + s.x + ': it is the [[slope]], ' + s.each + '.', ex: M(m2(m) + '(1)') + ' = ' + M(m2(m)) } : { say: 'The number ' + m2(b) + ' is added: it is the [[yint]], the cost when ' + s.x + ' is 0.', ex: M(m2(m) + '(0) + ' + m2(b)) + ' = ' + M(m2(b)) },
    { say: 'Check: the cost with one ' + s.unit1 + ' is ' + m2(m) + ' + ' + m2(b) + ' = ' + cents(qadd(m, b)) + ', which is neither number alone.' },
    { say: 'So ' + m2(num) + ' is ' + s[which === 'm' ? 'each' : 'start'] + '. The answer is ' + LET[x.correct] + '.' }];
}
function meanWalk(x, which) {
  const s = x.sto, m = x.l.m, b = x.l.b, num = which === 'm' ? m : b;
  return [choice('In the equation, what is ' + m2(num) + '?', [ch(which === 'm' ? 'The coefficient of ' + s.x : 'The number added', 1), ch(which === 'm' ? 'The number added' : 'The coefficient of ' + s.x, 0, 'Look at the equation: ' + (which === 'm' ? m2(m) + ' is written right before ' + s.x + ', so it is the coefficient of ' + s.x + '.' : m2(b) + ' stands alone' + (s.first ? ', before the plus sign' : ' after the plus sign') + ', so it is the number added.'))]),
    choice('So ' + m2(num) + ' is the…', [ch(which === 'm' ? 'slope: the rate' : 'y-intercept: the start', 1), ch(which === 'm' ? 'y-intercept: the start' : 'slope: the rate', 0, 'The rate is the slope, and the start is the y-intercept.')]),
    choice('Which meaning matches ' + m2(num) + '?', x.opts.map((o, k) => ch(o, k === x.correct, k === x.correct ? '' : meanWhy(x, k, which))), { keep: true })];
}
function mcFeedback(x, k) {
  if (k === x.correct) return { v: 'right', what: [] };
  const m = MC[x.fam]; return { v: 'wrong', what: [m.why(x, k)], rule: m.rule(x) };
}
/* Q2 — select all that are also proportional: each option tested at x = 0 */
const SELWHY = (x, i) => { const o = x.options[i], L = LET[i] + '. ', h = x.opts[i];
  if (o.ok) return L + (o.kind === 'descR' ? 'Nothing is added at the start, so y is 0 when x is 0: proportional.' : 'y is 0 when x is 0: proportional.');
  return L + cap(o.why) + '. ' + LET[i] + ' is not proportional.'; };
function selectFeedback(x, ks, tries) {
  const picked = (ks || []).map(Number), right = x.correct, wrongPicks = picked.filter(i => right.indexOf(i) < 0), missed = right.filter(i => picked.indexOf(i) < 0);
  if (!wrongPicks.length && !missed.length) return { v: 'right', what: [] };
  const rule = 'A linear relationship is also proportional when y is 0 when x is 0. Put x = 0 into each one: a number added, or a start amount, makes y not 0.';
  if ((tries || 1) <= 1 && !wrongPicks.length) return { v: 'wrong', what: ['Every one you picked is proportional, but you missed ' + missed.length + ' that ' + (missed.length === 1 ? 'is' : 'are') + '. Put x = 0 into each one.'], rule };
  return { v: 'wrong', what: wrongPicks.concat(tries > 1 ? missed : []).sort().map(i => SELWHY(x, i)).concat(missed.length && tries <= 1 ? ['One more choice is right too.'] : []), rule };
}
function mcSolution(x) {
  if (x.type === 'multi') return [{ say: 'Put x = 0 into each one. It is also [[proportional|proportional]] when y is 0.', why: 'a proportional relationship passes through the origin, (0, 0).' }]
    .concat(x.opts.map((o, i) => ({ say: SELWHY(x, i) }))).concat([{ say: 'The answers are ' + x.correct.map(i => LET[i]).join(', ').replace(/, (?=[^,]*$)/, ' and ') + '.' }]);
  return MC[x.fam].sol(x);
}
function stepsMC(x) {
  if (x.type === 'multi') return x.opts.map((o, i) => { const r = x.correct.indexOf(i) >= 0;
    return choice('Option ' + LET[i] + ': is y 0 when x is 0?', [ch('Yes: ' + LET[i] + ' is proportional', r, r ? '' : SELWHY(x, i)), ch('No: ' + LET[i] + ' is not proportional', !r, r ? SELWHY(x, i) : '')], { keep: true }); });
  return MC[x.fam].walk(x);
}

/* ------------------------------------------------------------------ a line the student graphs (kit kind lgraph, PLAN.md's contract)
   The kit judges the points (two or three on grid intersections, the line through them): not counted yet, right, or wrong with
   ONE thing named — 'points' (three not on one line), 'start' (not through the key's start), 'slope', 'domain'. This unit gives
   its words for that one thing, and names its own mistakes by the line the student drew: the sign of the slope lost, rise and run
   swapped, b put on the x-axis, the slope and the y-intercept traded, the sign of b lost; for a story, the start and the rate
   exchanged, the rate's sign lost, the scale misread (squares counted as units), the start left off. */
const ptsOf = a => (Array.isArray(a) ? a : a && Array.isArray(a.points) ? a.points : []).map(P => [qv(String(P[0])), qv(String(P[1]))]);
function studentLine(a) { const P = ptsOf(a); for (let i = 1; i < P.length; i++) if (!qeq(P[i][0], P[0][0])) return lineThrough(P[0], P[i]); return null; }
const upDown = m => qsign(m) < 0 ? 'down' : 'up';
const rr = m => ({ rise: Q(qabs(m).n), run: Q(m.d) });                 /* a slope as its smallest rise and run */
function lgWrongs(p) {
  const l = p.l, m = l.m, b = l.b, out = [], story = p.fam === 'graphStory', g = p.grid;
  const w = { x0: g.x[0], x1: g.x[1], y0: g.y[0], y1: g.y[1], xs: g.xs || 1, ys: g.ys || 1 };
  const add = (z, say) => { if (sameLine(z, l) || out.some(o => sameLine(o, z)) || gridPts(z, w, p.domain).length < 2) return; out.push(Object.assign({}, z, { say })); };
  if (!story) {
    if (m.n !== 0n) add({ m: qneg(m), b }, 'lost the sign of the [[slope]]. ' + (qsign(m) < 0 ? 'A negative slope goes down as you move right' : 'A positive slope goes up as you move right') + ': ' + upDown(m) + ' ' + n(rr(m).rise) + ', right ' + n(rr(m).run));
    if (m.n !== 0n && !qeq(qabs(m), ONE)) add({ m: qdiv(ONE, m), b }, 'swapped the [[rise]] and the [[run]]. A slope of ' + sl(m) + ' is ' + upDown(m) + ' ' + n(rr(m).rise) + ' and right ' + n(rr(m).run));
    if (b.n !== 0n) add({ m, b: qneg(qmul(m, b)) }, 'started on the x-axis, at ' + pairT(b, ZERO) + '. The [[yint]] is on the y-axis: start at ' + pairT(ZERO, b));
    if (isInt(m) && b.n !== 0n) add({ m: b, b: m }, 'traded the slope and the y-intercept. In y = mx + b, the [[slope]] is the [[coefX]] and b is the number added');
    if (b.n !== 0n) add({ m, b: qneg(b) }, 'started at ' + pairT(ZERO, qneg(b)) + '. The [[yint]] is ' + n(b) + ', sign and all');
  } else {
    const S = b, r = qabs(m), ys = Q(g.ys), dn = qsign(m) < 0, X = p.sto.x, Y = p.sto.y, it = p.sto.noun;
    add({ m: qneg(m), b: S }, dn ? 'made the line go up. ' + cap(it) + ' goes down every ' + one(X) + ': an amount that goes down has a negative slope' : 'made the line go down. ' + cap(it) + ' grows every ' + one(X) + ', so the slope is positive');
    if (dn) add({ m: r, b: ZERO }, 'started at (0, 0) and went up. At 0 ' + X + ', ' + it + ' is ' + qty(S, Y) + ', and it goes down every ' + one(X) + ': start at ' + pairT(ZERO, S) + ' and go down');
    else add({ m, b: ZERO }, 'left off the start. At 0 ' + X + ', ' + it + ' is ' + qty(S, Y) + ': start at ' + pairT(ZERO, S));
    if (!qeq(ys, r)) add({ m: dn ? qneg(ys) : ys, b: S }, 'moved ' + (dn ? 'down' : 'up') + ' one grid line every ' + one(X) + '. Read the scales first: each grid line is ' + qty(ys, Y) + ', and the rate is ' + qty(r, Y) + ' every ' + one(X));
    if (!qeq(ys, ONE)) add({ m: qmul(m, ys), b: S }, 'moved ' + (dn ? 'down ' : 'up ') + n(r) + ' squares every ' + one(X) + ', not ' + qty(r, Y) + '. Read the scales first: each square up is ' + qty(ys, Y));
    add({ m: dn ? qneg(S) : S, b: r }, 'exchanged the start and the rate. The rate is the [[slope]], and the start is the [[yint]]: start at ' + pairT(ZERO, S));
    if (!qeq(ys, ONE)) add({ m: qmul(m, ys), b: qmul(S, ys) }, 'counted squares as units. Read the scales first: each square up is ' + qty(ys, Y));
    add({ m, b: qadd(S, ys) }, 'started one grid line too high, at ' + pairT(ZERO, qadd(S, ys)) + '. Read the scales first: the start is ' + qty(S, Y) + ', at ' + pairT(ZERO, S));
    add({ m, b: qsub(S, ys) }, 'started one grid line too low, at ' + pairT(ZERO, qsub(S, ys)) + '. Read the scales first: the start is ' + qty(S, Y) + ', at ' + pairT(ZERO, S));
  }
  return out;
}
/* the key's move from its start to its next grid point to the right: the rise and run of the slope (Q8, whose first move lands
   on the grid), or for a story the move to the first grid intersection on the line, in the story's units (ruling 9) */
function lgMove(p) {
  const l = p.l, story = p.fam === 'graphStory';
  if (!story) { const { rise, run } = rr(l.m); return { to: [run, qadd(l.b, qsign(l.m) < 0 ? qneg(rise) : rise)], up: rise, right: run }; }
  const P = (p.gp || []).filter(z => qsign(z[0]) > 0).sort((u, v) => qnum(u[0]) - qnum(v[0]))[0];
  return { to: P, up: qabs(qsub(P[1], l.b)), right: P[0] };
}
function lgLine(p, which, a, ctx) {
  const got = studentLine(a), l = p.l, story = p.fam === 'graphStory', P = ptsOf(a);
  if (which === 'points') return 'Your three points are not on one straight line. Two points make a line; the third is the check. Start at the [[yint]], ' + pairT(ZERO, l.b) + '.';
  /* every point on one up-and-down line (two on the y-axis): that line has no slope, so it is said as it is (ruling 14) */
  if (P.length >= 2 && P.every(z => qeq(z[0], P[0][0]))) return 'Your points are on one up-and-down line' + (P[0][0].n === 0n ? ', the y-axis' : ', where x is ' + n(P[0][0])) + '. A line with a [[slope]] goes across as well: start at ' + pairT(ZERO, l.b) + ', then move right and ' + upDown(l.m) + '.';
  if (got) { const hit = lgWrongs(p).filter(z => sameLine(z, got)); if (hit.length) return joinSays(hit); }
  if (which === 'start') return 'Your line does not pass through ' + pairT(ZERO, l.b) + '. ' + (story ? 'The start is the [[yint]]: at 0 ' + p.sto.x + ' the amount is ' + n(l.b) + '.' : 'Start at the [[yint]], b = ' + n(l.b) + ', on the y-axis.');
  if (which === 'slope') { const mv = lgMove(p);
    return 'Your line starts at ' + pairT(ZERO, l.b) + ', but its [[slope]] is not ' + (story ? n(l.m) : sl(l.m)) + '. From ' + pairT(ZERO, l.b) + ', go ' + upDown(l.m) + ' ' + (story ? qty(mv.up, p.sto.y) + ' and right ' + qty(mv.right, p.sto.x) : n(mv.up) + ' and right ' + n(mv.right)) + ', to ' + pairT(mv.to[0], mv.to[1]) + '.'; }
  /* a point past the graph's end: only a falling story has one, where its amount reaches 0, which the student works out; a growing
     one runs over the whole grid (the review's ruling 44: no line names an end the question does not give) */
  if (which === 'domain') return story && qsign(l.m) < 0 ? 'Your line is right, but a point is past where ' + p.sto.noun + ' reaches 0, at ' + qty(Q(p.domain[1]), p.sto.x) + '. Place both points from 0 to ' + qty(Q(p.domain[1]), p.sto.x) + '.'
    : 'Your line is right, but a point is off the grid. Place both points on the grid.';
  return '';
}
/* the help for a line to graph: start at the y-intercept, move with the slope, a third point as the check */
function lgHelpPt(p, ctx) {
  /* a point to move to: one rise-and-run step from the start (Q8), or for a story the first grid point after 0 that part (a)'s
     table does not hold while part (a) is not right yet */
  const l = p.l, pts = p.gp || [];
  if (p.fam !== 'graphStory') { const { rise, run } = rr(l.m), P = [run, qadd(l.b, qsign(l.m) < 0 ? qneg(rise) : rise)]; return P; }
  const held = !!(ctx && ctx.prevOk === false), tab = (p.prm && p.prm.xs) || [];
  const c = pts.filter(P => qnum(P[0]) > 0 && (!held || tab.indexOf(qnum(P[0])) < 0));
  return c[0] || pts[pts.length - 1];
}
/* a story grid's scale in words (the review's ruling 29): a square's value, and where the numbers sit on every second line, what
   they count by — "Each square up the side is 1 inch; the numbers, on every second line, count by 2." */
function scaleWords(p) { const g = p.grid, ys = Q(g.ys), yn = g.yn || 1, Y = p.sto.y;
  return yn > 1 ? 'Each square up the side is ' + qty(ys, Y) + '; the numbers, on every ' + (yn === 2 ? 'second' : yn === 5 ? 'fifth' : yn + 'th') + ' line, count by ' + n(qmul(ys, Q(yn))) + '.'
    : 'Each square up the side is ' + qty(ys, Y) + ', and the numbers count by ' + n(ys) + '.'; }
function lgSolution(p, ctx) {
  /* the check point is never one of part (a)'s x-values (the review's ruling 32: Hint 3 gave (a)'s table away) */
  const l = p.l, story = p.fam === 'graphStory', P = lgHelpPt(p, ctx), pts = p.gp || [], tab = (story && p.prm && p.prm.xs) || [];
  const Pc = pts.filter(z => !qeq(z[0], ZERO) && !qeq(z[0], P[0]) && tab.indexOf(qnum(z[0])) < 0).pop(), out = [];
  /* a story's grid: read the scales first (the unit's own order: "Read the scales first … The rate is the slope, and the start is
     the y-intercept"); then the lesson's method, 10.05: start at the y-intercept, move with the slope, a third point the check */
  if (story) out.push({ say: 'Read the scales first. ' + scaleWords(p) + ' Each square across is 1 ' + one(p.sto.x) + '.', why: 'a point is placed by its coordinates, not by counting squares.' });
  out.push({ say: 'Start at the [[yint]]: ' + (story ? 'the start, ' + qty(l.b, p.sto.y) + ' at 0 ' + p.sto.x : 'b is ' + n(l.b)) + ', so place ' + pairT(ZERO, l.b) + '.', why: 'the y-intercept is the value of y when x is 0.' });
  out.push({ say: 'Move with the slope to ' + pairT(P[0], P[1]) + ' and place it.', why: story ? 'the rate is the slope: ' + qty(qabs(l.m), p.sto.y) + ' ' + (qsign(l.m) < 0 ? 'less' : 'more') + ' every ' + one(p.sto.x) + '.' : 'a slope of ' + sl(l.m) + ' is ' + upDown(l.m) + ' ' + n(rr(l.m).rise) + ' and right ' + n(rr(l.m).run) + '.' });
  if (Pc) out.push({ say: 'Check with a third point: ' + (story ? n(l.b) + (qsign(l.m) < 0 ? ' − ' : ' + ') + n(Pc[0]) + '(' + n(qabs(l.m)) + ')' : mulT(l.m, Pc[0]) + plusB(l.b)) + ' = ' + n(Pc[1]) + ', so ' + pairT(Pc[0], Pc[1]) + ' is on the line too.' });
  if (story) { const xe = Q(p.domain[1]), ye = yAt(l, xe);
    out.push({ say: 'The line is drawn from ' + pairT(ZERO, l.b) + ' to ' + pairT(xe, ye) + (ye.n === 0n ? ', where ' + p.sto.noun + ' reaches 0' : ', the edge of the grid') + '. Time does not stop between the ' + p.sto.x + ', so it is a line, not a row of dots.' }); }
  else out.push({ say: 'The line is drawn through ' + pairT(ZERO, l.b) + ' and ' + pairT(P[0], P[1]) + ', across the grid.' });
  return out;
}
function lgRungs(p, ctx) {
  const sol = lgSolution(p, ctx), story = p.fam === 'graphStory';
  return { notice: story ? 'The rate is the slope, and the start is the y-intercept. Start at the start on the y-axis, then move with the rate. Read the scales first.' : 'Start at the y-intercept, then move with the slope. A third point is the check.', first: sol[0], steps: sol };
}
function lgWalk(p, ctx) {
  const l = p.l, story = p.fam === 'graphStory', P = lgHelpPt(p, ctx);
  if (story) { const yn = p.grid.yn || 1, ysq = Q(p.grid.ys), wrongQ = yn > 1 ? qmul(ysq, Q(yn)) : qeq(ysq, ONE) ? Q(2) : ONE;
    const out = [choice('Read the scales first. What does one square up the side stand for?', [ch(qty(ysq, p.sto.y), 1), ch(qty(wrongQ, p.sto.y), 0, scaleWords(p))]),
    choice('Where does the graph start?', [ch('At ' + pairT(ZERO, l.b) + ', the start', 1), ch('At (0, 0)', 0, 'At 0 ' + p.sto.x + ' the amount is ' + n(l.b) + ', not 0.')]),
    numS('At ' + qty(P[0], p.sto.x) + ', what is the amount?', P[1], 'Start at ' + n(l.b) + ', then ' + (qsign(l.m) < 0 ? 'take away ' : 'add ') + n(P[0]) + ' times ' + n(qabs(l.m)) + '.'),
    choice('Is the graph a row of dots or a line?', [ch('A line: time does not stop between the ' + p.sto.x, 1), ch('Dots: one for each ' + one(p.sto.x), 0, 'The amount changes all the time, not only on the ' + p.sto.x + '. Draw a line.')])];
    return out; }
  const { rise, run } = rr(l.m);
  return [numS('What is b, the [[yint]]?', l.b, 'In y = mx + b, b is the number added, sign and all.'),
    choice('Where do you place the first point?', [ch(pairT(ZERO, l.b) + ', on the y-axis', 1), ch(pairT(l.b, ZERO) + ', on the x-axis', 0, onLine(l, l.b, ZERO) ? 'The point ' + pairT(l.b, ZERO) + ' is on the line, but it is where the line crosses the x-axis. The start is where it crosses the y-axis.' : 'The y-intercept is on the y-axis: x is 0 there.')].filter((o, i) => i === 0 || l.b.n !== 0n).concat(l.b.n === 0n ? [ch('(1, 0)', 0, 'b is 0, so the line passes through the origin, (0, 0).')] : [])),
    choice('The slope is ' + sl(l.m) + '. How do you move from ' + pairT(ZERO, l.b) + '?', [ch(cap(upDown(l.m)) + ' ' + n(rise) + ', right ' + n(run), 1),
      ch(cap(upDown(qneg(l.m))) + ' ' + n(rise) + ', right ' + n(run), 0, qsign(l.m) < 0 ? 'A negative slope goes down as you move right.' : 'A positive slope goes up as you move right.')].concat(qeq(rise, run) ? [] : [ch(cap(upDown(l.m)) + ' ' + n(run) + ', right ' + n(rise), 0, 'The rise is the top of the slope, ' + n(rise) + ', and the run is the bottom, ' + n(run) + '.')])),
    numS('Where do you land? What is the y of the point at x = ' + n(P[0]) + '?', P[1], 'Start at ' + n(l.b) + ' and go ' + upDown(l.m) + ' ' + n(rise) + '.')];
}
/* a line's key in words (the kit draws it: Kit.LG.keyHtml); the unit's own words, the same as the kit's contract writes them */
function lgKeyWords(p) {
  const l = p.l, gp = p.gp || [];
  if (p.domain) { const a = [Q(p.domain[0]), yAt(l, p.domain[0])], z = [Q(p.domain[1]), yAt(l, p.domain[1])]; return 'The segment from ' + pairT(a[0], a[1]) + ' to ' + pairT(z[0], z[1]); }
  const P0 = gp.find(P => P[0].n === 0n), P1 = gp.find(P => P[0].n > 0n) || gp.find(P => P[0].n < 0n);
  return 'The line through ' + pairT(P0[0], P0[1]) + ' and ' + pairT(P1[0], P1[1]);
}
function lgKeyText(p) {
  const gp = p.gp || [];
  if (p.domain) { const a = gp.find(P => qeq(P[0], Q(p.domain[0]))), z = gp.find(P => qeq(P[0], Q(p.domain[1]))); if (a && z) return 'lgraph:' + kstr(a[0]) + ',' + kstr(a[1]) + '|' + kstr(z[0]) + ',' + kstr(z[1]); }
  const P0 = gp[0], P1 = gp[gp.length - 1];
  return 'lgraph:' + kstr(P0[0]) + ',' + kstr(P0[1]) + '|' + kstr(P1[0]) + ',' + kstr(P1[1]);
}

/* ------------------------------------------------------------------ the rest of the unit interface */
function solution(p, ctx) { return p.kind === 'lgraph' ? lgSolution(p, ctx) : F[p.fam].sol(p, ctx); }
function walk(p, ctx) { return (p.kind === 'lgraph' ? lgWalk(p, ctx) : F[p.fam].walk(p, ctx)).filter(Boolean); }   /* a step with a 0 is skipped (ruling 37) */
function walkMC(x) { return stepsMC(x); }

/* ------------------------------------------------------------------ the clean rule: no modelled mistake, printed number or other part's
   answer may equal an answer, so a wrong method is never marked right; every choice is different */
function printedOf(it) { const t = String(it.stem || '').replace(/<[^>]+>/g, ' ').replace(/−/g, '-'), out = (t.match(/-?\d+(?:\.\d+)?/g) || []).map(qdec);
  const f = it.fig; if (f && f.kind === 'table') f.rows.forEach(r => r.vals.forEach(v => { if (v) out.push(v); }));
  return out; }
function clean(it) {
  if (!it || it.bad) return false;
  if (it.type === 'mc') { if (new Set(it.opts).size !== it.opts.length) return false;
    /* Q12: no option but the key may be true (ruling 2): the slope read as a proportional rate is true only when b is 0, as the
       y-intercept only when b is the slope's size, turned over only when the size is 1 */
    if (it.fam === 'slopeMeaning') { const r = qabs(it.l.m), b = it.l.b, truth = { key: true, prop: b.n === 0n, yint: qeq(b, r), turn: qeq(r, ONE) };
      if (it.ids.filter(id => truth[id]).length !== 1) return false; }
    if (it.fam === 'graphProp') { const ok = it.graphs.filter(g => g.ok); if (ok.length !== 1) return false;
      return it.graphs.every(g => g.ok ? (g.g === 'line' ? g.b.n === 0n : g.pts.every(P => onLine({ m: g.m, b: ZERO }, P[0], P[1]))) : g.wrong === 'lineNO' ? g.b.n !== 0n : g.wrong === 'cdots' ? g.b.n !== 0n && g.pts.every(P => onLine(g, P[0], P[1])) : true); }
    return true; }
  if (it.type === 'multi') { if (it.correct.length < 2 || it.correct.length > 3) return false; if (new Set(it.opts).size !== it.opts.length) return false;
    return it.options.every((o, i) => (it.correct.indexOf(i) >= 0) === (o.b.n === 0n)); }
  const parts = E.partsOf(it), printed = printedOf(it);
  for (const p of parts) {
    if (p.kind === 'mc') { if (new Set(p.opts).size !== p.opts.length) return false;
      /* exactly one option true, from the set's own numbers (ruling 2): Q6(b) the amount added or lost every unit by the slope's
         sign, the start only if it were the slope's size, the turned rate only for a size of 1; Q10 each meaning of the number */
      const m = p.l.m, b = p.l.b, truth = p.fam === 'fallB' ? { add: qsign(m) > 0, lose: qsign(m) < 0, start: qeq(qabs(m), b), turn: qeq(qabs(m), ONE) }
        : p.fam === 'mean' && p.which === 'm' ? { each: true, start: qeq(m, b), count: false, one: b.n === 0n } : p.fam === 'mean' ? { start: true, each: qeq(b, m), count: false, one: m.n === 0n } : null;
      if (truth && (p.ids.filter(id => truth[id]).length !== 1 || !truth[p.ids[p.correct]])) return false;
      continue; }
    if (p.kind === 'lgraph') { if ((p.gp || []).length < 2) return false; if (p.fam === 'graphStory' && lgWrongs(p).length < 3) return false; continue; }
    if (p.kind === 'num') {
      if (F[p.fam].models(p).some(m => qeq(m.v, p.ans))) return false;
      if (['slope2', 'slopeTab', 'fallA', 'tri', 'storySlope', 'storyStart'].indexOf(p.fam) >= 0 && printed.some(q => qeq(q, p.ans))) return false;
    } else if (p.kind === 'start') {
      if (F.start0.models(p).some(m => qeq(m.v, p.l.b))) return false;
      if (p.l.b.n !== 0n && printed.some(q => qeq(q, p.l.b))) return false;
    } else if (p.kind === 'tab') {
      if (F.fillTab.models(p).some(m => m.vs.every((v, k) => qeq(v, p.ans[k])))) return false;
    } else if (p.kind === 'eq') {
      if (F[p.fam].models(p).some(z => sameLine(z, p.l))) return false;
    }
  }
  if (it.type === 'parts' && parts[0].fam === 'storySlope' && qeq(parts[0].ans, parts[1].ans)) return false;
  return true;
}
E.setClean(clean);

/* ------------------------------------------------------------------ keys, and the wrong answers of a typed part for a paper that is
   all multiple choice (the kit's ui.js mcOf; Croix, 14 Nov 2026): each what one of the part's own mistakes gives, in its order, as
   the key shows it; never the answer, never twice. Fewer than three are filled with values near the answer. */
const SLOPEFAM = ['slope2', 'slopeTab'];
function numKey(p, v) { const h = SLOPEFAM.indexOf(p.fam) >= 0 ? fHtml(v) : nHtml(v); return M(h) + (p.unitAfter ? ' ' + p.unitAfter : ''); }
function keyHtml(p) {
  if (p.kind === 'num') return numKey(p, p.ans);
  if (p.kind === 'start') return startKey(p.l.b, p.l.b.n === 0n);
  if (p.kind === 'tab') return p.ans.map(v => M(nHtml(v))).join(', ');
  if (p.kind === 'eq') return eqKey(p, p.l);
  if (p.kind === 'lgraph') return lgKeyWords(p);
  return '';
}
const startKey = (v, yes) => M(vi('y') + ' = ' + nHtml(v)) + ' when ' + M(vi('x') + ' = 0') + '; ' + (yes ? 'proportional' : 'not proportional');
const eqKey = (p, l) => M(lineH(l, { y: p.y, x: p.x, mode: p.fam === 'storyEq' ? 'dec' : 'frac' }));
function choices(p) {
  const out = [], seen = [keyHtml(p)];
  const push = h => { if (seen.indexOf(h) >= 0) return; seen.push(h); out.push(h); };
  /* a line to graph: its named wrong lines, drawn across the window as the key's choices are (the review's ruling 20: a wrong line
     carries no domain, so no choice stops where the key does) */
  if (p.kind === 'lgraph') return lgWrongs(p).map(z => ({ m: fstr(z.m), b: fstr(z.b) }));
  if (p.kind === 'num') {
    F[p.fam].models(p).forEach(m => { if (!qeq(m.v, p.ans) && (places(m.v) >= 0 || SLOPEFAM.indexOf(p.fam) >= 0 || p.fam === 'tri')) push(numKey(p, m.v)); });
    [1, -1, 2, -2, 3].forEach(d => { if (out.length < 3) push(numKey(p, qadd(p.ans, Q(d)))); });
    /* the key never stands out as the one short option (the review's ruling 30): when the three named mistakes are all longer to
       say than the key ("−2", "1/2", "6" for 2), the last becomes a value one away, as short as the key */
    const said = h => { const m = /aria-label="([^"]*)"/.exec(h); return (m ? m[1] : String(h).replace(/<[^>]+>/g, '')).length; }, kl = said(keyHtml(p));
    if (out.length >= 3 && out.slice(0, 3).every(h => said(h) > kl)) for (const d of [1, -1, 2, -2, 3]) { const h = numKey(p, qadd(p.ans, Q(d))); if (seen.indexOf(h) < 0 && said(h) <= kl) { seen.push(h); out[2] = h; break; } }
  } else if (p.kind === 'start') {
    /* the four options split two and two on proportional (ruling 22): the key; its y with the other answer, second; a named wrong
       y with the key's answer; another wrong y with the other answer. Neither word is given away by its count */
    const b = p.l.b, yes = b.n === 0n, ys = [];
    F.start0.models(p).forEach(m => { if (!qeq(m.v, b) && !ys.some(v => qeq(v, m.v))) ys.push(m.v); });
    [1, -1, 2, -2, 3].forEach(d => { const v = qadd(b, Q(d)); if (!ys.some(u => qeq(u, v))) ys.push(v); });
    const flip = startKey(b, !yes); out.push(startKey(ys[0], yes), flip, startKey(ys[1], !yes));
  } else if (p.kind === 'tab') {
    F.fillTab.models(p).forEach(m => push(m.vs.map(v => M(nHtml(v))).join(', ')));
    [1, -1, 2].forEach(d => { if (out.length < 3) push(p.ans.map((v, k) => M(nHtml(k ? qadd(v, Q(d)) : v))).join(', ')); });
  } else if (p.kind === 'eq') {
    F[p.fam].models(p).forEach(z => push(eqKey(p, z)));
    [1, -1, 2, -2].forEach(d => { if (out.length < 3) push(eqKey(p, { m: p.l.m, b: qadd(p.l.b, Q(d)) })); });
  }
  return out;
}

const api = { F, MC, choices, keyHtml, feedback, numFeedback, startFeedback, tabFeedback, eqFeedback, mcFeedback, selectFeedback, mcSolution, solution, clean, joinSays,
  arith, qty, SELWHY, scaleWords, lgWrongs, lgLine, lgHelpPt, lgMove, upDown, lgRungs, lgSolution, lgWalk, lgKeyWords, lgKeyText, studentLine, sameLine, slopeEx, slopeChain, sl, numKey, startKey, eqKey, one };
const walkApi = { steps: walk, stepsMC: walkMC, stepsLG: lgWalk, readNum: E.readNum };
/* the help's words and pictures (help.js): Hints 1–3, the walkthrough and the coach's lines, to the help standard */
const HELP = node ? require('./help.js') : root.Help;
if (HELP) HELP(api, walkApi);
if (node) module.exports = Object.assign({}, api, { Walk: walkApi }); else { root.Coach = api; root.Walk = walkApi; }
})(this);
