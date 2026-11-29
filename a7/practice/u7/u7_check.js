/* A7 Unit 7 practice: every generated question read back from its PRINTED WORDS and its DRAWN FIGURES, and worked again here
   with this file's own reader and its own exact arithmetic (nothing of the engine's solver is used), as Unit 10's u10_check.js.
     node u7_check.js [sets=3000] [dumped=1500]
   For every set: the test's shape (section titles and points read from build/u7/unit.py: 15 questions, 20 points) and each
   question's words against the paper's (THE PAPER'S SHAPE AND WORDS, below); every table, plane and small graph read back from
   its HTML and SVG (every line from its own k, its ends on the window's edge; every point where its numbers say, its name the same
   numbers; every axis number where it says, each axis counting by its own step, none touching another; a grid square big enough
   for a phone); every key worked again from what is printed (a table's y ÷ x; a graph's marked points; the line through "a every
   b"; which of four graphs is y = kx on its scaled axes; a select-all's tables, graphs and descriptions; the pair that does not
   fit; an equation from a table, a graph, a story; the story's equation solved for the other letter; the table from an equation;
   two constants compared; a value past the grid) and typed back in several forms, right (its commas, a leading "+", a mixed
   number, "$" and its unit words, an equation's every equivalent form); every modelled mistake typed, wrong and named ("That is
   what you get if you"); follow-through (ruling 19) from a wrong part (a); boxes left empty or holding words never a try; every
   worked line, Hint step, Why and reason read: every arithmetic claim in a sentence true, no ×, no "slope" or "y-intercept" (the
   unit's standing decision 1), no plural after 1, no token left; every Hint number step's answer the arithmetic it asks and
   never stated in its own hint; every Hint choice one right option and a reason for each wrong one; Hint 1, Hint 2 (with its
   Why) and Hint 3 (ending in its check) for every part; the line to graph (Q1(b): the kit's contract, the key's points on grid
   intersections, its named wrong lines drawn across the window and each named in the unit's words, every verdict in the unit's
   words; Hint 1 marks only the origin, Hint 2 adds the given pair, no line before Hint 3; Hint 3's check point never one of
   part (a)'s x-values); ruling 43 (shown.js: no lesson's, the review's or the paper's line, point pair, table or story on the
   page); the glossary (every card's fields and lengths, its Watch out to the lead's rule, its example's arithmetic, its pictures
   read back onto its words, its lines never a question's on the page); ruling 53 (require('./unit.js') under 20 ms of CPU and one
   generate() under 100 ms, each the least of three fresh processes). dump.json goes to verify.py, the sympy oracle. */
'use strict';
const E = require('./engine.js'), C = require('./coach.js'), U = require('./unit.js'), X = require('../kit/explain.js'), LG = require('../kit/lgraph.js');
const fs = require('fs'), path = require('path'), cp = require('child_process');
const NSETS = +(process.argv[2] || 3000), NDUMP = Math.min(NSETS, +(process.argv[3] || 1500)), FAST = !!process.env.U7_FAST;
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
  const v = (m = /^\(\((\d+)\)\/\((\d+)\)\)$/.exec(s)) ? R(m[1], m[2]) : (m = /^\(?(\d+)\/(\d+)\)?$/.exec(s)) ? R(m[1], m[2]) : dec(s); return neg ? ng(v) : v; };
const fmt = a => E.numStr(rq(a));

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
/* "c = 8.5n" → {y: 'c', x: 'n', k: [m], b} (one letter on the right) */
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
const pairsOf = t => [...String(t).replace(/−/g, '-').matchAll(/\((-?[\d.,/]+), (-?[\d.,/]+)\)/g)].map(m => [numR(m[1]), numR(m[2])]);
const at = (l, x) => ad(mu(l[0], x), l[1]);
const sameL = (a, b) => eqr(a[0], b[0]) && eqr(a[1], b[1]);

