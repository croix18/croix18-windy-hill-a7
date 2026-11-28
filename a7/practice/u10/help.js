/* A7 Unit 10 practice: the help's words and pictures, to the help standard (Windmill practice/kit/HELP_STANDARD.md).
   coach.js calls this at its end — help(api, walkApi) — so the unit's checks read exactly what a student reads. For each family:
     notice  Hint 1: the kind of problem and its one idea, in the lessons' words (a7/build/u10/l01–l10.py: rate of change, linear
             relationship, proportional relationship, slope, rise, run, slope triangle, y-intercept, slope-intercept form,
             coefficient of x); every term tappable, its definition shown only on a tap; two or three sentences, then a picture
             that uses the question's given numbers only (or numbers of its own), never its answer
     first   Hint 2: the first move and its Why:
     sol     Hint 3 (the coach's lines): one move a line — Do, Why:, the line that results — ending with a check
     walk    Step by step with me (the coach's): one question a step, every wrong option's reason naming its misconception
     coach   the named mistakes, "That is what you get if you … ." (the coach's words), the terms made tappable here.
   The glossary is the card's (V.md, "The glossary entry", 27 Nov 2026): word, def (15 words or fewer), more, ex (a worked example
   with numbers of its own — never a question's of the paper, a lesson or this page: engine.js GLOSS_EX keeps the page off them),
   watch, sym, say, see. Multiplication is parentheses or a dot, never ×. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports;
const E = node ? require('./engine.js') : root.Practice;
const X = node ? require('../kit/explain.js') : root.Kit.X;
const FG = node ? require('./fig.js') : root.Fig;
const { Q, qadd, qsub, qmul, qdiv, qneg, qabs, qeq, qnum, qsign, isInt, numStr, fracS, nHtml, fHtml, M, vi, pairH, pairT, lineH, ZERO, ONE } = E;
const n = numStr;
const c1 = h => X.c(1, h), c2 = h => X.c(2, h), c3 = h => X.c(3, h);
let C0 = null;

/* ------------------------------------------------------------------ the glossary and its cards (27 Nov 2026)
   A tapped term opens its card (kit explain.js X.card; Croix, 27 Nov 2026: "I would like a card to pop up that's the definition
   and everything else in depth about the word"; the contract is V.md's "The glossary entry"). def is the lead line, the lessons'
   own definitions (the vocabulary of 10.01, 10.02+03 and 10.05 and the Reference Sheet's section 8); more says what it means;
   sym the rule in symbols; ex one worked example, with a picture where one helps; watch the common mistake; see the related words.
   Every example's numbers are the card's own: no lesson's, the review's or the paper's (shown.js, and the lines through its point
   pairs and its tables), and no question's on this page (engine.js GLOSS_EX keeps the page off them). Every Watch out is the
   lead's standard of 27 Nov 2026: what to do, as an instruction; then the right result next to the wrong one, joined by "not";
   a reason only with "because" and its arithmetic; at most two mistakes, two as two short items; every item 25 words or fewer.
   u10_check.js proves every example's arithmetic and every claim a card makes, and reads every card's picture back. */
const G = E.GLOSS_EX;
const GLn = k => ({ m: Q(G[k][0][0], G[k][0][1]), b: Q(G[k][1]) });           /* a card's line, from its numbers */
const lp = (k, o) => M(lineH(GLn(k), o));                                   /* y = (2/3)x + 2, as the help writes it */
const fq = (p, q) => M((p < 0 ? '−' : '') + E.fr(String(Math.abs(p)), String(q)));   /* a fraction as math: 3/2, −1/2 */
const mm = h => M(h);
const two = (a, b) => '<ul><li>' + a + '</li><li>' + b + '</li></ul>';         /* a Watch out of two mistakes: two short items */
const gPlane = (o, cap) => X.fig(FG.helpPlane(o), cap);
const riseRunPic = which => gPlane({ w: { x0: 0, x1: 6, y0: 0, y1: 9, ys: 1 }, lines: [GLn('riseRun')], tri: { p: [Q(2), Q(5)], q: [Q(4), Q(2)], rise: 'rise −3', run: 'run 2' },
    marks: [{ x: Q(2), y: Q(5) }, { x: Q(4), y: Q(2) }], label: 'The line through (2, 5) and (4, 2), with a slope triangle between them: a rise of −3, which goes down 3, and a run of 2.' },
  which === 'rise' ? 'From (2, 5) to (4, 2), the ' + c1('rise') + ' goes down 3: −3.' : 'From (2, 5) to (4, 2), the ' + c2('run') + ' goes right 2.');
/* the review's ruling 53 (28 Nov 2026): a card's What it means, In symbols, Example and Watch out (its pictures above all) are made
   the first time the card is read, then kept — not as the page loads. Each is written below as () => its text; lazyCard makes it a
   field that reads as that text, the same words and pictures as before */
const lazyCard = o => { Object.keys(o).forEach(id => { const e = o[id]; Object.keys(e).forEach(f => { if (typeof e[f] !== 'function') return;
  const make = e[f]; let v, done = false;
  Object.defineProperty(e, f, { enumerable: true, configurable: true, get() { if (!done) { v = make(); done = true; } return v; }, set(x) { v = x; done = true; } }); }); });
  return o; };
