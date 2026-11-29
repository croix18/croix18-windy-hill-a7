/* A7 Unit 7 practice: the help's words and pictures, to the help standard (Windmill practice/kit/HELP_STANDARD.md), as Unit 10's.
   coach.js calls this at its end — help(api, walkApi) — so the unit's checks read exactly what a student reads. For each family:
     notice  Hint 1: the kind of problem and its one idea, in the lessons' words (a7/build/u7/l01–l07.py: proportional
             relationship, constant of proportionality, unit rate, origin, linear relationship, equation of a proportional
             relationship; "read the scales first"; "y ÷ x is the same for every pair"; "nothing added at the start"; "solve for",
             "isolate"); every term tappable, its definition shown only on a tap; two or three sentences, then a picture that
             uses the question's given numbers only (or numbers of its own), never its answer
     first   Hint 2: the first move and its Why:
     sol     Hint 3 (the coach's lines): one move a line — Do, Why:, the line that results — ending with a check
     walk    Step by step with me (the coach's): one question a step, every wrong option's reason naming its misconception
     coach   the named mistakes, "That is what you get if you … ." (the coach's words), the terms made tappable here.
   "slope" and "y-intercept" are on no page of Unit 7 (its standing decision 1): a steeper line is "more y for each 1 of x".
   The glossary is the card's (V.md, "The glossary entry"): word, def (15 words or fewer), more, ex (a worked example with numbers
   of its own — engine.js GLOSS_EX keeps the page off them: y = 3.4x, $5.40 for 2 pounds, y = 7x + 2), watch, sym, say, see.
   Multiplication is parentheses or a dot, never ×. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports;
const E = node ? require('./engine.js') : root.Practice;
const X = node ? require('../kit/explain.js') : root.Kit.X;
const FG = node ? require('./fig.js') : root.Fig;
const { Q, qmul, qdiv, qnum, qeq, qv, numStr, M, vi, pairT, ZERO, ONE } = E;
const n = numStr;
const c1 = h => X.c(1, h), c2 = h => X.c(2, h), c3 = h => X.c(3, h);
let C0 = null;

/* ------------------------------------------------------------------ the glossary and its cards
   def is the lead line, the lessons' own definitions (the vocabulary of 7.01–7.05+06: standing decisions 2 and 3); more says what
   it means; sym the rule in symbols; ex one worked example; watch the common mistake (the lead's Watch out standard of 27 Nov
   2026); see the related words. Every example's numbers are the card's own (GLOSS_EX): no lesson's, the paper's, or any question's
   on this page. u7_check.js proves every example's arithmetic and every claim a card makes. */
const G = E.GLOSS_EX;
const GLk = k => Q(G[k][0][0], G[k][0][1]);                                  /* 3.4, 2.7, 7 */
const mm = h => M(h);
const two = (a, b) => '<ul><li>' + a + '</li><li>' + b + '</li></ul>';
const kP = n(GLk('prop')), kR = n(GLk('rate')), kL = n(GLk('lin')), bL = n(Q(G.lin[1]));   /* "3.4", "2.7", "7", "2" */
const yP = x => n(qmul(GLk('prop'), Q(x)));                                  /* 3.4(x) */
/* a card's example (its picture drawn) built the first time the card or a check reads it, not as the unit loads (ruling 53) */
const lazyEx = o => { Object.keys(o).forEach(id => { const f = o[id].ex; if (typeof f !== 'function') return; let v;
  Object.defineProperty(o[id], 'ex', { enumerable: true, configurable: true, get: () => v === undefined ? (v = f()) : v }); }); return o; };
