/* A7 Unit 7 practice (Representing Proportional Relationships): exact numbers, proportional relationships y = px, reading what a
   student types (a number; an equation y = px in the story's letters), and the fifteen questions of the practice test
   (a7/build/u7/unit.py, the practice paper), in its order and with its points: 4 · 4 · 3 · 1 · 5 · 3 = 20, sections by benchmark in
   teaching order (MA.7.AR.4.3, 4.2, 4.1, MA.8.AR.3.1, MA.7.AR.4.4, 4.5). Ruling 49 (22 Oct 2026): the unit test is a random set of
   this page, so every part comes in many versions.

   The unit's standing decisions hold on every question (the lesson outlines): one definition (one quantity is always a constant
   multiple of the other: y = px; p the constant of proportionality); the three tests in the unit's words (y ÷ x is the same for
   every pair; a straight line through the origin; nothing added at the start) and, from 7.04, the equation's (y = px, nothing
   added); which quantity is y is said in every question; no cross products; "slope" and "y-intercept" on no page; read the scales
   first; a context drawn in Quadrant I; several graphs on one set of axes and scales; letters that fit the quantities, never p,
   o, i or l; multiplication a dot or parentheses, never ×; money with cents two decimals. Every relationship is drawn as its
   constant first, then shown as a table, a graph, a story or an equation, and worked back again by coach.js; u7_check.js and
   verify.py read every set back from its printed words a third and a fourth way. Ruling 43: nothing the lessons, the Review,
   the Reference Sheet or the paper show (shown.js). Ruling 53 (28 Nov 2026): nothing heavy when the unit loads — every table of
   numbers that fit is built the first time a question needs it (`lazy`). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports;
const KIT = node ? require('../kit/core.js') : root.Kit;
/* a value worked out the first time it is asked for, then kept (ruling 53: Unit 10's engine built its tables as it loaded, 434 ms,
   and the site refused its test) */
const lazy = f => { let done = false, v; return () => { if (!done) { v = f(); done = true; } return v; }; };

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
/* a number in a key or a prm: ASCII, exact (each fraction's text worked out once: the shown-lines tests key thousands) */
const KSTR = new Map();
const kstr = q => { if (q.d === 1n) return q.n.toString(); const f = q.n + '/' + q.d; let v = KSTR.get(f); if (v === undefined) { v = places(q) >= 0 ? decPlain(q) : f; KSTR.set(f, v); } return v; };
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
   readLine(text, o) → {ok, m, b, si (slope-intercept form), x, y (the letters), ...} or {ok: false, msg} */
const UNREAD = 'I can’t read that. Type just your answer, like 7, −3.5 or 2/3.';
function tidy(t) {
  return String(t == null ? '' : t).replace(/[−–—‒]/g, '-').replace(/[·∙⋅×✕]/g, '*').replace(/\btimes\b/gi, '*').replace(/÷/g, '/').replace(/ /g, ' ')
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
const UNITW = /\b(?:dollars?|cents?|percent|feet|foot|ft|inches|inch|in|yards?|centimeters?|cm|meters?|kilometers?|km|miles?|mph|gallons?|liters?|quarts?|cups?|pounds?|lbs?|ounces?|kilograms?|kg|tons?|degrees?|per|each|every|hours?|hrs?|minutes?|mins?|seconds?|secs?|days?|weeks?|years?|months?|units?|squares?|square|bags?|boxes|box|games?|bottles?|beats?|rolls?|sessions?|millimeters?|milliliters?|grams?|envelopes?|lawns?|posters?|muffins?|postcards?|students?|loaves|loaf|smoothies?|tickets?|the|is|it|of|about)\b/gi;
/* the words around a number dropped: "/minute" is "per minute" (the review's ruling 20, 29 Nov 2026), "a" and "an" before a word
   ("a pound"), never a letter standing alone for a quantity ("a = 5.15n", ruling 2), then the unit words */
const dropWords = t => t.replace(/\/\s*(?=[a-z]{2,}\b)/gi, ' per ').replace(/\ban?\s+(?=[a-z]{2,}\b)/gi, ' ').replace(UNITW, ' ');
/* a number with its unit typed on it, "87mph", "12pounds": read as "87 mph" (a box's unit printed after it, Q14(a)'s mph) — a single
   letter after a number stays a letter (ruling 23) */
const GLUED = new RegExp('(\\d)(?=' + UNITW.source.replace(/^\\b/, '') + ')', 'gi');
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
  /* a money box (ruling 3): "30 cents" and "30¢" are 30 hundredths of a dollar */
  const cents = !!o.money && /\d\s*(?:¢|cents?\b)/i.test(t);
  t = dropWords(t.replace(GLUED, '$1 ').replace(/\$/g, ' ').replace(/¢/g, ' cents ')).replace(/[°%]/g, ' ').replace(/\s+/g, ' ').trim();
  let letter = null, m;
  if ((m = /^([a-z])\s*=\s*(.+)$/i.exec(t))) { letter = m[1]; t = bareNum(m[2]); }
  else if ((m = /^(.+?)\s*=\s*([a-z])$/i.exec(t))) { letter = m[2]; t = bareNum(m[1]); }
  if (/[a-z=]/i.test(t)) return { ok: false, msg: o.word || UNREAD };
  const r = parseNum(t);
  if (!r) return { ok: false, msg: UNREAD };
  if (r.zero) return { ok: false, msg: 'That divides by 0.' };
  if (r.two) return { ok: false, msg: 'I see two numbers with a space between them. Type one number, or a mixed number like 2 1/2.' };
  return { ok: true, q: cents ? qdiv(r.val, Q(100)) : r.val, shape: r.shape, letter, frac: cents ? null : fracTyped(t), cents };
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
    /* a number written straight after its letter ("n5.15", ruling 23): read, but never the same as the number before it */
    const numAfter = toks.some((x, k) => isLet(x) && k + 1 < toks.length && isNum(toks[k + 1]));
    return { ok: true, m: v.k, b: v.c, letter, si, dec, numAfter };
  } catch (e) { return { bad: String(e) }; }
}
function readLine(text, o) {
  o = o || {}; const y = o.y || 'y', x = o.x || 'x';
  const raw = String(text == null ? '' : text);
  if (!raw.trim()) return { ok: false, blank: true };
  if (raw.length > 60) return { ok: false, msg: 'That is too long to read. Type the equation, like ' + y + ' = 3' + x + '.' };
  /* a dollar sign and the unit words are dropped, as the number boxes drop them (ruling 25): c = 26n + $75, 26n + 75 dollars */
  let t = tidy(dropWords(dropThousands(tidy(raw)).replace(/\$/g, ' '))).replace(/^=\s*/, '');
  if (/[<>≤≥]/.test(t)) return { ok: false, msg: 'Type an equation, with no &lt;, &gt;, ≤ or ≥.' };
  if (/\d,\d/.test(t)) return { ok: false, msg: 'Use a period for a decimal point, like 0.5.' };
  const START = 'Start with ' + y + ' =, then the right side, like ' + y + ' = 3' + x + '.';
  const why = r => { const w = r && r.bad;
    return w === 'power' ? 'The equation has no power of ' + x + '. Type it like ' + y + ' = 3' + x + '.' : w === 'two' ? 'Use one letter on the right side: ' + x + '.' : w === 'square' || w === 'over' ? 'That is not the equation of a proportional relationship. Type it like ' + y + ' = 3' + x + '.' : w === 'zero' ? 'That divides by 0.'
      : w === 'nums' ? 'I see two numbers with a space between them. Type one number, or a mixed number like 1 1/2.' : 'I can’t read that. Type the equation, like ' + y + ' = 3' + x + ' or ' + y + ' = (2/5)' + x + '.'; };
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
  if (shift && shift.n !== 0n) return Object.assign({ ok: true, dep }, r, { b: qsub(r.b, shift), si: false, ps: true });   /* a zero shift (+y, 1y, y + 0) is the letter itself (ruling 1) */
  return Object.assign({ ok: true, dep }, r);
}
/* a side in one pair of parentheses is that side: y = (5x + 5) is y = 5x + 5 (ruling 14); (x + 1)(x + 2) is not one pair */
function unwrap(s) {
  for (;;) { if (s[0] !== '(' || s[s.length - 1] !== ')') return s;
    let d = 0, k = 0; for (; k < s.length; k++) { if (s[k] === '(') d++; else if (s[k] === ')') { d--; if (!d) break; } }
    if (k !== s.length - 1) return s; s = s.slice(1, -1).trim(); }
}

/* ------------------------------------------------------------------ the questions */
const UNIT_ID = 'a7u7';
const TITLES = ['Graphing Proportional Relationships', 'The Constant of Proportionality', 'Is It Proportional?', 'Linear, and Also Proportional?', 'Equations of Proportional Relationships', 'Comparing Proportional Relationships'];
/* synthetic names, none a lesson's or the paper's (Kai and Marcus are the paper's) */
const PEOPLE = [['Nia', 'she', 'her'], ['Omar', 'he', 'his'], ['Lucia', 'she', 'her'], ['Andre', 'he', 'his'], ['Isla', 'she', 'her'], ['Mateo', 'he', 'his'], ['Grace', 'she', 'her'],
  ['Jalen', 'he', 'his'], ['Ruby', 'she', 'her'], ['Eli', 'he', 'his'], ['Hana', 'she', 'her'], ['Felix', 'he', 'his'], ['Sofia', 'she', 'her'], ['Noah', 'he', 'his'],
  ['Priya', 'she', 'her'], ['Tomas', 'he', 'his'], ['Ivy', 'she', 'her'], ['Malik', 'he', 'his'], ['Rosa', 'she', 'her'], ['Wes', 'he', 'his']];
const LET = 'ABCDEF';
const SECT = (title, items) => ({ title, items });
const keyOf = (fam, prm) => fam + ':' + JSON.stringify(prm, (k, v) => typeof v === 'bigint' ? String(v) : v);
let CLEAN = null;
function setClean(fn) { CLEAN = fn; }
function D(slot, seed, build) { return KIT.draw(UNIT_ID, seed, slot, build, it => !CLEAN || CLEAN(it)); }
/* a story (or a constant) kept for up to a dozen tries of a draw, its numbers drawn again each try: a story whose numbers often fail a
   check keeps its share of the sets (drawn again at each try, the stories that always pass took a third of them) */
const sticky = (T, key, f, n) => { const s = T._sticky = T._sticky || {}, z = s[key]; if (z && z.uses < (n || 12)) { z.uses++; return z.v; } const v = f(); s[key] = { v, uses: 1 }; return v; };
const unstick = (T, key) => { if (T._sticky) T._sticky[key] = null; return { bad: true }; };
const gcdN = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };   /* no array swap: the tables call it thousands of times (ruling 47) */
/* a graph whose marked points are read off the grid (bare dots: Q5, Q14, Q15): every point on a grid line that carries a number, by
   the figures' own rule for which lines are numbered (fig.js planeSteps, read when a table is first built, every script loaded by
   then), so the numbers the help names for a point are numbers the page prints */
const FIG = () => node ? require('./fig.js') : root.Fig;
const STEPS = new Map();                                                 /* a window's numbering, worked out once for each window */
/* fig.js planeSteps's rule, worked out directly for a window from 0 with whole-number steps (its widest number is its last): a story
   plane's plot 225 units (or o.plot), each number 15 units a digit's 0.6 wide and 4 more, every 1st, 2nd or 5th line; u7_check holds it
   to planeSteps over every window the tables use */
const stepsOf = (w, o) => { const xs = +w.xs || 1, ys = +w.ys || 1;
  if (w.x0 || w.y0 || !Number.isInteger(xs) || !Number.isInteger(+w.x1)) return FIG().planeSteps({ w, story: true }, o);
  const nx = Math.round(w.x1 / xs), ny = Math.round(w.y1 / ys), PLOT = (o && o.plot) || 225, k = Math.min(PLOT / nx, PLOT / ny), FS = (o && o.fs) || 15;
  const xwid = withCommas(String(w.x1)).length * FS * 0.6 + 4;
  return { k, nx, ny, sx: [1, 2, 5].find(s0 => s0 * k >= xwid + 4) || 10, sy: [1, 2, 5].find(s0 => s0 * k >= FS + 4) || 10 }; };
const bareOK = (w, o, idx) => { const key = w.x1 + '|' + w.xs + '|' + w.y1 + '|' + w.ys + '|' + ((o && o.plot) || '');
  let st = STEPS.get(key); if (!st) { st = stepsOf(w, o); STEPS.set(key, st); }
  return idx.every(([i, j]) => i % st.sx === 0 && j % st.sy === 0); };
const qs = q => kstr(q);                                                 /* a number in a prm: exact text */
const cents = q => places(q) >= 0 && places(q) <= 2;                     /* a sum of money: whole cents */
const d2 = q => (q.n < 0n ? '−' : '') + withCommas(decPlain(qabs(q), 2)); /* money in a table: 10.00 */
const money2 = q => (q.n < 0n ? '−' : '') + '$' + withCommas(decPlain(qabs(q), 2));   /* $10.00, $2.50 */
const cash = q => isInt(q) ? money(q) : money2(q);                     /* $240, $13.50: whole dollars stay whole */
const plural = (n, one, many) => qeq(qv(n), ONE) ? one : many;
const qty = (n, one, many) => numStr(n) + ' ' + plural(n, one, many);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ruling 43: what the lessons, the Review, the Reference Sheet and the practice paper show (shown.js, read from the specs by
   shown7.py). In this unit every relationship is a line through the origin, so a constant a lesson shows (y = 2x, "$2.00 a foot",
   "135 miles in 3 hours") is off the page in any story */
const SHOWN = (node ? require('./shown.js') : root.U7Shown) || { lines: [], pts: [], tables: [], stories: [], curves: [], tris: [] };
const SH = { lines: new Set(SHOWN.lines), pts: new Set(SHOWN.pts), tables: new Set(SHOWN.tables), curves: new Set(SHOWN.curves || []), drawn: new Set(SHOWN.drawn || []), marked: new Set(SHOWN.marked || []) };
const lineKey = (m, b) => kstr(qv(m)) + ',' + kstr(qv(b));
const ptsKey = (p, q) => [kstr(qv(p[0])) + ',' + kstr(qv(p[1])), kstr(qv(q[0])) + ',' + kstr(qv(q[1]))].sort().join(';');
const tabKey = pairs => pairs.map(([x, y]) => kstr(qv(x)) + ':' + kstr(qv(y))).sort().join('|');
/* the glossary's worked examples (help.js): numbers of their own — no lesson's, the Review's or the paper's — which no question of
   this page uses (the lead, 27 Nov 2026: a card's example is "never a paper's, a lesson's or a page question's numbers").
   prop: y = 3.4x (the proportional relationship, the origin, the constant's table x 2, 5, 10; 2.6 was until the Unit 7 review's
   ruling 11 read "2 pounds for $5.20" in 7.07); rate: $5.40 for 2 pounds, 2.70 for 1; lin: y = 7x + 2 (a linear relationship that
   is not proportional) */
const GLOSS_EX = { prop: [[17, 5], 0], rate: [[27, 10], 0], lin: [[7, 1], 2] };
const GL = { lines: new Set(Object.keys(GLOSS_EX).map(k => lineKey(Q(GLOSS_EX[k][0][0], GLOSS_EX[k][0][1]), Q(GLOSS_EX[k][1])))) };
/* the tables ask this of thousands of constants: each answer kept (ruling 53: the first generate under 100 ms) */
const rawK = q => { q = qv(q); return q.n + '/' + q.d; };
const SHRAW = lazy(() => { const s = new Set(); [SH.lines, GL.lines].forEach(L => L.forEach(t => { const [m, b] = t.split(','); s.add(rawK(qdec(m)) + '|' + rawK(qdec(b))); })); return s; });
const shownLine = (m, b) => SHRAW().has(rawK(m) + '|' + rawK(b));
const SKN = new Map();
const shownKnd = (n, d) => { const g = gcdN(n, d), a = n / g, b = d / g, key = a * 1e6 + b; let v = SKN.get(key); if (v === undefined) { v = SHRAW().has(a + '/' + b + '|0/1'); SKN.set(key, v); } return v; };    /* n/d > 0, whole numbers */
const shownK = k => shownLine(k, ZERO);
const shownPts = (p, q) => SH.pts.has(ptsKey(p, q));
const shownPtsN = (x1, y1, x2, y2) => SH.pts.has([x1 + ',' + y1, x2 + ',' + y2].sort().join(';'));     /* whole numbers, as ptsKey writes them */
/* a constant made once for the tables (ruling 47): Q(n, d) by its lowest terms */
const QND = new Map();
const qnd = (n, d) => { const g = gcdN(n, d), key = (n / g) + '/' + (d / g); let q = QND.get(key); if (!q) { q = Q(n / g, d / g); QND.set(key, q); } return q; };
/* a table asks a shown table when it is that table, or when it shares two of its pairs past (0, 0) with one (the Unit 7 review's
   ruling 11, 29 Nov 2026: the paper's Q8 gas, 2 → 6.40 and 5 → 16.00, in a Q1 table of 0, 2, 5, 8) */
