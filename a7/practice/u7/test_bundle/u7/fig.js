/* A7 Unit 7 practice: the figures — the paper's kinds (a7/build/u7/unit.py, figs7.py), drawn for a screen: a two-row table (the
   story's names; a money row with two decimals; a blank cell a box to fill), a first-quadrant plane whose axes each count by their
   own step (1, 2, 5, 10, … or 0.25, 0.5, 3, 75 — "read the scales first") with lines through the origin drawn from their own k and
   clipped to the window, lettered lines (A to D, each letter where its line leaves the grid), marked points (bare dots, read off
   the grid, or dots with their coordinates); four small graphs A to D on the same axes (Q2); Q7's two tables and two small graphs;
   Q14's table beside its graph. Every line is drawn from its equation, so where the key says it passes is where the drawing
   passes. The <svg> carries its window and scale (data-win, data-px), and every line, point, letter and number its own data, so the
   checks read every figure back onto the question's numbers. Lexend has no italics: words are upright.
   The help's pictures (helpPlane, tabPic) are drawn as the kit's explain.js draws, on a 280-unit canvas, with the three signal
   colors and their own line styles, readable at 390 px in light and dark. */
(function (root) {
'use strict';
const E = (typeof module !== 'undefined' && module.exports) ? require('./engine.js') : root.Practice;
const { Q, qnum, qv, qeq, qsign, qadd, qsub, qmul, qdiv, nHtml, esc } = E;
const f1 = v => (Math.round(v * 10) / 10).toString();
const mn = s => String(s).replace(/^-/, '−');
/* an axis number as printed: the minus sign and the thousands comma (the review's rulings 10 and 51); 0.25, 1.5 as they are */
const NUMT = new Map();
const numT = v => { let r = NUMT.get(+v); if (r === undefined) { const t = String(+(+v).toFixed(4)); r = mn(t[0] === '-' ? '-' + E.withCommas(t.slice(1)) : E.withCommas(t)); NUMT.set(+v, r); } return r; };
const cellT = (v, fmt) => v == null ? '' : fmt === 'money' ? E.d2(qv(v)) : E.numStr(qv(v));   /* 10.00 in a money row */

/* where y = mx + b enters and leaves the window, left to right, exactly; null if it misses */
function clip(l, w) {
  const m = qv(l.m), b = qv(l.b), X0 = qv(w.x0), X1 = qv(w.x1), Y0 = qv(w.y0), Y1 = qv(w.y1), pts = [];
  const inY = y => !E.qlt(y, Y0) && !E.qlt(Y1, y), inX = x => !E.qlt(x, X0) && !E.qlt(X1, x);
  [X0, X1].forEach(x => { const y = qadd(qmul(m, x), b); if (inY(y)) pts.push([x, y]); });
  if (m.n !== 0n) [Y0, Y1].forEach(y => { const x = qdiv(qsub(y, b), m); if (inX(x)) pts.push([x, y]); });
  const u = []; pts.forEach(p => { if (!u.some(q => qeq(q[0], p[0]) && qeq(q[1], p[1]))) u.push(p); });
  u.sort((p, q) => E.qlt(p[0], q[0]) ? -1 : 1);
  return u.length >= 2 ? [u[0], u[u.length - 1]] : null;
}
/* a drawn line in words (the Unit 7 review's ruling 15, 29 Nov 2026: a screen reader got only "drawn" for some lines, and Q2's words
   said "(10, 80/27)"): every line the same way — through (0, 0) when it passes there (else where it starts on the grid's edge), and
   where it leaves the grid; a point exact when it sits on numbered lines, else the coordinate that is not the edge to a tenth with
   "about" — never a fraction with a slash */
function lineDesc(l, w, every) {
  const c = clip(l, w); if (!c) return 'is off the grid';
  const ex = qmul(qv(w.xs || 1), Q(every[0])), ey = qmul(qv(w.ys || 1), Q(every[1]));
  const onX = v => E.isInt(qdiv(qsub(v, qv(w.x0)), ex)), onY = v => E.isInt(qdiv(qsub(v, qv(w.y0)), ey)), ab = v => 'about ' + numT(Math.round(qnum(v) * 10) / 10);
  const exact = P => onX(P[0]) && onY(P[1]), pt = P => '(' + numT(qnum(P[0])) + ', ' + numT(qnum(P[1])) + ')';
  const edge = (P, end) => qeq(P[1], qv(w.y1)) ? 'through the top, at x = ' + ab(P[0]) : qeq(P[0], qv(w.x1)) ? 'through the right edge, at y = ' + ab(P[1])
    : qeq(P[0], qv(w.x0)) ? (end ? 'through the y-axis' : 'on the y-axis') + ', at y = ' + ab(P[1]) : (end ? 'through the x-axis' : 'on the x-axis') + ', at x = ' + ab(P[0]);
  const [P0, P1] = c, o0 = qeq(P0[0], Q(0)) && qeq(P0[1], Q(0));
  return (o0 ? 'passes through (0, 0)' : exact(P0) ? 'passes through ' + pt(P0) : 'starts ' + edge(P0, false)) + ' and leaves the grid ' + (exact(P1) ? 'at ' + pt(P1) : edge(P1, true));
}
/* text boxes, to keep a name off the lines, the axes, the numbers and the other names */
const tbw = (s, fs) => String(s).length * fs * 0.6 + 4;
const meets = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
function segHitsBox(x1, y1, x2, y2, bx) {
  /* exactly (Liang–Barsky): does the segment cross the box, grown by 1 unit? */
  const X0 = bx[0] - 1, Y0 = bx[1] - 1, X1 = bx[0] + bx[2] + 1, Y1 = bx[1] + bx[3] + 1, dx = x2 - x1, dy = y2 - y1;
  let t0 = 0, t1 = 1;
  for (const [pp, q] of [[-dx, x1 - X0], [dx, X1 - x1], [-dy, y1 - Y0], [dy, Y1 - y1]]) {
    if (pp === 0) { if (q < 0) return false; continue; }
    const r = q / pp; if (pp < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } }
  return t0 <= t1;
}
/* how an axis is numbered, in words (the review's ruling 29: where a square and the numbers differ, say both) */
const countWords = (axis, st, every) => every === 1 ? 'the ' + axis + '-axis counting by ' + numT(st)
  : 'each square on the ' + axis + '-axis ' + numT(st) + ', its numbers on every ' + (every === 2 ? 'second' : every === 5 ? 'fifth' : every + 'th') + ' line counting by ' + numT(st * every);

/* ------------------------------------------------------------------ a coordinate plane
   f: {w: {x0, x1, y0, y1, xs, ys}, lines: [{m, b, lab?}], lettered, points: [[x, y]], bare (dots only), xname, yname, story} */
/* which grid lines carry a number: every one when the widest number fits a square with room to spare, else every second or fifth
   (the review's ruling 49: never closer than 4 units) — the plane's own rule, for the clean rule's test of bare dots too */
function planeSteps(f, o) {
  o = o || {};
  const w = f.w, xs = w.xs || 1, ys = w.ys || 1, nx = Math.round((w.x1 - w.x0) / xs), ny = Math.round((w.y1 - w.y0) / ys), story = !!f.story;
  const PLOT = o.plot || (story ? 225 : 255), k = Math.min(PLOT / nx, PLOT / ny), FS = o.fs || 15;
  const xt = i => numT(w.x0 + i * xs); let xwid = 0; for (let i = 0; i <= nx; i++) xwid = Math.max(xwid, tbw(xt(i), FS));
  return { k, nx, ny, sx: [1, 2, 5].find(s => s * k >= xwid + 4) || 10, sy: [1, 2, 5].find(s => s * k >= FS + 4) || 10 };
}
function plane(f, o) {
  o = o || {};
  const w = f.w, xs = w.xs || 1, ys = w.ys || 1, nx = Math.round((w.x1 - w.x0) / xs), ny = Math.round((w.y1 - w.y0) / ys), story = !!f.story;
  const PLOT = o.plot || (story ? 225 : 255), k = Math.min(PLOT / nx, PLOT / ny), PX = x => (x - w.x0) / xs * k, PY = y => (w.y1 - y) / ys * k;
  const el = [], d = [], boxes = [], FS = o.fs || 15;
  for (let i = 0; i <= nx; i++) d.push('M' + f1(i * k) + ' 0V' + f1(ny * k));
  for (let j = 0; j <= ny; j++) d.push('M0 ' + f1(j * k) + 'H' + f1(nx * k));
  el.push('<path class="gridln" d="' + d.join('') + '"/>');
  el.push('<line class="axis" x1="0" y1="' + f1(ny * k) + '" x2="' + f1(nx * k) + '" y2="' + f1(ny * k) + '"/><line class="axis" x1="0" y1="0" x2="0" y2="' + f1(ny * k) + '"/>');
  /* the axes' numbers: every grid line when the widest fits a square with room to spare, else every second (or fifth) — never
     closer than 4 units (the review's ruling 49) */
  const xt = i => numT(w.x0 + i * xs), { sx, sy } = planeSteps(f, o), ticks = [];
  for (let i = 0; i <= nx; i += sx) { const t = xt(i), x = w.x0 + i * xs;
    el.push('<text class="tick" x="' + f1(i * k) + '" y="' + f1(ny * k + 17) + '">' + t + '</text>'); ticks.push(['x', x]); boxes.push([i * k - tbw(t, FS) / 2, ny * k + 8, tbw(t, FS), FS + 2]); }
  /* the corner has one 0, the x-axis's */
  for (let j = sy; j <= ny; j += sy) { const y = w.y0 + j * ys, t = numT(y), tw = tbw(t, FS);
    el.push('<text class="tick yt" x="-5" y="' + f1(PY(y)) + '">' + t + '</text>'); ticks.push(['y', y]); boxes.push([-5 - tw, PY(y) - FS / 2 - 1, tw, FS + 2]); }
  /* the lines, clipped to the window */
  const segs = [], ends = [];
  (f.lines || []).forEach((l, i) => { const c = clip(l, w); if (!c) return; const a = c[0].map(qnum), b = c[1].map(qnum);
    segs.push([PX(a[0]), PY(a[1]), PX(b[0]), PY(b[1])]); ends.push({ l, a: [PX(a[0]), PY(a[1])], b: [PX(b[0]), PY(b[1])] });
    el.push('<line class="ln1' + (f.lettered && i % 2 ? ' ln1b' : '') + '" data-line="' + (l.lab || i) + '" data-m="' + E.kstr(qv(l.m)) + '" data-b="' + E.kstr(qv(l.b)) + '" x1="' + f1(PX(a[0])) + '" y1="' + f1(PY(a[1])) + '" x2="' + f1(PX(b[0])) + '" y2="' + f1(PY(b[1])) + '"/>'); });
  /* the marked points: a dot, and its coordinates where they sit on nothing else (the review's ruling 48: on its own side) */
  const LF = 17, PXY = (f.points || []).map(P => [PX(qnum(P[0])), PY(qnum(P[1]))]);
  PXY.forEach(z => boxes.push([z[0] - 5, z[1] - 5, 10, 10]));
  const boxD = (bx, z) => Math.hypot(Math.max(bx[0] - z[0], 0, z[0] - bx[0] - bx[2]), Math.max(bx[1] - z[1], 0, z[1] - bx[1] - bx[3]));
  const place = (x, y, tw, th, near, wide) => {
    const ring = [[8, -th - 2], [-8 - tw, -th - 2], [8, 6], [-8 - tw, 6], [10, -th / 2], [-10 - tw, -th / 2], [-tw / 2, -th - 8], [-tw / 2, 10],
      [14, -th - 14], [-14 - tw, -th - 14], [14, 16], [-14 - tw, 16], [-tw / 2, -th - 20], [-tw / 2, 22], [22, -th / 2], [-22 - tw, -th / 2]].map((z, i) => ({ o: z, c: i })), grid = [];
    for (let dy = -90; dy <= 70; dy += 4) for (let dx = -tw - 90; dx <= 90; dx += 4) grid.push({ o: [dx, dy], c: 100 + Math.hypot(dx + tw / 2, dy + th / 2) });
    let best = null, least = null, bestC = Infinity;
    for (const z of ring.concat([null], grid)) { if (!z) { if (bestC < 1e4) break; continue; } const bx = [x + z.o[0], y + z.o[1], tw, th];
      if (bx[0] < 2 || bx[0] + bx[2] > nx * k + (wide || 40) || bx[1] < -th - 4 || bx[1] + bx[3] > ny * k - 2) continue;
      if (segs.some(s0 => segHitsBox(s0[0], s0[1], s0[2], s0[3], bx))) continue;
      const hits = boxes.filter(q => meets(q, bx)).length;
      if (hits) { if (z.c < 100 && (!least || hits < least[1])) least = [bx, hits]; continue; }
      /* a spot past the plot's right edge widens the figure, and a phone draws all of it smaller (part Z at 360 px: Q11's numbers at
         11.4 px when "(100, 24)" sat right of the grid): it costs its overhang, three to a unit */
      const own = !near || boxD(bx, near) - boxD(bx, [x, y]) >= 10, cost = (own ? 0 : 1e5) + z.c + 3 * Math.max(0, bx[0] + bx[2] - nx * k);
      if (cost < bestC) { bestC = cost; best = bx; } }
    return best || (least ? least[0] : [x + 8, y - th - 2, tw, th]); };
  /* a lettered line's letter where the line leaves the grid, just past its end (as the paper prints it), else along the line */
  if (f.lettered) ends.forEach(e => { const t = e.l.lab, tw = tbw(t, LF) + 2, th = LF + 4, [bx0, by0] = e.b, atTop = Math.abs(by0) < 0.5;
    const cands = atTop ? [[bx0 - tw / 2, -th - 3], [bx0 + 3, -th - 3], [bx0 - tw - 3, -th - 3], [bx0 + 4, -th + 4], [bx0 - tw - 4, -th + 4]] : [[bx0 + 5, by0 - th / 2], [bx0 + 5, by0 - th - 2], [bx0 + 5, by0 + 2], [bx0 + 5, by0 - th - 10], [bx0 + 5, by0 + 10]];
    const L = Math.hypot(e.b[0] - e.a[0], e.b[1] - e.a[1]);
    [0.88, 0.76, 0.64].forEach(s => { const px = e.a[0] + (e.b[0] - e.a[0]) * s, py = e.a[1] + (e.b[1] - e.a[1]) * s, nxv = -(e.b[1] - e.a[1]) / L, nyv = (e.b[0] - e.a[0]) / L;
      [1, -1].forEach(sg => cands.push([px + sg * nxv * 14 - tw / 2, py + sg * nyv * 14 - th / 2])); });
    let bx = null;
    for (const c of cands) { const b = [c[0], c[1], tw, th]; if (b[0] < 1 || b[1] + b[3] > ny * k - 1 || b[1] < -th - 6 || b[0] + b[2] > nx * k + 34) continue;
      if (boxes.some(q => meets(q, b)) || segs.some(s0 => segHitsBox(s0[0], s0[1], s0[2], s0[3], b))) continue; bx = b; break; }
    if (!bx) bx = [cands[0][0], cands[0][1], tw, th];
    boxes.push(bx);
    el.push('<rect class="lbg" x="' + f1(bx[0]) + '" y="' + f1(bx[1]) + '" width="' + f1(bx[2]) + '" height="' + f1(bx[3]) + '" rx="3"/>');
    el.push('<text class="llab" data-for="' + esc(t) + '" x="' + f1(bx[0] + bx[2] / 2) + '" y="' + f1(bx[1] + bx[3] / 2) + '">' + esc(t) + '</text>'); });
  (f.points || []).forEach((P, ip) => { const x = PXY[ip][0], y = PXY[ip][1];
    el.push('<circle class="fdot" data-x="' + E.kstr(P[0]) + '" data-y="' + E.kstr(P[1]) + '" cx="' + f1(x) + '" cy="' + f1(y) + '" r="4.5"/>');
    if (f.bare) return;
    const near = PXY.filter((z, j) => j !== ip).sort((u, v) => Math.hypot(u[0] - x, u[1] - y) - Math.hypot(v[0] - x, v[1] - y))[0];
    /* the box its text's own width (Lexend's advances) and the text centered on it (the Unit 7 review's ruling 30) */
    const t = '(' + numT(qnum(P[0])) + ', ' + numT(qnum(P[1])) + ')', tw = Math.ceil(twL(t, LF, true)) + 8, best = place(x, y, tw, LF + 2, near, Math.max(40, tw + 14));
    boxes.push(best);
    el.push('<rect class="lbg" x="' + f1(best[0]) + '" y="' + f1(best[1]) + '" width="' + f1(best[2]) + '" height="' + f1(best[3]) + '" rx="3"/>');
    el.push('<text class="plab" data-for="' + E.kstr(P[0]) + ',' + E.kstr(P[1]) + '" x="' + f1(best[0] + best[2] / 2) + '" y="' + f1(best[1] + best[3] / 2) + '">' + t + '</text>'); });
  /* the axes' names: x and y at the axes' ends; a story's names under the plane and over its top-left corner, as the paper sets them */
  let top = Math.min(-12, ...boxes.map(b => b[1] - 2)), bottom = ny * k + 27, left = Math.min(-8 - tbw(numT(w.y1), FS), ...boxes.map(b => b[0] - 2)), right = Math.max(nx * k + 8, ...boxes.map(b => b[0] + b[2] + 2));
  if (story) {
    el.push('<text class="axn" x="' + f1(nx * k / 2) + '" y="' + f1(ny * k + 40) + '">' + esc(f.xname) + '</text>'); bottom = ny * k + 52;
    left = Math.min(left, nx * k / 2 - tbw(f.xname, 17) / 2 - 2);
    const yTop = Math.min(-18, top - 12);
    el.push('<text class="axn axs" x="' + f1(left) + '" y="' + f1(yTop) + '" text-anchor="start">' + esc(f.yname) + '</text>'); top = yTop - 14;
    right = Math.max(right, left + tbw(f.yname, 17), nx * k / 2 + tbw(f.xname, 17) / 2 + 2);
  } else {
    el.push('<text class="axn" x="' + f1(nx * k + 12) + '" y="' + f1(ny * k) + '">x</text>'); right = Math.max(right, nx * k + 22);
    el.push('<text class="axn" x="0" y="' + f1(Math.min(-12, top - 10)) + '">y</text>'); top = Math.min(-24, top - 22);
  }
  const vb = [left - 2, top, right - left + 4, bottom - top];
  /* the sentence a screen reader says: the window, how each axis counts, the lines and the points, as a sighted student reads them */
  const gp = l => { const out = []; for (let i = 0; i <= nx && out.length < 2; i++) { const x = qv(w.x0 + i * xs), y = E.yAt({ m: qv(l.m), b: qv(l.b) }, x);
    if (E.isInt(qdiv(qsub(y, qv(w.y0)), qv(ys))) && !E.qlt(y, qv(w.y0)) && !E.qlt(qv(w.y1), y)) out.push(E.pairT(x, y)); } return out; };
  const lineSay = (l, i) => (f.lettered ? 'Line ' + l.lab : 'A line') + ' ' + lineDesc(l, w, [sx, sy]);
  const alt = 'A coordinate plane from ' + numT(w.x0) + ' to ' + numT(w.x1) + ' across and ' + numT(w.y0) + ' to ' + numT(w.y1) + ' up, ' + countWords('x', xs, sx) + ' and ' + countWords('y', ys, sy) +
    (story ? ', the axes named ' + f.xname + ' and ' + f.yname : '') + '. ' + (f.lines || []).map(lineSay).join('. ') + ((f.lines || []).length ? '.' : '') +
    ((f.points || []).length ? ' ' + (f.points.length > 1 ? 'Points are' : 'A point is') + ' marked at ' + f.points.map(P => E.pairT(P[0], P[1])).join(' and ') + '.' : '');
  const svg = '<svg class="fig plane" viewBox="' + vb.map(f1).join(' ') + '" style="max-width:' + Math.ceil(vb[2] * 1.12) + 'px" role="img" aria-label="' + esc(alt) + '" data-win="' + [w.x0, w.x1, w.y0, w.y1, xs, ys].join(' ') + '" data-px="' + k.toFixed(4) + '" data-every="' + sx + ' ' + sy + '">' + el.join('') + '</svg>';
  return { html: '<div class="qfig">' + svg + '</div>', svg, k, w, boxes, segs, ticks, sx, sy };
}
/* ------------------------------------------------------------------ a two-row table: the x row over the y row, each named */
function tableHtml(f, title) {
  const cell = (v, fmt) => v == null ? '<td class="tblank"><span class="tbox" aria-label="blank"></span></td>' : '<td>' + (fmt === 'money' ? E.M(esc(E.d2(qv(v)))) : E.M(nHtml(v))) + '</td>';
  const rows = f.rows.map(r => '<tr><th scope="row">' + (r.name.length === 1 ? E.M(E.vi(r.name)) : esc(r.name)) + '</th>' + r.vals.map(v => cell(v, r.fmt)).join('') + '</tr>').join('');
  return (title ? '<figure class="tt"><figcaption>' + esc(title) + '</figcaption>' : '') + '<table class="vt">' + rows + '</table>' + (title ? '</figure>' : '');
}
function table(f) { return { html: '<div class="qfig tabs">' + tableHtml(f) + '</div>' }; }
/* ------------------------------------------------------------------ small graphs, each on its own axes, the same scales (Q2, Q7) */
/* a small graph's numbering (every line, or every second or fifth): the four graphs' rule, for the help's picture of their axes too */
function smallSteps(w) { const xs = w.xs || 1, ys = w.ys || 1, nx = Math.round((w.x1 - w.x0) / xs), ny = Math.round((w.y1 - w.y0) / ys), k = Math.min(150 / nx, 150 / ny), FS = 13.5;
  const xw = Math.max(...Array.from({ length: nx + 1 }, (_, i) => tbw(numT(i * xs), FS)));
  return { sx: [1, 2, 5].find(s => s * k >= xw + 4) || 10, sy: [1, 2, 5].find(s => s * k >= FS + 5) || 10 }; }
function small(g, w, L, o) {
  o = o || {};
  const xs = w.xs || 1, ys = w.ys || 1, nx = Math.round((w.x1 - w.x0) / xs), ny = Math.round((w.y1 - w.y0) / ys), k = Math.min(150 / nx, 150 / ny), PX = x => x / xs * k, PY = y => (w.y1 - y) / ys * k, el = [], d = [];
  for (let i = 0; i <= nx; i++) d.push('M' + f1(i * k) + ' 0V' + f1(ny * k));
  for (let j = 0; j <= ny; j++) d.push('M0 ' + f1(j * k) + 'H' + f1(nx * k));
  el.push('<path class="gridln" d="' + d.join('') + '"/>');
  el.push('<line class="axis" x1="0" y1="' + f1(ny * k) + '" x2="' + f1(nx * k) + '" y2="' + f1(ny * k) + '"/><line class="axis" x1="0" y1="0" x2="0" y2="' + f1(ny * k) + '"/>');
  const FS = 13.5, { sx, sy } = smallSteps(w);   /* numbers a line apart at most, never crowded (ruling 49) */
  let left = 0;
  for (let i = 0; i <= nx; i += sx) el.push('<text class="tick" x="' + f1(PX(i * xs)) + '" y="' + f1(ny * k + 13) + '">' + numT(i * xs) + '</text>');
  for (let j = sy; j <= ny; j += sy) { const t = numT(j * ys); left = Math.max(left, tbw(t, FS)); el.push('<text class="tick yt" x="-4" y="' + f1(PY(j * ys)) + '">' + t + '</text>'); }
  el.push('<text class="axn" x="' + f1(nx * k + 10) + '" y="' + f1(ny * k) + '">' + esc(o.xname || 'x') + '</text><text class="axn" x="0" y="-19">' + esc(o.yname || 'y') + '</text>');   /* clear of the top number */
  if (g.g === 'line' || g.m != null) { const c = clip({ m: g.m, b: g.b || Q(0) }, w); if (c) { const a = c[0].map(qnum), b = c[1].map(qnum);
    el.push('<line class="ln1" data-m="' + E.kstr(qv(g.m)) + '" data-b="' + E.kstr(qv(g.b || Q(0))) + '" x1="' + f1(PX(a[0])) + '" y1="' + f1(PY(a[1])) + '" x2="' + f1(PX(b[0])) + '" y2="' + f1(PY(b[1])) + '"/>'); } }
  else if (g.g === 'curve') { const a = qnum(g.a), xe = Math.min(w.x1, Math.sqrt(w.y1 / a)), pts = []; for (let i = 0; i <= 40; i++) { const x = xe * i / 40; pts.push(f1(PX(x)) + ' ' + f1(PY(a * x * x))); }
    el.push('<polyline class="ln1 crv" data-a="' + E.kstr(g.a) + '" points="' + pts.join(' ') + '"/>'); }
  (g.pts || []).forEach(P => el.push('<circle class="fdot" data-x="' + E.kstr(P[0]) + '" data-y="' + E.kstr(P[1]) + '" cx="' + f1(PX(qnum(P[0]))) + '" cy="' + f1(PY(qnum(P[1]))) + '" r="4"/>'));
  /* the graph in words, with its numbers (a screen reader's text, the numbers a student reads off the grid): a line by two of its
     grid points, a curve by three, a marked point by its coordinates */
  const grid = fn => { const out = []; for (let i = 0; i <= nx; i++) { const x = qv(i * xs), y = fn(x); if (E.isInt(qdiv(y, qv(ys))) && qnum(y) >= 0 && qnum(y) <= w.y1) out.push([x, y]); } return out; };
  const and = ps => { const t = ps.map(P => E.pairT(P[0], P[1])); return t.length < 2 ? t.join('') : t.slice(0, -1).join(', ') + ' and ' + t[t.length - 1]; };
  const lineTwo = () => { const l = { m: qv(g.m), b: qv(g.b || Q(0)) }, P = grid(x => E.yAt(l, x)).slice(0, 2), c = clip(l, w) || [];
    c.forEach(z => { if (P.length < 2 && !P.some(q => qeq(q[0], z[0]))) P.push(z); }); return P.sort((u, v) => qnum(u[0]) - qnum(v[0])); };
  const words = (g.g === 'curve' ? 'A curve through ' + and(grid(x => qmul(qv(g.a), qmul(x, x))).slice(0, 3)) : 'A straight line that ' + lineDesc({ m: qv(g.m), b: qv(g.b || Q(0)) }, w, [sx, sy])) +
    ((g.pts || []).length ? ', with ' + (g.pts.length > 1 ? 'points' : 'a point') + ' marked at ' + and(g.pts) : '');
  const vb = [-(left + 8), -32, nx * k + left + 8 + 24, ny * k + 52];
  return '<figure class="g4"><figcaption>' + esc(o.cap || 'Graph ' + L) + '</figcaption><svg class="fig small" viewBox="' + vb.map(f1).join(' ') + '" aria-hidden="true" focusable="false" data-g="' + L + '" data-win="' + [w.x0, w.x1, w.y0, w.y1, xs, ys].join(' ') + '" data-px="' + k.toFixed(4) + '" data-every="' + sx + ' ' + sy + '">' + el.join('') + '</svg><span class="vh">' + esc(words) + '.</span></figure>';
}
/* four small graphs on the same axes (Q2): the y-axis counts by its own step, so the squares do not say the numbers */
function four(f) {
  /* how each axis counts, a square's value and its numbers' step where they differ (the Unit 7 review's ruling 16; ruling 29) */
  const w = f.w, st = smallSteps(w), intro = 'Four graphs, A to D, on the same axes: ' + f.xname + ' from 0 to ' + numT(w.x1) + ' across and ' + f.yname + ' from 0 to ' + numT(w.y1) + ' up, ' + countWords(f.xname, +(w.xs || 1), st.sx) + ' and ' + countWords(f.yname, +w.ys, st.sy);
  return { html: '<div class="qfig four" role="group" aria-label="' + esc(intro) + '">' + f.graphs.map((g, i) => small(g, w, 'ABCD'[i], { xname: f.xname, yname: f.yname })).join('') + '</div>' };
}
/* Q7: Tables A and B, then Graphs C and D on one set of axes and scales */
function q7(f) {
  const tabs = f.tables.map((t, i) => tableHtml({ rows: [{ name: 'x', vals: t.xs, fmt: 'num' }, { name: 'y', vals: t.ys, fmt: 'num' }] }, 'Table ' + 'AB'[i])).join('');
  const grs = f.graphs.map((g, i) => small(g, f.w, 'CD'[i])).join('');
  const st = smallSteps(f.w), lab = 'Graphs C and D, on the same axes: x from 0 to ' + numT(f.w.x1) + ' across and y from 0 to ' + numT(f.w.y1) + ' up, ' + countWords('x', +(f.w.xs || 1), st.sx) + ' and ' + countWords('y', +(f.w.ys || 1), st.sy);
  return { html: '<div class="qfig q7"><div class="tabs">' + tabs + '</div><div class="two" role="group" aria-label="' + esc(lab) + '">' + grs + '</div></div>' };
}
/* Q14: A's table beside B's graph */
function pair14(f) {
  const P = plane(f.plane, { plot: 190 });
  return { html: '<div class="qfig pair"><div class="pc">' + tableHtml(f.table, f.titles[0]) + '</div><figure class="pc pg"><figcaption>' + esc(f.titles[1]) + '</figcaption>' + P.svg + '</figure></div>', plane: P };
}
const FIG = { plane, table, four, q7, pair14 };
function figModel(f) { return FIG[f.kind](f); }
function figHtml(f) { return f ? figModel(f).html : ''; }

/* ------------------------------------------------------------------ the help's pictures (help.js)
   Drawn as the kit's explain.js draws (svg.xsvg on a 280-unit canvas, labels .xt, the signal colors x1 teal solid, x2 orange dashed,
   x3 violet dotted), so every label reads at 12.5 px or more at 390 px in light and in dark (kit check/help_page.js). */
const r1 = v => Math.round(v * 10) / 10;
const TX = (x, y, s, cls, anchor) => '<text x="' + r1(x) + '" y="' + r1(y) + '" class="' + (cls || 'xt') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + esc(s) + '</text>';
const open = (w, h, label) => '<svg class="xsvg u7h" viewBox="0 0 ' + r1(w) + ' ' + r1(h) + '" role="img" aria-label="' + esc(label) + '">';
/* Lexend's advance widths in thousandths of an em, for " " to "~", "−", "·" and "÷" (the kit's vendor/fonts, read with fontTools;
   Unit 10's fig.js), so a label's box is its text's own width and an even pad */
const LXC = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~−·÷';
const LXR = [280,236,412,678,624,839,739,205,366,366,387,591,267,394,228,557,607,500,548,529,620,568,557,542,579,551,228,262,524,566,524,511,965,700,681,679,748,614,602,766,761,478,642,732,599,864,793,782,634,782,695,624,576,740,715,996,685,660,659,403,557,403,579,690,500,633,630,535,634,586,393,649,595,278,265,568,251,921,595,615,631,630,403,479,384,605,573,800,562,581,484,411,231,411,510,580,228,597];
const LXB = [320,309,477,734,634,968,776,252,390,390,440,597,287,448,257,595,675,561,548,591,662,596,579,553,599,577,257,291,525,623,526,536,965,694,701,694,772,645,618,782,779,555,665,739,609,878,807,812,662,812,702,634,655,765,712,993,705,689,683,420,584,420,592,687,500,659,658,545,654,586,393,669,635,319,316,626,304,962,635,641,659,658,455,495,398,642,605,834,606,620,550,427,318,427,558,580,257,597];
const twL = (s, px, bold) => { let w = 0; for (const c of String(s)) { const i = LXC.indexOf(c); w += i < 0 ? 620 : (bold ? LXB : LXR)[i]; } return w * px / 1000; };
const LPAD = 4, lw = (s, px, bold) => twL(s, px, bold) + 2 * LPAD;
/* a first-quadrant plane for the help: the grid, the axes and their numbers (each axis its own step), lines; on top what the help
   points at — marked points (color 3, with their names), a step from one point to the next (across in color 2, up in color 1) */
/* the Unit 7 review's ruling 13 (29 Nov 2026): a help picture numbers each axis exactly as the question's grid does (o.every:
   [every xth line, every yth line], the question's own), at the question's own size (o.plot, its plot's width), so its numbers fit
   where the question's do; it draws the marked points its words name (o.dots: bare dots, as the question's); both step labels are
   kept; and each label sits by its own dot */
function helpPlane(o) {
  const w = o.w, xs = w.xs || 1, ys = w.ys || 1, nx = Math.round((w.x1 - w.x0) / xs), ny = Math.round((w.y1 - w.y0) / ys), story = !!o.story;
  const yNums = []; for (let j = 0; j <= ny; j++) yNums.push(numT(w.y0 + j * ys));
  /* a marked origin named below (Q1(b)'s Hint 2, Q4's Hint 1) is named in the corner left of and under its dot: the left margin holds it */
  const corner = (o.marks || []).find(mk => mk.below && mk.t), Lc = corner ? Math.ceil(lw(corner.t, 17.5, false) + 11) : 0;
  const L = Math.max(story ? 46 : 32, Lc, Math.ceil(Math.max(...yNums.map(t => t.length * 15 * 0.58))) + 14), Rm = 18, top = story ? 40 : 18;
  const W0 = o.plot ? Math.max(280, Math.ceil(L + o.plot + Rm)) : 280, k = Math.min((W0 - L - Rm) / nx, (o.plot ? Math.max(260, o.plot) : 260) / ny), pw = nx * k, ph = ny * k, ox = L + (W0 - L - Rm - pw) / 2;
  let W = W0;                                                   /* widened only for a kept label that has no room inside (below) */
  const PX = x => ox + (x - w.x0) / xs * k, PY = y => top + (w.y1 - y) / ys * k;
  const placed = [], segs = [], tb = (t, f) => String(t).length * f * 0.58 + 6;
  let out = '', d = '';
  for (let i = 0; i <= nx; i++) d += 'M' + r1(ox + i * k) + ' ' + top + 'V' + r1(top + ph);
  for (let j = 0; j <= ny; j++) d += 'M' + r1(ox) + ' ' + r1(top + j * k) + 'H' + r1(ox + pw);
  out += '<path class="xgrid" d="' + d + '"/>';
  out += '<line class="xaxis" x1="' + r1(ox) + '" y1="' + r1(top + ph) + '" x2="' + r1(ox + pw) + '" y2="' + r1(top + ph) + '"/><line class="xaxis" x1="' + r1(ox) + '" y1="' + top + '" x2="' + r1(ox) + '" y2="' + r1(top + ph) + '"/>';
  const xw = Math.max(...Array.from({ length: nx + 1 }, (_, i) => numT(w.x0 + i * xs).length * 15 * 0.58)) + 6;
  const sx = o.every ? o.every[0] : [1, 2, 5, 10].find(st => st * k >= xw) || 10, sy = o.every ? o.every[1] : [1, 2, 5, 10].find(st => st * k >= 18) || 10;
  for (let i = 0; i <= nx; i += sx) { const t = numT(w.x0 + i * xs), bw = tb(t, 15); out += TX(ox + i * k, top + ph + 13, t, 'xtk tick', 'middle'); placed.push([ox + i * k - bw / 2, top + ph + 5, bw, 16]); }
  for (let j = sy; j <= ny; j += sy) { const y = w.y0 + j * ys, t = numT(y), bw = tb(t, 15); out += TX(ox - 6, PY(y), t, 'xtk tick', 'end'); placed.push([ox - 6 - bw, PY(y) - 8, bw, 16]); }
  if (!story) { out += TX(ox + pw + 4, top + ph - 10, 'x', 'xt xsm', 'start'); placed.push([ox + pw + 2, top + ph - 20, 16, 20]); out += TX(ox + 7, top + 2, 'y', 'xt xsm', 'start'); placed.push([ox + 5, top - 8, 16, 20]); }
  (o.lines || []).forEach((l, i) => { const c = clip(l, w); if (!c) return; const a = c[0].map(qnum), b = c[1].map(qnum);
    segs.push([PX(a[0]), PY(a[1]), PX(b[0]), PY(b[1])]);
    out += '<line class="' + (l.cls || (i ? 'ln2' : 'ln1')) + '" data-m="' + E.kstr(qv(l.m)) + '" data-b="' + E.kstr(qv(l.b)) + '" x1="' + r1(PX(a[0])) + '" y1="' + r1(PY(a[1])) + '" x2="' + r1(PX(b[0])) + '" y2="' + r1(PY(b[1])) + '"/>'; });
  if (story && o.names) { const n0 = String(o.names[0]).length * 17.5 * 0.58, n1 = String(o.names[1]).length * 17.5 * 0.58;
    placed.push([ox + pw / 2 - n0 / 2 - 2, top + ph + 18, n0 + 4, 20], [2, 0, n1 + 6, 20]); }
  /* a step: across (color 2, dashed) then up (color 1, solid), each named. The step's sides, the dots and the marked points are drawn
     first; then the labels, laid out together: each marked point's name by its own dot (the Unit 7 review's ruling 13: within 12
     units of it, nearer it than any other dot), the step's two labels by their sides, always kept. Each label has its spots, in
     order of preference (a step's label, the nearer its side the better); a short search takes the layout in which no label meets
     another label, a number, a dot, a line or an axis (its own side apart) and the labels sit nearest their first choices; failing
     that, the one with the fewest meetings. A step's label may widen the canvas to the right, or (a plane with no names) deepen it.
     A scale step (one square across and one up, o.step.scale) may stand on any square: the first of a few squares, bottom left
     first, where its labels sit best */
  const named = story && o.names, hB = top + ph + (named ? 48 : 26), base = placed.slice(), segs0 = segs.slice();
  const lay = (stp, W1) => {
    placed.length = 0; base.forEach(z => placed.push(z)); segs.length = 0; segs0.forEach(z => segs.push(z));
    let frag = '', sides = null, sp = null;
    if (stp) { const p = stp.p.map(qnum), q = stp.q.map(qnum), cx = PX(q[0]), cy = PY(p[1]), x0 = PX(p[0]), ry = PY(q[1]);
      frag += '<line class="xside xs2" x1="' + r1(x0) + '" y1="' + r1(cy) + '" x2="' + r1(cx) + '" y2="' + r1(cy) + '"/><line class="xside xs1" x1="' + r1(cx) + '" y1="' + r1(cy) + '" x2="' + r1(cx) + '" y2="' + r1(ry) + '"/>';
      sides = [[x0, cy, cx, cy], [cx, cy, cx, ry]]; sp = { cx, cy, x0, ry }; segs.push(sides[0], sides[1]); }
    (o.dots || []).forEach(P => { const dx = PX(qnum(qv(P[0]))), dy = PY(qnum(qv(P[1])));
      frag += '<circle class="xmark" data-x="' + E.kstr(qv(P[0])) + '" data-y="' + E.kstr(qv(P[1])) + '" cx="' + r1(dx) + '" cy="' + r1(dy) + '" r="6"/>'; placed.push([dx - 7, dy - 7, 14, 14]); });
    const tasks = [];
    /* where a box may go, and what that costs: inside the canvas 0; deeper (no names under the plane) 4; wider 40 and its overhang */
    const room = bx => bx[0] < 1 || bx[1] < 4 ? null : bx[0] + bx[2] > W1 + 90 || bx[1] + bx[3] > hB + (named ? 0 : 30) ? null
      : (bx[0] + bx[2] > W1 - 1 ? 40 + bx[0] + bx[2] - W1 : 0) + (bx[1] + bx[3] > hB ? 4 : 0);
    (o.marks || []).forEach(mk => { const mx = PX(qnum(mk.x)), my = PY(qnum(mk.y));
      frag += '<circle class="xmark" data-x="' + E.kstr(qv(mk.x)) + '" data-y="' + E.kstr(qv(mk.y)) + '" cx="' + r1(mx) + '" cy="' + r1(my) + '" r="6"/>'; placed.push([mx - 7, my - 7, 14, 14]);
      if (!mk.t) return;
      const bw = lw(mk.t, 17.5, false), R0 = [7, -28], L0 = [-7 - bw, -28], R1 = [7, 4], L1 = [-7 - bw, 4];
      const off = (mk.left ? [L0, L1, R0, R1] : mk.below ? [[-9 - bw, 4], R1, L1, R0, L0] : mx < ox + pw * 0.55 ? [R0, L0, R1, L1] : [L0, R0, L1, R1])
        .concat([[9, 4], [-9 - bw, 4], [9, -30], [-9 - bw, -30], [9, -12], [-9 - bw, -12], [-bw / 2, -34], [-bw / 2, 10]]);     /* each within 12 units of the dot */
      tasks.push({ t: mk.t, cls: 'xt xsm xf3', cands: off.map(([dx, dy], i) => ({ bx: [mx + dx, my + dy, bw, 24], c: i * 0.5 })).filter(z => room(z.bx) === 0) }); });
    if (stp) { const { cx, cy, x0, ry } = sp, ya = Math.min(cy, ry), yb = Math.max(cy, ry);
      const dA = bx => Math.hypot(Math.max(0, bx[0] - Math.max(x0, cx), Math.min(x0, cx) - bx[0] - bx[2]), Math.max(0, bx[1] - cy, cy - bx[1] - bx[3]));
      const dU = bx => Math.hypot(Math.max(0, bx[0] - cx, cx - bx[0] - bx[2]), Math.max(0, bx[1] - yb, ya - bx[1] - bx[3]));
      /* a label beside its own side: one across overlaps the side's run by 30% of the shorter, one up its rise; else it costs 20 more */
      const xa = Math.min(x0, cx), xb = Math.max(x0, cx), ov = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
      const bA = bx => ov(bx[0], bx[0] + bx[2], xa, xb) >= 0.3 * Math.min(bx[2], xb - xa), bU = bx => ov(bx[1], bx[1] + bx[3], ya, yb) >= 0.3 * Math.min(bx[3], yb - ya);
      const opts = (list, d, beside) => list.map((bx, i) => { const r = room(bx); return r == null ? null : { bx, c: d(bx) + r + (beside(bx) ? 0 : 20) + i * 0.001 }; }).filter(Boolean).sort((u, v) => u.c - v.c);
      if (stp.across) { const bw = lw(stp.across, 19, true), mid = (x0 + cx) / 2, list = [];
        [cy - 30, cy + 6, cy - 56, cy + 30, cy + 54].forEach(yy => [0, -0.25, 0.25, -0.5, 0.5, -0.75, 0.75, -1, 1].forEach(f => list.push([mid - bw / 2 + f * bw, yy, bw, 24])));
        [xa, xb - bw].forEach(xx => [cy - 30, cy + 6].forEach(yy => list.push([xx, yy, bw, 24])));
        [-12, -30, 6].forEach(dy => { list.push([xb + 7, cy + dy, bw, 24]); list.push([xa - 7 - bw, cy + dy, bw, 24]); });
        tasks.push({ t: stp.across, cls: 'xt xf2', side: sides[0], cands: opts(list, dA, bA) }); }
      if (stp.up) { const bw = lw(stp.up, 19, true), mid = (cy + ry) / 2, list = [];
        [cx + 7, cx - 7 - bw, cx + 30, cx - 30 - bw, cx + 54, cx - 54 - bw].forEach(xx => [0, -13, 13, -26, 26, -39, 39, -52, 52, -78, 78].forEach(dy => list.push([xx, mid - 12 + dy, bw, 24])));
        [[cx - bw / 2, ya - 30], [cx - bw / 2, yb + 6], [cx + 7, ya - 30], [cx - 7 - bw, ya - 30], [cx + 7, yb + 6], [cx - 7 - bw, yb + 6]].forEach(bx => list.push(bx.concat([bw, 24])));
        tasks.push({ t: stp.up, cls: 'xt xf1', side: sides[1], cands: opts(list, dU, bU) }); } }
    /* no label sits across an axis */
    segs.push([ox, top + ph, ox + pw, top + ph], [ox, top, ox, top + ph]);
    /* each spot against what is drawn already (once), then the search against the labels it has placed */
    const hits = (bx, skip) => placed.filter(z => meets(z, bx)).length + segs.filter(z => z !== skip && segHitsBox(z[0], z[1], z[2], z[3], bx)).length;
    tasks.forEach(tk => { tk.cands.forEach(z => { z.h = hits(z.bx, tk.side); }); tk.free = tk.cands.filter(z => !z.h);
      tk.least = tk.side ? tk.cands.slice().sort((u, v) => u.h - v.h || u.c - v.c)[0] || null : null; tk.min = tk.free.length ? tk.free[0].c : 1000; });
    const rest = tasks.map((_, i) => tasks.slice(i).reduce((t, tk) => t + tk.min, 0));
    let best = null, bestCost = Infinity, nodes = 0; const got = [];
    const dfs = (i, cost) => {
      if (cost + (i < tasks.length ? rest[i] : 0) >= bestCost || nodes > 20000) return;
      if (i === tasks.length) { best = got.slice(); bestCost = cost; return; }
      const tk = tasks[i];
      for (const z of tk.free) { nodes++; if (got.some(([b2]) => meets(b2, z.bx))) continue; got.push([z.bx, tk]); dfs(i + 1, cost + z.c); got.pop(); }
      /* this label cannot go free: a step's takes its least crowded spot, a name is left off */
      if (tk.side && tk.least) { got.push([tk.least.bx, tk]); dfs(i + 1, cost + 1000 * (1 + tk.least.h) + tk.least.c); got.pop(); }
      else if (!tk.side) dfs(i + 1, cost + 1000); };
    dfs(0, 0);
    let W2 = W1, hx = 0;
    (best || []).forEach(([bx, tk]) => { placed.push(bx); W2 = Math.max(W2, Math.ceil(bx[0] + bx[2] + 2)); hx = Math.max(hx, Math.ceil(bx[1] + bx[3] + 3));
      frag += '<rect class="xlabbg" x="' + r1(bx[0]) + '" y="' + r1(bx[1]) + '" width="' + r1(bx[2]) + '" height="' + r1(bx[3]) + '" rx="5"/>' + TX(bx[0] + bx[2] / 2, bx[1] + bx[3] / 2, tk.t, tk.cls, 'middle'); });
    return { frag, cost: best ? bestCost : Infinity, W: W2, hx }; };
  let L0 = null;
  if (o.step && o.step.scale) { const i0 = Math.max(1, nx - 3), j0 = Math.max(1, ny - 3), sq = [];
    [[1, 1], [i0, 1], [1, j0], [Math.max(1, Math.floor(nx / 2) - 1), 1], [1, Math.max(1, Math.floor(ny / 2) - 1)], [i0, Math.max(1, Math.floor(ny / 2) - 1)], [Math.max(1, Math.floor(nx / 2) - 1), j0]]
      .forEach(([i, j]) => { if (i + 1 <= nx && j + 1 <= ny && !sq.some(z => z[0] === i && z[1] === j)) sq.push([i, j]); });
    for (const [i, j] of sq) { const at = (v0, st, n0) => qadd(qv(v0), qmul(Q(n0), qv(st))), stp = Object.assign({}, o.step, { p: [at(w.x0, xs, i), at(w.y0, ys, j)], q: [at(w.x0, xs, i + 1), at(w.y0, ys, j + 1)] }), r = lay(stp, W);
      if (!L0 || r.cost < L0.cost - 1e-9) L0 = r; if (L0.cost < 30) break; } }
  else L0 = lay(o.step, W);
  out += L0.frag; W = L0.W; const hx = L0.hx;
  let h = Math.max(top + ph + 28, hx);
  if (story && o.names) { out += TX(ox + pw / 2, h + 4, o.names[0], 'xt xsm', 'middle'); out += TX(4, 14, o.names[1], 'xt xsm', 'start'); h += 22; }
  return open(W, h, o.label).replace(/>$/, ' data-win="' + [w.x0, w.x1, w.y0, w.y1, xs, ys].join(' ') + '" data-k="' + k.toFixed(4) + '" data-ox="' + ox.toFixed(4) + '" data-top="' + top + '">') + out + '</svg>';
}
/* a table for the help: rows named, values in cells (a number, or text as given: "?", "6.40"); a column may be boxed (color 3);
   brackets under the x row and over the y row between two columns, named (color 2 under, color 1 over) */
function tabPic(o) {
  const n = o.xs.length, y0 = o.over ? 34 : 6, tw0 = (s, f) => String(s).length * f * 0.58, sum = a => a.reduce((t, v) => t + v, 0);
  const txt = v => v == null ? '?' : typeof v === 'string' ? v : numT(qnum(qv(v))), vals = o.xs.concat(o.ys).map(txt);
  /* each column as wide as its own two values (a "?" column stays narrow beside "150.00"); the largest size that fits the 280-unit
     canvas, then closer cells, then the names on two lines ("cost" over "($)") — so on a 390 px phone, where a picture is about
     257 px wide, no label is under 12.5 px (the kit's help_page.js) */
  const colW = (f, pad) => o.xs.map((x, i) => Math.max(pad > 6 ? 36 : 30, tw0(txt(x), f) + pad, tw0(txt(o.ys[i]), f) + pad));
  const nf1 = o.names.some(nm => nm.length > 4) ? (Math.max(...o.names.map(nm => tw0(nm, 17.5))) + 12 > 90 ? 15 : 17.5) : 19;
  const head1 = Math.max(58, Math.ceil(Math.max(...o.names.map(nm => tw0(nm, nf1)))) + 12);
  const split = nm => { const k = nm.lastIndexOf(' '); return k > 0 ? [nm.slice(0, k), nm.slice(k + 1)] : [nm]; };
  const head2 = Math.max(58, Math.ceil(Math.max(...o.names.map(nm => Math.max(...split(nm).map(z => tw0(z, 15)))))) + 12);
  const tries = [[19, 10, 1], [17.5, 10, 1], [15, 10, 1], [15, 6, 1], [15, 6, 2], [15, 4, 2]];
  const fit = tries.find(([f, pad, lines]) => (lines === 1 ? head1 : head2) + sum(colW(f, pad)) + 2 <= 280) || tries[tries.length - 1];
  const [vf, pad, lines] = fit, head = lines === 1 ? head1 : head2, nf = lines === 1 ? nf1 : 15, rh = lines === 1 ? 32 : 40;
  const cw0 = colW(vf, pad), W = Math.max(280, Math.ceil(head + sum(cw0) + 2)), spare = (W - head - 2 - sum(cw0)) / n, cws = cw0.map(v => v + spare);
  const X0 = i => head + sum(cws.slice(0, i));
  const ncls = nf === 19 ? 'xt' : nf === 17.5 ? 'xt xsm' : 'xt xs15', vcls = vf === 19 ? 'xt' : vf === 17.5 ? 'xt xsm' : 'xt xs15';
  const name = (nm, yy) => { const ls = lines === 1 ? [nm] : split(nm); return ls.map((z, k) => TX(head / 2, yy + rh / 2 + (ls.length > 1 ? (k ? 9 : -9) : 0), z, ncls, 'middle')).join(''); };
  let out = '';
  if (o.hi != null) out += '<rect class="xhi" x="' + r1(X0(o.hi) + 1) + '" y="' + r1(y0 - 2) + '" width="' + r1(cws[o.hi] - 2) + '" height="' + r1(2 * rh + 4) + '" rx="4"/>';
  [[o.names[0], o.xs], [o.names[1], o.ys]].forEach(([nm, vs], j) => { const yy = y0 + j * rh;
    out += '<rect class="xcell xhead" x="1" y="' + yy + '" width="' + (head - 1) + '" height="' + rh + '"/>' + name(nm, yy);
    vs.forEach((v, i) => { const xx = X0(i), cw = cws[i];
      out += '<rect class="xcell" x="' + r1(xx) + '" y="' + yy + '" width="' + r1(cw) + '" height="' + rh + '"/>' + TX(xx + cw / 2, yy + rh / 2, txt(v), vcls + (o.hi === i && j ? ' xf3' : ''), 'middle'); }); });
  const cx = i => X0(i) + cws[i] / 2;
  let h = y0 + 2 * rh + 6;
  (o.arcs || []).forEach(a => { const x1 = cx(a.i), x2 = cx(a.j), below = a.row === 'x';
    if (a.i === a.j) { /* one column: an arrow from the x cell to the y cell's side, "÷" written beside it */
      out += TX(X0(a.i) + cws[a.i] - 4, y0 + rh, a.t, 'xt xsm xf1', 'end'); return; }
    if (below) { const yy = y0 + 2 * rh + 6; out += '<path class="xbrace xs2 xdash" d="M' + r1(x1) + ' ' + yy + 'v8H' + r1(x2) + 'v-8"/>' + TX((x1 + x2) / 2, yy + 22, a.t, 'xt xsm xf2', 'middle'); h = Math.max(h, yy + 34); }
    else { const yy = y0 - 6; out += '<path class="xbrace xs1" d="M' + r1(x1) + ' ' + yy + 'v-8H' + r1(x2) + 'v8"/>' + TX((x1 + x2) / 2, yy - 18, a.t, 'xt xsm xf1', 'middle'); } });
  return open(W, h, o.label) + out + '</svg>';
}
/* three small pictures: a straight line through the origin, a straight line that misses it, a curve through it */
function threePic() {
  const W = 280, pw = 84, gap = (W - 3 * pw) / 2, H = 84; let out = '';
  const panel = (i, segs, words) => { const x0 = i * (pw + gap);
    out += '<rect class="xsq" x="' + r1(x0) + '" y="2" width="' + pw + '" height="' + H + '" rx="6"/><line class="xaxis" x1="' + r1(x0 + 8) + '" y1="' + (H - 6) + '" x2="' + r1(x0 + pw - 4) + '" y2="' + (H - 6) + '"/><line class="xaxis" x1="' + r1(x0 + 8) + '" y1="' + 6 + '" x2="' + r1(x0 + 8) + '" y2="' + (H - 6) + '"/>';
    segs.forEach(s => { out += s(x0); });
    words.forEach((t, j) => { out += TX(x0 + pw / 2, H + 20 + j * 19, t, 'xt xsm', 'middle'); }); };
  panel(0, [x0 => '<line class="ln1 xs1" x1="' + r1(x0 + 8) + '" y1="' + (H - 6) + '" x2="' + r1(x0 + 76) + '" y2="12"/>', x0 => '<circle class="xmark" cx="' + r1(x0 + 8) + '" cy="' + (H - 6) + '" r="5"/>'], ['straight', 'through', '(0, 0)']);
  panel(1, [x0 => '<line class="ln1 xs2 xdash" x1="' + r1(x0 + 8) + '" y1="52" x2="' + r1(x0 + 76) + '" y2="14"/>'], ['straight', 'misses', '(0, 0)']);
  panel(2, [x0 => '<path class="ln1 xs3" fill="none" d="M' + r1(x0 + 8) + ' ' + (H - 6) + ' Q' + r1(x0 + 52) + ' ' + (H - 6) + ' ' + r1(x0 + 70) + ' 12"/>'], ['curved', 'through', '(0, 0)']);
  return open(W, H + 70, 'Three graphs: a straight line through the origin, which is proportional; a straight line that misses the origin; a curve through the origin. Only the first is proportional.') + out + '</svg>';
}
const api = { figModel, figHtml, clip, plane, planeSteps, smallSteps, table, tableHtml, four, small, q7, pair14, helpPlane, tabPic, threePic, numT, countWords };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Fig = api;
})(this);
