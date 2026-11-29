/* A7 Unit 7 practice: the Unit 7 review's rulings (a7/reference/"A7 Unit 7 Practice Page - Review Rulings.md", the lead, 29 Nov
   2026), each proved as a number: the shares over set numbers 1–N, the readers' typed answers over 1–R.
     node rulings7_check.js [N=20000] [R=300]   → exits 1 on any failure; prints each ruling's numbers.
   1–3, 19–24  the readers: "+y = kx", "1y = kx", "y + 0 = kx" right in every equation part, "y − 2 = kx − 2" still Almost;
               "a = kx" Almost (another letter) and Q13's "a = …" in its own box right; every money key under $1 typed in cents (and
               ¢) right; "y = k times x" right; "75 beats/minute" right; Q8(b)'s unread words name "none"; "y = xk" Almost ("the number
               before the letter"); the right relationship solved for the other letter told so, not right
   4   Q14(a): at least 6 B speeds for each vehicle, none in over 20% of its sets; A the faster in 40–60% of each vehicle's sets
   5   (now 51) Q8: proportional (the key "Yes. …") in 40–50% of sets, and (b)'s key "none" in exactly those
   6   Q5(b): each key form ("The cost of each …", "The … one dollar buys") in at least 25% of sets
   7   Q9: each letter's line proportional in 40–60% of sets; the key's reason, "passes through the origin", in a wrong option too
   8   the key's place by steepness in no more than 40% of sets: Q1(b) on the all-multiple-choice paper, Q2 (of the four, and of the
       lines through the origin), Q3; on the paper, a Q1(b) key that leaves by the right edge is never the only line that does within
       3 lines of the top, and "the line nearest the top-right corner" is right in at most 30%
   9   Q1(b): by the top in 40–60% of sets; 1, 2 and 3 spare lines or columns each in 25–42%; no shape (squares up a square across,
       and the grid) in over 15%; no blind strategy right in over 30% (R4's: the origin and a right-edge point 1, 2 or 3 lines below
       the top; "1 across, 1 up"; "1 across, 2 up"); 100 versions or more by line and grid
   10  each part's versions by what its answer is worked from (printed with its commonest share), 100 or more; Q1's price 20 values or
       more; Q5's constant in no more than 10% of sets and never the set's Q1 price; Q3 50 rates or more, no b in over 25%, every
       line within its thing's slowest and fastest; Q15 40 constants or more; Q6's x's in no pattern over 25%; Q7's curves none in
       over 10% of the sets that draw one
   11  no page table shares two pairs past (0, 0) with a table the specs show (shown.js, read from the specs by shown7.py)
   12  no "$" in the words of a question that is not money (Q7's descriptions one by one); no count without its noun
   13  each help picture of a question's grid numbers each axis as the question does, draws the marked points its words name, keeps
       both step labels, and puts each point's name by its own dot
   14  Q12(b): a constant that is not whole — the help ends at y = x ÷ k with no 1 ÷ k step, and the key reads "y = x ÷ k, or y = (…)x";
       a whole one keeps the lessons' y = (1/k)x
   18  every help line's math one "a ÷ b = c" a span at most (spans joined by commas), so a phone wraps it
   25  Q7: a wrong straight line in at least half the sets; each kind of table with decimals within 10 points of the others
   26  no Hint 2 repeats Hint 1
   27  Q3's help and walkthrough name only points on the question's grid
   28  Q11 marks two points on its line, neither the origin, on grid corners
   29  Q14(a): each box has its unit after it, mph (the line asks in miles per hour)
   30  each point's name centered on its box
   (15 is u7_check's lineWords15 and R2's a11y7.py; 16 review_check's; 17 the lead's figtext.js in the browser; 31 plant_check.py.)
   The second look (29 Nov 2026, the rulings file's "second look" section):
   32  the paper's wrong answers in every set (Q2's three graphs, Q3's three lines, Q8(a)'s two rows tested where the table is not
       proportional); at least one of Q2's wrong lines through the origin and two of Q3's wrong lines through a grid corner; no rule
       read from the figure alone right in over 40% of sets: the line through a grid corner (ties split), the place by steepness,
       the parallel pair, "not the steepest, then a corner", the middle of three
   33  Q9's four the balanced four in every set
   34  Q5(b): the option reading a marked point names it from the other axis in about half the sets (40–75%), so the four open two
       and two there
   35  no can't-read line names a number the question prints (its table, stem, marked points, grid numbers) or its answer
   36  Q11: 100 versions or more by its marked points
   39  no rate in words, and no equation in the help, with a decimal of more than two places (a fraction in lowest terms instead)
   40  money with two decimals in every line of a money question's help (the kit's arithmetic steps apart)
   41  the flipped Q5: the price within the item's real range, the amount a dollar buys within two places, never Q1's number
   42  no constant Q2's or Q13's equation prints is another question's answer; no two questions draw the same line through the same
       marked point
   43  Q8's costs in order; 44 (its rising Yes is gone, by 48); 45 Q3's things within their speeds
   46  Q2's four graphs printed two by two (fig.css); 47 the first generate() a median under 60 ms and a worst under 100 over seven
       fresh processes (R1's way: CPU time, set 4821)
   Two more (29 Nov, 11:30):
   48  Q8(a)'s same four kinds in every set ("Yes. Cost ÷ …", "No. Cost ÷ …", the Yes with two rows tested, "No, because the table
       does not start at 0."), so which are shown tells nothing; in a proportional set the two rows' Yes told "Yes is right, but two
       rows are not enough: …", in one that is not the 0 row's No told "No is right, but the reason is not valid"
   49  Q2: R4's learned look (q2blind.js's R4: the line through the origin whose slope in squares was most often the key in sets
       1..N/2, tested on N/2+1..N), printed with how many slopes in squares the keys take
   The third look (29 Nov):
   50  Q8(a)'s two rows: each pair about equally often in each kind of table (every pair named in each kind, even in 300 sets); the
       best rule from the pair named gives (a)'s key in at most 60%, (b)'s row in about half (always one of the two not named)
   51  Q8 proportional in 40–50% of sets (in place of 5's 28–40%), "none" in exactly those
   52  Q5(b): the "before" option opens as the key does in 40–60% of sets (never all or none, even in 300); R3's rule and its mirror
       printed; the four open two and two in every set (34)
   54  42's cross-check over every typed answer of the set (each part's answer, each cell, an equation's constant)
   53  Q11's worked lines write each division of numbers with its result (9 ÷ 8 = 9/8)
   55  Q14's graph B crosses at least half its grid each way in every set
   56  Q15: no dot pair in over 6% of sets, no whole question (story, dots, amount asked) in over 1.5%
   (57 is u7_check's load probe.) */
'use strict';
const U = require('./unit.js'), E = require('./engine.js'), C = require('./coach.js'), LG = require('../kit/lgraph.js'), SH = require('./shown.js');
const N = +(process.argv[2] || 20000), R = +(process.argv[3] || 300);
/* --sets: only the rules each set must keep (plant_check.py's run: a planted error is a set that breaks one); the shares over sets
   (4–10, 25) are printed, never failed, as a few hundred sets cannot hold them */
const SETS = process.argv.indexOf('--sets') >= 0;
const bad = [], out = []; let nbad = 0;
const perR = {}, fail = (r, why) => { nbad++; perR[r] = (perR[r] || 0) + 1; if (bad.length < 80 && perR[r] <= 8) bad.push('ruling ' + r + ': ' + why); };   /* at most 8 shown a ruling */
const say = (r, t) => out.push('  ' + String(r).padEnd(6) + t);
const pct = (a, b) => b ? 100 * a / b : 0, P1 = v => v.toFixed(1) + '%';
const plain = h => String(h == null ? '' : h).replace(/<span class="fr"><span class="nu">([^<]*)<\/span><span class="de">([^<]*)<\/span><\/span>/g, '($1/$2)').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const partsOf = it => it.type === 'parts' ? it.parts : it.type === 'solo' ? [it.part] : [];
const K = E.kstr, qn = E.qnum;
const tally = () => new Map(), inc = (m, k) => m.set(k, (m.get(k) || 0) + 1), top = m => [...m.entries()].sort((a, b) => b[1] - a[1])[0] || [null, 0], sum = m => [...m.values()].reduce((a, b) => a + b, 0);

/* 35's numbers: what a line names (7, −3.5, 2/3, 2 1/2, 0.5, the 3 of y = 3x), and what a question prints (its stem, its table, its
   marked points, its grid lines' numbers) with its answer */
const nums35 = t => { const out = []; t = t.replace(/−/g, '-').replace(/(\d),(?=\d{3})/g, '$1');
  for (const m of t.matchAll(/(-?\d+) (\d+)\/(\d+)|(-?\d+(?:\.\d+)?)\/(\d+)|(-?\d+(?:\.\d+)?)/g)) {
    if (m[1]) out.push(K(E.qadd(E.Q(+m[1]), E.Q(+m[2], +m[3])))); else if (m[4]) out.push(K(E.qdiv(E.qdec(m[4]), E.Q(+m[5])))); else out.push(K(E.qdec(m[6]))); }
  return out; };