X.gloss(lazyCard({
  rateChange: { word: 'rate of change', def: 'the amount y changes for every 1 unit that x increases',
    more: () => 'In a linear relationship, the rate of change is the same between every two pairs. To find the rate of change, divide the change in y by the change in x. On a graph, the rate of change is the slope.',
    sym: () => 'rate of change = (change in ' + vi('y') + ') ÷ (change in ' + vi('x') + ')',
    ex: () => 'The pairs (1, 9) and (3, 15): ' + mm('(15 − 9) ÷ (3 − 1) = 6 ÷ 2 = 3') + '. y goes up 3 for every 1 unit of x.' +
      X.fig(FG.tabPic({ xs: [Q(1), Q(3)], ys: [Q(9), Q(15)], names: ['x', 'y'], over: true, arcs: [{ i: 0, j: 1, row: 'x', t: '+2' }, { i: 0, j: 1, row: 'y', t: '+6' }], label: 'A table with the pairs (1, 9) and (3, 15): x goes up 2 and y goes up 6.' }),
        c2('x goes up 2') + ' and ' + c1('y goes up 6') + ': ' + mm('6 ÷ 2 = 3') + ' for every 1 unit.'),
    watch: () => 'Divide the change in y by the change in x. From (1, 9) to (3, 15), the rate of change is ' + mm('6 ÷ 2 = 3') + ', not 6.',
    see: ['slope', 'linear'] },
  linear: { word: 'linear relationship', def: 'a relationship with a constant rate of change; its graph is a straight line',
    more: () => 'Every time x goes up by the same amount, y changes by the same amount. The graph is a straight line. The equation can be written ' + mm(vi('y') + ' = ' + vi('m') + vi('x') + ' + ' + vi('b')) + '.',
    ex: () => 'The pairs (0, 2), (1, 8) and (2, 14): y goes up 6 every time x goes up 1. The rate of change is the same, so the relationship is linear: ' + lp('linear') + '.' +
      X.fig(FG.tabPic({ xs: [ZERO, ONE, Q(2)], ys: [Q(2), Q(8), Q(14)], names: ['x', 'y'], over: true, arcs: [{ i: 0, j: 1, row: 'x', t: '+1' }, { i: 0, j: 1, row: 'y', t: '+6' }, { i: 1, j: 2, row: 'x', t: '+1' }, { i: 1, j: 2, row: 'y', t: '+6' }],
        label: 'A table with the pairs (0, 2), (1, 8) and (2, 14): each time x goes up 1, y goes up 6.' }), 'Each time ' + c2('x goes up 1') + ', ' + c1('y goes up 6') + '.'),
    watch: () => 'Check y when x is 0 before you call a linear relationship proportional. In ' + lp('linear') + ', y is 2, not 0.',
    see: ['rateChange', 'proportional'] },
  proportional: { word: 'proportional relationship', def: 'a linear relationship in which y is 0 when x is 0',
    more: () => 'A proportional relationship is linear, and y is 0 when x is 0. The graph is a straight line through the origin, (0, 0). The equation is ' + mm(vi('y') + ' = ' + vi('p') + vi('x')) + ', with no number added.',
    sym: () => mm(vi('y') + ' = ' + vi('p') + vi('x')),
    ex: () => lp('propYes') + ' is proportional: when x is 0, y is ' + mm(E.fr('2', '3') + '(0) = 0') + '. ' + lp('propNo') + ' is not: when x is 0, y is 2.' +
      gPlane({ w: { x0: -1, x1: 6, y0: -1, y1: 7, ys: 1 }, lines: [Object.assign(GLn('propYes'), { cls: 'ln1 xs1' }), Object.assign(GLn('propNo'), { cls: 'ln1 xs2 xdash' })], marks: [{ x: ZERO, y: ZERO, t: '(0, 0)', below: true }],
        label: 'Two lines with slope 2/3: y = (2/3)x passes through the origin, and y = (2/3)x + 2 crosses the y-axis at 2.' }, 'The ' + c1('solid line') + ' passes through the ' + c3('origin') + '. The ' + c2('dashed line') + ' crosses the y-axis at 2.'),
    watch: () => two('Check that y is 0 when x is 0. In ' + lp('propNo') + ', y is 2, not 0, so the relationship is not proportional.',
      'Check for a straight line, not only a graph through (0, 0). A curve through (0, 0) is not proportional.'),
    see: ['linear', 'origin'] },
  slope: { word: 'slope', def: 'a line’s rate of change: the change in y divided by the change in x',
    more: () => 'The slope, m, tells how steep a line is and which way the line goes. A line that rises from left to right has a positive slope, and a line that falls has a negative slope. Any two points on the line give the same slope.',
    sym: () => vi('m') + ' = (change in ' + vi('y') + ') ÷ (change in ' + vi('x') + ')',
    ex: () => 'Through (2, 4) and (4, 7): ' + mm('(7 − 4) ÷ (4 − 2) = 3 ÷ 2 = ' + E.fr('3', '2')) + '. The line goes up 3 for every 2 units to the right.' +
      gPlane({ w: { x0: 0, x1: 5, y0: 0, y1: 9, ys: 1 }, lines: [GLn('slope')], tri: { p: [Q(2), Q(4)], q: [Q(4), Q(7)], rise: 'rise 3', run: 'run 2' }, marks: [{ x: Q(2), y: Q(4) }, { x: Q(4), y: Q(7) }],
        label: 'The line through (2, 4) and (4, 7), with a slope triangle between them: a rise of 3 and a run of 2.' }, 'The ' + c1('rise, 3') + ', over the ' + c2('run, 2') + ', is ' + fq(3, 2) + '.'),
    watch: () => two('Put the change in y on top. From (2, 4) to (4, 7), the slope is ' + fq(3, 2) + ', not ' + fq(2, 3) + '.',
      'Subtract both changes in the same order. ' + mm('(7 − 4) ÷ (4 − 2) = ' + E.fr('3', '2')) + ', not ' + mm('(7 − 4) ÷ (2 − 4) = −' + E.fr('3', '2')) + '.'),
    see: ['rise', 'run', 'rateChange', 'slopeTri'] },
  rise: { word: 'rise', def: 'the vertical change between two points on a line',
    more: () => 'The rise is how far up or down you go from one point to the other. Going up is a positive rise, and going down is a negative rise.',
    ex: () => 'From (2, 5) to (4, 2), the rise is ' + mm('2 − 5 = −3') + ': down 3.' + riseRunPic('rise'),
    watch: () => two('Write a minus sign when the rise goes down. From (2, 5) to (4, 2), the rise is −3, not 3.',
      'Read the scales first. On a y-axis that counts by 10, a rise of 2 squares is 20, not 2.'),
    see: ['run', 'slope'] },
  run: { word: 'run', def: 'the horizontal change between two points on a line',
    more: () => 'The run is how far across you go from one point to the other. Going to the right is a positive run. The slope is the rise over the run.',
    ex: () => 'From (2, 5) to (4, 2), the run is ' + mm('4 − 2 = 2') + ': right 2. With the rise of −3, the slope is ' + mm('−3 ÷ 2 = −' + E.fr('3', '2')) + '.' + riseRunPic('run'),
    watch: () => 'Put the run on the bottom. A rise of −3 and a run of 2 give a slope of ' + fq(-3, 2) + ', not ' + fq(-2, 3) + '.',
    see: ['rise', 'slope'] },
  yint: { word: 'y-intercept', say: 'WY IN-ter-sept', def: 'the value of y where a line crosses the y-axis, when x is 0',
    more: () => 'The line passes through (0, b), where b is the y-intercept. In a story, the y-intercept is the start: the amount when x is 0.',
    ex: () => lp('yint') + ' crosses the y-axis at (0, −4), so its y-intercept is −4.' +
      gPlane({ w: { x0: -2, x1: 4, y0: -6, y1: 4, ys: 1 }, lines: [GLn('yint')], marks: [{ x: ZERO, y: Q(-4), t: '(0, −4)' }], label: 'The line y = 2x − 4 crosses the y-axis at (0, −4).' },
        'The line crosses the y-axis at ' + c3('(0, −4)') + '.'),
    /* the review's ruling 41: a line whose slope is not the x-axis's number, so the mistake is plainly the x-axis read for b */
    watch: () => two('Read b on the y-axis, not the x-axis. ' + lp('yintW') + ' crosses the x-axis at (2, 0), but b is −6, not 2.',
      'Keep the sign of b. In ' + lp('yintW') + ', b is −6, not 6.'),
    see: ['slopeInt', 'slope'] },
  slopeInt: { word: 'slope-intercept form', def: 'the form y = mx + b, where m is the slope and b is the y-intercept',
    more: () => 'An equation in slope-intercept form shows the slope and the y-intercept. The y-intercept may come first: ' + mm(vi('y') + ' = ' + vi('b') + ' + ' + vi('m') + vi('x')) + ' is the same form. A story uses its own letters, like ' + lp('story', { y: 'c', x: 'n' }) + '.',
    sym: () => mm(vi('y') + ' = ' + vi('m') + vi('x') + ' + ' + vi('b')),
    ex: () => 'In ' + lp('slopeInt') + ', the slope is −4 and the y-intercept is 6. ' + lp('slopeInt', { first: true }) + ' is the same equation.',
    watch: () => 'Take the slope from the coefficient of x, even when b comes first. In ' + lp('slopeInt', { first: true }) + ', the slope is −4, not 6.',
    see: ['slope', 'yint', 'coefX'] },
  coefX: { word: 'coefficient of x', say: 'koh-uh-FISH-uhnt', def: 'the number x is multiplied by: in y = mx + b, the slope m',
    more: () => 'In ' + mm('7' + vi('x')) + ', x is multiplied by 7, so the coefficient of x is 7. In slope-intercept form, the coefficient of x is the slope, m. A minus sign in front of the number is part of the coefficient.',
    ex: () => 'In ' + lp('coefX', { first: true }) + ', the coefficient of x is ' + fq(-1, 2) + ', so the slope is ' + fq(-1, 2) + '.',
    watch: () => 'Keep the minus sign with the coefficient. In ' + lp('coefX', { first: true }) + ', the coefficient of x is ' + fq(-1, 2) + ', not ' + fq(1, 2) + '.',
    see: ['slope', 'slopeInt'] },
  slopeTri: { word: 'slope triangle', def: 'a right triangle on a line; its sides are the rise and the run',
    more: () => 'A slope triangle’s vertical side is the rise, and its horizontal side is the run. On one line, every slope triangle has the same rise over run. A larger one is the small one scaled: multiply both sides by the same number.',
    ex: () => 'On a line with slope ' + fq(3, 5) + ', a triangle with a run of 5 has a rise of 3, and one with a run of 10 has a rise of 6: ' + mm('3 ÷ 5 = 6 ÷ 10') + '.' +
      X.fig(FG.triPair({ a: 3, b: 5, rise: 3, run: 5, bigRise: '6', bigRun: '10', label: 'Two slope triangles with slope 3/5: a rise of 3 and a run of 5, and a rise of 6 and a run of 10.' }), 'Both ' + c1('rises') + ' over their ' + c2('runs') + ' are ' + fq(3, 5) + '.'),
    watch: () => 'Multiply both sides by the same number. When the run 5 becomes 10, the rise 3 becomes 6, not 8, because ' + mm('5 · 2 = 10') + ' and ' + mm('3 · 2 = 6') + '.',
    see: ['rise', 'run', 'slope'] },
  origin: { word: 'origin', def: 'the point (0, 0), where the x-axis and the y-axis cross',
    more: () => 'At the origin, x is 0 and y is 0. The line of a proportional relationship passes through the origin.',
    ex: () => lp('origin') + ' passes through (0, 0), because ' + mm('6(0) = 0') + '.',
    watch: () => 'Start a graph at the origin only when b is 0. ' + lp('linear') + ' crosses the y-axis at (0, 2), not at (0, 0).',
    see: ['proportional', 'yint'] }
}));

