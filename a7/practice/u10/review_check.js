/* A7 Unit 10 practice: the review's rulings (a7/reference/A7 Unit 10 Practice Page - Review Rulings.md, the lead, 28 Nov 2026),
   proved over 20,000 sets from what each set prints — its stems, figures, options, the parts' lines, the help (Hints 1–3, the
   walkthrough) and the all-multiple-choice paper's options — read here with this file's own reader, never from the engine's tags
   (a story's id, an option's kind, `ok`, `wrong`, `ids`).   node review_check.js [sets=20000]   → exits 1 on any failure.
     2   every choice part has exactly one true option, judged from the set's printed numbers, and it is the key: Q3's graphs,
         Q6(b), Q10(a) and (b), Q12, and Q1's four options on the all-multiple-choice paper; Q2's select-all keys exactly its true
         options
     4   every fraction (.fr) sits in a spoken label that says it "… over …"; no label speaks a fraction as a slash
     6   no Q12 option holds a minus sign
     7   Q6(b)'s key is the amount added in 25% of sets or more and the amount lost in 25% or more; Q10(a)'s key is the slope's
         meaning in 40% to 60% of sets, and (a) and (b) ask the numbers in the order the equation writes them
     8   Q7's slope triangles: 15 shapes or more, none in more than 12% of sets; the side given horizontal in 40% to 60%
     10  no spoken label or figure description writes a hyphen for minus
     11  no wrong graph of Q3 in more than 10% of sets
     12  every number of 1,000 or more carries its comma (text, labels, figures, the help); no sentence starts with a numeral
     13  Q1: by the rate's sign and size, the proportional share within 10 points of the whole
     15  Q8: three or more of the line's grid points in its window, in every set
     17  Q10: every number a part asks about is printed in its equation
     21  Q9(b): the key ends at a corner of its window in under 15% of sets (and starts at one in under 15%)
     22  Q1 on the all-multiple-choice paper: two options say proportional and two do not; the key's y with the other answer is the
         second wrong option
     29  how a plane's y-axis counts, as its description and Q6's words say it, is how its numbers count
     30  in every choice part (the page's, and the all-multiple-choice paper's typed parts), the key is the one longest option in
         at most 30% of sets, and the one shortest in at most 30%
     31  no part asks a line the lessons tell in words that ruling 43 had missed (R3's moments.py, nine), or the paper's Q3 dots,
         y = 2x + 2
     33  no two questions of a set share a subject, read from the stems' words
     35  every Q12 "For every increase" option ends in its unit
     43  (the review's own 43, 28 Nov 2026, not the lessons' ruling 43 of PLAN.md) Q1's tables rise in 40% to 60% of sets
     44  any two of the key's grid points inside the window are right, Q8 and Q9(b), by the kit's judge with the unit's words
     45  no figure label on an axis number
     46  every story's numbers possible for its thing: a charge from 0 to 100 percent, a kettle's or a pot's water at 100 °C or
         below, every amount 0 or more
     47  Q3: the straight graphs that miss the origin rise in 60% of sets or more; the key the one straight rising graph in 10% at
         most; no key slope in more than 30% of sets, and the key's dots on y = x in half the dot keys at most
     48  each point's name nearest its own dot
     49  no two of a line graph's axis numbers closer than 2 units; a grid wider than −6…6 numbered every second line
     50  Q1's rate kinds, for each sign, in their drawn shares (within 8 points)
     52  a growing Q9 story never says "holds" */