const GARB35 = ['twelve', '5,5', '< 3', '2 3', 'z'.repeat(70), '1/0', '= 4', 'y = = 3x', 'y < 3x'];
function printed35(it, p) { const out = new Set(nums35(plain(it.stem) + ' ' + plain(p.stem)));
  const figs = it.fig && it.fig.kind === 'pair14' ? [it.fig.table, it.fig.plane] : [it.fig];
  figs.forEach(g => { if (!g) return; if (g.kind === 'table') g.rows.forEach(r => r.vals.forEach(v => { if (v) out.add(K(v)); }));
    (g.points || []).forEach(P => P.forEach(v => out.add(K(v))));
    if (g.w) [[g.w.x1, g.w.xs], [g.w.y1, g.w.ys]].forEach(([t0, st]) => { const u = E.qv(String(st || 1)); for (let i = 0; i <= 40 && qn(E.qmul(E.Q(i), u)) <= qn(E.qv(String(t0))) + 1e-9; i++) out.add(K(E.qmul(E.Q(i), u))); }); });
  if (p.grid) [[p.grid.x[1], p.grid.xs], [p.grid.y[1], p.grid.ys]].forEach(([t0, st]) => { const u = E.qv(String(st || 1)); for (let i = 0; i <= 40 && qn(E.qmul(E.Q(i), u)) <= qn(E.qv(String(t0))) + 1e-9; i++) out.add(K(E.qmul(E.Q(i), u))); });
  [].concat(p.ans == null ? [] : p.ans).forEach(v => { if (v && typeof v.n === 'bigint') out.add(K(v)); }); if (p.k) out.add(K(p.k));
  return out; }

/* ---------------------------------------------------------------- 1–3, 19–24: the readers, over R sets */
{ const T = (p, t) => U.judge.text(p, t, { prevOk: true, mode: 'practice' }), tl = {};
  const ok = (r, name, cond, info) => { const z = tl[name] = tl[name] || [r, 0, 0]; z[1]++; if (!cond) { z[2]++; fail(r, name + ': ' + info); } };
  for (let s = 1; s <= R; s++) U.generate(s).sections.forEach(sec => sec.items.forEach(it => partsOf(it).forEach(p => {
    if (p.kind === 'eq') { const Y = p.y, X = p.x, rhs = String(U.keyText(p)).replace(/^[a-z]\s*=\s*/, '');
      for (const t of ['+' + Y + ' = ' + rhs, '1' + Y + ' = ' + rhs, Y + ' + 0 = ' + rhs]) { const r = T(p, t); ok(1, 'a zero shift right', r.v === 'right', s + ' ' + p.fam + ' "' + t + '" ' + r.v); }
      { const t = Y + ' - 2 = ' + rhs + ' - 2', r = T(p, t); ok(1, 'a real shift still Almost', r.v === 'form', s + ' "' + t + '" ' + r.v); }
      if (Y !== 'a' && X !== 'a') { const r = T(p, 'a = ' + rhs); ok(2, '"a = kx", another letter, Almost', r.v === 'form', s + ' ' + p.fam + ' ' + r.v); }
      const kd = E.places(p.k) >= 0 ? K(p.k) : null;
      if (kd) { const r = T(p, Y + ' = ' + kd + ' times ' + X); ok(19, '"times" right', r.v === 'right', s + ' ' + r.v + ' ' + plain(r.what)); }
      if (kd) { const r = T(p, Y + ' = ' + X + kd); ok(23, 'a number after the letter Almost', r.v === 'form' && /before the letter/.test(plain(r.what)), s + ' ' + r.v + ' ' + plain(r.what)); }
      if (p.fam !== 'eqSolve') { const inv = E.qdiv(E.ONE, p.k), t = X + ' = ' + (E.places(inv) >= 0 ? K(inv) : '(' + inv.n + '/' + inv.d + ')') + Y, r = T(p, t);
        ok(24, 'solved for the other letter told so', r.v === 'wrong' && /right relationship, solved for/.test(plain(r.what)), s + ' "' + t + '" ' + r.v + ' ' + plain(r.what)); } }
    if (p.kind === 'tab3') { const k = U.keyText(p), pre = (U.view.boxes ? U.view.boxes(p) : null) || [];
      const typed = k.map((v, i) => { const m = /^([a-z]) when/.exec(plain((pre[i] || {}).pre || '')); return m ? m[1] + ' = ' + v : v; });
      const r = T(p, typed); ok(2, 'Q13 "letter = value" right', r.v === 'right', s + ' ' + JSON.stringify(typed) + ' ' + r.v); }
    if (p.kind === 'num' || p.kind === 'tab') {
      const vals = Array.isArray(p.ans) ? p.ans : [p.ans], money = ['rowOffB', 'costTab', 'constGraph'].indexOf(p.fam) >= 0 && !(p.fam === 'constGraph' && p.sto && p.sto.flip);
      if (money && !p.none && vals.every(v => qn(v) < 1 && E.places(v) >= 0 && E.places(v) <= 2)) { const c = v => String(Math.round(qn(v) * 100));
        for (const f of [v => c(v) + ' cents', v => c(v) + '¢']) { const typed = vals.map(f), r = T(p, p.kind === 'tab' ? typed : typed[0]); ok(3, 'cents right', r.v === 'right', s + ' ' + p.fam + ' ' + JSON.stringify(typed) + ' ' + r.v); } }
      if (p.kind === 'num' && !p.none && p.unitAfter && / per /.test(p.unitAfter)) { const [a, b] = p.unitAfter.split(' per '), money5 = p.fam === 'constGraph' && !(p.sto && p.sto.flip);
        const t = (money5 ? '$' : '') + K(p.ans) + (money5 ? '' : ' ' + a) + '/' + b, r = T(p, t); ok(20, 'a unit with a slash right', r.v === 'right', s + ' "' + t + '" ' + r.v); }
      if (p.fam === 'rowOffB') { const r = T(p, 'twelve'); ok(21, 'Q8(b) unread words name none', r.v === 'unread' && /or none\./.test(plain(r.what)), s + ' ' + plain(r.what)); } }
    /* 35: every can't-read line names no number the question prints, nor its answer */
    if (['num', 'tab', 'tab3', 'two', 'eq'].indexOf(p.kind) >= 0) { const busy = printed35(it, p), nb = p.kind === 'num' || p.kind === 'eq' ? 1 : (p.ans || []).length;
      GARB35.forEach(g => { const r = T(p, nb === 1 ? g : [g].concat(Array(nb - 1).fill('1'))); if (r.v !== 'unread') return;
        const t = plain((r.what || []).join(' ')), core = t.replace(/^(?:Fill in every box: )?the box for [^:]*?(?: is still empty\.|:)\s*/i, '');
        const named = nums35(core).filter(v => busy.has(v)); ok(35, 'a can\'t-read line names no number of its question', !named.length, s + ' ' + p.fam + ' names ' + named.join(', ') + ': ' + t); }); } })));
  Object.keys(tl).forEach(k => say(tl[k][0], k + ': ' + tl[k][1] + ' typed, ' + tl[k][2] + ' wrong (' + R + ' sets)')); }

/* ---------------------------------------------------------------- the shares, over N sets */
const S = { q14: {}, q8: [0, 0, 0], q5: [0, 0, 0], q9: [0, 0], q9why: 0, q1place: tally(), q1exit: tally(), q1sp: tally(), q1shape: tally(), q1only: 0, q1near: 0, q2r4: tally(), q2ro: tally(), q3: tally(),
  G1: tally(), V: {}, q5k: tally(), q5q1: 0, q3b: tally(), q3rate: new Set(), q3v: 0, q15k: new Set(), q6x: tally(), q7curve: tally(), q7curveSets: 0, q7line: 0, q7dec: {}, t11: 0, q12: [0, 0, 0], q14u: 0, q28: 0, lab30: 0 };
const ver = (lab, v) => { (S.V[lab] = S.V[lab] || tally()); inc(S.V[lab], v); };
/* the second look's: the rules read from the figure alone (32), Q5(b)'s readings (34), the flipped Q5 (41), the shared constants and
   points (42) */