/* ------------------------------------------------------------------ rendering */
const GW = X.gloss({});
const capS = s => s.charAt(0).toUpperCase() + s.slice(1);
/* a sentence's first letter made a capital, a tappable term's too ("[[slope]] is …" reads "Slope is …") */
const capT = s => { const m = /^\[\[([A-Za-z0-9]+)(?:\|([^\]]+))?\]\]/.exec(s);
  if (!m) return capS(s);
  return '[[' + m[1] + '|' + capS(m[2] || (GW[m[1]] ? GW[m[1]].word : m[1])) + ']]' + s.slice(m[0].length); };
const why = s => s ? ' <span class="xwhy"><b>Why:</b> ' + capT(s) + '</span>' : '';
const line = l => { const o = Object.assign({}, l, { say: X.teach((l.say || '') + why(l.why) + (l.pic || ''), 'def') }); delete o.why; delete o.pic; return o; };
function stepOut(s) {
  const o = Object.assign({}, s, { ask: X.teach(s.ask, 'def') });
  if (s.opts) o.opts = s.opts.map(p => Object.assign({}, p, { label: X.teach(p.label, 'plain'), why: X.teach(p.why, 'plain') }));
  if (s.hint) o.hint = X.teach(s.hint, 'plain');
  return o;
}
const noFig = h => String(h).replace(/<figure[\s\S]*?<\/figure>/g, '');
const tap = s => X.teach(s, 'tap');

