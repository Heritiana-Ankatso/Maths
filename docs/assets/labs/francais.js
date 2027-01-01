/* Figures for the French-curriculum track. Vanilla JS, no network, no storage. */
(function () {
  'use strict';
  var L = window.IsaLabs; if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
    readout = L.readout, drag = L.drag, line = L.line, grid = L.grid, clamp = L.clamp, fmt = L.fmt;
  var labs = L.labs;
  var T = L.t({
    fr: {
      fn: 'Fonction',
      pc: { aria: 'Valeur initiale et valeur finale après un pourcentage', v0: 'Valeur initiale V', v1: 'Valeur finale V × k', rate: 'taux t (%)',
        out: function (sgn, a, k, v2, dv, back) { return 'Coefficient multiplicateur k = 1 ' + sgn + ' ' + a + ' = ' + k + ' · V × k = ' + v2 + ' · variation : ' + dv + ' · pour revenir à V il faut un taux de ' + back + ' %'; } },
      eq: { aria: 'Deux droites y = ax + b et y = cx + d', pre: 'Équation ',
        one: function (ac, db, x, y) { return '(' + ac + ')x = ' + db + ' donc x = ' + x + ' (ordonnée commune : ' + y + ')'; },
        same: 'les deux droites sont confondues : tout x convient', par: 'droites parallèles : aucune solution' },
      af: { aria: 'Droite y = mx + p', m: 'coefficient m', p: 'ordonnée p',
        out: function (f, dx, y0, y1, d, r) { return 'f(x) = ' + f + ' · de x = 0 à x = ' + dx + ', f passe de ' + y0 + ' à ' + y1 + ' : accroissement ' + d + ' · rapport (accroissement de f) ÷ (accroissement de x) = ' + r; } },
      th: { aria: 'Triangle ABC et parallèle à (BC)', pm: 'position de M sur [AB]', pa: 'position de A' },
      tr: { aria: 'Triangle rectangle ABC, angle en A', opp: 'opposé', adj: 'adjacent', hyp: 'hypoténuse', ang: 'angle A (°)',
        out: function (th, h, o, a, s, c, t) { return 'angle A = ' + th + '° · hypoténuse = ' + h + ' · opposé = ' + o + ' · adjacent = ' + a + ' → opposé/hyp = ' + s + ' (sin A) · adjacent/hyp = ' + c + ' (cos A) · opposé/adjacent = ' + t + ' (tan A)'; } },
      st: { hint: 'Faites glisser un point (souris, doigt, ou flèches gauche/droite quand il est sélectionné).', aria: 'Série de valeurs sur une droite graduée de 0 à 20',
        key: 'moyenne ▲ (orange) · médiane ┆ (vert)', val: 'valeur', add: 'Ajouter la valeur 20', rem: 'Retirer une valeur', rst: 'Réinitialiser',
        out: function (n, mean, med, rng) { return n + ' valeurs · moyenne = ' + mean + ' · médiane = ' + med + ' · étendue = ' + rng; } },
      ci: { aria: 'Cercle trigonométrique', pm: 'point M', ang: 'angle (°)',
        out: function (a, r, c, s, n) { return 'angle = ' + a + '° = ' + r + ' rad · cos = ' + c + ' (abscisse de M, trait orange) · sin = ' + s + ' (ordonnée de M, trait vert) · cos² + sin² = ' + n; } },
      va: { aria: 'Courbe, tangente et signe de la dérivée', zero: 'f′(x) = 0 : tangente horizontale', up: 'f′(x) > 0 : f croît ici', down: 'f′(x) < 0 : f décroît ici', at: 'en' },
      su: { aria: 'Termes d’une suite en barres', type: 'Type', ar: 'arithmétique', ge: 'géométrique', ratio: 'raison', sum: 'somme',
        geo: function (q, u, n) { return 'raison q = ' + q + ' : chaque terme est le précédent × q · uₙ = ' + u + ' pour n = ' + n; },
        ari: function (r, u, n) { return 'raison r = ' + r + ' : chaque terme est le précédent + r · uₙ = ' + u + ' pour n = ' + n; } },
      ex: { aria: 'Courbe de y = aˣ et tangentes',
        out: function (a, s0, x1, y1, s1, q) { return 'a = ' + a + ' · pente de la tangente en 0 : ' + s0 + ' · en x₀ = ' + x1 + ' : aˣ⁰ = ' + y1 + ', pente ' + s1 + ' · pente ÷ aˣ⁰ = ' + q; } },
      lg: { aria: 'Courbes de exp et de ln, symétriques par rapport à la droite y = x',
        out: function (x, y) { return 'P(' + x + ' ; ' + y + ') sur la courbe de exp · Q(' + y + ' ; ' + x + ') sur celle de ln · exp(' + x + ') = ' + y + ' et ln(' + y + ') = ' + x; } },
      sc: { hint: 'Déplacez la pointe de u (orange) ou de v (vert) : souris, doigt ou flèches du clavier (pas de 1).', aria: 'Deux vecteurs u et v dans un repère orthonormé',
        tipu: 'pointe de u', tipv: 'pointe de v', zero: 'un vecteur est nul : pas d’angle.', orth: 'vecteurs orthogonaux' },
      ar: { aria: 'Carré d’aire 1 partagé selon A puis B', blue: 'bleu', orange: 'orange', none: 'P_B(A) n’existe pas (P(B) = 0)' }
    },
    en: {
      fn: 'Function',
      pc: { aria: 'Initial value and final value after a percentage change', v0: 'Initial value V', v1: 'Final value V × k', rate: 'rate t (%)',
        out: function (sgn, a, k, v2, dv, back) { return 'Multiplier k = 1 ' + sgn + ' ' + a + ' = ' + k + ' · V × k = ' + v2 + ' · change: ' + dv + ' · to get back to V you need a rate of ' + back + ' %'; } },
      eq: { aria: 'Two lines y = ax + b and y = cx + d', pre: 'Equation ',
        one: function (ac, db, x, y) { return '(' + ac + ')x = ' + db + ' so x = ' + x + ' (common y-value: ' + y + ')'; },
        same: 'the two lines coincide: every x is a solution', par: 'parallel lines: no solution' },
      af: { aria: 'Line y = mx + p', m: 'slope m', p: 'intercept p',
        out: function (f, dx, y0, y1, d, r) { return 'f(x) = ' + f + ' · from x = 0 to x = ' + dx + ', f goes from ' + y0 + ' to ' + y1 + ': increase ' + d + ' · ratio (increase of f) ÷ (increase of x) = ' + r; } },
      th: { aria: 'Triangle ABC and a parallel to (BC)', pm: 'position of M on [AB]', pa: 'position of A' },
      tr: { aria: 'Right triangle ABC, angle at A', opp: 'opposite', adj: 'adjacent', hyp: 'hypotenuse', ang: 'angle A (°)',
        out: function (th, h, o, a, s, c, t) { return 'angle A = ' + th + '° · hypotenuse = ' + h + ' · opposite = ' + o + ' · adjacent = ' + a + ' → opposite/hyp = ' + s + ' (sin A) · adjacent/hyp = ' + c + ' (cos A) · opposite/adjacent = ' + t + ' (tan A)'; } },
      st: { hint: 'Drag a dot (mouse, finger, or left/right arrow keys when it is selected).', aria: 'Data values on a number line from 0 to 20',
        key: 'mean ▲ (orange) · median ┆ (green)', val: 'value', add: 'Add the value 20', rem: 'Remove a value', rst: 'Reset',
        out: function (n, mean, med, rng) { return n + ' values · mean = ' + mean + ' · median = ' + med + ' · range = ' + rng; } },
      ci: { aria: 'Unit circle', pm: 'point M', ang: 'angle (°)',
        out: function (a, r, c, s, n) { return 'angle = ' + a + '° = ' + r + ' rad · cos = ' + c + ' (x-coordinate of M, orange segment) · sin = ' + s + ' (y-coordinate of M, green segment) · cos² + sin² = ' + n; } },
      va: { aria: 'Curve, tangent and sign of the derivative', zero: 'f′(x) = 0: horizontal tangent', up: 'f′(x) > 0: f is increasing here', down: 'f′(x) < 0: f is decreasing here', at: 'at' },
      su: { aria: 'Terms of a sequence as bars', type: 'Type', ar: 'arithmetic', ge: 'geometric', ratio: 'common difference / ratio', sum: 'sum',
        geo: function (q, u, n) { return 'common ratio q = ' + q + ': each term is the previous one × q · uₙ = ' + u + ' for n = ' + n; },
        ari: function (r, u, n) { return 'common difference r = ' + r + ': each term is the previous one + r · uₙ = ' + u + ' for n = ' + n; } },
      ex: { aria: 'Graph of y = aˣ and tangents',
        out: function (a, s0, x1, y1, s1, q) { return 'a = ' + a + ' · slope of the tangent at 0: ' + s0 + ' · at x₀ = ' + x1 + ': aˣ⁰ = ' + y1 + ', slope ' + s1 + ' · slope ÷ aˣ⁰ = ' + q; } },
      lg: { aria: 'Graphs of exp and ln, symmetric about the line y = x',
        out: function (x, y) { return 'P(' + x + ' ; ' + y + ') on the graph of exp · Q(' + y + ' ; ' + x + ') on that of ln · exp(' + x + ') = ' + y + ' and ln(' + y + ') = ' + x; } },
      sc: { hint: 'Move the tip of u (orange) or v (green): mouse, finger or keyboard arrows (steps of 1).', aria: 'Two vectors u and v in an orthonormal frame',
        tipu: 'tip of u', tipv: 'tip of v', zero: 'one vector is zero: no angle.', orth: 'orthogonal vectors' },
      ar: { aria: 'Square of area 1 split by A then B', blue: 'blue', orange: 'orange', none: 'P_B(A) does not exist (P(B) = 0)' }
    }
  });
  function sg(x, d) { return fmt(x, d).replace('-', '−'); }
  function text(svg, x, y, s, anchor, cls) {
    var t = svgEl('text', { x: x, y: y, 'class': cls || 'lbl', 'text-anchor': anchor || 'start' }, svg);
    t.textContent = s; return t;
  }
  function setS(s, v, d) { s.input.value = v; s.out.textContent = fmt(v, d); }
  function curvePath(f, x0, x1, step, X, Y) {
    var d = '', pen = false;
    for (var x = x0; x <= x1 + 1e-9; x += step) {
      var y = f(x);
      if (!isFinite(y) || Math.abs(y) > 1e4) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); pen = true;
    }
    return d;
  }
  function lin(a, b) {
    var s = '';
    if (a !== 0) s = (a === 1 ? '' : a === -1 ? '−' : sg(a)) + 'x';
    if (b !== 0 || a === 0) {
      if (!s) s = sg(b); else s += (b < 0 ? ' − ' : ' + ') + sg(Math.abs(b));
    }
    return s;
  }
  function sel(ctl, label, opts, cb) {
    var w = html('div', { 'class': 'ctl' }, ctl), id = 'frsel' + Math.random().toString(36).slice(2, 7);
    html('label', { 'for': id }, w, label);
    var s = html('select', { id: id }, w);
    opts.forEach(function (o) { html('option', { value: o.v !== undefined ? o.v : o }, s, o.l !== undefined ? o.l : o); });
    s.addEventListener('change', function () { cb(s.value); });
    return s;
  }

  /* ---- 1. pourcentages ---- */
  labs['fr-pourcentage'] = function (root) {
    var st = { v: 80, t: 25 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 200, T.pc.aria);
    var out = readout(root);
    svgEl('rect', { x: 20, y: 40, width: 0, height: 36, 'class': 'sq1' }, svg);
    var r0 = svg.lastChild, r1 = svgEl('rect', { x: 20, y: 110, width: 0, height: 36, 'class': 'sq2' }, svg);
    text(svg, 20, 30, T.pc.v0); text(svg, 20, 100, T.pc.v1);
    var l0 = text(svg, 0, 63, '', 'end'), l1 = text(svg, 0, 133, '', 'end');
    function update() {
      var k = 1 + st.t / 100, v2 = st.v * k, sc = 360 / 400;
      r0.setAttribute('width', st.v * sc); r1.setAttribute('width', Math.max(0, v2 * sc));
      l0.setAttribute('x', 20 + st.v * sc - 6); l0.textContent = fmt(st.v);
      l1.setAttribute('x', 20 + Math.max(0, v2 * sc) - 6); l1.textContent = fmt(v2);
      var back = (1 / k - 1) * 100;
      out.textContent = T.pc.out(st.t < 0 ? '−' : '+', fmt(Math.abs(st.t) / 100, 2), fmt(k, 2), fmt(v2), sg(v2 - st.v), sg(back, 1));
    }
    slider(ctl, 'V', 10, 400, 10, st.v, function (v) { st.v = v; update(); });
    slider(ctl, T.pc.rate, -90, 100, 5, st.t, function (v) { st.t = v; update(); });
    update();
  };

  /* ---- 2. équation du premier degré : intersection de deux droites ---- */
  labs['fr-equation'] = function (root) {
    var st = { a: 3, b: 2, c: 1, d: 6 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.eq.aria);
    var out = readout(root);
    var ox = 200, oy = 150, sx = 30, sy = 13;
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    grid(svg, 400, 300, ox, oy, sx, sy, [-6, 6], [-11, 11]);
    var p1 = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), p2 = svgEl('path', { 'class': 'seg', fill: 'none' }, svg);
    var pt = svgEl('circle', { r: 6, 'class': 'pt2' }, svg);
    function update() {
      var a = st.a, b = st.b, c = st.c, d = st.d;
      p1.setAttribute('d', 'M' + X(-6) + ' ' + Y(-6 * a + b) + 'L' + X(6) + ' ' + Y(6 * a + b));
      p2.setAttribute('d', 'M' + X(-6) + ' ' + Y(-6 * c + d) + 'L' + X(6) + ' ' + Y(6 * c + d));
      var eq = lin(a, b) + ' = ' + lin(c, d), res;
      if (a !== c) {
        var x = (d - b) / (a - c), y = a * x + b;
        pt.setAttribute('cx', X(x)); pt.setAttribute('cy', Y(y));
        pt.style.display = (Math.abs(x) <= 6 && Math.abs(y) <= 11) ? '' : 'none';
        res = T.eq.one(sg(a - c), sg(d - b), sg(x, 3), sg(y, 3));
      } else {
        pt.style.display = 'none';
        res = b === d ? T.eq.same : T.eq.par;
      }
      out.textContent = T.eq.pre + eq + ' → ' + res + '.';
    }
    slider(ctl, 'a', -5, 5, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', -8, 8, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'c', -5, 5, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, 'd', -8, 8, 1, st.d, function (v) { st.d = v; update(); });
    update();
  };

  /* ---- 3. fonction affine ---- */
  labs['fr-affine'] = function (root) {
    var st = { m: 1.5, p: -1, dx: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.af.aria);
    var out = readout(root);
    var ox = 200, oy = 150, sx = 30, sy = 15;
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    grid(svg, 400, 300, ox, oy, sx, sy, [-6, 6], [-9, 9]);
    var ln = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var hz = line(svg, 0, 0, 0, 0, 'seg'), vt = line(svg, 0, 0, 0, 0, 'seg');
    var pA = svgEl('circle', { r: 5, 'class': 'pt' }, svg), pB = svgEl('circle', { r: 5, 'class': 'pt2' }, svg);
    function update() {
      var m = st.m, p = st.p, dx = st.dx;
      ln.setAttribute('d', 'M' + X(-6) + ' ' + Y(-6 * m + p) + 'L' + X(6) + ' ' + Y(6 * m + p));
      var y0 = p, y1 = p + m * dx;
      pA.setAttribute('cx', X(0)); pA.setAttribute('cy', Y(y0)); pB.setAttribute('cx', X(dx)); pB.setAttribute('cy', Y(y1));
      hz.setAttribute('x1', X(0)); hz.setAttribute('y1', Y(y0)); hz.setAttribute('x2', X(dx)); hz.setAttribute('y2', Y(y0));
      vt.setAttribute('x1', X(dx)); vt.setAttribute('y1', Y(y0)); vt.setAttribute('x2', X(dx)); vt.setAttribute('y2', Y(y1));
      out.textContent = T.af.out(lin(m, p), fmt(dx), sg(y0), sg(y1, 2), sg(y1 - y0, 2), sg((y1 - y0) / dx, 2));
    }
    slider(ctl, T.af.m, -3, 3, 0.5, st.m, function (v) { st.m = v; update(); });
    slider(ctl, T.af.p, -5, 5, 0.5, st.p, function (v) { st.p = v; update(); });
    slider(ctl, 'Δx', 1, 5, 1, st.dx, function (v) { st.dx = v; update(); });
    update();
  };

  /* ---- 4. Thalès ---- */
  labs['fr-thales'] = function (root) {
    var st = { t: 0.6, ax: 150 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.th.aria);
    var out = readout(root);
    var B = [40, 260], C = [360, 260], U = 40; /* 40 px = 1 cm */
    var tri = svgEl('polygon', { 'class': 'tri' }, svg), mn = line(svg, 0, 0, 0, 0, 'seg');
    var M = svgEl('circle', { r: 6, 'class': 'pt' }, svg), N = svgEl('circle', { r: 6, 'class': 'pt' }, svg);
    var la = text(svg, 0, 0, 'A'), lb = text(svg, B[0] - 14, B[1] + 16, 'B'), lc = text(svg, C[0] + 6, C[1] + 16, 'C'),
      lm = text(svg, 0, 0, 'M'), ln = text(svg, 0, 0, 'N');
    function update() {
      var A = [st.ax, 40], t = st.t;
      var Mp = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])], Np = [A[0] + t * (C[0] - A[0]), A[1] + t * (C[1] - A[1])];
      tri.setAttribute('points', [A, B, C].map(function (p) { return p.join(','); }).join(' '));
      mn.setAttribute('x1', Mp[0]); mn.setAttribute('y1', Mp[1]); mn.setAttribute('x2', Np[0]); mn.setAttribute('y2', Np[1]);
      M.setAttribute('cx', Mp[0]); M.setAttribute('cy', Mp[1]); N.setAttribute('cx', Np[0]); N.setAttribute('cy', Np[1]);
      la.setAttribute('x', A[0] + 8); la.setAttribute('y', A[1] - 4);
      lm.setAttribute('x', Mp[0] - 20); lm.setAttribute('y', Mp[1] + 4); ln.setAttribute('x', Np[0] + 10); ln.setAttribute('y', Np[1] + 4);
      var d = function (P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]) / U; };
      var am = d(A, Mp), ab = d(A, B), an = d(A, Np), ac = d(A, C), mnl = d(Mp, Np), bc = d(B, C);
      out.textContent = 'AM = ' + fmt(am) + ' cm · AB = ' + fmt(ab) + ' cm · AN = ' + fmt(an) + ' cm · AC = ' + fmt(ac) + ' cm · MN = ' + fmt(mnl) + ' cm · BC = ' + fmt(bc) +
        ' cm → AM/AB = ' + fmt(am / ab, 3) + ' · AN/AC = ' + fmt(an / ac, 3) + ' · MN/BC = ' + fmt(mnl / bc, 3);
    }
    slider(ctl, T.th.pm, 0.1, 1, 0.05, st.t, function (v) { st.t = v; update(); });
    slider(ctl, T.th.pa, 60, 340, 10, st.ax, function (v) { st.ax = v; update(); });
    update();
  };

  /* ---- 5. trigonométrie du triangle rectangle ---- */
  labs['fr-trigo'] = function (root) {
    var st = { th: 35, h: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.tr.aria);
    var out = readout(root);
    var U = 42, A = [40, 270];
    var tri = svgEl('polygon', { 'class': 'tri' }, svg), sq = svgEl('path', { fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }, svg);
    var arc = svgEl('path', { 'class': 'seg', fill: 'none' }, svg);
    text(svg, A[0] - 14, A[1] + 16, 'A'); var lB = text(svg, 0, 0, 'B'), lC = text(svg, 0, 0, 'C');
    var lo = text(svg, 0, 0, '', 'middle'), la = text(svg, 0, 0, '', 'middle'), lh = text(svg, 0, 0, '', 'middle');
    function update() {
      var r = st.th * Math.PI / 180, h = st.h, adj = h * Math.cos(r), opp = h * Math.sin(r);
      var B = [A[0] + adj * U, A[1]], C = [B[0], A[1] - opp * U];
      tri.setAttribute('points', [A, B, C].map(function (p) { return p.join(','); }).join(' '));
      sq.setAttribute('d', 'M' + (B[0] - 10) + ' ' + B[1] + 'L' + (B[0] - 10) + ' ' + (B[1] - 10) + 'L' + B[0] + ' ' + (B[1] - 10));
      arc.setAttribute('d', 'M' + (A[0] + 30) + ' ' + A[1] + 'A30 30 0 0 0 ' + (A[0] + 30 * Math.cos(r)) + ' ' + (A[1] - 30 * Math.sin(r)));
      lB.setAttribute('x', B[0] + 6); lB.setAttribute('y', B[1] + 16); lC.setAttribute('x', C[0] + 8); lC.setAttribute('y', C[1] - 4);
      lo.setAttribute('x', B[0] + 34); lo.setAttribute('y', (B[1] + C[1]) / 2); lo.textContent = T.tr.opp;
      la.setAttribute('x', (A[0] + B[0]) / 2); la.setAttribute('y', A[1] + 18); la.textContent = T.tr.adj;
      lh.setAttribute('x', (A[0] + C[0]) / 2 - 34); lh.setAttribute('y', (A[1] + C[1]) / 2 - 20); lh.textContent = T.tr.hyp;
      out.textContent = T.tr.out(st.th, fmt(h), fmt(opp, 3), fmt(adj, 3), fmt(opp / h, 3), fmt(adj / h, 3), fmt(opp / adj, 3));
    }
    slider(ctl, T.tr.ang, 5, 85, 1, st.th, function (v) { st.th = v; update(); });
    slider(ctl, T.tr.hyp, 2, 6, 0.5, st.h, function (v) { st.h = v; update(); });
    update();
  };

  /* ---- 6. statistiques : nuage de points sur une droite ---- */
  labs['fr-stats'] = function (root) {
    var init = [4, 6, 7, 7, 9, 10, 12];
    var vals = init.slice(), MAXN = 10;
    var ctl = html('div', { 'class': 'controls' }, root);
    html('p', { 'class': 'hint' }, root, T.st.hint);
    var svg = frame(root, 400, 262, T.st.aria);
    var out = readout(root);
    function X(v) { return 30 + v * 17; }
    line(svg, 20, 200, 380, 200, 'axis');
    for (var k = 0; k <= 20; k += 2) { text(svg, X(k), 222, String(k), 'middle'); line(svg, X(k), 200, X(k), 205, 'axis'); }
    var med = line(svg, 0, 30, 0, 200, 'tangent'), meanP = svgEl('polygon', { 'class': 'pt' }, svg);
    text(svg, 24, 22, T.st.key);
    var pts = [];
    function mk(i) {
      var c = svgEl('circle', { r: 8, 'class': 'pt2', 'aria-label': T.st.val + ' ' + (i + 1) }, svg);
      drag(svg, c, function (x) { vals[i] = clamp(Math.round((x - 30) / 17), 0, 20); update(); },
        function (dx) { vals[i] = clamp(vals[i] + dx, 0, 20); update(); });
      c.addEventListener('focus', function () { c.setAttribute('stroke-width', 3); });
      c.addEventListener('blur', function () { c.setAttribute('stroke-width', 1.5); });
      return c;
    }
    for (var i = 0; i < MAXN; i++) pts.push(mk(i));
    function update() {
      var n = vals.length, cnt = {};
      for (var i = 0; i < MAXN; i++) {
        if (i >= n) { pts[i].style.display = 'none'; continue; }
        pts[i].style.display = '';
        var s = cnt[vals[i]] || 0; cnt[vals[i]] = s + 1;
        pts[i].setAttribute('cx', X(vals[i])); pts[i].setAttribute('cy', 188 - 19 * s);
      }
      var sorted = vals.slice().sort(function (a, b) { return a - b; }), sum = 0;
      vals.forEach(function (v) { sum += v; });
      var mean = sum / n, m = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      med.setAttribute('x1', X(m)); med.setAttribute('x2', X(m));
      meanP.setAttribute('points', [X(mean) - 8, 252, X(mean) + 8, 252, X(mean), 233].join(' '));
      out.textContent = T.st.out(n, fmt(mean, 2), fmt(m, 1), sorted[n - 1] - sorted[0]);
    }
    button(ctl, T.st.add, function () { if (vals.length < MAXN) { vals.push(20); update(); } });
    button(ctl, T.st.rem, function () { if (vals.length > 3) { vals.pop(); update(); } });
    button(ctl, T.st.rst, function () { vals = init.slice(); update(); });
    update();
  };

  /* ---- 7. cercle trigonométrique ---- */
  labs['fr-cercle'] = function (root) {
    var ang = 30;
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.ci.aria);
    var out = readout(root);
    var cx = 200, cy = 150, R = 110;
    line(svg, 20, cy, 380, cy, 'axis'); line(svg, cx, 15, cx, 285, 'axis');
    svgEl('circle', { cx: cx, cy: cy, r: R, 'class': 'circ' }, svg);
    text(svg, cx + R + 4, cy + 16, '1'); text(svg, cx + 6, cy - R - 4, '1');
    var rad = line(svg, cx, cy, 0, 0, 'dash'), pc = line(svg, 0, 0, 0, 0, 'seg'), ps = line(svg, 0, 0, 0, 0, 'tangent');
    var arc = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var M = svgEl('circle', { r: 9, 'class': 'pt', 'aria-label': T.ci.pm }, svg), lm = text(svg, 0, 0, 'M');
    var s;
    function update() {
      var r = ang * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r), x = cx + R * c, y = cy - R * sn;
      M.setAttribute('cx', x); M.setAttribute('cy', y); lm.setAttribute('x', x + 12); lm.setAttribute('y', y - 10);
      rad.setAttribute('x2', x); rad.setAttribute('y2', y);
      pc.setAttribute('x1', cx); pc.setAttribute('y1', cy); pc.setAttribute('x2', x); pc.setAttribute('y2', cy);
      ps.setAttribute('x1', x); ps.setAttribute('y1', cy); ps.setAttribute('x2', x); ps.setAttribute('y2', y);
      arc.setAttribute('d', 'M' + (cx + R) + ' ' + cy + 'A' + R + ' ' + R + ' 0 ' + (ang > 180 ? 1 : 0) + ' 0 ' + x + ' ' + y);
      out.textContent = T.ci.out(ang, fmt(r, 3), sg(c, 3), sg(sn, 3), fmt(c * c + sn * sn, 3));
    }
    s = slider(ctl, T.ci.ang, 0, 360, 5, ang, function (v) { ang = v; update(); });
    drag(svg, M, function (x, y) {
      var a = Math.round(Math.atan2(cy - y, x - cx) * 180 / Math.PI / 5) * 5; if (a < 0) a += 360; if (a >= 360) a -= 360;
      ang = a; setS(s, ang, 0); update();
    }, function (dx, dy) {
      ang = ((ang + (dx > 0 || dy < 0 ? 5 : -5)) % 360 + 360) % 360; setS(s, ang, 0); update();
    });
    update();
  };

  /* ---- 8. variations et dérivée ---- */
  labs['fr-variations'] = function (root) {
    var F = {
      'x³ − 3x': { f: function (x) { return x * x * x - 3 * x; }, d: function (x) { return 3 * x * x - 3; }, ds: '3x² − 3' },
      'x² − 2x': { f: function (x) { return x * x - 2 * x; }, d: function (x) { return 2 * x - 2; }, ds: '2x − 2' },
      'x⁴/4 − x²/2': { f: function (x) { return Math.pow(x, 4) / 4 - x * x / 2; }, d: function (x) { return x * x * x - x; }, ds: 'x³ − x' }
    };
    var st = { k: 'x³ − 3x', x: -2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.va.aria);
    var out = readout(root);
    var ox = 200, oy = 150, sx = 70, sy = 14;
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    grid(svg, 400, 300, ox, oy, sx, sy, [-2, 2], [-10, 10]);
    var cv = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), tg = line(svg, 0, 0, 0, 0, 'tangent');
    var pt = svgEl('circle', { r: 6, 'class': 'pt' }, svg);
    function update() {
      var g = F[st.k], x = st.x, m = g.d(x), y = g.f(x);
      cv.setAttribute('d', curvePath(g.f, -2.8, 2.8, 0.05, X, Y));
      pt.setAttribute('cx', X(x)); pt.setAttribute('cy', Y(y));
      tg.setAttribute('x1', X(x - 1)); tg.setAttribute('y1', Y(y - m)); tg.setAttribute('x2', X(x + 1)); tg.setAttribute('y2', Y(y + m));
      var v = Math.abs(m) < 1e-9 ? T.va.zero : m > 0 ? T.va.up : T.va.down;
      out.textContent = 'f(x) = ' + st.k + ' · f′(x) = ' + g.ds + ' · ' + T.va.at + ' x = ' + sg(x, 1) + ' : f′(x) = ' + sg(m, 3) + ' → ' + v;
    }
    sel(ctl, T.fn, Object.keys(F), function (v) { st.k = v; update(); });
    slider(ctl, 'x', -2.5, 2.5, 0.1, st.x, function (v) { st.x = v; update(); });
    update();
  };

  /* ---- 9. suites ---- */
  labs['fr-suites'] = function (root) {
    var st = { mode: 'arith', u0: 2, r: 1.5, N: 8 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 260, T.su.aria);
    var out = readout(root);
    var bars = [], labs_ = [], i;
    for (i = 0; i <= 10; i++) {
      bars.push(svgEl('rect', { width: 26, 'class': 'bar' }, svg));
      labs_.push(text(svg, 20 + i * 33 + 13, 252, String(i), 'middle'));
    }
    var zero = line(svg, 10, 0, 390, 0, 'axis');
    var rs;
    function update() {
      var geo = st.mode === 'geo', u = [], n = st.N, mn = 0, mx = 0, k;
      for (k = 0; k <= n; k++) { u.push(geo ? st.u0 * Math.pow(st.r, k) : st.u0 + k * st.r); mn = Math.min(mn, u[k]); mx = Math.max(mx, u[k]); }
      var span = (mx - mn) || 1, top = 20, bot = 225, sc = (bot - top) / span, y0 = top + mx * sc;
      zero.setAttribute('y1', y0); zero.setAttribute('y2', y0);
      for (k = 0; k <= 10; k++) {
        var show = k <= n; bars[k].style.display = show ? '' : 'none';
        labs_[k].textContent = show ? String(k) : '';
        if (show) {
          var hgt = Math.abs(u[k]) * sc;
          bars[k].setAttribute('x', 20 + k * 33); bars[k].setAttribute('height', hgt);
          bars[k].setAttribute('y', u[k] >= 0 ? y0 - hgt : y0);
        }
      }
      var sum = 0; u.forEach(function (v) { sum += v; });
      var txt = geo ? T.su.geo(fmt(st.r, 2), fmt(u[n], 3), n) : T.su.ari(sg(st.r, 2), sg(u[n], 2), n);
      out.textContent = 'u₀ = ' + fmt(st.u0) + ', ' + txt + ' · ' + T.su.sum + ' u₀ + … + uₙ = ' + sg(sum, 3);
    }
    function setMode(m) {
      st.mode = m;
      if (m === 'geo') { rs.input.min = 0.5; rs.input.max = 2; rs.input.step = 0.1; st.r = 1.5; } else { rs.input.min = -3; rs.input.max = 3; rs.input.step = 0.5; st.r = 1.5; }
      setS(rs, st.r, 2); update();
    }
    sel(ctl, T.su.type, [{ v: 'arith', l: T.su.ar }, { v: 'geo', l: T.su.ge }], setMode);
    slider(ctl, 'u₀', 1, 6, 1, st.u0, function (v) { st.u0 = v; update(); });
    rs = slider(ctl, T.su.ratio, -3, 3, 0.5, st.r, function (v) { st.r = v; update(); });
    slider(ctl, 'n', 1, 10, 1, st.N, function (v) { st.N = v; update(); });
    update();
  };

  /* ---- 10. exponentielle ---- */
  labs['fr-exp'] = function (root) {
    var st = { a: 2, x0: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.ex.aria);
    var out = readout(root);
    var ox = 170, oy = 250, sx = 50, sy = 30;
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    grid(svg, 400, 300, ox, oy, sx, sy, [-3, 4], [-1, 8]);
    var cv = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), t0 = line(svg, 0, 0, 0, 0, 'tangent'), t1 = line(svg, 0, 0, 0, 0, 'seg');
    var p0 = svgEl('circle', { cx: X(0), cy: Y(1), r: 5, 'class': 'pt2' }, svg), p1 = svgEl('circle', { r: 5, 'class': 'pt' }, svg);
    function dif(f, x) { var h = 1e-5; return (f(x + h) - f(x - h)) / (2 * h); }
    function update() {
      var a = st.a, f = function (x) { return Math.pow(a, x); }, s0 = dif(f, 0), x1 = st.x0, y1 = f(x1), s1 = dif(f, x1);
      cv.setAttribute('d', curvePath(f, -3, 4, 0.05, X, Y));
      t0.setAttribute('x1', X(-1)); t0.setAttribute('y1', Y(1 - s0)); t0.setAttribute('x2', X(1.5)); t0.setAttribute('y2', Y(1 + 1.5 * s0));
      t1.setAttribute('x1', X(x1 - 1)); t1.setAttribute('y1', Y(y1 - s1)); t1.setAttribute('x2', X(x1 + 1)); t1.setAttribute('y2', Y(y1 + s1));
      p1.setAttribute('cx', X(x1)); p1.setAttribute('cy', Y(y1));
      out.textContent = T.ex.out(fmt(a, 1), fmt(s0, 3), sg(x1, 1), fmt(y1, 3), fmt(s1, 3), fmt(s1 / y1, 3));
    }
    slider(ctl, 'a', 0.5, 4, 0.1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'x₀', -2, 2.5, 0.1, st.x0, function (v) { st.x0 = v; update(); });
    update();
  };

  /* ---- 11. logarithme ---- */
  labs['fr-log'] = function (root) {
    var st = { x: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.lg.aria);
    var out = readout(root);
    var ox = 168, oy = 182, s = 32;
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    grid(svg, 400, 300, ox, oy, s, s, [-3, 5], [-3, 5]);
    line(svg, X(-3), Y(-3), X(5), Y(5), 'dash');
    svgEl('path', { 'class': 'curve', fill: 'none', d: curvePath(Math.exp, -3, 1.8, 0.05, X, Y) }, svg);
    svgEl('path', { 'class': 'seg', fill: 'none', d: curvePath(Math.log, 0.05, 5, 0.05, X, Y) }, svg);
    text(svg, X(1.5) - 40, Y(4.3), 'exp', 'end'); text(svg, X(4.2), Y(1.3) + 16, 'ln');
    var g1 = line(svg, 0, 0, 0, 0, 'dash'), g2 = line(svg, 0, 0, 0, 0, 'dash');
    var P = svgEl('circle', { r: 6, 'class': 'pt' }, svg), Q = svgEl('circle', { r: 6, 'class': 'pt2' }, svg);
    function update() {
      var x = st.x, y = Math.exp(x);
      P.setAttribute('cx', X(x)); P.setAttribute('cy', Y(y)); Q.setAttribute('cx', X(y)); Q.setAttribute('cy', Y(x));
      g1.setAttribute('x1', X(x)); g1.setAttribute('y1', Y(y)); g1.setAttribute('x2', X(y)); g1.setAttribute('y2', Y(x));
      g2.style.display = 'none';
      out.textContent = T.lg.out(sg(x, 1), fmt(y, 3));
    }
    slider(ctl, 'x', -2, 1.6, 0.1, st.x, function (v) { st.x = v; update(); });
    update();
  };

  /* ---- 12. produit scalaire ---- */
  labs['fr-scalaire'] = function (root) {
    var u = [4, 1], v = [1, 3];
    html('p', { 'class': 'hint' }, root, T.sc.hint);
    var svg = frame(root, 400, 300, T.sc.aria);
    var out = readout(root);
    var ox = 200, oy = 150, s = 28;
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    grid(svg, 400, 300, ox, oy, s, s, [-7, 7], [-5, 5]);
    var proj = line(svg, 0, 0, 0, 0, 'curve'), hp = line(svg, 0, 0, 0, 0, 'dash');
    var lu = line(svg, ox, oy, 0, 0, 'seg'), lv = line(svg, ox, oy, 0, 0, 'curve');
    lv.style.stroke = 'var(--ok)'; proj.setAttribute('stroke-dasharray', '6 4');
    lu.setAttribute('stroke-width', 3); lv.setAttribute('stroke-width', 3);
    var pu = svgEl('circle', { r: 9, 'class': 'pt', 'aria-label': T.sc.tipu }, svg), pv = svgEl('circle', { r: 9, 'class': 'pt2', 'aria-label': T.sc.tipv }, svg);
    var tu = text(svg, 0, 0, 'u'), tv = text(svg, 0, 0, 'v');
    function update() {
      var dot = u[0] * v[0] + u[1] * v[1], nu = Math.hypot(u[0], u[1]), nv = Math.hypot(v[0], v[1]);
      pu.setAttribute('cx', X(u[0])); pu.setAttribute('cy', Y(u[1])); pv.setAttribute('cx', X(v[0])); pv.setAttribute('cy', Y(v[1]));
      lu.setAttribute('x2', X(u[0])); lu.setAttribute('y2', Y(u[1])); lv.setAttribute('x2', X(v[0])); lv.setAttribute('y2', Y(v[1]));
      tu.setAttribute('x', X(u[0]) + 12); tu.setAttribute('y', Y(u[1]) - 8); tv.setAttribute('x', X(v[0]) + 12); tv.setAttribute('y', Y(v[1]) - 8);
      var t1 = 'u(' + sg(u[0], 0) + ' ; ' + sg(u[1], 0) + '), v(' + sg(v[0], 0) + ' ; ' + sg(v[1], 0) + ') · u·v = ' + sg(u[0], 0) + '×' + sg(v[0], 0) + ' + ' + sg(u[1], 0) + '×' + sg(v[1], 0) + ' = ' + sg(dot, 0);
      if (nu === 0 || nv === 0) { proj.style.display = 'none'; hp.style.display = 'none'; out.textContent = t1 + ' · ' + T.sc.zero; return; }
      var c = clamp(dot / (nu * nv), -1, 1), th = Math.acos(c) * 180 / Math.PI, k = dot / (nu * nu), h = [k * u[0], k * u[1]];
      proj.style.display = ''; hp.style.display = '';
      proj.setAttribute('x1', ox); proj.setAttribute('y1', oy); proj.setAttribute('x2', X(h[0])); proj.setAttribute('y2', Y(h[1]));
      hp.setAttribute('x1', X(v[0])); hp.setAttribute('y1', Y(v[1])); hp.setAttribute('x2', X(h[0])); hp.setAttribute('y2', Y(h[1]));
      out.textContent = t1 + ' · ‖u‖ × ‖v‖ × cos θ = ' + fmt(nu, 3) + ' × ' + fmt(nv, 3) + ' × ' + sg(c, 3) + ' = ' + sg(nu * nv * c, 3) + ' · θ = ' + fmt(th, 1) + '°' + (dot === 0 ? ' : ' + T.sc.orth : '');
    }
    function mover(vec, lim) {
      return {
        mv: function (x, y) { vec[0] = clamp(Math.round((x - ox) / s), -lim[0], lim[0]); vec[1] = clamp(Math.round((oy - y) / s), -lim[1], lim[1]); update(); },
        key: function (dx, dy) { vec[0] = clamp(vec[0] + dx, -lim[0], lim[0]); vec[1] = clamp(vec[1] - dy, -lim[1], lim[1]); update(); }
      };
    }
    var mu = mover(u, [6, 4]), mvv = mover(v, [6, 4]);
    drag(svg, pu, mu.mv, mu.key); drag(svg, pv, mvv.mv, mvv.key);
    update();
  };

  /* ---- 13. probabilités conditionnelles (aire) ---- */
  labs['fr-arbre'] = function (root) {
    var st = { pa: 0.4, pba: 0.7, pbn: 0.2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.ar.aria);
    var out = readout(root);
    var x0 = 80, y0 = 25, W = 240, H = 240;
    var rA = svgEl('rect', { 'class': 'tri' }, svg), rN = svgEl('rect', { 'class': 'tri' }, svg);
    var rAB = svgEl('rect', { 'class': 'sq1' }, svg), rNB = svgEl('rect', { 'class': 'sq2' }, svg);
    var tA = text(svg, 0, y0 + H + 18, 'A', 'middle'), tN = text(svg, 0, y0 + H + 18, 'Ā', 'middle');
    text(svg, 10, y0 + 14, 'B↑'); 
    function update() {
      var wa = W * st.pa, wn = W - wa, ha = H * st.pba, hn = H * st.pbn;
      rA.setAttribute('x', x0); rA.setAttribute('y', y0); rA.setAttribute('width', wa); rA.setAttribute('height', H);
      rN.setAttribute('x', x0 + wa); rN.setAttribute('y', y0); rN.setAttribute('width', wn); rN.setAttribute('height', H);
      rAB.setAttribute('x', x0); rAB.setAttribute('y', y0 + H - ha); rAB.setAttribute('width', wa); rAB.setAttribute('height', ha);
      rNB.setAttribute('x', x0 + wa); rNB.setAttribute('y', y0 + H - hn); rNB.setAttribute('width', wn); rNB.setAttribute('height', hn);
      tA.setAttribute('x', x0 + wa / 2); tN.setAttribute('x', x0 + wa + wn / 2);
      var pab = st.pa * st.pba, pnb = (1 - st.pa) * st.pbn, pb = pab + pnb;
      var t = 'P(A∩B) = ' + fmt(st.pa, 2) + ' × ' + fmt(st.pba, 2) + ' = ' + fmt(pab, 3) + ' (' + T.ar.blue + ') · P(Ā∩B) = ' + fmt(1 - st.pa, 2) + ' × ' + fmt(st.pbn, 2) + ' = ' + fmt(pnb, 3) + ' (' + T.ar.orange + ') · P(B) = ' + fmt(pb, 3);
      out.textContent = t + (pb > 0 ? ' · P_B(A) = ' + fmt(pab, 3) + ' ÷ ' + fmt(pb, 3) + ' = ' + fmt(pab / pb, 3) : ' · ' + T.ar.none);
    }
    slider(ctl, 'P(A)', 0, 1, 0.05, st.pa, function (v) { st.pa = v; update(); });
    slider(ctl, 'P_A(B)', 0, 1, 0.05, st.pba, function (v) { st.pba = v; update(); });
    slider(ctl, 'P_Ā(B)', 0, 1, 0.05, st.pbn, function (v) { st.pbn = v; update(); });
    update();
  };
})();