const L2 = { look: [], c2: 0, par: 0, mid: 0, r2: 0, c3: 0, ns3: 0, wc2: 0, wc3: 0, q5r2: 0, q5n: 0, q5split: 0, q52k: 0, q52r: 0, q52u: 0, q8n: 0, q8two: 0, q8p: 0, q8rise: 0, q8sets: tally(), q8g: tally(), q8go: tally(), q8no: 0, q9: 0, q5f: 0, q42: 0, q42m: 0, q43: 0, q15d: tally(), q15w: tally(), q55: 0, q53: 0 };
/* grid corners a line crosses in squares, past x = 0 (R4's corner.js): y = b + m x on a window X across and Y up */
const crossN = (m, b, X, Y) => { let c = 0; for (let x = 0; x <= X + 1e-9; x++) { const y = b + m * x; if (y > Y + 1e-9) break; if (x === 0 && b === 0) continue; if (Math.abs(y - Math.round(y)) < 1e-9) c++; } return c; };
const tieSplit = (pool, ok) => { const cr = pool.filter(z => z.c > 0), key = pool.find(ok); return !key ? 0 : cr.length ? (key.c > 0 ? 1 / cr.length : 0) : 1 / pool.length; };
const PT = (x, y) => '(' + K(E.qv(x)) + ',' + K(E.qv(y)) + ')';
/* two pairs past (0, 0) shared with a shown table (ruling 11) */
const SH2 = new Set(); SH.tables.forEach(t => { const ps = t.split('|').filter(p => p !== '0:0'); for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) SH2.add([ps[i], ps[j]].sort().join('|')); });
const shares2 = pairs => { const ps = pairs.map(([x, y]) => K(E.qv(x)) + ':' + K(E.qv(y))).filter(p => p !== '0:0'); for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) if (SH2.has([ps[i], ps[j]].sort().join('|'))) return true; return false; };
const STV = {}; E.STORY3.forEach(z => { STV[z.things] = z.v; });
for (let s = 1; s <= N; s++) {
  const G = U.generate(s), its = []; G.sections.forEach(z => z.items.forEach(it => its.push(it)));
  const [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14, q15] = its;
  /* Q1 (8, 9, 10) */
  { const a = q1.parts[0], b = q1.parts[1], g = b.grid, xs = +g.xs, ys = +g.ys, X = Math.round(g.x[1] / xs), NY = Math.round(g.y[1] / ys), p = qn(b.p), sq = p * xs / ys;
    const yR = p * g.x[1] / ys, out1 = yR < NY - 1e-9 ? 'R' : 'T', sp = out1 === 'R' ? Math.floor(NY - yR + 1e-9) : Math.floor(X - NY / sq + 1e-9);
    inc(S.q1exit, out1); inc(S.q1sp, sp); inc(S.q1shape, K(E.qv(String(sq))) + ' ' + X + 'x' + NY);
    const J = pts => LG.judge(b, pts, { prevOk: true }, U.judge.lgraph).v === 'right', T2 = (x, y) => [K(E.qv(String(x))), K(E.qv(String(y)))];
    for (let k = 1; k <= 3; k++) if (J([T2(0, 0), T2(g.x[1], g.y[1] - k * ys)])) inc(S.G1, 'the origin and the right edge ' + k + ' line' + (k > 1 ? 's' : '') + ' below the top');
    if (J([T2(0, 0), T2(xs, ys)])) inc(S.G1, '1 across, 1 up'); if (J([T2(0, 0), T2(xs, 2 * ys)])) inc(S.G1, '1 across, 2 up');
    const ls = LG.choices(b, U.choices(b)) || [], ms = ls.map(l => qn(E.qv(String(l.m)))), place = 1 + ms.slice(1).filter(m => m < ms[0] - 1e-12).length; inc(S.q1place, place);
    const ex = l => { const m = qn(E.qv(String(l.m))), c = qn(E.qv(String(l.b))), y = m * g.x[1] + c; return y <= g.y[1] + 1e-9 ? { side: 'R', d: (g.y[1] - y) / ys } : { side: 'T', d: (g.x[1] - (g.y[1] - c) / m) / xs }; };
    const e = ls.map(ex); if (e[0] && e[0].side === 'R' && e[0].d <= 3 + 1e-9 && e.filter(z => z.side === 'R' && z.d <= 3 + 1e-9).length === 1) S.q1only++;
    if (e.length === 4) { const d = e.map(z => z.d), mn = Math.min(...d); if (d[0] === mn && d.filter(v => v === mn).length === 1) S.q1near++; }
    ver('1a', PT(a.xs[a.g], a.T) + ' @' + a.blanks.map(i => K(a.xs[i])).join(',')); ver('1b', K(b.p) + ' ' + JSON.stringify([g.x, g.y, g.xs, g.ys])); ver('Q1 price', K(b.p));
    if (shares2(a.xs.map((x, i) => [x, E.qmul(b.p, x)]))) { S.t11++; fail(11, 'set ' + s + ' Q1 shares two pairs with a shown table'); } }
  /* Q2 (8, 10) */
  { const sq = qn(E.qv(String(q2.fig.w.ys))), st = q2.graphs.map(z => qn(z.m) / sq), key = st[q2.correct], srt = st.slice().sort((u, v) => u - v); inc(S.q2r4, srt.indexOf(key) + 1);
    const o = q2.graphs.filter(z => z.b.n === 0n).map(z => qn(z.m)).sort((u, v) => u - v); inc(S.q2ro, o.length + ':' + (o.indexOf(qn(q2.k)) + 1));
    ver('2', K(q2.k) + ' ' + JSON.stringify(q2.fig.w)); }
  /* Q3 (8, 10) */
  { const ms = q3.lines.map(z => qn(z.m)), k = q3.a / q3.b; inc(S.q3, 1 + ms.filter(m => m > k + 1e-12).length); inc(S.q3b, q3.b); S.q3rate.add(q3.a + '/' + q3.b);
    const v = STV[q3.sto.things]; q3.lines.forEach(z => { S.q3v++; if (qn(z.m) < v[0] - 1e-9 || qn(z.m) > v[1] + 1e-9) fail(10, 'set ' + s + ' Q3: ' + q3.sto.things + ' at ' + K(z.m) + ' a second (' + v + ')'); });
    ver('3', q3.a + '/' + q3.b + ' ' + JSON.stringify(q3.fig.w)); }
  ver('4', K(q4.part.k)); if (shares2(q4.part.xs.map((x, i) => [x, q4.part.ys[i]]))) { S.t11++; fail(11, 'set ' + s + ' Q4'); }
  /* Q5 (6, 10) */
  { const a = q5.parts[0], b = q5.parts[1], id = b.ids[b.correct]; S.q5[0]++; if (id === 'each') S.q5[1]++; if (id === 'rev') S.q5[2]++; inc(S.q5k, K(a.ans));
    if (qn(a.sto.price) === qn(q1.parts[1].p)) { S.q5q1++; fail(10, 'set ' + s + ' Q5\'s price is Q1\'s'); }
    ver('5a', PT(...a.P1) + PT(...a.P2)); ver('5b', a.sto.id + ' ' + !!a.sto.flip + ' ' + PT(...a.P1) + PT(...a.P2)); }
  ver('6', K(q6.part.k)); inc(S.q6x, q6.part.xs.map(K).join(',')); if (shares2(q6.part.xs.map((x, i) => [x, q6.part.ys[i]]))) { S.t11++; fail(11, 'set ' + s + ' Q6'); }
  /* Q7 (10, 25, 11) */
  { const g = q7.fig.graphs; if (g.some(z => z.kind === 'gN')) S.q7line++; const cv = g.filter(z => z.kind === 'gC'); if (cv.length) { S.q7curveSets++; cv.forEach(z => inc(S.q7curve, K(z.a))); }
    q7.fig.tables.forEach(t => { const d = S.q7dec[t.kind] = S.q7dec[t.kind] || [0, 0]; d[0]++; if (t.ys.some(v => v.d !== 1n)) d[1]++; if (shares2(t.xs.map((x, i) => [x, t.ys[i]]))) { S.t11++; fail(11, 'set ' + s + ' Q7 table'); } });
    ver('7', JSON.stringify(q7.prm)); }
  /* Q8 (5, 11) */
  { const a = q8.parts[0], b = q8.parts[1], same = a.xs.every((x, i) => E.qeq(E.qdiv(a.cs[i], x), E.qdiv(a.cs[0], a.xs[0])));
    S.q8[0]++; if (/^Yes\. /.test(plain(a.opts[a.correct]))) S.q8[1]++; if (U.keyText(b) === 'none') S.q8[2]++;
    if (same !== /^Yes\. /.test(plain(a.opts[a.correct])) || same !== (U.keyText(b) === 'none')) fail(5, 'set ' + s + ' Q8: proportional ' + same + ', key ' + plain(a.opts[a.correct]) + ' / ' + U.keyText(b));
    ver('8a', a.xs.map(K).join(',') + '|' + a.cs.map(K).join(',')); ver('8b', a.xs.map(K).join(',') + '|' + a.cs.map(K).join(',') + '>' + U.keyText(b));
    if (shares2(a.xs.map((x, i) => [x, a.cs[i]]))) { S.t11++; fail(11, 'set ' + s + ' Q8'); } }
  /* Q9 (7) */
  { S.q9[0]++; if (q9.P === 'A') S.q9[1]++; const kt = plain(q9.opts[q9.correct]); if (q9.opts.some((o, i) => i !== q9.correct && /passes through the origin/.test(plain(o))) && /passes through the origin/.test(kt)) S.q9why++;
    ver('9', K(q9.k) + ' b' + K(q9.b) + ' ' + JSON.stringify(q9.fig.w)); }
  ver('10', K(q10.part.k)); if (shares2(q10.part.xs.map((x, i) => [x, q10.part.ys[i]]))) { S.t11++; fail(11, 'set ' + s + ' Q10'); }
  /* Q11 (28) */
  { const P = q11.fig.points, w = q11.fig.w, onG = Q0 => E.isInt(E.qdiv(Q0[0], E.qv(String(w.xs)))) && E.isInt(E.qdiv(Q0[1], E.qv(String(w.ys)))) && qn(Q0[0]) <= w.x1 && qn(Q0[1]) <= w.y1;
    if (P.length === 2 && P.every(Q0 => Q0[0].n !== 0n && onG(Q0) && E.qeq(E.qmul(q11.part.k, Q0[0]), Q0[1])) && !E.qeq(P[0][0], P[1][0])) S.q28++; else fail(28, 'set ' + s + ' Q11 marks ' + P.map(Q0 => PT(...Q0)).join(' '));
    ver('11', K(q11.part.k) + ' ' + JSON.stringify(w) + PT(...q11.part.P1) + PT(...q11.part.P2)); }
  /* Q12 (14) */
  { const a = q12.parts[0], b = q12.parts[1]; ver('12a', K(a.k)); ver('12b', K(b.k)); S.q12[0]++;
    const key = plain(U.view.key(b)), sol = (U.solution(b, 'text', { prevOk: true }) || []).map(l => plain(l.say)), wk = (U.walk(b, 'text', { prevOk: true }) || []).map(z => plain(z.ask)).join(' | ');
    if (!E.isInt(b.k0)) { S.q12[1]++; const ok = key.replace(/\s+/g, '').startsWith(b.y + '=' + b.x + '÷' + (b.sto && b.sto.money ? E.m2(b.k0) : K(b.k0)) + ',or') && !sol.some(t => /Write it with its constant/.test(t)) && !/same as multiplying by|(?<![\d.])1 ÷ /.test(wk);
      if (!ok) fail(14, 'set ' + s + ' Q12(b) ' + K(b.k0) + ': key "' + key + '"; ' + wk.slice(0, 120)); }
    else { S.q12[2]++; if (/÷/.test(key) || !sol.some(t => /Write it with its constant/.test(t))) fail(14, 'set ' + s + ' Q12(b) ' + K(b.k0) + ' whole: ' + key); } }
  ver('13', K(q13.part.k) + ' ' + q13.part.xs.map(K).join(',') + '|' + q13.part.ys.map(K).join(','));
  /* Q14 (4, 29) */
  { const a = q14.parts[0], b = q14.parts[1], id = q14.sto.id || a.sto.id, z = S.q14[id] = S.q14[id] || { n: 0, fastA: 0, kB: tally() };
    z.n++; if (qn(a.kA) > qn(a.kB)) z.fastA++; inc(z.kB, K(a.kB));
    const bx = U.view.boxes ? U.view.boxes(a) : null; if (bx && bx.length === 2 && bx.every(x => x.unit && plain(x.unit) === (a.sto.rate === 'miles per hour' ? 'mph' : a.sto.rate))) S.q14u++; else fail(29, 'set ' + s + ' Q14(a)\'s boxes without their unit');
    ver('14a', K(a.kA) + ',' + K(a.kB)); ver('14b', K(b.ans)); if (shares2(a.xs.map((x, i) => [x, a.ysA[i]]))) { S.t11++; fail(11, 'set ' + s + ' Q14'); } }
  /* Q15 (10) */
  { S.q15k.add(K(q15.part.k)); ver('15', PT(...q15.part.P1) + ' ' + K(q15.part.yT));
    /* 56: the dot pair and the whole question (story, dots, amount asked) */
    const d = q15.fig.points.map(P => PT(...P)).join(' '); inc(L2.q15d, d); inc(L2.q15w, q15.part.sto.id + ' ' + d + ' ' + K(q15.part.yT)); }
  /* 55: Q14's graph B crosses at least half its grid each way */
  { const f = q14.fig.plane, w = f.w, m = qn(f.lines[0].m), xEnd = Math.min(w.x1, w.y1 / m);
    if (xEnd < w.x1 / 2 - 1e-9 || m * xEnd < w.y1 / 2 - 1e-9) fail(55, 'set ' + s + ' Q14\'s graph B leaves at (' + xEnd.toFixed(2) + ', ' + (m * xEnd).toFixed(1) + ') of ' + w.x1 + ' by ' + w.y1); else L2.q55++; }
  /* 53: Q11's worked lines write each division of numbers with its result (9 ÷ 8 = 9/8) */
  { (U.solution(q11.part || q11, 'text', { prevOk: true }) || []).forEach(l => [l.say, l.ex].filter(Boolean).forEach(t => { const x = plain(t);
      if ([...x.matchAll(/(?<![a-z] ?)\$?[\d.,/]+ ÷ [\d.,/]+(?! =)(?![\d.,/])/g)].length) fail(53, 'set ' + s + ' Q11: a division with no result: ' + x.slice(0, 80)); else L2.q53++; })); }
  /* the second look: 32 (Q2, Q3, Q8), 33, 34, 36, 41–44 */
  { const w = q2.fig.w, ys = qn(E.qv(String(w.ys))), X = w.x1, Y = w.y1 / ys, G = q2.graphs.map(g => ({ id: g.id, ok: !!g.ok, m: qn(g.m) / ys, b: qn(g.b) / ys }));
    G.forEach(g => { g.c = crossN(g.m, g.b, X, Y); });
    if (['key', 'swap', 'scale', 'start'].some(id => !G.some(g => g.id === id))) fail(32, 'set ' + s + ' Q2 without the paper\'s three wrong graphs: ' + G.map(g => g.id).join(' '));
    const o = G.filter(g => g.b === 0).sort((u, v) => u.m - v.m);
    if (!o.some(g => !g.ok && g.c > 0)) fail(32, 'set ' + s + ' Q2: no wrong line through the origin crosses a grid corner');
    L2.c2 += tieSplit(o, g => g.ok); if (o.length === 3 && o[1].ok) L2.mid++;
    /* 49: R4's learned look reads each origin line's slope in squares, to three places */
    L2.look.push(G.filter(g => g.b === 0).map(g => [g.m.toFixed(3), g.ok ? 1 : 0]));
    /* R4's q2blind: a parallel pair's origin line, else the middle of three (R1); the steepest of three when the line off the origin
       rises 2 squares or more a square (R2) */
    const pp = o.find(g => G.some(h => h.b !== 0 && Math.abs(h.m - g.m) < 1e-9)), off = G.find(g => g.b !== 0);
    if ((pp || o[1] || o[0]).ok) L2.par++; if ((pp || (o.length === 3 && off && off.m >= 2 - 1e-9 ? o[2] : o[1] || o[0])).ok) L2.r2++; }
  { const w = q3.fig.w, xs = +w.xs || 1, ys = +w.ys || 1, X = w.x1 / xs, Y = w.y1 / ys, G = q3.lines.map(z => ({ id: z.id, ok: !!z.ok, m: qn(z.m) * xs / ys, b: 0 }));
    G.forEach(g => { g.c = crossN(g.m, 0, X, Y); });
    if (['per1', 'rev', 'sub'].some(id => !G.some(g => g.id === id))) fail(32, 'set ' + s + ' Q3 without the paper\'s three wrong lines: ' + G.map(g => g.id).join(' '));
    if (G.filter(g => !g.ok && g.c > 0).length < 2) fail(32, 'set ' + s + ' Q3: fewer than two wrong lines through a grid corner');
    L2.c3 += tieSplit(G, g => g.ok); const st = G.slice().sort((u, v) => v.m - u.m); L2.ns3 += tieSplit(st.slice(1), g => g.ok); }
  { const a = q8.parts[0], ids = a.ids, prop = !!a.prop;
    if (a.cs.some((c, i) => i && !E.qlt(a.cs[i - 1], c))) { L2.q43++; fail(43, 'set ' + s + ' Q8\'s costs out of order: ' + a.cs.map(K).join(', ')); }
    /* 48: the same four kinds in every set, read from the options' words; 32: the two rows tested among them */
    const kinds = a.opts.map(o => { const t = plain(o); return /^Yes\. Cost ÷ /.test(t) ? 'yes' : /^No\. Cost ÷ /.test(t) ? 'no' : /^Yes, because [\d.,]+ ÷/.test(t) ? 'two' : /^No, because the table does not start at 0\.$/.test(t) ? 'zero' : '?'; });
    inc(L2.q8sets, kinds.slice().sort().join(' ')); if (kinds.slice().sort().join(' ') !== 'no two yes zero') fail(48, 'set ' + s + ' Q8(a)\'s four: ' + kinds.join(', '));
    L2.q8n++; if (kinds.indexOf('two') >= 0) L2.q8two++; else fail(32, 'set ' + s + ' Q8(a) without the two rows tested');
    /* 50: which rows the two rows' option names, read from its words (each "c ÷ x = p" by its x), by kind of table, and the row (b)
       changes */
    { const t = plain(a.opts[kinds.indexOf('two')] || ''), xs = [...t.matchAll(/÷ ([\d.,]+) =/g)].map(m => a.xs.findIndex(x => Math.abs(qn(x) - +m[1].replace(/,/g, '')) < 1e-9));
      if (xs.length !== 2 || xs.some(i => i < 0)) fail(50, 'set ' + s + ' Q8(a): the two rows\' option names ' + t.slice(0, 60));
      const pr = xs.slice().sort().join(''); inc(L2.q8g, (prop ? 'P' : 'N') + pr); inc(L2.q8go, pr + '|' + (prop ? 'P' : a.o)); }
    /* the right answer for a reason that does not hold, told so: the two rows' Yes in a proportional table (48), the No for want of a 0
       row in one that is not */
    const why = id => { const k = ids.indexOf(id); return k >= 0 ? plain(C.MC.rowOffA.why(a, k)) : ''; };
    if (prop) { L2.q8p++; if (/^Yes is right, but two rows are not enough: every pair must give the same cost ÷ /.test(why('two'))) L2.q8rise++; else fail(48, 'set ' + s + ' Q8(a) proportional, the two rows\' Yes: "' + why('two').slice(0, 70) + '"'); }
    else if (!/^No is right, but the reason is not valid/.test(why('zero'))) fail(48, 'set ' + s + ' Q8(a) not proportional, the No for want of a 0 row: "' + why('zero').slice(0, 70) + '"'); }
  { const want = ['A only, because its line passes through the origin.', 'B only, because its line passes through the origin.', 'Both, because both are straight lines.', 'Neither, because no point is marked at (0, 0).'];
    const got = q9.opts.map(plain).sort(); if (JSON.stringify(got) === JSON.stringify(want.slice().sort())) L2.q9++; else fail(33, 'set ' + s + ' Q9\'s four: ' + got.join(' | ')); }
  { const b = q5.parts[1], a = q5.parts[0], flip = !!a.sto.flip; L2.q5n++;
    if (b.ids.indexOf('read2') >= 0) L2.q5r2++;
    { const cost = b.opts.filter(o => /^The cost\b/.test(plain(o))).length; if (cost === 2) L2.q5split++; else fail(34, 'set ' + s + ' Q5(b): ' + cost + ' options open "The cost", not two'); }
    /* 52: the "before" option opens as the key does in about half the sets; R3's rule (the option with no number and no "before" that
       opens like the "before" option) and its mirror (the one that opens unlike it) */
    { const o = b.opts.map(plain), op = t => t.split(' ').slice(0, 2).join(' '), bi = o.findIndex(t => /\bbefore\b/.test(t)), free = o.map((t, i) => i !== bi && !/\d/.test(t));
      const like = o.map((t, i) => free[i] && op(t) === op(o[bi])), unlike = o.map((t, i) => free[i] && op(t) !== op(o[bi]));
      if (op(o[bi]) === op(o[b.correct])) L2.q52k++;
      if (like.filter(Boolean).length === 1 && like[b.correct]) L2.q52r++; if (unlike.filter(Boolean).length === 1 && unlike[b.correct]) L2.q52u++; }
    if (flip) { L2.q5f++; const st = E.STORY5.find(z => z.id === a.sto.id), pr = qn(a.sto.price);
      if (pr < st.p[0] - 1e-9 || pr > st.p[1] + 1e-9) fail(41, 'set ' + s + ' flipped Q5: ' + st.what + ' at $' + pr.toFixed(4) + ' a ' + st.u + ' (' + st.p + ')');
      if (E.places(a.ans) < 0 || E.places(a.ans) > 2) fail(41, 'set ' + s + ' flipped Q5: what a dollar buys, ' + K(a.ans) + ', past two places');
      if (E.qeq(a.ans, q1.parts[1].p) || E.qeq(a.sto.price, q1.parts[1].p)) fail(41, 'set ' + s + ' flipped Q5 asks Q1\'s number'); } }
  { /* 42: a constant Q2's or Q13's equation prints is no other question's answer */
    const asks = { Q1: q1.p, Q4: q4.part.k, Q5: q5.p, 'Q5 price': q5.sto.price, Q8: q8.p, Q10: q10.part.k, Q11: q11.part.k, Q12: q12.k, 'Q12(b)': E.qdiv(E.ONE, q12.k), 'Q14 A': q14.kA, 'Q14 B': q14.kB, Q15: q15.part.k };
    /* 54: and every typed answer of every other question, as R4 reads them (each part's answer, each of its cells, an equation's
       constant): Q13's table, Q8(b)'s cost */
    its.forEach((it, qi) => E.partsOf(it).forEach((p, pj) => [].concat(p.ans && p.ans.n !== undefined ? [p.ans] : [], Array.isArray(p.ans) ? p.ans.filter(v => v && v.n !== undefined && v.n !== 0n) : [],
      /^eq/.test(p.fam || '') && p.k ? [p.k] : []).forEach((v, vi) => { asks['Q' + (qi + 1) + (p.label || '') + ' answer ' + vi] = v; })));
    [['Q2', q2.k, 2], ['Q13', q13.part.k, 13]].forEach(([nm, k, qn0]) => { const hit = Object.keys(asks).find(an => asks[an] && E.qeq(asks[an], k) && !new RegExp('^Q' + qn0 + '[a-z]? answer').test(an));
      if (hit) { L2.q42++; fail(42, 'set ' + s + ' ' + nm + '\'s equation prints ' + K(k) + ', ' + hit.replace(/ answer \d+$/, '') + '\'s answer'); } });
    /* and no two questions draw the same line through the same marked point */
    const seen = new Map(); [['Q5', q5.fig], ['Q9', q9.fig], ['Q11', q11.fig], ['Q14', q14.fig.plane], ['Q15', q15.fig]].forEach(([nm, f]) => (f.points || []).forEach(P => (f.lines || []).forEach(l => {
      if (!l.b || l.b.n !== 0n || !E.qeq(E.qmul(l.m, P[0]), P[1])) return; const key = K(l.m) + '@' + K(P[0]) + ',' + K(P[1]), was = seen.get(key);
      if (was && was !== nm) { L2.q42m++; fail(42, 'set ' + s + ' ' + was + ' and ' + nm + ' both draw y = ' + K(l.m) + 'x through (' + K(P[0]) + ', ' + K(P[1]) + ')'); } else seen.set(key, nm); }))); }
  ver('11 marked points', PT(...q11.part.P1) + PT(...q11.part.P2));
  /* 30: each point's name centered on its box */
  its.forEach(it => { for (const m of String(U.view.figure(it)).matchAll(/<rect class="lbg" x="([-\d.]+)" y="[-\d.]+" width="([-\d.]+)" height="[-\d.]+" rx="3"\/><text class="(?:plab|llab)"[^>]* x="([-\d.]+)"/g)) {
    S.lab30++; if (Math.abs(+m[1] + +m[2] / 2 - +m[3]) > 0.15) fail(30, 'set ' + s + ' a name off its box\'s center by ' + (+m[3] - (+m[1] + +m[2] / 2)).toFixed(1)); } });
}
const failS = SETS ? () => {} : fail;
/* the numbers */
{ const rows = Object.keys(S.q14).map(id => { const z = S.q14[id], [tk, tn] = top(z.kB); return [id, z.n, z.kB.size, pct(tn, z.n), pct(z.fastA, z.n)]; });
  rows.forEach(([id, n, nb, tp, fa]) => { if (nb < 6 || tp > 20) failS(4, id + ': ' + nb + ' B speeds, the commonest in ' + P1(tp)); if (fa < 40 || fa > 60) failS(4, id + ': A the faster in ' + P1(fa)); });
  say(4, 'Q14 B speeds by vehicle (count, commonest share, A faster): ' + rows.map(([id, n, nb, tp, fa]) => id + ' ' + nb + '/' + P1(tp) + '/' + P1(fa)).join('; ')); }
{ const y = pct(S.q8[1], S.q8[0]); if (y < 40 || y > 50 || S.q8[1] !== S.q8[2]) failS(51, 'Q8 proportional in ' + P1(y) + ', none in ' + S.q8[2]); say(51, 'Q8 proportional (Yes key) in ' + P1(y) + '; (b)\'s key "none" in ' + S.q8[2] + ' of ' + S.q8[0] + ' sets, the same sets'); }
{ const e = pct(S.q5[1], S.q5[0]), r = pct(S.q5[2], S.q5[0]); if (e < 25 || r < 25) failS(6, 'Q5(b) key forms ' + P1(e) + ', ' + P1(r)); say(6, 'Q5(b) key "The cost of each …" in ' + P1(e) + ', "… one dollar buys" in ' + P1(r)); }
{ const a = pct(S.q9[1], S.q9[0]); if (a < 40 || a > 60) failS(7, 'Q9 A proportional in ' + P1(a)); if (S.q9why !== S.q9[0]) fail(7, 'Q9: a set where only the key says it passes through the origin');
  say(7, 'Q9: A\'s line proportional in ' + P1(a) + ', B\'s in ' + P1(100 - a) + '; the key\'s reason in a wrong option too in ' + S.q9why + ' of ' + S.q9[0]); }
{ const sh = (m, n) => [...m.entries()].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([k, v]) => k + ': ' + P1(pct(v, n))).join(', '), mx = m => pct(top(m)[1], sum(m));
  [[S.q1place, 'Q1(b) on the paper, the key\'s place (1 = the shallowest)'], [S.q2r4, 'Q2, the key\'s place of the four'], [S.q2ro, 'Q2, the key\'s place among the lines through the origin (lines:place)'], [S.q3, 'Q3, the key\'s place (1 = the steepest)']].forEach(([m, t]) => {
    if (mx(m) > 40) failS(8, t + ': ' + P1(mx(m))); say(8, t + ': ' + sh(m, sum(m))); });
  if (S.q1only) failS(8, 'Q1(b): the key the only line leaving by the right edge near the top in ' + S.q1only + ' sets');
  if (pct(S.q1near, N) > 30) failS(8, 'Q1(b): the key the line nearest the top-right corner in ' + P1(pct(S.q1near, N)));
  say(8, 'Q1(b) on the paper: the key the only line leaving by the right edge within 3 lines of the top in ' + S.q1only + ' sets; the line nearest the top-right corner in ' + P1(pct(S.q1near, N)));
  const t1 = pct(S.q1exit.get('T') || 0, N); if (t1 < 40 || t1 > 60) failS(9, 'Q1(b) by the top in ' + P1(t1));
  [1, 2, 3].forEach(k => { const v = pct(S.q1sp.get(k) || 0, N); if (v < 25 || v > 42) failS(9, 'Q1(b) ' + k + ' spare in ' + P1(v)); }); if ([...S.q1sp.keys()].some(k => k < 1 || k > 3)) failS(9, 'Q1(b) spare outside 1–3');
  const [ts, tn] = top(S.q1shape); if (pct(tn, N) > 15) failS(9, 'Q1(b) shape ' + ts + ' in ' + P1(pct(tn, N)));
  [...S.G1.entries()].forEach(([k, v]) => { if (pct(v, N) > 30) failS(9, 'a blind strategy, ' + k + ', right in ' + P1(pct(v, N))); });
  say(9, 'Q1(b) by the top in ' + P1(t1) + '; spare ' + sh(S.q1sp, N) + '; ' + S.q1shape.size + ' shapes, the commonest (' + ts + ') in ' + P1(pct(tn, N)));
  say(9, 'blind strategies right: ' + [...S.G1.entries()].map(([k, v]) => k + ' ' + P1(pct(v, N))).join('; ')); }
{ const lines = []; Object.keys(S.V).forEach(lab => { const m = S.V[lab], [tk, tn] = top(m); lines.push(lab + ' ' + m.size + ' (' + P1(pct(tn, sum(m))) + ')');
    if (/^\d+[ab]?$/.test(lab) && m.size < 100) failS(10, 'part ' + lab + ': ' + m.size + ' versions by what its answer is worked from'); });
  say(10, 'versions by what each answer is worked from (commonest share): ' + lines.join('; '));
  const np = (S.V['Q1 price'] || tally()).size; if (np < 20) failS(10, 'Q1: ' + np + ' prices');
  const [k5, n5] = top(S.q5k); if (pct(n5, N) > 10) failS(10, 'Q5\'s constant ' + k5 + ' in ' + P1(pct(n5, N)));
  const [b3, n3] = top(S.q3b); if (S.q3rate.size < 50 || pct(n3, N) > 25) failS(10, 'Q3: ' + S.q3rate.size + ' rates, b = ' + b3 + ' in ' + P1(pct(n3, N)));
  { const [dk, dn] = top(L2.q15d), [wk, wn] = top(L2.q15w);
    if (pct(dn, N) > 6 || pct(wn, N) > 1.5) failS(56, 'Q15: the dots ' + dk + ' in ' + P1(pct(dn, N)) + ', the whole ' + wk + ' in ' + P1(pct(wn, N)));
    say(56, 'Q15: ' + L2.q15d.size + ' dot pairs, the commonest (' + dk + ') in ' + P1(pct(dn, N)) + '; ' + L2.q15w.size + ' whole questions, the commonest (' + wk + ') in ' + P1(pct(wn, N)));
    say(55, 'Q14\'s graph B across half its grid each way or more in ' + L2.q55 + ' of ' + N + ' sets'); say(53, 'Q11: ' + L2.q53 + ' worked lines, every division of numbers with its result'); }
  if (S.q15k.size < 40) failS(10, 'Q15: ' + S.q15k.size + ' constants');
  const [x6, n6] = top(S.q6x); if (pct(n6, N) > 25) failS(10, 'Q6\'s x\'s ' + x6 + ' in ' + P1(pct(n6, N)));
  const [c7, m7] = top(S.q7curve); if (pct(m7, S.q7curveSets) > 10) failS(10, 'Q7\'s curve ' + c7 + ' in ' + P1(pct(m7, S.q7curveSets)) + ' of the sets that draw one');
  say(10, 'Q1 ' + np + ' prices; Q5\'s commonest constant ' + k5 + ' in ' + P1(pct(n5, N)) + ', the set\'s Q1 price in ' + S.q5q1 + ' sets; Q3 ' + S.q3rate.size + ' rates, its commonest b (' + b3 + ') in ' + P1(pct(n3, N)) + ', ' + S.q3v + ' lines within their things\' speeds');
  say(10, 'Q15 ' + S.q15k.size + ' constants; Q6\'s commonest x\'s (' + x6 + ') in ' + P1(pct(n6, N)) + '; Q7 ' + S.q7curve.size + ' curves, the commonest in ' + P1(pct(m7, S.q7curveSets)) + ' of the ' + S.q7curveSets + ' sets that draw one'); }