/* ------------------------------------------------------------------ pictures of the question's own givens (never its answer) */
const tabOf = (xs, ys, names, o) => FG.tabPic(Object.assign({ xs, ys, names: names || ['x', 'y'] }, o || {}));
const winAround = (pts, pad, origin) => { const xs = pts.map(p => qnum(p[0])).concat(origin ? [0] : []), ys = pts.map(p => qnum(p[1])).concat(origin ? [0] : []);
  const lo = Math.min(...ys), hi = Math.max(...ys), sp = hi - lo + 2 * pad, st = sp > 28 ? 5 : sp > 14 ? 2 : 1;
  return { x0: Math.floor(Math.min(...xs)) - pad, x1: Math.ceil(Math.max(...xs)) + pad, y0: st * Math.floor((lo - pad) / st), y1: st * Math.ceil((hi + pad) / st), ys: st }; };
const triBetween = (P1, P2) => { const up = qsign(qsub(P2[1], P1[1])) >= 0; return { p: P1, q: P2, rise: 'rise', run: 'run' }; };
function pointsPic(P1, P2, cap, withLine) {
  const w = winAround([P1, P2], withLine ? 2 : 1, true);
  return X.fig(FG.helpPlane({ w, lines: withLine ? [E.lineThrough(P1, P2)] : [], tri: withLine ? triBetween(P1, P2) : null, marks: [{ x: P1[0], y: P1[1], t: pairT(P1[0], P1[1]) }, { x: P2[0], y: P2[1], t: pairT(P2[0], P2[1]) }],
    label: 'The points ' + pairT(P1[0], P1[1]) + ' and ' + pairT(P2[0], P2[1]) + (withLine ? ', the line through them and a slope triangle between them: its rise is the change in y and its run is the change in x.' : ' on the coordinate plane.') }), cap);
}
const twoArcs = (xn, yn) => [{ i: 0, j: 1, row: 'x', t: xn }, { i: 0, j: 1, row: 'y', t: yn }];