X.gloss(lazyEx({
  propRel: { word: 'proportional relationship', say: 'pruh-POR-shuh-nl', def: 'one quantity is always the same number times the other: y = px',
    more: 'One is always the same number times the other. A table has the same y ÷ x in every row. Its graph is a straight line through the origin, and nothing is added at the start.',
    sym: mm(vi('y') + ' = ' + vi('p') + vi('x')),
    ex: () => 'In ' + mm(vi('y') + ' = ' + kP + vi('x')) + ', y is always ' + kP + ' times x. For x = 1, 2 and 3, y is ' + yP(1) + ', ' + yP(2) + ' and ' + yP(3) + ': ' + mm(yP(3) + ' ÷ 3 = ' + kP) + '.' +
      X.fig(FG.tabPic({ xs: [ZERO, ONE, Q(2), Q(3)], ys: [ZERO, qmul(GLk('prop'), ONE), qmul(GLk('prop'), Q(2)), qmul(GLk('prop'), Q(3))], names: ['x', 'y'], hi: 0,
        label: 'A table of y = ' + kP + 'x: x 0, 1, 2 and 3; y 0, ' + yP(1) + ', ' + yP(2) + ' and ' + yP(3) + '. The pair (0, 0) is boxed.' }),
        'The ' + c3('boxed pair') + ' is (0, 0): nothing is added at the start.'),
    watch: two('Divide y by x in every row, not only the first two. In (1, ' + yP(1) + '), (2, ' + yP(2) + ') and (3, 10), ' + mm('10 ÷ 3') + ' is not ' + kP + '.',
      'Check y when x is 0. In ' + mm(vi('y') + ' = ' + kL + vi('x') + ' + ' + bL) + ', y is ' + bL + ', not 0, so the relationship is not proportional.'),
    see: ['constProp', 'origin', 'linear'] },
  constProp: { word: 'constant of proportionality', say: 'KON-stunt of pruh-por-shuh-NAL-ih-tee', def: 'the number p in y = px: y ÷ x, the same for every pair',
    more: 'The constant of proportionality is the amount of y for each 1 of x. Its unit is the y-unit per x-unit, like dollars per pound. Some books write k.',
    sym: mm(vi('p') + ' = ' + vi('y') + ' ÷ ' + vi('x')),
    ex: () => 'In ' + mm(vi('y') + ' = ' + kP + vi('x')) + ', the pair (2, ' + yP(2) + ') gives ' + mm(yP(2) + ' ÷ 2 = ' + kP) + '. The constant of proportionality is ' + kP + '.',
    watch: 'Divide y by x, not x by y. For the pair (2, ' + yP(2) + '), the constant is ' + mm(yP(2) + ' ÷ 2 = ' + kP) + ', not ' + mm('2 ÷ ' + yP(2)) + '.',
    see: ['unitRate', 'propRel', 'eqProp'] },
  unitRate: { word: 'unit rate', def: 'the amount of y for 1 of x',
    more: 'A unit rate tells how much for 1. It is like dollars for 1 pound, or miles in 1 hour. In a proportional relationship, the unit rate is the constant of proportionality.',
    ex: () => '$5.40 for 2 pounds: ' + mm('5.40 ÷ 2 = ' + E.d2(GLk('rate'))) + ', so the unit rate is $' + E.d2(GLk('rate')) + ' per pound.' +
      X.fig(FG.tabPic({ xs: [Q(2), ONE], ys: ['5.40', E.d2(GLk('rate'))], names: ['pounds', 'cost ($)'], hi: 1, label: 'A table: 2 pounds cost $5.40, and 1 pound costs $' + E.d2(GLk('rate')) + '. The pair for 1 pound is boxed.' }),
        'The ' + c3('boxed pair') + ' is the cost of 1 pound.'),
    watch: 'Divide the cost by the pounds, not the pounds by the cost. $5.40 for 2 pounds is ' + mm('5.40 ÷ 2 = ' + E.d2(GLk('rate'))) + ' dollars per pound, not ' + mm('2 ÷ 5.40') + '.',
    see: ['constProp'] },
  origin: { word: 'origin', def: 'the point (0, 0), where the x-axis and the y-axis meet',
    more: 'At the origin, x is 0 and y is 0. The graph of a proportional relationship is a straight line through the origin.',
    ex: () => mm(vi('y') + ' = ' + kP + vi('x')) + ' passes through the origin, because ' + mm(kP + '(0) = 0') + '.' +
      X.fig(FG.helpPlane({ w: { x0: 0, x1: 5, y0: 0, y1: 18, xs: 1, ys: 2 }, lines: [{ m: GLk('prop'), b: ZERO, cls: 'ln1 xs1' }], marks: [{ x: ZERO, y: ZERO, t: '(0, 0)' }, { x: Q(5), y: Q(17), t: '(5, 17)', left: true }],
        label: 'The line y = ' + kP + 'x passes through the origin, (0, 0), and through (5, 17).' }), 'The ' + c1('line') + ' passes through the ' + c3('origin') + '.'),
    watch: 'Follow a line to the y-axis, not only to its marked points. ' + mm(vi('y') + ' = ' + kL + vi('x') + ' + ' + bL) + ' meets the y-axis at (0, ' + bL + '), not at (0, 0).',
    see: ['propRel', 'linear'] },
  linear: { word: 'linear relationship', say: 'LIN-ee-er', def: 'a relationship whose graph is a straight line',
    more: 'The graph is a straight line. A number may be added at the start. It is proportional only when the line goes through the origin.',
    ex: () => mm(vi('y') + ' = ' + kL + vi('x') + ' + ' + bL) + ' is linear: its graph is a straight line. When x is 0, y is ' + bL + ', so it is not proportional.' +
      X.fig(FG.helpPlane({ w: { x0: 0, x1: 4, y0: 0, y1: 30, xs: 1, ys: 5 }, lines: [{ m: GLk('lin'), b: Q(G.lin[1]), cls: 'ln1 xs2 xdash' }], marks: [{ x: ZERO, y: Q(G.lin[1]), t: '(0, ' + bL + ')' }],
        label: 'The line y = ' + kL + 'x + ' + bL + ' is straight and meets the y-axis at (0, ' + bL + '), not at the origin.' }), 'The ' + c2('dashed line') + ' meets the y-axis at ' + c3('(0, ' + bL + ')') + '.'),
    watch: 'Check y when x is 0 before you call a linear relationship proportional. In ' + mm(vi('y') + ' = ' + kL + vi('x') + ' + ' + bL) + ', y is ' + bL + ', not 0.',
    see: ['propRel', 'origin'] },
  eqProp: { word: 'equation of a proportional relationship', def: 'y = px, with p the constant of proportionality',
    more: 'The equation multiplies x by the constant. Nothing is added. A story uses its own letters, like ' + mm(vi('c') + ' = ' + kR + vi('w')) + ' for the cost c of w pounds.',
    sym: mm(vi('y') + ' = ' + vi('p') + vi('x')),
    ex: () => 'At $' + E.d2(GLk('rate')) + ' per pound, the cost c of w pounds is ' + mm(vi('c') + ' = ' + kR + vi('w')) + '. Check: ' + mm(kR + '(2) = 5.4') + ', and 2 pounds cost $5.40.',
    watch: 'Multiply by the constant, not add the constant. At $' + E.d2(GLk('rate')) + ' per pound, ' + mm(vi('c') + ' = ' + kR + vi('w')) + ', not ' + mm(vi('c') + ' = ' + vi('w') + ' + ' + kR) + '.',
    see: ['constProp', 'propRel', 'isolate'] },
  isolate: { word: 'isolate', say: 'EYE-suh-layt', def: 'get one letter alone on one side of an equation',
    more: 'To isolate x in y = px, undo the multiplying by p. Divide both sides by p, and x is alone. This is how you solve for x.',
    sym: mm(vi('y') + ' = ' + vi('p') + vi('x')) + ', so ' + mm(vi('x') + ' = ' + vi('y') + ' ÷ ' + vi('p')),
    ex: () => 'In ' + mm(vi('c') + ' = ' + kR + vi('w')) + ', divide both sides by ' + kR + ': ' + mm(vi('w') + ' = ' + vi('c') + ' ÷ ' + kR) + '. When c is 5.40, ' + mm(vi('w') + ' = 5.40 ÷ ' + kR + ' = 2') + '.',
    watch: 'Divide both sides by the constant, not multiply. From ' + mm(vi('c') + ' = ' + kR + vi('w')) + ', ' + mm(vi('w') + ' = ' + vi('c') + ' ÷ ' + kR) + ', not ' + mm(vi('w') + ' = ' + kR + vi('c')) + '.',
    see: ['eqProp'] }
}));