say(11, 'tables sharing two pairs past (0, 0) with a shown table: ' + S.t11 + ' (Q1, Q4, Q6, Q7, Q8, Q10, Q14 over ' + N + ' sets)');
{ const l = pct(S.q7line, N), d = Object.keys(S.q7dec).map(k => [k, pct(S.q7dec[k][1], S.q7dec[k][0])]), ds = d.map(z => z[1]);
  if (l < 50) failS(25, 'Q7: a wrong straight line in ' + P1(l)); if (Math.max(...ds) - Math.min(...ds) > 10) failS(25, 'Q7 tables with decimals: ' + d.map(z => z[0] + ' ' + P1(z[1])).join(', '));
  say(25, 'Q7: a wrong straight line in ' + P1(l) + '; tables with decimals: ' + d.map(z => ({ tR: 'proportional', tO: 'one pair off', tD: 'constant difference' }[z[0]] + ' ' + P1(z[1]))).join(', ')); }
say(14, 'Q12(b): ' + S.q12[1] + ' sets with a constant not whole ended at y = x ÷ k, the key in both forms; ' + S.q12[2] + ' whole, y = (1/k)x');
say(28, 'Q11: two marked points on its line, neither the origin, on grid corners in ' + S.q28 + ' of ' + N + ' sets');
say(29, 'Q14(a): its two boxes with their unit after in ' + S.q14u + ' of ' + N + ' sets');
say(30, S.lab30 + ' names, each centered on its box');
/* the second look's shares */
{ const sh = v => P1(pct(v, N)), r = [['Q2: the line through the origin that crosses a grid corner (ties split)', L2.c2], ['Q2: a parallel pair\'s origin line, else the middle of three (R4\'s R1)', L2.par],
    ['Q2: as R1, the steepest of three when the line off the origin rises 2 squares a square (R2)', L2.r2], ['Q2: the middle of three lines through the origin', L2.mid],
    ['Q3: the line that crosses a grid corner (ties split)', L2.c3], ['Q3: not the steepest, then a line through a grid corner', L2.ns3]];
  r.forEach(([t, v]) => { if (pct(v, N) > 40) failS(32, t + ': ' + sh(v)); say(32, t + ': ' + sh(v)); });
  /* 49: R4's learned look (q2blind.js R4): the origin line whose slope in squares was most often the key in sets 1..N/2, tested on
     N/2+1..N, the first line on a tie */
  { const look = M => { const h = Math.floor(M / 2), seen = new Map(), tot = new Map(); let ok = 0;
      L2.look.slice(0, h).forEach(G => G.forEach(([v, k]) => { tot.set(v, (tot.get(v) || 0) + 1); seen.set(v, (seen.get(v) || 0) + k); }));
      L2.look.slice(h, M).forEach(G => { let bv = -1, bk = 0; G.forEach(([v, k]) => { const q = (seen.get(v) || 0) / (tot.get(v) || 1); if (q > bv) { bv = q; bk = k; } }); ok += bk; });
      return pct(ok, M - h); };
    const lk = look(N), ks = new Set(L2.look.map(G => G.find(z => z[1])[0])).size;
    /* held at 20,000 sets, as R4 measured it (q2blind20k); fewer sets are printed only (the rule reads fine differences of each
       slope's share as the key, which a few thousand sets do not hold) */
    if (N >= 20000 && lk > 40) failS(49, 'Q2: R4\'s learned look right in ' + P1(lk));
    say(49, 'Q2: R4\'s learned look right in ' + P1(lk) + ' over sets 1–' + N + (N > 2000 ? ' (' + P1(look(2000)) + ' over 1–2,000)' : '') + '; ' + ks + ' slopes in squares for the key'); }
  say(32, 'the paper\'s wrong answers: Q2\'s three graphs and Q3\'s three lines in every set; Q8(a)\'s two rows tested in ' + L2.q8two + ' of ' + L2.q8n + ' sets');
  /* 48: one set of four kinds in every set, so a rule from which options are shown is one fixed choice: the best of the four */
  const best8 = Math.max(pct(L2.q8p, N), 100 - pct(L2.q8p, N)); say(48, 'Q8(a): ' + L2.q8sets.size + ' set of option kinds over ' + N + ' sets (' + [...L2.q8sets.keys()].join('; ') + '); a rule from which options are shown can only always take one: "Yes. Cost ÷ …" right in ' + P1(pct(L2.q8p, N)) + ', "No. Cost ÷ …" in ' + P1(100 - pct(L2.q8p, N)) + ' (ruling 5\'s share), the others never');
  /* 50: each pair of rows about equally often in each kind of table; the best rule from the rows named — for (a) the commoner kind
     among the sets naming that pair, for (b) the commonest changed row among them — at most 60% and 50%. The changed row is always
     one of the two not named, so (b)'s is a half at best; read in the same sets it is chosen from, it sits just over (about 50.5% on
     20,000, so held at 51.5) */
  { const pairs = ['01', '02', '03', '12', '13', '23'], sh = k => pairs.map(pr => pct(L2.q8g.get(k + pr) || 0, sum(new Map([...L2.q8g].filter(([z]) => z[0] === k)))));
    const P = sh('P'), Nn = sh('N'), ra = pairs.reduce((t, pr) => t + Math.max(L2.q8g.get('P' + pr) || 0, L2.q8g.get('N' + pr) || 0), 0),
      nn = sum(new Map([...L2.q8g].filter(([z]) => z[0] === 'N'))), rb = pairs.reduce((t, pr) => t + Math.max(0, ...[0, 1, 2, 3].map(o => L2.q8go.get(pr + '|' + o) || 0)), 0);
    const spread = v => P1(Math.min(...v)) + '–' + P1(Math.max(...v));
    if (Math.max(...P, ...Nn) > 25 || Math.min(...P, ...Nn) < 8 || pct(ra, N) > 60 || pct(rb, nn) > (N >= 20000 ? 51.5 : 60)) failS(50, 'Q8(a)\'s rows named: pairs ' + spread(P) + ' and ' + spread(Nn) + ', rules ' + P1(pct(ra, N)) + ' and ' + P1(pct(rb, nn)));
    /* in a few hundred sets too (plant_check's run): every pair named in each kind of table (about 20 sets each in 300) */
    if (N >= 300 && pairs.some(pr => !L2.q8g.get('P' + pr) || !L2.q8g.get('N' + pr))) fail(50, 'Q8(a)\'s rows named: a pair never named in one kind of table (' + [...L2.q8g.keys()].sort().join(' ') + ')');
    say(50, 'Q8(a)\'s two rows: each of the six pairs in ' + spread(P) + ' of proportional tables and ' + spread(Nn) + ' of the others; the best rule from the pair named gives (a)\'s key in ' + P1(pct(ra, N)) + ', (b)\'s row in ' + P1(pct(rb, nn)) + ' of the sets that change one'); }
  if (L2.q8sets.size !== 1) failS(48, 'Q8(a): ' + L2.q8sets.size + ' sets of option kinds');
  say(33, 'Q9\'s balanced four in ' + L2.q9 + ' of ' + N + ' sets');
  const r2 = pct(L2.q5r2, L2.q5n); if (r2 < 40 || r2 > 75) failS(34, 'Q5(b) read from the other axis in ' + P1(r2)); say(34, 'Q5(b): the marked point read from the other axis in ' + P1(r2) + ', the openings two and two in ' + L2.q5split + ' of ' + L2.q5n + ' sets');
  { const k = pct(L2.q52k, L2.q5n), a = pct(L2.q52r, L2.q5n), u = pct(L2.q52u, L2.q5n);
    /* the two options with no number and no "before" are the key and the turned-over one, and the "before" option opens like one of
       them: a rule that tells them apart by it is right at best half the time; the lead accepted the half (choosing between them is the
       question itself), held at 52% over 20,000 sets: 50.4% reached plus room for sampling */
    if (N >= 300 && (L2.q52k === 0 || L2.q52k === L2.q5n)) fail(52, 'Q5(b): the before option opens as the key does in ' + L2.q52k + ' of ' + L2.q5n + ' sets');
    if (k < 40 || k > 60 || Math.max(a, u) > (N >= 20000 ? 52 : 60)) failS(52, 'Q5(b): the before option opens as the key does in ' + P1(k) + ', R3\'s rule ' + P1(a) + ', its mirror ' + P1(u));
    say(52, 'Q5(b): the "before" option opens as the key does in ' + P1(k) + '; R3\'s rule (no number, no before, opening like the before option) ' + P1(a) + ', its mirror ' + P1(u)); }
  const v11 = (S.V['11 marked points'] || tally()).size; if (v11 < 100) failS(36, 'Q11: ' + v11 + ' versions by its marked points'); say(36, 'Q11: ' + v11 + ' versions by its marked points');
  say(41, 'the flipped Q5 (' + L2.q5f + ' sets): each price within its item\'s range, what a dollar buys within two places, never Q1\'s number');
  say(42, 'printed constants that are another question\'s answer: ' + L2.q42 + '; a line and marked point drawn twice: ' + L2.q42m);
  say(43, 'Q8\'s costs out of order: ' + L2.q43); say(48, 'Q8(a) proportional: the two rows\' Yes told "Yes is right, but two rows are not enough" in ' + L2.q8rise + ' of ' + L2.q8p + ' (ruling 44\'s rising Yes is no longer an option)'); }