/* ------------------------------------------------------------------ the families: terms (named in Hint 1), Hint 1, Hint 2, picture */
const SPEC = {};
SPEC.start0 = { terms: ['linear', 'rateChange', 'proportional'], pic: true,
  notice: p => 'This table shows a [[linear]] with no pair for x = 0. Find the [[rateChange]], then go back to x = 0 at the rate of change. It is also [[proportional|proportional]] only when y is 0 when x is 0.' +
    X.fig(tabOf([ZERO].concat(p.xs), ['?'].concat(p.ys), null, { hi: 0, over: true, arcs: [{ i: 1, j: 2, row: 'x', t: '+' + n(qsub(p.xs[1], p.xs[0])) }, { i: 1, j: 2, row: 'y', t: (qsign(qsub(p.ys[1], p.ys[0])) < 0 ? '' : '+') + n(qsub(p.ys[1], p.ys[0])) }], label: 'The table with a pair added for x = 0, its y unknown. Between the first two pairs, x goes up ' + n(qsub(p.xs[1], p.xs[0])) + ' and y changes by ' + n(qsub(p.ys[1], p.ys[0])) + '.' }),
      'The ' + c3('boxed pair') + ' has x = 0. Find the ' + c1('change in y') + ' for each ' + c2('change in x') + ', then go back.'),
  first: p => C0.F.start0.sol(p)[0] };
SPEC.selProp = { mc: true, terms: ['linear', 'proportional'], pic: true,
  notice: x => 'Each one is a [[linear]]. It is also [[proportional|proportional]] when y is 0 when x is 0. Put x = 0 into each equation or description.' +
    X.fig(FG.helpPlane({ w: { x0: -1, x1: 4, y0: -2, y1: 12, ys: 2 }, lines: [{ m: Q(4), b: ZERO, cls: 'ln1 xs1' }, { m: Q(4), b: ONE, cls: 'ln1 xs2 xdash' }], marks: [{ x: ZERO, y: ZERO, t: '(0, 0)', below: true }], label: 'Two lines with slope 4: y = 4x passes through the origin, and y = 4x + 1 crosses the y-axis at 1.' }),
      c1('y = 4x') + ' is 0 when x is 0. ' + c2('y = 4x + 1') + ' is 1 when x is 0.'),
  first: x => ({ say: 'Start with option A. Put x = 0 into it and find y.', why: 'a proportional relationship passes through the origin, where y is 0 when x is 0.' }) };
SPEC.graphProp = { mc: true, terms: ['proportional', 'origin'], pic: true,
  notice: x => 'A [[proportional]] is linear: its graph is a straight line, or points on one. That line passes through the [[origin]], (0, 0). Check each graph for both.' +
    X.fig(FG.threePic(), 'Only the ' + c1('first') + ' is proportional: straight, and through (0, 0).'),
  first: x => ({ say: 'Look at graph A. Is it a straight line, or points on one?', why: 'a proportional relationship is linear first, so its graph is straight.' }) };
SPEC.slope2 = { terms: ['slope', 'rise', 'run'], pic: true,
  notice: p => 'This asks for the [[slope]] of the line through two points. Slope is the change in y divided by the change in x: [[rise]] over [[run]]. Subtract in the same order.' +
    pointsPic(p.P1, p.P2, 'The ' + c1('rise') + ' is the change in y, and the ' + c2('run') + ' is the change in x.', true),
  first: p => C0.F.slope2.sol(p)[0] };
SPEC.slopeTab = { terms: ['slope', 'rateChange'], pic: true,
  notice: p => 'The [[slope]] is the [[rateChange]] of the line. The steps in x may not be the same. Divide each change in y by its own change in x.' +
    X.fig(tabOf(p.xs, p.ys, null, { over: true, arcs: twoArcs('change in x', 'change in y') }), 'Under the table, the ' + c2('change in x') + '; over it, the ' + c1('change in y') + ', for the same two pairs.'),
  first: p => C0.F.slopeTab.sol(p)[0] };
SPEC.fallA = { terms: ['slope', 'rateChange'], pic: true,
  notice: p => 'Read the scales first: one square up the side is ' + E.numStr(Q(p.ys)) + ' ' + p.st.yu + '. The [[slope]] is the [[rateChange]], from the two marked points. ' + (p.st.dir > 0 ? 'An amount that goes up has a positive slope.' : 'An amount that goes down has a negative slope.') +
    X.fig(FG.helpPlane({ w: p.prm && { x0: 0, x1: p.prm.w[0], y0: 0, y1: p.prm.w[1], ys: p.ys }, story: true, names: [p.st.xname, p.st.yname], lines: [{ m: p.l.m, b: p.l.b }], tri: { p: p.P1, q: p.P2, rise: 'rise', run: 'run' }, marks: [{ x: p.P1[0], y: p.P1[1], t: pairT(p.P1[0], p.P1[1]) }, { x: p.P2[0], y: p.P2[1], t: pairT(p.P2[0], p.P2[1]) }], label: 'The graph with its two marked points, ' + pairT(p.P1[0], p.P1[1]) + ' and ' + pairT(p.P2[0], p.P2[1]) + ', and a slope triangle between them.' }),
      'Between the marked points, the ' + c1('rise') + ' goes ' + (p.st.dir > 0 ? 'up' : 'down') + ' and the ' + c2('run') + ' goes right.'),
  first: p => C0.F.fallA.sol(p)[0] };