/* ------------------------------------------------------------------ rendering */
const GW = X.gloss({});
const capS = s => s.charAt(0).toUpperCase() + s.slice(1);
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
const tableNames = f => f.rows.map(r => r.name);
/* the question's own table, as a picture: a blank cell "?", a money row with two decimals, one column boxed */
const tabOfFig = (f, o) => FG.tabPic(Object.assign({ xs: f.rows[0].vals.map(v => v == null ? null : v), ys: f.rows[1].vals.map(v => v == null ? null : f.rows[1].fmt === 'money' ? E.d2(v) : v), names: tableNames(f) }, o || {}));
const gridOf = p => ({ x0: 0, x1: p.grid.x[1], y0: 0, y1: p.grid.y[1], xs: p.grid.xs || 1, ys: p.grid.ys || 1 });
const winOf = f => Object.assign({ xs: 1, ys: 1 }, f.w);
/* one square across and one up, drawn a square in from both axes, so its two labels clear the axes' numbers (the Unit 7 review's
   ruling 13: both kept) */
/* one square across and one up, on whichever square its labels sit best (fig.js helpPlane) */
const scaleStep = (w, xu, yu) => ({ p: [qv(w.xs || 1), qv(w.ys || 1)], q: [qmul(Q(2), qv(w.xs || 1)), qmul(Q(2), qv(w.ys || 1))], across: xu, up: yu, scale: true });
/* the question's own numbering, for its help pictures (the Unit 7 review's ruling 13): the line to graph's every xn-th and yn-th
   line; a plane's planeSteps; the four small graphs' rule */
const lgEvery = p => [p.grid.xn || 1, p.grid.yn || 1];
const plEvery = (w, story) => { const st = FG.planeSteps({ w, story }); return [st.sx, st.sy]; };
const smEvery = f => { const st = FG.smallSteps(winOf(f)); return [st.sx, st.sy]; };
const q11W = p => ({ x0: 0, x1: p.prm.w[0], y0: 0, y1: p.prm.w[1], xs: p.prm.w[2], ys: p.prm.w[3] });
const sq = v => FG.numT(qnum(qv(v)));

