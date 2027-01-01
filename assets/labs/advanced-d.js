/* Advanced labs, set D (olympiad + university). Vanilla JS, no network, no storage, no eval. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
    readout = L.readout, line = L.line, clamp = L.clamp, fmt = L.fmt, t = L.t;
  var uid = 0;

  function txt(p, x, y, s, extra) {
    var a = { x: x, y: y, 'class': 'lbl', style: 'font-size:12px' };
    for (var k in extra) a[k] = extra[k];
    var e = svgEl('text', a, p); e.textContent = s; return e;
  }
  function controls(root) { return html('div', { 'class': 'controls' }, root); }
  function select(root, label, opts, cb) {
    var id = 'add-sel' + (++uid);
    var w = html('div', { 'class': 'ctl' }, root);
    html('label', { 'for': id }, w, label);
    var sel = html('select', { id: id }, w);
    for (var i = 0; i < opts.length; i++) html('option', { value: i }, sel, opts[i]);
    sel.addEventListener('change', function () { cb(+sel.value); });
    return sel;
  }
  function clickable(el, label, cb) {
    el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); el.setAttribute('aria-label', label);
    el.style.cursor = 'pointer';
    el.addEventListener('click', cb);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cb(); } });
  }
  function arrow(g, x1, y1, x2, y2, col, w) {
    svgEl('line', { x1: x1, y1: y1, x2: x2, y2: y2, style: 'stroke:' + col + ';stroke-width:' + (w || 2.5) }, g);
    var a = Math.atan2(y2 - y1, x2 - x1), s = 8;
    svgEl('polygon', { points: x2 + ',' + y2 + ' ' + (x2 - s * Math.cos(a - 0.4)) + ',' + (y2 - s * Math.sin(a - 0.4)) + ' ' + (x2 - s * Math.cos(a + 0.4)) + ',' + (y2 - s * Math.sin(a + 0.4)), style: 'fill:' + col }, g);
  }
  function r2(x) { return fmt(x, 2); }
  var PAL = ['#4a90c2', '#d9822b', '#3f9a64', '#b25fa8', '#c9a227', '#d45b5b'];

  /* ================= Functional equation f(x+y) = f(x)+f(y) ================= */
  L.labs['add-cauchy'] = function (root) {
    var T = t({
      fr: { fn: 'Fonction f', x: 'x', y: 'y', add: 'additive : f(x+y) = f(x)+f(y)', non: 'non additive pour ce couple (x, y)',
        r: function (x, y, a, b, d, v) { return 'f(x+y) = f(' + x + ' + ' + y + ') = ' + a + ' · f(x) + f(y) = ' + b + ' · écart = ' + d + ' → ' + v; },
        d: 'Graphe de f avec les points x, y et x+y' },
      en: { fn: 'Function f', x: 'x', y: 'y', add: 'additive: f(x+y) = f(x)+f(y)', non: 'not additive for this pair (x, y)',
        r: function (x, y, a, b, d, v) { return 'f(x+y) = f(' + x + ' + ' + y + ') = ' + a + ' · f(x) + f(y) = ' + b + ' · gap = ' + d + ' → ' + v; },
        d: 'Graph of f with the points x, y and x+y' }
    });
    var fs = [
      { nm: 'f(x) = 2x', f: function (x) { return 2 * x; } },
      { nm: 'f(x) = −x/2', f: function (x) { return -x / 2; } },
      { nm: 'f(x) = 2x + 1', f: function (x) { return 2 * x + 1; } },
      { nm: 'f(x) = x²/4', f: function (x) { return x * x / 4; } },
      { nm: 'f(x) = |x|', f: Math.abs }
    ];
    var cur = 0, x = 1, y = 2, ctl = controls(root);
    select(ctl, T.fn, fs.map(function (o) { return o.nm; }), function (i) { cur = i; update(); });
    slider(ctl, T.x, -3, 3, 0.5, x, function (v) { x = v; update(); });
    slider(ctl, T.y, -3, 3, 0.5, y, function (v) { y = v; update(); });
    var svg = frame(root, 400, 300, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function X(v) { return 200 + v * 31; }
    function Y(v) { return clamp(150 - v * 11, 6, 294); }
    function update() {
      g.textContent = ''; var f = fs[cur].f;
      line(g, 10, 150, 390, 150, 'axis'); line(g, 200, 5, 200, 295, 'axis');
      var pts = []; for (var i = 0; i <= 120; i++) { var u = -6 + 12 * i / 120; pts.push(X(u).toFixed(1) + ',' + Y(f(u)).toFixed(1)); }
      svgEl('polyline', { points: pts.join(' '), fill: 'none', 'class': 'curve' }, g);
      [[x, PAL[0], 'x'], [y, PAL[1], 'y'], [x + y, PAL[2], 'x+y']].forEach(function (p) {
        svgEl('circle', { cx: X(p[0]), cy: Y(f(p[0])), r: 6, style: 'fill:' + p[1] }, g);
        txt(g, X(p[0]) + 8, Y(f(p[0])) - 8, p[2]);
      });
      var a = f(x + y), b = f(x) + f(y), d = Math.abs(a - b);
      out.textContent = T.r(fmt(x, 1), fmt(y, 1), r2(a), r2(b), r2(d), d < 1e-9 ? T.add : T.non);
    }
    update();
  };

  /* ================= Cauchy–Schwarz in the plane ================= */
  L.labs['add-cs'] = function (root) {
    var T = t({
      fr: { d: 'Deux vecteurs a et b du plan',
        r: function (l, rr, df, c, eq) { return '(a·b)² = ' + l + ' · |a|²|b|² = ' + rr + ' · écart = (a₁b₂ − a₂b₁)² = ' + df + ' · cos θ = ' + c + (eq ? ' → égalité : a et b sont colinéaires' : ' → inégalité stricte'); } },
      en: { d: 'Two vectors a and b in the plane',
        r: function (l, rr, df, c, eq) { return '(a·b)² = ' + l + ' · |a|²|b|² = ' + rr + ' · gap = (a₁b₂ − a₂b₁)² = ' + df + ' · cos θ = ' + c + (eq ? ' → equality: a and b are collinear' : ' → strict inequality'); } }
    });
    var a = [2, 1], b = [1, 3], ctl = controls(root);
    ['a₁', 'a₂', 'b₁', 'b₂'].forEach(function (nm, i) {
      slider(ctl, nm, -4, 4, 0.5, [a[0], a[1], b[0], b[1]][i], function (v) { if (i < 2) a[i] = v; else b[i - 2] = v; update(); });
    });
    var svg = frame(root, 320, 320, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function update() {
      g.textContent = ''; line(g, 10, 160, 310, 160, 'axis'); line(g, 160, 10, 160, 310, 'axis');
      arrow(g, 160, 160, 160 + 35 * a[0], 160 - 35 * a[1], PAL[0]); txt(g, 160 + 35 * a[0] + 6, 160 - 35 * a[1] - 6, 'a');
      arrow(g, 160, 160, 160 + 35 * b[0], 160 - 35 * b[1], PAL[1]); txt(g, 160 + 35 * b[0] + 6, 160 - 35 * b[1] - 6, 'b');
      var dot = a[0] * b[0] + a[1] * b[1], na = a[0] * a[0] + a[1] * a[1], nb = b[0] * b[0] + b[1] * b[1];
      var cr = a[0] * b[1] - a[1] * b[0], c = na * nb > 0 ? dot / Math.sqrt(na * nb) : 0;
      out.textContent = T.r(r2(dot * dot), r2(na * nb), r2(cr * cr), r2(c), cr === 0);
    }
    update();
  };

  /* ================= Graphs: degrees, Euler, trees ================= */
  L.labs['add-graph'] = function (root) {
    var T = t({
      fr: { g: 'Graphe', d: 'Un graphe : cliquez (ou Entrée) sur une arête pour la retirer ou la remettre',
        names: ['Triangle avec pendant', 'Cycle C₅', 'K₄ (complet)', 'Arbre', 'Maison', 'K₅ (complet)'],
        r: function (V, E, s, odd, conn, eul, tree) { return 'sommets = ' + V + ' · arêtes = ' + E + ' · somme des degrés = ' + s + ' = 2 × ' + E + ' · sommets de degré impair : ' + odd + ' · ' + conn + ' · ' + eul + ' · ' + tree; },
        con: 'connexe', ncon: 'non connexe', c0: 'circuit eulérien (tous degrés pairs)', c2: 'chemin eulérien (2 sommets impairs)', cn: 'pas de chemin eulérien', tr: 'c’est un arbre (connexe, arêtes = sommets − 1)', nt: 'pas un arbre' },
      en: { g: 'Graph', d: 'A graph: click (or press Enter on) an edge to remove or restore it',
        names: ['Triangle with a pendant', 'Cycle C₅', 'K₄ (complete)', 'Tree', 'House', 'K₅ (complete)'],
        r: function (V, E, s, odd, conn, eul, tree) { return 'vertices = ' + V + ' · edges = ' + E + ' · sum of degrees = ' + s + ' = 2 × ' + E + ' · odd-degree vertices: ' + odd + ' · ' + conn + ' · ' + eul + ' · ' + tree; },
        con: 'connected', ncon: 'not connected', c0: 'Euler circuit (all degrees even)', c2: 'Euler path (2 odd vertices)', cn: 'no Euler path', tr: 'it is a tree (connected, edges = vertices − 1)', nt: 'not a tree' }
    });
    var G = [
      { p: [[80, 200], [200, 200], [140, 100], [290, 200]], e: [[0, 1], [1, 2], [2, 0], [1, 3]] },
      { p: [[200, 30], [310, 110], [270, 230], [130, 230], [90, 110]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] },
      { p: [[100, 50], [300, 50], [300, 220], [100, 220]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]] },
      { p: [[200, 40], [110, 120], [290, 120], [60, 210], [160, 210], [340, 210]], e: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]] },
      { p: [[200, 30], [300, 100], [300, 220], [100, 220], [100, 100]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [1, 4]] },
      { p: [[200, 30], [320, 120], [275, 240], [125, 240], [80, 120]], e: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]] }
    ];
    var cur = 0, off = {}, ctl = controls(root);
    select(ctl, T.g, T.names, function (i) { cur = i; off = {}; update(); });
    var svg = frame(root, 400, 270, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function update() {
      g.textContent = ''; var gr = G[cur], n = gr.p.length, deg = [], adj = [], i, E = 0;
      for (i = 0; i < n; i++) { deg.push(0); adj.push([]); }
      gr.e.forEach(function (e, k) {
        var on = !off[k], a = gr.p[e[0]], b = gr.p[e[1]];
        var ln = svgEl('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], style: 'stroke:' + (on ? 'var(--fg)' : '#999') + ';stroke-width:' + (on ? 3 : 1.5) + ';' + (on ? '' : 'stroke-dasharray:4 4') }, g);
        var hit = svgEl('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], style: 'stroke:transparent;stroke-width:18' }, g);
        clickable(hit, (on ? 'remove' : 'restore') + ' edge ' + (e[0] + 1) + '-' + (e[1] + 1), function () { off[k] = !off[k]; update(); });
        void ln;
        if (on) { deg[e[0]]++; deg[e[1]]++; adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); E++; }
      });
      gr.p.forEach(function (p, v) {
        svgEl('circle', { cx: p[0], cy: p[1], r: 15, style: 'fill:' + PAL[deg[v] % 2 ? 1 : 0] + ';stroke:var(--fg)' }, g);
        txt(g, p[0], p[1] + 4, String(deg[v]), { 'text-anchor': 'middle', style: 'font-size:13px;fill:#fff;font-weight:bold' });
      });
      var odd = deg.filter(function (d) { return d % 2; }).length, s = deg.reduce(function (a, b) { return a + b; }, 0);
      function comp(pred) {
        var vs = []; for (var v = 0; v < n; v++) if (pred(v)) vs.push(v);
        if (!vs.length) return true;
        var seen = {}, st = [vs[0]]; seen[vs[0]] = 1;
        while (st.length) { var u = st.pop(); adj[u].forEach(function (w) { if (!seen[w]) { seen[w] = 1; st.push(w); } }); }
        return vs.every(function (v) { return seen[v]; });
      }
      var conn = comp(function () { return true; }), connE = comp(function (v) { return deg[v] > 0; });
      var eul = connE && odd === 0 ? T.c0 : connE && odd === 2 ? T.c2 : T.cn;
      out.textContent = T.r(n, E, s, odd, conn ? T.con : T.ncon, eul, conn && E === n - 1 ? T.tr : T.nt);
    }
    update();
  };

  /* ================= Double counting: divisors grid ================= */
  L.labs['add-double'] = function (root) {
    var T = t({
      fr: { n: 'N', d: 'Tableau d × m : une case est colorée quand d divise m',
        r: function (N, rows, cols, tot) { return 'N = ' + N + ' · en comptant par lignes : Σ ⌊N/d⌋ = ' + rows + ' · en comptant par colonnes : Σ τ(m) = ' + cols + ' · nombre de cases colorées = ' + tot; } },
      en: { n: 'N', d: 'd × m table: a cell is coloured when d divides m',
        r: function (N, rows, cols, tot) { return 'N = ' + N + ' · counting by rows: Σ ⌊N/d⌋ = ' + rows + ' · counting by columns: Σ τ(m) = ' + cols + ' · number of coloured cells = ' + tot; } }
    });
    var N = 8, ctl = controls(root);
    slider(ctl, T.n, 2, 20, 1, N, function (v) { N = Math.round(v); update(); });
    var svg = frame(root, 400, 400, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function update() {
      g.textContent = ''; var c = 300 / N, x0 = 40, y0 = 20, d, m, tot = 0, rows = 0, cols = 0, fs = Math.min(12, Math.max(8, c * 0.55));
      for (d = 1; d <= N; d++) {
        var rs = 0;
        for (m = 1; m <= N; m++) {
          var on = m % d === 0; if (on) { rs++; tot++; }
          svgEl('rect', { x: x0 + (m - 1) * c, y: y0 + (d - 1) * c, width: c, height: c, style: 'fill:' + (on ? PAL[0] : 'transparent') + ';fill-opacity:.7;stroke:var(--fg);stroke-opacity:.25' }, g);
        }
        rows += rs; txt(g, x0 + N * c + 6, y0 + (d - 0.35) * c, String(rs), { style: 'font-size:' + fs + 'px;fill:' + PAL[1] });
        txt(g, x0 - 5, y0 + (d - 0.35) * c, String(d), { 'text-anchor': 'end', style: 'font-size:' + fs + 'px' });
      }
      for (m = 1; m <= N; m++) {
        var cs = 0; for (d = 1; d <= N; d++) if (m % d === 0) cs++;
        cols += cs; txt(g, x0 + (m - 0.5) * c, y0 + N * c + 15, String(cs), { 'text-anchor': 'middle', style: 'font-size:' + fs + 'px;fill:' + PAL[2] });
        txt(g, x0 + (m - 0.5) * c, y0 - 6, String(m), { 'text-anchor': 'middle', style: 'font-size:' + fs + 'px' });
      }
      out.textContent = T.r(N, rows, cols, tot);
    }
    update();
  };

  /* ================= Power of a point ================= */
  L.labs['add-power'] = function (root) {
    var T = t({
      fr: { d: 'Cercle, point P et deux sécantes issues de P', a1: 'Angle de la droite 1 (°)', a2: 'Angle de la droite 2 (°)',
        miss: 'la droite ne coupe pas le cercle',
        r: function (p, q, pw, inside) { return 'PA·PB = ' + p + ' · PC·PD = ' + q + ' · |PO² − R²| = ' + pw + (inside ? ' · P est à l’intérieur du cercle' : ' · P est à l’extérieur du cercle'); } },
      en: { d: 'A circle, a point P and two secants through P', a1: 'Angle of line 1 (°)', a2: 'Angle of line 2 (°)',
        miss: 'the line misses the circle',
        r: function (p, q, pw, inside) { return 'PA·PB = ' + p + ' · PC·PD = ' + q + ' · |PO² − R²| = ' + pw + (inside ? ' · P is inside the circle' : ' · P is outside the circle'); } }
    });
    var P = [4, 1], th = [20, 160], R = 3, ctl = controls(root);
    slider(ctl, 'P x', -6, 6, 0.5, P[0], function (v) { P[0] = v; update(); });
    slider(ctl, 'P y', -4, 4, 0.5, P[1], function (v) { P[1] = v; update(); });
    slider(ctl, T.a1, 0, 179, 1, th[0], function (v) { th[0] = v; update(); });
    slider(ctl, T.a2, 0, 179, 1, th[1], function (v) { th[1] = v; update(); });
    var svg = frame(root, 400, 300, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function X(x) { return 200 + 30 * x; } function Y(y) { return 150 - 30 * y; }
    function update() {
      g.textContent = '';
      svgEl('circle', { cx: X(0), cy: Y(0), r: 30 * R, 'class': 'circ', fill: 'none' }, g);
      svgEl('circle', { cx: X(0), cy: Y(0), r: 3, style: 'fill:var(--fg)' }, g); txt(g, X(0) + 6, Y(0) + 14, 'O');
      var pw = P[0] * P[0] + P[1] * P[1] - R * R, prods = [], names = [['A', 'B'], ['C', 'D']];
      th.forEach(function (deg, k) {
        var u = [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)], col = PAL[k];
        svgEl('line', { x1: X(P[0] - 12 * u[0]), y1: Y(P[1] - 12 * u[1]), x2: X(P[0] + 12 * u[0]), y2: Y(P[1] + 12 * u[1]), style: 'stroke:' + col + ';stroke-width:1.5' }, g);
        var b = u[0] * P[0] + u[1] * P[1], disc = b * b - pw;
        if (disc < 0) { prods.push(T.miss); return; }
        var s = Math.sqrt(disc), t1 = -b - s, t2 = -b + s;
        [t1, t2].forEach(function (tt, j) {
          var px = P[0] + tt * u[0], py = P[1] + tt * u[1];
          svgEl('circle', { cx: X(px), cy: Y(py), r: 5, style: 'fill:' + col }, g); txt(g, X(px) + 7, Y(py) - 7, names[k][j]);
        });
        prods.push(r2(Math.abs(t1 * t2)));
      });
      svgEl('circle', { cx: X(P[0]), cy: Y(P[1]), r: 5, style: 'fill:var(--fg)' }, g); txt(g, X(P[0]) + 7, Y(P[1]) + 16, 'P');
      out.textContent = T.r(prods[0], prods[1], r2(Math.abs(pw)), pw < 0);
    }
    update();
  };

  /* ================= Numerical series ================= */
  L.labs['add-series'] = function (root) {
    var T = t({
      fr: { s: 'Série', n: 'Nombre de termes N', d: 'Sommes partielles S_N de la série',
        r: function (N, S, a, q, lim) { return 'N = ' + N + ' · S_N = ' + S + ' · a_N = ' + a + ' · a_{N+1}/a_N = ' + q + ' · ' + lim; },
        cv: function (l) { return 'la série converge (somme ' + l + ')'; }, dv: 'la série diverge' },
      en: { s: 'Series', n: 'Number of terms N', d: 'Partial sums S_N of the series',
        r: function (N, S, a, q, lim) { return 'N = ' + N + ' · S_N = ' + S + ' · a_N = ' + a + ' · a_{N+1}/a_N = ' + q + ' · ' + lim; },
        cv: function (l) { return 'the series converges (sum ' + l + ')'; }, dv: 'the series diverges' }
    });
    function fact(n) { var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; }
    var ss = [
      { nm: 'Σ 1/2ⁿ', a: function (n) { return Math.pow(0.5, n); }, lim: 1, ls: '1' },
      { nm: 'Σ 0,9ⁿ', a: function (n) { return Math.pow(0.9, n); }, lim: 9, ls: '9' },
      { nm: 'Σ 1/n²', a: function (n) { return 1 / (n * n); }, lim: Math.PI * Math.PI / 6, ls: 'π²/6 ≈ 1,645' },
      { nm: 'Σ 1/n!', a: function (n) { return 1 / fact(Math.min(n, 170)); }, lim: Math.E - 1, ls: 'e − 1 ≈ 1,718' },
      { nm: 'Σ 1/n', a: function (n) { return 1 / n; }, lim: null },
      { nm: 'Σ 1/√n', a: function (n) { return 1 / Math.sqrt(n); }, lim: null },
      { nm: 'Σ (−1)ⁿ⁺¹/n', a: function (n) { return (n % 2 ? 1 : -1) / n; }, lim: Math.LN2, ls: 'ln 2 ≈ 0,693' }
    ];
    var cur = 4, N = 20, ctl = controls(root), MAXN = 200;
    select(ctl, T.s, ss.map(function (o) { return o.nm; }), function (i) { cur = i; update(); }).value = String(cur);
    slider(ctl, T.n, 1, MAXN, 1, N, function (v) { N = Math.round(v); update(); });
    var svg = frame(root, 400, 280, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function update() {
      g.textContent = ''; var o = ss[cur], S = [], s = 0, n, mx = 0;
      for (n = 1; n <= MAXN; n++) { s += o.a(n); S.push(s); if (s > mx) mx = s; }
      var ym = mx * 1.1;
      function X(k) { return 30 + (k - 1) / (MAXN - 1) * 350; }
      function Y(v) { return 250 - v / ym * 225; }
      line(g, 30, 250, 385, 250, 'axis'); line(g, 30, 250, 30, 20, 'axis');
      if (o.lim !== null) {
        svgEl('line', { x1: 30, y1: Y(o.lim), x2: 385, y2: Y(o.lim), style: 'stroke:#d45b5b;stroke-dasharray:5 3;stroke-width:1.5' }, g);
        txt(g, 385, Y(o.lim) - 5, o.ls, { 'text-anchor': 'end', style: 'font-size:11px;fill:#d45b5b' });
      }
      var pts = []; for (n = 1; n <= N; n++) pts.push(X(n).toFixed(1) + ',' + Y(S[n - 1]).toFixed(1));
      svgEl('polyline', { points: pts.join(' '), fill: 'none', 'class': 'curve' }, g);
      svgEl('circle', { cx: X(N), cy: Y(S[N - 1]), r: 5, style: 'fill:' + PAL[1] }, g);
      txt(g, 30, 268, '1'); txt(g, 385, 268, String(MAXN), { 'text-anchor': 'end' });
      var aN = o.a(N), q = aN !== 0 ? o.a(N + 1) / aN : 0;
      out.textContent = T.r(N, fmt(S[N - 1], 4), fmt(aN, 5), fmt(q, 4), o.lim === null ? T.dv : T.cv(fmt(o.lim, 4)));
    }
    update();
  };

  /* ================= Basis of R² ================= */
  L.labs['add-basis'] = function (root) {
    var T = t({
      fr: { d: 'Vecteurs u, v et w dans le plan, avec les combinaisons αu + βv',
        ind: function (det, a, b) { return 'det(u, v) = ' + det + ' ≠ 0 : (u, v) est une base de ℝ². Coordonnées de w : w = ' + a + ' u + ' + b + ' v'; },
        dep: function (det) { return 'det(u, v) = ' + det + ' : u et v sont colinéaires (liés) : ils n’engendrent qu’une droite, ce n’est pas une base.'; } },
      en: { d: 'Vectors u, v and w in the plane, with the combinations αu + βv',
        ind: function (det, a, b) { return 'det(u, v) = ' + det + ' ≠ 0: (u, v) is a basis of ℝ². Coordinates of w: w = ' + a + ' u + ' + b + ' v'; },
        dep: function (det) { return 'det(u, v) = ' + det + ': u and v are collinear (dependent): they span only a line, so this is not a basis.'; } }
    });
    var u = [2, 0], v = [1, 2], w = [3, 3], ctl = controls(root);
    slider(ctl, 'u₁', -4, 4, 0.5, u[0], function (q) { u[0] = q; update(); });
    slider(ctl, 'u₂', -4, 4, 0.5, u[1], function (q) { u[1] = q; update(); });
    slider(ctl, 'v₁', -4, 4, 0.5, v[0], function (q) { v[0] = q; update(); });
    slider(ctl, 'v₂', -4, 4, 0.5, v[1], function (q) { v[1] = q; update(); });
    slider(ctl, 'w₁', -4, 4, 0.5, w[0], function (q) { w[0] = q; update(); });
    slider(ctl, 'w₂', -4, 4, 0.5, w[1], function (q) { w[1] = q; update(); });
    var svg = frame(root, 320, 320, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function X(x) { return 160 + 30 * x; } function Y(y) { return 160 - 30 * y; }
    function update() {
      g.textContent = ''; line(g, 5, 160, 315, 160, 'axis'); line(g, 160, 5, 160, 315, 'axis');
      for (var a = -5; a <= 5; a++) for (var b = -5; b <= 5; b++) {
        var px = a * u[0] + b * v[0], py = a * u[1] + b * v[1];
        if (Math.abs(px) <= 5 && Math.abs(py) <= 5) svgEl('circle', { cx: X(px), cy: Y(py), r: 2, style: 'fill:#888' }, g);
      }
      arrow(g, 160, 160, X(u[0]), Y(u[1]), PAL[0]); txt(g, X(u[0]) + 6, Y(u[1]) - 6, 'u');
      arrow(g, 160, 160, X(v[0]), Y(v[1]), PAL[1]); txt(g, X(v[0]) + 6, Y(v[1]) - 6, 'v');
      arrow(g, 160, 160, X(w[0]), Y(w[1]), PAL[2]); txt(g, X(w[0]) + 6, Y(w[1]) - 6, 'w');
      var det = u[0] * v[1] - u[1] * v[0];
      out.textContent = det === 0 ? T.dep(r2(det)) : T.ind(r2(det), r2((w[0] * v[1] - w[1] * v[0]) / det), r2((u[0] * w[1] - u[1] * w[0]) / det));
    }
    update();
  };

  /* ================= Eigenvectors of a 2×2 matrix ================= */
  L.labs['add-eigen'] = function (root) {
    var T = t({
      fr: { th: 'Direction de v (°)', pre: ['Étirement', 'Symétrique [[2,1],[1,2]]', 'Rotation 40°', 'Cisaillement', 'Triangulaire [[3,1],[0,2]]'],
        d: 'Le vecteur v (bleu) et son image Av (orange)',
        re: function (l1, l2, par) { return 'valeurs propres : λ₁ = ' + l1 + ', λ₂ = ' + l2 + ' · ' + par; },
        cx: function (par) { return 'pas de valeur propre réelle (discriminant < 0) · ' + par; },
        p: 'Av est parallèle à v : v est (presque) un vecteur propre', np: 'Av n’est pas parallèle à v' },
      en: { th: 'Direction of v (°)', pre: ['Stretch', 'Symmetric [[2,1],[1,2]]', 'Rotation 40°', 'Shear', 'Triangular [[3,1],[0,2]]'],
        d: 'The vector v (blue) and its image Av (orange)',
        re: function (l1, l2, par) { return 'eigenvalues: λ₁ = ' + l1 + ', λ₂ = ' + l2 + ' · ' + par; },
        cx: function (par) { return 'no real eigenvalue (discriminant < 0) · ' + par; },
        p: 'Av is parallel to v: v is (almost) an eigenvector', np: 'Av is not parallel to v' }
    });
    var m = [2, 0, 0, 1], th = 30, ctl = controls(root), sl = [];
    ['a', 'b', 'c', 'd'].forEach(function (nm, i) { sl.push(slider(ctl, nm, -2, 2, 0.1, m[i], function (v) { m[i] = Math.round(v * 10) / 10; update(); })); });
    var ths = slider(ctl, T.th, 0, 360, 1, th, function (v) { th = v; update(); });
    var pc = controls(root);
    var pre = [[2, 0, 0, 1], [2, 1, 1, 2], [0.766, -0.643, 0.643, 0.766], [1, 1, 0, 1], [3, 1, 0, 2]];
    T.pre.forEach(function (nm, i) {
      button(pc, nm, function () { m = pre[i].slice(); for (var k = 0; k < 4; k++) { sl[k].input.value = m[k]; sl[k].out.textContent = fmt(m[k]); } update(); });
    });
    var svg = frame(root, 320, 320, T.d), out = readout(root), g = svgEl('g', {}, svg), s = 35;
    function update() {
      g.textContent = ''; line(g, 5, 160, 315, 160, 'axis'); line(g, 160, 5, 160, 315, 'axis');
      svgEl('circle', { cx: 160, cy: 160, r: s, fill: 'none', 'class': 'circ' }, g);
      var a = m[0], b = m[1], c = m[2], d = m[3], tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
      var ev = [];
      if (disc >= -1e-12) {
        var sq = Math.sqrt(Math.max(disc, 0));
        [(tr - sq) / 2, (tr + sq) / 2].forEach(function (lam) {
          var cands = [[b, lam - a], [lam - d, c]], vv = null;
          cands.forEach(function (q) { if (!vv && Math.hypot(q[0], q[1]) > 1e-9) vv = q; });
          if (!vv) vv = Math.abs(lam - a) < 1e-9 ? [1, 0] : [0, 1];
          var n = Math.hypot(vv[0], vv[1]); ev.push({ lam: lam, v: [vv[0] / n, vv[1] / n] });
        });
        ev.forEach(function (e) {
          svgEl('line', { x1: 160 - 150 * e.v[0], y1: 160 + 150 * e.v[1], x2: 160 + 150 * e.v[0], y2: 160 - 150 * e.v[1], style: 'stroke:#3f9a64;stroke-dasharray:6 4;stroke-width:1.5' }, g);
        });
      }
      var vx = Math.cos(th * Math.PI / 180), vy = Math.sin(th * Math.PI / 180), ax = a * vx + b * vy, ay = c * vx + d * vy;
      var cross = vx * ay - vy * ax, par = Math.abs(cross) < 0.03 * Math.max(1, Math.hypot(ax, ay));
      arrow(g, 160, 160, 160 + s * ax, 160 - s * ay, PAL[1]); arrow(g, 160, 160, 160 + s * vx, 160 - s * vy, PAL[0]);
      txt(g, 160 + s * vx + 6, 160 - s * vy - 6, 'v'); txt(g, 160 + s * ax + 6, 160 - s * ay + 12, 'Av');
      var pt = par ? T.p : T.np;
      out.textContent = disc >= -1e-12 ? T.re(r2(ev[0].lam), r2(ev[1].lam), pt) + ' · tr = ' + r2(tr) + ', det = ' + r2(det) : T.cx(pt) + ' · tr = ' + r2(tr) + ', det = ' + r2(det);
    }
    void ths;
    update();
  };

  /* ================= Bayes ================= */
  L.labs['add-bayes'] = function (root) {
    var T = t({
      fr: { p: 'Prévalence (%)', se: 'Sensibilité (%)', fp: 'Faux positifs (%)', d: 'Sur 10 000 personnes : malades, tests positifs',
        pop: 'Population', pos: 'Tests positifs', sick: 'malades', well: 'sains', tp: 'vrais positifs', fpl: 'faux positifs',
        r: function (tp, f, post) { return 'Sur 10 000 personnes : ' + tp + ' vrais positifs et ' + f + ' faux positifs · P(malade | test positif) = ' + post + ' %'; } },
      en: { p: 'Prevalence (%)', se: 'Sensitivity (%)', fp: 'False positives (%)', d: 'Out of 10,000 people: sick, positive tests',
        pop: 'Population', pos: 'Positive tests', sick: 'sick', well: 'healthy', tp: 'true positives', fpl: 'false positives',
        r: function (tp, f, post) { return 'Out of 10,000 people: ' + tp + ' true positives and ' + f + ' false positives · P(sick | positive test) = ' + post + ' %'; } }
    });
    var p = 1, se = 95, fp = 5, ctl = controls(root);
    slider(ctl, T.p, 0.1, 50, 0.1, p, function (v) { p = v; update(); });
    slider(ctl, T.se, 50, 100, 1, se, function (v) { se = v; update(); });
    slider(ctl, T.fp, 0, 30, 0.5, fp, function (v) { fp = v; update(); });
    var svg = frame(root, 400, 170, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var sick = 10000 * p / 100, tp = sick * se / 100, f = (10000 - sick) * fp / 100, post = 100 * tp / (tp + f);
      var w1 = Math.max(2, 360 * p / 100);
      txt(g, 20, 18, T.pop + ' : 10 000');
      svgEl('rect', { x: 20, y: 25, width: 360, height: 28, style: 'fill:' + PAL[3] + ';fill-opacity:.35;stroke:var(--fg)' }, g);
      svgEl('rect', { x: 20, y: 25, width: w1, height: 28, style: 'fill:' + PAL[5] }, g);
      txt(g, 20, 70, T.sick + ' = ' + fmt(sick, 0) + ' · ' + T.well + ' = ' + fmt(10000 - sick, 0), { style: 'font-size:11px' });
      txt(g, 20, 100, T.pos + ' : ' + fmt(tp + f, 0));
      var w2 = 360 * tp / (tp + f);
      svgEl('rect', { x: 20, y: 107, width: 360, height: 28, style: 'fill:' + PAL[1] + ';stroke:var(--fg)' }, g);
      svgEl('rect', { x: 20, y: 107, width: w2, height: 28, style: 'fill:' + PAL[2] }, g);
      txt(g, 20, 154, T.tp + ' = ' + fmt(tp, 0) + ' (' + fmt(post, 1) + ' %) · ' + T.fpl + ' = ' + fmt(f, 0), { style: 'font-size:11px' });
      out.textContent = T.r(fmt(tp, 0), fmt(f, 0), fmt(post, 1));
    }
    update();
  };

  /* ================= Dihedral group ================= */
  L.labs['add-dihedral'] = function (root) {
    var T = t({
      fr: { n: 'Polygone', names: ['Triangle (D₃)', 'Carré (D₄)'], rot: 'Rotation r (1/n de tour)', ref: 'Symétrie s (axe vertical)', reset: 'Remise à zéro',
        d: 'Polygone aux sommets numérotés ; les positions sont fixes',
        r: function (arr, nm, ord, seen, tot) { return 'Sommets lus de la position du haut dans le sens horaire : ' + arr + ' · élément : ' + nm + ' · ordre ' + ord + ' · éléments atteints : ' + seen + ' sur ' + tot; },
        idn: 'identité e', rt: function (k) { return 'rotation r^' + k; }, rf: function (k) { return 'symétrie (r^' + k + ' puis s)'; } },
      en: { n: 'Polygon', names: ['Triangle (D₃)', 'Square (D₄)'], rot: 'Rotation r (1/n of a turn)', ref: 'Reflection s (vertical axis)', reset: 'Reset',
        d: 'A polygon with numbered vertices; the positions are fixed',
        r: function (arr, nm, ord, seen, tot) { return 'Vertices read from the top position clockwise: ' + arr + ' · element: ' + nm + ' · order ' + ord + ' · elements reached: ' + seen + ' of ' + tot; },
        idn: 'identity e', rt: function (k) { return 'rotation r^' + k; }, rf: function (k) { return 'reflection (r^' + k + ' then s)'; } }
    });
    var n = 3, arr = [0, 1, 2], seen = {}, ctl = controls(root);
    function key() { return arr.join(''); }
    function gcd(a, b) { return b ? gcd(b, a % b) : a; }
    function init() { arr = []; for (var i = 0; i < n; i++) arr.push(i); seen = {}; seen[key()] = 1; }
    init();
    select(ctl, T.n, T.names, function (i) { n = i + 3; init(); update(); });
    var bc = controls(root);
    button(bc, T.rot, function () { var o = arr.slice(); arr = o.map(function (_, i) { return o[(i - 1 + n) % n]; }); seen[key()] = 1; update(); });
    button(bc, T.ref, function () { var o = arr.slice(); arr = o.map(function (_, i) { return o[(n - i) % n]; }); seen[key()] = 1; update(); });
    button(bc, T.reset, function () { init(); update(); });
    var svg = frame(root, 300, 300, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function name() {
      var k;
      for (k = 0; k < n; k++) { var okr = true; for (var i = 0; i < n; i++) if (arr[i] !== ((i - k) % n + n) % n) okr = false;
        if (okr) return k === 0 ? [T.idn, 1] : [T.rt(k), n / gcd(n, k)]; }
      for (k = 0; k < n; k++) { var okf = true; for (var j = 0; j < n; j++) if (arr[j] !== (((-j - k) % n) + n) % n) okf = false;
        if (okf) return [T.rf(k), 2]; }
      return ['?', 0];
    }
    function update() {
      g.textContent = '';
      var pts = [];
      for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + 2 * Math.PI * i / n; pts.push([150 + 100 * Math.cos(a), 150 + 100 * Math.sin(a)]); }
      svgEl('polygon', { points: pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' '), style: 'fill:#4a90c2;fill-opacity:.15;stroke:var(--fg);stroke-width:2' }, g);
      line(g, 150, 15, 150, 285, 'grid');
      pts.forEach(function (p, i) {
        svgEl('circle', { cx: p[0], cy: p[1], r: 17, style: 'fill:' + PAL[arr[i]] + ';stroke:var(--fg)' }, g);
        txt(g, p[0], p[1] + 5, String(arr[i] + 1), { 'text-anchor': 'middle', style: 'font-size:15px;fill:#fff;font-weight:bold' });
      });
      var nm = name();
      out.textContent = T.r(arr.map(function (v) { return v + 1; }).join(' '), nm[0], nm[1], Object.keys(seen).length, 2 * n);
    }
    update();
  };

  /* ================= Taylor polynomials ================= */
  L.labs['add-taylor'] = function (root) {
    var T = t({
      fr: { f: 'Fonction', n: 'Degré n', x: 'Point x', d: 'Fonction (noir) et polynôme de Taylor en 0 (orange)',
        r: function (n, tn, f, e) { return 'n = ' + n + ' · Tₙ(x) = ' + tn + ' · f(x) = ' + f + ' · erreur |f(x) − Tₙ(x)| = ' + e; } },
      en: { f: 'Function', n: 'Degree n', x: 'Point x', d: 'Function (black) and Taylor polynomial at 0 (orange)',
        r: function (n, tn, f, e) { return 'n = ' + n + ' · Tₙ(x) = ' + tn + ' · f(x) = ' + f + ' · error |f(x) − Tₙ(x)| = ' + e; } }
    });
    function fact(k) { var f = 1; for (var i = 2; i <= k; i++) f *= i; return f; }
    var fs = [
      { nm: 'eˣ', f: Math.exp, c: function (k) { return 1 / fact(k); }, a: -4, b: 3, yl: 12 },
      { nm: 'sin x', f: Math.sin, c: function (k) { return k % 2 ? (((k - 1) / 2) % 2 ? -1 : 1) / fact(k) : 0; }, a: -6, b: 6, yl: 3 },
      { nm: 'cos x', f: Math.cos, c: function (k) { return k % 2 ? 0 : ((k / 2) % 2 ? -1 : 1) / fact(k); }, a: -6, b: 6, yl: 3 },
      { nm: 'ln(1 + x)', f: function (x) { return Math.log(1 + x); }, c: function (k) { return k === 0 ? 0 : (k % 2 ? 1 : -1) / k; }, a: -0.95, b: 1.5, yl: 3 },
      { nm: '1/(1 − x)', f: function (x) { return 1 / (1 - x); }, c: function () { return 1; }, a: -1.5, b: 0.95, yl: 6 }
    ];
    var cur = 1, n = 3, x = 1, ctl = controls(root), xs;
    select(ctl, T.f, fs.map(function (o) { return o.nm; }), function (i) {
      cur = i; x = Math.max(fs[i].a, Math.min(fs[i].b, x)); xs.input.min = fs[i].a; xs.input.max = fs[i].b; xs.input.value = x; xs.out.textContent = fmt(x); update();
    }).value = String(cur);
    slider(ctl, T.n, 0, 12, 1, n, function (v) { n = Math.round(v); update(); });
    xs = slider(ctl, T.x, fs[cur].a, fs[cur].b, 0.05, x, function (v) { x = v; update(); });
    var svg = frame(root, 400, 300, T.d), out = readout(root), g = svgEl('g', {}, svg);
    function Tn(o, u) { var s = 0; for (var k = 0; k <= n; k++) s += o.c(k) * Math.pow(u, k); return s; }
    function update() {
      g.textContent = ''; var o = fs[cur];
      function X(u) { return 20 + (u - o.a) / (o.b - o.a) * 360; }
      function Y(v) { return clamp(150 - v / o.yl * 135, 5, 295); }
      line(g, 20, 150, 380, 150, 'axis'); if (o.a < 0 && o.b > 0) line(g, X(0), 5, X(0), 295, 'axis');
      var p1 = [], p2 = [], i, u;
      for (i = 0; i <= 240; i++) { u = o.a + (o.b - o.a) * i / 240; p1.push(X(u).toFixed(1) + ',' + Y(o.f(u)).toFixed(1)); p2.push(X(u).toFixed(1) + ',' + Y(Tn(o, u)).toFixed(1)); }
      svgEl('polyline', { points: p2.join(' '), fill: 'none', style: 'stroke:' + PAL[1] + ';stroke-width:2.5' }, g);
      svgEl('polyline', { points: p1.join(' '), fill: 'none', 'class': 'curve' }, g);
      svgEl('circle', { cx: X(x), cy: Y(o.f(x)), r: 5, style: 'fill:var(--fg)' }, g);
      svgEl('circle', { cx: X(x), cy: Y(Tn(o, x)), r: 5, style: 'fill:' + PAL[1] }, g);
      out.textContent = T.r(n, fmt(Tn(o, x), 5), fmt(o.f(x), 5), fmt(Math.abs(o.f(x) - Tn(o, x)), 5));
    }
    update();
  };
})();