SPEC.fallB = { mc: true, terms: ['slope', 'rateChange'], pic: false,
  notice: x => 'The [[slope]] is a [[rateChange]]: its unit is the y-unit per x-unit, ' + x.st.yu + ' per ' + x.st.x1 + '. ' + (x.st.dir > 0 ? 'An amount that goes up has a positive slope.' : 'An amount that goes down has a negative slope.'),
  first: x => x.st.dir > 0 ? { say: 'Look at the line: it rises from left to right, so the slope you found in part (a) is positive.', why: 'a positive slope says the amount goes up for every 1 ' + x.st.x1 + '.' }
    : { say: 'Look at the line: it falls from left to right, so the slope you found in part (a) is negative.', why: 'a negative slope says the amount goes down for every 1 ' + x.st.x1 + '.' } };
SPEC.tri = { terms: ['slopeTri', 'rise', 'run'], pic: true,
  notice: p => 'Every [[slopeTri]] on one line has the same [[rise]] over [[run]]. Find how many times larger the new side is. Then scale the other side the same way.' +
    X.fig(FG.triPair({ a: p.a, b: p.b, rise: p.a, run: p.b, bigRise: p.giveH ? '?' : String(p.V), bigRun: p.giveH ? String(p.H) : '?', label: 'The small slope triangle with a rise of ' + p.a + ' and a run of ' + p.b + ', and the larger triangle on the same line with ' + (p.giveH ? 'a run of ' + p.H : 'a rise of ' + p.V) + ' and the other side unknown.' }),
      'The two triangles are similar: the ' + c1('rises') + ' and the ' + c2('runs') + ' are scaled by the same number.'),
  first: p => C0.F.tri.sol(p)[0] };
/* the review's ruling 42 (28 Nov 2026), a line to graph's ladder: Hint 1 marks only the start, (0, b), on the question's own grid,
   with the slope's move in words; Hint 2 adds the move to the second point; Hint 3 draws the line (the kit draws the key under its
   steps). Never the line drawn before Hint 3 */
const gridW = p => ({ x0: p.grid.x[0], x1: p.grid.x[1], y0: p.grid.y[0], y1: p.grid.y[1], ys: p.grid.ys || 1 });
const moveOf = (p, ctx) => { const S = [ZERO, p.l.b], P = C0.lgHelpPt(p, ctx), up = qabs(qsub(P[1], p.l.b)), dn = qsign(qsub(P[1], p.l.b)) < 0;
  return { S, P, rise: (dn ? 'down ' : 'up ') + n(up), run: 'right ' + n(P[0]) }; };
const movePic = (p, ctx) => { const mv = moveOf(p, ctx), story = p.fam === 'graphStory';
  return X.fig(FG.helpPlane({ w: gridW(p), story, names: story ? [p.grid.xname, p.grid.yname] : null, tri: { p: mv.S, q: mv.P, rise: mv.rise, run: mv.run },
      marks: [{ x: mv.S[0], y: mv.S[1], t: pairT(mv.S[0], mv.S[1]) }, { x: mv.P[0], y: mv.P[1], t: pairT(mv.P[0], mv.P[1]) }],
      label: 'The start, ' + pairT(mv.S[0], mv.S[1]) + ', and the move with the slope, ' + mv.rise + ' and ' + mv.run + ', to ' + pairT(mv.P[0], mv.P[1]) + '. No line is drawn yet.' }),
    'From ' + c3(pairT(mv.S[0], mv.S[1])) + ', go ' + c1(mv.rise) + ' and ' + c2(mv.run) + ', to ' + c3(pairT(mv.P[0], mv.P[1])) + '.'); };
SPEC.graphLine = { lg: true, terms: ['slopeInt', 'yint', 'slope'], pic: true,
  notice: p => { const mv = moveOf(p, { prevOk: true });
    return 'This equation is in [[slopeInt]]. Start at the [[yint]], b, on the y-axis. Then move with the [[slope]], m: the rise up or down, the run to the right.' +
      X.fig(FG.helpPlane({ w: gridW(p), marks: [{ x: ZERO, y: p.l.b, t: pairT(ZERO, p.l.b) }], label: 'The grid, with the start, ' + pairT(ZERO, p.l.b) + ', marked on the y-axis.' }),
        'Start at ' + c3(pairT(ZERO, p.l.b)) + '. The slope says: go ' + c1(mv.rise) + ' and ' + c2(mv.run) + '.'); },
  first: (p, ctx) => Object.assign({}, C0.lgSolution(p, ctx)[1], { pic: movePic(p, ctx) }) };
SPEC.fillTab = { terms: ['yint', 'rateChange'], pic: true,
  notice: p => 'The start is the [[yint]]: the amount at 0 ' + p.sto.x + '. The [[rateChange]] is ' + C0.qty(qabs(p.l.m), p.sto.y) + ' every ' + C0.one(p.sto.x) + ', so multiply ' + n(qabs(p.l.m)) + ' by the number of ' + p.sto.x + '. Then ' + (p.sto.dir < 0 ? 'take the result from' : 'add the result to') + ' the start.' +
    X.fig(tabOf(p.xs, [p.l.b, null, null, null], [p.sto.x, p.sto.y], { hi: 0, label: 'The table to complete: at 0 ' + p.sto.x + ' the amount is the start, ' + n(p.l.b) + '; the other three are unknown.' }), 'The ' + c3('boxed pair') + ' is the start, at 0 ' + p.sto.x + '.'),
  first: p => C0.F.fillTab.sol(p)[0] };
