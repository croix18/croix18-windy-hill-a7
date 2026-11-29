/* A7 Unit 10 practice: the figures — the paper's kinds, drawn for a screen: a two-row table ("x | y", or the story's names), a
   coordinate plane (four quadrants, or a story's first quadrant with named axes counting by 2, 5, 10, 20, 50, …) with one line
   drawn from its own m and b and clipped to the window, marked points with their coordinates, a slope triangle with its two sides
   numbered, and four small graphs labeled A to D, each on its own axes with the same scales on all four (two by two on a phone).
   Every line is drawn from its equation, so where the key says it passes is where the drawing passes. The <svg> carries its window
   and scale (data-win, data-px), and every line, point, triangle and number its own data, so u10_check.js and verify.py read every
   figure back onto the question's numbers. A grid square is at least 14 px at 390 px. Lexend has no italics: words are upright.
   The help's pictures (helpPlane, tabPic, threePic, triPair, stepPic) are drawn as the kit's explain.js draws, on a 280-unit
   canvas, with the three signal colors and their own line styles, readable at 390 px in light and dark. */
(function (root) {
'use strict';
const E = (typeof module !== 'undefined' && module.exports) ? require('./engine.js') : root.Practice;
const { Q, qnum, qv, qeq, qsign, qadd, qsub, qmul, qdiv, numStr, nHtml, esc, yAt } = E;
const f1 = v => (Math.round(v * 10) / 10).toString();
const mn = s => String(s).replace(/^-/, '−');
const numT = v => { const t = String(+(+v).toFixed(4)); return mn(t[0] === '-' ? '-' + E.withCommas(t.slice(1)) : E.withCommas(t)); };   /* −1,500: the minus sign and the comma */

/* where y = mx + b enters and leaves the window (and the stretch x0…x1), left to right, exactly; null if it misses */
function clip(l, w, from, to) {
  const m = qv(l.m), b = qv(l.b), X0 = qv(Math.max(w.x0, from == null ? w.x0 : qnum(qv(from)))), X1 = qv(Math.min(w.x1, to == null ? w.x1 : qnum(qv(to))));
  const Y0 = Q(w.y0), Y1 = Q(w.y1), pts = [], inY = y => !E.qlt(y, Y0) && !E.qlt(Y1, y), inX = x => !E.qlt(x, X0) && !E.qlt(X1, x);
  [X0, X1].forEach(x => { const y = qadd(qmul(m, x), b); if (inY(y)) pts.push([x, y]); });
  if (m.n !== 0n) [Y0, Y1].forEach(y => { const x = qdiv(qsub(y, b), m); if (inX(x)) pts.push([x, y]); });
  const u = []; pts.forEach(p => { if (!u.some(q => qeq(q[0], p[0]) && qeq(q[1], p[1]))) u.push(p); });
  u.sort((p, q) => E.qlt(p[0], q[0]) ? -1 : 1);
  return u.length >= 2 ? [u[0], u[u.length - 1]] : null;
}
/* text boxes, to keep a point's name off the line, the axes, the numbers and the other names */
const tbw = (s, fs) => String(s).length * fs * 0.6 + 4;
const meets = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
function segHitsBox(x1, y1, x2, y2, bx) {
  /* exactly (Liang–Barsky): does the segment cross the box, grown by 1 unit? Sampling missed a line that cut a label's corner */
  const X0 = bx[0] - 1, Y0 = bx[1] - 1, X1 = bx[0] + bx[2] + 1, Y1 = bx[1] + bx[3] + 1, dx = x2 - x1, dy = y2 - y1;
  let t0 = 0, t1 = 1;
  for (const [pp, q] of [[-dx, x1 - X0], [dx, X1 - x1], [-dy, y1 - Y0], [dy, Y1 - y1]]) {
    if (pp === 0) { if (q < 0) return false; continue; }
    const r = q / pp; if (pp < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } }
  return t0 <= t1;
}

/* ------------------------------------------------------------------ a coordinate plane
   f: {w: {x0, x1, y0, y1, ys}, lines: [{m, b, from?, to?}], points: [[x, y]], bare (no names on the points), xname, yname, story,
       tri: {p, q, rise, run}} */
function plane(f, o) {
  const w = f.w, ys = w.ys || 1, nx = w.x1 - w.x0, ny = (w.y1 - w.y0) / ys, story = !!f.xname && f.xname !== 'x';
  /* the plot 265 units across (a story's 225, as its names and numbers take room), so the whole drawing is about 350 units: at 390 px
     its numbers are 12 px or more and its labels 14 px or more (ruling 36); a drawing wider than 336 units (a name past the plot's
     right edge) is drawn again with the plot narrower by the difference, so at 360 px they are too (U10-3, 29 Nov 2026) */
  const PLOT = (o && o.plot) || (story ? 225 : 265), k = Math.min(PLOT / nx, PLOT / ny), PX = x => (x - w.x0) * k, PY = y => (w.y1 - y) / ys * k;
  const el = [], d = [], boxes = [];
  for (let i = 0; i <= nx; i++) d.push('M' + f1(i * k) + ' 0V' + f1(ny * k));
  for (let j = 0; j <= ny; j++) d.push('M0 ' + f1(j * k) + 'H' + f1(nx * k));
  el.push('<path class="gridln" d="' + d.join('') + '"/>');
  const ax = w.y0 <= 0 && 0 <= w.y1 ? PY(0) : null, ay = w.x0 <= 0 && 0 <= w.x1 ? PX(0) : null;
  if (ax != null) el.push('<line class="axis" x1="0" y1="' + f1(ax) + '" x2="' + f1(nx * k) + '" y2="' + f1(ax) + '"/>');
  if (ay != null) el.push('<line class="axis" x1="' + f1(ay) + '" y1="0" x2="' + f1(ay) + '" y2="' + f1(ny * k) + '"/>');
  /* the axes' numbers: below the plane and to its left — every grid line when a square is wide enough for them, else every second */
  /* the numbers 14 units and the labels 16 (ruling 36): a number on every grid line when the widest fits a square, else every second */
  const FS = 15, xwid = Math.max(...Array.from({ length: nx + 1 }, (_, i) => tbw(numT(w.x0 + i), FS))), sx = k >= xwid + 4 ? 1 : 2, sy = k >= FS + 4 ? 1 : 2, ticks = [];
  const wid = String(Math.max(Math.abs(w.y1), Math.abs(w.y0))).length;
  for (let i = 0; i <= nx; i++) { const x = w.x0 + i; if (x % sx !== 0) continue; const t = numT(x), bx = [PX(x) - tbw(t, FS) / 2, ny * k + 8, tbw(t, FS), FS + 2];
    el.push('<text class="tick" x="' + f1(PX(x)) + '" y="' + f1(ny * k + 17) + '">' + t + '</text>'); ticks.push(['x', x]); boxes.push(bx); }
  /* a first quadrant's corner has one 0, the x-axis's: the y-axis's would sit against it */
  for (let j = 0; j <= ny; j++) { const y = w.y0 + j * ys; if (Math.round((y - w.y0) / ys) % sy !== 0 && y !== 0) continue; if (Math.round(y / ys) % sy !== 0) continue; if (y === 0 && w.x0 === 0 && w.y0 === 0) continue;
    const t = numT(y), tw = tbw(t, FS); el.push('<text class="tick yt" x="-5" y="' + f1(PY(y)) + '">' + t + '</text>'); ticks.push(['y', y]); boxes.push([-5 - tw, PY(y) - FS / 2 - 1, tw, FS + 2]); }
  /* the lines, clipped to the window (and to a story's stretch) */
  const segs = [];
  (f.lines || []).forEach((l, i) => { const c = clip(l, w, l.from, l.to); if (!c) return; const a = c[0].map(qnum), b = c[1].map(qnum);
    segs.push([PX(a[0]), PY(a[1]), PX(b[0]), PY(b[1])]);
    el.push('<line class="ln1" data-line="' + i + '" data-m="' + E.kstr(qv(l.m)) + '" data-b="' + E.kstr(qv(l.b)) + '" x1="' + f1(PX(a[0])) + '" y1="' + f1(PY(a[1])) + '" x2="' + f1(PX(b[0])) + '" y2="' + f1(PY(b[1])) + '"/>'); });
  /* a slope triangle: its run under (or over) the line, its rise beside it, each side numbered, the right angle marked */
  if (f.tri) { const T = f.tri, p = T.p.map(qnum), q = T.q.map(qnum), cx = PX(q[0]), cy = PY(p[1]), sq = Math.min(8, k * 0.3);
    el.push('<path class="tri" d="M' + f1(PX(p[0])) + ' ' + f1(PY(p[1])) + 'H' + f1(cx) + 'V' + f1(PY(q[1])) + '"/>');
    el.push('<path class="trira" d="M' + f1(cx - sq) + ' ' + f1(cy) + 'V' + f1(cy - sq) + 'H' + f1(cx) + '"/>');
    const riseY = (cy + PY(q[1])) / 2, x0p = PX(p[0]);
    /* the run's number under the run; on the x-axis (the review's ruling 45: there it sat among the axis numbers, "0 1 4 3 4 5") it
       goes above the run, inside the triangle — the first place from the run's middle toward the right angle where its box clears
       the slanted side (the engine draws such a triangle only when one does) */
    let runX = (x0p + cx) / 2, runY = cy + 16;
    if (w.y0 === qnum(T.p[1])) { const hyp = x => cy - (x - x0p) * (cy - PY(q[1])) / (cx - x0p), right = cx - sq - 3 - 12;
      let best = right; for (let xc = Math.min(runX, right); xc <= right + 1e-9; xc += 1) if (hyp(xc - 12) <= cy - 3 - 18 - 2) { best = xc; break; }
      runX = best; runY = cy - 12; }
    el.push('<text class="trin" data-side="run" data-v="' + T.run + '" x="' + f1(runX) + '" y="' + f1(runY) + '">' + T.run + '</text>');
    el.push('<text class="trin" data-side="rise" data-v="' + T.rise + '" x="' + f1(cx + 10) + '" y="' + f1(riseY) + '" text-anchor="start">' + T.rise + '</text>');
    boxes.push([runX - 12, runY - 9, 24, 18], [cx + 8, riseY - 9, 24, 18]); }
  /* the marked points: a dot, and its coordinates where they sit on nothing else */
  const LF = 17;
  /* a point's name on its own side, away from the other marked points (the review's ruling 48: "(4, 40)" sat over the (2, 30)
     dot): first the places whose middle is nearer the point than any other point by 10 units or more, in the old order; then
     the rest. No name covers a dot */
  const PXY = (f.points || []).map(P => [PX(qnum(P[0])), PY(qnum(P[1]))]);
  if (!f.bare) PXY.forEach(z => boxes.push([z[0] - 5, z[1] - 5, 10, 10]));   /* no name over a dot, its own or another's */
  /* each name's place given the names placed before it (taken): the search below */
  const nameAt = (ip, taken) => { const P = f.points[ip], x = PXY[ip][0], y = PXY[ip][1];
    const others = PXY.filter((z, j) => j !== ip), near = others.sort((u, v) => Math.hypot(u[0] - x, u[1] - y) - Math.hypot(v[0] - x, v[1] - y))[0];
    const t = '(' + numT(qnum(P[0])) + ', ' + numT(qnum(P[1])) + ')', tw = tbw(t, LF), opts = [[8, -18], [-8 - tw, -18], [8, 6], [-8 - tw, 6], [10, -6], [-10 - tw, -6], [-tw / 2, -24], [-tw / 2, 10],
      [14, -30], [-14 - tw, -30], [14, 16], [-14 - tw, 16], [-tw / 2, -36], [-tw / 2, 22], [22, -8], [-22 - tw, -8],
      [26, -40], [-26 - tw, -40], [26, 26], [-26 - tw, 26], [34, -10], [-34 - tw, -10], [-tw / 2, -48], [-tw / 2, 34], [40, -26], [-40 - tw, -26], [40, 12], [-40 - tw, 12]];   /* farther rings: the larger labels of ruling 36 */
    /* every place: the rings in their order, then a fine grid around the point (nearest first). A place on a line, on another name,
       on a dot or past the drawing is never taken; of the rest the cheapest: on its own side (its box nearer its own dot than any
       other by 10 units or more) before not; clear of the axes before across one; then the rings' order, then the nearness */
    const boxD = (bx, z) => Math.hypot(Math.max(bx[0] - z[0], 0, z[0] - bx[0] - bx[2]), Math.max(bx[1] - z[1], 0, z[1] - bx[1] - bx[3]));
    const ring = opts.map((o, i) => ({ o, c: i })), grid = [];
    for (let dy = -90; dy <= 70; dy += 4) for (let dx = -tw - 90; dx <= 90; dx += 4) grid.push({ o: [dx, dy], c: 100 + Math.hypot(dx + tw / 2, dy + (LF + 2) / 2) });
    let best = null, least = null, bestC = Infinity;
    /* the rings first; the fine grid only when no ring place is on its own side, clear of the axes and inside the plot's width */
    let bestO = 0;
    for (const z of ring.concat([null], grid)) { if (!z) { if (bestC < 1e4 && !bestO) break; continue; } const [dx, dy] = z.o, c = z.c, bx = [x + dx, y + dy, tw, LF + 2];
      if (bx[0] < -2 || bx[0] + bx[2] > nx * k + Math.max(40, tw + 14) || bx[1] < -2 || bx[1] + bx[3] > ny * k + 2) continue;          /* a name may stand past the right edge (a narrow plot's whole name) */
      if (segs.some(s0 => segHitsBox(s0[0], s0[1], s0[2], s0[3], bx))) continue;
      const hits = taken.filter(o => meets(o, bx)).length, axis = (ax != null && bx[1] < ax && bx[1] + bx[3] > ax ? 1 : 0) + (ay != null && bx[0] < ay && bx[0] + bx[2] > ay ? 1 : 0);
      if (hits) { if (c < 100 && (!least || hits + axis < least[1])) least = [bx, hits + axis]; continue; }
      /* a place past the plot's right edge widens the drawing, and a phone draws all of it smaller (U10-3: Q6's numbers 11.7 px at
         360 px when a name sat right of the grid): it costs its overhang, three to a unit */
      const over = Math.max(0, bx[0] + bx[2] - nx * k), own = !near || boxD(bx, near) - boxD(bx, [x, y]) >= 10, cost = (own ? 0 : 1e5) + axis * 1e4 + c + 3 * over;
      if (cost < bestC) { bestC = cost; best = bx; bestO = over; } }
    if (!best) best = least ? least[0] : [x + 8, y - 18, tw, LF + 2];
    return { bx: best, t, over: Math.max(0, best[0] + best[2] - nx * k) }; };
  /* the names in the points' order; when one stands past the plot's right edge, the other order too, and the one that stands out
     less (U10-3: two points near the top-right corner, the first name took the place left of the corner's) */
  const layout = ord => { const taken = boxes.slice(), got = []; let over = 0; ord.forEach(ip => { const r = nameAt(ip, taken); taken.push(r.bx); got[ip] = r; over += r.over; }); return { got, over }; };
  const ids = (f.points || []).map((_, i) => i);
  let NL = f.bare || !ids.length ? null : layout(ids);
  if (NL && NL.over > 0 && ids.length > 1) { const N2 = layout(ids.slice().reverse()); if (N2.over < NL.over) NL = N2; }
  (f.points || []).forEach((P, ip) => { const x = PXY[ip][0], y = PXY[ip][1];
    el.push('<circle class="fdot" data-x="' + E.kstr(P[0]) + '" data-y="' + E.kstr(P[1]) + '" cx="' + f1(x) + '" cy="' + f1(y) + '" r="4.5"/>');
    if (f.bare) return;
    const best = NL.got[ip].bx, t = NL.got[ip].t;
    boxes.push(best);
    el.push('<rect class="lbg" x="' + f1(best[0]) + '" y="' + f1(best[1]) + '" width="' + f1(best[2]) + '" height="' + f1(best[3]) + '" rx="3"/>');
    el.push('<text class="plab" data-for="' + E.kstr(P[0]) + ',' + E.kstr(P[1]) + '" x="' + f1(best[0] + 2) + '" y="' + f1(best[1] + best[3] / 2) + '">' + t + '</text>'); });
  /* the axes' names: x and y at the axes' ends; a story's names under the plane and over its top-left corner, as the paper sets them */
  let top = -12, bottom = ny * k + 27, left = -8 - tbw(numT(w.y1), FS), right = Math.max(nx * k + 8, ...boxes.map(b => b[0] + b[2] + 2));
  left = Math.min(left, -8 - tbw(numT(w.y0), FS));
  if (story) {
    el.push('<text class="axn" x="' + f1(nx * k / 2) + '" y="' + f1(ny * k + 40) + '">' + esc(f.xname) + '</text>'); bottom = ny * k + 52;
    el.push('<text class="axn axs" x="' + f1(left) + '" y="-18" text-anchor="start">' + esc(f.yname) + '</text>'); top = -32;
    right = Math.max(right, left + tbw(f.yname, 17), nx * k / 2 + tbw(f.xname, 17) / 2 + 2);
  } else {
    if (ax != null) { el.push('<text class="axn" x="' + f1(nx * k + 12) + '" y="' + f1(ax) + '">x</text>'); right = Math.max(right, nx * k + 22); }
    if (ay != null) { el.push('<text class="axn" x="' + f1(ay) + '" y="-12">y</text>'); top = -24; }
  }
  const vb = [left - 2, top, right - left + 4, bottom - top];
  /* narrower, but never so narrow that its numbers move to every second line (the words say how each axis counts: ruling 29) */
  if (!(o && o.plot) && vb[2] > 336) { const kmin = Math.max(sx === 1 ? xwid + 4 : 0, sy === 1 ? FS + 4 : 0), P2 = Math.max(PLOT - (vb[2] - 330), kmin * Math.max(nx, ny));
    if (P2 < PLOT - 0.5) return plane(f, { plot: P2 }); }
  /* the sentence a screen reader says, its negatives with the minus sign (the review's ruling 10: never "x = -6 to 6") */
  const ln = (f.lines || [])[0], alt = 'A coordinate plane from x = ' + numT(w.x0) + ' to ' + numT(w.x1) + ' and y = ' + numT(w.y0) + ' to ' + numT(w.y1) + (ys !== 1 ? ', the y-axis counting by ' + numT(ys) : '') +
    (story ? ', the axes named ' + f.xname + ' and ' + f.yname : '') + '. ' + (ln ? 'A line is drawn' + ((f.points || []).length && !f.bare ? ' through the marked points ' + f.points.map(P => E.pairT(P[0], P[1])).join(' and ') : '') + '.' : '') +
    (f.tri ? ' A slope triangle on the line has a horizontal side of ' + f.tri.run + ' and a vertical side of ' + f.tri.rise + '.' : '');
  const svg = '<svg class="fig plane" viewBox="' + vb.map(f1).join(' ') + '" style="max-width:' + Math.ceil(vb[2] * 1.12) + 'px" role="img" aria-label="' + esc(alt) + '" data-win="' + [w.x0, w.x1, w.y0, w.y1, ys].join(' ') + '" data-px="' + k.toFixed(4) + '">' + el.join('') + '</svg>';
  return { html: '<div class="qfig">' + svg + '</div>', k, w, boxes, segs, ticks };
}
/* ------------------------------------------------------------------ a two-row table: the x row over the y row, each named */
function table(f) {
  const cell = v => v == null ? '<td class="tblank"><span class="tbox" aria-label="blank"></span></td>' : '<td>' + E.M(nHtml(v)) + '</td>';
  const rows = f.rows.map(r => '<tr><th scope="row">' + (r.name.length === 1 ? E.M(E.vi(r.name)) : esc(r.name)) + '</th>' + r.vals.map(cell).join('') + '</tr>').join('');
  return { html: '<div class="qfig tabs"><table class="vt">' + rows + '</table></div>' };
}
/* ------------------------------------------------------------------ four small graphs, A to D, each on its own axes, the same scales */
/* a small graph 112 units across at most (Unit 10's ruling U10-3, 29 Nov 2026: at 128, an 8 by 8 graph was 164 units wide, and two
   across a 360 px phone drew its numbers at 11.4 px and its names at 13.6 px; at 148 units they are 12.6 px and 15 px) */
function small(g, w, L) {
  const nx = w.x1, ny = w.y1, k = Math.min(112 / nx, 150 / ny), PX = x => x * k, PY = y => (ny - y) * k, el = [], d = [];
  for (let i = 0; i <= nx; i++) d.push('M' + f1(i * k) + ' 0V' + f1(ny * k));
  for (let j = 0; j <= ny; j++) d.push('M0 ' + f1(j * k) + 'H' + f1(nx * k));
  el.push('<path class="gridln" d="' + d.join('') + '"/>');
  el.push('<line class="axis" x1="0" y1="' + f1(ny * k) + '" x2="' + f1(nx * k) + '" y2="' + f1(ny * k) + '"/><line class="axis" x1="0" y1="0" x2="0" y2="' + f1(ny * k) + '"/>');
  for (let x = 0; x <= nx; x += 2) el.push('<text class="tick" x="' + f1(PX(x)) + '" y="' + f1(ny * k + 12) + '">' + x + '</text>');
  for (let y = 2; y <= ny; y += 2) el.push('<text class="tick yt" x="-5" y="' + f1(PY(y)) + '">' + y + '</text>');
  el.push('<text class="axn" x="' + f1(nx * k + 9) + '" y="' + f1(ny * k) + '">x</text><text class="axn" x="0" y="-9">y</text>');
  const ww = { x0: 0, x1: nx, y0: 0, y1: ny };
  if (g.g === 'line') { const c = clip({ m: g.m, b: g.b }, ww); if (c) { const a = c[0].map(qnum), b = c[1].map(qnum);
    el.push('<line class="ln1" data-m="' + E.kstr(g.m) + '" data-b="' + E.kstr(g.b) + '" x1="' + f1(PX(a[0])) + '" y1="' + f1(PY(a[1])) + '" x2="' + f1(PX(b[0])) + '" y2="' + f1(PY(b[1])) + '"/>'); } }
  else if (g.g === 'curve') { const a = qnum(g.a), xe = Math.min(nx, Math.sqrt(ny / a)), pts = []; for (let i = 0; i <= 32; i++) { const x = xe * i / 32; pts.push(f1(PX(x)) + ' ' + f1(PY(a * x * x))); }
    el.push('<polyline class="ln1 crv" data-a="' + E.kstr(g.a) + '" points="' + pts.join(' ') + '"/>'); }
  else g.pts.forEach(P => el.push('<circle class="fdot" data-x="' + E.kstr(P[0]) + '" data-y="' + E.kstr(P[1]) + '" cx="' + f1(PX(qnum(P[0]))) + '" cy="' + f1(PY(qnum(P[1]))) + '" r="4"/>'));
  /* the graph in words, with its numbers (a screen reader's text, and the numbers a student reads off the grid): a line by two of its
     grid points, a curve by three, the dots by each */
  const grid = fn => { const o = []; for (let x = 0; x <= nx; x++) { const y = fn(Q(x)); if (E.isInt(y) && qnum(y) >= 0 && qnum(y) <= ny) o.push([Q(x), y]); } return o; };
  const and = ps => { const t = ps.map(P => E.pairT(P[0], P[1])); return t.length < 2 ? t.join('') : t.slice(0, -1).join(', ') + ' and ' + t[t.length - 1]; };
  const words = g.g === 'line' ? 'A straight line through ' + and(grid(x => yAt({ m: g.m, b: g.b }, x)).slice(0, 2)) : g.g === 'curve' ? 'A curve through ' + and(grid(x => qmul(qv(g.a), qmul(x, x))).slice(0, 3)) : 'The points ' + and(g.pts);
  return '<figure class="g4"><figcaption>Graph ' + L + '</figcaption><svg class="fig small" viewBox="' + [-22, -16, nx * k + 36, ny * k + 34].map(f1).join(' ') + '" aria-hidden="true" focusable="false" data-g="' + L + '" data-win="0 ' + nx + ' 0 ' + ny + ' 1" data-px="' + k.toFixed(4) + '">' + el.join('') + '</svg><span class="vh">' + esc(words) + '.</span></figure>';
}
function four(f) { return { html: '<div class="qfig four" role="group" aria-label="Four graphs, A to D, with the same scales">' + f.graphs.map((g, i) => small(g, f.w, 'ABCD'[i])).join('') + '</div>' }; }
const FIG = { plane, table, four };
function figModel(f) { return FIG[f.kind](f); }
function figHtml(f) { return f ? figModel(f).html : ''; }

/* ------------------------------------------------------------------ the help's pictures (help.js)
   Drawn as the kit's explain.js draws (svg.xsvg on a 280-unit canvas, labels .xt, the signal colors x1 teal solid, x2 orange dashed,
   x3 violet dotted), so every label reads at 12.5 px or more at 390 px in light and in dark (kit check/help_page.js). */
const r1 = v => Math.round(v * 10) / 10;
const TX = (x, y, s, cls, anchor) => '<text x="' + r1(x) + '" y="' + r1(y) + '" class="' + (cls || 'xt') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + esc(s) + '</text>';
const open = (w, h, label) => '<svg class="xsvg u10h" viewBox="0 0 ' + r1(w) + ' ' + r1(h) + '" role="img" aria-label="' + esc(label) + '">';
/* Lexend's advance widths in thousandths of an em, for " " to "~", "−", "·" and "÷" (the kit's vendor/fonts, read with fontTools,
   27 Nov 2026). Regular draws the weights to 500 and Bold 600 and over (the kit's @font-face), so a label's box is its text's own
   width and an even pad: the box hugs the text, the text centered on it (the kit's check/help_page.js part L) */
const LXC = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~−·÷';
const LXR = [280,236,412,678,624,839,739,205,366,366,387,591,267,394,228,557,607,500,548,529,620,568,557,542,579,551,228,262,524,566,524,511,965,700,681,679,748,614,602,766,761,478,642,732,599,864,793,782,634,782,695,624,576,740,715,996,685,660,659,403,557,403,579,690,500,633,630,535,634,586,393,649,595,278,265,568,251,921,595,615,631,630,403,479,384,605,573,800,562,581,484,411,231,411,510,580,228,597];
const LXB = [320,309,477,734,634,968,776,252,390,390,440,597,287,448,257,595,675,561,548,591,662,596,579,553,599,577,257,291,525,623,526,536,965,694,701,694,772,645,618,782,779,555,665,739,609,878,807,812,662,812,702,634,655,765,712,993,705,689,683,420,584,420,592,687,500,659,658,545,654,586,393,669,635,319,316,626,304,962,635,641,659,658,455,495,398,642,605,834,606,620,550,427,318,427,558,580,257,597];
const twL = (s, px, bold) => { let w = 0; for (const c of String(s)) { const i = LXC.indexOf(c); w += i < 0 ? 620 : (bold ? LXB : LXR)[i]; } return w * px / 1000; };
const LPAD = 4, lw = (s, px, bold) => twL(s, px, bold) + 2 * LPAD;
/* a coordinate plane for the help: the grid, the axes and their numbers, lines; on top what the help points at — marked points (color
   3, with their names), a slope triangle with its rise (color 1, solid) and run (color 2, dashed) named, a move from the start */
function helpPlane(o) {
  const w = o.w, ys = w.ys || 1, nx = w.x1 - w.x0, ny = (w.y1 - w.y0) / ys, story = !!o.story;
  const yNums = []; for (let j = 0; j <= ny; j++) yNums.push(numT(w.y0 + j * ys));
  const L = Math.max(story ? 46 : 32, Math.ceil(Math.max(...yNums.map(t => t.length * 15 * 0.58))) + 14), Rm = 18, top = story ? 40 : 18, W = 280, k = Math.min((W - L - Rm) / nx, 300 / ny), pw = nx * k, ph = ny * k, ox = L + (W - L - Rm - pw) / 2;
  const PX = x => ox + (x - w.x0) * k, PY = y => top + (w.y1 - y) / ys * k;
  /* every label is placed as a box that sits on no other label, no line and no side: the axes' numbers and letters first, then the
     slope triangle's two names (each on the side of its side that is clear), then the marked points' names (the first clear place
     around the point) — the help check reads every picture for labels that touch */
  const placed = [], segs = [], tb = (t, f) => String(t).length * f * 0.58 + 6;
  const clear = bx => placed.filter(z => meets(z, bx)).length + segs.filter(z => segHitsBox(z[0], z[1], z[2], z[3], bx)).length;
  let out = '', d = '';
  for (let i = 0; i <= nx; i++) d += 'M' + r1(PX(w.x0 + i)) + ' ' + top + 'V' + r1(top + ph);
  for (let j = 0; j <= ny; j++) d += 'M' + r1(ox) + ' ' + r1(top + j * k) + 'H' + r1(ox + pw);
  out += '<path class="xgrid" d="' + d + '"/>';
  if (w.y0 <= 0 && 0 <= w.y1) out += '<line class="xaxis" x1="' + r1(ox) + '" y1="' + r1(PY(0)) + '" x2="' + r1(ox + pw) + '" y2="' + r1(PY(0)) + '"/>';
  if (w.x0 <= 0 && 0 <= w.x1) out += '<line class="xaxis" x1="' + r1(PX(0)) + '" y1="' + top + '" x2="' + r1(PX(0)) + '" y2="' + r1(top + ph) + '"/>';
  /* a number every 1, 2, 5 or 10 squares: the fewest that keep the numbers apart (a number's width across, its height up) */
  const xw = Math.max(...Array.from({ length: nx + 1 }, (_, i) => numT(w.x0 + i).length * 15 * 0.58)) + 6;
  const sx = [1, 2, 5, 10].find(st => st * k >= xw) || 10, sy = [1, 2, 5, 10].find(st => st * k >= 18) || 10;
  for (let i = 0; i <= nx; i++) { const x = w.x0 + i; if (x % sx === 0) { const t = numT(x), bw = tb(t, 15); out += TX(PX(x), top + ph + 13, t, 'xtk tick', 'middle'); placed.push([PX(x) - bw / 2, top + ph + 5, bw, 16]); } }
  for (let j = 0; j <= ny; j++) { const y = w.y0 + j * ys; if (Math.round(y / ys) % sy === 0) { const t = numT(y), bw = tb(t, 15); out += TX(ox - 6, PY(y), t, 'xtk tick', 'end'); placed.push([ox - 6 - bw, PY(y) - 8, bw, 16]); } }
  /* the axes' letters at their ends; the x goes under its axis when the y would meet it (the origin at the window's top right) */
  const yBox = [PX(0) + 5, top - 8, 16, 20], xUp = [ox + pw + 2, PY(0) - 20, 16, 20], hasY = !story && w.x0 <= 0 && 0 <= w.x1, xBox = hasY && meets(xUp, yBox) ? [ox + pw + 2, PY(0) + 2, 16, 20] : xUp;
  if (!story && w.y0 <= 0 && 0 <= w.y1) { out += TX(xBox[0] + 2, xBox[1] + 10, 'x', 'xt xsm', 'start'); placed.push(xBox); }
  if (hasY) { out += TX(PX(0) + 7, top + 2, 'y', 'xt xsm', 'start'); placed.push(yBox); }
  (o.lines || []).forEach((l, i) => { const c = clip(l, w, l.from, l.to); if (!c) return; const a = c[0].map(qnum), b = c[1].map(qnum);
    segs.push([PX(a[0]), PY(a[1]), PX(b[0]), PY(b[1])]);
    out += '<line class="' + (l.cls || (i ? 'ln2' : 'ln1')) + '" data-m="' + E.kstr(qv(l.m)) + '" data-b="' + E.kstr(qv(l.b)) + '" x1="' + r1(PX(a[0])) + '" y1="' + r1(PY(a[1])) + '" x2="' + r1(PX(b[0])) + '" y2="' + r1(PY(b[1])) + '"/>'; });
  const lab = (bx, t, cls) => { placed.push(bx); return '<rect class="xlabbg" x="' + r1(bx[0]) + '" y="' + r1(bx[1]) + '" width="' + r1(bx[2]) + '" height="' + r1(bx[3]) + '" rx="5"/>' + TX(bx[0] + bx[2] / 2, bx[1] + bx[3] / 2, t, cls, 'middle'); };
  /* the first candidate that is on the plane and clear; none, and the name is left off (the side keeps its color and its line
     style, which the caption names; a point's coordinates are in the question's own words) */
  const pick = (cands, inside) => cands.find(bx => inside(bx) && !clear(bx)) || null;
  const onPlane = bx => bx[0] >= ox - 4 && bx[0] + bx[2] <= W - 1 && bx[1] >= top - 6 && bx[1] + bx[3] <= top + ph + 4;
  if (o.tri) { const p = o.tri.p.map(qnum), q = o.tri.q.map(qnum), cx = PX(q[0]), cy = PY(p[1]), x0 = PX(p[0]), ry = PY(q[1]);
    out += '<line class="xside xs2" x1="' + r1(x0) + '" y1="' + r1(cy) + '" x2="' + r1(cx) + '" y2="' + r1(cy) + '"/><line class="xside xs1" x1="' + r1(cx) + '" y1="' + r1(cy) + '" x2="' + r1(cx) + '" y2="' + r1(ry) + '"/>';
    const sides = [[x0, cy, cx, cy], [cx, cy, cx, ry]];
    /* the run's name over or under its side (outside the triangle first), the rise's beside its side (outside first) */
    if (o.tri.run) { const bw = lw(o.tri.run, 19, true), mid = (x0 + cx) / 2, up = q[1] < p[1], cands = [];
      [up ? cy - 30 : cy + 6, up ? cy + 6 : cy - 30, up ? cy - 54 : cy + 30, up ? cy + 30 : cy - 54].forEach(yy => [0, -bw / 2 - 4, bw / 2 + 4].forEach(dx => cands.push([mid - bw / 2 + dx, yy, bw, 24])));
      segs.push(sides[1]); const bx = pick(cands, onPlane); segs.pop(); if (bx) out += lab(bx, o.tri.run, 'xt xf2'); }
    if (o.tri.rise) { const bw = lw(o.tri.rise, 19, true), mid = (cy + ry) / 2, left = q[0] < p[0], cands = [];
      [left ? cx - 7 - bw : cx + 7, left ? cx + 7 : cx - 7 - bw].forEach(xx => [0, -26, 26, -50, 50].forEach(dy => cands.push([xx, mid - 12 + dy, bw, 24])));
      segs.push(sides[0]); const bx = pick(cands, onPlane); segs.pop(); if (bx) out += lab(bx, o.tri.rise, 'xt xf1'); }
    segs.push(sides[0], sides[1]); }
  (o.dots || []).forEach(p => { out += '<circle class="xpt" cx="' + r1(PX(qnum(p[0]))) + '" cy="' + r1(PY(qnum(p[1]))) + '" r="4.5"/>'; });
  (o.marks || []).forEach(mk => { const mx = PX(qnum(mk.x)), my = PY(qnum(mk.y));
    out += '<circle class="xmark" data-x="' + E.kstr(qv(mk.x)) + '" data-y="' + E.kstr(qv(mk.y)) + '" cx="' + r1(mx) + '" cy="' + r1(my) + '" r="6"/>';
    if (mk.t) { const bw = lw(mk.t, 17.5, false), R0 = [9, -34], L0 = [-9 - bw, -34], R1 = [9, 10], L1 = [-9 - bw, 10];
      const off = (mk.left ? [L0, L1, R0, R1] : mk.below ? [R1, L1, R0, L0] : mx < ox + pw * 0.55 ? [R0, L0, R1, L1] : [L0, R0, L1, R1])
        .concat([[12, -12], [-12 - bw, -12], [9, -60], [-9 - bw, -60], [9, 36], [-9 - bw, 36], [-bw / 2, -40], [-bw / 2, 16]]);
      const cands = off.map(([dx, dy]) => [mx + dx, my + dy, bw, 24]);
      const bx = pick(cands, onPlane); if (bx) out += lab(bx, mk.t, 'xt xsm xf3'); else if (mk.keep) out += lab(cands.find(onPlane) || cands[0], mk.t, 'xt xsm xf3'); } });
  let h = top + ph + 28;
  if (story && o.names) { out += TX(ox + pw / 2, h + 4, o.names[0], 'xt xsm', 'middle'); out += TX(4, 14, o.names[1], 'xt xsm', 'start'); h += 22; }
  /* the window and the scale ride on the svg, so a check reads every line and mark back onto its numbers */
  return open(W, h, o.label).replace(/>$/, ' data-win="' + [w.x0, w.x1, w.y0, w.y1, ys].join(' ') + '" data-k="' + k.toFixed(4) + '" data-ox="' + ox.toFixed(4) + '" data-top="' + top + '">') + out + '</svg>';
}
/* a table for the help: rows named, values in cells; a column may be boxed (color 3, dotted) or added (x = 0, with "?"); brackets
   under the x row and over the y row between two columns, named (the change in x in color 2, the change in y in color 1) */
function tabPic(o) {
  const n = o.xs.length, rh = 32, y0 = o.over ? 34 : 6, tw0 = (s, f) => String(s).length * f * 0.58;
  const txt = v => v == null ? '?' : typeof v === 'string' ? v : numT(qnum(qv(v))), vals = o.xs.concat(o.ys).map(txt);
  const nf = o.names.some(nm => nm.length > 4) ? (Math.max(...o.names.map(nm => tw0(nm, 17.5))) + 12 > 90 ? 15 : 17.5) : 19;
  const head = Math.max(58, Math.ceil(Math.max(...o.names.map(nm => tw0(nm, nf)))) + 12);
  let vf = [19, 17.5, 15].find(f => head + n * Math.max(36, Math.max(...vals.map(v => tw0(v, f))) + 10) + 2 <= 280) || 15;
  const cw0 = Math.max(36, Math.max(...vals.map(v => tw0(v, vf))) + 10), W = Math.max(280, Math.ceil(head + n * cw0 + 2)), cw = (W - head - 2) / n;
  const ncls = nf === 19 ? 'xt' : nf === 17.5 ? 'xt xsm' : 'xt xs15', vcls = vf === 19 ? 'xt' : vf === 17.5 ? 'xt xsm' : 'xt xs15';
  let out = '';
  if (o.hi != null) out += '<rect class="xhi" x="' + r1(head + o.hi * cw + 1) + '" y="' + r1(y0 - 2) + '" width="' + r1(cw - 2) + '" height="' + r1(2 * rh + 4) + '" rx="4"/>';
  [[o.names[0], o.xs], [o.names[1], o.ys]].forEach(([nm, vals], j) => { const yy = y0 + j * rh;
    out += '<rect class="xcell xhead" x="1" y="' + yy + '" width="' + (head - 1) + '" height="' + rh + '"/>' + TX(head / 2, yy + rh / 2, nm, ncls, 'middle');
    vals.forEach((v, i) => { const xx = head + i * cw;
      out += '<rect class="xcell" x="' + r1(xx) + '" y="' + yy + '" width="' + r1(cw) + '" height="' + rh + '"/>' + TX(xx + cw / 2, yy + rh / 2, txt(v), vcls + (o.hi === i && j ? ' xf3' : ''), 'middle'); }); });
  const cx = i => head + i * cw + cw / 2;
  let h = y0 + 2 * rh + 6;
  (o.arcs || []).forEach(a => { const x1 = cx(a.i), x2 = cx(a.j), below = a.row === 'x';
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
/* two similar slope triangles side by side: the small one's sides named with numbers, the larger one's known side and its "?" */
function triPair(o) {
  /* the larger triangle twice the small one (the card's 3, 5 and 6, 10 to scale); the unit square s chosen so both, their gap and
     their labels fit the 280-unit canvas whatever the rise and run (a run of 6 used to run the larger one off the picture) */
  const W = 280, a = o.a, b = o.b, k2 = 2, s = Math.min(18, (W - 20 - 44 - 36) / (b * (1 + k2)), 120 / (a * k2)), H = 24 + a * s * k2 + 40;
  let out = '';
  /* the line runs on 12 units past each corner along itself (a steep triangle's line, 10 across, used to run off the picture) */
  const ux = 12 * b / Math.hypot(a, b), uy = 12 * a / Math.hypot(a, b);
  const draw = (x0, sc, run, rise) => { const bx = x0, by = H - 34, ex = bx + b * s * sc, ey = by - a * s * sc;
    out += '<line class="ln1" x1="' + r1(bx - ux) + '" y1="' + r1(by + uy) + '" x2="' + r1(ex + ux) + '" y2="' + r1(ey - uy) + '"/>';
    out += '<line class="xside xs2" x1="' + r1(bx) + '" y1="' + r1(by) + '" x2="' + r1(ex) + '" y2="' + r1(by) + '"/><line class="xside xs1" x1="' + r1(ex) + '" y1="' + r1(by) + '" x2="' + r1(ex) + '" y2="' + r1(ey) + '"/>';
    out += TX((bx + ex) / 2, by + 18, run, 'xt xf2', 'middle') + TX(ex + 8, (by + ey) / 2, rise, 'xt xf1', 'start'); };
  draw(20, 1, String(o.run), String(o.rise));
  draw(20 + b * s + 44, k2, o.bigRun, o.bigRise);
  /* the two triangles' sides as drawn (rise, run; the larger's rise, run), for the checks */
  return open(W, H, o.label).replace(/>$/, ' data-tri="' + esc([o.rise, o.run, o.bigRise, o.bigRun].join(',')) + '">') + out + '</svg>';
}
/* a story's first steps as a small table: x 0, 1, 2 and y the start, the start plus the rate, … with "+1" and "+rate" brackets */
function stepPic(o) { return tabPic({ xs: o.xs, ys: o.ys, names: o.names, arcs: o.arcs, label: o.label, over: true }); }
const api = { figModel, figHtml, clip, plane, table, four, small, helpPlane, tabPic, threePic, triPair, stepPic };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Fig = api;
})(this);