const pairKey = ([x, y]) => kstr(qv(x)) + ':' + kstr(qv(y));
const SH2 = new Set(); SHOWN.tables.forEach(t => { const ps = t.split('|').filter(p => p !== '0:0');
  for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) SH2.add([ps[i], ps[j]].sort().join('|')); });
const shownTable = pairs => { if (SH.tables.has(tabKey(pairs))) return true;
  const ps = pairs.map(pairKey).filter(p => p !== '0:0');
  for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) if (SH2.has([ps[i], ps[j]].sort().join('|'))) return true;
  return false; };
const shownDrawn = (m, b) => SH.drawn.has(lineKey(m, b));
const SSC = new Map();
/* the lessons' stories indexed by each number they hold (the review's ruling 47), so a check reads only the stories with its first */
const SSI = lazy(() => { const m = new Map(); (SHOWN.stories || []).forEach(set => new Set(set).forEach(n => { let a = m.get(n); if (!a) m.set(n, a = []); a.push(set); })); return m; });
const storyShown = nums => { const key = nums.map(rawK).join(' '); let v = SSC.get(key); if (v !== undefined) return v;
  const ks = nums.map(v => kstr(qv(v)));                                   /* each number's key once, then the stories that hold the first */
  v = (SSI().get(ks[0]) || []).some(set => { const pool = set.slice(); return ks.every(n => { const i = pool.indexOf(n); if (i < 0) return false; pool.splice(i, 1); return true; }); });
  SSC.set(key, v); return v; };
const storyShownN = v => { const r = SSC.get(v + '/1'); return r !== undefined ? r : storyShown([Q(v)]); };   /* a whole number, without making it first */

/* a constant as the page writes it in an equation: a decimal (8.5n), a fraction when it never ends (2/7, written stacked), or one
   the question gives as a fraction (y = (2/5)x) */
/* a constant written as a fraction: one that never ends, or ends past two places (the review's ruling 39: d = (45/16)t, not 2.8125t) */
const fracK = q => !isInt(qv(q)) && (places(qv(q)) < 0 || places(qv(q)) > 2);
const eqH = (k, y, x, frac) => M(vi(y) + ' = ' + coefH(k, x, frac ? 'frac' : 'dec'));
const eqT = (k, y, x, frac) => y + ' = ' + coefT(k, x, frac ? 'frac' : 'dec');
const table = (rows, o) => Object.assign({ kind: 'table', rows }, o || {});
const row = (name, vals, fmt) => ({ name, vals: vals.map(v => v == null ? null : qv(v)), fmt: fmt || 'num' });
function numPart(o) { return Object.assign({ kind: 'num', label: '', stem: '' }, o); }
function eqPart(o) { return Object.assign({ kind: 'eq', label: '', stem: '' }, o); }
const pickStep = (T, lo, hi, st) => { const n = Math.round((hi - lo) / st); return qadd(qv(String(lo)), qmul(Q(T.ri(0, n)), qv(String(st)))); };
const mulx = (k, x) => qmul(qv(k), qv(x));
/* a lazy table grouped by its constant, worked out once: {ks: [{key, kf}], by: {key: [entries]}}; a draw picks the constant evenly
   from those its story allows, then an entry for it */
const byConst = (list, kOf) => { const by = {}, ks = []; list.forEach(c => { const k = kOf(c), key = k.n + '/' + k.d; if (!by[key]) { by[key] = []; ks.push({ key, kf: qnum(k) }); } by[key].push(c); }); return { ks, by }; };
const pickConst = (T, G, lo, hi) => { const ks = lo == null ? G.ks : G.ks.filter(z => z.kf >= lo - 1e-9 && z.kf <= hi + 1e-9); return ks.length ? G.by[T.pick(ks).key] : null; };
/* the grid points of y = kx in a window, in order of x (a window's own steps xs, ys) */
function gridPts(k, w) {
  const out = [], xs = w.xs || 1, ys = w.ys || 1;
  for (let x = 0; x <= w.x1 + 1e-9; x += xs) { const y = mulx(k, Q(x)); if (isInt(qdiv(y, qv(ys))) && qnum(y) <= w.y1 + 1e-9) out.push([Q(x), y]); }
  return out;
}

/* ---------- section 1: MA.7.AR.4.3, graphing proportional relationships */
/* Q1 — "Fabric costs the same amount per yard, and 4 yards cost $10.00." (a) Complete the table: 0 and three more, one of them
   given; (b) graph the relationship on the grid — a line from the origin (the kit's lgraph). The grid is a story's: both axes may
   count by more than 1 (read the scales first), every point of the table on a grid intersection, as the paper's are. Every story's
   amount can be any number (pounds, feet, hours), so the graph is a line, not a row of dots: a count under a draw-the-line key was a
   blocker of the plan's review (21 Nov).
   The grid (the Unit 7 review's rulings 8–10, 29 Nov 2026: R4 found 13 line shapes in grid squares, one in 46% of sets, the origin
   and "1 across, 1 up" or "1 across, 2 up" right in 94%, and the line always leaving by the right edge): the line rises `up` squares
   for every `across` squares — 1/2, 1, 3/2, 2 or 3 squares for each square across, each in at most about a quarter of sets — and
   leaves its window by the right edge in half the sets, with 1 to 3 spare grid lines above it, and by the top in the other half,
   with 1 to 3 spare columns past it (never at a corner: Unit 10's ruling 21), the spare count drawn evenly. Windows of 5 to 12
   squares each way, so the line has four grid points or more past the origin: the table's three and Hint 3's check point (ruling
   32). A rising story's graph runs over the whole window (ruling 44): its domain is the line's part inside it, from 0 to the right
   edge or to where it leaves by the top. A key that leaves by the right edge always has a named wrong line that leaves by the right
   edge within 3 lines of the top too, so on the all-multiple-choice paper it is never the only one there (ruling 8; coach.js
   lgChoices draws it). */
const GOODS1 = [
  { id: 'twine', t: 'Twine costs', u: 'foot', us: 'feet', p: [0.2, 0.9], xmax: 120, subj: 'twine' },
  { id: 'cable', t: 'Speaker cable costs', u: 'foot', us: 'feet', p: [0.3, 3], xmax: 120, subj: 'cable' },
  { id: 'chain', t: 'Chain costs', u: 'foot', us: 'feet', p: [1, 8], xmax: 60, subj: 'chain' },
  { id: 'turkey', t: 'Deli turkey costs', u: 'pound', us: 'pounds', p: [3, 14], xmax: 12, subj: 'deli meat' },
  { id: 'trail', t: 'Trail mix costs', u: 'pound', us: 'pounds', p: [3, 12], xmax: 24, subj: 'trail mix' },
  { id: 'coffee', t: 'Coffee beans cost', u: 'pound', us: 'pounds', p: [6, 22], xmax: 24, subj: 'coffee' },
  { id: 'cheese', t: 'Cheese costs', u: 'pound', us: 'pounds', p: [3, 15], xmax: 12, subj: 'cheese' },
  { id: 'paddle', t: 'A paddleboard rental costs', u: 'hour', us: 'hours', p: [10, 40], xmax: 10, subj: 'paddleboard' },
  { id: 'rowboat', t: 'A rowboat rental costs', u: 'hour', us: 'hours', p: [12, 45], xmax: 10, subj: 'boat' },
  { id: 'bike', t: 'A bike rental costs', u: 'hour', us: 'hours', p: [5, 25], xmax: 12, subj: 'bike' },
  { id: 'guitar', t: 'Guitar lessons cost', u: 'hour', us: 'hours', p: [20, 90], xmax: 24, subj: 'music' },
  { id: 'truck', t: 'A moving truck rental costs', u: 'hour', us: 'hours', p: [20, 100], xmax: 24, subj: 'truck' }];
const Q1SL = [[1, 2], [2, 3], [1, 1], [3, 2], [2, 1], [3, 1]];
const Q1XS = [1, 2, 4, 5, 10];
const Q1YS = ['0.5', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '14', '15', '16', '18', '20', '24', '25', '30', '35', '40', '45', '50', '60', '70', '75', '80', '90', '100'];
/* the steepness drawn for each way out, so none is in more than about a quarter of sets (by the right edge only 1/2, 1 and 2 have a
   wrong line near the top; by the top, 1/2 only on a grid 5 squares tall) */
const Q1SW = { R: { '1/2': 0.45, '2/3': 0.1, '1/1': 0.28, '2/1': 0.27 }, T: { '1/2': 0.1, '1/1': 0.17, '3/2': 0.26, '2/1': 0.21, '3/1': 0.26 } };
/* the x numbers on every line, or every second line where a number would crowd its neighbor (the kit's lgraph geometry: a number
   13.5 units, a square (300 − the margins) ÷ squares; the review's ruling 49, 4 units between numbers at least) */
const TWN = new Map(), lgTw = t => String(t).length * 13.5 * 0.6 + 2, grpN = v => { const t = String(Math.round(v * 100) / 100); return t.replace(/^(\d+)/, m => m.length > 3 ? m.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m); };
const twN = v => { let w = TWN.get(v); if (w === undefined) { w = lgTw(grpN(v)); TWN.set(v, w); } return w; };          /* a number's width, kept */
/* and so the help's pictures of the grid can number it the same way (the Unit 7 review's ruling 13): fig.js helpPlane at the plot's
   225 units, a number 15 units at 0.58 a digit and 6 more, squares min(225 ÷ X, 260 ÷ NY), 4 units between numbers */
const hpW = t => String(t).length * 15 * 0.58 + 6;
function q1xn(X, NY, xs, ys, yn) {
  let wy = 0; for (let j = 0; j <= NY; j += yn) wy = Math.max(wy, twN(j * ys));
  const mL = Math.max(14, wy + 11), kh = Math.min(225 / X, 260 / NY);
  for (const xn of [1, 2]) { const last = X % xn === 0 ? twN(X * xs) / 2 + 2 : 4, C = Math.min(40, (300 - mL - Math.max(10, last)) / X);
    let ok = true; for (let i = xn; i <= X && ok; i += xn) if (C * xn - (twN((i - xn) * xs) + twN(i * xs)) / 2 < 4.5 || kh * xn - (hpW(grpN((i - xn) * xs)) + hpW(grpN(i * xs))) / 2 < 4) ok = false;
    if (ok) return xn; }
  return 0;
}
/* a right-edge key's named wrong lines near the top (in squares, as coach.js lgWrongs draws them): the given cost taken for the cost
   of 1, the scale misread up or across, a start added, the numbers read as squares, the given pair plotted one square high or low;
   whether one leaves by the right edge within 3 lines of the top, a square or more from the key somewhere (two lines from the
   origin are farthest apart where the steeper leaves the grid; a start added is its start apart everywhere) */
function q1near(c, tg) {
  const s = c.up / c.across, Xg = tg * c.across, Yg = tg * c.up, X = c.X, NY = c.NY;
  const ok = (m, b) => { if (m <= 0) return false; const yR = m * X + b; if (yR > NY + 1e-9 || NY - yR > 3 + 1e-9) return false;
    return (b ? Math.min(b, NY) : Math.abs(m - s) * Math.min(X, NY / Math.max(m, s))) >= 1 - 1e-9; };
  return ok(s * Xg * c.xs, 0) || ok(s / c.xs, 0) || ok(s, s / c.xs) || ok((Yg + 1) / Xg, 0) || ok((Yg - 1) / Xg, 0) ||
    +c.ys !== 1 && ok(s * +c.ys, 0) || c.yn > 1 && ok(s / c.yn, 0) || c.xn > 1 && ok(s * c.xn, 0);
}
/* every grid a story may have, worked out the first time a set needs its way out (lazy; ruling 53: the first set under 100 ms):
   {up, across, xs, ys, p, X, NY, ex, sp, xn, yn, tmax, tgs, sts}. The windows of each steepness first, then each price */
const Q1WIN = lazy(() => Q1SL.map(([up, across]) => { const out = [];
  for (let X = 5; X <= 12; X++) for (let NY = 5; NY <= 12; NY++) {
    const tmax = Math.min(Math.floor(X / across), Math.floor(NY / up)); if (tmax < 4) continue;
    /* the spare count: whole grid lines between the line's end and the top (by the right edge), or whole columns between where it
       leaves the top and the right edge (R3's count: a line ending half a square below the top has none) */
    let ex, sp;
    if (up * X < NY * across) { ex = 'R'; sp = Math.floor(NY - up * X / across + 1e-9); } else if (up * X > NY * across) { ex = 'T'; sp = Math.floor(X - NY * across / up + 1e-9); } else continue;
    if (sp >= 1 && sp <= 3) out.push({ X, NY, ex, sp, tmax, yn: NY > 8 ? 2 : 1 }); }
  return out; }));
/* the grids of one way out, spare count and steepness, worked out the first time a set draws them (lazy; ruling 53: the first set
   under 100 ms): grouped by price, each price's grids, and each story's weight in the node, so the stories share its sets about evenly
   (a price over $20 is only an hour's rental or a lesson's) */