SPEC.graphStory = { lg: true, terms: ['slope', 'yint'], pic: true,
  /* three sentences (the help standard's Hint 1): the scale's words, both a square and the numbers' step (ruling 29), close the third */
  notice: p => 'The rate is the [[slope]], and the start is the [[yint]]. Place the start on the y-axis, then move with the rate. Read the scales first: ' + C0.scaleWords(p).replace(/^E/, 'e') +
    X.fig(FG.helpPlane({ w: { x0: 0, x1: p.grid.x[1], y0: 0, y1: p.grid.y[1], ys: p.grid.ys }, story: true, names: [p.grid.xname, p.grid.yname], marks: [{ x: ZERO, y: p.l.b, t: pairT(ZERO, p.l.b) }], label: 'The story’s grid with the start, ' + pairT(ZERO, p.l.b) + ', marked on the y-axis.' }),
      'The start, ' + c3(pairT(ZERO, p.l.b)) + ', is on the y-axis.'),
  first: (p, ctx) => Object.assign({}, C0.lgSolution(p, ctx)[0], { pic: movePic(p, ctx) }) };
const stepEx = (yl, xl) => X.fig(FG.stepPic({ xs: [ZERO, ONE, Q(2)], ys: [Q(5), Q(7), Q(9)], names: [xl, yl], arcs: [{ i: 0, j: 1, row: 'x', t: '+1' }, { i: 0, j: 1, row: 'y', t: '+2' }], label: 'An example, ' + yl + ' = 2' + xl + ' + 5: at ' + xl + ' = 0 it is 5, and every 1 more adds 2.' }),
  'For ' + M(vi(yl) + ' = 2' + vi(xl) + ' + 5') + ': ' + c3('5 at 0') + ', and each 1 more ' + c1('adds 2') + '.');
SPEC.mean = { mc: true, terms: ['slope', 'yint', 'coefX'], pic: true,
  notice: x => 'The rate is the [[slope]], and the start is the [[yint]]. The slope is the [[coefX|coefficient of ' + x.sto.x + ']]; the y-intercept is the number added.' + stepEx(x.sto.y, x.sto.x),
  first: x => ({ say: 'Find ' + E.m2(x.num) + ' in the equation. Is ' + E.m2(x.num) + ' the coefficient of ' + x.sto.x + ', or the number added?', why: 'in y = mx + b, the slope m is the coefficient of x, and the y-intercept b is the number added.' }) };
SPEC.storySlope = { terms: ['slope', 'rateChange'], pic: true,
  notice: p => 'The [[slope]] is the [[rateChange]]: the change in y divided by the change in x. The steps in x are not the same, so divide by the change in x. Its unit is ' + p.sto.rate + '.' +
    X.fig(tabOf(p.xs, p.ys, [p.sto.x, p.sto.y], { over: true, arcs: twoArcs('change in x', 'change in y') }), 'Under the table, the ' + c2('change in x') + '; over it, the ' + c1('change in y') + '.'),
  first: p => C0.F.storySlope.sol(p)[0] };
SPEC.storyStart = { terms: ['yint', 'rateChange'], pic: true,
  notice: p => 'The start is the [[yint]]: the value when x is 0. The table has no pair for x = 0. Go back to x = 0 at the [[rateChange]].' +
    X.fig(tabOf([ZERO].concat(p.xs), ['?'].concat(p.ys), [p.sto.x, p.sto.y], { hi: 0, label: 'The table with a pair added for 0 ' + p.sto.x + ', its value unknown.' }), 'The ' + c3('boxed pair') + ' is the start, at 0 ' + p.sto.x + '.'),
  first: (p, ctx) => C0.F.storyStart.sol(p, ctx)[0] };
SPEC.slopeMeaning = { mc: true, terms: ['slope', 'coefX', 'rateChange'], pic: true,
  notice: x => 'The [[slope]] is the [[coefX|coefficient of ' + x.sto.x + ']]. It is the [[rateChange]]: the change in ' + x.sto.y + ' for every increase of 1 in ' + x.sto.x + '.' + stepEx(x.sto.y === 'y' ? 'y' : x.sto.y, x.sto.x),
  first: x => C0.MC.slopeMeaning.sol(x)[0] };
SPEC.graphEq = { terms: ['slopeInt', 'yint', 'slope'], pic: true,
  notice: p => 'Write the line in [[slopeInt]], y = mx + b. Read the [[yint]], b, where the line crosses the y-axis. Then find the [[slope]] between the two marked points.' +
    X.fig(FG.helpPlane({ w: { x0: -6, x1: 6, y0: -6, y1: 6, ys: 1 }, lines: [p.l], marks: [{ x: ZERO, y: p.l.b, t: 'b' }], label: 'The graph, with the point on the y-axis marked b.' }),
      c3('b') + ' is where the line crosses the y-axis.'),
  /* Hint 2 adds the slope triangle to the other marked point (ruling 42's ladder) */
  first: p => Object.assign({}, C0.F.graphEq.sol(p)[1], { pic: X.fig(FG.helpPlane({ w: { x0: -6, x1: 6, y0: -6, y1: 6, ys: 1 }, lines: [p.l], tri: { p: p.P0, q: p.P1, rise: 'rise', run: 'run' }, marks: [{ x: ZERO, y: p.l.b, t: 'b' }], label: 'The graph: the point on the y-axis marked b, and a slope triangle from it to the other marked point.' }),
      'The ' + c1('rise') + ' over the ' + c2('run') + ' is the slope.') }) };
