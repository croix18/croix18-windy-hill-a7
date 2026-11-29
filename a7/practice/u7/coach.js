/* A7 Unit 7 practice: the coach. For every kind of question: the mistakes students make (each with the exact value it gives and
   the words that finish "That is what you get if you …"), the rule (Hint 1), the worked solution (Hint 3, every line worked here
   from the question's own numbers), the step-by-step walk (Hint 2's "Step by step with me"), the marking of a typed answer, the
   reasons for every wrong choice, the words for a graph to draw (the kit's lgraph), follow-through (ruling 19: a part (b) done
   right from the student's own wrong part (a) earns its point on Like the real test), and the wrong answers of a typed part for the
   all-multiple-choice paper.
   The named mistakes are the unit's (the lesson outlines' and the B1G-M's): the ratio taken in the wrong order (x ÷ y); a given y
   read as the constant; a constant difference taken for a constant ratio (added, not multiplied); the constant read as a start;
   the scale misread (squares counted); not every pair tested; rising taken for proportional; the origin taken as missing because
   it is not marked; every straight line taken as proportional; the letters swapped; the constant written alone; multiplied when
   solving, not divided. The unit's words: "y ÷ x is the same for every pair"; "a straight line through the origin"; "nothing added
   at the start"; "the constant of proportionality is the amount of y for every 1 unit of x"; "read the scales first"; "per";
   "solve for", "isolate" (ruling 60); "On the same axes, the greater positive constant gives the steeper line". Never "slope" or
   "y-intercept" (the unit's standing decision 1). [[term]] marks a vocabulary word, made tappable by help.js. Multiplication is
   a dot or parentheses, never ×. Registers the clean rule. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports;
const E = node ? require('./engine.js') : root.Practice;
const KIT = node ? require('../kit/core.js') : root.Kit;
const FG = node ? require('./fig.js') : root.Fig;
const { Q, qadd, qsub, qmul, qdiv, qneg, qabs, qeq, qlt, qnum, qsign, isInt, places, qv, qdec, kstr, numStr, fracS, money2, cash, d2, nHtml, fHtml, M, vi, pairH, pairT,
  yAt, lineThrough, gridPts, mulx, eqH, eqT, plural, qty, cap, ZERO, ONE } = E;
const n = numStr, LET = 'ABCDEF';
const dot = s => String(s).replace(/\s*×\s*/g, ' · ');
const ch = (label, ok, why) => ({ label, ok: !!ok, why: why || '' });
const choice = (ask, opts, extra) => Object.assign({ type: 'choice', ask, opts, then: null }, extra || {});
const numS = (ask, ans, hint, extra) => Object.assign({ type: 'num', ask, ans, hint, then: null }, extra || {});
const joinSays = ms => 'That is what you get if you ' + ms[0].say + '.';
const byValue = (ms, eq) => ms.filter((m, i) => ms.findIndex(z => eq(z, m)) === i);
const dedupV = ms => byValue(ms, (a, b) => qeq(a.v, b.v));
const par = q => qsign(q) < 0 ? '(' + n(q) + ')' : n(q);
/* a constant as the help writes it (the review's ruling 39, 29 Nov 2026): a decimal only when it ends within two places, otherwise a
   fraction in lowest terms (8.5, 2/7, 11/8 — never 1.375 or 0.5625) */
const fk = q => !isInt(qv(q)) && (places(qv(q)) < 0 || places(qv(q)) > 2);
const sl = q => fk(q) ? fracS(q) : n(q);
const nc = q => fk(q) ? '(' + fracS(q) + ')' : n(q);                         /* in a product or a quotient: (11/8)(6), 175 ÷ (25/16) */
/* a rate in words: "1.25 inches", "11/8 inches", "9/16 of a meter" (one1: the unit's singular) */
const rateW = (q, one1, many) => fk(q) && qlt(qabs(qv(q)), ONE) ? fracS(q) + ' of ' + art(one1) : sl(q) + ' ' + (qeq(qv(q), ONE) ? one1 : many);   /* art: a pound, an hour */
/* Q3's a and b, whole or halves (the review's ruling 32): exact, and on a grid line of an axis counting by st */
const q3 = v => qv(String(v)), onStep = (v, st) => { const r = v / st; return Math.abs(r - Math.round(r)) < 1e-9; };
const per = (k, y1, ys, x1) => rateW(k, y1, ys) + ' per ' + x1;   /* "3.5 pages per minute"; a fraction under 1 keeps the singular ("1/24 gallon per mile") */
const cents = q => (qsign(q) < 0 ? '−' : '') + E.d2(qabs(q));                    /* 1,080.00: money's numbers carry their commas (ruling 12) */

