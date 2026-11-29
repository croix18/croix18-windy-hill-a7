/* A7 Unit 7 practice: the review's rulings for A7 Unit 10's page (a7/reference/A7 Unit 10 Practice Page - Review Rulings.md, the
   lead, 28 Nov 2026), every one that is not about Unit 10's own stories, proved over 20,000 sets from what each set prints — its
   stems, figures, options, the parts' lines, the help (Hints 1–3, the walkthrough) and the all-multiple-choice paper's options —
   read here with this file's own reader, never from the engine's tags (a story's id, an option's kind, `ok`, `ids`).
     node review_check.js [sets=20000]   → exits 1 on any failure.
     1   a key of 1,000 or more typed with its thousands comma is right (every number box, and the boxes of a part)
     2   every choice part has exactly one true option, judged from the set's printed numbers, and it is the key: Q2's four graphs,
         Q3's four lines, Q5(b), Q8(a), Q9; Q7's select-all keys exactly its true options
     3   a fraction greater than 1 typed as a mixed number is right, in a number box and in an equation (2 1/2 and 2 1/2x)
     4   every fraction (.fr) sits in a spoken label that says it "… over …"; no label speaks a fraction as a slash
     5   a typed equation that misses is told so at one of the question's own given pairs it misses, never "gives v, not v"
     6   no option holds a minus sign unless its key does
     9   every point the line to graph's help and verdicts name is a grid intersection of its own grid
     10  no spoken label or figure description writes a hyphen for minus
     12  every number of 1,000 or more carries its comma (text, labels, figures, the help); no sentence starts with a numeral
     13  Q7: a table that is proportional and one that goes up by a constant difference both go up by the same amount each time,
         so going up evenly never gives the answer away
     14  feedback words that describe what was typed: a start added is said "added"; the constant alone "alone"; the letters
         swapped "swapped"; a rounded constant "rounded"; two points on the y-axis "an up-and-down line"
     15  Q1(b): three or more of the key's grid points in its window, in every set
     16  a leading "+" is the number: right with no words under it
     17  no help line names a number the page does not print: Hint 1's numbers are the question's own, and every bare dot sits on
         numbered grid lines
     21  Q1(b): the key never ends at a corner of its window (spare grid lines above it, ruling 44's whole window across)
     29  how a plane's axes count, as its description and Q1(b)'s words say it, is how its numbers count
     30  in every choice part (the page's, and the all-multiple-choice paper's typed parts), the key is the one longest option in
         at most 30% of sets, and the one shortest in at most 30%
     31  no part asks a line the lessons, the review or the paper show (shown.js: equations, tables, marked points, rates told in
         words), held again here from the stems' and figures' own numbers
     32  Q1(b): Hint 3's check point is never one of part (a)'s x-values
     33  no two questions of a set share a subject, read from the stems' words
     35  every Q5(b) option keeps its thing's name
     44  any two of Q1(b)'s key grid points inside the window are right, by the kit's judge with the unit's words
     45  no figure label on an axis number
     46  every story's numbers possible for its thing: every amount 0 or more, a heart's rate 50 to 110, a speed what its vehicle
         can do (Q14, and each of Q3's four lines), Q15's rate, amount and time what its thing can do
     48  each point's name nearest its own dot
     49  no two axis numbers closer than 4 units, on the page's planes and on the line to graph's grid
     50  Q1's price drawn evenly: no price in more than 15% of sets; and real variety (the lead's for this page): no story, key
         position or constant of any question in more than 30% of sets where the family has more */