const Q1NX = {}, XN1 = new Map();
function q1node(ex, sp, si) {
  const key = ex + sp + si; if (Q1NX[key]) return Q1NX[key];
  const [up, across] = Q1SL[si], wins = Q1WIN()[si].filter(z => z.ex === ex && z.sp === sp), by = {}, ks = [];
  if (wins.length) Q1XS.forEach((xs, xi) => Q1YS.forEach((ys, yi) => {
    const c100 = Math.round(+ys * 100) * up; if (c100 % (across * xs) || c100 === 100 * across * xs) return;    /* whole cents, never $1 */
    const pf = up * +ys / (across * xs), sts0 = GOODS1.filter(g => pf >= g.p[0] - 1e-9 && pf <= g.p[1] + 1e-9); if (!sts0.length) return;
    const p = qdiv(qmul(Q(up), qv(ys)), Q(across * xs)); if (shownK(p)) return;
    for (const z of wins) { const sts = []; for (const g of sts0) if (z.X * xs <= g.xmax) sts.push(g.id); if (!sts.length) continue;
      const xk = ((z.X * 13 + z.NY) * 8 + xi) * 40 + yi; let xn = XN1.get(xk); if (xn === undefined) { xn = q1xn(z.X, z.NY, xs, +ys, z.yn); XN1.set(xk, xn); } if (!xn) continue;
      const c = { up, across, xs, ys, p, X: z.X, NY: z.NY, ex, sp, xn, yn: z.yn, tmax: z.tmax, sts, tgs: [] };
      for (let t = 1; t <= z.tmax; t++) if (t * across * xs !== 1 && (ex === 'T' || q1near(c, t))) c.tgs.push(t);
      if (!c.tgs.length) continue;
      const k = kstr(p); if (!by[k]) { by[k] = []; ks.push(k); } by[k].push(c); } }));
  /* each story's chance in the node (a price evenly, then a grid, then a story of its own), then weights that even them out */
  const wt = {}; GOODS1.forEach(g => { wt[g.id] = 1; });
  for (let it = 0; it < 4 && ks.length; it++) { const m = {}; GOODS1.forEach(g => { m[g.id] = 0; });
    ks.forEach(k => by[k].forEach(c => { let t = 0; for (const id of c.sts) t += wt[id]; for (const id of c.sts) m[id] += wt[id] / t / by[k].length / ks.length; }));
    const n = GOODS1.filter(g => m[g.id] > 0).length; GOODS1.forEach(g => { if (m[g.id] > 0) wt[g.id] *= Math.pow(1 / n / m[g.id], 0.7); }); }
  return (Q1NX[key] = { ks, by, wt });
}
/* every grid, for the tools */
const Q1Cof = ex => [].concat(...[1, 2, 3].map(sp => [].concat(...Q1SL.map((z, si) => { const N = q1node(ex, sp, si); return [].concat(...N.ks.map(k => N.by[k])); }))));
const Q1C = lazy(() => Q1Cof('R').concat(Q1Cof('T')));
const Q1TREE = lazy(() => { const tr = {}; ['R', 'T'].forEach(ex => { tr[ex] = {}; [1, 2, 3].forEach(sp => { tr[ex][sp] = {}; Q1SL.forEach((z, si) => { const N = q1node(ex, sp, si); if (N.ks.length) tr[ex][sp][z[0] + '/' + z[1]] = N.by; }); }); }); return tr; });
const q1story = (T, c, W) => { let r = T.r() * c.sts.reduce((a, id) => a + W[id], 0); for (const id of c.sts) { r -= W[id]; if (r < 0) return id; } return c.sts[c.sts.length - 1]; };
function q1(seed, used) {
  used = used || new Set();
  return D('q1', seed, T => {
    /* the way out and its spare count evenly, the steepness by its share (among those with a window for them), then the price
       evenly from those that node has, then a grid and a story for it */
    const ex = sticky(T, 'ex1', () => T.r() < 0.5 ? 'R' : 'T', 24), sp = sticky(T, 'sp1', () => T.ri(1, 3), 24), W = Q1SW[ex], sis = Q1SL.map((z, si) => si).filter(si => (W[Q1SL[si][0] + '/' + Q1SL[si][1]] || 0) > 0 && Q1WIN()[si].some(z => z.ex === ex && z.sp === sp));
    let r = T.r() * sis.reduce((t, si) => t + W[Q1SL[si][0] + '/' + Q1SL[si][1]], 0), si = sis[sis.length - 1]; for (const k of sis) { r -= W[Q1SL[k][0] + '/' + Q1SL[k][1]]; if (r < 0) { si = k; break; } }
    const N = q1node(ex, sp, si); if (!N.ks.length) return { bad: true };
    const c = T.pick(N.by[T.pick(N.ks)]), sid = q1story(T, c, N.wt), st = GOODS1.find(g => g.id === sid); if (clash(st.subj, used)) return { bad: true };
    return q1grid(T, st, c);
  });
}
function q1grid(T, st, c) {
  const p = c.p, xsq = qv(String(c.xs)), ysq = qv(c.ys);
  /* the table: x = 0 and three of the line's grid points, one of them given (one the check point does not use: there are four or
     more); its costs are grid lines, so whole cents */
  /* the given column drawn evenly and kept through the tries (a right-edge key's near line needs the given pair far enough right,
     and an amount of 1 is never given, so a column drawn at each try would lean right), then three grid points that put a pair it
     allows there */
  const g = sticky(T, 'g1', () => T.ri(1, 3), 24), all = Array.from({ length: c.tmax }, (_, i) => i + 1);
  let ts = null; for (let t = 0; t < 12 && !ts; t++) { const z = T.shuffle(all).slice(0, 3).sort((u, v) => u - v); if (c.tgs.indexOf(z[g - 1]) >= 0) ts = z; }
  if (!ts) return { bad: true };
  const xv = [0].concat(ts.map(t => t * c.across * c.xs)), xg = xv[g], Tc = mulx(p, Q(xg));
  if (!cents(Tc) || storyShown([p, xg, Tc]) || storyShown([xg, Tc])) return { bad: true };
  const ys = xv.map(x => mulx(p, Q(x))), x1 = c.X * c.xs, w = { x0: 0, x1, y0: 0, y1: qnum(qmul(Q(c.NY), ysq)), xs: c.xs, ys: qnum(ysq) };
  if (ys.some(v => !cents(v)) || shownTable(xv.map((x, i) => [Q(x), ys[i]]))) return { bad: true };
  const gp = gridPts(p, w);
  /* Hint 3's check point is never one of (a)'s x-values (the review's ruling 32): a grid point of the line past x = 0 that the
     table does not hold */
  if (!gp.some(P => P[0].n !== 0n && xv.indexOf(qnum(P[0])) < 0)) return { bad: true };
  /* the line's part inside the window: to the right edge, or to where it leaves by the top */
  const xe = c.ex === 'R' ? Q(x1) : qdiv(qmul(Q(c.NY), ysq), p);
  const blanks = [0, 1, 2, 3].filter(i => i !== g), sto = { id: st.id, u: st.u, us: st.us };
  const prm = { st: st.id, p: qs(p), x: xv, g, w: [w.x1, c.ys, c.X, c.NY, c.xs], ex: c.ex + c.sp };
  return { type: 'parts', subjects: [st.subj], stem: st.t + ' the same amount per ' + st.u + ', and ' + qty(Q(xg), st.u, st.us) + ' cost ' + money2(Tc) + '.',
    fig: table([row(st.us, xv), Object.assign(row('cost ($)', ys.map((v, i) => i === g ? v : null)), { fmt: 'money' })]), sto, p,
    parts: [{ label: 'a', kind: 'tab', fam: 'costTab', stem: 'Complete the table.', prm, p, xs: xv.map(v => Q(v)), g, blanks, ans: blanks.map(i => ys[i]), T: Tc, sto, key: keyOf('costTab', prm) },
      { label: 'b', kind: 'lgraph', fam: 'graphCost', stem: 'Graph the relationship on the grid.', prm, p, sto, xs: xv.map(v => Q(v)), g, T: Tc,
        grid: { x: [0, w.x1], y: [0, w.y1], xs: c.xs, ys: w.ys, xn: c.xn, yn: c.yn, xname: st.us, yname: 'cost in dollars' }, line: { m: kstr(p), b: '0' }, domain: [0, isInt(xe) ? qnum(xe) : kstr(xe)], exit: c.ex, gp, w, key: keyOf('graphCost', prm) }] };
}
/* Q2 — "The equation d = 0.5t gives the distance d, in centimeters, that a ladybug crawls in t seconds. Which graph shows the
   relationship?" Four small graphs A–D on the same axes, the y-axis counting by s (never 1): the key; the axes swapped (y = x/k);
   the scale ignored (k squares up for each 1 of x, so y = k·s·x — in grid squares it looks like the equation, and the key does
   not: the point of the question); k read as a start and x as the rate (y = x + k). The key's place even (shuffled). */
const STORY2 = [
  { id: 'turtle', y: 'd', x: 't', of: 'the distance d, in meters, that a turtle walks in t minutes', k: [0.25, 6], subj: 'turtle' },
  { id: 'caterpillar', y: 'd', x: 't', of: 'the distance d, in inches, that a caterpillar crawls in t minutes', k: [0.1, 4], subj: 'caterpillar' },
  { id: 'faucet', y: 'g', x: 't', of: 'the water g, in gallons, that a faucet pours in t minutes', k: [0.5, 6], subj: 'faucet' },
  { id: 'balloon', y: 'h', x: 't', of: 'the height h, in feet, that a weather balloon rises in t seconds', k: [2, 30], subj: 'balloon' },
  { id: 'snow', y: 's', x: 'h', of: 'the depth s, in inches, of the snow that falls in h hours', k: [0.1, 3], subj: 'snow' },
  { id: 'sunflower', y: 'h', x: 'd', of: 'the height h, in centimeters, that a sunflower grows in d days', k: [0.5, 4], subj: 'plant' },
  { id: 'rain', y: 'r', x: 'h', of: 'the rain r, in centimeters, that falls in h hours', k: [0.1, 3], subj: 'rain' },
  { id: 'horse', y: 'm', x: 'h', of: 'the distance m, in miles, that a horse walks in h hours', k: [2, 5], subj: 'horse' },
  { id: 'belt', y: 'b', x: 'm', of: 'the number of boxes b that a conveyor belt carries in m minutes', k: [2, 40], subj: 'conveyor' },
  { id: 'kettle', y: 'c', x: 't', of: 'the water c, in cups, that a water filter cleans in t minutes', k: [0.5, 5], subj: 'filter' }];
/* the four graphs (the Unit 7 review's ruling 32, 29 Nov 2026): the paper's three wrong graphs in every set — the letters swapped
   (y = x/k), the scale ignored (k squares up for every 1 across: y = (ks)x on an axis counting by s), k read as a start (y = x + k) —
   and the key's place balanced through the numbers drawn, never by leaving one out: among the three lines through the origin the
   key is the shallowest when k is under 1 and the y-axis counts by more than 1, the steepest when k is over 1 and the axis counts by
   less, and the middle otherwise. The key crosses a grid corner (the help's point is one), and so does at least one wrong line
   through the origin. A (k, s) fits when k is off ruling 43, a decimal of at most three places or a fraction with a denominator up
   to 12; the key rises n squares for every d across, d at most 12 and from 1/8 to 6 squares a square; every line is at least two
   squares long on a window of 5 to 12 squares each way, the swapped line rising a square or more across it, the start on the y-axis
   inside it.
   Which (k, s) a set draws (the review's ruling 49, 29 Nov 2026): R4's learned look — the line through the origin whose slope in
   squares was most often the key in earlier sets — was right in 81%, the keys' slopes in squares being few and seldom a wrong
   line's. A slope can never be the key and the two wrong lines equally often (a set's three are k/s, k and 1/(ks), and the key's is
   the scale's squared times the swapped line's), so the weights below were chosen against the rule itself: annealed over every
   (place, k, s, wrong lines through a corner) that fits, for the rule's expected share of 20,000 sets (each slope's share as the
   key learned from 10,000, with the noise of so many), each place a third of sets, one wrong line through a corner in at most 30%
   (the corner rule), R4's R2 at most 36%, no constant over 8%. An entry that stops fitting (a story's range, a lesson's constant)
   is drawn as bad and the draw goes on. Each entry: place, k, the y-axis's step, how many wrong lines through the origin cross a
   corner, its weight in 10,000 */
const Q2T = 'shallow 4/9 2 2 786;shallow 4/11 2 2 682;shallow 6/11 1.5 2 604;shallow 6/7 1.5 2 389;shallow 5/9 1.25 1 259;shallow 4/7 4 1 233;shallow 9/11 3 1 143;shallow 10/11 2 1 130;shallow 6/7 1.5 1 94;shallow 4/7 2 2 11;middle 11/4 2 2 754;middle 2/9 0.5 2 726;middle 11/3 3 2 588;middle 4/7 0.5 2 413;middle 7/3 3 2 411;middle 6/7 0.5 2 313;middle 2/11 0.2 1 78;middle 11/4 2 1 38;middle 11/12 0.75 1 7;steep 7/6 0.5 2 741;steep 8/7 0.8 1 694;steep 11/6 0.5 2 612;steep 9/7 0.75 1 531;steep 11/8 0.5 1 375;steep 11/8 0.75 1 318;steep 11/6 0.5 1 68';
const Q2PL = ['shallow', 'middle', 'steep'];
const Q2TAB = lazy(() => Q2T.split(';').map(z => { const [pl, k, s, c, w] = z.split(' '), [p, q] = k.split('/').map(Number), sq = qv(s);
  return { pl, p, q, s, sN: Number(sq.n), sD: Number(sq.d), sf: +s, c: +c, w: +w }; }));
const q2vis = (m, b, X, Y) => { const xb = Math.min(X, (Y - b) / m); return xb <= 0 ? 0 : Math.hypot(xb, m * xb); };
/* a (k, s)'s windows, X across then ny up, each with its count of wrong lines through a corner (1 or 2); only `want` if given. A line
   of n/d squares a square crosses a corner of the window exactly when its first one, (d, n), is inside it, and every test is "at least
   so wide, at least so tall", so a row starts where the four lines first show two squares each */
function q2wins(e, want, count) { const out = [];
  for (let X = e.X0; X <= 12; X++) {
    /* the least height at which a wrong line's first corner is inside (none: no window this wide) */
    const yc = Math.min(e.sw[1] <= X ? e.sw[0] : 99, e.sc[1] <= X ? e.sc[0] : 99); if (yc > 12) continue;
    let ny = Math.max(e.Y0, yc);
    while (ny <= 12 && (q2vis(e.key, 0, X, ny) < 2 || q2vis(e.swap, 0, X, ny) < 2 || q2vis(e.scale, 0, X, ny) < 2 || q2vis(e.st1, e.st0, X, ny) < 2)) ny++;
    for (; ny <= 12; ny++) { const c = (e.sw[1] <= X && e.sw[0] <= ny ? 1 : 0) + (e.sc[1] <= X && e.sc[0] <= ny ? 1 : 0); if (!c) continue;
      if (count) count[c]++; else if (!want || c === want) out.push([X, ny, c]); } }
  return out; }
/* one (k, s) of a place, or null: the rules above, in whole numbers (the scale as sN/sD) */
function q2entry(pl, p, q, sv, sN, sD, sf) {
  const kf = p / q, cls = kf < 1 && sf > 1 ? 'shallow' : kf > 1 && sf < 1 ? 'steep' : 'middle'; if (cls !== pl) return null;
  if (gcdN(p, q) !== 1 || shownKnd(p, q) || !(q <= 12 || places(Q(p, q)) >= 0 && places(Q(p, q)) <= 3)) return null;
  const g1 = gcdN(p * sD, q * sN), n = p * sD / g1, d = q * sN / g1; if (d > 12 || n / d > 6 || n / d < 1 / 8) return null;
  const g2 = gcdN(q * sD, p * sN), sw = [q * sD / g2, p * sN / g2], sc = [p, q];                 /* the swapped line's and the scale line's, in squares */
  const key = n / d, swap = sw[0] / sw[1], scale = kf, st0 = kf / sf, st1 = 1 / sf;
  if (Math.abs(swap - key) < 1e-9 || Math.abs(scale - key) < 1e-9 || Math.abs(swap - scale) < 1e-9) return null;
  /* the window's least size each way: the start inside it with a square to spare, the swapped line a square or more across it, the
     key's first grid corner inside it */
  const e = { p, q, s: sv, pl, key, swap, scale, st0, st1, sw, sc, X0: Math.max(5, d, Math.ceil(1 / swap - 1e-9)), Y0: Math.max(5, n, Math.ceil(st0 + 1 - 1e-9)), n: [0, 0, 0] };
  if (e.X0 > 12 || e.Y0 > 12) return null;
  q2wins(e, 0, e.n); if (!e.n[1] && !e.n[2]) return null;
  e.k = qnd(p, q); return e;
}
/* the table's entries made, each with its windows, for the tools: {k, s, X, ny, pl, c} */
const Q2E = lazy(() => Q2TAB().map(z => ({ z, e: q2entry(z.pl, z.p, z.q, z.s, z.sN, z.sD, z.sf) })));
const Q2C = lazy(() => [].concat(...Q2E().filter(t => t.e).map(({ z, e }) => q2wins(e, z.c).map(w => ({ k: e.k, s: e.s, X: w[0], ny: w[1], pl: z.pl, c: w[2], wt: z.w })))));
function q2(seed, used) {
  used = used || new Set();
  return D('q2', seed, T => {
    /* an entry by its weight, then a story whose range holds its k (evenly), then one of its windows with that many wrong lines
       through a corner */
    const z = wpick(T, Q2TAB().map(t => [t, t.w])), e = q2entry(z.pl, z.p, z.q, z.s, z.sN, z.sD, z.sf); if (!e || !e.n[z.c]) return { bad: true };
    const kf = z.p / z.q, sts = STORY2.filter(st => kf >= st.k[0] - 1e-9 && kf <= st.k[1] + 1e-9 && !clash(st.subj, used)); if (!sts.length) return { bad: true };
    const st = T.pick(sts), w0 = T.pick(q2wins(e, z.c)), c = { k: e.k, s: z.s, X: w0[0], ny: w0[1], pl: z.pl, c: z.c }, k = c.k, sq = qv(c.s);
    if (storyShown([k]) || askedK(used, k)) return { bad: true };                 /* the equation it prints never another's answer (ruling 42) */
    const L = [{ id: 'key', m: k, b: ZERO, ok: true }, { id: 'swap', m: qdiv(ONE, k), b: ZERO }, { id: 'scale', m: qmul(k, sq), b: ZERO }, { id: 'start', m: ONE, b: k }];
    const graphs = T.shuffle(L), w = { x0: 0, x1: c.X, y0: 0, y1: qnum(qmul(Q(c.ny), sq)), xs: 1, ys: c.s };
    const prm = { st: st.id, k: qs(k), s: c.s, w: [c.X, c.ny], o: graphs.map(g => g.id) };
    return { type: 'mc', fam: 'graph4', subjects: [st.subj], prm, k, sto: { id: st.id, y: st.y, x: st.x },
      stem: 'The equation ' + eqH(k, st.y, st.x, fracK(k)) + ' gives ' + st.of + '. Which graph shows the relationship?',
      fig: { kind: 'four', w, graphs, xname: st.x, yname: st.y }, graphs, opts: ['Graph A', 'Graph B', 'Graph C', 'Graph D'], correct: graphs.findIndex(g => g.ok), key: keyOf('graph4', prm) };
  });
}

/* Q3 — "Four robots each move at a constant speed. The graph shows the distance each robot travels, in meters, versus the time, in
   seconds. Which line shows the robot that travels 3 meters every 2 seconds?" Four lines through the origin on one grid, lettered:
   the key through (b, a), and the paper's three wrong lines in every set (the Unit 7 review's ruling 32, 29 Nov 2026) — a every 1
   (through (1, a)); the ratio turned over (b every a); the two numbers subtracted (a − b each second).
   The key's place is balanced through the numbers drawn, never by leaving a wrong line out: with a every 1 always steeper, the key is
   the second steepest when the ratio turned over and the difference are both slower (a just past b: 3.5 every 3, the half units of an
   axis counting by 0.5), the third when one is, the shallowest when both are; each place in about a third of sets. Two of the wrong
   lines, and in most sets all three, cross a grid corner, so a corner tells nothing.
   Every line a speed its thing can go, slowest and fastest (rulings 45 and 46: things that move at these speeds, a snail in
   millimeters a second, a model train in feet), each thing's own range holding all four lines; the rates many (ruling 10). */
const STORY3 = [
  { id: 'windup', things: 'wind-up toys', thing: 'toy', yu: 'inches', xu: 'seconds', v: [0.5, 12], subj: 'toy' },
  { id: 'beetles', things: 'beetles', thing: 'beetle', yu: 'centimeters', xu: 'seconds', v: [0.5, 30], subj: 'beetle' },
  { id: 'drones', things: 'drones', thing: 'drone', yu: 'meters', xu: 'seconds', v: [0.5, 20], subj: 'drone' },
  { id: 'trains', things: 'model trains', thing: 'model train', yu: 'feet', xu: 'seconds', v: [0.5, 10], subj: 'train' },
  { id: 'ants', things: 'ants', thing: 'ant', yu: 'centimeters', xu: 'seconds', v: [0.25, 5], subj: 'ant' },
  { id: 'snails', things: 'snails', thing: 'snail', yu: 'millimeters', xu: 'seconds', v: [0.25, 5], subj: 'snail' }];