/* ------------------------------------------------------------------ the families: terms (named in Hint 1), Hint 1, Hint 2, picture */
const SPEC = {};
SPEC.costTab = { terms: ['propRel', 'unitRate'], pic: true,
  notice: p => 'The cost is the same amount per ' + p.sto.u + ', so it is a [[propRel|proportional relationship]]. Find the [[unitRate]], the cost of 1 ' + p.sto.u + ', then multiply it by each number of ' + p.sto.us + '. Nothing is added at the start.' +
    X.fig(tabOfFig({ rows: [{ name: p.sto.us, vals: p.xs }, { name: 'cost ($)', vals: p.xs.map((x, i) => i === p.g ? p.T : null), fmt: 'money' }] }, { hi: p.g, label: 'The table, with the pair the question gives boxed: ' + qtyLabel(p.xs[p.g], p.sto) + ' cost $' + E.d2(p.T) + '. The other costs are unknown.' }),
      'The ' + c3('boxed pair') + ' is the one the question gives.'),
  first: p => C0.F.costTab.sol(p)[0] };
const qtyLabel = (x, sto) => n(x) + ' ' + (qeq(qv(x), ONE) ? sto.u : sto.us);
/* the review's ruling 42, a line to graph's ladder: Hint 1 marks only the start, the origin, on the question's own grid; Hint 2 adds
   the pair the question gives, with the move to it; Hint 3 draws the line (the kit draws the key under its steps). Never the line
   drawn before Hint 3 */
SPEC.graphCost = { lg: true, terms: ['propRel', 'origin'], pic: true,
  notice: p => 'The graph of a [[propRel|proportional relationship]] is a straight line through the [[origin]]: plot the origin and a pair you know. Read the scales first: ' + C0.scaleWords(p) + '.' + (C0.scaleNums(p) ? ' ' + C0.scaleNums(p) : ' Then draw the line through your two points.') +
    X.fig(FG.helpPlane({ w: gridOf(p), story: true, every: lgEvery(p), plot: 225, names: [p.grid.xname, p.grid.yname], marks: [{ x: ZERO, y: ZERO, t: '(0, 0)' }], label: 'The question’s grid, with the origin, (0, 0), marked. No line is drawn yet.' }),
      'Start at the ' + c3('origin') + ': 0 ' + p.sto.us + ' cost $0.'),
  first: (p, ctx) => { const xg = p.xs[p.g];
    return Object.assign({}, C0.lgSolution(p, ctx)[2], { pic: X.fig(FG.helpPlane({ w: gridOf(p), story: true, every: lgEvery(p), plot: 225, names: [p.grid.xname, p.grid.yname], step: { p: [ZERO, ZERO], q: [xg, p.T], across: n(xg) + ' ' + p.sto.us, up: '$' + E.d2(p.T) },
      marks: [{ x: ZERO, y: ZERO, t: '(0, 0)', below: true }, { x: xg, y: p.T, t: pairT(xg, p.T) }], label: 'The grid with the origin and the pair ' + pairT(xg, p.T) + ' marked: ' + qtyLabel(xg, p.sto) + ' across and $' + E.d2(p.T) + ' up. No line is drawn yet.' }),
      'From the ' + c3('origin') + ', go ' + c2(n(xg) + ' ' + p.sto.us + ' across') + ' and ' + c1('$' + E.d2(p.T) + ' up') + '.') }); } };
SPEC.graph4 = { mc: true, terms: ['eqProp', 'origin'], pic: true,
  notice: x => 'Read the scales first: each square up is ' + sq(x.fig.w.ys) + ', not 1. The graph of the [[eqProp|equation]] is a straight line through the [[origin]]. Find a point that makes the equation true, and the graph through it.' +
    X.fig(FG.helpPlane({ w: winOf(x.fig), every: smEvery(x.fig), step: scaleStep(x.fig.w, '1', sq(x.fig.w.ys)), marks: [{ x: ZERO, y: ZERO, t: '(0, 0)', below: true }], label: 'The four graphs’ axes: one square across is 1, and one square up is ' + sq(x.fig.w.ys) + '.' }),
      c2('One square across') + ' is 1, and ' + c1('one square up') + ' is ' + sq(x.fig.w.ys) + '.'),
  first: x => C0.MC.graph4.sol(x)[1] };
/* Q3's picture is an example of its own (never the question's ratio): 5 every 3, or the first of a few that is not the question's and
   lies inside the question's grid too (the review's ruling 27: the help names only points on the grid; a grid that counts by 0.5
   may end at 2.5) */
