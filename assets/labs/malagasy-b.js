/* Figures of the Malagasy track, second set (prefix mgb-). Vanilla JS, no network, no storage, no eval. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, frame = L.frame, readout = L.readout,
    line = L.line, grid = L.grid, fmt = L.fmt, clamp = L.clamp, t = L.t, labs = L.labs, drag = L.drag;
  var uid = 0;

  function text(svg, s, x, y, anchor, cls) {
    var e = svgEl('text', { x: x, y: y, 'class': cls || 'lbl', 'text-anchor': anchor || 'middle' }, svg);
    e.textContent = s; return e;
  }
  function ar(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a; }
  function frac(n, d) { return d === 1 ? String(n) : n + '/' + d; }
  function simp(n, d) { var g = gcd(n, d) || 1; return frac(n / g, d / g); }
  function sgn(n) { return n < 0 ? '\u2212' + Math.abs(n) : String(n); }
  function P(x, y) { return ('(' + fmt(x, 2) + ' ; ' + fmt(y, 2) + ')').replace(/-/g, '\u2212'); }
  function selectCtl(ctl, label, opts, cb) {
    var id = 'mgb-sel' + (++uid);
    var w = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': id }, w, label);
    var sel = html('select', { id: id }, w);
    opts.forEach(function (o, i) { html('option', { value: i }, sel, o); });
    sel.addEventListener('change', function () { cb(+sel.value); });
    return sel;
  }
  function checkCtl(ctl, label, cb) {
    var id = 'mgb-chk' + (++uid);
    var w = html('div', { 'class': 'ctl' }, ctl);
    var c = html('input', { type: 'checkbox', id: id }, w);
    html('label', { 'for': id }, w, label);
    c.addEventListener('change', function () { cb(c.checked); });
    return c;
  }
  function setSlider(s, v) { s.input.value = v; s.out.textContent = fmt(+v); }
  function arrow(g, x1, y1, x2, y2, cls) {
    line(g, x1, y1, x2, y2, cls || 'seg');
    var d = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
    if (d < 4) return;
    var ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    svgEl('polygon', { points: x2 + ',' + y2 + ' ' + (x2 - 9 * ux + 4 * uy) + ',' + (y2 - 9 * uy - 4 * ux) + ' ' + (x2 - 9 * ux - 4 * uy) + ',' + (y2 - 9 * uy + 4 * ux), 'class': 'dot' }, g);
  }
  function handle(svg, label, cls) {
    var h = svgEl('circle', { r: 9, 'class': cls || 'pt', 'aria-label': label, role: 'button' }, svg);
    return h;
  }

  /* ---------- fraction operations ---------- */
  labs['mgb-fracop'] = function (root) {
    var T = t({
      fr: { a: 'Numérateur a', b: 'Dénominateur b', c: 'Numérateur c', d: 'Dénominateur d', op: 'Opération',
        ops: ['addition a/b + c/d', 'multiplication a/b × c/d', 'division a/b ÷ c/d'],
        alt: 'Barres : a/b, c/d et le résultat', dec: 'valeur décimale',
        r1: ['a/b', 'c/d', 'a/b puis c/d'], r2: ['a/b', 'c/d', 'c/d de a/b'], r3: ['a/b', 'c/d', 'a/b découpé en morceaux de c/d'] },
      mg: { a: 'Isa ambony a', b: 'Isa ambany b', c: 'Isa ambony c', d: 'Isa ambany d', op: 'Asa',
        ops: ['fitambarana a/b + c/d', 'fampitomboana a/b × c/d', 'fizarana a/b ÷ c/d'],
        alt: 'Bara : a/b, c/d ary ny valiny', dec: 'sanda ambiny',
        r1: ['a/b', 'c/d', 'a/b avy eo c/d'], r2: ['a/b', 'c/d', 'c/d an’ny a/b'], r3: ['a/b', 'c/d', 'a/b zarazaraina ho sombin’ny c/d'] },
      en: { a: 'Numerator a', b: 'Denominator b', c: 'Numerator c', d: 'Denominator d', op: 'Operation',
        ops: ['addition a/b + c/d', 'multiplication a/b × c/d', 'division a/b ÷ c/d'],
        alt: 'Bars: a/b, c/d and the result', dec: 'decimal value',
        r1: ['a/b', 'c/d', 'a/b then c/d'], r2: ['a/b', 'c/d', 'c/d of a/b'], r3: ['a/b', 'c/d', 'a/b cut into pieces of c/d'] }
    });
    var st = { a: 1, b: 2, c: 1, d: 3, op: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 230, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var sa, sc, U = 180, X0 = 20;
    function cells(y, p, q, cls, x0) {
      for (var i = 0; i < p; i++) svgEl('rect', { x: x0 + i * U / q, y: y, width: U / q, height: 30, 'class': cls }, g);
    }
    function frame2(y) {
      svgEl('rect', { x: X0, y: y, width: 2 * U, height: 30, fill: 'none', stroke: 'currentColor', 'stroke-opacity': 0.35 }, g);
      line(g, X0 + U, y - 4, X0 + U, y + 34, 'axis');
    }
    function update() {
      if (st.a > st.b) { st.a = st.b; setSlider(sa, st.a); }
      if (st.c > st.d) { st.c = st.d; setSlider(sc, st.c); }
      var a = st.a, b = st.b, c = st.c, d = st.d, v1 = a / b, v2 = c / d, n, m, sym, steps;
      g.textContent = '';
      var R = [T.r1, T.r2, T.r3][st.op];
      frame2(26); frame2(86); frame2(146);
      cells(26, a, b, 'sq1', X0); text(g, R[0], X0, 18, 'start');
      cells(86, c, d, 'sq2', X0); text(g, R[1], X0, 78, 'start');
      text(g, R[2], X0, 138, 'start');
      if (st.op === 0) { n = a * d + b * c; m = b * d; sym = '+'; steps = '(' + a + '×' + d + ' + ' + b + '×' + c + ')/(' + b + '×' + d + ')';
        cells(146, a, b, 'sq1', X0); cells(146, c, d, 'sq2', X0 + v1 * U); }
      else if (st.op === 1) { n = a * c; m = b * d; sym = '×'; steps = '(' + a + '×' + c + ')/(' + b + '×' + d + ')';
        cells(146, a, b, 'sq1', X0);
        svgEl('rect', { x: X0, y: 146, width: v1 * v2 * U, height: 30, 'class': 'sq3' }, g); }
      else { n = a * d; m = b * c; sym = '÷'; steps = a + '/' + b + ' × ' + d + '/' + c + ' = (' + a + '×' + d + ')/(' + b + '×' + c + ')';
        cells(146, a, b, 'sq1', X0);
        var k = 1;
        while (v2 > 0 && k * v2 <= v1 + 1e-9) { line(g, X0 + k * v2 * U, 142, X0 + k * v2 * U, 180, 'curve'); k++; } }
      text(g, '0', X0, 206, 'middle'); text(g, '1', X0 + U, 206); text(g, '2', X0 + 2 * U, 206);
      var val = n / m;
      out.textContent = a + '/' + b + ' ' + sym + ' ' + c + '/' + d + ' = ' + steps + ' = ' + frac(n, m) + ' = ' + simp(n, m) + ' · ' + T.dec + ' : ' + fmt(val, 3);
    }
    sa = slider(ctl, T.a, 0, 8, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, 1, 8, 1, st.b, function (v) { st.b = v; update(); });
    sc = slider(ctl, T.c, 1, 8, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, T.d, 1, 8, 1, st.d, function (v) { st.d = v; update(); });
    selectCtl(ctl, T.op, T.ops, function (v) { st.op = v; update(); });
    update();
  };

  /* ---------- gcd / lcm: tiling a rectangle with squares ---------- */
  labs['mgb-pgcd'] = function (root) {
    var T = t({
      fr: { m: 'Longueur m', n: 'Largeur n', alt: 'Rectangle m × n pavé de carrés de côté PGCD',
        div: 'Diviseurs de ', mul: 'Premiers multiples de ', and: ' et ',
        tiles: function (g, p, q) { return 'Plus grands carrés possibles : côté ' + g + ', soit ' + p + ' × ' + q + ' = ' + (p * q) + ' carrés.'; },
        main: function (m, n, g, l) { return 'PGCD(' + m + ' ; ' + n + ') = ' + g + ' · PPCM(' + m + ' ; ' + n + ') = ' + l + ' · PGCD × PPCM = ' + (g * l) + ' = ' + m + ' × ' + n + ' = ' + (m * n); } },
      mg: { m: 'Lavany m', n: 'Sakany n', alt: 'Efatra-zoro m × n feno efamira manana lafiny PGCD',
        div: 'Mpzara an’ny ', mul: 'Maromaro voalohany an’ny ', and: ' sy ',
        tiles: function (g, p, q) { return 'Efamira lehibe indrindra azo atao : lafiny ' + g + ', izany hoe ' + p + ' × ' + q + ' = ' + (p * q) + ' efamira.'; },
        main: function (m, n, g, l) { return 'PGCD(' + m + ' ; ' + n + ') = ' + g + ' · PPCM(' + m + ' ; ' + n + ') = ' + l + ' · PGCD × PPCM = ' + (g * l) + ' = ' + m + ' × ' + n + ' = ' + (m * n); } },
      en: { m: 'Length m', n: 'Width n', alt: 'Rectangle m × n tiled by squares whose side is the GCD',
        div: 'Divisors of ', mul: 'First multiples of ', and: ' and ',
        tiles: function (g, p, q) { return 'Largest possible squares: side ' + g + ', i.e. ' + p + ' × ' + q + ' = ' + (p * q) + ' squares.'; },
        main: function (m, n, g, l) { return 'GCD(' + m + ', ' + n + ') = ' + g + ' · LCM(' + m + ', ' + n + ') = ' + l + ' · GCD × LCM = ' + (g * l) + ' = ' + m + ' × ' + n + ' = ' + (m * n); } }
    });
    var st = { m: 48, n: 36 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 240, T.alt);
    var out = readout(root);
    var info = html('p', { 'class': 'hint' }, root);
    var g = svgEl('g', {}, svg);
    function divs(k) { var r = []; for (var i = 1; i <= k; i++) if (k % i === 0) r.push(i); return r; }
    function update() {
      var m = st.m, n = st.n, gg = gcd(m, n), l = m / gg * n, s = Math.min(360 / m, 200 / n);
      g.textContent = '';
      svgEl('rect', { x: 20, y: 20, width: m * s, height: n * s, 'class': 'tri' }, g);
      for (var i = 0; i < m / gg; i++) for (var j = 0; j < n / gg; j++) {
        svgEl('rect', { x: 20 + i * gg * s, y: 20 + j * gg * s, width: gg * s, height: gg * s, 'class': (i + j) % 2 ? 'sq1' : 'sq2' }, g);
      }
      text(g, m, 20 + m * s / 2, 232); text(g, n, 10, 20 + n * s / 2);
      out.textContent = T.main(m, n, gg, l) + ' · ' + T.tiles(gg, m / gg, n / gg);
      var mm = []; for (var q = 1; q <= 5; q++) mm.push(m * q);
      var nn = []; for (q = 1; q <= 5; q++) nn.push(n * q);
      info.textContent = T.div + m + ' : ' + divs(m).join(', ') + ' · ' + T.div + n + ' : ' + divs(n).join(', ') + ' · ' + T.mul + m + ' : ' + mm.join(', ') + ' · ' + T.mul + n + ' : ' + nn.join(', ');
    }
    slider(ctl, T.m, 1, 60, 1, st.m, function (v) { st.m = v; update(); });
    slider(ctl, T.n, 1, 60, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---------- remarkable identities by areas ---------- */
  labs['mgb-identity'] = function (root) {
    var T = t({
      fr: { a: 'a', b: 'b', mode: 'Identité', modes: ['(a + b)²', '(a − b)²', 'a² − b²'], alt: 'Carré découpé en rectangles dont les aires donnent l’identité' },
      mg: { a: 'a', b: 'b', mode: 'Fitoviana miavaka', modes: ['(a + b)²', '(a − b)²', 'a² − b²'], alt: 'Efamira zarazaraina ho efatra-zoro mahitsizoro, ny velaran’izy ireo no manome ny fitovana' },
      en: { a: 'a', b: 'b', mode: 'Identity', modes: ['(a + b)²', '(a − b)²', 'a² − b²'], alt: 'Square cut into rectangles whose areas give the identity' }
    });
    var st = { a: 5, b: 3, mode: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 290, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var sb;
    function box(x, y, w, h, cls, label, s) {
      svgEl('rect', { x: 70 + x * s, y: 15 + y * s, width: w * s, height: h * s, 'class': cls }, g);
      if (w * s > 34 && h * s > 18) text(g, label, 70 + (x + w / 2) * s, 15 + (y + h / 2) * s + 5);
    }
    function update() {
      var a = st.a, b = st.b, mode = st.mode, s, res;
      if (mode > 0 && b > a) { b = a; st.b = a; setSlider(sb, b); }
      g.textContent = '';
      if (mode === 0) {
        s = 260 / (a + b);
        box(0, 0, a, a, 'sq1', 'a² = ' + a * a, s); box(a, 0, b, a, 'sq3', 'ab = ' + a * b, s);
        box(0, a, a, b, 'sq3', 'ab = ' + a * b, s); box(a, a, b, b, 'sq2', 'b² = ' + b * b, s);
        res = '(a + b)² = (' + a + ' + ' + b + ')² = ' + (a + b) * (a + b) + ' · a² + 2ab + b² = ' + a * a + ' + ' + 2 * a * b + ' + ' + b * b + ' = ' + (a * a + 2 * a * b + b * b);
      } else if (mode === 1) {
        s = 260 / a;
        box(0, 0, a - b, a - b, 'sq1', '(a−b)²', s); box(a - b, 0, b, a - b, 'sq3', 'b(a−b)', s);
        box(0, a - b, a - b, b, 'sq3', 'b(a−b)', s); box(a - b, a - b, b, b, 'sq2', 'b² = ' + b * b, s);
        res = '(a − b)² = (' + a + ' − ' + b + ')² = ' + (a - b) * (a - b) + ' · a² − 2ab + b² = ' + a * a + ' − ' + 2 * a * b + ' + ' + b * b + ' = ' + (a * a - 2 * a * b + b * b);
      } else {
        s = 260 / a;
        box(0, 0, a - b, b, 'sq1', '(a−b)b', s); box(0, b, a, a - b, 'sq1', 'a(a−b)', s);
        svgEl('rect', { x: 70 + (a - b) * s, y: 15, width: b * s, height: b * s, 'class': 'tri', 'stroke-dasharray': '5 4' }, g);
        if (b * s > 30) text(g, 'b²', 70 + (a - b / 2) * s, 15 + b * s / 2 + 5);
        res = 'a² − b² = ' + a * a + ' − ' + b * b + ' = ' + (a * a - b * b) + ' · (a − b)(a + b) = ' + (a - b) + ' × ' + (a + b) + ' = ' + (a - b) * (a + b);
      }
      out.textContent = res;
    }
    slider(ctl, T.a, 1, 10, 1, st.a, function (v) { st.a = v; update(); });
    sb = slider(ctl, T.b, 0, 10, 1, st.b, function (v) { st.b = v; update(); });
    selectCtl(ctl, T.mode, T.modes, function (v) { st.mode = v; update(); });
    update();
  };

  /* ---------- percentages ---------- */
  labs['mgb-percent'] = function (root) {
    var T = t({
      fr: { p: 'Prix (Ar)', r: 'Pourcentage (%)', n: 'Années', mode: 'Situation', modes: ['Remise (baisse)', 'Hausse', 'Intérêts composés'],
        alt: 'Barres de prix avant et après', old: 'avant', nw: 'après',
        o0: function (P, r, v, np, k) { return 'Prix ' + ar(P) + ' Ar · remise de ' + r + ' % = ' + ar(v) + ' Ar · nouveau prix = ' + ar(np) + ' Ar · coefficient ' + k; },
        o1: function (P, r, v, np, k) { return 'Prix ' + ar(P) + ' Ar · hausse de ' + r + ' % = ' + ar(v) + ' Ar · nouveau prix = ' + ar(np) + ' Ar · coefficient ' + k; },
        o2: function (P, r, n, cap, simple, k) { return 'Capital ' + ar(P) + ' Ar à ' + r + ' % par an pendant ' + n + ' an(s) : ' + ar(cap) + ' Ar (coefficient ' + k + '), contre ' + ar(simple) + ' Ar avec intérêts simples.'; } },
      mg: { p: 'Vidiny (Ar)', r: 'Isan-jato (%)', n: 'Taona', mode: 'Toe-javatra', modes: ['Fihenam-bidy', 'Fiakaran-bidy', 'Zanabola mitambatra'],
        alt: 'Bara mampiseho ny vidiny taloha sy vaovao', old: 'taloha', nw: 'vaovao',
        o0: function (P, r, v, np, k) { return 'Vidiny ' + ar(P) + ' Ar · fihenam-bidy ' + r + ' % = ' + ar(v) + ' Ar · vidiny vaovao = ' + ar(np) + ' Ar · koeffisiana ' + k; },
        o1: function (P, r, v, np, k) { return 'Vidiny ' + ar(P) + ' Ar · fiakaran-bidy ' + r + ' % = ' + ar(v) + ' Ar · vidiny vaovao = ' + ar(np) + ' Ar · koeffisiana ' + k; },
        o2: function (P, r, n, cap, simple, k) { return 'Renivola ' + ar(P) + ' Ar amin’ny ' + r + ' % isan-taona nandritra ny ' + n + ' taona : ' + ar(cap) + ' Ar (koeffisiana ' + k + '), raha ' + ar(simple) + ' Ar ny zanabola tsotra.'; } },
      en: { p: 'Price (Ar)', r: 'Percentage (%)', n: 'Years', mode: 'Situation', modes: ['Discount', 'Increase', 'Compound interest'],
        alt: 'Price bars before and after', old: 'before', nw: 'after',
        o0: function (P, r, v, np, k) { return 'Price ' + ar(P) + ' Ar · discount of ' + r + '% = ' + ar(v) + ' Ar · new price = ' + ar(np) + ' Ar · multiplier ' + k; },
        o1: function (P, r, v, np, k) { return 'Price ' + ar(P) + ' Ar · increase of ' + r + '% = ' + ar(v) + ' Ar · new price = ' + ar(np) + ' Ar · multiplier ' + k; },
        o2: function (P, r, n, cap, simple, k) { return 'Capital ' + ar(P) + ' Ar at ' + r + '% a year for ' + n + ' year(s): ' + ar(cap) + ' Ar (multiplier ' + k + '), against ' + ar(simple) + ' Ar with simple interest.'; } }
    });
    var st = { P: 50000, r: 20, n: 3, mode: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 240, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var wrapN;
    function update() {
      var P = st.P, r = st.r, k, v, np, mode = st.mode;
      g.textContent = '';
      wrapN.style.display = mode === 2 ? '' : 'none';
      if (mode < 2) {
        k = mode === 0 ? 1 - r / 100 : 1 + r / 100; v = P * r / 100; np = P * k;
        var U = 170;
        svgEl('rect', { x: 20, y: 30, width: U, height: 40, 'class': 'sq1' }, g); text(g, T.old + ' : ' + ar(P), 20, 22, 'start');
        svgEl('rect', { x: 20, y: 120, width: U * Math.min(k, 1), height: 40, 'class': 'sq3' }, g);
        if (mode === 0) svgEl('rect', { x: 20 + U * k, y: 120, width: U * (1 - k), height: 40, 'class': 'tri', 'stroke-dasharray': '5 4' }, g);
        else svgEl('rect', { x: 20 + U, y: 120, width: U * r / 100, height: 40, 'class': 'sq2' }, g);
        text(g, T.nw + ' : ' + ar(np), 20, 112, 'start');
        line(g, 20 + U, 20, 20 + U, 175, 'dash');
        out.textContent = (mode === 0 ? T.o0 : T.o1)(P, r, v, np, fmt(k, 3));
      } else {
        k = 1 + r / 100;
        var caps = [], i, mx;
        for (i = 0; i <= st.n; i++) caps.push(P * Math.pow(k, i));
        mx = caps[caps.length - 1];
        var w = Math.min(34, 340 / (st.n + 1) - 6);
        for (i = 0; i <= st.n; i++) {
          var h = 150 * caps[i] / mx, x = 25 + i * (340 / (st.n + 1) + 0);
          svgEl('rect', { x: x, y: 190 - h, width: w, height: h, 'class': i === 0 ? 'sq1' : 'sq3' }, g);
          text(g, i, x + w / 2, 208);
        }
        line(g, 20, 190, 385, 190, 'axis');
        out.textContent = T.o2(P, r, st.n, caps[st.n], P * (1 + st.n * r / 100), fmt(Math.pow(k, st.n), 4));
      }
    }
    slider(ctl, T.p, 1000, 200000, 1000, st.P, function (v) { st.P = v; update(); });
    slider(ctl, T.r, 0, 100, 1, st.r, function (v) { st.r = v; update(); });
    selectCtl(ctl, T.mode, T.modes, function (v) { st.mode = v; update(); });
    var hold = html('div', { 'class': 'ctl' }, ctl);
    wrapN = hold;
    slider(hold, T.n, 1, 10, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---------- axial symmetry ---------- */
  labs['mgb-symmetry'] = function (root) {
    var T = t({
      fr: { th: 'Inclinaison de l’axe (°)', alt: 'Point P, son symétrique P′ et l’axe de symétrie passant par l’origine', pa: 'Point P (déplacez-le ou flèches)',
        out: function (p, q, m, d, dd) { return 'P ' + p + ' → P′ ' + q + ' · milieu M de [PP′] ' + m + ' sur l’axe · PM = P′M = ' + d + ' · distance de P à l’axe : ' + dd; } },
      mg: { th: 'Fiolahan’ny axe de symétrie (°)', alt: 'Teboka P, ny symétrique azy P′ ary ny axe de symétrie mandalo ny fiandohana', pa: 'Teboka P (tariho na ampiasao ny flèches)',
        out: function (p, q, m, d, dd) { return 'P ' + p + ' → P′ ' + q + ' · afovoan’ny [PP′] : M ' + m + ' eo amin’ny axe · PM = P′M = ' + d + ' · elanelan’ny P sy ny axe : ' + dd; } },
      en: { th: 'Tilt of the axis (°)', alt: 'Point P, its image P′ and the axis of symmetry through the origin', pa: 'Point P (drag it or use arrow keys)',
        out: function (p, q, m, d, dd) { return 'P ' + p + ' → P′ ' + q + ' · midpoint M of [PP′] ' + m + ' lies on the axis · PM = P′M = ' + d + ' · distance from P to the axis: ' + dd; } }
    });
    var st = { th: 60, x: 5, y: 2 }, O = { x: 200, y: 150 }, U = 20;
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var hp = handle(svg, T.pa, 'pt'), hq = svgEl('circle', { r: 7, 'class': 'pt2' }, svg);
    function X(x) { return O.x + x * U; } function Y(y) { return O.y - y * U; }
    function update() {
      var r = st.th * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r);
      var dot = st.x * ux + st.y * uy, qx = 2 * dot * ux - st.x, qy = 2 * dot * uy - st.y;
      var mx = dot * ux, my = dot * uy, dist = Math.abs(st.x * uy - st.y * ux);
      g.textContent = '';
      grid(g, 400, 300, O.x, O.y, U, U, [-10, 10], [-7, 7]);
      line(g, X(-16 * ux), Y(-16 * uy), X(16 * ux), Y(16 * uy), 'curve');
      line(g, X(st.x), Y(st.y), X(qx), Y(qy), 'dash');
      svgEl('circle', { cx: X(mx), cy: Y(my), r: 4, 'class': 'dot' }, g);
      text(g, 'M', X(mx) + 10, Y(my) - 8); text(g, 'P', X(st.x) + 12, Y(st.y) - 10); text(g, 'P′', X(qx) + 14, Y(qy) - 10);
      hp.setAttribute('cx', X(st.x)); hp.setAttribute('cy', Y(st.y));
      hq.setAttribute('cx', X(qx)); hq.setAttribute('cy', Y(qy));
      out.textContent = T.out(P(st.x, st.y), P(qx, qy), P(mx, my), fmt(Math.sqrt((st.x - mx) * (st.x - mx) + (st.y - my) * (st.y - my)), 2), fmt(dist, 2));
    }
    function move(x, y) { st.x = clamp(Math.round(x), -9, 9); st.y = clamp(Math.round(y), -6, 6); update(); }
    drag(svg, hp, function (sx, sy) { move((sx - O.x) / U, (O.y - sy) / U); }, function (dx, dy) { move(st.x + dx, st.y - dy); });
    slider(ctl, T.th, 0, 175, 5, st.th, function (v) { st.th = v; update(); });
    update();
  };

  /* ---------- triangle centres ---------- */
  labs['mgb-triangle'] = function (root) {
    var T = t({
      fr: { mode: 'Droites tracées', modes: ['médianes', 'hauteurs', 'médiatrices'], alt: 'Triangle ABC avec ses droites remarquables',
        ha: 'Sommet A', hb: 'Sommet B', hc: 'Sommet C', flat: 'Les trois points sont alignés : BC = AB + AC, ce n’est pas un vrai triangle.',
        sides: function (a, b, c, ok) { return 'BC = ' + a + ' · CA = ' + b + ' · AB = ' + c + ' · inégalité triangulaire : ' + ok; },
        yes: 'BC < AB + AC ✓', pts: function (g, h, o, ag, am) { return 'G (centre de gravité) ' + g + ' · H (orthocentre) ' + h + ' · O (centre du cercle circonscrit) ' + o + ' · AG = ' + ag + ' = 2/3 × AM avec AM = ' + am; } },
      mg: { mode: 'Tsipika alaina', modes: ['médiane', 'haavo', 'médiatrice'], alt: 'Telozoro ABC sy ny tsipika manokana ao aminy',
        ha: 'Tampon-doha A', hb: 'Tampon-doha B', hc: 'Tampon-doha C', flat: 'Eo amin’ny tsipika iray ny teboka telo : BC = AB + AC, tsy telozoro tena izy.',
        sides: function (a, b, c, ok) { return 'BC = ' + a + ' · CA = ' + b + ' · AB = ' + c + ' · tsy fitoviana telozoro : ' + ok; },
        yes: 'BC < AB + AC ✓', pts: function (g, h, o, ag, am) { return 'G (centre de gravité) ' + g + ' · H (orthocentre) ' + h + ' · O (afovoan’ny boribory mandalo ny A, B, C) ' + o + ' · AG = ' + ag + ' = 2/3 × AM, AM = ' + am; } },
      en: { mode: 'Lines drawn', modes: ['medians', 'altitudes', 'perpendicular bisectors'], alt: 'Triangle ABC with its special lines',
        ha: 'Vertex A', hb: 'Vertex B', hc: 'Vertex C', flat: 'The three points are aligned: BC = AB + AC, it is not a real triangle.',
        sides: function (a, b, c, ok) { return 'BC = ' + a + ' · CA = ' + b + ' · AB = ' + c + ' · triangle inequality: ' + ok; },
        yes: 'BC < AB + AC ✓', pts: function (g, h, o, ag, am) { return 'G (centroid) ' + g + ' · H (orthocentre) ' + h + ' · O (circumcentre) ' + o + ' · AG = ' + ag + ' = 2/3 × AM with AM = ' + am; } }
    });
    var V = [{ x: -4, y: -3 }, { x: 5, y: -2 }, { x: 0, y: 4 }], O0 = { x: 200, y: 150 }, U = 25, mode = 0;
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var hs = [handle(svg, T.ha, 'pt'), handle(svg, T.hb, 'pt'), handle(svg, T.hc, 'pt')];
    var names = ['A', 'B', 'C'];
    function X(x) { return O0.x + x * U; } function Y(y) { return O0.y - y * U; }
    function dist(p, q) { return Math.sqrt((p.x - q.x) * (p.x - q.x) + (p.y - q.y) * (p.y - q.y)); }
    function mid(p, q) { return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; }
    function L2(p, q, cls) { line(g, X(p.x), Y(p.y), X(q.x), Y(q.y), cls); }
    function update() {
      var A = V[0], B = V[1], C = V[2];
      g.textContent = '';
      grid(g, 400, 300, O0.x, O0.y, U, U, [-8, 8], [-6, 6]);
      svgEl('polygon', { points: V.map(function (p) { return X(p.x) + ',' + Y(p.y); }).join(' '), 'class': 'tri' }, g);
      var cr = (B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x);
      var a = dist(B, C), b = dist(C, A), c = dist(A, B);
      V.forEach(function (p, i) { text(g, names[i], X(p.x) + (i === 2 ? 0 : i === 0 ? -16 : 16), Y(p.y) + (i === 2 ? -16 : 6)); });
      hs.forEach(function (h, i) { h.setAttribute('cx', X(V[i].x)); h.setAttribute('cy', Y(V[i].y)); });
      if (Math.abs(cr) < 1e-9) { out.textContent = T.flat; return; }
      var G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
      var D = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
      var sa = A.x * A.x + A.y * A.y, sb = B.x * B.x + B.y * B.y, sc = C.x * C.x + C.y * C.y;
      var O = { x: (sa * (B.y - C.y) + sb * (C.y - A.y) + sc * (A.y - B.y)) / D, y: (sa * (C.x - B.x) + sb * (A.x - C.x) + sc * (B.x - A.x)) / D };
      var H = { x: A.x + B.x + C.x - 2 * O.x, y: A.y + B.y + C.y - 2 * O.y };
      var ctr;
      if (mode === 0) {
        [[A, B, C], [B, C, A], [C, A, B]].forEach(function (t3) { L2(t3[0], mid(t3[1], t3[2]), 'seg'); });
        ctr = G;
      } else if (mode === 1) {
        [[A, B, C], [B, C, A], [C, A, B]].forEach(function (t3) {
          var p = t3[0], q = t3[1], r = t3[2], dx = r.x - q.x, dy = r.y - q.y, k = ((p.x - q.x) * dx + (p.y - q.y) * dy) / (dx * dx + dy * dy);
          var f = { x: q.x + k * dx, y: q.y + k * dy };
          L2(p, f, 'tangent');
          if (k < 0 || k > 1) L2(q.x === f.x && q.y === f.y ? q : (k < 0 ? q : r), f, 'dash');
        });
        ctr = H;
      } else {
        [[A, B], [B, C], [C, A]].forEach(function (s) {
          var m = mid(s[0], s[1]), dx = -(s[1].y - s[0].y), dy = s[1].x - s[0].x, n = Math.sqrt(dx * dx + dy * dy);
          dx = dx / n * 14; dy = dy / n * 14;
          L2({ x: m.x - dx, y: m.y - dy }, { x: m.x + dx, y: m.y + dy }, 'curve');
          svgEl('circle', { cx: X(m.x), cy: Y(m.y), r: 3, 'class': 'dot' }, g);
        });
        svgEl('circle', { cx: X(O.x), cy: Y(O.y), r: U * dist(O, A), 'class': 'circ' }, g);
        ctr = O;
      }
      svgEl('circle', { cx: X(ctr.x), cy: Y(ctr.y), r: 5, 'class': 'pt2' }, g);
      var M = mid(B, C), ok = a < b + c - 1e-9 ? T.yes : 'BC = AB + AC';
      out.textContent = T.sides(fmt(a, 2), fmt(b, 2), fmt(c, 2), ok) + ' · ' + T.pts(P(G.x, G.y), P(H.x, H.y), P(O.x, O.y), fmt(dist(A, G), 2), fmt(dist(A, M), 2));
    }
    function mover(i) {
      function set(x, y) { V[i] = { x: clamp(Math.round(x), -8, 8), y: clamp(Math.round(y), -5, 5) }; update(); }
      drag(svg, hs[i], function (sx, sy) { set((sx - O0.x) / U, (O0.y - sy) / U); }, function (dx, dy) { set(V[i].x + dx, V[i].y - dy); });
    }
    mover(0); mover(1); mover(2);
    selectCtl(ctl, T.mode, T.modes, function (v) { mode = v; update(); });
    update();
  };

  /* ---------- parallelogram ---------- */
  labs['mgb-parallelogram'] = function (root) {
    var T = t({
      fr: { alt: 'Parallélogramme ABCD avec ses diagonales', hb: 'Sommet B (déplacez-le)', hd: 'Sommet D (déplacez-le)',
        kinds: ['parallélogramme quelconque', 'losange', 'rectangle', 'carré'], flat: 'A, B, D sont alignés : le parallélogramme est aplati.',
        out: function (ab, ad, aa, ab2, m, kind, area) { return 'AB = DC = ' + ab + ' · AD = BC = ' + ad + ' · angle A = ' + aa + '° et angle B = ' + ab2 + '° (somme 180°) · milieu de [AC] = milieu de [BD] = ' + m + ' · ' + kind + ' · aire ' + area; } },
      mg: { alt: 'Parallélogramme ABCD sy ny diagonaliny', hb: 'Tampon-doha B (tariho)', hd: 'Tampon-doha D (tariho)',
        kinds: ['parallélogramme tsotra', 'losange', 'efatra-zoro mahitsizoro', 'efamira'], flat: 'Eo amin’ny tsipika iray ny A, B, D : ripaka ny parallélogramme.',
        out: function (ab, ad, aa, ab2, m, kind, area) { return 'AB = DC = ' + ab + ' · AD = BC = ' + ad + ' · zoro A = ' + aa + '° ary zoro B = ' + ab2 + '° (fitambarana 180°) · afovoan’ny [AC] = afovoan’ny [BD] = ' + m + ' · ' + kind + ' · velarana ' + area; } },
      en: { alt: 'Parallelogram ABCD with its diagonals', hb: 'Vertex B (drag it)', hd: 'Vertex D (drag it)',
        kinds: ['general parallelogram', 'rhombus', 'rectangle', 'square'], flat: 'A, B, D are aligned: the parallelogram is flat.',
        out: function (ab, ad, aa, ab2, m, kind, area) { return 'AB = DC = ' + ab + ' · AD = BC = ' + ad + ' · angle A = ' + aa + '° and angle B = ' + ab2 + '° (sum 180°) · midpoint of [AC] = midpoint of [BD] = ' + m + ' · ' + kind + ' · area ' + area; } }
    });
    var A = { x: -4, y: -3 }, B = { x: 3, y: -3 }, D = { x: -1, y: 3 }, O0 = { x: 200, y: 150 }, U = 20;
    var svg = frame(root, 400, 300, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var hb = handle(svg, T.hb, 'pt'), hd = handle(svg, T.hd, 'pt2');
    function X(x) { return O0.x + x * U; } function Y(y) { return O0.y - y * U; }
    function ok(C) { return Math.abs(C.x) <= 9 && Math.abs(C.y) <= 6; }
    function update() {
      var C = { x: B.x + D.x - A.x, y: B.y + D.y - A.y };
      var ux = B.x - A.x, uy = B.y - A.y, vx = D.x - A.x, vy = D.y - A.y;
      var cr = ux * vy - uy * vx, dt = ux * vx + uy * vy, l1 = ux * ux + uy * uy, l2 = vx * vx + vy * vy;
      g.textContent = '';
      grid(g, 400, 300, O0.x, O0.y, U, U, [-10, 10], [-7, 7]);
      var pts = [A, B, C, D];
      svgEl('polygon', { points: pts.map(function (p) { return X(p.x) + ',' + Y(p.y); }).join(' '), 'class': 'tri' }, g);
      line(g, X(A.x), Y(A.y), X(C.x), Y(C.y), 'dash'); line(g, X(B.x), Y(B.y), X(D.x), Y(D.y), 'dash');
      var M = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
      svgEl('circle', { cx: X(M.x), cy: Y(M.y), r: 4, 'class': 'dot' }, g);
      [['A', A, -14, 16], ['B', B, 14, 16], ['C', C, 14, -10], ['D', D, -14, -10]].forEach(function (q) { text(g, q[0], X(q[1].x) + q[2], Y(q[1].y) + q[3]); });
      hb.setAttribute('cx', X(B.x)); hb.setAttribute('cy', Y(B.y)); hd.setAttribute('cx', X(D.x)); hd.setAttribute('cy', Y(D.y));
      if (cr === 0) { out.textContent = T.flat; return; }
      var angA = Math.acos(dt / Math.sqrt(l1 * l2)) * 180 / Math.PI;
      var kind = T.kinds[dt === 0 ? (l1 === l2 ? 3 : 2) : (l1 === l2 ? 1 : 0)];
      out.textContent = T.out(fmt(Math.sqrt(l1), 2), fmt(Math.sqrt(l2), 2), fmt(angA, 1), fmt(180 - angA, 1), P(M.x, M.y), kind, fmt(Math.abs(cr), 1));
    }
    function mover(h, Q, lab) {
      function set(x, y) {
        var n = { x: clamp(Math.round(x), -9, 9), y: clamp(Math.round(y), -6, 6) }, old = { x: Q.x, y: Q.y };
        Q.x = n.x; Q.y = n.y;
        if (!ok({ x: B.x + D.x - A.x, y: B.y + D.y - A.y })) { Q.x = old.x; Q.y = old.y; }
        update();
      }
      drag(svg, h, function (sx, sy) { set((sx - O0.x) / U, (O0.y - sy) / U); }, function (dx, dy) { set(Q.x + dx, Q.y - dy); });
    }
    mover(hb, B); mover(hd, D);
    update();
  };

  /* ---------- areas: triangle, parallelogram, trapezium ---------- */
  labs['mgb-area'] = function (root) {
    var T = t({
      fr: { shape: 'Figure', shapes: ['triangle', 'parallélogramme', 'trapèze'], b: 'Grande base B (m)', c: 'Petite base c (m)', h: 'Hauteur h (m)', s: 'Décalage du sommet (m)', copy: 'Ajouter la copie tournée d’un demi-tour',
        alt: 'Figure avec sa hauteur en pointillés',
        o: [function (B, h, A) { return 'Triangle : A = B × h ÷ 2 = ' + B + ' × ' + h + ' ÷ 2 = ' + A + ' m²'; },
          function (B, h, A) { return 'Parallélogramme : A = B × h = ' + B + ' × ' + h + ' = ' + A + ' m²'; },
          function (B, h, A, c) { return 'Trapèze : A = (B + c) × h ÷ 2 = (' + B + ' + ' + c + ') × ' + h + ' ÷ 2 = ' + A + ' m²'; }],
        cp: function (A) { return ' · Avec la copie : parallélogramme d’aire ' + A + ' m² = 2 × ' + (A / 2) + ' m².'; } },
      mg: { shape: 'Endrika', shapes: ['telozoro', 'parallélogramme', 'trapèze'], b: 'Fototra lehibe B (m)', c: 'Fototra kely c (m)', h: 'Haavo h (m)', s: 'Fiovan’ny toeran’ny tampon-doha (m)', copy: 'Ampio ny kopia nohodinina 180° (demi-tour)',
        alt: 'Endrika miaraka amin’ny haavony amin’ny tsipika tapaka-tapaka',
        o: [function (B, h, A) { return 'Telozoro : A = B × h ÷ 2 = ' + B + ' × ' + h + ' ÷ 2 = ' + A + ' m²'; },
          function (B, h, A) { return 'Parallélogramme : A = B × h = ' + B + ' × ' + h + ' = ' + A + ' m²'; },
          function (B, h, A, c) { return 'Trapèze : A = (B + c) × h ÷ 2 = (' + B + ' + ' + c + ') × ' + h + ' ÷ 2 = ' + A + ' m²'; }],
        cp: function (A) { return ' · Miaraka amin’ny kopia : parallélogramme, velarana ' + A + ' m² = 2 × ' + (A / 2) + ' m².'; } },
      en: { shape: 'Shape', shapes: ['triangle', 'parallelogram', 'trapezium'], b: 'Long base B (m)', c: 'Short base c (m)', h: 'Height h (m)', s: 'Shift of the top vertex (m)', copy: 'Add the copy turned by a half-turn',
        alt: 'Shape with its height as a dashed line',
        o: [function (B, h, A) { return 'Triangle: A = B × h ÷ 2 = ' + B + ' × ' + h + ' ÷ 2 = ' + A + ' m²'; },
          function (B, h, A) { return 'Parallelogram: A = B × h = ' + B + ' × ' + h + ' = ' + A + ' m²'; },
          function (B, h, A, c) { return 'Trapezium: A = (B + c) × h ÷ 2 = (' + B + ' + ' + c + ') × ' + h + ' ÷ 2 = ' + A + ' m²'; }],
        cp: function (A) { return ' · With the copy: a parallelogram of area ' + A + ' m² = 2 × ' + (A / 2) + ' m².'; } }
    });
    var st = { shape: 0, B: 8, c: 4, h: 5, s: 2, copy: false };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 260, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var wc;
    function update() {
      var B = st.B, c = st.c, h = st.h, s = st.s, sh = st.shape, pts, A;
      g.textContent = '';
      wc.style.display = sh === 2 ? '' : 'none';
      if (sh === 0) { pts = [[0, 0], [B, 0], [s, h]]; A = B * h / 2; }
      else if (sh === 1) { pts = [[0, 0], [B, 0], [B + s, h], [s, h]]; A = B * h; }
      else { pts = [[0, 0], [B, 0], [s + c, h], [s, h]]; A = (B + c) * h / 2; }
      var all = pts.slice(), cp = null;
      if (st.copy && sh !== 1) {
        var r = pts[1], q = pts[2], mx = (r[0] + q[0]) / 2, my = (r[1] + q[1]) / 2;
        cp = pts.map(function (p) { return [2 * mx - p[0], 2 * my - p[1]]; });
        all = all.concat(cp);
      }
      var x0 = Math.min.apply(null, all.map(function (p) { return p[0]; })), x1 = Math.max.apply(null, all.map(function (p) { return p[0]; }));
      var sc = Math.min(340 / Math.max(x1 - x0, 1), 170 / h), ox = 30 - x0 * sc + (340 - (x1 - x0) * sc) / 2, oy = 215;
      function pp(p) { return (ox + p[0] * sc) + ',' + (oy - p[1] * sc); }
      svgEl('polygon', { points: pts.map(pp).join(' '), 'class': 'sq1' }, g);
      if (cp) svgEl('polygon', { points: cp.map(pp).join(' '), 'class': 'sq2' }, g);
      line(g, ox + s * sc, oy - h * sc, ox + s * sc, oy, 'dash');
      text(g, 'h = ' + h, ox + s * sc + 6, oy - h * sc / 2, 'start');
      text(g, 'B = ' + B, ox + B * sc / 2, oy + 20);
      if (sh === 2) text(g, 'c = ' + c, ox + (s + c / 2) * sc, oy - h * sc - 8);
      var msg = sh === 2 ? T.o[2](B, h, fmt(A, 2), c) : T.o[sh](B, h, fmt(A, 2));
      if (cp) msg += T.cp(fmt(sh === 0 ? B * h : (B + c) * h, 2));
      out.textContent = msg;
    }
    selectCtl(ctl, T.shape, T.shapes, function (v) { st.shape = v; update(); });
    slider(ctl, T.b, 2, 12, 1, st.B, function (v) { st.B = v; update(); });
    wc = html('div', { 'class': 'ctl' }, ctl);
    slider(wc, T.c, 1, 12, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, T.h, 1, 8, 1, st.h, function (v) { st.h = v; update(); });
    slider(ctl, T.s, -3, 4, 1, st.s, function (v) { st.s = v; update(); });
    checkCtl(ctl, T.copy, function (v) { st.copy = v; update(); });
    update();
  };

  /* ---------- statistics diagrams ---------- */
  labs['mgb-diagram'] = function (root) {
    var T = t({
      fr: { cat: ['riz', 'manioc', 'maïs', 'haricots'], view: 'Diagramme', views: ['en barres', 'circulaire', 'tableau'], alt: 'Diagramme des cultures des paysans',
        cols: ['Culture', 'Effectif', 'Fréquence', '%', 'Angle'], none: 'Aucun paysan : augmentez un effectif.',
        out: function (N, parts) { return 'Effectif total N = ' + N + ' · ' + parts + ' · somme des fréquences = 1 (100 %), somme des angles = 360°'; } },
      mg: { cat: ['vary', 'mangahazo', 'katsaka', 'tsaramaso'], view: 'Diagrama', views: ['andry', 'boribory', 'tabilao'], alt: 'Diagrama mampiseho ny voly ambolen’ny tantsaha',
        cols: ['Voly', 'Isa', 'Fréquence', '%', 'Zoro'], none: 'Tsy misy tantsaha : ampitombo ny isa iray.',
        out: function (N, parts) { return 'Isa manontolo N = ' + N + ' · ' + parts + ' · fitambaran’ny fréquence = 1 (100 %), fitambaran’ny zoro = 360°'; } },
      en: { cat: ['rice', 'cassava', 'maize', 'beans'], view: 'Diagram', views: ['bar chart', 'pie chart', 'table'], alt: 'Diagram of the crops grown by farmers',
        cols: ['Crop', 'Count', 'Frequency', '%', 'Angle'], none: 'No farmers: increase one count.',
        out: function (N, parts) { return 'Total count N = ' + N + ' · ' + parts + ' · frequencies add up to 1 (100%), angles add up to 360°'; } }
    });
    var n = [20, 10, 6, 4], view = 0, COL = ['#4a90c2', '#d9822b', '#3f9a64', '#9b6ac1'];
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 260, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var N = n[0] + n[1] + n[2] + n[3], i, parts = [];
      g.textContent = '';
      for (i = 0; i < 4; i++) parts.push(T.cat[i] + ' ' + n[i] + ' (' + (N ? fmt(100 * n[i] / N, 1) : '0') + ' %, ' + (N ? fmt(360 * n[i] / N, 1) : '0') + '°)');
      out.textContent = T.out(N, parts.join(' ; '));
      if (view === 0) {
        var mx = Math.max(10, Math.max.apply(null, n)), s = 170 / mx, k;
        line(g, 40, 200, 390, 200, 'axis'); line(g, 40, 20, 40, 200, 'axis');
        for (k = 0; k <= mx; k += (mx > 20 ? 10 : 5)) { line(g, 36, 200 - k * s, 390, 200 - k * s, 'grid'); text(g, k, 30, 204 - k * s, 'end'); }
        for (i = 0; i < 4; i++) {
          svgEl('rect', { x: 60 + i * 85, y: 200 - n[i] * s, width: 55, height: n[i] * s, fill: COL[i], 'fill-opacity': 0.75, stroke: 'currentColor' }, g);
          text(g, T.cat[i], 87 + i * 85, 222); text(g, n[i], 87 + i * 85, 194 - n[i] * s);
        }
      } else if (view === 1) {
        if (!N) { text(g, T.none, 200, 130); return; }
        var cx = 130, cy = 130, r = 105, a0 = -Math.PI / 2;
        for (i = 0; i < 4; i++) {
          if (!n[i]) continue;
          var a1 = a0 + 2 * Math.PI * n[i] / N;
          if (n[i] === N) svgEl('circle', { cx: cx, cy: cy, r: r, fill: COL[i], 'fill-opacity': 0.75, stroke: 'currentColor' }, g);
          else svgEl('path', { d: 'M' + cx + ',' + cy + ' L' + (cx + r * Math.cos(a0)) + ',' + (cy + r * Math.sin(a0)) + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + (cx + r * Math.cos(a1)) + ',' + (cy + r * Math.sin(a1)) + ' Z', fill: COL[i], 'fill-opacity': 0.75, stroke: 'currentColor' }, g);
          a0 = a1;
        }
        for (i = 0; i < 4; i++) {
          svgEl('rect', { x: 265, y: 70 + i * 28, width: 14, height: 14, fill: COL[i], 'fill-opacity': 0.75, stroke: 'currentColor' }, g);
          text(g, T.cat[i] + ' : ' + fmt(360 * n[i] / N, 0) + '°', 288, 82 + i * 28, 'start');
        }
      } else {
        var xs = [15, 120, 195, 280, 345];
        T.cols.forEach(function (c, j) { text(g, c, xs[j], 40, 'start', 'lbl'); });
        line(g, 10, 50, 390, 50, 'axis');
        for (i = 0; i < 4; i++) {
          var row = [T.cat[i], String(n[i]), N ? fmt(n[i] / N, 3) : '0', N ? fmt(100 * n[i] / N, 1) : '0', N ? fmt(360 * n[i] / N, 1) + '°' : '0°'];
          row.forEach(function (c, j) { text(g, c, xs[j], 80 + i * 32, 'start'); });
        }
        line(g, 10, 200, 390, 200, 'axis');
        ['Total', String(N), N ? '1' : '0', N ? '100' : '0', N ? '360°' : '0°'].forEach(function (c, j) { text(g, c, xs[j], 226, 'start'); });
      }
    }
    for (var i = 0; i < 4; i++) (function (i) { slider(ctl, T.cat[i], 0, 40, 1, n[i], function (v) { n[i] = v; update(); }); })(i);
    selectCtl(ctl, T.view, T.views, function (v) { view = v; update(); });
    update();
  };

  /* ---------- translation and vectors ---------- */
  labs['mgb-translation'] = function (root) {
    var T = t({
      fr: { ux: 'u : déplacement horizontal', uy: 'u : déplacement vertical', vx: 'v : déplacement horizontal', vy: 'v : déplacement vertical', comp: 'Enchaîner la translation de v après celle de u',
        alt: 'Triangle ABC et ses images par translation',
        out: function (u, nu, A1, B1, C1, extra) { return 'u = ' + u + ' · longueur ‖u‖ = ' + nu + ' · A′ ' + A1 + ', B′ ' + B1 + ', C′ ' + C1 + ' · AA′ = BB′ = CC′ = u' + extra; },
        ex: function (s, A2) { return ' · puis v : A″ ' + A2 + ' · u + v = ' + s + ' : un seul déplacement de A à A″'; } },
      mg: { ux: 'u : fihetsika mitsivalana', uy: 'u : fihetsika mitsangana', vx: 'v : fihetsika mitsivalana', vy: 'v : fihetsika mitsangana', comp: 'Arahina ny translation v aorian’ny an’i u',
        alt: 'Telozoro ABC sy ny sariny aorian’ny translation',
        out: function (u, nu, A1, B1, C1, extra) { return 'u = ' + u + ' · halavany ‖u‖ = ' + nu + ' · A′ ' + A1 + ', B′ ' + B1 + ', C′ ' + C1 + ' · AA′ = BB′ = CC′ = u' + extra; },
        ex: function (s, A2) { return ' · avy eo v : A″ ' + A2 + ' · u + v = ' + s + ' : fihetsika iray avy amin’ny A mankany A″'; } },
      en: { ux: 'u: horizontal move', uy: 'u: vertical move', vx: 'v: horizontal move', vy: 'v: vertical move', comp: 'Follow the translation by u with the translation by v',
        alt: 'Triangle ABC and its images under translations',
        out: function (u, nu, A1, B1, C1, extra) { return 'u = ' + u + ' · length ‖u‖ = ' + nu + ' · A′ ' + A1 + ', B′ ' + B1 + ', C′ ' + C1 + ' · AA′ = BB′ = CC′ = u' + extra; },
        ex: function (s, A2) { return ' · then v: A″ ' + A2 + ' · u + v = ' + s + ': a single move from A to A″'; } }
    });
    var st = { ux: 4, uy: 2, vx: -1, vy: -3, comp: false }, O0 = { x: 200, y: 170 }, U = 18;
    var tri = [[-2, -1], [1, -1], [0, 1]];
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 340, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return O0.x + x * U; } function Y(y) { return O0.y - y * U; }
    function poly(dx, dy, cls) {
      svgEl('polygon', { points: tri.map(function (p) { return X(p[0] + dx) + ',' + Y(p[1] + dy); }).join(' '), 'class': cls }, g);
    }
    function vec(a, b) { return '(' + sgn(a) + ' ; ' + sgn(b) + ')'; }
    function update() {
      g.textContent = '';
      grid(g, 400, 340, O0.x, O0.y, U, U, [-11, 11], [-9, 9]);
      poly(0, 0, 'tri'); poly(st.ux, st.uy, 'sq1');
      var extra = '';
      arrow(g, X(tri[0][0]), Y(tri[0][1]), X(tri[0][0] + st.ux), Y(tri[0][1] + st.uy), 'seg');
      arrow(g, X(tri[1][0]), Y(tri[1][1]), X(tri[1][0] + st.ux), Y(tri[1][1] + st.uy), 'seg');
      arrow(g, X(tri[2][0]), Y(tri[2][1]), X(tri[2][0] + st.ux), Y(tri[2][1] + st.uy), 'seg');
      var names = ['A', 'B', 'C'];
      tri.forEach(function (p, i) { text(g, names[i], X(p[0]) + (i === 0 ? -12 : i === 1 ? 12 : 0), Y(p[1]) + (i === 2 ? -10 : 16)); });
      if (st.comp) {
        var tx = st.ux + st.vx, ty = st.uy + st.vy;
        poly(tx, ty, 'sq2');
        arrow(g, X(tri[0][0] + st.ux), Y(tri[0][1] + st.uy), X(tri[0][0] + tx), Y(tri[0][1] + ty), 'tangent');
        arrow(g, X(tri[0][0]), Y(tri[0][1]), X(tri[0][0] + tx), Y(tri[0][1] + ty), 'tangent');
        extra = T.ex(vec(tx, ty), vec(tri[0][0] + tx, tri[0][1] + ty));
      }
      var nu = Math.sqrt(st.ux * st.ux + st.uy * st.uy);
      out.textContent = T.out(vec(st.ux, st.uy), fmt(nu, 2), vec(tri[0][0] + st.ux, tri[0][1] + st.uy), vec(tri[1][0] + st.ux, tri[1][1] + st.uy), vec(tri[2][0] + st.ux, tri[2][1] + st.uy), extra);
    }
    slider(ctl, T.ux, -4, 4, 1, st.ux, function (v) { st.ux = v; update(); });
    slider(ctl, T.uy, -4, 4, 1, st.uy, function (v) { st.uy = v; update(); });
    slider(ctl, T.vx, -4, 4, 1, st.vx, function (v) { st.vx = v; update(); });
    slider(ctl, T.vy, -4, 4, 1, st.vy, function (v) { st.vy = v; update(); });
    checkCtl(ctl, T.comp, function (v) { st.comp = v; update(); });
    update();
  };
})();
