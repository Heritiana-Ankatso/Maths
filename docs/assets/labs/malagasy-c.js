/* Figures of the Malagasy lycée lessons (prefix mgc-). Vanilla JS, no network, no storage, no eval. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, frame = L.frame, readout = L.readout,
    line = L.line, fmt = L.fmt, clamp = L.clamp, t = L.t, labs = L.labs;

  function nf(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }
  function text(svg, s, x, y, anchor) {
    var e = svgEl('text', { x: x, y: y, 'class': 'lbl', 'text-anchor': anchor || 'middle' }, svg);
    e.textContent = s; return e;
  }
  function num(x, d) { return fmt(x, d === undefined ? 2 : d); }
  function setSlider(s, v) { s.input.value = v; s.out.textContent = fmt(+v); }
  function arrow(g, x1, y1, x2, y2, color, w) {
    var a = svgEl('line', { x1: x1, y1: y1, x2: x2, y2: y2 }, g);
    a.style.stroke = color; a.style.strokeWidth = w || 3;
    var d = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
    if (d < 1) return;
    var ux = (x2 - x1) / d, uy = (y2 - y1) / d, s = 10;
    var p = [x2, y2, x2 - s * ux + 5 * uy, y2 - s * uy - 5 * ux, x2 - s * ux - 5 * uy, y2 - s * uy + 5 * ux];
    var h = svgEl('polygon', { points: p.join(',') }, g);
    h.style.fill = color; h.style.stroke = 'none';
  }
  /* axes with unit ticks; X(x) and Y(y) map maths to svg */
  function axes(g, W, H, X, Y, xr, yr) {
    for (var i = Math.ceil(xr[0]); i <= xr[1]; i++) line(g, X(i), 0, X(i), H, i === 0 ? 'axis' : 'grid');
    for (var j = Math.ceil(yr[0]); j <= yr[1]; j++) line(g, 0, Y(j), W, Y(j), j === 0 ? 'axis' : 'grid');
  }
  /* polyline of f on [x0,x1], broken where f is undefined or outside [ymin,ymax] */
  function plotFn(g, f, X, Y, x0, x1, ymin, ymax, cls, n) {
    n = n || 400;
    var d = '', pen = false, prev = null;
    for (var i = 0; i <= n; i++) {
      var x = x0 + (x1 - x0) * i / n, y = f(x);
      if (!isFinite(y) || y < ymin || y > ymax) { pen = false; prev = null; continue; }
      if (prev !== null && Math.abs(y - prev) > (ymax - ymin) * 0.6) pen = false;
      d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1) + ' ';
      pen = true; prev = y;
    }
    return svgEl('path', { d: d, fill: 'none', 'class': cls || 'curve' }, g);
  }
  function dot(g, x, y, cls, r) { return svgEl('circle', { cx: x, cy: y, r: r || 6, 'class': cls || 'pt' }, g); }

  /* ---------- vectors ---------- */
  labs['mgc-vector'] = function (root) {
    var T = t({
      fr: { ux: 'u : abscisse', uy: 'u : ordonnée', vx: 'v : abscisse', vy: 'v : ordonnée', alt: 'Repère avec les vecteurs u, v et leur somme u + v',
        yes: 'colinéaires', no: 'non colinéaires',
        out: function (u, v, s, nu, nv, d, c) { return 'u = ' + u + ' · v = ' + v + ' · u + v = ' + s + ' · ‖u‖ = ' + nu + ' · ‖v‖ = ' + nv + ' · det(u, v) = ' + d + ' → ' + c; } },
      mg: { ux: 'u : x', uy: 'u : y', vx: 'v : x', vy: 'v : y', alt: 'Fototra misy ny vecteurs u, v ary ny fitambarany u + v',
        yes: 'colinéaires', no: 'tsy colinéaires',
        out: function (u, v, s, nu, nv, d, c) { return 'u = ' + u + ' · v = ' + v + ' · u + v = ' + s + ' · ‖u‖ = ' + nu + ' · ‖v‖ = ' + nv + ' · det(u, v) = ' + d + ' → ' + c; } },
      en: { ux: 'u: x-coordinate', uy: 'u: y-coordinate', vx: 'v: x-coordinate', vy: 'v: y-coordinate', alt: 'Grid with vectors u, v and their sum u + v',
        yes: 'collinear', no: 'not collinear',
        out: function (u, v, s, nu, nv, d, c) { return 'u = ' + u + ' · v = ' + v + ' · u + v = ' + s + ' · ‖u‖ = ' + nu + ' · ‖v‖ = ' + nv + ' · det(u, v) = ' + d + ' → ' + c; } }
    });
    var st = { ux: 3, uy: 1, vx: 1, vy: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 340, ox = 200, oy = 170, k = 20;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return ox + x * k; } function Y(y) { return oy - y * k; }
    function pair(a, b) { return '(' + a + ' ; ' + b + ')'; }
    function update() {
      g.textContent = '';
      axes(g, W, H, X, Y, [-10, 10], [-8, 8]);
      var sx = st.ux + st.vx, sy = st.uy + st.vy;
      line(g, X(st.ux), Y(st.uy), X(sx), Y(sy), 'dash');
      line(g, X(st.vx), Y(st.vy), X(sx), Y(sy), 'dash');
      arrow(g, X(0), Y(0), X(st.ux), Y(st.uy), 'var(--accent)');
      arrow(g, X(0), Y(0), X(st.vx), Y(st.vy), 'var(--accent2)');
      arrow(g, X(0), Y(0), X(sx), Y(sy), 'var(--ok)');
      text(g, 'u', X(st.ux / 2) - 8, Y(st.uy / 2) - 8);
      text(g, 'v', X(st.vx / 2) + 10, Y(st.vy / 2) - 6);
      text(g, 'u + v', X(sx) + 6, Y(sy) - 8);
      var d = st.ux * st.vy - st.uy * st.vx;
      out.textContent = T.out(pair(st.ux, st.uy), pair(st.vx, st.vy), pair(sx, sy),
        num(Math.sqrt(st.ux * st.ux + st.uy * st.uy)), num(Math.sqrt(st.vx * st.vx + st.vy * st.vy)), d, d === 0 ? T.yes : T.no);
    }
    ['ux', 'uy', 'vx', 'vy'].forEach(function (key) {
      slider(ctl, T[key], -4, 4, 1, st[key], function (v) { st[key] = v; update(); });
    });
    update();
  };

  /* ---------- equation of a line through two points ---------- */
  labs['mgc-line'] = function (root) {
    var T = t({
      fr: { xa: 'xA', ya: 'yA', xb: 'xB', yb: 'yB', alt: 'Droite passant par deux points A et B',
        same: 'A et B sont confondus : il n’y a pas une seule droite. Déplacez B.',
        vert: function (k, d) { return 'Droite verticale : x = ' + k + ' · vecteur directeur ' + d; },
        oblique: function (m, p, e, d) { return 'Pente m = ' + m + ' · ordonnée à l’origine p = ' + p + ' · y = ' + e + ' · vecteur directeur ' + d; },
        cart: function (s) { return ' · forme ' + s; } },
      mg: { xa: 'xA', ya: 'yA', xb: 'xB', yb: 'yB', alt: 'Tsipika mahitsy mandalo ny teboka A sy B',
        same: 'Iray ny A sy B : tsy tokana ny tsipika. Afindrao ny B.',
        vert: function (k, d) { return 'Tsipika mitsangana : x = ' + k + ' · vecteur directeur ' + d; },
        oblique: function (m, p, e, d) { return 'Fiolahana m = ' + m + ' · p (teboka tapahan’ny axe y) = ' + p + ' · y = ' + e + ' · vecteur directeur ' + d; },
        cart: function (s) { return ' · endrika ' + s; } },
      en: { xa: 'xA', ya: 'yA', xb: 'xB', yb: 'yB', alt: 'Line through two points A and B',
        same: 'A and B coincide: there is no single line. Move B.',
        vert: function (k, d) { return 'Vertical line: x = ' + k + ' · direction vector ' + d; },
        oblique: function (m, p, e, d) { return 'Slope m = ' + m + ' · y-intercept p = ' + p + ' · y = ' + e + ' · direction vector ' + d; },
        cart: function (s) { return ' · form ' + s; } }
    });
    var st = { xa: 1, ya: 3, xb: 4, yb: 9 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 300, ox = 200, oy = 150, k = 25;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return ox + x * k; } function Y(y) { return oy - y * k; }
    function pair(a, b) { return '(' + a + ' ; ' + b + ')'; }
    function lin(a, b, c) {
      var s = '';
      function term(co, v) { if (co === 0) return ''; var ab = Math.abs(co), body = (ab === 1 ? '' : ab) + v; return (s === '' ? (co < 0 ? '−' : '') : (co < 0 ? ' − ' : ' + ')) + body; }
      s += term(a, 'x'); s += term(b, 'y');
      if (c !== 0) s += (s === '' ? (c < 0 ? '−' : '') : (c < 0 ? ' − ' : ' + ')) + Math.abs(c);
      return s + ' = 0';
    }
    function update() {
      g.textContent = '';
      axes(g, W, H, X, Y, [-8, 8], [-6, 6]);
      var dx = st.xb - st.xa, dy = st.yb - st.ya;
      if (dx === 0 && dy === 0) { dot(g, X(st.xa), Y(st.ya), 'pt'); out.textContent = T.same; return; }
      if (dx === 0) line(g, X(st.xa), -500, X(st.xa), 800, 'curve');
      else { var m0 = dy / dx, p0 = st.ya - m0 * st.xa; line(g, X(-30), Y(m0 * -30 + p0), X(30), Y(m0 * 30 + p0), 'curve'); }
      dot(g, X(st.xa), Y(st.ya), 'pt'); dot(g, X(st.xb), Y(st.yb), 'pt2');
      text(g, 'A', X(st.xa) - 10, Y(st.ya) - 10); text(g, 'B', X(st.xb) + 12, Y(st.yb) - 10);
      var a = st.ya - st.yb, b = dx, c = -(a * st.xa + b * st.ya);
      var cart = lin(a, b, c), dv = pair(dx, dy);
      if (dx === 0) out.textContent = T.vert(st.xa, dv) + T.cart(cart);
      else {
        var m = dy / dx, p = st.ya - m * st.xa;
        var e = (m === 0 ? '' : (Math.abs(m) === 1 ? (m < 0 ? '−' : '') : num(m)) + 'x') + (p === 0 && m !== 0 ? '' : (m === 0 ? num(p) : (p < 0 ? ' − ' : ' + ') + num(Math.abs(p))));
        out.textContent = T.oblique(num(m), num(p), e, dv) + T.cart(cart);
      }
    }
    ['xa', 'ya', 'xb', 'yb'].forEach(function (key, i) {
      var lim = i % 2 === 0 ? 6 : 5;
      slider(ctl, T[key], -lim, lim, 1, st[key], function (v) { st[key] = v; update(); });
    });
    update();
  };

  /* ---------- reference functions: square and inverse ---------- */
  labs['mgc-ref'] = function (root) {
    var T = t({
      fr: { fn: 'Fonction', sq: 'carré  x²', inv: 'inverse  1/x', x1: 'x₁', x2: 'x₂', alt: 'Courbe de la fonction carré ou inverse avec deux points',
        undef: 'non définie (division par 0)',
        up: 'x₁ < x₂ et f(x₁) < f(x₂) : la fonction a monté', down: 'x₁ < x₂ et f(x₁) > f(x₂) : la fonction a descendu', eq: 'f(x₁) = f(x₂)', same: 'x₁ = x₂',
        out: function (f, a, b, c) { return f + ' · f(x₁) = ' + a + ' · f(x₂) = ' + b + ' → ' + c; } },
      mg: { fn: 'Fiasa', sq: 'carré  x²', inv: 'inverse  1/x', x1: 'x₁', x2: 'x₂', alt: 'Sarin’ny fiasa carré na inverse miaraka amin’ny teboka roa',
        undef: 'tsy voafaritra (zarana amin’ny 0)',
        up: 'x₁ < x₂ ary f(x₁) < f(x₂) : niakatra ny fiasa', down: 'x₁ < x₂ ary f(x₁) > f(x₂) : nidina ny fiasa', eq: 'f(x₁) = f(x₂)', same: 'x₁ = x₂',
        out: function (f, a, b, c) { return f + ' · f(x₁) = ' + a + ' · f(x₂) = ' + b + ' → ' + c; } },
      en: { fn: 'Function', sq: 'square  x²', inv: 'inverse  1/x', x1: 'x₁', x2: 'x₂', alt: 'Graph of the square or inverse function with two points',
        undef: 'not defined (division by 0)',
        up: 'x₁ < x₂ and f(x₁) < f(x₂): the function went up', down: 'x₁ < x₂ and f(x₁) > f(x₂): the function went down', eq: 'f(x₁) = f(x₂)', same: 'x₁ = x₂',
        out: function (f, a, b, c) { return f + ' · f(x₁) = ' + a + ' · f(x₂) = ' + b + ' → ' + c; } }
    });
    var st = { inv: false, x1: -2, x2: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 300, ox = 200, oy = 200, sx = 45, sy = 20;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    function f(x) { return st.inv ? (x === 0 ? NaN : 1 / x) : x * x; }
    function update() {
      g.textContent = '';
      axes(g, W, H, X, Y, [-4, 4], [-5, 10]);
      plotFn(g, f, X, Y, -4.4, 4.4, -5, 10, 'curve', 880);
      var y1 = f(st.x1), y2 = f(st.x2), res;
      var i1 = isFinite(y1), i2 = isFinite(y2);
      if (i1) { dot(g, X(st.x1), Y(y1), 'pt'); text(g, 'x₁', X(st.x1), Y(0) + 18); }
      if (i2) { dot(g, X(st.x2), Y(y2), 'pt2'); text(g, 'x₂', X(st.x2), Y(0) + 18); }
      if (i1 && i2) {
        var lo = Math.min(st.x1, st.x2), hi = Math.max(st.x1, st.x2), fl = f(lo), fh = f(hi);
        if (lo === hi) res = T.same; else res = fl < fh ? T.up : fl > fh ? T.down : T.eq;
      } else res = T.undef;
      out.textContent = T.out(st.inv ? '1/x' : 'x²', i1 ? num(y1, 3) : T.undef, i2 ? num(y2, 3) : T.undef, res);
    }
    var w = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'mgc-ref-fn' }, w, T.fn);
    var sel = html('select', { id: 'mgc-ref-fn' }, w);
    html('option', { value: 'sq' }, sel, T.sq); html('option', { value: 'inv' }, sel, T.inv);
    sel.addEventListener('change', function () { st.inv = sel.value === 'inv'; update(); });
    slider(ctl, T.x1, -3, 3, 0.5, st.x1, function (v) { st.x1 = v; update(); });
    slider(ctl, T.x2, -3, 3, 0.5, st.x2, function (v) { st.x2 = v; update(); });
    update();
  };

  /* ---------- sign of a quadratic and inequalities ---------- */
  labs['mgc-sign'] = function (root) {
    var T = t({
      fr: { a: 'a', b: 'b', c: 'c', op: 'Inéquation', alt: 'Parabole ax² + bx + c et zone de l’axe des x où l’inéquation est vraie',
        a0: 'a = 0 : ce n’est plus du second degré. Choisissez a ≠ 0.',
        d: function (D, r) { return 'Δ = ' + D + ' · ' + r; },
        r2: function (x1, x2) { return 'deux racines x₁ = ' + x1 + ' et x₂ = ' + x2; }, r1: function (x) { return 'une racine double x₀ = ' + x; }, r0: 'pas de racine réelle',
        sol: function (s) { return ' · Solutions : ' + s; }, none: '∅ (aucune)' },
      mg: { a: 'a', b: 'b', c: 'c', op: 'Tsy fitoviana', alt: 'Parabola ax² + bx + c sy ny faritry ny axe x izay marina ny tsy fitoviana',
        a0: 'a = 0 : tsy antonony faharoa intsony. Misafidiana a ≠ 0.',
        d: function (D, r) { return 'Δ = ' + D + ' · ' + r; },
        r2: function (x1, x2) { return 'misy fototra roa x₁ = ' + x1 + ' sy x₂ = ' + x2; }, r1: function (x) { return 'misy fototra roa mitovy x₀ = ' + x; }, r0: 'tsy misy fototra tena izy',
        sol: function (s) { return ' · Vahaolana : ' + s; }, none: '∅ (tsy misy)' },
      en: { a: 'a', b: 'b', c: 'c', op: 'Inequality', alt: 'Parabola ax² + bx + c and the part of the x-axis where the inequality holds',
        a0: 'a = 0: this is no longer quadratic. Choose a ≠ 0.',
        d: function (D, r) { return 'Δ = ' + D + ' · ' + r; },
        r2: function (x1, x2) { return 'two roots x₁ = ' + x1 + ' and x₂ = ' + x2; }, r1: function (x) { return 'one double root x₀ = ' + x; }, r0: 'no real root',
        sol: function (s) { return ' · Solutions: ' + s; }, none: '∅ (none)' }
    });
    var st = { a: 1, b: -5, c: 6, op: '<' };
    var sym = { '>': '> 0', '>=': '≥ 0', '<': '< 0', '<=': '≤ 0' };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 300, ox = 200, oy = 150, sx = 30, sy = 14;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    function bound(v) { return v === -Infinity ? '−∞' : v === Infinity ? '+∞' : num(v); }
    function update() {
      g.textContent = '';
      axes(g, W, H, X, Y, [-6, 6], [-10, 10]);
      if (st.a === 0) { out.textContent = T.a0; return; }
      var a = st.a, b = st.b, c = st.c, D = b * b - 4 * a * c;
      plotFn(g, function (x) { return a * x * x + b * x + c; }, X, Y, -6.6, 6.6, -10.5, 10.5, 'curve', 660);
      var strict = st.op === '>' || st.op === '<', wantPos = st.op === '>' || st.op === '>=';
      var items, rtxt, sg = a > 0 ? 1 : -1;
      var r1 = 0, r2 = 0;
      if (D > 0) {
        var s = Math.sqrt(D); r1 = (-b - s) / (2 * a); r2 = (-b + s) / (2 * a);
        if (r1 > r2) { var tmp = r1; r1 = r2; r2 = tmp; }
        items = [{ lo: -Infinity, hi: r1, sgn: sg, pt: false }, { lo: r1, hi: r1, sgn: 0, pt: true }, { lo: r1, hi: r2, sgn: -sg, pt: false },
          { lo: r2, hi: r2, sgn: 0, pt: true }, { lo: r2, hi: Infinity, sgn: sg, pt: false }];
        rtxt = T.r2(num(r1), num(r2));
      } else if (D === 0) {
        r1 = -b / (2 * a);
        items = [{ lo: -Infinity, hi: r1, sgn: sg, pt: false }, { lo: r1, hi: r1, sgn: 0, pt: true }, { lo: r1, hi: Infinity, sgn: sg, pt: false }];
        rtxt = T.r1(num(r1));
      } else { items = [{ lo: -Infinity, hi: Infinity, sgn: sg, pt: false }]; rtxt = T.r0; }
      items.forEach(function (it) { it.inc = it.pt ? !strict && wantPos === false ? true : (!strict) : (wantPos ? it.sgn > 0 : it.sgn < 0); });
      /* a root satisfies the non-strict inequalities (f = 0), never the strict ones */
      items.forEach(function (it) { if (it.pt) it.inc = !strict; });
      var runs = [], cur = null;
      items.forEach(function (it) {
        if (it.inc) { if (!cur) { cur = { lo: it.lo, hi: it.hi, loClosed: it.pt, hiClosed: it.pt }; runs.push(cur); } else { cur.hi = it.hi; cur.hiClosed = it.pt; } } else cur = null;
      });
      var parts = runs.map(function (r) {
        var lc = r.lo !== -Infinity && r.loClosed, hc = r.hi !== Infinity && r.hiClosed;
        return (lc ? '[' : ']') + bound(r.lo) + ' ; ' + bound(r.hi) + (hc ? ']' : '[');
      });
      runs.forEach(function (r) {
        var x0 = clamp(r.lo === -Infinity ? -7 : r.lo, -7, 7), x1 = clamp(r.hi === Infinity ? 7 : r.hi, -7, 7);
        svgEl('rect', { x: X(x0), y: Y(0) - 5, width: Math.max(X(x1) - X(x0), 3), height: 10, 'class': 'sq3' }, g);
      });
      if (D >= 0) { dot(g, X(r1), Y(0), 'pt', 5); if (D > 0) dot(g, X(r2), Y(0), 'pt', 5); }
      out.textContent = T.d(D, rtxt) + ' · f(x) ' + sym[st.op] + T.sol(parts.length ? parts.join(' ∪ ') : T.none);
    }
    slider(ctl, T.a, -3, 3, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, -8, 8, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.c, -10, 10, 1, st.c, function (v) { st.c = v; update(); });
    var w = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'mgc-sign-op' }, w, T.op);
    var sel = html('select', { id: 'mgc-sign-op' }, w);
    ['<', '<=', '>', '>='].forEach(function (o) { var op = html('option', { value: o }, sel, 'ax² + bx + c ' + sym[o]); if (o === st.op) op.selected = true; });
    sel.addEventListener('change', function () { st.op = sel.value; update(); });
    update();
  };

  /* ---------- counting ---------- */
  labs['mgc-count'] = function (root) {
    var T = t({
      fr: { n: 'n (éléments)', k: 'k (choisis)', alt: 'Diagramme en barres des coefficients C(n, j) pour j de 0 à n',
        out: function (n, k, f, A, C, P) { return 'n = ' + n + ', k = ' + k + ' · n! = ' + f + ' · arrangements A(n,k) = ' + A + ' · combinaisons C(n,k) = ' + C + ' · toutes les parties : 2ⁿ = ' + P; } },
      mg: { n: 'n (isan’ny singa)', k: 'k (isan’ny voafidy)', alt: 'Diagramme misy bara ho an’ny C(n, j) ho an’ny j hatramin’ny 0 ka hatramin’ny n',
        out: function (n, k, f, A, C, P) { return 'n = ' + n + ', k = ' + k + ' · n! = ' + f + ' · arrangements A(n,k) = ' + A + ' · combinaisons C(n,k) = ' + C + ' · ny ampahany rehetra : 2ⁿ = ' + P; } },
      en: { n: 'n (items)', k: 'k (chosen)', alt: 'Bar chart of the coefficients C(n, j) for j from 0 to n',
        out: function (n, k, f, A, C, P) { return 'n = ' + n + ', k = ' + k + ' · n! = ' + f + ' · arrangements A(n,k) = ' + A + ' · combinations C(n,k) = ' + C + ' · all subsets: 2ⁿ = ' + P; } }
    });
    var st = { n: 6, k: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 220;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var sk;
    function C(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
    function A(n, k) { var r = 1; for (var i = 0; i < k; i++) r *= (n - i); return r; }
    function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
    function update() {
      if (st.k > st.n) { st.k = st.n; setSlider(sk, st.k); }
      sk.input.max = st.n;
      g.textContent = '';
      var row = [], mx = 1;
      for (var j = 0; j <= st.n; j++) { row.push(C(st.n, j)); mx = Math.max(mx, row[j]); }
      var bw = 340 / (st.n + 1);
      row.forEach(function (v, j) {
        var h = 140 * v / mx;
        var r = svgEl('rect', { x: 30 + j * bw + 2, y: 170 - h, width: bw - 4, height: h, 'class': j === st.k ? 'sq2' : 'sq1' }, g);
        r.setAttribute('stroke', 'var(--fg)');
        text(g, j, 30 + j * bw + bw / 2, 190);
        if (bw > 22) text(g, nf(v), 30 + j * bw + bw / 2, 164 - h);
      });
      text(g, 'j', 385, 190);
      out.textContent = T.out(st.n, st.k, nf(fact(st.n)), nf(A(st.n, st.k)), nf(C(st.n, st.k)), nf(Math.pow(2, st.n)));
    }
    slider(ctl, T.n, 1, 12, 1, st.n, function (v) { st.n = v; update(); });
    sk = slider(ctl, T.k, 0, 12, 1, st.k, function (v) { st.k = v; update(); });
    update();
  };

  /* ---------- sequences ---------- */
  labs['mgc-seq'] = function (root) {
    var T = t({
      fr: { type: 'Type de suite', ar: 'arithmétique', ge: 'géométrique', u0: 'u₀', r: 'raison r', q: 'raison q', n: 'rang n', alt: 'Points représentant les termes de la suite u₀ à u₁₅',
        out: function (ty, un, s, n) { return ty + ' · uₙ = ' + un + ' (n = ' + n + ') · somme u₀ + … + uₙ = ' + s; } },
      mg: { type: 'Karazana suite', ar: 'arithmétique', ge: 'géométrique', u0: 'u₀', r: 'raison r', q: 'raison q', n: 'laharana n', alt: 'Teboka maneho ny fetran’ny suite u₀ hatramin’ny u₁₅',
        out: function (ty, un, s, n) { return ty + ' · uₙ = ' + un + ' (n = ' + n + ') · fitambarana u₀ + … + uₙ = ' + s; } },
      en: { type: 'Type of sequence', ar: 'arithmetic', ge: 'geometric', u0: 'u₀', r: 'common difference r', q: 'common ratio q', n: 'index n', alt: 'Points showing the terms u₀ to u₁₅ of the sequence',
        out: function (ty, un, s, n) { return ty + ' · uₙ = ' + un + ' (n = ' + n + ') · sum u₀ + … + uₙ = ' + s; } }
    });
    var st = { geo: false, u0: 10, r: 3, q: 1.2, n: 8 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 260;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var wr, wq;
    function term(i) { return st.geo ? st.u0 * Math.pow(st.q, i) : st.u0 + st.r * i; }
    function update() {
      g.textContent = '';
      wr.style.display = st.geo ? 'none' : ''; wq.style.display = st.geo ? '' : 'none';
      var vals = [], lo = 0, hi = 0, i;
      for (i = 0; i <= 15; i++) { var v = term(i); vals.push(v); lo = Math.min(lo, v); hi = Math.max(hi, v); }
      if (hi === lo) hi = lo + 1;
      function X(j) { return 30 + j * 22; } function Y(v) { return 220 - 190 * (v - lo) / (hi - lo); }
      line(g, 20, Y(0), 390, Y(0), 'axis');
      for (i = 0; i <= 15; i++) {
        svgEl('line', { x1: X(i), y1: Y(0), x2: X(i), y2: Y(vals[i]), 'class': 'dash' }, g);
        dot(g, X(i), Y(vals[i]), i === st.n ? 'pt2' : 'pt', i === st.n ? 7 : 4);
        if (i % 5 === 0) text(g, i, X(i), 245);
      }
      var un = term(st.n), s;
      if (st.geo) s = st.q === 1 ? st.u0 * (st.n + 1) : st.u0 * (1 - Math.pow(st.q, st.n + 1)) / (1 - st.q);
      else s = (st.n + 1) * (st.u0 + un) / 2;
      out.textContent = T.out(st.geo ? T.ge : T.ar, num(un, 3), num(s, 3), st.n);
    }
    var w = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'mgc-seq-ty' }, w, T.type);
    var sel = html('select', { id: 'mgc-seq-ty' }, w);
    html('option', { value: 'ar' }, sel, T.ar); html('option', { value: 'ge' }, sel, T.ge);
    sel.addEventListener('change', function () { st.geo = sel.value === 'ge'; update(); });
    slider(ctl, T.u0, 1, 20, 1, st.u0, function (v) { st.u0 = v; update(); });
    wr = slider(ctl, T.r, -3, 5, 0.5, st.r, function (v) { st.r = v; update(); }).input.parentNode;
    wq = slider(ctl, T.q, 0.5, 1.5, 0.05, st.q, function (v) { st.q = v; update(); }).input.parentNode;
    slider(ctl, T.n, 0, 15, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---------- limits and asymptotes: f(x) = a + b/(x - c) ---------- */
  labs['mgc-limit'] = function (root) {
    var T = t({
      fr: { a: 'a', b: 'b', c: 'c', x: 'x essayé', p: 'puissance p (distance 10⁻ᵖ)', alt: 'Hyperbole avec ses asymptotes horizontale et verticale',
        b0: 'b = 0 : la fonction est constante, il n’y a pas d’asymptote verticale.',
        und: 'x = c : f(x) n’existe pas',
        out: function (as, fx, big, near) { return as + ' · f(x) = ' + fx + ' · ' + big + ' · ' + near; },
        as: function (a, c) { return 'Asymptotes : y = ' + a + ' et x = ' + c; },
        big: function (X, v) { return 'x = ' + X + ' → f(x) = ' + v; },
        near: function (h, l, r) { return 'à droite de c (x = c + ' + h + ') : ' + l + ' · à gauche (x = c − ' + h + ') : ' + r; } },
      mg: { a: 'a', b: 'b', c: 'c', x: 'x andrana', p: 'herin’ny p (elanelana 10⁻ᵖ)', alt: 'Hyperbole miaraka amin’ny asymptote marindrano sy mitsangana',
        b0: 'b = 0 : raikitra ny fiasa, tsy misy asymptote mitsangana.',
        und: 'x = c : tsy misy f(x)',
        out: function (as, fx, big, near) { return as + ' · f(x) = ' + fx + ' · ' + big + ' · ' + near; },
        as: function (a, c) { return 'Asymptote : y = ' + a + ' sy x = ' + c; },
        big: function (X, v) { return 'x = ' + X + ' → f(x) = ' + v; },
        near: function (h, l, r) { return 'eo ankavanan’ny c (x = c + ' + h + ') : ' + l + ' · eo ankavia (x = c − ' + h + ') : ' + r; } },
      en: { a: 'a', b: 'b', c: 'c', x: 'trial x', p: 'power p (distance 10⁻ᵖ)', alt: 'Hyperbola with its horizontal and vertical asymptotes',
        b0: 'b = 0: the function is constant, there is no vertical asymptote.',
        und: 'x = c: f(x) does not exist',
        out: function (as, fx, big, near) { return as + ' · f(x) = ' + fx + ' · ' + big + ' · ' + near; },
        as: function (a, c) { return 'Asymptotes: y = ' + a + ' and x = ' + c; },
        big: function (X, v) { return 'x = ' + X + ' → f(x) = ' + v; },
        near: function (h, l, r) { return 'just right of c (x = c + ' + h + '): ' + l + ' · just left (x = c − ' + h + '): ' + r; } }
    });
    var st = { a: 2, b: 3, c: 1, x: 3, p: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 300, ox = 200, oy = 150, sx = 20, sy = 18;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    function f(x) { return st.a + st.b / (x - st.c); }
    function big(v) { return Math.abs(v) >= 1e6 ? (v < 0 ? '−' : '') + num(Math.abs(v) / 1e6, 1) + ' × 10⁶' : num(v, 4); }
    function update() {
      g.textContent = '';
      axes(g, W, H, X, Y, [-10, 10], [-8, 8]);
      line(g, 0, Y(st.a), W, Y(st.a), 'dash');
      if (st.b !== 0) line(g, X(st.c), 0, X(st.c), H, 'dash');
      var d = 1e-9;
      plotFn(g, f, X, Y, -10.5, st.c - d, -8.5, 8.5, 'curve', 1500);
      plotFn(g, f, X, Y, st.c + d, 10.5, -8.5, 8.5, 'curve', 1500);
      if (st.x !== st.c) dot(g, X(st.x), Y(f(st.x)), 'pt');
      var h = Math.pow(10, -st.p), Xb = Math.pow(10, st.p);
      var fx = st.x === st.c ? T.und : num(f(st.x), 3);
      var near = st.b === 0 ? T.b0 : T.near(fmt(h, 5), big(f(st.c + h)), big(f(st.c - h)));
      out.textContent = T.out(T.as(num(st.a), num(st.c)), fx, T.big(nf(Xb), big(f(Xb))), near);
    }
    slider(ctl, T.a, -3, 3, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, -6, 6, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.c, -4, 4, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, T.x, -9, 9, 0.25, st.x, function (v) { st.x = v; update(); });
    slider(ctl, T.p, 0, 5, 1, st.p, function (v) { st.p = v; update(); });
    update();
  };

  /* ---------- derivative and variations: f(x) = a x^3 + b x^2 + c x ---------- */
  labs['mgc-deriv'] = function (root) {
    var T = t({
      fr: { a: 'a', b: 'b', c: 'c', x: 'point x₀', alt: 'Courbe d’une fonction avec sa tangente au point x₀',
        up: 'f′(x₀) > 0 : f est croissante près de x₀', dn: 'f′(x₀) < 0 : f est décroissante près de x₀', z: 'f′(x₀) = 0 : tangente horizontale (maximum ou minimum possible)',
        out: function (d, x, fx, m, s) { return 'f′(x) = ' + d + ' · x₀ = ' + x + ' · f(x₀) = ' + fx + ' · f′(x₀) = ' + m + ' → ' + s; } },
      mg: { a: 'a', b: 'b', c: 'c', x: 'teboka x₀', alt: 'Sarin’ny fiasa miaraka amin’ny tangente amin’ny teboka x₀',
        up: 'f′(x₀) > 0 : mitombo ny f manakaiky ny x₀', dn: 'f′(x₀) < 0 : mihena ny f manakaiky ny x₀', z: 'f′(x₀) = 0 : marindrano ny tangente (mety ho maximum na minimum)',
        out: function (d, x, fx, m, s) { return 'f′(x) = ' + d + ' · x₀ = ' + x + ' · f(x₀) = ' + fx + ' · f′(x₀) = ' + m + ' → ' + s; } },
      en: { a: 'a', b: 'b', c: 'c', x: 'point x₀', alt: 'Graph of a function with its tangent at the point x₀',
        up: 'f′(x₀) > 0: f is increasing near x₀', dn: 'f′(x₀) < 0: f is decreasing near x₀', z: 'f′(x₀) = 0: horizontal tangent (possible maximum or minimum)',
        out: function (d, x, fx, m, s) { return 'f′(x) = ' + d + ' · x₀ = ' + x + ' · f(x₀) = ' + fx + ' · f′(x₀) = ' + m + ' → ' + s; } }
    });
    var st = { a: 0.5, b: 0, c: -3, x: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 300, ox = 200, oy = 150, sx = 45, sy = 15;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    function update() {
      g.textContent = '';
      axes(g, W, H, X, Y, [-4, 4], [-10, 10]);
      var a = st.a, b = st.b, c = st.c, x0 = st.x;
      function f(x) { return a * x * x * x + b * x * x + c * x; }
      var m = 3 * a * x0 * x0 + 2 * b * x0 + c, y0 = f(x0);
      plotFn(g, f, X, Y, -4.4, 4.4, -10.5, 10.5, 'curve', 880);
      line(g, X(-5), Y(y0 + m * (-5 - x0)), X(5), Y(y0 + m * (5 - x0)), 'tangent');
      dot(g, X(x0), Y(y0), 'pt');
      var ds = (a === 0 ? '' : num(3 * a) + 'x²') + (b === 0 ? '' : (ds0(a === 0) + num(2 * b) + 'x')) + (c === 0 && (a !== 0 || b !== 0) ? '' : ds0(a === 0 && b === 0) + num(c));
      function ds0(first) { return first ? '' : ' + '; }
      out.textContent = T.out(ds, num(x0), num(y0), num(m), m > 0 ? T.up : m < 0 ? T.dn : T.z).replace(/\+ -/g, '− ').replace(/-(\d)/g, '−$1');
    }
    slider(ctl, T.a, -1, 1, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, -3, 3, 0.5, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.c, -6, 6, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, T.x, -4, 4, 0.25, st.x, function (v) { st.x = v; update(); });
    update();
  };

  /* ---------- exp and ln ---------- */
  labs['mgc-exp'] = function (root) {
    var T = t({
      fr: { x: 'x₀', alt: 'Courbes de exp et ln, symétriques par rapport à la droite y = x',
        out: function (x, e, l, s) { return 'x₀ = ' + x + ' · exp(x₀) = ' + e + ' · ln(exp(x₀)) = ' + l + ' · pente de la tangente à exp en x₀ : ' + s + ' (égale à exp(x₀))'; } },
      mg: { x: 'x₀', alt: 'Sarin’ny exp sy ln, mitovy amin’ny fitaratra manana ny tsipika y = x',
        out: function (x, e, l, s) { return 'x₀ = ' + x + ' · exp(x₀) = ' + e + ' · ln(exp(x₀)) = ' + l + ' · fiolahan’ny tangente an’ny exp amin’ny x₀ : ' + s + ' (mitovy amin’ny exp(x₀))'; } },
      en: { x: 'x₀', alt: 'Graphs of exp and ln, symmetric about the line y = x',
        out: function (x, e, l, s) { return 'x₀ = ' + x + ' · exp(x₀) = ' + e + ' · ln(exp(x₀)) = ' + l + ' · slope of the tangent to exp at x₀: ' + s + ' (equal to exp(x₀))'; } }
    });
    var st = { x: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 360, ox = 150, oy = 250, k = 30;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return ox + x * k; } function Y(y) { return oy - y * k; }
    function update() {
      g.textContent = '';
      axes(g, W, H, X, Y, [-5, 8], [-8, 8]);
      line(g, X(-5), Y(-5), X(8), Y(8), 'dash');
      plotFn(g, Math.exp, X, Y, -5, 2.2, -3.6, 8.3, 'curve', 400);
      plotFn(g, function (x) { return x > 0 ? Math.log(x) : NaN; }, X, Y, 0.001, 8.3, -3.6, 8.3, 'seg', 800);
      var e = Math.exp(st.x);
      line(g, X(st.x - 3), Y(e - 3 * e), X(st.x + 3), Y(e + 3 * e), 'tangent');
      dot(g, X(st.x), Y(e), 'pt'); dot(g, X(e), Y(st.x), 'pt2');
      line(g, X(st.x), Y(e), X(e), Y(st.x), 'dash');
      text(g, 'exp', X(2.2) + 2, Y(8.3) + 14, 'start'); text(g, 'ln', X(8) - 10, Y(2.1) - 6, 'end');
      out.textContent = T.out(num(st.x, 1), num(e, 3), num(Math.log(e), 1), num(e, 3));
    }
    slider(ctl, T.x, -3, 2, 0.1, st.x, function (v) { st.x = v; update(); });
    update();
  };

  /* ---------- conditional probability: tree and areas ---------- */
  labs['mgc-tree'] = function (root) {
    var T = t({
      fr: { pa: 'P(A) en %', pba: 'P(B | A) en %', pbn: 'P(B | non A) en %', alt: 'Arbre pondéré et carré partagé selon A puis B',
        na: 'non A', nb: 'non B',
        out: function (ab, b, ba) { return 'P(A ∩ B) = ' + ab + ' · P(B) = ' + b + ' · P(A | B) = ' + ba; },
        undef: 'non défini (P(B) = 0)' },
      mg: { pa: 'P(A) amin’ny %', pba: 'P(B | A) amin’ny %', pbn: 'P(B | tsy A) amin’ny %', alt: 'Hazo misy ny mety hitranga sy efamira zarazaraina araka ny A avy eo ny B',
        na: 'tsy A', nb: 'tsy B',
        out: function (ab, b, ba) { return 'P(A ∩ B) = ' + ab + ' · P(B) = ' + b + ' · P(A | B) = ' + ba; },
        undef: 'tsy voafaritra (P(B) = 0)' },
      en: { pa: 'P(A) in %', pba: 'P(B | A) in %', pbn: 'P(B | not A) in %', alt: 'Probability tree and a square divided first by A then by B',
        na: 'not A', nb: 'not B',
        out: function (ab, b, ba) { return 'P(A ∩ B) = ' + ab + ' · P(B) = ' + b + ' · P(A | B) = ' + ba; },
        undef: 'not defined (P(B) = 0)' }
    });
    var st = { pa: 30, pba: 80, pbn: 10 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 420, H = 230;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function pc(v) { return num(v * 100, 1) + ' %'; }
    function update() {
      g.textContent = '';
      var pa = st.pa / 100, pba = st.pba / 100, pbn = st.pbn / 100;
      /* tree */
      var ya = 60, yn = 170;
      [[ya, 'A', st.pa], [yn, T.na, 100 - st.pa]].forEach(function (r) {
        line(g, 20, 115, 90, r[0], 'seg'); text(g, r[2] + ' %', 40, (115 + r[0]) / 2 + (r[0] < 115 ? -8 : 14));
        text(g, r[1], 100, r[0] + 5, 'start');
      });
      [[ya, st.pba], [yn, st.pbn]].forEach(function (r) {
        line(g, 130, r[0], 190, r[0] - 25, 'seg'); line(g, 130, r[0], 190, r[0] + 25, 'seg');
        text(g, r[1] + ' %', 150, r[0] - 20, 'start'); text(g, (100 - r[1]) + ' %', 150, r[0] + 30, 'start');
        text(g, 'B', 195, r[0] - 20, 'start'); text(g, T.nb, 195, r[0] + 30, 'start');
      });
      /* square 150 x 150 */
      var sx0 = 260, sy0 = 40, S = 150, wA = S * pa;
      var cells = [[0, wA, pba, true, true], [wA, S - wA, pbn, false, true]];
      cells.forEach(function (c) {
        var hB = S * c[2];
        svgEl('rect', { x: sx0 + c[0], y: sy0, width: c[1], height: hB, 'class': 'sq2' }, g);
        svgEl('rect', { x: sx0 + c[0], y: sy0 + hB, width: c[1], height: S - hB, 'class': 'sq1' }, g);
      });
      svgEl('rect', { x: sx0, y: sy0, width: S, height: S, fill: 'none', stroke: 'var(--fg)', 'stroke-width': 1.5 }, g);
      line(g, sx0 + wA, sy0 - 4, sx0 + wA, sy0 + S + 4, 'axis');
      text(g, 'A', sx0 + wA / 2, sy0 - 8); text(g, T.na, sx0 + wA + (S - wA) / 2, sy0 - 8);
      var ab = pa * pba, b = ab + (1 - pa) * pbn;
      out.textContent = T.out(pc(ab), pc(b), b === 0 ? T.undef : pc(ab / b));
    }
    slider(ctl, T.pa, 0, 100, 5, st.pa, function (v) { st.pa = v; update(); });
    slider(ctl, T.pba, 0, 100, 5, st.pba, function (v) { st.pba = v; update(); });
    slider(ctl, T.pbn, 0, 100, 5, st.pbn, function (v) { st.pbn = v; update(); });
    update();
  };
})();
