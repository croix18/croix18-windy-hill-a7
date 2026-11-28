/* A7 Unit 10 (Linear Relationships): what the practice-test kit needs from this unit (kit/README.md, "The unit interface"). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports;
const E = node ? require('./engine.js') : root.Practice, C = node ? require('./coach.js') : root.Coach;
const F = node ? require('./fig.js') : root.Fig, W = node ? C.Walk : root.Walk;
/* the kit's line to graph (kind lgraph, kit/lgraph.js): read when it is there; until it is, this unit's own key words and key text */
const LGN = node ? (() => { try { return require('../kit/lgraph.js'); } catch (e) { return null; } })() : null;
const LG = () => node ? LGN : (root.Kit && root.Kit.LG) || null;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const typed = p => p.kind === 'num' || p.kind === 'start' || p.kind === 'tab' || p.kind === 'eq';
/* several boxes in one part (the kit's, 15 Nov 2026): Q1's y = ▢ and Proportional? ▢ (one point for both; the second box has
   its own keypad kind, 'yn': two keys, Yes and No); Q9(a)'s four boxes, the table's values (one point for all four) */
const BOXES = p => p.kind === 'start'
  ? [{ pre: E.M(E.vi('y') + ' ='), say: 'y when x is 0', kind: 'num' }, { pre: 'Proportional?', say: 'proportional, yes or no', kind: 'yn', placeholder: 'yes/no' }]
  : p.kind === 'tab' ? p.xs.map(x => ({ pre: C.qty(x, p.sto.x) + ':', say: p.sto.y + ' at ' + C.qty(x, p.sto.x), kind: 'num', imode: 'decimal' })) : null;
const Unit = {
  id: 'a7u10',
  contentVersion: 1,                 /* bump whenever any set's questions change once the page is published (the lock check says so) */
  legacy: [],
  title: 'A7 Unit 10 Practice Test',
  eyebrow: 'Grade 7 Accelerated &nbsp;·&nbsp; Unit 10 &nbsp;·&nbsp; Practice',
  h1: 'Linear Relationships',
  notes: [],
  keypad: [{ label: '−', say: 'minus', ins: () => '-', kinds: ['num', 'eq'] }, { label: '/', say: 'fraction bar', kinds: ['num', 'eq'] },
    { label: '(', say: 'open parenthesis', kinds: ['eq'] }, { label: ')', say: 'close parenthesis', kinds: ['eq'] },
    /* the yes-or-no box's two keys set the box (the kit's `set: true`, the lead's ruling of 27 Nov 2026): Yes then No reads "no",
       never "yesno" */
    { label: 'Yes', say: 'yes', ins: () => 'yes', kinds: ['yn'], set: true }, { label: 'No', say: 'no', ins: () => 'no', kinds: ['yn'], set: true }],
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
    form: p => p.kind === 'eq' || p.kind === 'start' ? { label: '', equiv: false } : null,
    opt: (x, k) => x.opts[k],
    key: p => p.kind === 'lgraph' ? (LG() ? LG().keyHtml(p) : esc(C.lgKeyWords(p))) : C.keyHtml(p),
    mcLine: p => p.fam === 'graphStory' ? 'Which graph shows ' + p.stem.replace(/^Graph /, '').replace(/, on the grid\.$/, '') + '?' : 'Which graph shows the line?',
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
    /* the kit judges the points; this names the one thing that is off, in the unit's words (or one of its named mistakes) */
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
  keyText: p => p.kind === 'num' ? E.kstr(p.ans) : p.kind === 'start' ? [E.kstr(p.l.b), p.l.b.n === 0n ? 'yes' : 'no'] : p.kind === 'tab' ? p.ans.map(E.kstr)
    : p.kind === 'eq' ? E.lineType(p.l, p.x) : p.kind === 'lgraph' ? (LG() ? LG().keyText(p) : C.lgKeyText(p)) : null
};
if (node) module.exports = Unit; else root.Unit = Unit;
})(this);