/* the key's place (1 = the steepest) and its share */
const Q3RANK = [[2, 1 / 3], [3, 1 / 3], [4, 1 / 3]];
const Q3IDS = ['per1', 'rev', 'sub'];
/* a and b are numbers of the axes' steps (whole, or halves on an axis counting by 0.5): exact as rationals */
const q3q = v => qv(String(v));
const q3m = (id, a, b) => id === 'per1' ? q3q(a) : id === 'rev' ? qdiv(q3q(b), q3q(a)) : qabs(qsub(q3q(a), q3q(b)));
const Q3S = {};
/* each thing's places: a every b, the key through (b, a), a grid corner (b = i squares across of xs seconds, a = j squares up of ys
   units); the key off ruling 43; the window W squares each way (W at most 12); every line within the thing's speeds; on the grid the
   four lines at least 6 degrees apart and none steeper than 82 degrees, so no two crowd and no letter sits on another; two of the
   three wrong lines through a grid corner of the window, `all` when the third is too. {place: byConst of {a, b, xs, ys, W, all, k}},
   each place worked out the first time a set draws it for the thing (the review's ruling 47), in whole numbers of half units: a line
   n/d squares a square crosses a corner of the window when its first one, (d, n), is inside it */
const Q3XS = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5], Q3YS = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
/* one (a, b) of a thing's place: its windows pushed to out. Its own function, so the loops that ask it stay small (V8 compiled the
   whole loop with this inside it for 27 to 111 ms of CPU: the review's ruling 47) */
const Q3D = 180 / Math.PI, Q3G4 = [0, 0, 0, 0];
const q3red = (n, d) => { const g = gcdN(n, d); return [n / g, d / g]; };
function q3entry(out, rank, v0, v1, xs, ys, x2, y2, i, j) {
  const a2 = j * y2, b2 = i * x2; if (b2 < 3 || a2 === b2) return;
  const a = a2 / 2, b = b2 / 2, kf = a / b, rv = b / a, df = Math.abs(a - b), r = xs / ys, g4 = Q3G4;
  if (kf < v0 || kf > v1 || a < v0 || a > v1 || rv < v0 || rv > v1 || df < v0 || df > v1) return;
  if (Math.abs(rv - df) < 1e-9 || Math.abs(rv - kf) < 1e-9 || Math.abs(df - kf) < 1e-9 || Math.abs(df - a) < 1e-9) return;
  if (2 + (b > a ? 1 : 0) + (df > kf + 1e-12 ? 1 : 0) !== rank) return;
  g4[0] = Math.atan(kf * r) * Q3D; g4[1] = Math.atan(a * r) * Q3D; g4[2] = Math.atan(rv * r) * Q3D; g4[3] = Math.atan(df * r) * Q3D; g4.sort((u, v) => u - v);
  if (g4[3] > 82 || g4[1] - g4[0] < 6 || g4[2] - g4[1] < 6 || g4[3] - g4[2] < 6) return;
  if (shownKnd(a2, b2)) return;
  /* the wrong lines in squares a square: a every 1, b every a, a − b every 1; each crosses a corner of a W-square window when its
     first one is inside */
  const L0 = q3red(a2 * x2, 2 * y2), L1 = q3red(b2 * x2, a2 * y2), L2 = q3red(Math.abs(a2 - b2) * x2, 2 * y2);
  let k = null;
  for (let W = Math.max(i, j, 5); W <= Math.min(12, Math.max(i, j) + 4); W++) {
    const nc = (L0[1] <= W && L0[0] <= W ? 1 : 0) + (L1[1] <= W && L1[0] <= W ? 1 : 0) + (L2[1] <= W && L2[0] <= W ? 1 : 0); if (nc < 2) continue;
    if (!k) k = qnd(a2, b2);
    /* good: the two wrong lines that are not the steepest both cross a corner, so "not the steepest, then a corner" has three to choose */
    const cr = [L0[1] <= W && L0[0] <= W, L1[1] <= W && L1[0] <= W, L2[1] <= W && L2[0] <= W], sp = [a, rv, df], top = sp.indexOf(Math.max(a, rv, df));
    out.push({ a, b, xs, ys, W, all: nc === 3, good: cr.every((c, z) => c || z === top), k }); }
}
function q3place(st, rank) {
  const key = st.id + '|' + rank; if (Q3S[key]) return Q3S[key];
  const out = [], v0 = st.v[0] - 1e-9, v1 = st.v[1] + 1e-9;
  for (const xs of Q3XS) for (const ys of Q3YS) { const x2 = Math.round(2 * xs), y2 = Math.round(2 * ys);
    /* a every 1 within the thing's speeds bounds j; then b ÷ a, a ÷ b and a − b bound i */
    for (let j = 1; j <= Math.min(12, Math.floor(v1 / ys)); j++) { const a = j * y2 / 2; if (a < v0) continue;
      const iMax = Math.min(12, Math.floor(Math.min(v1 * a, a / v0, a + v1) / xs + 1e-9));
      for (let i = 1; i <= iMax; i++) q3entry(out, rank, v0, v1, xs, ys, x2, y2, i, j); } }
  /* and by b, so a draw takes b evenly among the place's (the review's ruling 10: no b in over a quarter of sets) */
  const G = byConst(out, c => c.k), byB = {}; out.forEach(c => { (byB[c.b] = byB[c.b] || []).push(c); });
  G.bs = Object.keys(byB).map(Number); G.byB = {}; G.bs.forEach(b => { G.byB[b] = byConst(byB[b], c => c.k); });
  return (Q3S[key] = G);
}
/* every place of a thing (for the tools) */
const q3pool = st => { const out = {}; Q3RANK.forEach(z => { out[z[0]] = q3place(st, z[0]); }); return out; };
const Q3C = lazy(() => [].concat(...STORY3.map(st => { const P = q3pool(st); return [].concat(...Object.keys(P).map(rk => [].concat(...P[rk].ks.map(z => P[rk].by[z.key])))); })));
function q3(seed, used) {
  used = used || new Set();
  return D('q3', seed, T => {
    /* the place first (kept through the tries), then a thing that has it (each its share), then the rate evenly, then a window: one
       where all three wrong lines cross a grid corner in about three sets of four that have one */
    const rank = sticky(T, 'rank3', () => { let r = T.r(); for (const z of Q3RANK) { r -= z[1]; if (r < 0) return z[0]; } return Q3RANK[Q3RANK.length - 1][0]; }, 40);
    const st = sticky(T, 'st' + rank, () => T.pick(STORY3)); if (clash(st.subj, used) || !q3place(st, rank).ks.length) return unstick(T, 'st' + rank);
    /* b evenly among the place's, then a rate with it evenly, then a window: one where all three wrong lines cross a grid corner, or
       where the two that do are not a every 1 (the steepest), in most sets that have one, so "not the steepest, then a corner" is
       right in about a third */
    const G = q3place(st, rank), bv = sticky(T, 'b' + st.id + rank, () => T.pick(G.bs), 6), Ck = sticky(T, 'k' + st.id + rank + '|' + bv, () => pickConst(T, G.byB[bv]), 6);
    const good = Ck.filter(z => z.good), c = good.length && T.r() < 0.92 ? T.pick(good) : T.pick(Ck), { a, b, xs, ys, W } = c;
    if (storyShown([q3q(a), q3q(b)])) return { bad: true };
    const L = T.shuffle([{ id: 'key', m: qdiv(q3q(a), q3q(b)), ok: true }].concat(Q3IDS.map(id => ({ id, m: q3m(id, a, b) }))));
    L.forEach((z, i) => { z.b = ZERO; z.lab = LET[i]; });
    const prm = { st: st.id, a, b, W, xs, ys, o: L.map(z => z.id) };
    return { type: 'mc', fam: 'lines4', subjects: [st.subj], prm, a, b, rank, sto: { id: st.id, thing: st.thing, things: st.things, yu: st.yu, xu: st.xu },
      stem: 'Four ' + st.things + ' each move at a constant speed. The graph shows the distance each ' + st.thing + ' travels, in ' + st.yu + ', versus the time, in ' + st.xu + '. Which line shows the ' + st.thing + ' that travels ' + numStr(q3q(a)) + ' ' + st.yu + ' every ' + numStr(q3q(b)) + ' ' + st.xu + '?',
      fig: { kind: 'plane', w: { x0: 0, x1: W * xs, y0: 0, y1: W * ys, xs, ys }, lines: L, lettered: true, xname: 'time in ' + st.xu, yname: 'distance in ' + st.yu, story: true },
      lines: L, opts: ['Line A', 'Line B', 'Line C', 'Line D'], correct: L.findIndex(z => z.ok), key: keyOf('lines4', prm) };
  });
}

/* ---------- section 2: MA.7.AR.4.2, the constant of proportionality */
/* Q4 — "Kai reads at a constant pace. The table shows how many pages he reads. What is the constant of proportionality, in pages
   per minute?" Four pairs with unequal steps, no x of 1 (the pair (1, p) would print the answer) */
const STORY4 = [
  { id: 'heart', t: nm => nm[0] + '’s heart beats at a constant rate. The table shows how many times it beats.', x: 'minutes', y: 'beats', rate: 'beats per minute', k: [56, 96, 1], subj: 'heart' },
  { id: 'knit', t: nm => nm[0] + ' knits a scarf at a constant pace. The table shows how many centimeters of scarf ' + nm[1] + ' knits.', x: 'hours', y: 'centimeters', rate: 'centimeters per hour', k: [4, 30, 0.5], subj: 'knitting' },
  { id: 'bottles', t: () => 'A machine fills bottles at a constant rate. The table shows how many bottles it fills.', x: 'minutes', y: 'bottles', rate: 'bottles per minute', k: [12, 90, 1], subj: 'bottles' },
  { id: 'swim', t: nm => nm[0] + ' swims at a constant pace. The table shows how many meters ' + nm[1] + ' swims.', x: 'minutes', y: 'meters', rate: 'meters per minute', k: [20, 90, 1], subj: 'swimmer' },
  { id: 'drip', t: () => 'A leaky faucet drips at a constant rate. The table shows how many milliliters of water it drips.', x: 'hours', y: 'milliliters', rate: 'milliliters per hour', k: [15, 80, 0.5], subj: 'faucet' },
  { id: 'rolls', t: () => 'A bakery’s oven bakes rolls at a constant rate. The table shows how many rolls it bakes.', x: 'minutes', y: 'rolls', rate: 'rolls per minute', k: [12.5, 30, 0.5], subj: 'bakery' },
  { id: 'plow', t: () => 'A snowplow clears a road at a constant rate. The table shows how many miles of road it clears.', x: 'hours', y: 'miles', rate: 'miles per hour', k: [12.5, 30, 0.5], subj: 'snowplow' },
  { id: 'stamp', t: nm => nm[0] + ' stamps envelopes at a constant pace. The table shows how many envelopes ' + nm[1] + ' stamps.', x: 'minutes', y: 'envelopes', rate: 'envelopes per minute', k: [4.5, 30, 0.5], subj: 'mail' }];
const Q4ROWS = lazy(() => { const out = [];
  for (let x0 = 2; x0 <= 5; x0++) for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) { if (a === b && b === c) continue;
    const xs = [x0, x0 + a, x0 + a + b, x0 + a + b + c]; if (xs[3] <= 20) out.push(xs); }
  return out; });
const Q4EVEN = lazy(() => Q4ROWS().filter(xs => xs.every(x => x % 2 === 0)));
function q4(seed, used) {
  used = used || new Set();
  return D('q4', seed, T => {
    const st = sticky(T, 'st', () => T.pick(STORY4)), nm = T.pick(PEOPLE); if (clash(st.subj, used)) return unstick(T, 'st');
    const k = pickStep(T, st.k[0], st.k[1], st.k[2]); if (shownK(k) || printedK(used, k)) return { bad: true };
    const xs = T.pick(isInt(k) ? Q4ROWS() : Q4EVEN()); if (!xs) return { bad: true };
    const ys = xs.map(x => mulx(k, Q(x)));
    if (ys.some(v => !isInt(v)) || qnum(ys[3]) > 1500 || shownTable(xs.map((x, i) => [Q(x), ys[i]])) || storyShown([k])) return { bad: true };
    const prm = { st: st.id, k: qs(k), xs };
    return { type: 'solo', subjects: [st.subj], stem: st.t(nm) + ' What is the constant of proportionality, in ' + st.rate + '?', fig: table([row(st.x, xs), row(st.y, ys)]),
      part: numPart({ fam: 'constTab', prm, xs: xs.map(v => Q(v)), ys, k, sto: { id: st.id, x: st.x, y: st.y, rate: st.rate }, ans: k, unitAfter: st.rate, key: keyOf('constTab', prm) }) };
  });
}
/* Q5 — "The graph shows the cost, in dollars, of apples versus their weight, in pounds." Both axes scaled (read the scales
   first, never by 1), a line from the origin through two marked points on grid corners. (a) What is the constant of
   proportionality? (b) What does it tell you? — the paper's four: read as a start; the cost of each unit; turned over, what one
   dollar buys; a y-value read off. In about a third of sets the graph puts dollars across and the amount up (decision 4: either
   quantity may be y; the review's ruling 6, 29 Nov 2026), and the key is then what one dollar buys. The window ends one to three
   squares past the second marked point, so the line crosses most of the grid both ways. */
const STORY5 = [
  { id: 'peanuts', what: 'peanuts', are: 'are', pos: 'their', mes: 'weight', u: 'pound', us: 'pounds', how: 'weighed', xname: 'pounds of peanuts', p: [2, 9], subj: 'peanuts' },
  { id: 'seed', what: 'grass seed', are: 'is', pos: 'its', mes: 'weight', u: 'pound', us: 'pounds', how: 'weighed', xname: 'pounds of grass seed', p: [2, 12], subj: 'grass seed' },
  { id: 'soil', what: 'potting soil', are: 'is', pos: 'its', mes: 'weight', u: 'pound', us: 'pounds', how: 'weighed', xname: 'pounds of soil', p: [0.2, 1.5], subj: 'soil' },
  { id: 'bananas', what: 'bananas', are: 'are', pos: 'their', mes: 'weight', u: 'pound', us: 'pounds', how: 'weighed', xname: 'pounds of bananas', p: [0.4, 1.2], subj: 'bananas' },
  { id: 'wire', what: 'copper wire', are: 'is', pos: 'its', mes: 'length', u: 'foot', us: 'feet', how: 'measured', xname: 'feet of wire', p: [0.25, 5], subj: 'wire' },
  { id: 'lights', what: 'string lights', are: 'are', pos: 'their', mes: 'length', u: 'foot', us: 'feet', how: 'measured', xname: 'feet of lights', p: [0.25, 4], subj: 'lights' },
  { id: 'gravel', what: 'gravel', are: 'is', pos: 'its', mes: 'weight', u: 'ton', us: 'tons', how: 'weighed', xname: 'tons of gravel', p: [15, 80], subj: 'gravel' },
  { id: 'fabricx', what: 'felt', are: 'is', pos: 'its', mes: 'length', u: 'foot', us: 'feet', how: 'measured', xname: 'feet of felt', p: [1, 8], subj: 'felt' }];
/* every scale pair and marked point that fit, worked out once: P1 i squares across and j up (2 to 5 each), P2 twice P1; both axes
   counting by more than 1. The price (dollars per unit) in whole cents; the constant is the price, or, with dollars across, the
   amount one dollar buys. Each orientation's candidates grouped by price, so the story's price range draws them evenly. */
const Q5SX = [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40, 50], Q5SY = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24, 25, 30, 35, 40, 45, 50, 60, 70, 75, 80, 90, 100];
/* each orientation's, worked out the first time a set draws it (ruling 53); the price's whole cents tested in integers first */
const Q5CX = [], Q5K = new Map();
const Q5IJ = [[2, 3], [2, 5], [3, 2], [3, 4], [3, 5], [4, 3], [4, 5], [5, 2], [5, 3], [5, 4]];      /* P1's squares, i across and j up, in lowest terms */
const Q5Cof = flip => Q5CX[+flip] || (Q5CX[+flip] = (() => { const out = [];
  for (const [i, j] of Q5IJ) for (const sx of Q5SX) for (const sy of Q5SY) {
    const N = j * sy, Dn = i * sx; if (N === Dn) continue;
    /* the constant ends within two places: with the cost up it is the price, in whole cents; with dollars across it is the amount one
       dollar buys (the review's ruling 41: 25/12 pounds a dollar is no answer to work by hand), and the price is what the marked points
       make it (3 pounds for $10), each item's within its real range */
    if ((100 * N) % Dn) continue;
    /* the constant and the price off the lessons (with the cost up they are one number; N ≠ Dn, so neither is 1) */
    if (shownKnd(N, Dn) || flip && shownKnd(Dn, N)) continue;
    const g = gcdN(N, Dn), kk = +flip + ':' + (N / g) + '/' + (Dn / g); let z = Q5K.get(kk);
    if (!z) { const k = Q(N / g, Dn / g); z = { k, price: flip ? qdiv(ONE, k) : k }; Q5K.set(kk, z); }
    out.push({ k: z.k, price: z.price, sx, sy, i, j, flip }); }
  return out; })());