/* ------------------------------------------------------------------ one smaller step of arithmetic, signs first (never the answer) */
function posHint(t, a, b) {
  if (t === 'add') return dot(KIT.hint.add(a, b));
  if (t === 'sub') return dot(KIT.hint.sub(a, b));
  if (t === 'mul') {
    if (qeq(a, ONE) || qeq(b, ONE)) return 'Multiplying by 1 leaves a number as it is.';
    if (a.n === 0n || b.n === 0n) return 'Any number times 0 is 0.';
    /* a fraction multiplies as a fraction (ruling 28: never "one digit at a time" for 2/3): by the top, then divide by the bottom */
    const fq = fk(a) ? a : fk(b) ? b : null;
    if (fq) { const o = fq === a ? b : a; return 'Multiply by the top, then divide by the bottom: work out ' + n(o) + ' · ' + n(Q(fq.n)) + ', then divide by ' + n(Q(fq.d)) + '.'; }
    return dot(KIT.hint.mul(a, b)).replace(/^(\d[^:]*): work out /, 'To find $1, work out ');   /* no sentence starts with a numeral (ruling 12) */
  }
  if (a.n === 0n) return 'Zero divided by any other number is 0.';
  if (fk(b)) { const r = qdiv(ONE, b); return 'Dividing by ' + fracS(b) + ' is multiplying by ' + (isInt(r) ? n(r) + '.' : fracS(r) + ': work out ' + n(a) + ' · ' + n(Q(b.d)) + ', then divide by ' + n(Q(b.n)) + '.'); }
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
function calcText(t, x, y) { return t === 'mul' ? nc(x) + '(' + n(y) + ')' : n(x) + OPT[t] + (t === 'sub' || t === 'add' ? (qsign(y) < 0 ? '(' + n(y) + ')' : n(y)) : fk(y) ? nc(y) : par(y)); }
/* a step that asks one operation; none with a 0 in it (the review's ruling 37: "What is 2 − 0?" is skipped), so walks filter(Boolean) */
function numCalc(t, x, y, ask) { if (qv(x).n === 0n || qv(y).n === 0n) return null; return numS(ask || 'What is ' + M(calcText(t, x, y)) + '?', OPV[t](x, y), arith(t, x, y)); }
/* a quotient as a fraction step: "(13 − 7) ÷ (4 − 2) = 6 ÷ 2 = 3", every part true */
const diffT = (a, b) => n(a) + ' − ' + par(b);
function slopeChain(p1, p2, mode) {
  const dy = qsub(p2[1], p1[1]), dx = qsub(p2[0], p1[0]), m = qdiv(dy, dx);
  return '(' + diffT(p2[1], p1[1]) + ') ÷ (' + diffT(p2[0], p1[0]) + ') = ' + n(dy) + ' ÷ ' + par(dx) + ' = ' + (mode === 'dec' ? n(m) : sl(m));
}
/* the slope between two points, worked as a stacked fraction: (y2 − y1)/(x2 − x1) = dy/dx = m (the middle left out when dx is 1) */
function slopeEx(p1, p2, mode) {
  const dy = qsub(p2[1], p1[1]), dx = qsub(p2[0], p1[0]), m = qdiv(dy, dx), mh = mode === 'dec' ? nHtml(m) : fHtml(m);
  /* never an "=" between two equal writings (the review's ruling 38: "= 5/2 = 5/2") */
  const mid = qeq(dx, ONE) ? '' : fr0(nHtml(dy), nHtml(dx));
  return M(fr0(diffH(p2[1], p1[1]), diffH(p2[0], p1[0])) + (mid ? ' = ' + mid : '') + (mid === mh ? '' : ' = ' + mh));
}
const fr0 = (a, b) => E.fr(a, b);
const diffH = (a, b) => nHtml(a) + ' − ' + (qsign(qv(b)) < 0 ? '(' + nHtml(b) + ')' : nHtml(b));

/* singular units, for "per minute", "1 pound" */
const ONE_OF = { hours: 'hour', minutes: 'minute', days: 'day', weeks: 'week', seconds: 'second', pounds: 'pound', feet: 'foot', gallons: 'gallon', bags: 'bag', games: 'game',
  postcards: 'postcard', muffins: 'muffin', inches: 'inch', meters: 'meter', centimeters: 'centimeter', millimeters: 'millimeter', milliliters: 'milliliter', miles: 'mile',
  beats: 'beat', bottles: 'bottle', rolls: 'roll', envelopes: 'envelope', boxes: 'box', liters: 'liter', cups: 'cup', tons: 'ton', students: 'student', loaves: 'loaf',
  smoothies: 'smoothie', kilograms: 'kilogram', ounces: 'ounce', grams: 'gram', lawns: 'lawn', posters: 'poster', 'square feet': 'square foot', dollars: 'dollar', pages: 'page' };
const one = u => ONE_OF[u] || u;
const qtyU = (v, us) => n(v) + ' ' + (qeq(qv(v), ONE) ? one(us) : us);          /* 1 pound, 3 pounds */
const art = u => (/^(hour|ounce|inch|acre)/.test(u) ? 'an ' : 'a ') + u;        /* a pound, an hour */
const listAnd = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const divT = (y, x) => n(y) + ' ÷ ' + par(x);                                   /* 21 ÷ 6, 9 ÷ (−6) */
const divM = (y, x, q, money) => M((money ? cents(y) : n(y)) + ' ÷ ' + par(x) + ' = ' + (money ? cents(q) : n(q)));

/* ------------------------------------------------------------------ the families of typed answers */
const F = {};
/* Q1(a) — complete the table: the cost of 0 and of the two other amounts (three boxes, one point for all three) */
const blanksX = p => p.blanks.map(i => p.xs[i]);
F.costTab = {
  rule: p => 'The cost is the same amount per ' + p.sto.u + ', so it is proportional. Find the cost of 1 ' + p.sto.u + ', then multiply it by each number of ' + p.sto.us + '. Nothing is added at the start.',
  models: p => { const xg = p.xs[p.g], T = p.T, xb = blanksX(p), out = [];
    const inv = qdiv(xg, T); out.push({ vs: xb.map(x => qmul(inv, x)), say: 'divided the ' + p.sto.us + ' by the cost, ' + n(xg) + ' ÷ ' + cents(T) + '. The cost per ' + p.sto.u + ' is the cost divided by the ' + p.sto.us + ': ' + cents(T) + ' ÷ ' + n(xg) });
    out.push({ vs: xb.map(x => qmul(T, x)), say: 'took ' + money2(T) + ' as the cost of 1 ' + p.sto.u + '. ' + cap(money2(T)) + ' is the cost of ' + qtyU(xg, p.sto.us) + ': divide by ' + n(xg) + ' to find the cost of 1 ' + p.sto.u });
    const add = xb.map(x => qadd(T, qsub(x, xg))); if (add.every(v => qsign(v) >= 0)) out.push({ vs: add, say: 'added the change in ' + p.sto.us + ' to the cost, as if each ' + p.sto.u + ' cost $1.00. Multiply the cost of 1 ' + p.sto.u + ' by each number of ' + p.sto.us });
    out.push({ vs: xb.map((x, i) => x.n === 0n ? p.p : qmul(p.p, x)), say: 'wrote the cost of 1 ' + p.sto.u + ' for 0 ' + p.sto.us + '. Nothing is added at the start: 0 ' + p.sto.us + ' cost $0.00' });
    return out; },
  sol: p => { const xg = p.xs[p.g], T = p.T, xb = blanksX(p).filter(x => x.n !== 0n);
    return [{ say: 'Find the cost of 1 ' + p.sto.u + ': divide the cost by the ' + p.sto.us + '.', why: 'the [[constProp]] is the amount of y for every 1 unit of x.', ex: M(cents(T) + ' ÷ ' + n(xg) + ' = ' + cents(p.p)) },
      { say: 'For 0 ' + p.sto.us + ', the cost is $0.00.', why: 'nothing is added at the start, so a [[propRel|proportional relationship]] passes through the [[origin]].' },
      { say: 'Multiply the cost of 1 ' + p.sto.u + ' by each other number of ' + p.sto.us + '.', ex: xb.map(x => M(cents(p.p) + '(' + n(x) + ') = ' + cents(qmul(p.p, x)))).join(', ') },
      { say: 'Check with the pair in the table: ' + cents(p.p) + '(' + n(xg) + ') = ' + cents(T) + ', the cost it shows.' }]; },
  walk: p => { const xg = p.xs[p.g], T = p.T, xb = blanksX(p).filter(x => x.n !== 0n);
    return [numCalc('div', T, xg, 'Find the cost of 1 ' + p.sto.u + ' first. What is ' + M(cents(T) + ' ÷ ' + n(xg)) + '?'),
      choice('What do 0 ' + p.sto.us + ' cost?', [ch('$0.00: nothing is added at the start', 1), ch(money2(p.p) + ', the cost of 1 ' + p.sto.u, 0, 'That is the cost of 1 ' + p.sto.u + '. With 0 ' + p.sto.us + ', nothing is bought, so the cost is $0.00.')])]
      .concat(xb.filter(x => !qeq(x, ONE)).map(x => numCalc('mul', p.p, x, 'What do ' + qtyU(x, p.sto.us) + ' cost? What is ' + M(cents(p.p) + '(' + n(x) + ')') + '?'))); }
};
/* Q4 — the constant from a table (a story) */
F.constTab = {
  rule: p => 'The [[constProp]] is y ÷ x, the same for every pair. Divide each ' + one(p.sto.y) + ' count by its ' + p.sto.x + '. Its unit is ' + p.sto.rate + '.',
  models: p => { const x1 = p.xs[0], y1 = p.ys[0], out = [];
    out.push({ v: qdiv(x1, y1), say: 'divided the ' + p.sto.x + ' by the ' + p.sto.y + ', ' + divT(x1, y1) + '. That is ' + p.sto.x + ' per ' + one(p.sto.y) + '. The question asks for ' + p.sto.rate + ': divide the ' + p.sto.y + ' by the ' + p.sto.x, step: 0 });
    out.push({ v: y1, say: 'took the first pair’s ' + p.sto.y + ', ' + n(y1) + ', as the constant. That is for ' + qtyU(x1, p.sto.x) + ', not 1: divide by ' + n(x1), step: 0 });
    out.push({ v: qsub(y1, x1), say: 'subtracted, ' + n(y1) + ' − ' + n(x1) + '. The constant of proportionality is y ÷ x: divide', step: 0 });
    return dedupV(out); },
  sol: p => { const k = p.k, pr = p.xs.map((x, i) => divT(p.ys[i], x)).slice(1);
    return [{ say: 'Divide the first pair’s ' + p.sto.y + ' by its ' + p.sto.x + '.', why: 'the [[constProp]] is y ÷ x, the same for every pair.', ex: divM(p.ys[0], p.xs[0], k) },
      { say: 'So the constant of proportionality is ' + per(k, one(p.sto.y), p.sto.y, one(p.sto.x)) + '.', why: 'it is the amount of y for every 1 unit of x.' },
      { say: 'Check every other pair: ' + listAnd(pr.map(t => t + ' = ' + n(k))) + '.' }]; },
  walk: p => [numCalc('div', p.ys[0], p.xs[0], 'The constant is y ÷ x. What is ' + M(divT(p.ys[0], p.xs[0])) + '?'),
    numCalc('div', p.ys[3], p.xs[3], 'Check the last pair. What is ' + M(divT(p.ys[3], p.xs[3])) + '?'),
    choice('What is the constant’s unit?', [ch(cap(p.sto.rate), 1), ch(cap(p.sto.x) + ' per ' + one(p.sto.y), 0, 'That is turned over. The constant is the amount of y for every 1 unit of x: ' + p.sto.rate + '.')])]
};
/* Q5(a) — the constant from a graph with both axes scaled */
F.constGraph = {
  /* the axes' words: with dollars across (ruling 6) x is the cost and y the amount, and the constant is the amount one dollar buys */
  rule: p => 'Read the scales first: each square across is ' + q5x(p, p.w.xs) + ', and each square up is ' + q5y(p, p.w.ys) + '. The [[constProp]] is y ÷ x at a marked point.',
  models: p => { const [x1, y1] = p.P1, out = [], i = qdiv(x1, qv(p.w.xs)), j = qdiv(y1, qv(p.w.ys)), f = p.sto.flip;
    out.push({ v: qdiv(j, i), say: 'counted squares, ' + n(j) + ' up and ' + n(i) + ' across. Read the scales first: each square across is ' + q5x(p, p.w.xs) + ', and each square up is ' + q5y(p, p.w.ys), step: 0 });
    out.push({ v: qdiv(x1, y1), say: f ? 'divided the cost by the ' + p.sto.us + ', ' + divT(x1, y1) + '. The constant is y ÷ x: the ' + p.sto.us + ' one dollar buys, so divide the ' + p.sto.us + ' by the cost'
      : 'divided the ' + p.sto.us + ' by the cost, ' + divT(x1, y1) + '. The constant is the cost per ' + p.sto.u + ': divide the cost by the ' + p.sto.us, step: 2 });
    out.push({ v: y1, say: f ? 'read the ' + p.sto.us + ' at a marked point, ' + qtyU(y1, p.sto.us) + ', as the constant. That is what ' + cash(x1) + ' buys: divide by ' + n(x1)
      : 'read the cost at a marked point, ' + cash(y1) + ', as the constant. That is the cost of ' + qtyU(x1, p.sto.us) + ': divide by ' + n(x1), step: 2 });
    return dedupV(out); },
  sol: p => { const [x1, y1] = p.P1, [x2, y2] = p.P2, f = p.sto.flip;
    return [{ say: 'Read the scales first: each square across is ' + q5x(p, p.w.xs) + ', and each square up is ' + q5y(p, p.w.ys) + '.', why: 'a point is read by the numbers on the axes, not by counting squares.' },
      { say: 'Read a marked point, ' + pairT(x1, y1) + ': ' + (f ? cash(x1) + ' buys ' + qtyU(y1, p.sto.us) : qtyU(x1, p.sto.us) + ' cost ' + cash(y1)) + '.', why: 'each marked point is on a grid corner, so its numbers are read off the axes.' },
      { say: f ? 'Divide the ' + p.sto.us + ' by the cost.' : 'Divide the cost by the ' + p.sto.us + '.', why: 'the [[constProp]] is y ÷ x: ' + (f ? 'the ' + p.sto.us + ' one dollar buys.' : 'the cost of 1 ' + p.sto.u + '.'), ex: M(divT(y1, x1) + ' = ' + (f ? n(p.p) : E.m2(p.p))) },
      { say: 'Check with the other marked point: ' + divT(y2, x2) + ' = ' + (f ? n(p.p) : E.m2(p.p)) + '.' }]; },
  walk: p => [choice('Read the scales first. What does one square up stand for?', [ch(q5y(p, p.w.ys), 1), ch(p.sto.flip ? '1 ' + p.sto.u : '$1.00', 0, 'Count by the numbers on the axis: they go up ' + n(qv(p.w.ys)) + ' a square.')]),
    choice('What does one square across stand for?', [ch(q5x(p, p.w.xs), 1), ch(p.sto.flip ? '$1.00' : '1 ' + p.sto.u, 0, 'The numbers across go up ' + n(qv(p.w.xs)) + ' a square.')]),
    numCalc('div', p.P1[1], p.P1[0], 'At the marked point ' + pairT(p.P1[0], p.P1[1]) + ', what is ' + M(divT(p.P1[1], p.P1[0])) + '?')]
};
/* Q5's axes in words, either way round (ruling 6): a square of dollars, or of the amount */
const q5x = (p, v) => p.sto.flip ? cash(qv(v)) : qtyU(qv(v), p.sto.us), q5y = (p, v) => p.sto.flip ? qtyU(qv(v), p.sto.us) : cash(qv(v));
/* Q6 — a negative constant from a table, no context */
F.constNeg = {
  rule: p => 'The [[constProp]] is y ÷ x, the same for every pair. Keep the signs: a constant can be negative.',
  models: p => { const out = [], x1 = p.xs[0], y1 = p.ys[0];
    out.push({ v: qneg(p.k), say: 'lost the sign. In every pair one of x and y is negative, so y ÷ x is negative', step: 0 });
    if (!qeq(qabs(p.k), ONE)) out.push({ v: qdiv(ONE, p.k), say: 'divided x by y. The constant of proportionality is y ÷ x', step: 0 });
    out.push({ v: y1, say: 'took the first pair’s y, ' + n(y1) + ', as the constant. Divide it by its x, ' + n(x1), step: 0 });
    return dedupV(out); },
  sol: p => [{ say: 'Divide the first pair’s y by its x, sign and all.', why: 'the [[constProp]] is y ÷ x, the same for every pair.', ex: divM(p.ys[0], p.xs[0], p.k) },
    { say: 'So the constant of proportionality is ' + n(p.k) + '.', why: 'when x is positive, y is negative, so the constant is negative.' },
    { say: 'Check every other pair: ' + listAnd(p.xs.slice(1).map((x, i) => divT(p.ys[i + 1], x) + ' = ' + n(p.k))) + '.' }],
  walk: p => [numCalc('div', p.ys[0], p.xs[0], 'The constant is y ÷ x. What is ' + M(divT(p.ys[0], p.xs[0])) + '?'),
    choice('Is the constant positive or negative?', [ch('Negative: when x is positive, y is negative', 1), ch('Positive', 0, 'A positive y ÷ x needs x and y with the same sign. Here they have different signs.')]),
    numCalc('div', p.ys[3], p.xs[3], 'Check the last pair. What is ' + M(divT(p.ys[3], p.xs[3])) + '?')]
};
/* Q8(b) — the cost that does not fit, and what it should be (one box, a number; "none" is the answer that the cost is proportional) */
F.rowOffB = {
  rule: p => p.none ? 'Divide each cost by its ' + p.sto.x + '. When every pair gives the same value, the cost is proportional: no cost has to change, so write none.'
    : 'Divide each cost by its ' + p.sto.x + '. The pair that gives a different value is the one to change. Then multiply the other pairs’ constant by its ' + p.sto.x + '.',
  models: p => { if (p.none) return []; const out = [], xo = p.xs[p.o], co = p.cs[p.o];
    p.xs.forEach((x, j) => { if (j !== p.o) out.push({ v: qmul(p.p2, x), x, say: 'took ' + cents(co) + ' ÷ ' + n(xo) + ' = ' + cents(p.p2) + ' as the constant and changed the cost of ' + qtyU(x, p.sto.x) + '. Three pairs give ' + cents(p.p) + ': that is the constant, and the pair that does not give it is the one to change', step: 1 }); });
    out.push({ v: co, x: xo, say: 'kept the cost in the table, ' + money2(co) + '. That cost is the one that does not fit: find the cost of ' + qtyU(xo, p.sto.x) + ' at the other pairs’ constant', step: 2 });
    return dedupV(out); },
  /* each division its own mathematics, joined by commas, so the line wraps on a phone (the review's ruling 18) */
  sol: p => { const divs = p.xs.map((x, i) => M(cents(p.cs[i]) + ' ÷ ' + n(x) + ' = ' + cents(qdiv(p.cs[i], x)))).join(', ');
    if (p.none) return [{ say: 'Divide each cost by its ' + p.sto.x + '.', why: 'the cost is proportional only when cost ÷ ' + p.sto.x + ' is the same for every pair.', ex: divs },
      { say: 'Every pair gives ' + cents(p.p) + ', so the cost is proportional and no cost has to change: write none.' },
      { say: 'Check: ' + cents(p.p) + '(' + n(p.xs[3]) + ') = ' + cents(p.cs[3]) + ', the cost in the table, as for every other pair.' }];
    const xo = p.xs[p.o];
    return [{ say: 'Divide each cost by its ' + p.sto.x + '.', why: 'the cost is proportional only when cost ÷ ' + p.sto.x + ' is the same for every pair.', ex: divs },
      { say: 'Three pairs give ' + cents(p.p) + ', and ' + qtyU(xo, p.sto.x) + ' give ' + cents(p.p2) + '. The cost of ' + qtyU(xo, p.sto.x) + ' is the one that does not fit.' },
      { say: 'At ' + money2(p.p) + ' per ' + one(p.sto.x) + ', ' + qtyU(xo, p.sto.x) + ' should cost ' + cents(p.p) + '(' + n(xo) + ') = ' + cents(p.ans) + '.' },
      { say: 'Check: ' + cents(p.ans) + ' ÷ ' + n(xo) + ' = ' + cents(p.p) + ', the same as the other pairs.' }]; },
  walk: p => { if (p.none) return [numCalc('div', p.cs[0], p.xs[0], 'Divide a cost by its ' + p.sto.x + '. What is ' + M(cents(p.cs[0]) + ' ÷ ' + n(p.xs[0])) + '?'),
      numCalc('div', p.cs[3], p.xs[3], 'Now the last pair. What is ' + M(cents(p.cs[3]) + ' ÷ ' + n(p.xs[3])) + '?'),
      choice('Does every pair give the same value?', [ch('Yes: every pair gives ' + cents(p.p), 1), ch('No: one pair gives a different value', 0, 'Divide the other two pairs too: each gives ' + cents(p.p) + '.')]),
      choice('So what do you write?', [ch('none', 1), ch('The cost of ' + qtyU(p.xs[3], p.sto.x) + ', changed', 0, 'No cost has to change: every pair already gives ' + cents(p.p) + '.')])];
    const xo = p.xs[p.o], g = [0, 1, 2, 3].filter(i => i !== p.o)[0];
    return [numCalc('div', p.cs[g], p.xs[g], 'Divide a cost by its ' + p.sto.x + '. What is ' + M(cents(p.cs[g]) + ' ÷ ' + n(p.xs[g])) + '?'),
      numCalc('div', p.cs[p.o], xo, 'Now the pair with ' + qtyU(xo, p.sto.x) + '. What is ' + M(cents(p.cs[p.o]) + ' ÷ ' + n(xo)) + '?'),
      choice('Which cost does not fit?', [ch('The cost of ' + qtyU(xo, p.sto.x), 1), ch('The cost of ' + qtyU(p.xs[g], p.sto.x), 0, 'That pair gives ' + cents(p.p) + ', as two other pairs do. The pair that gives a different value is the one to change.')]),
      numCalc('mul', p.p, xo, 'At ' + money2(p.p) + ' per ' + one(p.sto.x) + ', what should ' + qtyU(xo, p.sto.x) + ' cost? What is ' + M(cents(p.p) + '(' + n(xo) + ')') + '?')]; }
};
/* Q13 — complete the table from y = px: two y's, then the last x by solving */
F.tabEq = {
  rule: p => 'Substitute each ' + p.x + ' into ' + E.eqT(p.k, p.y, p.x) + ' to find ' + p.y + '. For the last pair you know ' + p.y + ': solve for ' + p.x + '.',
  models: p => { const [x1, x2, x3] = p.xs, y3 = p.ys[2], k = p.k, out = [];
    out.push({ vs: [p.ys[0], p.ys[1], qmul(y3, k)], say: 'multiplied for the last pair too. There you know ' + p.y + ', so solve ' + n(y3) + ' = ' + n(k) + p.x + ' for ' + p.x + ': divide both sides by ' + n(k) });
    out.push({ vs: [qdiv(x1, k), qdiv(x2, k), x3], say: 'divided by ' + n(k) + ' for the first two. There you know ' + p.x + ': multiply it by ' + n(k) + ' to find ' + p.y });
    if (qlt(k, y3)) out.push({ vs: [qadd(x1, k), qadd(x2, k), qsub(y3, k)], say: 'added ' + n(k) + ' instead of multiplying. In ' + E.eqT(k, p.y, p.x) + ', ' + p.y + ' is ' + n(k) + ' times ' + p.x });
    return out; },
  sol: p => { const [x1, x2, x3] = p.xs, [y1, y2, y3] = p.ys, k = p.k;
    return [{ say: 'Substitute ' + p.x + ' = ' + n(x1) + ' into the equation.', why: 'the equation gives ' + p.y + ' for any ' + p.x + ': multiply the ' + p.x + ' by ' + n(k) + '.', ex: M(n(k) + '(' + n(x1) + ') = ' + n(y1)) },
      { say: 'Substitute ' + p.x + ' = ' + n(x2) + '.', ex: M(n(k) + '(' + n(x2) + ') = ' + n(y2)) },
      { say: 'For the last pair you know ' + p.y + ' = ' + n(y3) + '. Solve ' + n(y3) + ' = ' + n(k) + p.x + ' for ' + p.x + ': divide both sides by ' + n(k) + '.', why: 'dividing both sides by the same number keeps them equal and [[isolate|isolates]] ' + p.x + '.', ex: M(vi(p.x) + ' = ' + n(y3) + ' ÷ ' + n(k)) + ' = ' + M(n(x3)) },
      { say: 'Check: ' + n(k) + '(' + n(x3) + ') = ' + n(y3) + '.' }]; },
  walk: p => { const [x1, x2] = p.xs, y3 = p.ys[2], k = p.k;
    return [numCalc('mul', k, x1, 'When ' + p.x + ' is ' + n(x1) + ', what is ' + M(n(k) + '(' + n(x1) + ')') + '?'), numCalc('mul', k, x2, 'When ' + p.x + ' is ' + n(x2) + ', what is ' + M(n(k) + '(' + n(x2) + ')') + '?'),
      choice('For the last pair you know ' + p.y + ' = ' + n(y3) + '. How do you find ' + p.x + '?', [ch('Divide ' + n(y3) + ' by ' + n(k), 1), ch('Multiply ' + n(y3) + ' by ' + n(k), 0, 'Multiplying by ' + n(k) + ' finds ' + p.y + ' from ' + p.x + '. Here you know ' + p.y + ', so undo it: divide.')]),
      numCalc('div', y3, k, 'What is ' + M(n(y3) + ' ÷ ' + n(k)) + '?')]; }
};
/* Q14(a) — each one's constant, a table against a graph (two boxes, one point for both) */
F.twoK = {
  rule: p => 'Find each constant in the same units, ' + p.sto.rate + '. For ' + p.sto.A + ', divide a distance by its hours. For ' + p.sto.B + ', read the scales first, then divide at a marked point.',
  models: p => { const out = [], sy = p.prm.sy;
    out.push({ vs: [p.kB, p.kA], say: 'put the two constants in each other’s boxes. ' + p.sto.A + ' is the table, and ' + p.sto.B + ' is the graph' });
    out.push({ vs: [qdiv(p.xs[0], p.ysA[0]), p.kB], say: 'divided the hours by the miles for ' + p.sto.A + '. The constant is ' + p.sto.rate + ': divide the miles by the hours' });
    out.push({ vs: [p.kA, p.P[2][1]], say: 'read ' + p.sto.B + '’s point at 3 hours, ' + n(p.P[2][1]) + ' miles, as its constant. That is for 3 hours: divide by 3' });
    if (sy !== 1) out.push({ vs: [p.kA, qdiv(p.kB, Q(sy))], say: 'counted squares on ' + p.sto.B + '’s graph. Read the scales first: each square up is ' + qtyU(Q(sy), 'miles') });
    return out; },
  sol: p => [{ say: 'Find each constant in the same units: ' + p.sto.rate + '.', why: 'to compare, make both say y for every 1 unit of x.' },
    { say: p.sto.A + ': divide each distance by its hours.', why: 'the constant is y ÷ x, the same for every pair of the table.', ex: p.xs.map((x, i) => M(divT(p.ysA[i], x) + ' = ' + n(p.kA))).join(', ') },
    { say: p.sto.B + ': read the scales first, each square up is ' + qtyU(Q(p.prm.sy), 'miles') + '. The graph passes through ' + pairT(p.P[0][0], p.P[0][1]) + ': ' + n(p.kB) + ' miles in 1 hour.' },
    { say: 'Check ' + p.sto.B + ' with another marked point: ' + divT(p.P[1][1], p.P[1][0]) + ' = ' + n(p.kB) + '.' }],
  walk: p => [numCalc('div', p.ysA[0], p.xs[0], p.sto.A + ': divide a distance by its hours. What is ' + M(divT(p.ysA[0], p.xs[0])) + '?'),
    choice(p.sto.B + ': read the scales first. What does one square up stand for?', [ch(qtyU(Q(p.prm.sy), 'miles'), 1), ch('1 mile', 0, 'The numbers up the side go up ' + n(Q(p.prm.sy)) + ' a square.')]),
    numS(p.sto.B + ': how many miles does it travel in 1 hour?', p.kB, 'Read the marked point at 1 hour.')]
};
/* Q14(b) — after t hours, how much farther the faster one has gone (follows from the student's own (a), ruling 19) */
F.farther = {
  rule: p => 'The faster one has the greater constant. Find how far each one goes in ' + p.t + ' hours, then subtract.',
  models: p => { const out = [], kf = p.fastA ? p.kA : p.kB, ks = p.fastA ? p.kB : p.kA, gap = qabs(qsub(p.kA, p.kB));
    out.push({ v: gap, say: 'found the difference for 1 hour, ' + n(gap) + ' miles. After ' + p.t + ' hours the difference is ' + p.t + ' times as much', step: 2 });
    out.push({ v: qmul(kf, Q(p.t)), say: 'found how far the faster ' + p.sto.one + ' goes in ' + p.t + ' hours. The question asks how many more miles: subtract the slower one’s distance', step: 2 });
    out.push({ v: qmul(ks, Q(p.t)), say: 'found how far the slower ' + p.sto.one + ' goes in ' + p.t + ' hours. The question asks how many more miles the faster one goes: subtract', step: 2 });
    out.push({ v: qmul(qadd(p.kA, p.kB), Q(p.t)), say: 'added the two distances. How many more means subtract', step: 2 });
    return dedupV(out); },
  follow: (p, a) => { if (!Array.isArray(a) || a.length < 2) return null; const r1 = E.readAns(a[0]), r2 = E.readAns(a[1]);
    if (!r1.ok || !r2.ok || r1.shape === 'expr' || r2.shape === 'expr' || qeq(r1.q, r2.q)) return null;
    if (qeq(r1.q, p.kA) && qeq(r2.q, p.kB)) return null;
    return { want: qmul(qabs(qsub(r1.q, r2.q)), Q(p.t)), yours: n(r1.q) + ' and ' + n(r2.q) }; },
  sol: (p, ctx) => { const kf = p.fastA ? p.kA : p.kB, ks = p.fastA ? p.kB : p.kA, F0 = p.fastA ? p.sto.A : p.sto.B, S0 = p.fastA ? p.sto.B : p.sto.A, held = !!(ctx && ctx.prevOk === false);
    const out = [{ say: (held ? 'Use the two constants from part (a). ' : '') + 'The faster ' + p.sto.one + ' has the greater constant: ' + F0 + (held ? '.' : ', ' + n(kf) + ' ' + p.sto.rate + ' against ' + n(ks) + '.'), why: 'the greater constant is more miles for every 1 hour.' }];
    if (held) return out.concat([{ say: 'Multiply each constant by ' + p.t + ', then subtract the smaller distance from the larger.' }]);
    return out.concat([{ say: 'In ' + p.t + ' hours, ' + F0 + ' goes ' + n(kf) + '(' + p.t + ') = ' + n(qmul(kf, Q(p.t))) + ' miles and ' + S0 + ' goes ' + n(ks) + '(' + p.t + ') = ' + n(qmul(ks, Q(p.t))) + ' miles.' },
      { say: 'Subtract: ' + n(qmul(kf, Q(p.t))) + ' − ' + n(qmul(ks, Q(p.t))) + ' = ' + n(p.ans) + ' miles.' },
      { say: 'Check: the difference is ' + qtyU(qsub(kf, ks), 'miles') + ' each hour, and ' + n(qsub(kf, ks)) + '(' + p.t + ') = ' + n(p.ans) + '.' }]); },
  walk: (p, ctx) => { const kf = p.fastA ? p.kA : p.kB, ks = p.fastA ? p.kB : p.kA, held = !!(ctx && ctx.prevOk === false);
    if (held) return [choice('Which ' + p.sto.one + ' is faster?', [ch('The one with the greater constant', 1), ch('The one with the smaller constant', 0, 'On the same axes, the greater positive constant gives the steeper line: more miles every hour.')])];
    return [choice('Which ' + p.sto.one + ' is faster?', [ch(p.fastA ? p.sto.A : p.sto.B, 1), ch(p.fastA ? p.sto.B : p.sto.A, 0, 'Its constant, ' + n(ks) + ' ' + p.sto.rate + ', is the smaller one: it goes fewer miles every hour.')]),
      numCalc('mul', kf, Q(p.t), 'How far does the faster one go in ' + p.t + ' hours? What is ' + M(n(kf) + '(' + p.t + ')') + '?'),
      numCalc('mul', ks, Q(p.t), 'How far does the slower one go? What is ' + M(n(ks) + '(' + p.t + ')') + '?'),
      numCalc('sub', qmul(kf, Q(p.t)), qmul(ks, Q(p.t)))]; }
};
/* Q15 — past the edge of the grid: the constant from a marked point, then solve the equation */
F.pastGrid = {
  rule: p => 'Find the [[constProp]] from a marked point: y ÷ x. For values beyond the grid, use the equation: solve it for the ' + p.sto.xu + '.',
  models: p => { const out = [];
    out.push({ v: qmul(p.yT, p.k), say: 'multiplied ' + n(p.yT) + ' by the constant. You know the ' + p.sto.yu + ', so solve ' + n(p.yT) + ' = ' + kx(p.k) + ' for x: divide both sides by ' + sl(p.k), step: 3 });
    out.push({ v: Q(p.w.x1), say: 'stopped at the edge of the grid, ' + qtyU(Q(p.w.x1), p.sto.xu) + '. The line goes on past the grid: for values beyond the grid, use the equation', step: 2 });
    out.push({ v: qdiv(p.yT, p.P1[1]), say: 'divided ' + n(p.yT) + ' by ' + n(p.P1[1]) + ' and stopped. That says how many times ' + n(p.P1[1]) + ' ' + p.sto.yu + ' fit in ' + n(p.yT) + ' ' + p.sto.yu + ': multiply by ' + n(p.P1[0]) + ', the ' + p.sto.xu + ' for each ' + n(p.P1[1]), step: 3 });
    return dedupV(out); },
  sol: p => { const [x1, y1] = p.P1;
    return [{ say: 'Read a marked point: ' + pairT(x1, y1) + '.', why: 'its ' + p.sto.yu + ' divided by its ' + p.sto.xu + ' is the constant.' },
      { say: 'Find the constant of proportionality.', ex: M(divT(y1, x1) + ' = ' + sl(p.k)) },
      { say: 'Write the equation: y = ' + kx(p.k) + '.', why: 'the equation of a proportional relationship is y = px, with p the [[constProp]].' },
      { say: 'For values beyond the grid, use the equation. Solve ' + n(p.yT) + ' = ' + kx(p.k) + ' for x: divide both sides by ' + sl(p.k) + '.', why: 'dividing both sides by the same number [[isolate|isolates]] x.', ex: M(vi('x') + ' = ' + n(p.yT) + ' ÷ ' + nc(p.k)) + ' = ' + M(n(p.xT)) },   /* two spans, so a phone wraps (ruling 18: 219 px in a 213 px box at 360) */
      { say: 'Check: ' + nc(p.k) + '(' + n(p.xT) + ') = ' + n(p.yT) + '.' }]; },
  walk: p => [numCalc('div', p.P1[1], p.P1[0], 'Find the constant from the marked point ' + pairT(p.P1[0], p.P1[1]) + '. What is ' + M(divT(p.P1[1], p.P1[0])) + '?'),
    choice('The grid ends before ' + n(p.yT) + ' ' + p.sto.yu + '. How do you find the ' + p.sto.xu + '?', [ch('Solve ' + n(p.yT) + ' = ' + kx(p.k) + ': divide ' + n(p.yT) + ' by ' + sl(p.k), 1), ch('Multiply ' + n(p.yT) + ' by ' + sl(p.k), 0, 'Multiplying by the constant finds y from x. Here you know y, so divide.')]),
    numCalc('div', p.yT, p.k, 'What is ' + M(n(p.yT) + ' ÷ ' + nc(p.k)) + '?')]
};
/* ---------- the equations (Q10, Q11, Q12): one box, y = ▢ in the question's letters; read by engine.readLine. Right is the same
   constant with nothing added, in the question's letters: 8.5n, (17/2)n, 17n/2 and 8.5(n) alike; y = 0.4x and y = (2/5)x alike */
const kH = (k, frac) => frac || fk(k) ? fracS(k) : n(k);
const kx = (k, x) => E.coefT(k, x || 'x', fk(k) ? 'frac' : 'dec');             /* 1.25x, (20/3)x, (25/16)x: a fraction in parentheses (ruling 39) */
const eqMods = p => { const k = p.k, out = [], Y = p.y, X = p.x;
  if (!qeq(qabs(k), ONE)) out.push({ m: qdiv(ONE, k), b: ZERO, say: 'divided ' + X + ' by ' + Y + '. The constant is ' + Y + ' ÷ ' + X + ': the amount of ' + Y + ' for every 1 unit of ' + X });
  if (!qeq(k, ONE)) out.push({ m: ONE, b: k, say: 'added the constant instead of multiplying. Nothing is added at the start: ' + Y + ' is the constant times ' + X });
  return out; };
const yT = (p, v) => p.sto && p.sto.money ? cents(v) : n(v);                     /* a y as the table prints it: 10.30, or 7.5 */
/* money in a sentence or an equation (the review's ruling 40, 29 Nov 2026: "when e is 292.5"): cents always two places, whole dollars
   whole ($180, 7.40, e = 15.50h) */
const isMoney = p => !!(p.sto && p.sto.money);
const mq = (p, v) => isMoney(p) ? E.m2(v) : n(v);
const eqM = (p, k, y, x) => isMoney(p) && !fk(k) ? y + ' = ' + E.coefT(k, x, 'money') : E.eqT(k, y, x, fk(k));
F.eqTab = {
  rule: p => 'Find the [[constProp]]: ' + p.y + ' ÷ ' + p.x + ' is the same for every pair. Then write ' + p.y + ' = p' + p.x + ' with that constant.',
  models: p => eqMods(p).concat([{ m: p.ys[0], b: ZERO, say: 'took the first pair’s ' + p.y + ', ' + yT(p, p.ys[0]) + ', as the constant. That is for ' + p.x + ' = ' + n(p.xs[0]) + ': divide by ' + n(p.xs[0]) }]),
  sol: p => [{ say: 'Divide each ' + p.y + ' by its ' + p.x + '.', why: 'the [[constProp]] is the same for every pair.', ex: p.xs.map((x, i) => M(yT(p, p.ys[i]) + ' ÷ ' + par(x) + ' = ' + mq(p, p.k))).join(', ') },
    { say: 'Write the equation with the constant: ' + eqM(p, p.k, p.y, p.x) + '.', why: 'the equation of a [[propRel|proportional relationship]] is y = px, with nothing added.' },
    { say: 'Check a pair: ' + mq(p, p.k) + '(' + n(p.xs[2]) + ') = ' + yT(p, p.ys[2]) + '.' }],
  walk: p => [numCalc('div', p.ys[0], p.xs[0], 'The constant is ' + p.y + ' ÷ ' + p.x + '. What is ' + M(yT(p, p.ys[0]) + ' ÷ ' + par(p.xs[0])) + '?'),
    choice('Which equation has that constant, with nothing added?', [ch(eqM(p, p.k, p.y, p.x), 1), ch(p.y + ' = ' + p.x + ' + ' + mq(p, p.k), 0, 'That adds the constant. In a proportional relationship, ' + p.y + ' is the constant times ' + p.x + '.'), ch(eqM(p, p.k, p.x, p.y), 0, 'That gives ' + p.x + ', not ' + p.y + '. The question asks for ' + p.y + ' in terms of ' + p.x + '.')])]
};
F.eqGraph = {
  rule: p => 'Read a marked point. Its y ÷ x is the [[constProp]], p. Write y = px.',
  models: p => eqMods(p).concat([{ m: p.P1[1], b: ZERO, say: 'took the point’s y, ' + n(p.P1[1]) + ', as the constant. That is for x = ' + n(p.P1[0]) + ': divide by ' + n(p.P1[0]) },
    { m: p.P1[0], b: ZERO, say: 'took the point’s x, ' + n(p.P1[0]) + ', as the constant. The constant is y ÷ x: ' + divT(p.P1[1], p.P1[0]) }]),
  sol: p => [{ say: 'Read a marked point: ' + pairT(p.P1[0], p.P1[1]) + '.', why: 'every point of the line is a pair of the relationship.' },
    { say: 'Divide its y by its x.', why: 'the [[constProp]] is y ÷ x.', ex: M(divT(p.P1[1], p.P1[0]) + ' = ' + fHtml(p.k) + (places(p.k) > 0 && places(p.k) <= 2 && fracS(p.k) !== n(p.k) ? ' = ' + n(p.k) : '')) },   /* the division with its result, 9 ÷ 8 = 9/8 (the review's ruling 53) */
    { say: 'Write the equation: ' + E.eqT(p.k, 'y', 'x', true) + (places(p.k) > 0 && places(p.k) <= 2 ? ', or y = ' + n(p.k) + 'x' : '') + '.', why: 'the equation of a proportional relationship is y = px, with nothing added.' },
    p.P2 ? { say: 'Check with the other marked point: ' + kMul(p.k, p.P2[0]) + ' = ' + n(p.P2[1]) + '.' } : { say: 'Check: ' + kMul(p.k, p.P1[0]) + ' = ' + n(p.P1[1]) + ', and the line passes through the origin.' }],
  walk: p => [numCalc('div', p.P1[1], p.P1[0], 'At the marked point ' + pairT(p.P1[0], p.P1[1]) + ', what is ' + M(divT(p.P1[1], p.P1[0])) + '?'),
    choice('Which equation fits the graph?', [ch(E.eqT(p.k, 'y', 'x', true), 1), ch(E.eqT(qdiv(ONE, p.k), 'y', 'x', true), 0, 'That divides x by y. The constant is y ÷ x.'), ch('y = x + ' + kH(p.k), 0, 'That adds the constant. The line passes through the origin: nothing is added.')])]
};
const kMul = (k, x) => nc(k) + '(' + n(x) + ')';
F.eqStory = {
  rule: p => 'Find the [[constProp]]: divide ' + mq(p, p.T) + ' by ' + p.n + '. Then write ' + p.y + ' = p' + p.x + ' with the question’s letters.',
  models: p => eqMods(p).concat([{ m: p.T, b: ZERO, say: 'used the total, ' + (p.sto.money ? money2(p.T) : n(p.T)) + ', as the constant. That is for ' + p.n + ' ' + p.sto.xw + 's: divide by ' + p.n }]),
  sol: p => [{ say: 'Find the constant: divide ' + mq(p, p.T) + ' by ' + p.n + '.', why: 'the [[constProp]] is the amount of ' + p.y + ' for every 1 unit of ' + p.x + '.', ex: M(mq(p, p.T) + ' ÷ ' + p.n + ' = ' + mq(p, p.k)) },
    { say: 'Write the equation with the question’s letters: ' + eqM(p, p.k, p.y, p.x) + '.', why: 'the equation of a proportional relationship is y = px, with nothing added.' },
    { say: 'Check: ' + mq(p, p.k) + '(' + p.n + ') = ' + mq(p, p.T) + '.' }],
  walk: p => [numCalc('div', p.T, Q(p.n), 'The constant is the amount for every 1 ' + p.sto.xw + '. What is ' + M(mq(p, p.T) + ' ÷ ' + p.n) + '?'),
    choice('Which letter goes alone on the left?', [ch(p.y + ', the amount the question asks for', 1), ch(p.x, 0, 'The question asks for ' + p.y + ' after ' + p.x + ': ' + p.y + ' = p' + p.x + '.')])]
};
/* Q12(b): solve part (a)'s equation for the other letter; y and x here are (b)'s own (h = (1/20)e: y 'h', x 'e'); k0 is (a)'s */
F.eqSolve = {
  rule: p => 'Solve ' + eqM(p, p.k0, p.x, p.y) + ' for ' + p.y + ': [[isolate]] ' + p.y + ' by dividing both sides by ' + mq(p, p.k0) + '.',
  models: p => [{ m: p.k0, b: ZERO, say: 'multiplied by ' + mq(p, p.k0) + ' instead of dividing. To isolate ' + p.y + ' in ' + eqM(p, p.k0, p.x, p.y) + ', divide both sides by ' + mq(p, p.k0) },
    { m: ONE, b: qneg(p.k0), say: 'subtracted ' + mq(p, p.k0) + '. ' + eqM(p, p.k0, p.x, p.y) + ' multiplies ' + p.y + ' by ' + mq(p, p.k0) + ': undo it by dividing both sides by ' + mq(p, p.k0) },
    { m: ONE, b: p.k0, say: 'added ' + mq(p, p.k0) + '. ' + eqM(p, p.k0, p.x, p.y) + ' multiplies ' + p.y + ' by ' + mq(p, p.k0) + ': undo it by dividing both sides by ' + mq(p, p.k0) }],
  follow: (p, prev) => { const r = E.readLine(prev, { y: p.x, x: p.y });
    if (!r.ok || !r.letter || r.b.n !== 0n || r.m.n === 0n || qeq(r.m, p.k0) || (r.dep && r.dep !== p.x)) return null;
    return { want: { m: qdiv(ONE, r.m), b: ZERO }, yours: E.eqT(r.m, p.x, p.y) }; },
  sol: (p, ctx) => { const held = !!(ctx && ctx.prevOk === false), k0 = p.k0;
    if (held) return [{ say: 'Start from your equation in part (a), solved for ' + p.x + '.', why: 'part (b) asks for the same relationship, solved for ' + p.y + '.' },
      { say: 'Divide both sides by the constant to [[isolate]] ' + p.y + '.', why: 'dividing both sides by the same number keeps them equal.' }];
    /* a constant that is not whole ends at the paper's first form, h = e ÷ 15.5, with no 1 ÷ 15.5 to work (the Unit 7 review's
       ruling 14: 2/31 asked in 48.5% of sets); a whole one keeps the lessons' h = (1/60)m */
    return [{ say: 'Start from part (a): ' + eqM(p, k0, p.x, p.y) + '.' },
      { say: 'Divide both sides by ' + mq(p, k0) + ' to [[isolate]] ' + p.y + '.', why: 'dividing both sides by the same number keeps them equal.', ex: M(vi(p.y) + ' = ' + vi(p.x) + ' ÷ ' + mq(p, k0)) }]
      .concat(isInt(k0) ? [{ say: 'Write it with its constant: ' + E.eqT(p.k, p.y, p.x, places(p.k) < 0 || places(p.k) > 2) + (places(p.k) >= 0 && places(p.k) <= 2 ? ', or ' + p.y + ' = (1/' + n(k0) + ')' + p.x : '') + '.', why: 'dividing by a number is the same as multiplying by 1 over that number.' }] : [])
      .concat([{ say: 'Check: when ' + p.x + ' is ' + mq(p, p.T) + ', ' + mq(p, p.T) + ' ÷ ' + mq(p, k0) + ' = ' + p.n + ', the ' + p.y + ' in the story.' }]); },
  walk: (p, ctx) => { const held = !!(ctx && ctx.prevOk === false);
    /* the first step asks the same whether part (a) is right or not yet (the kit orders a step's options by its question, so the page and
       the check agree), and never shows part (a)'s equation before it is right */
    return [choice('How do you [[isolate]] ' + p.y + ' in your part (a) equation?', [ch('Divide both sides by the constant', 1), ch('Multiply both sides by the constant', 0, p.y + ' is multiplied by the constant. Undo multiplying by dividing.'), ch('Subtract the constant from both sides', 0, 'The constant multiplies ' + p.y + '; nothing is added. Undo multiplying by dividing.')])]
      .concat(held ? [] : !isInt(p.k0) ? [numCalc('div', p.T, p.k0, 'Check your equation with the story: when ' + p.x + ' is ' + mq(p, p.T) + ', what is ' + p.y + '? What is ' + M(mq(p, p.T) + ' ÷ ' + mq(p, p.k0)) + '?')] : places(p.k) >= 0 && places(p.k) <= 2 ? [numCalc('div', ONE, p.k0, 'Dividing by ' + n(p.k0) + ' is multiplying by 1 ÷ ' + n(p.k0) + '. What is ' + M('1 ÷ ' + n(p.k0)) + '?')]
        : [choice('Dividing by ' + n(p.k0) + ' is the same as multiplying by what?', [ch(fracS(p.k), 1), ch(n(p.k0), 0, 'Multiplying by ' + n(p.k0) + ' undoes dividing, not multiplying. Dividing by ' + n(p.k0) + ' is multiplying by 1 over ' + n(p.k0) + '.')])]); }
};

/* ------------------------------------------------------------------ the choice questions */
const graphName = k => 'Graph ' + LET[k], lineName = k => 'Line ' + LET[k];
/* a point a line of Q2 passes through on its grid, past the origin */
function g4Point(x, g) { const w = x.fig.w; for (let t = 1; t <= w.x1; t++) { const y = qadd(qmul(g.m, Q(t)), g.b); if (isInt(qdiv(y, qv(w.ys))) && qnum(y) <= w.y1) return [Q(t), y]; } return null; }
const MC = {
  /* Q2 — which graph shows y = kx? (y-axis scaled) */
  graph4: {
    say: (x, k) => { const g = x.graphs[k], s = x.sto, L = graphName(k), P = g4Point(x, g);
      if (g.ok) return L + ' passes through the [[origin]]' + (P ? ' and ' + pairT(P[0], P[1]) + ': ' + kMul(x.k, P[0]) + ' = ' + n(P[1]) : '') + '.';
      if (g.id === 'swap') return L + ' has the letters swapped: its line is ' + E.eqT(g.m, s.y, s.x, fk(g.m)) + ', so ' + s.x + ' is ' + sl(x.k) + ' times ' + s.y + '.';
      if (g.id === 'scale') return L + ' ignores the scale: it goes up ' + sl(x.k) + ' squares for every 1 of ' + s.x + ', but each square up is ' + n(qv(x.fig.w.ys)) + '. Its line is ' + E.eqT(g.m, s.y, s.x, fk(g.m)) + '.';
      if (g.id === 'add') return L + ' adds ' + sl(x.k) + ' at the start: it starts at (0, ' + sl(x.k) + ') and goes up ' + sl(x.k) + ' for every 1 of ' + s.x + '. Nothing is added at the start, so the graph passes through the [[origin]].';
      return L + ' reads ' + sl(x.k) + ' as a start: it starts at (0, ' + sl(x.k) + ') and goes up 1 for every 1 of ' + s.x + '. Nothing is added at the start.'; },
    why: (x, k) => MC.graph4.say(x, k),
    rule: x => 'Read the scales first: each square up is ' + n(qv(x.fig.w.ys)) + '. Then find a point of ' + E.eqT(x.k, x.sto.y, x.sto.x, fk(x.k)) + ' and look for the graph through it and the origin.',
    sol: x => { const P = g4Point(x, x.graphs[x.correct]);
      return [{ say: 'Read the scales first: each square up is ' + n(qv(x.fig.w.ys)) + ', and each square across is 1.', why: 'a point is read by the numbers on the axes, not by counting squares.' },
        { say: 'Find a point: when ' + x.sto.x + ' is ' + n(P[0]) + ', ' + x.sto.y + ' = ' + kMul(x.k, P[0]) + ' = ' + n(P[1]) + '.', why: 'a point of the graph is a pair that makes the equation true.' }]
        .concat(x.graphs.map((g, k) => ({ say: MC.graph4.say(x, k) }))).concat([{ say: 'So the answer is ' + graphName(x.correct) + '.' }]); },
    walk: x => { const P = g4Point(x, x.graphs[x.correct]);
      return [choice('Read the scales first. What does one square up stand for?', [ch(n(qv(x.fig.w.ys)), 1), ch('1', 0, 'Read the numbers up the side: they go up ' + n(qv(x.fig.w.ys)) + ' a square.')]),
        numCalc('mul', x.k, P[0], 'When ' + x.sto.x + ' is ' + n(P[0]) + ', what is ' + x.sto.y + '? What is ' + M(kMul(x.k, P[0])) + '?'),
        choice('Which graph passes through the origin and ' + pairT(P[0], P[1]) + '?', x.opts.map((o, k) => ch(o, k === x.correct, k === x.correct ? '' : MC.graph4.say(x, k))), { keep: true })]; }
  },
  /* Q3 — which line goes a every b? (four lines through the origin on one grid) */
  lines4: {
    /* a point is named only where it is a grid corner of the window (the Unit 7 review's ruling 27: "through (20, 9)" on a grid that
       ends at 10 seconds); past it, the rate is worked instead ("9 meters every 20 seconds: 0.45 meters each second") */
    say: (x, k) => { const z = x.lines[k], s = x.sto, L = lineName(k), w = x.fig.w, a = x.a, b = x.b, A = q3(a), B = q3(b), N = v => numStr(q3(v));
      const on = (px, py) => px >= 0 && py >= 0 && px <= w.x1 + 1e-9 && py <= w.y1 + 1e-9 && onStep(px, w.xs) && onStep(py, w.ys);
      const u = (v, units) => qeq(qv(v), ONE) ? one(units) : units, each = (d, t) => rateW(qdiv(q3(d), q3(t)), one(s.yu), s.yu) + ' each ' + one(s.xu);
      if (z.ok) return L + ' passes through ' + pairT(B, A) + ': ' + N(a) + ' ' + s.yu + ' in ' + N(b) + ' ' + s.xu + '.';
      if (z.id === 'per1') return L + ' travels ' + N(a) + ' ' + u(A, s.yu) + ' every 1 ' + one(s.xu) + (on(1, a) ? ': it passes through ' + pairT(ONE, A) : ', not every ' + N(b) + ' ' + s.xu) + '.';
      if (z.id === 'rev') return L + ' turns the ratio around: it travels ' + N(b) + ' ' + u(B, s.yu) + ' every ' + N(a) + ' ' + s.xu + (on(a, b) ? ', through ' + pairT(A, B) : ': ' + each(b, a)) + '.';
      if (z.id === 'tsc') return L + ' counts ' + b + ' squares across for ' + b + ' ' + s.xu + ', but each square across is ' + w.xs + ' ' + s.xu + ': it travels ' + a + ' ' + s.yu + ' every ' + (b * w.xs) + ' ' + s.xu + (on(b * w.xs, a) ? ', through ' + pairT(Q(b * w.xs), Q(a)) : ', ' + each(a, b * w.xs)) + '.';
      if (z.id === 'dsc') return L + ' counts ' + a + ' squares up for ' + a + ' ' + s.yu + ', but each square up is ' + w.ys + ' ' + s.yu + ': it travels ' + (a * w.ys) + ' ' + s.yu + ' every ' + b + ' ' + s.xu + (on(b, a * w.ys) ? ', through ' + pairT(Q(b), Q(a * w.ys)) : ', ' + each(a * w.ys, b)) + '.';
      const dd = qabs(qsub(A, B)); return L + ' travels ' + numStr(dd) + ' ' + u(dd, s.yu) + ' every 1 ' + one(s.xu) + ': ' + N(Math.max(a, b)) + ' − ' + N(Math.min(a, b)) + ', subtracted, not divided.'; },
    why: (x, k) => MC.lines4.say(x, k),
    rule: x => 'Read the scales first. A rate of ' + numStr(q3(x.a)) + ' ' + x.sto.yu + ' every ' + numStr(q3(x.b)) + ' ' + x.sto.xu + ' is the point ' + pairT(q3(x.b), q3(x.a)) + ': time across, distance up. Find the line through it.',
    sol: x => [{ say: 'A rate of ' + numStr(q3(x.a)) + ' ' + x.sto.yu + ' every ' + numStr(q3(x.b)) + ' ' + x.sto.xu + ' is the point ' + pairT(q3(x.b), q3(x.a)) + '.', why: 'the time is across and the distance is up, so the pair is (time, distance).' }]
      .concat(x.lines.map((z, k) => ({ say: MC.lines4.say(x, k) }))).concat([{ say: 'So the answer is ' + lineName(x.correct) + '.' }]),
    /* the walkthrough names only points on the grid too (ruling 27): a wrong point that is off it is not offered */
    walk: x => { const w = x.fig.w, A = q3(x.a), B = q3(x.b), N = v => numStr(q3(v)), on = (px, py) => px >= 0 && py >= 0 && px <= w.x1 + 1e-9 && py <= w.y1 + 1e-9;
      const wr = [on(x.a, x.b) ? ch(pairT(A, B), 0, 'That puts the distance across. The time is across, so the pair is (' + N(x.b) + ', ' + N(x.a) + ').') : null,
        on(1, x.a) ? ch(pairT(ONE, A), 0, 'That is ' + N(x.a) + ' ' + x.sto.yu + ' in 1 ' + one(x.sto.xu) + ', not in ' + N(x.b) + ' ' + x.sto.xu + '.') : null,
        on(x.b, x.b) && x.a !== x.b ? ch(pairT(B, B), 0, 'That is ' + N(x.b) + ' ' + x.sto.yu + ' in ' + N(x.b) + ' ' + x.sto.xu + '. The distance is ' + N(x.a) + ': the pair is (' + N(x.b) + ', ' + N(x.a) + ').') : null].filter(Boolean).slice(0, 2);
      /* the scales: squares across for b, or squares up for a, on an axis that does not count by 1 */
      const sq = (v, st) => qdiv(q3(v), q3(st)), sqs = (v, st) => numStr(sq(v, st)) + (qeq(sq(v, st), ONE) ? ' square.' : ' squares.');
      return [choice('Which point shows ' + N(x.a) + ' ' + x.sto.yu + ' every ' + N(x.b) + ' ' + x.sto.xu + '?', [ch(pairT(B, A), 1)].concat(wr)),
        w.xs !== 1 ? choice('Read the scales first. How many squares across is ' + N(x.b) + ' ' + x.sto.xu + '?', [ch(numStr(sq(x.b, w.xs)), 1), ch(N(x.b), 0, 'Each square across is ' + N(w.xs) + ' ' + (w.xs === 1 ? one(x.sto.xu) : x.sto.xu) + ': ' + N(x.b) + ' ÷ ' + N(w.xs) + ' = ' + sqs(x.b, w.xs))])
          : w.ys !== 1 ? choice('Read the scales first. How many squares up is ' + N(x.a) + ' ' + x.sto.yu + '?', [ch(numStr(sq(x.a, w.ys)), 1), ch(N(x.a), 0, 'Each square up is ' + N(w.ys) + ' ' + x.sto.yu + ': ' + N(x.a) + ' ÷ ' + N(w.ys) + ' = ' + sqs(x.a, w.ys))]) : null,
        choice('Which line passes through ' + pairT(B, A) + '?', x.opts.map((o, k) => ch(o, k === x.correct, k === x.correct ? '' : MC.lines4.say(x, k))), { keep: true })]; }
  },
  /* Q5(b) — what the constant tells you */
  constMean: {
    why: (x, k) => { const id = x.ids[k], s = x.sto, f = s.flip, unitW = f ? s.us + ' per dollar' : 'dollars per ' + s.u;
      if (id === 'start') return 'That reads the constant as a start. The line passes through the origin: ' + (f ? '$0 buys 0 ' + s.us : '0 ' + s.us + ' cost $0') + '.';
      if (id === 'rev' && !f) return 'That turns it around: each dollar buys ' + rateW(qdiv(ONE, x.p), s.u, s.us) + '. The constant is the cost per ' + s.u + ': dollars per ' + s.u + '.';
      /* the price is what the marked points make it (3 pounds for $10: the review's ruling 41), named only when it is whole cents */
      if (id === 'each' && f) return 'That turns it around: ' + (places(s.price) >= 0 && places(s.price) <= 2 ? 'each ' + s.u + ' costs ' + cash(s.price) : 'the cost of each ' + s.u + ' is x ÷ y, dollars per ' + s.u) + '. The constant is y ÷ x, ' + unitW + ': the ' + s.us + ' one dollar buys.';
      /* the marked point read from the other axis (ruling 34): the same point, named by its y */
      if (id === 'read2') return f ? 'That is the cost of ' + qtyU(x.P1[1], s.us) + ', ' + cash(x.P1[0]) + '. The constant is what $1.00 buys.' : 'That is what ' + cash(x.P1[1]) + ' buys, ' + qtyU(x.P1[0], s.us) + '. The constant is the cost of 1 ' + s.u + '.';
      return f ? 'That is what ' + cash(x.P1[0]) + ' buys, ' + qtyU(x.P1[1], s.us) + '. The constant is what $1.00 buys.' : 'That is the cost of ' + qtyU(x.P1[0], s.us) + ', ' + cash(x.P1[1]) + '. The constant is the cost of 1 ' + s.u + '.'; },
    rule: x => 'The [[constProp]] is the amount of y for every 1 unit of x: here, ' + (x.sto.flip ? 'the ' + x.sto.us + ' that $1.00 buys.' : 'the cost of 1 ' + x.sto.u + '.'),
    sol: x => [{ say: 'Read the axes: y is ' + (x.sto.flip ? 'the ' + x.sto.us + ' and x is the cost in dollars' : 'the cost in dollars and x is the ' + x.sto.us) + '.', why: 'the constant is y ÷ x, so its unit is the y-unit per x-unit: ' + (x.sto.flip ? x.sto.us + ' per dollar.' : 'dollars per ' + x.sto.u + '.') },
      { say: 'Here it is ' + (x.sto.flip ? n(x.p) + ' ' + x.sto.us + ' per dollar' : E.m2(x.p) + ' dollars per ' + x.sto.u) + ': ' + x.opts[x.correct].charAt(0).toLowerCase() + x.opts[x.correct].slice(1) + '.' },
      { say: 'So the answer is ' + LET[x.correct] + '.' }],
    walk: x => [choice('What is the constant’s unit?', x.sto.flip ? [ch(cap(x.sto.us) + ' per dollar', 1), ch('Dollars per ' + x.sto.u, 0, 'That is turned around. The constant is the ' + x.sto.us + ' (y) divided by the cost (x).')]
        : [ch('Dollars per ' + x.sto.u, 1), ch(cap(x.sto.us) + ' per dollar', 0, 'That is turned around. The constant is the cost (y) divided by the ' + x.sto.us + ' (x).')]),
      choice('So what does it tell you?', x.opts.map((o, k) => ch(o, k === x.correct, k === x.correct ? '' : MC.constMean.why(x, k))), { keep: true })]
  },
  /* Q8(a) — is the cost proportional? */
  rowOffA: {
    why: (x, k) => { const id = x.ids[k], s = x.sto, xo = x.xs[x.o];
      /* a proportional table: Yes is right, and the student is told so (the review's ruling 44) */
      if (id === 'rise') return x.prop ? 'Yes is right, but the reason is not valid: a cost can go up without being proportional. Test cost ÷ ' + s.x + ' for every pair.' : 'That takes going up for proportional. A cost can go up without being proportional: test cost ÷ ' + s.x + ' for every pair.';
      /* two rows that agree are not every row (the paper's own wrong answer); in a proportional table the right answer for a reason
         that does not hold, and told so (the review's ruling 48) */
      if (id === 'two') return x.prop ? 'Yes is right, but two rows are not enough: every pair must give the same cost ÷ ' + s.x + '.' : 'Two pairs that agree are not enough: ' + cents(x.cs[x.o]) + ' ÷ ' + n(xo) + ' = ' + cents(x.p2) + ', and the others give ' + cents(x.p) + '.';
      if (id === 'zero') return x.prop ? 'The reason is not valid: a table does not have to show the pair (0, 0). Test cost ÷ ' + s.x + ' for every pair.' : 'No is right, but the reason is not valid: a table does not have to show the pair (0, 0).';
      if (id === 'no') return 'Test every pair: each gives ' + cents(x.p) + ', the same value.';
      return 'Not every pair: ' + cents(x.cs[x.o]) + ' ÷ ' + n(xo) + ' = ' + cents(x.p2) + ', and the others give ' + cents(x.p) + '.'; },
    rule: x => 'Test every pair: divide each cost by its ' + x.sto.x + '. If even one pair gives a different value, the cost is not proportional.',
    sol: x => [{ say: 'Divide each cost by its ' + x.sto.x + '.', why: 'the cost is proportional only when cost ÷ ' + x.sto.x + ' is the same for every pair.', ex: x.xs.map((z, i) => M(cents(x.cs[i]) + ' ÷ ' + n(z) + ' = ' + cents(qdiv(x.cs[i], z)))).join(', ') },
      x.prop ? { say: 'Every pair gives ' + cents(x.p) + ', the same value, so the cost is proportional.' } : { say: 'One pair gives ' + cents(x.p2) + ', and the others give ' + cents(x.p) + '. Not every pair gives the same value, so the cost is not proportional.' },
      { say: 'So the answer is ' + LET[x.correct] + '.' }],
    walk: x => { const second = x.prop ? x.g2 : x.o;
      return [numCalc('div', x.cs[x.g1], x.xs[x.g1], 'Divide a cost by its ' + x.sto.x + '. What is ' + M(cents(x.cs[x.g1]) + ' ÷ ' + n(x.xs[x.g1])) + '?'),
        numCalc('div', x.cs[second], x.xs[second], 'Now another pair. What is ' + M(cents(x.cs[second]) + ' ÷ ' + n(x.xs[second])) + '?'),
        x.prop ? choice('Is cost ÷ ' + x.sto.x + ' the same for every pair?', [ch('Yes: every pair gives ' + cents(x.p), 1), ch('No: the first two pairs differ', 0, 'Test them again: each gives ' + cents(x.p) + ', and so do the other two.')])
          : choice('Is cost ÷ ' + x.sto.x + ' the same for every pair?', [ch('No: one pair gives a different value', 1), ch('Yes: the first two pairs agree', 0, 'Two pairs that agree are not enough. Test every pair.')]),
        choice('So which answer is right?', x.opts.map((o, k) => ch(o, k === x.correct, k === x.correct ? '' : MC.rowOffA.why(x, k))), { keep: true })]; }
  },
  /* Q9 — linear, and also proportional? */
  linProp: {
    why: (x, k) => { const id = x.ids[k];
      if (id === 'both') return 'Both lines are straight, so both are [[linear|linear]]. But ' + x.N + '’s line starts on the y-axis at ' + n(x.b) + ', not at the origin: ' + x.N + ' is not proportional.';
      if (id === 'start') return x.N + '’s line does start on the y-axis at ' + n(x.b) + ', so when x is 0, y is ' + n(x.b) + ', not 0. That makes ' + x.N + ' not proportional.';
      if (id === 'wrong') return x.N + '’s line does not pass through the origin: follow it to the y-axis, and it meets it at ' + pairT(ZERO, x.b) + '.';
      return x.P + '’s line passes through the [[origin]] even though no point is marked there: follow the line to (0, 0).'; },
    rule: x => 'A [[linear]] is also proportional only when its line passes through the [[origin]].',
    sol: x => [{ say: 'A linear relationship is also proportional only when its line passes through the origin.', why: 'when x is 0, y must be 0: nothing added at the start.' },
      { say: x.P + '’s line passes through (0, 0).' }, { say: x.N + '’s line starts on the y-axis at ' + pairT(ZERO, x.b) + ': ' + n(x.b) + ' is added at the start.' },
      { say: 'So ' + x.P + ' only is also proportional. The answer is ' + LET[x.correct] + '.' }],
    walk: x => [choice('Does ' + x.P + '’s line pass through the origin, (0, 0)?', [ch('Yes', 1), ch('No: no point is marked there', 0, 'A line does not need a marked point at (0, 0). Follow it to the axes.')]),
      choice('Does ' + x.N + '’s line pass through the origin?', [ch('No: it starts on the y-axis at ' + n(x.b), 1), ch('Yes', 0, 'Follow it to the y-axis: it meets it at ' + pairT(ZERO, x.b) + '.')]),
      choice('So which relationship is also proportional?', x.opts.map((o, k) => ch(o, k === x.correct, k === x.correct ? '' : MC.linProp.why(x, k))), { keep: true })]
  }
};
function mcFeedback(x, k) {
  if (k === x.correct) return { v: 'right', what: [] };
  const m = MC[x.fam]; return { v: 'wrong', what: [m.why(x, k)], rule: m.rule(x) };
}
/* Q7 — select all that are proportional: each option by its own test */
const SELWHY = (x, i) => { const o = x.options[i], L = LET[i] + '. ';
  if (o.kind === 'tR') return L + 'y ÷ x is ' + n(o.k) + ' for every pair: proportional.';
  if (o.kind === 'tD') return L + 'y goes up ' + n(o.m) + ' each time, but y ÷ x is ' + sl(qdiv(o.ys[0], o.xs[0])) + ' for ' + pairT(o.xs[0], o.ys[0]) + ' and ' + sl(qdiv(o.ys[1], o.xs[1])) + ' for ' + pairT(o.xs[1], o.ys[1]) + '. ' + LET[i] + ' is not proportional.';
  /* the pair that is off: its own y ÷ x when that ends within two places, else the constant times its x (ruling 39: never 22.5375) */
  if (o.kind === 'tO') { const j = o.o === 1 ? 0 : 1, q = qdiv(o.ys[o.o], o.xs[o.o]); return L + 'y ÷ x is ' + n(o.k) + ' for ' + pairT(o.xs[j], o.ys[j]) + ', but ' + (fk(q) ? 'not for ' + pairT(o.xs[o.o], o.ys[o.o]) + ': ' + n(o.k) + '(' + n(o.xs[o.o]) + ') = ' + n(qmul(o.k, o.xs[o.o])) + ', not ' + n(o.ys[o.o]) : n(q) + ' for ' + pairT(o.xs[o.o], o.ys[o.o])) + '. ' + LET[i] + ' is not proportional.'; }
  if (o.kind === 'gR') return L + 'A straight line through the origin: proportional.';
  if (o.kind === 'gN') return L + 'A straight line, but it starts on the y-axis at ' + n(o.b) + ', not at the origin. ' + LET[i] + ' is not proportional.';
  if (o.kind === 'gC') return L + 'It passes through the origin, but it curves: it is not a straight line. ' + LET[i] + ' is not proportional.';
  if (o.kind === 'dR') return L + 'A constant rate with nothing added at the start: proportional.';
  /* in the story's own quantities and nouns (the Unit 7 review's ruling 12: a fish tank was explained in dollars) */
  return L + (o.money ? cap(cash(o.f)) + ' is added at the start, so the total cost is not ' + cash(o.k) + ' times the number of ' + o.xn
    : 'The tank starts with ' + n(o.f) + ' gallons, so the gallons are not ' + n(o.k) + ' times the number of ' + o.xn) + '. ' + LET[i] + ' is not proportional.'; };
function selectFeedback(x, ks, tries) {
  const picked = (ks || []).map(Number), right = x.correct, wrongPicks = picked.filter(i => right.indexOf(i) < 0), missed = right.filter(i => picked.indexOf(i) < 0);
  if (!wrongPicks.length && !missed.length) return { v: 'right', what: [] };
  const rule = 'Use each one’s test. A table: y ÷ x is the same for every pair. A graph: a straight line through the origin. A description: a constant rate with nothing added at the start.';
  if ((tries || 1) <= 1 && !wrongPicks.length) return { v: 'wrong', what: ['Every one you picked is proportional, but you missed ' + missed.length + ' that ' + (missed.length === 1 ? 'is' : 'are') + '. Use each one’s test.'], rule };
  return { v: 'wrong', what: wrongPicks.concat(tries > 1 ? missed : []).sort().map(i => SELWHY(x, i)).concat(missed.length && tries <= 1 ? ['One more choice is right too.'] : []), rule };
}
function mcSolution(x) {
  if (x.type === 'multi') return [{ say: 'Use each one’s test: a table, y ÷ x the same for every pair; a graph, a straight line through the [[origin]]; a description, nothing added at the start.', why: 'each test asks whether y is always the constant times x.' }]
    .concat(x.opts.map((o, i) => ({ say: SELWHY(x, i) }))).concat([{ say: 'The answers are ' + x.correct.map(i => LET[i]).join(', ').replace(/, (?=[^,]*$)/, ' and ') + '.' }]);
  return MC[x.fam].sol(x);
}
function stepsMC(x) {
  if (x.type === 'multi') return x.opts.map((o, i) => { const r = x.correct.indexOf(i) >= 0;
    return choice('Option ' + LET[i] + ': is it proportional?', [ch('Yes: ' + LET[i] + ' is proportional', r, r ? '' : SELWHY(x, i)), ch('No: ' + LET[i] + ' is not proportional', !r, r ? SELWHY(x, i) : '')], { keep: true }); });
  return MC[x.fam].walk(x);
}

/* ------------------------------------------------------------------ a graph the student draws (the kit's lgraph): Q1(b)
   The kit judges the points (two or three on grid intersections, the line through them): not counted yet, right, or wrong with ONE
   thing named — 'points' (three not on one line), 'start' (not through the origin), 'slope' (through the origin, another
   constant), 'domain'. This unit gives its own words for every one of them (the unit says neither "slope" nor "y-intercept"), and
   names its mistakes by the line the student drew: the scale misread up the side or across, the cost of several taken for the
   cost of 1, the cost put across, a start added. */
const ptsOf = a => (Array.isArray(a) ? a : a && Array.isArray(a.points) ? a.points : []).map(P => [qv(String(P[0])), qv(String(P[1]))]);
function studentLine(a) { const P = ptsOf(a); for (let i = 1; i < P.length; i++) if (!qeq(P[i][0], P[0][0])) return lineThrough(P[0], P[i]); return null; }
const sameLine = (a, b) => qeq(a.m, b.m) && qeq(a.b, b.b);
const lgW = p => ({ x0: 0, x1: p.grid.x[1], y0: 0, y1: p.grid.y[1], xs: p.grid.xs || 1, ys: p.grid.ys || 1 });
/* the grid intersections of y = mx + b inside the window */
function lgPts(z, w) { const out = []; for (let x = 0; x <= w.x1 + 1e-9; x += w.xs) { const y = qadd(qmul(z.m, Q(x)), z.b); if (isInt(qdiv(y, qv(w.ys))) && qsign(y) >= 0 && qnum(y) <= w.y1 + 1e-9) out.push([Q(x), y]); } return out; }
/* a wrong line is a choice of the all-multiple-choice paper only where it shows a square of line on the window (the kit's own test)
   and stands a square or more away from the key somewhere, so no choice is a near copy of the key */
function lgApart(z, K, w) {
  /* each line's numbers read once (the review's ruling 47: the first generate() under 60 ms) */
  const X = w.x1 / w.xs, NY = w.y1 / w.ys, zm = qnum(z.m) * w.xs / w.ys, zb = qnum(z.b) / w.ys, km = qnum(K.m) * w.xs / w.ys, kb = qnum(K.b) / w.ys, clip = v => Math.max(0, Math.min(NY, v));
  let len = 0, far = 0, li = null, ly = 0;
  for (let s = 0; s <= 40 * X; s++) { const i = s / 40, y = zm * i + zb, in_ = y >= -1e-9 && y <= NY + 1e-9;
    if (in_) { if (li !== null) len += Math.hypot(i - li, y - ly); li = i; ly = y; } else li = null;
    far = Math.max(far, Math.abs(clip(y) - clip(km * i + kb))); }
  return len >= 0.99 && far >= 1 - 1e-9;
}
/* a part's named wrong lines, worked out once for each part (the clean rule, the paper and the verdicts all ask) */
const LGW = new WeakMap();
function lgWrongs(p) { if (p && typeof p === 'object') { let v = LGW.get(p); if (!v) { v = lgWrongs0(p); LGW.set(p, v); } return v; } return lgWrongs0(p); }
function lgWrongs0(p) {
  const pr = p.p, K = { m: pr, b: ZERO }, w = lgW(p), xs = qv(w.xs), ys = qv(w.ys), xg = p.xs[p.g], u = p.sto.u, us = p.sto.us, out = [];
  const yn = p.grid.yn || 1, xn = p.grid.xn || 1;
  const add = (z, say, drawOnly) => { if (sameLine(z, K) || out.some(o => sameLine(o, z)) || !lgApart(z, K, w) || drawOnly && lgPts(z, w).length < 2) return; out.push(Object.assign({}, z, { say })); };
  /* the likeliest first: the cost of the pair taken for the cost of 1, the scales misread, a start added, the axes swapped */
  add({ m: p.T, b: ZERO }, 'took ' + money2(p.T) + ' as the cost of 1 ' + u + '. That is the cost of ' + qtyU(xg, us) + ': plot ' + pairT(xg, p.T));
  if (!qeq(ys, ONE)) add({ m: qmul(pr, ys), b: ZERO }, 'counted each square up as $1.00. Read the scales first: each square up is ' + cash(ys), true);
  if (!qeq(xs, ONE)) add({ m: qdiv(pr, xs), b: ZERO }, 'counted each square across as 1 ' + u + '. Read the scales first: each square across is ' + qtyU(xs, us), true);
  add({ m: pr, b: pr }, 'started at ' + pairT(ZERO, pr) + ', the cost of 1 ' + u + '. Nothing is added at the start: 0 ' + us + ' cost $0, so start at the origin');
  /* the given pair plotted a square high or low: the scale up counted wrongly by one square (the Unit 7 review's ruling 8: a line
     near the key, so on the all-multiple-choice paper the key is never the only line that leaves by the right edge near the top) */
  [1, -1].forEach(d => { const y = qadd(p.T, qmul(Q(d), ys)); if (qsign(y) <= 0) return;
    add({ m: qdiv(y, xg), b: ZERO }, 'plotted ' + pairT(xg, y) + ', one square too ' + (d > 0 ? 'high' : 'low') + ': ' + qtyU(xg, us) + ' cost ' + money2(p.T) + ', and each square up is ' + cash(ys), true); });
  if (yn > 1) add({ m: qdiv(pr, Q(yn)), b: ZERO }, 'read each square up as ' + cash(qmul(ys, Q(yn))) + '. The numbers are on every ' + (yn === 2 ? 'second' : yn + 'th') + ' line: each square up is ' + cash(ys));
  if (xn > 1) add({ m: qmul(pr, Q(xn)), b: ZERO }, 'read each square across as ' + qtyU(qmul(xs, Q(xn)), us) + '. The numbers are on every ' + (xn === 2 ? 'second' : xn + 'th') + ' line: each square across is ' + qtyU(xs, us));
  add({ m: qdiv(ONE, pr), b: ZERO }, 'put the cost across and the ' + us + ' up. The ' + us + ' go across and the cost goes up: plot ' + pairT(xg, p.T), true);
  return out;
}
/* the all-multiple-choice paper's three wrong lines (the Unit 7 review's ruling 8, 29 Nov 2026: the key was the only line that left
   by the right edge within three lines of the top in 79% of sets). A key that leaves by the right edge always has a wrong line that
   does too, near the top; then the key's place by steepness among the four (1 = the shallowest) is drawn evenly from the places
   the named lines allow, so no place is the key's in much more than a third of sets; and where it can, a wrong line leaves nearer
   the top-right corner than the key, so "the line nearest the corner" is no rule. Drawn from the part's own numbers (a hash of its
   key), so the paper and every check see the same three. */
const lgExit = (z, w) => { const yR = qnum(z.m) * w.x1 + qnum(z.b); return yR <= w.y1 + 1e-9 ? { side: 'right', d: (w.y1 - yR) / w.ys } : { side: 'top', d: (w.x1 - (w.y1 - qnum(z.b)) / qnum(z.m)) / w.xs }; };
const hash = t => { let h = 2166136261; for (const ch of String(t)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; };
function lgChoices(p) {
  const all = lgWrongs(p), w = lgW(p), K = { m: p.p, b: ZERO }, kx = lgExit(K, w), H = hash(p.key || JSON.stringify(p.prm));
  const near = z => { const e = lgExit(z, w); return e.side === 'right' && e.d <= 3 + 1e-9; };
  const nearer = z => { const e = lgExit(z, w); return e.d < kx.d - 1e-9; };
  const trip = []; for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) for (let k = j + 1; k < all.length; k++) trip.push([all[i], all[j], all[k]]);
  const ok = trip.filter(t => kx.side !== 'right' || t.some(near)); if (!ok.length) return all;
  /* the place first, the end places weighted up (the middle two are the ones most sets allow), then a triple with a line nearer the
     corner where one has the place */
  /* a line nearer the corner than the key wherever one can be drawn (so "the line nearest the corner" is right in under a third of
     sets), then the place among the triples that have one */
  const okN = ok.filter(t => t.some(nearer)), base = okN.length ? okN : ok;
  const place = t => 1 + t.filter(z => qnum(z.m) < qnum(K.m) - 1e-12).length, places = [...new Set(base.map(place))].sort(), PW = { 1: 5, 2: 0.8, 3: 1.2, 4: 6 };
  let r = (H % 10007) / 10007 * places.reduce((a, k) => a + PW[k], 0), pl = places[places.length - 1]; for (const k of places) { r -= PW[k]; if (r < 0) { pl = k; break; } }
  const pool = base.filter(t => place(t) === pl);
  const t = pool[(H >>> 14) % pool.length];
  return t.concat(all.filter(z => t.indexOf(z) < 0));
}
/* the check point of Hint 3: a grid point of the line past the origin that is not one of part (a)'s x-values (ruling 32) */
const lgCheck = p => (p.gp || []).filter(P => P[0].n !== 0n && !p.xs.some(x => qeq(x, P[0]))).pop();
function lgLine(p, which, a, ctx) {
  const got = studentLine(a), P = ptsOf(a), xg = p.xs[p.g], us = p.sto.us;
  if (which === 'points') return 'Your three points are not on one straight line. The graph of a [[propRel|proportional relationship]] is a straight line through the [[origin]]: plot the origin and ' + pairT(xg, p.T) + '.';
  if (P.length >= 2 && P.every(z => qeq(z[0], P[0][0]))) return 'Your points are on one up-and-down line. Plot the origin, (0, 0), and the pair ' + pairT(xg, p.T) + '.';
  if (got) { const hit = lgWrongs(p).filter(z => sameLine(z, got)); if (hit.length) return joinSays(hit); }
  if (which === 'start') return 'Your line does not pass through the [[origin]]. Nothing is added at the start: 0 ' + us + ' cost $0, so the graph starts at (0, 0).';
  if (which === 'slope') return 'Your line passes through the origin, but not through ' + pairT(xg, p.T) + ': ' + qtyU(xg, us) + ' cost ' + money2(p.T) + '. Read the scales first, then plot that pair.';
  if (which === 'domain') return 'Place both points on the grid.';
  return '';
}
const ordW = k => k === 2 ? 'second' : k === 5 ? 'fifth' : k + 'th';
/* a story grid's scale in words: each square's value, and where the numbers sit on every second line, what they count by (the
   review's ruling 29: "Each square up the side is 1 inch; the numbers, on every second line, count by 2") */
const scaleWords = p => { const w = lgW(p); return 'each square across is ' + qtyU(qv(w.xs), p.sto.us) + ', and each square up is ' + cash(qv(w.ys)); };
const scaleNums = p => { const w = lgW(p), xn = p.grid.xn || 1, yn = p.grid.yn || 1, X = qtyU(qmul(qv(w.xs), Q(xn)), p.sto.us), Y = cash(qmul(qv(w.ys), Q(yn)));
  if (xn > 1 && yn > 1) return 'The numbers, on every ' + ordW(yn) + ' line, count by ' + X + ' across and by ' + Y + ' up.';
  return yn > 1 ? 'The numbers up the side, on every ' + ordW(yn) + ' line, count by ' + Y + '.' : xn > 1 ? 'The numbers across, on every ' + ordW(xn) + ' line, count by ' + X + '.' : ''; };
function lgSolution(p, ctx) {
  const xg = p.xs[p.g], C = lgCheck(p), out = [];
  out.push({ say: 'Read the scales first: ' + scaleWords(p) + '.' + (scaleNums(p) ? ' ' + scaleNums(p) : ''), why: 'a point is placed by the numbers on the axes, not by counting squares.' });
  out.push({ say: 'Plot the [[origin]], (0, 0): 0 ' + p.sto.us + ' cost $0.', why: 'nothing is added at the start, so the graph passes through the origin.' });
  out.push({ say: 'Plot the pair from the question, ' + pairT(xg, p.T) + ': ' + qtyU(xg, p.sto.us) + ' cost ' + money2(p.T) + '.', why: 'every pair of a [[propRel|proportional relationship]] is a point of its graph.' });
  if (C) out.push({ say: 'Check with a third point: ' + cents(p.p) + '(' + n(C[0]) + ') = ' + cents(C[1]) + ', so ' + pairT(C[0], C[1]) + ' is on the line too.' });
  out.push({ say: 'The line is drawn from the origin through ' + pairT(xg, p.T) + ', to the edge of the grid. Any amount of ' + p.sto.us + ' has a cost, so it is a line, not a row of dots.' });
  return out;
}
function lgWalk(p, ctx) {
  const w = lgW(p), xg = p.xs[p.g], C = lgCheck(p) || [xg, p.T];
  return [choice('Read the scales first. What does one square up stand for?', [ch(cash(qv(w.ys)), 1), ch('$1.00', 0, 'Read the numbers up the side: they go up ' + cash(qv(w.ys)) + ' a square.')].filter((o, i) => i === 0 || !qeq(qv(w.ys), ONE)).concat(qeq(qv(w.ys), ONE) ? [ch('$2.00', 0, 'Read the numbers up the side: they go up $1.00 a square.')] : [])),
    choice('Where does the graph start?', [ch('At the origin, (0, 0): 0 ' + p.sto.us + ' cost $0', 1), ch('At (0, ' + E.m2(p.p) + '), the cost of 1 ' + p.sto.u, 0, 'That is the cost of 1 ' + p.sto.u + '. With 0 ' + p.sto.us + ', the cost is $0: nothing is added at the start.')]),
    numS('What do ' + qtyU(C[0], p.sto.us) + ' cost?', C[1], 'Multiply the cost of 1 ' + p.sto.u + ', ' + money2(p.p) + ', by ' + n(C[0]) + '.'),
    choice('Is the graph a row of dots or a line?', [ch('A line: any amount of ' + p.sto.us + ' has a cost', 1), ch('Dots, one for each ' + p.sto.u, 0, 'You can buy part of ' + art(p.sto.u) + ' too, so every point of the line is a cost.')])];
}
function lgRungs(p, ctx) { const sol = lgSolution(p, ctx); return { notice: 'The graph of a proportional relationship is a straight line through the origin. Read the scales first. Then plot a pair you know and draw the line from the origin through it.', first: sol[1], steps: sol }; }

/* ------------------------------------------------------------------ marking a typed answer */
const RULE = p => F[p.fam].rule(p);
/* a typed decimal that is a never-ending number rounded, or cut off, to the places the student typed */
function roundedTo(val, typed) {
  if (places(val) >= 0) return false;
  const m = /\.(\d+)/.exec(String(typed)); if (!m) return false;
  const f = Math.pow(10, m[1].length), x = qnum(val) * f, y = Number(String(typed).replace(/[^\d.\-−]/g, '').replace('−', '-')) * f;
  return Math.abs(Math.round(x) - y) < 1e-6 || Math.abs(Math.trunc(x) - y) < 1e-6;
}
/* a right fraction typed in other than lowest terms stays right, with a note (Unit 10's ruling 15): "In lowest terms, −6/4 is −3/2." */
const lowest = r => { const f = r && r.frac; if (!f) return []; const q = Q(f.n, f.d); if (q.d === f.d) return [];
  return ['In lowest terms, ' + (f.neg ? '−' : '') + f.n + '/' + f.d + ' is ' + fracS(f.neg ? qneg(q) : q) + '.']; };
const FOLLOW_TEST = yours => 'Part (a) isn’t right, but this part does the right step with your own part (a), ' + yours + ', so on the test it still earns its point.';
const FOLLOW_PRACTICE = yours => 'Your method for this part is right: it uses your part (a), ' + yours + '. But part (a) isn’t right yet, so this comes out wrong too. Fix part (a) first.';
function numFeedback(p, typed, ctx) {
  const rule = () => RULE(p), ans = p.ans, raw = String(typed == null ? '' : typed);
  /* Q8(b): "none" is an answer — the cost judged proportional — not a word the box cannot read */
  const isNone = p.fam === 'rowOffB' && raw.length <= 60 && /^\s*["“”']?\s*none\s*["“”']?\s*\.?\s*$/i.test(raw);
  if (isNone) return p.none ? { v: 'right', what: [] } : { v: 'wrong', what: ['That is what you get if you judged the cost proportional. Cost ÷ ' + p.sto.x + ' must be the same for every pair, and one pair gives a different value.'], rule: rule(), step: 1 };
  /* a money box reads cents as hundredths of a dollar (ruling 3); Q8(b)'s box can also take "none" (ruling 21) */
  const r = E.readAns(typed, { money: MONEYBOX.indexOf(p.fam) >= 0 });
  if (!r.ok) return r.blank ? { v: 'blank', what: [] } : { v: 'unread', what: [p.fam === 'rowOffB' ? 'Type a cost in dollars, or none.' : r.msg] };   /* never a cost of the table: on the test it could be the answer (the review's ruling 35) */
  const val = r.q;
  /* a proportional table (ruling 5): no cost has to change, so any cost typed is wrong */
  if (p.none) return { v: 'wrong', what: ['Every pair gives cost ÷ ' + p.sto.x + ' = ' + cents(p.p) + ', so the cost is proportional and no cost has to change. Write none.'], rule: rule() };
  if (qeq(val, ans)) return r.shape === 'expr' ? { v: 'form', what: ['That works out to the right number. Now finish the arithmetic and type it as one number.'], rule: '' } : { v: 'right', what: lowest(r) };
  if (places(ans) < 0 && roundedTo(ans, typed)) return { v: 'wrong', what: ['That is what you get if you rounded. The answer, ' + sl(ans) + ', never ends as a decimal, so write it as a fraction.'], rule: rule() };
  /* follow-through (ruling 19): the right step done to the student's own part (a) */
  if (F[p.fam].follow && ctx && ctx.prev != null && ctx.prevOk === false) { const f = F[p.fam].follow(p, ctx.prev);
    if (f && qeq(f.want, val)) return ctx.mode === 'test' ? { v: 'right', follow: true, what: [FOLLOW_TEST(f.yours)], rule: '' } : { v: 'wrong', what: [FOLLOW_PRACTICE(f.yours)], rule: '', step: null }; }
  const mods = (F[p.fam].models(p) || []).filter(m => !qeq(m.v, ans)), hit = mods.filter(m => qeq(m.v, val) || roundedTo(m.v, typed));
  if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule(), step: hit[0].step == null ? null : hit[0].step };
  if (r.shape === 'expr') return { v: 'wrong', what: ['That works out to ' + n(val) + ', which isn’t the answer. Type just your final number.'], rule: rule() };
  if (qeq(val, qneg(ans))) return { v: 'wrong', what: ['The size is right, but the sign isn’t. ' + (qsign(ans) < 0 ? 'When x is positive, y is negative here, so the constant is negative.' : 'Every amount here is positive.')], rule: rule() };
  return { v: 'wrong', what: ['Open Hint, then tap Step by step with me.'], rule: rule() };
}
/* several boxes, one point for all: Q1(a)'s three costs, Q13's two y's and one x */
function tabFeedback(p, typed) {
  const t = Array.isArray(typed) ? typed : [typed], rule = () => RULE(p), vals = [], N0 = p.ans.length;
  if (t.every(z => z == null || !String(z).trim())) return { v: 'blank', what: [] };
  const name = k => p.fam === 'costTab' ? 'the box for ' + qtyU(p.xs[p.blanks[k]], p.sto.us) : k < 2 ? 'the box for ' + p.y + ' when ' + p.x + ' = ' + n(p.xs[k]) : 'the box for ' + p.x + ' when ' + p.y + ' = ' + n(p.ys[2]);
  for (let k = 0; k < N0; k++) {
    const s = t[k] == null ? '' : String(t[k]);
    if (!s.trim()) return { v: 'unread', what: ['Fill in every box: ' + name(k) + ' is still empty.'] };
    const r = E.readAns(s, { money: p.fam === 'costTab' }); if (!r.ok) return { v: 'unread', what: [cap(name(k)) + ': ' + r.msg] };
    vals.push(r.q);
  }
  if (vals.every((v, k) => qeq(v, p.ans[k]))) return { v: 'right', what: [] };
  const hit = F[p.fam].models(p).filter(m => m.vs.every((v, k) => qeq(v, vals[k]) || roundedTo(v, t[k])));
  if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule() };
  const k = vals.findIndex((v, k2) => !qeq(v, p.ans[k2]));
  if (p.fam === 'costTab') return { v: 'wrong', what: [p.xs[p.blanks[k]].n === 0n ? 'The cost of 0 ' + p.sto.us + ' is $0.00: nothing is added at the start.' : (k > 0 ? 'The cost for 0 ' + p.sto.us + ' is right. ' : '') + 'Look again at ' + qtyU(p.xs[p.blanks[k]], p.sto.us) + ': multiply the cost of 1 ' + p.sto.u + ' by ' + n(p.xs[p.blanks[k]]) + '.'], rule: rule() };
  return { v: 'wrong', what: [k === 2 ? 'The first two are right. For the last pair you know ' + p.y + ': solve ' + n(p.ys[2]) + ' = ' + n(p.k) + p.x + ' for ' + p.x + '.' : 'Look again at ' + name(k).replace(/^the box for /, '') + ': substitute ' + p.x + ' = ' + n(p.xs[k]) + ' into the equation.'], rule: rule() };
}
/* Q14(a): two boxes, the two constants */
function twoFeedback(p, typed) {
  const t = Array.isArray(typed) ? typed : [typed, ''], rule = () => RULE(p), vals = [];
  if (t.every(z => z == null || !String(z).trim())) return { v: 'blank', what: [] };
  for (let k = 0; k < 2; k++) { const s = t[k] == null ? '' : String(t[k]), nm = k ? p.sto.B : p.sto.A;
    if (!s.trim()) return { v: 'unread', what: ['Fill in every box: the box for ' + nm + ' is still empty.'] };
    const r = E.readAns(s); if (!r.ok) return { v: 'unread', what: ['The box for ' + nm + ': ' + r.msg] }; vals.push(r.q); }
  const okA = qeq(vals[0], p.kA), okB = qeq(vals[1], p.kB);
  if (okA && okB) return { v: 'right', what: [] };
  const hit = F.twoK.models(p).filter(m => m.vs.every((v, k) => qeq(v, vals[k]) || roundedTo(v, t[k])));
  if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule() };
  if (okA) return { v: 'wrong', what: [p.sto.A + '’s constant is right. Look again at ' + p.sto.B + ': read the scales first, then divide the miles by the hours at a marked point.'], rule: rule() };
  if (okB) return { v: 'wrong', what: [p.sto.B + '’s constant is right. Look again at ' + p.sto.A + ': divide a distance by its hours.'], rule: rule() };
  return { v: 'wrong', what: ['Open Hint, then tap Step by step with me.'], rule: rule() };
}
/* Q10–Q12: an equation */
function eqFeedback(p, typed, ctx) {
  const r = E.readLine(typed, { y: p.y, x: p.x }), rule = () => RULE(p), K = { m: p.k, b: ZERO }, Y = p.y, X = p.x, solve = p.fam === 'eqSolve';
  if (!r.ok) return r.blank ? { v: 'blank', what: [] } : { v: 'unread', what: [r.msg] };
  const got = { m: r.m, b: r.b };
  /* the letters the other way around: in (b) that is part (a)'s equation again, not yet solved */
  if (r.dep && r.dep !== Y && r.dep === X && (r.letter === Y || r.letter == null)) {
    /* the right relationship solved for the other letter (n = c/7.4) is not the swapped letters (ruling 24) */
    const inverse = r.letter === Y && r.b.n === 0n && r.m.n !== 0n && qeq(qdiv(ONE, r.m), p.k);
    return { v: 'wrong', what: [solve ? 'That is your part (a) equation, solved for ' + X + '. Solve it for ' + Y + ': [[isolate]] ' + Y + '.'
      : inverse ? 'That is the right relationship, solved for ' + X + '. This part asks for ' + Y + ' = …, with ' + X + ' on the right side.'
      : 'That is what you get if you swapped the letters. The question asks for ' + Y + ': write ' + Y + ' = …, with ' + X + ' on the right side.'], rule: inverse ? '' : rule() }; }
  if (r.letter === Y && X !== Y) return { v: 'wrong', what: ['That is what you get if you swapped the letters. The right side uses ' + X + ', and the equation is for ' + Y + '.'], rule: rule() };
  const letterOk = r.letter == null || r.letter === X, depOk = !r.dep || r.dep === Y;
  if (sameLine(got, K) && r.letter != null) {
    if (r.numAfter) return { v: 'form', what: ['Write the number before the letter: ' + (places(p.k) >= 0 ? n(p.k) : '(' + fracS(p.k) + ')') + X + '.'], rule: '' };   /* "n5.15" (ruling 23) */
    if (!letterOk || !depOk) return { v: 'form', what: ['That is the right relationship. Write it with this question’s letters: ' + Y + ' = …, with ' + X + ' on the right side.'], rule: '' };
    if (!r.si || r.ps) return { v: 'form', what: ['That is the right relationship, but not as one term yet. Combine it into ' + Y + ' = p' + X + '.'], rule: '' };
    return { v: 'right', what: [] };
  }
  /* the constant alone, with no letter (7.05: "k = 1.6, the constant written as the equation") */
  if (r.letter == null && r.m.n === 0n && qeq(r.b, p.k)) return { v: 'wrong', what: ['That is what you get if you wrote the constant alone. The equation needs ' + X + ': ' + Y + ' is the constant times ' + X + '.'], rule: rule() };
  /* follow-through (ruling 19): (b) solved right from the student's own (a) */
  if (F[p.fam].follow && ctx && ctx.prev != null && ctx.prevOk === false) { const f = F[p.fam].follow(p, ctx.prev);
    if (f && sameLine(got, f.want) && r.letter === X && depOk) return ctx.mode === 'test' ? { v: 'right', follow: true, what: [FOLLOW_TEST(f.yours)], rule: '' } : { v: 'wrong', what: [FOLLOW_PRACTICE(f.yours)], rule: '', step: null }; }
  /* a never-ending constant rounded, or cut off, to the places typed */
  if (r.dec && places(p.k) < 0 && r.b.n === 0n && places(r.m) > 0) { const f = Math.pow(10, places(r.m)), tv = Math.round(qnum(r.m) * f), kv = qnum(p.k) * f;
    if (tv === Math.round(kv) || tv === Math.trunc(kv)) return { v: 'wrong', what: ['That is what you get if you rounded the constant. The constant, ' + fracS(p.k) + ', never ends as a decimal: write it as the fraction ' + fracS(p.k) + '.'], rule: rule() }; }
  const hit = F[p.fam].models(p).filter(z => sameLine(z, got));
  if (hit.length) return { v: 'wrong', what: [joinSays(hit)], rule: rule() };
  if (r.b.n !== 0n) return { v: 'wrong', what: ['Your equation has ' + n(qabs(r.b)) + (qsign(r.b) < 0 ? ' subtracted' : ' added') + '. A proportional relationship has nothing added at the start: when ' + X + ' is 0, ' + Y + ' is 0.'], rule: rule() };
  /* the check point is one of the question's own pairs that the typed equation misses (Unit 10's ruling 5) */
  const given = p.fam === 'eqTab' ? p.xs.map((x0, k) => [x0, p.ys[k]]) : p.fam === 'eqGraph' ? [p.P1].concat(p.P2 ? [p.P2] : []) : solve ? [[p.T, Q(p.n)]] : [[Q(p.n), p.T]];
  const P = given.find(Q0 => Q0[0].n !== 0n && !qeq(qmul(got.m, Q0[0]), Q0[1]));
  if (P) return { v: 'wrong', what: ['Check with ' + (p.fam === 'eqTab' || p.fam === 'eqGraph' ? 'the pair ' : '') + X + ' = ' + n(P[0]) + ': your equation gives ' + Y + ' = ' + n(qmul(got.m, P[0])) + ', not ' + n(P[1]) + '.'], rule: rule() };
  return { v: 'wrong', what: ['Open Hint, then tap Step by step with me.'], rule: rule() };
}
function feedback(p, typed, ctx) {
  const r = p.kind === 'tab' || p.kind === 'tab3' ? tabFeedback(p, typed) : p.kind === 'two' ? twoFeedback(p, typed)
    : p.kind === 'eq' ? eqFeedback(p, Array.isArray(typed) ? typed[0] : typed, ctx) : numFeedback(p, Array.isArray(typed) ? typed[0] : typed, ctx);
  if (r && r.v === 'unread') r.what = r.what.map(t => unreadEx(p, t));
  return r;
}
/* a can't-read line never names a number the question prints, or its answer (the review's ruling 35: "Type a cost, like 15.80, or
   none" named the table's first cost, the one to change in 18.7% of sets): each example the readers give ("like 7, −3.5 or 2/3",
   "like 5.5", "y = 3x", "2 1/2", "0.5") is the first of its own few that the part does not hold — no number of its table, its marked
   points, its grid lines, its stem or its answer — and "divides by 0" is said in words */