/* ------------------------------------------------------------------ the words: every claim true, nothing broken */
const UNITS1 = 'hours|minutes|days|weeks|months|seconds|centimeters|inches|feet|yards|pounds|tons|gallons|liters|cups|miles|meters|millimeters|milliliters|kilograms|grams|ounces|units|squares|bags|boxes|bottles|beats|rolls|envelopes|muffins|postcards|lawns|posters|smoothies|students|loaves|games';
function words(seed, w, h) {
  if (h == null || h === '') return;
  const t = plainOf(h); cnt('texts');
  if (/×/.test(t)) fail(seed, w, 'a × for multiplication: ' + t.slice(0, 140));
  if (/\[\[|\]\]|undefined|NaN|\bnull\b|Infinity|\[object/.test(t)) fail(seed, w, 'a broken word: ' + t.slice(0, 160));
  /* the unit's standing decision 1: "slope" and "y-intercept" are on no page of Unit 7 */
  if (/\bslopes?\b|y-intercept|\bintercept\b/i.test(t) || /\bslopes?\b|y-intercept/i.test(String(h))) fail(seed, w, '"slope" or "y-intercept" on a Unit 7 page: ' + t.slice(0, 140));
  { const m = /\b([A-Za-z]{3,}) \1\b/.exec(t); if (m) fail(seed, w, 'a word doubled: "' + m[0] + '" in ' + t.slice(0, 120)); }
  { const m = new RegExp('(?<![\\d.,/])1 (' + UNITS1 + ')\\b').exec(t); if (m) fail(seed, w, 'a plural after 1: "' + m[0] + '"'); }
  if (/\b[Aa] (8|11|18|80|800)\b|\ba hour\b|\ban (pound|foot|yard|mile|gallon|ton)\b/.test(t)) fail(seed, w, 'an article that does not fit: ' + t.slice(0, 100));
  /* the review's ruling 39: a count of things names its noun ("the cost of 3 pounds", "with one topping"), never "the cost of 3 is" */
  { const m = /\b(?:cost|price|pay|weight|distance|height|length) (?:of|for|with) (?:one|two|three|\d[\d,]*(?:\.\d+)?)(?= is\b| are\b| costs?\b|[,.:;]|$)|\bwith (?:one|\d[\d,]*) (?:is|costs?)\b/.exec(t);
    if (m) fail(seed, w, 'a count without its noun (ruling 39): "' + m[0] + '" in ' + t.slice(0, 120)); }
  /* the review's rulings (Unit 10, 28 Nov 2026). 12: a whole number of 1,000 or more carries its comma, and no sentence starts with a
     numeral; 5: no check that says "gives 9, not 9"; 10: a screen reader's text writes a negative with the minus sign; 4: a
     fraction is spoken "x over 7"; 38: never an "=" between two equal writings */
  { const tt = String(h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), m = /(?<![\d.,/])\d{4,}(?!\d)/.exec(tt); if (m) fail(seed, w, 'a number of 1,000 or more without its comma (ruling 12): "' + m[0] + '" in ' + tt.replace(/\s+/g, ' ').slice(0, 120)); }
  t.split(/(?<=[.!?])\s+/).forEach(sn => { if (/^\d/.test(sn) && /[.!?]$/.test(sn) && /[A-Za-z]{3,}/.test(sn)) fail(seed, w, 'a sentence starts with a numeral (ruling 12): ' + sn.slice(0, 100)); });
  { const m = /gives (−?\d[\d,]*(?:\.\d+)?(?:\/\d+)?), not \1(?![\d.,/])/.exec(t); if (m) fail(seed, w, 'a check that says "' + m[0] + '" (ruling 5)'); }
  for (const m of t.matchAll(/= ([^=]+?) = ([^=]+?)(?=$|[,;] |\.(?:\s|$)| so | and | which |, )/g)) { if (m[1].trim() === m[2].trim() && /\d/.test(m[1])) fail(seed, w, 'an "=" between two equal writings (ruling 38): "= ' + m[1].trim() + ' = ' + m[2].trim() + '"'); }
  for (const a of String(h).matchAll(/aria-label="([^"]*)"/g)) { if (/(?<![\w])-\d/.test(a[1])) fail(seed, w, 'a screen reader\'s text with a hyphen for minus (ruling 10): ' + a[1].slice(0, 100)); }
  for (const z of String(h).matchAll(/<span class="m" role="img" aria-label="([^"]*)">([\s\S]*?)<\/span>(?=\s|[.,:;)!?]|$|<)/g)) { const nfr = (z[2].match(/class="fr"/g) || []).length; if (nfr && (z[1].match(/ over /g) || []).length < nfr) fail(seed, w, 'a fraction not spoken with "over" (ruling 4): ' + z[1]); }
  /* money with cents has two decimals (house rule): "$4.5" or "$0.3" never */
  { const m = /\$\d[\d,]*\.\d(?!\d)/.exec(t); if (m) fail(seed, w, 'money with one decimal: ' + m[0]); }
  /* a chain of numeric expressions joined by =, with no letter touching it (a full stop ends a sentence, never a decimal point) */
  const s = t.replace(/−/g, '-').replace(/\$/g, '').replace(/\.(?=\s|$)/g, ';');
  const re = /[\d.()+\-*/·÷,\s]*\d[\d.()+\-*/·÷,\s=]*/g; let m;
  while ((m = re.exec(s))) { for (const run0 of m[0].split(/,\s+/)) {
    const run = run0.replace(/,(?!\d{3}(?!\d))/g, ' ').replace(/\s+,|,\s+/g, ' '); if (run.indexOf('=') < 0) continue;
    const before = s.slice(0, m.index).replace(/\s+$/, ''), after = s.slice(m.index + m[0].length);
    if (/(^|[^A-Za-z])[A-Za-z]$|[□’']$/.test(before) || /^[A-Za-z□](?![A-Za-z])/.test(after.replace(/^\s+/, ''))) continue;
    const segs = run.split('=').map(x => x.trim().replace(/^[(]+(?=[^)]*$)/, '').replace(/(?<=^[^(]*)[)]+$/, ''));
    if (segs.some(x => !x)) continue;
    let vals; try { vals = segs.map(x => { const p = readPoly(x); if (p.size > 1 || (p.size === 1 && !p.has(''))) throw 0; return coef(p, ''); }); } catch (e) { continue; }
    cnt('claims');
    if (!vals.every(v => eqr(v, vals[0]))) fail(seed, w, 'a claim is false: ' + run.trim() + '  «' + t.slice(0, 160) + '»');
  } }
  /* claims in words: "y ÷ x is V for (X, Y)", "y ÷ x is V for every pair" against the pairs named */
  const s2 = t.replace(/−/g, '-'), N = '(-?\\d[\\d,]*(?:\\.\\d+)?(?:/\\d+)?)';
  for (const z of s2.matchAll(new RegExp('y ÷ x is ' + N + ' for \\(' + N + ', ' + N + '\\)', 'g'))) { cnt('claims'); if (!eqr(dv(numR(z[3]), numR(z[2])), numR(z[1]))) fail(seed, w, 'a claim is false: ' + z[0]); }
}
const named = r => /That is what you get if you/.test((r && r.what || []).join(' '));

/* ------------------------------------------------------------------ the test's shape and words, from its spec */
const SPEC = fs.readFileSync(path.join(__dirname, '..', '..', 'build', 'u7', 'unit.py'), 'utf8');
const SECTS = (() => { const i = SPEC.indexOf('def _sections('); return [...SPEC.slice(i).matchAll(/dict\(title="([^"]+)", benchmark="(MA\.\d\.AR\.\d\.\d)", items=_ar\d\d\(\)\)/g)].map(m => ({ title: m[1], bm: m[2] })); })();
if (SECTS.length !== 6) { console.log('could not read the test\'s six section titles from unit.py'); process.exit(1); }
const TRACK = JSON.parse((/tracker=(\{[^}]*\})/.exec(SPEC) || [])[1] || '{}');
/* >>> THE PAPER'S SHAPE AND WORDS, BY HAND — update here when unit.py's practice paper changes. The section titles above are read
   from unit.py; `paper` is a phrase of unit.py's question (it must still be there — if the paper is reworded this check fails and
   says which, so this table is brought up to date), `page` the pattern the page's words must follow (its numbers its own).
   Q8(b) is said for one box (the lead: "(b) a number"), so its words follow the paper's question, not its exact sentence. <<< */
const WANT = { items: '3,3,2,1,4,2', points: SECTS.map(s => TRACK[s.bm]).join(','), types: 'parts,mc,mc|solo,parts,solo|multi,parts|mc|solo,solo,parts,solo|parts,solo',
  words: [
    [1, 'costs the same amount per yard, and', /^[A-Z][a-z ]+ costs? the same amount per [a-z]+, and [\d,]+ [a-z]+ cost \$[\d,]+\.\d\d\.$/],
    [2, 'Which graph shows the relationship?', /^The equation [a-z] = .+ gives the [a-z]+ [a-z], (?:in [a-z]+, )?.+ in [a-z] [a-z]+\. Which graph shows the relationship\?$|^The equation [a-z] = .+ gives the .+\. Which graph shows the relationship\?$/],
    [3, 'each move at a constant speed. The graph shows the distance each robot travels, in meters, versus the time, in seconds. Which line shows the robot that travels', /^Four [a-z -]+ each move at a constant speed\. The graph shows the distance each [a-z -]+ travels, in [a-z]+, versus the time, in seconds\. Which line shows the [a-z -]+ that travels \d+(?:\.\d+)? [a-z]+ every \d+(?:\.\d+)? seconds\?$/],
    [4, 'What is the constant of proportionality, in pages per minute?', /^.+\. The table shows how many .+\. What is the constant of proportionality, in [a-z]+ per [a-z]+\?$/],
    [5, 'The graph shows the cost, in dollars, of apples versus their weight, in pounds.', /^The graph shows (?:the cost, in dollars, of [a-z ]+ versus (?:their|its) (?:weight|length), in [a-z]+|the (?:weight|length), in [a-z]+, of [a-z ]+ versus (?:their|its) cost, in dollars)\.$/],   /* either quantity may be y (decision 4; Unit 7's review, ruling 6) */
    [6, 'A table is shown. y is proportional to x. What is the constant of proportionality?', /^A table is shown\. y is proportional to x\. What is the constant of proportionality\?$/],
    [7, 'Select all the relationships that are proportional.', /^Select all the relationships that are proportional\.$/],
    [8, 'The table shows the cost of different amounts of gas.', /^The table shows the cost of different [a-z ]+\.$/],
    [9, 'The graph shows two relationships, A and B. Both relationships are linear. Which relationship is also proportional?', /^The graph shows two relationships, A and B\. Both relationships are linear\. Which relationship is also proportional\?$/],
    [10, 'What equation gives c in terms of n?', /^The table shows the [a-z]+ [a-z], in [a-z]+, .+\. What equation gives [a-z] in terms of [a-z]\?$/],
    [11, 'A graph of a proportional relationship is shown. What is the equation of the relationship?', /^A graph of a proportional relationship is shown\. What is the equation of the relationship\?$/],
    [12, 'is paid the same amount for each hour he works.', /^.+\.$/],
    [13, 'Complete the table.', /^The equation [a-z] = [\d.]+[a-z] gives .+\. Complete the table\.$/],
    [14, 'travel at constant speeds. The table shows Train', /^Two [a-z ]+ travel at constant speeds\. The table shows [A-Z][a-z]+ A’s distances\. The graph shows [A-Z][a-z]+ B’s\.$/],
    [15, 'At this rate, how many minutes will it take to pump 30 liters?', /^.+ at a constant (?:rate|pace)\. The graph shows .+\. At this rate, how many [a-z]+ will it take .+\?$/]],
  parts: [[1, 'a', 'Complete the table.', /^Complete the table\.$/], [1, 'b', 'Graph the relationship on the grid.', /^Graph the relationship on the grid\.$/],
    [5, 'a', 'What is the constant of proportionality?', /^What is the constant of proportionality\?$/], [5, 'b', 'What does the constant of proportionality tell you?', /^What does the constant of proportionality tell you\?$/],
    [8, 'a', 'Is the cost proportional to the number of gallons?', /^Is the cost proportional to the number of [a-z]+\?$/],
    [8, 'b', 'If the cost is not proportional, ', /^If the cost is not proportional, one cost would have to change\. What should that cost be\? If it is proportional, write “none”\.$/],
    [12, 'a', 'Write an equation for his earnings e, in dollars, after h hours.', /^Write an equation for .+ [a-z](?:,| it) .+\.$/], [12, 'b', 'Solve your equation for h, the hours it takes him to earn e dollars.', /^Solve your equation for [a-z], .+\.$/],
    [14, 'a', 'constant of proportionality, in miles per hour?', /^What is each [a-z ]+’s constant of proportionality, in miles per hour\?$/], [14, 'b', 'how many more miles has the faster train traveled?', /^After \d+ hours, how many more miles has the faster [a-z ]+ traveled\?$/]] };
{ const gone = WANT.words.map(x => x[1]).concat(WANT.parts.map(x => x[2])).filter(ph => SPEC.indexOf(ph) < 0);
  if (gone.length) { console.log('unit.py\'s practice paper no longer says: ' + gone.map(z => '"' + z + '"').join(', ') + ' — update THE PAPER\'S SHAPE AND WORDS in u7_check.js'); process.exit(1); } }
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
  const P = pairsOf(plainOf(h)); for (let i = 0; i + 1 < P.length; i++) if (!eqr(P[i][0], P[i + 1][0])) GPTS.add(pk(P[i], P[i + 1])); }); });
const GCARD = new Set(GLINES);
/* the help's own example pictures (help.js: Q5(b)'s y = 5x table; Q3's 5 every 3 or 7 every 4), which no question may ask either */
[[R(5), ZR], [R(5, 3), ZR], [R(7, 4), ZR]].forEach(l => GLINES.add(lk(l)));
function held43(seed, w, o) { cnt('r43');
  (o.lines || []).forEach(l => { if (SHS.lines.has(lk(l))) fail(seed, w, 'ruling 43: a lesson, the review or the paper shows the line y = ' + fmt(l[0]) + 'x + ' + fmt(l[1]));
    if (GLINES.has(lk(l))) fail(seed, w, 'the glossary\'s or the help\'s own example line is a question here: y = ' + fmt(l[0]) + 'x + ' + fmt(l[1])); });
  (o.pts || []).forEach(([P, Q2]) => { if (SHS.pts.has(pk(P, Q2))) fail(seed, w, 'ruling 43: a lesson, the review or the paper shows these two points'); if (GPTS.has(pk(P, Q2))) fail(seed, w, 'the glossary\'s own example points are a question here'); });
  if (o.table && SHS.tables.has(tk(o.table[0], o.table[1]))) fail(seed, w, 'ruling 43: a lesson, the review or the paper shows this table');
  (o.story || []).forEach(nums => { if (story43(nums)) fail(seed, w, 'ruling 43: a lesson, the review or the paper tells this story: ' + nums.map(kt)); });
  (o.curves || []).forEach(a => { if (SHS.curves.has(kt(a))) fail(seed, w, 'ruling 43: a lesson shows this curve'); }); }

/* ------------------------------------------------------------------ the figures, read back from their HTML and SVG */
function readTables(html) {
  return [...String(html || '').matchAll(/(?:<figure class="tt"><figcaption>([^<]*)<\/figcaption>)?<table class="vt">([\s\S]*?)<\/table>/g)].map(t => { cnt('tables');
    return { title: t[1] || '', rows: [...t[2].matchAll(/<tr><th scope="row">([\s\S]*?)<\/th>([\s\S]*?)<\/tr>/g)].map(r => ({ name: plainOf(r[1]),
      raw: [...r[2].matchAll(/<td(?: class="([^"]*)")?>([\s\S]*?)<\/td>/g)].map(c => c[1] === 'tblank' ? null : plainOf(c[2])),
      vals: [...r[2].matchAll(/<td(?: class="([^"]*)")?>([\s\S]*?)<\/td>/g)].map(c => c[1] === 'tblank' ? null : numR(plainOf(c[2]))) })) }; });
}
const tbw = (s, fs) => String(s).length * fs * 0.6 + 4;
const meets = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
function segHits(sg, bx) { for (let i = 0; i <= 60; i++) { const t = i / 60, x = sg[0] + (sg[2] - sg[0]) * t, y = sg[1] + (sg[3] - sg[1]) * t; if (x > bx[0] && x < bx[0] + bx[2] && y > bx[1] && y < bx[1] + bx[3]) return true; } return false; }
/* a coordinate plane: its window (x0 x1 y0 y1 xs ys), lines (data-line letters), points, names, numbers and letters */
/* the Unit 7 review's ruling 15 (29 Nov 2026): a drawn line in words, the same for every line — through (0, 0) where it passes there
   (else where it starts on the grid's edge), and where it leaves the grid; a point exact where it sits on numbered lines, else the
   coordinate that is not the edge to a tenth with "about"; never "drawn" alone, never a fraction with a slash */
function lineWords15(seed, w, t, l, win, ev) {
  cnt('lines15'); const N = v => Number(String(v).replace(/,/g, '').replace(/−/g, '-'));
  if (/\d\/\d/.test(t)) fail(seed, w, 'a slash in a line\'s words (ruling 15): ' + t.slice(0, 120));
  const V = '(-?\\d[\\d,]*(?:\\.\\d+)?)', m = new RegExp('(?:passes through \\(' + V + ', ' + V + '\\)|starts on the ([xy])-axis, at ([xy]) = about ' + V + ') and leaves the grid (?:at \\(' + V + ', ' + V + '\\)|through (the top|the right edge|the y-axis|the x-axis), at ([xy]) = about ' + V + ')').exec(t);
  if (!m) { fail(seed, w, 'a line\'s words are not where it starts and leaves the grid (ruling 15): ' + t.slice(0, 140)); return; }
  const mm = fl(l[0]), bb = fl(l[1]), { x0, x1, y0, y1, xs, ys } = win, yAt0 = x => mm * x + bb, xAt0 = y => (y - bb) / mm;
  const onN = (v, o, st) => Math.abs((v - o) / st - Math.round((v - o) / st)) < 1e-9, exact = P => onN(P[0], x0, xs * ev[0]) && onN(P[1], y0, ys * ev[1]);
  const st = bb >= y0 - 1e-9 && bb <= y1 + 1e-9 ? [x0, bb] : [xAt0(y0), y0], yR = yAt0(x1), ex = yR <= y1 + 1e-9 ? [x1, yR] : [xAt0(y1), y1];
  const near = (a, b) => Math.abs(a - b) <= 0.05 + 1e-6;
  if (m[1] != null) { if (!near(N(m[1]), st[0]) || !near(N(m[2]), st[1]) || !exact(st)) fail(seed, w, 'a line\'s first point is not where it starts on the grid, on numbered lines (ruling 15): ' + t.slice(0, 120)); }
  else { if (exact(st) || !near(N(m[5]), m[4] === 'y' ? st[1] : st[0])) fail(seed, w, 'a line\'s start "about" is not where it starts (ruling 15): ' + t.slice(0, 120)); }
  if (m[6] != null) { if (!near(N(m[6]), ex[0]) || !near(N(m[7]), ex[1]) || !exact(ex)) fail(seed, w, 'a line\'s end is not where it leaves the grid, on numbered lines (ruling 15): ' + t.slice(0, 120)); }
  else { const side = Math.abs(ex[1] - y1) < 1e-9 ? 'the top' : 'the right edge';
    if (exact(ex) || m[8] !== side || !near(N(m[10]), m[9] === 'x' ? ex[0] : ex[1])) fail(seed, w, 'a line\'s "about" end is not where it leaves the grid (ruling 15): ' + t.slice(0, 120)); }
}
function readPlane(seed, w, html, o) {
  o = o || {};
  const sv = /<svg class="fig plane" viewBox="([^"]+)"[^>]*aria-label="([^"]*)" data-win="([^"]+)" data-px="([^"]+)" data-every="([^"]+)">([\s\S]*?)<\/svg>/.exec(html || '');
  if (!sv) { fail(seed, w, 'no plane'); return null; }
  cnt('planes');
  const [x0, x1, y0, y1, xs, ys] = sv[3].split(' ').map(Number), k = +sv[4], body = sv[6], vbN = sv[1].split(' ').map(Number);
  if (/ class="pt[" ]/.test(body)) fail(seed, w, 'a figure uses the kit\'s class "pt" (its "1 pt" label, counted on every printed test)');
  const toX = px => x0 + px / k * xs, toY = py => y1 - py / k * ys, PX = x => (x - x0) / xs * k, PY = y => (y1 - y) / ys * k;
  if (k < (o.minK || 14)) fail(seed, w, 'a grid square is ' + k.toFixed(1) + ' units: too small to read on a phone');
  if (!(x0 === 0 && y0 === 0)) fail(seed, w, 'a story\'s window does not start at the origin');
  if (!sv[2] || sv[2].length < 30) fail(seed, w, 'the plane has no sentence for a screen reader');
  const lines = [...body.matchAll(/<line class="ln1(?: ln1b)?" data-line="([^"]+)" data-m="([^"]+)" data-b="([^"]+)" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"\/>/g)]
    .map(m => ({ lab: m[1], l: [numR(m[2]), numR(m[3])], seg: [+m[4], +m[5], +m[6], +m[7]] }));
  lines.forEach(L => { cnt('plines');
    [[L.seg[0], L.seg[1]], [L.seg[2], L.seg[3]]].forEach(([px, py]) => { const Xv = toX(px), Yv = toY(py), yl = fl(L.l[0]) * Xv + fl(L.l[1]);
      if (Math.abs(yl - Yv) > (Math.abs(fl(L.l[0])) * xs + ys) * 0.06 / k + 1e-6) fail(seed, w, 'a line is not drawn on its own equation at (' + Xv.toFixed(2) + ', ' + Yv.toFixed(2) + ')');
      if (Xv < x0 - 0.01 * xs || Xv > x1 + 0.01 * xs || Yv < y0 - 0.01 * ys || Yv > y1 + 0.01 * ys) fail(seed, w, 'a line leaves the window');
      const edge = Math.abs(Xv - x0) < 0.01 * xs || Math.abs(Xv - x1) < 0.01 * xs || Math.abs(Yv - y0) < 0.01 * ys || Math.abs(Yv - y1) < 0.01 * ys;
      if (!edge) fail(seed, w, 'a line stops inside the window'); });
    if (Math.hypot((L.seg[2] - L.seg[0]) / k, (L.seg[3] - L.seg[1]) / k) < 1.9) fail(seed, w, 'a line shows too little of itself'); });
  const pts = [...body.matchAll(/<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)" cx="([-\d.]+)" cy="([-\d.]+)"/g)].map(m => ({ P: [numR(m[1]), numR(m[2])], px: +m[3], py: +m[4] }));
  pts.forEach(z => { cnt('points'); if (Math.abs(PX(fl(z.P[0])) - z.px) > 0.06 || Math.abs(PY(fl(z.P[1])) - z.py) > 0.06) fail(seed, w, 'a point is not drawn where its numbers say');
    if (!lines.some(L => eqr(at(L.l, z.P[0]), z.P[1]))) fail(seed, w, 'a marked point is on no line drawn'); });
  const labs = [...body.matchAll(/<rect class="lbg" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)" rx="3"\/><text class="plab" data-for="([^"]+)"[^>]*>([^<]*)<\/text>/g)]
    .map(m => ({ box: [+m[1], +m[2], +m[3], +m[4]], P: m[5].split(',').map(numR), text: m[6] }));
  labs.forEach(lb => { if (lb.text !== '(' + fmt(lb.P[0]) + ', ' + fmt(lb.P[1]) + ')') fail(seed, w, 'a point\'s name "' + lb.text + '" is not its numbers');
    if (lines.some(L => segHits(L.seg, lb.box))) fail(seed, w, 'a point\'s name sits on a line: ' + lb.text); });
  if (o.bare && labs.length) fail(seed, w, 'a graph whose points are read off the grid prints their coordinates');
  if (!o.bare && labs.length !== pts.length) fail(seed, w, pts.length + ' points but ' + labs.length + ' names');
  /* lettered lines: each letter where its line leaves the grid, on no other line, nearest its own line */
  const letters = [...body.matchAll(/<rect class="lbg" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)" rx="3"\/><text class="llab" data-for="([^"]+)"[^>]*>([^<]*)<\/text>/g)]
    .map(m => ({ box: [+m[1], +m[2], +m[3], +m[4]], lab: m[5], text: m[6] }));
  if (o.lettered) { if (letters.length !== lines.length) fail(seed, w, lines.length + ' lines but ' + letters.length + ' letters');
    letters.forEach(L0 => { cnt('letters'); const own = lines.find(L => L.lab === L0.lab); if (!own) { fail(seed, w, 'the letter ' + L0.text + ' names no line'); return; }
      if (lines.some(L => segHits(L.seg, L0.box))) fail(seed, w, 'the letter ' + L0.text + ' sits on a line');
      const d = L => { const cx = L0.box[0] + L0.box[2] / 2, cy = L0.box[1] + L0.box[3] / 2, [ax, ay, bx, by] = L.seg, t = Math.max(0, Math.min(1, ((cx - ax) * (bx - ax) + (cy - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); return Math.hypot(ax + t * (bx - ax) - cx, ay + t * (by - ay) - cy); };
      const near = lines.slice().sort((a, b) => d(a) - d(b))[0]; if (near !== own && d(near) < d(own) - 1) fail(seed, w, 'the letter ' + L0.text + ' is nearer line ' + near.lab + ' than its own'); });
    letters.forEach((a, i) => letters.forEach((b, j) => { if (j > i && meets(a.box, b.box)) fail(seed, w, 'the letters ' + a.text + ' and ' + b.text + ' touch'); })); }
  /* the axes' numbers: each where it says, each axis counting by its own step (or two or five steps), none touching */
  const ticks = [...body.matchAll(/<text class="tick( yt)?" x="([-\d.]+)" y="([-\d.]+)">([^<]+)<\/text>/g)].map(m => ({ y: !!m[1], px: +m[2], py: +m[3], v: Number(m[4].replace(/−/g, '-').replace(/,/g, '')), t: m[4] }));
  ticks.forEach(T => { const val = T.y ? toY(T.py) : toX(T.px); if (Math.abs(val - T.v) > 0.06 / k * (T.y ? ys : xs) + 1e-9) fail(seed, w, 'an axis number ' + T.t + ' sits at ' + val.toFixed(3));
    if (T.v >= 1000 && !/,/.test(T.t)) fail(seed, w, 'an axis number of 1,000 or more without its comma: ' + T.t); });
  const xt = ticks.filter(T => !T.y).map(T => T.v).sort((a, b) => a - b), yt = [0].concat(ticks.filter(T => T.y).map(T => T.v)).sort((a, b) => a - b);
  if (xt.length < 3 || yt.length < 3) fail(seed, w, 'too few axis numbers');
  const every = sv[5].split(' ').map(Number), stepOk = (vs, st, ev) => vs.every((v, i) => !i || Math.abs(v - vs[i - 1] - st * ev) < 1e-9);
  if (!stepOk(xt, xs, every[0]) || [1, 2, 5].indexOf(every[0]) < 0) fail(seed, w, 'the x-axis numbers do not count by ' + xs + ' (or two or five of it)');
  if (!stepOk(yt, ys, every[1]) || [1, 2, 5].indexOf(every[1]) < 0) fail(seed, w, 'the y-axis numbers do not count by ' + ys + ' (or two or five of it)');
  const tb = ticks.map(T => T.y ? [T.px - tbw(T.t, 15), T.py - 8.5, tbw(T.t, 15), 17] : [T.px - tbw(T.t, 15) / 2, T.py - 8.5, tbw(T.t, 15), 17]);
  tb.forEach((a, i) => tb.forEach((b, j) => { if (j > i && meets(a, b)) fail(seed, w, 'two axis numbers touch: ' + ticks[i].t + ' and ' + ticks[j].t); }));
  /* how the axes count, as the screen reader's sentence says it (the review's ruling 29: a square and the numbers both, where they differ) */
  { const said = sv[2].replace(/−/g, '-');
    ['x', 'y'].forEach((ax, j) => { const st = j ? ys : xs, ev = every[j];
      const want = ev === 1 ? 'the ' + ax + '-axis counting by ' + E.withCommas(String(st)) : 'each square on the ' + ax + '-axis ' + E.withCommas(String(st)) + ', its numbers on every';
      if (said.indexOf(want) < 0) fail(seed, w, 'its words do not say how the ' + ax + '-axis counts (ruling 29): ' + said.slice(0, 140)); }); }
  /* ruling 15: each drawn line's own sentence */
  { const said = sv[2].replace(/−/g, '-'), win = { x0, x1, y0, y1, xs, ys }, sents = said.split(/(?<=\.)\s+(?=Line [A-Z] |A line )/);
    lines.forEach(L => { const sent = sents.find(z => o.lettered ? z.startsWith('Line ' + L.lab + ' ') : z.startsWith('A line ')); if (!sent) { fail(seed, w, 'line ' + L.lab + ' has no words (ruling 15)'); return; }
      lineWords15(seed, w, sent, L.l, win, every); }); }
  const names = [...body.matchAll(/<text class="axn( axs)?" x="([-\d.]+)" y="([-\d.]+)"( text-anchor="start")?>([^<]+)<\/text>/g)].map(m => ({ x: +m[2], y: +m[3], t: m[5], start: !!m[1] }));
  names.forEach(nm => { const wv = tbw(nm.t, 17), xa = nm.start ? nm.x : nm.x - wv / 2, vbx = vbN[0], vbw = vbN[2]; cnt('axisNames');
    if (xa < vbx - 0.5 || xa + wv > vbx + vbw + 0.5) fail(seed, w, 'the axis name "' + nm.t + '" runs past the drawing\'s edge'); });
  /* the review's ruling 45: no figure label on an axis number; 48: each point's name nearest its own dot */
  { const ink = (x, y, t, fs, anchor) => { const wv = String(t).length * fs * 0.6; return [anchor === 'start' ? x : anchor === 'end' ? x - wv : x - wv / 2, y - 0.36 * fs, wv, 0.72 * fs]; };
    const nums = ticks.map(T => ink(T.px, T.py, T.t, 15, T.y ? 'end' : 'middle'));
    const lab = labs.map(lb => ({ t: lb.text, box: ink(lb.box[0] + 2, lb.box[1] + lb.box[3] / 2, lb.text, 17, 'start') }))
      .concat(letters.map(L0 => ({ t: L0.text, box: L0.box })), names.map(nm => ({ t: nm.t, box: ink(nm.x, nm.y, nm.t, 17, nm.start ? 'start' : 'middle') })));
    lab.forEach(L => { cnt('figLabels'); nums.forEach((B, i) => { if (meets(L.box, B)) fail(seed, w, 'the label "' + L.t + '" sits on the axis number ' + ticks[i].t + ' (ruling 45)'); }); }); }
  labs.forEach(lb => { const d = z => Math.hypot(Math.max(lb.box[0] - z.px, 0, z.px - lb.box[0] - lb.box[2]), Math.max(lb.box[1] - z.py, 0, z.py - lb.box[1] - lb.box[3]));
    const near = pts.slice().sort((a, b) => d(a) - d(b))[0]; cnt('namesPaired');
    if (near && !(eqr(near.P[0], lb.P[0]) && eqr(near.P[1], lb.P[1]))) fail(seed, w, 'the name "' + lb.text + '" is nearer the dot at (' + fmt(near.P[0]) + ', ' + fmt(near.P[1]) + ') than its own (ruling 48)'); });
  /* bare dots on numbered grid lines: their coordinates are numbers the page prints (no help line names a number the page does not) */
  if (o.bare) pts.forEach(z => { cnt('bareOnNumbers'); if (!xt.some(v => Math.abs(v - fl(z.P[0])) < 1e-9) || !yt.some(v => Math.abs(v - fl(z.P[1])) < 1e-9)) fail(seed, w, 'a marked point (' + fmt(z.P[0]) + ', ' + fmt(z.P[1]) + ') is off the numbered grid lines: its coordinates are not printed'); });
  return { win: { x0, x1, y0, y1, xs, ys }, k, lines, pts, labs, ticks, names, letters, alt: sv[2], xt, yt };
}
/* small graphs (Q2's four, Q7's two), each read back: a line from its k, a curve point by point, its dots where their numbers say,
   and the words a screen reader hears naming the same numbers */
function readSmall(seed, w, html, letters) {
  const figs = [...String(html).matchAll(/<figure class="g4"><figcaption>Graph ([A-D])<\/figcaption><svg class="fig small" viewBox="[^"]*" aria-hidden="true" focusable="false" data-g="([A-D])" data-win="([^"]+)" data-px="([^"]+)" data-every="([^"]+)">([\s\S]*?)<\/svg><span class="vh">([^<]*)<\/span><\/figure>/g)];
  if (figs.length !== letters.length) { fail(seed, w, figs.length + ' small graphs, not ' + letters.length); return null; }
  return figs.map((f, i) => { cnt('graphs');
    if (f[1] !== letters[i] || f[2] !== f[1]) fail(seed, w, 'the graphs are not labeled ' + letters + ' in order');
    const [x0, x1, y0, y1, xs, ys] = f[3].split(' ').map(Number), k = +f[4], body = f[6], said = f[7], PX = x => x / xs * k, PY = y => (y1 - y) / ys * k;
    const G = { win: f[3], said };
    if (k < 12) fail(seed, w, 'graph ' + f[1] + '\'s squares are ' + k.toFixed(1) + ' units: too small');
    const ln = /<line class="ln1" data-m="([^"]+)" data-b="([^"]+)" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"\/>/.exec(body);
    const cv = /<polyline class="ln1 crv" data-a="([^"]+)" points="([^"]+)"\/>/.exec(body);
    const dots = [...body.matchAll(/<circle class="fdot" data-x="([^"]+)" data-y="([^"]+)" cx="([-\d.]+)" cy="([-\d.]+)"/g)].map(m => ({ P: [numR(m[1]), numR(m[2])], px: +m[3], py: +m[4] }));
    if ((ln ? 1 : 0) + (cv ? 1 : 0) !== 1) { fail(seed, w, 'graph ' + f[1] + ' is not one line or one curve'); return G; }
    dots.forEach(z => { if (Math.abs(PX(fl(z.P[0])) - z.px) > 0.06 || Math.abs(PY(fl(z.P[1])) - z.py) > 0.06) fail(seed, w, 'graph ' + f[1] + '\'s dot is not where its numbers say'); });
    G.pts = dots.map(z => z.P);
    if (ln) { G.kind = 'line'; G.l = [numR(ln[1]), numR(ln[2])];
      [[+ln[3], +ln[4]], [+ln[5], +ln[6]]].forEach(([px, py]) => { const Xv = px / k * xs, Yv = y1 - py / k * ys;
        if (Math.abs(fl(G.l[0]) * Xv + fl(G.l[1]) - Yv) > (Math.abs(fl(G.l[0])) * xs + ys) * 0.06 / k + 1e-6) fail(seed, w, 'graph ' + f[1] + '\'s line is not drawn on its equation');
        if (!(Math.abs(Xv - x0) < 0.01 * xs || Math.abs(Xv - x1) < 0.01 * xs || Math.abs(Yv - y0) < 0.01 * ys || Math.abs(Yv - y1) < 0.01 * ys)) fail(seed, w, 'graph ' + f[1] + '\'s line stops inside its window'); });
      lineWords15(seed, w + ' graph ' + f[1], said, G.l, { x0, x1, y0, y1, xs, ys }, f[5].split(' ').map(Number));
      dots.forEach(z => { if (!eqr(at(G.l, z.P[0]), z.P[1])) fail(seed, w, 'graph ' + f[1] + '\'s marked point is off its line'); }); }
    else { G.kind = 'curve'; G.a = numR(cv[1]); const pp = cv[2].trim().split(/[ ,]/).map(Number);
      for (let j = 0; j < pp.length; j += 2) { const Xv = pp[j] / k * xs, Yv = y1 - pp[j + 1] / k * ys; if (Math.abs(fl(G.a) * Xv * Xv - Yv) > 0.08 * ys) { fail(seed, w, 'graph ' + f[1] + '\'s curve is not drawn on y = ' + fmt(G.a) + 'x²'); break; } }
      if (Math.abs(pp[0]) > 0.06 || Math.abs(pp[1] - (y1 - y0) / ys * k) > 0.06) fail(seed, w, 'graph ' + f[1] + '\'s curve does not start at the origin');
      const sp = pairsOf(said); if (!/^A curve through \(0, 0\)/.test(said) || sp.some(P => !eqr(mu(G.a, mu(P[0], P[0])), P[1]) && !G.pts.some(Q0 => eqr(Q0[0], P[0])))) fail(seed, w, 'graph ' + f[1] + '\'s words do not name points of its curve: ' + said);
      dots.forEach(z => { if (!eqr(mu(G.a, mu(z.P[0], z.P[0])), z.P[1])) fail(seed, w, 'graph ' + f[1] + '\'s marked point is off its curve'); }); }
    const ms = pairsOf(said.replace(/^.*?marked at /, '')); if (dots.length && (ms.length !== dots.length || ms.some((P, j) => !eqr(P[0], dots[j].P[0]) || !eqr(P[1], dots[j].P[1])))) fail(seed, w, 'graph ' + f[1] + '\'s words do not name its marked point: ' + said);
    return G; });
}

/* ------------------------------------------------------------------ a typed part's key typed back; its mistakes typed */
const T = (p, t, ctx) => U.judge.text(p, t, ctx || { prevOk: true });
const leastMs = f => { let best = Infinity; for (let k = 0; k < 3 && best > 100; k++) { const t0 = Date.now(); f(); best = Math.min(best, Date.now() - t0); } return best; };
const PASTES = ['.'.repeat(50001) + 'x', 'y'.repeat(50001), ' '.repeat(50000) + 'x', '1,'.repeat(25000) + '1', '('.repeat(50001), '-'.repeat(50000) + '1', '1 '.repeat(25000) + '1'];
function pastes(seed, w, p) { const nb = (U.view.boxes(p) || [null]).length;
  PASTES.forEach(t => { for (let k = 0; k < nb; k++) { const a = nb === 1 ? t : Array.from({ length: nb }, (_, j) => j === k ? t : U.keyText(p)[j]); let r; const ms = leastMs(() => { r = T(p, a); }); cnt('pastes');
      if (ms > 100) fail(seed, w, 'a 50,001-character paste (' + JSON.stringify(t.slice(0, 4)) + '…) took ' + ms + ' ms (ruling 23)');
      if (r.v === 'right' || r.v === 'wrong') fail(seed, w, 'a 50,001-character paste is ' + r.v + ' (ruling 23: it is not read)'); } });
  PASTES.forEach(t => { const ms = leastMs(() => U.readNum(t)); if (ms > 100) fail(seed, w, 'a step took ' + ms + ' ms over a 50,001-character paste (ruling 23)'); }); }
function right(seed, w, p, t, ctx) { const r = T(p, t, ctx); cnt('keys'); (r.what || []).forEach(z => words(seed, w, z)); if (r.v !== 'right') fail(seed, w, 'the key typed ' + JSON.stringify(t) + ' is ' + r.v + ': ' + plainOf((r.what || []).join(' '))); return r; }
function rightBare(seed, w, p, t, why) { const r = T(p, t); cnt('keys'); if (r.v !== 'right' || (r.what || []).length) fail(seed, w, why + ': ' + JSON.stringify(t) + ' is ' + r.v + (r.what && r.what.length ? ', with "' + plainOf(r.what.join(' ')) + '"' : '')); }
function wrongNamed(seed, w, p, t, mustName, ctx) { const r = T(p, t, ctx); cnt('mistakes'); (r.what || []).forEach(z => words(seed, w + ' ' + JSON.stringify(t), z));
  if (r.v !== 'wrong') fail(seed, w, 'a mistake typed ' + JSON.stringify(t) + ' is ' + r.v);
  else if (mustName && !named(r)) fail(seed, w, 'the mistake ' + JSON.stringify(t) + ' is not named: ' + plainOf((r.what || []).join(' ')));
  return r; }
function notATry(seed, w, p, t) { const r = T(p, t); cnt('unread'); if (r.v === 'right' || r.v === 'wrong') fail(seed, w, JSON.stringify(t) + ' is ' + r.v + ' (it must be unread, not a try)'); (r.what || []).forEach(z => words(seed, w, z)); }
const minus = s => String(s).replace(/^-/, '−');
const dec2 = a => (Math.round(fl(a) * 100) / 100).toFixed(2);
function numForms(a) { const out = [kt(a), minus(kt(a)), ' ' + kt(a) + ' '];
  if (isI(a)) out.push(kt(a) + '.0'); else if (terminates(a)) out.push((a[0] < 0n ? '-' : '') + ab(a)[0] + '/' + a[1]); else out.push((a[0] < 0n ? '-' : '') + '(' + ab(a)[0] + '/' + a[1] + ')');
  return out; }
const commaT = t => String(t).replace(/(^|[^\d.])(\d{4,})/g, (m0, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
const mixedT = a => { const A = ab(a); if (A[1] === 1n || A[0] < A[1]) return null; return (a[0] < 0n ? '-' : '') + (A[0] / A[1]) + ' ' + (A[0] % A[1]) + '/' + A[1]; };
const money2T = a => '$' + (Math.round(fl(a) * 100) / 100).toFixed(2).replace(/^(\d+)/, m => m.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
/* one number typed every way a student types it: right; its named mistakes, a rounding, the sign turned and one off, wrong */
function typeNum(seed, w, p, want, o) {
  o = o || {};
  if (!sameR(want, p.ans)) fail(seed, w, 'the key is ' + E.numStr(p.ans) + ', the question gives ' + fmt(want));
  if (U.keyText(p) !== kt(want)) fail(seed, w, 'the key\'s text is ' + U.keyText(p));
  numForms(want).forEach(t => right(seed, w, p, t));
  if (fl(ab(want)) >= 1000) right(seed, w, p, commaT(kt(want)));
  { const mx = mixedT(want); if (mx) { right(seed, w, p, mx); cnt('mixed'); } }
  if (!isI(want) && ab(want)[0] < ab(want)[1]) { const t = (sgn(want) < 0 ? '-' : '') + '1 ' + ab(want)[0] + '/' + ab(want)[1], r = T(p, t); cnt('mixedNot');
    if (r.v === 'right') fail(seed, w, JSON.stringify(t) + ' is right for ' + kt(want) + ': a mixed number read as a product (ruling 3)'); }
  if (seed <= 20) pastes(seed, w, p);
  if (sgn(want) >= 0) rightBare(seed, w, p, '+' + kt(want), 'a leading "+" (ruling 16)');
  if (!isI(want)) { const A = ab(want), t2 = (want[0] < 0n ? '-' : '') + (2n * A[0]) + '/' + (2n * A[1]), r2 = T(p, t2); cnt('keys');
    if (r2.v !== 'right' || !/^In lowest terms, /.test(plainOf((r2.what || []).join(' ')))) fail(seed, w, 'a right fraction not in lowest terms, ' + t2 + ', is ' + r2.v + ' without "In lowest terms" (ruling 15)'); }
  if (p.unitAfter) { right(seed, w, p, kt(want) + ' ' + p.unitAfter); if (fl(ab(want)) >= 1000) right(seed, w, p, commaT(kt(want)) + ' ' + p.unitAfter); }
  if (o.money) { right(seed, w, p, money2T(want)); right(seed, w, p, kt(want) + ' dollars'); }
  const mods = C.F[p.fam].models(p);
  mods.forEach(m => { if (E.qeq(m.v, p.ans)) fail(seed, w, 'a named mistake gives the answer'); wrongNamed(seed, w, p, E.places(m.v) >= 0 ? E.kstr(m.v) : dec2([m.v.n, m.v.d]), true); });
  if (!terminates(want)) { const r = wrongNamed(seed, w, p, dec2(want), false); if (!/rounded/.test(plainOf((r.what || []).join(' ')))) fail(seed, w, 'a rounded answer is not said to be rounded'); }
  if (want[0] !== 0n) wrongNamed(seed, w, p, kt(ng(want)), false);
  wrongNamed(seed, w, p, kt(ad(want, ONE)), false);
  ['', '   '].forEach(t => { if (T(p, t).v !== 'blank') fail(seed, w, 'an empty box is not blank'); });
  ['seven', '3 4', '2/0', 'x > 3'].forEach(t => notATry(seed, w, p, t));
}
/* several boxes, one point (Q1(a), Q13, Q14(a)): each box's key every way, the others as keyed; a box left empty never a try */
function typeBoxes(seed, w, p, want) {
  const kts = U.keyText(p), B = U.view.boxes(p) || [];
  if (B.length !== want.length || kts.length !== want.length) { fail(seed, w, B.length + ' boxes, ' + want.length + ' keys'); return; }
  want.forEach((v, k) => { if (!sameR(v, p.ans[k])) fail(seed, w, 'box ' + (k + 1) + '\'s key is ' + E.numStr(p.ans[k]) + ', the question gives ' + fmt(v)); if (kts[k] !== kt(v)) fail(seed, w, 'box ' + (k + 1) + '\'s key text is ' + kts[k]); });
  right(seed, w, p, kts);
  want.forEach((v, k) => { const forms = numForms(v).concat(fl(ab(v)) >= 1000 ? [commaT(kt(v))] : [], sgn(v) >= 0 ? ['+' + kt(v)] : [], p.kind === 'tab' ? [money2T(v), kt(v) + ' dollars'] : [], mixedT(v) ? [mixedT(v)] : []);
    forms.forEach(t => right(seed, w + ' box ' + (k + 1), p, kts.map((z, j) => j === k ? t : z))); });
  C.F[p.fam].models(p).forEach(m => { if (m.vs.every((v, k) => E.qeq(v, p.ans[k]))) fail(seed, w, 'a named mistake gives the answer');
    wrongNamed(seed, w, p, m.vs.map(v => E.places(v) >= 0 ? E.kstr(v) : dec2([v.n, v.d])), true); });
  want.forEach((v, k) => { wrongNamed(seed, w + ' box ' + (k + 1) + ' one off', p, kts.map((z, j) => j === k ? kt(ad(v, ONE)) : z), false);
    const r = T(p, kts.map((z, j) => j === k ? '' : z)); cnt('unread'); if (r.v !== 'unread' || !/Fill in every box/.test(plainOf((r.what || []).join(' ')))) fail(seed, w, 'box ' + (k + 1) + ' left empty is ' + r.v + ', not "Fill in every box"');
    notATry(seed, w + ' box ' + (k + 1), p, kts.map((z, j) => j === k ? 'seven' : z)); });
  if (T(p, want.map(() => '')).v !== 'blank') fail(seed, w, 'every box empty is not blank');
}
/* an equation y = kx in the question's letters, typed every way: decimal and fraction, the multiplication written, the letters' own
   names, a mixed number, x ÷ (1/k); and wrong: each named mistake, the letters swapped, the constant alone, a start added, rounded */
function typeEq(seed, w, p, k, o) {
  o = o || {};
  const Y = p.y, Xl = p.x, kq = rq(k), forms = [];
  if (!sameR(k, p.k)) fail(seed, w, 'the key\'s constant is ' + E.numStr(p.k) + ', the question gives ' + fmt(k));
  /* Q12(b) with a constant that is not whole prints the paper's form first, "h = e ÷ 15.5, or h = (2/31)e" (the Unit 7 review's
     ruling 14): each form read */
  const kw = plainOf(U.view.key(p)), kws = kw.split(', or ');
  if (p.fam === 'eqSolve' && !isI(numR(E.kstr(p.k0)))) { cnt('keys14');
    /* money keeps two places (the review's ruling 40: h = e ÷ 22.50) */
    const k0s = p.sto && p.sto.money ? E.m2(p.k0) : E.kstr(p.k0);
    if (kws.length !== 2 || kws[0].replace(/\s+/g, '') !== (Y + '=' + Xl + '÷' + k0s)) fail(seed, w, 'the key does not start with the paper\'s ' + Y + ' = ' + Xl + ' ÷ ' + k0s + ' (rulings 14 and 40): ' + kw); }
  else if (kws.length !== 1) fail(seed, w, 'a key of two forms where the constant is whole: ' + kw);
  { const kl = lineOf(Y + ' = ' + kws[kws.length - 1].replace(/^[a-z] = /, '')); if (!eqr(kl.l[0], k) || kl.l[1][0] !== 0n || kl.y !== Y || kl.x !== Xl) fail(seed, w, 'the key\'s words do not read as ' + Y + ' = ' + kt(k) + Xl + ': ' + plainOf(U.view.key(p))); }
  const A = ab(k), fr = A[0] + '/' + A[1], sg = sgn(k) < 0 ? '-' : '';
  if (terminates(k)) forms.push(kt(k) + Xl, kt(k) + ' ' + Xl, kt(k) + '·' + Xl, kt(k) + '*' + Xl, kt(k) + '(' + Xl + ')', Y + ' = ' + kt(k) + Xl, Y + '=' + kt(k) + Xl);
  if (!isI(k)) forms.push(sg + '(' + fr + ')' + Xl, sg + fr + Xl, sg + A[0] + Xl + '/' + A[1], Y + ' = (' + fr + ')' + Xl);
  if (!isI(k) && A[0] === 1n) forms.push(sg + Xl + '/' + A[1], sg + Xl + ' ÷ ' + A[1]);
  if (mixedT(k)) forms.push(mixedT(k) + Xl);
  if (!isI(k) && terminates(dv(ONE, k)) && !eqr(dv(ONE, k), ONE)) forms.push(sg + Xl + ' ÷ ' + kt(ab(dv(ONE, k))), sg + Xl + '/' + kt(ab(dv(ONE, k))));
  forms.forEach(t => right(seed, w, p, t, o.ctx));
  if (seed <= 20) pastes(seed, w, p);
  /* the constant in lowest terms or not, right */
  if (!isI(k)) right(seed, w, p, sg + '(' + (2n * A[0]) + '/' + (2n * A[1]) + ')' + Xl, o.ctx);
  C.F[p.fam].models(p).forEach(z => { const L = [[z.m.n, z.m.d], [z.b.n, z.b.d]];
    if (sameL(L, [k, ZR])) fail(seed, w, 'a named mistake gives the answer');
    wrongNamed(seed, w, p, E.lineType(z, Xl), true, o.ctx); });
  /* the letters swapped: x = ky, or the right side in y */
  wrongNamed(seed, w, p, Xl + ' = ' + kt(k) + Y, false, o.ctx);
  /* the right relationship in other letters than the question's (y = kx for a story's c and n): Almost, never right */
  if (['x', 'y'].indexOf(Y) < 0 && ['x', 'y'].indexOf(Xl) < 0) { const t0 = 'y = ' + kt(k) + 'x', r = T(p, t0, o.ctx); cnt('mistakes');
    if (r.v !== 'form') fail(seed, w, 'the right relationship in other letters, ' + t0 + ', is ' + r.v + ' (Almost: the question\'s letters)'); else words(seed, w + ' other letters', r.what.join(' ')); }
  { const r = T(p, kt(k) + Y, o.ctx); cnt('mistakes'); if (r.v === 'right') fail(seed, w, 'the constant times ' + Y + ' is right'); }
  /* the constant alone; a start added; rounded */
  { const r = wrongNamed(seed, w, p, kt(k), false, o.ctx); if (!/constant alone|alone/.test(plainOf(r.what.join(' '))) && r.v === 'wrong') fail(seed, w, 'the constant typed alone is not said to be alone: ' + plainOf(r.what.join(' '))); }
  { const r = wrongNamed(seed, w, p, kt(k) + Xl + ' + 1', false, o.ctx); if (r.v === 'wrong' && !/added|nothing is added/i.test(plainOf(r.what.join(' ')))) fail(seed, w, 'a start added is not said to be added: ' + plainOf(r.what.join(' '))); }
  if (!terminates(k)) { const r = wrongNamed(seed, w, p, dec2(k) + Xl, false, o.ctx); if (!/rounded/.test(plainOf((r.what || []).join(' ')))) fail(seed, w, 'a rounded constant is not said to be rounded'); }
  /* a check point that the typed line misses (ruling 5): never "gives v, not v" (words() reads it), and its pair is the question's */
  { const r = T(p, kt(ad(k, ONE)) + Xl, o.ctx); cnt('checks5'); const t0 = plainOf((r.what || []).join(' '));
    const m = /Check with (?:the pair )?[a-z] = (−?[\d.,/]+): your equation gives [a-z] = (−?[\d.,/]+), not (−?[\d.,/]+)\./.exec(t0);
    if (r.v !== 'wrong') fail(seed, w, 'k + 1 is ' + r.v);
    else if (m) { const x0 = numR(m[1]), got = numR(m[2]), want0 = numR(m[3]); if (!eqr(got, mu(ad(k, ONE), x0)) || !eqr(want0, mu(k, x0)) || eqr(got, want0)) fail(seed, w, 'the check point line is not true: ' + t0); } }
  ['', '  '].forEach(t => { if (T(p, t, o.ctx).v !== 'blank') fail(seed, w, 'an empty box is not blank'); });
  ['seven', Y + ' =', '= ' + Xl + ' + '].forEach(t => notATry(seed, w, p, t));
}

/* ------------------------------------------------------------------ the help: Hints 1–3, the walkthrough */
const LEXC = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~−·÷';
const LEXR = [280,236,412,678,624,839,739,205,366,366,387,591,267,394,228,557,607,500,548,529,620,568,557,542,579,551,228,262,524,566,524,511,965,700,681,679,748,614,602,766,761,478,642,732,599,864,793,782,634,782,695,624,576,740,715,996,685,660,659,403,557,403,579,690,500,633,630,535,634,586,393,649,595,278,265,568,251,921,595,615,631,630,403,479,384,605,573,800,562,581,484,411,231,411,510,580,228,597];
const LEXB = [320,309,477,734,634,968,776,252,390,390,440,597,287,448,257,595,675,561,548,591,662,596,579,553,599,577,257,291,525,623,526,536,965,694,701,694,772,645,618,782,779,555,665,739,609,878,807,812,662,812,702,634,655,765,712,993,705,689,683,420,584,420,592,687,500,659,658,545,654,586,393,669,635,319,316,626,304,962,635,641,659,658,455,495,398,642,605,834,606,620,550,427,318,427,558,580,257,597];
const LEX = (s, px, cls) => { const Tb = /xtk|xsm|xmut/.test(cls || '') ? LEXR : LEXB; let w = 0;
  for (const c of String(s).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')) { const i = LEXC.indexOf(c); w += i < 0 ? 1000 : Tb[i]; } return w * px / 1000; };
function picFits(seed, w, html) {
  for (const sv of String(html || '').matchAll(/<svg class="xsvg[^"]*" viewBox="0 0 ([\d.]+) ([\d.]+)"[^>]*>([\s\S]*?)<\/svg>/g)) {
    const W = +sv[1], H = +sv[2], body = sv[3], bad = []; cnt('helpPics');
    for (const m of body.matchAll(/<line[^>]* x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)) [[+m[1], +m[2]], [+m[3], +m[4]]].forEach(([a, b]) => { if (a < -1 || a > W + 1 || b < -1 || b > H + 1) bad.push('a line to (' + a + ', ' + b + ')'); });
    for (const m of body.matchAll(/<circle[^>]* cx="([-\d.]+)" cy="([-\d.]+)"/g)) if (+m[1] < 0 || +m[1] > W || +m[2] < 0 || +m[2] > H) bad.push('a dot at (' + m[1] + ', ' + m[2] + ')');
    const boxes = [];
    for (const m of body.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" class="([^"]*)"(?: text-anchor="(\w+)")?>([^<]*)<\/text>/g)) {
      const fz = /xtk|xs15/.test(m[3]) ? 15 : /xsm/.test(m[3]) ? 17.5 : 19, tw = LEX(m[5], fz, m[3]), an = m[4] || 'start', xa = an === 'middle' ? +m[1] - tw / 2 : an === 'end' ? +m[1] - tw : +m[1];
      if (xa < -2 || xa + tw > W + 2 || +m[2] < 4 || +m[2] > H) bad.push('"' + m[5] + '" at x = ' + m[1]);
      boxes.push({ t: m[5], b: [xa, +m[2] - fz * 0.36, tw, fz * 0.72] }); }
    if (bad.length) fail(seed, w, 'a help picture draws past its edge: ' + bad.slice(0, 3).join('; '));
    for (const m of body.matchAll(/<rect class="xlabbg" x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*\/><text x="([-\d.]+)" y="([-\d.]+)" class="([^"]*)"(?: text-anchor="(\w+)")?>([^<]*)<\/text>/g)) {
      const fz = /xtk|xs15/.test(m[7]) ? 15 : /xsm/.test(m[7]) ? 17.5 : 19, tw = LEX(m[9], fz, m[7]), pad = (+m[3] - tw) / 2; cnt('labelBoxes');
      if ((m[8] || 'start') !== 'middle' || Math.abs(+m[5] - (+m[1] + +m[3] / 2)) > 0.5 || Math.abs(+m[6] - (+m[2] + +m[4] / 2)) > 0.5) fail(seed, w, 'a help picture\'s label "' + m[9] + '" is not centered on its box');
      if (pad < 2.5 || pad > 8.5) fail(seed, w, 'a help picture\'s box does not hug its label "' + m[9] + '": ' + pad.toFixed(1) + ' units each side (2.5 to 8.5)'); }
    const hit = []; boxes.forEach((a, i) => boxes.forEach((b2, j) => { if (j > i && meets(a.b, b2.b)) hit.push('"' + a.t + '" and "' + b2.t + '"'); }));
    if (hit.length) fail(seed, w, 'two labels of a help picture touch: ' + hit.slice(0, 3).join('; '));
    for (const m of body.matchAll(/<rect class="xcell[^"]*" x="([-\d.]+)" y="[-\d.]+" width="([\d.]+)" height="[\d.]+"\/><text x="[-\d.]+" y="[-\d.]+" class="([^"]*)"[^>]*>([^<]*)<\/text>/g)) {
      const fz = /xtk|xs15/.test(m[3]) ? 15 : /xsm/.test(m[3]) ? 17.5 : 19; cnt('helpCells');
      if (m[4].length * fz * 0.58 > +m[2] - 4) fail(seed, w, 'a help table\'s "' + m[4] + '" is wider than its cell'); } }
}
/* the numbers Hint 1 names are the question's own (it never gives the first move's result): each is printed in the stem, the part's
   line, the figure (its table, its axes, its points) or the options — or is one of the help's own example numbers */
const HELPNUMS = new Set(['0', '1', '2', '3', '4', '5', '7', '10']);
function hint1Numbers(seed, w, notice, printed) {
  const t = plainOf(String(notice).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<figcaption>[\s\S]*?<\/figcaption>/g, ' ')).replace(/−/g, '-');
  for (const z of t.matchAll(/(?<![\w.,/])-?\d[\d,]*(?:\.\d+)?(?![\d/])/g)) { cnt('hint1Nums'); const v = z[0].replace(/,/g, ''); if (HELPNUMS.has(v)) continue;
    if (!printed.has(kt(numR(v)))) fail(seed, w, 'Hint 1 names ' + z[0] + ', a number the question does not print: ' + t.slice(0, 140)); }
}
function checkHelp(seed, w, x, type, o) {
  o = o || {}; const ctx = o.ctx || { prevOk: true };
  const RG = U.rungs(x, type, ctx), sol = U.solution(x, type, ctx) || [], st = U.walk(x, type, ctx) || [];
  [RG && RG.notice, RG && RG.first && RG.first.say].concat(sol.map(l => l.say + (typeof l.ex === 'string' ? l.ex : '')), st.map(s0 => s0.ask + (s0.pic || ''))).forEach(h => picFits(seed, w, h));
  if (!RG || !RG.notice) fail(seed, w, 'no Hint 1');
  else { words(seed, w + ' Hint 1', RG.notice); cnt('hints');
    if (o.printed) hint1Numbers(seed, w, RG.notice, o.printed);
    if (!RG.first || !RG.first.say) fail(seed, w, 'no Hint 2');
    else { words(seed, w + ' Hint 2', RG.first.say); if (!/xwhy/.test(RG.first.say) && !o.noWhy2) fail(seed, w, 'Hint 2 has no Why:');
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
      const wi = String(s.ask).toLowerCase().lastIndexOf('what is '), q2 = wi < 0 ? -1 : String(s.ask).indexOf('?', wi);
      const spans = wi < 0 || q2 < 0 ? [] : mathSpans(String(s.ask).slice(wi, q2)).filter(z => !/[a-z]/.test(z) && /\d/.test(z));
      if (spans.length) { const asked = spans[spans.length - 1]; try { const v = coef(readPoly(asked), ''); cnt('stepsums'); if (!sameR(v, s.ans)) fail(seed, sw, 'asks ' + asked + ' but its answer is ' + E.numStr(s.ans)); } catch (e) { } }
      const said = plainOf(s.hint).replace(/−/g, '-'), a = E.numStr(s.ans).replace(/−/g, '-');
      if (new RegExp('=\\s*' + a.replace(/[.()/]/g, '\\$&') + '(?!\\d|\\.\\d|\\s*[-+·*/(])').test(said)) fail(seed, sw, 'the Hint states its own answer: ' + said);
      /* nor names it in words ("It comes to 720"): a number in the hint that is the step's answer and none of the numbers it asks */
      if (spans.length) { const nums = t0 => (t0.replace(/−/g, '-').match(/(?<![\d.,/])-?\d[\d,]*(?:\.\d+)?(?:\/\d+)?(?![\d/]|\.\d)/g) || []).map(z => numR(z.replace(/,(?=\d{3})/g, '')));
        const a0 = [s.ans.n, s.ans.d]; cnt('hintNums');
        /* a number the hint says as a result: not a term of its own arithmetic ("1,200 − 600" names 600 as a term, not as the answer) */
        const stated = t0 => { const out = [], t1 = t0.replace(/−/g, '-');
          for (const m of t1.matchAll(/(?<![\d.,/])-?\d[\d,]*(?:\.\d+)?(?:\/\d+)?(?![\d/]|\.\d)/g)) { const pre = t1.slice(0, m.index).replace(/\s+$/, '').slice(-1), post = t1.slice(m.index + m[0].length).replace(/^\s+/, '').slice(0, 1);
            if (/[-+·÷×*/(=]/.test(pre) || /[-+·÷×*/)=]/.test(post)) continue; out.push(numR(m[0])); } return out; };
        const sp0 = spans[spans.length - 1], asked0 = nums(sp0).concat((sp0.match(/\d[\d,]*(?:\.\d+)?/g) || []).map(z => numR(z)));   /* a fraction's top and bottom are asked too */
        if (!asked0.some(v => eqr(v, a0)) && !(isI(a0) && (a0[0] === 0n || a0[0] === 1n)) && stated(said).some(v => eqr(v, a0))) fail(seed, sw, 'the Hint names its own answer, ' + kt(a0) + ': ' + said); }
      if (!U.numOk(s, s.ans)) fail(seed, sw, 'its own answer is not accepted');
      { const a0 = [s.ans.n, s.ans.d], k0 = kt(a0), forms = ['(' + k0 + ')', ' ' + k0 + ' units', commaT(k0)].concat(isI(a0) ? [k0 + '.'] : [], sgn(a0) < 0 ? ['-(' + kt(ab(a0)) + ')'] : ['+' + k0]);
        forms.forEach(t => { cnt('stepForms'); const v = U.readNum(t); if (!v || !E.qeq(v, s.ans)) fail(seed, sw, 'a step does not read ' + JSON.stringify(t) + ' as ' + k0 + ' (ruling 24)'); }); }
      if (U.numOk(s, E.qadd(s.ans, E.Q(1)))) fail(seed, sw, 'a step accepts its answer plus 1');
      /* rulings 28 and 37: one operation, no 0 in it, its hint the hint for that very operation — so the hint, followed, gives the
         step's answer */
      if (spans.length) { const asked = spans[spans.length - 1].replace(/−/g, '-'), op = /^\(?(-?[\d.,/]+)\)? ([-+÷]) \(?(-?[\d.,/]+)\)?$|^\(?(-?[\d.,/]+)\)?\((-?[\d.,/]+)\)$/.exec(asked.replace(/\s+/g, ' ').trim());
        cnt('stepOps');
        if (!op) fail(seed, sw, 'a step asks more than one operation (ruling 28): ' + asked);
        else { const a1 = numR(op[1] || op[4]), b1 = numR(op[3] || op[5]), t = op[4] ? 'mul' : op[2] === '+' ? 'add' : op[2] === '-' ? 'sub' : 'div';
          if (a1[0] === 0n || b1[0] === 0n) fail(seed, sw, 'a step asks an operation with 0 (ruling 37): ' + asked);
          const want = plainOf(C.arith(t, E.Q(a1[0], a1[1]), E.Q(b1[0], b1[1]))), got = plainOf(s.hint);
          if (want !== got) fail(seed, sw, 'the hint is not the hint for ' + asked + ' (ruling 28): ' + got.slice(0, 90));
          if (/answer is negative/.test(got) && !(fl([s.ans.n, s.ans.d]) < 0)) fail(seed, sw, 'the hint says the answer is negative: ' + asked); } } } });
  const fam = C.F[x.fam] || C.MC[x.fam]; if (fam && fam.rule) words(seed, w + ' rule', fam.rule(x));
}

/* ------------------------------------------------------------------ the glossary: every card */
{ const ids = Object.keys(GLOSS);
  const wc = s => plainOf(s).replace(/\$[^$]*\$/g, ' ').split(/\s+/).filter(z => /[A-Za-z0-9]/.test(z)).length;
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
  /* every Watch out, to the lead's rule of 27 Nov 2026 */
  const mOut = h => { let t = String(h), k; while ((k = t.indexOf('<span class="m"')) >= 0) { let d = 0, j = k; const re = /<span\b|<\/span>/g; re.lastIndex = k; let m;
    while ((m = re.exec(t))) { if (m[0] === '</span>') { d--; if (!d) { j = re.lastIndex; break; } } else d++; } t = t.slice(0, k) + ' M ' + t.slice(j); } return t; };
  const nWords = h => mOut(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').split(/\s+/).filter(z => /[A-Za-z0-9]/.test(z)).length;
  const DO = /^(Divide|Check|Put|Subtract|Write|Read|Keep|Take|Multiply|Start|Find|Add|Use|Count|Look|Place|Draw|Compare|Follow|Test)\b/;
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
  /* every claim a card makes, worked again here — the CARD FACTS, by hand: a card that is reworded so its pattern no longer matches
     fails here, and its facts are brought up to date with it */
  const TXT = (id, f) => plainOf(GLOSS[id][f] || '').replace(/−/g, '-');
  const Nn = '(-?\\d+(?:\\.\\d+)?)';
  const STATED = {};
  const FACTS = [
    ['propRel', 'ex', new RegExp('In y = ' + Nn + 'x, y is always ' + Nn + ' times x\\. For x = 1, 2 and 3, y is ' + Nn + ', ' + Nn + ' and ' + Nn),
      m => { const k = numR(m[1]); STATED.propRel = [[k, ZR]]; return eqr(k, numR(m[2])) && eqr(numR(m[3]), k) && eqr(numR(m[4]), mu(k, R(2))) && eqr(numR(m[5]), mu(k, R(3))) ? '' : 'the table of y = kx'; }],
    ['propRel', 'watch', new RegExp('In \\(1, ' + Nn + '\\), \\(2, ' + Nn + '\\) and \\(3, ' + Nn + '\\), ' + Nn + ' ÷ 3 is not ' + Nn + '\\..*In y = ' + Nn + 'x \\+ ' + Nn + ', y is ' + Nn + ', not 0'),
      m => { const k = numR(m[5]), y3 = numR(m[3]); return eqr(numR(m[1]), k) && eqr(numR(m[2]), mu(k, R(2))) && eqr(numR(m[4]), y3) && !eqr(dv(y3, R(3)), k) && eqr(numR(m[8]), numR(m[7])) ? '' : 'the pair that does not fit, or the start of y = mx + b'; }],
    ['constProp', 'ex', new RegExp('In y = ' + Nn + 'x, the pair \\(2, ' + Nn + '\\) gives ' + Nn + ' ÷ 2 = ' + Nn + '\\. The constant of proportionality is ' + Nn + '\\.'),
      m => { const k = numR(m[1]); return eqr(numR(m[2]), mu(k, R(2))) && eqr(numR(m[4]), k) && eqr(numR(m[5]), k) ? '' : 'the pair of y = kx'; }],
    ['constProp', 'watch', new RegExp('For the pair \\(2, ' + Nn + '\\), the constant is ' + Nn + ' ÷ 2 = ' + Nn + ', not 2 ÷ ' + Nn),
      m => eqr(dv(numR(m[1]), R(2)), numR(m[3])) ? '' : 'y ÷ x'],
    ['unitRate', 'ex', /\$(\d+\.\d\d) for 2 pounds: (\d+\.\d\d) ÷ 2 = (\d+\.\d\d), so the unit rate is \$(\d+\.\d\d) per pound\./,
      m => eqr(dv(numR(m[2]), R(2)), numR(m[3])) && eqr(numR(m[3]), numR(m[4])) && m[1] === m[2] ? '' : 'the cost of 1 pound'],
    ['origin', 'ex', new RegExp('y = ' + Nn + 'x passes through the origin, because ' + Nn + '\\(0\\) = 0\\.'), m => { STATED.origin = [[numR(m[1]), ZR]]; return eqr(numR(m[1]), numR(m[2])) ? '' : 'k(0) = 0'; }],
    ['origin', 'watch', new RegExp('y = ' + Nn + 'x \\+ ' + Nn + ' meets the y-axis at \\(0, ' + Nn + '\\), not at \\(0, 0\\)'), m => eqr(numR(m[2]), numR(m[3])) ? '' : 'where y = mx + b meets the y-axis'],
    ['linear', 'ex', new RegExp('y = ' + Nn + 'x \\+ ' + Nn + ' is linear: its graph is a straight line\\. When x is 0, y is ' + Nn + ', so it is not proportional\\.'),
      m => { STATED.linear = [[numR(m[1]), numR(m[2])]]; return eqr(numR(m[2]), numR(m[3])) && numR(m[2])[0] !== 0n ? '' : 'y when x is 0'; }],
    ['eqProp', 'ex', new RegExp('At \\$(\\d+\\.\\d\\d) per pound, the cost c of w pounds is c = ' + Nn + 'w\\. Check: ' + Nn + '\\(2\\) = ' + Nn + ', and 2 pounds cost \\$(\\d+\\.\\d\\d)\\.'),
      m => eqr(numR(m[1]), numR(m[2])) && eqr(numR(m[3]), numR(m[2])) && eqr(mu(numR(m[2]), R(2)), numR(m[4])) && eqr(numR(m[4]), numR(m[5])) ? '' : 'c = kw at 2 pounds'],
    ['isolate', 'ex', new RegExp('In c = ' + Nn + 'w, divide both sides by ' + Nn + ': w = c ÷ ' + Nn + '\\. When c is ' + Nn + ', w = ' + Nn + ' ÷ ' + Nn + ' = ' + Nn + '\\.'),
      m => eqr(numR(m[1]), numR(m[2])) && eqr(numR(m[2]), numR(m[3])) && eqr(numR(m[4]), numR(m[5])) && eqr(dv(numR(m[5]), numR(m[6])), numR(m[7])) ? '' : 'w = c ÷ k'],
    ['isolate', 'watch', new RegExp('From c = ' + Nn + 'w, w = c ÷ ' + Nn + ', not w = ' + Nn + 'c'), m => eqr(numR(m[1]), numR(m[2])) && eqr(numR(m[1]), numR(m[3])) ? '' : 'the constant divided']];
  FACTS.forEach(([id, f, re, ok]) => { cnt('cardFacts'); const t = TXT(id, f), m = re.exec(t); if (!m) { fail(0, 'glossary ' + id + ' ' + f, 'its words no longer read as the CARD FACTS say (update them): ' + t.slice(0, 160)); return; }
    const why = ok(m); if (why) fail(0, 'glossary ' + id + ' ' + f, 'a card\'s claim is false (' + why + '): ' + m[0]); });
  /* the cards' example lines are never a lesson's, the review's or the paper's (shown.js, and the lines through its point pairs and its
     tables), and never a question's on this page (below) */
  GCARD.forEach(k => { cnt('cardLines'); if (SHS.lines.has(k) || SHS.drawn.has(k)) fail(0, 'glossary', 'a card\'s example line is a lesson\'s, the review\'s or the paper\'s: ' + k); });
  ids.forEach(id => picFits(0, 'glossary ' + id + ' picture', GLOSS[id].ex));
  /* every card's picture read back: a plane's lines onto the lines its card states, its marks on them; a table's pairs its words' */
  ids.forEach(id => { const ex = String(GLOSS[id].ex || ''), w = 'glossary ' + id + ' picture';
    for (const sv of ex.matchAll(/<svg class="xsvg u7h"[^>]*data-win="([^"]+)" data-k="([^"]+)" data-ox="([^"]+)" data-top="([^"]+)">([\s\S]*?)<\/svg>/g)) { cnt('cardPlanes');
      const [x0, , , y1, xs, ys] = sv[1].split(' ').map(Number), k = +sv[2], ox = +sv[3], top = +sv[4], Xv = u => x0 + (u - ox) / k * xs, Yv = u => y1 - (u - top) / k * ys;
      const lines = [...sv[5].matchAll(/<line class="ln[^"]*" data-m="([^"]+)" data-b="([^"]+)" x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"\/>/g)];
      if (!lines.length) fail(0, w, 'no line drawn');
      lines.forEach(z => { const l = [numR(z[1]), numR(z[2])], ends = [[+z[3], +z[4]], [+z[5], +z[6]]].map(([a, b]) => [Xv(a), Yv(b)]);
        if (ends.some(([a, b]) => Math.abs(fl(l[0]) * a + fl(l[1]) - b) > 0.06 * ys)) fail(0, w, 'the line drawn is not y = ' + z[1] + 'x + ' + z[2]);
        if (!(STATED[id] || []).some(s => sameL(s, l))) fail(0, w, 'it draws y = ' + z[1] + 'x + ' + z[2] + ', a line the card does not state'); });
      for (const z of sv[5].matchAll(/<circle class="xmark" data-x="([^"]+)" data-y="([^"]+)" cx="([^"]+)" cy="([^"]+)"/g)) { const Pm = [numR(z[1]), numR(z[2])];
        if (Math.abs(Xv(+z[3]) - fl(Pm[0])) > 0.06 * xs || Math.abs(Yv(+z[4]) - fl(Pm[1])) > 0.06 * ys) fail(0, w, 'a mark is not drawn at (' + z[1] + ', ' + z[2] + ')');
        if (!lines.some(L => eqr(at([numR(L[1]), numR(L[2])], Pm[0]), Pm[1]))) fail(0, w, 'a mark is not on a line drawn'); } }
    for (const sv of ex.matchAll(/<svg class="xsvg u7h"(?![^>]*data-win)[^>]*>([\s\S]*?)<\/svg>/g)) { cnt('cardTables');
      const cells = [...sv[1].matchAll(/<rect class="xcell(?: xhead)?"[^>]*\/><text[^>]*>([^<]*)<\/text>/g)].map(z => z[1].replace(/−/g, '-'));
      const n2 = cells.length / 2 - 1, xsT = cells.slice(1, 1 + n2), ysT = cells.slice(2 + n2);
      if (id === 'propRel') { const k = STATED.propRel[0][0]; if (xsT.some((x0, i) => !eqr(numR(ysT[i]), mu(k, numR(x0))))) fail(0, w, 'its table is not y = ' + kt(k) + 'x: ' + xsT + ' / ' + ysT); }
      if (id === 'unitRate') { const r = dv(numR(ysT[0]), numR(xsT[0])); if (xsT.some((x0, i) => !eqr(numR(ysT[i]), mu(r, numR(x0)))) || xsT[1] !== '1') fail(0, w, 'its table is not the cost of 2 pounds and of 1: ' + xsT + ' / ' + ysT); } } });
  counts.glines = GLINES.size; }

/* ------------------------------------------------------------------ the line to graph (Q1(b)): the part, to the kit's contract */
function gridPts(l, win) { const out = []; for (let x = 0; x <= win.x1 + 1e-9; x += win.xs) { const y = at(l, R(x)), q = dv(y, numR(String(win.ys))); if (isI(q) && fl(y) >= 0 && fl(y) <= win.y1 + 1e-9) out.push([R(x), y]); } return out; }
const lgW = p => ({ x0: 0, x1: p.grid.x[1], y0: 0, y1: p.grid.y[1], xs: p.grid.xs || 1, ys: p.grid.ys || 1 });
function checkLg(seed, w, p, want, tableX) {
  cnt('lgraph');
  const G = p.grid, win = lgW(p);
  if (G.x[0] !== 0 || G.y[0] !== 0) fail(seed, w, 'a story grid that does not start at the origin');
  const key = [numR(p.line.m), numR(p.line.b)];
  if (!/^-?\d+(?:\.\d+)?(?:\/\d+)?$/.test(String(p.line.m)) || String(p.line.b) !== '0') fail(seed, w, 'm and b are not exact strings with b = 0');
  if (!sameL(key, want)) fail(seed, w, 'the part\'s line is y = ' + p.line.m + 'x + ' + p.line.b + ', the question gives y = ' + fmt(want[0]) + 'x');
  /* ruling 44: a rising story's graph runs over the whole window: its domain is the line's part inside it, from 0 to the right
     edge, or to where it leaves by the top (the Unit 7 review's ruling 9) */
  const xTop = dv(numR(String(win.y1)), key[0]), xEnd = fl(xTop) < win.x1 ? xTop : R(win.x1), out = fl(xTop) < win.x1 ? 'T' : 'R';
  if (!p.domain || p.domain[0] !== 0 || !eqr(numR(String(p.domain[1])), xEnd)) fail(seed, w, 'the domain is not the line\'s part of the window (ruling 44): ' + JSON.stringify(p.domain));
  if (p.exit !== out) fail(seed, w, 'the part says the line leaves by ' + p.exit + ', it leaves by ' + out);
  const gp = gridPts(key, win); cnt('lgpts', gp.length); cnt('lgexit' + out);
  if (gp.length < 3) fail(seed, w, 'fewer than three of the key\'s points on grid intersections');
  /* ruling 21: the line leaves the grid with 1 to 3 spare grid lines above its end (by the right edge) or 1 to 3 spare columns past
     it (by the top), never at a corner */
  { const NY = win.y1 / win.ys, X = win.x1 / win.xs, sp = out === 'R' ? Math.floor(NY - fl(at(key, R(win.x1))) / win.ys + 1e-9) : Math.floor(X - fl(xTop) / win.xs + 1e-9);
    if (sp < 1 || sp > 3) fail(seed, w, 'the key leaves by the ' + (out === 'R' ? 'right edge' : 'top') + ' with ' + sp + ' spare ' + (out === 'R' ? 'grid lines' : 'columns') + ' (ruling 21: 1 to 3)'); }
  /* the key's text and words */
  const kt2 = U.keyText(p), km = /^lgraph:(-?[\d./]+),(-?[\d./]+)\|(-?[\d./]+),(-?[\d./]+)$/.exec(kt2 || '');
  if (!km) fail(seed, w, 'the key\'s text is ' + kt2);
  else { const A = [numR(km[1]), numR(km[2])], B = [numR(km[3]), numR(km[4])];
    if (!eqr(at(key, A[0]), A[1]) || !eqr(at(key, B[0]), B[1]) || eqr(A[0], B[0])) fail(seed, w, 'the key\'s two points are not on its line: ' + kt2);
    const r = LG.judge(p, LG.parseAnswer(p, kt2), { prevOk: true }, U.judge.lgraph); cnt('keys'); if (r.v !== 'right') fail(seed, w, 'the key\'s own points are ' + r.v); }
  /* the named wrong lines: each different from the key and each other, drawn across the window (no domain), each named */
  const ch = U.choices(p) || [];
  if (ch.length < 3) fail(seed, w, 'only ' + ch.length + ' named wrong lines (the kit\'s own would fill the paper)');
  const seen = [key];
  ch.forEach((z, i) => { cnt('lgwrong'); const L = [numR(z.m), numR(z.b)];
    if (seen.some(s => sameL(s, L))) fail(seed, w, 'wrong line ' + (i + 1) + ' is the key or another choice'); seen.push(L);
    if (z.domain != null) fail(seed, w, 'a wrong line carries a domain (ruling 20)');
    const gl = gridPts(L, win); if (gl.length < 2) return;
    const answer = [gl[0], gl[gl.length - 1]].map(P => [kt(P[0]), kt(P[1])]);
    const r = LG.judge(p, answer, { prevOk: true }, U.judge.lgraph); cnt('lgjudged'); (r.what || []).forEach(t => words(seed, w + ' wrong line', t));
    if (r.v !== 'wrong' || !named(r)) fail(seed, w, 'wrong line y = ' + z.m + 'x + ' + z.b + ' drawn is ' + r.v + ', not named: ' + plainOf((r.what || []).join(' '))); });
  /* every verdict in the unit's words, none the kit's (whose words say "slope" and "y-intercept"): points not on one line; a line that
     misses the origin; one through the origin that misses the pair; two points on the y-axis */
  const P0 = gp[1], cases = [[['0', '0'], [kt(P0[0]), kt(ad(P0[1], numR(String(win.ys))))]], [['0', kt(numR(String(win.ys)))], [kt(P0[0]), kt(P0[1])]], [['0', '0'], [kt(P0[0]), kt(P0[1])], [kt(gp[2][0]), kt(ad(gp[2][1], numR(String(win.ys))))]], [['0', '0'], ['0', kt(numR(String(win.ys)))]]];
  cases.forEach(a => { const r = LG.judge(p, a, { prevOk: true }, U.judge.lgraph); cnt('lgverdicts'); const t = (r.what || []).join(' ');
    words(seed, w + ' verdict', t); if (r.v === 'right') fail(seed, w, 'a wrong graph ' + JSON.stringify(a) + ' is right');
    if (r.which && t === LG.defaultLine(p, r.which)) fail(seed, w, 'the kit\'s own words for "' + r.which + '" are shown: ' + t.slice(0, 80)); });
  ['points', 'start', 'slope', 'domain'].forEach(which => { const t = U.judge.lgraph(p, which, [['0', '0'], ['1', '1']], { prevOk: true }); cnt('lgwhich'); if (!t) fail(seed, w, 'no words of its own for "' + which + '"'); words(seed, w + ' ' + which, t); });
  /* ruling 42's ladder: Hint 1 marks only the origin, Hint 2 the origin and the given pair, no line before Hint 3; ruling 32: Hint 3's
     check point is never one of part (a)'s x-values */
  const RG = U.rungs(p, 'lgraph', { prevOk: true }), pics = h => [...String(h || '').matchAll(/<svg class="xsvg[^"]*"[^>]*>([\s\S]*?)<\/svg>/g)].map(z => z[1]);
  const marks = body => [...body.matchAll(/<circle class="xmark" data-x="([^"]+)" data-y="([^"]+)"/g)].map(z => [numR(z[1]), numR(z[2])]);
  { const ps = pics(RG && RG.notice); if (ps.length !== 1) fail(seed, w, 'Hint 1 has ' + ps.length + ' pictures');
    ps.forEach(b => { const M = marks(b); if (/<line class="ln/.test(b)) fail(seed, w, 'Hint 1 draws a line (ruling 42)'); if (M.length !== 1 || !eqr(M[0][0], ZR) || !eqr(M[0][1], ZR)) fail(seed, w, 'Hint 1 marks other than the origin (ruling 42): ' + M.map(P => fmt(P[0]) + ',' + fmt(P[1]))); }); }
  { const ps = pics(RG && RG.first && RG.first.say); if (ps.length !== 1) fail(seed, w, 'Hint 2 has ' + ps.length + ' pictures');
    ps.forEach(b => { const M = marks(b); if (/<line class="ln/.test(b)) fail(seed, w, 'Hint 2 draws a line (ruling 42)'); if (M.length !== 2 || !M.some(P => eqr(P[0], ZR) && eqr(P[1], ZR)) || !M.some(P => eqr(at(key, P[0]), P[1]) && P[0][0] !== 0n)) fail(seed, w, 'Hint 2 marks other than the origin and a pair of the line'); }); }
  { const sol = U.solution(p, 'lgraph', { prevOk: true }), ck = sol.map(l => plainOf(l.say)).find(t => /^Check with a third point/.test(t));
    if (!ck) fail(seed, w, 'Hint 3 has no check point'); else { const P = pairsOf(ck).pop(); cnt('lgChecks');
      if (!P || !eqr(at(key, P[0]), P[1])) fail(seed, w, 'Hint 3\'s check point is off the line: ' + ck);
      else if (tableX.some(x0 => eqr(x0, P[0]))) fail(seed, w, 'Hint 3\'s check point is one of part (a)\'s x-values (ruling 32): ' + ck); }
    const last = plainOf((sol[sol.length - 1] || {}).say); if (!/^The line is drawn from the origin through \(.+\), to the edge of the grid\./.test(last)) fail(seed, w, 'Hint 3 does not end on the line drawn to the edge: ' + last); }
}

/* ------------------------------------------------------------------ dump.json, for verify.py: what each set prints — its words, its
   figures (their drawn data: windows, lines, points, axis numbers, letters, tables, a small graph's words), its options, each part's
   key and what a student types for it, every worked line and Hint step, and the all-multiple-choice paper's wrong answers */
const figLite = h => String(h || '').replace(/<path class="gridln"[^>]*\/>|<rect class="lbg"[^>]*\/>|<line class="axis"[^>]*\/>/g, '').replace(/ style="[^"]*"/g, '').replace(/<span class="m" role="img" aria-label="[^"]*">/g, '<span class="m">').replace(/ (?:x1|y1|x2|y2|cx|cy|x|y)="([-\d.]+)"/g, (m0, v) => m0.replace(v, String(Math.round(+v * 10) / 10)));
const steps = sts => (sts || []).map(s0 => ({ type: s0.type, ask: plainOf(s0.ask), ans: s0.ans ? E.kstr(s0.ans) : null, opts: (s0.opts || []).map(o => ({ label: plainOf(o.label), ok: !!o.ok })) }));
function dumpSet(seed, its) {
  return { seed, items: its.map(it => { const ctx = { prevOk: true }, o = { type: it.type, stem: plainOf(it.stem), fig: figLite(U.view.figure(it)), opts: (it.opts || []).map(plainOf), correct: it.correct };
    if (it.type === 'mc' || it.type === 'multi') { o.sol = (U.solution(it, it.type) || []).map(l => plainOf(l.say) + (typeof l.ex === 'string' ? ' ' + plainOf(l.ex) : '')); o.steps = steps(U.walk(it, it.type)); }
    o.parts = it.type === 'mc' || it.type === 'multi' ? [] : E.partsOf(it).map(p => { const type = p.kind === 'mc' ? 'mc' : p.kind === 'lgraph' ? 'lgraph' : 'text';
      const q = { label: p.label || '', kind: p.kind, fam: p.fam, stem: plainOf(p.stem), opts: (p.opts || []).map(plainOf), correct: p.correct, key: plainOf(U.view.key(p)), keyText: U.keyText(p), unit: p.unitAfter || '',
        letters: p.kind === 'eq' ? [p.y, p.x] : null, sol: (U.solution(p, type, ctx) || []).map(l => plainOf(l.say) + (typeof l.ex === 'string' ? ' ' + plainOf(l.ex) : '')), steps: steps(U.walk(p, type, ctx)) };
      if (p.kind === 'lgraph') Object.assign(q, { grid: p.grid, line: p.line, domain: p.domain, choices: U.choices(p) });
      else if (p.kind !== 'mc') q.choices = (U.choices(p) || []).map(plainOf);
      return q; });
    return o; }) };
}

/* ------------------------------------------------------------------ every set */
const one = (seed, w, truth, key, what) => { cnt('choiceParts'); const n = truth.filter(Boolean).length; if (n !== 1 || !truth[key]) fail(seed, w, (n === 1 ? 'the one true option is not the key' : n + ' true options') + ' (ruling 2): ' + what); };
const stemNums = h => [...plainOf(h).replace(/−/g, '-').matchAll(/(?<![\w.,/])-?\d[\d,]*(?:\.\d+)?(?![\d/])/g)].map(z => numR(z[0].replace(/,/g, '')));
const printedOf = (it, extra) => { const s = new Set(); const add = h => stemNums(h).forEach(v => s.add(kt(v)));
  add(it.stem); add(U.view.figure(it)); [].concat(it.opts || []).forEach(add); E.partsOf(it).forEach(p => { add(p.stem); [].concat(p.opts || []).forEach(add); });
  const f = String(U.view.figure(it)); for (const z of f.matchAll(/<text class="tick[^"]*"[^>]*>([^<]+)<\/text>/g)) s.add(kt(numR(z[1])));
  for (const z of f.matchAll(/data-win="([^"]+)"/g)) z[1].split(' ').forEach(v => s.add(kt(numR(v))));
  (extra || []).forEach(v => s.add(kt(v))); return s; };
const tally = { key: {}, story: {}, q7: {}, q1g: {} };
const tal = (o, k) => { o[k] = (o[k] || 0) + 1; };
const DUMP = [];
const ctxTest = prev => ({ prevOk: false, prev, mode: 'test' }), ctxPractice = prev => ({ prevOk: false, prev, mode: 'practice' });
for (let seed = 1; seed <= NSETS; seed++) {
  if (FAST && nfail) break;
  let G0; try { G0 = U.generate(seed); } catch (e) { fail(seed, 'generate', e.message); continue; }
  const its = []; G0.sections.forEach(sec => sec.items.forEach(it => its.push(it)));
  const dump = { seed, q: [] };
  /* the test's shape */
  if (G0.sections.map(s => s.title).join('|') !== SECTS.map(s => s.title).join('|')) fail(seed, 'shape', 'the section titles are not the paper\'s');
  if (G0.sections.map(s => s.items.length).join(',') !== WANT.items) fail(seed, 'shape', 'the sections hold ' + G0.sections.map(s => s.items.length) + ' questions, not ' + WANT.items);
  if (G0.sections.map(s => s.items.reduce((a, it) => a + E.partsOf(it).length, 0)).join(',') !== WANT.points) fail(seed, 'shape', 'the sections are worth ' + G0.sections.map(s => s.items.reduce((a, it) => a + E.partsOf(it).length, 0)) + ' points, not ' + WANT.points);
  if (G0.sections.map(s => s.items.map(it => it.type).join(',')).join('|') !== WANT.types) fail(seed, 'shape', 'the question types are ' + G0.sections.map(s => s.items.map(it => it.type).join(',')).join('|'));
  WANT.words.forEach(([q, , re]) => wordsOk(seed, 'Q' + q, its[q - 1].stem, re));
  WANT.parts.forEach(([q, lab, , re]) => { const p = its[q - 1].parts.find(z => z.label === lab); if (!p) fail(seed, 'Q' + q + lab, 'no such part'); else wordsOk(seed, 'Q' + q + lab, p.stem, re); });
  its.forEach((it, i) => { const w = 'Q' + (i + 1); words(seed, w + ' stem', it.stem); words(seed, w + ' figure', U.view.figure(it));
    (it.opts || []).forEach((o, k) => words(seed, w + ' option ' + 'ABCDEF'[k], o));
    E.partsOf(it).forEach(p => { if (p === it) return; words(seed, w + (p.label || '') + ' line', p.stem); (p.opts || []).forEach(o => words(seed, w + p.label + ' option', o)); words(seed, w + (p.label || '') + ' key', U.view.key(p)); });
    if (it.type === 'mc') tal(tally.key, w + ':' + it.correct); });
  try {
    /* ---------- Q1: the table to complete, then its graph */
    { const it = its[0], w = 'Q1', z = /costs? the same amount per ([a-z]+), and ([\d,]+) ([a-z]+) cost \$([\d,]+\.\d\d)\./.exec(plainOf(it.stem));
      const tb = readTables(U.view.figure(it)); if (!z || tb.length !== 1) throw new Error('Q1 does not read');
      const xs = tb[0].rows[0].vals, cr = tb[0].rows[1], given = cr.vals.map((v, i) => v ? i : -1).filter(i => i >= 0);
      if (tb[0].rows[1].name !== 'cost ($)' || cr.raw.some(t => t != null && !/^\d[\d,]*\.\d\d$/.test(t))) fail(seed, w, 'the cost row is not money with two decimals: ' + cr.raw);
      if (given.length !== 1 || !eqr(xs[0], ZR)) fail(seed, w, 'the table does not give one cost, from 0');
      const g = given[0], xg = numR(z[2]), T0 = numR(z[4]), p = dv(T0, xg);
      if (!eqr(xs[g], xg) || !eqr(cr.vals[g], T0)) fail(seed, w, 'the table\'s given pair is not the stem\'s');
      const blanks = xs.map((x, i) => i).filter(i => i !== g), want = blanks.map(i => mu(p, xs[i]));
      const pa = it.parts[0], pb = it.parts[1];
      typeBoxes(seed, w + 'a', pa, want);
      if (plainOf(U.view.key(pa)) !== want.map(money2T).join(', ')) fail(seed, w + 'a', 'the key\'s words are ' + plainOf(U.view.key(pa)));
      checkLg(seed, w + 'b', pb, [p, ZR], xs);
      if (pb.grid.xname !== z[3] && pb.grid.xname !== z[1] + 's' || pb.grid.yname !== 'cost in dollars') fail(seed, w + 'b', 'the grid\'s axes are named ' + pb.grid.xname + ' and ' + pb.grid.yname);
      held43(seed, w, { lines: [[p, ZR]], table: [xs, xs.map(x => mu(p, x))], story: [[p, xg, T0], [xg, T0]] });
      const pr = printedOf(it), prb = printedOf(it, [R(pb.grid.xs), R(pb.grid.ys), R(pb.grid.xs * (pb.grid.xn || 1)), R(pb.grid.ys * (pb.grid.yn || 1))]);
      checkHelp(seed, w + 'a', pa, 'text', { check: 'check', printed: pr }); checkHelp(seed, w + 'b', pb, 'lgraph', { check: 'line', printed: prb });
      tal(tally.story, 'Q1:' + /^(.+?) costs? the same/.exec(plainOf(it.stem))[1]); tal(tally.q1g, g);
      dump.q.push({ q: 1, xs: xs.map(kt), given: [kt(xg), kt(T0)], key: U.keyText(pa), line: [pb.line.m, pb.line.b], domain: pb.domain }); }
    /* ---------- Q2: four graphs on the same axes */
    { const it = its[1], w = 'Q2', eqs = mathSpans(it.stem), L = lineOf(eqs[0]);
      if (!eqr(L.l[1], ZR)) fail(seed, w, 'the equation adds a number');
      const gs = readSmall(seed, w, U.view.figure(it), ['A', 'B', 'C', 'D']); if (!gs) throw new Error('Q2 does not read');
      if (new Set(gs.map(g0 => g0.win)).size !== 1) fail(seed, w, 'the four graphs are not on the same axes');
      const win = gs[0].win.split(' ').map(Number), sq = numR(String(win[5]));
      if (win[4] !== 1 || eqr(sq, ONE)) fail(seed, w, 'the y-axis is not scaled (the point of the question): ' + gs[0].win);
      const k = L.l[0], truth = gs.map(g0 => g0.kind === 'line' && sameL(g0.l, [k, ZR]));
      one(seed, w, truth, it.correct, gs.map(g0 => g0.kind === 'line' ? lk(g0.l) : 'curve').join(' | '));
      /* the paper's three: the letters swapped, the scale ignored (in squares it looks like the equation), k read as a start; or (the
         Unit 7 review's ruling 8) a start added, y = kx + k, in place of the swap */
      const swapped = gs.some(g0 => g0.l && sameL(g0.l, [dv(ONE, k), ZR])), added = gs.some(g0 => g0.l && sameL(g0.l, [k, k])); tal(tally.q7, 'Q2 start added:' + added);
      if (swapped === added) fail(seed, w, 'not one of the letters swapped and a start added');
      [[mu(k, sq), ZR], [ONE, k]].forEach((l, j) => { if (!gs.some(g0 => g0.l && sameL(g0.l, l))) fail(seed, w, 'no graph for the ' + ['scale ignored', 'start read'][j] + ': ' + lk(l)); });
      if (it.opts.join('|') !== 'Graph A|Graph B|Graph C|Graph D') fail(seed, w, 'the options are not Graph A to D');
      held43(seed, w, { lines: [[k, ZR]] });
      checkHelp(seed, w, it, 'mc', { check: 'answer', printed: printedOf(it) });
      it.opts.forEach((o, kk) => { if (kk === it.correct) return; const r = U.judge.mc(it, kk); words(seed, w + ' why ' + 'ABCD'[kk], r.what[0]); if (r.v !== 'wrong' || !r.what[0]) fail(seed, w, 'a wrong graph without its reason'); });
      tal(tally.story, 'Q2:' + it.sto.id);
      dump.q.push({ q: 2, eq: eqs[0], graphs: gs.map(g0 => g0.l ? lk(g0.l) : ''), key: it.correct }); }
    /* ---------- Q3: four lines through the origin, lettered */
    { const it = its[2], w = 'Q3', z = /travels (\d+(?:\.\d+)?) ([a-z]+) every (\d+(?:\.\d+)?) seconds\?$/.exec(plainOf(it.stem)); if (!z) throw new Error('Q3 does not read');
      const a = numR(z[1]), b = numR(z[3]), P = readPlane(seed, w, U.view.figure(it), { lettered: true }); if (!P) throw new Error('Q3 has no plane');
      if (P.lines.length !== 4 || P.lines.some(L0 => L0.l[1][0] !== 0n)) fail(seed, w, 'not four lines through the origin');
      const truth = 'ABCD'.split('').map(lab => { const L0 = P.lines.find(x0 => x0.lab === lab); return !!L0 && eqr(at(L0.l, b), a); });
      one(seed, w, truth, it.correct, P.lines.map(L0 => L0.lab + ' ' + lk(L0.l)).join(' | '));
      /* the paper's three wrong lines in every set (the Unit 7 review's ruling 32): a every 1, the ratio turned over, a − b */
      { const named = [a, dv(b, a), ab(sb(a, b))];
        named.forEach((m, j) => { if (!P.lines.some(L0 => eqr(L0.l[0], m))) fail(seed, w, 'no line for ' + ['a every 1', 'the ratio turned over', 'the numbers subtracted'][j] + ' (ruling 32)'); });
        P.lines.forEach(L0 => { if (!eqr(at(L0.l, b), a) && !named.some(m => eqr(L0.l[0], m))) fail(seed, w, 'line ' + L0.lab + ' is no named mistake: ' + lk(L0.l)); });
        const keyM = dv(a, b), place = 1 + P.lines.filter(L0 => fl(L0.l[0]) > fl(keyM) + 1e-12).length; tal(tally.q7, 'Q3 key place ' + place); }
      const deg = P.lines.map(L0 => Math.atan(fl(L0.l[0]) * P.win.xs / P.win.ys) * 180 / Math.PI).sort((u, v) => u - v);
      if (deg[3] > 82 + 1e-9 || deg.some((v, i) => i && v - deg[i - 1] < 6 - 1e-9)) fail(seed, w, 'two lines crowd or one is near the y-axis: ' + deg.map(d => d.toFixed(0)).join(', '));
      if (!isI(dv(a, numR(String(P.win.ys)))) || !isI(dv(b, numR(String(P.win.xs))))) fail(seed, w, 'the point (b, a) is not on a grid corner');
      held43(seed, w, { lines: [[dv(a, b), ZR]], story: [[a, b]] });
      checkHelp(seed, w, it, 'mc', { check: 'answer', printed: printedOf(it) });
      tal(tally.story, 'Q3:' + it.sto.id);
      dump.q.push({ q: 3, a: kt(a), b: kt(b), lines: P.lines.map(L0 => [L0.lab, lk(L0.l)]), key: it.correct }); }
    /* ---------- Q4: the constant from a story's table */
    { const it = its[3], w = 'Q4', p = it.part, tb = readTables(U.view.figure(it))[0], xs = tb.rows[0].vals, ys = tb.rows[1].vals, k = dv(ys[0], xs[0]);
      if (xs.some((x, i) => !eqr(dv(ys[i], x), k))) fail(seed, w, 'y ÷ x is not the same for every pair');
      if (xs.some(x => eqr(x, ONE))) fail(seed, w, 'a pair with x = 1 prints the answer');
      const rate = /in ([a-z]+ per [a-z]+)\?$/.exec(plainOf(it.stem))[1]; if (p.unitAfter !== rate) fail(seed, w, 'the unit after the box is ' + p.unitAfter + ', the question asks ' + rate);
      typeNum(seed, w, p, k); held43(seed, w, { lines: [[k, ZR]], table: [xs, ys], story: [[k]] });
      checkHelp(seed, w, p, 'text', { check: 'check', printed: printedOf(it) }); tal(tally.story, 'Q4:' + p.sto.id);
      dump.q.push({ q: 4, xs: xs.map(kt), ys: ys.map(kt), key: U.keyText(p) }); }
    /* ---------- Q5: the constant from a graph with both axes scaled; what it tells you */
    { const it = its[4], w = 'Q5', P = readPlane(seed, w, U.view.figure(it), { bare: true }); if (!P) throw new Error('Q5 has no plane');
      if (P.pts.length !== 2) fail(seed, w, P.pts.length + ' marked points');
      const k = dv(P.pts[0].P[1], P.pts[0].P[0]); if (P.pts.some(z => !eqr(dv(z.P[1], z.P[0]), k))) fail(seed, w, 'the marked points are not on one line through the origin');
      if (P.win.xs === 1 || P.win.ys === 1) fail(seed, w, 'an axis counts by 1 (both are scaled: read the scales first)');
      typeNum(seed, w + 'a', it.parts[0], k);
      const pb = it.parts[1], st = it.sto, X1 = P.pts.map(z => z.P[0]).sort((u, v) => fl(u) - fl(v))[0];
      /* which quantity is y, from the stem's own words: the cost, or (dollars across, ruling 6) the amount */
      const flip = /^The graph shows the (?:weight|length), in /.test(plainOf(it.stem));
      const truth = pb.opts.map(o => { const t = plainOf(o);
        if (t === 'The cost of each ' + st.u + ' of ' + st.what) return flip ? eqr(k, ONE) : true;
        if (t === 'The ' + st.us + ' of ' + st.what + ' one dollar buys') return flip ? true : eqr(k, ONE);
        if (new RegExp('^The cost before any ' + st.what + ' (?:is|are) (?:weighed|measured)$').test(t)) return false;            /* the line passes through the origin */
        if (t === 'The ' + st.us + ' of ' + st.what + ' before any money is spent') return false;
        /* a marked point read off, named from either axis (the Unit 7 review's ruling 34): its number is the point's own x or y */
        let m = new RegExp('^The cost of ([\\d.,]+) ' + '(?:' + st.u + '|' + st.us + ') of ' + st.what + '$').exec(t);
        if (m) { if (!P.pts.some(z => eqr(z.P[flip ? 1 : 0], numR(m[1])))) fail(seed, w + 'b', 'an option names no marked point: ' + t); return !flip && eqr(numR(m[1]), ONE); }
        m = new RegExp('^The ' + st.us + ' of ' + st.what + ' \\$([\\d.,]+) buys$').exec(t);
        if (m) { if (!P.pts.some(z => eqr(z.P[flip ? 0 : 1], numR(m[1])))) fail(seed, w + 'b', 'an option names no marked point: ' + t); return flip && eqr(numR(m[1]), ONE); }
        fail(seed, w + 'b', 'an option does not read: ' + t); return false; });
      if ((it.parts[0].unitAfter || '') !== (flip ? st.us + ' per dollar' : 'dollars per ' + st.u)) fail(seed, w + 'a', 'dollars across, but the unit is ' + it.parts[0].unitAfter);
      one(seed, w + 'b', truth, pb.correct, pb.opts.map(plainOf).join(' | '));
      held43(seed, w, { lines: [[k, ZR]], pts: [[P.pts[0].P, P.pts[1].P]] });
      const pr = printedOf(it);
      checkHelp(seed, w + 'a', it.parts[0], 'text', { check: 'check', printed: pr }); checkHelp(seed, w + 'b', pb, 'mc', { check: 'answer', printed: pr });
      tal(tally.story, 'Q5:' + st.id); tal(tally.key, 'Q5b:' + pb.correct); tal(tally.q7, 'Q5 dollars across:' + flip);
      dump.q.push({ q: 5, pts: P.pts.map(z => [kt(z.P[0]), kt(z.P[1])]), key: U.keyText(it.parts[0]), b: pb.correct }); }
    /* ---------- Q6: a negative constant */
    { const it = its[5], w = 'Q6', p = it.part, tb = readTables(U.view.figure(it))[0], xs = tb.rows[0].vals, ys = tb.rows[1].vals, k = dv(ys[0], xs[0]);
      if (xs.some((x, i) => !eqr(dv(ys[i], x), k))) fail(seed, w, 'y ÷ x is not the same for every pair');
      if (sgn(k) >= 0 || !xs.some(x => sgn(x) < 0) || !xs.some(x => sgn(x) > 0)) fail(seed, w, 'not a negative constant with x on both sides of 0');
      typeNum(seed, w, p, k); held43(seed, w, { lines: [[k, ZR]], table: [xs, ys] });
      checkHelp(seed, w, p, 'text', { check: 'check', printed: printedOf(it) });
      dump.q.push({ q: 6, xs: xs.map(kt), ys: ys.map(kt), key: U.keyText(p) }); }
    /* ---------- Q7: select all — two tables, two graphs, two descriptions */
    { const it = its[6], w = 'Q7', f = U.view.figure(it), tb = readTables(f), gs = readSmall(seed, w, f, ['C', 'D']); if (!gs || tb.length !== 2) throw new Error('Q7 does not read');
      if (tb.map(t => t.title).join(',') !== 'Table A,Table B') fail(seed, w, 'the tables are not titled A and B');
      if (gs[0].win !== gs[1].win) fail(seed, w, 'the two graphs are not on one set of axes and scales');
      const tTruth = tb.map(t => { const xs = t.rows[0].vals, ys = t.rows[1].vals, r0 = dv(ys[0], xs[0]); return xs.every((x, i) => eqr(dv(ys[i], x), r0)); });
      const gTruth = gs.map(g0 => g0.kind === 'line' && g0.l[1][0] === 0n);
      const dTruth = it.opts.slice(4).map(o => { const t = plainOf(o); if (/ plus |^A fish tank has [\d.]+ gallons of water in it, and a hose adds /.test(t)) return false; if (/ for \$\d+\.\d\d each \(| earns \$[\d.]+ per hour \(/.test(t)) return true; fail(seed, w, 'a description does not read: ' + t); return false; });
      const truth = tTruth.concat(gTruth, dTruth), right0 = truth.map((v, kk) => v ? kk : -1).filter(kk => kk >= 0); cnt('choiceParts');
      if (right0.join() !== it.correct.slice().sort((a0, b0) => a0 - b0).join()) fail(seed, w, 'the proportional options are ' + right0 + ', the key ' + it.correct + ' (ruling 2)');
      if (right0.length < 2 || right0.length > 3) fail(seed, w, right0.length + ' right options (two or three)');
      /* the judge: the key right; one right pick missed, or one wrong pick added, wrong with its words (a wrong pick by its own test) */
      { const r = U.judge.multi(it, right0.slice(), 1); if (r.v !== 'right') fail(seed, w, 'the key is ' + r.v);
        right0.forEach(i => { const r1 = U.judge.multi(it, right0.filter(j => j !== i), 1), t1 = plainOf((r1.what || []).join(' ')); cnt('mistakes');
          if (r1.v !== 'wrong' || !/you missed 1 that is\b/.test(t1)) fail(seed, w, 'one right pick missed (' + 'ABCDEF'[i] + ') is ' + r1.v + ': ' + t1); else words(seed, w + ' missed', t1); });
        truth.forEach((t, i) => { if (t) return; const r2 = U.judge.multi(it, right0.concat([i]), 1); cnt('mistakes');
          if (r2.v !== 'wrong' || !(r2.what || []).some(z => plainOf(z).indexOf('ABCDEF'[i] + '. ') === 0)) fail(seed, w, 'a wrong pick (' + 'ABCDEF'[i] + ') is ' + r2.v + ', or not named by its own test');
          else words(seed, w + ' wrong pick', r2.what.join(' ')); }); }
      if (/\b(two|three|2|3)\b/i.test(plainOf(it.stem))) fail(seed, w, 'the stem says how many');
      it.opts.slice(4).forEach(o => { if (!/\(total [a-z]+ and number of [a-z]+\)\.$|\(gallons in the tank and number of minutes\)\.$/.test(plainOf(o))) fail(seed, w, 'a description does not name its two quantities: ' + plainOf(o)); });
      const lines = [];
      tb.forEach(t => { const xs = t.rows[0].vals, ys = t.rows[1].vals; if (!eqr(xs[0], xs[1])) lines.push([dv(sb(ys[1], ys[0]), sb(xs[1], xs[0])), sb(ys[0], mu(dv(sb(ys[1], ys[0]), sb(xs[1], xs[0])), xs[0]))]); });
      gs.forEach(g0 => { if (g0.l) lines.push(g0.l); });
      held43(seed, w, { lines, curves: gs.filter(g0 => g0.a).map(g0 => g0.a) });
      checkHelp(seed, w, it, 'multi', { check: 'answer', printed: printedOf(it) });
      tal(tally.q7, right0.join(''));
      dump.q.push({ q: 7, tables: tb.map(t => [t.rows[0].vals.map(kt), t.rows[1].vals.map(kt)]), graphs: gs.map(g0 => g0.l ? lk(g0.l) : 'curve ' + kt(g0.a)), descs: it.opts.slice(4).map(plainOf), key: it.correct }); }
    /* ---------- Q8: one pair does not fit, or (about a third of sets) every pair gives the same value (the review's ruling 5) */
    { const it = its[7], w = 'Q8', tb = readTables(U.view.figure(it))[0], xs = tb.rows[0].vals, cs = tb.rows[1].vals, rs = xs.map((x, i) => dv(cs[i], x));
      const odd = rs.map((r, i) => rs.filter(z => eqr(z, r)).length === 1 ? i : -1).filter(i => i >= 0), same = rs.every(r => eqr(r, rs[0]));
      if (!same && (odd.length !== 1 || rs.filter(z => !eqr(z, rs[odd[0]])).length !== 3)) { fail(seed, w, 'not exactly one pair off: ' + rs.map(kt)); throw new Error('Q8'); }
      const o = same ? -1 : odd[0], p = same ? rs[0] : rs[(o + 1) % 4], X0 = it.sto.x, pa = it.parts[0], pb = it.parts[1];
      /* the same four options in every set, so their wording tells nothing; one true */
      const truth = pa.opts.map(t0 => { const t = plainOf(t0);
        if (t === 'Yes. Cost ÷ ' + X0 + ' is the same for every pair.') return same;
        if (t === 'No. Cost ÷ ' + X0 + ' is not the same for every pair.') return !same;
        if (t === 'Yes, because the cost goes up as the ' + X0 + ' go up.') return false;      /* rising taken for proportional */
        if (t === 'No, because the table does not start at 0.') return false;                 /* a reason that is not valid */
        /* the paper's two rows tested (the review's ruling 32): two rows of the table, each divided rightly, that agree; in a table that
           is not proportional Yes is wrong (two pairs are not every pair), and in a proportional one it would be right, so it is never there */
        const m = /^Yes, because ([\d.,]+) ÷ ([\d.,]+) = ([\d.,]+) and ([\d.,]+) ÷ ([\d.,]+) = ([\d.,]+)\.$/.exec(t);
        if (m) { const rw = (c, x) => xs.findIndex((x0, i) => eqr(x0, numR(x)) && eqr(cs[i], numR(c))), i1 = rw(m[1], m[2]), i2 = rw(m[4], m[5]);
          if (i1 < 0 || i2 < 0 || i1 === i2) fail(seed, w + 'a', 'the two rows\' option names no two rows of the table: ' + t);
          else if (i1 === o || i2 === o) fail(seed, w + 'a', 'the two rows\' option tests the row that differs: ' + t);
          if (!eqr(dv(numR(m[1]), numR(m[2])), numR(m[3])) || !eqr(dv(numR(m[4]), numR(m[5])), numR(m[6])) || !eqr(numR(m[3]), p)) fail(seed, w + 'a', 'the two rows\' division is not right: ' + t);
          return false; }
        fail(seed, w + 'a', 'an option does not read: ' + t); return false; });
      /* the same four kinds in every set (the review's ruling 48): Yes and No by cost ÷ …, the two rows tested, no row for 0 */
      { const kinds = pa.opts.map(t0 => { const t = plainOf(t0); return /^Yes\. Cost ÷ /.test(t) ? 'yes' : /^No\. Cost ÷ /.test(t) ? 'no' : /^Yes, because [\d.,]+ ÷/.test(t) ? 'two' : /^No, because the table does not start at 0\.$/.test(t) ? 'zero' : '?'; }).sort().join(' ');
        if (kinds !== 'no two yes zero') fail(seed, w + 'a', 'not the four kinds: ' + kinds); }
      one(seed, w + 'a', truth, pa.correct, pa.opts.map(plainOf).join(' | '));
      if (same) {
        { const r = T(pb, 'none'); cnt('keys'); if (r.v !== 'right') fail(seed, w + 'b', '"none" is ' + r.v + ' for a proportional cost'); }
        { const r = T(pb, ' None. '); cnt('keys'); if (r.v !== 'right') fail(seed, w + 'b', '"None." is ' + r.v); }
        cs.forEach((c, j) => { const r = T(pb, kt(c)); cnt('mistakes'); if (r.v !== 'wrong') fail(seed, w + 'b', 'a cost typed for a proportional table is ' + r.v); else words(seed, w + 'b', r.what.join(' ')); });
        if (U.keyText(pb) !== 'none' || !/^none: (the cost is proportional( to the number of [a-z]+)?|cost ÷ [a-z]+ is the same for every pair)$/.test(plainOf(U.view.key(pb)))) fail(seed, w + 'b', 'the key is not "none" in words: ' + plainOf(U.view.key(pb)));
        if ((U.choices(pb) || []).some(c => /^none\b/.test(plainOf(c)))) fail(seed, w + 'b', 'the paper offers "none" as a wrong answer when it is the key');
      } else {
        typeNum(seed, w + 'b', pb, mu(p, xs[o]), { money: true });
        if (!eqr(numR(String(U.keyText(pb))), mu(p, xs[o]))) fail(seed, w + 'b', 'the key is ' + U.keyText(pb) + ', the question gives ' + kt(mu(p, xs[o])));
        { const r = T(pb, 'none'); cnt('mistakes'); if (r.v !== 'wrong' || !named(r)) fail(seed, w + 'b', '"none" is ' + r.v + ' for a cost that is not proportional'); }
        if (!new RegExp('the cost of ' + kt(xs[o]).replace('.', '\\.') + ' ' + (eqr(xs[o], ONE) ? '[a-z]+' : X0) + '$').test(plainOf(U.view.key(pb)))) fail(seed, w + 'b', 'the key does not name the cost to change: ' + plainOf(U.view.key(pb)));
        if (!(U.choices(pb) || []).slice(0, 3).some(c => /^none: (the cost is proportional( to the number of [a-z]+)?|cost ÷ [a-z]+ is the same for every pair)$/.test(plainOf(c)))) fail(seed, w + 'b', 'the paper does not offer "none" in words');
      }
      held43(seed, w, { lines: [[p, ZR]], table: [xs, cs], story: [[p]] });
      const pr = printedOf(it);
      checkHelp(seed, w + 'a', pa, 'mc', { check: 'answer', printed: pr }); checkHelp(seed, w + 'b', pb, 'text', { check: 'check', printed: pr });
      tal(tally.key, 'Q8a:' + pa.correct); tal(tally.story, 'Q8:' + it.sto.id); tal(tally.key, 'Q8 proportional:' + same);
      dump.q.push({ q: 8, xs: xs.map(kt), cs: cs.map(kt), a: pa.correct, key: U.keyText(pb), none: same }); }
    /* ---------- Q9: two parallel lines, one through the origin */
    { const it = its[8], w = 'Q9', P = readPlane(seed, w, U.view.figure(it), { lettered: true }); if (!P) throw new Error('Q9 has no plane');
      if (P.lines.length !== 2 || !eqr(P.lines[0].l[0], P.lines[1].l[0])) fail(seed, w, 'not two parallel lines');
      const prop = P.lines.filter(L0 => L0.l[1][0] === 0n), other = P.lines.filter(L0 => L0.l[1][0] !== 0n);
      if (prop.length !== 1 || other.length !== 1 || sgn(other[0].l[1]) <= 0) fail(seed, w, 'not one line through the origin and one above it');
      const Pl = prop[0].lab, Nl = other[0] && other[0].lab;
      const truth = it.opts.map(o => { const t = plainOf(o);
        if (t === 'Both, because both are straight lines.' || t === 'Neither, because no point is marked at (0, 0).') return false;
        const m = /^([AB]) only, because its line (passes through the origin|starts on the y-axis at ([\d.,]+))\.$/.exec(t); if (!m) { fail(seed, w, 'an option does not read: ' + t); return false; }
        if (m[3] && !(m[1] === Nl && eqr(numR(m[3]), other[0].l[1]))) fail(seed, w, 'an option\'s reason is false: ' + t);
        return m[1] === Pl; });
      one(seed, w, truth, it.correct, it.opts.map(plainOf).join(' | '));
      if (P.pts.length !== 2 || P.labs.length !== 2) fail(seed, w, 'not two marked points with their names');
      held43(seed, w, { lines: P.lines.map(L0 => L0.l), pts: P.pts.length === 2 ? [[P.pts[0].P, P.pts[1].P]] : [] });
      checkHelp(seed, w, it, 'mc', { check: 'answer', printed: printedOf(it) });
      tal(tally.q7, 'Q9prop:' + Pl);
      dump.q.push({ q: 9, lines: P.lines.map(L0 => [L0.lab, lk(L0.l)]), key: it.correct }); }
    /* ---------- Q10: an equation from a table */
    { const it = its[9], w = 'Q10', p = it.part, tb = readTables(U.view.figure(it))[0], xs = tb.rows[0].vals, ys = tb.rows[1].vals, k = dv(ys[0], xs[0]);
      const z = /What equation gives ([a-z]) in terms of ([a-z])\?$/.exec(plainOf(it.stem)); if (!z || p.y !== z[1] || p.x !== z[2]) fail(seed, w, 'the letters are not the question\'s');
      if (xs.some((x, i) => !eqr(dv(ys[i], x), k))) fail(seed, w, 'y ÷ x is not the same for every pair');
      if (!new RegExp(', ' + p.x + '$').test(tb.rows[0].name) || !new RegExp(', ' + p.y + '\\b').test(tb.rows[1].name)) fail(seed, w, 'the table does not name its letters: ' + tb.rows.map(r => r.name));
      typeEq(seed, w, p, k); held43(seed, w, { lines: [[k, ZR]], table: [xs, ys], story: [[k]] });
      checkHelp(seed, w, p, 'text', { check: 'check', printed: printedOf(it) }); tal(tally.story, 'Q10:' + p.sto.id);
      dump.q.push({ q: 10, xs: xs.map(kt), ys: ys.map(kt), key: U.keyText(p) }); }
    /* ---------- Q11: an equation from a graph */
    { const it = its[10], w = 'Q11', p = it.part, P = readPlane(seed, w, U.view.figure(it)); if (!P) throw new Error('Q11 has no plane');
      if (!P.pts.length) fail(seed, w, 'no marked point');
      const k = dv(P.pts[0].P[1], P.pts[0].P[0]); if (P.pts.some(z => !eqr(dv(z.P[1], z.P[0]), k)) || P.lines.length !== 1 || !sameL(P.lines[0].l, [k, ZR])) fail(seed, w, 'the marked points are not on the line through the origin');
      typeEq(seed, w, p, k); held43(seed, w, { lines: [[k, ZR]], pts: P.pts.length > 1 ? [[P.pts[0].P, P.pts[1].P]] : [] });
      checkHelp(seed, w, p, 'text', { check: 'check', printed: printedOf(it) });
      dump.q.push({ q: 11, pts: P.pts.map(z => [kt(z.P[0]), kt(z.P[1])]), key: U.keyText(p) }); }
    /* ---------- Q12: an equation from a story; then solved for the other letter, from the student's own (a) */
    { const it = its[11], w = 'Q12', t = plainOf(it.stem).replace(/,(?=\d{3})/g, ''), pa = it.parts[0], pb = it.parts[1];
      let m = /(?:earns \$|fills |goes |uses )([\d.]+) .*?(?:for|in) (\d+) [a-z]+\.$/.exec(t), T0, n0;
      if (m) { T0 = numR(m[1]); n0 = numR(m[2]); } else if ((m = /In (\d+) hours, ([\d.]+) inches of snow fall\.$/.exec(t))) { n0 = numR(m[1]); T0 = numR(m[2]); } else throw new Error('Q12 does not read: ' + t);
      const k = dv(T0, n0);
      if (pb.y !== pa.x || pb.x !== pa.y) fail(seed, w, '(b) is not (a) the other way round');
      typeEq(seed, w + 'a', pa, k); typeEq(seed, w + 'b', pb, dv(ONE, k));
      /* ruling 19: (a) wrong, (b) right from it — on Like the real test its point, in practice the words that say fix (a) first */
      { const k2 = ad(k, ONE), prev = pa.y + ' = ' + kt(k2) + pa.x, tb2 = pb.x + '/' + kt(k2);
        const rt = T(pb, tb2, ctxTest(prev)), rp = T(pb, tb2, ctxPractice(prev)); cnt('follow');
        if (rt.v !== 'right' || !rt.follow) fail(seed, w + 'b', 'solved right from a wrong (a), on the test it is ' + rt.v + ' (ruling 19)');
        if (rp.v !== 'wrong' || !/Fix part \(a\) first/.test(plainOf(rp.what.join(' ')))) fail(seed, w + 'b', 'solved right from a wrong (a), in practice it does not say to fix (a) first: ' + plainOf((rp.what || []).join(' ')));
        [rt, rp].forEach(r => (r.what || []).forEach(z => words(seed, w + 'b follow', z)));
        const rk = T(pb, kt(dv(ONE, k)) + pb.x, ctxTest(prev)); if (rk.v !== 'right') fail(seed, w + 'b', 'the key is ' + rk.v + ' after a wrong (a)'); }
      held43(seed, w, { lines: [[k, ZR], [dv(ONE, k), ZR]], story: [[T0, n0]] });
      const pr = printedOf(it);
      checkHelp(seed, w + 'a', pa, 'text', { check: 'check', printed: pr }); checkHelp(seed, w + 'b', pb, 'text', { check: 'check', printed: pr });
      checkHelp(seed, w + 'b after a wrong (a)', pb, 'text', { ctx: { prevOk: false, prev: pa.y + ' = ' + kt(ad(k, ONE)) + pa.x }, noWhy2: false });
      tal(tally.story, 'Q12:' + it.sto.id);
      dump.q.push({ q: 12, T: kt(T0), n: kt(n0), a: U.keyText(pa), b: U.keyText(pb) }); }
    /* ---------- Q13: the table from an equation, the last value found backward */
    { const it = its[12], w = 'Q13', p = it.part, L = lineOf(mathSpans(it.stem)[0]), k = L.l[0], tb = readTables(U.view.figure(it))[0];
      const xr = tb.rows[0].vals, yr = tb.rows[1].vals;
      if (xr[2] !== null || yr[0] !== null || yr[1] !== null || !xr[0] || !yr[2]) fail(seed, w, 'the table is not two x\'s and the last y');
      typeBoxes(seed, w, p, [mu(k, xr[0]), mu(k, xr[1]), dv(yr[2], k)]);
      held43(seed, w, { lines: [[k, ZR]], table: [[xr[0], xr[1], dv(yr[2], k)], [mu(k, xr[0]), mu(k, xr[1]), yr[2]]], story: [[k]] });
      checkHelp(seed, w, p, 'text', { check: 'check', printed: printedOf(it) }); tal(tally.story, 'Q13:' + p.sto.id);
      dump.q.push({ q: 13, eq: mathSpans(it.stem)[0], xs: [kt(xr[0]), kt(xr[1])], y3: kt(yr[2]), key: U.keyText(p) }); }
    /* ---------- Q14: two constants compared */
    { const it = its[13], w = 'Q14', f = U.view.figure(it), tb = readTables(f)[0], P = readPlane(seed, w, f, { bare: true, minK: 12 }); if (!P || !tb) throw new Error('Q14 does not read');
      const xs = tb.rows[0].vals, ys = tb.rows[1].vals, kA = dv(ys[0], xs[0]); if (xs.some((x, i) => !eqr(dv(ys[i], x), kA))) fail(seed, w, 'A\'s table is not proportional');
      const kB = dv(P.pts[0].P[1], P.pts[0].P[0]); if (P.pts.some(z => !eqr(dv(z.P[1], z.P[0]), kB))) fail(seed, w, 'B\'s points are not on a line through the origin');
      if (eqr(kA, kB)) fail(seed, w, 'the two are equally fast');
      if (fl(ab(sb(kA, kB))) < 0.04 * fl(kB) - 1e-9) fail(seed, w, 'the two speeds differ by too little to ask: ' + kt(kA) + ' and ' + kt(kB));
      const pa = it.parts[0], pb = it.parts[1], tz = /^After (\d+) hours/.exec(plainOf(pb.stem)), t0 = numR(tz[1]);
      typeBoxes(seed, w + 'a', pa, [kA, kB]); typeNum(seed, w + 'b', pb, mu(ab(sb(kA, kB)), t0));
      { const wA = ad(kA, R(it.sto.id === 'planes' || it.sto.id === 'jets' ? 10 : 1)), prev = [kt(wA), kt(kB)], want2 = mu(ab(sb(wA, kB)), t0);
        if (!eqr(wA, kB)) { const rt = T(pb, kt(want2), ctxTest(prev)), rp = T(pb, kt(want2), ctxPractice(prev)); cnt('follow');
          if (!eqr(want2, mu(ab(sb(kA, kB)), t0))) { if (rt.v !== 'right' || !rt.follow) fail(seed, w + 'b', 'right from a wrong (a), on the test it is ' + rt.v + ' (ruling 19)');
            if (rp.v !== 'wrong' || !/Fix part \(a\) first/.test(plainOf(rp.what.join(' ')))) fail(seed, w + 'b', 'right from a wrong (a), in practice it does not say to fix (a) first'); } } }
      held43(seed, w, { lines: [[kA, ZR], [kB, ZR]], table: [xs, ys], story: [[kA], [kB]] });
      const pr = printedOf(it);
      checkHelp(seed, w + 'a', pa, 'text', { check: 'check', printed: pr }); checkHelp(seed, w + 'b', pb, 'text', { check: 'check', printed: pr });
      tal(tally.story, 'Q14:' + it.sto.id); tal(tally.q7, 'Q14fastA:' + it.parts[1].fastA);
      dump.q.push({ q: 14, xs: xs.map(kt), ys: ys.map(kt), pts: P.pts.map(z => [kt(z.P[0]), kt(z.P[1])]), t: kt(t0), a: U.keyText(pa), b: U.keyText(pb) }); }
    /* ---------- Q15: past the edge of the grid */
    { const it = its[14], w = 'Q15', p = it.part, P = readPlane(seed, w, U.view.figure(it), { bare: true }); if (!P) throw new Error('Q15 has no plane');
      const k = dv(P.pts[0].P[1], P.pts[0].P[0]); if (P.pts.some(z => !eqr(dv(z.P[1], z.P[0]), k))) fail(seed, w, 'the marked points are not on a line through the origin');
      const z = /(?:to (?:put |climb |grow |hike |move |print )|take for )([\d,]+) (gallons|feet|centimeters|millimeters|boxes|miles|pages)/.exec(plainOf(it.stem)); if (!z) throw new Error('Q15 does not read: ' + plainOf(it.stem));
      const yT = numR(z[1].replace(/,/g, '')), want = dv(yT, k);
      if (!(fl(yT) > P.win.y1)) fail(seed, w, 'the value asked is not past the edge of the grid');
      if (!isI(want)) fail(seed, w, 'the answer is not a whole number: ' + kt(want));
      typeNum(seed, w, p, want); held43(seed, w, { lines: [[k, ZR]], pts: [[P.pts[0].P, P.pts[1].P]], story: [[yT]] });
      checkHelp(seed, w, p, 'text', { check: 'check', printed: printedOf(it) }); tal(tally.story, 'Q15:' + p.sto.id);
      dump.q.push({ q: 15, pts: P.pts.map(z0 => [kt(z0.P[0]), kt(z0.P[1])]), yT: kt(yT), win: [P.win.x1, P.win.y1], key: U.keyText(p) }); }
  } catch (e) { fail(seed, 'reading', e.message + ' ' + String(e.stack || '').split('\n')[1]); }
  if (seed <= NDUMP) DUMP.push(dumpSet(seed, its));
}
fs.writeFileSync(path.join(__dirname, 'dump.json'), JSON.stringify(DUMP));

/* ------------------------------------------------------------------ the engine's numbering rule is the figures' (ruling 53's fast path)
   engine.js stepsOf works out fig.js planeSteps directly for a window from 0 with whole steps (bareOK asks it of thousands of
   windows): over every window the tables can draw — Q5's (each scale, 1 to 3 squares past the second point), Q14's (plot 190) and
   Q15's — the two give the same lines numbered */
{ const FG = require('./fig.js'), seen = new Set(); let nw = 0;
  const same = (w, o, where) => { const key = JSON.stringify([w, o || null]); if (seen.has(key)) return; seen.add(key); nw++;
    const a = E.stepsOf(w, o), b = FG.planeSteps({ w, story: true }, o);
    if (a.sx !== b.sx || a.sy !== b.sy || Math.abs(a.k - b.k) > 1e-9) fail(0, 'stepsOf', where + ' ' + JSON.stringify(w) + ': the engine numbers every ' + a.sx + ', ' + a.sy + ', the figure every ' + b.sx + ', ' + b.sy); };
  E.Q5C().forEach(c => { for (let a = 1; a <= 3; a++) for (let b = 1; b <= 3; b++) { const nx = Math.min(12, 2 * c.i + a), ny = Math.min(12, 2 * c.j + b);
    same({ x0: 0, x1: nx * c.sx, y0: 0, y1: ny * c.sy, xs: c.sx, ys: c.sy }, undefined, 'Q5'); } });
  E.Q14B().forEach(G => G.ks.forEach(z => G.by[z.key].forEach(c => same({ x0: 0, x1: c.X, y0: 0, y1: c.ny * c.sy, xs: 1, ys: c.sy }, { plot: 190 }, 'Q14'))));
  E.Q15C().forEach(c => same({ x0: 0, x1: c.X * c.xs, y0: 0, y1: c.ny * c.ys, xs: c.xs, ys: c.ys }, undefined, 'Q15'));
  counts.steps0 = nw; }

/* ------------------------------------------------------------------ ruling 53: nothing heavy as the unit loads; one set cheap */
{ const probe = "const c0 = process.cpuUsage(); const U = require('./unit.js'); const c1 = process.cpuUsage(c0); const c2 = process.cpuUsage(); U.generate(+process.argv[1]); const c3 = process.cpuUsage(c2);" +
    "process.stdout.write(JSON.stringify({ load: (c1.user + c1.system) / 1000, gen: (c3.user + c3.system) / 1000 }));";
  /* the least of seven fresh Nodes (as R1's time_node.cjs runs seven): a shared machine's slow moments are not the page's */
  const runs = [1, 2, 3, 4, 5, 6, 7].map(i => JSON.parse(cp.execFileSync(process.execPath, ['-e', probe, String(4821 + i * 7919)], { cwd: __dirname, encoding: 'utf8' })));
  const load = Math.min(...runs.map(r => r.load)), gen = Math.min(...runs.map(r => r.gen)); counts.load = load.toFixed(1); counts.gen = gen.toFixed(1);
  if (load >= 20) fail(0, 'ruling 53', 'require(\'./unit.js\') takes ' + load.toFixed(1) + ' ms of CPU (under 20)');
  if (gen >= 100) fail(0, 'ruling 53', 'one generate() takes ' + gen.toFixed(1) + ' ms of CPU (under 100)'); }

/* ------------------------------------------------------------------ Q8 proportional in about 45% of sets (the Unit 7 review's
   ruling 51; rulings7_check.js holds 40–50% over 20,000): over 300 sets or more, between 25% and 65%, so a fault that leaves the
   generator only proportional tables (a key the clean rule refuses on every other table) shows here too */
{ const y = tally.key['Q8 proportional:true'] || 0, nq = y + (tally.key['Q8 proportional:false'] || 0);
  if (nq >= 300 && (y / nq < 0.25 || y / nq > 0.65)) fail(0, 'Q8', 'proportional in ' + (100 * y / nq).toFixed(1) + '% of sets (about 45%: ruling 51)'); }
/* ------------------------------------------------------------------ the report */
const share = o => { const v = Object.values(o), n = v.reduce((a, b) => a + b, 0); return n ? Math.max(...v) / n : 0; };
console.log(NSETS + ' sets: ' + (counts.keys || 0) + ' keys typed right, ' + (counts.mistakes || 0) + ' mistakes typed wrong, ' + (counts.unread || 0) + ' unreadable answers no try, ' + (counts.choiceParts || 0) + ' choice parts with one true option, ' +
  (counts.follow || 0) + ' follow-throughs; ' + (counts.claims || 0) + ' arithmetic claims in ' + (counts.texts || 0) + ' texts; ' + (counts.planes || 0) + ' planes (' + (counts.plines || 0) + ' lines, ' + (counts.points || 0) + ' points, ' + (counts.letters || 0) + ' letters), ' +
  (counts.graphs || 0) + ' small graphs, ' + (counts.tables || 0) + ' tables read back; ' + (counts.lgraph || 0) + ' lines to graph (' + (counts.lgwrong || 0) + ' named wrong lines, ' + (counts.lgverdicts || 0) + ' verdicts in the unit\'s words, ' + (counts.lgChecks || 0) + ' check points off part (a)\'s table); ' +
  (counts.hints || 0) + ' hint ladders, ' + (counts.steps || 0) + ' walkthrough steps (' + (counts.stepsums || 0) + ' sums worked), ' + (counts.hint1Nums || 0) + ' Hint 1 numbers printed; ' + (counts.r43 || 0) + ' questions held to ruling 43; ' +
  (counts.cards || 0) + ' glossary cards (' + (counts.cardFacts || 0) + ' facts proved, ' + (counts.watchItems || 0) + ' Watch out items, ' + ((counts.cardPlanes || 0) + (counts.cardTables || 0)) + ' pictures read back); ' +
  counts.steps0 + ' windows numbered alike by the engine and the figures; ruling 53: require ' + counts.load + ' ms, one generate ' + counts.gen + ' ms (the least of seven); the most common Q1 story ' + (100 * share(Object.fromEntries(Object.entries(tally.story).filter(([k]) => /^Q1:/.test(k))))).toFixed(0) + '%; ' + NDUMP + ' sets written to dump.json');
if (nfail) { console.log(nfail + ' PROBLEMS'); fails.forEach(f => console.log('  ' + f)); process.exit(1); }
console.log('u7_check: ALL SOUND');
