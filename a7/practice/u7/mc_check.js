/* A7 Unit 7 practice: the wrong answers of an all-multiple-choice paper (unit.js `choices`; the kit's ui.js mcOf prints the first
   three beside the key; for a line to graph, the kit's all-multiple-choice paper draws the key and three wrong lines, the unit's
   first: PLAN.md, "The all-multiple-choice paper"), as Unit 10's mc_check.js.   node mc_check.js [sets=3000]   → exits 1 on any failure.
   Read here from the words a student would see, with this file's own reader: for every typed part of every set — at least three
   wrong answers; each in the key's own shape (one number with the key's unit; three costs; two y's and an x; two constants; an
   equation in the question's own letters; a cost and which cost it is); none the answer, so a paper never has two right
   choices; no two the same; and each of the three that print is what one of the part's named mistakes gives, unless the part has
   fewer than three (then a value one or two away from the answer fills the place, and is counted). For the line to graph — the
   three wrong lines that print, all the unit's named mistakes (the kit's own would be near copies of the key on a story's
   scale), none the key, no two the same, each a square of line on the part's own window and a square or more away from the key. */
'use strict';
const U = require('./unit.js'), C = require('./coach.js'), E = require('./engine.js'), LG = require('../kit/lgraph.js');
const N = +(process.argv[2] || 3000); let nfail = 0, parts = 0, named = 0, filled = 0, lparts = 0, lnamed = 0, noneKey = 0, noneWrong = 0; const fails = [], byFam = {}, noneForms = {};
const fail = (s, w, m) => { nfail++; if (fails.length < 40) fails.push('set ' + s + ' ' + w + ': ' + m); };
const plain = h => String(h).replace(/<\/?i>/g, '').replace(/<span class="fr"><span class="nu">([^<]*)<\/span><span class="de">([^<]*)<\/span><\/span>/g, '($1/$2)').replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/−/g, '-').replace(/\s+/g, ' ').trim();
const val = x => { x = x.replace(/[(),$]/g, ''); return x.indexOf('/') > 0 ? Number(x.split('/')[0]) / Number(x.split('/')[1]) : Number(x); };
const NUM = /-?\$?\(?\d[\d,]*(?:\.\d+)?(?:\/\d[\d,]*)?\)?/g;
const nums = t => (t.match(NUM) || []).map(val);
const shape = t => t.replace(/-?\$?\(?\d[\d,]*(?:\.\d+)?(?:\/\d[\d,]*)?\)?/g, '#').replace(/# ?([a-z])\b/g, '#$1').replace(/- #/g, '+ #').replace(/= -?#/g, '= #').replace(/\bthe cost of # [a-z]+$/, 'the cost of # X').replace(/# mile per /g, '# miles per ');   /* 1 mile per hour: the key's unit, said for 1 */
/* an equation's constant and start from its words: "c = 5.15n", "y = (5/12)x", "h = e - 32", "e = n + 32" */
function eqOf(t) {
  /* two forms of one equation ("h = e ÷ 15.5, or h = (2/31)e", Q12(b), the Unit 7 review's ruling 14): each read, the two the same */
  if (/, or /.test(t)) { const [a, b] = t.split(', or ').map(eqOf); return a && b && a.y === b.y && a.x === b.x && close(a.m, b.m) && close(a.b, b.b) ? a : null; }
  { const d = /^([a-z]) = ([a-z]) ÷ (\d[\d.,]*)$/.exec(t.replace(/\s+/g, ' ').trim()); if (d) return { y: d[1], m: 1 / val(d[3]), b: 0, x: d[2] }; }
  const m = /^([a-z]) = (.+)$/.exec(t.replace(/\s+/g, ' ').trim()); if (!m) return null;
  let r = m[2].replace(/\s+/g, ''), mm = 0, bb = 0, x = null;
  const tm = /^(-?)(\(?\d[\d.,]*(?:\/\d[\d,]*)?\)?)?([a-z])/.exec(r);
  if (tm) { mm = (tm[1] ? -1 : 1) * (tm[2] ? val(tm[2]) : 1); x = tm[3]; r = r.slice(tm[0].length); bb = r ? val(r.replace(/^\+/, '')) : 0; }
  else { const t2 = /^(-?\d[\d.,]*)([+-])([a-z])$/.exec(r); if (t2) { bb = val(t2[1]); mm = t2[2] === '-' ? -1 : 1; x = t2[3]; } else bb = val(r); }
  return { y: m[1], m: mm, b: bb, x };
}
const close = (a, b) => Math.abs(a - b) < 1e-9;
for (let s = 1; s <= N; s++) U.generate(s).sections.forEach((sec, si) => sec.items.forEach((it, ii) => {
  E.partsOf(it).forEach(p => {
    const w = (si + 1) + '.' + (ii + 1) + (p.label || '') + ' ' + p.fam;
    if (p.kind === 'lgraph') {
      lparts++; const key = { m: E.qv(String(p.line.m)), b: E.qv(String(p.line.b)) }, G = p.grid, mine = U.choices(p) || [], ls = LG.choices(p, mine);
      if (!ls) { fail(s, w, 'the kit draws no four graphs'); return; }
      const wrong = ls.slice(1).map(l => ({ m: E.qv(String(l.m)), b: E.qv(String(l.b)) }));
      if (ls.length !== 4) fail(s, w, ls.length + ' graphs, not four');
      if (!E.qeq(E.qv(String(ls[0].m)), key.m) || !E.qeq(E.qv(String(ls[0].b)), key.b)) fail(s, w, 'the first graph is not the key');
      wrong.forEach((z, i) => { const isMine = mine.some(q => E.qeq(E.qv(String(q.m)), z.m) && E.qeq(E.qv(String(q.b)), z.b)); if (isMine) lnamed++; else fail(s, w, 'a wrong line is the kit\'s, not a named mistake: y = ' + E.kstr(z.m) + 'x + ' + E.kstr(z.b));
        if (E.qeq(z.m, key.m) && E.qeq(z.b, key.b)) fail(s, w, 'a wrong line is the key');
        if (wrong.some((u, j) => j > i && E.qeq(u.m, z.m) && E.qeq(u.b, z.b))) fail(s, w, 'a wrong line twice');
        /* a square or more from the key somewhere on the window, a square of line on it */
        const X = G.x[1] / G.xs, NY = G.y[1] / G.ys, yq = (l, i0) => (E.qnum(l.m) * i0 * G.xs + E.qnum(l.b)) / G.ys, clip = v => Math.max(0, Math.min(NY, v));
        let far = 0, len = 0, last = null; for (let t = 0; t <= 40 * X; t++) { const i0 = t / 40, y = yq(z, i0); far = Math.max(far, Math.abs(clip(y) - clip(yq(key, i0))));
          if (y >= -1e-9 && y <= NY + 1e-9) { if (last) len += Math.hypot(i0 - last[0], y - last[1]); last = [i0, y]; } else last = null; }
        if (far < 1 - 1e-9) fail(s, w, 'a wrong line is less than a square from the key: y = ' + E.kstr(z.m) + 'x + ' + E.kstr(z.b));
        if (len < 0.99) fail(s, w, 'a wrong line shows less than a square on the window'); });
      return;
    }
    if (['num', 'tab', 'tab3', 'two', 'eq'].indexOf(p.kind) < 0) return;
    /* Q8(b) on a proportional table (the review's ruling 5): the key "none", each wrong answer a cost changed in its row */
    if (p.none) { const key = plain(U.view.key(p)), ch = U.choices(p).map(plain); parts++;
      if (!/^none: (the cost is proportional( to the number of [a-z]+)?|cost ÷ [a-z]+ is the same for every pair)$/.test(key)) fail(s, w, 'the key is "' + key + '", not none in words');
      /* ruling 58: one of the three wordings, with the story's own noun */
      { const X = p.sto.x, W = ['none: the cost is proportional', 'none: the cost is proportional to the number of ' + X, 'none: cost ÷ ' + X + ' is the same for every pair']; if (W.indexOf(key) < 0) fail(s, w, 'the key\'s none is not one of ruling 58\'s three: ' + key); noneForms[key.replace(X, 'X')] = (noneForms[key.replace(X, 'X')] || 0) + 1; }
      if (ch.length < 3 || new Set(ch).size !== ch.length || ch.some(c => /^none\b/.test(c))) fail(s, w, 'its wrong answers: ' + ch.join(' | '));
      ch.slice(0, 3).forEach(c => { const m = /^\$([\d,]+\.\d\d), the cost of ([\d,.]+) [a-z]+$/.exec(c), j = m ? p.xs.findIndex(x => close(E.qnum(x), val(m[2]))) : -1;
        if (!m || j < 0 || close(val(m[1]), E.qnum(p.cs[j]))) fail(s, w, '"' + c + '" is not a changed cost of a row'); else { named++; noneKey++; } });
      return; }
    const key = plain(U.view.key(p)), kv = nums(key), ch0 = U.choices(p).map(plain), X8 = p.sto && p.sto.x, isN = c => ['none: the cost is proportional', 'none: the cost is proportional to the number of ' + X8, 'none: cost ÷ ' + X8 + ' is the same for every pair'].indexOf(c) >= 0, ch = p.fam === 'rowOffB' ? ch0.filter(c => !isN(c)) : ch0; parts++;
    /* "none" is one of Q8(b)'s wrong answers in every other set (ruling 5): the mistake of judging the cost proportional */
    if (p.fam === 'rowOffB') { if (!ch0.slice(0, 3).some(isN)) fail(s, w, 'the paper does not offer none'); else { named++; noneWrong++; } }
    if (ch.length < (p.fam === 'rowOffB' ? 2 : 3)) fail(s, w, 'only ' + ch.length + ' wrong answers');
    if (new Set(ch).size !== ch.length) fail(s, w, 'a wrong answer twice');
    if (ch.indexOf(key) >= 0) fail(s, w, 'the key is a wrong answer');
    /* the key reads as the answer */
    const ans = Array.isArray(p.ans) ? p.ans.map(E.qnum) : [E.qnum(p.ans)];
    if (p.kind === 'num' && !(close(kv[0], ans[0]))) fail(s, w, 'the key "' + key + '" does not read as the answer');
    if ((p.kind === 'tab' || p.kind === 'tab3' || p.kind === 'two') && (kv.length !== ans.length || kv.some((v, i) => !close(v, ans[i])))) fail(s, w, 'the key "' + key + '" does not read as the answer');
    const ke = p.kind === 'eq' ? eqOf(key) : null;
    if (p.kind === 'eq' && (!ke || ke.y !== p.y || ke.x !== p.x || !close(ke.m, E.qnum(p.k)) || ke.b !== 0)) fail(s, w, 'the key "' + key + '" does not read as the answer');
    /* what the named mistakes give, in the key's own terms */
    const mods = p.kind === 'num' ? C.F[p.fam].models(p).map(m => [E.qnum(m.v)]) : p.kind === 'eq' ? C.F[p.fam].models(p).map(m => [E.qnum(m.m), E.qnum(m.b)]) : C.F[p.fam].models(p).map(m => m.vs.map(E.qnum));
    ch.forEach((c, i) => { if (p.fam === 'rowOffB' && i >= 2) return;   /* with none, two costs make its three */
      if (p.kind === 'eq') { const e = eqOf(c); if (!e || e.y !== p.y || (e.x && e.x !== p.x)) { fail(s, w, '"' + c + '" is not an equation in the question\'s letters'); return; }
        if (close(e.m, E.qnum(p.k)) && e.b === 0) fail(s, w, '"' + c + '" is the answer');
        if (i < 3) { if (mods.some(m => close(m[0], e.m) && close(m[1], e.b))) named++; else { filled++; byFam[p.fam] = (byFam[p.fam] || 0) + 1; if (e.b !== 0 || Math.abs(e.m - E.qnum(p.k)) > 2 * Math.max(1, Math.abs(E.qnum(p.k))) + 1e-9) fail(s, w, '"' + c + '" is neither a named mistake nor a nearby line'); } }
        return; }
      if (shape(c) !== shape(key)) fail(s, w, '"' + c + '" is not in the key\'s shape "' + key + '"');
      const v = nums(c).slice(0, ans.length); if (v.length !== ans.length) { fail(s, w, '"' + c + '" has ' + v.length + ' numbers'); return; }
      if (v.every((x, j) => close(x, ans[j]))) fail(s, w, '"' + c + '" is the answer');
      if (i < 3) { const m = mods.some(mv => mv.every((x, j) => close(x, v[j]))) || p.fam === 'rowOffB' && mods.some(mv => close(mv[0], v[0]));
        if (m) named++; else { filled++; byFam[p.fam] = (byFam[p.fam] || 0) + 1;
          const off = v.map((x, j) => Math.abs(x - ans[j])), lim = p.fam === 'rowOffB' ? 0.31 : 3 * Math.max(1, ...ans.map(a => E.places(E.qv(String(a))) > 0 ? 0.1 : 1));
          if (!(off.reduce((a, b) => a + b, 0) <= lim + 1e-9)) fail(s, w, '"' + c + '" is neither a named mistake nor a value near the answer'); } } });
  });
}));
console.log(N + ' sets: ' + parts + ' typed parts, three wrong answers each — ' + named + ' a named mistake, ' + filled + ' a nearby value' + (filled ? ' (' + Object.keys(byFam).sort().map(k => k + ' ' + byFam[k]).join(', ') + ')' : '') +
  '; ' + lparts + ' lines to graph, three wrong lines each — ' + lnamed + ' the unit\'s named mistakes, none the kit\'s; Q8(b): none offered as a wrong answer in ' + noneWrong + ' sets, the key in ' + noneKey / 3 + ' (each with three changed costs)');
console.log('Q8(b)\'s none as the key (ruling 58), by wording: ' + JSON.stringify(noneForms));
if (nfail) { console.log(nfail + ' PROBLEMS'); fails.forEach(f => console.log('  ' + f)); process.exit(1); }
console.log('mc_check: ALL SOUND');
