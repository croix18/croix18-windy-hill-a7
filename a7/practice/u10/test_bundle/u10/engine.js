/* A7 Unit 10 practice (Linear Relationships): exact numbers, lines y = mx + b, reading what a student types (a number, yes or
   no, a linear equation in one letter), and the sixteen questions of the practice test (a7/build/u10/unit.py, the practice
   paper), in its order and with its points: 3 · 5 · 3 · 5 · 4 = 20. Ruling 49 (22 Oct 2026): the unit test is a random set of
   this page, so every part comes in many versions.

   The unit's standing decisions hold on every question (the lesson outlines): which quantity is x and which is y is said in every
   question; a table has pairs ("no pair for x = 0"); slope is the change in y divided by the change in x, subtracted in the same
   order; read the scales first; slope-intercept form only (y = mx + b, also b + mx, and a story's own letters); m and b are the
   slope and the y-intercept and nothing else (no quantity is m, b, o, i or l); multiplication is a dot or parentheses, never ×;
   money with cents has two decimals. Every relationship is drawn as its slope and y-intercept FIRST, then shown as a table, a
   graph, two points, a story or an equation, and worked back again by coach.js; u10_check.js and verify.py read every set back
   from its printed words a third and a fourth way. Ruling 43: nothing the lessons, the review or the paper show (shown.js). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports;
const KIT = node ? require('../kit/core.js') : root.Kit;

/* ------------------------------------------------------------------ exact rationals {n, d} (BigInt) */
function gcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { const t = a % b; a = b; b = t; } return a; }
function Q(n, d) {
  n = BigInt(n); d = d === undefined ? 1n : BigInt(d);
  if (d === 0n) throw new Error('division by zero');
  if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d) || 1n; return { n: n / g, d: d / g };
}
const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
const qsub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
const qmul = (a, b) => Q(a.n * b.n, a.d * b.d);
const qdiv = (a, b) => { if (b.n === 0n) throw new Error('division by zero'); return Q(a.n * b.d, a.d * b.n); };
const qneg = a => Q(-a.n, a.d);
const qabs = a => a.n < 0n ? qneg(a) : a;
const qeq = (a, b) => !!a && !!b && a.n === b.n && a.d === b.d;
const qlt = (a, b) => a.n * b.d < b.n * a.d;
const qnum = a => Number(a.n) / Number(a.d);
const qsign = a => a.n > 0n ? 1 : a.n < 0n ? -1 : 0;
const isInt = q => q.d === 1n;
const ZERO = Q(0), ONE = Q(1);
const QI = x => ({ n: BigInt(x), d: 1n });            /* a whole number's exact value, as Q(x) makes it, without the gcd (ruling 53) */
function places(q) { let d = q.d, t = 0, f = 0; while (d % 2n === 0n) { d /= 2n; t++; } while (d % 5n === 0n) { d /= 5n; f++; } return d === 1n ? Math.max(t, f) : -1; }
function decPlain(q, min) {                          /* a terminating decimal, ASCII "-"; min: at least that many places (money) */
  const neg = q.n < 0n, a = qabs(q); let k = places(a); if (k < 0) throw new Error('not terminating');
  if (min && k < min) k = min;
  let s = (a.n * (10n ** BigInt(k)) / a.d).toString();
  if (k > 0) { s = s.padStart(k + 1, '0'); s = s.slice(0, s.length - k) + '.' + s.slice(s.length - k); }
  return (neg ? '-' : '') + s;
}
function qdec(s) {                                   /* "-1.5", "−2", ".5", "3/4", "-7/2" → exact */
  let t = String(s).trim().replace(/[−–]/g, '-'), neg = false;
  if (t[0] === '-') { neg = true; t = t.slice(1); }
  let m = /^(\d+)\/(\d+)$/.exec(t);
  if (m) { const q = Q(m[1], m[2]); return neg ? qneg(q) : q; }
  m = /^(\d*)(?:\.(\d*))?$/.exec(t);
  if (!m || (m[1] === '' && !m[2])) throw new Error('not a number: ' + s);
  const f = m[2] || '', q = Q(BigInt((m[1] || '0') + f), 10n ** BigInt(f.length));
  return neg ? qneg(q) : q;
}
const qv = v => typeof v === 'object' ? v : typeof v === 'string' ? qdec(v) : Number.isInteger(v) ? Q(v) : qdec(String(v));
const kstr = q => q.d === 1n ? q.n.toString() : places(q) >= 0 ? decPlain(q) : q.n + '/' + q.d;   /* a number in a key or a prm: ASCII, exact */
const fstr = q => isInt(q) ? String(q.n) : q.n + '/' + q.d;                  /* a slope as a fraction: -3/4, 5/3, 2 */
/* a number as read: −1.5, 7, 11/2 (a fraction only when it never ends; in html it is drawn as one) */
function numStr(q) { q = qv(q); const a = qabs(q); return (q.n < 0n ? '−' : '') + (places(a) < 0 ? cw(a.n) + '/' + cw(a.d) : withCommas(decPlain(a))); }
/* a whole number of 1,000 or more carries its comma, in words, worked lines, figures and points alike (the review's ruling 12,
   28 Nov 2026, as the lessons' figures print one: 3,000) */
const withCommas = s => s.replace(/^(\d+)/, m => m.length > 3 ? m.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m);
const cw = v => withCommas(String(v));   /* a whole number, or a fraction's top or bottom: 1,300 in −1/1,300 (ruling 12) */
const N = numStr;
const fracS = q => { q = qv(q); return (q.n < 0n ? '−' : '') + (isInt(q) ? cw(qabs(q).n) : cw(qabs(q).n) + '/' + cw(q.d)); };   /* −3/4, 5/3, 2 */
const money = q => { q = qv(q); return (q.n < 0n ? '−' : '') + '$' + (isInt(q) ? withCommas(String(qabs(q).n)) : withCommas(decPlain(qabs(q), 2))); };   /* $2.50, $40 */
const m2 = q => { q = qv(q); return (q.n < 0n ? '−' : '') + (isInt(q) ? cw(qabs(q).n) : withCommas(decPlain(qabs(q), 2))); };   /* 9.50, 1.75, 12 (an equation's money) */

/* ------------------------------------------------------------------ html */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fr = (n, d) => '<span class="fr"><span class="nu">' + n + '</span><span class="de">' + d + '</span></span>';
function nHtml(q) { q = qv(q); const a = qabs(q); return (q.n < 0n ? '−' : '') + (places(a) < 0 ? fr(cw(a.n), cw(a.d)) : withCommas(decPlain(a))); }
function fHtml(q) { q = qv(q); const a = qabs(q); return (q.n < 0n ? '−' : '') + (isInt(a) ? cw(a.n) : fr(cw(a.n), cw(a.d))); }   /* always a fraction */
/* what a screen reader says for a piece of math */
function speakH(h) {
  let t = String(h);
  /* a fraction, its numerator or denominator holding markup too (ruling 4: x/7 is "x over 7", never "x7") */
  for (let i = 0; i < 4; i++) t = t.replace(/<span class="fr"><span class="nu">((?:(?!<\/?span\b)[\s\S])*)<\/span><span class="de">((?:(?!<\/?span\b)[\s\S])*)<\/span><\/span>/, ' $1 over $2 ');
  t = t.replace(/<[^>]+>/g, '').replace(/&nbsp;| /g, ' ');
  /* a fraction typed with a slash, "3(4/3)" in a step, is said "over" too (ruling 4), never "slash" */
  t = t.replace(/(\d)\s*\/\s*(?=[−-]?\d)/g, '$1 over ');
  return t.replace(/□/g, ' box ').replace(/·/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/\+/g, ' plus ').replace(/=/g, ' equals ').replace(/\s+/g, ' ').trim();
}
const M = h => '<span class="m" role="img" aria-label="' + esc(speakH(h)) + '">' + h + '</span>';
const vi = v => '<i>' + v + '</i>';
const pairH = (x, y) => '(' + nHtml(x) + ', ' + nHtml(y) + ')';
const pairT = (x, y) => '(' + numStr(x) + ', ' + numStr(y) + ')';

/* ------------------------------------------------------------------ a line y = mx + b, and how it is written
   o: {y, x (the letters), mode: 'frac' (a slope from rise over run: −(3/4)x) | 'dec' (a story's: 1.5x) | 'money' (two decimals:
   1.75t + 9.50), first (b first: 60 + 25w, 40 − 2.50n)} */
const L_ = (m, b) => ({ m: qv(m), b: qv(b) });
const yAt = (l, x) => qadd(qmul(l.m, qv(x)), l.b);
const onLine = (l, x, y) => qeq(yAt(l, x), qv(y));
const lineThrough = (p, q) => { const m = qdiv(qsub(q[1], p[1]), qsub(q[0], p[0])); return { m, b: qsub(p[1], qmul(m, p[0])) }; };
function coefH(m, x, mode) {
  const a = qabs(m), neg = qsign(m) < 0;
  if (qeq(a, ONE)) return (neg ? '−' : '') + vi(x);
  const num = mode === 'money' ? m2(a) : mode === 'frac' || places(a) < 0 ? (isInt(a) ? cw(a.n) : fr(cw(a.n), cw(a.d))) : withCommas(decPlain(a));
  return (neg ? '−' : '') + num + vi(x);
}
function coefT(m, x, mode) {
  const a = qabs(m), neg = qsign(m) < 0;
  if (qeq(a, ONE)) return (neg ? '−' : '') + x;
  const num = mode === 'money' ? m2(a) : mode === 'frac' || places(a) < 0 ? (isInt(a) ? cw(a.n) : '(' + cw(a.n) + '/' + cw(a.d) + ')') : withCommas(decPlain(a));
  return (neg ? '−' : '') + num + x;
}
const constS = (b, mode) => mode === 'money' ? m2(b) : mode === 'frac' && !isInt(b) ? (places(b) < 0 ? fracS(b) : numStr(b)) : numStr(b);
function rhsH(l, o) {
  o = o || {}; const x = o.x || 'x', mode = o.mode || 'frac', m = l.m, b = l.bb != null ? l.bb : l.b;
  const t = m.n === 0n ? '' : coefH(m, x, mode), c = qabs(b), cs = mode === 'money' ? m2(c) : places(c) < 0 ? fr(cw(c.n), cw(c.d)) : withCommas(decPlain(c));
  if (!t) return (qsign(b) < 0 ? '−' : '') + cs;
  if (b.n === 0n) return t;
  if (o.first) return (qsign(b) < 0 ? '−' : '') + cs + (qsign(m) < 0 ? ' − ' + t.slice(1) : ' + ' + t);
  return t + (qsign(b) < 0 ? ' − ' : ' + ') + cs;
}
function rhsT(l, o) {
  o = o || {}; const x = o.x || 'x', mode = o.mode || 'frac', m = l.m, b = l.b;
  const t = m.n === 0n ? '' : coefT(m, x, mode), c = qabs(b), cs = mode === 'money' ? m2(c) : numStr(c);
  if (!t) return (qsign(b) < 0 ? '−' : '') + cs;
  if (b.n === 0n) return t;
  if (o.first) return (qsign(b) < 0 ? '−' : '') + cs + (qsign(m) < 0 ? ' − ' + t.slice(1) : ' + ' + t);
  return t + (qsign(b) < 0 ? ' − ' : ' + ') + cs;
}
const lineH = (l, o) => vi((o && o.y) || 'y') + ' = ' + rhsH(l, o);
const lineT = (l, o) => ((o && o.y) || 'y') + ' = ' + rhsT(l, o);
/* what a student types for a line: (5/3)x - 4, -4x + 14, 25w + 60 (ASCII; a fraction in parentheses) */
function lineType(l, x) {
  const m = l.m, b = l.b, a = qabs(m), neg = qsign(m) < 0;
  const c = qeq(a, ONE) ? '' : isInt(a) ? String(a.n) : places(a) >= 0 && !isInt(a) && l.dec ? decPlain(a) : '(' + a.n + '/' + a.d + ')';
  const t = m.n === 0n ? '' : (neg ? '-' : '') + c + x;
  const bs = isInt(b) ? String(qabs(b).n) : places(b) >= 0 ? decPlain(qabs(b)) : '(' + qabs(b).n + '/' + b.d + ')';
  if (!t) return kstr(b);
  if (b.n === 0n) return t;
  return t + (qsign(b) < 0 ? ' - ' : ' + ') + bs;
}

/* ------------------------------------------------------------------ reading what a student types
   readNum(text) — one number (a Hint step): 7, −28, 5.5, 11/2, 5 1/2.
   readAns(text) → {ok, q, shape ('num' | 'frac' | 'mixed' | 'expr'), letter, pt (a point (0, b) was typed)} or {ok: false, msg}
   readYN(text) → {ok, yes} or {ok: false, msg}
   readLine(text, o) → {ok, m, b, si (slope-intercept form), x, y (the letters), ...} or {ok: false, msg} */
const UNREAD = 'I can’t read that. Type just your answer, like 7, −3.5 or 2/3.';
function tidy(t) {
  return String(t == null ? '' : t).replace(/[−–—‒]/g, '-').replace(/[·∙⋅×✕]/g, '*').replace(/÷/g, '/').replace(/ /g, ' ')
    .replace(/\s+/g, ' ').trim().replace(/([\dA-Za-z)])\s*\.$/, '$1').trim();
}
function parseExpr(t) {                          /* numbers, + − * / and parentheses, exact; null if it is not that */
  const toks = [], re = /\s*(\d+\.?\d*|\.\d+|[+\-*/()])/y; let pos = 0;
  t = t.trim(); if (!t) return null;
  while (pos < t.length) { re.lastIndex = pos; const m = re.exec(t); if (!m) return null; toks.push(m[1]); pos = re.lastIndex; while (t[pos] === ' ') pos++; }
  if (/\d\s+\d/.test(t.replace(/\s*([+\-*/()])\s*/g, '$1'))) return { two: true };
  let i = 0; const isNum = x => /^[\d.]/.test(x);
  function atom() { const x = toks[i]; if (x === undefined) throw 0; if (isNum(x)) { i++; return qdec(x.replace(/\.$/, '')); } if (x === '(') { i++; const e = expr(); if (toks[i] !== ')') throw 0; i++; return e; } throw 0; }
  function unary() { if (toks[i] === '-') { i++; return qneg(unary()); } if (toks[i] === '+') { i++; return unary(); } return atom(); }
  function term() { let a = unary(); for (;;) { const x = toks[i]; if (x === '*') { i++; a = qmul(a, unary()); } else if (x === '/') { i++; const b = unary(); if (b.n === 0n) throw 1; a = qdiv(a, b); } else if (x === '(') a = qmul(a, atom()); else return a; } }
  function expr() { let a = term(); for (;;) { if (toks[i] === '+') { i++; a = qadd(a, term()); } else if (toks[i] === '-') { i++; a = qsub(a, term()); } else return a; } }
  try {
    const v = expr(); if (i !== toks.length) return null;
    const n = toks.length, numAt = k => isNum(toks[k]);
    const shape = (n === 1 && numAt(0)) || (n === 2 && toks[0] === '-' && numAt(1)) ? 'num'
      : (n === 3 && numAt(0) && toks[1] === '/' && numAt(2)) || (n === 4 && toks[0] === '-' && numAt(1) && toks[2] === '/' && numAt(3)) ? 'frac' : 'expr';
    return { val: v, shape };
  } catch (e) { return e === 1 ? { zero: true } : null; }
}
/* a mixed number (the review's ruling 3, 28 Nov 2026, as the kit reads one): a whole number, a space and a proper fraction,
   5 1/2 = 5 + 1/2 (after a minus, −(5 + 1/2)); a whole number, a space and any other number is two numbers, never a product */