const Q5C = lazy(() => Q5Cof(false).concat(Q5Cof(true)));                   /* both, for the tools */
const Q5GX = [];
const Q5Gof = flip => Q5GX[+flip] || (Q5GX[+flip] = byConst(Q5Cof(flip), c => c.price));
const Q5G = lazy(() => [Q5Gof(false), Q5Gof(true)]);
function q5(seed, used) {
  used = used || new Set();
  return D('q5', seed, T => {
    /* the orientation drawn once a set (dollars across in about a third), then a story that has three constants or more for it (with
       dollars across, a story of a few prices has only 0.16 or 0.08: the review's ruling 10, no constant in more than a tenth of sets),
       then the price kept for a few tries (each its share) and never Q1's (the review's ruling 10), a scale for it, then a window one
       to three squares past the second marked point */
    const flip = sticky(T, 'flip5', () => T.r() < 1 / 3, 40);
    /* with dollars across, few prices have a reciprocal to work by hand, so the constant first, evenly, then a story whose prices hold
       it; with the cost up, the story first, then its price evenly */
    /* the story first, then its price evenly within the item's real range (the review's ruling 41: bananas were $0.15 a pound with
       dollars across), in either orientation; the number asked (the price, or what one dollar buys) never Q1's */
    const st = sticky(T, 'st' + flip, () => T.pick(STORY5)), kk = 'k' + flip + st.id, Cp = sticky(T, kk, () => pickConst(T, Q5Gof(flip), st.p[0], st.p[1]), 6);
    if (!Cp || clash(st.subj, used)) return unstick(T, 'st' + flip);
    const c = T.pick(Cp), k = c.k, price = c.price; if (used.has('price:' + kstr(price)) || used.has('price:' + kstr(k)) || printedK(used, k, price)) return unstick(T, kk);
    const nx = Math.min(12, 2 * c.i + T.ri(1, 3)), ny = Math.min(12, 2 * c.j + T.ri(1, 3));
    if (!bareOK({ x0: 0, x1: nx * c.sx, y0: 0, y1: ny * c.sy, xs: c.sx, ys: c.sy }, undefined, [[c.i, c.j], [2 * c.i, 2 * c.j]])) return { bad: true };
    const P1 = [Q(c.i * c.sx), Q(c.j * c.sy)], P2 = [Q(2 * c.i * c.sx), Q(2 * c.j * c.sy)];
    if (shownPts(P1, P2) || storyShown([P1[0], P1[1]])) return { bad: true };
    const w = { x0: 0, x1: nx * c.sx, y0: 0, y1: ny * c.sy, xs: c.sx, ys: c.sy };
    const prm = { st: st.id, p: qs(k), sx: c.sx, sy: c.sy, i: c.i, j: c.j, nx, ny, flip };
    const sto = { id: st.id, what: st.what, are: st.are, u: st.u, us: st.us, how: st.how, xname: st.xname, flip, price };
    /* the same four options in both orientations; the key is the cost of each unit, or with dollars across what one dollar buys */
    /* the option that reads a marked point names it from either axis (the review's ruling 34), so the four open two and two ("The
       cost …", "The pounds …"): the axis is the one that opens unlike the "before" option (below). A reading by the dollars says them as the line's dollars, whole ("The feet of felt $105 buys", as "The feet
       of felt one dollar buys"), so with the cost up it is shorter than the key, never the key the one shortest option (ruling 30) */
    /* the "before" option's quantity is drawn apart from the others' (the review's ruling 52, 29 Nov 2026: it always opened as the key
       did, so "the option with no number and no before that opens like the before option" was the key in every set): in half the sets
       the amount before any money is spent, in half the cost before any is bought, whichever way the graph runs. The marked point is
       read from the axis that opens the other way (ruling 34's two and two, now in every set): when the "before" option opens as the
       key does, the point is read from the other axis */
    const sAmt = 'The ' + st.us + ' of ' + st.what + ' before any money is spent', sCost = 'The cost before any ' + st.what + ' ' + st.are + ' ' + st.how,
      startW = T.r() < 0.5 ? sAmt : sCost;
    const O = flip ? { start: startW, each: 'The cost of each ' + st.u + ' of ' + st.what,
        rev: 'The ' + st.us + ' of ' + st.what + ' one dollar buys', read: 'The ' + st.us + ' of ' + st.what + ' ' + cash(P1[0]) + ' buys', read2: 'The cost of ' + qty(P1[1], st.u, st.us) + ' of ' + st.what }
      : { start: startW, each: 'The cost of each ' + st.u + ' of ' + st.what,
        rev: 'The ' + st.us + ' of ' + st.what + ' one dollar buys', read: 'The cost of ' + qty(P1[0], st.u, st.us) + ' of ' + st.what, read2: 'The ' + st.us + ' of ' + st.what + ' ' + cash(P1[1]) + ' buys' };
    const likeKey = flip ? startW === sAmt : startW === sCost, ids = T.shuffle(['start', 'each', 'rev', likeKey ? 'read2' : 'read']);
    const fig = { kind: 'plane', w, lines: [{ m: k, b: ZERO }], points: [P1, P2], bare: true, xname: flip ? 'cost in dollars' : st.xname, yname: flip ? st.xname : 'cost in dollars', story: true };
    const stem = flip ? 'The graph shows the ' + st.mes + ', in ' + st.us + ', of ' + st.what + ' versus ' + st.pos + ' cost, in dollars.' : 'The graph shows the cost, in dollars, of ' + st.what + ' versus ' + st.pos + ' ' + st.mes + ', in ' + st.us + '.';
    return { type: 'parts', subjects: [st.subj], stem, fig, p: k, sto,
      parts: [numPart({ label: 'a', fam: 'constGraph', stem: 'What is the constant of proportionality?', prm, p: k, P1, P2, w, sto, ans: k, unitAfter: flip ? st.us + ' per dollar' : 'dollars per ' + st.u, key: keyOf('constGraph', prm) }),
        { label: 'b', kind: 'mc', fam: 'constMean', stem: 'What does the constant of proportionality tell you?', prm, p: k, P1, sto, ids, opts: ids.map(id => O[id]), correct: ids.indexOf(flip ? 'rev' : 'each'), key: keyOf('constMean', prm) }] };
  });
}
/* Q6 — "A table is shown. y is proportional to x. What is the constant of proportionality?" x −6, −2, 4, 10; y 9, 3, −6, −15:
   a negative constant (the benchmark's boundary, decision 5), no context, the x's on both sides of 0 */
const Q6K = lazy(() => { const out = [];
  /* the review's ruling 10: 41 constants; now to −8, and eighths and tenths too, 100 or more */
  for (const q of [1, 2, 3, 4, 5, 8, 10]) for (let r = 1; r <= 8 * q; r++) { if (gcdN(r, q) !== 1) continue; const k = Q(-r, q);
    if (qnum(k) < -8 || qeq(k, qneg(ONE)) || shownK(k) || 2 * q * r / q > 80) continue; out.push(k); }
  return out; });
/* the constant's denominator first, evenly, then the constant: the x's are multiples of it, so a denominator of 5 always gave −10,
   −5, 5 and 10 (the Unit 7 review's ruling 10: one set of x's in 57% of sets); now the x's run to 4 times the denominator, 12 at least */
const Q6Q = lazy(() => { const by = {}; Q6K().forEach(k => { const q = Number(k.d); (by[q] = by[q] || []).push(k); }); return by; });
function q6(seed) {
  return D('q6', seed, T => {
    const by = Q6Q(), qs6 = Object.keys(by), wq = qs6.map(q => Math.min(14, by[q].length));               /* a denominator with few constants, fewer sets */
    let r6 = T.r() * wq.reduce((a, v) => a + v, 0), qk = qs6[qs6.length - 1]; for (let i = 0; i < qs6.length; i++) { r6 -= wq[i]; if (r6 < 0) { qk = qs6[i]; break; } }
    /* the x's: multiples of the denominator, to 4 times it (12 at least), each y within 80 */
    const k = T.pick(by[qk]), q = Number(k.d), R6 = Math.min(Math.max(12, 4 * q), Math.floor(80 / Math.abs(qnum(k)))), xs = [];
    while (xs.length < 4) { const x = q * T.ri(-R6 / q | 0, R6 / q | 0); if (x !== 0 && xs.indexOf(x) < 0) xs.push(x); }
    xs.sort((a, b) => a - b);
    if (xs[0] > 0 || xs[3] < 0 || (xs.filter(x => x < 0).length === 1 && T.r() < 0.5)) return { bad: true };
    const ys = xs.map(x => mulx(k, Q(x)));
    if (ys.some(v => !isInt(v) || Math.abs(qnum(v)) > 80) || shownTable(xs.map((x, i) => [Q(x), ys[i]]))) return { bad: true };
    const prm = { k: qs(k), xs };
    return { type: 'solo', stem: 'A table is shown. y is proportional to x. What is the constant of proportionality?', fig: table([row('x', xs), row('y', ys)]),
      part: numPart({ fam: 'constNeg', prm, xs: xs.map(v => Q(v)), ys, k, ans: k, key: keyOf('constNeg', prm) }) };
  });
}

/* ---------- section 3: MA.7.AR.4.1, is it proportional? */
/* Q7 — "Select all the relationships that are proportional." Two tables (A, B), two graphs on one set of axes and scales (C,
   D), two descriptions that name their two quantities (E, F); two or three right, the stem never says how many. Wrong: a table
   that goes up by the same amount (a constant difference), or with one pair off; a straight line that misses the origin, or a
   curve through it; a description with a start added. Right: y ÷ x the same for every pair; a straight line through the origin;
   a constant rate with nothing added at the start. */
const DR7 = [
  { id: 'stickers', t: p => 'A shop sells stickers for ' + money2(p) + ' each (total cost and number of stickers).', p: [0.15, 0.95, 0.05], subj: 'stickers' },
  { id: 'bagels', t: p => 'A bakery sells bagels for ' + money2(p) + ' each (total cost and number of bagels).', p: [0.85, 2.45, 0.05], subj: 'bakery' },
  { id: 'stamps', t: p => 'A post office sells stamps for ' + money2(p) + ' each (total cost and number of stamps).', p: [0.45, 0.95, 0.05], subj: 'mail' },
  { id: 'markers', t: p => 'A store sells markers for ' + money2(p) + ' each (total cost and number of markers).', p: [0.65, 2.35, 0.05], subj: 'markers' },
  { id: 'wage', t: p => 'A lifeguard earns ' + cash(p) + ' per hour (total pay and number of hours).', p: [13.5, 22.5, 0.5], subj: 'lifeguard' },
  { id: 'gardener', t: p => 'A gardener earns ' + cash(p) + ' per hour (total pay and number of hours).', p: [14.5, 24.5, 0.5], subj: 'gardener' }];
const DF7 = [
  { id: 'locksmith', t: (f, r) => 'A locksmith charges ' + cash(f) + ' to come to the house plus ' + cash(r) + ' per hour (total cost and number of hours).', f: [30, 60, 5], r: [35, 75, 5], xn: 'hours', money: true, subj: 'locksmith' },
  { id: 'rink', t: (f, r) => 'A skating rink charges ' + cash(f) + ' for skates plus ' + cash(r) + ' per hour (total cost and number of hours).', f: [3, 8, 1], r: [4.5, 9.5, 0.5], xn: 'hours', money: true, subj: 'skating' },
  { id: 'carnival', t: (f, r) => 'A carnival charges ' + cash(f) + ' to get in plus ' + money2(r) + ' per ride (total cost and number of rides).', f: [5, 12, 1], r: [1.25, 2.75, 0.25], xn: 'rides', money: true, subj: 'carnival' },
  { id: 'delivery', t: (f, r) => 'A delivery service charges ' + cash(f) + ' to pick up a package plus ' + money2(r) + ' per mile (total cost and number of miles).', f: [6, 15, 1], r: [1.25, 3.75, 0.25], xn: 'miles', money: true, subj: 'delivery' },
  { id: 'tank', t: (f, r) => 'A fish tank has ' + numStr(f) + ' gallons of water in it, and a hose adds ' + numStr(r) + ' gallons per minute (gallons in the tank and number of minutes).', f: [8, 30, 1], r: [2, 9, 1], xn: 'minutes', money: false, subj: 'fish tank' },
  { id: 'plan', t: (f, r) => 'A phone plan costs ' + cash(f) + ' to sign up plus ' + cash(r) + ' per month (total cost and number of months).', f: [20, 50, 5], r: [15, 45, 5], xn: 'months', money: true, subj: 'phone plan' }];
/* the patterns: how many of the tables, the graphs and the descriptions are right — 3 in all (half the sets) or 2 */
const PAT7 = [[[1, 1, 1], 6], [[2, 0, 1], 1], [[2, 1, 0], 1], [[0, 2, 1], 1], [[1, 2, 0], 1], [[0, 1, 2], 1], [[1, 0, 2], 1],
  [[1, 1, 0], 2], [[1, 0, 1], 2], [[0, 1, 1], 2], [[2, 0, 0], 1], [[0, 2, 0], 1], [[0, 0, 2], 1]];
const wpick = (T, W) => { let r = T.r() * W.reduce((a, z) => a + z[1], 0); for (const [v, wt] of W) { r -= wt; if (r < 0) return v; } return W[W.length - 1][0]; };
/* the constants a table of Q7 may show: whole numbers past the lessons' (17, 23, …), halves and tenths, none a lesson's (ruling 43) */
const K7 = lazy(() => { const out = [];
  for (let v = 17; v <= 45; v++) out.push(Q(v));
  for (let v = 21; v <= 49; v += 2) out.push(Q(v, 2));
  for (let v = 11; v <= 99; v++) if (v % 10) out.push(Q(v, 10));
  return out.filter(k => !shownK(k)); });
/* the curves y = a·x² a wrong graph may be (the review's ruling 10: no curve in more than a tenth of sets), each with a marked point
   on a grid corner inside one of the windows */
const CURVE7 = [[1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 8], [1, 9], [2, 9], [3, 8], [1, 12], [1, 16], [4, 9], [3, 16], [3, 4], [2, 3], [1, 7], [4, 25], [1, 18], [2, 25], [5, 16], [5, 9]].map(([n, d]) => Q(n, d));
function tab7(T, ok, kind) {
  /* a table of four pairs: proportional (y = kx), or a constant difference (y = mx + b, b not 0, x up by 1 or 2), or one pair off */
  const step = T.pick([1, 2]), x0 = T.ri(1, 3), xs = [0, 1, 2, 3].map(i => x0 + i * step);
  /* every kind's constant from the same pool, so a decimal tells nothing (the Unit 7 review's ruling 25: the constant-difference
     tables were always whole numbers); no table shares two pairs past (0, 0) with a table the lessons show (ruling 11) */
  const k = T.pick(K7()), seen = ys => !shownTable(xs.map((x, i) => [Q(x), ys[i]]));
  if (ok || kind === 'off') { const ys = xs.map(x => mulx(k, Q(x)));
    if (ys.some(v => places(v) < 0 || places(v) > 1) || qnum(ys[3]) > 400 || !seen(ys)) return null;
    if (ok) return { kind: 'tR', ok: true, k, xs: xs.map(v => Q(v)), ys };
    const o = T.ri(1, 3), d = isInt(k) ? Q(T.pick([1, 2, 3, -1, -2])) : Q(T.pick([1, 2, 3, -1, -2]), 10); ys[o] = qadd(ys[o], d); if (qsign(ys[o]) <= 0 || !seen(ys)) return null;
    return { kind: 'tO', ok: false, k, o, xs: xs.map(v => Q(v)), ys }; }
  const m = k, b = Q(T.ri(1, 9)), ys = xs.map(x => qadd(mulx(m, Q(x)), b)); if (shownLine(m, b) || qnum(ys[3]) > 400 || !seen(ys)) return null;
  return { kind: 'tD', ok: false, m, b, xs: xs.map(v => Q(v)), ys };
}
/* a right graph's constants for each window, worked out once (ruling 47): n up and d across within it, in lowest terms, off the
   lessons, never 1 */
const Q7KS = new Map();
const q7ks = W => { const key = W.x1 + 'x' + W.y1; let ks = Q7KS.get(key); if (ks) return ks; ks = [];
  for (let n = 1; n <= W.y1; n++) for (let d = 1; d <= W.x1; d++) if (n !== d && gcdN(n, d) === 1 && !shownKnd(n, d)) ks.push(Q(n, d));
  Q7KS.set(key, ks); return ks; };
