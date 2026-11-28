/* A7 Unit 10 practice: every generated question read back from its PRINTED WORDS and its DRAWN FIGURES, and worked again here
   with this file's own reader and its own exact arithmetic (nothing of the engine's solver is used).
     node u10_check.js [sets=3000] [dumped=1500]
   For every set: the test's shape (section titles and points read from build/u10/unit.py: 16 questions, 20 points) and each
   question's words against the paper's (THE PAPER'S SHAPE AND WORDS, below); every table, plane, slope triangle and small graph
   read back from its HTML and SVG (every line from its own m and b, its ends on the window's edge or on its stretch's end; every
   point where its numbers say, and its name the same numbers; every axis number where it says, none touching another; a story's
   axes named and counting by the paper's steps; a grid square 14 px or more); every key worked again from what is printed (a
   table's rate and start; two points' slope; a story graph's slope from its marked points; a slope triangle scaled; a story's
   start and rate; an equation's slope and y-intercept; which of four graphs is proportional) and typed back in several forms,
   right; every modelled mistake typed, wrong and named ("That is what you get if you"); boxes left empty or holding words are
   never a try; every worked line, Hint step, Why and reason read: every arithmetic claim in a sentence true ("(13 − 7) ÷ (3 − 1)
   = 6 ÷ 2 = 3", "2 times 100 is 200", "y ÷ x is 2 for (2, 4)"), no ×, no plural after 1, no word doubled, no token left; every
   Hint number step's answer is the arithmetic it asks and never stated in its own hint; every Hint choice one right option and
   a reason for each wrong one; Hint 1, Hint 2 (with its Why) and Hint 3 (ending in its check) for every part; ruling 43
   (shown.js: no lesson's, the review's or the paper's line, point pair, table, story, curve or slope triangle on the page); the
   glossary (every card's fields and lengths, its example's arithmetic, its lines and points never a question's on the page); the
   lines to graph (Q8, Q9(b): the part to the kit's contract, its key's points on grid intersections, its named wrong lines
   drawable on the grid, different from the key and each other, and each named in the unit's words). dump.json goes to verify.py,
   the sympy oracle. */
'use strict';
const E = require('./engine.js'), C = require('./coach.js'), U = require('./unit.js'), X = require('../kit/explain.js');
const fs = require('fs'), path = require('path');
const NSETS = +(process.argv[2] || 3000), NDUMP = Math.min(NSETS, +(process.argv[3] || 1500));
let nfail = 0; const fails = [];
const fail = (seed, where, what) => { nfail++; if (fails.length < 80) fails.push(seed + ' ' + where + ': ' + what); };
const counts = {}, cnt = (k, n) => { counts[k] = (counts[k] || 0) + (n == null ? 1 : n); };

/* ------------------------------------------------------------------ this file's own exact arithmetic */
const g = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const R = (n, d = 1n) => { n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error('/0'); if (d < 0n) { n = -n; d = -d; } const k = g(n, d) || 1n; return [n / k, d / k]; };
const ad = (a, b) => R(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), mu = (a, b) => R(a[0] * b[0], a[1] * b[1]), ng = a => R(-a[0], a[1]);
const dv = (a, b) => R(a[0] * b[1], a[1] * b[0]), sb = (a, b) => ad(a, ng(b)), eqr = (a, b) => a[0] === b[0] && a[1] === b[1], fl = a => Number(a[0]) / Number(a[1]);
const ZR = R(0), ONE = R(1), isI = a => a[1] === 1n, sgn = a => a[0] > 0n ? 1 : a[0] < 0n ? -1 : 0, ab = a => sgn(a) < 0 ? ng(a) : a;
const dec = s => { const m = /^(\d*)(?:\.(\d+))?$/.exec(s); if (!m || s === '' || s === '.') throw new Error('not a number: ' + s); const f = m[2] || ''; return R(BigInt((m[1] || '0') + f), 10n ** BigInt(f.length)); };
const sameR = (a, q) => !!q && a[0] === q.n && a[1] === q.d;
const rq = a => E.Q(a[0], a[1]);
const kt = a => E.kstr(rq(a));                                         /* what a student types for a number: -3, 2.5, 5/3 */
const terminates = a => { let d = a[1]; while (d % 2n === 0n) d /= 2n; while (d % 5n === 0n) d /= 5n; return d === 1n; };
const numR = s => { s = String(s).replace(/[−–]/g, '-').replace(/[$,\s]/g, ''); const neg = s[0] === '-'; if (neg) s = s.slice(1); let m;
  const v = (m = /^\(\((\d+)\)\/\((\d+)\)\)$/.exec(s)) ? R(m[1], m[2]) : (m = /^(\d+)\/(\d+)$/.exec(s)) ? R(m[1], m[2]) : dec(s); return neg ? ng(v) : v; };
/* a line y = m·x + b as [m, b]; through two points */
const thru = (P, Q2) => { const m = dv(sb(Q2[1], P[1]), sb(Q2[0], P[0])); return [m, sb(P[1], mu(m, P[0]))]; };
const at = (l, x) => ad(mu(l[0], x), l[1]);
const sameL = (a, b) => eqr(a[0], b[0]) && eqr(a[1], b[1]);

