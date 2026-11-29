/* A7 Unit 7 (Representing Proportional Relationships): what the practice-test kit needs from this unit (kit/README.md, "The unit
   interface"). Modeled on A7 Unit 10's. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports;
const E = node ? require('./engine.js') : root.Practice, C = node ? require('./coach.js') : root.Coach;
const F = node ? require('./fig.js') : root.Fig, W = node ? C.Walk : root.Walk;
/* the kit's line to graph (kind lgraph, kit/lgraph.js) */
const LGN = node ? require('../kit/lgraph.js') : null;
const LG = () => node ? LGN : root.Kit.LG;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const typed = p => p.kind === 'num' || p.kind === 'tab' || p.kind === 'tab3' || p.kind === 'two' || p.kind === 'eq';
/* several boxes in one part (the kit's, 15 Nov 2026), one point for all of them: Q1(a)'s three costs, Q13's two values of y and one
   of x, Q14(a)'s two constants */
const BOXES = p => p.kind === 'tab' ? p.blanks.map(i => ({ pre: esc(C.qtyU(p.xs[i], p.sto.us)) + ': $', say: 'the cost of ' + C.qtyU(p.xs[i], p.sto.us) + ', in dollars', kind: 'num', imode: 'decimal' }))
  : p.kind === 'tab3' ? [0, 1, 2].map(k => k < 2 ? { pre: E.M(E.vi(p.y)) + ' when ' + E.M(E.vi(p.x) + ' = ' + E.nHtml(p.xs[k])) + ':', say: p.y + ' when ' + p.x + ' is ' + E.numStr(p.xs[k]), kind: 'num', imode: 'decimal' }
    : { pre: E.M(E.vi(p.x)) + ' when ' + E.M(E.vi(p.y) + ' = ' + E.nHtml(p.ys[2])) + ':', say: p.x + ' when ' + p.y + ' is ' + E.numStr(p.ys[2]), kind: 'num', imode: 'decimal' })
  /* Q14(a): the answer line "Plane A: ▢ mph   Plane B: ▢ mph", the line asking in miles per hour (the Unit 7 review's ruling 29). The
     unit short: "Speedboat B: ▢ miles per hour" is 294 px, wider than a 360 or 390 px phone's row of boxes (258 and 285 px) */
  : p.kind === 'two' ? [{ pre: esc(p.sto.A) + ':', unit: esc(p.sto.ru || p.sto.rate), say: p.sto.A + '’s constant, in ' + p.sto.rate, kind: 'num', imode: 'decimal' }, { pre: esc(p.sto.B) + ':', unit: esc(p.sto.ru || p.sto.rate), say: p.sto.B + '’s constant, in ' + p.sto.rate, kind: 'num', imode: 'decimal' }]
  : null;
const Unit = {
  id: 'a7u7',
  contentVersion: 1,                 /* bump whenever any set's questions change once the page is published (the lock check says so) */
  legacy: [],
  title: 'A7 Unit 7 Practice Test',
  eyebrow: 'Grade 7 Accelerated &nbsp;·&nbsp; Unit 7 &nbsp;·&nbsp; Practice',
  h1: 'Representing Proportional Relationships',
  notes: [],
  keypad: [{ label: '−', say: 'minus', ins: () => '-', kinds: ['num', 'eq'] }, { label: '/', say: 'fraction bar', kinds: ['num', 'eq'] },
    { label: '(', say: 'open parenthesis', kinds: ['eq'] }, { label: ')', say: 'close parenthesis', kinds: ['eq'] }],
  generate: E.generate,
  key: p => p.key,
  view: {
    boxes: p => BOXES(p),
    /* a select-all's wrong pick is named on the first check (the kit's named distractors) by the coach's own line for it */
    why: (x, k) => x.type === 'multi' && x.correct.indexOf(k) < 0 ? C.SELWHY(x, k) : '',
    stem: it => it.stem,
    figure: it => it.fig ? F.figHtml(it.fig) : '',
    line: p => p.stem || '',
    pre: p => p.kind === 'eq' ? E.M(E.vi(p.y) + ' =') : '',
    unit: p => typed(p) && p.unitAfter ? esc(p.unitAfter) : '',
    placeholder: () => '',
    form: p => p.kind === 'eq' ? { label: '', equiv: false } : null,
    opt: (x, k) => x.opts[k],
    key: p => p.kind === 'lgraph' ? LG().keyHtml(p) : C.keyHtml(p),
    mcLine: p => p.kind === 'lgraph' ? 'Which graph shows the relationship?' : '',
    start: () => '',
    ex: (x, ex) => ex == null ? '' : typeof ex === 'string' ? ex : '',
    got: s => E.numStr(s.ans),
    picture: () => '',
    /* a typed answer or a choice as printed: the minus sign, the dot, and the comma of a whole number of 1,000 or more (ruling 12) */
    pretty: t => { const h = esc(t).replace(/-/g, '−').replace(/\*/g, '·').replace(/(^|[^\d.,])(\d{4,})/g, (m0, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ',')); return h !== esc(t) ? h : ''; }
  },
  judge: {
    text: (p, a, ctx) => C.feedback(p, a, ctx),
    mc: (x, k) => C.mcFeedback(x, k),
    multi: (x, ks, tries) => C.selectFeedback(x, ks, tries),
    /* the kit judges the points; this names the one thing that is off, in the unit's words (never "slope"), or a named mistake */
    lgraph: (p, which, answer, ctx) => C.lgLine(p, which, answer, ctx)
  },
  /* a typed part's wrong answers, for an all-multiple-choice paper (14 Nov 2026); a line to graph: its named wrong lines */
  choices: p => p.kind === 'mc' ? [] : C.choices(p),
  rungs: (x, type, ctx) => C.rungs ? C.rungs(x, type, ctx) : null,
  solution: (x, type, ctx) => x.kind === 'lgraph' ? C.lgSolution(x, ctx) : x.kind === 'mc' || x.type === 'mc' || x.type === 'multi' ? C.mcSolution(x) : C.solution(x, ctx),
  walk: (x, type, ctx) => x.kind === 'lgraph' ? W.stepsLG(x, ctx) : x.kind === 'mc' || x.type === 'mc' || x.type === 'multi' ? W.stepsMC(x) : W.steps(x, ctx),
  readNum: W.readNum,
  numOk: (s, v) => E.qeq(v, s.ans),
  /* for the checks: what a student would type for the key (several boxes: one string per box; a line: its key points) */
  keyText: p => p.kind === 'num' ? (p.none ? 'none' : E.kstr(p.ans)) : p.kind === 'tab' || p.kind === 'tab3' || p.kind === 'two' ? p.ans.map(E.kstr)
    : p.kind === 'eq' ? E.lineType({ m: p.k, b: E.ZERO, dec: E.places(p.k) >= 0 }, p.x) : p.kind === 'lgraph' ? LG().keyText(p) : null
};
if (node) module.exports = Unit; else root.Unit = Unit;
})(this);