const EX3 = [[5, 3], [7, 4], [4, 3], [3, 2], [5, 2], [2, 1]];
const ex3 = x => { const w = x.fig.w; return EX3.find(([a, b]) => b <= +w.x1 + 1e-9 && a <= +w.y1 + 1e-9 && Math.abs(a / b - x.a / x.b) > 1e-9) || [2, 1]; };
SPEC.lines4 = { mc: true, terms: ['origin', 'unitRate'], pic: true,
  notice: x => { const [a, b] = ex3(x);
    return 'Every line passes through the [[origin]]. A rate such as ' + a + ' ' + x.sto.yu + ' every ' + b + ' ' + x.sto.xu + ' is a point on its graph: ' + b + ' ' + x.sto.xu + ' across, ' + a + ' ' + x.sto.yu + ' up. The [[unitRate]] is the distance in 1 ' + x.sto.xu.replace(/s$/, '') + '.' +
      X.fig(FG.helpPlane({ w: { x0: 0, x1: 6, y0: 0, y1: 8, xs: 1, ys: 1 }, step: { p: [ZERO, ZERO], q: [Q(b), Q(a)], across: b + ' ' + x.sto.xu, up: a + ' ' + x.sto.yu }, marks: [{ x: Q(b), y: Q(a), t: '(' + b + ', ' + a + ')' }],
        label: 'An example: ' + a + ' ' + x.sto.yu + ' every ' + b + ' ' + x.sto.xu + ' is the point (' + b + ', ' + a + '), ' + b + ' across and ' + a + ' up.' }),
        'An example: ' + c2(b + ' ' + x.sto.xu + ' across') + ' and ' + c1(a + ' ' + x.sto.yu + ' up') + ' is ' + c3('(' + b + ', ' + a + ')') + '.'); },
  first: x => C0.MC.lines4.sol(x)[0] };
SPEC.constTab = { terms: ['constProp'], pic: true,
  notice: p => 'The [[constProp]] is y ÷ x, the same for every pair. Divide the ' + p.sto.y + ' by the ' + p.sto.x + ' in a pair. Its unit is ' + p.sto.rate + '.' +
    X.fig(FG.tabPic({ xs: p.xs, ys: p.ys, names: [p.sto.x, p.sto.y], hi: 0, label: 'The table, with its first pair boxed: ' + n(p.xs[0]) + ' ' + p.sto.x + ' and ' + n(p.ys[0]) + ' ' + p.sto.y + '.' }),
      'Divide the ' + c3('boxed pair') + '’s ' + p.sto.y + ' by its ' + p.sto.x + '.'),
  first: p => C0.F.constTab.sol(p)[0] };
/* Q5's axes either way round (the review's ruling 6): a square across and up in words, and the axes' names */
const q5X = p => p.sto.flip ? E.cash(qv(p.w.xs)) : qtyLabel(qv(p.w.xs), p.sto), q5Y = p => p.sto.flip ? qtyLabel(qv(p.w.ys), p.sto) : E.cash(qv(p.w.ys));
const q5U = p => p.sto.flip ? p.sto.us + ' per dollar' : 'dollars per ' + p.sto.u;
SPEC.constGraph = { terms: ['constProp'], pic: true,
  notice: p => 'Read the scales first: each square across is ' + q5X(p) + ', and each square up is ' + q5Y(p) + '. The [[constProp]] is y ÷ x at a marked point. Its unit is ' + q5U(p) + '.' +
    X.fig(FG.helpPlane({ w: p.w, story: true, every: plEvery(p.w, true), plot: 225, names: p.sto.flip ? ['cost in dollars', p.sto.xname] : [p.sto.xname, 'cost in dollars'], lines: [{ m: p.p, b: ZERO }], step: scaleStep(p.w, q5X(p), q5Y(p)), dots: [p.P1, p.P2],
      label: 'The graph: one square across is ' + q5X(p) + ', and one square up is ' + q5Y(p) + '.' }),
      c2('One square across') + ' is ' + q5X(p) + '; ' + c1('one square up') + ' is ' + q5Y(p) + '.'),
  first: p => C0.F.constGraph.sol(p)[1] };
/* Hint 1 the idea and an example; Hint 2 a first move on the question's own axes (the review's ruling 26) */
SPEC.constMean = { mc: true, terms: ['constProp', 'unitRate'], pic: true,
  notice: x => 'The [[constProp]] is the amount of y for each 1 of x: the [[unitRate]]. Its unit is the y-unit per x-unit.' +
    X.fig(FG.tabPic({ xs: [ZERO, ONE, Q(2)], ys: [ZERO, Q(5), Q(10)], names: ['x', 'y'], over: true, arcs: [{ i: 1, j: 2, row: 'x', t: '+1' }, { i: 1, j: 2, row: 'y', t: '+5' }],
      label: 'An example table, y = 5x: each time x goes up 1, y goes up 5, and y is 0 when x is 0.' }), 'An example: for each ' + c2('1 more x') + ', ' + c1('5 more y') + '.'),
  first: x => C0.MC.constMean.sol(x)[0] };
