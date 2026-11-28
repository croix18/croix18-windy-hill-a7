/* Every question of one set with all its help — Hints 1 and 2, the worked solution, the walkthrough, each modelled mistake typed and
   what the coach says, each wrong choice's reason, a line to graph's named wrong lines, and the all-multiple-choice paper's wrong
   answers — for reading the page as a student meets it.   node show_set.js [set=4821] [questions, e.g. 3,8,16]   (not a check) */
const D = __dirname + '/';
const E = require(D + 'engine.js'), C = require(D + 'coach.js'), U = require(D + 'unit.js'), W = C.Walk;
const plain = h => String(h == null ? '' : h).replace(/<span class="fr"><span class="nu">((?:(?!<\/?span\b)[\s\S])*)<\/span><span class="de">((?:(?!<\/?span\b)[\s\S])*)<\/span><\/span>/g, '($1/$2)').replace(/<svg[\s\S]*?<\/svg>/g, '[picture]').replace(/<figcaption>/g, ' [caption: ').replace(/<\/figcaption>/g, ']')
  .replace(/<span class="xdef"[^>]*>[\s\S]*?<\/span>/g, '').replace(/<table[\s\S]*?<\/table>/g, '[table]').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/ /g, ' ');
const seed = +process.argv[2] || 4821, only = (process.argv[3] || '').split(',').filter(Boolean).map(Number);
const walkOut = st => (st || []).forEach((s, i) => console.log('    ' + (i + 1) + '. ' + plain(s.ask) + (s.opts ? ' [' + s.opts.map(o => (o.ok ? '*' : '') + plain(o.label) + (o.why ? ' {' + plain(o.why) + '}' : '')).join(' | ') + ']' : ' → ' + E.numStr(s.ans) + '  (hint: ' + plain(s.hint) + ')')));
const rungs = (x, type, ctx) => { const r = U.rungs(x, type, ctx) || {}; console.log('  HINT 1: ' + plain(r.notice)); if (r.first) console.log('  HINT 2: ' + plain(r.first.say) + (r.first.ex ? '   [' + plain(r.first.ex) + ']' : '')); };
const tableOf = f => f && f.kind === 'table' ? '  TABLE: ' + f.rows.map(r => r.name + ' | ' + r.vals.map(v => v == null ? '▢' : E.numStr(v)).join(' ')).join('  //  ') : '';
const figOf = f => !f ? '' : f.kind === 'table' ? tableOf(f) : f.kind === 'plane' ? '  GRAPH: window x ' + f.w.x0 + '…' + f.w.x1 + ', y ' + f.w.y0 + '…' + f.w.y1 + ' by ' + (f.w.ys || 1) + (f.xname ? ' (' + f.xname + ' / ' + f.yname + ')' : '') + '; lines ' + (f.lines || []).map(l => E.lineT(l)).join(', ') + '; points ' + (f.points || []).map(P => E.pairT(P[0], P[1])).join(' ') + (f.tri ? '; triangle rise ' + f.tri.rise + ' run ' + f.tri.run : '')
  : '  FOUR GRAPHS on 0…' + f.w.x1 + ' by 0…' + f.w.y1 + ': ' + f.graphs.map((g, i) => 'ABCD'[i] + ' ' + (g.g === 'line' ? 'line ' + E.lineT(g) : g.g === 'curve' ? 'curve y = ' + E.numStr(g.a) + 'x²' : 'dots ' + g.pts.map(P => E.pairT(P[0], P[1])).join(' ')) + (g.ok ? ' (key)' : '')).join('; ');