const EXALT = { '7': ['7', '9', '13', '17', '23', '29'], '−3.5': ['−3.5', '−4.5', '−6.5', '−1.5', '−8.5', '−9.5'], '2/3': ['2/3', '5/7', '4/9', '3/11', '6/13'],
  '5.5': ['5.5', '6.5', '8.5', '4.5', '9.5', '3.5'], '0.5': ['0.5', '1.5', '2.5', '0.25', '3.5'], '3': ['3', '4', '6', '9', '11', '13'] };
const EXMIX = [['2 1/2', Q(5, 2)], ['3 1/2', Q(7, 2)], ['4 1/3', Q(13, 3)], ['1 3/4', Q(7, 4)], ['5 2/3', Q(17, 3)]];
function partNums(p) { const out = new Set(), add = v => { try { out.add(kstr(qv(v))); } catch (e) {} };
  const walk = (o, d) => { if (o == null || d > 4) return; if (typeof o === 'bigint') return; if (typeof o === 'number') { add(o); return; }
    if (typeof o === 'string') { if (/^−?-?\d+(?:\.\d+)?(?:\/\d+)?$/.test(o)) add(o.replace('−', '-')); return; }
    if (typeof o === 'object' && typeof o.n === 'bigint') { add(o); return; }
    if (Array.isArray(o)) { o.forEach(v => walk(v, d + 1)); return; }
    if (typeof o === 'object') Object.keys(o).forEach(k => { if (k !== 'sto' && k !== 'key' && k !== 'opts') walk(o[k], d + 1); }); };
  walk(p, 0);
  /* the grid lines' numbers: the part's window, Q1(b)'s grid, Q11's window as its prm holds it, Q14's B graph (X hours, ny squares of sy) */
  const pr = p.prm || {}, w = p.w || (p.grid ? { x1: p.grid.x[1], y1: p.grid.y[1], xs: p.grid.xs, ys: p.grid.ys } : Array.isArray(pr.w) ? { x1: pr.w[0], y1: pr.w[1], xs: pr.w[2], ys: pr.w[3] }
    : pr.X && pr.sy && pr.ny ? { x1: pr.X, xs: 1, y1: pr.ny * pr.sy, ys: pr.sy } : null);
  if (w) [[w.x1, w.xs], [w.y1, w.ys]].forEach(([top, st]) => { const t = qnum(qv(top)), u = qnum(qv(st || 1)); if (u > 0) for (let i = 0; i * u <= t + 1e-9 && i <= 40; i++) add(qmul(Q(i), qv(st || 1))); });
  return out; }