SPEC.tableEq = { terms: ['slopeInt', 'slope', 'yint'], pic: true,
  notice: p => 'Write the line in [[slopeInt]]. Find the [[slope]] first. Then find the [[yint]]: ' + (p.has0 ? 'the pair with x = 0 gives it.' : 'substitute a point and solve for b.') +
    X.fig(tabOf(p.xs, p.ys, null, { over: true, arcs: twoArcs('change in x', 'change in y') }), 'Under the table, the ' + c2('change in x') + '; over it, the ' + c1('change in y') + '.'),
  first: p => C0.F.tableEq.sol(p)[0] };
SPEC.pointsEq = { terms: ['slopeInt', 'slope', 'yint'], pic: true,
  notice: p => 'Write the line in [[slopeInt]]. Find the [[slope]] first. Neither point is on the y-axis, so substitute a point and solve for b, the [[yint]].' +
    pointsPic(p.P1, p.P2, 'Neither ' + c3('point') + ' is on the y-axis, so b is not shown.', false),
  first: p => C0.F.pointsEq.sol(p)[0] };
SPEC.storyEq = { terms: ['slopeInt', 'slope', 'yint'], pic: true,
  notice: p => 'The rate is the [[slope]], and the start is the [[yint]]. Find the rate from the two moments, then substitute a point and solve for b. Write it in [[slopeInt]] with the question’s letters.' +
    X.fig(tabOf([p.P1[0], p.P2[0]], [p.P1[1], p.P2[1]], [p.x, p.y], { over: true, arcs: twoArcs('change in ' + p.x, 'change in ' + p.y) }), 'The two moments: the ' + c1('change in ' + p.y) + ' over the ' + c2('change in ' + p.x) + ' is the rate.'),
  first: p => C0.F.storyEq.sol(p)[0] };

/* ------------------------------------------------------------------ apply to the coach */
function help(C, W) {
  C0 = C;
  const ORIG = {};
  Object.keys(C.F).forEach(fam => { const f = C.F[fam], sp = SPEC[fam]; ORIG[fam] = f;
    C.F[fam] = Object.assign({}, f, { rule: p => tap(noFig(sp.notice(p))), sol: (p, ctx) => f.sol(p, ctx).map(line), walk: (p, ctx) => f.walk(p, ctx).filter(Boolean).map(stepOut),
      models: p => f.models(p).map(m => Object.assign({}, m, { say: tap(m.say) })), propModels: f.propModels ? p => f.propModels(p).map(m => Object.assign({}, m, { say: tap(m.say) })) : undefined });
    C.F[fam].sol.raw = f.sol; });
  Object.keys(C.MC).forEach(fam => { const f = C.MC[fam], sp = SPEC[fam];
    C.MC[fam] = Object.assign({}, f, { rule: x => tap(noFig(sp.notice(x))), sol: x => f.sol(x).map(line), walk: x => f.walk(x).map(stepOut),
      why: (x, k) => { const w = f.why(x, k); return w ? tap(w) : w; } }); });
  /* the select-all, the line to graph, the feedback lines */
  const mcSol = C.mcSolution, stMC = W.stepsMC, sf = C.selectFeedback, sw = C.SELWHY;
  C.mcSolution = x => mcSol(x).map(line);
  W.stepsMC = x => stMC(x).map(stepOut);
  C.SELWHY = (x, i) => tap(sw(x, i));
  C.selectFeedback = (x, ks, tries) => { const r = sf(x, ks, tries); if (r && r.v === 'wrong') { r.rule = tap(noFig(SPEC.selProp.notice(x))); r.what = r.what.map(tap); } return r; };
  const lgSol = C.lgSolution, lgW = C.lgWalk, lgL = C.lgLine;
  C.lgSolution = (p, ctx) => { const s = lgSol(p, ctx).map(line); return s; };
  C.lgWalk = (p, ctx) => lgW(p, ctx).map(stepOut); W.stepsLG = C.lgWalk;
  C.lgLine = (p, which, a, ctx) => tap(lgL(p, which, a, ctx));
  const fb = C.feedback; C.feedback = (p, a, ctx) => { const r = fb(p, a, ctx); if (r && r.what) r.what = r.what.map(w => tap(w)); if (r && r.rule) r.rule = tap(noFig(r.rule)); return r; };
  const mf = C.mcFeedback; C.mcFeedback = (x, k) => { const r = mf(x, k); if (r && r.rule) r.rule = tap(noFig(r.rule)); return r; };
  /* Hints 1 and 2 (and, for a line to graph, the steps too: the kit asks the unit for all three rungs) */
  C.rungs = (x, type, ctx) => { const fam = x && x.fam, sp = SPEC[fam]; if (!sp) return null;
    const notice = X.teach(sp.notice(x, ctx), 'def'), first = sp.first ? line(sp.first(x, ctx)) : null;
    if (sp.lg) return { notice, first, steps: C.lgSolution(x, ctx) };
    return first ? { notice, first } : { notice }; };
  C.help = { terms: Object.keys(SPEC).reduce((o, f) => (o[f] = SPEC[f].terms, o), {}), pics: Object.keys(SPEC).filter(f => SPEC[f].pic) };
  return C;
}
if (node) module.exports = help; else root.Help = help;
})(this);