SPEC.constNeg = { terms: ['constProp'], pic: true,
  notice: p => 'The [[constProp]] is y ÷ x, the same for every pair. Keep the signs: a constant can be negative. Divide a pair’s y by its x.' +
    X.fig(FG.tabPic({ xs: p.xs, ys: p.ys, names: ['x', 'y'], hi: 0, label: 'The table, with its first pair boxed: x is ' + n(p.xs[0]) + ' and y is ' + n(p.ys[0]) + '.' }), 'Divide the ' + c3('boxed pair') + '’s y by its x, sign and all.'),
  first: p => C0.F.constNeg.sol(p)[0] };
SPEC.selAll = { mc: true, terms: ['propRel', 'origin'], pic: true,
  notice: x => 'Use each one’s test for a [[propRel|proportional relationship]]. A table: y ÷ x is the same in every row. A graph: a straight line through the [[origin]]; a description: a steady rate with nothing added at the start.' +
    X.fig(FG.threePic(), 'Only the ' + c1('first') + ' graph is proportional: straight, and through (0, 0).'),
  first: x => ({ say: 'Start with Table A. Divide each y by its x.', why: 'a table is proportional only when y ÷ x is the same in every row.' }) };
SPEC.rowOffA = { mc: true, terms: ['propRel'], pic: true,
  notice: x => 'A table shows a [[propRel|proportional relationship]] only when y ÷ x is the same in every row. Divide each cost by its ' + x.sto.x + '. One row that differs is enough to make it not proportional.' +
    X.fig(tabOfFig({ rows: [{ name: x.sto.x, vals: x.xs }, { name: 'cost ($)', vals: x.cs, fmt: 'money' }] }, { hi: 0, label: 'The table, with its first pair boxed: ' + n(x.xs[0]) + ' ' + x.sto.x + ' cost $' + E.d2(x.cs[0]) + '.' }),
      'Divide the ' + c3('boxed pair') + '’s cost by its ' + x.sto.x + ', then do the same for every other pair.'),
  /* Hint 2 a first move, not Hint 1 again (the Unit 7 review's ruling 26): the first pair worked, then the rest the same way */
  first: x => ({ say: 'Start with the first pair: ' + M(E.d2(x.cs[0]) + ' ÷ ' + n(x.xs[0]) + ' = ' + E.d2(E.qdiv(x.cs[0], x.xs[0]))) + '. Then divide each other cost by its ' + x.sto.x + ' the same way.',
    why: 'the cost is proportional only when cost ÷ ' + x.sto.x + ' is the same for every pair.' }) };
SPEC.rowOffB = { terms: ['constProp'], pic: true,
  notice: p => 'Divide each cost by its ' + p.sto.x + ' to find the [[constProp]] the pairs share. If one pair gives a different value, that is the cost to change: use the shared constant. If every pair gives the same value, write none.' +
    X.fig(tabOfFig({ rows: [{ name: p.sto.x, vals: p.xs }, { name: 'cost ($)', vals: p.cs, fmt: 'money' }] }, { hi: 0, label: 'The table, with its first pair boxed: ' + n(p.xs[0]) + ' ' + p.sto.x + ' cost $' + E.d2(p.cs[0]) + '.' }),
      'Start with the ' + c3('boxed pair') + ': divide its cost by its ' + p.sto.x + '.'),
  first: p => C0.F.rowOffB.sol(p)[0] };
SPEC.linProp = { mc: true, terms: ['linear', 'origin'], pic: true,
  notice: x => 'Both lines are straight, so both are [[linear|linear relationships]]. A linear relationship is also proportional only when its line passes through the [[origin]]. Follow each line to the y-axis.' +
    X.fig(FG.threePic(), 'The ' + c1('first') + ' line passes through (0, 0); the ' + c2('second') + ' misses it.'),
  first: x => ({ say: 'Start with line A: follow it down to the y-axis, and read where it meets it.', why: 'a line through the origin meets the y-axis at (0, 0); any other meets it above or below.' }) };   /* a first move, not Hint 1 again (the review's rulings 7 and 26) */
SPEC.eqTab = { terms: ['eqProp', 'constProp'], pic: true,
  notice: p => 'The [[eqProp|equation of a proportional relationship]] is y = px, with nothing added. Find the [[constProp]] p: ' + p.y + ' ÷ ' + p.x + ' in a pair. Write it with the question’s letters, ' + p.y + ' and ' + p.x + '.' +
    X.fig(FG.tabPic({ xs: p.xs, ys: p.sto.money ? p.ys.map(v => E.d2(v)) : p.ys, names: [p.x, p.y], hi: 0, label: 'The table, with its first pair boxed: ' + p.x + ' is ' + n(p.xs[0]) + ' and ' + p.y + ' is ' + (p.sto.money ? E.d2(p.ys[0]) : n(p.ys[0])) + '.' }),
      'Divide the ' + c3('boxed pair') + '’s ' + p.y + ' by its ' + p.x + '.'),
  first: p => C0.F.eqTab.sol(p)[0] };