function unreadEx(p, t) {
  if (!/like |divides by 0/.test(t)) return t;
  const busy = partNums(p), pick = L => L.find(v => !busy.has(kstr(qv(v.replace('−', '-'))))) || L[L.length - 1];
  return t.replace(/That divides by 0\./, 'That divides by zero.')
    .replace(/like 7, −3\.5 or 2\/3/, () => 'like ' + pick(EXALT['7']) + ', ' + pick(EXALT['−3.5']) + ' or ' + pick(EXALT['2/3']))
    .replace(/like 5\.5,/, () => 'like ' + pick(EXALT['5.5']) + ',').replace(/like 0\.5\./, () => 'like ' + pick(EXALT['0.5']) + '.')
    .replace(/like ([a-z]) = 3([a-z])\./, (m0, y, x) => 'like ' + y + ' = ' + pick(EXALT['3']) + x + '.')
    .replace(/mixed number like 2 1\/2/, () => 'mixed number like ' + ((EXMIX.find(z => !busy.has(kstr(z[1]))) || EXMIX[0])[0]));
}

/* ------------------------------------------------------------------ the rest of the unit interface */
function solution(p, ctx) { return p.kind === 'lgraph' ? lgSolution(p, ctx) : F[p.fam].sol(p, ctx); }
function walk(p, ctx) { return (p.kind === 'lgraph' ? lgWalk(p, ctx) : F[p.fam].walk(p, ctx)).filter(Boolean); }   /* a step with a 0 is skipped */
function walkMC(x) { return stepsMC(x); }