function q7(seed, used) {
  used = used || new Set();
  return D('q7', seed, T => {
    const pat = wpick(T, PAT7), W = T.pick([{ x1: 10, y1: 5 }, { x1: 8, y1: 8 }, { x1: 10, y1: 10 }, { x1: 10, y1: 8 }, { x1: 8, y1: 6 }, { x1: 9, y1: 9 }]);
    /* tables: the right ones first drawn, then wrong kinds; the order within each pair at random */
    const tk = pat[0] === 2 ? [true, true] : pat[0] === 1 ? [true, false] : [false, false], twr = T.shuffle(['diff', 'off']);
    const tabs = T.shuffle(tk.map((ok, i) => tab7(T, ok, ok ? null : (pat[0] === 0 ? twr[i] : twr[0]))));
    if (tabs.some(t => !t) || (tabs[0].ok && tabs[1].ok && qeq(tabs[0].k, tabs[1].k))) return { bad: true };
    /* graphs: on one window, numbered on every line up to 10 and every second line past it; a right graph a line through the origin
       with two marked points on grid corners; a wrong one a line from (0, b) with two marked points, or a curve through the origin */
    const gk = pat[1] === 2 ? [true, true] : pat[1] === 1 ? [true, false] : [false, false], gwr = pat[1] === 1 ? [T.r() < 0.85 ? 'line' : 'curve'] : T.shuffle(['line', 'curve']);
    /* the one wrong graph is a straight line that misses the origin in most sets (the paper's graph D; the Unit 7 review's
       ruling 25: a curve is told by its look, so the line is the one that needs the origin test) */
    /* every graph has one marked point on a grid corner, so the marks tell nothing: a right graph a line from the origin; a wrong one a
       line from (0, b), or a curve through the origin */
    const corner = (f, lo) => { const c = []; for (let x = lo || 1; x <= W.x1; x++) { const y = f(Q(x)); if (isInt(y) && qsign(y) > 0 && qnum(y) <= W.y1 && qnum(y) < W.y1) c.push([Q(x), y]); } return c; };
    const mkG = (ok, wk) => {
      if (ok) { const ks = q7ks(W); if (!ks.length) return null; const k = T.pick(ks), c = corner(x => qmul(k, x)); if (!c.length) return null;
        return { kind: 'gR', ok: true, g: 'line', m: k, b: ZERO, pts: [T.pick(c)] }; }
      if (wk === 'line') { const b = Q(T.ri(1, Math.floor(W.y1 / 2))), m = Q(T.ri(1, 4), T.pick([1, 2, 3])); if (shownLine(m, b)) return null;
        const c = corner(x => yAt({ m, b }, x)); if (!c.length) return null;
        return { kind: 'gN', ok: false, g: 'line', m, b, pts: [T.pick(c)] }; }
      const A = T.pick(CURVE7), c = corner(x => qmul(A, qmul(x, x)));
      if (!c.length || SH.curves.has(kstr(A))) return null;
      return { kind: 'gC', ok: false, g: 'curve', a: A, pts: [T.pick(c)] }; };
    const grs = T.shuffle(gk.map((ok, i) => mkG(ok, ok ? null : (pat[1] === 0 ? gwr[i] : gwr[0]))));
    if (grs.some(g => !g) || (grs[0].ok && grs[1].ok && qeq(grs[0].m, grs[1].m))) return { bad: true };
    /* descriptions */
    const dk = pat[2] === 2 ? [true, true] : pat[2] === 1 ? [true, false] : [false, false], descs = [];
    for (const ok of dk) {
      if (ok) { const D0 = T.pick(DR7.filter(z => !descs.some(d => d.id === z.id))), p = pickStep(T, D0.p[0], D0.p[1], D0.p[2]); if (shownK(p) || storyShown([p])) return { bad: true };
        descs.push({ kind: 'dR', ok: true, id: D0.id, subj: D0.subj, k: p, text: D0.t(p) }); }
      else { const D0 = T.pick(DF7.filter(z => !descs.some(d => d.id === z.id))), f = pickStep(T, D0.f[0], D0.f[1], D0.f[2]), r = pickStep(T, D0.r[0], D0.r[1], D0.r[2]);
        if (shownLine(r, f) || storyShown([f, r]) || qeq(f, r)) return { bad: true };
        descs.push({ kind: 'dF', ok: false, id: D0.id, subj: D0.subj, f, k: r, xn: D0.xn, money: D0.money, text: D0.t(f, r) }); } }
    const ds = T.shuffle(descs);
    if (ds.some(d => clash(d.subj, used))) return { bad: true };
    const options = tabs.concat(grs, ds), opts = ['Table A', 'Table B', 'Graph C', 'Graph D', ds[0].text, ds[1].text];
    const prm = { t: tabs.map(t => t.kind + ':' + t.xs.map(qs).join('/') + ':' + t.ys.map(qs).join('/')), g: grs.map(g => g.kind + ':' + (g.g === 'curve' ? qs(g.a) : qs(g.m) + ',' + qs(g.b)) + ':' + g.pts.map(P => qs(P[0]) + ',' + qs(P[1])).join('/')), d: ds.map(d => d.id + ':' + (d.f ? qs(d.f) + ',' : '') + qs(d.k)), w: [W.x1, W.y1] };
    return { type: 'multi', fam: 'selAll', subjects: ds.map(d => d.subj), prm, stem: 'Select all the relationships that are proportional.',
      fig: { kind: 'q7', tables: tabs, graphs: grs, w: { x0: 0, x1: W.x1, y0: 0, y1: W.y1, xs: 1, ys: 1 } }, options, opts,
      correct: options.map((o, i) => o.ok ? i : -1).filter(i => i >= 0), key: keyOf('selAll', prm) };
  });
}
/* Q8 — "The table shows the cost of different amounts of gas." One pair is off in about 55% of sets; in the rest (45%) the table is
   proportional (the review's ruling 51, 29 Nov 2026, in place of ruling 5's 28–40%: always answering No was right in 71%). On the
   all-multiple-choice paper "none" carries words of the other choices' length, so it is never the one shortest (ruling 30). (a) Is the cost proportional? — the same four reasons in
   every set, so their wording tells nothing: the same for every pair (the key when it is); not the same for every pair (the key
   when it is not); rising taken for proportional; "does not start at 0", the origin taken as missing. (b) What should that cost
   be? — a number, the cost of the pair that does not fit at the other pairs' constant, or "none". */
const STORY8 = [
  { id: 'muffins', what: 'different numbers of muffins', x: 'muffins', p: [1.15, 3.85], subj: 'bakery' },
  { id: 'postcards', what: 'different numbers of postcards', x: 'postcards', p: [0.35, 1.45], subj: 'postcards' },
  { id: 'cashews', what: 'different weights of cashews', x: 'pounds', p: [6.15, 11.85], subj: 'cashews' },
  { id: 'paint', what: 'different amounts of paint', x: 'gallons', p: [18.5, 42.5], subj: 'paint' },
  { id: 'mulch', what: 'different numbers of bags of mulch', x: 'bags', p: [2.85, 5.65], subj: 'mulch' },
  { id: 'cheese8', what: 'different weights of cheese', x: 'pounds', p: [4.15, 9.85], subj: 'cheese' },
  { id: 'pretzels', what: 'different numbers of bags of pretzels', x: 'bags', p: [1.35, 3.95], subj: 'pretzels' },
  { id: 'chain8', what: 'different lengths of chain', x: 'feet', p: [1.15, 4.85], subj: 'chain' }];
const Q8X = [[2, 5, 8, 10], [2, 3, 6, 9], [3, 4, 7, 10], [2, 4, 7, 9], [3, 5, 6, 10], [2, 3, 7, 8], [4, 5, 8, 12], [2, 6, 8, 11], [3, 6, 8, 12], [1, 4, 6, 9], [2, 5, 6, 9], [3, 4, 9, 11]];
function q8(seed, used) {
  used = used || new Set();
  return D('q8', seed, T => {
    const st = sticky(T, 'st', () => T.pick(STORY8)); if (clash(st.subj, used)) return unstick(T, 'st');
    const prop = sticky(T, 'prop8', () => T.r() < 0.45, 40);
    const p = pickStep(T, st.p[0], st.p[1], 0.05), xs = T.pick(Q8X), o = prop ? -1 : T.ri(0, 3), d = Q(T.pick([10, 20, 25, 30, 40, 50, -10, -20, -25, -30]), 100);
    if (shownK(p) || storyShown([p]) || printedK(used, p)) return { bad: true };
    const p2 = prop ? p : qadd(p, d), cs = xs.map((x, i) => mulx(i === o ? p2 : p, Q(x)));
    if (qsign(p2) <= 0 || cs.some(v => !cents(v)) || shownTable(xs.map((x, i) => [Q(x), cs[i]]))) return { bad: true };
    /* the changed cost stays between its neighbors, so the costs still go up as the table does (the review's ruling 43: 9 postcards
       cost more than 11) */
    if (cs.some((v, i) => i && !qlt(cs[i - 1], v))) return { bad: true };
    /* two pairs that agree, the walkthrough's and the two rows' option's: drawn at random among the rows that agree (the review's ruling
       50, 29 Nov 2026: the first two named a skipped row as the changed one), any two of four in a proportional table */
    const good = [0, 1, 2, 3].filter(i => i !== o), [g1, g2] = T.shuffle(good.slice()).slice(0, 2).sort((a, b) => a - b);
    const prm = { st: st.id, p: qs(p), xs, o, d: qs(prop ? ZERO : d), g: [g1, g2] };
    const X = st.x, dv2 = i => money2(cs[i]).replace('$', '') + ' ÷ ' + xs[i] + ' = ' + money2(p).replace('$', '');
    /* the same four in every set (the review's ruling 48, 29 Nov 2026, in place of ruling 32's parenthesis): Yes and No by cost ÷ …,
       the Yes with two rows tested, and No because the table does not start at 0 — so which options are shown tells nothing. The
       right answer for a reason that does not hold is wrong, as the paper's own D is: in a proportional table the two rows' Yes, and
       in one that is not, the No for want of a 0 row */
    const O = { yes: 'Yes. Cost ÷ ' + X + ' is the same for every pair.', no: 'No. Cost ÷ ' + X + ' is not the same for every pair.',
      rise: 'Yes, because the cost goes up as the ' + X + ' go up.', zero: 'No, because the table does not start at 0.',
      two: 'Yes, because ' + dv2(g1) + ' and ' + dv2(g2) + '.' };
    const ids = T.shuffle(['yes', 'no', 'two', 'zero']), sto = { id: st.id, x: X, what: st.what };
    return { type: 'parts', subjects: [st.subj], stem: 'The table shows the cost of ' + st.what + '.', fig: table([row(X, xs), Object.assign(row('cost ($)', cs), { fmt: 'money' })]), p, sto,
      parts: [{ label: 'a', kind: 'mc', fam: 'rowOffA', stem: 'Is the cost proportional to the number of ' + X + '?', prm, p, p2, xs: xs.map(v => Q(v)), cs, o, g1, g2, sto, ids, opts: ids.map(id => O[id]), prop, correct: ids.indexOf(prop ? 'yes' : 'no'), key: keyOf('rowOffA', prm) },
        numPart({ label: 'b', fam: 'rowOffB', stem: 'If the cost is not proportional, one cost would have to change. What should that cost be? If it is proportional, write “none”.', prm, p, p2, xs: xs.map(v => Q(v)), cs, o, sto, prop, none: prop, ans: prop ? null : mulx(p, Q(xs[o])), money: true, key: keyOf('rowOffB', prm) })] };
  });
}

/* ---------- section 4: MA.8.AR.3.1, linear and also proportional? */
/* Q9 — "The graph shows two relationships, A and B. Both relationships are linear. Which relationship is also proportional?" Two
   parallel lines on one grid, one through the origin and one crossing the y-axis above it, each with one marked point at the same
   x; which letter is proportional varies (the Review's question is lettered the other way round from the paper's). The paper's
   four options, shuffled. */
const Q9C = lazy(() => { const out = [];
  /* the lines rise j squares for every i squares across (on axes counting by xs and ys), so both marked points sit on grid corners;
     every constant a lesson shows is off the page (ruling 43), which leaves mostly fractions and decimals of a scale */
  /* the review's ruling 10: 92 constants and starts; the scales and the start widened for 100 or more */
  for (const xs of [1, 2, 5]) for (const ys of [1, 2, 3, 4, 5, 6, 8, 10, 20]) for (let i = 1; i <= 4; i++) for (let j = 1; j <= 7; j++) { if (gcdN(i, j) !== 1) continue;
    if (j * ys === i * xs || shownKnd(j * ys, i * xs)) continue; const k = qnd(j * ys, i * xs);
    for (let X = 4; X <= 8; X++) for (let bj = 1; bj <= 4; bj++) { const ny = Math.ceil(j * X / i + bj - 1e-9); if (ny > 12 || ny < 5) continue;
      for (let x0 = i; x0 < X; x0 += i) out.push({ k, bj, xs, ys, X, ny, x0: x0 * xs }); } }
  return out; });
const Q9G = lazy(() => byConst(Q9C(), c => c.k));
function q9(seed, used) {
  used = used || new Set();
  return D('q9', seed, T => {
    const c = T.pick(pickConst(T, Q9G())), { k, xs, ys, X, ny, x0 } = c, b = Q(c.bj * ys);
    if (shownLine(k, b) || shownPts([Q(x0), mulx(k, Q(x0))], [Q(x0), qadd(mulx(k, Q(x0)), b)])) return { bad: true };
    if (markedAt(used, k, [[Q(x0), mulx(k, Q(x0))]])) return { bad: true };          /* never Q5's line through its marked point (ruling 42) */
    const propA = sticky(T, 'pa9', () => T.r() < 0.5, 40), P = propA ? 'A' : 'B', N = propA ? 'B' : 'A';   /* drawn once a set: A or B evenly */
    const lines = [{ m: k, b: ZERO, lab: P, prop: true }, { m: k, b, lab: N }].sort((u, v) => u.lab < v.lab ? -1 : 1);
    const pts = [[Q(x0), mulx(k, Q(x0))], [Q(x0), qadd(mulx(k, Q(x0)), b)]];
    const O = { both: 'Both, because both are straight lines.', start: N + ' only, because its line starts on the y-axis at ' + numStr(b) + '.',
      origin: P + ' only, because its line passes through the origin.', wrong: N + ' only, because its line passes through the origin.', neither: 'Neither, because no point is marked at (0, 0).' };
    /* always the balanced four (the review's ruling 33): "A only" and "B only" with the same reason, so neither letter is the odd one
       out (ruling 7: the key's reason is also a wrong option's), "Both", "Neither" */
    const ids = T.shuffle(['both', 'wrong', 'origin', 'neither']), prm = { k: qs(k), b: qs(b), xs, ys, X, ny, x0, P, ids };
    return { type: 'mc', fam: 'linProp', prm, k, b, P, N, x0, stem: 'The graph shows two relationships, A and B. Both relationships are linear. Which relationship is also proportional?',
      fig: { kind: 'plane', w: { x0: 0, x1: X * xs, y0: 0, y1: ny * ys, xs, ys }, lines, points: pts, lettered: true }, ids, opts: ids.map(id => O[id]), correct: ids.indexOf('origin'), key: keyOf('linProp', prm) };
  });
}

/* ---------- section 5: MA.7.AR.4.4, equations of proportional relationships */
/* Q10 — "The table shows the cost c, in dollars, of n tickets. What equation gives c in terms of n?" Four pairs; the equation
   y = px in the story's letters (decision 10: letters that fit, never p, o, i or l) */
const STORY10 = [
  { id: 'smoothies', y: 'c', x: 'n', head: ['smoothies, n', 'cost, c ($)'], t: 'the cost c, in dollars, of n smoothies', money: true, k: [3.15, 7.85, 0.05], subj: 'smoothies' },
  { id: 'paint10', y: 'c', x: 'g', head: ['gallons, g', 'cost, c ($)'], t: 'the cost c, in dollars, of g gallons of paint', money: true, k: [18.5, 44.5, 0.5], subj: 'paint' },
  { id: 'books', y: 'w', x: 'n', head: ['boxes, n', 'pounds, w'], t: 'the weight w, in pounds, of n boxes of books', k: [12.5, 39.5, 0.5], subj: 'books' },
  { id: 'bus', y: 'd', x: 't', head: ['hours, t', 'miles, d'], t: 'the distance d, in miles, that a bus travels in t hours', k: [41.5, 63.5, 0.5], subj: 'bus' },
  { id: 'shower', y: 'w', x: 'm', head: ['minutes, m', 'liters, w'], t: 'the water w, in liters, that a shower uses in m minutes', k: [6.5, 12.5, 0.5], subj: 'shower' },
  { id: 'museum', y: 'c', x: 'n', head: ['students, n', 'cost, c ($)'], t: 'the cost c, in dollars, of museum tickets for n students', money: true, k: [4.25, 11.75, 0.25], subj: 'museum' },
  { id: 'bread', y: 'f', x: 'n', head: ['loaves, n', 'cups of flour, f'], t: 'the flour f, in cups, needed for n loaves of bread', k: [2.75, 5.25, 0.25], subj: 'bakery' }];