SPEC.eqGraph = { terms: ['eqProp', 'constProp'], pic: true,
  notice: p => 'The line passes through the origin, so its [[eqProp|equation]] is y = px. The [[constProp]] p is y ÷ x at a marked point. Write y = px with that number.' +
    X.fig(FG.helpPlane({ w: q11W(p), every: plEvery(q11W(p), false), plot: 255, lines: [{ m: p.k, b: ZERO }], marks: [{ x: p.P1[0], y: p.P1[1], t: pairT(p.P1[0], p.P1[1]) }, { x: p.P2[0], y: p.P2[1], t: pairT(p.P2[0], p.P2[1]) }],
      label: 'The graph, with its marked points ' + pairT(p.P1[0], p.P1[1]) + ' and ' + pairT(p.P2[0], p.P2[1]) + '.' }), 'Use a ' + c3('marked point') + ': its y ÷ its x.'),
  first: p => C0.F.eqGraph.sol(p)[1] };
SPEC.eqStory = { terms: ['eqProp', 'constProp'], pic: true,
  notice: p => 'The amount is the same for each ' + p.sto.xw + ', so the [[eqProp|equation]] is ' + p.y + ' = p' + p.x + '. Find the [[constProp]] p: the amount for 1 ' + p.sto.xw + '. Then write the equation with the question’s letters.' +
    /* money keeps two places (the review's ruling 40: "e 352.5") */
    X.fig(FG.tabPic({ xs: [ZERO, Q(p.n)], ys: [ZERO, p.sto.money ? E.m2(p.T) : p.T], names: [p.x, p.y], hi: 1, label: 'The story as a table: ' + p.x + ' = 0 gives ' + p.y + ' = 0, and ' + p.x + ' = ' + p.n + ' gives ' + p.y + ' = ' + (p.sto.money ? E.m2(p.T) : n(p.T)) + '. The story’s pair is boxed.' }),
      'The ' + c3('boxed pair') + ' is the story’s.'),
  first: p => C0.F.eqStory.sol(p)[0] };
SPEC.eqSolve = { terms: ['isolate', 'eqProp'], pic: false,
  notice: p => 'Solve the [[eqProp|equation]] from part (a) for ' + p.y + '. To [[isolate]] ' + p.y + ', undo the multiplying: divide both sides by the constant. The result is ' + (E.isInt(p.k0) ? p.y + ' = (a number)' + p.x : p.y + ' = ' + p.x + ' ÷ (the constant)') + '.',
  first: (p, ctx) => C0.F.eqSolve.sol(p, ctx)[ctx && ctx.prevOk === false ? 0 : 1] };
SPEC.tabEq = { terms: ['eqProp', 'isolate'], pic: true,
  notice: p => 'Substitute each ' + p.x + ' into the [[eqProp|equation]] to find ' + p.y + '. For the last pair you know ' + p.y + ', so solve for ' + p.x + ': [[isolate]] it by dividing both sides by ' + n(p.k) + '.' +
    X.fig(FG.tabPic({ xs: [p.xs[0], p.xs[1], null], ys: [null, null, p.ys[2]], names: [p.x, p.y], hi: 2, label: 'The table to complete: ' + p.x + ' is ' + n(p.xs[0]) + ' and ' + n(p.xs[1]) + ' in the first two pairs; in the boxed last pair, ' + p.y + ' is ' + n(p.ys[2]) + '.' }),
      'In the ' + c3('boxed pair') + ' you know ' + p.y + ', not ' + p.x + '.'),
  first: p => C0.F.tabEq.sol(p)[0] };
SPEC.twoK = { terms: ['constProp'], pic: true,
  notice: p => 'Compare the [[constProp|constants of proportionality]], each in ' + p.sto.rate + '. For ' + p.sto.A + ', divide a distance by its hours. For ' + p.sto.B + ', read the scales first: each square up is ' + qtyLabel(Q(p.prm.sy), { u: 'mile', us: 'miles' }) + '.' +
    X.fig(FG.tabPic({ xs: p.xs, ys: p.ysA, names: [p.sto.xu, p.sto.yu], hi: 0, label: p.sto.A + '’s table, with its first pair boxed: ' + n(p.xs[0]) + ' hours and ' + n(p.ysA[0]) + ' miles.' }), 'For ' + p.sto.A + ', divide the ' + c3('boxed pair') + '’s miles by its hours.'),
  first: p => C0.F.twoK.sol(p)[1] };
SPEC.farther = { terms: ['constProp'], pic: false,
  notice: p => 'The faster one has the greater [[constProp]]: more miles each hour. Find how far each one goes in ' + p.t + ' hours. Then subtract the shorter distance from the longer.',
  first: (p, ctx) => C0.F.farther.sol(p, ctx)[0] };