/* ------------------------------------------------------------------ the clean rule: no modelled mistake, printed number or other part's
   answer may equal an answer, so a wrong method is never marked right; every choice different; exactly one true option */
function printedOf(it) { const t = String(it.stem || '').replace(/<[^>]+>/g, ' ').replace(/−/g, '-').replace(/(\d),(?=\d{3})/g, '$1'), out = (t.match(/-?\d+(?:\.\d+)?/g) || []).map(qdec);
  const f = it.fig; if (f && f.kind === 'table') f.rows.forEach(r => r.vals.forEach(v => { if (v) out.push(v); }));
  return out; }
/* a graph whose points are read off the grid (bare dots: Q5, Q14, Q15): every marked point on a numbered grid line, so the numbers
   the help names for it are numbers the page prints */
function bareOnNumbers(f) {
  const pf = f && (f.kind === 'pair14' ? f.plane : f.kind === 'plane' && f.bare ? f : null); if (!pf) return true;
  const pm = FG.planeSteps(pf, f.kind === 'pair14' ? { plot: 190 } : undefined), w = pf.w, xs = w.xs || 1, ys = w.ys || 1;
  return (pf.points || []).every(P => Math.round((qnum(P[0]) - w.x0) / xs) % pm.sx === 0 && Math.round((qnum(P[1]) - w.y0) / ys) % pm.sy === 0);
}
/* a part's mistakes' values, without their words (the help's wording of each say is the costly part; ruling 53) */
const rawModels = p => (F[p.fam].models.raw || F[p.fam].models)(p);
function clean(it) {
  if (!it || it.bad) return false;
  if (!bareOnNumbers(it.fig)) return false;
  if (it.type === 'mc') { if (new Set(it.opts).size !== it.opts.length) return false;
    if (it.fam === 'graph4') { const keys = it.graphs.filter(g => g.ok); if (keys.length !== 1 || !qeq(keys[0].m, it.k) || keys[0].b.n !== 0n) return false;
      if (it.graphs.some(g => !g.ok && (qeq(g.m, it.k) && qeq(g.b, ZERO)))) return false; return it.graphs.every(g => g4Point(it, g) || !g.ok); }
    if (it.fam === 'lines4') { const ks = it.lines.filter(z => z.ok); return ks.length === 1 && qeq(ks[0].m, qdiv(q3(it.a), q3(it.b))) && it.lines.every((z, i) => it.lines.every((u, j) => j === i || !qeq(z.m, u.m))); }
    if (it.fam === 'linProp') return it.ids[it.correct] === 'origin' && it.b.n !== 0n;
    return true; }
  if (it.type === 'multi') { if (it.correct.length < 2 || it.correct.length > 3) return false; if (new Set(it.opts).size !== it.opts.length) return false;
    const truth = o => o.kind === 'tR' ? o.ys.every((y, i) => qeq(qdiv(y, o.xs[i]), qdiv(o.ys[0], o.xs[0]))) : o.kind === 'tO' || o.kind === 'tD' ? o.ys.every((y, i) => qeq(qdiv(y, o.xs[i]), qdiv(o.ys[0], o.xs[0]))) : o.kind === 'gR' ? o.b.n === 0n : o.kind === 'gN' ? o.b.n === 0n : o.kind === 'gC' ? false : o.kind === 'dR';
    return it.options.every((o, i) => (it.correct.indexOf(i) >= 0) === truth(o) && truth(o) === !!o.ok); }
  const parts = E.partsOf(it), printed = printedOf(it);
  for (const p of parts) {
    if (p.kind === 'mc') { if (new Set(p.opts).size !== p.opts.length) return false;
      /* exactly one option true, from the set's own numbers (Unit 10's ruling 2) */
      const truth = p.fam === 'constMean' ? (p.sto.flip ? { each: qeq(p.sto.price, ONE), start: false, rev: true, read: qeq(p.P1[0], ONE), read2: false } : { each: true, start: p.p.n === 0n, rev: qeq(p.p, ONE), read2: false, read: qeq(p.P1[0], ONE) })
        : p.fam === 'rowOffA' ? (sameAll => ({ yes: sameAll, no: !sameAll, rise: false, zero: false, two: false }))(p.xs.every((x, i) => qeq(qdiv(p.cs[i], x), qdiv(p.cs[0], p.xs[0])))) : null;
      if (truth && (p.ids.filter(id => truth[id]).length !== 1 || !truth[p.ids[p.correct]])) return false;
      continue; }
    if (p.kind === 'lgraph') { if ((p.gp || []).length < 2 || lgWrongs(p).length < 3 || !lgCheck(p)) return false;
      /* a key that leaves by the right edge has a wrong line that leaves there too, near the top (ruling 8) */
      if (p.exit === 'R') { const w = lgW(p), t = lgChoices(p).slice(0, 3); if (!t.some(z => { const e = lgExit(z, w); return e.side === 'right' && e.d <= 3 + 1e-9; })) return false; }
      continue; }
    if (p.kind === 'num' && p.none) continue;          /* Q8(b) on a proportional table: "none" (ruling 5) */
    if (p.kind === 'num') {
      if (rawModels(p).some(m => qeq(m.v, p.ans))) return false;
      if (printed.some(q => qeq(q, p.ans))) return false;
    } else if (p.kind === 'tab' || p.kind === 'tab3') {
      if (rawModels(p).some(m => m.vs.every((v, k) => qeq(v, p.ans[k])))) return false;
    } else if (p.kind === 'two') {
      if (qeq(p.kA, p.kB) || rawModels(p).some(m => m.vs.every((v, k) => qeq(v, p.ans[k])))) return false;
    } else if (p.kind === 'eq') {
      if (rawModels(p).some(z => sameLine(z, { m: p.k, b: ZERO }))) return false;
    }
  }
  return true;
}
E.setClean(clean);