'use strict';
const U = require('./unit.js'), E = require('./engine.js'), C = require('./coach.js'), LG = require('../kit/lgraph.js');
const { Q, qadd, qsub, qmul, qdiv, qneg, qabs, qeq, qsign } = E;
const N = +(process.argv[2] || 20000), bad = [], across = [], byRule = {}; let nbad = 0;
/* the first 40 failures in full, every failure counted by its ruling, and every failure across the sets (7, 8, 11, 13, 21, 30) */
const fail = (w, why) => { nbad++; const r = (/\(ruling (\d+)/.exec(why) || [])[1] || 'reading'; byRule[r] = (byRule[r] || 0) + 1;
  if (w === 'all sets') across.push(why); else if (bad.length < 40) bad.push(w + ': ' + why); };
/* ---------------------------------------------------------------- reading what prints */
const FR = /<span class="fr"><span class="nu">((?:(?!<\/?span\b)[\s\S])*)<\/span><span class="de">((?:(?!<\/?span\b)[\s\S])*)<\/span><\/span>/g;
const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, '\'').replace(/&amp;/g, '&');
/* the words as they read, a fraction as [nu/de], a picture left out */
const txt = h => ent(String(h == null ? '' : h).replace(FR, '[$1/$2]').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, '')).replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
const shown = h => txt(h).replace(/[[\]]/g, '');                    /* as drawn: the fraction bar a slash's width */
const allText = h => ent(String(h == null ? '' : h).replace(/<[^>]+>/g, ' ')).replace(/ /g, ' ');   /* every text node, a figure's too */
const num = s => E.qdec(String(s).replace(/[−–]/g, '-').replace(/[$,\s]/g, ''));
/* an expression in one letter, read as a line {m, b}: "[3/7]x", "2 − x", "5(x − 2)", "[x/7]", "0.25n + 2.50", "1.50 + 3.50w" */
function lin(src) {
  const s = String(src).replace(/[−–]/g, '-').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/\s+/g, '');
  let i = 0; const L = (m, b) => ({ m, b });
  const mul = (a, c) => { if (a.m.n !== 0n && c.m.n !== 0n) throw new Error('x times x'); return L(qadd(qmul(a.m, c.b), qmul(c.m, a.b)), qmul(a.b, c.b)); };
  const div = (a, c) => { if (c.m.n !== 0n) throw new Error('over x'); return L(qdiv(a.m, c.b), qdiv(a.b, c.b)); };
  function expr() { let v = term(); while (s[i] === '+' || s[i] === '-') { const op = s[i++], t = term(); v = op === '+' ? L(qadd(v.m, t.m), qadd(v.b, t.b)) : L(qsub(v.m, t.m), qsub(v.b, t.b)); } return v; }
  function term() { let v = factor(); while (i < s.length && /[·(\[a-zA-Z\d.]/.test(s[i])) { if (s[i] === '·') i++; v = mul(v, factor()); } return v; }
  function factor() {
    if (s[i] === '-') { i++; const f = factor(); return L(qneg(f.m), qneg(f.b)); }
    if (s[i] === '(') { i++; const v = expr(); if (s[i++] !== ')') throw new Error('no )'); return v; }
    if (s[i] === '[') { let d = 1, j = i + 1; for (; j < s.length && d; j++) d += s[j] === '[' ? 1 : s[j] === ']' ? -1 : 0;
      const body = s.slice(i + 1, j - 1), k = body.lastIndexOf('/'); i = j; return div(lin(body.slice(0, k)), lin(body.slice(k + 1))); }
    let m = /^(?:\d+(?:\.\d+)?|\.\d+)/.exec(s.slice(i)); if (m) { i += m[0].length; return L(Q(0), E.qdec(m[0])); }
    if (/[a-zA-Z]/.test(s[i] || '')) { i++; return L(Q(1), Q(0)); }
    throw new Error('cannot read "' + s + '" at ' + i);
  }
  const v = expr(); if (i !== s.length) throw new Error('cannot read "' + s + '"'); return v;
}
const lineKey = l => E.kstr(l.m) + ',' + E.kstr(l.b);
const through = (P, R) => { const m = qdiv(qsub(R[1], P[1]), qsub(R[0], P[0])); return { m, b: qsub(P[1], qmul(m, P[0])) }; };
const pairs = t => [...String(t).matchAll(/\((−?[\d.,]*\d), (−?[\d.,]*\d)\)/g)].map(z => [num(z[1]), num(z[2])]);
const said = h => [...String(h).matchAll(/aria-label="([^"]*)"/g)].map(z => ent(z[1]));
/* every math label with what it holds (its spans balanced) */
function mathSpans(h) {
  const out = [], re = /<span class="m" role="img" aria-label="([^"]*)">/g; let z;
  while ((z = re.exec(h))) { const tag = /<(\/?)span\b[^>]*>/g; let d = 1, t; tag.lastIndex = z.index + z[0].length;
    while (d && (t = tag.exec(h))) d += t[1] ? -1 : 1;
    out.push({ label: ent(z[1]), inner: h.slice(z.index + z[0].length, t ? t.index : h.length) }); }
  return out;
}
/* ---------------------------------------------------------------- the words every text must keep (rulings 4, 10, 12) */
const T = { texts: 0, labels: 0, fracs: 0, sentences: 0, big: 0 };
function words(w, h, o) {
  h = String(h == null ? '' : h); if (!h) return; o = o || {}; T.texts++;
  /* 4: every fraction inside a label that says "over" */
  const ms = mathSpans(h), inside = ms.reduce((a, z) => a + (z.inner.match(/class="fr"/g) || []).length, 0), all = (h.match(/class="fr"/g) || []).length;
  ms.forEach(z => { const f = (z.inner.match(/class="fr"/g) || []).length; T.fracs += f; if (f > (z.label.match(/ over /g) || []).length) fail(w, 'a fraction not spoken "over" (ruling 4): "' + z.label + '"'); });
  if (all > inside) fail(w, 'a fraction outside any spoken label (ruling 4): ' + txt(h).slice(0, 90));
  said(h).forEach(a => { T.labels++;
    if (/\d\s*\/\s*\d/.test(a)) fail(w, 'a label speaks a fraction as a slash (ruling 4): "' + a.slice(0, 90) + '"');
    /* 10: the minus sign, never a hyphen */
    if (/-\s?\d/.test(a)) fail(w, 'a hyphen for minus in what a screen reader says (ruling 10): "' + a.slice(0, 90) + '"');
    if (/(?<![\d.,\/])\d{4,}(?!\d)/.test(a)) fail(w, 'a number of 1,000 or more without its comma, spoken (ruling 12): "' + a.slice(0, 90) + '"'); });
  /* 12: commas, in the words and in a figure's own text */
  const big = /(?<![\d.,\/])\d{4,}(?!\d)/.exec(allText(h)); if (big) fail(w, 'a number of 1,000 or more without its comma (ruling 12): ' + big[0]);
  T.big += (allText(h).match(/\d{1,3}(?:,\d{3})+/g) || []).length;
  if (o.sentences === false) return;
  txt(h).split(/(?<=[.!?])\s+/).forEach(sn => { T.sentences++;
    if (/^[−-]?\(?\d/.test(sn) && /[.!?]$/.test(sn) && /[A-Za-z]{3,}/.test(sn)) fail(w, 'a sentence starts with a numeral (ruling 12): "' + sn.slice(0, 70) + '"'); });
}
/* the help of a part (Hints 1–3, the walkthrough), each text read by words(); returns them all, for a ruling that reads them too */
function help(w, x, type) {
  const ctx = { prevOk: true }, R = U.rungs(x, type, ctx) || {}, all = [], say = (sw, h, o) => { if (h) { all.push(String(h)); words(sw, h, o); } };
  say(w + ' Hint 1', R.notice); say(w + ' Hint 2', (R.first || {}).say);
  (U.solution(x, type, ctx) || []).forEach((l, i) => { say(w + ' Hint 3 line ' + (i + 1), l.say); if (typeof l.ex === 'string') say(w + ' Hint 3 line ' + (i + 1), l.ex); });
  (U.walk(x, type, ctx) || []).forEach((st, i) => { const sw = w + ' step ' + (i + 1); say(sw, st.ask); say(sw, st.hint); say(sw, st.pic, { sentences: false });
    (st.opts || []).forEach(z => { say(sw, z.label); say(sw, z.why); }); });
  return all;
}
/* ---------------------------------------------------------------- the subjects, from the stems' words (ruling 33) */
const SUBJ = [['snow', /\bsnow\b/i], ['a phone’s battery', /\bbattery\b|\bphone charges\b/i], ['a phone plan', /\bphone plan\b/i], ['a pool', /\bpool\b/i],
  ['a hiker', /\bhiker\b/i], ['ice', /\bice\b|\bicicle\b/i], ['a plant', /\bplant\b|\bbamboo\b|\bsunflower\b/i], ['a balloon', /\bballoon\b/i],
  ['water on a stove', /\bkettle\b|\bstove\b/i], ['fuel', /\bfuel\b|\bgas\b/i], ['a water tank', /\bfish tank\b|\bpump\b/i], ['a hose', /\bhose\b/i],
  ['a bike', /\bbike|\bcyclist\b/i], ['a card', /\bcard\b/i], ['a bathtub', /\bbathtub\b|\btub\b/i], ['a barrel', /\bbarrel\b/i], ['a jug', /\bjug\b/i],
  ['paint', /\bpaint/i], ['birdseed', /\bseed\b/i], ['a drone', /\bdrone\b/i], ['a puppy', /\bpuppy\b/i], ['a truck', /\btruck\b/i], ['a diver', /\bdiver\b/i],
  ['a spring', /\bspring\b/i], ['a plane', /\bplane\b/i], ['a tutor', /\btutor\b/i], ['a taxi', /\btaxi\b/i], ['a gym', /\bgym\b/i], ['bowling', /\bbowling\b/i],
  ['parking', /\bparking\b/i], ['skating', /\bskat/i], ['laundry', /\blaundromat\b/i], ['crafts', /\bcraft\b|\bpottery\b|\bbeads\b/i], ['a kayak', /\bkayak\b/i],
  ['movies', /\bmovie\b/i], ['apples', /\bapples?\b/i], ['soil', /\bsoil\b/i], ['pizza', /\bpizza\b/i]];
/* ---------------------------------------------------------------- R3's lines (ruling 31): moments.py's nine MISSING on the frozen copy,
   and the paper's Q3 graph D */
const R31 = { '-700,6800': 'l04 hiker', '-7,100': 'l04 gift card', '6,10': 'l04 bike rental', '3,5.5': 'l07 taxi', '9,12': 'l07 rental',
  '45,40': 'l07 rental', '-4.5,50': 'l07 coffee card', '40,30': 'l07 rental', '20,30': 'l10 tutor', '2,2': 'the paper\'s Q3 dots' };
/* ---------------------------------------------------------------- tallies */
const S = { gaps49: 0, q1kd: {}, planes: 0, counts: 0, q1rise: 0, pairs: 0, nums46: 0, q3cdUp: 0, q3onlyUp: 0, q3slope: {}, q3dots1: [0, 0], labels45: 0, names48: 0, q6: { add: 0, lose: 0 }, q10slope: 0, q7: {}, q7h: 0, q3: {}, q1: {}, q1all: [0, 0], q9end: 0, q9start: 0, lens: {}, lines: 0, subj: 0, choices: 0 };
const pct = (a, b) => 100 * a / b;
function lens(k, opts, key) {
  const L = opts.map(o => shown(o).length), t = S.lens[k] = S.lens[k] || [0, 0, 0]; t[0]++;
  if (L.every((l, i) => i === key || l < L[key])) t[1]++; if (L.every((l, i) => i === key || l > L[key])) t[2]++;
}
function one(w, truth, key, what) {
  S.choices++; const n = truth.filter(Boolean).length;
  if (n !== 1 || !truth[key]) fail(w, (n === 1 ? 'the one true option is not the key' : n + ' true options') + ' (ruling 2): ' + what);
}
for (let seed = 1; seed <= N; seed++) {
  const its = []; U.generate(seed).sections.forEach(sec => sec.items.forEach(it => its.push(it)));
  const w = 'set ' + seed, parts = its.map(it => E.partsOf(it)), asked = [], HT = {};
  its.forEach((it, i) => { const q = 'Q' + (i + 1);
    words(w + ' ' + q + ' stem', it.stem); words(w + ' ' + q + ' figure', U.view.figure(it), { sentences: false });
    (it.opts || []).forEach((o, k) => words(w + ' ' + q + ' option ' + (k + 1), o));
    if (it.type === 'mc' || it.type === 'multi') help(w + ' ' + q, it, it.type);
    parts[i].forEach(p => { if (p === it) return; const pw = w + ' ' + q + (p.label || '');
      if (p.stem) words(pw, p.stem); (p.opts || []).forEach((o, k) => words(pw + ' option ' + (k + 1), o));
      if (it.type !== 'mc' && it.type !== 'multi') HT[i + (p.label || '')] = help(pw, p, p.kind === 'mc' ? 'mc' : p.kind === 'lgraph' ? 'lgraph' : 'text');
      /* the all-multiple-choice paper: the key and the first three wrong answers that differ (the kit's ui.js mcOf) */
      if (p.kind !== 'mc' && p.kind !== 'lgraph') { const key = U.view.key(p), seen = [shown(key)], wr = [];
        (U.choices(p) || []).forEach(h => { const t0 = typeof h === 'string' ? shown(h) : ''; if (t0 && seen.indexOf(t0) < 0 && wr.length < 3) { seen.push(t0); wr.push(h); } });
        [key].concat(wr).forEach((o, k) => words(pw + ' all-MC option ' + (k + 1), o));
        if (wr.length === 3) lens(q + (p.label || '') + ' (all-MC)', [key].concat(wr), 0);
        if (i === 0) { /* Q1 (rulings 2, 13, 22): the table as printed */
          const tb = /^x (.+) y (.+)$/.exec(allText(U.view.figure(it)).replace(/\s+/g, ' ').trim());
          if (!tb) { fail(w + ' Q1', 'the table does not read'); return; }
          const xs = tb[1].split(' ').map(num), ys = tb[2].split(' ').map(num), L = through([xs[0], ys[0]], [xs[1], ys[1]]);
          if (xs.some((x, j) => !qeq(E.yAt(L, x), ys[j]))) fail(w + ' Q1', 'the table is not a line');
          const yes = L.b.n === 0n, opts = [key].concat(wr).map(o => /^y = (.+?) when x = 0; (not )?proportional$/.exec(shown(o)));
          if (opts.some(z => !z)) { fail(w + ' Q1', 'an option does not read: ' + [key].concat(wr).map(shown).join(' | ')); return; }
          one(w + ' Q1 (all-MC)', opts.map(z => qeq(num(z[1]), L.b) && !z[2] === yes), 0, opts.map(z => z[0]).join(' | '));
          if (opts.filter(z => !z[2]).length !== 2) fail(w + ' Q1', 'the four options do not split two and two on proportional (ruling 22): ' + opts.map(z => z[0]).join(' | '));
          if (!(qeq(num(opts[2][1]), num(opts[0][1])) && !opts[2][2] !== !opts[0][2])) fail(w + ' Q1', 'the second wrong option is not the key\'s y with the other answer (ruling 22): ' + opts.map(z => z[0]).join(' | '));
          const r = qabs(L.m), size = r.d !== 1n ? 'not whole' : r.n <= 3n ? 'whole 1–3' : r.n <= 7n ? 'whole 4–7' : 'whole 8 up';
          [(qsign(L.m) < 0 ? 'falling' : 'rising') + ', ' + size, qsign(L.m) < 0 ? 'falling' : 'rising', size].forEach(k => { S.q1[k] = S.q1[k] || [0, 0]; S.q1[k][0]++; if (yes) S.q1[k][1]++; });
          S.q1all[0]++; if (yes) S.q1all[1]++; if (qsign(L.m) > 0) S.q1rise++; asked.push(L); } } });
  });
  try {
    /* Q2: the select-all keys exactly its proportional options — an equation through the origin, a description with no start amount */
    { const it = its[1], truth = it.opts.map(o => { const t = txt(o), z = /^y = (.+)$/.exec(t); if (z) { const L = lin(z[1]); asked.push(L); return L.b.n === 0n; } return !/\bplus\b/.test(t); });
      const right = truth.map((v, k) => v ? k : -1).filter(k => k >= 0); S.choices++;
      if (right.join() !== [].concat(it.correct).sort((a, b) => a - b).join()) fail(w + ' Q2', 'the proportional options are ' + right + ', the key ' + it.correct + ' (ruling 2)'); }
    /* Q3: one graph proportional — dots on a line through the origin, a line through it; a curve never */
    { const it = its[2], truth = it.graphs.map(g => {
        if (g.g === 'curve') return false;
        if (g.g === 'line') { asked.push({ m: g.m, b: g.b }); return g.b.n === 0n; }
        const P = g.pts, L0 = P.length > 1 ? through(P[0], P[1]) : null; if (L0 && P.every(p => qeq(E.yAt(L0, p[0]), p[1]))) asked.push(L0);   /* dots on a line ask it; dots on a curve ask none */
        const nz = P.filter(p => p[0].n !== 0n), r0 = nz.length ? qdiv(nz[0][1], nz[0][0]) : null;
        return P.every(p => p[0].n !== 0n || p[1].n === 0n) && nz.length > 0 && nz.every(p => qeq(qdiv(p[1], p[0]), r0)); });
      one(w + ' Q3', truth, it.correct, 'graphs ' + truth.map(v => v ? 'yes' : 'no').join(', '));
      /* 47: the straight graphs that miss the origin rise in most sets, so the key is seldom the one straight rising graph; and the
         key's slope varies */
      const slopeOf = g => g.g === 'line' ? g.m : g.g === 'dots' && g.pts.length > 1 && g.pts.every(q => qeq(E.yAt(through(g.pts[0], g.pts[1]), q[0]), q[1])) ? through(g.pts[0], g.pts[1]).m : null;
      const key = it.graphs[it.correct], km = slopeOf(key), others = it.graphs.filter((g, k) => k !== it.correct).map(slopeOf).filter(Boolean);
      const cdw = it.graphs.filter((g, k) => k !== it.correct && g.g === 'dots' && slopeOf(g));
      if (cdw.length && qsign(slopeOf(cdw[0])) > 0) S.q3cdUp++;
      if (!others.some(z => qsign(z) > 0)) S.q3onlyUp++;
      { const k0 = E.kstr(km); S.q3slope[k0] = (S.q3slope[k0] || 0) + 1; if (key.g === 'dots') { S.q3dots1[0]++; if (qeq(km, Q(1))) S.q3dots1[1]++; } }
      it.graphs.forEach((g, k) => { if (k === it.correct) return; const id = g.g === 'curve' ? 'the curve y = ' + E.kstr(g.a) + 'x²' : g.g === 'line' ? 'the line ' + lineKey(g) : 'the dots ' + g.pts.map(p => '(' + E.kstr(p[0]) + ', ' + E.kstr(p[1]) + ')').join(' ');
        S.q3[id] = (S.q3[id] || 0) + 1; }); }
    /* Q6(b): the slope from the figure's two marked points; the meaning of the slope is the amount added (rising) or lost (falling) */
    { const it = its[5], P = pairs((/marked points ([^.]*)/.exec(said(U.view.figure(it)).join(' ')) || [])[1] || ''), pb = it.parts[1];
      if (P.length !== 2) throw new Error('Q6: the figure does not name two marked points');
      const L = through(P[0], P[1]), r = qabs(L.m); asked.push(L);
      const kinds = pb.opts.map(o => { const t = txt(o); return /at the start$/.test(t) ? 'start' : /\btakes?\b/.test(t) ? 'turn'
        : /\b(added|gains?|climbs|rises|grows|deeper)\b/.test(t) ? 'add' : /\b(loses|burns|spends|eat|goes down|comes down|melt|shrinks)\b/.test(t) ? 'lose' : null; });
      if (kinds.some(k => !k)) fail(w + ' Q6b', 'an option does not read: ' + pb.opts.map(txt).join(' | '));
      one(w + ' Q6b', kinds.map(k => k === 'add' ? qsign(L.m) > 0 : k === 'lose' ? qsign(L.m) < 0 : k === 'start' ? qeq(r, L.b) : qeq(r, Q(1))), pb.correct, pb.opts.map(txt).join(' | '));
      if (kinds[pb.correct] === 'add') S.q6.add++; else if (kinds[pb.correct] === 'lose') S.q6.lose++;
      lens('Q6b', pb.opts, pb.correct); }
    /* 45 and 48: no figure label on an axis number (each read as its ink); each point's name nearest its own dot */
    its.forEach((it, i) => { const f = String(U.view.figure(it)); if (!/class="fig plane"/.test(f)) return; const q = 'Q' + (i + 1);
      const ink = (x, y, t, fs, an) => { const wv = String(t).length * fs * 0.6; return [an === 'start' ? x : an === 'end' ? x - wv : x - wv / 2, y - 0.36 * fs, wv, 0.72 * fs]; };
      const meet = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
      const nums = [...f.matchAll(/<text class="tick( yt)?" x="([-\d.]+)" y="([-\d.]+)">([^<]+)<\/text>/g)].map(m => ({ t: m[4], box: ink(+m[2], +m[3], m[4], 15, m[1] ? 'end' : 'middle') }));
      const dots = [...f.matchAll(/<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)" cx="([-\d.]+)" cy="([-\d.]+)"/g)].map(m => ({ k: m[1] + ',' + m[2], x: +m[3], y: +m[4] }));
      const names = [...f.matchAll(/<rect class="lbg" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)" rx="3"\/><text class="plab" data-for="([^"]+)"[^>]*>([^<]*)<\/text>/g)].map(m => ({ k: m[5], t: m[6], bx: [+m[1], +m[2], +m[3], +m[4]] }));
      const labs = [...f.matchAll(/<text class="trin" data-side="\w+" data-v="[^"]+" x="([-\d.]+)" y="([-\d.]+)"( text-anchor="start")?>([^<]+)<\/text>/g)].map(m => ({ t: m[4], box: ink(+m[1], +m[2], m[4], 17, m[3] ? 'start' : 'middle') }))
        .concat(names.map(n0 => ({ t: n0.t, box: ink(n0.bx[0] + 2, n0.bx[1] + n0.bx[3] / 2, n0.t, 17, 'start') })),
          [...f.matchAll(/<text class="axn( axs)?" x="([-\d.]+)" y="([-\d.]+)"( text-anchor="start")?>([^<]+)<\/text>/g)].map(m => ({ t: m[5], box: ink(+m[2], +m[3], m[5], 17, m[1] ? 'start' : 'middle') })));
      labs.forEach(L => { S.labels45++; nums.forEach(N => { if (meet(L.box, N.box)) fail(w + ' ' + q + ' figure', 'the label "' + L.t + '" sits on the axis number ' + N.t + ' (ruling 45)'); }); });
      names.forEach(n0 => { S.names48++; const d = z => Math.hypot(Math.max(n0.bx[0] - z.x, 0, z.x - n0.bx[0] - n0.bx[2]), Math.max(n0.bx[1] - z.y, 0, z.y - n0.bx[1] - n0.bx[3]));
        const nd = dots.slice().sort((a, b) => d(a) - d(b))[0]; if (nd && nd.k !== n0.k) fail(w + ' ' + q + ' figure', 'the name "' + n0.t + '" is nearer the dot ' + nd.k + ' than its own (ruling 48)'); }); });
    /* 29: how a plane's y-axis counts, as its description and Q6's words say it, is how its numbers count */
    its.forEach((it, i) => { const f = String(U.view.figure(it)); if (!/class="fig plane"/.test(f)) return;
      const yt = [...f.matchAll(/<text class="tick yt"[^>]*>([^<]*)<\/text>/g)].map(z => num(z[1])).sort((a, b) => E.qlt(a, b) ? -1 : 1);
      const step = yt.slice(1).map((v, k) => qsub(v, yt[k])).reduce((a, d) => !a || E.qlt(d, a) ? d : a, null), q = 'Q' + (i + 1);
      const cb = /counting by ([\d,.]+)/.exec(said(f).join(' ')); S.planes++;
      if (cb && !(step && qeq(num(cb[1]), step))) fail(w + ' ' + q + ' figure', 'it says the y-axis counts by ' + cb[1] + ', and its numbers count by ' + (step ? E.kstr(step) : 'nothing') + ' (ruling 29)');
      if (i === 5) [C.F.fallA.rule(it.parts[0])].concat(HT['5a'] || [], HT['5b'] || []).forEach(h => { for (const z of txt(h).matchAll(/\bcounts? by ([\d,.]*\d)/g)) { S.counts++;
        if (!(step && qeq(num(z[1]), step))) fail(w + ' Q6', 'its words say the y-axis counts by ' + z[1] + ', and its numbers count by ' + (step ? E.kstr(step) : 'nothing') + ' (ruling 29)'); } }); });
    /* Q7: the triangle as described */
    { const z = /a horizontal side of (\d+) and a vertical side of (\d+)/.exec(said(U.view.figure(its[6])).join(' '));
      if (!z) throw new Error('Q7: the figure does not name its triangle'); const k = z[1] + ' across, ' + z[2] + ' up'; S.q7[k] = (S.q7[k] || 0) + 1;
      if (/has a horizontal side of/.test(txt(its[6].stem))) S.q7h++; }
    /* Q8: the line printed; three of its grid points in the window */
    { const p = parts[7][0], z = /equation y = (.+)\.$/.exec(txt(its[7].stem)), L = lin(z[1]), g = p.grid; let n = 0; asked.push(L);
      for (let x = g.x[0]; x <= g.x[1]; x += g.xs || 1) { const y = E.yAt(L, Q(x)); if (y.d === 1n && y.n % BigInt(g.ys || 1) === 0n && Number(y.n) >= g.y[0] && Number(y.n) <= g.y[1]) n++; }
      if (n < 3) fail(w + ' Q8', 'only ' + n + ' of the line\'s grid points in its window (ruling 15)'); }
    /* 49: on every line graph's grid no two axis numbers closer than 2 units, and a grid wider than −6…6 numbered every second
       line (the kit's geometry); 52: a growing Q9 story never says its thing "holds" the start, which reads as its size */
    [parts[7][0], parts[8][1]].forEach((p, j) => { const g = LG.geom(p), twK = t => String(t).length * LG.FS * 0.6 + 2, G9 = p.grid;
      if (!j && (G9.x[1] - G9.x[0] > 12 || G9.y[1] - G9.y[0] > 12) && (G9.xn !== 2 || G9.yn !== 2)) fail(w + ' Q8', 'a grid wider than −6…6 numbered every ' + G9.xn + ' line (ruling 49)');
      g.xl.forEach((L, k) => { if (!k) return; S.gaps49++; const P = g.xl[k - 1], gap = (L.i - P.i) * g.C - (twK(L.t) + twK(P.t)) / 2; if (gap < 2) fail(w + (j ? ' Q9b' : ' Q8'), 'the axis numbers ' + P.t + ' and ' + L.t + ' are ' + gap.toFixed(1) + ' units apart (ruling 49)'); }); });
    if (qsign(num(parts[8][1].line.m)) > 0 && /\bholds\b/.test(txt(its[8].stem))) fail(w + ' Q9', 'a growing story says "holds": ' + txt(its[8].stem) + ' (ruling 52)');
    /* 50: Q1's rate kind, counted by sign */
    { const m1 = parts[0][0].l.m, kd = Number(m1.d) === 1 ? 1 : Number(m1.d), sg = qsign(m1) > 0 ? 'rising' : 'falling'; S.q1kd[sg] = S.q1kd[sg] || { n: 0 }; S.q1kd[sg].n++; S.q1kd[sg][kd] = (S.q1kd[sg][kd] || 0) + 1; }
    /* 44: any two of the key's grid points inside the window are right (Q8 and Q9(b): the kit's judge, with the unit's words) */
    [parts[7][0], parts[8][1]].forEach((p, j) => { const g = p.grid, L = { m: num(p.line.m), b: num(p.line.b) }, G = [];
      for (let x = g.x[0]; x <= g.x[1]; x += g.xs || 1) { const y = E.yAt(L, Q(x)); if (y.d === 1n && y.n % BigInt(g.ys || 1) === 0n && Number(y.n) >= g.y[0] && Number(y.n) <= g.y[1]) G.push([String(x), E.kstr(y)]); }
      G.forEach((A, i) => G.forEach((B, k) => { if (k <= i) return; S.pairs++; const r = LG.judge(p, [A, B], { prevOk: true }, U.judge.lgraph);
        if (r.v !== 'right') fail(w + (j ? ' Q9b' : ' Q8'), 'the key\'s grid points (' + A + ') and (' + B + ') are ' + r.v + ': ' + txt((r.what || []).join(' ')).slice(0, 120) + ' (ruling 44)'); })); });
    /* 46: every story's numbers possible for its thing — a charge in percent from 0 to 100, water in a kettle or a pot at 100 °C or
       below, every amount 0 or more: Q6's window and marked points, Q9's start, table and grid, Q11's table and start, Q12's start,
       Q16's moments */
    { const cap = t => /\bpercent\b/.test(t) ? 100 : /degrees Celsius/.test(t) && /\b(kettle|stove|pot of water)\b/.test(t) ? 100 : Infinity;
      const hold = (q, t, vs) => { const c = cap(t); vs.forEach(v => { S.nums46++; const x = typeof v === 'number' ? v : Number(v.n) / Number(v.d);
        if (x < 0 || x > c) fail(w + ' ' + q, 'the number ' + x + ' is not possible for ' + (c === 100 ? (/percent/.test(t) ? 'a charge in percent' : 'water heated in a kettle or a pot') : 'an amount') + ' (ruling 46)'); }); };
      { const f = said(U.view.figure(its[5])).join(' '), z = /y = (\d[\d,]*) to (\d[\d,]*)/.exec(f); hold('Q6', txt(its[5].stem) + ' ' + f, [num(z[2])].concat(pairs((/marked points ([^.]*)/.exec(f) || [])[1] || '').map(P => P[1]))); }
      { const it = its[8], st = txt(it.stem); hold('Q9', st, [num((/(\d[\d,]*(?:\.\d+)?)/.exec(st) || [])[1])].concat(it.parts[0].ans, [it.parts[1].grid.y[1]])); }
      { const it = its[10], tb = /^(.+?) (−?[\d.,]+(?: −?[\d.,]+)+) (.+?) (−?[\d.,]+(?: −?[\d.,]+)+)$/.exec(allText(U.view.figure(it)).replace(/\s+/g, ' ').trim());
        if (!tb) fail(w + ' Q11', 'the table does not read'); else hold('Q11', txt(it.stem), tb[4].split(' ').map(num).concat([it.parts[1].ans])); }
      { const it = its[11], z = /The equation ([a-zA-Z]) = (.+?) gives/.exec(txt(it.stem)); hold('Q12', txt(it.stem), [lin(z[2]).b]); }
      { const t = txt(its[15].stem); hold('Q16', t, [...t.matchAll(/(\d[\d,]*(?:\.\d+)?) percent\b/g)].map(z => num(z[1]))); } }
    /* Q9(b): the key's ends against its window */
    { const p = parts[8][1], g = p.grid, L = { m: num(p.line.m), b: num(p.line.b) }, xe = p.domain[1], ye = E.yAt(L, Q(xe)); asked.push(L);
      if (xe === g.x[1] && (qeq(ye, Q(g.y[0])) || qeq(ye, Q(g.y[1])))) S.q9end++;
      if (p.domain[0] === g.x[0] && qeq(L.b, Q(g.y[1]))) S.q9start++; }
    /* Q10: the equation printed; each meaning true or false by its numbers */
    { const it = its[9], z = /The equation ([a-z]) = (.+?) gives/.exec(txt(it.stem)), L = lin(z[2]), at = [];
      asked.push(L);
      it.parts.forEach((p, j) => { const asks = txt(p.stem), n0 = num(asks), re = new RegExp('(?<![\\d.,])' + asks.replace(/[.$]/g, '\\$&') + '(?![\\d]|[.,]\\d)');
        const kinds = p.opts.map(o => { const t = txt(o); return /^The amount each /.test(t) ? 'each' : /^The number of /.test(t) ? 'count' : /\b(1|one)\b/.test(t) ? 'one' : /\b(no|0|before)\b/.test(t) ? 'start' : null; });
        if (kinds.some(k => !k)) fail(w + ' Q10' + p.label, 'an option does not read: ' + p.opts.map(txt).join(' | '));
        one(w + ' Q10' + p.label, kinds.map(k => k === 'each' ? qeq(n0, L.m) : k === 'start' ? qeq(n0, L.b) : k === 'one' ? qeq(n0, qadd(L.m, L.b)) : false), p.correct, 'asks ' + asks + ' in c = ' + z[2]);
        if (j === 0 && kinds[p.correct] === 'each') S.q10slope++;
        const m0 = re.exec(z[2]); if (!m0) fail(w + ' Q10' + p.label, 'it asks about ' + asks + ', which c = ' + z[2] + ' does not print (ruling 17)'); at.push(m0 ? m0.index : -1);
        lens('Q10' + p.label, p.opts, p.correct); });
      if (!(at[0] < at[1])) fail(w + ' Q10', '(a) and (b) do not ask the numbers in the order written (ruling 7): c = ' + z[2]); }
    /* Q12: the equation printed; each option a statement true or false by its numbers */
    { const it = its[11], st = txt(it.stem), z = /The equation ([a-zA-Z]) = (.+?) gives/.exec(st), L = lin(z[2]), r = qabs(L.m), up = qsign(L.m) > 0;
      const xu = ((/\b[a-zA-Z] (hours|minutes|ounces|days)\b/.exec(st) || [])[1] || '').replace(/s$/, ''); asked.push(L);
      const truth = it.opts.map(o => { const t = txt(o); let y;
        if (/[−-]\s?\d/.test(t)) fail(w + ' Q12', 'an option with a minus sign (ruling 6): ' + t);
        if ((y = /^For every increase of 1 ([a-z]+(?: Celsius)?)(?: in the [a-z ]+?)?, the (.+) (increases|decreases) ([\d.,]*\d)( [a-z]+(?: Celsius)?)?\.$/.exec(t))) {
          if (!y[5]) fail(w + ' Q12', 'an option without its unit (ruling 35): ' + t);
          const v = num(y[4]), dir = (y[3] === 'increases') === up; return dir && qeq(v, y[1] === xu ? r : qdiv(Q(1), r)); }
        if ((y = / is ([\d.,]*\d) times the /.exec(t))) return L.b.n === 0n && qeq(num(y[1]), L.m);
        if ((y = /^(?:At 0 [a-z]+,|A weight of 0 ounces) .*?([\d.,]*\d) [a-z]+(?: Celsius)?\.$/.exec(t))) return qeq(num(y[1]), L.b);
        fail(w + ' Q12', 'an option does not read: ' + t); return false; });
      one(w + ' Q12', truth, it.correct, it.opts.map(txt).join(' | ')); lens('Q12', it.opts, it.correct); }
  } catch (e) { fail(w, 'a question does not read: ' + e.message); }
  /* 31: every line a part asks, held to R3's list */
  parts.forEach(ps => ps.forEach(p => { if (p.l && p.l.m) asked.push(p.l); }));
  asked.forEach(L => { S.lines++; const k = lineKey(L); if (R31[k]) fail(w, 'it asks the line ' + k + ', ' + R31[k] + ' (ruling 31)'); });
  /* 33: the subjects, from the stems (Q2's from its options) */
  const where = {}; its.forEach((it, i) => { const t = txt(it.stem) + ' ' + (it.type === 'multi' ? (it.opts || []).map(txt).join(' ') : '');
    SUBJ.forEach(([s, re]) => { if (!re.test(t)) return; S.subj++; if (where[s] && where[s] !== i + 1) fail(w, 'Q' + where[s] + ' and Q' + (i + 1) + ' share a subject, ' + s + ' (ruling 33)'); else where[s] = i + 1; }); });
}
/* ---------------------------------------------------------------- across the sets: shares, which need 2,000 sets or more (plant_check.py runs 300) */
const POP = N >= 2000, across0 = (why) => { if (POP) fail('all sets', why); };
if (pct(S.q6.add, N) < 25 || pct(S.q6.lose, N) < 25) across0('Q6(b)\'s key: the amount added in ' + pct(S.q6.add, N).toFixed(1) + '%, lost in ' + pct(S.q6.lose, N).toFixed(1) + '% (ruling 7: each 25% or more)');
if (pct(S.q10slope, N) < 40 || pct(S.q10slope, N) > 60) across0('Q10(a)\'s key is the slope\'s meaning in ' + pct(S.q10slope, N).toFixed(1) + '% (ruling 7: 40% to 60%)');
const q7 = Object.entries(S.q7).sort((a, b) => b[1] - a[1]);
if (q7.length < 15 || pct(q7[0][1], N) > 12) across0('Q7: ' + q7.length + ' shapes, ' + q7[0][0] + ' in ' + pct(q7[0][1], N).toFixed(1) + '% (ruling 8: 15 or more, none over 12%)');
if (pct(S.q7h, N) < 40 || pct(S.q7h, N) > 60) across0('Q7 gives the horizontal side in ' + pct(S.q7h, N).toFixed(1) + '% (ruling 8: evenly)');
const q3 = Object.entries(S.q3).sort((a, b) => b[1] - a[1]);
if (pct(q3[0][1], N) > 10) across0('Q3: ' + q3[0][0] + ' in ' + pct(q3[0][1], N).toFixed(1) + '% (ruling 11: none over 10%)');
const all1 = pct(S.q1all[1], S.q1all[0]);
/* 50: for each sign, every kind of rate it has in its share of the weights drawn (whole 0.5, halves 0.15, thirds 0.2, quarters
   0.15, a kind the sign never has leaving its share to the rest), within 8 points */
Object.entries(S.q1kd).forEach(([sg, c]) => { const W = { 1: 0.5, 2: 0.15, 3: 0.2, 4: 0.15 }, have = Object.keys(W).filter(k => c[k]), tot = have.reduce((a, k) => a + W[k], 0);
  have.forEach(k => { const want = 100 * W[k] / tot, got = pct(c[k], c.n); if (Math.abs(got - want) > 8) across0('Q1: a ' + sg + ' table\'s rate ' + ({ 1: 'whole', 2: 'a half', 3: 'a third', 4: 'a quarter' })[k] + ' in ' + got.toFixed(1) + '%, drawn for ' + want.toFixed(1) + '% (ruling 50)'); }); });
if (pct(S.q3cdUp, N) < 60) across0('Q3: the dots with a constant rate rise in ' + pct(S.q3cdUp, N).toFixed(1) + '% of sets (ruling 47: most, 60% or more)');
if (pct(S.q3onlyUp, N) > 10) across0('Q3: the key is the one straight graph that rises in ' + pct(S.q3onlyUp, N).toFixed(1) + '% of sets (ruling 47: 10% at most)');
{ const top = Object.entries(S.q3slope).sort((a, b) => b[1] - a[1])[0]; if (pct(top[1], N) > 30) across0('Q3: the key\'s slope is ' + top[0] + ' in ' + pct(top[1], N).toFixed(1) + '% of sets (ruling 47: 30% at most)');
  if (pct(S.q3dots1[1], S.q3dots1[0]) > 50) across0('Q3: the key\'s dots are on y = x in ' + pct(S.q3dots1[1], S.q3dots1[0]).toFixed(1) + '% of the dot keys (ruling 47: half at most)'); }
if (pct(S.q1rise, N) < 40 || pct(S.q1rise, N) > 60) across0('Q1: a rising table in ' + pct(S.q1rise, N).toFixed(1) + '% of sets (ruling 43 of the review: 40% to 60%)');
Object.entries(S.q1).forEach(([k, [n, y]]) => { if (n >= N * 0.02 && Math.abs(pct(y, n) - all1) > 10) across0('Q1: rates ' + k + ' proportional in ' + pct(y, n).toFixed(1) + '% of ' + n + ', all ' + all1.toFixed(1) + '% (ruling 13: within 10 points)'); });
if (pct(S.q9end, N) >= 15) across0('Q9(b)\'s key ends at a corner in ' + pct(S.q9end, N).toFixed(1) + '% (ruling 21: under 15%)');
if (pct(S.q9start, N) >= 15) across0('Q9(b)\'s key starts at the top-left corner in ' + pct(S.q9start, N).toFixed(1) + '% (ruling 21: under 15%)');
let worst = ['', 0];
Object.entries(S.lens).forEach(([k, [n, lo, sh]]) => { const v = Math.max(lo, sh) / n; if (v > worst[1]) worst = [k, v];
  if (pct(lo, n) > 30 || pct(sh, n) > 30) across0(k + ': the key is the one longest option in ' + pct(lo, n).toFixed(1) + '%, the one shortest in ' + pct(sh, n).toFixed(1) + '% (ruling 30: at most 30% each)'); });
const q1w = Object.entries(S.q1).filter(([k, [n]]) => n >= N * 0.02).map(([k, [n, y]]) => Math.abs(pct(y, n) - all1)).reduce((a, b) => Math.max(a, b), 0);
console.log(N + ' sets: ' + T.texts + ' texts, ' + T.labels + ' spoken labels, ' + T.fracs + ' fractions, ' + T.sentences + ' sentences and ' + T.big + ' numbers of 1,000 or more read; ' +
  S.choices + ' choice parts judged; Q6(b)\'s key added ' + pct(S.q6.add, N).toFixed(1) + '%, lost ' + pct(S.q6.lose, N).toFixed(1) + '%; Q10(a)\'s key the slope ' + pct(S.q10slope, N).toFixed(1) + '%; Q7 ' +
  q7.length + ' shapes, the most ' + pct(q7[0][1], N).toFixed(1) + '%, the horizontal side given ' + pct(S.q7h, N).toFixed(1) + '%; Q3\'s most common wrong graph ' + pct(q3[0][1], N).toFixed(1) + '%; Q1 rising ' + pct(S.q1rise, N).toFixed(1) + '%, proportional ' +
  all1.toFixed(1) + '%, every rate class within ' + q1w.toFixed(1) + ' points; Q9(b)\'s key ends at a corner ' + pct(S.q9end, N).toFixed(1) + '%, starts at one ' + pct(S.q9start, N).toFixed(1) + '%; the key the one longest or shortest at most ' +
  (100 * worst[1]).toFixed(1) + '% (' + worst[0] + '); ' + S.lines + ' lines held to R3\'s ten; ' + S.subj + ' subjects read; ' + S.planes + ' planes\' y-axes and ' + S.counts + ' of Q6\'s "counts by" read; ' + S.pairs + ' pairs of a key\'s grid points right; ' + S.nums46 + ' story numbers possible; Q3\'s constant-rate dots rising ' + pct(S.q3cdUp, N).toFixed(1) + '%, the key the one straight rising graph ' + pct(S.q3onlyUp, N).toFixed(1) + '%, its most common slope ' + (Object.entries(S.q3slope).sort((a, b) => b[1] - a[1])[0] || ['', 0]).map((v, i) => i ? pct(v, N).toFixed(1) + '%' : v).join(' in ') + ', dot keys on y = x ' + pct(S.q3dots1[1], S.q3dots1[0]).toFixed(1) + '%; ' + S.labels45 + ' figure labels off the axis numbers; ' + S.names48 + ' names nearest their own dots; ' + S.gaps49 + ' gaps between a line graph\'s axis numbers; Q1\'s kinds ' + Object.entries(S.q1kd).map(([sg, c]) => sg + ' ' + [1, 2, 3, 4].map(k => ({ 1: 'whole', 2: 'halves', 3: 'thirds', 4: 'quarters' })[k] + ' ' + pct(c[k] || 0, c.n).toFixed(1) + '%').join(', ')).join('; '));
if (nbad) { bad.forEach(z => console.log('  ' + z)); across.forEach(z => console.log('  all sets: ' + z));
  console.log('  by ruling: ' + Object.keys(byRule).sort((a, b) => a - b).map(k => k + ': ' + byRule[k]).join(', ')); console.log('review_check: ' + nbad + ' PROBLEMS'); process.exit(1); }
console.log('review_check: ALL THE RULINGS HOLD' + (POP ? '' : ' (each set; the shares across sets need 2,000 sets or more)'));
