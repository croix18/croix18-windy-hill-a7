/* A7 Unit 10 practice: the wrong answers of an all-multiple-choice paper (unit.js `choices`; the kit's ui.js mcOf prints the
   first three beside the key; for a line to graph, the kit's all-multiple-choice paper draws the key and three wrong lines,
   the unit's first: PLAN.md, "The all-multiple-choice paper").   node mc_check.js [sets=3000]   → exits 1 on any failure.
   Read here from the words a student would see, with this file's own reader: for every typed part of every set — at least three
   wrong answers; each in the key's own shape (one number, with the key's unit; "y = ▢ when x = 0" and proportional or not; four
   numbers; an equation in the question's own letters); none the answer, so a paper never has two right choices; no two the
   same; and each of the three that print is what one of the part's named mistakes gives, unless the part has fewer than three
   (then a value one or two away from the answer fills the place, and is counted). For every line to graph — the three wrong
   lines that print (the unit's named lines first, then the kit's by the contract's rule: the slope's sign flipped, rise and run
   swapped, b negated, then m + 1, b + 1, b − 1), none the key, no two the same, each crossing the part's own window, and for a
   story each a named mistake. */
'use strict';
const U = require('./unit.js'), C = require('./coach.js'), E = require('./engine.js');
const N = +(process.argv[2] || 3000); let nfail = 0, parts = 0, named = 0, filled = 0, lparts = 0, lnamed = 0, lkit = 0; const fails = [], byFam = {}, lkitFam = {};
const fail = (s, w, m) => { nfail++; if (fails.length < 40) fails.push('set ' + s + ' ' + w + ': ' + m); };
const plain = h => String(h).replace(/<\/?i>/g, '').replace(/<span class="fr"><span class="nu">([^<]*)<\/span><span class="de">([^<]*)<\/span><\/span>/g, '($1/$2)').replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/−/g, '-').replace(/\s+/g, ' ').trim();
const val = x => { x = x.replace(/[(),]/g, ''); return x.indexOf('/') > 0 ? Number(x.split('/')[0]) / Number(x.split('/')[1]) : Number(x); };   /* 1,300 and 1/1,300 (ruling 12) */
const NUM = /-?\(?\d[\d,]*(?:\.\d+)?(?:\/\d[\d,]*)?\)?/g;
const nums = t => (t.match(NUM) || []).map(val);
const shape = t => t.replace(/-?\(?\d[\d,]*(?:\.\d+)?(?:\/\d[\d,]*)?\)?/g, '#').replace(/# ?([a-z])/g, '#$1').replace(/- #/g, '+ #').replace(/= -?#/g, '= #').replace(/\b(?:proportional|not proportional)$/, 'P');
/* an equation's slope and y-intercept from its words: "y = −(1/4)x − 3", "c = 15h + 9", "c = 16.8h", "y = 3", "y = −x + 2" */
function eqOf(t) {
  const m = /^([a-z]) = (.+)$/.exec(t.replace(/\s+/g, ' ').trim()); if (!m) return null;
  let r = m[2].replace(/\s+/g, ''), mm = 0, bb = 0;
  const tm = /^(-?)(\(?\d[\d.,]*(?:\/\d[\d,]*)?\)?)?([a-z])/.exec(r);
  if (tm) { mm = (tm[1] ? -1 : 1) * (tm[2] ? val(tm[2]) : 1); r = r.slice(tm[0].length); bb = r ? val(r.replace(/^\+/, '')) : 0; }
  else bb = val(r);
  return { y: m[1], m: mm, b: bb, x: tm ? tm[3] : null };
}
const close = (a, b) => Math.abs(a - b) < 1e-9;
for (let s = 1; s <= N; s++) U.generate(s).sections.forEach((sec, si) => sec.items.forEach((it, ii) => {
  E.partsOf(it).forEach(p => {
    const w = (si + 1) + '.' + (ii + 1) + (p.label || '') + ' ' + p.fam;
    if (p.kind === 'lgraph') {
      /* the three wrong lines that print: the unit's, then the kit's by the contract's rule */
      lparts++; const key = { m: E.qv(String(p.line.m)), b: E.qv(String(p.line.b)) }, G = p.grid, out = [];
      const same = (a, b) => E.qeq(a.m, b.m) && E.qeq(a.b, b.b), add = z => { if (out.length < 3 && !same(z, key) && !out.some(o => same(o, z))) out.push(z); };
      const mine = U.choices(p) || []; mine.forEach(z => add({ m: E.qv(String(z.m)), b: E.qv(String(z.b)), unit: true }));
      const kitAdds = [{ m: E.qneg(key.m), b: key.b }, key.m.n !== 0n ? { m: E.qdiv(E.ONE, key.m), b: key.b } : null, { m: key.m, b: E.qneg(key.b) },
        { m: E.qadd(key.m, E.ONE), b: key.b }, { m: key.m, b: E.qadd(key.b, E.ONE) }, { m: key.m, b: E.qsub(key.b, E.ONE) }].filter(Boolean);
      kitAdds.forEach(add);
      if (out.length < 3) fail(s, w, 'fewer than three wrong lines');
      out.forEach(z => { if (z.unit) lnamed++; else { lkit++; lkitFam[p.fam] = (lkitFam[p.fam] || 0) + 1; }
        /* each crosses the part's own window (inside its domain), so the paper draws it */
        const x0 = p.domain ? p.domain[0] : G.x[0], x1 = p.domain ? p.domain[1] : G.x[1], ya = E.qnum(z.m) * x0 + E.qnum(z.b), yb = E.qnum(z.m) * x1 + E.qnum(z.b);
        if (Math.max(ya, yb) < G.y[0] || Math.min(ya, yb) > G.y[1]) fail(s, w, 'the wrong line y = ' + E.kstr(z.m) + 'x + ' + E.kstr(z.b) + ' misses the window'); });
      if (p.fam === 'graphStory' && out.some(z => !z.unit)) fail(s, w, 'a story\'s wrong line is not one of its named mistakes');
      return;
    }
    if (['num', 'start', 'tab', 'eq'].indexOf(p.kind) < 0) return;
    const key = plain(U.view.key(p)), kv = nums(key), ch = U.choices(p).map(plain); parts++;
    if (ch.length < 3) fail(s, w, 'only ' + ch.length + ' wrong answers');
    if (new Set(ch).size !== ch.length) fail(s, w, 'a wrong answer twice');
    if (ch.indexOf(key) >= 0) fail(s, w, 'the key is a wrong answer');
    /* the key reads as the answer */
    if (p.kind === 'num' && !(kv.length === 1 && close(kv[0], E.qnum(p.ans)))) fail(s, w, 'the key "' + key + '" does not read as the answer');
    if (p.kind === 'start' && !(close(kv[0], E.qnum(p.l.b)) && /not proportional$/.test(key) === (p.l.b.n !== 0n))) fail(s, w, 'the key "' + key + '" does not read as the answer');
    if (p.kind === 'tab' && (kv.length !== 4 || kv.some((v, i) => !close(v, E.qnum(p.ans[i]))))) fail(s, w, 'the key "' + key + '" does not read as the answer');
    const ke = p.kind === 'eq' ? eqOf(key) : null;
    if (p.kind === 'eq' && (!ke || ke.y !== p.y || (ke.x && ke.x !== p.x) || !close(ke.m, E.qnum(p.l.m)) || !close(ke.b, E.qnum(p.l.b)))) fail(s, w, 'the key "' + key + '" does not read as the answer');
    /* what the named mistakes give, in the key's own terms */
    const mods = p.kind === 'num' ? C.F[p.fam].models(p).map(m => [E.qnum(m.v)]) : p.kind === 'start' ? C.F.start0.models(p).map(m => [E.qnum(m.v)]).concat([[E.qnum(p.l.b), 'flip']])
      : p.kind === 'tab' ? C.F.fillTab.models(p).map(m => m.vs.map(E.qnum)) : C.F[p.fam].models(p).map(m => [E.qnum(m.m), E.qnum(m.b)]);
    ch.forEach((c, i) => {
      if (p.kind === 'eq') { const e = eqOf(c); if (!e || e.y !== p.y || (e.x && e.x !== p.x)) { fail(s, w, '"' + c + '" is not an equation in the question\'s letters'); return; }
        if (close(e.m, E.qnum(p.l.m)) && close(e.b, E.qnum(p.l.b))) fail(s, w, '"' + c + '" is the answer');
        if (i < 3) { if (mods.some(m => close(m[0], e.m) && close(m[1], e.b))) named++; else { filled++; byFam[p.fam] = (byFam[p.fam] || 0) + 1; if (!close(e.m, E.qnum(p.l.m)) || Math.abs(e.b - E.qnum(p.l.b)) > 2 + 1e-9) fail(s, w, '"' + c + '" is neither a named mistake nor a nearby line'); } }
        return; }
      if (shape(c) !== shape(key) && !(p.kind === 'start' && /proportional$/.test(c))) fail(s, w, '"' + c + '" is not in the key\'s shape "' + key + '"');
      const v = nums(c); if (v.length !== kv.length) { fail(s, w, '"' + c + '" has ' + v.length + ' numbers'); return; }
      const isKey = p.kind === 'start' ? close(v[0], kv[0]) && /not proportional$/.test(c) === /not proportional$/.test(key) : v.every((x, j) => close(x, kv[j]));
      if (isKey) fail(s, w, '"' + c + '" is the answer');
      if (i < 3) { const flip = p.kind === 'start' && close(v[0], kv[0]);
        const m = flip || mods.some(mv => mv.every((x, j) => typeof x !== 'number' || close(x, v[j])) && (p.kind !== 'start' || mv[1] !== 'flip'));
        if (m) named++; else { filled++; byFam[p.fam] = (byFam[p.fam] || 0) + 1;
          const off = v.map((x, j) => Math.abs(x - kv[j])); if (!(off.reduce((a, b) => a + b, 0) <= (p.kind === 'tab' ? 6 : 3) + 1e-9)) fail(s, w, '"' + c + '" is neither a named mistake nor a value near the answer'); } } });
  });
}));
console.log(N + ' sets: ' + parts + ' typed parts, three wrong answers each — ' + named + ' a named mistake, ' + filled + ' a nearby value' + (filled ? ' (' + Object.keys(byFam).sort().map(k => k + ' ' + byFam[k]).join(', ') + ')' : '') +
  '; ' + lparts + ' lines to graph, three wrong lines each — ' + lnamed + ' the unit\'s named mistakes, ' + lkit + ' the kit\'s' + (lkit ? ' (' + Object.keys(lkitFam).map(k => k + ' ' + lkitFam[k]).join(', ') + ')' : ''));
if (nfail) { console.log(nfail + ' PROBLEMS'); fails.forEach(f => console.log('  ' + f)); process.exit(1); }
console.log('mc_check: ALL SOUND');