/* ------------------------------------------------------------------ reading what is printed */
function plainOf(h) {
  return String(h == null ? '' : h).replace(/<span class="xdef"[^>]*>[\s\S]*?<\/span>/g, '').replace(/<\/?i>/g, '')
    .replace(/<span class="fr"><span class="nu">([^<]*)<\/span><span class="de">([^<]*)<\/span><\/span>/g, '(($1)/($2))').replace(/<svg[\s\S]*?<\/svg>/g, ' ')
    .replace(/<[^>]+>/g, '').replace(/&nbsp;| /g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
}
const P1 = (m, c) => new Map([[m, c]]);
const padd = (A, B) => { const o = new Map(A); B.forEach((c, m) => { const v = o.has(m) ? ad(o.get(m), c) : c; if (v[0] === 0n) o.delete(m); else o.set(m, v); }); return o; };
const pmul = (A, B) => { let o = new Map(); A.forEach((a, ma) => B.forEach((b, mb) => { o = padd(o, P1((ma + mb).split('').sort().join(''), mu(a, b))); })); return o; };
const pneg = A => { const o = new Map(); A.forEach((c, m) => o.set(m, ng(c))); return o; };
const coef = (A, m) => A.get(m) || ZR;
/* a printed expression → polynomial: numbers (1,100 and 2.5 too), one-letter variables, + − · ÷ /, implicit products, parentheses */
function readPoly(s) {
  const t = s.replace(/[−–]/g, '-').replace(/·/g, '*').replace(/÷/g, '/').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/\s+/g, '');
  let i = 0; const peek = () => t[i];
  function expr() { let a = term(); for (;;) { if (peek() === '+') { i++; a = padd(a, term()); } else if (peek() === '-') { i++; a = padd(a, pneg(term())); } else return a; } }
  function term() { let a = unary(); for (;;) { const c = peek(); if (c === '*') { i++; a = pmul(a, unary()); } else if (c === '/') { i++; const b = unary(); if (b.size !== 1 || !b.has('')) throw new Error('/'); a = pmul(a, P1('', dv(ONE, b.get('')))); } else if (c && /[\d.(a-z]/.test(c)) a = pmul(a, atom()); else return a; } }
  function unary() { if (peek() === '-') { i++; return pneg(unary()); } if (peek() === '+') { i++; return unary(); } return atom(); }
  function atom() { const c = peek(); if (c === undefined) throw new Error('end');
    if (/[\d.]/.test(c)) { const m = /^\d*\.?\d+|^\d+/.exec(t.slice(i)); i += m[0].length; return P1('', dec(m[0])); }
    if (c === '(') { i++; const e = expr(); if (peek() !== ')') throw new Error(')'); i++; return e; }
    if (/[a-z]/.test(c)) { i++; return P1(c, ONE); }
    throw new Error('char ' + c); }
  const e = expr(); if (i !== t.length) throw new Error('left: ' + t.slice(i)); return e;
}
/* "c = 3.50w + 1.50" → {y: 'c', x: 'w', l: [m, b]} (one letter on the right, or none) */
function lineOf(txt) {
  const m = /^([A-Za-z])\s*=\s*(.+)$/.exec(String(txt).trim()); if (!m) throw new Error('not an equation: ' + txt);
  const p = readPoly(m[2]), ls = [...p.keys()].filter(k => k !== ''); if (ls.length > 1 || ls.some(k => k.length !== 1)) throw new Error('not a line: ' + txt);
  return { y: m[1], x: ls[0] || 'x', l: [coef(p, ls[0] || 'x'), coef(p, '')] };
}
function mathSpans(h) {                                                     /* the kit's math spans, whole (they may hold a fraction) */
  const out = [], s = String(h); let k = 0;
  while ((k = s.indexOf('<span class="m"', k)) >= 0) { let depth = 0, j = k; const re = /<span\b|<\/span>/g; re.lastIndex = k;
    let m; while ((m = re.exec(s))) { if (m[0] === '</span>') { depth--; if (!depth) { j = re.lastIndex; break; } } else depth++; }
    out.push(plainOf(s.slice(s.indexOf('>', k) + 1, j - 7))); k = j; }
  return out;
}
const pairsOf = t => [...String(t).replace(/−/g, '-').matchAll(/\((-?[\d.,]+), (-?[\d.,]+)\)/g)].map(m => [numR(m[1]), numR(m[2])]);
const fmt = a => { const q = rq(a); return E.numStr(q); };                 /* only to compare a printed name with its numbers */

/* ------------------------------------------------------------------ the words: every claim true, nothing broken */
function words(seed, w, h) {
  if (h == null || h === '') return;
  const t = plainOf(h); cnt('texts');
  if (/×/.test(t)) fail(seed, w, 'a × for multiplication: ' + t.slice(0, 140));
  if (/\[\[|\]\]|undefined|NaN|\bnull\b|Infinity|\[object/.test(t)) fail(seed, w, 'a broken word: ' + t.slice(0, 160));
  { const m = /\b([A-Za-z]{3,}) \1\b/.exec(t); if (m) fail(seed, w, 'a word doubled: "' + m[0] + '" in ' + t.slice(0, 120)); }
  { const m = /(?<![\d.,])1 (hours|minutes|days|weeks|months|years|centimeters|inches|feet|pounds|gallons|liters|quarts|miles|degrees|units|squares|sessions|visits|games)\b/.exec(t); if (m) fail(seed, w, 'a plural after 1: "' + m[0] + '"'); }
  if (/\b[Aa] (8|11|18)\b/.test(t)) fail(seed, w, '"a 8" for "an 8": ' + t.slice(0, 100));
  /* the unit's words (Review Rulings, "One way of saying each thing"): a table has pairs, not columns; "the coefficient of x", not
     "the number that multiplies x" or "the number with x"; "Go back to x = 0 at the rate of change", not "step back" */
  if (/\bcolumns?\b/i.test(t)) fail(seed, w, 'a table has pairs, not columns: ' + t.slice(0, 120));
  if (/\bnumbers? that multipl|\bthe number with [a-z]\b/i.test(t)) fail(seed, w, '"the coefficient of x", not "the number that multiplies x": ' + t.slice(0, 120));
  if (/\bstep(?:ped|s)? back\b/i.test(t)) fail(seed, w, '"go back to x = 0 at the rate of change", not "step back": ' + t.slice(0, 120));
  /* the review's rulings (28 Nov 2026). 12: a whole number of 1,000 or more carries its comma, and no sentence starts with a
     numeral; 5: no check that says "gives 9, not 9"; 10: a screen reader's text writes a negative with the minus sign, never a
     hyphen; 4: a fraction is spoken "x over 7", its numerator and denominator both said */
  { const tt = String(h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), m = /(?<![\d.,/])\d{4,}(?!\d)/.exec(tt); if (m) fail(seed, w, 'a number of 1,000 or more without its comma (ruling 12): "' + m[0] + '" in ' + tt.replace(/\s+/g, ' ').slice(0, 120)); }
  t.split(/(?<=[.!?])\s+/).forEach(sn => { if (/^\d/.test(sn) && /[.!?]$/.test(sn) && /[A-Za-z]{3,}/.test(sn)) fail(seed, w, 'a sentence starts with a numeral (ruling 12): ' + sn.slice(0, 100)); });
  { const m = /gives (−?\d[\d,]*(?:\.\d+)?(?:\/\d+)?), not \1(?![\d.,/])/.exec(t); if (m) fail(seed, w, 'a check that says "' + m[0] + '" (ruling 5)'); }
  /* 38: never an "=" between two equal writings; 39: "the cost with one" says one what; 34: a number subtracted is said so */
  for (const m of t.matchAll(/= ([^=]+?) = ([^=]+?)(?=$|[,;] |\.(?:\s|$)| so | and | which |, )/g)) { if (m[1].trim() === m[2].trim() && /\d/.test(m[1])) fail(seed, w, 'an "=" between two equal writings (ruling 38): "= ' + m[1].trim() + ' = ' + m[2].trim() + '"'); }
  if (/cost with one is/.test(t)) fail(seed, w, '"the cost with one" does not say one what (ruling 39): ' + t.slice(0, 100));
  if (/hold a number added: [^.]*\(x − /.test(t)) fail(seed, w, 'a number subtracted called "added" (ruling 34): ' + t.slice(0, 100));
  for (const a of String(h).matchAll(/aria-label="([^"]*)"/g)) { if (/(?<![\w])-\d/.test(a[1])) fail(seed, w, 'a screen reader\'s text with a hyphen for minus (ruling 10): ' + a[1].slice(0, 100)); }
  for (const z of String(h).matchAll(/<span class="m" role="img" aria-label="([^"]*)">([\s\S]*?)<\/span>(?=\s|[.,:;)!?]|$|<)/g)) { const nfr = (z[2].match(/class="fr"/g) || []).length; if (nfr && (z[1].match(/ over /g) || []).length < nfr) fail(seed, w, 'a fraction not spoken with "over" (ruling 4): ' + z[1]); }
  /* a chain of numeric expressions joined by =, with no letter touching it (a full stop ends a sentence, never a decimal point) */
  const s = t.replace(/−/g, '-').replace(/\.(?=\s|$)/g, ';');
  const re = /[\d.()+\-*/·÷,\s]*\d[\d.()+\-*/·÷,\s=]*/g; let m;
  while ((m = re.exec(s))) {
    const run = m[0].replace(/,(?!\d{3}(?!\d))/g, ' ').replace(/\s+,|,\s+/g, ' '); if (run.indexOf('=') < 0) continue;
    const before = s.slice(0, m.index).replace(/\s+$/, ''), after = s.slice(m.index + m[0].length);
    if (/(^|[^A-Za-z])[A-Za-z]$|[□’']$/.test(before) || /^[A-Za-z□](?![A-Za-z])/.test(after.replace(/^\s+/, ''))) continue;
    const segs = run.split('=').map(x => x.trim().replace(/^[(]+(?=[^)]*$)/, '').replace(/(?<=^[^(]*)[)]+$/, ''));
    if (segs.some(x => !x)) continue;
    let vals; try { vals = segs.map(x => { const p = readPoly(x); if (p.size > 1 || (p.size === 1 && !p.has(''))) throw 0; return coef(p, ''); }); } catch (e) { continue; }
    cnt('claims');
    if (!vals.every(v => eqr(v, vals[0]))) fail(seed, w, 'a claim is false: ' + run.trim() + '  «' + t.slice(0, 160) + '»');
  }
  /* claims in words: "A times B is C", "y ÷ x is V for (X, Y)", "from (a, b) to (c, d) y goes up e" */
  const s2 = t.replace(/−/g, '-'), N = '(-?\\d[\\d,]*(?:\\.\\d+)?(?:/\\d+)?)';
  for (const z of s2.matchAll(new RegExp('(?<![\\w.])' + N + ' times ' + N + ' is ' + N + '(?![\\d/])', 'g'))) { cnt('claims'); if (!eqr(mu(numR(z[1]), numR(z[2])), numR(z[3]))) fail(seed, w, 'a claim is false: ' + z[0]); }
  for (const z of s2.matchAll(new RegExp('y ÷ x is ' + N + ' for \\(' + N + ', ' + N + '\\)', 'g'))) { cnt('claims'); if (!eqr(dv(numR(z[3]), numR(z[2])), numR(z[1]))) fail(seed, w, 'a claim is false: ' + z[0]); }
  for (const z of s2.matchAll(new RegExp('from \\(' + N + ', ' + N + '\\) to \\(' + N + ', ' + N + '\\) y goes up ' + N, 'g'))) { cnt('claims'); if (!eqr(sb(numR(z[4]), numR(z[2])), numR(z[5]))) fail(seed, w, 'a claim is false: ' + z[0]); }
}
const named = r => /That is what you get if you/.test((r && r.what || []).join(' '));

/* ------------------------------------------------------------------ the test's shape and words, from its spec */
const SPEC = fs.readFileSync(path.join(__dirname, '..', '..', 'build', 'u10', 'unit.py'), 'utf8');
const SECTS = (() => { const i = SPEC.indexOf('def _sections('); return [...SPEC.slice(i).matchAll(/dict\(title="([^"]+)", benchmark="(MA\.8\.AR\.\d\.\d)", items=_ar\d\d\(\)\)/g)].map(m => ({ title: m[1], bm: m[2] })); })();
if (SECTS.length !== 5) { console.log('could not read the test\'s five section titles from unit.py'); process.exit(1); }
const TRACK = JSON.parse((/tracker=(\{[^}]*\})/.exec(SPEC) || [])[1] || '{}');
/* >>> THE PAPER'S SHAPE AND WORDS, BY HAND — update here when unit.py's practice paper changes. The section titles above are read
   from unit.py; `paper` is a phrase of unit.py's question (it must still be there — if the paper is reworded this check fails and
   says which, so this table is brought up to date), `page` the pattern the page's words must follow (its numbers its own). <<< */
const WANT = { items: '3,4,2,3,4', points: SECTS.map(s => TRACK[s.bm]).join(','), types: 'solo,multi,mc|solo,solo,parts,solo|solo,parts|parts,parts,mc|solo,solo,solo,solo',
  words: [
    [1, 'A table of a linear relationship is shown. What is y when x is 0? Is the relationship also proportional?', /^A table of a linear relationship is shown\. What is y when x is 0\? Is the relationship also proportional\?$/],
    [2, 'Each equation or description shows a linear relationship between x and y. Select all that are also proportional.', /^Each equation or description shows a linear relationship between x and y\. Select all that are also proportional\.$/],
    [3, 'Which graph shows a proportional relationship?', /^Which graph shows a proportional relationship\?$/],
    [4, 'Find its slope.', /^A line passes through \(-?\d+, -?\d+\) and \(-?\d+, -?\d+\)\. Find its slope\.$/],
    [5, 'A table of a linear relationship is shown. Find the slope.', /^A table of a linear relationship is shown\. Find the slope\.$/],
    [6, 'versus the time, in minutes.', /^.+\. The graph shows .+, in [a-z]+, versus the time, in (?:minutes|hours|days|weeks|seconds)\.$/],
    [7, 'The graph shows a line with one slope triangle drawn on it. A larger slope triangle on the same line has a horizontal side of', /^The graph shows a line with one slope triangle drawn on it\. A larger slope triangle on the same line has a (?:horizontal side of \d+\. How long is its vertical side|vertical side of \d+\. How long is its horizontal side)\?$/],
    [8, 'on the grid.', /^A line has the equation y = .+\.$/],
    [9, 'every hour.', /^[A-Z][^.]* [\d,]+ [a-z]+[^.]*\. [A-Z][^.]* [\d.]+ [a-z]+[^.]* every (?:hour|minute|week)\.$/],
    [10, 'Match each number in the equation with its meaning.', /^The equation c = .+ gives the cost c, in dollars, of .+\. Match each number in the equation with its meaning\.$/],
    [11, 'The table shows its height, in feet, in the years after it was planted.', /^.+ at a constant (?:rate|speed)\. The table shows .+\.$/],
    [12, 'What does the slope, 1.8, mean?', /^The equation [A-Za-z] = .+ gives .+\. What does the slope, -?[\d.]+, mean\?$/],
    [13, 'The graph of a line is shown. Write the equation of the line in slope-intercept form.', /^The graph of a line is shown\. Write the equation of the line in slope-intercept form\.$/],
    [14, 'A table of a linear relationship is shown. Write its equation in slope-intercept form.', /^A table of a linear relationship is shown\. Write its equation in slope-intercept form\.$/],
    [15, 'Write the equation of the line in slope-intercept form.', /^A line passes through the points \(-?\d+, -?\d+\) and \(-?\d+, -?\d+\)\. Write the equation of the line in slope-intercept form\.$/],
    [16, 'Write an equation for the amount a, in dollars,', /^.+\. Write an equation for (?:the|her|its) [a-z ]+ [a-z], in [a-z]+, .+ [a-z] [a-z]+\.$/]],
  parts: [[8, '', 'on the grid.', /^Graph the line on the grid\.$/], [6, 'a', 'Find the slope of the line.', /^Find the slope of the line\.$/], [6, 'b', 'What does the slope tell you?', /^What does the slope tell you\?$/],
    [9, 'a', 'Complete the table.', /^Complete the table\.$/], [9, 'b', 'versus the time, in hours, on the grid.', /^Graph .+, in [a-z]+, versus the time, in (?:hours|minutes|weeks), on the grid\.$/],
    [11, 'a', 'Find the slope, in feet per year.', /^Find the slope, in [A-Za-z ]+ per [a-z]+\.$/], [11, 'b', 'How tall was the tree when it was planted?', /^(?:How|What) .+\?$/]] };
{ const gone = WANT.words.map(x => x[1]).concat(WANT.parts.map(x => x[2])).filter(ph => SPEC.indexOf(ph) < 0);
  if (gone.length) { console.log('unit.py\'s practice paper no longer says: ' + gone.map(z => '"' + z + '"').join(', ') + ' — update THE PAPER\'S SHAPE AND WORDS in u10_check.js'); process.exit(1); } }
const wordsOk = (seed, w, h, re) => { const t = plainOf(h).replace(/−/g, '-'); if (!re.test(t)) fail(seed, w, 'not the paper\'s words (' + re + '): ' + t.slice(0, 170)); };

/* ------------------------------------------------------------------ ruling 43 and the glossary's own numbers */
const SH = require('./shown.js'), SHS = {}; ['lines', 'pts', 'tables', 'curves', 'tris', 'drawn', 'marked'].forEach(k => { SHS[k] = new Set(SH[k] || []); });
const lk = l => kt(l[0]) + ',' + kt(l[1]);
const pk = (P, Q2) => [kt(P[0]) + ',' + kt(P[1]), kt(Q2[0]) + ',' + kt(Q2[1])].sort().join(';');
const tk = (xs, ys) => xs.map((x, i) => kt(x) + ':' + kt(ys[i])).sort().join('|');
const story43 = nums => (SH.stories || []).some(set => { const pool = set.slice(); return nums.map(kt).every(n => { const i = pool.indexOf(n); if (i < 0) return false; pool.splice(i, 1); return true; }); });
/* the glossary's examples, read from the cards' own words (help.js): every line and every two points they name */
const GLOSS = X.gloss({}), GLINES = new Set(), GPTS = new Set();
Object.keys(GLOSS).forEach(id => { const c = GLOSS[id]; [c.ex, c.watch, c.more].forEach(h => { if (!h) return;
  mathSpans(h).forEach(t => { try { const L = lineOf(t); GLINES.add(lk(L.l)); } catch (e) { } });
  const P = pairsOf(plainOf(h)); for (let i = 0; i + 1 < P.length; i++) if (!eqr(P[i][0], P[i + 1][0])) { GPTS.add(pk(P[i], P[i + 1])); GLINES.add(lk(thru(P[i], P[i + 1]))); } }); });
/* the slope triangle a card names ("a triangle with a run of 5 has a rise of 3"): rise,run */
const GTRIS = new Set(); Object.keys(GLOSS).forEach(id => { const t = plainOf(GLOSS[id].ex || ''); for (const z of t.matchAll(/a run of (\d+) has a rise of (\d+)/g)) GTRIS.add(z[2] + ',' + z[1]); });
/* the cards' own lines (held to their own numbers below), then the help's own example pictures (help.js: y = (1/2)x + 3 to graph;
   the steps of y = 2x + 5; y = 4x and y = 4x + 1 beside Q2), which no question may ask either */
const GCARD = new Set(GLINES);
[[R(1, 2), R(3)], [R(2), R(5)], [R(4), ZR], [R(4), ONE]].forEach(l => GLINES.add(lk(l)));
function held43(seed, w, o) { cnt('r43');
  (o.lines || []).forEach(l => { if (SHS.lines.has(lk(l))) fail(seed, w, 'ruling 43: a lesson, the review or the paper shows the line y = ' + fmt(l[0]) + 'x + ' + fmt(l[1]));
    if (GLINES.has(lk(l))) fail(seed, w, 'the glossary\'s own example line is a question here: y = ' + fmt(l[0]) + 'x + ' + fmt(l[1])); });
  (o.drawn || []).forEach(l => { if (SHS.drawn.has(lk(l))) fail(seed, w, 'ruling 43: a lesson\'s plane draws this line'); });
  (o.pts || []).forEach(([P, Q2]) => { if (SHS.pts.has(pk(P, Q2))) fail(seed, w, 'ruling 43: a lesson, the review or the paper shows these two points'); if (GPTS.has(pk(P, Q2))) fail(seed, w, 'the glossary\'s own example points are a question here'); });
  (o.marked || []).forEach(([P, Q2]) => { if (SHS.marked.has(pk(P, Q2))) fail(seed, w, 'ruling 43: a lesson\'s plane marks these two points'); });
  if (o.table && SHS.tables.has(tk(o.table[0], o.table[1]))) fail(seed, w, 'ruling 43: a lesson, the review or the paper shows this table');
  (o.story || []).forEach(nums => { if (story43(nums)) fail(seed, w, 'ruling 43: a lesson, the review or the paper tells this story: ' + nums.map(kt)); });
  (o.curves || []).forEach(a => { if (SHS.curves.has(kt(a))) fail(seed, w, 'ruling 43: a lesson shows this curve'); });
  if (o.tri && SHS.tris.has(o.tri)) fail(seed, w, 'ruling 43: a lesson shows this slope triangle, ' + o.tri);
  if (o.tri && GTRIS.has(o.tri)) fail(seed, w, 'the glossary\'s own slope triangle is a question here, ' + o.tri); }

/* ------------------------------------------------------------------ the figures, read back from their HTML and SVG */
function readTable(html) {
  const t = /<table class="vt">([\s\S]*?)<\/table>/.exec(html || ''); if (!t) return null; cnt('tables');
  return [...t[1].matchAll(/<tr><th scope="row">([\s\S]*?)<\/th>([\s\S]*?)<\/tr>/g)].map(r => ({ name: plainOf(r[1]),
    vals: [...r[2].matchAll(/<td(?: class="([^"]*)")?>([\s\S]*?)<\/td>/g)].map(c => c[1] === 'tblank' ? null : numR(plainOf(c[2]))) }));
}
const tbw = (s, fs) => String(s).length * fs * 0.6 + 4;
const meets = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
function segHits(sg, bx) { for (let i = 0; i <= 60; i++) { const t = i / 60, x = sg[0] + (sg[2] - sg[0]) * t, y = sg[1] + (sg[3] - sg[1]) * t; if (x > bx[0] && x < bx[0] + bx[2] && y > bx[1] && y < bx[1] + bx[3]) return true; } return false; }
function readPlane(seed, w, html, o) {
  o = o || {};
  const sv = /<svg class="fig plane" viewBox="([^"]+)"[^>]*aria-label="([^"]*)" data-win="([^"]+)" data-px="([^"]+)">([\s\S]*?)<\/svg>/.exec(html || '');
  if (!sv) { fail(seed, w, 'no plane'); return null; }
  cnt('planes');
  const [x0, x1, y0, y1, ys] = sv[3].split(' ').map(Number), k = +sv[4], body = sv[5], vbN = sv[1].split(' ').map(Number);
  if (/ class="pt[" ]/.test(body)) fail(seed, w, 'a figure uses the kit\'s class "pt" (its "1 pt" label, counted on every printed test)');
  const toX = px => x0 + px / k, toY = py => y1 - py / k * ys, PX = x => (x - x0) * k, PY = y => (y1 - y) / ys * k;
  if (k < 14) fail(seed, w, 'a grid square is ' + k.toFixed(1) + ' units: too small to read on a phone');
  if (!(x0 <= 0 && 0 <= x1 && y0 <= 0 && 0 <= y1)) fail(seed, w, 'the window leaves out the origin');
  if (!sv[2] || sv[2].length < 30) fail(seed, w, 'the plane has no sentence for a screen reader');
  const lines = [...body.matchAll(/<line class="ln1" data-line="(\d+)" data-m="([^"]+)" data-b="([^"]+)" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"\/>/g)]
    .map(m => ({ l: [numR(m[2]), numR(m[3])], seg: [+m[4], +m[5], +m[6], +m[7]] }));
  lines.forEach(L => { cnt('plines');
    [[L.seg[0], L.seg[1]], [L.seg[2], L.seg[3]]].forEach(([px, py]) => { const Xv = toX(px), Yv = toY(py), yl = fl(L.l[0]) * Xv + fl(L.l[1]);
      if (Math.abs(yl - Yv) > (Math.abs(fl(L.l[0])) + 1) * 0.06 / k * ys + 1e-6) fail(seed, w, 'a line is not drawn on its own equation at (' + Xv.toFixed(2) + ', ' + Yv.toFixed(2) + ')');
      if (Xv < x0 - 0.01 || Xv > x1 + 0.01 || Yv < y0 - 0.01 * ys || Yv > y1 + 0.01 * ys) fail(seed, w, 'a line leaves the window');
      const edge = Math.abs(Xv - x0) < 0.01 || Math.abs(Xv - x1) < 0.01 || Math.abs(Yv - y0) < 0.01 * ys || Math.abs(Yv - y1) < 0.01 * ys || (o.to != null && Math.abs(Xv - o.to) < 0.01);
      if (!edge) fail(seed, w, 'a line stops inside the window'); });
    if (Math.hypot((L.seg[2] - L.seg[0]) / k, (L.seg[3] - L.seg[1]) / k) < 1.9) fail(seed, w, 'a line shows too little of itself'); });
  const pts = [...body.matchAll(/<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)" cx="([-\d.]+)" cy="([-\d.]+)"/g)].map(m => ({ P: [numR(m[1]), numR(m[2])], px: +m[3], py: +m[4] }));
  pts.forEach(z => { cnt('points'); if (Math.abs(PX(fl(z.P[0])) - z.px) > 0.06 || Math.abs(PY(fl(z.P[1])) - z.py) > 0.06) fail(seed, w, 'a point is not drawn where its numbers say'); });
  const labs = [...body.matchAll(/<rect class="lbg" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)" rx="3"\/><text class="plab" data-for="([^"]+)"[^>]*>([^<]*)<\/text>/g)]
    .map(m => ({ box: [+m[1], +m[2], +m[3], +m[4]], P: m[5].split(',').map(numR), text: m[6] }));
  labs.forEach(lb => { if (lb.text !== '(' + fmt(lb.P[0]) + ', ' + fmt(lb.P[1]) + ')') fail(seed, w, 'a point\'s name "' + lb.text + '" is not its numbers');
    if (lines.some(L => segHits(L.seg, lb.box))) fail(seed, w, 'a point\'s name sits on a line: ' + lb.text); });
  if (!o.bare && labs.length !== pts.length) fail(seed, w, pts.length + ' points but ' + labs.length + ' names');
  /* the axes' numbers: each where it says, x every 1 or 2 grid lines, y counting by the axis's step (or two steps), none touching */
  const ticks = [...body.matchAll(/<text class="tick( yt)?" x="([-\d.]+)" y="([-\d.]+)">([^<]+)<\/text>/g)].map(m => ({ y: !!m[1], px: +m[2], py: +m[3], v: Number(m[4].replace(/−/g, '-').replace(/,/g, '')), t: m[4] }));
  ticks.forEach(T => { const val = T.y ? toY(T.py) : toX(T.px); if (Math.abs(val - T.v) > 0.06 / k * (T.y ? ys : 1) + 1e-9) fail(seed, w, 'an axis number ' + T.t + ' sits at ' + val.toFixed(3)); });
  const xt = ticks.filter(T => !T.y).map(T => T.v).sort((a, b) => a - b), yt = ticks.filter(T => T.y).map(T => T.v).sort((a, b) => a - b);
  if (xt.length < 3 || yt.length < 3) fail(seed, w, 'too few axis numbers');
  if (xt.some((v, i) => i && v - xt[i - 1] > 2)) fail(seed, w, 'the x-axis numbers skip more than 2');
  if (yt.some((v, i) => i && Math.abs(v - yt[i - 1] - ys) > 1e-9 && Math.abs(v - yt[i - 1] - 2 * ys) > 1e-9)) fail(seed, w, 'the y-axis numbers do not count by ' + ys);
  const tb = ticks.map(T => T.y ? [T.px - tbw(T.t, 15), T.py - 8.5, tbw(T.t, 15), 17] : [T.px - tbw(T.t, 15) / 2, T.py - 8.5, tbw(T.t, 15), 17]);   /* the numbers at 15 (ruling 36) */
  tb.forEach((a, i) => tb.forEach((b, j) => { if (j > i && meets(a, b)) fail(seed, w, 'two axis numbers touch: ' + ticks[i].t + ' and ' + ticks[j].t); }));
  const names = [...body.matchAll(/<text class="axn( axs)?" x="([-\d.]+)" y="([-\d.]+)"( text-anchor="start")?>([^<]+)<\/text>/g)].map(m => ({ x: +m[2], y: +m[3], t: m[5], start: !!m[1] }));
  /* every axis name inside the drawing, measured with the anchor its CSS gives it (fig.css: .axn is centered, .axn.axs starts at x) */
  names.forEach(nm => { const wv = tbw(nm.t, 17), x0 = nm.start ? nm.x : nm.x - wv / 2, vbx = vbN[0], vbw = vbN[2]; cnt('axisNames');
    if (x0 < vbx - 0.5 || x0 + wv > vbx + vbw + 0.5) fail(seed, w, 'the axis name "' + nm.t + '" runs past the drawing\'s edge'); });
  if (/text-anchor="start">/.test(body.replace(/<text class="axn axs"[^>]*>/g, '')) && /<text class="axn"[^>]*text-anchor/.test(body)) fail(seed, w, 'an axis name anchored by its attribute alone: the CSS centers .axn');
  /* the review's ruling 45: no figure label on an axis number — a point's name, a triangle's side, an axis name — each read as the
     ink of its glyphs (0.72 of its size tall, its width from 0.6 of its size a character), the numbers at 15, the labels at 17 */
  { const ink = (x, y, t, fs, anchor) => { const wv = String(t).length * fs * 0.6; return [anchor === 'start' ? x : anchor === 'end' ? x - wv : x - wv / 2, y - 0.36 * fs, wv, 0.72 * fs]; };
    const nums = ticks.map(T => ink(T.px, T.py, T.t, 15, T.y ? 'end' : 'middle'));
    const lab = [...body.matchAll(/<text class="trin" data-side="(\w+)" data-v="[^"]+" x="([-\d.]+)" y="([-\d.]+)"( text-anchor="start")?>([^<]+)<\/text>/g)]
      .map(m => ({ t: m[5], box: ink(+m[2], +m[3], m[5], 17, m[4] ? 'start' : 'middle') }))
      .concat(labs.map(lb => ({ t: lb.text, box: ink(lb.box[0] + 2, lb.box[1] + lb.box[3] / 2, lb.text, 17, 'start') })), names.map(nm => ({ t: nm.t, box: ink(nm.x, nm.y, nm.t, 17, nm.start ? 'start' : 'middle') })));
    lab.forEach(L => { cnt('figLabels'); nums.forEach((B, i) => { if (meets(L.box, B)) fail(seed, w, 'the label "' + L.t + '" sits on the axis number ' + ticks[i].t + ' (ruling 45)'); }); }); }
  /* the review's ruling 48: each point's name is nearest its own dot (the distance from the dot to the name's box) */
  labs.forEach(lb => { const d = z => Math.hypot(Math.max(lb.box[0] - z.px, 0, z.px - lb.box[0] - lb.box[2]), Math.max(lb.box[1] - z.py, 0, z.py - lb.box[1] - lb.box[3]));
    const near = pts.slice().sort((a, b) => d(a) - d(b))[0]; cnt('namesPaired');
    if (near && !(eqr(near.P[0], lb.P[0]) && eqr(near.P[1], lb.P[1]))) fail(seed, w, 'the name "' + lb.text + '" is nearer the dot at (' + fmt(near.P[0]) + ', ' + fmt(near.P[1]) + ') than its own (ruling 48)'); });
  const tri = /<path class="tri" d="M([-\d.]+) ([-\d.]+)H([-\d.]+)V([-\d.]+)"\/>/.exec(body);
  let T3 = null;
  if (tri) { const side = s => { const m = new RegExp('<text class="trin" data-side="' + s + '" data-v="([^"]+)"[^>]*>([^<]+)</text>').exec(body); return m ? { v: Number(m[1]), t: m[2] } : null; };
    T3 = { p: [toX(+tri[1]), toY(+tri[2])], q: [toX(+tri[3]), toY(+tri[4])], run: (+tri[3] - +tri[1]) / k, rise: (+tri[2] - +tri[4]) / k * ys, nrun: side('run'), nrise: side('rise') };
    if (!T3.nrun || !T3.nrise) fail(seed, w, 'a slope triangle\'s sides are not numbered');
    else { if (Math.abs(T3.run - T3.nrun.v) > 0.01 || String(T3.nrun.v) !== T3.nrun.t) fail(seed, w, 'the triangle\'s run is drawn ' + T3.run.toFixed(2) + ' but numbered ' + T3.nrun.t);
      if (Math.abs(T3.rise - T3.nrise.v) > 0.01 || String(T3.nrise.v) !== T3.nrise.t) fail(seed, w, 'the triangle\'s rise is drawn ' + T3.rise.toFixed(2) + ' but numbered ' + T3.nrise.t); }
    /* a run on the x-axis: its number above it, inside the triangle, clear of the slanted side (ruling 45) */
    { const m = /<text class="trin" data-side="run" data-v="[^"]+" x="([-\d.]+)" y="([-\d.]+)">/.exec(body), y0px = +tri[2];
      if (m && Math.abs(toY(y0px) - y0) < 1e-6) { const bx = [+m[1] - 12, +m[2] - 9, 24, 18], hyp = [+tri[1], +tri[2], +tri[3], +tri[4]]; cnt('runsOnAxis');
        if (bx[1] + bx[3] > y0px || bx[0] < +tri[1] || bx[0] + bx[2] > +tri[3] || segHits(hyp, bx)) fail(seed, w, 'the run on the x-axis is not numbered inside its triangle (ruling 45)'); } }
    cnt('triangles'); }
  return { win: { x0, x1, y0, y1, ys }, k, lines, pts, labs, ticks, names, tri: T3, alt: sv[2], vb: sv[1].split(' ').map(Number) };
}
/* Q3: four small graphs, each read back: a line from its m and b, a curve point by point, the dots where their numbers say, and the
   words a screen reader hears naming the same numbers */
function readFour(seed, w, html) {
  const figs = [...String(html).matchAll(/<figure class="g4"><figcaption>Graph ([A-D])<\/figcaption><svg class="fig small" viewBox="[^"]*" aria-hidden="true" focusable="false" data-g="([A-D])" data-win="([^"]+)" data-px="([^"]+)">([\s\S]*?)<\/svg><span class="vh">([^<]*)<\/span><\/figure>/g)];
  if (figs.length !== 4) { fail(seed, w, figs.length + ' small graphs, not four'); return null; }
  return figs.map((f, i) => { cnt('graphs');
    if (f[1] !== 'ABCD'[i] || f[2] !== f[1]) fail(seed, w, 'the graphs are not labeled A to D in order');
    const [x0, nx, y0, ny] = f[3].split(' ').map(Number), k = +f[4], body = f[5], said = f[6], PX = x => x * k, PY = y => (ny - y) * k;
    const g = { win: f[3], said };
    const ln = /<line class="ln1" data-m="([^"]+)" data-b="([^"]+)" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"\/>/.exec(body);
    const cv = /<polyline class="ln1 crv" data-a="([^"]+)" points="([^"]+)"\/>/.exec(body);
    if (/ class="pt[" ]/.test(body)) fail(seed, w, 'a small graph uses the kit\'s class "pt" (its "1 pt" label)');
    const dots = [...body.matchAll(/<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)" cx="([-\d.]+)" cy="([-\d.]+)"/g)].map(m => ({ P: [numR(m[1]), numR(m[2])], px: +m[3], py: +m[4] }));
    if ((ln ? 1 : 0) + (cv ? 1 : 0) + (dots.length ? 1 : 0) !== 1) { fail(seed, w, 'graph ' + f[1] + ' is not one line, one curve or dots'); return g; }
    if (ln) { g.kind = 'line'; g.l = [numR(ln[1]), numR(ln[2])];
      [[+ln[3], +ln[4]], [+ln[5], +ln[6]]].forEach(([px, py]) => { const Xv = px / k, Yv = ny - py / k;
        if (Math.abs(fl(g.l[0]) * Xv + fl(g.l[1]) - Yv) > (Math.abs(fl(g.l[0])) + 1) * 0.06 / k + 1e-6) fail(seed, w, 'graph ' + f[1] + '\'s line is not drawn on its equation');
        if (!(Math.abs(Xv) < 0.01 || Math.abs(Xv - nx) < 0.01 || Math.abs(Yv) < 0.01 || Math.abs(Yv - ny) < 0.01)) fail(seed, w, 'graph ' + f[1] + '\'s line stops inside its window'); });
      const sp = pairsOf(said); if (!/^A straight line through /.test(said) || sp.length < 2 || sp.some(P => !eqr(at(g.l, P[0]), P[1]))) fail(seed, w, 'graph ' + f[1] + '\'s words do not name two points of its line: ' + said); }
    else if (cv) { g.kind = 'curve'; g.a = numR(cv[1]); const pp = cv[2].trim().split(' ').map(Number);
      for (let j = 0; j < pp.length; j += 2) { const Xv = pp[j] / k, Yv = ny - pp[j + 1] / k; if (Math.abs(fl(g.a) * Xv * Xv - Yv) > 0.08) { fail(seed, w, 'graph ' + f[1] + '\'s curve is not drawn on y = ' + fmt(g.a) + 'x²'); break; } }
      if (Math.abs(pp[0]) > 0.06 || Math.abs(pp[1] - ny * k) > 0.06) fail(seed, w, 'graph ' + f[1] + '\'s curve does not start at the origin');
      const sp = pairsOf(said); if (!/^A curve through \(0, 0\)/.test(said) || sp.some(P => !eqr(mu(g.a, mu(P[0], P[0])), P[1]))) fail(seed, w, 'graph ' + f[1] + '\'s words do not name points of its curve: ' + said); }
    else { g.kind = 'dots'; g.pts = dots.map(z => z.P);
      dots.forEach(z => { if (Math.abs(PX(fl(z.P[0])) - z.px) > 0.06 || Math.abs(PY(fl(z.P[1])) - z.py) > 0.06) fail(seed, w, 'graph ' + f[1] + '\'s dot is not where its numbers say'); });
      const sp = pairsOf(said); if (!/^The points /.test(said) || sp.length !== g.pts.length || sp.some((P, j) => !eqr(P[0], g.pts[j][0]) || !eqr(P[1], g.pts[j][1]))) fail(seed, w, 'graph ' + f[1] + '\'s words do not name its dots: ' + said); }
    return g; });
}

/* ------------------------------------------------------------------ a typed part's key typed back; its mistakes typed */
const T = (p, t, ctx) => U.judge.text(p, t, ctx || { prevOk: true });
/* ruling 23: pastes of 50,001 characters, each read at once (the 60-character cap before any pattern runs). On the page as it
   was, 50,001 full stops in the Proportional? box took a second and more: "[.!]+$" ran before the cap */
/* a reader's time is the least of three tries: a garbage collection can stop any one call for a tenth of a second, a reader that
   is slow is slow every time (the page as it was: 1.0–1.4 s on each try) */
const leastMs = f => { let best = Infinity; for (let k = 0; k < 3 && best > 100; k++) { const t0 = Date.now(); f(); best = Math.min(best, Date.now() - t0); } return best; };
const PASTES = ['.'.repeat(50001) + 'x', 'yes' + '!'.repeat(49998) + '?', 'y'.repeat(50001), ' '.repeat(50000) + 'x', '1,'.repeat(25000) + '1', '('.repeat(50001), '-'.repeat(50000) + '1', '1 '.repeat(25000) + '1'];
function pastes(seed, w, p) { const nb = (U.view.boxes(p) || [null]).length;
  PASTES.forEach(t => { for (let k = 0; k < nb; k++) { const a = nb === 1 ? t : Array.from({ length: nb }, (_, j) => j === k ? t : U.keyText(p)[j]); let r; const ms = leastMs(() => { r = T(p, a); }); cnt('pastes');
      if (ms > 100) fail(seed, w, 'a 50,001-character paste (' + JSON.stringify(t.slice(0, 4)) + '…) took ' + ms + ' ms (ruling 23)');
      if (r.v === 'right' || r.v === 'wrong') fail(seed, w, 'a 50,001-character paste is ' + r.v + ' (ruling 23: it is not read)'); } });
  /* a Hint step reads by the boxes' path (ruling 24), and as fast */
  PASTES.forEach(t => { const ms = leastMs(() => U.readNum(t)); if (ms > 100) fail(seed, w, 'a step took ' + ms + ' ms over a 50,001-character paste (ruling 23)'); }); }
function right(seed, w, p, t) { const r = T(p, t); cnt('keys'); (r.what || []).forEach(z => words(seed, w, z)); if (r.v !== 'right') fail(seed, w, 'the key typed ' + JSON.stringify(t) + ' is ' + r.v + ': ' + plainOf((r.what || []).join(' '))); }
function wrongNamed(seed, w, p, t, mustName) { const r = T(p, t); cnt('mistakes'); (r.what || []).forEach(z => words(seed, w + ' ' + JSON.stringify(t), z));
  if (r.v !== 'wrong') fail(seed, w, 'a mistake typed ' + JSON.stringify(t) + ' is ' + r.v);
  else if (mustName && !named(r)) fail(seed, w, 'the mistake ' + JSON.stringify(t) + ' is not named: ' + plainOf((r.what || []).join(' ')));
  return r; }
function notATry(seed, w, p, t) { const r = T(p, t); cnt('unread'); if (r.v === 'right' || r.v === 'wrong') fail(seed, w, JSON.stringify(t) + ' is ' + r.v + ' (it must be unread, not a try)'); (r.what || []).forEach(z => words(seed, w, z)); }
const minus = s => String(s).replace(/^-/, '−');
const dec2 = a => (Math.round(fl(a) * 100) / 100).toFixed(2);              /* a never-ending number, rounded as a student would */
function numForms(a) { const out = [kt(a), minus(kt(a)), ' ' + kt(a) + ' '];
  if (isI(a)) out.push(kt(a) + '.0'); else if (terminates(a)) out.push((a[0] < 0n ? '-' : '') + ab(a)[0] + '/' + a[1]); else out.push((a[0] < 0n ? '-' : '') + '(' + ab(a)[0] + '/' + a[1] + ')');
  return out; }
/* the review's rulings: 1, a key of 1,000 or more typed with its commas; 3, a fraction greater than 1 typed as a mixed number,
   2 1/3 (after a minus, −2 1/3); 16, a leading "+", right with no words under it */
const commaT = t => String(t).replace(/(^|[^\d.])(\d{4,})/g, (m0, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
const mixedT = a => { const A = ab(a); if (A[1] === 1n || A[0] < A[1]) return null; return (a[0] < 0n ? '-' : '') + (A[0] / A[1]) + ' ' + (A[0] % A[1]) + '/' + A[1]; };
function rightBare(seed, w, p, t, why) { const r = T(p, t); cnt('keys'); if (r.v !== 'right' || (r.what || []).length) fail(seed, w, why + ': ' + JSON.stringify(t) + ' is ' + r.v + (r.what && r.what.length ? ', with "' + plainOf(r.what.join(' ')) + '"' : '')); }
function typeNum(seed, w, p, want) {
  if (!sameR(want, p.ans)) fail(seed, w, 'the key is ' + E.numStr(p.ans) + ', the question gives ' + fmt(want));
  if (U.keyText(p) !== kt(want)) fail(seed, w, 'the key\'s text is ' + U.keyText(p));
  numForms(want).forEach(t => right(seed, w, p, t));
  if (fl(ab(want)) >= 1000) right(seed, w, p, commaT(kt(want)));
  { const mx = mixedT(want); if (mx) { right(seed, w, p, mx); cnt('mixed'); } }
  /* ruling 3 the other way: a whole number before a proper fraction is added to it, never multiplied ("1 2/3" is not 2/3) */
  if (!isI(want) && ab(want)[0] < ab(want)[1]) { const t = (sgn(want) < 0 ? '-' : '') + '1 ' + ab(want)[0] + '/' + ab(want)[1], r = T(p, t); cnt('mixedNot');
    if (r.v === 'right') fail(seed, w, JSON.stringify(t) + ' is right for ' + kt(want) + ': a mixed number read as a product (ruling 3)'); }
  if (seed <= 40) pastes(seed, w, p);
  if (sgn(want) >= 0) rightBare(seed, w, p, '+' + kt(want), 'a leading "+" (ruling 16)');
  if (!isI(want)) { const A = ab(want), t2 = (want[0] < 0n ? '-' : '') + (2n * A[0]) + '/' + (2n * A[1]), r2 = T(p, t2); cnt('keys');
    if (r2.v !== 'right' || !/^In lowest terms, /.test(plainOf((r2.what || []).join(' ')))) fail(seed, w, 'a right fraction not in lowest terms, ' + t2 + ', is ' + r2.v + ' without "In lowest terms" (ruling 15)'); }
  if (p.unitAfter) right(seed, w, p, kt(want) + ' ' + p.unitAfter);
  if (p.fam === 'storyStart') right(seed, w, p, '(0, ' + kt(want) + ')');
  const mods = C.F[p.fam].models(p);
  mods.forEach(m => { if (E.qeq(m.v, p.ans)) fail(seed, w, 'a named mistake gives the answer'); wrongNamed(seed, w, p, E.places(m.v) >= 0 ? E.kstr(m.v) : dec2([m.v.n, m.v.d]), true); });
  if (!terminates(want)) { const r = wrongNamed(seed, w, p, dec2(want), false); if (!/rounded/.test(plainOf((r.what || []).join(' ')))) fail(seed, w, 'a rounded answer is not said to be rounded'); }
  if (want[0] !== 0n) wrongNamed(seed, w, p, kt(ng(want)), false);
  wrongNamed(seed, w, p, kt(ad(want, ONE)), false);
  ['', '   '].forEach(t => { if (T(p, t).v !== 'blank') fail(seed, w, 'an empty box is not blank'); });
  ['seven', '3 4', '2/0', 'x > 3'].forEach(t => notATry(seed, w, p, t));
}

/* ------------------------------------------------------------------ the help: Hints 1–3, the walkthrough */
/* a label's width as Chromium draws it: Lexend's advance widths (thousandths of an em, read from the kit's vendor/fonts with
   fontTools on 27 Nov 2026, this file's own copy), Regular for the weights to 500 (.xtk, .xsm, .xmut) and Bold for 600 (.xt) */
const LEXC = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~−·÷';
const LEXR = [280,236,412,678,624,839,739,205,366,366,387,591,267,394,228,557,607,500,548,529,620,568,557,542,579,551,228,262,524,566,524,511,965,700,681,679,748,614,602,766,761,478,642,732,599,864,793,782,634,782,695,624,576,740,715,996,685,660,659,403,557,403,579,690,500,633,630,535,634,586,393,649,595,278,265,568,251,921,595,615,631,630,403,479,384,605,573,800,562,581,484,411,231,411,510,580,228,597];
const LEXB = [320,309,477,734,634,968,776,252,390,390,440,597,287,448,257,595,675,561,548,591,662,596,579,553,599,577,257,291,525,623,526,536,965,694,701,694,772,645,618,782,779,555,665,739,609,878,807,812,662,812,702,634,655,765,712,993,705,689,683,420,584,420,592,687,500,659,658,545,654,586,393,669,635,319,316,626,304,962,635,641,659,658,455,495,398,642,605,834,606,620,550,427,318,427,558,580,257,597];
const LEX = (s, px, cls) => { const T = /xtk|xsm|xmut/.test(cls || '') ? LEXR : LEXB; let w = 0;
  for (const c of String(s).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')) { const i = LEXC.indexOf(c); w += i < 0 ? 1000 : T[i]; } return w * px / 1000; };
/* every help picture keeps inside its own canvas: each line's ends, each dot, each label (its width from its size and anchor) */
function picFits(seed, w, html) {
  for (const sv of String(html || '').matchAll(/<svg class="xsvg[^"]*" viewBox="0 0 ([\d.]+) ([\d.]+)"[^>]*>([\s\S]*?)<\/svg>/g)) {
    const W = +sv[1], H = +sv[2], body = sv[3], bad = []; cnt('helpPics');
    for (const m of body.matchAll(/<line[^>]* x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)) [[+m[1], +m[2]], [+m[3], +m[4]]].forEach(([a, b]) => { if (a < -1 || a > W + 1 || b < -1 || b > H + 1) bad.push('a line to (' + a + ', ' + b + ')'); });
    for (const m of body.matchAll(/<circle[^>]* cx="([-\d.]+)" cy="([-\d.]+)"/g)) if (+m[1] < 0 || +m[1] > W || +m[2] < 0 || +m[2] > H) bad.push('a dot at (' + m[1] + ', ' + m[2] + ')');
    const boxes = [];
    for (const m of body.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" class="([^"]*)"(?: text-anchor="(\w+)")?>([^<]*)<\/text>/g)) {
      const fz = /xtk|xs15/.test(m[3]) ? 15 : /xsm/.test(m[3]) ? 17.5 : 19, tw = LEX(m[5], fz, m[3]), an = m[4] || 'start', x0 = an === 'middle' ? +m[1] - tw / 2 : an === 'end' ? +m[1] - tw : +m[1];
      if (x0 < -2 || x0 + tw > W + 2 || +m[2] < 4 || +m[2] > H) bad.push('"' + m[5] + '" at x = ' + m[1]);
      boxes.push({ t: m[5], b: [x0, +m[2] - fz * 0.36, tw, fz * 0.72] }); }
    if (bad.length) fail(seed, w, 'a help picture draws past its edge: ' + bad.slice(0, 3).join('; '));
    /* a label on a box (a slope triangle's side, a point's name) is centered on its box, and the box hugs it: an even pad of 2.5 to
       8.5 units each side, which the pictures' scales on the page (0.83 at 360 px to 1.63 at 1280) make 2 to 14 px (the kit's
       check/help_page.js part L, which measures it in Chromium) */
    for (const m of body.matchAll(/<rect class="xlabbg" x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*\/><text x="([-\d.]+)" y="([-\d.]+)" class="([^"]*)"(?: text-anchor="(\w+)")?>([^<]*)<\/text>/g)) {
      const fz = /xtk|xs15/.test(m[7]) ? 15 : /xsm/.test(m[7]) ? 17.5 : 19, tw = LEX(m[9], fz, m[7]), pad = (+m[3] - tw) / 2; cnt('labelBoxes');
      if ((m[8] || 'start') !== 'middle' || Math.abs(+m[5] - (+m[1] + +m[3] / 2)) > 0.5 || Math.abs(+m[6] - (+m[2] + +m[4] / 2)) > 0.5) fail(seed, w, 'a help picture\'s label "' + m[9] + '" is not centered on its box');
      if (pad < 2.5 || pad > 8.5) fail(seed, w, 'a help picture\'s box does not hug its label "' + m[9] + '": ' + pad.toFixed(1) + ' units each side (2.5 to 8.5)'); }
    /* no two labels on one another (a mark's name on a side's name, two captions run together) */
    const hit = []; boxes.forEach((a, i) => boxes.forEach((b2, j) => { if (j > i && meets(a.b, b2.b)) hit.push('"' + a.t + '" and "' + b2.t + '"'); }));
    if (hit.length) fail(seed, w, 'two labels of a help picture touch: ' + hit.slice(0, 3).join('; '));
    /* a table's every name and value inside its own cell */
    for (const m of body.matchAll(/<rect class="xcell[^"]*" x="([-\d.]+)" y="[-\d.]+" width="([\d.]+)" height="[\d.]+"\/><text x="[-\d.]+" y="[-\d.]+" class="([^"]*)"[^>]*>([^<]*)<\/text>/g)) {
      const fz = /xtk|xs15/.test(m[3]) ? 15 : /xsm/.test(m[3]) ? 17.5 : 19; cnt('helpCells');
      if (m[4].length * fz * 0.58 > +m[2] - 4) fail(seed, w, 'a help table\'s "' + m[4] + '" is wider than its cell'); } }
}
function checkHelp(seed, w, x, type, o) {
  o = o || {}; const ctx = { prevOk: true };
  const RG = U.rungs(x, type, ctx), sol = U.solution(x, type, ctx) || [], st = U.walk(x, type, ctx) || [];
  [RG && RG.notice, RG && RG.first && RG.first.say].concat(sol.map(l => l.say + (typeof l.ex === 'string' ? l.ex : '')), st.map(s0 => s0.ask + (s0.pic || ''))).forEach(h => picFits(seed, w, h));
  if (!RG || !RG.notice) fail(seed, w, 'no Hint 1');
  else { words(seed, w + ' Hint 1', RG.notice); cnt('hints');
    if (!RG.first || !RG.first.say) fail(seed, w, 'no Hint 2');
    else { words(seed, w + ' Hint 2', RG.first.say); if (!/xwhy/.test(RG.first.say)) fail(seed, w, 'Hint 2 has no Why:');
      if (plainOf(RG.first.say).split(' Why:')[0] === plainOf(RG.notice).split(/(?<=[.?])\s/)[0]) fail(seed, w, 'Hint 2 repeats Hint 1'); } }
  if (!sol.length) fail(seed, w, 'no worked solution');
  sol.forEach((l, i) => { cnt('lines'); words(seed, w + ' line ' + (i + 1), l.say); if (typeof l.ex === 'string') words(seed, w + ' line ' + (i + 1) + ' ex', l.ex); });
  const last = plainOf((sol[sol.length - 1] || {}).say || '');
  if (o.check === 'check' && !/^Check/.test(last)) fail(seed, w, 'Hint 3 does not end with a check: ' + last.slice(0, 80));
  if (o.check === 'answer' && !/\b[Tt]he answers? (?:is|are) /.test(last)) fail(seed, w, 'Hint 3 does not end with the answer: ' + last.slice(0, 80));
  if (o.check === 'line' && !/^The line is drawn/.test(last)) fail(seed, w, 'Hint 3 does not end on the line drawn: ' + last.slice(0, 80));
  if (!st.length) fail(seed, w, 'no walkthrough');
  st.forEach((s, i) => { cnt('steps'); const sw = w + ' step ' + (i + 1); words(seed, sw, s.ask);
    if (s.type === 'choice') { const ok = s.opts.filter(z => z.ok); if (ok.length !== 1) fail(seed, sw, ok.length + ' right options');
      s.opts.forEach(z => { words(seed, sw, z.label); if (!z.ok && !z.why) fail(seed, sw, 'a wrong option without a reason: ' + plainOf(z.label)); if (z.why) words(seed, sw, z.why); });
      if (new Set(s.opts.map(z => plainOf(z.label))).size !== s.opts.length) fail(seed, sw, 'two options say the same'); }
    else { words(seed, sw, s.hint);
      /* "What is 15 − 12?": the step's answer is that arithmetic, worked here */
      const wi = String(s.ask).toLowerCase().lastIndexOf('what is '), q2 = wi < 0 ? -1 : String(s.ask).indexOf('?', wi);
      const spans = wi < 0 || q2 < 0 ? [] : mathSpans(String(s.ask).slice(wi, q2)).filter(z => !/[a-z]/.test(z) && /\d/.test(z));
      if (spans.length) { const asked = spans[spans.length - 1]; try { const v = coef(readPoly(asked), ''); cnt('stepsums'); if (!sameR(v, s.ans)) fail(seed, sw, 'asks ' + asked + ' but its answer is ' + E.numStr(s.ans)); } catch (e) { } }
      const said = plainOf(s.hint).replace(/−/g, '-'), a = E.numStr(s.ans).replace(/−/g, '-');
      if (new RegExp('=\\s*' + a.replace(/[.()/]/g, '\\$&') + '(?!\\d|\\.\\d|\\s*[-+·*/(])').test(said)) fail(seed, sw, 'the Hint states its own answer: ' + said);
      if (!U.numOk(s, s.ans)) fail(seed, sw, 'its own answer is not accepted');
      /* a step reads its number by the boxes' path (ruling 24): (−3), 7., −(3/2), a unit after it, its commas, a leading + */
      { const a0 = [s.ans.n, s.ans.d], k0 = kt(a0), forms = ['(' + k0 + ')', k0 + '.', ' ' + k0 + ' units', commaT(k0)].concat(sgn(a0) < 0 ? ['-(' + kt(ab(a0)) + ')'] : ['+' + k0]);
        forms.forEach(t => { cnt('stepForms'); const v = U.readNum(t); if (!v || !E.qeq(v, s.ans)) fail(seed, sw, 'a step does not read ' + JSON.stringify(t) + ' as ' + k0 + ' (ruling 24)'); }); }
      if (U.numOk(s, E.qadd(s.ans, E.Q(1)))) fail(seed, sw, 'a step accepts its answer plus 1');
      /* rulings 28 and 37: a step that asks "What is …?" asks one operation, with no 0 in it, and its hint is the hint for that very
         operation, its sign words true of the answer — so the hint, followed, gives the step's answer */
      if (spans.length) { const asked = spans[spans.length - 1].replace(/−/g, '-'), op = /^\(?(-?[\d.,/]+)\)? ([-+÷]) \(?(-?[\d.,/]+)\)?$|^\(?(-?[\d.,/]+)\)?\((-?[\d.,/]+)\)$/.exec(asked.replace(/\s+/g, ' ').trim());
        cnt('stepOps');
        if (!op) fail(seed, sw, 'a step asks more than one operation (ruling 28): ' + asked);
        else { const a = numR(op[1] || op[4]), b = numR(op[3] || op[5]), t = op[4] ? 'mul' : op[2] === '+' ? 'add' : op[2] === '-' ? 'sub' : 'div';
          if (a[0] === 0n || b[0] === 0n) fail(seed, sw, 'a step asks an operation with 0 (ruling 37): ' + asked);
          const want = plainOf(C.arith(t, E.Q(a[0], a[1]), E.Q(b[0], b[1]))), got = plainOf(s.hint);
          if (want !== got) fail(seed, sw, 'the hint is not the hint for ' + asked + ' (ruling 28): ' + got.slice(0, 90));
          if (/answer is negative/.test(got) && !(fl([s.ans.n, s.ans.d]) < 0)) fail(seed, sw, 'the hint says the answer is negative: ' + asked);
          if (/(make a positive|answer is positive)/.test(got) && !(fl([s.ans.n, s.ans.d]) > 0)) fail(seed, sw, 'the hint says the answer is positive: ' + asked);
          if (t === 'sub' && /^Count on/.test(got)) fail(seed, sw, 'a subtraction step gets a counting-on hint (ruling 37): ' + got); } } } });
  const fam = C.F[x.fam] || C.MC[x.fam]; if (fam && fam.rule) words(seed, w + ' rule', fam.rule(x));
}

/* ------------------------------------------------------------------ the glossary: every card */
{ const ids = Object.keys(GLOSS);
  const wc = s => plainOf(s).replace(/\$[^$]*\$/g, ' ').split(/\s+/).filter(z => /[A-Za-z0-9]/.test(z)).length;   /* as the kit's help check counts: a token with a letter or a digit */
  const syl = wd => { wd = wd.toLowerCase().replace(/[^a-z]/g, ''); if (!wd) return 0; if (wd.length <= 3) return 1; wd = wd.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, ''); const m = wd.match(/[aeiouy]{1,2}/g); return m ? m.length : 1; };
  const fk = s => { const t = plainOf(String(s).replace(/<span class="m"[\s\S]*?<\/span>(?=\s|[.,:;)]|$)/g, ' ')).replace(/\([^)]*\)/g, ' '); const sents = t.split(/[.!?]+\s/).filter(z => /[a-z]/i.test(z)), ws = t.split(/\s+/).filter(z => /[a-z]/i.test(z));
    if (!ws.length) return 0; return 0.39 * ws.length / Math.max(1, sents.length) + 11.8 * ws.reduce((n, z) => n + syl(z), 0) / ws.length - 15.59; };
  ids.forEach(id => { const c = GLOSS[id], w = 'glossary ' + id; cnt('cards');
    if (c.card) { if (!GLOSS[c.card] || c.card === id) fail(0, w, 'its card id is not another entry'); return; }
    ['word', 'def', 'more', 'ex'].forEach(f => { if (!c[f]) fail(0, w, 'no ' + f); });
    if (wc(c.def) > 15) fail(0, w, 'def has ' + wc(c.def) + ' words');
    if (wc(c.more) > 60) fail(0, w, 'more has ' + wc(c.more) + ' words');
    const sn = plainOf(c.more).split(/(?<=[.!?])\s+/).filter(Boolean).length; if (sn < 1 || sn > 3) fail(0, w, 'more has ' + sn + ' sentences');
    if (fk(c.more) > 6.5) fail(0, w, 'more reads at grade ' + fk(c.more).toFixed(1));
    (c.see || []).forEach(s => { if (!GLOSS[s] || s === id) fail(0, w, 'see names ' + s); });
    ['word', 'def', 'more', 'sym', 'ex', 'watch', 'say'].forEach(f => { if (c[f]) { words(0, w + ' ' + f, c[f]); const h = String(c[f]).replace(/<(br|img|circle|line|path|rect|polyline)\b[^>]*\/?>/g, '');
      const opens = (h.match(/<[a-z][^>]*[^/]>|<[a-z]>/g) || []).length, closes = (h.match(/<\/[a-z]+>/g) || []).length; if (opens !== closes) fail(0, w, f + ' has unbalanced tags (' + opens + ' / ' + closes + ')'); } });
    if (c.say && !/^[A-Za-z]+(?:-[A-Za-z]+)*(?: [A-Za-z]+(?:-[A-Za-z]+)*)*$/.test(c.say)) fail(0, w, 'say is not a respelling: ' + c.say);
    if (/<svg/.test(c.ex) && !/<figcaption>/.test(c.ex)) fail(0, w, 'its picture has no caption'); });
  /* every Watch out, to the lead's rule of 27 Nov 2026 (Croix found the first one he read hard to understand): what to do, as an
     instruction; the right result next to the wrong one, joined by "not"; a reason only with "because" and its arithmetic; at most
     two mistakes, two as two items (<ul><li>…</li><li>…</li></ul>), no colon (the kit's help check since 27 Nov 2026: one
     instruction, then the result, never "X: Y"); plain verbs; no "it", and no "this" or "that" standing alone; every item 25 words
     or fewer (a math span is one word, as the kit's help check counts it) and at grade 6.5 or below */
  const mOut = h => { let t = String(h), k; while ((k = t.indexOf('<span class="m"')) >= 0) { let d = 0, j = k; const re = /<span\b|<\/span>/g; re.lastIndex = k; let m;
    while ((m = re.exec(t))) { if (m[0] === '</span>') { d--; if (!d) { j = re.lastIndex; break; } } else d++; } t = t.slice(0, k) + ' M ' + t.slice(j); } return t; };
  const nWords = h => mOut(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').split(/\s+/).filter(z => /[A-Za-z0-9]/.test(z)).length;
  const DO = /^(Divide|Check|Put|Subtract|Write|Read|Keep|Take|Multiply|Start|Find|Add|Use|Count|Look|Place|Draw|Compare)\b/;
  ids.forEach(id => { const c = GLOSS[id], w = 'glossary ' + id + ' watch'; if (c.card) return;
    if (!c.watch) { fail(0, w, 'no Watch out'); return; }
    const h = String(c.watch).trim(), nli = (h.match(/<li>/g) || []).length, ul = /^<ul>((?:<li>(?:(?!<\/?li>|<\/?ul>)[\s\S])*<\/li>){2})<\/ul>$/.exec(h);
    if (/<ul|<li/.test(h) && (!ul || nli !== 2)) fail(0, w, 'a list that is not two items (' + nli + ')');
    const items = ul ? [...ul[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map(z => z[1]) : [h];
    items.forEach((it, i) => { const t = plainOf(it), wi = w + ' item ' + (i + 1); cnt('watchItems');
      if (nWords(it) > 25) fail(0, wi, nWords(it) + ' words (25 at most): ' + t);
      if (!DO.test(t)) fail(0, wi, 'does not start with what to do: ' + t.slice(0, 70));
      if (!/\bnot\b/.test(t)) fail(0, wi, 'no "not" joining the right result to the wrong one: ' + t.slice(0, 70));
      if (!/\d/.test(t)) fail(0, wi, 'shows no result: ' + t.slice(0, 70));
      if (/\b(?:goes in|go in|went in|comes along|come along|came along|carries|carry|carried|applies|apply|applied)\b/i.test(t)) fail(0, wi, 'a verb a 12-year-old cannot act on: ' + t);
      if (/\b(?:it|this|It|This)\b/.test(t)) fail(0, wi, '"it" or "this" that does not name its thing: ' + t);
      if (/(?:^|[.!?]\s+)(?:this|that)\s+(?:is|was|are|means|makes|gives|does|works|says|will|would|can)\b|\b(?:this|that)\s*(?:[.,;:!?]|$)/i.test(t)) fail(0, wi, '"that" standing alone: ' + t);
      if (/:/.test(t)) fail(0, wi, 'a colon (one instruction, then the result, never "X: Y"): ' + t);
      if (/\bbecause\b/.test(t) && !/\bbecause\b[^.]*\d/.test(t)) fail(0, wi, '"because" with no arithmetic: ' + t);
      if (fk(it) > 6.5) fail(0, wi, 'reads at grade ' + fk(it).toFixed(1) + ': ' + t); }); });

  /* every claim a card's example and Watch out make, worked again here — the CARD FACTS, by hand: a card that is reworded so
     its pattern no longer matches fails here, and its facts are brought up to date with it */
  const TXT = (id, f) => plainOf(GLOSS[id][f] || '').replace(/−/g, '-');
  const N = '(-?\\(\\(\\d+\\)/\\(\\d+\\)\\)|-?\\d+(?:\\.\\d+)?)', P = '\\((-?\\d+), (-?\\d+)\\)', Y = 'y = ([^,:;]+?)';
  const v = s => { const m = /^(-?)\(\((\d+)\)\/\((\d+)\)\)$/.exec(s); return m ? (m[1] ? ng(R(m[2], m[3])) : R(m[2], m[3])) : numR(s); };
  const pt = (a, b) => [numR(a), numR(b)], L_ = rhs => lineOf('y = ' + rhs).l, sl = (A, B) => dv(sb(B[1], A[1]), sb(B[0], A[0]));
  const same = (a, b, what) => eqr(a, b) ? '' : what + ': ' + kt(a) + ' is not ' + kt(b);
  const all = (...e) => e.filter(Boolean).join('; ');
  const STATED = {};                                                  /* the lines each card states, for its picture */
  const said = (id, l) => { (STATED[id] = STATED[id] || []).push(l); return ''; };
  const FACTS = [
    ['rateChange', 'ex', new RegExp('The pairs ' + P + ' and ' + P + ': .*? y goes up ' + N + ' for every 1 unit of x'),
      m => { const A = pt(m[1], m[2]), B = pt(m[3], m[4]); said('rateChange', thru(A, B)); return same(sl(A, B), v(m[5]), 'the rate of change of the two pairs'); }],
    ['rateChange', 'watch', new RegExp('From ' + P + ' to ' + P + ', the rate of change is [^,]*= ' + N + ', not ' + N + '\\.'),
      m => { const A = pt(m[1], m[2]), B = pt(m[3], m[4]); return all(same(sl(A, B), v(m[5]), 'the rate of change'), same(sb(B[1], A[1]), v(m[6]), 'the wrong one, the change in y alone')); }],
    ['linear', 'ex', new RegExp('The pairs ' + P + ', ' + P + ' and ' + P + ': y goes up ' + N + ' every time x goes up 1\\..* linear: ' + Y + '\\.'),
      m => { const A = pt(m[1], m[2]), B = pt(m[3], m[4]), C3 = pt(m[5], m[6]), l = L_(m[8]); said('linear', l);
        return all(same(sb(B[0], A[0]), ONE, 'x goes up'), same(sb(C3[0], B[0]), ONE, 'x goes up'), same(sb(B[1], A[1]), v(m[7]), 'y goes up'), same(sb(C3[1], B[1]), v(m[7]), 'y goes up'),
          [A, B, C3].every(Z => eqr(at(l, Z[0]), Z[1])) ? '' : 'a pair is not on y = ' + m[8]); }],
    ['linear', 'watch', new RegExp('In ' + Y + ', y is ' + N + ', not 0\\.'), m => all(same(at(L_(m[1]), ZR), v(m[2]), 'y at x = 0'), sgn(v(m[2])) ? '' : 'y is 0')],
    ['proportional', 'ex', new RegExp('^' + Y + ' is proportional: when x is 0, y is [^.]*= 0\\. ' + Y + ' is not: when x is 0, y is ' + N + '\\.'),
      m => { const a = L_(m[1]), b = L_(m[2]); said('proportional', a); said('proportional', b); return all(same(at(a, ZR), ZR, 'the proportional line at x = 0'), same(at(b, ZR), v(m[3]), 'the other line at x = 0'), sgn(v(m[3])) ? '' : 'the other line is proportional too'); }],
    ['proportional', 'watch', new RegExp('In ' + Y + ', y is ' + N + ', not 0, so the relationship is not proportional\\.'), m => all(same(at(L_(m[1]), ZR), v(m[2]), 'y at x = 0'), sgn(v(m[2])) ? '' : 'y is 0')],
    ['slope', 'ex', new RegExp('Through ' + P + ' and ' + P + ': [^.]*= ' + N + '\\. The line goes up ' + N + ' for every ' + N + ' units to the right\\.'),
      m => { const A = pt(m[1], m[2]), B = pt(m[3], m[4]); said('slope', thru(A, B)); return all(same(sl(A, B), v(m[5]), 'the slope'), same(dv(v(m[6]), v(m[7])), sl(A, B), 'up over right')); }],
    ['slope', 'watch', new RegExp('From ' + P + ' to ' + P + ', the slope is ' + N + ', not ' + N + '\\..*, not \\(' + N + ' - ' + N + '\\) ÷ \\(' + N + ' - ' + N + '\\) = ' + N + '\\.'),
      m => { const A = pt(m[1], m[2]), B = pt(m[3], m[4]), s0 = sl(A, B); return all(same(v(m[5]), s0, 'the slope'), same(v(m[6]), dv(ONE, s0), 'the wrong one, turned upside down'),
        same(v(m[11]), ng(s0), 'the wrong one, subtracted in different orders'), same(dv(sb(v(m[7]), v(m[8])), sb(v(m[9]), v(m[10]))), ng(s0), 'the orders mixed')); }],
    ['rise', 'ex', new RegExp('From ' + P + ' to ' + P + ', the rise is [^=]*= ' + N + ': down ' + N + '\\.'),
      m => { const A = pt(m[1], m[2]), B = pt(m[3], m[4]); said('rise', thru(A, B)); return all(same(sb(B[1], A[1]), v(m[5]), 'the rise'), same(ng(v(m[5])), v(m[6]), 'down')); }],
    ['rise', 'watch', new RegExp('From ' + P + ' to ' + P + ', the rise is ' + N + ', not ' + N + '\\..*counts by ' + N + ', a rise of ' + N + ' squares is ' + N + ', not ' + N + '\\.'),
      m => { const A = pt(m[1], m[2]), B = pt(m[3], m[4]); return all(same(sb(B[1], A[1]), v(m[5]), 'the rise'), same(ng(v(m[5])), v(m[6]), 'the wrong one, its sign lost'), same(mu(v(m[7]), v(m[8])), v(m[9]), 'squares times the count'), same(v(m[8]), v(m[10]), 'the wrong one, squares counted')); }],
    ['run', 'ex', new RegExp('From ' + P + ' to ' + P + ', the run is [^=]*= ' + N + ': right ' + N + '\\. With the rise of ' + N + ', the slope is [^=]*= ' + N + '\\.'),
      m => { const A = pt(m[1], m[2]), B = pt(m[3], m[4]); said('run', thru(A, B)); return all(same(sb(B[0], A[0]), v(m[5]), 'the run'), same(v(m[6]), v(m[5]), 'right'), same(sb(B[1], A[1]), v(m[7]), 'the rise'), same(sl(A, B), v(m[8]), 'the slope')); }],
    ['run', 'watch', new RegExp('A rise of ' + N + ' and a run of ' + N + ' give a slope of ' + N + ', not ' + N + '\\.'),
      m => all(same(dv(v(m[1]), v(m[2])), v(m[3]), 'rise over run'), same(dv(v(m[2]), v(m[1])), v(m[4]), 'the wrong one, run over rise'))],
    ['yint', 'ex', new RegExp('^' + Y + ' crosses the y-axis at \\(0, ' + N + '\\), so its y-intercept is ' + N + '\\.'),
      m => { const l = L_(m[1]); said('yint', l); return all(same(at(l, ZR), v(m[2]), 'where the line crosses the y-axis'), same(l[1], v(m[3]), 'b')); }],
    ['yint', 'watch', new RegExp(Y + ' crosses the x-axis at \\(' + N + ', 0\\), but b is ' + N + ', not ' + N + '\\..*In ' + Y + ', b is ' + N + ', not ' + N + '\\.'),
      m => { const l = L_(m[1]); return all(same(at(l, v(m[2])), ZR, 'the x-axis crossing'), same(l[1], v(m[3]), 'b'), same(v(m[2]), v(m[4]), 'the wrong one, where the line crosses the x-axis'),
        eqr(v(m[4]), l[0]) ? 'the wrong one is the slope too (ruling 41)' : '', same(L_(m[5])[1], v(m[6]), 'b'), same(ng(v(m[6])), v(m[7]), 'the wrong one, its sign lost')); }],
    ['slopeInt', 'ex', new RegExp('In ' + Y + ', the slope is ' + N + ' and the y-intercept is ' + N + '\\. ' + Y + ' is the same equation\\.'),
      m => { const a = L_(m[1]), b = L_(m[4]); return all(same(a[0], v(m[2]), 'the slope'), same(a[1], v(m[3]), 'the y-intercept'), sameL(a, b) ? '' : 'the two equations are not the same line', /^\d/.test(m[4]) ? '' : 'the second is not written with b first'); }],
    ['slopeInt', 'watch', new RegExp('In ' + Y + ', the slope is ' + N + ', not ' + N + '\\.'), m => { const l = L_(m[1]); return all(same(l[0], v(m[2]), 'the slope'), same(l[1], v(m[3]), 'the wrong one, b')); }],
    ['coefX', 'ex', new RegExp('In ' + Y + ', the coefficient of x is ' + N + ', so the slope is ' + N + '\\.'), m => { const l = L_(m[1]); return all(same(l[0], v(m[2]), 'the coefficient of x'), same(l[0], v(m[3]), 'the slope')); }],
    ['coefX', 'watch', new RegExp('In ' + Y + ', the coefficient of x is ' + N + ', not ' + N + '\\.'), m => { const l = L_(m[1]); return all(same(l[0], v(m[2]), 'the coefficient of x'), same(ng(l[0]), v(m[3]), 'the wrong one, its sign lost')); }],
    ['slopeTri', 'ex', new RegExp('On a line with slope ' + N + ', a triangle with a run of (\\d+) has a rise of (\\d+), and one with a run of (\\d+) has a rise of (\\d+)'),
      m => { STATED.slopeTri = [m[3], m[2], m[5], m[4]]; return all(same(dv(R(m[3]), R(m[2])), v(m[1]), 'the small triangle'), same(dv(R(m[5]), R(m[4])), v(m[1]), 'the larger triangle')); }],
    ['slopeTri', 'watch', /When the run (\d+) becomes (\d+), the rise (\d+) becomes (\d+), not (\d+), because/,
      m => all(same(mu(R(m[3]), dv(R(m[2]), R(m[1]))), R(m[4]), 'the rise scaled'), same(ad(R(m[3]), sb(R(m[2]), R(m[1]))), R(m[5]), 'the wrong one, the same amount added'))],
    ['origin', 'ex', new RegExp('^' + Y + ' passes through \\(0, 0\\), because'), m => same(at(L_(m[1]), ZR), ZR, 'the line at x = 0')],
    ['origin', 'watch', new RegExp(Y + ' crosses the y-axis at \\(0, ' + N + '\\), not at \\(0, 0\\)\\.'), m => all(same(at(L_(m[1]), ZR), v(m[2]), 'the y-axis crossing'), sgn(v(m[2])) ? '' : 'b is 0')]];
  FACTS.forEach(([id, f, re, fn]) => { cnt('cardFacts'); const t = TXT(id, f), m = re.exec(t);
    if (!m) { fail(0, 'glossary ' + id + ' ' + f, 'no longer says what CARD FACTS reads (' + re + '): ' + t.slice(0, 140)); return; }
    let e = ''; try { e = fn(m); } catch (x) { e = 'could not be read: ' + x.message; } if (e) fail(0, 'glossary ' + id + ' ' + f, e); });
  ids.forEach(id => { if (!GLOSS[id].card && !FACTS.some(z => z[0] === id && z[1] === 'ex')) fail(0, 'glossary ' + id, 'no CARD FACTS for its example'); });

  /* the cards' numbers are their own (the lead, 27 Nov 2026): no line or two points a lesson, the review or the paper shows —
     shown.js's lines and drawn lines, and the lines through its point pairs, its marked dots and its tables' pairs too */
  const SHL = new Set([...SHS.lines, ...SHS.drawn]);
  [...SHS.pts, ...SHS.marked].forEach(k => { const [A, B] = k.split(';').map(z => z.split(',').map(numR)); if (!eqr(A[0], B[0])) SHL.add(lk(thru(A, B))); });
  (SH.tables || []).forEach(t => { const pr = t.split('|').map(z => z.split(':').map(numR)); if (pr.length > 1 && !eqr(pr[0][0], pr[1][0])) SHL.add(lk(thru(pr[0], pr[1]))); });
  GCARD.forEach(k => { cnt('cardLines'); if (SHL.has(k)) fail(0, 'glossary', 'a card\'s example line is a lesson\'s, the review\'s or the paper\'s: ' + k); });
  GPTS.forEach(k => { if (SHS.pts.has(k) || SHS.marked.has(k)) fail(0, 'glossary', 'a card names two points a lesson, the review or the paper shows: ' + k); });
  GTRIS.forEach(k => { if (SHS.tris.has(k)) fail(0, 'glossary', 'a card\'s slope triangle is a lesson\'s: ' + k); });

  ids.forEach(id => picFits(0, 'glossary ' + id + ' picture', GLOSS[id].ex));
  /* every card's picture read back: a plane's lines from their own coordinates onto the lines the card states, its marks on them;
     a table's pairs and its brackets; the slope triangles' sides */
  ids.forEach(id => { const c = GLOSS[id], ex = String(c.ex || ''), w = 'glossary ' + id + ' picture';
    for (const sv of ex.matchAll(/<svg class="xsvg u10h"[^>]*data-win="([^"]+)" data-k="([^"]+)" data-ox="([^"]+)" data-top="([^"]+)">([\s\S]*?)<\/svg>/g)) { cnt('cardPlanes');
      const [x0, x1, y0, y1, ys] = sv[1].split(' ').map(Number), k = +sv[2], ox = +sv[3], top = +sv[4], X = u => x0 + (u - ox) / k, Yv = u => y1 - (u - top) / k * ys;
      const lines = [...sv[5].matchAll(/<line class="ln[^"]*" data-m="([^"]+)" data-b="([^"]+)" x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"\/>/g)];
      if (!lines.length) fail(0, w, 'no line drawn');
      lines.forEach(z => { const l = [numR(z[1]), numR(z[2])], ends = [[+z[3], +z[4]], [+z[5], +z[6]]].map(([a, b]) => [X(a), Yv(b)]);
        if (ends.some(([a, b]) => Math.abs(fl(at(l, R(Math.round(a * 1000), 1000))) - b) > 0.06)) fail(0, w, 'the line drawn is not y = ' + z[1] + 'x + ' + z[2]);
        if (!(STATED[id] || []).some(s => sameL(s, l))) fail(0, w, 'it draws y = ' + z[1] + 'x + ' + z[2] + ', a line the card does not state'); });
      for (const z of sv[5].matchAll(/<circle class="xmark" data-x="([^"]+)" data-y="([^"]+)" cx="([^"]+)" cy="([^"]+)"/g)) { const Pm = [numR(z[1]), numR(z[2])];
        if (Math.abs(X(+z[3]) - fl(Pm[0])) > 0.06 || Math.abs(Yv(+z[4]) - fl(Pm[1])) > 0.06) fail(0, w, 'a mark is not drawn at (' + z[1] + ', ' + z[2] + ')');
        if (!lines.some(L => eqr(at([numR(L[1]), numR(L[2])], Pm[0]), Pm[1]))) fail(0, w, 'a mark is not on a line drawn'); } }
    for (const sv of ex.matchAll(/<svg class="xsvg u10h"(?![^>]*data-win)[^>]*>([\s\S]*?)<\/svg>/g)) { const tx = [...sv[1].matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(z => z[1].replace(/−/g, '-'));
      if (/data-tri/.test(sv[0])) { cnt('cardTris'); const d = /data-tri="([^"]+)"/.exec(sv[0])[1].split(','); if (!STATED.slopeTri || d.join(',') !== STATED.slopeTri.join(',')) fail(0, w, 'its triangles are ' + d + ', the words say ' + STATED.slopeTri);
        if (tx.join(',') !== [d[1], d[0], d[3], d[2]].join(',')) fail(0, w, 'its sides are numbered ' + tx); continue; }
      cnt('cardTables'); const n2 = (sv[1].match(/<rect class="xcell"(?! xhead)/g) || []).length / 2, xsT = tx.slice(1, 1 + n2), ysT = tx.slice(2 + n2, 2 + 2 * n2), arcs = tx.slice(2 + 2 * n2);
      const pairs = [...plainOf(ex).replace(/−/g, '-').matchAll(/\((-?\d+), (-?\d+)\)/g)].map(z => [z[1], z[2]]).slice(0, n2);
      if (pairs.length !== n2 || pairs.some((pq, i) => pq[0] !== xsT[i] || pq[1] !== ysT[i])) fail(0, w, 'its table is x ' + xsT + ' / y ' + ysT + ', the words name ' + JSON.stringify(pairs));
      for (let i = 0; i + 1 < arcs.length; i += 2) { const j = i / 2; if (j + 1 >= n2) break;
        if (numR(arcs[i].replace('+', '')).toString() !== sb(numR(xsT[j + 1]), numR(xsT[j])).toString() || numR(arcs[i + 1].replace('+', '')).toString() !== sb(numR(ysT[j + 1]), numR(ysT[j])).toString()) fail(0, w, 'a bracket says ' + arcs[i] + ' and ' + arcs[i + 1]); } } });
  counts.glines = GLINES.size; }

/* ------------------------------------------------------------------ the lines to graph (Q8, Q9(b)): the part, to the contract */
const LGN = (() => { try { return require('../kit/lgraph.js'); } catch (e) { return null; } })();
function gridPts(l, win, dom) { const out = []; const xa = Math.max(win.x0, dom ? dom[0] : win.x0), xb = Math.min(win.x1, dom ? dom[1] : win.x1);
  for (let x = Math.ceil(xa / win.xs) * win.xs; x <= xb + 1e-9; x += win.xs) { const y = at(l, R(x)), q = dv(y, R(win.ys)); if (isI(q) && fl(y) >= win.y0 - 1e-9 && fl(y) <= win.y1 + 1e-9) out.push([R(x), y]); } return out; }
function checkLg(seed, w, p, want, o) {
  o = o || {}; cnt('lgraph');
  const G = p.grid; if (!G || !Array.isArray(G.x) || !Array.isArray(G.y)) { fail(seed, w, 'no grid'); return; }
  const win = { x0: G.x[0], x1: G.x[1], y0: G.y[0], y1: G.y[1], xs: G.xs || 1, ys: G.ys || 1 };
  if (!(win.x0 <= 0 && 0 <= win.x1 && win.y0 <= 0 && 0 <= win.y1)) fail(seed, w, 'the window does not hold the origin');
  const key = [numR(p.line.m), numR(p.line.b)];
  if (!/^-?\d+(?:\.\d+)?(?:\/\d+)?$/.test(String(p.line.m)) || !/^-?\d+(?:\.\d+)?(?:\/\d+)?$/.test(String(p.line.b))) fail(seed, w, 'm and b are not exact strings');
  if (!sameL(key, want)) fail(seed, w, 'the part\'s line is y = ' + p.line.m + 'x + ' + p.line.b + ', the question gives y = ' + fmt(want[0]) + 'x + ' + fmt(want[1]));
  const gp = gridPts(key, win, p.domain); cnt('lgpts', gp.length);
  if (gp.length < 2) fail(seed, w, 'fewer than two of the key\'s points on grid intersections');
  if (o.three && gp.length >= 3) cnt('lg3');
  if (p.domain) { if (p.domain[0] < win.x0 || p.domain[1] > win.x1 || p.domain[0] >= p.domain[1]) fail(seed, w, 'the domain is not inside the window');
    [p.domain[0], p.domain[1]].forEach(x => { const y = at(key, R(x)); if (!isI(dv(y, R(win.ys))) || fl(y) < win.y0 || fl(y) > win.y1) fail(seed, w, 'the segment\'s end at x = ' + x + ' is not a grid intersection in the window'); }); }
  /* the key's text: two of its grid points (for a domain, its two ends) */
  const kt2 = U.keyText(p), km = /^lgraph:(-?[\d./]+),(-?[\d./]+)\|(-?[\d./]+),(-?[\d./]+)$/.exec(kt2 || '');
  if (!km) fail(seed, w, 'the key\'s text is ' + kt2);
  else { const A = [numR(km[1]), numR(km[2])], B = [numR(km[3]), numR(km[4])];
    if (!eqr(at(key, A[0]), A[1]) || !eqr(at(key, B[0]), B[1]) || eqr(A[0], B[0])) fail(seed, w, 'the key\'s two points are not on its line: ' + kt2);
    [A, B].forEach(P => { if (!isI(dv(P[0], R(win.xs))) || !isI(dv(P[1], R(win.ys)))) fail(seed, w, 'a key point is not a grid intersection: ' + kt2); });
    if (p.domain && !(eqr(A[0], R(p.domain[0])) && eqr(B[0], R(p.domain[1])))) fail(seed, w, 'the key\'s text is not the segment\'s two ends: ' + kt2); }
  const kw = plainOf(U.view.key(p)); if (!(p.domain ? /^The segment from \(.+\) to \(.+\)\.?$/ : /^The line through \(.+\) and \(.+\)\.?$/).test(kw)) fail(seed, w, 'the key\'s words: ' + kw);   /* the kit's words end with a full stop */
  pairsOf(kw).forEach(P => { if (!eqr(at(key, P[0]), P[1])) fail(seed, w, 'the key\'s words name a point off the line: ' + kw); });
  /* the named wrong lines: each drawable on this grid (two intersections), different from the key and each other, and named */
  const ch = U.choices(p) || [];
  if (ch.length < (o.story ? 3 : 1)) fail(seed, w, 'only ' + ch.length + ' named wrong lines');
  const seen = [key];
  ch.forEach((z, i) => { cnt('lgwrong'); const L = [numR(z.m), numR(z.b)];
    if (seen.some(s => sameL(s, L))) fail(seed, w, 'wrong line ' + (i + 1) + ' is the key or another choice');
    seen.push(L);
    if (z.domain != null) fail(seed, w, 'a wrong line carries a domain (ruling 20: every choice is drawn across the window)');
    const gl = gridPts(L, win, p.domain);
    if (gl.length < 2) { fail(seed, w, 'wrong line y = ' + z.m + 'x + ' + z.b + ' cannot be drawn on this grid'); return; }
    /* the one thing the kit names first: the start (0, b) missed, or the slope */
    const answer = [gl[0], gl[gl.length - 1]].map(P => [kt(P[0]), kt(P[1])]), which = eqr(L[1], key[1]) ? 'slope' : 'start';
    const said = U.judge.lgraph(p, which, answer, { prevOk: true }); words(seed, w + ' wrong line', said);
    if (!/That is what you get if you/.test(plainOf(said))) fail(seed, w, 'wrong line y = ' + z.m + 'x + ' + z.b + ' is not named: ' + plainOf(said)); });
  /* the kit's own words for the four verdicts, when the line drawn is no named mistake: the unit's words for each */
  ['start', 'slope'].forEach(which => { const said = plainOf(U.judge.lgraph(p, which, [['0', '0'], ['1', '7']], { prevOk: true }) || ''); if (said) words(seed, w + ' ' + which, said); });
  /* ruling 9: the slope's line names the move to the key's next grid point, in the story's units, and lands where it says, on a
     grid intersection of this grid; ruling 14: two points on the y-axis are said to be on an up-and-down line */
  { const said = plainOf(U.judge.lgraph(p, 'slope', [['0', '0'], ['1', '7']], { prevOk: true }) || '').replace(/−/g, '-');
    const mv = /From \((-?[\d.,/]+), (-?[\d.,/]+)\), go (up|down) ([\d.,/]+)(?: [a-z]+)? and right ([\d.,/]+)(?: [a-z]+)?, to \((-?[\d.,/]+), (-?[\d.,/]+)\)\./.exec(said);
    if (!mv) fail(seed, w, 'the slope\'s line names no move to a point: ' + said);
    else { const S0 = [numR(mv[1]), numR(mv[2])], To = [numR(mv[6]), numR(mv[7])], A = numR(mv[4]), Bm = numR(mv[5]); cnt('lgMoves');
      if (!eqr(To[0], ad(S0[0], Bm)) || !eqr(To[1], mv[3] === 'up' ? ad(S0[1], A) : sb(S0[1], A))) fail(seed, w, 'the slope\'s line does not land where it says: ' + said);
      if (!eqr(at(key, To[0]), To[1])) fail(seed, w, 'the slope\'s line lands off the key: ' + said);
      if (fl(To[0]) > win.x1 || fl(To[1]) < win.y0 || fl(To[1]) > win.y1 || !isI(dv(To[0], R(win.xs))) || !isI(dv(To[1], R(win.ys)))) fail(seed, w, 'the slope\'s line moves to a point that is not a grid intersection of this grid: ' + said); } }
  { const said = plainOf(U.judge.lgraph(p, 'slope', [['0', kt(R(win.ys))], ['0', kt(R(2 * win.ys))]], { prevOk: true }) || '');
    if (!/up-and-down line/.test(said) || /Your line starts at/.test(said)) fail(seed, w, 'two points on the y-axis are not said to be on an up-and-down line (ruling 14): ' + said); }
  /* every point the help tells the student to place — Hint 2, Hint 3, the walkthrough's landing point — is a grid intersection on
     the key's line, inside the window (and the domain): the lesson's method (10.05) starts at the y-intercept and moves with the
     slope to the right, so that move must land on the grid */
  [{ prevOk: true }, { prevOk: false }].forEach(ctx => {
    const onGrid = (P, where) => { cnt('lghelp');
      if (!eqr(at(key, P[0]), P[1])) fail(seed, w, where + ' names a point off the line: (' + kt(P[0]) + ', ' + kt(P[1]) + ')');
      if (fl(P[0]) < win.x0 || fl(P[0]) > win.x1 || fl(P[1]) < win.y0 || fl(P[1]) > win.y1 || !isI(dv(P[0], R(win.xs))) || !isI(dv(P[1], R(win.ys)))) fail(seed, w, where + ' places a point that is not a grid intersection in the window: (' + kt(P[0]) + ', ' + kt(P[1]) + ')');
      if (p.domain && (fl(P[0]) < p.domain[0] || fl(P[0]) > p.domain[1])) fail(seed, w, where + ' places a point outside the graph\'s domain: (' + kt(P[0]) + ', ' + kt(P[1]) + ')'); };
    const r = U.rungs(p, 'lgraph', ctx) || {};
    if (p.fam === 'graphStory' && !/^Read the scales first/.test(plainOf((r.first || {}).say || ''))) fail(seed, w, 'Hint 2 does not read the scales first: ' + plainOf((r.first || {}).say || '').slice(0, 80));
    (U.solution(p, 'lgraph', ctx) || []).concat(r.first ? [r.first] : []).forEach(z => pairsOf(plainOf(z.say)).forEach(P => onGrid(P, 'the help')));
    (U.walk(p, 'lgraph', ctx) || []).forEach(st => { const m = /at x = (-?\d+)\?|^At (\d+) [a-z]+, what is the amount\?/.exec(plainOf(st.ask).replace(/−/g, '-'));
      if (st.type === 'num' && m) onGrid([numR(m[1] || m[2]), [st.ans.n, st.ans.d]], 'the walkthrough'); }); });
  if (LGN && LGN.check) { const why = LGN.check(p); if (why) fail(seed, w, 'Kit.LG.check: ' + why); }
  /* the review's ruling 49: a grid wider than −6…6 numbers every second line, and on every grid no two axis numbers come closer
     than 2 units (the kit's own geometry: its squares, its numbers' places and widths) */
  if (LGN && LGN.geom) { const g = LGN.geom(p), G9 = p.grid;
    if (p.fam === 'graphLine' && (G9.x[1] - G9.x[0] > 12 || G9.y[1] - G9.y[0] > 12) && (G9.xn !== 2 || G9.yn !== 2)) fail(seed, w, 'a grid wider than −6…6 is numbered every ' + G9.xn + ' line, not every second (ruling 49)');
    const twK = t => String(t).length * LGN.FS * 0.6 + 2;
    g.xl.forEach((L, k) => { if (!k) return; const P = g.xl[k - 1], gap = (L.i - P.i) * g.C - (twK(L.t) + twK(P.t)) / 2; cnt('axisGaps'); if (gap < 2) fail(seed, w, 'the axis numbers ' + P.t + ' and ' + L.t + ' are ' + gap.toFixed(1) + ' units apart (ruling 49: 2 at least)'); });
    g.yl.forEach((L, k) => { if (!k) return; const P = g.yl[k - 1], gap = (L.j - P.j) * g.C - 0.72 * LGN.FS; cnt('axisGaps'); if (gap < 2) fail(seed, w, 'the axis numbers ' + P.t + ' and ' + L.t + ' are ' + gap.toFixed(1) + ' units apart, one over the other (ruling 49)'); }); }
  /* the review's ruling 44: any two of the key's grid points inside the window are right — the kit's judge, with the unit's words;
     a falling story's points past its end lie under the x-axis, outside the window, and a growing story's graph is the window's */
  if (LGN && LGN.judge) { const g = p.grid, kl = [numR(p.line.m), numR(p.line.b)], G = [];
    for (let x = g.x[0]; x <= g.x[1]; x += g.xs || 1) { const y = at(kl, R(x)); if (y[1] === 1n && y[0] % BigInt(g.ys || 1) === 0n && fl(y) >= g.y[0] && fl(y) <= g.y[1]) G.push([String(x), kt(y)]); }
    G.forEach((A, i) => G.forEach((B2, j) => { if (j <= i) return; cnt('keyPairs'); const r = LGN.judge(p, [A, B2], { prevOk: true }, U.judge.lgraph);
      if (r.v !== 'right') fail(seed, w, 'the key\'s grid points (' + A + ') and (' + B2 + ') are ' + r.v + ': ' + plainOf((r.what || []).join(' ')) + ' (ruling 44)'); })); }
  /* ruling 42, the ladder: Hint 1's picture marks the start and draws no line; Hint 2's adds the move to the next point, still no
     line; the line comes at Hint 3 (the kit's key) */
  [{ prevOk: true }, { prevOk: false }].forEach(ctx => { const r = U.rungs(p, 'lgraph', ctx) || {}, h1 = String(r.notice || ''), h2 = String((r.first || {}).say || '');
    const s1 = (h1.match(/<svg[\s\S]*?<\/svg>/g) || []), s2 = (h2.match(/<svg[\s\S]*?<\/svg>/g) || []); cnt('ladder');
    if (s1.length !== 1 || /class="ln1/.test(s1[0]) || /class="xside/.test(s1[0]) || !/class="xmark" data-x="0" data-y="([^"]+)"/.test(s1[0])) fail(seed, w, 'Hint 1\'s picture does not mark only the start (ruling 42)');
    if (s2.length !== 1 || /class="ln1/.test(s2[0]) || !/class="xside/.test(s2[0])) fail(seed, w, 'Hint 2\'s picture does not add the move without the line (ruling 42)'); });
  if (p.fam === 'graphStory') {
    /* ruling 29: a square's value and the numbers' step, both, where they differ */
    const yn = p.grid.yn || 1, h2 = plainOf((U.rungs(p, 'lgraph', { prevOk: true }).first || {}).say || '');
    if (yn > 1 && !new RegExp('the numbers, on every [a-z]+ line, count by ' + kt(mu(R(p.grid.ys), R(yn))).replace(/[.]/g, '\\.') + '\\.').test(h2)) fail(seed, w, 'the scale does not say both a square and the numbers\' step (ruling 29): ' + h2.slice(0, 120));
    if (/counts by/.test(h2)) fail(seed, w, '"counts by" a square\'s value (ruling 29): ' + h2.slice(0, 120));
    /* ruling 32: Hint 3's check point is never one of part (a)'s x-values */
    [{ prevOk: true }, { prevOk: false }].forEach(ctx => (U.solution(p, 'lgraph', ctx) || []).forEach(l => { const t = plainOf(l.say), m = /^Check with a third point: .*?, so \((\d+), /.exec(t);
      if (m && (p.prm.xs || []).indexOf(+m[1]) >= 0) fail(seed, w, 'Hint 3 checks at x = ' + m[1] + ', one of part (a)\'s x-values (ruling 32)'); })); }
  else {
    /* ruling 40: every option's reason is true — (b, 0) on the x-axis may be on the line */
    (U.walk(p, 'lgraph', { prevOk: true }) || []).forEach(st => (st.opts || []).forEach(o => { const lab = plainOf(o.label).replace(/−/g, '-'), mm = /^\((-?\d+), 0\), on the x-axis$/.exec(lab);
      if (mm && eqr(at(key, R(mm[1])), ZR) && !/is on the line/.test(plainOf(o.why))) fail(seed, w, 'the reason for (' + mm[1] + ', 0) says it is not the start without saying it is on the line (ruling 40): ' + plainOf(o.why)); })); }
}

/* ------------------------------------------------------------------ one set */
const dump = [], tally = { prop: 0, q1: 0, q1rise: 0, q1kind: {}, q3cdUp: 0, q3key1: 0, q3key: {}, q3dots: 0, q5unequal: 0, q8three: 0, q2n: {}, q12neg: 0, q14has0: 0, q16: {}, q9fall: 0, q6rise: 0, q10first: 0, q9corner: 0 };
const story9 = t => { const sn = t.split(/(?<=\.)\s+/); if (sn.length !== 2) throw new Error('the story is not two sentences: ' + t);
  const a = /(\d[\d,]*(?:\.\d+)?)/.exec(sn[0]), b = /(\d[\d,]*(?:\.\d+)?)/.exec(sn[1]), per = /every (hour|minute|week)\.$/.exec(sn[1]);
  if (!a || !b || !per) throw new Error('the story is not read: ' + t);
  const down = /\b(loses|melts|uses|drink)\b/.test(sn[1]), up = /\b(grows|adds|deeper|climbs)\b/.test(sn[1]);
  if (down === up) throw new Error('the story neither goes down nor up: ' + t); return { S: numR(a[1]), r: numR(b[1]), dn: down, per: per[1] }; };
for (let seed = 1; seed <= NSETS; seed++) {
  cnt('sets');
  const G = U.generate(seed), D = seed <= NDUMP ? { seed, items: [] } : null, secs = G.sections;
  if (secs.map(s => s.title).join('|') !== SECTS.map(s => s.title).join('|')) fail(seed, 'shape', 'the sections are not the test\'s');
  if (secs.map(s => s.items.length).join(',') !== WANT.items) fail(seed, 'shape', 'the questions per section are not the test\'s');
  if (secs.map(s => s.items.reduce((a, it) => a + E.partsOf(it).length, 0)).join(',') !== WANT.points) fail(seed, 'shape', 'the points per section are not the tracker\'s');
  if (secs.map(s => s.items.map(it => it.type).join(',')).join('|') !== WANT.types) fail(seed, 'shape', 'the kinds of question are not the test\'s');
  let q = 0;
  secs.forEach(sec => sec.items.forEach(it => { q++; const w = 'Q' + q, stem = U.view.stem(it), figH = U.view.figure(it), tx = plainOf(stem).replace(/−/g, '-');
    words(seed, w + ' stem', stem); words(seed, w + ' figure', figH.replace(/<svg[\s\S]*?<\/svg>/g, ''));
    WANT.words.filter(z => z[0] === q).forEach(z => wordsOk(seed, w + ' stem', stem, z[2]));
    WANT.parts.filter(z => z[0] === q).forEach(z => { const p = it.parts ? it.parts.find(pp => pp.label === z[1]) : z[1] === '' ? it.part : null; if (!p) fail(seed, w, 'no part ' + z[1]); else wordsOk(seed, w + z[1], p.stem, z[3]); });
    const DI = D ? { q, type: it.type, stem, fig: figH, opts: it.opts || null, correct: it.correct == null ? null : it.correct, parts: [] } : null;
    try {
      if (q === 1) {                                     /* a table with no pair for x = 0: y at x = 0, and proportional? */
        const p = it.part, tb = readTable(figH), xs = tb[0].vals, ys = tb[1].vals;
        if (tb[0].name !== 'x' || tb[1].name !== 'y') fail(seed, w, 'the table is not x over y');
        const m = dv(sb(ys[1], ys[0]), sb(xs[1], xs[0]));
        for (let i = 1; i < xs.length; i++) if (!eqr(dv(sb(ys[i], ys[i - 1]), sb(xs[i], xs[i - 1])), m)) fail(seed, w, 'the table is not linear');
        if (xs.some(x => x[0] === 0n)) fail(seed, w, 'the table has a pair for x = 0');
        const b = sb(ys[0], mu(m, xs[0])), yes = b[0] === 0n; tally.q1++; if (yes) tally.prop++; if (sgn(m) > 0) tally.q1rise++;
        { const kd = m[1] === 1n ? 1 : Number(m[1]); tally.q1kind[kd] = (tally.q1kind[kd] || 0) + 1; }
        if (!sameR(b, p.l.b) || JSON.stringify(U.keyText(p)) !== JSON.stringify([kt(b), yes ? 'yes' : 'no'])) fail(seed, w, 'the key is ' + JSON.stringify(U.keyText(p)) + ', the table gives y = ' + fmt(b) + (yes ? ', proportional' : ''));
        const B = U.view.boxes(p); if (!B || B.length !== 2 || B[1].kind !== 'yn' || !/^y =$/.test(plainOf(B[0].pre)) || plainOf(B[1].pre) !== 'Proportional?') fail(seed, w, 'the boxes are not y = ▢ and Proportional? ▢');
        const YN = yes ? ['yes', 'Yes', 'Y', 'y', 'YES'] : ['no', 'No', 'N', 'n', 'NO'];
        YN.forEach((a, i) => right(seed, w, p, [[kt(b), minus(kt(b)), ' ' + kt(b), '(0, ' + kt(b) + ')', 'y = ' + kt(b)][i], a]));
        if (sgn(b) >= 0) rightBare(seed, w, p, ['+' + kt(b), yes ? 'yes' : 'no'], 'a leading "+" in the y box (ruling 16)');
        notATry(seed, w, p, [kt(b), yes ? 'yes no' : 'no, yes']);
        if (seed <= 40) pastes(seed, w, p);
        PASTES.forEach(t => { const ms = leastMs(() => notATry(seed, w, p, [kt(b), t]));
          if (ms > 100) fail(seed, w, 'a ' + t.length.toLocaleString('en-US') + '-character yes or no (' + JSON.stringify(t.slice(0, 4)) + '…) took ' + ms + ' ms (ruling 23: the 60-character cap)'); });
        C.F.start0.models(p).forEach(z => { if (E.qeq(z.v, p.l.b)) fail(seed, w, 'a named mistake gives the answer'); wrongNamed(seed, w, p, [E.kstr(z.v), yes ? 'yes' : 'no'], true); });
        const fl2 = wrongNamed(seed, w, p, [kt(b), yes ? 'no' : 'yes'], true); if (!/Your y is right/.test(plainOf(fl2.what.join(' ')))) fail(seed, w, 'a flipped yes or no does not say the y is right');
        [['', yes ? 'yes' : 'no'], [kt(b), ''], [kt(b), 'maybe'], ['seven', 'no'], [kt(b), '7']].forEach(t => notATry(seed, w, p, t));
        if (T(p, ['', '']).v !== 'blank') fail(seed, w, 'two empty boxes are not blank');
        held43(seed, w, { lines: [[m, b]], table: [xs, ys] });
        checkHelp(seed, w, p, 'text', { check: 'check' });
      } else if (q === 2) {                              /* select all: five options, two or three proportional */
        const o = it.opts.map(plainOf), lines = [];
        if (o.length !== 5) fail(seed, w, o.length + ' options, not five');
        const props = o.map((t, i) => { if (i < 4) { const L = lineOf(mathSpans(it.opts[i])[0]); lines.push(L.l); return L.l[1][0] === 0n; }
          if (!/^The [a-z ]+ y, in [a-z]+, (?:of|that) .*\bx\b/.test(t)) fail(seed, w, 'the description does not say what x and y are: ' + t);
          const nums = [...t.matchAll(/\$?(\d+(?:\.\d+)?)/g)].map(z => numR(z[1])), plus = /\bplus\b/.test(t);
          if (plus && nums.length !== 2) fail(seed, w, 'the description is not read: ' + t);
          held43(seed, w, { story: [nums] }); return !plus; });
        const right2 = props.map((z, i) => z ? i : -1).filter(i => i >= 0);
        if (JSON.stringify(right2) !== JSON.stringify(it.correct)) fail(seed, w, 'the proportional ones are ' + right2 + ', the key ' + it.correct);
        if (right2.length < 2 || right2.length > 3) fail(seed, w, right2.length + ' right'); tally.q2n[right2.length] = (tally.q2n[right2.length] || 0) + 1;
        if (/\b(two|three|2|3) (of|are|answers)\b/i.test(tx)) fail(seed, w, 'the stem says how many');
        if (new Set(o).size !== 5) fail(seed, w, 'two options the same');
        lines.forEach(l => { if (!(eqr(ab(l[0]), ONE) && l[1][0] === 0n)) held43(seed, w, { lines: [l] }); });
        o.forEach((t, k) => { if (it.correct.indexOf(k) < 0) { const why = U.view.why(it, k); if (!why) fail(seed, w, 'option ' + 'ABCDE'[k] + ' has no reason'); words(seed, w + ' why', why); const r = U.judge.multi(it, [k], 1); cnt('mc'); if (r.v !== 'wrong') fail(seed, w, 'a wrong pick is ' + r.v); (r.what || []).forEach(z => words(seed, w, z)); } });
        if (U.judge.multi(it, it.correct, 1).v !== 'right') fail(seed, w, 'the key is not right');
        if (U.judge.multi(it, it.correct.slice(1), 1).v === 'right') fail(seed, w, 'a missed one is right');
        checkHelp(seed, w, it, 'multi', { check: 'answer' });
      } else if (q === 3) {                              /* which of four graphs is proportional? */
        const gs = readFour(seed, w, figH); if (!gs) throw new Error('no graphs');
        if (new Set(gs.map(z => z.win)).size !== 1) fail(seed, w, 'the four graphs do not have the same scales');
        const prop = gs.map(z => z.kind === 'line' ? z.l[1][0] === 0n : z.kind === 'curve' ? false : (() => { const P = z.pts; if (P.some(Pt => Pt[0][0] === 0n)) return false; const r0 = dv(P[0][1], P[0][0]); return P.every(Pt => eqr(dv(Pt[1], Pt[0]), r0)); })());
        const keyAt = prop.map((z, i) => z ? i : -1).filter(i => i >= 0);
        if (keyAt.length !== 1 || keyAt[0] !== it.correct) fail(seed, w, 'the proportional graphs are ' + keyAt + ', the key ' + it.correct);
        tally.q3key[it.correct] = (tally.q3key[it.correct] || 0) + 1; if (gs[it.correct] && gs[it.correct].kind === 'dots') tally.q3dots++;
        /* the review's ruling 47, from the drawn graphs: the dots with a constant rate (on one line, missing the origin) rise in most
           sets, and the key's slope varies */
        { const lineOfDots = z => { const P = z.pts; if (P.length < 2) return null; const mm = dv(sb(P[1][1], P[0][1]), sb(P[1][0], P[0][0])), bb = sb(P[0][1], mu(mm, P[0][0])); return P.every(Pt => eqr(at([mm, bb], Pt[0]), Pt[1])) ? [mm, bb] : null; };
          const cd = gs.find((z, i) => i !== it.correct && z.kind === 'dots' && lineOfDots(z)); if (cd && sgn(lineOfDots(cd)[0]) > 0) tally.q3cdUp++;
          const kz = gs[it.correct], km = kz.kind === 'line' ? kz.l[0] : (lineOfDots(kz) || [null])[0]; if (km && eqr(km, ONE)) tally.q3key1++; }
        const nd = gs.filter(z => z.kind === 'dots').length; if (nd !== 2) fail(seed, w, nd + ' graphs of dots, not two');
        /* the wrong ones are the paper's three: a line that misses the origin, a curve through it, dots with a constant rate whose line misses it */
        const kinds = gs.map((z, i) => i === it.correct ? 'key' : z.kind === 'line' ? (z.l[1][0] !== 0n ? 'lineNO' : '?') : z.kind === 'curve' ? 'curve'
          : (() => { const P = z.pts, L = thru(P[0], P[1]); return P.every(Pt => eqr(at(L, Pt[0]), Pt[1])) ? (L[1][0] !== 0n ? 'cdots' : '?') : 'curve'; })());
        if (kinds.slice().sort().join() !== 'cdots,curve,key,lineNO') fail(seed, w, 'the graphs are not the key, a line missing the origin, a curve and dots with a constant rate: ' + kinds);
        gs.forEach(z => { if (z.kind === 'line') { held43(seed, w, { drawn: [z.l] }); if (GLINES.has(lk(z.l))) fail(seed, w, 'the glossary\'s own example line is drawn here'); }
          if (z.kind === 'dots') { const Ld = thru(z.pts[0], z.pts[1]); if (z.pts.every(P => eqr(at(Ld, P[0]), P[1])) && GLINES.has(lk(Ld))) fail(seed, w, 'the dots lie on the glossary\'s own example line'); }
          if (z.kind === 'dots') held43(seed, w, { marked: z.pts.flatMap((P, i) => z.pts.slice(i + 1).map(Q2 => [P, Q2])) }); if (z.kind === 'curve') held43(seed, w, { curves: [z.a] }); });
        if (JSON.stringify(it.opts) !== JSON.stringify(['Graph A', 'Graph B', 'Graph C', 'Graph D'])) fail(seed, w, 'the options are not Graph A to Graph D');
        it.opts.forEach((z, k) => { if (k === it.correct) return; const r = U.judge.mc(it, k); cnt('mc'); if (r.v !== 'wrong' || !r.what[0]) fail(seed, w, 'choice ' + k + ' not named'); words(seed, w, r.what[0]); });
        if (U.judge.mc(it, it.correct).v !== 'right') fail(seed, w, 'the key is not right');
        checkHelp(seed, w, it, 'mc', { check: 'answer' });
      } else if (q === 4) {                              /* the slope through two points */
        const p = it.part, P = pairsOf(tx); if (P.length !== 2) throw new Error('two points not read');
        const m = dv(sb(P[1][1], P[0][1]), sb(P[1][0], P[0][0]));
        held43(seed, w, { pts: [[P[0], P[1]]], lines: [thru(P[0], P[1])] });
        typeNum(seed, w, p, m); checkHelp(seed, w, p, 'text', { check: 'check' });
      } else if (q === 5 || q === 14) {                  /* a table's slope; a table's equation */
        const p = it.part, tb = readTable(figH), xs = tb[0].vals, ys = tb[1].vals;
        const m = dv(sb(ys[1], ys[0]), sb(xs[1], xs[0])); for (let i = 1; i < xs.length; i++) if (!eqr(dv(sb(ys[i], ys[i - 1]), sb(xs[i], xs[i - 1])), m)) fail(seed, w, 'the table is not linear');
        if (xs.some((x, i) => i && fl(x) <= fl(xs[i - 1]))) fail(seed, w, 'the x row does not go up');
        const steps = new Set(xs.slice(1).map((x, i) => kt(sb(x, xs[i])))); if (q === 5 && steps.size > 1) tally.q5unequal++;
        const b = sb(ys[0], mu(m, xs[0])); held43(seed, w, { lines: [[m, b]], table: [xs, ys] });
        if (q === 5) { typeNum(seed, w, p, m); checkHelp(seed, w, p, 'text', { check: 'check' }); }
        else { if (xs.some(x => x[0] === 0n)) tally.q14has0++; typeEq(seed, w, p, [m, b], 'y', 'x'); checkHelp(seed, w, p, 'text', { check: 'check' }); }
      } else if (q === 6) {                              /* a story graph, falling or rising: its slope from the marked points; what it tells */
        const pa = it.parts[0], pb = it.parts[1], pl = readPlane(seed, w, figH, { to: null });
        if (!pl) throw new Error('no plane');
        if (pl.lines.length !== 1 || pl.pts.length !== 2) fail(seed, w, 'not one line and two marked points');
        const L = pl.lines[0].l, A = pl.labs.map(z => z.P);
        A.forEach(P => { if (!eqr(at(L, P[0]), P[1])) fail(seed, w, 'a marked point is off the line'); });
        if (!(pl.win.ys > 1)) fail(seed, w, 'the y-axis counts by 1');
        if (pl.names.length !== 2 || !/^time in (minutes|hours|days|weeks|seconds)$/.test(pl.names[0].t)) fail(seed, w, 'the axes are not named as the story: ' + pl.names.map(z => z.t));
        const unitY = /, in ([a-z]+), versus/.exec(tx), unitX = /versus the time, in ([a-z]+)\./.exec(tx);
        if (!unitY || pl.names[1].t.indexOf(unitY[1]) < 0 || pl.names[0].t.indexOf(unitX[1]) < 0) fail(seed, w, 'the axes\' names are not the story\'s units');
        /* a falling line ends where the amount reaches 0; a rising one at the grid's right edge, on the top grid line (ruling 7) */
        const m = dv(sb(A[1][1], A[0][1]), sb(A[1][0], A[0][0])), up = fl(m) > 0; if (up) tally.q6rise++;
        const xe = up ? R(Math.round(pl.win.x1)) : dv(ng(L[1]), L[0]); { const s2 = pl.lines[0].seg, endX = pl.win.x0 + Math.max(s2[0], s2[2]) / pl.k; if (Math.abs(endX - fl(xe)) > 0.02) fail(seed, w, 'the line does not end ' + (up ? 'at the grid\'s right edge' : 'where the amount reaches 0')); }
        if (up && Math.abs(fl(at(L, xe)) - pl.win.y1) > 0.01) fail(seed, w, 'the rising line does not end on the top grid line');
        if (m[0] === 0n) fail(seed, w, 'the slope is 0');
        held43(seed, w, { lines: [L], story: [[L[1], ab(L[0])], [A[0][1], A[1][1], A[0][0], A[1][0]]] });
        typeNum(seed, w + 'a', pa, m); checkHelp(seed, w + 'a', pa, 'text', { check: 'check' });
        /* (b): four options in the paper's pattern, the key the one that says it loses every unit of time */
        const per = unitX[1].replace(/s$/, ''), every = new RegExp('every ' + per + '$');
        const kinds = pb.opts.map(z => /at the start$/.test(z) ? 'start' : /\btakes?\b/.test(z) && /\b1 [a-z]+|\$1\b/.test(z) ? 'turn'
          : /\b(added|gains|grows|rises|climbs|deeper)\b/.test(z) && every.test(z) ? 'add' : /\b(loses|burns|spends|eat|comes down|melt|goes down|shrinks)\b/.test(z) && every.test(z) ? 'lose' : '?');
        if (kinds.slice().sort().join() !== 'add,lose,start,turn') fail(seed, w + 'b', 'the options are not the paper\'s four: ' + pb.opts.join(' | '));
        if (kinds[pb.correct] !== (up ? 'add' : 'lose')) fail(seed, w + 'b', 'the key is not the amount ' + (up ? 'added' : 'lost') + ' every ' + per);
        pb.opts.forEach((z, k) => { words(seed, w + 'b', z); if (k === pb.correct) return; const r = U.judge.mc(pb, k); cnt('mc'); if (r.v !== 'wrong' || !r.what[0]) fail(seed, w + 'b', 'choice ' + k + ' not named'); words(seed, w + 'b', r.what[0]); });
        if (U.judge.mc(pb, pb.correct).v !== 'right') fail(seed, w + 'b', 'the key is not right');
        checkHelp(seed, w + 'b', pb, 'mc', { check: 'answer' });
      } else if (q === 7) {                              /* a slope triangle scaled up */
        const p = it.part, pl = readPlane(seed, w, figH, { bare: true }); if (!pl || !pl.tri) throw new Error('no triangle');
        const L = pl.lines[0].l, rise = R(Math.round(pl.tri.rise)), run = R(Math.round(pl.tri.run));
        if (!eqr(dv(rise, run), L[0])) fail(seed, w, 'the triangle\'s rise over run is not the line\'s slope');
        [pl.tri.p, pl.tri.q].forEach(P => { if (Math.abs(fl(L[0]) * P[0] + fl(L[1]) - P[1]) > 0.02) fail(seed, w, 'a corner of the slope triangle is off the line'); });
        if (Math.max(pl.tri.p[0], pl.tri.q[0]) > pl.win.x1 || Math.max(pl.tri.p[1], pl.tri.q[1]) > pl.win.y1) fail(seed, w, 'the drawn triangle leaves the grid');
        const mH = /horizontal side of (\d+)\./.exec(tx), mV = /vertical side of (\d+)\./.exec(tx), given = R((mH || mV)[1]);
        const ans = mH ? mu(given, dv(rise, run)) : mu(given, dv(run, rise));
        if (!isI(ans)) fail(seed, w, 'the side is not a whole number');
        if (!(fl(given) > pl.win.x1 - pl.win.x0 || fl(given) > pl.win.y1 - pl.win.y0)) fail(seed, w, 'the larger triangle fits on the drawn grid');
        if (eqr(ans, rise) || eqr(ans, run) || eqr(ans, given)) fail(seed, w, 'the answer is a printed number');
        held43(seed, w, { lines: [L], tri: kt(rise) + ',' + kt(run) });
        typeNum(seed, w, p, ans); checkHelp(seed, w, p, 'text', { check: 'check' });
      } else if (q === 8) {                              /* graph y = mx + b */
        const p = it.part, L = lineOf(mathSpans(stem)[0]); held43(seed, w, { lines: [L.l] });
        const G2 = p.grid; if (G2.x[0] !== -G2.x[1] || G2.y[0] !== -G2.y[1] || G2.x[1] > 8 || G2.y[1] > 8 || G2.x[1] < 6) fail(seed, w, 'the grid is not −6…6 or a fit no larger than −8…8: ' + G2.x + ' ' + G2.y);
        if (G2.xs !== 1 || G2.ys !== 1 || G2.xname !== 'x' || G2.yname !== 'y') fail(seed, w, 'the grid does not count by 1 with axes x and y');
        const gp = gridPts(L.l, { x0: G2.x[0], x1: G2.x[1], y0: G2.y[0], y1: G2.y[1], xs: 1, ys: 1 }); if (gp.length >= 3) tally.q8three++;
        if (gp.length < 3) fail(seed, w, 'only ' + gp.length + ' of the line\'s grid points in the window (three at least, ruling 15)');
        if (G2.x[1] > 6 && gridPts(L.l, { x0: -6, x1: 6, y0: -6, y1: 6, xs: 1, ys: 1 }).length >= 3) fail(seed, w, 'a larger grid than the line needs');
        checkLg(seed, w, p, L.l, { three: true }); checkHelp(seed, w, p, 'lgraph', { check: 'line' });
      } else if (q === 9) {                              /* a story: complete the table, graph it */
        const pa = it.parts[0], pb = it.parts[1], S9 = story9(tx), tb = readTable(figH), xs = tb[0].vals;
        if (tb[1].vals.some(v => v !== null)) fail(seed, w, 'the table\'s values are printed');
        if (xs[0][0] !== 0n || xs.length !== 4) fail(seed, w + 'a', 'the table does not start at 0 with three more');
        const m = S9.dn ? ng(S9.r) : S9.r, L = [m, S9.S], ys = xs.map(x => at(L, x)); if (S9.dn) tally.q9fall++;
        if (ys.some(v => sgn(v) < 0)) fail(seed, w + 'a', 'a value below 0');
        const B = U.view.boxes(pa); if (!B || B.length !== 4) fail(seed, w + 'a', 'not four boxes');
        else B.forEach((bx, i) => { const lab = plainOf(bx.pre); if (lab !== fmt(xs[i]) + ' ' + (eqr(xs[i], ONE) ? tb[0].name.replace(/s$/, '') : tb[0].name) + ':') fail(seed, w + 'a', 'box ' + (i + 1) + ' is labeled "' + lab + '"'); });
        if (JSON.stringify(U.keyText(pa)) !== JSON.stringify(ys.map(kt))) fail(seed, w + 'a', 'the key is ' + JSON.stringify(U.keyText(pa)) + ', the story gives ' + ys.map(kt));
        right(seed, w + 'a', pa, ys.map(kt)); right(seed, w + 'a', pa, ys.map(v => ' ' + kt(v) + ' ' + tb[1].name));
        right(seed, w + 'a', pa, ys.map(v => commaT(kt(v)))); rightBare(seed, w + 'a', pa, ys.map(v => '+' + kt(v)), 'a leading "+" in every box (ruling 16)');
        if (seed <= 40) pastes(seed, w + 'a', pa);
        C.F.fillTab.models(pa).forEach(z => { if (z.vs.every((v, k) => E.qeq(v, pa.ans[k]))) fail(seed, w + 'a', 'a named mistake gives the answer'); wrongNamed(seed, w + 'a', pa, z.vs.map(E.kstr), true); });
        wrongNamed(seed, w + 'a', pa, ys.map((v, i) => kt(i === 2 ? ad(v, ONE) : v)), false);
        notATry(seed, w + 'a', pa, ys.map((v, i) => i === 1 ? '' : kt(v))); notATry(seed, w + 'a', pa, ys.map((v, i) => i === 3 ? 'lots' : kt(v)));
        held43(seed, w, { lines: [L], story: [[S9.S, S9.r]] });
        checkHelp(seed, w + 'a', pa, 'text', { check: 'check' });
        /* (b): the story's grid: its names, its steps, the segment from the start to where it stops (or the grid's edge) */
        const G2 = pb.grid; if (G2.x[0] !== 0 || G2.y[0] !== 0) fail(seed, w + 'b', 'the story grid does not start at 0');
        if ([1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500].indexOf(G2.ys) < 0) fail(seed, w + 'b', 'the y-axis counts by ' + G2.ys);
        if (G2.xname.indexOf(tb[0].name) < 0 || G2.yname.indexOf(tb[1].name) < 0 || !/^time in /.test(G2.xname)) fail(seed, w + 'b', 'the axes are not named as the story: ' + G2.xname + ' / ' + G2.yname);
        /* a falling story ends where the amount reaches 0, which the student works out, with 1 to 3 spare columns after it; a growing
           one gives no end, so its graph runs over the whole window, 6 to 10 across: its domain is 0 to the right edge (the review's
           ruling 44). Over the top, 1 to 3 spare grid lines (ruling 21), so the key never ends at a corner */
        const xe = S9.dn ? dv(S9.S, S9.r) : R(G2.x[1]), topY = S9.dn ? S9.S : at(L, xe);
        if (!pb.domain || !eqr(R(pb.domain[0]), ZR) || !eqr(R(pb.domain[1]), xe)) fail(seed, w + 'b', 'the domain is ' + pb.domain + ', the story runs from 0 to ' + fmt(xe) + (S9.dn ? '' : ', the grid\'s right edge (ruling 44)'));
        if (!S9.dn && (fl(xe) < 6 || fl(xe) > 10)) fail(seed, w + 'b', 'a growing story\'s grid ends at x = ' + fmt(xe) + ', not 6 to 10');
        { const sx = G2.x[1] - fl(xe), sy = (G2.y[1] - fl(topY)) / G2.ys; if ((S9.dn ? !(sx >= 1 && (sx <= 3 || G2.x[1] === 6)) : sx !== 0) || !(sy >= 1 && sy <= 3 && Number.isInteger(sy))) fail(seed, w + 'b', 'the window has ' + sx + ' spare columns and ' + sy + ' spare grid lines, not ' + (S9.dn ? '1 to 3' : '0 (ruling 44)') + ' and 1 to 3 (ruling 21)'); }
        if ((S9.dn && Math.abs(G2.x[1] - fl(xe)) < 1e-9) || Math.abs(G2.y[1] - fl(topY)) < 1e-9) tally.q9corner++;
        checkLg(seed, w + 'b', pb, L, { story: true }); checkHelp(seed, w + 'b', pb, 'lgraph', { check: 'line' });
      } else if (q === 10) {                             /* a money equation: what each number means */
        const L = lineOf(mathSpans(stem)[0]), [m, b] = L.l, eqT = mathSpans(stem)[0];
        if (/\d\.\d(?!\d)|\d\.\d{3}/.test(eqT)) fail(seed, w, 'money with cents without two decimals: ' + eqT);
        if (L.y !== 'c') fail(seed, w, 'the equation is not for the cost c');
        held43(seed, w, { lines: [L.l], story: [[m, b]] });
        /* (a) and (b) ask the equation's numbers in the order written (ruling 7): b first in about half the sets */
        const [pa, pb] = it.parts, bFirst = /^c = [\d.,]+ [+-] /.test(plainOf(eqT).replace(/−/g, '-')); if (bFirst) tally.q10first++;
        const [na, nb] = bFirst ? [b, m] : [m, b];
        if (numR(plainOf(pa.stem)).join() !== na.join() || numR(plainOf(pb.stem)).join() !== nb.join()) fail(seed, w, 'the parts do not ask the equation\'s numbers in the order written');
        if (eqr(m, ONE) || b[0] === 0n) fail(seed, w, 'a slope of 1 or a y-intercept of 0: a number the equation does not print (ruling 17)');
        if (JSON.stringify(pa.opts) !== JSON.stringify(pb.opts)) fail(seed, w, 'the two parts do not have the same four meanings');
        const kinds = pa.opts.map(z => /^The amount each .+ adds to the cost$/.test(z) ? 'each' : /^The number of /.test(z) ? 'count' : /\b(one|1-[a-z]+|1 [a-z]+)\b/.test(z) ? 'one' : /(\bno |\b0 |before (?:the|any)\b)/.test(z) ? 'start' : '?');
        if (kinds.slice().sort().join() !== 'count,each,one,start') fail(seed, w, 'the meanings are not the paper\'s four: ' + pa.opts.join(' | '));
        if (kinds[pa.correct] !== (bFirst ? 'start' : 'each') || kinds[pb.correct] !== (bFirst ? 'each' : 'start')) fail(seed, w, 'the keys are not "each adds" for the slope and the start for the y-intercept');
        [pa, pb].forEach(p => { p.opts.forEach((z, k) => { words(seed, w + p.label, z); if (k === p.correct) return; const r = U.judge.mc(p, k); cnt('mc'); if (r.v !== 'wrong' || !r.what[0]) fail(seed, w + p.label, 'choice ' + k + ' not named'); words(seed, w + p.label, r.what[0]); });
          if (U.judge.mc(p, p.correct).v !== 'right') fail(seed, w + p.label, 'the key is not right'); checkHelp(seed, w + p.label, p, 'mc', { check: 'answer' }); });
      } else if (q === 11) {                             /* a story table with no pair for 0: its slope, with its unit; its start */
        const [pa, pb] = it.parts, tb = readTable(figH), xs = tb[0].vals, ys = tb[1].vals;
        const m = dv(sb(ys[1], ys[0]), sb(xs[1], xs[0])); for (let i = 1; i < xs.length; i++) if (!eqr(dv(sb(ys[i], ys[i - 1]), sb(xs[i], xs[i - 1])), m)) fail(seed, w, 'the table is not linear');
        if (new Set(xs.slice(1).map((x, i) => kt(sb(x, xs[i])))).size < 2) fail(seed, w, 'the steps in x are the same');
        if (xs.some(x => x[0] === 0n)) fail(seed, w, 'the table has a pair for x = 0');
        const b = sb(ys[0], mu(m, xs[0])); if (!(fl(b) > 0)) fail(seed, w, 'the start is not above 0');
        const rate = /^Find the slope, in (.+)\.$/.exec(plainOf(pa.stem)); if (!rate || plainOf(U.view.unit(pa)) !== rate[1]) fail(seed, w + 'a', 'the unit after the box is not the slope\'s, ' + (rate && rate[1]));
        if (!plainOf(U.view.unit(pb))) fail(seed, w + 'b', 'no unit after the box');
        if (rate && rate[1].indexOf(tb[0].name.replace(/s$/, '')) < 0) fail(seed, w + 'a', 'the rate\'s unit is not per ' + tb[0].name);
        held43(seed, w, { lines: [[m, b]], table: [xs, ys], story: [[ab(m), b]] });
        typeNum(seed, w + 'a', pa, m); checkHelp(seed, w + 'a', pa, 'text', { check: 'check' });
        typeNum(seed, w + 'b', pb, b); checkHelp(seed, w + 'b', pb, 'text', { check: 'check' });
        /* while (a) is not right, (b)'s help keeps (a)'s slope out of its lines */
        { const held = U.solution(pb, 'text', { prevOk: false }).map(l => plainOf(l.say)).join(' '); if (new RegExp('(?<![\\d.])' + fmt(m).replace(/[.]/g, '\\.') + ' ' + tb[1].name).test(held)) fail(seed, w + 'b', 'the help gives part (a)\'s slope while (a) is not right: ' + held.slice(0, 120)); }
      } else if (q === 12) {                             /* what does the slope mean? */
        const L = lineOf(mathSpans(stem)[0]), [m, b] = L.l, said = numR(/What does the slope, (-?[\d.]+), mean\?/.exec(tx)[1]);
        if (!eqr(said, m)) fail(seed, w, 'the slope named is not the coefficient');
        if (eqr(m, R(18, 10)) && eqr(b, R(32))) fail(seed, w, 'F = 1.8C + 32');
        if (sgn(m) < 0) tally.q12neg++;
        held43(seed, w, { lines: [L.l], story: [[ab(m), b]] });
        const xu = (/\b[a-z] (ounces|days|minutes|hours)\b/.exec(tx) || [])[1]; if (!xu) throw new Error('the story\'s x-unit is not read: ' + tx);
        const kinds = it.opts.map(z => { const t = z.replace(/−/g, '-'); let mm;
          if ((mm = new RegExp('^For every increase of 1 ' + xu.replace(/s$/, '') + ', the .+? (increases|decreases) (-?[\\d.]+)\\b').exec(t))) return eqr(numR(mm[2]), ab(m)) && (mm[1] === 'increases') === (sgn(m) > 0) ? 'key' : 'bad';
          if (/^For every increase of 1 /.test(t)) return 'turn';
          if ((mm = / is (-?[\d.]+) times /.exec(t))) return eqr(numR(mm[1]), ab(m)) ? 'prop' : 'bad';
          if ((mm = /^(?:At 0 [a-z]+|A weight of 0 ounces).*? (-?[\d.]+) [A-Za-z ]+\.$/.exec(t))) return eqr(numR(mm[1]), ab(m)) ? 'yint' : 'bad';
          return '?'; });
        if (kinds.slice().sort().join() !== 'key,prop,turn,yint') fail(seed, w, 'the options are not the paper\'s four: ' + it.opts.join(' | ') + ' → ' + kinds);
        it.opts.forEach((z, k) => { if (kinds[k] !== 'prop' && /\d\.?$/.test(z.replace(/\.$/, ''))) fail(seed, w, 'an option ends on a bare number, without its unit (ruling 35): ' + z); });
        if (kinds[it.correct] !== 'key') fail(seed, w, 'the key is not the change for every increase of 1');
        it.opts.forEach((z, k) => { words(seed, w, z); if (k === it.correct) return; const r = U.judge.mc(it, k); cnt('mc'); if (r.v !== 'wrong' || !r.what[0]) fail(seed, w, 'choice ' + k + ' not named'); words(seed, w, r.what[0]); });
        if (U.judge.mc(it, it.correct).v !== 'right') fail(seed, w, 'the key is not right');
        checkHelp(seed, w, it, 'mc', { check: 'answer' });
      } else if (q === 13) {                             /* the graph of a line → its equation */
        const p = it.part, pl = readPlane(seed, w, figH); if (!pl) throw new Error('no plane');
        if (pl.lines.length !== 1 || pl.labs.length !== 2) fail(seed, w, 'not one line and two named points');
        const A = pl.labs.map(z => z.P), L = pl.lines[0].l;
        A.forEach(P => { if (!eqr(at(L, P[0]), P[1])) fail(seed, w, 'a marked point is off the line'); });
        if (!A.some(P => P[0][0] === 0n)) fail(seed, w, 'no marked point on the y-axis');
        if (!sameL(thru(A[0], A[1]), L)) fail(seed, w, 'the marked points are not the line\'s');
        held43(seed, w, { lines: [L] });
        typeEq(seed, w, p, L, 'y', 'x'); checkHelp(seed, w, p, 'text', { check: 'check' });
        { const r = U.rungs(p, 'text', { prevOk: true }) || {}, s1 = (String(r.notice).match(/<svg[\s\S]*?<\/svg>/g) || [''])[0], s2 = (String((r.first || {}).say || '').match(/<svg[\s\S]*?<\/svg>/g) || [''])[0];
          if (!s1 || /class="xside/.test(s1)) fail(seed, w, 'Hint 1\'s picture draws the slope triangle (ruling 42: it marks b only)');
          if (!s2 || !/class="xside/.test(s2)) fail(seed, w, 'Hint 2\'s picture has no slope triangle (ruling 42)'); }
      } else if (q === 15) {                             /* two points → the equation */
        const p = it.part, P = pairsOf(tx); if (P.length !== 2) throw new Error('two points not read');
        if (P.some(Pt => Pt[0][0] === 0n)) fail(seed, w, 'a point is on the y-axis');
        const L = thru(P[0], P[1]); held43(seed, w, { lines: [L], pts: [[P[0], P[1]]] });
        typeEq(seed, w, p, L, 'y', 'x'); checkHelp(seed, w, p, 'text', { check: 'check' });
      } else if (q === 16) {                             /* a story with two moments → an equation in its own letters */
        const p = it.part, ask = /Write an equation for (?:the|her|its) [a-z ]*?([a-z]), in [a-z]+, .*?\b([a-z]) [a-z]+\.$/.exec(tx);
        if (!ask) throw new Error('the question\'s letters are not read: ' + tx);
        const story = tx.slice(0, tx.indexOf(' Write an equation'));
        const toks = [...story.matchAll(/(\$)?(\d[\d,]*(?:\.\d+)?)(-hour| [a-z]+)?/g)].map(z => ({ v: numR(z[2]), money: !!z[1], u: (z[3] || '').trim() }));
        const isX = z => !z.money && /^(-?hour|hours|minutes|weeks|sessions|months)$/.test(z.u.replace(/^-/, '')), xsT = toks.filter(isX), ysT = toks.filter(z => !isX(z));
        if (xsT.length !== 2 || ysT.length !== 2) throw new Error('the two moments are not read: ' + story);
        const Pa = [xsT[0].v, ysT[0].v], Pb = [xsT[1].v, ysT[1].v], L = thru(Pa, Pb);
        if (!(fl(L[1]) > 0) || !isI(L[0])) fail(seed, w, 'not a whole rate with a start above 0');
        tally.q16[ask[1] + ask[2]] = 1;
        if (plainOf(U.view.pre(p)) !== ask[1] + ' =') fail(seed, w, 'the box is not "' + ask[1] + ' ="');
        held43(seed, w, { lines: [L], story: [[Pa[0], Pa[1], Pb[0], Pb[1]], [ab(L[0]), L[1]]] });
        typeEq(seed, w, p, L, ask[1], ask[2]); checkHelp(seed, w, p, 'text', { check: 'check' });
      }
    } catch (e) { fail(seed, w, 'could not read it back: ' + e.message + (e.stack ? ' ' + e.stack.split('\n')[1] : '')); }
    if (DI) { E.partsOf(it).forEach(p => { if (it.type === 'mc' || it.type === 'multi') return;
        const B = U.view.boxes(p);
        DI.parts.push({ label: p.label, kind: p.kind, fam: p.fam, line: U.view.line(p), pre: U.view.pre(p), unit: U.view.unit(p), key: U.view.key(p), keyText: U.keyText(p),
          choices: p.kind === 'mc' ? null : U.choices(p), opts: p.opts || null, correct: p.correct == null ? null : p.correct,
          boxes: B ? B.map(b => plainOf((b.pre || '') + ' ▢ ' + (b.unit || '')).replace(/\s+/g, ' ').trim()) : null,
          grid: p.grid || null, lineSpec: p.line || null, domain: p.domain || null,
          sol: U.solution(p, p.kind === 'mc' ? 'mc' : p.kind === 'lgraph' ? 'lgraph' : 'text', { prevOk: true }).map(l => ({ say: l.say, ex: typeof l.ex === 'string' ? l.ex : null })),
          steps: U.walk(p, p.kind === 'mc' ? 'mc' : p.kind === 'lgraph' ? 'lgraph' : 'text', { prevOk: true }).filter(s => s.type === 'num').map(s => ({ ask: s.ask, ans: E.kstr(s.ans) })) }); });
      if (it.type === 'mc' || it.type === 'multi') DI.sol = U.solution(it, it.type).map(l => l.say);
      D.items.push(DI); }
  }));
  if (D) dump.push(D);
  if (process.env.U10_FAST && nfail) break;                     /* plant_check.py: the first set that fails is enough */
}
/* an equation part: the key, typed back as students write it, right; its form; its mistakes */
function typeEq(seed, w, p, L, Y, Xv) {
  const kl = lineOf(Y + ' = ' + (U.keyText(p) || '').replace(/-/g, '−')); if (!sameL(kl.l, L) || kl.x !== Xv && L[0][0] !== 0n) fail(seed, w, 'the key is ' + U.keyText(p) + ', the question gives ' + Y + ' = ' + fmt(L[0]) + Xv + ' + ' + fmt(L[1]));
  const [m, b] = L, mT = isI(m) ? (eqr(ab(m), ONE) ? (sgn(m) < 0 ? '-' : '') : kt(m)) : (sgn(m) < 0 ? '-' : '') + '(' + ab(m)[0] + '/' + m[1] + ')', bT = (sgn(b) < 0 ? ' - ' : ' + ') + kt(ab(b));
  const forms = [U.keyText(p), Y + ' = ' + U.keyText(p), Y + '=' + U.keyText(p).replace(/\s+/g, ''), kt(b) + (sgn(m) < 0 ? ' - ' : ' + ') + mT.replace(/^-/, '') + Xv];
  if (!isI(m)) forms.push((sgn(m) < 0 ? '-' : '') + ab(m)[0] + Xv + '/' + m[1] + bT, (sgn(m) < 0 ? '-' : '') + ab(m)[0] + '/' + m[1] + Xv + bT);
  if (!isI(m) && terminates(m)) forms.push(kt(m) + Xv + bT);
  forms.forEach(t => right(seed, w, p, t.replace(/\+ -/g, '- ')));
  /* the review's rulings on the reader: 1, the key with its thousands commas; 3, a slope greater than 1 as a mixed number; 14,
     the whole side in parentheses is right, an equation with the same letter on both sides is not read; 18, the key's line
     through a given point in point-slope form is the right line, not yet in slope-intercept form (Almost), and a named wrong
     line in that form is wrong with its words */
  if (/\d{4,}/.test(U.keyText(p))) right(seed, w, p, Y + ' = ' + commaT(U.keyText(p)));
  { const mx = mixedT(m); if (mx) { right(seed, w, p, Y + ' = ' + mx + Xv + bT); cnt('mixed'); } }
  /* ruling 3 the other way (R4, set 1 Q14: "y = 1 2/3x + 9" was right for (2/3)x + 9): 1 2/3 is 1 + 2/3, never 1 times 2/3 */
  if (!isI(m) && ab(m)[0] < ab(m)[1]) { const t = Y + ' = ' + (sgn(m) < 0 ? '-' : '') + '1 ' + ab(m)[0] + '/' + ab(m)[1] + Xv + bT, r = T(p, t); cnt('mixedNot');
    if (r.v === 'right') fail(seed, w, JSON.stringify(t) + ' is right: a mixed number read as a product (ruling 3)'); }
  right(seed, w, p, Y + ' = (' + U.keyText(p) + ')');
  if (Xv !== Y) notATry(seed, w, p, Xv + ' = ' + U.keyText(p));
  const given = p.fam === 'tableEq' ? p.xs.map((x0, k) => [[x0.n, x0.d], [p.ys[k].n, p.ys[k].d]]) : p.fam === 'graphEq' ? [p.P0, p.P1].map(P => P.map(q => [q.n, q.d])) : [p.P1, p.P2].map(P => P.map(q => [q.n, q.d]));
  const G1 = given.find(P => P[0][0] !== 0n) || given[0], psf = (L2, P) => { const mm = isI(L2[0]) ? kt(L2[0]) : '(' + kt(L2[0]) + ')';
    return Y + ' ' + (sgn(P[1]) < 0 ? '+ ' + kt(ab(P[1])) : '- ' + kt(P[1])) + ' = ' + mm + '(' + Xv + ' ' + (sgn(P[0]) < 0 ? '+ ' + kt(ab(P[0])) : '- ' + kt(P[0])) + ')'; };
  { const r = T(p, psf(L, G1)); cnt('forms'); if (r.v !== 'form' || !/not in slope-intercept form/.test(plainOf((r.what || []).join(' ')))) fail(seed, w, 'the key in point-slope form, ' + psf(L, G1) + ', is ' + r.v + ' (ruling 18: the Almost line)'); }
  /* ruling 5: a slope slip (the slope one more, b right) is checked at one of the question's own points that the typed line misses —
     never (0, b) unless the question gives it, never a point the line passes through, never "gives 9, not 9" (words() fails that) */
  { const zl = [ad(m, ONE), b], t = E.lineType({ m: rq(zl[0]), b: rq(zl[1]), dec: p.fam === 'storyEq' }, Xv), r = T(p, t), say = plainOf((r.what || []).join(' ')); cnt('slips');
    (r.what || []).forEach(z => words(seed, w + ' slip ' + JSON.stringify(t), z));
    if (r.v !== 'wrong') fail(seed, w, 'a slope slip, ' + JSON.stringify(t) + ', is ' + r.v);
    const ck = /Check with \((−?[\d.,/]+), (−?[\d.,/]+)\): your equation gives (−?[\d.,/]+), not (−?[\d.,/]+)\./.exec(say), num0 = v => { const q = E.qdec(v.replace(/−/g, '-').replace(/,/g, '')); return [q.n, q.d]; };
    if (ck) { cnt('slipChecks'); const P = [num0(ck[1]), num0(ck[2])];
      if (!given.some(G => eqr(G[0], P[0]) && eqr(G[1], P[1]))) fail(seed, w, 'a slope slip is checked at (' + ck[1] + ', ' + ck[2] + '), not one of the question\'s points (ruling 5)');
      if (eqr(at(zl, P[0]), P[1])) fail(seed, w, 'a slope slip is checked at (' + ck[1] + ', ' + ck[2] + '), a point the typed line passes through (ruling 5)');
      if (ck[3] === ck[4]) fail(seed, w, 'a slope slip\'s check says "gives ' + ck[3] + ', not ' + ck[4] + '" (ruling 5)'); } }
  if (seed <= 40) pastes(seed, w, p);
  C.F[p.fam].models(p).slice(0, 2).forEach(z => { const zl = [[z.m.n, z.m.d], [z.b.n, z.b.d]]; if (sameL(zl, L)) return; const Pz = [G1[0], at(zl, G1[0])];
    wrongNamed(seed, w, p, psf(zl, Pz), true); cnt('psWrong'); });
  if (!isI(m) && !terminates(m)) { const r1 = wrongNamed(seed, w, p, (Math.round(fl(m) * 10) / 10).toFixed(1) + Xv + bT, false); if (!/rounded/.test(plainOf(r1.what.join(' ')))) fail(seed, w, 'a slope rounded to tenths is not said to be rounded (ruling 14)'); }
  /* the same line not yet in slope-intercept form, and the right line in other letters: the kit's form verdict ("Almost") */
  { const r = T(p, '2(' + U.keyText(p) + ') - (' + U.keyText(p) + ')'); cnt('forms'); if (r.v !== 'form') fail(seed, w, 'the right line not in slope-intercept form is ' + r.v + ', not the form verdict'); (r.what || []).forEach(z => words(seed, w, z)); }
  if (Xv !== 'x') { const r = T(p, U.keyText(p).replace(new RegExp(Xv, 'g'), 'x')); cnt('forms'); if (r.v !== 'form') fail(seed, w, 'the right line in the letter x is ' + r.v + ', not the form verdict'); }
  C.F[p.fam].models(p).forEach(z => { const zl = [[z.m.n, z.m.d], [z.b.n, z.b.d]];
    if (sameL(zl, L)) fail(seed, w, 'a named mistake gives the answer');
    wrongNamed(seed, w, p, E.lineType({ m: z.m, b: z.b, dec: p.fam === 'storyEq' }, Xv), true); });
  if (!isI(m) && !terminates(m)) { const r = wrongNamed(seed, w, p, dec2(m) + Xv + bT, false); if (!/rounded/.test(plainOf(r.what.join(' ')))) fail(seed, w, 'a rounded slope is not said to be rounded'); }
  if (Y !== 'y') wrongNamed(seed, w, p, Xv + ' = ' + kt(m) + Y + bT, true);
  /* ruling 25: a money story's key with a dollar sign, or with "dollars" after it, is right */
  if (p.sto && p.sto.money) { right(seed, w, p, Y + ' = ' + U.keyText(p).replace(/(\d+(?:\.\d+)?)$/, '$$$1')); right(seed, w, p, U.keyText(p) + ' dollars'); cnt('moneyForms'); }
  ['y = 2x^2', 'y < 2x', 'banana', '= ='].forEach(t => notATry(seed, w, p, t));
  if (T(p, '').v !== 'blank') fail(seed, w, 'an empty box is not blank');
}
fs.writeFileSync(path.join(__dirname, 'dump.json'), JSON.stringify({ TITLES: E.TITLES, sets: dump }));
/* ruling 53 (28 Nov 2026): no table is built as the unit loads — each the first time a question needs it, then kept (before, the
   load took 434 ms of CPU, and the site's build refused the online test). In a fresh Node, require('./unit.js') takes under 20 ms
   of CPU, and that with one generate() under 100 (the target is 60): CPU time (process.cpuUsage, which a busy machine does not
   stretch), the least of 5 fresh processes, for three sets */
const LOAD = (() => { const { execFileSync } = require('child_process'), at = JSON.stringify(path.join(__dirname, 'unit.js'));
  const probe = seed => 'const t = () => { const c = process.cpuUsage(); return (c.user + c.system) / 1000; }; const a = t(); const U = require(' + at + '); const b = t(); U.generate(' + seed + '); console.log(JSON.stringify([b - a, t() - a]));';
  let req = Infinity, both = 0, worst = 0;
  [1, 4821, 20000].forEach(seed => { const r = Array.from({ length: 5 }, () => JSON.parse(execFileSync(process.execPath, ['-e', probe(seed)], { encoding: 'utf8' })));
    req = Math.min(req, ...r.map(z => z[0])); const b = Math.min(...r.map(z => z[1])); if (b > both) { both = b; worst = seed; } });
  if (req >= 20) fail('all', 'load', 'require(\'./unit.js\') takes ' + req.toFixed(1) + ' ms of CPU in a fresh Node (the least of 5; ruling 53: under 20 — a table built as the unit loads?)');
  if (both >= 100) fail('all', 'load', 'require(\'./unit.js\') and one generate() (set ' + worst + ') take ' + both.toFixed(1) + ' ms of CPU in a fresh Node (the least of 5; ruling 53: under 100)');
  return 'require(\'./unit.js\') ' + req.toFixed(1) + ' ms of CPU, with one generate() ' + both.toFixed(1) + ' ms at most (sets 1, 4821, 20000; the least of 5 fresh Nodes each; ruling 53: under 20 and 100)'; })();
/* across the sets: about one Q1 in four proportional; the key of Q3 in every place, as dots and as a line; Q2 with two and three
   right; Q5's steps unequal in about half; Q8 with three grid points in most; Q9 falling and growing; Q12 negative and positive;
   Q14 with and without a pair at x = 0; Q16 in several stories' letters */
{ const share = tally.prop / tally.q1; if (NSETS >= 300 && (share < 0.18 || share > 0.34)) fail('all', 'Q1', Math.round(share * 100) + '% proportional, not about one in four');
  if (NSETS >= 300) { if (Object.keys(tally.q3key).length !== 4) fail('all', 'Q3', 'the key is not in every place: ' + JSON.stringify(tally.q3key));
    if (tally.q3dots < NSETS * 0.25 || tally.q3dots > NSETS * 0.75) fail('all', 'Q3', 'the key is dots in ' + tally.q3dots + ' of ' + NSETS);
    if (!tally.q2n[2] || !tally.q2n[3]) fail('all', 'Q2', 'not both two and three right: ' + JSON.stringify(tally.q2n));
    if (tally.q5unequal < NSETS * 0.3 || tally.q5unequal > NSETS * 0.7) fail('all', 'Q5', 'unequal steps in ' + tally.q5unequal + ' of ' + NSETS);
    if (tally.q8three < NSETS) fail('all', 'Q8', 'three grid points in only ' + tally.q8three + ' of ' + NSETS);
    if (tally.q9corner > NSETS * 0.15) fail('all', 'Q9b', 'the key ends at the window\'s edge in ' + tally.q9corner + ' of ' + NSETS + ' (ruling 21: under 15%)');
    if (tally.q6rise < NSETS * 0.25 || tally.q6rise > NSETS * 0.45) fail('all', 'Q6', 'rising in ' + tally.q6rise + ' of ' + NSETS + ', not about one in three');
    if (tally.q1rise < NSETS * 0.4 || tally.q1rise > NSETS * 0.6) fail('all', 'Q1', 'a rising table in ' + tally.q1rise + ' of ' + NSETS + ', not 40% to 60% (ruling 43 of the review)');
    { const th = (tally.q1kind[3] || 0) / NSETS, wh = (tally.q1kind[1] || 0) / NSETS; if (th < 0.14 || th > 0.3 || wh < 0.45 || wh > 0.65) fail('all', 'Q1', 'a whole rate in ' + Math.round(wh * 100) + '% of sets and a third in ' + Math.round(th * 100) + '%, not the mix drawn (about 54% and 22%; ruling 50)'); }
    if (tally.q3cdUp < NSETS * 0.6) fail('all', 'Q3', 'the dots with a constant rate rise in ' + tally.q3cdUp + ' of ' + NSETS + ', not most (60% or more; ruling 47)');
    if (tally.q3key1 > NSETS * 0.3) fail('all', 'Q3', 'the key\'s slope is 1 in ' + tally.q3key1 + ' of ' + NSETS + ' (30% at most; ruling 47)');
    if (tally.q10first < NSETS * 0.4 || tally.q10first > NSETS * 0.6) fail('all', 'Q10', 'b first in ' + tally.q10first + ' of ' + NSETS + ', not about half');
    if (tally.q9fall < NSETS * 0.25 || tally.q9fall > NSETS * 0.75) fail('all', 'Q9', 'falling in ' + tally.q9fall + ' of ' + NSETS);
    if (tally.q12neg < NSETS * 0.2 || tally.q12neg > NSETS * 0.7) fail('all', 'Q12', 'a negative slope in ' + tally.q12neg + ' of ' + NSETS);
    if (tally.q14has0 < NSETS * 0.3 || tally.q14has0 > NSETS * 0.7) fail('all', 'Q14', 'a pair at x = 0 in ' + tally.q14has0 + ' of ' + NSETS);
    if (Object.keys(tally.q16).length < 5) fail('all', 'Q16', 'only ' + Object.keys(tally.q16).length + ' pairs of letters'); } }
console.log(counts.sets + ' sets: ' + (counts.axisGaps || 0) + ' gaps between axis numbers, 2 units or more (ruling 49), ' + (counts.keyPairs || 0) + ' pairs of a key\'s grid points judged right (ruling 44), ' + (counts.figLabels || 0) + ' figure labels off the axis numbers (' + (counts.runsOnAxis || 0) + ' runs on the x-axis numbered inside), ' + (counts.namesPaired || 0) + ' names nearest their own dots, ' + (counts.keys || 0) + ' keys typed back, ' + (counts.mistakes || 0) + ' mistakes typed and ' + (counts.unread || 0) + ' unreadable answers (' + (counts.pastes || 0) + ' of them 50,001-character pastes, each read at once), ' + (counts.slips || 0) + ' slope slips (' + (counts.slipChecks || 0) + ' checked at a point of the question\'s own), ' + (counts.mixedNot || 0) + ' whole numbers before a fraction never a product, ' + (counts.lines || 0) + ' worked lines, ' +
  (counts.steps || 0) + ' Hint steps (' + (counts.stepsums || 0) + ' sums worked), ' + (counts.claims || 0) + ' arithmetic claims in ' + (counts.texts || 0) + ' texts, ' + (counts.planes || 0) + ' planes (' + (counts.plines || 0) + ' lines, ' + (counts.points || 0) + ' points, ' + (counts.triangles || 0) + ' triangles), ' +
  (counts.graphs || 0) + ' small graphs, ' + (counts.tables || 0) + ' tables, ' + (counts.mc || 0) + ' wrong choices named, ' + (counts.lgraph || 0) + ' lines to graph (' + (counts.lgwrong || 0) + ' named wrong lines), ruling 43 held on ' + (counts.r43 || 0) +
  ' questions, ' + (counts.cards || 0) + ' glossary cards (' + (counts.cardFacts || 0) + ' claims proved, ' + (counts.watchItems || 0) + ' Watch out items, ' + ((counts.cardPlanes || 0) + (counts.cardTables || 0) + (counts.cardTris || 0)) + ' pictures read back, ' + (counts.cardLines || 0) + ' lines their own; ' + (counts.helpPics || 0) + ' help pictures inside their edges, ' + (counts.labelBoxes || 0) + ' labels centered on boxes that hug them; ' + counts.glines + ' example lines kept off the page); Q1 proportional ' + Math.round(100 * tally.prop / tally.q1) + '%, Q3 key places ' + JSON.stringify(tally.q3key) + '; ' + NDUMP + ' sets written to dump.json' + (LGN ? '' : ' (no kit lgraph.js yet: the lines to graph checked by this file\'s own geometry)'));
console.log('load: ' + LOAD);
if (nfail) { console.log(nfail + ' PROBLEMS'); fails.forEach(f => console.log('  ' + f)); process.exit(1); }
console.log('u10_check: ALL CHECKS PASS');