const Q10X = [[2, 3, 6, 8], [2, 4, 5, 9], [3, 4, 7, 10], [2, 5, 6, 8], [3, 5, 8, 9], [4, 6, 7, 10], [2, 3, 5, 9], [3, 6, 7, 11]];
function q10(seed, used) {
  used = used || new Set();
  return D('q10', seed, T => {
    const st = sticky(T, 'st', () => T.pick(STORY10)); if (clash(st.subj, used)) return unstick(T, 'st');
    const k = pickStep(T, st.k[0], st.k[1], st.k[2]), xs = T.pick(Q10X); if (isInt(k) || shownK(k) || storyShown([k]) || printedK(used, k)) return { bad: true };
    const ys = xs.map(x => mulx(k, Q(x)));
    if (ys.some(v => !cents(v)) || shownTable(xs.map((x, i) => [Q(x), ys[i]]))) return { bad: true };
    const prm = { st: st.id, k: qs(k), xs };
    return { type: 'solo', subjects: [st.subj], stem: 'The table shows ' + st.t + '. What equation gives ' + st.y + ' in terms of ' + st.x + '?',
      fig: table([row(st.head[0], xs), Object.assign(row(st.head[1], ys), { fmt: st.money ? 'money' : 'num' })]),
      part: eqPart({ fam: 'eqTab', prm, y: st.y, x: st.x, xs: xs.map(v => Q(v)), ys, k, ans: k, sto: { id: st.id, money: !!st.money }, key: keyOf('eqTab', prm) }) };
  });
}
/* Q11 — "A graph of a proportional relationship is shown. What is the equation of the relationship?" A line from the origin
   through two marked points on grid corners, as the paper marks (5, 2) and (10, 4) (the Unit 7 review's ruling 28: the page
   marked one in 98% of sets): the first the line's first grid corner past the origin, i squares across and j up; the second any
   later grid corner inside the window, 2 to 4 times the first (the review's ruling 36, 29 Nov 2026: 86 versions by the marked
   points; i and j now to 6, the windows to 12 squares); the constant a fraction or a decimal, both right */
const Q11C = lazy(() => { const out = [];
  for (const xs of [1, 2, 3, 4, 5, 10]) for (const ys of [1, 2, 3, 4, 5, 10]) for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) { if (gcdN(i, j) !== 1) continue;
    const x1 = i * xs, y1 = j * ys; if (x1 === y1 || shownKnd(y1, x1)) continue;
    /* its windows: X squares across and ny up, 5 to 12 each way, the second marked point inside and never a pair the lessons show */
    const ws = [];
    for (const m of [2, 3, 4]) { if (m * i > 12 || m * j > 12 || shownPtsN(x1, y1, m * x1, m * y1)) continue;
      for (let X = Math.max(5, m * i); X <= Math.min(12, m * i + 3); X++) for (let ny = Math.max(5, m * j); ny <= Math.min(12, m * j + 3); ny++) ws.push({ X, ny, m }); }
    if (ws.length) out.push({ k: qnd(y1, x1), xs, ys, x1, y1, i, j, ws }); }
  return out; });
const Q11G = lazy(() => byConst(Q11C(), c => c.k));
function q11(seed, used) {
  used = used || new Set();
  return D('q11', seed, T => {
    const c0 = T.pick(pickConst(T, Q11G())), c = Object.assign({}, c0, T.pick(c0.ws)), k = c.k;
    const P1 = [Q(c.x1), Q(c.y1)], P2 = [Q(c.m * c.x1), Q(c.m * c.y1)], w = { x0: 0, x1: c.X * c.xs, y0: 0, y1: c.ny * c.ys, xs: c.xs, ys: c.ys };
    /* never the constant another stem prints, nor a line and marked point another question draws (ruling 42) */
    if (printedK(used, k) || markedAt(used, k, [P1, P2])) return { bad: true };
    const prm = { k: qs(k), x1: c.x1, y1: c.y1, m: c.m, w: [w.x1, w.y1, c.xs, c.ys] };
    return { type: 'solo', stem: 'A graph of a proportional relationship is shown. What is the equation of the relationship?',
      fig: { kind: 'plane', w, lines: [{ m: k, b: ZERO }], points: [P1, P2] },
      part: eqPart({ fam: 'eqGraph', prm, y: 'y', x: 'x', P1, P2, k, ans: k, frac: places(k) < 0 || T.r() < 0.5, key: keyOf('eqGraph', prm) }) };
  });
}
/* Q12 — "Marcus is paid the same amount for each hour he works. He earns $240 for 12 hours." (a) Write an equation for his earnings
   e, in dollars, after h hours. (b) Solve your equation for h, the hours it takes him to earn e dollars (ruling 60: "isolate" and
   "solve for" are the unit's words). (b) starts from the student's own (a): a wrong (a) carries into (b), scored by ruling 19 */
const STORY12 = [
  { id: 'sitter', t: (nm, T, n) => nm[0] + ' is paid the same amount for each hour ' + nm[1] + ' babysits. ' + cap(nm[1]) + ' earns ' + cash(T) + ' for ' + n + ' hours.', y: 'e', xw: 'hour', x: 'h',
    a: nm => 'Write an equation for ' + nm[2] + ' earnings e, in dollars, after h hours.', b: nm => 'Solve your equation for h, the hours it takes ' + (nm[1] === 'she' ? 'her' : 'him') + ' to earn e dollars.', k: [11, 24.5, 0.5], money: true, subj: 'babysitting' },
  { id: 'mower', t: (nm, T, n) => nm[0] + ' is paid the same amount for each lawn ' + nm[1] + ' mows. ' + cap(nm[1]) + ' earns ' + cash(T) + ' for ' + n + ' lawns.', y: 'e', xw: 'lawn', x: 'n',
    a: nm => 'Write an equation for ' + nm[2] + ' earnings e, in dollars, for n lawns.', b: nm => 'Solve your equation for n, the lawns ' + nm[1] + ' mows to earn e dollars.', k: [15, 45, 1], money: true, subj: 'lawn' },
  { id: 'bottling', t: (nm, T, n) => 'A machine fills the same number of bottles every minute. It fills ' + withCommas(String(T.n)) + ' bottles in ' + n + ' minutes.', y: 'b', xw: 'minute', x: 'm',
    a: () => 'Write an equation for the number of bottles b it fills in m minutes.', b: () => 'Solve your equation for m, the minutes it takes to fill b bottles.', k: [15, 80, 1], subj: 'bottles' },
  { id: 'car', t: (nm, T, n) => 'A car travels at a constant speed. It goes ' + withCommas(String(T.n)) + ' miles in ' + n + ' hours.', y: 'd', xw: 'hour', x: 'h',
    a: () => 'Write an equation for the distance d, in miles, it travels in h hours.', b: () => 'Solve your equation for h, the hours it takes to travel d miles.', k: [35, 75, 1], subj: 'car' },
  { id: 'snow12', t: (nm, T, n) => 'Snow falls at a constant rate. In ' + n + ' hours, ' + numStr(T) + ' inches of snow fall.', y: 's', xw: 'hour', x: 'h',
    a: () => 'Write an equation for the snow s, in inches, that falls in h hours.', b: () => 'Solve your equation for h, the hours it takes for s inches to fall.', k: [0.2, 3.5, 0.05], subj: 'snow' },
  { id: 'ink', t: (nm, T, n) => 'A printer uses the same amount of ink for each poster. It uses ' + numStr(T) + ' milliliters of ink for ' + n + ' posters.', y: 'm', xw: 'poster', x: 'n',
    a: () => 'Write an equation for the ink m, in milliliters, it uses for n posters.', b: () => 'Solve your equation for n, the posters it prints with m milliliters of ink.', k: [1.5, 9.8, 0.1], subj: 'printer' }];
