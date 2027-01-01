/* Figures (prefix frc-) for the French-curriculum track, part C. Vanilla JS, no network, no storage. */
(function () {
  'use strict';
  var L = window.IsaLabs; if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
    readout = L.readout, drag = L.drag, line = L.line, clamp = L.clamp, fmt = L.fmt, labs = L.labs;

  var T = L.t({
    fr: {
      ve: { aria: 'Trois points A, B, C et le quatrième sommet D du parallélogramme ABDC', hint: 'Déplacez A, B ou C (souris, doigt ou flèches du clavier).',
        out: function (ab, cd, n, m) { return 'AB' + ab + ' · CD' + cd + ' (D = C + AB) · ‖AB‖ = ' + n + ' · milieu de [AD] = milieu de [BC] = ' + m; } },
      dr: { aria: 'Droite (AB) dans un repère', hint: 'Déplacez A ou B (souris, doigt ou flèches du clavier).', same: 'A et B sont confondus : pas de droite.',
        vert: function (c, a, b, k) { return 'Droite verticale : équation x = ' + c + ' · forme ' + a + 'x + ' + b + 'y + ' + k + ' = 0 · pas de pente'; },
        gen: function (eq, a, b, k, u) { return 'Équation réduite : ' + eq + ' · forme ' + a + 'x + ' + b + 'y + ' + k + ' = 0 · vecteur directeur ' + u; } },
      rf: { aria: 'Courbe d’une fonction de référence et deux points d’abscisses x et −x', f: 'Fonction', sq: 'carré x²', inv: 'inverse 1/x', rt: 'racine √x', ab: 'valeur absolue |x|', x: 'abscisse x',
        nodef: function (x) { return 'f n’est pas définie en ' + x + '.'; },
        out: function (nm, x, fx, mx, fmx, rel) { return nm + ' · f(' + x + ') = ' + fx + ' · f(' + mx + ') = ' + fmx + ' · ' + rel; },
        even: 'f(−x) = f(x) : courbe symétrique par rapport à l’axe des ordonnées', odd: 'f(−x) = −f(x) : courbe symétrique par rapport à l’origine', none: 'f(−x) n’existe pas (√ définie sur [0 ; +∞[)' },
      sg: { aria: 'Parabole y = ax² + bx + c ; zones positives en vert, négatives en orange sur l’axe des abscisses', a: 'a', b: 'b', c: 'c',
        pos: 'positif', neg: 'négatif', zero: 'nul', all: 'partout', roots0: 'aucune racine', roots1: function (r) { return 'racine ' + r; }, roots2: function (r, s) { return 'racines ' + r + ' et ' + s; },
        out: function (d, rt, parts) { return d + ' · ' + rt + ' · ' + parts; }, and: ' puis ' },
      de: { aria: 'Triangle de Pascal jusqu’à la ligne 10', n: 'n', k: 'k',
        out: function (n, k, c, a, s, p) { return 'C(' + n + ', ' + k + ') = ' + n + '! ÷ (' + k + '! × ' + (n - k) + '!) = ' + c + ' · A(' + n + ', ' + k + ') = ' + a + ' = ' + k + '! × ' + c + ' · somme de la ligne ' + n + ' = 2^' + n + ' = ' + s + (p ? ' · ' + p : ''); },
        pas: function (a, b, c) { return 'règle de Pascal : ' + a + ' + ' + b + ' = ' + c; } },
      bi: { aria: 'Diagramme en barres de la loi binomiale B(n ; p)', n: 'n', p: 'p', k: 'k',
        out: function (n, p, k, pk, cum, e, s) { return 'X suit B(' + n + ' ; ' + p + ') · P(X = ' + k + ') = ' + pk + ' · P(X ≤ ' + k + ') = ' + cum + ' · E(X) = np = ' + e + ' · σ = ' + s; } },
      ls: { aria: 'Termes de la suite uₙ = 2 + 3·qⁿ, bande de largeur ε autour de 2', q: 'raison q', eps: 'ε',
        conv: function (l, N) { return 'la suite converge vers ' + l + ' : à partir de n = ' + N + ', tous les termes sont dans la bande'; },
        inf: 'q > 1 : la suite tend vers +∞', osc: 'q ≤ −1 : la suite n’a pas de limite (elle oscille)', cst: 'q = 1 : suite constante égale à 5',
        out: function (q, e, msg) { return 'q = ' + q + ' · ε = ' + e + ' · ' + msg; } },
      lf: { aria: 'Courbe de f(x) = a + k/(x − c) avec ses asymptotes', a: 'a', k: 'k', c: 'c', x: 'x',
        nodef: function (x) { return 'x = ' + x + ' : f n’est pas définie (valeur interdite, asymptote verticale)'; },
        out: function (f, x, y, d, ad) { return f + ' · f(' + x + ') = ' + y + ' · f(x) − a = k/(x − c) = ' + d + ' · distance à l’asymptote horizontale : ' + ad; },
        flat: 'k = 0 : f est constante, pas d’asymptote verticale' },
      tv: { aria: 'Courbe de f(x) = x³ + x, droite y = k et intervalle de dichotomie', k: 'valeur visée k', step: 'Dichotomie', reset: 'Réinitialiser',
        out: function (k, lo, hi, flo, fhi, w, m) { return 'f(x) = ' + k + ' · intervalle [' + lo + ' ; ' + hi + '] de largeur ' + w + ' · f(' + lo + ') = ' + flo + ' · f(' + hi + ') = ' + fhi + ' · la valeur x ≈ ' + m + ' convient à 10⁻³ près si la largeur est < 0,002'; } },
      it: { aria: 'Rectangles sous la courbe et aire signée', f: 'Fonction', a: 'borne a', b: 'borne b', n: 'rectangles n',
        out: function (nm, a, b, n, s, i, e) { return 'f(x) = ' + nm + ' · de ' + a + ' à ' + b + ' · somme des ' + n + ' rectangles à gauche = ' + s + ' · F(b) − F(a) = ' + i + ' · écart ' + e; },
        eq: 'les bornes sont égales : intégrale nulle' },
      cx: { aria: 'Plan complexe : point z, son conjugué et i·z', hint: 'Déplacez z (souris, doigt ou flèches du clavier, pas de 0,5).',
        out: function (z, m, a, cj, z2, iz, inv) { return 'z = ' + z + ' · |z| = ' + m + ' · arg z = ' + a + ' · z̄ = ' + cj + ' · z² = ' + z2 + ' · i·z = ' + iz + ' · 1/z = ' + inv; },
        zero: 'z = 0 : pas d’argument, pas d’inverse' },
      sp: { aria: 'Cube ABCDEFGH en perspective cavalière avec deux droites choisies', l1: 'Droite 1', l2: 'Droite 2',
        par: 'parallèles et distinctes', conf: 'confondues', sec: function (p) { return 'sécantes en ' + p; }, nc: 'non coplanaires (ni parallèles ni sécantes)', orth: ' · orthogonales', nort: '',
        out: function (a, b, r) { return '(' + a + ') et (' + b + ') : ' + r; } }
    },
    en: {
      ve: { aria: 'Three points A, B, C and the fourth vertex D of parallelogram ABDC', hint: 'Move A, B or C (mouse, finger or keyboard arrows).',
        out: function (ab, cd, n, m) { return 'AB' + ab + ' · CD' + cd + ' (D = C + AB) · ‖AB‖ = ' + n + ' · midpoint of [AD] = midpoint of [BC] = ' + m; } },
      dr: { aria: 'Line (AB) in a coordinate plane', hint: 'Move A or B (mouse, finger or keyboard arrows).', same: 'A and B coincide: no line.',
        vert: function (c, a, b, k) { return 'Vertical line: equation x = ' + c + ' · form ' + a + 'x + ' + b + 'y + ' + k + ' = 0 · no slope'; },
        gen: function (eq, a, b, k, u) { return 'Slope-intercept form: ' + eq + ' · form ' + a + 'x + ' + b + 'y + ' + k + ' = 0 · direction vector ' + u; } },
      rf: { aria: 'Graph of a reference function and two points with x-coordinates x and −x', f: 'Function', sq: 'square x²', inv: 'inverse 1/x', rt: 'square root √x', ab: 'absolute value |x|', x: 'x-coordinate x',
        nodef: function (x) { return 'f is not defined at ' + x + '.'; },
        out: function (nm, x, fx, mx, fmx, rel) { return nm + ' · f(' + x + ') = ' + fx + ' · f(' + mx + ') = ' + fmx + ' · ' + rel; },
        even: 'f(−x) = f(x): graph symmetric about the y-axis', odd: 'f(−x) = −f(x): graph symmetric about the origin', none: 'f(−x) does not exist (√ is defined on [0, +∞[)' },
      sg: { aria: 'Parabola y = ax² + bx + c; positive zones in green, negative in orange on the x-axis', a: 'a', b: 'b', c: 'c',
        pos: 'positive', neg: 'negative', zero: 'zero', all: 'everywhere', roots0: 'no root', roots1: function (r) { return 'root ' + r; }, roots2: function (r, s) { return 'roots ' + r + ' and ' + s; },
        out: function (d, rt, parts) { return d + ' · ' + rt + ' · ' + parts; }, and: ' then ' },
      de: { aria: 'Pascal’s triangle up to row 10', n: 'n', k: 'k',
        out: function (n, k, c, a, s, p) { return 'C(' + n + ', ' + k + ') = ' + n + '! ÷ (' + k + '! × ' + (n - k) + '!) = ' + c + ' · A(' + n + ', ' + k + ') = ' + a + ' = ' + k + '! × ' + c + ' · sum of row ' + n + ' = 2^' + n + ' = ' + s + (p ? ' · ' + p : ''); },
        pas: function (a, b, c) { return 'Pascal’s rule: ' + a + ' + ' + b + ' = ' + c; } },
      bi: { aria: 'Bar chart of the binomial distribution B(n, p)', n: 'n', p: 'p', k: 'k',
        out: function (n, p, k, pk, cum, e, s) { return 'X follows B(' + n + ', ' + p + ') · P(X = ' + k + ') = ' + pk + ' · P(X ≤ ' + k + ') = ' + cum + ' · E(X) = np = ' + e + ' · σ = ' + s; } },
      ls: { aria: 'Terms of the sequence uₙ = 2 + 3·qⁿ with a band of half-width ε around 2', q: 'ratio q', eps: 'ε',
        conv: function (l, N) { return 'the sequence converges to ' + l + ': from n = ' + N + ' on, every term is inside the band'; },
        inf: 'q > 1: the sequence tends to +∞', osc: 'q ≤ −1: the sequence has no limit (it oscillates)', cst: 'q = 1: constant sequence equal to 5',
        out: function (q, e, msg) { return 'q = ' + q + ' · ε = ' + e + ' · ' + msg; } },
      lf: { aria: 'Graph of f(x) = a + k/(x − c) with its asymptotes', a: 'a', k: 'k', c: 'c', x: 'x',
        nodef: function (x) { return 'x = ' + x + ': f is not defined (excluded value, vertical asymptote)'; },
        out: function (f, x, y, d, ad) { return f + ' · f(' + x + ') = ' + y + ' · f(x) − a = k/(x − c) = ' + d + ' · distance to the horizontal asymptote: ' + ad; },
        flat: 'k = 0: f is constant, no vertical asymptote' },
      tv: { aria: 'Graph of f(x) = x³ + x, line y = k and bisection interval', k: 'target value k', step: 'Bisect', reset: 'Reset',
        out: function (k, lo, hi, flo, fhi, w, m) { return 'f(x) = ' + k + ' · interval [' + lo + ', ' + hi + '] of width ' + w + ' · f(' + lo + ') = ' + flo + ' · f(' + hi + ') = ' + fhi + ' · x ≈ ' + m + ' is correct to within 10⁻³ once the width is < 0.002'; } },
      it: { aria: 'Rectangles under the curve and signed area', f: 'Function', a: 'bound a', b: 'bound b', n: 'rectangles n',
        out: function (nm, a, b, n, s, i, e) { return 'f(x) = ' + nm + ' · from ' + a + ' to ' + b + ' · sum of the ' + n + ' left rectangles = ' + s + ' · F(b) − F(a) = ' + i + ' · gap ' + e; },
        eq: 'the bounds are equal: the integral is zero' },
      cx: { aria: 'Complex plane: point z, its conjugate and i·z', hint: 'Move z (mouse, finger or keyboard arrows, steps of 0.5).',
        out: function (z, m, a, cj, z2, iz, inv) { return 'z = ' + z + ' · |z| = ' + m + ' · arg z = ' + a + ' · z̄ = ' + cj + ' · z² = ' + z2 + ' · i·z = ' + iz + ' · 1/z = ' + inv; },
        zero: 'z = 0: no argument, no inverse' },
      sp: { aria: 'Cube ABCDEFGH in cavalier perspective with two chosen lines', l1: 'Line 1', l2: 'Line 2',
        par: 'parallel and distinct', conf: 'the same line', sec: function (p) { return 'intersecting at ' + p; }, nc: 'skew (neither parallel nor intersecting)', orth: ' · perpendicular', nort: '',
        out: function (a, b, r) { return '(' + a + ') and (' + b + '): ' + r; } }
    }
  });

  function sg(x, d) { return fmt(x, d).replace('-', '−'); }
  function text(svg, x, y, s, anchor, cls) {
    var t = svgEl('text', { x: x, y: y, 'class': cls || 'lbl', 'text-anchor': anchor || 'start' }, svg);
    t.textContent = s; return t;
  }
  function axes(svg, w, h, ox, oy, sx, sy, xr, yr, stepx, stepy) {
    for (var x = Math.ceil(xr[0]); x <= xr[1]; x += stepx || 1) line(svg, ox + x * sx, 0, ox + x * sx, h, x === 0 ? 'axis' : 'grid');
    for (var y = Math.ceil(yr[0]); y <= yr[1]; y += stepy || 1) line(svg, 0, oy - y * sy, w, oy - y * sy, y === 0 ? 'axis' : 'grid');
  }
  function path(f, x0, x1, step, X, Y, lim) {
    var d = '', pen = false;
    for (var x = x0; x <= x1 + 1e-9; x += step) {
      var y = f(x);
      if (!isFinite(y) || Math.abs(y) > (lim || 1e3)) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); pen = true;
    }
    return d;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function frac(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? sg(n, 0) : sg(n, 0) + '/' + d; }
  function pt(svg, cls, r, label) { return svgEl('circle', { r: r, 'class': cls, 'aria-label': label }, svg); }
  /* draggable lattice point: p = [x, y] (or scaled by unit), lim = [xmax, ymax] */
  function latticeDrag(svg, handle, p, lim, ox, oy, s, unit, update) {
    drag(svg, handle, function (x, y) {
      p[0] = clamp(Math.round((x - ox) / s / unit) * unit, -lim[0], lim[0]);
      p[1] = clamp(Math.round((oy - y) / s / unit) * unit, -lim[1], lim[1]); update();
    }, function (dx, dy) {
      p[0] = clamp(p[0] + dx * unit, -lim[0], lim[0]); p[1] = clamp(p[1] - dy * unit, -lim[1], lim[1]); update();
    });
  }
  function sel(ctl, label, opts, val, cb) {
    var w = html('div', { 'class': 'ctl' }, ctl), id = 'frcsel' + Math.random().toString(36).slice(2, 7);
    html('label', { 'for': id }, w, label);
    var s = html('select', { id: id }, w);
    opts.forEach(function (o) { var e = html('option', { value: o.v }, s, o.l); if (o.v === val) e.selected = true; });
    s.addEventListener('change', function () { cb(s.value); });
    return s;
  }

  /* ---- 1. vecteurs et repère ---- */
  labs['frc-vecteurs'] = function (root) {
    var A = [-3, -1], B = [1, 1], C = [-1, -3];
    html('p', { 'class': 'hint' }, root, T.ve.hint);
    var svg = frame(root, 400, 300, T.ve.aria), out = readout(root);
    var ox = 200, oy = 150, s = 24;
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    axes(svg, 400, 300, ox, oy, s, s, [-8, 8], [-6, 6]);
    var poly = svgEl('polygon', { 'class': 'tri' }, svg);
    var ab = line(svg, 0, 0, 0, 0, 'curve'), cd = line(svg, 0, 0, 0, 0, 'curve'), dg1 = line(svg, 0, 0, 0, 0, 'dash'), dg2 = line(svg, 0, 0, 0, 0, 'dash');
    ab.setAttribute('stroke-width', 4); cd.setAttribute('stroke-width', 4);
    var mid = pt(svg, 'dot', 4, '');
    var P = { A: A, B: B, C: C }, els = {}, labels = {};
    ['A', 'B', 'C'].forEach(function (k) { els[k] = pt(svg, 'pt', 9, k); els[k].setAttribute('role', 'img'); labels[k] = text(svg, 0, 0, k); });
    var dP = pt(svg, 'pt2', 6, 'D'), dL = text(svg, 0, 0, 'D');
    function v(x, y) { return '(' + sg(x, 0) + ' ; ' + sg(y, 0) + ')'; }
    function update() {
      var D = [C[0] + B[0] - A[0], C[1] + B[1] - A[1]];
      ['A', 'B', 'C'].forEach(function (k) { els[k].setAttribute('cx', X(P[k][0])); els[k].setAttribute('cy', Y(P[k][1])); labels[k].setAttribute('x', X(P[k][0]) + 11); labels[k].setAttribute('y', Y(P[k][1]) - 9); });
      dP.setAttribute('cx', X(D[0])); dP.setAttribute('cy', Y(D[1])); dL.setAttribute('x', X(D[0]) + 10); dL.setAttribute('y', Y(D[1]) - 8);
      poly.setAttribute('points', [A, B, D, C].map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      function set(l, p, q) { l.setAttribute('x1', X(p[0])); l.setAttribute('y1', Y(p[1])); l.setAttribute('x2', X(q[0])); l.setAttribute('y2', Y(q[1])); }
      set(ab, A, B); set(cd, C, D); set(dg1, A, D); set(dg2, B, C);
      var m = [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2];
      mid.setAttribute('cx', X(m[0])); mid.setAttribute('cy', Y(m[1]));
      var dx = B[0] - A[0], dy = B[1] - A[1];
      out.textContent = T.ve.out(v(dx, dy), v(D[0] - C[0], D[1] - C[1]), dx === 0 && dy === 0 ? '0' : (Number.isInteger(Math.sqrt(dx * dx + dy * dy)) ? sg(Math.sqrt(dx * dx + dy * dy), 0) : '√' + (dx * dx + dy * dy) + ' ≈ ' + sg(Math.hypot(dx, dy), 2)), '(' + sg(m[0], 1) + ' ; ' + sg(m[1], 1) + ')');
    }
    ['A', 'B', 'C'].forEach(function (k) { latticeDrag(svg, els[k], P[k], [7, 5], ox, oy, s, 1, update); });
    update();
  };

  /* ---- 2. équations de droites ---- */
  labs['frc-droites'] = function (root) {
    var A = [-2, -1], B = [2, 3];
    html('p', { 'class': 'hint' }, root, T.dr.hint);
    var svg = frame(root, 400, 300, T.dr.aria), out = readout(root);
    var ox = 200, oy = 150, s = 24;
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    axes(svg, 400, 300, ox, oy, s, s, [-8, 8], [-6, 6]);
    var ln = line(svg, 0, 0, 0, 0, 'curve'); ln.setAttribute('stroke-width', 3);
    var pa = pt(svg, 'pt', 9, 'A'), pb = pt(svg, 'pt2', 9, 'B'), la = text(svg, 0, 0, 'A'), lb = text(svg, 0, 0, 'B');
    function update() {
      pa.setAttribute('cx', X(A[0])); pa.setAttribute('cy', Y(A[1])); pb.setAttribute('cx', X(B[0])); pb.setAttribute('cy', Y(B[1]));
      la.setAttribute('x', X(A[0]) + 11); la.setAttribute('y', Y(A[1]) - 9); lb.setAttribute('x', X(B[0]) + 11); lb.setAttribute('y', Y(B[1]) - 9);
      var dx = B[0] - A[0], dy = B[1] - A[1];
      if (dx === 0 && dy === 0) { ln.style.display = 'none'; out.textContent = T.dr.same; return; }
      ln.style.display = '';
      var a = dy, b = -dx, c = -a * A[0] - b * A[1];
      if (dx === 0) { ln.setAttribute('x1', X(A[0])); ln.setAttribute('x2', X(A[0])); ln.setAttribute('y1', 0); ln.setAttribute('y2', 300); out.textContent = T.dr.vert(sg(A[0], 0), sg(a, 0), sg(b, 0), sg(c, 0)); return; }
      var m = dy / dx, p = A[1] - m * A[0];
      ln.setAttribute('x1', 0); ln.setAttribute('x2', 400); ln.setAttribute('y1', Y(m * -8 + p)); ln.setAttribute('y2', Y(m * 8 + p));
      var eq = 'y = ' + (m === 0 ? '' : frac(dy, dx) + 'x') + (m === 0 ? frac(dx * p, dx) : (p === 0 ? '' : (p < 0 ? ' − ' : ' + ') + frac(Math.abs(dx * p), Math.abs(dx))));
      out.textContent = T.dr.gen(eq, sg(a, 0), sg(b, 0), sg(c, 0), '(' + sg(dx, 0) + ' ; ' + sg(dy, 0) + ')');
    }
    latticeDrag(svg, pa, A, [7, 5], ox, oy, s, 1, update); latticeDrag(svg, pb, B, [7, 5], ox, oy, s, 1, update);
    update();
  };

  /* ---- 3. fonctions de référence ---- */
  labs['frc-ref'] = function (root) {
    var st = { f: 'sq', x: 1.5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.rf.aria), out = readout(root);
    var ox = 200, oy = 190, sx = 36, sy = 28;
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    axes(svg, 400, 300, ox, oy, sx, sy, [-5, 5], [-6, 4]);
    var F = { sq: function (x) { return x * x; }, inv: function (x) { return x === 0 ? NaN : 1 / x; }, rt: function (x) { return x < 0 ? NaN : Math.sqrt(x); }, ab: Math.abs };
    var NM = { sq: 'x²', inv: '1/x', rt: '√x', ab: '|x|' };
    var c1 = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), c2 = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var p1 = pt(svg, 'pt', 6, 'x'), p2 = pt(svg, 'pt2', 6, '−x');
    function update() {
      var f = F[st.f], x = st.x;
      c1.setAttribute('d', path(f, st.f === 'inv' ? -5 : -5, st.f === 'inv' ? -0.05 : 5, 0.05, X, Y, 12));
      c2.setAttribute('d', st.f === 'inv' ? path(f, 0.05, 5, 0.05, X, Y, 12) : '');
      var y1 = f(x), y2 = f(-x);
      [[p1, x, y1], [p2, -x, y2]].forEach(function (q) {
        if (isFinite(q[2])) { q[0].style.display = ''; q[0].setAttribute('cx', X(q[1])); q[0].setAttribute('cy', Y(q[2])); } else q[0].style.display = 'none';
      });
      if (!isFinite(y1)) { out.textContent = T.rf.nodef(sg(x, 1)); return; }
      var rel = !isFinite(y2) ? T.rf.none : (st.f === 'inv' ? T.rf.odd : T.rf.even);
      out.textContent = T.rf.out(NM[st.f], sg(x, 1), sg(y1, 3), sg(-x, 1), isFinite(y2) ? sg(y2, 3) : '—', rel);
    }
    sel(ctl, T.rf.f, [{ v: 'sq', l: T.rf.sq }, { v: 'inv', l: T.rf.inv }, { v: 'rt', l: T.rf.rt }, { v: 'ab', l: T.rf.ab }], 'sq', function (v) { st.f = v; update(); });
    slider(ctl, T.rf.x, -4, 4, 0.5, st.x, function (v) { st.x = v; update(); });
    update();
  };

  /* ---- 4. signe d'un trinôme ---- */
  labs['frc-signe'] = function (root) {
    var st = { a: 1, b: -1, c: -6 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.sg.aria), out = readout(root);
    var ox = 200, oy = 180, sx = 30, sy = 13;
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    axes(svg, 400, 300, ox, oy, sx, sy, [-6, 6], [-13, 9], 1, 5);
    var cv = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var zones = svgEl('g', {}, svg), dots = svgEl('g', {}, svg);
    function f(x) { return st.a * x * x + st.b * x + st.c; }
    function roots() {
      var a = st.a, b = st.b, c = st.c;
      if (a === 0) return b === 0 ? [] : [-c / b];
      var D = b * b - 4 * a * c; if (D < 0) return [];
      if (D === 0) return [-b / (2 * a)];
      var r = [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)]; return r.sort(function (p, q) { return p - q; });
    }
    function update() {
      cv.setAttribute('d', path(f, -6.6, 6.6, 0.1, X, Y, 60));
      var r = roots(), D = st.b * st.b - 4 * st.a * st.c;
      zones.textContent = ''; dots.textContent = '';
      var cuts = [-7].concat(r, [7]), parts = [];
      for (var i = 0; i + 1 < cuts.length; i++) {
        var m = (cuts[i] + cuts[i + 1]) / 2, v = f(m), sgn = v > 1e-9 ? 1 : v < -1e-9 ? -1 : 0;
        var l = line(svg, X(cuts[i]), oy, X(cuts[i + 1]), oy, 'seg'); zones.appendChild(l);
        l.setAttribute('stroke-width', 8); l.style.stroke = sgn > 0 ? 'var(--ok)' : sgn < 0 ? 'var(--accent2)' : 'var(--mute)';
        var lo = i === 0 ? '−∞' : sg(cuts[i], 2), hi = i + 2 === cuts.length ? '+∞' : sg(cuts[i + 1], 2);
        parts.push((r.length === 0 ? '' : ']' + lo + ' ; ' + hi + '[ ') + (sgn > 0 ? T.sg.pos : sgn < 0 ? T.sg.neg : T.sg.zero) + (r.length === 0 ? ' ' + T.sg.all : ''));
      }
      r.forEach(function (x) { var c = pt(svg, 'pt2', 5, ''); c.setAttribute('cx', X(x)); c.setAttribute('cy', oy); c.setAttribute('aria-hidden', 'true'); dots.appendChild(c); });
      var rt = r.length === 0 ? T.sg.roots0 : r.length === 1 ? T.sg.roots1(sg(r[0], 2)) : T.sg.roots2(sg(r[0], 2), sg(r[1], 2));
      out.textContent = T.sg.out(st.a === 0 ? 'a = 0' : 'Δ = ' + sg(D, 0), rt, parts.join(T.sg.and));
    }
    slider(ctl, T.sg.a, -3, 3, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.sg.b, -6, 6, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.sg.c, -6, 6, 1, st.c, function (v) { st.c = v; update(); });
    update();
  };

  /* ---- 5. dénombrement, Pascal ---- */
  labs['frc-denombrement'] = function (root) {
    var st = { n: 6, k: 2 }, NMAX = 10;
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 290, T.de.aria), out = readout(root);
    var rows = [];
    for (var n = 0; n <= NMAX; n++) { rows[n] = [1]; for (var k = 1; k <= n; k++) rows[n][k] = (rows[n - 1][k - 1] || 0) + (k <= n - 1 ? rows[n - 1][k] : 0); }
    var dx = 36, dy = 24, cells = [], hi = svgEl('g', {}, svg);
    for (n = 0; n <= NMAX; n++) { cells[n] = []; for (k = 0; k <= n; k++) {
      var cx = 210 + (k - n / 2) * dx, cy = 22 + n * dy;
      cells[n][k] = { x: cx, y: cy };
      text(svg, cx, cy + 4, String(rows[n][k]), 'middle').setAttribute('font-size', 12);
    } }
    var sk;
    function fact(m) { return m <= 1 ? 1 : m * fact(m - 1); }
    function update() {
      hi.textContent = '';
      var n = st.n, k = clamp(st.k, 0, n); st.k = k; sk.input.value = k; sk.out.textContent = fmt(k, 0); sk.input.max = n;
      function ring(c, cls) { var e = svgEl('circle', { cx: c.x, cy: c.y, r: 14, 'class': cls, fill: 'none', 'stroke-width': 3 }, hi); e.setAttribute('aria-hidden', 'true'); }
      ring(cells[n][k], 'curve');
      var p = '';
      if (n >= 1 && k >= 1 && k <= n - 1) { ring(cells[n - 1][k - 1], 'seg'); ring(cells[n - 1][k], 'seg'); p = T.de.pas(rows[n - 1][k - 1], rows[n - 1][k], rows[n][k]); }
      out.textContent = T.de.out(n, k, rows[n][k], fact(n) / fact(n - k), Math.pow(2, n), p);
    }
    slider(ctl, T.de.n, 0, NMAX, 1, st.n, function (v) { st.n = v; update(); });
    sk = slider(ctl, T.de.k, 0, NMAX, 1, st.k, function (v) { st.k = v; update(); });
    update();
  };

  /* ---- 6. loi binomiale ---- */
  labs['frc-binomiale'] = function (root) {
    var st = { n: 10, p: 0.3, k: 3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 260, T.bi.aria), out = readout(root);
    var bars = svgEl('g', {}, svg), sk;
    function pmf(n, p) {
      var r = [], c = 1;
      for (var k = 0; k <= n; k++) { r.push(c * Math.pow(p, k) * Math.pow(1 - p, n - k)); c = c * (n - k) / (k + 1); }
      return r;
    }
    function update() {
      var n = st.n, p = st.p, k = clamp(st.k, 0, n); st.k = k; sk.input.max = n; sk.input.value = k; sk.out.textContent = fmt(k, 0);
      var d = pmf(n, p), mx = Math.max.apply(null, d), cum = 0, i;
      bars.textContent = '';
      line(svg, 30, 220, 410, 220, 'axis');
      var w = 370 / (n + 1);
      for (i = 0; i <= n; i++) {
        var h = 190 * d[i] / mx;
        var r = svgEl('rect', { x: 32 + i * w + 1, y: 220 - h, width: Math.max(w - 2, 1), height: h, 'class': i === k ? 'sq2' : 'sq1' }, bars);
        r.setAttribute('aria-hidden', 'true');
        if (i <= k) cum += d[i];
        if (n <= 20 || i % 5 === 0) text(bars, 32 + i * w + w / 2, 238, String(i), 'middle').setAttribute('font-size', 11);
      }
      out.textContent = T.bi.out(n, fmt(p, 2), k, fmt(d[k], 4), fmt(Math.min(cum, 1), 4), fmt(n * p, 2), fmt(Math.sqrt(n * p * (1 - p)), 3));
    }
    slider(ctl, T.bi.n, 1, 30, 1, st.n, function (v) { st.n = v; update(); });
    slider(ctl, T.bi.p, 0, 1, 0.05, st.p, function (v) { st.p = v; update(); });
    sk = slider(ctl, T.bi.k, 0, 30, 1, st.k, function (v) { st.k = v; update(); });
    update();
  };

  /* ---- 7. limite d'une suite ---- */
  labs['frc-limsuite'] = function (root) {
    var st = { q: 0.8, e: 0.3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 290, T.ls.aria), out = readout(root);
    var ox = 30, oy = 250, sx = 12, sy = 26;
    function X(n) { return ox + n * sx; } function Y(y) { return oy - (y + 1) * sy; }
    line(svg, ox, 0, ox, 290, 'axis'); line(svg, 0, Y(0), 420, Y(0), 'axis');
    var band = svgEl('rect', { 'class': 'sq1', 'fill-opacity': 0.25 }, svg), lim = line(svg, 0, Y(2), 420, Y(2), 'dash');
    var dots = svgEl('g', {}, svg);
    function update() {
      var q = Math.round(st.q * 100) / 100, e = st.e, n, u;
      band.setAttribute('x', 0); band.setAttribute('width', 420); band.setAttribute('y', Y(2 + e)); band.setAttribute('height', 2 * e * sy);
      dots.textContent = '';
      for (n = 0; n <= 30; n++) {
        u = 2 + 3 * Math.pow(q, n);
        var c = svgEl('circle', { cx: X(n), cy: clamp(Y(u), -50, 340), r: 3.5, 'class': Math.abs(u - 2) < e ? 'pt2' : 'pt' }, dots); c.setAttribute('aria-hidden', 'true');
      }
      var msg;
      if (Math.abs(q) < 1) { var N = 0; while (3 * Math.pow(Math.abs(q), N) >= e && N < 100000) N++; msg = T.ls.conv('2', N); }
      else if (q === 1) msg = T.ls.cst; else if (q > 1) msg = T.ls.inf; else msg = T.ls.osc;
      out.textContent = T.ls.out(sg(q, 2), fmt(e, 2), msg);
      lim.setAttribute('y1', Y(2)); lim.setAttribute('y2', Y(2));
    }
    slider(ctl, T.ls.q, -1.5, 1.5, 0.05, st.q, function (v) { st.q = v; update(); });
    slider(ctl, T.ls.eps, 0.05, 1, 0.05, st.e, function (v) { st.e = v; update(); });
    update();
  };

  /* ---- 8. limites de fonctions, asymptotes ---- */
  labs['frc-asymptotes'] = function (root) {
    var st = { a: 1, k: 2, c: 1, x: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.lf.aria), out = readout(root);
    var ox = 200, oy = 150, s = 24;
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    axes(svg, 400, 300, ox, oy, s, s, [-8, 8], [-6, 6]);
    var c1 = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), c2 = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var ha = line(svg, 0, 0, 400, 0, 'tangent'), va = line(svg, 0, 0, 0, 300, 'tangent');
    var p = pt(svg, 'pt', 6, 'M');
    function update() {
      var a = st.a, k = st.k, c = st.c, x = st.x;
      function f(t) { return a + k / (t - c); }
      c1.setAttribute('d', path(f, -8, c - 0.02, 0.04, X, Y, 12)); c2.setAttribute('d', path(f, c + 0.02, 8, 0.04, X, Y, 12));
      ha.setAttribute('y1', Y(a)); ha.setAttribute('y2', Y(a)); va.setAttribute('x1', X(c)); va.setAttribute('x2', X(c));
      va.style.display = k === 0 ? 'none' : '';
      var fx = (k === 0) ? a : f(x);
      var fs;
      fs = 'f(x) = ' + sg(a, 0) + (k < 0 ? ' − ' : ' + ') + Math.abs(k) + '/(x' + (c < 0 ? ' + ' + Math.abs(c) : c > 0 ? ' − ' + c : '') + ')';
      if (x === c && k !== 0) { p.style.display = 'none'; out.textContent = T.lf.nodef(sg(x, 0)); return; }
      p.style.display = ''; p.setAttribute('cx', X(x)); p.setAttribute('cy', Y(fx));
      var d = k === 0 ? 0 : k / (x - c);
      out.textContent = T.lf.out(fs, sg(x, 1), sg(fx, 3), sg(d, 3), sg(Math.abs(d), 3)) + (k === 0 ? ' · ' + T.lf.flat : '');
    }
    slider(ctl, T.lf.a, -3, 3, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.lf.k, -4, 4, 1, st.k, function (v) { st.k = v; update(); });
    slider(ctl, T.lf.c, -3, 3, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, T.lf.x, -8, 8, 0.5, st.x, function (v) { st.x = v; update(); });
    update();
  };

  /* ---- 9. TVI, dichotomie ---- */
  labs['frc-tvi'] = function (root) {
    var st = { k: 3, lo: -2, hi: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.tv.aria), out = readout(root);
    var ox = 200, oy = 150, sx = 60, sy = 13;
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    axes(svg, 400, 300, ox, oy, sx, sy, [-3, 3], [-11, 11], 1, 5);
    function f(x) { return x * x * x + x; }
    svgEl('path', { 'class': 'curve', fill: 'none', d: path(f, -2.2, 2.2, 0.02, X, Y, 100) }, svg);
    var kl = line(svg, 0, 0, 400, 0, 'seg'), rg = svgEl('rect', { 'class': 'sq3', 'fill-opacity': 0.35, y: 0, height: 300 }, svg);
    var l1 = line(svg, 0, 0, 0, 300, 'tangent'), l2 = line(svg, 0, 0, 0, 300, 'tangent');
    function update() {
      var k = st.k, lo = st.lo, hi = st.hi;
      kl.setAttribute('y1', Y(k)); kl.setAttribute('y2', Y(k));
      rg.setAttribute('x', X(lo)); rg.setAttribute('width', Math.max(X(hi) - X(lo), 1));
      l1.setAttribute('x1', X(lo)); l1.setAttribute('x2', X(lo)); l2.setAttribute('x1', X(hi)); l2.setAttribute('x2', X(hi));
      out.textContent = T.tv.out(sg(k, 1), sg(lo, 4), sg(hi, 4), sg(f(lo), 3), sg(f(hi), 3), fmt(hi - lo, 4), sg((lo + hi) / 2, 4));
    }
    function reset() { st.lo = -2; st.hi = 2; update(); }
    slider(ctl, T.tv.k, -8, 8, 0.5, st.k, function (v) { st.k = v; st.lo = -2; st.hi = 2; update(); });
    button(ctl, T.tv.step, function () {
      var m = (st.lo + st.hi) / 2, fm = f(m) - st.k, fl = f(st.lo) - st.k;
      if (fm === 0) { st.lo = st.hi = m; } else if ((fm < 0) === (fl < 0)) st.lo = m; else st.hi = m;
      update();
    });
    button(ctl, T.tv.reset, reset);
    update();
  };

  /* ---- 10. intégrale ---- */
  labs['frc-integrale'] = function (root) {
    var st = { f: 'sq', a: 0, b: 2, n: 4 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 300, T.it.aria), out = readout(root);
    var ox = 150, oy = 215, sx = 70, sy = 20;
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    for (var x = -2; x <= 3; x++) line(svg, X(x), 0, X(x), 300, x === 0 ? 'axis' : 'grid');
    line(svg, 0, oy, 420, oy, 'axis');
    var FN = {
      sq: { sy: 20, f: function (x) { return x * x; }, F: function (x) { return x * x * x / 3; }, nm: 'x²' },
      cu: { sy: 8, f: function (x) { return x * x * x; }, F: function (x) { return x * x * x * x / 4; }, nm: 'x³' },
      ex: { sy: 10, f: Math.exp, F: Math.exp, nm: 'eˣ' }
    };
    var cv = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), rects = svgEl('g', {}, svg);
    function update() {
      var g = FN[st.f]; sy = g.sy; var a = Math.min(st.a, st.b), b = Math.max(st.a, st.b), n = st.n;
      cv.setAttribute('d', path(g.f, -2, 3, 0.05, X, Y, 45));
      rects.textContent = '';
      var S = 0, h = (b - a) / n, i;
      if (b > a) for (i = 0; i < n; i++) {
        var xi = a + i * h, v = g.f(xi); S += v * h;
        var r = svgEl('rect', { x: X(xi), y: v >= 0 ? Y(v) : oy, width: h * sx, height: Math.abs(v) * sy, 'class': v >= 0 ? 'sq1' : 'sq2' }, rects); r.setAttribute('aria-hidden', 'true');
      }
      var I = g.F(b) - g.F(a);
      out.textContent = b === a ? T.it.eq : T.it.out(g.nm, sg(a, 1), sg(b, 1), n, sg(S, 3), sg(I, 3), sg(S - I, 3));
    }
    sel(ctl, T.it.f, [{ v: 'sq', l: 'x²' }, { v: 'cu', l: 'x³' }, { v: 'ex', l: 'eˣ' }], 'sq', function (v) { st.f = v; update(); });
    slider(ctl, T.it.a, -2, 3, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.it.b, -2, 3, 0.5, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.it.n, 1, 50, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---- 11. nombres complexes ---- */
  labs['frc-complexes'] = function (root) {
    var z = [2, 1.5];
    html('p', { 'class': 'hint' }, root, T.cx.hint);
    var svg = frame(root, 400, 300, T.cx.aria), out = readout(root);
    var ox = 200, oy = 150, s = 26;
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    axes(svg, 400, 300, ox, oy, s, s, [-8, 8], [-5, 5]);
    var c = svgEl('circle', { cx: ox, cy: oy, r: 0, 'class': 'circ' }, svg);
    var vz = line(svg, ox, oy, 0, 0, 'curve'), vi = line(svg, ox, oy, 0, 0, 'seg'); vz.setAttribute('stroke-width', 3);
    var pz = pt(svg, 'pt', 9, 'z'), pc = pt(svg, 'dot', 5, ''), pi = pt(svg, 'pt2', 6, '');
    var lz = text(svg, 0, 0, 'z'), lc = text(svg, 0, 0, 'z̄'), li = text(svg, 0, 0, 'i·z');
    pc.setAttribute('aria-hidden', 'true'); pi.setAttribute('aria-hidden', 'true');
    function cpx(a, b) { a = Math.round(a * 1e6) / 1e6; b = Math.round(b * 1e6) / 1e6; if (b === 0) return sg(a, 3); if (a === 0) return (b === 1 ? '' : b === -1 ? '−' : sg(b, 3)) + 'i'; return sg(a, 3) + (b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : sg(Math.abs(b), 3)) + 'i'; }
    function update() {
      var a = z[0], b = z[1], r = Math.hypot(a, b);
      pz.setAttribute('cx', X(a)); pz.setAttribute('cy', Y(b)); pc.setAttribute('cx', X(a)); pc.setAttribute('cy', Y(-b)); pi.setAttribute('cx', X(-b)); pi.setAttribute('cy', Y(a));
      vz.setAttribute('x2', X(a)); vz.setAttribute('y2', Y(b)); vi.setAttribute('x2', X(-b)); vi.setAttribute('y2', Y(a));
      lz.setAttribute('x', X(a) + 11); lz.setAttribute('y', Y(b) - 9); lc.setAttribute('x', X(a) + 9); lc.setAttribute('y', Y(-b) + 16); li.setAttribute('x', X(-b) + 9); li.setAttribute('y', Y(a) - 9);
      c.setAttribute('r', r * s);
      if (r === 0) { out.textContent = 'z = 0 · |z| = 0 · ' + T.cx.zero; return; }
      var th = Math.atan2(b, a), d = th * 180 / Math.PI;
      out.textContent = T.cx.out(cpx(a, b), sg(r, 3), sg(d, 1) + '° ≈ ' + sg(th, 3) + ' rad', cpx(a, -b), cpx(a * a - b * b, 2 * a * b), cpx(-b, a), cpx(a / (r * r), -b / (r * r)));
    }
    latticeDrag(svg, pz, z, [7, 4.5], ox, oy, s, 0.5, update);
    update();
  };

  /* ---- 12. géométrie dans l'espace ---- */
  labs['frc-espace'] = function (root) {
    var V = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
    var LN = ['AB', 'CD', 'EF', 'GH', 'EH', 'AD', 'AE', 'BF', 'CG', 'EG', 'AC', 'BD', 'AG', 'BH', 'DF', 'CE'];
    var st = { l1: 'AB', l2: 'EH' };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 290, T.sp.aria), out = readout(root);
    function P(v) { return [110 + 110 * v[0] + 55 * v[1], 250 - 110 * v[2] - 36 * v[1]]; }
    var edges = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'];
    edges.forEach(function (e) {
      var p = P(V[e[0]]), q = P(V[e[1]]), hid = e.indexOf('D') >= 0;
      var l = line(svg, p[0], p[1], q[0], q[1], hid ? 'dash' : 'grid'); l.style.stroke = 'var(--mute)'; l.setAttribute('stroke-width', 2);
    });
    var hl1 = line(svg, 0, 0, 0, 0, 'curve'), hl2 = line(svg, 0, 0, 0, 0, 'seg'); hl1.setAttribute('stroke-width', 5); hl2.setAttribute('stroke-width', 5);
    for (var k in V) { var p = P(V[k]); text(svg, p[0] + (V[k][0] ? 8 : -16), p[1] + (V[k][2] ? -8 : 16), k); var d = svgEl('circle', { cx: p[0], cy: p[1], r: 3, 'class': 'dot' }, svg); d.setAttribute('aria-hidden', 'true'); }
    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function setL(l, n) { var p = P(V[n[0]]), q = P(V[n[1]]); l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', q[0]); l.setAttribute('y2', q[1]); }
    function update() {
      var n1 = st.l1, n2 = st.l2;
      setL(hl1, n1); setL(hl2, n2);
      var P1 = V[n1[0]], P2 = V[n2[0]], u = sub(V[n1[1]], P1), v = sub(V[n2[1]], P2), w = sub(P2, P1), cr = cross(u, v), r;
      if (cr[0] === 0 && cr[1] === 0 && cr[2] === 0) r = dot(cross(w, u), cross(w, u)) === 0 ? T.sp.conf : T.sp.par;
      else if (dot(cross(u, v), w) === 0) {
        var t = dot(cross(w, v), cr) / dot(cr, cr), Q = [P1[0] + t * u[0], P1[1] + t * u[1], P1[2] + t * u[2]];
        r = T.sp.sec('(' + Q.map(function (c) { return sg(c, 2); }).join(' ; ') + ')');
      } else r = T.sp.nc;
      out.textContent = T.sp.out(n1, n2, r + (dot(u, v) === 0 ? T.sp.orth : T.sp.nort));
    }
    var opts = LN.map(function (n) { return { v: n, l: '(' + n + ')' }; });
    sel(ctl, T.sp.l1, opts, st.l1, function (v) { st.l1 = v; update(); });
    sel(ctl, T.sp.l2, opts, st.l2, function (v) { st.l2 = v; update(); });
    update();
  };
})();