const G = U.generate(seed); let q = 0;
G.sections.forEach(sec => { console.log('\n================ ' + sec.title); sec.items.forEach(it => { q++; if (only.length && only.indexOf(q) < 0) return;
  console.log('\n######## Q' + q + ': ' + plain(it.stem)); const fo = figOf(it.fig); if (fo) console.log(fo);
  if (it.type === 'mc' || it.type === 'multi') {
    it.opts.forEach((o, i) => console.log('   ' + 'ABCDE'[i] + ((Array.isArray(it.correct) ? it.correct.includes(i) : it.correct === i) ? '*' : ' ') + ' ' + plain(o)));
    rungs(it, it.type);
    console.log('  HINT 3:'); U.solution(it, it.type).forEach(l => console.log('    - ' + plain(l.say)));
    console.log('  WALK:'); walkOut(U.walk(it, it.type));
    if (it.type === 'mc') it.opts.forEach((o, k) => { if (k !== it.correct) console.log('  WRONG ' + 'ABCD'[k] + ': ' + plain(U.judge.mc(it, k).what[0])); });
    else it.opts.forEach((o, k) => { if (!it.correct.includes(k)) console.log('  WRONG ' + 'ABCDE'[k] + ': ' + plain(U.view.why(it, k))); });
    return; }
  E.partsOf(it).forEach(p => {
    const ctx = { prevOk: true };
    if (p.kind === 'mc') { console.log(' -- (' + p.label + ') ' + plain(p.stem) + '   KEY: ' + p.opts[p.correct]); p.opts.forEach((o, k) => console.log('      ' + 'ABCD'[k] + (k === p.correct ? '*' : ' ') + ' ' + o));
      rungs(p, 'mc'); console.log('  HINT 3:'); U.solution(p, 'mc').forEach(l => console.log('    - ' + plain(l.say) + (l.ex ? '   [' + plain(l.ex) + ']' : '')));
      console.log('  WALK:'); walkOut(U.walk(p, 'mc'));
      p.opts.forEach((o, k) => { if (k !== p.correct) console.log('  WRONG ' + 'ABCD'[k] + ': ' + plain(U.judge.mc(p, k).what[0])); }); return; }
    if (p.kind === 'lgraph') { console.log(' -- (' + (p.label || '-') + ') ' + plain(U.view.line(p)) + '   GRID x ' + p.grid.x + ' y ' + p.grid.y + ' by ' + p.grid.ys + (p.domain ? ' domain ' + p.domain : '') + '   KEY: ' + plain(U.view.key(p)) + '   keyText ' + U.keyText(p));
      rungs(p, 'lgraph', ctx); console.log('  HINT 3:'); U.solution(p, 'lgraph', ctx).forEach(l => console.log('    - ' + plain(l.say)));
      console.log('  WALK:'); walkOut(U.walk(p, 'lgraph', ctx));
      C.lgWrongs(p).forEach(z => console.log('  WRONG LINE ' + E.lineT(z) + ': ' + plain(U.judge.lgraph(p, 'slope', [[0, E.kstr(z.b)], [1, E.kstr(E.qadd(z.m, z.b))]], ctx))));
      console.log('  ALL-MC LINES: ' + JSON.stringify(U.choices(p))); return; }
    const B = U.view.boxes(p), kt = U.keyText(p);
    console.log(' -- (' + (p.label || '-') + ') ' + plain(U.view.line(p)) + '   ' + plain(U.view.pre(p)) + ' ▢ ' + plain(U.view.unit(p)) + '   KEY: ' + plain(U.view.key(p)) + '   typed: ' + (B ? B.map((b, k) => plain(b.pre || '') + ' [' + kt[k] + ']').join('  ') : kt));
    rungs(p, 'text', ctx);
    console.log('  HINT 3:'); U.solution(p, 'text', ctx).forEach(l => console.log('    - ' + plain(l.say) + (l.ex ? '   [' + plain(l.ex) + ']' : '')));
    console.log('  WALK:'); walkOut(U.walk(p, 'text', ctx));
    const fam = C.F[p.fam];
    if (p.kind === 'start') { fam.models(p).forEach(m => console.log('  MISTAKE [' + E.kstr(m.v) + '][no]: ' + plain(U.judge.text(p, [E.kstr(m.v), 'no']).what[0])));
      console.log('  MISTAKE [key][flip]: ' + plain(U.judge.text(p, [kt[0], kt[1] === 'yes' ? 'no' : 'yes']).what[0])); }
    else if (p.kind === 'tab') fam.models(p).forEach(m => console.log('  MISTAKE ' + m.vs.map(E.kstr).join(', ') + ': ' + plain(U.judge.text(p, m.vs.map(E.kstr)).what[0])));
    else if (p.kind === 'eq') fam.models(p).forEach(z => console.log('  MISTAKE ' + E.lineType(z, p.x) + ': ' + plain(U.judge.text(p, E.lineType(z, p.x)).what[0])));
    else fam.models(p).forEach(m => console.log('  MISTAKE ' + E.kstr(m.v) + ': ' + plain(U.judge.text(p, E.kstr(m.v)).what[0])));
    console.log('  ALL-MC WRONG: ' + U.choices(p).map(plain).join(' | '));
  });
}); });