function q12(seed, used) {
  used = used || new Set();
  return D('q12', seed, T => {
    const st = sticky(T, 'st', () => T.pick(STORY12)), nm = T.pick(PEOPLE); if (clash(st.subj, used)) return unstick(T, 'st');
    const k = pickStep(T, st.k[0], st.k[1], st.k[2]), n = T.ri(3, 16), Tt = mulx(k, Q(n));
    if (qeq(k, ONE) || shownK(k) || shownK(qdiv(ONE, k)) || printedK(used, k, qdiv(ONE, k)) || storyShown([Tt, n]) || (st.money ? !cents(Tt) : places(Tt) < 0 || places(Tt) > 2)) return { bad: true };
    if (!st.money && !isInt(Tt) && (st.id === 'bottling' || st.id === 'car')) return { bad: true };
    if (qnum(Tt) > 1200 || qeq(Tt, Q(n))) return { bad: true };
    const prm = { st: st.id, k: qs(k), n, nm: /nm\[/.test(String(st.t)) ? nm[0] : '' };
    const sto = { id: st.id, y: st.y, x: st.x, xw: st.xw, money: !!st.money };
    return { type: 'parts', subjects: [st.subj], stem: st.t(nm, Tt, n), k, n, T: Tt, sto,
      parts: [eqPart({ label: 'a', fam: 'eqStory', stem: st.a(nm), prm, y: st.y, x: st.x, k, n, T: Tt, sto, ans: k, key: keyOf('eqStory', prm) }),
        eqPart({ label: 'b', fam: 'eqSolve', stem: st.b(nm), prm, y: st.x, x: st.y, k: qdiv(ONE, k), k0: k, n, T: Tt, sto, ans: qdiv(ONE, k), key: keyOf('eqSolve', prm) })] };
  });
}
/* Q13 — "The equation w = 8.3g gives the weight w, in pounds, of g gallons of water. Complete the table." Two y's from two x's, and
   the last x found from its y (solve for x); three boxes, one point for all three */
const STORY13 = [
  { id: 'inch', y: 'c', x: 'n', t: 'the length c, in centimeters, of n inches', head: ['inches, n', 'centimeters, c'], k: [2.54, 2.54, 1], subj: 'length' },
  { id: 'ounce', y: 'g', x: 'n', t: 'the mass g, in grams, of n ounces', head: ['ounces, n', 'grams, g'], k: [28.35, 28.35, 1], subj: 'mass' },
  { id: 'hike', y: 'd', x: 'h', t: 'the distance d, in miles, that a hiker walks in h hours', head: ['hours, h', 'miles, d'], k: [2.1, 3.9, 0.1], subj: 'hiker' },
  { id: 'paint13', y: 'a', x: 'g', t: 'the area a, in square feet, that g gallons of paint cover', head: ['gallons, g', 'square feet, a'], k: [312.5, 387.5, 12.5], subj: 'paint' },
  { id: 'rain13', y: 'r', x: 'h', t: 'the rain r, in millimeters, that falls in h hours', head: ['hours, h', 'millimeters, r'], k: [1.2, 6.8, 0.2], subj: 'rain' },
  { id: 'feed', y: 'c', x: 'd', t: 'the food c, in cups, that a dog eats in d days', head: ['days, d', 'cups, c'], k: [1.25, 3.75, 0.25], subj: 'dog' },
  { id: 'fuel', y: 'f', x: 'h', t: 'the fuel f, in gallons, that a generator burns in h hours', head: ['hours, h', 'gallons, f'], k: [0.35, 1.45, 0.05], subj: 'generator' }];
function q13(seed, used) {
  used = used || new Set();
  return D('q13', seed, T => {
    const st = sticky(T, 'st', () => T.pick(STORY13)); if (clash(st.subj, used)) return unstick(T, 'st');
    const k = pickStep(T, st.k[0], st.k[1], st.k[2]); if (isInt(k) || shownK(k) || storyShown([k])) return { bad: true };
    if (askedK(used, k)) return st.k[0] === st.k[1] ? unstick(T, 'st') : { bad: true };      /* the equation it prints never another's answer (ruling 42) */
    const x1 = T.ri(2, 6), x2 = x1 + T.ri(1, 5), x3 = x2 + T.ri(1, 8), y1 = mulx(k, Q(x1)), y2 = mulx(k, Q(x2)), y3 = mulx(k, Q(x3));
    if ([y1, y2, y3].some(v => places(v) < 0 || places(v) > 2) || shownTable([[Q(x1), y1], [Q(x2), y2], [Q(x3), y3]])) return { bad: true };
    const prm = { st: st.id, k: qs(k), x: [x1, x2, x3] };
    return { type: 'solo', subjects: [st.subj], stem: 'The equation ' + eqH(k, st.y, st.x) + ' gives ' + st.t + '. Complete the table.',
      fig: table([row(st.head[0], [x1, x2, null]), row(st.head[1], [null, null, y3])]),
      part: { kind: 'tab3', fam: 'tabEq', label: '', stem: '', prm, y: st.y, x: st.x, k, xs: [Q(x1), Q(x2), Q(x3)], ys: [y1, y2, y3], ans: [y1, y2, Q(x3)], sto: { id: st.id, head: st.head }, key: keyOf('tabEq', prm) } };
  });
}

/* ---------- section 6: MA.7.AR.4.5, comparing proportional relationships */
/* Q14 — "Two trains travel at constant speeds. The table shows Train A's distances. The graph shows Train B's." (a) each one's
   constant (two boxes, one point for both); (b) after t hours, how much farther the faster one has gone. Which one is faster
   varies; (b) follows from the student's own (a) (ruling 19) */
const PAIR14 = [
  { id: 'boats', things: 'speedboats', one: 'speedboat', A: 'Speedboat A', B: 'Speedboat B', yu: 'miles', xu: 'hours', x1: 'hour', rate: 'miles per hour', ru: 'mph', k: [52, 95, 1], subj: 'boat', dk: [4, 18, 1] },
  { id: 'planes', things: 'planes', one: 'plane', A: 'Plane A', B: 'Plane B', yu: 'miles', xu: 'hours', x1: 'hour', rate: 'miles per hour', ru: 'mph', k: [380, 620, 10], subj: 'plane', dk: [30, 100, 10] },
  { id: 'trucks', things: 'delivery trucks', one: 'truck', A: 'Truck A', B: 'Truck B', yu: 'miles', xu: 'hours', x1: 'hour', rate: 'miles per hour', ru: 'mph', k: [50, 80, 1], subj: 'truck', dk: [4, 15, 1] },
  { id: 'helicopters', things: 'helicopters', one: 'helicopter', A: 'Helicopter A', B: 'Helicopter B', yu: 'miles', xu: 'hours', x1: 'hour', rate: 'miles per hour', ru: 'mph', k: [100, 180, 1], subj: 'helicopter', dk: [8, 30, 1] },
  { id: 'jets', things: 'small jets', one: 'jet', A: 'Jet A', B: 'Jet B', yu: 'miles', xu: 'hours', x1: 'hour', rate: 'miles per hour', ru: 'mph', k: [280, 420, 5], subj: 'plane', dk: [20, 75, 5] },
  { id: 'racecars', things: 'race cars', one: 'race car', A: 'Car A', B: 'Car B', yu: 'miles', xu: 'hours', x1: 'hour', rate: 'miles per hour', ru: 'mph', k: [140, 210, 1], subj: 'car', dk: [10, 40, 1] }];
const Q14X = [[2, 3, 5], [2, 4, 5], [3, 4, 6], [2, 3, 6], [3, 5, 6], [2, 5, 7]];
/* B's graph: hours 0 to X, its marked points at 1, 2 and 3 hours on numbered grid lines, so B's constant is a whole number of
   squares of a readable scale. B's speed is drawn from the vehicle's own range, as A's is (the review's ruling 4, 29 Nov 2026: a
   plane's B was always 400), each speed its share; the grid near square (X hours across, ny squares up, ny − 3 ≤ X ≤ ny + 2), so the
   graph fills its plot; the round speeds a lesson shows are off the page (ruling 43) */
/* B's speeds: the vehicle's range less the smallest gap at each end (so A can be the faster or the slower one), on a scale a
   student reads (a whole number up to 25 miles a square, a multiple of 5 up to 250, of 25 above), 1 to 3 squares an hour */
/* each pair's B speeds and windows, worked out the first time a set draws the pair (ruling 53) */
const Q14BX = [], Q14DX = new Map(), Q14D = d => { let q = Q14DX.get(d); if (!q) { q = Q(d); Q14DX.set(d, q); } return q; };
const Q14Bof = si => Q14BX[si] || (Q14BX[si] = (st => { const out = [], lo = st.k[0] + st.dk[0], hi = st.k[1] - st.dk[0];
  for (let v = Math.ceil(lo); v <= hi; v++) { if ((v - st.k[0]) % st.k[2] || shownKnd(v, 1) || storyShownN(v)) continue; const kB = Q(v);
    for (let j = 1; j <= 3; j++) { if (v % j) continue; const sy = v / j, q = sy > 250 ? 25 : sy > 25 ? 5 : 1; if (sy % q) continue;
      /* the line crosses at least half the grid each way (the review's ruling 55, 29 Nov 2026: in 36% of sets it left by the top
         before half the width): it leaves by the right edge at half the height or more, or by the top with 1 to 3 columns to spare */
      for (let ny = 3 * j + 1; ny <= Math.min(12, 3 * j + 4); ny++) for (let X = 4; X <= 10; X++) {
        const xTop = ny / j; if (!(X <= xTop ? j * X >= ny / 2 : X - xTop >= 1 - 1e-9 && X - xTop <= 3 + 1e-9 && xTop >= X / 2)) continue;
        if (bareOK({ x0: 0, x1: X, y0: 0, y1: ny * sy, xs: 1, ys: sy }, { plot: 190 }, [[1, j], [2, 2 * j], [3, 3 * j]])) out.push({ kB, sy, X, ny, j }); } } }
  /* and for each B speed, A's gaps that keep A in the vehicle's range and off the page, the faster way and the slower: a draw takes
     B's speed evenly among those with a gap the way the set needs, then the gap evenly, so no retry leans the speeds or the faster
     one (ruling 4) */
  const G = byConst(out, c => c.kB); G.dks = { true: {}, false: {} };
  /* (the speeds and gaps are whole numbers: tested as numbers, each gap made once) */
  G.ks.forEach(z => { const v = qnum(G.by[z.key][0].kB); [true, false].forEach(fa => { const ok = [];
    for (let d = st.dk[0]; d <= st.dk[1] + 1e-9; d += st.dk[2]) { const kA = fa ? v + d : v - d;
      if (kA >= st.k[0] && kA <= st.k[1] && !shownKnd(kA, 1) && !storyShownN(kA)) ok.push(Q14D(d)); }
    G.dks[fa][z.key] = ok; }); });
  G.kf = { true: G.ks.filter(z => G.dks.true[z.key].length), false: G.ks.filter(z => G.dks.false[z.key].length) };
  return G; })(PAIR14[si]));
const Q14B = lazy(() => PAIR14.map((st, si) => Q14Bof(si)));                /* every pair's, for the tools */
function q14(seed, used) {
  used = used || new Set();
  return D('q14', seed, T => {
    const si = sticky(T, 'st', () => T.ri(0, PAIR14.length - 1)), st = PAIR14[si]; if (clash(st.subj, used) || !Q14Bof(si).ks.length) return unstick(T, 'st');
    /* which one is faster is drawn once for the set and kept through its retries, so A is the faster in about half of each
       vehicle's sets (ruling 4); B's speed drawn evenly from the vehicle's own */
    const G = Q14Bof(si), fastA = sticky(T, 'fa' + st.id, () => T.r() < 0.5, 40), z = T.pick(G.kf[fastA]); if (!z) return unstick(T, 'fa' + st.id);
    const c = T.pick(G.by[z.key]), { kB, sy, X, ny } = c;
    if (!bareOK({ x0: 0, x1: X, y0: 0, y1: ny * sy, xs: 1, ys: sy }, { plot: 190 }, [1, 2, 3].map(x => [x, qnum(kB) * x / sy]))) return { bad: true };
    const dk = T.pick(G.dks[fastA][z.key]), kA = fastA ? qadd(kB, dk) : qsub(kB, dk);
    if (printedK(used, kA, kB) || markedAt(used, kB, [1, 2, 3].map(x => [Q(x), mulx(kB, Q(x))]))) return { bad: true };
    const xs = T.pick(Q14X), ysA = xs.map(x => mulx(kA, Q(x))), t = T.pick([4, 6, 7, 8, 9, 10].filter(v => xs.indexOf(v) < 0 && v !== X));
    if (shownTable(xs.map((x, i) => [Q(x), ysA[i]])) || storyShown([kA]) || storyShown([kB])) return { bad: true };
    const gap = qabs(qsub(kA, kB)), ans = qmul(gap, Q(t));
    const P = [1, 2, 3].map(x => [Q(x), mulx(kB, Q(x))]), prm = { st: st.id, kA: qs(kA), kB: qs(kB), xs, t, X, sy, ny };
    const sto = { id: st.id, things: st.things, one: st.one, A: st.A, B: st.B, yu: st.yu, xu: st.xu, x1: st.x1, rate: st.rate, ru: st.ru };
    const fig = { kind: 'pair14', table: table([row(st.xu, xs), row(st.yu, ysA)]), plane: { kind: 'plane', w: { x0: 0, x1: X, y0: 0, y1: ny * sy, xs: 1, ys: sy }, lines: [{ m: kB, b: ZERO }], points: P, bare: true, xname: st.xu, yname: st.yu, story: true }, titles: [st.A, st.B] };
    return { type: 'parts', subjects: [st.subj], stem: 'Two ' + st.things + ' travel at constant speeds. The table shows ' + st.A + '’s distances. The graph shows ' + st.B + '’s.', fig, kA, kB, sto,
      parts: [{ label: 'a', kind: 'two', fam: 'twoK', stem: 'What is each ' + st.one + '’s constant of proportionality, in ' + st.rate + '?', prm, kA, kB, xs: xs.map(v => Q(v)), ysA, P, sto, ans: [kA, kB], key: keyOf('twoK', prm) },
        numPart({ label: 'b', fam: 'farther', stem: 'After ' + t + ' hours, how many more ' + st.yu + ' has the faster ' + st.one + ' traveled?', prm, kA, kB, t, fastA, sto, ans, unitAfter: st.yu, key: keyOf('farther', prm) })] };
  });
}
/* Q15 — "A pump fills a tank at a constant rate. The graph shows the liters of water it pumps versus the minutes it runs. At this
   rate, how many minutes will it take to pump 30 liters?" — past the edge of the grid: find the constant from two marked points,
   then solve the equation for the value the grid does not reach */
const STORY15 = [
  { id: 'tub', t: (Y) => 'A faucet fills a hot tub at a constant rate. The graph shows the gallons of water in the hot tub versus the minutes the faucet runs. At this rate, how many minutes will it take to put ' + Y + ' gallons in the hot tub?', xname: 'minutes', yname: 'gallons', xu: 'minutes', yu: 'gallons', k: [2, 12], tmax: 120, ymax: 500, subj: 'faucet' },
  { id: 'drone15', t: (Y) => 'A drone climbs at a constant rate. The graph shows its height, in feet, versus the time, in seconds. At this rate, how many seconds will it take to climb ' + Y + ' feet?', xname: 'time in seconds', yname: 'height in feet', xu: 'seconds', yu: 'feet', k: [2, 20], tmax: 120, ymax: 400, subj: 'drone' },
  { id: 'bamboo', t: (Y) => 'A bamboo shoot grows at a constant rate. The graph shows how much it grows, in centimeters, versus the time, in days. At this rate, how many days will it take to grow ' + Y + ' centimeters?', xname: 'time in days', yname: 'growth in centimeters', xu: 'days', yu: 'centimeters', k: [2, 40], tmax: 60, ymax: 1000, subj: 'plant' },
  { id: 'rain15', t: (Y) => 'Rain falls at a constant rate. The graph shows the rain, in millimeters, versus the time, in hours. At this rate, how many hours will it take for ' + Y + ' millimeters of rain to fall?', xname: 'time in hours', yname: 'rain in millimeters', xu: 'hours', yu: 'millimeters', k: [1, 12], tmax: 24, ymax: 300, subj: 'rain' },
  { id: 'belt15', t: (Y) => 'A conveyor belt moves boxes at a constant rate. The graph shows the boxes it moves versus the minutes it runs. At this rate, how many minutes will it take to move ' + Y + ' boxes?', xname: 'minutes', yname: 'boxes', xu: 'minutes', yu: 'boxes', k: [1, 30], tmax: 120, ymax: 1500, subj: 'conveyor' },
  { id: 'print15', t: (Y) => 'A printer prints pages at a constant rate. The graph shows the pages it prints versus the minutes it runs. At this rate, how many minutes will it take to print ' + Y + ' pages?', xname: 'minutes', yname: 'pages', xu: 'minutes', yu: 'pages', k: [3, 40], tmax: 60, ymax: 1500, subj: 'printer' }];
/* each story's own table, built the first time a set tells that story (ruling 53): every scale pair and marked point that fit, the
   constant, the time asked and the amount asked within what its thing can do (the review's ruling 46: a faucet fills a hot tub at 2
   to 12 gallons a minute, up to 500 gallons — a bathtub's 80 left too few graphs, ruling 56 — a drone climbs at most 400 feet,
   rain falls at most 12 millimeters an hour, up to 300 in a day) */
const Q15S = {};
function q15pool(st) {
  if (Q15S[st.id]) return Q15S[st.id];
  const out = [];
  /* the review's ruling 10 (29 Nov 2026): 16 constants, most of them thirds; the scales and the marked point widened for 40 or more */
  for (const xs of [1, 2, 3, 4, 5, 10]) for (const ys of [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]) for (let i = 1; i <= 5; i++) for (let j = 1; j <= 5; j++) {
    if (i === j && xs === ys || gcdN(i, j) !== 1) continue;
    const x1 = i * xs, y1 = j * ys, kf = y1 / x1; if (kf < st.k[0] - 1e-9 || kf > st.k[1] + 1e-9) continue;
    if (x1 === y1 || shownKnd(y1, x1)) continue; let k = null;
    for (const X of [2 * i, 3 * i, 4 * i, 5 * i, 6 * i]) { if (X < 6 || X > 12) continue; const nyTop = j * X / i;
      for (let ny = Math.ceil(nyTop - 1e-9); ny <= Math.ceil(nyTop - 1e-9) + 1; ny++) { if (ny > 15 || ny < 5) continue;
        if (!bareOK({ x0: 0, x1: X * xs, y0: 0, y1: ny * ys, xs, ys }, undefined, [[i, j], [2 * i, 2 * j]])) continue;
        /* the target: past the top of the grid, its x a whole number past the right edge (whole numbers: y1·xT ÷ x1) */
        for (let m = 2; m <= 12; m++) { const xT = X * xs + m * x1, yN = y1 * xT; if (yN % x1) continue; const yT = yN / x1; if (yT <= ny * ys || xT > st.tmax || yT > st.ymax) continue;
          if (!k) k = qnd(y1, x1); out.push({ k, xs, ys, x1, y1, X, ny, xT, yT }); } } } }
  return (Q15S[st.id] = byConst(out, c => c.k));
}
/* every story's candidates together (for the tools) */
const Q15C = lazy(() => [].concat(...STORY15.map(st => { const G = q15pool(st); return [].concat(...G.ks.map(z => G.by[z.key])); })));
function q15(seed, used) {
  used = used || new Set();
  return D('q15', seed, T => {
    const st = sticky(T, 'st', () => T.pick(STORY15)), nm = T.pick(PEOPLE); if (clash(st.subj, used)) return unstick(T, 'st');
    /* the constant kept (each its share): its windows tried until one passes every check, the clean rule's too (bare dots on numbered
       grid lines) */
    const G = q15pool(st); if (!G.ks.length) return unstick(T, 'st');
    /* the constant evenly, then its marked points evenly, then a window, then the amount asked evenly among that graph's (the review's
       ruling 56: the amount was drawn with its graph, so a graph with one amount came whole in up to 6% of sets) */
    const Ck = pickConst(T, G), byP = Ck._p || (Ck._p = byConst(Ck, c => Q(c.x1 * 1000 + c.y1)));
    for (let t = 0; t < 10; t++) { const P = T.pick(byP.ks), Cs = byP.by[P.key], gw = Cs._w || (Cs._w = byConst(Cs, c => Q(c.xs * 1e6 + c.ys * 1e4 + c.X * 100 + c.ny))), W = T.pick(gw.ks);
      const it = mk(T.pick(gw.by[W.key])); if (!it.bad && (!CLEAN || CLEAN(it))) return it; }
    return { bad: true };
    function mk(c) {
      const { k, xs, ys, x1, y1, X, ny } = c, xT = Q(c.xT), yT = Q(c.yT), P1 = [Q(x1), Q(y1)], P2 = [Q(2 * x1), Q(2 * y1)];
      if (shownPts(P1, P2) || storyShown([yT]) || printedK(used, k) || markedAt(used, k, [P1, P2])) return { bad: true };
      const w = { x0: 0, x1: X * xs, y0: 0, y1: ny * ys, xs, ys }, prm = { st: st.id, k: qs(k), w: [w.x1, w.y1, xs, ys], x1, y1, yT: qs(yT) };
      return { type: 'solo', subjects: [st.subj], stem: st.t(withCommas(kstr(yT)), nm), fig: { kind: 'plane', w, lines: [{ m: k, b: ZERO }], points: [P1, P2], bare: true, xname: st.xname, yname: st.yname, story: true },
        part: numPart({ fam: 'pastGrid', prm, k, P1, P2, w, yT, xT, sto: { id: st.id, xu: st.xu, yu: st.yu }, ans: xT, unitAfter: st.xu, key: keyOf('pastGrid', prm) }) }; }
  });
}

/* the review's ruling 33 (28 Nov 2026): no two questions of a set share a subject (a faucet, snow, a drone), compared by subject */
const clash = (subj, used) => [].concat(subj).some(v => used.has(v));
/* the review's ruling 42 (29 Nov 2026): no constant a stem prints (Q2's and Q13's equations) is the answer another question of the
   set asks for, and no two questions draw the same line through the same marked point (Q11 and Q15 drew y = (2/3)x through (3, 2)
   and (6, 4) both): each question's asked constants, printed constants and marked points kept in the set's `used` */
const askedK = (used, k) => used.has('ak:' + rawK(k));
const printedK = (used, ...ks) => ks.some(k => used.has('pk:' + rawK(k)));
const markKey = (m, P) => 'mp:' + rawK(m) + '@' + rawK(P[0]) + ',' + rawK(P[1]);
const markedAt = (used, m, pts) => pts.some(P => used.has(markKey(m, P)));
function generate(seed) {
  if (!CLEAN) throw new Error('coach.js must be loaded before generating');
  const used = new Set(), take = it => { (it.subjects || []).forEach(v => used.add(v)); return it; };
  const priced = it => { if (it && it.p) used.add('price:' + kstr(it.p)); return it; };   /* Q1's price, which Q5 never asks again (the review's ruling 10) */
  /* ruling 42: what each question asks for, what its stem prints, and the points it marks on a line */
  const asks = (...ks) => ks.forEach(k => { if (k) used.add('ak:' + rawK(k)); });
  const prints = k => used.add('pk:' + rawK(k));
  const marks = it => { const f = it.fig.kind === 'pair14' ? it.fig.plane : it.fig;
    (f.points || []).forEach(P => (f.lines || []).forEach(l => { if (l.b && l.b.n === 0n && qeq(yAt(l, P[0]), P[1])) used.add(markKey(l.m, P)); })); };
  /* every typed answer a question asks for (the review's ruling 54: Q13's table cells and Q8(b)'s cost too), as R4 reads them: each
     part's answer, each of its cells, an equation's constant; a question whose answer is a constant printed before is drawn again,
     from its own next seeds */
  const answersOf = it => [].concat(...partsOf(it).map(p => [].concat(p.ans && p.ans.n !== undefined ? [p.ans] : [], Array.isArray(p.ans) ? p.ans.filter(v => v && v.n !== undefined && v.n !== 0n) : [],
    /^eq/.test(p.fam || '') && p.k ? [p.k] : [])));
  const fresh = (f, then) => { let it = f(seed, used);
    for (let t = 1; t < 40 && answersOf(it).some(k => printedK(used, k)); t++) it = f(seed + 1000003 * t, used);
    asks(...answersOf(it)); if (then) then(it); return it; };
  const Q1 = priced(take(fresh(q1))); asks(Q1.p);
  const Q2 = take(q2(seed, used)); prints(Q2.k);
  const Q3 = take(fresh(q3)), Q4 = take(fresh(q4)); asks(Q4.part.k);
  const Q5 = take(fresh(q5)); asks(Q5.p, Q5.sto.price); marks(Q5);
  const Q6 = fresh(q6), Q7 = take(fresh(q7)), Q8 = take(fresh(q8)); asks(Q8.p);
  const Q9 = fresh(q9); marks(Q9);
  const Q10 = take(fresh(q10)); asks(Q10.part.k);
  const Q11 = fresh(q11); asks(Q11.part.k); marks(Q11);
  const Q12 = take(fresh(q12)); asks(Q12.k, qdiv(ONE, Q12.k));
  const Q13 = take(fresh(q13)); prints(Q13.part.k);
  const Q14 = take(fresh(q14)); asks(Q14.kA, Q14.kB); marks(Q14);
  const Q15 = take(fresh(q15));
  return { seed, sections: [
    SECT(TITLES[0], [Q1, Q2, Q3]),
    SECT(TITLES[1], [Q4, Q5, Q6]),
    SECT(TITLES[2], [Q7, Q8]),
    SECT(TITLES[3], [Q9]),
    SECT(TITLES[4], [Q10, Q11, Q12, Q13]),
    SECT(TITLES[5], [Q14, Q15])] };
}
function partsOf(it) { return it.type === 'parts' ? it.parts : it.type === 'solo' ? [it.part] : [it]; }

const api = { UNIT_ID, TITLES, PEOPLE, LET, GLOSS_EX, GL, GOODS1, STORY2, STORY3, STORY4, STORY5, DR7, DF7, STORY8, STORY10, STORY12, STORY13, PAIR14, STORY15,
  Q1C, Q1TREE, q1grid, stepsOf, Q2C, Q3C, Q5C, Q6K, Q9C, Q11C, Q14B, Q15C, q3pool, q15pool, lazy,
  Q, qadd, qsub, qmul, qdiv, qneg, qabs, qeq, qlt, qnum, qsign, isInt, places, decPlain, qdec, qv, kstr, fstr, numStr, N, fracS, money, money2, cash, d2, m2, cents, withCommas, cw,
  esc, fr, nHtml, fHtml, M, vi, speakH, pairH, pairT, L_, yAt, onLine, lineThrough, coefH, coefT, rhsH, rhsT, lineH, lineT, lineType, eqH, eqT, fracK, gridPts, mulx, plural, qty, cap,
  tidy, parseNum, parseExpr, readAns, readNum, readExpr, readLine, setClean, generate, partsOf, lineKey, ptsKey, tabKey, shownLine, shownK, shownPts, shownTable, shownDrawn, storyShown, ZERO, ONE, gcdN };
if (node) module.exports = api; else root.Practice = api;
})(this);
