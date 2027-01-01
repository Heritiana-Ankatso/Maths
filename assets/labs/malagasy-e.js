/* Figures of the Malagasy lessons, batch e (prefix mge-). Vanilla JS, no network, no storage, no eval. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame, readout = L.readout,
    line = L.line, fmt = L.fmt, t = L.t, labs = L.labs;
  var RAD = Math.PI / 180;

  function text(svg, s, x, y, anchor, size, color) {
    var e = svgEl('text', { x: x, y: y, 'class': 'lbl', 'text-anchor': anchor || 'middle' }, svg);
    if (size) e.style.fontSize = size + 'px';
    if (color) e.style.fill = color;
    e.textContent = s; return e;
  }
  function stroke(e, color, w, dash, fill) {
    e.style.stroke = color; e.style.strokeWidth = w || 2; e.style.fill = fill || 'none';
    if (dash) e.style.strokeDasharray = dash; return e;
  }
  function circle(g, x, y, r, cls) { return svgEl('circle', { cx: x, cy: y, r: r, 'class': cls || 'pt' }, g); }
  function num(v, d) { return fmt(Math.abs(v) < 1e-9 ? 0 : v, d === undefined ? 2 : d); }
  function setSlider(s, v) { s.input.value = v; s.out.textContent = fmt(v); }
  function gridLines(g, ox, oy, k, xr, yr, W, H) {
    var i;
    for (i = xr[0]; i <= xr[1]; i++) line(g, ox + i * k, 0, ox + i * k, H, i === 0 ? 'axis' : 'grid');
    for (i = yr[0]; i <= yr[1]; i++) line(g, 0, oy - i * k, W, oy - i * k, i === 0 ? 'axis' : 'grid');
  }
  function polyPts(arr, ox, oy, k) { return arr.map(function (p) { return (ox + p[0] * k).toFixed(1) + ',' + (oy - p[1] * k).toFixed(1); }).join(' '); }

  /* ---------- 1. angles and parallels ---------- */
  labs['mge-angles'] = function (root) {
    var T = t({
      fr: { a: 'Angle α de la sécante (°)', d: 'Inclinaison de la droite du bas (°)', alt: 'Deux droites coupées par une sécante, avec les angles correspondants et alternes-internes marqués',
        out: function (a, d, c1, c2, i1, i2, co) {
          return 'α = ' + a + '° · correspondants : ' + c1 + '° et ' + c2 + '° · alternes-internes : ' + i1 + '° et ' + i2 + '° · co-internes : ' + (180 - a) + '° + ' + c2 + '° = ' + co + '° · ' +
            (d === 0 ? 'les droites sont parallèles : angles égaux, co-internes supplémentaires.' : 'les droites ne sont pas parallèles (écart ' + d + '°).'); } },
      mg: { a: 'Zoro α an’ny sécante (°)', d: 'Fiolahan’ny tsipika ambany (°)', alt: 'Tsipika roa tapahin’ny sécante misy zoro correspondants sy alterne-interne voamarika',
        out: function (a, d, c1, c2, i1, i2, co) {
          return 'α = ' + a + '° · correspondants : ' + c1 + '° sy ' + c2 + '° · alterne-interne : ' + i1 + '° sy ' + i2 + '° · co-internes : ' + (180 - a) + '° + ' + c2 + '° = ' + co + '° · ' +
            (d === 0 ? 'mifanitsy ny tsipika : mitovy ny zoro, 180° ny fitambaran’ny co-internes.' : 'tsy mifanitsy ny tsipika (elanelana ' + d + '°).'); } },
      en: { a: 'Angle α of the transversal (°)', d: 'Tilt of the bottom line (°)', alt: 'Two lines cut by a transversal with corresponding and alternate interior angles marked',
        out: function (a, d, c1, c2, i1, i2, co) {
          return 'α = ' + a + '° · corresponding: ' + c1 + '° and ' + c2 + '° · alternate interior: ' + i1 + '° and ' + i2 + '° · co-interior: ' + (180 - a) + '° + ' + c2 + '° = ' + co + '° · ' +
            (d === 0 ? 'the lines are parallel: equal angles, co-interior angles add to 180°.' : 'the lines are not parallel (difference ' + d + '°).'); } }
    });
    var st = { a: 60, d: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 230, y1 = 60, Q = [200, 170];
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function pt(c, r, a) { return [c[0] + r * Math.cos(a * RAD), c[1] - r * Math.sin(a * RAD)]; }
    function arc(c, r, a0, a1, color, label) {
      var p0 = pt(c, r, a0), p1 = pt(c, r, a1);
      var e = svgEl('path', { d: 'M' + p0[0].toFixed(1) + ',' + p0[1].toFixed(1) + ' A' + r + ',' + r + ' 0 0 0 ' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1) }, g);
      stroke(e, color, 3);
      var m = pt(c, r + 16, (a0 + a1) / 2);
      text(g, label + '°', m[0], m[1] + 4, 'middle', 12, color);
    }
    function update() {
      g.textContent = '';
      var a = st.a, d = st.d, s = (Q[1] - y1) / Math.sin(a * RAD);
      var P = [Q[0] + s * Math.cos(a * RAD), y1];
      stroke(line(g, 0, y1, W, y1), 'var(--fg)', 2);
      var q0 = pt(Q, -260, d), q1 = pt(Q, 260, d);
      stroke(line(g, q0[0], q0[1], q1[0], q1[1]), 'var(--fg)', 2);
      var e0 = [P[0] + (P[0] - Q[0]) * 0.3, P[1] + (P[1] - Q[1]) * 0.3], e1 = [Q[0] - (P[0] - Q[0]) * 0.3, Q[1] - (P[1] - Q[1]) * 0.3];
      stroke(line(g, e0[0], e0[1], e1[0], e1[1]), 'var(--mute)', 2, '6 4');
      var c1 = a, c2 = a - d, i1 = 180 - a, i2 = 180 - a + d;
      arc(P, 24, 0, a, 'var(--accent)', c1);
      arc(Q, 24, d, a, 'var(--accent)', c2);
      arc(P, 24, a - 180, 0, 'var(--accent2)', i1);
      arc(Q, 24, a, 180 + d, 'var(--accent2)', i2);
      circle(g, P[0], P[1], 3.5); circle(g, Q[0], Q[1], 3.5);
      out.textContent = T.out(a, d, c1, c2, i1, i2, 180 - d);
    }
    slider(ctl, T.a, 30, 150, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.d, -25, 25, 1, st.d, function (v) { st.d = v; update(); });
    update();
  };

  /* ---------- 2. coordinates and distance ---------- */
  labs['mge-dist'] = function (root) {
    var T = t({
      fr: { xa: 'Abscisse de A', ya: 'Ordonnée de A', xb: 'Abscisse de B', yb: 'Ordonnée de B', alt: 'Repère avec deux points A et B et le triangle rectangle de côtés horizontal et vertical',
        out: function (A, B, dx, dy, s, d, M) { return 'A' + A + ' · B' + B + ' · Δx = ' + dx + ', Δy = ' + dy + ' · AB² = ' + dx + '² + ' + dy + '² = ' + s + ' · AB = ' + d + ' · milieu de [AB] : ' + M; } },
      mg: { xa: 'Abscisse an’ny A', ya: 'Ordonnée an’ny A', xb: 'Abscisse an’ny B', yb: 'Ordonnée an’ny B', alt: 'Repère misy teboka A sy B ary telozoro mahitsizoro manana lafiny mitsivalana sy mitsangana',
        out: function (A, B, dx, dy, s, d, M) { return 'A' + A + ' · B' + B + ' · Δx = ' + dx + ', Δy = ' + dy + ' · AB² = ' + dx + '² + ' + dy + '² = ' + s + ' · AB = ' + d + ' · afovoan’ny [AB] : ' + M; } },
      en: { xa: 'x of A', ya: 'y of A', xb: 'x of B', yb: 'y of B', alt: 'Coordinate grid with two points A and B and the right triangle with horizontal and vertical sides',
        out: function (A, B, dx, dy, s, d, M) { return 'A' + A + ' · B' + B + ' · Δx = ' + dx + ', Δy = ' + dy + ' · AB² = ' + dx + '² + ' + dy + '² = ' + s + ' · AB = ' + d + ' · midpoint of [AB]: ' + M; } }
    });
    var st = { xa: -3, ya: -2, xb: 3, yb: 4 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 340, H = 340, k = 20, ox = 170, oy = 170;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function P(x, y) { return [ox + x * k, oy - y * k]; }
    function update() {
      g.textContent = '';
      gridLines(g, ox, oy, k, [-8, 8], [-8, 8], W, H);
      var a = P(st.xa, st.ya), b = P(st.xb, st.yb), c = P(st.xb, st.ya);
      stroke(line(g, a[0], a[1], c[0], c[1]), 'var(--mute)', 2, '5 4');
      stroke(line(g, c[0], c[1], b[0], b[1]), 'var(--mute)', 2, '5 4');
      stroke(line(g, a[0], a[1], b[0], b[1]), 'var(--accent)', 3);
      var m = P((st.xa + st.xb) / 2, (st.ya + st.yb) / 2);
      circle(g, m[0], m[1], 4, 'pt2');
      circle(g, a[0], a[1], 5); circle(g, b[0], b[1], 5);
      text(g, 'A', a[0] + 9, a[1] - 7, 'start', 14); text(g, 'B', b[0] + 9, b[1] - 7, 'start', 14);
      var dx = st.xb - st.xa, dy = st.yb - st.ya, s = dx * dx + dy * dy, r = Math.sqrt(s);
      var dtxt = Math.abs(r - Math.round(r)) < 1e-9 ? String(Math.round(r)) : '√' + s + ' ≈ ' + num(r, 2);
      out.textContent = T.out('(' + st.xa + ' ; ' + st.ya + ')', '(' + st.xb + ' ; ' + st.yb + ')', dx, dy, s, dtxt,
        '(' + num((st.xa + st.xb) / 2, 1) + ' ; ' + num((st.ya + st.yb) / 2, 1) + ')');
    }
    slider(ctl, T.xa, -8, 8, 1, st.xa, function (v) { st.xa = v; update(); });
    slider(ctl, T.ya, -8, 8, 1, st.ya, function (v) { st.ya = v; update(); });
    slider(ctl, T.xb, -8, 8, 1, st.xb, function (v) { st.xb = v; update(); });
    slider(ctl, T.yb, -8, 8, 1, st.yb, function (v) { st.yb = v; update(); });
    update();
  };

  /* ---------- 3. central symmetry ---------- */
  labs['mge-central'] = function (root) {
    var T = t({
      fr: { ox: 'Centre O : abscisse', oy: 'Centre O : ordonnée', px: 'Point P : abscisse', py: 'Point P : ordonnée', alt: 'Repère avec le centre O, le point P, son symétrique P′ et le triangle ABC et son image',
        out: function (O, P, Q, im, ab, ab2) { return 'O' + O + ' · P' + P + ' → P′' + Q + ' (milieu de [PP′] = O) · A′' + im[0] + ', B′' + im[1] + ', C′' + im[2] + ' · AB = ' + ab + ', A′B′ = ' + ab2; } },
      mg: { ox: 'Afovoana O : abscisse', oy: 'Afovoana O : ordonnée', px: 'Teboka P : abscisse', py: 'Teboka P : ordonnée', alt: 'Repère misy afovoana O, teboka P, ny symétrique P′ ary ny telozoro ABC sy ny sariny',
        out: function (O, P, Q, im, ab, ab2) { return 'O' + O + ' · P' + P + ' → P′' + Q + ' (afovoan’ny [PP′] = O) · A′' + im[0] + ', B′' + im[1] + ', C′' + im[2] + ' · AB = ' + ab + ', A′B′ = ' + ab2; } },
      en: { ox: 'Centre O: x', oy: 'Centre O: y', px: 'Point P: x', py: 'Point P: y', alt: 'Coordinate grid with centre O, point P, its image P′ and triangle ABC with its image',
        out: function (O, P, Q, im, ab, ab2) { return 'O' + O + ' · P' + P + ' → P′' + Q + ' (midpoint of [PP′] = O) · A′' + im[0] + ', B′' + im[1] + ', C′' + im[2] + ' · AB = ' + ab + ', A′B′ = ' + ab2; } }
    });
    var st = { ox: 1, oy: 1, px: 3, py: -2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 340, H = 340, k = 17, o = 170;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var TRI = [[1, 1], [4, 2], [2, 4]], NAMES = ['A', 'B', 'C'];
    function X(x) { return o + x * k; } function Y(y) { return o - y * k; }
    function pairs(a, b) { return a + ',' + b; }
    function update() {
      g.textContent = '';
      gridLines(g, o, o, k, [-10, 10], [-10, 10], W, H);
      var img = TRI.map(function (p) { return [2 * st.ox - p[0], 2 * st.oy - p[1]]; });
      var q0 = svgEl('polygon', { points: polyPts(TRI, o, o, k) }, g); stroke(q0, 'var(--accent)', 2, null, 'rgba(74,144,194,0.35)');
      var q1 = svgEl('polygon', { points: polyPts(img, o, o, k) }, g); stroke(q1, 'var(--accent2)', 2, null, 'rgba(217,130,43,0.35)');
      var P = [st.px, st.py], Q = [2 * st.ox - st.px, 2 * st.oy - st.py];
      stroke(line(g, X(P[0]), Y(P[1]), X(Q[0]), Y(Q[1])), 'var(--mute)', 2, '5 4');
      circle(g, X(st.ox), Y(st.oy), 5, 'pt2'); text(g, 'O', X(st.ox) + 8, Y(st.oy) - 7, 'start', 13);
      circle(g, X(P[0]), Y(P[1]), 5); text(g, 'P', X(P[0]) + 8, Y(P[1]) - 7, 'start', 13);
      circle(g, X(Q[0]), Y(Q[1]), 5); text(g, 'P′', X(Q[0]) + 8, Y(Q[1]) - 7, 'start', 13);
      TRI.forEach(function (p, i) { text(g, NAMES[i], X(p[0]) + 6, Y(p[1]) - 5, 'start', 12); text(g, NAMES[i] + '′', X(img[i][0]) + 6, Y(img[i][1]) - 5, 'start', 12); });
      function d(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
      function s(p) { return '(' + p[0] + ' ; ' + p[1] + ')'; }
      out.textContent = T.out(s([st.ox, st.oy]), s(P), s(Q), img.map(s), num(d(TRI[0], TRI[1]), 3), num(d(img[0], img[1]), 3));
    }
    slider(ctl, T.ox, -3, 3, 1, st.ox, function (v) { st.ox = v; update(); });
    slider(ctl, T.oy, -3, 3, 1, st.oy, function (v) { st.oy = v; update(); });
    slider(ctl, T.px, -5, 5, 1, st.px, function (v) { st.px = v; update(); });
    slider(ctl, T.py, -5, 5, 1, st.py, function (v) { st.py = v; update(); });
    void pairs;
    update();
  };

  /* ---------- 4. quartiles and box plot ---------- */
  labs['mge-box'] = function (root) {
    var T = t({
      fr: { mo: 'Mois (1 = janvier)', v: 'Pluie du mois (mm)', alt: 'Points des pluies mensuelles rangées et boîte à moustaches avec la moyenne',
        months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
        out: function (m, v, s) { return m + ' : ' + v + ' mm · min ' + s.mn + ' · Q1 ' + s.q1 + ' · médiane ' + s.me + ' · Q3 ' + s.q3 + ' · max ' + s.mx + ' · moyenne ' + s.mean + ' · écart interquartile ' + s.iqr + ' · étendue ' + s.rg; } },
      mg: { mo: 'Volana (1 = janoary)', v: 'Orana amin’ny volana (mm)', alt: 'Teboka ny orana isam-bolana voalahatra sy boîte à moustaches miaraka amin’ny salan’isa',
        months: ['janoary', 'febroary', 'martsa', 'aprily', 'mey', 'jona', 'jolay', 'aogositra', 'septambra', 'oktobra', 'novambra', 'desambra'],
        out: function (m, v, s) { return m + ' : ' + v + ' mm · min ' + s.mn + ' · Q1 ' + s.q1 + ' · median ' + s.me + ' · Q3 ' + s.q3 + ' · max ' + s.mx + ' · salan’isa ' + s.mean + ' · elanelan’ny quartiles ' + s.iqr + ' · elanelana ' + s.rg; } },
      en: { mo: 'Month (1 = January)', v: 'Rainfall of the month (mm)', alt: 'Dots of the sorted monthly rainfall and a box plot with the mean',
        months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        out: function (m, v, s) { return m + ': ' + v + ' mm · min ' + s.mn + ' · Q1 ' + s.q1 + ' · median ' + s.me + ' · Q3 ' + s.q3 + ' · max ' + s.mx + ' · mean ' + s.mean + ' · interquartile range ' + s.iqr + ' · range ' + s.rg; } }
    });
    var data = [280, 260, 200, 70, 25, 10, 8, 10, 15, 60, 150, 240];
    var st = { m: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 190, x0 = 20, x1 = 380;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var sv;
    function update() {
      g.textContent = '';
      var n = data.length;
      var ord = data.map(function (v, i) { return { v: v, i: i }; }).sort(function (a, b) { return a.v - b.v || a.i - b.i; });
      var xs = ord.map(function (o) { return o.v; });
      var k1 = Math.ceil(n / 4) - 1, k3 = Math.ceil(3 * n / 4) - 1;
      var me = n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2;
      var sum = xs.reduce(function (a, b) { return a + b; }, 0), mean = sum / n;
      var s = { mn: xs[0], mx: xs[n - 1], q1: xs[k1], q3: xs[k3], me: me, mean: num(mean, 1), iqr: xs[k3] - xs[k1], rg: xs[n - 1] - xs[0] };
      var top = Math.max(300, Math.ceil(xs[n - 1] / 100) * 100), step = top > 600 ? 200 : 100;
      function X(v) { return x0 + v / top * (x1 - x0); }
      for (var v = 0; v <= top; v += step) { line(g, X(v), 150, X(v), 156, 'axis'); text(g, String(v), X(v), 172, 'middle', 11); }
      line(g, x0, 150, x1, 150, 'axis');
      text(g, 'mm', x1 + 16, 186, 'end', 11);
      ord.forEach(function (o, j) {
        var same = 0; for (var q = 0; q < j; q++) if (ord[q].v === o.v) same++;
        var c = circle(g, X(o.v), 40 - same * 0, 5 + (o.i === st.m - 1 ? 2 : 0), o.i === st.m - 1 ? 'pt' : 'pt2');
        c.setAttribute('cy', 120 - same * 11);
      });
      var yb = 70, hb = 34;
      stroke(line(g, X(s.mn), yb + hb / 2 - 0, X(s.q1), yb + hb / 2), 'var(--fg)', 2);
      stroke(line(g, X(s.q3), yb + hb / 2, X(s.mx), yb + hb / 2), 'var(--fg)', 2);
      stroke(line(g, X(s.mn), yb + 6, X(s.mn), yb + hb - 6), 'var(--fg)', 2);
      stroke(line(g, X(s.mx), yb + 6, X(s.mx), yb + hb - 6), 'var(--fg)', 2);
      var box = svgEl('rect', { x: X(s.q1), y: yb, width: Math.max(1, X(s.q3) - X(s.q1)), height: hb }, g);
      stroke(box, 'var(--accent)', 2, null, 'rgba(74,144,194,0.3)');
      stroke(line(g, X(s.me), yb, X(s.me), yb + hb), 'var(--accent2)', 3);
      var tri = svgEl('polygon', { points: (X(mean) - 6) + ',' + (yb - 4) + ' ' + (X(mean) + 6) + ',' + (yb - 4) + ' ' + X(mean) + ',' + (yb + 6) }, g);
      tri.style.fill = 'var(--ok)'; tri.style.stroke = 'var(--fg)';
      text(g, 'Q1', X(s.q1), 24, 'middle', 11, 'var(--mute)'); text(g, 'Me', X(s.me), 24, 'middle', 11, 'var(--mute)'); text(g, 'Q3', X(s.q3), 24, 'middle', 11, 'var(--mute)');
      out.textContent = T.out(T.months[st.m - 1], data[st.m - 1], s);
    }
    var sm = slider(ctl, T.mo, 1, 12, 1, st.m, function (v) { st.m = v; setSlider(sv, data[v - 1]); update(); });
    sv = slider(ctl, T.v, 0, 1000, 5, data[0], function (v) { data[st.m - 1] = v; update(); });
    void sm;
    update();
  };

  /* ---------- 5. logic ---------- */
  labs['mge-logic'] = function (root) {
    var T = t({
      fr: { n: 'Nombre n', alt: 'Cases de 1 à 60 colorées selon la vérité de P et de Q',
        st: ['n multiple de 6 → n pair', 'n finit par 5 → n multiple de 5', 'n premier → n impair'],
        P: ['n est multiple de 6', 'n se termine par 5', 'n est premier'], Q: ['n est pair', 'n est multiple de 5', 'n est impair'],
        tv: ['faux', 'vrai'],
        out: function (S, n, p, q, im, rc, cp, cI, cR) { return S + ' · n = ' + n + ' : P ' + p + ', Q ' + q + ' · P ⇒ Q : ' + im + ' · réciproque : ' + rc + ' · contraposée : ' + cp + ' · contre-exemples de P ⇒ Q parmi 1…60 : ' + cI + ' ; de la réciproque : ' + cR; } },
      mg: { n: 'Isa n', alt: 'Tanjona 1 ka hatramin’ny 60 voaloko araka ny fahamarinan’ny P sy ny Q',
        st: ['n multiple de 6 → n tambiny', 'n mifarana amin’ny 5 → n multiple de 5', 'n premier → n tsy tambiny'],
        P: ['n dia multiple de 6', 'n dia mifarana amin’ny 5', 'n dia premier'], Q: ['n dia tambiny', 'n dia multiple de 5', 'n dia tsy tambiny'],
        tv: ['diso', 'marina'],
        out: function (S, n, p, q, im, rc, cp, cI, cR) { return S + ' · n = ' + n + ' : P ' + p + ', Q ' + q + ' · P ⇒ Q : ' + im + ' · réciproque : ' + rc + ' · contraposée : ' + cp + ' · contre-exemple ny P ⇒ Q ao amin’ny 1…60 : ' + cI + ' ; ny réciproque : ' + cR; } },
      en: { n: 'Number n', alt: 'Cells from 1 to 60 coloured by the truth of P and Q',
        st: ['n multiple of 6 → n even', 'n ends in 5 → n multiple of 5', 'n prime → n odd'],
        P: ['n is a multiple of 6', 'n ends in 5', 'n is prime'], Q: ['n is even', 'n is a multiple of 5', 'n is odd'],
        tv: ['false', 'true'],
        out: function (S, n, p, q, im, rc, cp, cI, cR) { return S + ' · n = ' + n + ': P ' + p + ', Q ' + q + ' · P ⇒ Q: ' + im + ' · converse: ' + rc + ' · contrapositive: ' + cp + ' · counterexamples to P ⇒ Q among 1…60: ' + cI + '; to the converse: ' + cR; } }
    });
    function isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
    var PF = [function (n) { return n % 6 === 0; }, function (n) { return n % 10 === 5; }, isPrime];
    var QF = [function (n) { return n % 2 === 0; }, function (n) { return n % 5 === 0; }, function (n) { return n % 2 === 1; }];
    var st = { n: 12, s: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var bar = html('div', { 'class': 'ctl' }, ctl);
    var btns = T.st.map(function (lab, i) { return button(bar, lab, function () { st.s = i; update(); }); });
    var W = 400, H = 96, cw = 13;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var COL = { both: '#4a9b5f', p: '#d1453b', q: '#4a90c2', none: '#9aa0a6' };
    function update() {
      g.textContent = '';
      var P = PF[st.s], Q = QF[st.s], cI = 0, cR = 0, n;
      btns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.s ? 'true' : 'false'); b.style.fontWeight = i === st.s ? '700' : '400'; });
      for (n = 1; n <= 60; n++) {
        var p = P(n), q = Q(n);
        if (p && !q) cI++; if (q && !p) cR++;
        var col = p && q ? COL.both : p ? COL.p : q ? COL.q : COL.none;
        var row = n <= 30 ? 0 : 1, c = (n - 1) % 30;
        var r = svgEl('rect', { x: 2 + c * 13.2, y: 6 + row * 42, width: 12, height: 36 }, g);
        r.style.fill = col; r.style.stroke = n === st.n ? 'var(--fg)' : 'var(--bg)'; r.style.strokeWidth = n === st.n ? 2.5 : 1;
        text(g, String(n), 2 + c * 13.2 + 6, 6 + row * 42 + 23, 'middle', 7, '#fff');
      }
      var pp = P(st.n), qq = Q(st.n), im = !(pp && !qq), rc = !(qq && !pp), cp = !(!qq && pp);
      var tv = T.tv;
      out.textContent = T.out(T.st[st.s] + ' (P : ' + T.P[st.s] + ' ; Q : ' + T.Q[st.s] + ')', st.n, tv[+pp], tv[+qq], tv[+im], tv[+rc], tv[+cp], cI, cR);
    }
    slider(ctl, T.n, 1, 60, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---------- 6. homothety and rotation ---------- */
  labs['mge-homothety'] = function (root) {
    var T = t({
      fr: { k: 'Rapport k de l’homothétie', th: 'Angle θ de la rotation (°)', alt: 'Triangle ABC, son image par homothétie de centre O et son image par rotation de centre O',
        zero: 'k = 0 : tous les points vont en O, ce n’est pas une homothétie.',
        out: function (k, h, th, r) { return 'Homothétie k = ' + k + ' : A′B′ = ' + h.ab + ' = |k|×AB, B′C′ = ' + h.bc + ', aire = ' + h.ar + ' = k²×' + h.ar0 + ' · Rotation θ = ' + th + '° : A″B″ = ' + r.ab + ' = AB, B″C″ = ' + r.bc + ', aire = ' + r.ar + ' (inchangée).'; } },
      mg: { k: 'Rapport k an’ny homothétie', th: 'Zoro θ an’ny fihodinana (°)', alt: 'Telozoro ABC, ny sarin’ny homothétie afovoana O ary ny sarin’ny fihodinana afovoana O',
        zero: 'k = 0 : mankany amin’ny O ny teboka rehetra, tsy homothétie izany.',
        out: function (k, h, th, r) { return 'Homothétie k = ' + k + ' : A′B′ = ' + h.ab + ' = |k|×AB, B′C′ = ' + h.bc + ', velarana = ' + h.ar + ' = k²×' + h.ar0 + ' · Fihodinana θ = ' + th + '° : A″B″ = ' + r.ab + ' = AB, B″C″ = ' + r.bc + ', velarana = ' + r.ar + ' (tsy miova).'; } },
      en: { k: 'Ratio k of the homothety', th: 'Angle θ of the rotation (°)', alt: 'Triangle ABC, its image by homothety with centre O and its image by rotation about O',
        zero: 'k = 0: every point goes to O, this is not a homothety.',
        out: function (k, h, th, r) { return 'Homothety k = ' + k + ': A′B′ = ' + h.ab + ' = |k|×AB, B′C′ = ' + h.bc + ', area = ' + h.ar + ' = k²×' + h.ar0 + ' · Rotation θ = ' + th + '°: A″B″ = ' + r.ab + ' = AB, B″C″ = ' + r.bc + ', area = ' + r.ar + ' (unchanged).'; } }
    });
    var st = { k: 2, th: 45 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 350, H = 350, k = 25, o = 175;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var TRI = [[1, 1], [2, 1], [1, 2]], NAMES = ['A', 'B', 'C'];
    function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
    function area(p) { return Math.abs((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (p[1][1] - p[0][1])) / 2; }
    function rot(p, a) { var c = Math.cos(a * RAD), s = Math.sin(a * RAD); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
    function update() {
      g.textContent = '';
      gridLines(g, o, o, k, [-7, 7], [-7, 7], W, H);
      var H1 = TRI.map(function (p) { return [p[0] * st.k, p[1] * st.k]; });
      var R1 = TRI.map(function (p) { return rot(p, st.th); });
      var a0 = svgEl('polygon', { points: polyPts(TRI, o, o, k) }, g); stroke(a0, '#4a90c2', 2, null, 'rgba(74,144,194,0.45)');
      var a1 = svgEl('polygon', { points: polyPts(H1, o, o, k) }, g); stroke(a1, '#d9822b', 2, null, 'rgba(217,130,43,0.3)');
      var a2 = svgEl('polygon', { points: polyPts(R1, o, o, k) }, g); stroke(a2, '#c0392b', 2, null, 'rgba(192,57,43,0.3)');
      TRI.forEach(function (p, i) { text(g, NAMES[i], o + p[0] * k - 6, o - p[1] * k - 6, 'end', 12); });
      H1.forEach(function (p, i) { if (st.k !== 0) text(g, NAMES[i] + '′', o + p[0] * k + 5, o - p[1] * k - 5, 'start', 12, '#d9822b'); });
      R1.forEach(function (p, i) { text(g, NAMES[i] + '″', o + p[0] * k + 5, o - p[1] * k - 5, 'start', 12, '#c0392b'); });
      circle(g, o, o, 4, 'pt2'); text(g, 'O', o - 7, o + 15, 'end', 13);
      if (st.k === 0) { out.textContent = T.zero; return; }
      out.textContent = T.out(num(st.k, 1), { ab: num(dist(H1[0], H1[1]), 3), bc: num(dist(H1[1], H1[2]), 3), ar: num(area(H1), 3), ar0: num(area(TRI), 1) },
        st.th, { ab: num(dist(R1[0], R1[1]), 3), bc: num(dist(R1[1], R1[2]), 3), ar: num(area(R1), 3) });
    }
    slider(ctl, T.k, -3, 3, 0.5, st.k, function (v) { st.k = v; update(); });
    slider(ctl, T.th, -180, 180, 15, st.th, function (v) { st.th = v; update(); });
    update();
  };

  /* ---------- 7. expectation ---------- */
  labs['mge-expect'] = function (root) {
    var T = t({
      fr: { a: 'Tickets de 5 000 Ar (sur 10)', c: 'Prix du ticket (Ar)', p1: 'Jouer 1 fois', p100: 'Jouer 100 fois', rs: 'Effacer', alt: 'Diagramme en barres des gains possibles (0, 2 000 et 5 000 Ar) avec l’espérance',
        out: function (a, c, e, g, sim) { return 'Sac : ' + a + ' × 5 000 Ar, 2 × 2 000 Ar, ' + (8 - a) + ' × 0 · E(X) = ' + e + ' Ar · prix ' + c + ' Ar · E(G) = ' + g + ' Ar · ' + sim; },
        none: 'aucune partie jouée.', sim: function (n, m) { return n + ' parties : gain net moyen = ' + m + ' Ar.'; } },
      mg: { a: 'Tapakila 5 000 Ar (amin’ny 10)', c: 'Vidin’ny tapakila (Ar)', p1: 'Milalao indray mandeha', p100: 'Milalao in-100', rs: 'Fafao', alt: 'Diagrama andry ny tombony mety (0, 2 000 ary 5 000 Ar) miaraka amin’ny espérance',
        out: function (a, c, e, g, sim) { return 'Kitapo : ' + a + ' × 5 000 Ar, 2 × 2 000 Ar, ' + (8 - a) + ' × 0 · E(X) = ' + e + ' Ar · vidiny ' + c + ' Ar · E(G) = ' + g + ' Ar · ' + sim; },
        none: 'tsy mbola nilalao.', sim: function (n, m) { return 'lalao ' + n + ' : salan’ny tombony = ' + m + ' Ar.'; } },
      en: { a: '5 000 Ar tickets (out of 10)', c: 'Ticket price (Ar)', p1: 'Play once', p100: 'Play 100 times', rs: 'Clear', alt: 'Bar chart of the possible gains (0, 2 000 and 5 000 Ar) with the expectation',
        out: function (a, c, e, g, sim) { return 'Bag: ' + a + ' × 5 000 Ar, 2 × 2 000 Ar, ' + (8 - a) + ' × 0 · E(X) = ' + e + ' Ar · price ' + c + ' Ar · E(G) = ' + g + ' Ar · ' + sim; },
        none: 'no game played yet.', sim: function (n, m) { return n + ' games: average net gain = ' + m + ' Ar.'; } }
    });
    var st = { a: 1, c: 1000, n: 0, sum: 0, cnt: [0, 0, 0] };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 200, xl = 50, xr = 370, yb = 160;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var VAL = [0, 2000, 5000];
    function X(v) { return xl + v / 5000 * (xr - xl); }
    function update() {
      g.textContent = '';
      var cnt = [8 - st.a, 2, st.a];
      line(g, 20, yb, 390, yb, 'axis');
      VAL.forEach(function (v, i) {
        var h = cnt[i] / 10 * 130;
        var r = svgEl('rect', { x: X(v) - 30, y: yb - h, width: 26, height: h, 'class': 'bar' }, g);
        void r;
        text(g, num(cnt[i] / 10, 1), X(v) - 17, yb - h - 5, 'middle', 12);
        text(g, String(v), X(v) - 4, yb + 16, 'middle', 12);
        if (st.n > 0) {
          var fh = st.cnt[i] / st.n * 130;
          var o = svgEl('rect', { x: X(v) - 1, y: yb - fh, width: 16, height: fh }, g);
          stroke(o, 'var(--accent2)', 2, null, 'rgba(217,130,43,0.35)');
        }
      });
      var e = (5000 * st.a + 2000 * 2) / 10;
      stroke(line(g, X(e), 20, X(e), yb), 'var(--ok)', 3);
      text(g, 'E(X) = ' + e, X(e), 14, 'middle', 12, 'var(--ok)');
      stroke(line(g, X(st.c), 30, X(st.c), yb), 'var(--mute)', 2, '5 4');
      text(g, '● ' + st.c, X(st.c) + 4, 42, 'start', 11, 'var(--mute)');
      var sim = st.n === 0 ? T.none : T.sim(st.n, num(st.sum / st.n - st.c, 1));
      out.textContent = T.out(st.a, st.c, e, num(e - st.c, 0), sim);
    }
    function play(times) {
      for (var i = 0; i < times; i++) {
        var r = Math.floor(Math.random() * 10), idx = r < st.a ? 2 : r < st.a + 2 ? 1 : 0;
        st.cnt[idx]++; st.n++; st.sum += VAL[idx];
      }
      update();
    }
    function clear() { st.n = 0; st.sum = 0; st.cnt = [0, 0, 0]; }
    slider(ctl, T.a, 0, 4, 1, st.a, function (v) { st.a = v; clear(); update(); });
    slider(ctl, T.c, 0, 2000, 100, st.c, function (v) { st.c = v; update(); });
    var bar = html('div', { 'class': 'ctl' }, ctl);
    button(bar, T.p1, function () { play(1); });
    button(bar, T.p100, function () { play(100); });
    button(bar, T.rs, function () { clear(); update(); });
    update();
  };

  /* ---------- 8. decimal logarithm and growth ---------- */
  labs['mge-log'] = function (root) {
    var T = t({
      fr: { r: 'Croissance r % par an', f: 'Facteur visé F', alt: 'Courbe (1 + r/100) puissance n, droite horizontale au facteur visé et durée correspondante',
        out: function (r, F, l1, l2, n, ni, v) { return 'r = ' + r + ' % · F = ' + F + ' : n = log ' + F + ' / log ' + num(1 + r / 100, 3) + ' = ' + l1 + ' / ' + l2 + ' ≈ ' + n + ' ans · premier nombre entier d’années : ' + ni + ' (facteur ' + v + ')'; } },
      mg: { r: 'Fitomboana r % isan-taona', f: 'Fampitomboana tadiavina F', alt: 'Curve (1 + r/100) ho herin’ny n, tsipika mitsivalana amin’ny fampitomboana tadiavina ary ny fotoana mifanaraka aminy',
        out: function (r, F, l1, l2, n, ni, v) { return 'r = ' + r + ' % · F = ' + F + ' : n = log ' + F + ' / log ' + num(1 + r / 100, 3) + ' = ' + l1 + ' / ' + l2 + ' ≈ ' + n + ' taona · isa manontolo voalohany : ' + ni + ' taona (fampitomboana ' + v + ')'; } },
      en: { r: 'Growth r % per year', f: 'Target factor F', alt: 'Curve (1 + r/100) to the power n, horizontal line at the target factor and the matching time',
        out: function (r, F, l1, l2, n, ni, v) { return 'r = ' + r + ' %, F = ' + F + ': n = log ' + F + ' / log ' + num(1 + r / 100, 3) + ' = ' + l1 + ' / ' + l2 + ' ≈ ' + n + ' years · first whole number of years: ' + ni + ' (factor ' + v + ')'; } }
    });
    var st = { r: 6, F: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 230, xl = 42, xr = 390, yt = 12, yb = 195;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var q = 1 + st.r / 100, F = st.F;
      var nStar = Math.log10(F) / Math.log10(q);
      var N = Math.max(5, Math.ceil(nStar * 1.3)), Y = F * 1.3;
      function X(n) { return xl + n / N * (xr - xl); }
      function Yy(v) { return yb - v / Y * (yb - yt); }
      line(g, xl, yb, xr, yb, 'axis'); line(g, xl, yt, xl, yb, 'axis');
      for (var i = 0; i <= 5; i++) { var nn = Math.round(N * i / 5); line(g, X(nn), yb, X(nn), yb + 5, 'axis'); text(g, String(nn), X(nn), yb + 18, 'middle', 11); }
      text(g, '1', xl - 6, Yy(1) + 4, 'end', 11); text(g, fmt(F, 1), xl - 6, Yy(F) + 4, 'end', 11);
      var pts = [];
      for (var j = 0; j <= 80; j++) { var nx = N * j / 80; pts.push([X(nx), Yy(Math.pow(q, nx))]); }
      var cv = svgEl('polyline', { points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') }, g);
      stroke(cv, 'var(--accent)', 3);
      stroke(line(g, xl, Yy(F), xr, Yy(F)), 'var(--mute)', 2, '5 4');
      stroke(line(g, X(nStar), Yy(F), X(nStar), yb), 'var(--accent2)', 2, '5 4');
      circle(g, X(nStar), Yy(F), 5);
      text(g, 'n ≈ ' + fmt(nStar, 1), Math.min(X(nStar), xr - 30), yb - 8, 'middle', 12, 'var(--accent2)');
      var ni = Math.ceil(nStar - 1e-9);
      out.textContent = T.out(fmt(st.r, 1), fmt(F, 1), num(Math.log10(F), 4), num(Math.log10(q), 4), num(nStar, 1), ni, num(Math.pow(q, ni), 3));
    }
    slider(ctl, T.r, 1, 20, 0.5, st.r, function (v) { st.r = v; update(); });
    slider(ctl, T.f, 1.5, 10, 0.5, st.F, function (v) { st.F = v; update(); });
    update();
  };

  /* ---------- 9. congruences ---------- */
  labs['mge-mod'] = function (root) {
    var T = t({
      fr: { a: 'Nombre a', b: 'Nombre b', m: 'Modulo m', alt: 'Cercle des restes 0 à m − 1 avec les restes de a, b, a + b et a × b',
        leg: ['a', 'b', 'a + b', 'a × b'],
        out: function (a, b, m, ra, rb, rs, rp) { return 'm = ' + m + ' · a = ' + a + ' ≡ ' + ra + ' · b = ' + b + ' ≡ ' + rb + ' · a + b = ' + (a + b) + ' ≡ ' + rs + ' = (' + ra + ' + ' + rb + ') mod ' + m + ' · a × b = ' + (a * b) + ' ≡ ' + rp + ' = (' + ra + ' × ' + rb + ') mod ' + m; } },
      mg: { a: 'Isa a', b: 'Isa b', m: 'Modulo m', alt: 'Boribory misy ny sisa 0 ka hatramin’ny m − 1 ary ny sisan’ny a, b, a + b ary a × b',
        leg: ['a', 'b', 'a + b', 'a × b'],
        out: function (a, b, m, ra, rb, rs, rp) { return 'm = ' + m + ' · a = ' + a + ' ≡ ' + ra + ' · b = ' + b + ' ≡ ' + rb + ' · a + b = ' + (a + b) + ' ≡ ' + rs + ' = (' + ra + ' + ' + rb + ') mod ' + m + ' · a × b = ' + (a * b) + ' ≡ ' + rp + ' = (' + ra + ' × ' + rb + ') mod ' + m; } },
      en: { a: 'Number a', b: 'Number b', m: 'Modulus m', alt: 'Circle of remainders 0 to m − 1 with the remainders of a, b, a + b and a × b',
        leg: ['a', 'b', 'a + b', 'a × b'],
        out: function (a, b, m, ra, rb, rs, rp) { return 'm = ' + m + ' · a = ' + a + ' ≡ ' + ra + ' · b = ' + b + ' ≡ ' + rb + ' · a + b = ' + (a + b) + ' ≡ ' + rs + ' = (' + ra + ' + ' + rb + ') mod ' + m + ' · a × b = ' + (a * b) + ' ≡ ' + rp + ' = (' + ra + ' × ' + rb + ') mod ' + m; } }
    });
    var st = { a: 37, b: 25, m: 7 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 320, H = 300, cx = 160, cy = 135, R = 100;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var COLS = ['var(--accent)', 'var(--accent2)', 'var(--ok)', '#8e44ad'];
    function update() {
      g.textContent = '';
      var m = st.m, ra = st.a % m, rb = st.b % m, rs = (st.a + st.b) % m, rp = (st.a * st.b) % m, i;
      function P(r, rad) { var a = -Math.PI / 2 + 2 * Math.PI * r / m; return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)]; }
      stroke(svgEl('circle', { cx: cx, cy: cy, r: R }, g), 'var(--mute)', 1);
      for (i = 0; i < m; i++) { var p = P(i, R); circle(g, p[0], p[1], 3, 'pt2'); var q = P(i, R + 22); text(g, String(i), q[0], q[1] + 5, 'middle', 14); }
      [ra, rb, rs, rp].forEach(function (r, j) {
        var p = P(r, R); var c = svgEl('circle', { cx: p[0], cy: p[1], r: 16 - j * 3.5 }, g); stroke(c, COLS[j], 2.5);
      });
      T.leg.forEach(function (s, j) {
        var x = 20 + j * 76;
        var c = svgEl('circle', { cx: x, cy: 270, r: 6 }, g); stroke(c, COLS[j], 2.5);
        text(g, s, x + 12, 275, 'start', 13);
      });
      out.textContent = T.out(st.a, st.b, m, ra, rb, rs, rp);
    }
    slider(ctl, T.a, 0, 60, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, 0, 60, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.m, 2, 9, 1, st.m, function (v) { st.m = v; update(); });
    update();
  };
})();