'use strict';
const U = require('./unit.js'), E = require('./engine.js'), C = require('./coach.js'), LG = require('../kit/lgraph.js'), SH = require('./shown.js');
const { Q, qadd, qsub, qmul, qdiv, qneg, qabs, qeq, qsign } = E;
const N = +(process.argv[2] || 20000), bad = [], across = [], byRule = {}; let nbad = 0;
const fail = (w, why) => { nbad++; const r = (/\(ruling (\d+)/.exec(why) || [])[1] || 'reading'; byRule[r] = (byRule[r] || 0) + 1;
  if (w === 'all sets') across.push(why); else if (bad.length < 40) bad.push(w + ': ' + why); };
/* ---------------------------------------------------------------- reading what prints */
const FR = /<span class="fr"><span class="nu">((?:(?!<\/?span\b)[\s\S])*)<\/span><span class="de">((?:(?!<\/?span\b)[\s\S])*)<\/span><\/span>/g;
const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, '\'').replace(/&amp;/g, '&');
const txt = h => ent(String(h == null ? '' : h).replace(FR, '[$1/$2]').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, '')).replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
const shown = h => txt(h).replace(/[[\]]/g, '');
const allText = h => ent(String(h == null ? '' : h).replace(/<[^>]+>/g, ' ')).replace(/ /g, ' ');
const num = s => E.qdec(String(s).replace(/[−–]/g, '-').replace(/[$,\s]/g, ''));
const said = h => [...String(h).matchAll(/aria-label="([^"]*)"/g)].map(z => ent(z[1]));
const lineKey = (m, b) => E.kstr(m) + ',' + E.kstr(b);
const SHL = new Set(SH.lines), SHT = new Set(SH.tables), SHP = new Set(SH.pts);
function mathSpans(h) {
  const out = [], re = /<span class="m" role="img" aria-label="([^"]*)">/g; let z;
  while ((z = re.exec(h))) { const tag = /<(\/?)span\b[^>]*>/g; let d = 1, t; tag.lastIndex = z.index + z[0].length;
    while (d && (t = tag.exec(h))) d += t[1] ? -1 : 1;
    out.push({ label: ent(z[1]), inner: h.slice(z.index + z[0].length, t ? t.index : h.length) }); }
  return out;
}
function tables(h) { return [...String(h || '').matchAll(/<table class="vt">([\s\S]*?)<\/table>/g)].map(t => [...t[1].matchAll(/<tr><th scope="row">([\s\S]*?)<\/th>([\s\S]*?)<\/tr>/g)]
  .map(r => ({ name: txt(r[1]), vals: [...r[2].matchAll(/<td(?: class="([^"]*)")?>([\s\S]*?)<\/td>/g)].map(c => c[1] === 'tblank' ? null : num(shown(c[2]))) }))); }
function planes(h) { return [...String(h || '').matchAll(/<svg class="fig plane" viewBox="([^"]+)"[^>]*aria-label="([^"]*)" data-win="([^"]+)" data-px="([^"]+)" data-every="([^"]+)">([\s\S]*?)<\/svg>/g)].map(sv => { const b = sv[6];
  return { alt: ent(sv[2]), win: sv[3].split(' ').map(Number), k: +sv[4], every: sv[5].split(' ').map(Number), body: b,
    lines: [...b.matchAll(/<line class="ln1(?: ln1b)?" data-line="([^"]+)" data-m="([^"]+)" data-b="([^"]+)"/g)].map(m => ({ lab: m[1], m: num(m[2]), b: num(m[3]) })),
    dots: [...b.matchAll(/<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)" cx="([-\d.]+)" cy="([-\d.]+)"/g)].map(m => ({ P: [num(m[1]), num(m[2])], px: +m[3], py: +m[4] })),
    ticks: [...b.matchAll(/<text class="tick( yt)?" x="([-\d.]+)" y="([-\d.]+)">([^<]+)<\/text>/g)].map(m => ({ y: !!m[1], px: +m[2], py: +m[3], v: Number(m[4].replace(/−/g, '-').replace(/,/g, '')), t: m[4] })),
    names: [...b.matchAll(/<rect class="lbg" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)" rx="3"\/><text class="(plab|llab)" data-for="([^"]+)"[^>]*>([^<]*)<\/text>/g)].map(m => ({ bx: [+m[1], +m[2], +m[3], +m[4]], cls: m[5], k: m[6], t: m[7] })) }; }); }
function smalls(h) { return [...String(h || '').matchAll(/<figure class="g4"><figcaption>Graph ([A-D])<\/figcaption><svg class="fig small"[^>]*data-win="([^"]+)"[^>]*>([\s\S]*?)<\/svg><span class="vh">([^<]*)<\/span>/g)].map(f => {
  const ln = /<line class="ln1" data-m="([^"]+)" data-b="([^"]+)"/.exec(f[3]), cv = /data-a="([^"]+)"/.exec(f[3]);
  return { lab: f[1], win: f[2], l: ln ? { m: num(ln[1]), b: num(ln[2]) } : null, a: cv ? num(cv[1]) : null, said: f[4] }; }); }
/* ---------------------------------------------------------------- the words every text must keep (rulings 4, 10, 12) */
const T = { texts: 0, labels: 0, fracs: 0, sentences: 0, big: 0 };
function words(w, h, o) {
  h = String(h == null ? '' : h); if (!h) return; o = o || {}; T.texts++;
  const ms = mathSpans(h), inside = ms.reduce((a, z) => a + (z.inner.match(/class="fr"/g) || []).length, 0), all = (h.match(/class="fr"/g) || []).length;
  ms.forEach(z => { const f = (z.inner.match(/class="fr"/g) || []).length; T.fracs += f; if (f > (z.label.match(/ over /g) || []).length) fail(w, 'a fraction not spoken "over" (ruling 4): "' + z.label + '"'); });
  if (all > inside) fail(w, 'a fraction outside any spoken label (ruling 4): ' + txt(h).slice(0, 90));
  said(h).forEach(a => { T.labels++;
    if (/\d\s*\/\s*\d/.test(a)) fail(w, 'a label speaks a fraction as a slash (ruling 4): "' + a.slice(0, 90) + '"');
    if (/-\s?\d/.test(a)) fail(w, 'a hyphen for minus in what a screen reader says (ruling 10): "' + a.slice(0, 90) + '"');
    if (/(?<![\d.,\/])\d{4,}(?!\d)/.test(a)) fail(w, 'a number of 1,000 or more without its comma, spoken (ruling 12): "' + a.slice(0, 90) + '"'); });
  const big = /(?<![\d.,\/])\d{4,}(?!\d)/.exec(allText(h)); if (big) fail(w, 'a number of 1,000 or more without its comma (ruling 12): ' + big[0]);
  T.big += (allText(h).match(/\d{1,3}(?:,\d{3})+/g) || []).length;
  if (/gives (−?\d[\d,]*(?:\.\d+)?(?:\/\d+)?), not \1(?![\d.,/])/.test(txt(h))) fail(w, 'a check that says "gives v, not v" (ruling 5): ' + txt(h).slice(0, 100));
  if (o.sentences === false) return;
  txt(h).split(/(?<=[.!?])\s+/).forEach(sn => { T.sentences++;
    if (/^[−-]?\(?\d/.test(sn) && /[.!?]$/.test(sn) && /[A-Za-z]{3,}/.test(sn)) fail(w, 'a sentence starts with a numeral (ruling 12): "' + sn.slice(0, 70) + '"'); });
}
/* the help of a part (Hints 1–3, the walkthrough), each text read by words(); returns them all */
function help(w, x, type, ctx) {
  ctx = ctx || { prevOk: true }; const R = U.rungs(x, type, ctx) || {}, out = { notice: R.notice || '', first: (R.first || {}).say || '', all: [] }, say = (sw, h, o) => { if (h) { out.all.push(String(h)); words(sw, h, o); } };
  say(w + ' Hint 1', R.notice); say(w + ' Hint 2', out.first);
  (U.solution(x, type, ctx) || []).forEach((l, i) => { say(w + ' Hint 3 line ' + (i + 1), l.say); if (typeof l.ex === 'string') say(w + ' Hint 3 line ' + (i + 1), l.ex); });
  (U.walk(x, type, ctx) || []).forEach((st, i) => { const sw = w + ' step ' + (i + 1); say(sw, st.ask); say(sw, st.hint);
    (st.opts || []).forEach(z => { say(sw, z.label); say(sw, z.why); }); });
  return out;
}
/* ---------------------------------------------------------------- the subjects, from the stems' words (ruling 33) */
const SUBJ = [['a faucet', /\bfaucet\b|\btub\b/i], ['snow', /\bsnow\b/i], ['rain', /\brain\b/i], ['a plant', /\bsunflower\b|\bbamboo\b/i], ['a drone', /\bdrones?\b/i], ['a boat', /\bboats?\b|\browboat\b|\bspeedboats?\b/i],
  ['a truck', /\btrucks?\b/i], ['a plane', /\bplanes?\b|\bjets?\b/i], ['a car', /\bcars?\b|\brace cars?\b/i], ['a bike', /\bbikes?\b|\bcyclists?\b/i], ['a hiker', /\bhik(?:er|es|e)\b/i], ['a swimmer', /\bswim(?:s|mers?)\b/i],
  ['paint', /\bpaint\b/i], ['a bakery', /\bbakery\b|\bbagels?\b|\bmuffins?\b|\brolls\b|\bbread\b|\bloaves\b/i], ['cheese', /\bcheese\b/i], ['chain', /\bchain\b/i], ['a conveyor belt', /\bconveyor\b/i],
  ['bottles', /\bbottles?\b/i], ['a balloon', /\bballoon\b/i], ['a turtle', /\bturtle\b/i], ['a caterpillar', /\bcaterpillar\b/i], ['a horse', /\bhorse\b/i], ['a water filter', /\bfilter\b/i],
  ['a fish tank', /\bfish tank\b/i], ['a heart', /\bheart\b/i], ['knitting', /\bknits?\b|\bscarf\b/i], ['a snowplow', /\bsnowplow\b/i], ['envelopes', /\benvelopes?\b/i], ['peanuts', /\bpeanuts\b/i],
  ['seed', /\bseed\b/i], ['soil', /\bsoil\b/i], ['bananas', /\bbananas\b/i], ['wire', /\bwire\b/i], ['string lights', /\blights\b/i], ['gravel', /\bgravel\b/i], ['felt', /\bfelt\b/i],
  ['stickers', /\bstickers\b/i], ['stamps', /\bstamps\b/i], ['markers', /\bmarkers\b/i], ['a lifeguard', /\blifeguard\b/i], ['a gardener', /\bgardener\b/i], ['a locksmith', /\blocksmith\b/i],
  ['skating', /\bskat/i], ['a carnival', /\bcarnival\b/i], ['a delivery service', /\bdelivery service\b/i], ['a phone plan', /\bphone plan\b/i], ['postcards', /\bpostcards?\b/i], ['cashews', /\bcashews\b/i],
  ['mulch', /\bmulch\b/i], ['pretzels', /\bpretzels\b/i], ['smoothies', /\bsmoothies?\b/i], ['books', /\bbooks\b/i], ['a bus', /\bbus\b/i], ['a shower', /\bshower\b/i], ['a museum', /\bmuseum\b/i],
  ['babysitting', /\bbabysits?\b/i], ['lawns', /\blawns?\b/i], ['a printer', /\bprinter\b/i], ['a generator', /\bgenerator\b/i], ['a dog', /\bdog\b/i], ['helicopters', /\bhelicopters?\b/i],
  ['twine', /\btwine\b/i], ['cable', /\bcable\b/i], ['turkey', /\bturkey\b/i], ['trail mix', /\btrail mix\b/i], ['coffee', /\bcoffee\b/i], ['a paddleboard', /\bpaddleboard\b/i], ['guitar', /\bguitar\b/i],
  ['beetles', /\bbeetles?\b/i], ['toys', /\btoys?\b/i], ['skaters', /\bskaters?\b/i], ['go-karts', /\bgo-karts?\b/i], ['ants', /\bants?\b/i]];
/* ruling 46: what each thing can do — Q3's top speeds a second, in the thing's unit; Q15's rate, amount and time (possible, never
   the engine's own ranges: those sit inside these) */
/* each thing's slowest and fastest (the Unit 7 review's rulings 45 and 46: a cyclist at under 3 meters a second, a skater at 0.55,
   were too slow for what they are): wider than the engine's own ranges, never narrower */
const CAP3 = { 'wind-up toys': ['inches', 0.25, 15], beetles: ['centimeters', 0.25, 50], drones: ['meters', 0.25, 25], 'model trains': ['feet', 0.25, 15],
  ants: ['centimeters', 0.1, 8], snails: ['millimeters', 0.1, 8] };
const CAP15 = [[/^A faucet fills a hot tub\b/, 'a hot tub', 15, 500, 120], [/^A drone climbs\b/, 'a drone', 30, 400, 180], [/^A bamboo shoot grows\b/, 'bamboo', 91, 1500, 60],
  [/^Rain falls\b/, 'rain', 50, 300, 24], [/^A conveyor belt moves boxes\b/, 'a conveyor belt', 60, 2000, 120], [/^A printer prints pages\b/, 'a printer', 60, 2000, 60]];
/* ---------------------------------------------------------------- tallies */
const S = { lens: {}, choices: 0, subj: 0, lines: 0, story: {}, key: {}, konst: {}, q1p: {}, q9a: 0, q8n: 0, q8yes: 0, q5n: 0, q5flip: 0, pairs: 0, gaps: 0, names: 0, labs: 0, nums46: 0, keys: 0, fb: 0, ticks29: 0, lgpts: 0, q7even: 0, bare: 0, h1: 0, q5names: 0, q1exit: {}, q1spare: {}, groups: 0 };
const pct = (a, b) => 100 * a / b;
const tal = (o, k) => { o[k] = (o[k] || 0) + 1; };
function lens(k, opts, key) { const L = opts.map(o => shown(o).length), t = S.lens[k] = S.lens[k] || [0, 0, 0]; t[0]++;
  if (L.every((l, i) => i === key || l < L[key])) t[1]++; if (L.every((l, i) => i === key || l > L[key])) t[2]++; }
function one(w, truth, key, what) { S.choices++; const n = truth.filter(Boolean).length;
  if (n !== 1 || !truth[key]) fail(w, (n === 1 ? 'the one true option is not the key' : n + ' true options') + ' (ruling 2): ' + what); }
function minusOk(w, opts, key) { if (/^[a-z] = /.test(shown(opts[key]))) return; const km = /[−-]\s?\d/.test(shown(opts[key])); opts.forEach((o, k) => { if (k !== key && !km && /[−-]\s?\d/.test(shown(o))) fail(w, 'an option holds a minus sign its key does not (ruling 6): ' + shown(o)); }); }
const T0 = (p, t, ctx) => U.judge.text(p, t, ctx || { prevOk: true });
const comma = t => String(t).replace(/(^|[^\d.])(\d{4,})/g, (m0, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
const mixed = q => { const a = qabs(q); if (a.d === 1n || a.n < a.d) return null; return (q.n < 0n ? '-' : '') + (a.n / a.d) + ' ' + (a.n % a.d) + '/' + a.d; };
/* rulings 1, 3, 16: the key every way a student types it */
function forms(w, p) {
  const kt = U.keyText(p), boxes = Array.isArray(kt); if (kt === 'none') return;   /* Q8(b) on a proportional table: a word, not a number */
  (boxes ? kt : [kt]).forEach((t, k) => { const put = v => boxes ? kt.map((z, j) => j === k ? v : z) : v, v = p.kind === 'eq' ? null : num(t);
    if (v && Math.abs(E.qnum(v)) >= 1000) { S.keys++; const r = T0(p, put(comma(t))); if (r.v !== 'right') fail(w, 'the key typed with its comma, ' + comma(t) + ', is ' + r.v + ' (ruling 1)'); }
    if (v && qsign(v) >= 0) { S.keys++; const r = T0(p, put('+' + t)); if (r.v !== 'right' || (r.what || []).length) fail(w, 'the key with a leading +, +' + t + ', is ' + r.v + (r.what && r.what.length ? ' with words' : '') + ' (ruling 16)'); }
    if (v && mixed(v)) { S.keys++; const r = T0(p, put(mixed(v))); if (r.v !== 'right') fail(w, 'the key as a mixed number, ' + mixed(v) + ', is ' + r.v + ' (ruling 3)'); } });
  if (p.kind === 'eq') { const k = p.k, mx = mixed(k); if (mx) { S.keys++; const r = T0(p, mx + p.x); if (r.v !== 'right') fail(w, 'the key as a mixed number, ' + mx + p.x + ', is ' + r.v + ' (ruling 3)'); } }
}
/* ruling 5 and 14: an equation's feedback describes what was typed */
function eqWords(w, p) {
  const k = p.k, X = p.x, Y = p.y, kt = E.kstr(k), cases = [[kt + X + ' + 1', /added/], [kt, /alone/], [X + ' = ' + kt + Y, /swapped|solved for|Solve it for/], [E.kstr(qadd(k, Q(1))) + X, /^Check with /]];
  if (E.places(k) < 0) cases.push([(Math.round(E.qnum(k) * 100) / 100).toFixed(2) + X, /rounded/]);
  cases.forEach(([t, re]) => { S.fb++; const r = T0(p, t), said0 = txt((r.what || []).join(' '));
    if (r.v !== 'wrong' || !re.test(said0)) fail(w, 'typed ' + JSON.stringify(t) + ', its words do not say what was typed (ruling 14): ' + r.v + ' ' + said0.slice(0, 100));
    const ck = /Check with (?:the pair )?[a-z] = (−?[\d.,/]+): your equation gives [a-z] = (−?[\d.,/]+), not (−?[\d.,/]+)\./.exec(said0.replace(/\[|\]/g, ''));
    if (ck) { const x0 = num(ck[1]); if (!/^Check/.test(said0)) return; const typed0 = E.readLine(t, { y: Y, x: X });
      if (typed0.ok && !(qeq(num(ck[2]), qadd(qmul(typed0.m, x0), typed0.b)) && qeq(num(ck[3]), qmul(k, x0)) && !qeq(num(ck[2]), num(ck[3])))) fail(w, 'the check point line is not true (ruling 5): ' + said0); } });
}
const Rk = (m, b) => ({ m, b });
for (let seed = 1; seed <= N; seed++) {
  const its = []; U.generate(seed).sections.forEach(sec => sec.items.forEach(it => its.push(it)));
  const w = 'set ' + seed, asked = [];
  its.forEach((it, i) => { const q = 'Q' + (i + 1), f = U.view.figure(it);
    words(w + ' ' + q + ' stem', it.stem); words(w + ' ' + q + ' figure', f, { sentences: false });
    (it.opts || []).forEach((o, k) => words(w + ' ' + q + ' option ' + (k + 1), o));
    if (it.type === 'mc') { lens(q, it.opts, it.correct); minusOk(w + ' ' + q, it.opts, it.correct); tal(S.key, q + ':' + it.correct); }
    if (it.type === 'mc' || it.type === 'multi') help(w + ' ' + q, it, it.type);
    E.partsOf(it).forEach(p => { if (p === it) return; const pw = w + ' ' + q + (p.label || '');
      if (p.stem) words(pw, p.stem); (p.opts || []).forEach((o, k) => words(pw + ' option ' + (k + 1), o));
      if (p.kind === 'mc') { lens(q + p.label, p.opts, p.correct); minusOk(pw, p.opts, p.correct); tal(S.key, q + p.label + ':' + p.correct); }
      const H = help(pw, p, p.kind === 'mc' ? 'mc' : p.kind === 'lgraph' ? 'lgraph' : 'text');
      /* 17: Hint 1's numbers are the question's own (printed in the stem, the figure, the options, the axes), or the help's examples */
      { const pr = new Set(), add = h => (txt(h).replace(/−/g, '-').match(/(?<![\w.,/])-?\d[\d,]*(?:\.\d+)?(?![\d/])/g) || []).forEach(v => pr.add(E.kstr(num(v))));
        add(it.stem); add(f); (it.opts || []).forEach(add); E.partsOf(it).forEach(z => { add(z.stem); (z.opts || []).forEach(add); });
        for (const z of String(f).matchAll(/<text class="tick[^"]*"[^>]*>([^<]+)<\/text>/g)) pr.add(E.kstr(num(z[1])));
        for (const z of String(f).matchAll(/data-win="([^"]+)"/g)) z[1].split(' ').forEach(v => pr.add(E.kstr(num(v))));
        if (p.kind === 'lgraph') [p.grid.xs, p.grid.ys, p.grid.xs * (p.grid.xn || 1), p.grid.ys * (p.grid.yn || 1)].forEach(v => pr.add(E.kstr(Q(v))));
        const t = txt(String(H.notice).replace(/<figcaption>[\s\S]*?<\/figcaption>/g, ' ')).replace(/−/g, '-');
        (t.match(/(?<![\w.,/])-?\d[\d,]*(?:\.\d+)?(?![\d/])/g) || []).forEach(v => { S.h1++; const k0 = E.kstr(num(v)); if (!pr.has(k0) && ['0', '1', '2', '3', '5', '7', '10'].indexOf(k0) < 0) fail(pw, 'Hint 1 names ' + v + ', which the page does not print (ruling 17)'); }); }
      /* the all-multiple-choice paper: the key and the first three wrong answers that differ (the kit's ui.js mcOf) */
      if (p.kind !== 'mc' && p.kind !== 'lgraph') { const key = U.view.key(p), seen = [shown(key)], wr = [];
        (U.choices(p) || []).forEach(h => { const t0 = typeof h === 'string' ? shown(h) : ''; if (t0 && seen.indexOf(t0) < 0 && wr.length < 3) { seen.push(t0); wr.push(h); } });
        [key].concat(wr).forEach((o, k) => words(pw + ' all-MC option ' + (k + 1), o));
        if (wr.length === 3) { lens(q + (p.label || '') + ' (all-MC)', [key].concat(wr), 0); minusOk(pw + ' (all-MC)', [key].concat(wr), 0); }
        forms(pw, p); if (p.kind === 'eq') eqWords(pw, p); } }); });
  try {
    /* ---------- Q1: the table and its graph (15, 21, 32, 44, 49, 9, 29) */
    { const it = its[0], pa = it.parts[0], pb = it.parts[1], g = pb.grid, tb = tables(U.view.figure(it))[0], xs = tb[0].vals, cs = tb[1].vals;
      const gi = cs.findIndex(v => v), p = qdiv(cs[gi], xs[gi]); asked.push(Rk(p, Q(0))); tal(S.q1p, E.kstr(p)); tal(S.story, 'Q1:' + /^([A-Z][a-z ]+?) costs?/.exec(txt(it.stem))[1]);
      const win = { x1: g.x[1], y1: g.y[1], xs: g.xs, ys: g.ys }, G = [], YS = E.qv(String(win.ys)), XS = E.qv(String(win.xs));
      for (let x = 0; x <= win.x1; x += win.xs) { const y = qmul(p, Q(x)); if (qdiv(y, YS).d === 1n && E.qnum(y) <= win.y1 + 1e-9) G.push([String(x), E.kstr(y)]); }
      if (G.length < 3) fail(w + ' Q1b', 'only ' + G.length + ' of the line\'s grid points in its window (ruling 15)');
      /* 21: the key leaves by the right edge with 1 to 3 spare grid lines above its end, or by the top with 1 to 3 spare columns past
         it (the Unit 7 review's ruling 9: by the top in about half the sets), never at a corner */
      { const NY = Math.round(win.y1 / win.ys), X = Math.round(win.x1 / win.xs), yR = E.qnum(qdiv(qmul(p, Q(win.x1)), YS)), xT = E.qnum(qdiv(qdiv(Q(win.y1 * 100, 100), p), XS));
        const out = yR < NY - 1e-9 ? 'R' : yR > NY + 1e-9 ? 'T' : 'corner', sp = out === 'R' ? Math.floor(NY - yR + 1e-9) : out === 'T' ? Math.floor(X - xT + 1e-9) : 0;
        tal(S.q1exit, out); tal(S.q1spare, out + sp);
        if (sp < 1 || sp > 3) fail(w + ' Q1b', 'the key leaves ' + (out === 'R' ? 'by the right edge' : out === 'T' ? 'by the top' : 'at a corner') + ' with ' + sp + ' spare (ruling 21)');
        /* 44: a rising story's graph runs over the whole window: its domain is the line's part inside it */
        const xEnd = out === 'T' ? qdiv(Q(win.y1 * 100, 100), p) : Q(win.x1);
        if (!pb.domain || pb.domain[0] !== 0 || !qeq(E.qv(String(pb.domain[1])), xEnd)) fail(w + ' Q1b', 'the domain is not the line\'s part of the window (ruling 44): ' + JSON.stringify(pb.domain)); }
      G.forEach((A, i) => G.forEach((B, k) => { if (k <= i) return; S.pairs++; const r = LG.judge(pb, [A, B], { prevOk: true }, U.judge.lgraph);
        if (r.v !== 'right') fail(w + ' Q1b', 'the key\'s grid points (' + A + ') and (' + B + ') are ' + r.v + ' (ruling 44)'); }));
      /* 32: Hint 3's check point is not one of (a)'s x-values; 9: every point the help and the verdicts name is a grid intersection */
      const sol = (U.solution(pb, 'lgraph', { prevOk: true }) || []).map(l => txt(l.say)), ck = sol.find(t => /^Check with a third point/.test(t));
      const pts = t => [...t.replace(/−/g, '-').matchAll(/\((-?[\d.,]+), (-?[\d.,]+)\)/g)].map(z => [num(z[1]), num(z[2])]);
      if (!ck) fail(w + ' Q1b', 'no check point in Hint 3'); else { const P = pts(ck).pop(); if (xs.some(x => qeq(x, P[0]))) fail(w + ' Q1b', 'Hint 3\'s check point is one of part (a)\'s x-values (ruling 32): ' + ck); }
      const onGrid = P => qdiv(P[0], XS).d === 1n && qdiv(P[1], YS).d === 1n && E.qnum(P[0]) <= win.x1 + 1e-9 && E.qnum(P[1]) <= win.y1 + 1e-9 && qsign(P[0]) >= 0 && qsign(P[1]) >= 0;
      const verdicts = [[['0', '0'], [G[1][0], E.kstr(qadd(num(G[1][1]), YS))]], [['0', String(win.ys)], G[1]], [['0', '0'], ['0', String(win.ys)]]].map(a => (LG.judge(pb, a, { prevOk: true }, U.judge.lgraph).what || []).join(' '));
      sol.concat(verdicts.map(txt), (U.walk(pb, 'lgraph', { prevOk: true }) || []).map(s0 => txt(s0.ask))).forEach(t => pts(t).forEach(P => { S.lgpts++; if (!onGrid(P)) fail(w + ' Q1b', 'its help names (' + E.kstr(P[0]) + ', ' + E.kstr(P[1]) + '), not a grid intersection of its grid (ruling 9): ' + t.slice(0, 90)); }));
      if (!/up-and-down/.test(txt(verdicts[2]))) fail(w + ' Q1b', 'two points on the y-axis are not said to be on an up-and-down line (ruling 14): ' + txt(verdicts[2]));
      /* 29: the scale's words — a square, and the numbers' step where they differ */
      { const H1 = txt((U.rungs(pb, 'lgraph', { prevOk: true }) || {}).notice).replace(/−/g, '-'); S.ticks29++;
        if (H1.indexOf('each square up is $' + E.withCommas(String(win.ys))) < 0 && H1.indexOf('each square up is $' + win.ys + '.00') < 0 && H1.indexOf('each square up is ' + E.cash(YS)) < 0) fail(w + ' Q1b', 'Hint 1 does not say what one square up is (ruling 29): ' + H1.slice(0, 160));
        if ((g.yn || 1) > 1 && !/count by (?:[^.]* by )?\$/.test(H1)) fail(w + ' Q1b', 'the numbers on every second line, and Hint 1 does not say what they count by (ruling 29): ' + H1.slice(0, 160)); }
      /* 49: the line to graph's axis numbers never closer than 4 units (the kit's geometry; the page's planes keep 4, fig.js planeSteps) */
      { const geo = LG.geom(pb), twK = t => String(t).length * LG.FS * 0.6 + 2;
        geo.xl.forEach((L, k) => { if (!k) return; S.gaps++; const P = geo.xl[k - 1], gap = (L.i - P.i) * geo.C - (twK(L.t) + twK(P.t)) / 2; if (gap < 4) fail(w + ' Q1b', 'the axis numbers ' + P.t + ' and ' + L.t + ' are ' + gap.toFixed(1) + ' units apart (ruling 49)'); }); }
      if (SHT.has(xs.map((x, i) => E.kstr(x) + ':' + E.kstr(qmul(p, x))).sort().join('|'))) fail(w + ' Q1', 'a lesson\'s table (ruling 31)'); }
    /* ---------- Q2: the four graphs (2) */
    { const it = its[1], gs = smalls(U.view.figure(it)), eq = /The equation [a-z] = (.+?) gives/.exec(txt(it.stem));
      const k = num(eq[1].replace(/[a-z]$/, '').replace(/^\[(\d+)\/(\d+)\]$/, '$1/$2')), truth = gs.map(g0 => !!g0.l && qeq(g0.l.m, k) && g0.l.b.n === 0n);
      one(w + ' Q2', truth, it.correct, gs.map(g0 => g0.l ? lineKey(g0.l.m, g0.l.b) : 'curve').join(' | ')); asked.push(Rk(k, Q(0)));
      tal(S.konst, 'Q2:' + E.kstr(k)); tal(S.story, 'Q2:' + /gives the ([a-z]+ [a-z], in [a-z]+|[a-z ]+?)(?:,| that)/.exec(txt(it.stem))[1]); }
    /* ---------- Q3: the four lines (2) */
    { const it = its[2], z = /travels (\d+(?:\.\d+)?) [a-z]+ every (\d+(?:\.\d+)?) seconds\?$/.exec(txt(it.stem)), a = E.qv(z[1]), b = E.qv(z[2]), P = planes(U.view.figure(it))[0];
      const truth = 'ABCD'.split('').map(L => { const l = P.lines.find(x => x.lab === L); return !!l && qeq(qadd(qmul(l.m, b), l.b), a); });
      one(w + ' Q3', truth, it.correct, P.lines.map(l => l.lab + ' ' + lineKey(l.m, l.b)).join(' | ')); asked.push(Rk(qdiv(a, b), Q(0))); tal(S.konst, 'Q3:' + z[1] + '/' + z[2]); tal(S.story, 'Q3:' + /^Four ([a-z -]+) each/.exec(txt(it.stem))[1]);
      /* 46: each of the four is a thing that moves, so every line's speed is one its thing can go, in its own unit */
      { const m = /^Four ([a-z -]+) each move at a constant speed\. The graph shows the distance each [a-z -]+ travels, in ([a-z]+), versus the time, in seconds\./.exec(txt(it.stem)), cap = m && CAP3[m[1]];
        if (!cap || cap[0] !== m[2]) fail(w + ' Q3', 'a thing or a unit the check does not know (ruling 46): ' + txt(it.stem).slice(0, 120));
        else P.lines.forEach(l => { S.nums46++; if (E.qnum(l.m) > cap[2] || E.qnum(l.m) < cap[1]) fail(w + ' Q3', 'line ' + l.lab + ': ' + m[1] + ' at ' + E.kstr(l.m) + ' ' + m[2] + ' a second (rulings 45, 46)'); }); } }
    /* ---------- Q4, Q6: tables' constants; Q4's heart rate possible (46) */
    [3, 5].forEach(i => { const it = its[i], tb = tables(U.view.figure(it))[0], xs = tb[0].vals, ys = tb[1].vals, k = qdiv(ys[0], xs[0]); asked.push(Rk(k, Q(0))); tal(S.konst, 'Q' + (i + 1) + ':' + E.kstr(k));
      if (i === 3) { tal(S.story, 'Q4:' + tb[1].name); if (/\bheart\b/.test(txt(it.stem)) && (E.qnum(k) < 50 || E.qnum(k) > 110)) fail(w + ' Q4', 'a heart that beats ' + E.kstr(k) + ' times a minute (ruling 46)');
        ys.concat(xs).forEach(v => { S.nums46++; if (qsign(v) < 0) fail(w + ' Q4', 'a negative amount (ruling 46)'); }); }
      if (SHT.has(xs.map((x, j) => E.kstr(x) + ':' + E.kstr(ys[j])).sort().join('|'))) fail(w + ' Q' + (i + 1), 'a lesson\'s table (ruling 31)'); });
    /* ---------- Q5: bare dots on numbered lines (17); the one true meaning (2); every option keeps its thing's name (35) */
    { const it = its[4], P = planes(U.view.figure(it))[0], k = qdiv(P.dots[0].P[1], P.dots[0].P[0]), pb = it.parts[1], thing = /of ([a-z ]+) versus/.exec(txt(it.stem))[1]; asked.push(Rk(k, Q(0)));
      /* either quantity may be y (decision 4): with dollars across, the key is what one dollar buys (Unit 7's review, ruling 6) */
      const flip = /^The graph shows the (?:weight|length), in /.test(txt(it.stem)); S.q5n++; if (flip) S.q5flip++;
      const truth = pb.opts.map(o => { const t = shown(o); S.q5names++; if (t.indexOf(' ' + thing) < 0 && !t.endsWith(thing)) fail(w + ' Q5b', 'an option drops its thing\'s name, ' + thing + ' (ruling 35): ' + t);
        if (/^The cost of each [a-z]+ of /.test(t)) return flip ? qeq(k, Q(1)) : true; if (/ one dollar buys$/.test(t)) return flip ? true : qeq(k, Q(1));
        if (/^The cost before any /.test(t) || / before any money is spent$/.test(t)) return P.lines[0].b.n !== 0n;
        let m = /^The cost of ([\d.,]+) /.exec(t); if (m) return !flip && qeq(num(m[1]), Q(1)); m = / \$([\d.,]+) buys$/.exec(t); if (m) return flip && qeq(num(m[1]), Q(1));
        fail(w + ' Q5b', 'an option does not read: ' + t); return false; });
      one(w + ' Q5b', truth, pb.correct, pb.opts.map(shown).join(' | ')); tal(S.konst, 'Q5:' + E.kstr(k)); tal(S.story, 'Q5:' + thing); }
    /* ---------- Q7: tables that go up evenly whether proportional or not (13); the select-all's keys (2) */
    { const it = its[6], f = U.view.figure(it), tb = tables(f), gs = smalls(f);
      const tTruth = tb.map(t => { const xs = t[0].vals, ys = t[1].vals, r0 = qdiv(ys[0], xs[0]), prop = xs.every((x, i) => qeq(qdiv(ys[i], x), r0));
        const d = ys.slice(1).map((y, i) => qsub(y, ys[i])), even = d.every(z => qeq(z, d[0])), stepEven = xs.slice(1).every((x, i) => qeq(qsub(x, xs[i]), qsub(xs[1], xs[0])));
        if (prop && stepEven && !even) fail(w + ' Q7', 'a proportional table does not go up evenly (ruling 13)'); if (even) S.q7even++;
        if (!prop && even) asked.push(Rk(qdiv(d[0], qsub(xs[1], xs[0])), qsub(ys[0], qmul(qdiv(d[0], qsub(xs[1], xs[0])), xs[0])))); else if (prop) asked.push(Rk(r0, Q(0)));
        return prop; });
      const gTruth = gs.map(g0 => { if (g0.l) asked.push(g0.l); return !!g0.l && g0.l.b.n === 0n; });
      const dTruth = it.opts.slice(4).map(o => !/ plus |^A fish tank has/.test(shown(o)));
      const truth = tTruth.concat(gTruth, dTruth), right = truth.map((v, k) => v ? k : -1).filter(k => k >= 0); S.choices++;
      if (right.join() !== it.correct.slice().sort((a, b) => a - b).join()) fail(w + ' Q7', 'the proportional options are ' + right + ', the key ' + it.correct + ' (ruling 2)');
      tal(S.konst, 'Q7:' + right.join('')); }
    /* ---------- Q8: one pair off, or every pair the same (Unit 7's review, ruling 5); the one true reason (2) */
    { const it = its[7], tb = tables(U.view.figure(it))[0], xs = tb[0].vals, cs = tb[1].vals, rs = xs.map((x, i) => qdiv(cs[i], x)), same = rs.every(r => qeq(r, rs[0])),
        p = same ? rs[0] : rs.find(r => rs.filter(z => qeq(z, r)).length === 3), pa = it.parts[0], pb = it.parts[1];
      const truth = pa.opts.map(o => { const t = shown(o); if (/^No\. Cost ÷ [a-z]+ is not the same for every pair\.$/.test(t)) return !same && !!p; if (/^Yes\. Cost ÷ [a-z]+ is the same for every pair\.$/.test(t)) return same;
        if (/^Yes, because /.test(t) || /^No, because the table does not start at 0\.$/.test(t)) return false;
        fail(w + ' Q8a', 'an option does not read: ' + t); return false; });
      one(w + ' Q8a', truth, pa.correct, pa.opts.map(shown).join(' | ')); asked.push(Rk(p, Q(0))); tal(S.konst, 'Q8:' + E.kstr(p)); tal(S.story, 'Q8:' + tb[0].name);
      /* (b): "none" is the key exactly when the table is proportional; on paper "write", not "type" (rulings 5 and 22) */
      S.q8n++; if (same) S.q8yes++; if ((String(U.keyText(pb)) === 'none') !== same) fail(w + ' Q8b', 'the key is ' + U.keyText(pb) + ' for a table that is ' + (same ? '' : 'not ') + 'proportional (ruling 5)');
      if (!/write “none”\.$/.test(txt(pb.stem))) fail(w + ' Q8b', 'its stem does not say write "none" (ruling 22)');
      cs.forEach(v => { S.nums46++; if (qsign(v) <= 0) fail(w + ' Q8', 'a cost of 0 or less (ruling 46)'); }); }
    /* ---------- Q9: which line passes through the origin (2) */
    { const it = its[8], P = planes(U.view.figure(it))[0], prop = P.lines.filter(l => l.b.n === 0n).map(l => l.lab);
      const truth = it.opts.map(o => { const t = shown(o), m = /^([AB]) only, because/.exec(t); return !!m && prop.length === 1 && m[1] === prop[0]; });
      one(w + ' Q9', truth, it.correct, it.opts.map(shown).join(' | ')); P.lines.forEach(l => asked.push(Rk(l.m, l.b))); if (prop[0] === 'A') S.q9a++; tal(S.konst, 'Q9:' + E.kstr(P.lines[0].m)); }
    /* ---------- Q10–Q15: the constants and the stories (46) */
    { const it = its[9], tb = tables(U.view.figure(it))[0], k = qdiv(tb[1].vals[0], tb[0].vals[0]); asked.push(Rk(k, Q(0))); tal(S.konst, 'Q10:' + E.kstr(k)); tal(S.story, 'Q10:' + /The table shows (.+)\. What/.exec(txt(it.stem))[1]); }
    { const it = its[10], P = planes(U.view.figure(it))[0], k = qdiv(P.dots[0].P[1], P.dots[0].P[0]); asked.push(Rk(k, Q(0))); tal(S.konst, 'Q11:' + E.kstr(k)); }
    { const it = its[11], k = it.parts[0].k; asked.push(Rk(k, Q(0))); tal(S.konst, 'Q12:' + E.kstr(k)); tal(S.story, 'Q12:' + it.parts[0].stem.replace(/[A-Z][a-z]+’?s? /g, '').slice(0, 30));
      const t = txt(it.stem); if (/\bcar travels\b/.test(t) && (E.qnum(k) < 25 || E.qnum(k) > 75)) fail(w + ' Q12', 'a car at ' + E.kstr(k) + ' miles per hour (ruling 46)'); S.nums46++; }
    { const it = its[12], L = /The equation [a-z] = ([\d.]+)[a-z] gives/.exec(txt(it.stem)), k = num(L[1]); asked.push(Rk(k, Q(0))); tal(S.konst, 'Q13:' + E.kstr(k)); tal(S.story, 'Q13:' + txt(it.stem).slice(20, 60)); }
    { const it = its[13], f = U.view.figure(it), tb = tables(f)[0], P = planes(f)[0], kA = qdiv(tb[1].vals[0], tb[0].vals[0]), kB = qdiv(P.dots[0].P[1], P.dots[0].P[0]), t = txt(it.stem);
      asked.push(Rk(kA, Q(0)), Rk(kB, Q(0))); tal(S.konst, 'Q14:' + E.kstr(kA) + '/' + E.kstr(kB)); tal(S.story, 'Q14:' + /^Two ([a-z ]+) travel/.exec(t)[1]);
      const cap = /plane|jet/.test(t) ? [250, 650] : /helicopter/.test(t) ? [90, 190] : /race car/.test(t) ? [120, 230] : [35, 100];
      [kA, kB].forEach(v => { S.nums46++; if (E.qnum(v) < cap[0] || E.qnum(v) > cap[1]) fail(w + ' Q14', 'a speed of ' + E.kstr(v) + ' miles per hour for ' + t.slice(4, 30) + ' (ruling 46)'); }); }
    { const it = its[14], P = planes(U.view.figure(it))[0], k = qdiv(P.dots[0].P[1], P.dots[0].P[0]), ans = it.part.ans, t = txt(it.stem); asked.push(Rk(k, Q(0))); tal(S.konst, 'Q15:' + E.kstr(k)); tal(S.story, 'Q15:' + t.slice(0, 30));
      S.nums46++; if (E.qnum(ans) > (/days/.test(it.part.unitAfter || '') ? 60 : 120)) fail(w + ' Q15', 'it takes ' + E.kstr(ans) + ' ' + it.part.unitAfter + ' (ruling 46)');
      /* 46: the rate, the amount asked and the time it takes, each one its thing can do */
      { const c = CAP15.find(z => z[0].test(t)), y = /(\d[\d,]*) (?:gallons|feet|centimeters|millimeters|boxes|pages)\b[^?]*\?$/.exec(t);
        if (!c || !y) fail(w + ' Q15', 'a story the check does not know (ruling 46): ' + t.slice(0, 100));
        else { S.nums46 += 3; const [, what, rate, amt, time] = c, yv = num(y[1].replace(/,/g, ''));
          if (E.qnum(k) > rate) fail(w + ' Q15', what + ' at ' + E.kstr(k) + ' a unit of time (ruling 46)');
          if (E.qnum(yv) > amt) fail(w + ' Q15', what + ': ' + y[1] + ' asked (ruling 46)');
          if (E.qnum(ans) > time) fail(w + ' Q15', what + ': ' + E.kstr(ans) + ' ' + it.part.unitAfter + ' (ruling 46)'); } } }
    /* 29 for the groups of small graphs (the Unit 7 review's ruling 16): Q2's and Q7's group label says how each axis counts, a
       square and the numbers' step where they differ, in the axis's own letter */
    [[1, 'Q2'], [6, 'Q7']].forEach(([i, q]) => { const h = U.view.figure(its[i]), g = /role="group" aria-label="([^"]*)"/.exec(h), sv = /<svg class="fig small"[^>]*data-win="([^"]+)"[^>]*data-every="([^"]+)"/.exec(h);
      if (!g || !sv) { fail(w + ' ' + q, 'no group label or no small graph (ruling 16)'); return; }
      const lab = ent(g[1]), win = sv[1].split(' ').map(Number), ev = sv[2].split(' ').map(Number), eqm = /The equation ([a-z]) = [^a-z]*([a-z]) gives/.exec(txt(its[i].stem)), names = i === 1 && eqm ? [eqm[2], eqm[1]] : ['x', 'y'];
      [0, 1].forEach(j => { S.groups++; const st = j ? win[5] : win[4], e0 = ev[j], ax = names[j];
        const want = e0 === 1 ? ax + '-axis counting by ' + E.withCommas(String(st)) : 'each square on the ' + ax + '-axis ' + E.withCommas(String(st)) + ', its numbers on every ' + (e0 === 2 ? 'second' : e0 === 5 ? 'fifth' : e0 + 'th') + ' line counting by ' + E.withCommas(String(+(st * e0).toFixed(6)));
        if (lab.indexOf(want) < 0) fail(w + ' ' + q, 'its group label does not say how the ' + ax + '-axis counts (rulings 16, 29): ' + lab.slice(0, 160)); }); });
    /* 17: every bare dot (read off the grid) sits on numbered grid lines; 29: how a plane counts, as its description says, is how its
       numbers count; 45: no label on an axis number; 48: each name nearest its own dot; 49: no two axis numbers closer than 4 units */
    its.forEach((it, i) => planes(U.view.figure(it)).forEach(P => { const q = 'Q' + (i + 1), [x0, x1, y0, y1, xs, ys] = P.win, toX = px => x0 + px / P.k * xs, toY = py => y1 - py / P.k * ys;
      const xt = P.ticks.filter(T1 => !T1.y).map(T1 => T1.v), yt = [0].concat(P.ticks.filter(T1 => T1.y).map(T1 => T1.v));
      if (!P.names.some(z => z.cls === 'plab')) P.dots.forEach(d => { S.bare++; if (!xt.some(v => Math.abs(v - E.qnum(d.P[0])) < 1e-9) || !yt.some(v => Math.abs(v - E.qnum(d.P[1])) < 1e-9)) fail(w + ' ' + q, 'a bare dot off the numbered lines, its numbers not printed (ruling 17)'); });
      ['x', 'y'].forEach((ax, j) => { S.ticks29++; const st = j ? ys : xs, ev = P.every[j], vs = (j ? yt : xt).slice().sort((a, b) => a - b), step = vs.slice(1).map((v, k) => v - vs[k]);
        if (step.some(d => Math.abs(d - st * ev) > 1e-9)) fail(w + ' ' + q, 'the ' + ax + '-axis numbers do not count by ' + st * ev + ' (ruling 29)');
        const want = ev === 1 ? ax + '-axis counting by ' + E.withCommas(String(st)) : 'each square on the ' + ax + '-axis ' + E.withCommas(String(st)) + ', its numbers on every';
        if (P.alt.indexOf(want) < 0) fail(w + ' ' + q, 'its words do not say how the ' + ax + '-axis counts (ruling 29): ' + P.alt.slice(0, 120)); });
      const ink = (x, y, t, fs, an) => { const wv = String(t).length * fs * 0.6; return [an === 'start' ? x : an === 'end' ? x - wv : x - wv / 2, y - 0.36 * fs, wv, 0.72 * fs]; };
      const meet = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
      const nb = P.ticks.map(T1 => ink(T1.px, T1.py, T1.t, 15, T1.y ? 'end' : 'middle'));
      P.names.forEach(z => { S.labs++; const bx = z.cls === 'plab' ? ink(z.bx[0] + z.bx[2] / 2, z.bx[1] + z.bx[3] / 2, z.t, 17, 'middle') : z.bx; nb.forEach((B, k) => { if (meet(bx, B)) fail(w + ' ' + q + ' figure', 'the label "' + z.t + '" sits on the axis number ' + P.ticks[k].t + ' (ruling 45)'); }); });
      P.names.filter(z => z.cls === 'plab').forEach(z => { S.names++; const d = D => Math.hypot(Math.max(z.bx[0] - D.px, 0, D.px - z.bx[0] - z.bx[2]), Math.max(z.bx[1] - D.py, 0, D.py - z.bx[1] - z.bx[3]));
        const nd = P.dots.slice().sort((a, b) => d(a) - d(b))[0]; if (nd && E.kstr(nd.P[0]) + ',' + E.kstr(nd.P[1]) !== z.k) fail(w + ' ' + q + ' figure', 'the name "' + z.t + '" is nearer another dot (ruling 48)'); });
      [P.ticks.filter(T1 => !T1.y).sort((a, b) => a.px - b.px), P.ticks.filter(T1 => T1.y).sort((a, b) => b.py - a.py)].forEach((tk, j) => tk.forEach((T1, k) => { if (!k) return; S.gaps++; const A = tk[k - 1];
        const gap = j ? (A.py - T1.py) - 15 * 0.72 : (T1.px - A.px) - (String(T1.t).length + String(A.t).length) * 15 * 0.6 / 2; if (gap < 4) fail(w + ' ' + q, 'the axis numbers ' + A.t + ' and ' + T1.t + ' are ' + gap.toFixed(1) + ' units apart (ruling 49)'); })); }));
  } catch (e) { fail(w, 'a question does not read: ' + e.message); }
  /* 31: every line a part asks, held to the lessons' lines (shown.js: equations, tables, marked points, rates told in words) */
  asked.forEach(L => { S.lines++; if (SHL.has(lineKey(L.m, L.b))) fail(w, 'it asks the line ' + lineKey(L.m, L.b) + ', which a lesson, the review or the paper shows (ruling 31)'); });
  /* 33: the subjects, from the stems (Q7's from its descriptions) */
  const where = {}; its.forEach((it, i) => { const t = txt(it.stem) + ' ' + (it.type === 'multi' ? (it.opts || []).map(txt).join(' ') : '');
    SUBJ.forEach(([s0, re]) => { if (!re.test(t)) return; S.subj++; if (where[s0] && where[s0] !== i + 1) fail(w, 'Q' + where[s0] + ' and Q' + (i + 1) + ' share a subject, ' + s0 + ' (ruling 33)'); else where[s0] = i + 1; }); });
}
/* ---------------------------------------------------------------- across the sets: shares, which need 2,000 sets or more (plant_check.py runs 300) */
const POP = N >= 2000, across0 = why => { if (POP) fail('all sets', why); };
let worst = ['', 0];
Object.entries(S.lens).forEach(([k, [n, lo, sh]]) => { const v = Math.max(lo, sh) / n; if (v > worst[1]) worst = [k, v];
  if (pct(lo, n) > 30 || pct(sh, n) > 30) across0(k + ': the key is the one longest option in ' + pct(lo, n).toFixed(1) + '%, the one shortest in ' + pct(sh, n).toFixed(1) + '% (ruling 30: at most 30% each)'); });
const top = o => Object.entries(o).sort((a, b) => b[1] - a[1])[0] || ['', 0];
const groups = (o, re) => { const g = {}; Object.entries(o).forEach(([k, v]) => { const q = k.split(':')[0]; (g[q] = g[q] || {})[k] = v; }); return g; };
const q1top = top(S.q1p); if (pct(q1top[1], N) > 15) across0('Q1\'s price is ' + q1top[0] + ' in ' + pct(q1top[1], N).toFixed(1) + '% of sets (ruling 50: drawn evenly, none over 15%)');
let worstShare = ['', 0];
[['story', S.story], ['key position', S.key], ['constant', S.konst]].forEach(([what, o]) => Object.entries(groups(o)).forEach(([q, g]) => { const kinds = Object.keys(g).length, t = top(g), sh = pct(t[1], N);
  if (sh > worstShare[1] && kinds > 1) worstShare = [q + ' ' + what + ' ' + t[0], sh];
  if (kinds >= 4 && sh > 30) across0(q + ': the ' + what + ' ' + t[0] + ' in ' + sh.toFixed(1) + '% of sets (the lead\'s variety: about a quarter at most, 30% the limit)'); }));
if (pct(S.q5flip, N) < 25 || pct(S.q5flip, N) > 75) across0('Q5: dollars across (the key what one dollar buys) in ' + pct(S.q5flip, N).toFixed(1) + '% of sets (Unit 7\'s review, ruling 6: each key form in 25% or more)');
if (pct(S.q8yes, N) < 40 || pct(S.q8yes, N) > 50) across0('Q8: the table is proportional (key Yes, (b) none) in ' + pct(S.q8yes, N).toFixed(1) + '% of sets (Unit 7\'s review, ruling 51: 40% to 50%)');
if (pct(S.q9a, N) < 40 || pct(S.q9a, N) > 60) across0('Q9: line A is the proportional one in ' + pct(S.q9a, N).toFixed(1) + '% of sets (40% to 60%)');
console.log(N + ' sets: ' + T.texts + ' texts, ' + T.labels + ' spoken labels, ' + T.fracs + ' fractions, ' + T.sentences + ' sentences and ' + T.big + ' numbers of 1,000 or more read; ' + S.choices + ' choice parts judged; ' + S.keys + ' keys typed with a comma, a + or as a mixed number; ' +
  S.fb + ' equations mistyped and their words read; ' + S.pairs + ' pairs of Q1(b)\'s key grid points right; ' + S.lgpts + ' points its help names, every one on its grid; ' + S.h1 + ' Hint 1 numbers printed; ' + S.bare + ' bare dots on numbered lines; ' + S.ticks29 + ' axes\' counting read; ' +
  S.labs + ' figure labels off the axis numbers; ' + S.names + ' names nearest their dots; ' + S.gaps + ' gaps between axis numbers; ' + S.q7even + ' of Q7\'s tables going up evenly; ' + S.nums46 + ' story numbers possible; ' + S.lines + ' lines held to the lessons\'; ' + S.subj + ' subjects read; ' +
  'Q1\'s commonest price ' + q1top[0] + ' in ' + pct(q1top[1], N).toFixed(1) + '%; Q9\'s A proportional ' + pct(S.q9a, N).toFixed(1) + '%; the key the one longest or shortest at most ' + (100 * worst[1]).toFixed(1) + '% (' + worst[0] + '); the commonest story, key place or constant ' + worstShare[1].toFixed(1) + '% (' + worstShare[0] + ')');
if (nbad) { bad.forEach(z => console.log('  ' + z)); across.forEach(z => console.log('  all sets: ' + z));
  console.log('  by ruling: ' + Object.keys(byRule).sort((a, b) => a - b).map(k => k + ': ' + byRule[k]).join(', ')); console.log('review_check: ' + nbad + ' PROBLEMS'); process.exit(1); }
console.log('review_check: ALL THE RULINGS HOLD' + (POP ? '' : ' (each set; the shares across sets need 2,000 sets or more)'));