function parseNum(s) {                           /* a mixed number (5 1/2), or an expression of numbers; a leading + is the number */
  s = s.trim().replace(/^\+\s*(?=[\d.(])/, '');
  const m = /^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(s);
  if (m) { if (m[4] === '0') return { zero: true }; if (BigInt(m[3]) >= BigInt(m[4])) return { two: true };
    const v = qadd(Q(m[2]), Q(m[3], m[4])); return { val: m[1] ? qneg(v) : v, shape: 'mixed' }; }
  return parseExpr(s);
}
/* the thousands commas of a number, dropped: 13,000 and 1,000t (ruling 1); a comma not followed by exactly three digits stays, so
   "0,5" is still told to use a period */
const dropThousands = t => t.replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
const UNITW = /\b(?:dollars?|percent|feet|foot|ft|inches|inch|in|centimeters?|cm|meters?|miles?|gallons?|liters?|quarts?|cups?|pounds?|ounces?|degrees?|celsius|fahrenheit|per|each|every|hours?|minutes?|days?|weeks?|years?|months?|units?|squares?|the|is|it|of|about)\b/gi;
function readAns(text, o) {
  o = o || {};
  const raw = String(text == null ? '' : text);
  if (!raw.trim()) return { ok: false, blank: true };
  if (raw.length > 60) return { ok: false, msg: 'That is too long to read. Type just your answer.' };
  let t = dropThousands(tidy(raw));
  /* a point (0, b) for a value of y when x is 0 (standing decision 2: a key accepts 4 or (0, 4)) */
  const pm = /^\(\s*([+-]?[\d./ ]+?)\s*,\s*([+-]?[\d./ ]+?)\s*\)$/.exec(t);
  if (pm && o.point) { const a = parseNum(pm[1]), b = parseNum(pm[2]); if (a && a.val && b && b.val && a.val.n === 0n) return { ok: true, q: b.val, shape: b.shape, pt: true, frac: fracTyped(pm[2]) }; return { ok: false, msg: 'Type the value of y when x is 0: one number.' }; }
  if (/\d,\d/.test(t)) return { ok: false, msg: 'Use a period for a decimal point, like 5.5, and one number in a box.' };
  t = bareNum(t);
  if (/[<>≤≥]/.test(t)) return { ok: false, msg: 'Type one number, with no &lt;, &gt;, ≤ or ≥.' };
  t = t.replace(/\$/g, ' ').replace(UNITW, ' ').replace(/[°%]/g, ' ').replace(/\s+/g, ' ').trim();
  let letter = null, m;
  if ((m = /^([a-z])\s*=\s*(.+)$/i.exec(t))) { letter = m[1]; t = bareNum(m[2]); }
  else if ((m = /^(.+?)\s*=\s*([a-z])$/i.exec(t))) { letter = m[2]; t = bareNum(m[1]); }
  if (/[a-z=]/i.test(t)) return { ok: false, msg: o.word || UNREAD };
  const r = parseNum(t);
  if (!r) return { ok: false, msg: UNREAD };
  if (r.zero) return { ok: false, msg: 'That divides by 0.' };
  if (r.two) return { ok: false, msg: 'I see two numbers with a space between them. Type one number, or a mixed number like 2 1/2.' };
  return { ok: true, q: r.val, shape: r.shape, letter, frac: fracTyped(t) };
}
/* a number as typed, made bare: a leading + is the number (the kit's rule; ruling 16, 28 Nov 2026: "+13" is 13), and a number or a
   fraction in one pair of parentheses is that number: (2/3), −(2/3), (−4) */
function bareNum(t) {
  t = String(t).trim().replace(/^\+\s*/, '');
  const pp = /^(-?)\(\s*([+-]?\d*\.?\d+(?:\s*\/\s*\d+)?)\s*\)$/.exec(t);
  if (pp) { const inner = pp[2].replace(/\s+/g, '').replace(/^\+/, ''), neg = !!pp[1] !== (inner[0] === '-'); t = (neg ? '-' : '') + inner.replace(/^-/, ''); }
  return t;
}
/* a fraction as typed, its numerator and denominator as written (−6/4 stays −6/4), for the note "In lowest terms, …" (ruling 15) */
function fracTyped(t) { const m = /^\s*\+?\s*(-?)\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(String(t)); return m && m[3] !== '0' ? { neg: !!m[1], n: BigInt(m[2]), d: BigInt(m[3]) } : null; }
/* yes or no; both words in one box is not an answer (ruling 14): "yes no", "no, yes", "y n" */
function readYN(text) {
  /* the cap every reader has (ruling 23), before any pattern runs: "[.!]+$" alone takes a second over 50,000 full stops */
  const raw = String(text == null ? '' : text);
  if (!raw.trim()) return { ok: false, blank: true };
  if (raw.length > 60) return { ok: false, msg: 'That is too long to read. Type yes or no.' };
  const t = raw.trim().toLowerCase().replace(/[.!]+$/, '');
  if (!t) return { ok: false, blank: true };
  const m = /^(yes|y|no|n)\b/.exec(t);
  if (!m || (t.length > m[0].length && !/^[\s,;:—-]/.test(t.slice(m[0].length)))) return { ok: false, msg: 'Type yes or no.' };
  const yes = m[1][0] === 'y', rest = t.slice(m[0].length).split(/[^a-z]+/).filter(Boolean);
  if (rest.some(w => (w === 'yes' || w === 'no') && (w === 'yes') !== yes) || (rest.length === 1 && /^[yn]$/.test(rest[0]) && (rest[0] === 'y') !== yes)) return { ok: false, both: true, msg: 'That holds both yes and no. Type one of them.' };
  return { ok: true, yes };
}
/* a Hint step's number, read by the boxes' own path (ruling 24): (−3), 7., −(3/2), 4.50 dollars, 1,250, +5 and 5 1/2 are numbers
   there as in a box; a sum still to work out is not one */
function readNum(text) {
  const r = readAns(text);
  return r.ok && r.shape !== 'expr' ? r.q : null;
}
/* a linear expression in one letter, exactly: 5/3x, (5/3)x, 5x/3, −x, 0.6x, 60 + 25w, terms in any order, 3/5(x − 5) + 1 —
   a fraction bar binds left to right (5/3x is (5/3)x, as the units write it). → {ok, m, b, letter, si, dec: a decimal slope typed}
   si: slope-intercept form — one term with the letter (a number times it, or it over a number) and at most one number added */
function readExpr(src) {
  const toks0 = [], gap = [], re = /\s*(\d+\.?\d*|\.\d+|[a-z]|[+\-*/()^])/iy; let pos = 0; const t = src.trim();
  if (!t) return null;
  while (pos < t.length) { const p0 = pos; re.lastIndex = pos; const m = re.exec(t); if (!m) return { bad: 'char' }; toks0.push(m[1]); gap.push(p0 > 0 && /\s/.test(t[p0 - 1])); pos = re.lastIndex; while (t[pos] === ' ') pos++; }
  if (toks0.indexOf('^') >= 0) return { bad: 'power' };
  /* a mixed number (ruling 3): a whole number, a space and a proper fraction is one number, "#4/3" here (1 1/3x is (4/3)x, and
     −1 1/3x is −(4/3)x); a whole number, a space and any other number is two numbers side by side, which this page never means
     as a product: not read */
  const isW = x => /^\d+$/.test(x), toks = [];
  for (let k = 0; k < toks0.length; k++) {
    const x = toks0[k];
    if (isW(x) && isW(toks0[k + 1] || '') && gap[k + 1] && toks0[k + 2] === '/' && isW(toks0[k + 3] || '') && toks0[k - 1] !== '/') {
      const r = BigInt(toks0[k + 1]), d = BigInt(toks0[k + 3]);
      if (d === 0n) return { bad: 'zero' };
      if (r >= d) return { bad: 'nums' };
      toks.push('#' + (BigInt(x) * d + r) + '/' + d); k += 3; continue; }
    if (/^[\d.]/.test(x) && /^[\d.]/.test(toks0[k + 1] || '') && gap[k + 1]) return { bad: 'nums' };
    toks.push(x);
  }
  let i = 0, letter = null;
  const isNum = x => /^[\d.#]/.test(x), isLet = x => /^[a-z]$/i.test(x);
  /* a value: {c: rational (number part), k: coefficient of the letter, grp: a sum with the letter inside parentheses, terms} */
  const V = (c, k) => ({ c, k: k || ZERO, grp: false });
  const vadd = (a, b, s) => ({ c: s > 0 ? qadd(a.c, b.c) : qsub(a.c, b.c), k: s > 0 ? qadd(a.k, b.k) : qsub(a.k, b.k), grp: a.grp || b.grp });
  function vmul(a, b) { if (a.k.n !== 0n && b.k.n !== 0n) throw 'square'; return { c: qmul(a.c, b.c), k: qadd(qmul(a.k, b.c), qmul(b.k, a.c)), grp: a.grp || b.grp }; }
  function vdiv(a, b) { if (b.k.n !== 0n) throw 'over'; if (b.c.n === 0n) throw 'zero'; return { c: qdiv(a.c, b.c), k: qdiv(a.k, b.c), grp: a.grp || b.grp }; }
  const top = [];
  function atom() {
    const x = toks[i]; if (x === undefined) throw 'end';
    if (isNum(x)) { i++; return V(qdec(x.replace(/^#/, '').replace(/\.$/, ''))); }
    if (isLet(x)) { i++; const l = x.toLowerCase(); if (letter && letter !== l) throw 'two'; letter = l; return V(ZERO, ONE); }
    if (x === '(') { i++; const depth0 = 1; const e = expr(false); if (toks[i] !== ')') throw ')'; i++; return Object.assign({}, e, { grp: e.grp || (e.k.n !== 0n && e.terms > 1) }); }
    throw 'char';
  }
  function unary() { if (toks[i] === '-') { i++; const v = unary(); return { c: qneg(v.c), k: qneg(v.k), grp: v.grp }; } if (toks[i] === '+') { i++; return unary(); } return atom(); }
  function term() {
    let a = unary();
    for (;;) { const x = toks[i];
      if (x === '*') { i++; a = vmul(a, unary()); }
      else if (x === '/') { i++; a = vdiv(a, unary()); }
      else if (x !== undefined && (isNum(x) || isLet(x) || x === '(')) a = vmul(a, atom());
      else return a; }
  }
  function expr(isTop) {
    let a = term(), n = 1; if (isTop) top.push(a);
    for (;;) { if (toks[i] === '+' || toks[i] === '-') { const s = toks[i] === '+' ? 1 : -1; i++; const b = term(); n++; if (isTop) top.push(b); a = vadd(a, b, s); } else return Object.assign(a, { terms: n }); }
  }
  try {
    const v = expr(true); if (i !== toks.length) return { bad: 'left' };
    const lt = top.filter(x => x.k.n !== 0n), ct = top.filter(x => x.k.n === 0n);
    const si = !v.grp && lt.length <= 1 && ct.length <= 1 && !top.some(x => x.grp);
    const dec = /\d\.\d*\s*[a-z]|\d\.\d*\s*\*\s*[a-z]/i.test(t) || /[a-z]\s*\*\s*\d*\.\d/i.test(t);
    return { ok: true, m: v.k, b: v.c, letter, si, dec };
  } catch (e) { return { bad: String(e) }; }
}
function readLine(text, o) {
  o = o || {}; const y = o.y || 'y', x = o.x || 'x';
  const raw = String(text == null ? '' : text);
  if (!raw.trim()) return { ok: false, blank: true };
  if (raw.length > 60) return { ok: false, msg: 'That is too long to read. Type the right side of the equation.' };
  /* a dollar sign and the unit words are dropped, as the number boxes drop them (ruling 25): c = 26n + $75, 26n + 75 dollars */
  let t = tidy(dropThousands(tidy(raw)).replace(/\$/g, ' ').replace(UNITW, ' ')).replace(/^=\s*/, '');
  if (/[<>≤≥]/.test(t)) return { ok: false, msg: 'Type an equation, with no &lt;, &gt;, ≤ or ≥.' };
  if (/\d,\d/.test(t)) return { ok: false, msg: 'Use a period for a decimal point, like 0.5.' };
  const START = 'Start with ' + y + ' =, then the right side, like ' + y + ' = 2' + x + ' − 5.';
  const why = r => { const w = r && r.bad;
    return w === 'power' ? 'A line has no power of ' + x + '. Type it like 2' + x + ' − 5.' : w === 'two' ? 'Use one letter on the right side: ' + x + '.' : w === 'square' || w === 'over' ? 'That is not a line. Type it like 2' + x + ' − 5.' : w === 'zero' ? 'That divides by 0.'
      : w === 'nums' ? 'I see two numbers with a space between them. Type one number, or a mixed number like 1 1/3.' : 'I can’t read that. Type the right side of the equation, like 2' + x + ' − 5 or −(3/4)' + x + ' + 1.'; };
  let dep = null, shift = null; const sides = t.split('=').map(s => unwrap(s.trim()));
  if (sides.length > 2) return { ok: false, msg: 'Type one equation, with one equals sign.' };
  if (sides.length === 2) {
    const [L, R] = sides;
    if (/^[a-z]$/i.test(L)) { dep = L.toLowerCase(); t = R; }
    else if (/^[a-z]$/i.test(R)) { dep = R.toLowerCase(); t = L; }
    else {
      /* y − 4 = 2(x − 1) (ruling 18): a side that is one letter plus or minus a number is that letter, the number moved to the
         other side; the right line read this way is not in slope-intercept form yet */
      const side = s => { const e = readExpr(s); return e && e.ok && e.letter && qeq(e.m, ONE) ? e : null; };
      const eL = side(L), eR = side(R), oR = readExpr(R), oL = readExpr(L);
      if (eL && oR && oR.ok && oR.letter !== eL.letter) { dep = eL.letter; shift = eL.b; t = R; }
      else if (eR && oL && oL.ok && oL.letter !== eR.letter) { dep = eR.letter; shift = eR.b; t = L; }
      else return { ok: false, msg: START };
    }
  } else t = unwrap(t);
  const r = readExpr(t);
  if (!r || !r.ok) return { ok: false, msg: why(r) };
  /* the same letter on both sides (x = 5x + 5): not a line in y, so not read (ruling 14) */
  if (dep && r.letter && dep === r.letter) return { ok: false, msg: START };
  if (shift && shift.n !== 0n) return Object.assign({ ok: true, dep }, r, { b: qsub(r.b, shift), si: false, ps: true });   /* a zero shift (+y, 1y, y + 0) is the letter itself (Unit 7's review, U10-1) */
  return Object.assign({ ok: true, dep }, r);
}
/* a side in one pair of parentheses is that side: y = (5x + 5) is y = 5x + 5 (ruling 14); (x + 1)(x + 2) is not one pair */
function unwrap(s) {
  for (;;) { if (s[0] !== '(' || s[s.length - 1] !== ')') return s;
    let d = 0, k = 0; for (; k < s.length; k++) { if (s[k] === '(') d++; else if (s[k] === ')') { d--; if (!d) break; } }
    if (k !== s.length - 1) return s; s = s.slice(1, -1).trim(); }
}

/* ------------------------------------------------------------------ the questions */
const UNIT_ID = 'a7u10';
const TITLES = ['Linear, and Also Proportional?', 'Slope', 'Graphing a Line', 'Slope and y-Intercept in Context', 'Writing the Equation of a Line'];
const NAMES = ['Mia', 'Leo', 'Ava', 'Ben', 'Nia', 'Omar', 'Lucia', 'Kai', 'Maya', 'Zoe', 'Andre', 'Isla', 'Mateo', 'Grace', 'Jalen', 'Ruby', 'Eli', 'Hana', 'Felix', 'Sofia'];
const LET = 'ABCDE';
const SECT = (title, items) => ({ title, items });
const keyOf = (fam, prm) => fam + ':' + JSON.stringify(prm, (k, v) => typeof v === 'bigint' ? String(v) : v);
let CLEAN = null;
function setClean(fn) { CLEAN = fn; }
function D(slot, seed, build) { return KIT.draw(UNIT_ID, seed, slot, build, it => !CLEAN || CLEAN(it)); }
const nz = (T, lo, hi) => T.until(() => T.ri(lo, hi), v => v !== 0);
const pm = (T, lo, hi) => T.ri(lo, hi) * (T.r() < 0.5 ? -1 : 1);
const gcdN = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const qs = q => kstr(q);                                                 /* a number in a prm: exact text */

/* the review's ruling 53 (28 Nov 2026): no table is built when the unit loads (it cost 434 ms on the site's server and on every
   phone) — each the first time a question needs it, then kept, with the same contents in the same order. lazy(f): f's value, made
   once; lazyAt(f): f(k) for each k, made once each. kq(v): kstr(qv(v)), kept for each number, numeral or exact value met */
const lazy = f => { let v, done = false; return () => { if (!done) { v = f(); done = true; } return v; }; };
const lazyAt = f => { const c = new Map(); return k => { if (!c.has(k)) c.set(k, f(k)); return c.get(k); }; };
const KQ = new Map(), KW = new WeakMap();
const kq = v => { if (typeof v === 'number' && Number.isSafeInteger(v)) return String(v);   /* a whole number's key is its numeral */
  if (v !== null && typeof v === 'object') { if (v.d === 1n) return v.n.toString(); let s = KW.get(v); if (s === undefined) { s = kstr(qv(v)); KW.set(v, s); } return s; }
  let s = KQ.get(v); if (s === undefined) { s = kstr(qv(v)); KQ.set(v, s); } return s; };
const QN = new Map(), qOf = v => { let q = QN.get(v); if (q === undefined) { q = qv(String(v)); QN.set(v, q); } return q; };   /* a number's exact value, kept */
/* ruling 43: what the lessons, the review and the practice paper show (shown.js, read from the specs by shown10.py) */
const SHOWN = (node ? require('./shown.js') : root.U10Shown) || { lines: [], pts: [], tables: [], stories: [], curves: [], tris: [] };
const SH = { lines: new Set(SHOWN.lines), pts: new Set(SHOWN.pts), tables: new Set(SHOWN.tables), curves: new Set(SHOWN.curves), drawn: new Set(SHOWN.drawn || []), marked: new Set(SHOWN.marked || []), tris: new Set(SHOWN.tris || []) };
const lineKey = (m, b) => kq(m) + ',' + kq(b);
const ptsKey = (p, q) => [kq(p[0]) + ',' + kq(p[1]), kq(q[0]) + ',' + kq(q[1])].sort().join(';');
const tabKey = pairs => pairs.map(([x, y]) => kq(x) + ':' + kq(y)).sort().join('|');
/* the glossary's worked examples and the help's own example lines (help.js): numbers of their own — no lesson's, the review's or
   the paper's (every line below is off shown.js, the lines through its point pairs and its tables too) — which no question of
   this page uses (the lead, 27 Nov 2026: a card's example is "never a paper's, a lesson's or a page question's numbers").
   [[m numerator, m denominator], b]; pts, the point pairs the cards name; tris, a card's slope triangle [rise, run] (Q7 avoids it) */
const GLOSS_EX = { rate: [[3, 1], 6], linear: [[6, 1], 2], propYes: [[2, 3], 0], propNo: [[2, 3], 2], slope: [[3, 2], 1], riseRun: [[-3, 2], 8],
  yint: [[2, 1], -4], yintW: [[3, 1], -6], slopeInt: [[-4, 1], 6], coefX: [[-1, 2], 9], origin: [[6, 1], 0], story: [[5, 1], 8],
  /* the help's own pictures: y = (1/2)x + 3 to graph (Q8), the steps of y = 2x + 5 (Q10, Q12), y = 4x and y = 4x + 1 (Q2) */
  graphHelp: [[1, 2], 3], stepHelp: [[2, 1], 5], propHelp: [[4, 1], 0], propHelp1: [[4, 1], 1],
  pts: [[[1, 9], [3, 15]], [[0, 2], [1, 8]], [[1, 8], [2, 14]], [[2, 4], [4, 7]], [[2, 5], [4, 2]]], tris: [[3, 5]] };
const GL = { lines: new Set(Object.keys(GLOSS_EX).filter(k => k !== 'pts' && k !== 'tris').map(k => lineKey(Q(GLOSS_EX[k][0][0], GLOSS_EX[k][0][1]), Q(GLOSS_EX[k][1])))),
  pts: new Set(GLOSS_EX.pts.map(([p, q]) => ptsKey([Q(p[0]), Q(p[1])], [Q(q[0]), Q(q[1])]))), tris: new Set(GLOSS_EX.tris.map(t => t.join(','))) };
const shownLine = (m, b) => SH.lines.has(lineKey(m, b)) || GL.lines.has(lineKey(m, b));
const shownPts = (p, q) => SH.pts.has(ptsKey(p, q)) || GL.pts.has(ptsKey(p, q));
const shownTable = pairs => SH.tables.has(tabKey(pairs));
const shownCurve = a => SH.curves.has(kq(a));
/* a four-graph question re-asks graphs: a drawn line the specs' planes draw, or two dots their planes mark together */
const shownDrawn = (m, b) => SH.drawn.has(lineKey(m, b));
const shownDots = pts => pts.some((p, i) => pts.some((q, j) => j > i && SH.marked.has(ptsKey(p, q))));
/* the same for dots at whole numbers given as plain numbers, xs[i], ys[i] (ruling 53: Q3's lists, read without building a value
   for each dot first): a whole number's key is its numeral, and two dots' key is the two in order, as ptsKey writes it */
const shownDotsN = (xs, ys) => { for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) {
  const a = xs[i] + ',' + ys[i], b = xs[j] + ',' + ys[j]; if (SH.marked.has(a < b ? a + ';' + b : b + ';' + a)) return true; } return false; };
/* the line through a plane's marked points (ruling 31: the paper's Q3 graph D, dots on y = 2x + 2): Q3's graphs re-ask graphs, so
   its wrong lines and dots keep off these and the drawn lines */
const MLt = lazy(() => new Set([...SH.marked].map(k => { const c = k.split(/[;,]/);
  /* two points at whole numbers (most): the slope (y2 − y1)/(x2 − x1) and b = (y1·x2 − y2·x1)/(x2 − x1), made at once (ruling 53) */
  if (c.length === 4 && c.every(v => /^-?\d+$/.test(v))) { const [x1, y1, x2, y2] = c.map(Number); return x1 === x2 ? null : lineKey(Q(y2 - y1, x2 - x1), Q(y1 * x2 - y2 * x1, x2 - x1)); }
  const [p, q] = k.split(';').map(z => z.split(',').map(v => qv(v)));
  if (qeq(p[0], q[0])) return null; const l = lineThrough(p, q); return lineKey(l.m, l.b); }).filter(Boolean)));
const shownMarkedLine = (m, b) => MLt().has(lineKey(m, b));
/* a story the specs tell, holding all of these numbers (each as often as it is given): only the stories that hold the first are read */
const STORYIX = lazy(() => { const ix = new Map(); (SHOWN.stories || []).forEach((set, i) => set.forEach(n => { const a = ix.get(n) || []; if (a[a.length - 1] !== i) a.push(i); ix.set(n, a); })); return ix; });
const storyShown = nums => { const SS = SHOWN.stories || [], ks = nums.map(kq); if (!ks.length) return SS.length > 0;
  return (STORYIX().get(ks[0]) || []).some(i => { const pool = SS[i].slice(); return ks.every(n => { const j = pool.indexOf(n); if (j < 0) return false; pool.splice(j, 1); return true; }); }); };

function numPart(o) { return Object.assign({ kind: 'num', label: '', stem: '' }, o); }
const table = (rows, o) => Object.assign({ kind: 'table', rows }, o || {});

/* ---------- section 1: MA.8.AR.3.1, linear and also proportional? */
/* Q1 — a table of a linear relationship with no pair for x = 0: what is y when x is 0, and is it also proportional? About one set
   in four is proportional (y is 0 at x = 0). Four pairs, equal or unequal steps, whole or half slopes. */
/* a proportional table's rate: a line through the origin that no lesson shows (most of y = kx for small k are shown), whole, a half,
   a third or a quarter, positive or negative */
/* Q1's rates (the review's ruling 13, 28 Nov 2026): one pool for the proportional tables and the others, drawn the same way, so
   a table's rate never gives the yes or no away — every whole rate to 12, half, third and quarter to 4 whose y = mx no lesson
   shows (ruling 43 leaves out 1–5, 7, 8, 9, 1/2, 3/2 and more). By kind and sign: Q1RATES[kind][sign] */
const Q1RATESt = lazy(() => { const out = {}; [[1, 12], [2, 8], [3, 12], [4, 16]].forEach(([d, kmax]) => { out[d] = { 1: [], '-1': [] };
  for (let k = 1; k <= kmax; k++) { if (gcdN(k, d) !== 1) continue; [1, -1].forEach(sg => { const m = Q(sg * k, d); if (!shownLine(m, ZERO)) out[d][sg].push(m); }); } }); return out; });
/* the kinds' weights (ruling 50), and the rates a table of four x's can hold: four steps of the denominator at least, a change of
   44 at most (64 for a rate of 8 or more) */
const Q1KIND = [[1, 0.5], [2, 0.15], [3, 0.2], [4, 0.15]];
/* every row of four x's up to `units` steps: starting 1 to 5 steps in (1 to 3 for a fraction's), then three equal steps (1 to 5;
   1 or 2 for a fraction's) or three of 1 to 3 that are not all the same */
const Q1ROWS = (units, frac) => { const eq = [], uneq = [];
  for (let x0 = 1; x0 <= (frac ? 3 : 5); x0++) { (frac ? [1, 2] : [1, 2, 3, 4, 5]).forEach(st => { if (x0 + 3 * st <= units) eq.push([x0, x0 + st, x0 + 2 * st, x0 + 3 * st]); });
    for (let a = 1; a <= 3; a++) for (let b = 1; b <= 3; b++) for (let c = 1; c <= 3; c++) if (!(a === b && b === c) && x0 + a + b + c <= units) uneq.push([x0, x0 + a, x0 + a + b, x0 + a + b + c]); }
  return { eq, uneq }; };
const Q1OKt = lazy(() => { const R = Q1RATESt(), O = {}; Object.keys(R).forEach(d => { O[d] = {}; [1, -1].forEach(sg => { O[d][sg] = R[d][sg].filter(m => 4 * Number(m.d) * Math.abs(qnum(m)) <= (Math.abs(qnum(m)) >= 8 ? 64 : 44)); }); }); return O; });
function q1(seed) {
  /* rising or falling, half and half (the review's ruling 43, 28 Nov 2026): the sign is the set's own, drawn once in a slot of its
     own and kept through every retry. Drawn with the rest, it came out falling in about two sets in three: a rising table more
     often runs past ±60 or onto a lesson's line, and its retry could fall. The rest is drawn as before, alike for either answer */
  const sg = KIT.draw(UNIT_ID, seed, 'q1sign', T => (T.r() < 0.5 ? -1 : 1), () => true);
  /* the rate's kind — whole (half the sets), halves (15%), thirds (20%), quarters (15%) — drawn once in a slot of its own, as the
     sign is (the review's ruling 50: drawn with the rest, the retries dropped the whole rates and a third came in 46% of sets). A
     kind with no rate for the set's sign (no rising half: y = x/2, 3x/2, 5x/2, 7x/2 are the lessons' lines) gives its share to the
     rest by the same weights */
  const Q1OK = Q1OKt(), d = KIT.draw(UNIT_ID, seed, 'q1den', T => { const W = Q1KIND.filter(([k]) => Q1OK[k][sg].length), tot = W.reduce((a, z) => a + z[1], 0);
    let r = T.r() * tot; for (const [k, wk] of W) { r -= wk; if (r < 0) return k; } return W[W.length - 1][0]; }, () => true);
  return D('q1', seed, T => {
    const prop = T.r() < 0.2, m = T.pick(Q1OK[d][sg]);
    const b = prop ? ZERO : Q(nz(T, -9, 16));
    /* the four x's, in steps of the rate's denominator, one of every row that fits the change the table allows (so a steep rate
       is not redrawn until a flatter one comes: the kind stays as drawn). The change is 44 at most, every y within ±60; for a rate
       of 8 or more, 64, every y within ±80 — held to 44, such a table had only the x's 1, 2, 3, 4, in 41% of sets */
    const even = Number(m.d), CH = Math.abs(qnum(m)) >= 8 ? 64 : 44, units = Math.floor(Math.min(20, CH / Math.abs(qnum(m))) / even), equal = T.r() < 0.55;
    const RW = Q1ROWS(units, even > 1), u = T.pick((equal && RW.eq.length) || !RW.uneq.length ? RW.eq : RW.uneq);
    if (!u) return { bad: true };
    const xs = u.map(v => v * even);
    if (!equal && new Set(xs.slice(1).map((x, k) => x - xs[k])).size === 1) return { bad: true };
    const ys = xs.map(x => yAt({ m, b }, x));
    /* the change across the table at most CH, whatever the start (|b| ≤ 16): a limit on y itself turned away more steep rising
       tables with a start than without one, and the rate began to tell the answer (rulings 13 and 43) */
    if (ys.some(v => !isInt(v)) || Math.abs(qnum(qmul(m, Q(xs[3])))) > CH || xs[3] > 20) return { bad: true };
    if (shownLine(m, b) || shownTable(xs.map((x, k) => [Q(x), ys[k]]))) return { bad: true };
    const prm = { m: qs(m), b: qs(b), xs };
    return { type: 'solo', stem: 'A table of a linear relationship is shown. What is y when x is 0? Is the relationship also proportional?',
      fig: table([{ name: 'x', vals: xs.map(v => Q(v)) }, { name: 'y', vals: ys }]),
      part: { kind: 'start', fam: 'start0', label: '', stem: '', prm, xs: xs.map(v => Q(v)), ys, l: { m, b }, ans: [b, b.n === 0n ? 'yes' : 'no'], key: keyOf('start0', prm) } };
  });
}
/* Q2 — select all that are also proportional: four equations (shuffled, A–D) and a description (E, last, saying what x and y are);
   two or three right; the stem never says how many. Every wrong option is a named reason. */
const DESC_RIGHT = [
  { id: 'tickets', t: (k) => 'The cost y, in dollars, of x movie tickets is ' + money(k) + ' for every ticket.', k: [6, 14, 0.25] },
  { id: 'soil', t: (k) => 'The weight y, in pounds, of x bags of soil is ' + numStr(k) + ' pounds for every bag.', k: [8, 40, 1] },
  { id: 'cyclist', t: (k) => 'The distance y, in miles, that a cyclist rides in x hours is ' + numStr(k) + ' miles for every hour.', k: [9, 16, 1] },
  { id: 'hose', t: (k) => 'The water y, in gallons, that a hose adds in x minutes is ' + numStr(k) + ' gallons for every minute.', k: [3, 12, 0.5] },
  { id: 'apples', t: (k) => 'The cost y, in dollars, of x pounds of apples is ' + money(k) + ' for every pound.', k: [1.25, 3.75, 0.25] }];
const DESC_WRONG = [
  { id: 'kayak', t: (f, k) => 'The cost y, in dollars, of renting a kayak for x hours is ' + money(f) + ' plus ' + money(k) + ' for every hour.', f: [10, 30, 5], k: [6, 15, 1], why: 'a start amount: 0 hours cost ', u: '' },
  { id: 'rides', t: (f, k) => 'The cost y, in dollars, of x rides is ' + money(f) + ' for a card plus ' + money(k) + ' for every ride.', f: [2, 6, 1], k: [1.25, 3.5, 0.25], why: 'a start amount: 0 rides cost ', u: '' },
  { id: 'plantd', t: (f, k) => 'The height y, in centimeters, of a plant x weeks after it is measured is ' + numStr(f) + ' centimeters plus ' + numStr(k) + ' centimeters for every week.', f: [3, 12, 1], k: [2, 5, 0.5], why: 'a start amount: at 0 weeks the plant is ', u: ' centimeters' },
  { id: 'pizza', t: (f, k) => 'The cost y, in dollars, of a pizza with x toppings is ' + money(f) + ' plus ' + money(k) + ' for every topping.', f: [7, 12, 1], k: [1.25, 2.5, 0.25], why: 'a start amount: 0 toppings cost ', u: '', avoid: true }];
const pickStep = (T, r) => { const n = Math.round((r[1] - r[0]) / r[2]); return qadd(qv(String(r[0])), qmul(Q(T.ri(0, n)), qv(String(r[2])))); };
function q2(seed, used) {
  used = used || new Set();
  return D('q2', seed, T => {
    const k = T.pick([2, 3, 3]), descRight = T.r() < 0.45, nEqR = k - (descRight ? 1 : 0);
    const RK = T.shuffle(['whole', 'dec', 'frac', 'neg', 'one', 'over']), WK = T.shuffle(['addFirst', 'addLast', 'sub', 'paren']);
    const opts = [];
    const add = o => { if (opts.some(z => z.text === o.text || (z.m && o.m && qeq(z.m, o.m) && qeq(z.b, o.b) && z.kind === o.kind))) return false; opts.push(o); return true; };
    const eqO = (kind, l, html, why) => ({ kind, m: l.m, b: l.b, ok: !why, html: M(html), text: html.replace(/<[^>]+>/g, ''), why: why || '' });
    for (const kd of RK.slice(0, nEqR)) {
      let o;
      if (kd === 'whole') { const c = Q(T.ri(2, 12)); o = eqO(kd, L_(c, 0), lineH(L_(c, 0))); }
      else if (kd === 'dec') { const c = qdiv(Q(T.ri(2, 95)), Q(10)); if (isInt(c)) return { bad: true }; o = eqO(kd, L_(c, 0), lineH(L_(c, 0), { mode: 'dec' })); }
      else if (kd === 'frac') { const q = T.ri(2, 9), p = T.ri(1, 11); if (gcdN(p, q) !== 1) return { bad: true }; const c = Q(p, q); o = eqO(kd, L_(c, 0), lineH(L_(c, 0))); }
      else if (kd === 'neg') { const w = T.pick(['w', 'd', 'f']), c = w === 'w' ? Q(-T.ri(2, 9)) : w === 'd' ? qneg(qdiv(Q(T.ri(2, 45)), Q(10))) : qneg(Q(T.ri(1, 5), T.ri(2, 7))); if (isInt(c) && w !== 'w' || qeq(c, qneg(ONE))) return { bad: true }; o = eqO(kd, L_(c, 0), lineH(L_(c, 0), { mode: w === 'd' ? 'dec' : 'frac' })); }
      else if (kd === 'one') { const c = T.r() < 0.6 ? ONE : qneg(ONE); o = eqO(kd, L_(c, 0), lineH(L_(c, 0))); }
      else { const q = T.ri(2, 9); o = eqO(kd, L_(Q(1, q), 0), vi('y') + ' = ' + fr(vi('x'), String(q))); }
      if (!add(o)) return { bad: true };
    }
    for (const kd of WK.slice(0, 4 - nEqR)) {
      let o;
      const mm = T.r() < 0.25 ? qneg(Q(T.ri(1, 6))) : T.r() < 0.3 ? qdiv(Q(T.ri(5, 45)), Q(10)) : Q(T.ri(2, 9)), bb = Q(T.ri(1, 12));
      if (isInt(mm) === false && places(mm) >= 0 && kd === 'paren') return { bad: true };
      const md = isInt(mm) ? 'frac' : 'dec';
      if (kd === 'addFirst') o = eqO(kd, L_(mm, bb), lineH(L_(mm, bb), { first: true, mode: md }), 'a number added, written first: y is ' + numStr(bb) + ' when x is 0');
      else if (kd === 'addLast') o = eqO(kd, L_(mm, bb), lineH(L_(mm, bb), { mode: md }), 'a number added: y is ' + numStr(bb) + ' when x is 0');
      else if (kd === 'sub') o = eqO(kd, L_(mm, qneg(bb)), lineH(L_(mm, qneg(bb)), { mode: md }), 'a number subtracted: y is ' + numStr(qneg(bb)) + ' when x is 0');
      else { const a = Q(T.ri(2, 6)), c = Q(pm(T, 1, 9)), b2 = qmul(a, c);
        o = eqO(kd, L_(a, b2), vi('y') + ' = ' + nHtml(a) + '(' + vi('x') + (qsign(c) < 0 ? ' − ' : ' + ') + nHtml(qabs(c)) + ')', 'the parentheses hold a number ' + (qsign(c) < 0 ? 'subtracted' : 'added') + ': ' + numStr(a) + '(x ' + (qsign(c) < 0 ? '− ' : '+ ') + numStr(qabs(c)) + ') = ' + numStr(a) + 'x ' + (qsign(b2) < 0 ? '− ' : '+ ') + numStr(qabs(b2)) + ', so y is ' + numStr(b2) + ' when x is 0');
        o.pa = { a: qs(a), c: qs(c) }; }
      if (!add(o)) return { bad: true };
    }
    if (opts.some(o => o.kind !== 'one' && shownLine(o.m, o.b))) return { bad: true };
    /* the description, last */
    let d;
    if (descRight) { const D0 = T.pick(DESC_RIGHT), kk = pickStep(T, D0.k); d = { kind: 'descR', m: kk, b: ZERO, ok: true, html: D0.t(kk), why: '', nums: [kk], subj: subjOf('desc', D0.id) }; }
    else { const D0 = T.pick(DESC_WRONG.filter(z => !z.avoid)), f = pickStep(T, D0.f), kk = pickStep(T, D0.k);
      d = { kind: 'descW', m: kk, b: f, ok: false, html: D0.t(f, kk), why: D0.why + (D0.u ? numStr(f) + D0.u : money(f)) + ', so y is ' + numStr(f) + ' when x is 0', nums: [f, kk], subj: subjOf('desc', D0.id) }; }
    d.text = d.html; if (storyShown(d.nums)) return { bad: true };
    const four = T.shuffle(opts), all = four.concat([d]);
    const prm = { o: all.map(o => o.kind + ':' + (o.m ? qs(o.m) : '') + ',' + (o.b ? qs(o.b) : '') + (o.pa ? ',' + o.pa.a + ',' + o.pa.c : '')) };
    return { type: 'multi', fam: 'selProp', subjects: d.subj, prm, stem: 'Each equation or description shows a linear relationship between x and y. Select all that are also proportional.',
      options: all.map(o => ({ kind: o.kind, m: o.m, b: o.b, ok: o.ok, why: o.why })), opts: all.map(o => o.html),
      correct: all.map((o, i) => o.ok ? i : -1).filter(i => i >= 0), key: keyOf('selProp', prm) };
  });
}
/* Q3 — which graph shows a proportional relationship? Four small graphs, each on its own axes, the same scales on all four: the
   key (points on a line through the origin, with no point at the origin, or a drawn line through the origin); a straight line
   not through the origin; a curve through the origin; points with a constant rate of change that do not lie on a line through
   the origin. Two graphs are dots and two are drawn (when the key is a drawn line, the curve is shown as dots). Every choice is
   made from lists of what fits the window, worked out once (Q3W), so a set never waits on chance. */
/* the windows: at most 8 across, so a square of a small graph is 14 px or more at 390 px (two graphs to a row) */
const Q3WIN = [{ x1: 6, y1: 10 }, { x1: 8, y1: 12 }, { x1: 6, y1: 12 }, { x1: 8, y1: 10 }, { x1: 8, y1: 8 }];
const Q3P = [Q(1, 2), Q(3, 2), ONE, Q(2), Q(5, 2), Q(1, 3), Q(2, 3), Q(4, 3), Q(3), Q(3, 4), Q(5, 4), Q(4), Q(5, 3)];
const Q3A = [Q(1, 4), Q(1, 3), Q(1, 2), ONE, Q(2, 3), Q(3, 4), Q(1, 5), Q(2, 5), Q(1, 6), Q(3, 2), Q(2), Q(3, 5), Q(4, 5), Q(5, 4), Q(1, 8), Q(3, 8)];
const Q3Wt = lazy(() => Q3WIN.map(W => {
  /* ruling 53: a window's lists are each made the first time a set reads them, then kept (a set reads every window's keyDots, and
     the other lists of its own window only); each is read in plain whole numbers first (every dot below is at whole numbers, x from
     0 up), the values built only for what is kept, and what a line alone decides is asked once for the line — the same lists, in
     the same order, as when they were all made at load. hasCurveDots: whether curveDots holds any, found at the first */
  const o = { W };
  const list = (k, make) => Object.defineProperty(o, k, { enumerable: true, get: lazy(make) });
  const inWN = (x, y) => x >= 0 && x <= W.x1 && y >= 0 && y <= W.y1;
  const dots = (xs, ys) => xs.map((x, i) => [QI(x), QI(ys[i])]);
  list('keyDots', () => { const out = [];
    Q3P.forEach(P => { const pn = Number(P.n), pd = Number(P.d), offGL = !GL.lines.has(lineKey(P, ZERO));
      for (let st = 1; st <= 4; st++) for (let x0 = st; x0 <= 2 * st; x0 += st) { const xs = [x0, x0 + st, x0 + 2 * st];
        if (!offGL || !xs.every(x => (pn * x) % pd === 0)) continue;
        const ys = xs.map(x => pn * x / pd);
        if (xs.every((x, i) => inWN(x, ys[i])) && !shownDotsN(xs, ys)) out.push({ P, pts: dots(xs, ys) }); } });
    return out; });
  list('keyLine', () => Q3P.filter(P => Math.max(qnum(P) * W.x1, 0) >= Math.min(W.y1 * 0.45, 4) && !shownDrawn(P, 0) && !GL.lines.has(lineKey(P, ZERO))).map(P => ({ P })));
  list('lineNO', () => { const out = [];
    [Q(1, 2), ONE, Q(3, 2), Q(2), Q(-1), Q(-1, 2), Q(1, 3), Q(2, 3), Q(3), Q(-2), Q(3, 4)].forEach(m => { for (let b0 = 1; b0 <= Math.floor(W.y1 / 2); b0++) {
      const xe = qsign(m) < 0 ? Math.min(W.x1, b0 / -qnum(m)) : Math.min(W.x1, (W.y1 - b0) / qnum(m));
      if (xe >= 3 && !shownDrawn(m, b0) && !shownMarkedLine(m, Q(b0)) && !GL.lines.has(lineKey(m, Q(b0)))) out.push({ m, b: Q(b0) }); } });
    return out; });
  /* dots with a constant rate that miss the origin: other steps and starts, so no one set of dots comes back in more than one set
     in ten (the review's ruling 11, 28 Nov 2026) */
  list('cdots', () => { const out = [];
    [ONE, Q(2), Q(3), Q(1, 2), Q(3, 2), Q(5, 2), Q(-1), Q(-2), Q(-1, 2), Q(-3, 2)].forEach(m => { const st0 = Number(m.d), mn = Number(m.n);
      for (let b0 = 1; b0 <= W.y1; b0++) {
        if (!(qsign(m) > 0 ? b0 <= W.y1 / 2 : true) || shownDrawn(m, b0) || shownMarkedLine(m, Q(b0)) || GL.lines.has(lineKey(m, Q(b0)))) continue;
        for (let st = st0; st <= 2 * st0; st += st0) for (let x0 = st0; x0 <= 3 * st0; x0 += st0) { const xs = [x0, x0 + st, x0 + 2 * st];
          if (!xs.every(x => (mn * x) % st0 === 0)) continue;
          const ys = xs.map(x => mn * x / st0 + b0);
          if (ys.every((y, i) => y > 0 && inWN(xs[i], y)) && !shownDotsN(xs, ys)) out.push({ m, b: Q(b0), pts: dots(xs, ys) }); } } });
    return out; });
  list('curve', () => Q3A.filter(A => !shownCurve(A) && qnum(A) * W.x1 * W.x1 >= W.y1 * 0.6).map(A => ({ A })));
  /* points not on one straight line, shown as dots (when the key is the drawn line): three points equally spaced across, rising by
     two unequal steps (1 to 4 each), whole numbers in the window, never the lessons' dots — many, so no set of dots comes back in
     more than one set in ten (ruling 11; before, (1, 1), (2, 3), (3, 6) was in 38% of sets). each(f): f for each, in order, until
     f says false. Every x and y here is 1 or more, so the dots are in the window when the last x and the last y are */
  const eachCurveDots = f => { for (let st = 1; st <= 3; st++) for (let x0 = 1; x0 <= 3; x0++) { if (x0 + 2 * st > W.x1) continue;
    for (let y0 = 1; y0 <= W.y1 - 2; y0++) for (let d1 = 1; d1 <= 4; d1++) for (let d2 = 1; d2 <= 4; d2++) {
      if (d1 === d2 || y0 + d1 + d2 > W.y1) continue;
      const xs = [x0, x0 + st, x0 + 2 * st], ys = [y0, y0 + d1, y0 + d1 + d2];
      if (!shownDotsN(xs, ys) && f(xs, ys, 'd' + y0 + '_' + d1 + '_' + d2) === false) return; } } };
  list('curveDots', () => { const out = []; eachCurveDots((xs, ys, f) => { out.push({ A: ONE, f, pts: dots(xs, ys) }); }); return out; });
  Object.defineProperty(o, 'hasCurveDots', { get: lazy(() => { let any = false; eachCurveDots(() => (any = true, false)); return any; }) });
  return o;
}));
function q3(seed) {
  return D('q3', seed, T => {
    /* the key's slope evenly from the slopes that fit (the review's ruling 47: drawn by dots, y = x had the most ways to fit and
       came in 65% of the dot keys): dots — the slope first, from every window's, then a window it fits; a drawn line — the window,
       then the slope; then the key itself */
    const keyDots = T.r() < 0.5, OK = Q3Wt().filter(c => c.hasCurveDots && c.keyDots.length), KS = z => lineKey(z.P, ZERO);
    let C, P0;
    if (keyDots) { P0 = T.pick([...new Set(OK.flatMap(c => c.keyDots.map(KS)))]); C = T.pick(OK.filter(c => c.keyDots.some(z => KS(z) === P0))); }
    else { C = T.pick(OK); P0 = T.pick([...new Set(C.keyLine.map(KS))]); }
    const W = C.W, win = { x0: 0, x1: W.x1, y0: 0, y1: W.y1, ys: 1 }, KL = keyDots ? C.keyDots : C.keyLine;
    const kk = T.pick(KL.filter(z => KS(z) === P0)), P = kk.P;
    const key = keyDots ? { g: 'dots', m: P, b: ZERO, pts: kk.pts } : { g: 'line', m: P, b: ZERO };
    const ln = T.pick(C.lineNO.filter(z => !qeq(z.m, P))), lineNO = { g: 'line', m: ln.m, b: ln.b, wrong: 'lineNO' };
    /* the dots with a constant rate rise in about three sets in four (ruling 47): so the key is seldom the one straight graph that
       rises, and the origin decides */
    const cdUp = C.cdots.filter(z => qsign(z.m) > 0), cdDn = C.cdots.filter(z => qsign(z.m) < 0), cd = T.pick(cdUp.length && (T.r() < 0.75 || !cdDn.length) ? cdUp : cdDn);
    const cdots = { g: 'dots', m: cd.m, b: cd.b, wrong: 'cdots', pts: cd.pts };
    const cu = keyDots ? T.pick(C.curve) : T.pick(C.curveDots);
    const curve = keyDots ? { g: 'curve', a: cu.A, wrong: 'curve' } : { g: 'dots', curve: true, a: cu.A, f: cu.f, wrong: 'curveDots', pts: cu.pts };
    const graphs = T.shuffle([Object.assign({ ok: true }, key), lineNO, cdots, curve]);
    const prm = { w: [W.x1, W.y1], g: graphs.map(g => g.g + (g.curve ? 'c' + g.f : '') + ':' + (g.m ? qs(g.m) + ',' + qs(g.b) : qs(g.a)) + (g.pts ? ':' + g.pts.map(p => qs(p[0])).join('/') : '')) };
    return { type: 'mc', fam: 'graphProp', prm, stem: 'Which graph shows a proportional relationship?',
      fig: { kind: 'four', w: win, graphs }, graphs, opts: ['Graph A', 'Graph B', 'Graph C', 'Graph D'], correct: graphs.findIndex(g => g.ok), key: keyOf('graphProp', prm) };
  });
}

/* ---------- section 2: MA.8.AR.3.2, slope */
/* a slope rise/run: whole or a fraction, negative in about half */
function slopePQ(T, o) {
  o = o || {};
  const q = T.r() < (o.whole || 0.45) ? 1 : T.ri(2, o.qmax || 5), p = T.ri(1, o.pmax || (q === 1 ? 6 : 9));
  if (gcdN(p, q) !== 1) return null;
  return Q(T.r() < 0.5 ? -p : p, q);
}
/* Q4 — the slope of the line through two points (whole coordinates −9…9) */
function q4(seed) {
  return D('q4', seed, T => {
    const m = slopePQ(T); if (!m) return { bad: true };
    const k = T.ri(1, 3), run = Number(m.d) * k * (T.r() < 0.5 ? -1 : 1), rise = Number(m.n) * Math.sign(run) * k;
    const x1 = T.ri(-9, 9), y1 = T.ri(-9, 9), x2 = x1 + run, y2 = y1 + rise;
    if (Math.abs(x2) > 9 || Math.abs(y2) > 9 || (x1 === 0 && y1 === 0) || (x2 === 0 && y2 === 0) || x1 === y1 && x2 === y2) return { bad: true };
    const P1 = [Q(x1), Q(y1)], P2 = [Q(x2), Q(y2)], l = lineThrough(P1, P2);
    if (shownPts(P1, P2) || shownLine(l.m, l.b)) return { bad: true };
    const prm = { p: [x1, y1, x2, y2] };
    return { type: 'solo', stem: 'A line passes through ' + M(pairH(P1[0], P1[1])) + ' and ' + M(pairH(P2[0], P2[1])) + '. Find its slope.',
      part: numPart({ fam: 'slope2', prm, P1, P2, l, ans: l.m, key: keyOf('slope2', prm) }) };
  });
}
/* Q5 — the slope from a table: four pairs, unequal steps in about half, negative in about half, fractions sometimes */
function q5(seed) {
  return D('q5', seed, T => {
    const m = slopePQ(T, { whole: 0.5, qmax: 4, pmax: 7 }); if (!m) return { bad: true };
    const q = Number(m.d), equal = T.r() < 0.5, x0 = q * T.ri(-4, 2), xs = [x0];
    for (let k = 0; k < 3; k++) xs.push(xs[k] + q * (equal ? 1 : T.ri(1, 3)) * (q === 1 && equal ? T.ri(1, 3) : 1));
    if (equal) { const st = xs[1] - xs[0]; for (let k = 2; k < 4; k++) xs[k] = xs[k - 1] + st; }
    else if (new Set(xs.slice(1).map((x, k) => x - xs[k])).size === 1) return { bad: true };
    const b = Q(T.ri(-10, 10)), l = { m, b }, ys = xs.map(x => yAt(l, x));
    if (xs[3] > 16 || ys.some(v => !isInt(v) || Math.abs(qnum(v)) > 40)) return { bad: true };
    if (shownLine(m, b) || shownTable(xs.map((x, k) => [Q(x), ys[k]]))) return { bad: true };
    const prm = { m: qs(m), b: qs(b), xs };
    return { type: 'solo', stem: 'A table of a linear relationship is shown. Find the slope.', fig: table([{ name: 'x', vals: xs.map(v => Q(v)) }, { name: 'y', vals: ys }]),
      part: numPart({ fam: 'slopeTab', prm, xs: xs.map(v => Q(v)), ys, l, ans: m, key: keyOf('slopeTab', prm) }) };
  });
}
/* Q6 — a story graph: two labelled points, an axis that counts by more than 1; (a) the slope, (b) what the slope tells you (four
   options as the paper's: added each unit / lost each unit / held at the start / units to lose 1). The story falls as the paper's
   does in about two sets in three (the key: lost each unit); in the others it rises (the review's ruling 7, 28 Nov 2026: a tank
   filling, a plant growing — the slope positive, the key: added each unit), so (b)'s key is not always the same */
const FALL = [
  { id: 'tub', intro: 'Water drains from a bathtub at a constant rate.', what: 'the water in the tub', yu: 'gallons', y1: 'gallon', xu: 'minutes', x1: 'minute',
    add: 'How many gallons are added to the tub every minute', lose: 'How many gallons the tub loses every minute', start: 'How many gallons the tub held at the start', turn: 'How many minutes the tub takes to lose 1 gallon',
    xname: 'time in minutes', yname: 'water in gallons', ys: [5, 10], S: [30, 90], r: [3, 15] },
  { id: 'pool', intro: 'Water drains from a pool at a constant rate.', what: 'the water in the pool', yu: 'gallons', y1: 'gallon', xu: 'hours', x1: 'hour',
    add: 'How many gallons are added to the pool every hour', lose: 'How many gallons the pool loses every hour', start: 'How much water the pool held at the start', turn: 'How many hours the pool takes to lose 1 gallon',
    xname: 'time in hours', yname: 'water in gallons', ys: [100, 200, 250], S: [600, 2500], r: [100, 500] },
  { id: 'phone', intro: 'A phone’s battery runs down at a constant rate.', what: 'the charge left', yu: 'percent', y1: 'percent', xu: 'hours', x1: 'hour',
    add: 'How much charge, in percent, is added to the battery every hour', lose: 'How much charge, in percent, the battery loses every hour', start: 'How much charge, in percent, the battery had at the start', turn: 'How many hours the battery takes to lose 1 percent',
    xname: 'time in hours', yname: 'charge in percent', ys: [10, 20], S: [60, 100], r: [5, 25], hi: 100 },
  { id: 'fuel', intro: 'A generator burns fuel at a constant rate.', what: 'the fuel in its tank', yu: 'liters', y1: 'liter', xu: 'hours', x1: 'hour',
    add: 'How many liters of fuel are added to the tank every hour', lose: 'How many liters of fuel the generator burns every hour', start: 'How many liters of fuel were in the tank at the start', turn: 'How many hours the generator takes to burn 1 liter',
    xname: 'time in hours', yname: 'fuel in liters', ys: [5, 10], S: [20, 80], r: [2, 12] },
  { id: 'card', intro: '@ spends the same amount from a lunch card every school day.', what: 'the money left on the card', yu: 'dollars', y1: 'dollar', xu: 'days', x1: 'day',
    add: 'How many dollars are added to the lunch card every day', lose: 'How many dollars @ spends from the card every day', start: 'How many dollars were on the card at the start', turn: 'How many days it takes @ to spend $1',
    xname: 'time in days', yname: 'money in dollars', ys: [10, 20, 25], S: [40, 150], r: [3, 25] },
  { id: 'seed', intro: 'Birds eat the seed in a feeder’s bag at a constant rate.', what: 'the seed left in the bag', yu: 'pounds', y1: 'pound', xu: 'days', x1: 'day',
    add: 'How many pounds of seed are added to the bag every day', lose: 'How many pounds of seed the birds eat every day', start: 'How many pounds of seed were in the bag at the start', turn: 'How many days the birds take to eat 1 pound',
    xname: 'time in days', yname: 'seed in pounds', ys: [2, 4, 5], S: [12, 40], r: [1, 6] },
  { id: 'balloon', intro: 'A hot-air balloon comes down at a constant rate.', what: 'its height', yu: 'feet', y1: 'foot', xu: 'minutes', x1: 'minute',
    add: 'How many feet the balloon rises every minute', lose: 'How many feet the balloon comes down every minute', start: 'How high the balloon was, in feet, at the start', turn: 'How many minutes the balloon takes to come down 1 foot',
    xname: 'time in minutes', yname: 'height in feet', ys: [50, 100, 200], S: [300, 1600], r: [25, 250] },
  { id: 'snow', intro: 'Snow on a roof melts at a constant rate.', what: 'the depth of the snow', yu: 'inches', y1: 'inch', xu: 'hours', x1: 'hour',
    add: 'How many inches deeper the snow gets every hour', lose: 'How many inches of snow melt every hour', start: 'How deep the snow was at the start', turn: 'How many hours it takes for 1 inch of snow to melt',
    xname: 'time in hours', yname: 'depth in inches', ys: [2, 4, 5], S: [12, 40], r: [1, 8] },
  { id: 'hiker', intro: 'A hiker walks down a trail at a constant rate.', what: 'her elevation', yu: 'feet', y1: 'foot', xu: 'hours', x1: 'hour',
    add: 'How many feet she climbs every hour', lose: 'How many feet she goes down every hour', start: 'Her elevation, in feet, at the start', turn: 'How many hours she takes to go down 1 foot',
    xname: 'time in hours', yname: 'elevation in feet', ys: [500, 1000], S: [2000, 9000], r: [250, 1500] },
  { id: 'ice', intro: 'A block of ice melts at a constant rate.', what: 'its weight', yu: 'pounds', y1: 'pound', xu: 'hours', x1: 'hour',
    add: 'How many pounds the block gains every hour', lose: 'How many pounds the block loses every hour', start: 'How much the block weighed, in pounds, at the start', turn: 'How many hours the block takes to lose 1 pound',
    xname: 'time in hours', yname: 'weight in pounds', ys: [5, 10], S: [20, 80], r: [2, 12] }];
/* the stories that rise: the same four options, the key now the amount added every unit */
const RISE = [
  { id: 'barrel', intro: 'Rain fills a barrel at a constant rate.', what: 'the water in the barrel', yu: 'gallons', y1: 'gallon', xu: 'minutes', x1: 'minute',
    add: 'How many gallons are added to the barrel every minute', lose: 'How many gallons the barrel loses every minute', start: 'How many gallons were in the barrel at the start', turn: 'How many minutes the barrel takes to gain 1 gallon of water',
    xname: 'time in minutes', yname: 'water in gallons', ys: [2, 4, 5], S: [4, 30], r: [2, 8] },
  { id: 'aquarium', intro: 'A hose fills a fish tank at a constant rate.', what: 'the water in the tank', yu: 'gallons', y1: 'gallon', xu: 'minutes', x1: 'minute',
    add: 'How many gallons are added to the tank every minute', lose: 'How many gallons the tank loses every minute', start: 'How many gallons were in the tank at the start', turn: 'How many minutes the tank takes to gain 1 gallon of water',
    xname: 'time in minutes', yname: 'water in gallons', ys: [5, 10], S: [10, 40], r: [3, 15] },
  { id: 'sunflower', intro: 'A sunflower grows at a constant rate.', what: 'its height', yu: 'inches', y1: 'inch', xu: 'weeks', x1: 'week',
    add: 'How many inches the sunflower grows every week', lose: 'How much the sunflower shrinks every week', start: 'How tall the sunflower was, in inches, at the start', turn: 'How many weeks the sunflower takes to grow 1 inch',
    xname: 'time in weeks', yname: 'height in inches', ys: [5, 10], S: [10, 30], r: [3, 12] },
  { id: 'charge', intro: 'A phone charges at a constant rate.', what: 'the charge', yu: 'percent', y1: 'percent', xu: 'minutes', x1: 'minute',
    add: 'How much charge, in percent, the battery gains every minute', lose: 'How much charge, in percent, the battery loses every minute', start: 'How much charge, in percent, the battery had at the start', turn: 'How many minutes the battery takes to gain 1 percent',
    xname: 'time in minutes', yname: 'charge in percent', ys: [10, 20], S: [10, 40], r: [2, 10], hi: 100 },
  { id: 'drone', intro: 'A drone climbs at a constant rate.', what: 'its height', yu: 'feet', y1: 'foot', xu: 'seconds', x1: 'second',
    add: 'How many feet the drone climbs every second', lose: 'How many feet the drone comes down every second', start: 'How high the drone was at the start', turn: 'How many seconds the drone takes to climb 1 foot',
    xname: 'time in seconds', yname: 'height in feet', ys: [10, 20, 25], S: [20, 100], r: [5, 30] },
  { id: 'puppy', intro: 'A puppy gains weight at a constant rate.', what: 'its weight', yu: 'pounds', y1: 'pound', xu: 'weeks', x1: 'week',
    add: 'How many pounds the puppy gains every week', lose: 'How many pounds the puppy loses every week', start: 'How much the puppy weighed, in pounds, at the start', turn: 'How many weeks the puppy takes to gain 1 pound',
    xname: 'time in weeks', yname: 'weight in pounds', ys: [2, 4, 5], S: [4, 20], r: [2, 6] }];
/* every story's numbers that fit, worked out once: the axis's count ys, the rate r (never 1: then "units to lose 1" would be true
   as well, ruling 2), the start S on a counted line and the x's of the grid intersections the line passes (the marked points
   are two of them). Falling: the line meets the x-axis at X (5–10) and S = rX. Rising: the line runs to the grid's right edge X
   (5–10) and ends on a counted line, 5 to 11 lines up. Never 12 lines: a story's plane 225 units tall then has squares under 19
   units, which fig.js numbers on every second line, and the words "the y-axis counts by 2" would not be what is drawn (ruling 29) */
const fallC = st => { const out = [];
  /* ruling 53: only the rates whose start r·X is from 5 to 11 lines of the scale and in the story's range — the others fail the
     test below — in the same order */
  st.ys.forEach(ys => { for (let X = 5; X <= 10; X++) { const rA = Math.max(2, st.r[0]), lo = Math.max(st.S[0], 5 * ys) / X, hi = Math.min(st.r[1], Math.min(st.S[1], 11 * ys) / X);
    for (let r = rA + Math.max(0, Math.ceil(lo - rA)); r <= hi; r++) { const S = r * X;
    if (S % ys || S / ys < 5 || S / ys > 11 || S < st.S[0] || S > st.S[1]) continue;
    const cand = []; for (let x = 1; x < X; x++) { const y = S - r * x; if (y > 0 && y % ys === 0) cand.push(x); }
    if (cand.length >= 2 && cand[cand.length - 1] - cand[0] >= 2 && !shownLine(-r, S) && !storyShown([S, r])) out.push({ ys, X, r, S, cand }); } } });
  return out; };
const riseC = st => { const out = [];
  st.ys.forEach(ys => { for (let X = 5; X <= 10; X++) for (let r = Math.max(2, st.r[0]); r <= st.r[1]; r++) for (let S = ys; S <= st.S[1]; S += ys) {
    const top = S + r * X; if (S < st.S[0] || S === r || top % ys || top / ys < 5 || top / ys > 11 || (st.hi && top > st.hi)) continue;   /* a charge never past 100 percent (ruling 46) */
    const cand = []; for (let x = 1; x <= X; x++) { const y = S + r * x; if (y % ys === 0) cand.push(x); }
    if (cand.length >= 2 && cand[cand.length - 1] - cand[0] >= 2 && !shownLine(r, S) && !storyShown([S, r])) out.push({ ys, X, r, S, cand }); } });
  return out; };
const FALLCof = lazyAt(k => fallC(FALL[k])), RISECof = lazyAt(k => riseC(RISE[k]));
function q6(seed, used) {
  used = used || new Set();
  return D('q6', seed, T => {
    const rise = T.r() < 0.35, LIST = rise ? RISE : FALL, LCof = rise ? RISECof : FALLCof, dir = rise ? 1 : -1;
    const k = T.ri(0, LIST.length - 1), st = LIST[k]; if (!LCof(k).length || clash('q6', st.id, used)) return { bad: true };
    const c = T.pick(LCof(k)), nm = T.pick(NAMES), { ys, X, r, S, cand } = c;
    const a = T.pick(cand), b2 = T.pick(cand.filter(x => Math.abs(x - a) >= 2)); if (b2 == null) return { bad: true };
    const yv = x => S + dir * r * x;
    const [xa, xb] = [Math.min(a, b2), Math.max(a, b2)], P1 = [Q(xa), Q(yv(xa))], P2 = [Q(xb), Q(yv(xb))];
    if (storyShown([qnum(P1[1]), qnum(P2[1]), xa, xb])) return { bad: true };
    const yTop = rise ? S + r * X : S + (T.r() < 0.5 && S / ys < 11 && (!st.hi || S + ys <= st.hi) ? ys : 0), Xw = rise ? X : X + (T.r() < 0.5 && X < 10 ? 1 : 0);
    const name = s0 => s0.replace(/@/g, nm), l = L_(dir * r, S);
    const w = { x0: 0, x1: Xw, y0: 0, y1: yTop, ys };
    const prm = { st: st.id, nm: /@/.test(st.intro) ? nm : '', S, r: dir * r, ys, p: [xa, xb], w: [w.x1, w.y1] };
    const opts0 = [{ id: 'add', t: name(st.add) }, { id: 'lose', t: name(st.lose) }, { id: 'start', t: name(st.start) }, { id: 'turn', t: name(st.turn) }];
    const ord = T.shuffle(opts0);
    const fig = { kind: 'plane', w, lines: [{ m: l.m, b: l.b, to: Q(X) }], points: [P1, P2], xname: st.xname, yname: st.yname, story: true };
    const sto = { id: st.id, yu: st.yu, y1: st.y1, xu: st.xu, x1: st.x1, what: st.what, xname: st.xname, yname: st.yname, nm: prm.nm, dir };
    return { type: 'parts', subjects: subjOf('q6', st.id), stem: name(st.intro) + ' The graph shows ' + st.what + ', in ' + st.yu + ', versus the time, in ' + st.xu + '.', fig, l,
      parts: [numPart({ label: 'a', fam: 'fallA', stem: 'Find the slope of the line.', prm, l, P1, P2, ys, st: sto, ans: l.m, key: keyOf('fallA', prm) }),
        { label: 'b', kind: 'mc', fam: 'fallB', stem: 'What does the slope tell you?', prm, l, P1, P2, st: sto, ids: ord.map(o => o.id), opts: ord.map(o => o.t), correct: ord.findIndex(o => o.id === (rise ? 'add' : 'lose')), key: keyOf('fallB', prm) }] };
  });
}
/* Q7 — a line with one slope triangle (rise a, run b drawn and numbered); a larger triangle on the same line has a horizontal side
   H (or a vertical side V): the other side. The larger triangle is past the edge of the drawn grid. */
/* every Q7 that fits, worked out once: the rise a and run b (different, in lowest terms), the line's start c, the grid W, the
   drawn triangle's corner (the k0-th lattice point of the line), the side given and the scale k. The given side is past the
   grid's edge; the scale is never the answer (a rise or run of 1 would make "how many times larger" the answer: the clean rule) */
/* the review's ruling 8 (28 Nov 2026): every shape (rise, run) from 1 to 6 that the grid allows, not only those in lowest terms (a
   rise of 4 and a run of 6 is a slope triangle too), less the lessons', the paper's and the card's shapes (shown.js) — each shape
   drawn as often as any other, then placed; the side given, horizontal or vertical, half and half. Q7S[W h|v][shape] = places */
const Q7of = lazyAt(key => { const W = +key.slice(0, -1), giveH = key.slice(-1) === 'h', out = [], by = {};
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) { if (a === b || (giveH ? a : b) === 1 || SH.tris.has(a + ',' + b) || GL.tris.has(a + ',' + b)) continue;
    const g = gcdN(a, b), a0 = a / g, b0 = b / g;
    for (let c = 0; c <= 6; c++) { if (shownLine(Q(a, b), Q(c))) continue;
      for (let k0 = 0; k0 <= 4; k0++) { const px = b0 * k0, py = c + a0 * k0;
        if (px + b > W - 1 || py + a > W - 1 || (c + a * W / b > W + 0.01 && a * (W - px) / b < a)) continue;
        /* a run on the x-axis has its number above it, inside the triangle (the review's ruling 45: below, it sat among the axis
           numbers, "0 1 4 3 4 5"); so the triangle must be tall there — 1.5 squares, two squares in from the right angle */
        if (py === 0 && a * (b - 2) < 1.5 * b) continue;
        for (let k = 3; k <= 16; k++) { const H = b * k, V = a * k, ans = giveH ? V : H; if ((giveH ? H : V) <= W || H <= W && V <= W || ans === a || ans === b) continue;
          const z = { a, b, c, k0, k }; out.push(z); (by[a + ',' + b] = by[a + ',' + b] || []).push(z); } } } }
  return { out, by }; });
function q7(seed) {
  return D('q7', seed, T => {
    const W = T.pick([10, 12, 12, 14]), giveH = T.r() < 0.5, S7 = Q7of(W + (giveH ? 'h' : 'v')).by, shapes = Object.keys(S7);
    if (!shapes.length) return { bad: true };
    const { a, b, c, k0, k } = T.pick(S7[T.pick(shapes)]), g = gcdN(a, b);
    const m = Q(a, b), px = (b / g) * k0, py = c + (a / g) * k0, H = b * k, V = a * k;
    const l = L_(m, c), prm = { a, b, c, W, k0, giveH, k };
    const stem = 'The graph shows a line with one slope triangle drawn on it. A larger slope triangle on the same line has a ' + (giveH ? 'horizontal side of ' + H + '. How long is its vertical side?' : 'vertical side of ' + V + '. How long is its horizontal side?');
    return { type: 'solo', stem, fig: { kind: 'plane', w: { x0: 0, x1: W, y0: 0, y1: W, ys: 1 }, lines: [l], points: [[ZERO, Q(c)]], bare: true, tri: { p: [Q(px), Q(py)], q: [Q(px + b), Q(py + a)], rise: a, run: b } },
      part: numPart({ fam: 'tri', prm, a, b, giveH, H, V, l, ans: Q(giveH ? V : H), imode: 'decimal', key: keyOf('tri', prm) }) };
  });
}

/* ---------- section 3: MA.8.AR.3.4, graphing a line (kind lgraph: the kit's part where the student places points on a grid) */
/* the grid points of a line inside a window (and a domain), in order of x */
function gridPts(l, w, dom) {
  const out = [], x0 = Math.max(w.x0, dom ? dom[0] : w.x0), x1 = Math.min(w.x1, dom ? dom[1] : w.x1), xs = w.xs || 1, ys = w.ys || 1;
  for (let x = Math.ceil(x0 / xs) * xs; x <= x1 + 1e-9; x += xs) { const y = yAt(l, Q(x)); if (isInt(qdiv(y, Q(ys))) && qnum(y) >= w.y0 - 1e-9 && qnum(y) <= w.y1 + 1e-9) out.push([Q(x), y]); }
  return out;
}
/* Q8 — graph y = mx + b on a four-quadrant grid (−6…6, or the window that fits the line's grid points, never larger than −8…8):
   m a fraction ±p/q (q 2–5) or a whole number, b whole; the key passes at least two grid points in the window, three in most */
function q8(seed) {
  return D('q8', seed, T => {
    const whole = T.r() < 0.35, q = whole ? 1 : T.ri(2, 5), p = whole ? T.ri(1, 4) : T.ri(1, 5);
    if (gcdN(p, q) !== 1 || (!whole && p === q)) return { bad: true };
    const m = Q(T.r() < 0.5 ? -p : p, q), b = Q(T.ri(-5, 5));
    const R = T.pick([6, 6, 6, 7, 8]), w = { x0: -R, x1: R, y0: -R, y1: R, xs: 1, ys: 1 };
    const pts = gridPts({ m, b }, w);
    /* always three or more of the line's grid points in the window (the review's ruling 15, 28 Nov 2026: never a set with two) */
    if (pts.length < 3 || (R > 6 && gridPts({ m, b }, { x0: -6, x1: 6, y0: -6, y1: 6 }).length >= 3)) return { bad: true };
    /* the lesson's method (10.05 Notes II–III): start at the y-intercept, then move with the slope to the right — that move lands on
       the grid, as the paper's own Q8 does ((0, 2), then down 3 and right 4 to (4, −1)) */
    if (Math.abs(qnum(b) + (qsign(m) < 0 ? -p : p)) > R) return { bad: true };
    if (b.n === 0n && T.r() < 0.6) return { bad: true };
    if (shownLine(m, b)) return { bad: true };
    const l = { m, b }, prm = { m: fstr(m), b: fstr(b), R };
    /* the paper's "Graph y = … on the grid." with its instruction in the part's line, as Q9(b)'s is: the screen and the worksheet
       say it once, and the all-multiple-choice paper turns that line into "Which graph shows the line?" (Croix, 14 Nov 2026: a paper
       never says "Graph" where the student is choosing) */
    return { type: 'solo', stem: 'A line has the equation ' + M(lineH(l)) + '.',
      part: { kind: 'lgraph', fam: 'graphLine', label: '', stem: 'Graph the line on the grid.', prm, grid: { x: [-R, R], y: [-R, R], xs: 1, ys: 1, xn: R > 6 ? 2 : 1, yn: R > 6 ? 2 : 1, xname: 'x', yname: 'y' }, line: { m: fstr(m), b: fstr(b) }, l, gp: pts, key: keyOf('graphLine', prm) } };
  });
}
/* Q9 — a story with a start and a constant change: (a) complete the table (x = 0 and three more; one point for all four boxes);
   (b) graph it: an lgraph part with a domain (from x = 0 to where it stops, or the window's edge), on a story grid whose axes
   carry the story's names and count by 1, 2, 5, 10, … */
const STORY9 = [
  { id: 'battery', noun: 'the charge', dir: -1, t: (S, r) => 'A phone’s battery is at ' + S + ' percent. It loses ' + r + ' percent every hour.', x: 'hours', y: 'percent', xname: 'time in hours', yname: 'charge in percent', what: 'the battery’s charge, in percent, versus the time, in hours', S: [40, 100], r: [4, 20], ys: [5, 10], hi: 100 },
  { id: 'icicle', noun: 'the length', dir: -1, t: (S, r) => 'An icicle is ' + S + ' centimeters long. It melts ' + r + ' ' + (r === '1' ? 'centimeter' : 'centimeters') + ' every hour.', x: 'hours', y: 'centimeters', xname: 'time in hours', yname: 'length in centimeters', what: 'the icicle’s length, in centimeters, versus the time, in hours', S: [6, 30], r: [0.5, 5], ys: [1, 2, 5] },
  { id: 'paint', noun: 'the paint', dir: -1, t: (S, r) => 'A bucket holds ' + S + ' quarts of paint. A painter uses ' + r + ' ' + (r === '1' ? 'quart' : 'quarts') + ' every hour.', x: 'hours', y: 'quarts', xname: 'time in hours', yname: 'paint in quarts', what: 'the paint in the bucket, in quarts, versus the time, in hours', S: [4, 20], r: [0.5, 4], ys: [1, 2] },
  { id: 'cooler', noun: 'the ice', dir: -1, t: (S, r) => 'A cooler holds ' + S + ' pounds of ice. The ice melts ' + r + ' ' + (r === '1' ? 'pound' : 'pounds') + ' every hour.', x: 'hours', y: 'pounds', xname: 'time in hours', yname: 'ice in pounds', what: 'the ice in the cooler, in pounds, versus the time, in hours', S: [6, 40], r: [0.5, 5], ys: [1, 2, 5] },
  { id: 'jug', noun: 'the water', dir: -1, t: (S, r) => 'A water jug holds ' + S + ' liters. Runners drink ' + r + ' ' + (r === '1' ? 'liter' : 'liters') + ' from it every minute.', x: 'minutes', y: 'liters', xname: 'time in minutes', yname: 'water in liters', what: 'the water in the jug, in liters, versus the time, in minutes', S: [6, 30], r: [0.5, 5], ys: [1, 2, 5] },
  { id: 'plant', noun: 'the height', dir: 1, t: (S, r) => 'A plant is ' + S + ' centimeters tall. It grows ' + r + ' ' + (r === '1' ? 'centimeter' : 'centimeters') + ' every week.', x: 'weeks', y: 'centimeters', xname: 'time in weeks', yname: 'height in centimeters', what: 'the plant’s height, in centimeters, versus the time, in weeks', S: [2, 15], r: [0.5, 4], ys: [1, 2, 5] },
  { id: 'kiddie', noun: 'the water', dir: 1, t: (S, r) => 'A kiddie pool has ' + S + ' gallons of water in it. A hose adds ' + r + ' gallons every minute.',   /* "holds" read as its size (the review's ruling 52) */ x: 'minutes', y: 'gallons', xname: 'time in minutes', yname: 'water in gallons', what: 'the water in the pool, in gallons, versus the time, in minutes', S: [5, 40], r: [2, 10], ys: [2, 5, 10] },
  { id: 'snowfall', noun: 'the depth', dir: 1, t: (S, r) => 'Snow is ' + S + ' inches deep. It gets ' + r + ' ' + (r === '1' ? 'inch' : 'inches') + ' deeper every hour.', x: 'hours', y: 'inches', xname: 'time in hours', yname: 'depth in inches', what: 'the depth of the snow, in inches, versus the time, in hours', S: [2, 12], r: [0.5, 3], ys: [1, 2] },
  { id: 'climb', noun: 'the elevation', dir: 1, t: (S, r) => 'A hiker starts at an elevation of ' + withCommas(String(S)) + ' feet. She climbs ' + r + ' feet every hour.', x: 'hours', y: 'feet', xname: 'time in hours', yname: 'elevation in feet', what: 'the hiker’s elevation, in feet, versus the time, in hours', S: [200, 1500], r: [100, 400], ys: [100, 200, 250] }];
/* every story's graph that fits, worked out once: the axis's count ys, the rate r, the start S (on a grid line) and where the
   segment ends, xe: where the amount reaches 0, or for a growing amount 6 to 10 across; top, the highest the segment reaches.
   Both ends of the segment are grid intersections, and at least three of its points are. The window is drawn in q9: 1 to 3
   spare columns past the end and 1 to 3 spare grid lines over the top, at random (the review's ruling 21, 28 Nov 2026: the window
   was cut to fit the key, so the key ended at a corner and told the student where the graph ends). A growing amount's graph runs
   to the window's right edge, xe (ruling 44): its end is the grid's, never one the question does not give */
const span = (lo, hi, st) => { const o = []; for (let v = lo; v <= hi + 1e-9; v += st) o.push(Math.round(v * 100) / 100); return o; };
const q9C = st => { const out = [];
  const rs = st.r[1] > 20 ? span(st.r[0], st.r[1], 50) : span(st.r[0], st.r[1], 0.5), Ss = st.S[1] > 100 ? span(st.S[0], st.S[1], 100) : span(st.S[0], st.S[1], 1);
  /* ruling 53: read in whole numbers, exactly — the rate r = rn/rd (rn with the story's sign), the line's y at x times rd being
     rn·x + S·rd — the same tests, on the same values, as the exact ones */
  st.ys.forEach(ys => { const Sy = Ss.filter(Sv => Sv % ys === 0);   /* the starts on a grid line of the scale, in order */
    rs.forEach(rv => { const r = qOf(rv), rn = Number(r.n) * (st.dir < 0 ? -1 : 1), rd = Number(r.d), mv = st.dir < 0 ? -rv : rv, yN = (x, Sv) => rn * x + Sv * rd;
    Sy.forEach(Sv => {
      if (shownLine(mv, Sv) || storyShown([Sv, rv])) return;
      const ends = [];
      if (st.dir < 0) { const a = Sv * rd, b = -rn; if (a % b === 0 && a / b >= 4 && a / b <= 10) ends.push(a / b); }   /* where it reaches 0: S ÷ r, whole */
      else for (let X = 6; X <= 10; X++) ends.push(X);
      ends.forEach(xe => { const tN = yN(st.dir < 0 ? 0 : xe, Sv), top = tN / rd;
        if (top % ys || top / ys > 13 || top / ys < 4 || (st.hi && top + ys > st.hi)) return;   /* a spare line over the top, and never a charge past 100 percent (ruling 46) */
        /* the line's grid points from 0 to xe (as gridPts finds them): whole x, y a multiple of ys from 0 to the top; three or more,
           the first at 0 and the last at xe */
        let n = 0, first = -1, last = -1;
        for (let x = 0; x <= xe; x++) { const v = yN(x, Sv); if (v % (rd * ys) === 0 && v >= 0 && v <= tN) { n++; if (first < 0) first = x; last = x; } }
        if (n >= 3 && first === 0 && last === xe) out.push({ ys, r: rv, S: Sv, xe, top }); }); }); }); });
  return out; };
const Q9Cof = lazyAt(k => q9C(STORY9[k]));
function q9(seed, used) {
  used = used || new Set();
  return D('q9', seed, T => {
    const k9 = T.ri(0, STORY9.length - 1), st = STORY9[k9]; if (clash('q9', st.id, used)) return { bad: true };
    const c = T.pick(Q9Cof(k9)), { ys, xe, top } = c, r = qv(String(c.r)), Sv = c.S, S = Q(Sv);
    /* the window (the review's rulings 21 and 44, 28 Nov 2026): a falling story ends where its amount reaches 0, which the student
       works out, so 1 to 3 spare columns follow it; a growing one has no end the question gives, so its graph runs over the whole
       window and its domain is 0 to the right edge. Over the top, 1 to 3 spare grid lines, never past what the thing can hold */
    const X = st.dir < 0 ? Math.max(6, xe + T.ri(1, 3)) : xe, Y = top + T.ri(1, Math.min(3, st.hi ? Math.floor((st.hi - top) / ys) : 3)) * ys;
    const m = st.dir < 0 ? qneg(r) : r, l = { m, b: S };
    /* the table: x = 0 and three more, inside the segment */
    const unequal = T.r() < 0.3, stepx = T.pick([1, 2, 2, 3].filter(v => 3 * v <= xe)), xs = [0];
    for (let k = 0; k < 3; k++) xs.push(xs[k] + (unequal ? T.ri(1, Math.min(3, Math.floor((xe - xs[k]) / (3 - k)))) : stepx));
    if (xs[3] > xe || (unequal && new Set(xs.slice(1).map((x, k) => x - xs[k])).size === 1)) return { bad: true };
    const yv = xs.map(x => yAt(l, x)), w = { x0: 0, x1: X, y0: 0, y1: Y, xs: 1, ys }, gp = gridPts(l, w, [0, xe]);
    /* the numbers on every second line where a line's number would crowd its neighbor's: up the side past 8 squares, across from
       12 squares (the review's ruling 49: two-digit numbers 19 units apart ran together) */
    const yn = Y / ys > 8 ? 2 : 1, prm = { st: st.id, S: Sv, r: qs(r), ys, xs, X, Y };
    const parts = [
      { label: 'a', kind: 'tab', fam: 'fillTab', stem: 'Complete the table.', prm, l, xs: xs.map(v => Q(v)), ans: yv, sto: { id: st.id, x: st.x, y: st.y, dir: st.dir }, key: keyOf('fillTab', prm) },
      { label: 'b', kind: 'lgraph', fam: 'graphStory', stem: 'Graph ' + st.what + ', on the grid.', prm, l, sto: { id: st.id, x: st.x, y: st.y, dir: st.dir, noun: st.noun, xname: st.xname, yname: st.yname },
        grid: { x: [0, X], y: [0, Y], xs: 1, ys, xn: X >= 12 ? 2 : 1, yn, xname: st.xname, yname: st.yname }, line: { m: kstr(m), b: kstr(S) }, domain: [0, xe], gp, key: keyOf('graphStory', prm) }];
    return { type: 'parts', subjects: subjOf('q9', st.id), stem: st.t(Sv, numStr(r)), fig: table([{ name: st.x, vals: xs.map(v => Q(v)) }, { name: st.y, vals: xs.map(() => null) }], { boxes: true }), parts, l };
  });
}

/* ---------- section 4: MA.8.AR.3.5, slope and y-intercept in context */
/* Q10 — c = m·t + b in a money story (two decimals): (a) the slope's number and (b) the y-intercept's, each matched with one of the
   same four meanings, in the paper's pattern (the start amount; the amount each adds; the number of …; the amount with one) */
const MONEY = [
  { id: 'gym', y: 'c', x: 'v', of: 'a month at a gym with v visits', start: 'the cost of a month with no visits', each: 'the amount each visit adds to the cost', count: 'the number of visits in the month', one: 'the cost of a month with just one visit', unit1: 'visit', m: [2.25, 9.75, 0.25], b: [10.5, 39.5, 0.5] },
  { id: 'taxi', y: 'c', x: 'd', of: 'a taxi ride of d miles', start: 'the cost of a taxi ride of 0 miles', each: 'the amount each mile adds to the cost', count: 'the number of miles in the ride', one: 'the cost of a taxi ride of just 1 mile', unit1: 'mile', m: [1.4, 3.8, 0.05], b: [2.75, 6.5, 0.25] },
  { id: 'bowl', y: 'c', x: 'g', of: 'bowling g games, with shoes', start: 'the cost of the shoes, before any game', each: 'the amount each game adds to the cost', count: 'the number of games bowled with the shoes', one: 'the cost of one game, with the shoes', unit1: 'game', m: [3.25, 6.75, 0.25], b: [2.5, 5.25, 0.25] },
  { id: 'data', y: 'c', x: 'g', of: 'a month of a phone plan that uses g gigabytes of data', start: 'the cost of a month with no data used', each: 'the amount each gigabyte adds to the cost', count: 'the number of gigabytes used in the month', one: 'the cost of a month with 1 gigabyte', unit1: 'gigabyte', m: [4.25, 12.5, 0.25], b: [15.5, 34.5, 0.5] },
  { id: 'beads', y: 'c', x: 'p', of: 'a craft class in which a student uses p packs of beads', start: 'the cost of the class with no beads', each: 'the amount each pack adds to the cost', count: 'the number of packs of beads used', one: 'the cost of the class with just one pack', unit1: 'pack of beads', m: [1.25, 4.75, 0.25], b: [12.5, 29.5, 0.5] },
  { id: 'park', y: 'c', x: 'h', of: 'parking a car for h hours', start: 'the cost of parking before any hour', each: 'the amount each hour adds to the cost', count: 'the number of hours the car is parked', one: 'the cost of parking for one hour', unit1: 'hour', m: [1.25, 4.5, 0.25], b: [2.5, 8.5, 0.25] },
  { id: 'skate', y: 'c', x: 'h', of: 'skating for h hours, with skates', start: 'the cost of the skates, before any hour', each: 'the amount each hour adds to the cost', count: 'the number of hours of skating at the rink', one: 'the cost of one hour, with the skates', unit1: 'hour', m: [2.25, 5.5, 0.25], b: [3.5, 7.5, 0.25] },
  { id: 'arcade', y: 'c', x: 'g', of: 'an arcade card loaded with g games', start: 'the cost of the card with no games', each: 'the amount each game adds to the cost', count: 'the number of games on the card', one: 'the cost of the card with just one game', unit1: 'game', m: [0.35, 1.25, 0.05], b: [1.5, 4.5, 0.25] },
  { id: 'pottery', y: 'c', x: 'p', of: 'a pottery class in which a student glazes p pieces', start: 'the cost of the class with no pieces', each: 'the amount each piece adds to the cost', count: 'the number of pieces glazed in the class', one: 'the cost of the class with one piece', unit1: 'piece', m: [3.5, 8.75, 0.25], b: [15.5, 39.5, 0.5] },
  { id: 'bike', y: 'c', x: 'n', of: 'a bike-share ride of n minutes', start: 'the cost before the ride’s first minute', each: 'the amount each minute adds to the cost', count: 'the number of minutes of the ride', one: 'the cost of a ride of just 1 minute', unit1: 'minute', m: [0.15, 0.55, 0.05], b: [1.25, 3.75, 0.25] },
  { id: 'wash', y: 'c', x: 'w', of: 'washing w loads at a laundromat, with soap', start: 'the cost of the soap, before any load', each: 'the amount each load adds to the cost', count: 'the number of loads washed', one: 'the cost of one load, with the soap', unit1: 'load', m: [1.75, 3.75, 0.25], b: [1.25, 2.75, 0.25] }];
/* the review's rulings 7 and 17 (28 Nov 2026): the equation is written b first (c = 1.50 + 3.50w) in about half the sets, and (a)
   and (b) ask its numbers in the order written, so (a) is not always the slope; never a slope of 1 or a y-intercept of 0, so every
   number a part asks about is printed in the equation */
function q10(seed, used) {
  used = used || new Set();
  return D('q10', seed, T => {
    const st = T.pick(MONEY), m = pickStep(T, st.m), b = pickStep(T, st.b), first = T.r() < 0.5; if (clash('q10', st.id, used)) return { bad: true };
    if (isInt(m) && isInt(b) || qeq(m, b) || qeq(m, ONE) || b.n === 0n || m.n === 0n) return { bad: true };
    if (shownLine(m, b) || storyShown([m, b])) return { bad: true };
    const l = { m, b }, eq = M(lineH(l, { y: st.y, x: st.x, mode: 'money', first }));
    const ids = T.shuffle(['start', 'each', 'count', 'one']), opts = ids.map(k => st[k].charAt(0).toUpperCase() + st[k].slice(1));
    const prm = { st: st.id, m: qs(m), b: qs(b), ids, first };
    const sto = { id: st.id, y: st.y, x: st.x, of: st.of, start: st.start, each: st.each, count: st.count, one: st.one, unit1: st.unit1, first };
    const mk = (lab, which, num) => ({ label: lab, kind: 'mc', fam: 'mean', stem: M(m2(num)), num, which, prm, l, sto, ids, opts: opts.slice(), correct: ids.indexOf(which === 'm' ? 'each' : 'start'), key: keyOf(which === 'm' ? 'meanM' : 'meanB', prm) });
    return { type: 'parts', subjects: subjOf('q10', st.id), stem: 'The equation ' + eq + ' gives the cost ' + st.y + ', in dollars, of ' + st.of + '. Match each number in the equation with its meaning.', l, sto,
      parts: first ? [mk('a', 'b', b), mk('b', 'm', m)] : [mk('a', 'm', m), mk('b', 'b', b)] };
  });
}
/* Q11 — a story table with no pair for x = 0 (three pairs, unequal steps): (a) the slope with its unit; (b) the value at the start,
   asked as the story asks it (go back to x = 0 at the rate of change) */
const TAB11 = [
  { id: 'pool', dir: 1, intro: 'Water flows into a pool at a constant rate. The table shows the water in the pool, in gallons, and the minutes since the filling began.', x: 'minutes', y: 'gallons', rate: 'gallons per minute', ask: 'How much water was in the pool when the filling began?', unit: 'gallons', m: [15, 60, 5], b: [100, 900, 50] },
  { id: 'bamboo', dir: 1, intro: 'A bamboo shoot grows at a constant rate. The table shows its height, in centimeters, in the days after it was first measured.', x: 'days', y: 'centimeters', rate: 'centimeters per day', ask: 'How tall was the shoot when it was first measured?', unit: 'centimeters', m: [1.5, 9, 0.5], b: [8, 40, 1] },
  { id: 'climb', dir: 1, intro: 'A hiker climbs at a constant rate. The table shows her elevation, in feet, and the hours since she started.', x: 'hours', y: 'feet', rate: 'feet per hour', ask: 'What was her elevation when she started?', unit: 'feet', m: [150, 600, 50], b: [500, 3000, 100] },
  { id: 'kettle', dir: 1, intro: 'Water in a kettle heats at a constant rate. The table shows its temperature, in degrees Celsius, and the minutes since the stove was turned on.', x: 'minutes', y: 'degrees', rate: 'degrees Celsius per minute', ask: 'What was the water’s temperature when the stove was turned on?', unit: 'degrees Celsius', m: [4, 12, 0.5], b: [12, 25, 1], hi: 100 },
  { id: 'gas', dir: -1, intro: 'A car uses gas at a constant rate. The table shows the gas in its tank, in gallons, and the hours since the trip began.', x: 'hours', y: 'gallons', rate: 'gallons per hour', ask: 'How much gas was in the tank when the trip began?', unit: 'gallons', m: [1.5, 3, 0.5], b: [12, 22, 1] },
  { id: 'ice', dir: -1, intro: 'A block of ice melts at a constant rate. The table shows its weight, in pounds, and the hours since it was set out.', x: 'hours', y: 'pounds', rate: 'pounds per hour', ask: 'How much did the block weigh when it was set out?', unit: 'pounds', m: [1.5, 6, 0.5], b: [30, 90, 2] },
  { id: 'snowfall', dir: 1, intro: 'Snow falls at a constant rate. The table shows the depth of the snow, in inches, and the hours since noon.', x: 'hours', y: 'inches', rate: 'inches per hour', ask: 'How deep was the snow at noon?', unit: 'inches', m: [0.5, 3, 0.5], b: [2, 15, 1] },
  { id: 'truck', dir: 1, intro: 'A truck drives away from a warehouse at a constant speed. The table shows its distance from the warehouse, in miles, and the hours since noon.', x: 'hours', y: 'miles', rate: 'miles per hour', ask: 'How far from the warehouse was the truck at noon?', unit: 'miles', m: [40, 65, 5], b: [20, 150, 5] }];
function q11(seed, used) {
  used = used || new Set();
  return D('q11', seed, T => {
    const st = T.pick(TAB11), r = pickStep(T, st.m), b = pickStep(T, st.b), m = st.dir < 0 ? qneg(r) : r, l = { m, b }; if (clash('q11', st.id, used)) return { bad: true };
    const n = T.r() < 0.75 ? 3 : 4, x0 = T.ri(1, 4), xs = [x0];
    for (let k = 1; k < n; k++) xs.push(xs[k - 1] + T.ri(1, 4));
    if (new Set(xs.slice(1).map((x, k) => x - xs[k])).size === 1) return { bad: true };
    const ys = xs.map(x => yAt(l, x));
    if (ys.some(v => qsign(v) <= 0 || places(v) < 0 || places(v) > 1) || xs[n - 1] > 14) return { bad: true };
    /* every number possible for its thing (the review's ruling 46): water in a kettle at 100 °C or below, never 106 or 154 */
    if (st.hi && ys.some(v => qnum(v) > st.hi)) return { bad: true };
    if (qeq(m, ONE) || shownLine(m, b) || shownTable(xs.map((x, k) => [Q(x), ys[k]])) || storyShown([qnum(r), qnum(b)])) return { bad: true };
    const prm = { st: st.id, m: qs(m), b: qs(b), xs };
    const sto = { id: st.id, x: st.x, y: st.y, rate: st.rate, unit: st.unit, dir: st.dir };
    return { type: 'parts', subjects: subjOf('q11', st.id), stem: st.intro, fig: table([{ name: st.x, vals: xs.map(v => Q(v)) }, { name: st.y, vals: ys }]), l,
      parts: [numPart({ label: 'a', fam: 'storySlope', stem: 'Find the slope, in ' + st.rate + '.', prm, xs: xs.map(v => Q(v)), ys, l, sto, unitAfter: st.rate, ans: m, key: keyOf('storySlope', prm) }),
        numPart({ label: 'b', fam: 'storyStart', stem: st.ask, prm, xs: xs.map(v => Q(v)), ys, l, sto, unitAfter: st.unit, ans: b, imode: 'decimal', key: keyOf('storyStart', prm) })] };
  });
}
/* Q12 — an equation in a story that is not money: what does the slope mean? Four options in the paper's pattern: "… is m times …"
   (read as proportional); "… of 0 … is m …" (the slope read as the y-intercept); "For every increase of 1 …, … increases (decreases)
   |m| …" (the key; an amount that goes down has a negative slope); and the sentence turned over. Not F = 1.8C + 32 (ruling 43). */
const EQ12 = [
  { id: 'spring', y: 'L', x: 'w', of: 'the length L, in inches, of a spring with w ounces hanging from it', dir: 1, m: [0.25, 1.5, 0.25], b: [6, 14, 1],
    key: (u, s) => 'For every increase of 1 ounce, the length ' + u + ' ' + s + ' ' + (s === '1' ? 'inch' : 'inches') + '.', prop: s => 'The length of the spring is ' + s + ' times the weight hanging from it.',
    yint: s => 'A weight of 0 ounces gives a length of ' + s + ' ' + (s === '1' ? 'inch' : 'inches') + '.', turn: (u, s) => 'For every increase of 1 inch in the length, the weight ' + u + ' ' + s + ' ' + (s === '1' ? 'ounce' : 'ounces') + '.' },
  { id: 'plant', y: 'h', x: 'd', of: 'the height h, in centimeters, of a plant d days after it is first measured', dir: 1, m: [0.5, 3, 0.5], b: [3, 20, 1],
    key: (u, s) => 'For every increase of 1 day, the height ' + u + ' ' + s + ' centimeters.', prop: s => 'The height of the plant is ' + s + ' times the number of days.',
    yint: s => 'At 0 days, the height of the plant is ' + s + ' centimeters.', turn: (u, s) => 'For every increase of 1 centimeter in the height, the time ' + u + ' ' + s + ' ' + (s === '1' ? 'day' : 'days') + '.' },
  { id: 'balloon', y: 'h', x: 't', of: 'the height h, in feet, of a hot-air balloon t minutes after it starts to come down', dir: -1, m: [20, 90, 5], b: [400, 1500, 100],
    key: (u, s) => 'For every increase of 1 minute, the height ' + u + ' ' + s + ' feet.', prop: s => 'The height of the balloon is ' + s + ' times the number of minutes.',
    yint: s => 'At 0 minutes, the height of the balloon is ' + s + ' feet.', turn: (u, s) => 'For every increase of 1 foot in the height, the time ' + u + ' ' + s + ' ' + (s === '1' ? 'minute' : 'minutes') + '.' },
  { id: 'kettle', y: 'T', x: 'n', of: 'the temperature T, in degrees Celsius, of a pot of water n minutes after the stove is turned on', dir: 1, m: [3, 12, 0.5], b: [12, 25, 1],
    key: (u, s) => 'For every increase of 1 minute, the temperature ' + u + ' ' + s + ' degrees Celsius.', prop: s => 'The temperature of the water is ' + s + ' times the number of minutes.',
    yint: s => 'At 0 minutes, the temperature of the water is ' + s + ' degrees Celsius.', turn: (u, s) => 'For every increase of 1 degree Celsius, the time ' + u + ' ' + s + ' ' + (s === '1' ? 'minute' : 'minutes') + '.' },
  { id: 'diver', y: 'd', x: 't', of: 'the depth d, in feet, of a diver t minutes after she starts to swim up', dir: -1, m: [1.5, 6, 0.5], b: [30, 90, 5],
    key: (u, s) => 'For every increase of 1 minute, the depth ' + u + ' ' + s + ' feet.', prop: s => 'The depth of the diver is ' + s + ' times the number of minutes.',
    yint: s => 'At 0 minutes, the depth of the diver is ' + s + ' feet.', turn: (u, s) => 'For every increase of 1 foot in the depth, the time ' + u + ' ' + s + ' ' + (s === '1' ? 'minute' : 'minutes') + '.' },
  { id: 'ice', y: 'w', x: 'h', of: 'the weight w, in pounds, of a block of ice h hours after it is set out', dir: -1, m: [0.5, 5, 0.5], b: [20, 80, 5],
    key: (u, s) => 'For every increase of 1 hour, the weight ' + u + ' ' + s + ' pounds.', prop: s => 'The weight of the ice is ' + s + ' times the number of hours.',
    yint: s => 'At 0 hours, the weight of the ice is ' + s + ' pounds.', turn: (u, s) => 'For every increase of 1 pound in the weight, the time ' + u + ' ' + s + ' ' + (s === '1' ? 'hour' : 'hours') + '.' },
  { id: 'hike', y: 'e', x: 'h', of: 'the elevation e, in feet, of a hiker h hours after she starts to climb', dir: 1, m: [200, 900, 50], b: [500, 3000, 100],
    key: (u, s) => 'For every increase of 1 hour, the elevation ' + u + ' ' + s + ' feet.', prop: s => 'The elevation of the hiker is ' + s + ' times the number of hours.',
    yint: s => 'At 0 hours, the elevation of the hiker is ' + s + ' feet.', turn: (u, s) => 'For every increase of 1 foot in the elevation, the time ' + u + ' ' + s + ' ' + (s === '1' ? 'hour' : 'hours') + '.' },
  { id: 'snow', y: 'd', x: 'h', of: 'the depth d, in inches, of the snow h hours after noon', dir: 1, m: [0.5, 3, 0.5], b: [2, 18, 1],
    key: (u, s) => 'For every increase of 1 hour, the depth ' + u + ' ' + s + ' inches.', prop: s => 'The depth of the snow is ' + s + ' times the number of hours.',
    yint: s => 'At 0 hours, the depth of the snow is ' + s + ' inches.', turn: (u, s) => 'For every increase of 1 inch in the depth, the time ' + u + ' ' + s + ' ' + (s === '1' ? 'hour' : 'hours') + '.' },
  { id: 'phone', y: 'p', x: 'h', of: 'the charge p, in percent, of a phone’s battery h hours after it is unplugged', dir: -1, m: [4, 15, 1], b: [70, 100, 5],
    key: (u, s) => 'For every increase of 1 hour, the charge ' + u + ' ' + s + ' percent.', prop: s => 'The charge of the battery is ' + s + ' times the number of hours.',
    yint: s => 'At 0 hours, the charge of the battery is ' + s + ' percent.', turn: (u, s) => 'For every increase of 1 percent in the charge, the time ' + u + ' ' + s + ' ' + (s === '1' ? 'hour' : 'hours') + '.' },
  { id: 'pump', y: 'g', x: 't', of: 'the water g, in gallons, in a tank t minutes after a pump is turned on', dir: 1, m: [5, 40, 2.5], b: [50, 400, 25],
    key: (u, s) => 'For every increase of 1 minute, the water in the tank ' + u + ' ' + s + ' gallons.', prop: s => 'The water in the tank is ' + s + ' times the number of minutes.',
    yint: s => 'At 0 minutes, the tank holds ' + s + ' gallons.', turn: (u, s) => 'For every increase of 1 gallon in the tank, the time ' + u + ' ' + s + ' ' + (s === '1' ? 'minute' : 'minutes') + '.' }];
function q12(seed, used) {
  used = used || new Set();
  return D('q12', seed, T => {
    const st = T.pick(EQ12), r = pickStep(T, st.m), b = pickStep(T, st.b), m = st.dir < 0 ? qneg(r) : r, l = { m, b }; if (clash('q12', st.id, used)) return { bad: true };
    /* never m = b, b = 0 or a slope of size 1: then a second option would be true as well (the review's ruling 2, 28 Nov 2026) */
    if (qeq(r, ONE) || qeq(r, b) || qeq(m, b) || b.n === 0n || shownLine(m, b) || (qeq(m, qv('1.8')) && qeq(b, Q(32))) || storyShown([qnum(r), qnum(b)])) return { bad: true };
    /* every option says the slope's size, as the key does, with increases or decreases for its direction: no option holds a minus
       sign or an amount below 0, such as a depth of −1.5 feet (ruling 6) */
    const rs = numStr(r), up = st.dir > 0 ? 'increases' : 'decreases';
    const O = { key: st.key(up, rs), prop: st.prop(rs), yint: st.yint(rs), turn: st.turn(up, rs) };
    const ids = T.shuffle(['prop', 'yint', 'key', 'turn']), prm = { st: st.id, m: qs(m), b: qs(b), ids };
    return { type: 'mc', fam: 'slopeMeaning', subjects: subjOf('q12', st.id), prm, l, sto: { id: st.id, y: st.y, x: st.x, of: st.of, dir: st.dir },
      stem: 'The equation ' + M(lineH(l, { y: st.y, x: st.x, mode: 'dec' })) + ' gives ' + st.of + '. What does the slope, ' + M(nHtml(m)) + ', mean?',
      ids, opts: ids.map(k => O[k]), correct: ids.indexOf('key'), key: keyOf('slopeMeaning', prm) };
  });
}

/* ---------- section 5: MA.8.AR.3.3, writing the equation of a line (one box: y = ▢, or the story's letter) */
function eqPart(o) { return Object.assign({ kind: 'eq', label: '', stem: '', y: 'y', x: 'x' }, o); }
/* Q13 — the graph of a line → its equation: b on the grid, m whole or a fraction, negative in about half; two marked points */
function q13(seed) {
  return D('q13', seed, T => {
    const m = slopePQ(T, { whole: 0.4, qmax: 4, pmax: 5 }); if (!m) return { bad: true };
    const b = Q(nz(T, -5, 5)), k = T.ri(1, 2) * (T.r() < 0.3 ? -1 : 1), x1 = Number(m.d) * k, y1 = qnum(b) + Number(m.n) * k;
    if (Math.abs(x1) > 5 || Math.abs(y1) > 5 || y1 === 0 || Math.abs(x1) < 2 && Math.abs(Number(m.n) * k) < 2) return { bad: true };      /* the marked point a square inside the grid, its name room to stand */
    const l = { m, b }, w = { x0: -6, x1: 6, y0: -6, y1: 6, ys: 1 };
    if (shownLine(m, b)) return { bad: true };
    const P0 = [ZERO, b], P1 = [Q(x1), Q(y1)], prm = { m: fstr(m), b: fstr(b), k };
    return { type: 'solo', stem: 'The graph of a line is shown. Write the equation of the line in slope-intercept form.', fig: { kind: 'plane', w, lines: [l], points: [P0, P1] },
      part: eqPart({ fam: 'graphEq', prm, l, P0, P1, ans: l, key: keyOf('graphEq', prm) }) };
  });
}
/* Q14 — a table → its equation in slope-intercept form (a pair for x = 0 in about half) */
function q14(seed) {
  return D('q14', seed, T => {
    const m = slopePQ(T, { whole: 0.7, qmax: 3, pmax: 5 }); if (!m) return { bad: true };
    const q = Number(m.d), has0 = T.r() < 0.5, b = Q(T.ri(-12, 15));
    if (b.n === 0n) return { bad: true };
    let xs;
    if (has0) { const before = T.ri(0, 1); xs = []; let x = -q * before * T.ri(1, 2); for (let k = 0; k < 4; k++) { xs.push(x); x += q * T.ri(1, 2); } if (xs.indexOf(0) < 0) xs[before] = 0, xs.sort((u, v) => u - v); }
    else { xs = [q * T.ri(1, 3)]; for (let k = 1; k < 4; k++) xs.push(xs[k - 1] + q * T.ri(1, 2)); }
    if (new Set(xs).size !== 4 || has0 !== (xs.indexOf(0) >= 0)) return { bad: true };
    const l = { m, b }, ys = xs.map(x => yAt(l, x));
    if (ys.some(v => !isInt(v) || Math.abs(qnum(v)) > 40) || Math.abs(xs[3]) > 15) return { bad: true };
    if (shownLine(m, b) || shownTable(xs.map((x, k) => [Q(x), ys[k]]))) return { bad: true };
    const prm = { m: fstr(m), b: fstr(b), xs };
    return { type: 'solo', stem: 'A table of a linear relationship is shown. Write its equation in slope-intercept form.', fig: table([{ name: 'x', vals: xs.map(v => Q(v)) }, { name: 'y', vals: ys }]),
      part: eqPart({ fam: 'tableEq', prm, l, xs: xs.map(v => Q(v)), ys, has0, ans: l, key: keyOf('tableEq', prm) }) };
  });
}
/* Q15 — two points, no y-intercept in sight → the equation (substitute a point and solve for b) */
function q15(seed) {
  return D('q15', seed, T => {
    const m = slopePQ(T, { whole: 0.45, qmax: 5, pmax: 6 }); if (!m) return { bad: true };
    const b = Q(nz(T, -9, 9)), q = Number(m.d), k1 = T.ri(-3, 3), k2 = k1 + T.ri(1, 3) * (q === 1 ? T.ri(1, 2) : 1);
    const x1 = q * k1 * (q === 1 ? T.ri(1, 3) : 1), x2 = x1 + q * (k2 - k1);
    if (x1 === 0 || x2 === 0 || x1 === x2) return { bad: true };
    const l = { m, b }, y1 = yAt(l, x1), y2 = yAt(l, x2);
    if (!isInt(y1) || !isInt(y2) || [x1, x2, qnum(y1), qnum(y2)].some(v => Math.abs(v) > 15)) return { bad: true };
    const P1 = [Q(x1), y1], P2 = [Q(x2), y2];
    if (shownLine(m, b) || shownPts(P1, P2)) return { bad: true };
    const prm = { m: fstr(m), b: fstr(b), x: [x1, x2] };
    return { type: 'solo', stem: 'A line passes through the points ' + M(pairH(P1[0], P1[1])) + ' and ' + M(pairH(P2[0], P2[1])) + '. Write the equation of the line in slope-intercept form.',
      part: eqPart({ fam: 'pointsEq', prm, l, P1, P2, ans: l, key: keyOf('pointsEq', prm) }) };
  });
}
/* Q16 — a story with two data points → an equation in the story's own letters (a = 25w + 60); the box says "a =" */
const STORY16 = [
  { id: 'bike', y: 'c', x: 'h', xu: 'hours', yn: 'cost', dir: 1, t: (x1, y1, x2, y2) => 'A bike shop charges a fee and the same amount for every hour of a rental. ' + (/^(8|11|18)$/.test(String(x1)) ? 'An ' : 'A ') + x1 + '-hour rental costs ' + money(y1) + ', and ' + (/^(8|11|18)$/.test(String(x2)) ? 'an ' : 'a ') + x2 + '-hour rental costs ' + money(y2) + '.', ask: 'Write an equation for the cost c, in dollars, of a rental of h hours.', money: true, m: [4, 15], b: [5, 30] },
  { id: 'tutor', y: 'c', x: 's', xu: 'sessions', yn: 'cost', dir: 1, t: (x1, y1, x2, y2) => 'A tutor charges a sign-up fee and the same amount for every session. The cost is ' + money(y1) + ' for ' + x1 + ' sessions and ' + money(y2) + ' for ' + x2 + ' sessions.', ask: 'Write an equation for the cost c, in dollars, of s sessions.', money: true, m: [15, 40], b: [10, 50] },
  { id: 'pool', y: 'g', x: 't', xu: 'hours', yn: 'water', dir: 1, t: (x1, y1, x2, y2) => 'A pool fills at a constant rate. It holds ' + withCommas(String(y1)) + ' gallons after ' + x1 + ' hours and ' + withCommas(String(y2)) + ' gallons after ' + x2 + ' hours.', ask: 'Write an equation for the water g, in gallons, in the pool after t hours.', m: [100, 600], b: [100, 1500], step: 50 },
  { id: 'climb', y: 'e', x: 'h', xu: 'hours', yn: 'elevation', dir: 1, t: (x1, y1, x2, y2) => 'A hiker climbs at a constant rate. She is at ' + withCommas(String(y1)) + ' feet after ' + x1 + ' hours and at ' + withCommas(String(y2)) + ' feet after ' + x2 + ' hours.', ask: 'Write an equation for her elevation e, in feet, after h hours.', m: [200, 900], b: [500, 3000], step: 50 },
  { id: 'plane', y: 'a', x: 't', xu: 'minutes', yn: 'altitude', dir: -1, t: (x1, y1, x2, y2) => 'A plane comes down at a constant rate. It is at ' + withCommas(String(y1)) + ' feet after ' + x1 + ' minutes and at ' + withCommas(String(y2)) + ' feet after ' + x2 + ' minutes.', ask: 'Write an equation for its altitude a, in feet, after t minutes.', m: [400, 1500], b: [9000, 20000], step: 100 },
  { id: 'card', y: 'a', x: 'n', xu: 'weeks', yn: 'amount on the card', dir: -1, t: (x1, y1, x2, y2, nm) => nm + ' spends the same amount from a gift card every week. The card has ' + money(y1) + ' left after ' + x1 + ' weeks and ' + money(y2) + ' left after ' + x2 + ' weeks.', ask: 'Write an equation for the amount a, in dollars, left on the card after n weeks.', money: true, m: [4, 15], b: [60, 150] },
  { id: 'jug', y: 'w', x: 't', xu: 'minutes', yn: 'water', dir: -1, t: (x1, y1, x2, y2) => 'Water drains from a jug at a constant rate. The jug holds ' + y1 + ' cups after ' + x1 + ' minutes and ' + y2 + ' cups after ' + x2 + ' minutes.', ask: 'Write an equation for the water w, in cups, in the jug after t minutes.', m: [2, 6], b: [30, 60] },
  { id: 'gym', y: 'c', x: 'n', xu: 'months', yn: 'cost', dir: 1, t: (x1, y1, x2, y2) => 'A gym charges a joining fee and the same amount every month. The cost is ' + money(y1) + ' for ' + x1 + ' months and ' + money(y2) + ' for ' + x2 + ' months.', ask: 'Write an equation for the cost c, in dollars, of n months.', money: true, m: [15, 45], b: [20, 75] },
  { id: 'snow', y: 'd', x: 'h', xu: 'hours', yn: 'depth', dir: 1, t: (x1, y1, x2, y2) => 'Snow falls at a constant rate. It is ' + y1 + ' inches deep after ' + x1 + ' hours and ' + y2 + ' inches deep after ' + x2 + ' hours.', ask: 'Write an equation for the depth d, in inches, after h hours.', m: [2, 4], b: [3, 12] },
  { id: 'phone', y: 'p', x: 'h', xu: 'hours', yn: 'charge', dir: -1, t: (x1, y1, x2, y2) => 'A phone’s battery runs down at a constant rate. It is at ' + y1 + ' percent after ' + x1 + ' hours and at ' + y2 + ' percent after ' + x2 + ' hours.', ask: 'Write an equation for its charge p, in percent, after h hours.', m: [5, 12], b: [80, 100] }];
function q16(seed, used) {
  used = used || new Set();
  return D('q16', seed, T => {
    const st = T.pick(STORY16); if (clash('q16', st.id, used)) return { bad: true };
    const stp = st.step || 1, r = T.ri(Math.ceil(st.m[0] / stp), Math.floor(st.m[1] / stp)) * stp, b = T.ri(Math.ceil(st.b[0] / stp), Math.floor(st.b[1] / stp)) * stp;
    const m = st.dir < 0 ? -r : r, x1 = T.ri(2, 5), x2 = x1 + T.ri(2, 5), y1 = m * x1 + b, y2 = m * x2 + b;
    if (y1 <= 0 || y2 <= 0 || r === b || b === y1 || x2 > 10 || r % 1) return { bad: true };
    const l = { m: Q(m), b: Q(b) }, nm = T.pick(NAMES);
    if (shownLine(l.m, l.b) || storyShown([x1, y1, x2, y2]) || storyShown([r, b])) return { bad: true };
    const prm = { st: st.id, m, b, x: [x1, x2], nm };
    return { type: 'solo', subjects: subjOf('q16', st.id), stem: st.t(x1, y1, x2, y2, nm) + ' ' + st.ask,
      part: eqPart({ fam: 'storyEq', prm, l, y: st.y, x: st.x, P1: [Q(x1), Q(y1)], P2: [Q(x2), Q(y2)], sto: { id: st.id, money: !!st.money, dir: st.dir, xu: st.xu, yn: st.yn }, ans: l, key: keyOf('storyEq', prm) }) };
  });
}

/* the review's ruling 33 (28 Nov 2026): no two questions of a set share a subject, compared by the subject (snow, a phone's
   battery, a pool), not by the story's id. Each story's subjects, by its question's list and id: a story about two things holds
   both (a hose filling a fish tank is a hose and a tank; a cyclist is a bike, as a bike rental is) */
const SUBJ = {
  desc: { tickets: 'movies', soil: 'soil', cyclist: 'bike', hose: 'hose', apples: 'apples', kayak: 'kayak', rides: 'card', plantd: 'plant', pizza: 'pizza' },
  q6: { tub: 'tub', pool: 'pool', phone: 'battery', fuel: 'fuel', card: 'card', seed: 'birdseed', balloon: 'balloon', snow: 'snow', hiker: 'hiker', ice: 'ice',
    barrel: 'barrel', aquarium: ['tank', 'hose'], sunflower: 'plant', charge: 'battery', drone: 'drone', puppy: 'puppy' },
  q9: { battery: 'battery', icicle: 'ice', paint: 'paint', cooler: 'ice', jug: 'jug', plant: 'plant', kiddie: ['pool', 'hose'], snowfall: 'snow', climb: 'hiker' },
  q10: { gym: 'gym', taxi: 'taxi', bowl: 'bowling', data: 'phone plan', beads: 'crafts', park: 'parking', skate: 'skating', arcade: 'card', pottery: 'crafts', bike: 'bike', wash: 'laundry' },
  q11: { pool: 'pool', bamboo: 'plant', climb: 'hiker', kettle: 'kettle', gas: 'fuel', ice: 'ice', snowfall: 'snow', truck: 'truck' },
  q12: { spring: 'spring', plant: 'plant', balloon: 'balloon', kettle: 'kettle', diver: 'diver', ice: 'ice', hike: 'hiker', snow: 'snow', phone: 'battery', pump: 'tank' },
  q16: { bike: 'bike', tutor: 'tutor', pool: 'pool', climb: 'hiker', plane: 'plane', card: 'card', jug: 'jug', gym: 'gym', snow: 'snow', phone: 'battery' } };
const subjOf = (q, id) => { const v = SUBJ[q] && SUBJ[q][id]; if (!v) throw new Error('no subject for ' + q + ' ' + id); return [].concat(v); };
const clash = (q, id, used) => subjOf(q, id).some(v => used.has(v));
function generate(seed) {
  if (!CLEAN) throw new Error('coach.js must be loaded before generating');
  const used = new Set(), take = it => { (it.subjects || []).forEach(v => used.add(v)); return it; };
  const Q1 = q1(seed), Q2 = take(q2(seed, used)), Q3 = q3(seed), Q4 = q4(seed), Q5 = q5(seed), Q6 = take(q6(seed, used)), Q7 = q7(seed), Q8 = q8(seed),
    Q9 = take(q9(seed, used)), Q10 = take(q10(seed, used)), Q11 = take(q11(seed, used)), Q12 = take(q12(seed, used)), Q13 = q13(seed), Q14 = q14(seed), Q15 = q15(seed), Q16 = take(q16(seed, used));
  return { seed, sections: [
    SECT(TITLES[0], [Q1, Q2, Q3]),
    SECT(TITLES[1], [Q4, Q5, Q6, Q7]),
    SECT(TITLES[2], [Q8, Q9]),
    SECT(TITLES[3], [Q10, Q11, Q12]),
    SECT(TITLES[4], [Q13, Q14, Q15, Q16])] };
}
function partsOf(it) { return it.type === 'parts' ? it.parts : it.type === 'solo' ? [it.part] : [it]; }

const api = { GLOSS_EX, GL, RISE, shownDrawn, shownDots, UNIT_ID, TITLES, NAMES, LET, FALL, STORY9, MONEY, TAB11, EQ12, STORY16, Q, qadd, qsub, qmul, qdiv, qneg, qabs, qeq, qlt, qnum, qsign, isInt, places, decPlain, qdec, qv, kstr, fstr, numStr, N, fracS, money, m2, withCommas,
  esc, fr, nHtml, fHtml, M, vi, speakH, pairH, pairT, L_, yAt, onLine, lineThrough, coefH, coefT, rhsH, rhsT, lineH, lineT, lineType, gridPts,
  tidy, parseNum, parseExpr, readAns, readYN, readNum, readExpr, readLine, setClean, generate, partsOf, lineKey, ptsKey, tabKey, shownLine, shownPts, shownTable, shownCurve, storyShown, ZERO, ONE, gcdN };
/* the tables, for the checks: each built when it is read (ruling 53) */
Object.defineProperties(api, { Q3W: { get: Q3Wt, enumerable: true }, FALLC: { get: () => FALL.map((s0, k) => FALLCof(k)), enumerable: true },
  RISEC: { get: () => RISE.map((s0, k) => RISECof(k)), enumerable: true }, Q9C: { get: () => STORY9.map((s0, k) => Q9Cof(k)), enumerable: true },
  Q7C: { get: () => { const o = {}; [10, 12, 14].forEach(W => ['h', 'v'].forEach(h => { o[W + h] = Q7of(W + h).out; })); return o; }, enumerable: true },
  Q1RATES: { get: Q1RATESt, enumerable: true }, Q1OK: { get: Q1OKt, enumerable: true } });
if (node) module.exports = api; else root.Practice = api;
})(this);