/* ------------------------------------------------------------------ keys, and the wrong answers of a typed part for a paper that is
   all multiple choice (the kit's ui.js mcOf; Croix, 14 Nov 2026): each what one of the part's own mistakes gives, in its order, as
   the key shows it; never the answer, never twice. Fewer than three are filled with values near the answer. */
const moneyFam = p => p.fam === 'rowOffB';
const MONEYBOX = ['rowOffB', 'costTab', 'constGraph'];   /* the boxes whose answer is dollars: "30 cents" is 0.30 there (ruling 3) */
const FRACOK = ['constTab', 'constGraph', 'constNeg'];
const costOf = (p, x) => ', the cost of ' + qtyU(x, p.sto.x);                          /* Q8(b): which cost is changed */
function numKey(p, v) { const h = moneyFam(p) ? money2(v) : places(v) < 0 ? fHtml(v) : p.fam === 'constGraph' && !p.sto.flip ? E.m2(v) : nHtml(v); return (moneyFam(p) ? h : M(h)) + (p.unitAfter ? ' ' + p.unitAfter : ''); }
const tabKey = (p, vs) => p.fam === 'costTab' ? vs.map(v => money2(v)).join(', ') : M(vi(p.y) + ' = ' + nHtml(vs[0])) + ' and ' + M(nHtml(vs[1])) + '; ' + M(vi(p.x) + ' = ' + nHtml(vs[2]));
const rateOf = (p, v) => qeq(v, ONE) ? p.sto.rate.replace(/^miles/, 'mile') : p.sto.rate;
const twoKey = (p, vs) => p.sto.A + ': ' + M(nHtml(vs[0])) + ' ' + rateOf(p, vs[0]) + '; ' + p.sto.B + ': ' + M(nHtml(vs[1])) + ' ' + rateOf(p, vs[1]);
/* a constant that ends after more than two places is printed as its fraction (h = (1/32)e, not 0.03125e); a decimal either way is right */
/* in a money story an equation's money keeps two places (ruling 40: c = 7.40n); a constant that is not money (the other letter's,
   1/k) as it is */