SPEC.pastGrid = { terms: ['constProp', 'isolate'], pic: true,
  notice: p => 'Find the [[constProp]] at a marked point: y ÷ x. The grid stops before ' + E.withCommas(E.kstr(p.yT)) + ' ' + p.sto.yu + ', so use the equation and solve it for x. To [[isolate]] x, divide both sides by the constant.' +
    X.fig(FG.helpPlane({ w: p.w, story: true, every: plEvery(p.w, true), plot: 225, names: [p.sto.xu, p.sto.yu], lines: [{ m: p.k, b: ZERO }], step: scaleStep(p.w, n(qv(p.w.xs)), n(qv(p.w.ys))), dots: [p.P1, p.P2],
      label: 'The graph: one square across is ' + n(qv(p.w.xs)) + ' ' + p.sto.xu + ', and one square up is ' + n(qv(p.w.ys)) + ' ' + p.sto.yu + '. The grid stops at ' + n(Q(p.w.y1)) + ' ' + p.sto.yu + '.' }),
      c2('One square across') + ' is ' + n(qv(p.w.xs)) + '; ' + c1('one square up') + ' is ' + n(qv(p.w.ys)) + '.'),
  first: p => C0.F.pastGrid.sol(p)[0] };

/* ------------------------------------------------------------------ apply to the coach */
function help(C, W) {
  C0 = C;
  Object.keys(C.F).forEach(fam => { const f = C.F[fam], sp = SPEC[fam];
    if (!sp) throw new Error('help.js: no SPEC for ' + fam);
    C.F[fam] = Object.assign({}, f, { rule: p => tap(noFig(sp.notice(p))), sol: (p, ctx) => f.sol(p, ctx).map(line), walk: (p, ctx) => f.walk(p, ctx).filter(Boolean).map(stepOut),
      models: Object.assign(p => f.models(p).map(m => Object.assign({}, m, { say: tap(m.say) })), { raw: f.models }) });
    C.F[fam].sol.raw = f.sol; });
  Object.keys(C.MC).forEach(fam => { const f = C.MC[fam], sp = SPEC[fam];
    if (!sp) throw new Error('help.js: no SPEC for ' + fam);
    C.MC[fam] = Object.assign({}, f, { rule: x => tap(noFig(sp.notice(x))), sol: x => f.sol(x).map(line), walk: x => f.walk(x).filter(Boolean).map(stepOut),
      why: (x, k) => { const w = f.why(x, k); return w ? tap(w) : w; } }); });
  /* the select-all, the line to graph, the feedback lines */
  const mcSol = C.mcSolution, stMC = W.stepsMC, sf = C.selectFeedback, sw = C.SELWHY;
  C.mcSolution = x => x.type === 'multi' ? mcSol(x).map(line) : C.MC[x.fam].sol(x);
  W.stepsMC = x => x.type === 'multi' ? stMC(x).map(stepOut) : C.MC[x.fam].walk(x);
  C.SELWHY = (x, i) => tap(sw(x, i));
  C.selectFeedback = (x, ks, tries) => { const r = sf(x, ks, tries); if (r && r.v === 'wrong') { r.rule = tap(noFig(SPEC.selAll.notice(x))); r.what = r.what.map(tap); } return r; };
  const lgSol = C.lgSolution, lgW = C.lgWalk, lgL = C.lgLine;
  C.lgSolution = (p, ctx) => lgSol(p, ctx).map(line);
  C.lgWalk = (p, ctx) => lgW(p, ctx).map(stepOut); W.stepsLG = C.lgWalk;
  C.lgLine = (p, which, a, ctx) => tap(lgL(p, which, a, ctx));
  const fb = C.feedback; C.feedback = (p, a, ctx) => { const r = fb(p, a, ctx); if (r && r.what) r.what = r.what.map(w => tap(w)); if (r && r.rule) r.rule = tap(noFig(r.rule)); return r; };
  const mf = C.mcFeedback; C.mcFeedback = (x, k) => { const r = mf(x, k); if (r && r.what) r.what = r.what.map(w => tap(w)); if (r && r.rule) r.rule = tap(noFig(r.rule)); return r; };
  /* Hints 1 and 2 (and, for a line to graph, the steps too: the kit asks the unit for all three rungs) */
  C.rungs = (x, type, ctx) => { const fam = x && (x.kind === 'lgraph' ? 'graphCost' : x.type === 'multi' ? 'selAll' : x.fam), sp = SPEC[fam]; if (!sp) return null;
    const notice = X.teach(sp.notice(x, ctx), 'def'), first = sp.first ? line(sp.first(x, ctx || {})) : null;
    if (sp.lg) return { notice, first, steps: C.lgSolution(x, ctx) };
    return first ? { notice, first } : { notice }; };
  C.help = { terms: Object.keys(SPEC).reduce((o, f) => (o[f] = SPEC[f].terms, o), {}), pics: Object.keys(SPEC).filter(f => SPEC[f].pic) };
  return C;
}
if (node) module.exports = help; else root.Help = help;
})(this);