/* ---------------------------------------------------------------- the words and the help, over R·10 sets (12, 13, 18, 26, 27) */
/* the words over every set (ruling 12: 20,000), the help's pictures over 3,000 (ruling 13) */
{ const NW = N, N13 = Math.min(N, Math.max(R * 10, 3000)), W = { dollar: 0, count: 0, pics: 0, dots: 0, steps: 0, names: 0, spans: 0, h2: 0, q3pts: 0, r39: 0, r40: 0 };
  /* every text a part's help says: Hints 1–3, the walkthrough's asks, options and hints, every named mistake's words */
  const textsOf = (it, p, type) => { const t = [], ctx = { prevOk: true }, x = p || it, rg = U.rungs(x, type, ctx) || {};
    t.push(rg.notice, rg.first && rg.first.say); (U.solution(x, type, ctx) || []).forEach(l => t.push(l.say, l.ex));
    (U.walk(x, type, ctx) || []).forEach(z => { t.push(z.ask, z.hint); (z.opts || []).forEach(o => t.push(o.label, o.why)); });
    if (p && C.F[p.fam] && C.F[p.fam].models) C.F[p.fam].models(p).forEach(m => t.push(m.say));
    if (!p && it.type === 'mc') it.opts.forEach((o, k) => { if (k !== it.correct) { const r = U.judge.mc(it, k); t.push(...(r.what || [])); } });
    return t.filter(Boolean).map(String); };
  /* a count with no noun after it ("That is for 6."); the kit's place-value steps are numbers, not counts ("the 8 hundreds in 840.", K4) */
  /* 40: the money questions (Q1, Q5 with the cost up, Q8, and Q10 and Q12 when their story is money); the kit's arithmetic steps
     ("Break it up: 67.5 · 4", "Think: 3 · ? = 14.4") are digits, not sums of money */
  const money40 = (qi, it) => qi === 0 || qi === 7 || qi === 4 && !(it.sto && it.sto.flip) || (qi === 9 || qi === 11) && !!(it.sto && it.sto.money || it.part && it.part.sto && it.part.sto.money);
  const KITSTEP = /Break it up|[Hh]alf of|Think: |Move both|Now add|is left\.|Start with \d/;
  const NOUNLESS = /\b(?:That is for|for|(?<!(?:ones?|tens?|hundreds?|thousands?) )in|after|every) (\d[\d,]*(?:\.\d+)?)(?=[:;]|\.(?:\s|$)|,\s(?:not|divide|multiply))/;
  for (let s = 1; s <= NW; s++) { const G = U.generate(s), its = []; G.sections.forEach(z => z.items.forEach(it => its.push(it)));
    its.forEach((it, qi) => { const q = 'Q' + (qi + 1), money = [0, 4, 7].indexOf(qi) >= 0 || qi === 11 && it.sto && it.sto.money, ps = partsOf(it);
      const groups = ps.length ? ps.map(p => [p, textsOf(it, p, p.kind === 'lgraph' ? 'lgraph' : p.kind === 'mc' ? 'mc' : 'text')]) : [[null, textsOf(it, null, it.type)]];
      groups.forEach(([p, ts]) => ts.forEach(h => { const t = plain(h);
        /* 12: no "$" where the story is not money; Q7 option by option */
        if (qi === 6) { const m = /^([A-F])\. /.exec(t); if (m) { const o = it.options['ABCDEF'.indexOf(m[1])]; if (o && o.kind === 'dF' && !o.money && /\$/.test(t)) { W.dollar++; fail(12, 'set ' + s + ' Q7 ' + m[1] + ': "$" in a story that is not money: ' + t.slice(0, 100)); } } }
        else if (!money && /\$\s?\d/.test(t)) { W.dollar++; fail(12, 'set ' + s + ' ' + q + ': "$" in a question that is not money: ' + t.slice(0, 100)); }
        /* 12: a count names its noun */
        const z = NOUNLESS.exec(t); if (z && !/[a-z]\s*=\s*$/.test(t.slice(0, z.index + z[0].length - z[1].length))) { W.count++; fail(12, 'set ' + s + ' ' + q + ': a count without its noun: "' + t.slice(Math.max(0, z.index - 30), z.index + z[0].length + 10) + '"'); }
        /* 39: a rate in words, or an equation's constant, a decimal only within two places; 40: a money question's money two places */
        const r39 = /(?<![\d.,])\d[\d,]*\.\d{3,}(?= (?!(?:or|and|for|but|is|not|times|then|from|to|at)\b)[a-z]{2,}|[a-z]\b)/.exec(t); if (r39) { W.r39++; fail(39, 'set ' + s + ' ' + q + ': ' + t.slice(Math.max(0, r39.index - 40), r39.index + 30)); }
        if (money40(qi, it) && !KITSTEP.test(t)) { const r40 = /(?<![\d.,])\d[\d,]*\.\d(?!\d)/.exec(t); if (r40) { W.r40++; fail(40, 'set ' + s + ' ' + q + ': money with one place: ' + t.slice(Math.max(0, r40.index - 40), r40.index + 20)); } }
        /* 18: at most one "÷ … =" in a span */
        for (const m of String(h).matchAll(/<span class="m"[^>]*>([\s\S]*?)<\/span>(?=[\s,.;:]|$)/g)) { W.spans++; if ((plain(m[1]).match(/÷/g) || []).length > 1 && (plain(m[1]).match(/=/g) || []).length > 1) fail(18, 'set ' + s + ' ' + q + ': two divisions in one math span: ' + plain(m[1]).slice(0, 80)); } }));
      /* 26: Hint 2 is not Hint 1 */
      ps.concat(ps.length ? [] : [it]).forEach(x => { const type = x.kind === 'lgraph' ? 'lgraph' : x.kind === 'mc' || x.type === 'mc' ? 'mc' : x.type === 'multi' ? 'multi' : 'text', rg = U.rungs(x, type, { prevOk: true });
        if (!rg || !rg.first) return; W.h2++; const h1 = plain(rg.notice).replace(/ Why: .*$/, ''), h2 = plain(rg.first.say).replace(/ Why: .*$/, '').split(/(?<=\.)\s/)[0];
        if (h2.length > 12 && h1.indexOf(h2) >= 0) fail(26, 'set ' + s + ' ' + q + (x.label || '') + ': Hint 2 repeats Hint 1: ' + h2.slice(0, 90)); });
      /* 27: Q3's help and walkthrough name only points on the grid */
      if (qi === 2) { const w = it.fig.w; textsOf(it, null, 'mc').forEach(h => { for (const m of plain(h).matchAll(/\((\d[\d,.]*), (\d[\d,.]*)\)/g)) { W.q3pts++; const x = +m[1].replace(/,/g, ''), y = +m[2].replace(/,/g, '');
        if (x > w.x1 + 1e-9 || y > w.y1 + 1e-9) fail(27, 'set ' + s + ' Q3 names (' + m[1] + ', ' + m[2] + ') on a grid to (' + w.x1 + ', ' + w.y1 + '): ' + plain(h).slice(0, 100)); } }); }
      /* 13: each help picture of the question's grid: numbered as the question, its dots, both step labels, names by their dots */
      if (s > N13) return;
      const fig = U.view.figure(it), every = (/data-every="(\d+) (\d+)"/.exec(fig) || []).slice(1).map(Number), lgp = ps.find(p => p.kind === 'lgraph');
      const want = lgp ? [lgp.grid.xn || 1, lgp.grid.yn || 1] : every.length ? every : null;
      ps.concat(ps.length ? [] : [it]).forEach(x => { const type = x.kind === 'lgraph' ? 'lgraph' : x.kind === 'mc' || x.type === 'mc' ? 'mc' : 'text', rg = U.rungs(x, type, { prevOk: true }) || {};
        [rg.notice, rg.first && rg.first.say].forEach(h => { for (const sv of String(h || '').matchAll(/<svg class="xsvg[^"]*"[^>]*data-win="([^"]+)"[^>]*>([\s\S]*?)<\/svg>/g)) {
          const [x0, x1, y0, y1, xs, ys] = sv[1].split(' ').map(Number), body = sv[2], fw = (/data-win="([^"]+)"/.exec(fig) || [])[1];
          const own = fw && fw.split(' ').map(Number).slice(0, 6).every((v, i) => Math.abs(v - [x0, x1, y0, y1, xs, ys][i]) < 1e-9) || lgp && Math.abs(x1 - lgp.grid.x[1]) < 1e-9 && Math.abs(y1 - lgp.grid.y[1]) < 1e-9;
          if (!own || !want) continue; W.pics++;
          const tk = [...body.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" class="xtk tick" text-anchor="(middle|end)">([^<]+)<\/text>/g)].map(m => ({ x: m[3] === 'middle', v: +m[4].replace(/,/g, '').replace(/−/g, '-') }));
          const xv = tk.filter(t0 => t0.x).map(t0 => t0.v).sort((a, b) => a - b), yv = tk.filter(t0 => !t0.x).map(t0 => t0.v).sort((a, b) => a - b), dx = xv[1] - xv[0], dy = yv.length > 1 ? yv[1] - yv[0] : yv[0];
          if (Math.abs(dx - xs * want[0]) > 1e-9 || Math.abs(dy - ys * want[1]) > 1e-9) fail(13, 'set ' + s + ' ' + q + ': a help picture numbers every ' + dx / xs + 'th / ' + dy / ys + 'th line, the question every ' + want[0] + 'th / ' + want[1] + 'th');
          const dots = [...body.matchAll(/<circle class="xmark" data-x="([^"]+)" data-y="([^"]+)" cx="([-\d.]+)" cy="([-\d.]+)"/g)].map(m => ({ P: m[1] + ',' + m[2], cx: +m[3], cy: +m[4] }));
          const qd = [...fig.matchAll(/<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)"/g)].map(m => m[1] + ',' + m[2]); W.dots += dots.length;
          if (/marked point/.test(plain(h)) && qd.length && !qd.every(P => dots.some(d => d.P === P))) fail(13, 'set ' + s + ' ' + q + ': a help picture does not draw the marked points its words name');
          const labs = [...body.matchAll(/<rect class="xlabbg" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"[^>]*\/><text[^>]*class="([^"]*)"[^>]*>([^<]*)<\/text>/g)].map(m => ({ b: [+m[1], +m[2], +m[3], +m[4]], cls: m[5], t: m[6] }));
          if (/xside xs2/.test(body)) { W.steps++; if (!labs.some(l => /xf2/.test(l.cls)) || !labs.some(l => /xf1/.test(l.cls))) fail(13, 'set ' + s + ' ' + q + ': a help picture drops a step\'s label'); }
          labs.filter(l => /xf3/.test(l.cls)).forEach(l => { W.names++; const dist = d => Math.hypot(Math.max(l.b[0] - d.cx, 0, d.cx - l.b[0] - l.b[2]), Math.max(l.b[1] - d.cy, 0, d.cy - l.b[1] - l.b[3]));
            const own0 = dots.find(d => '(' + d.P.split(',').map(v => E.numStr(E.qv(v))).join(', ') + ')' === l.t);
            if (own0 && (dist(own0) > 12 || dots.some(d => d !== own0 && dist(d) < dist(own0) - 1))) fail(13, 'set ' + s + ' ' + q + ': the name ' + l.t + ' is ' + dist(own0).toFixed(1) + ' units from its dot'); }); } }); }); }); }
  say(12, W.dollar + ' "$" in a question that is not money, ' + W.count + ' counts without their noun, over every help, walkthrough and mistake text of ' + NW + ' sets');
  say(13, W.pics + ' help pictures of a question\'s grid numbered as the question, ' + W.dots + ' dots, ' + W.steps + ' steps with both labels, ' + W.names + ' names by their dots (' + N13 + ' sets)');
  say(18, W.spans + ' math spans in the help, each at most one division');
  say(26, W.h2 + ' Hint 2s, none repeating its Hint 1');
  say(27, W.q3pts + ' points Q3\'s help names, each on its grid');
  say(39, W.r39 + ' rates or equations in the help with a decimal past two places (' + NW + ' sets)');
  say(40, W.r40 + ' sums of money with one decimal place in a money question\'s help (' + NW + ' sets)'); }
/* 46: Q2's four graphs print two by two */
{ const css = require('fs').readFileSync(__dirname + '/fig.css', 'utf8'), pr = (css.match(/@media print\{[\s\S]*?\}\s*\}/) || [''])[0];
  if (!/\.qfig\.four\{grid-template-columns:repeat\(2,/.test(pr)) fail(46, 'fig.css prints Q2\'s four graphs other than two by two: ' + pr.slice(0, 200)); else say(46, 'fig.css prints Q2\'s four graphs two by two'); }
/* 47: the first generate(), CPU time over seven fresh processes (R1's time_node.cjs: set 4821) */
if (!SETS) { const { execFileSync } = require('child_process'), runs = [];
  const child = 'const t=()=>{const c=process.cpuUsage();return (c.user+c.system)/1000;};const U=require(' + JSON.stringify(__dirname + '/unit.js') + ');const a=t();U.generate(4821);process.stdout.write(String(t()-a));';
  for (let i = 0; i < 7; i++) runs.push(+execFileSync(process.execPath, ['-e', child]).toString());
  runs.sort((a, b) => a - b); const med = runs[3], worst = runs[6];
  if (med >= 60 || worst >= 100) fail(47, 'the first generate(): median ' + med.toFixed(1) + ' ms, worst ' + worst.toFixed(1) + ' (under 60 and 100)');
  say(47, 'the first generate(), seven fresh processes: ' + runs[0].toFixed(1) + '–' + worst.toFixed(1) + ' ms of CPU, median ' + med.toFixed(1) + ' (under 60, the worst under 100)'); }

console.log('rulings7_check: ' + N + ' sets (the readers ' + R + ')');
out.forEach(l => console.log(l));
if (nbad) { console.log(nbad + ' PROBLEMS (' + Object.keys(perR).map(r => 'ruling ' + r + ': ' + perR[r]).join(', ') + ')'); bad.forEach(b => console.log('  ' + b)); process.exit(1); }
console.log('rulings7_check: ALL THE UNIT 7 REVIEW\'S RULINGS HOLD');