const eqKey = (p, m) => M(vi(p.y) + ' = ' + E.coefH(m, p.x, p.fam === 'eqGraph' && p.frac || places(m) < 0 || places(m) > 2 ? 'frac' : isMoney(p) && p.fam !== 'eqSolve' && qeq(m, p.k) ? 'money' : 'dec'));
const eqKeyL = (p, z) => z.b.n === 0n ? eqKey(p, z.m) : M(vi(p.y) + ' = ' + E.rhsH(z, { x: p.x, mode: isMoney(p) && p.fam !== 'eqSolve' && places(z.b) >= 0 && places(z.b) <= 2 && qeq(z.m, ONE) ? 'money' : 'dec' }));
/* Q8(b)'s "none" in words (the review's ruling 51 makes it the key in about 45% of sets, so plain "none", the one shortest choice,
   would be ruling 30's giveaway): of these, one as long as the choices beside it, so neither "none" nor the key stands out by
   length; the same words whether "none" is the key or a wrong answer */
/* the three wordings (the review's ruling 58: the length varies by the noun, never the claim) */
const NONEW = p => ['none: the cost is proportional', 'none: the cost is proportional to the number of ' + p.sto.x, 'none: cost ÷ ' + p.sto.x + ' is the same for every pair'];
function noneFit(p, lo, hi) {
  const W = NONEW(p), ok = W.filter(t => t.length >= lo && t.length <= hi), mid = (lo + hi) / 2, d = t => Math.abs(t.length - mid);
  return (ok.length ? ok : W).slice().sort((a, b) => (ok.length ? d(a) - d(b) : Math.min(Math.abs(a.length - lo), Math.abs(a.length - hi)) - Math.min(Math.abs(b.length - lo), Math.abs(b.length - hi))) || a.length - b.length)[0];
}
/* a proportional Q8(b)'s three wrong answers: a cost changed by 10 cents (rows 4, 2, 3) */
const noneWrongs = p => [0, 1, 2].map(i => { const j = [3, 1, 2][i], x = p.xs[j]; return numKey(p, qadd(p.cs[j], qmul(Q(i % 2 ? -1 : 1, 10), x))) + costOf(p, x); });
const noneKey = p => { const L = noneWrongs(p).map(plainLen); return noneFit(p, Math.min(...L), Math.max(...L)); };
function keyHtml(p) {
  if (p.kind === 'num') return p.none ? noneKey(p) : numKey(p, p.ans) + (p.fam === 'rowOffB' ? costOf(p, p.xs[p.o]) : '');
  if (p.kind === 'tab' || p.kind === 'tab3') return tabKey(p, p.ans);
  if (p.kind === 'two') return twoKey(p, p.ans);
  if (p.kind === 'eq') return p.fam === 'eqSolve' && !isInt(p.k0) ? M(vi(p.y) + ' = ' + vi(p.x) + ' ÷ ' + mq(p, p.k0)) + ', or ' + eqKey(p, p.k) : eqKey(p, p.k);
  return '';
}
/* the key never stands out as the one shortest or longest option (the review's ruling 30): when the three wrong answers that print
   are all shorter, or all longer, than the key, the third becomes a value near the answer, as long as the key */
const plainLen = h => String(h).replace(/<span class="fr"><span class="nu">([^<]*)<\/span><span class="de">([^<]*)<\/span><\/span>/g, '$1/$2').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').length;
function balance(out, key, near) {
  if (out.length < 3) return out;
  const L = out.slice(0, 3).map(plainLen), k = plainLen(key);
  if (!(L.every(l => l > k) || L.every(l => l < k))) return out;
  for (const d of [1, -1, 2, -2, 3, -3, 4, -4]) { const h = near(d); if (!h || h === key || out.slice(0, 2).indexOf(h) >= 0) continue;
    const L2 = L.slice(0, 2).concat([plainLen(h)]); if (L2.every(l => l > k) || L2.every(l => l < k)) continue;
    return out.slice(0, 2).concat([h], out.slice(3).filter(z => z !== h)); }
  return out;
}
function choices(p) {
  const out = [], seen = [keyHtml(p)];
  const push = h => { if (seen.indexOf(h) >= 0) return; seen.push(h); out.push(h); };
  /* a graph to draw: its named wrong lines, drawn across the window as the key's choices are */
  if (p.kind === 'lgraph') return lgChoices(p).map(z => ({ m: kstr(z.m), b: kstr(z.b) }));
  /* a wrong answer a student could write: money in whole cents; a count or a time that ends (a constant may be a fraction: 2/7 is
     the ratio turned over); the sign the answer has, except where the sign is the mistake (Q6) */
  const fits = v => moneyFam(p) || p.fam === 'costTab' ? places(v) >= 0 && places(v) <= 2 : FRACOK.indexOf(p.fam) >= 0 || !Array.isArray(p.ans) && places(p.ans) < 0 || places(v) >= 0 && places(v) <= 3;
  /* Q8(b) on a proportional table (ruling 5): "none" is the key, and a changed cost each wrong answer; on any other table "none" is
     one of the wrong answers, so the paper offers it in every set */
  if (p.none) return noneWrongs(p);
  if (p.kind === 'num') {
    const tail = (m, x) => p.fam === 'rowOffB' ? costOf(p, x || p.xs[p.o]) : '';
    if (p.fam === 'rowOffB') push('none');
    F[p.fam].models(p).forEach(m => { if (!qeq(m.v, p.ans) && fits(m.v) && (p.fam === 'constNeg' || qsign(m.v) >= 0 === qsign(p.ans) >= 0)) push(numKey(p, m.v) + tail(m, m.x)); });
    const st = moneyFam(p) ? Q(1, 10) : isInt(p.ans) ? ONE : places(p.ans) >= 0 ? Q(1, 10 ** Math.max(1, places(p.ans))) : Q(1, Number(p.ans.d));
    const near = d => { const v = qadd(p.ans, qmul(st, Q(d))); return qsign(v) === qsign(p.ans) && v.n !== 0n ? numKey(p, v) + tail() : null; };
    [1, -1, 2, -2, 3].forEach(d => { const h = near(d); if (out.length < 3 && h) push(h); });
    if (p.fam === 'rowOffB') {                 /* "none" in words as long as the choices beside it, the key never the one shortest or longest */
      const k = plainLen(seen[0]), W = out.slice(0, 3).filter(h => h !== 'none').map(plainLen), lo = Math.min(k, ...W), hi = Math.max(k, ...W);
      const t = noneFit(p, k < Math.min(...W) ? lo : k > Math.max(...W) ? k : lo, k < Math.min(...W) ? k : hi), i = out.indexOf('none');
      if (i >= 0) out[i] = t; }
    return balance(out, seen[0], near);
  } else if (p.kind === 'tab' || p.kind === 'tab3') {
    F[p.fam].models(p).forEach(m => { if (m.vs.every(fits)) push(tabKey(p, m.vs)); });
    const near = d => tabKey(p, p.ans.map((v, k) => k === p.ans.length - 1 ? qadd(v, Q(d)) : v));
    [1, -1, 2].forEach(d => { if (out.length < 3) push(near(d)); });
    return balance(out, seen[0], near);
  } else if (p.kind === 'two') {
    F.twoK.models(p).forEach(m => push(twoKey(p, m.vs)));
    const near = d => twoKey(p, [p.kA, qadd(p.kB, Q(d))]);
    [1, -1, 2].forEach(d => { if (out.length < 3) push(near(d)); });
    return balance(out, seen[0], near);
  } else if (p.kind === 'eq') {
    /* Q12(b) with a constant that is not whole: its key prints two forms (ruling 14), so each wrong answer does too — the same number
       as a decimal and as a fraction — and the key is never the one longest (ruling 30) */
    if (p.fam === 'eqSolve' && !isInt(p.k0)) {
      const fr = v => fracS(qabs(v)), Y = vi(p.y), Xv = vi(p.x), two = z => {
        if (z.b.n !== 0n) return M(Y + ' = ' + Xv + (qsign(z.b) < 0 ? ' − ' : ' + ') + n(qabs(z.b))) + ', or ' + M(Y + ' = ' + Xv + (qsign(z.b) < 0 ? ' − ' : ' + ') + fr(z.b));
        const c = qdiv(ONE, z.m); if (!isInt(c) && places(c) >= 0) return M(Y + ' = ' + Xv + ' ÷ ' + n(c)) + ', or ' + eqKey(p, z.m);
        return !isInt(z.m) && places(z.m) >= 0 ? M(Y + ' = ' + n(z.m) + Xv) + ', or ' + M(Y + ' = (' + fr(z.m) + ')' + Xv) : null; };
      F[p.fam].models(p).forEach(z => { const h = two(z); if (h) push(h); });
      [1, -1, 2, -2].forEach(d => { const c = qadd(p.k0, Q(d)); if (out.length < 3 && qsign(c) > 0) { const h = two({ m: qdiv(ONE, c), b: ZERO }); if (h) push(h); } });
      return out; }
    F[p.fam].models(p).forEach(z => push(eqKeyL(p, z)));
    [{ m: qadd(p.k, ONE), b: ZERO }, { m: qmul(p.k, Q(2)), b: ZERO }, { m: qsub(p.k, ONE), b: ZERO }].forEach(z => { if (out.length < 3 && z.m.n !== 0n) push(eqKeyL(p, z)); });
    const stp = isInt(p.k) ? ONE : places(p.k) >= 0 ? Q(1, 10 ** places(p.k)) : Q(1, Number(p.k.d));
    return balance(out, seen[0], d => { const m = qadd(p.k, qmul(stp, Q(d))); return qsign(m) === qsign(p.k) && m.n !== 0n ? eqKeyL(p, { m, b: ZERO }) : null; });
  }
  return out;
}

const api = { F, MC, choices, keyHtml, feedback, numFeedback, tabFeedback, twoFeedback, eqFeedback, mcFeedback, selectFeedback, mcSolution, solution, clean, joinSays,
  arith, SELWHY, scaleWords, scaleNums, lgWrongs, lgChoices, lgExit, lgLine, lgSolution, lgWalk, lgRungs, lgCheck, lgPts, studentLine, sameLine, sl, numKey, tabKey, twoKey, eqKey, eqKeyL, one, qtyU, g4Point, kMul };
const walkApi = { steps: walk, stepsMC: walkMC, stepsLG: lgWalk, readNum: E.readNum };
/* the help's words and pictures (help.js): Hints 1–3, the walkthrough and the coach's lines, to the help standard */
const HELP = node ? (() => { try { return require('./help.js'); } catch (e) { if (e.code === 'MODULE_NOT_FOUND') return null; throw e; } })() : root.Help;
if (HELP) HELP(api, walkApi);
if (node) module.exports = Object.assign({}, api, { Walk: walkApi }); else { root.Coach = api; root.Walk = walkApi; }
})(this);
