/* Figures (prefix fre-) for the French-curriculum track, part E. Vanilla JS, no network, no storage, no eval. */
(function () {
  'use strict';
  var L = window.IsaLabs; if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
    readout = L.readout, line = L.line, clamp = L.clamp, fmt = L.fmt, labs = L.labs;

  function sg(x, d) { return fmt(x, d === undefined ? 3 : d).replace('-', '−'); }
  function text(svg, x, y, s, anchor) {
    var t = svgEl('text', { x: x, y: y, 'class': 'lbl', 'text-anchor': anchor || 'start', 'font-size': 12 }, svg);
    t.textContent = s; return t;
  }
  function fin(x) { return isFinite(x) && !isNaN(x); }
  /* grid + axes. m = {ox, oy, sx, sy} maps (x, y) -> pixels; xr, yr are integer ranges */
  function axes(svg, m, xr, yr, w, h) {
    var x, y;
    for (x = Math.ceil(xr[0]); x <= xr[1]; x++) line(svg, m.ox + x * m.sx, 0, m.ox + x * m.sx, h, x === 0 ? 'axis' : 'grid');
    for (y = Math.ceil(yr[0]); y <= yr[1]; y++) line(svg, 0, m.oy - y * m.sy, w, m.oy - y * m.sy, y === 0 ? 'axis' : 'grid');
  }
  function plot(f, a, b, m, n) {
    var d = '', pen = false, i, x, y;
    for (i = 0; i <= n; i++) {
      x = a + (b - a) * i / n; y = f(x);
      if (!fin(y) || Math.abs(y * m.sy) > 2000) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + (m.ox + x * m.sx).toFixed(1) + ' ' + (m.oy - y * m.sy).toFixed(1); pen = true;
    }
    return d;
  }
  function simpson(f, a, b, n) {
    var h = (b - a) / n, s = f(a) + f(b), i;
    for (i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  }
  function gcdExt(a, b) { /* returns [g, x, y] with a x + b y = g */
    var r0 = a, r1 = b, x0 = 1, x1 = 0, y0 = 0, y1 = 1, q, t;
    while (r1 !== 0) {
      q = Math.floor(r0 / r1);
      t = r0 - q * r1; r0 = r1; r1 = t;
      t = x0 - q * x1; x0 = x1; x1 = t;
      t = y0 - q * y1; y0 = y1; y1 = t;
    }
    return [r0, x0, y0];
  }
  function mod(a, m) { return ((a % m) + m) % m; }

  var T = L.t({
    fr: {
      de: { aria: 'Courbe de f, sa tangente au point d’abscisse x₀', f: 'Fonction', x: 'x₀', a: 'a', b: 'b',
        out: function (nm, x, fx, ex, num, err) { return nm + ' · f(' + x + ') = ' + fx + ' · f′(' + x + ') par la formule = ' + ex + ' · pente numérique (h = 10⁻⁴) = ' + num + ' · écart ' + err; } },
      cv: { aria: 'Courbe de f et sa tangente ; les points d’inflexion sont marqués par des cercles creux', f: 'Fonction', x: 'x₀',
        cvx: 'f″(x₀) > 0 : f est convexe près de x₀, la courbe est au-dessus de sa tangente', ccv: 'f″(x₀) < 0 : f est concave près de x₀, la courbe est au-dessous de sa tangente',
        zero: 'f″(x₀) ≈ 0 : point d’inflexion possible ; si f″ change de signe, la tangente traverse la courbe',
        out: function (nm, x, f2, msg, side) { return nm + ' · f″(' + x + ') = ' + f2 + ' · ' + msg + ' · position locale : ' + side; },
        above: 'courbe au-dessus de la tangente', below: 'courbe au-dessous de la tangente', cross: 'la tangente traverse la courbe' },
      eq: { aria: 'Champ de pentes de y′ = ay + b et courbe solution, droite d’équilibre en pointillés', a: 'a', b: 'b', y0: 'y(0)',
        out: function (sol, eqv, y1, y2, beh) { return 'y′ = ay + b · solution : ' + sol + ' · équilibre ' + eqv + ' · y(1) = ' + y1 + ' · y(2) = ' + y2 + ' · ' + beh; },
        cst: 'a = 0 : y′ = b est constante, la solution est une droite',
        att: 'a < 0 : toutes les solutions se rapprochent de l’équilibre', rep: 'a > 0 : les solutions s’éloignent de l’équilibre',
        eqno: 'pas d’équilibre si b ≠ 0' },
      ai: { aria: 'Courbes de f(x) = x·eˣ (orange) et g(x) = eˣ (bleu), aire entre les deux sur [a ; b]', a: 'borne a', b: 'borne b',
        bad: 'Prenez a < b.',
        out: function (a, b, num, ex, ipp, h) { return 'aire entre les courbes sur [' + a + ' ; ' + b + '] ≈ ' + num + ' (calcul numérique) · valeur exacte ' + ex + ' · ∫ x·eˣ dx sur [a ; b] = [(x − 1)eˣ] = ' + ipp + ' · les courbes se croisent en x = 1' + h; } },
      va: { aria: 'Loi de X sur {0, 1, 2, 3}, espérance et écart-type ; loi de Y = aX + b en dessous', w: 'poids de ', a: 'a', b: 'b',
        zero: 'Tous les poids sont nuls : choisissez au moins un poids non nul.',
        out: function (p, e, v, s, ey, vy, sy) { return 'P = ' + p + ' · E(X) = ' + e + ' · V(X) = ' + v + ' · σ(X) = ' + s + ' · Y = aX + b : E(Y) = ' + ey + ' = aE(X) + b · V(Y) = ' + vy + ' = a²V(X) · σ(Y) = ' + sy; } },
      fl: { aria: 'Fréquences de 100 échantillons de taille n ; bande d’intervalle de fluctuation autour de p', p: 'proportion p', n: 'taille n', one: 'Tirer 1 échantillon', many: 'Tirer 100 échantillons', reset: 'Effacer',
        none: function (lo, hi) { return 'Aucun échantillon pour l’instant · intervalle de fluctuation à 95 % : [' + lo + ' ; ' + hi + ']'; },
        out: function (k, ins, pc, lo, hi, last) { return k + ' échantillons · ' + ins + ' dans l’intervalle [' + lo + ' ; ' + hi + '] soit ' + pc + ' % · dernière fréquence observée ' + last + ' · théorie : environ 95 %'; } },
      lg: { aria: 'Courbe de y = aˣ et droite y = b ; le point d’intersection donne la solution', a: 'base a', b: 'valeur b',
        out: function (a, b, x, chk, l10, ratio, dig) { return 'aˣ = b avec a = ' + a + ' et b = ' + b + ' · x = ln b / ln a = ' + x + ' · vérification aˣ = ' + chk + ' · log₁₀ b = ' + l10 + ' · log b / log a = ' + ratio + ' (même valeur) · ' + dig; },
        dig: function (n) { return 'b a ' + n + ' chiffre(s) avant la virgule'; }, dig0: 'b < 1' },
      rc: { aria: 'Escalier : suite uₙ₊₁ = f(uₙ) sur le graphe de f et la droite y = x', f: 'Fonction', k: 'paramètre k', u0: 'u₀', n: 'étapes n',
        fa: 'f(x) = √(x + k)', fb: 'f(x) = 2k/(1 + x)',
        out: function (terms, L, e, beh) { return 'termes : ' + terms + ' · limite prévue L = ' + L + ' · |uₙ − L| = ' + e + ' · ' + beh; },
        mono: 'la suite est monotone (toutes les marches vont du même côté)', alt: 'la suite oscille de part et d’autre de L (f est décroissante)' },
      pl: { aria: 'Plan ax + by + cz = d en perspective, vecteur normal, point M et son projeté orthogonal H', a: 'a', b: 'b', c: 'c', d: 'd', mx: 'x de M', my: 'y de M', mz: 'z de M', v: 'vue',
        bad: 'a = b = c = 0 : ce n’est plus un plan.',
        out: function (eq, n, val, dist, H) { return 'plan ' + eq + ' · vecteur normal n' + n + ' · ax + by + cz − d en M = ' + val + ' · distance de M au plan = |…| / ‖n‖ = ' + dist + ' · projeté H' + H; } },
      bz: { aria: 'Cercle des restes modulo m ; étoile des multiples de a modulo m', a: 'a', m: 'module m',
        out: function (a, m, g, x, y, inv, orb) { return 'pgcd(' + a + ', ' + m + ') = ' + g + ' · Bézout : ' + a + ' × (' + x + ') + ' + m + ' × (' + y + ') = ' + g + ' · ' + inv + ' · ' + orb; },
        inv: function (a, m, i) { return 'inverse de ' + a + ' modulo ' + m + ' : ' + i; }, noinv: function (a, m) { return a + ' n’est pas inversible modulo ' + m; },
        orb: function (k, m) { return 'les multiples de a atteignent ' + k + ' restes sur ' + m; } }
    },
    en: {
      de: { aria: 'Graph of f and its tangent at x₀', f: 'Function', x: 'x₀', a: 'a', b: 'b',
        out: function (nm, x, fx, ex, num, err) { return nm + ' · f(' + x + ') = ' + fx + ' · f′(' + x + ') by the formula = ' + ex + ' · numerical slope (h = 10⁻⁴) = ' + num + ' · difference ' + err; } },
      cv: { aria: 'Graph of f and its tangent; inflection points are marked by hollow circles', f: 'Function', x: 'x₀',
        cvx: 'f″(x₀) > 0: f is convex near x₀, the curve lies above its tangent', ccv: 'f″(x₀) < 0: f is concave near x₀, the curve lies below its tangent',
        zero: 'f″(x₀) ≈ 0: possible inflection point; if f″ changes sign, the tangent crosses the curve',
        out: function (nm, x, f2, msg, side) { return nm + ' · f″(' + x + ') = ' + f2 + ' · ' + msg + ' · local position: ' + side; },
        above: 'curve above the tangent', below: 'curve below the tangent', cross: 'the tangent crosses the curve' },
      eq: { aria: 'Slope field of y′ = ay + b and the solution curve; the equilibrium line is dashed', a: 'a', b: 'b', y0: 'y(0)',
        out: function (sol, eqv, y1, y2, beh) { return 'y′ = ay + b · solution: ' + sol + ' · equilibrium ' + eqv + ' · y(1) = ' + y1 + ' · y(2) = ' + y2 + ' · ' + beh; },
        cst: 'a = 0: y′ = b is constant, the solution is a straight line',
        att: 'a < 0: every solution approaches the equilibrium', rep: 'a > 0: solutions move away from the equilibrium',
        eqno: 'no equilibrium if b ≠ 0' },
      ai: { aria: 'Graphs of f(x) = x·eˣ (orange) and g(x) = eˣ (blue), area between them on [a, b]', a: 'bound a', b: 'bound b',
        bad: 'Take a < b.',
        out: function (a, b, num, ex, ipp, h) { return 'area between the curves on [' + a + ', ' + b + '] ≈ ' + num + ' (numerical) · exact value ' + ex + ' · ∫ x·eˣ dx over [a, b] = [(x − 1)eˣ] = ' + ipp + ' · the curves cross at x = 1' + h; } },
      va: { aria: 'Distribution of X on {0, 1, 2, 3}, mean and standard deviation; distribution of Y = aX + b below', w: 'weight of ', a: 'a', b: 'b',
        zero: 'All weights are zero: choose at least one non-zero weight.',
        out: function (p, e, v, s, ey, vy, sy) { return 'P = ' + p + ' · E(X) = ' + e + ' · V(X) = ' + v + ' · σ(X) = ' + s + ' · Y = aX + b: E(Y) = ' + ey + ' = aE(X) + b · V(Y) = ' + vy + ' = a²V(X) · σ(Y) = ' + sy; } },
      fl: { aria: 'Frequencies of 100 samples of size n; fluctuation interval band around p', p: 'proportion p', n: 'size n', one: 'Draw 1 sample', many: 'Draw 100 samples', reset: 'Clear',
        none: function (lo, hi) { return 'No sample yet · 95 % fluctuation interval: [' + lo + ', ' + hi + ']'; },
        out: function (k, ins, pc, lo, hi, last) { return k + ' samples · ' + ins + ' inside the interval [' + lo + ', ' + hi + '] i.e. ' + pc + ' % · last observed frequency ' + last + ' · theory: about 95 %'; } },
      lg: { aria: 'Graph of y = aˣ and the line y = b; their intersection gives the solution', a: 'base a', b: 'value b',
        out: function (a, b, x, chk, l10, ratio, dig) { return 'aˣ = b with a = ' + a + ' and b = ' + b + ' · x = ln b / ln a = ' + x + ' · check aˣ = ' + chk + ' · log₁₀ b = ' + l10 + ' · log b / log a = ' + ratio + ' (same value) · ' + dig; },
        dig: function (n) { return 'b has ' + n + ' digit(s) before the decimal point'; }, dig0: 'b < 1' },
      rc: { aria: 'Cobweb: sequence uₙ₊₁ = f(uₙ) on the graph of f and the line y = x', f: 'Function', k: 'parameter k', u0: 'u₀', n: 'steps n',
        fa: 'f(x) = √(x + k)', fb: 'f(x) = 2k/(1 + x)',
        out: function (terms, L, e, beh) { return 'terms: ' + terms + ' · predicted limit L = ' + L + ' · |uₙ − L| = ' + e + ' · ' + beh; },
        mono: 'the sequence is monotone (all steps go the same way)', alt: 'the sequence alternates around L (f is decreasing)' },
      pl: { aria: 'Plane ax + by + cz = d in perspective, normal vector, point M and its orthogonal projection H', a: 'a', b: 'b', c: 'c', d: 'd', mx: 'x of M', my: 'y of M', mz: 'z of M', v: 'view',
        bad: 'a = b = c = 0: this is not a plane.',
        out: function (eq, n, val, dist, H) { return 'plane ' + eq + ' · normal vector n' + n + ' · ax + by + cz − d at M = ' + val + ' · distance from M to the plane = |…| / ‖n‖ = ' + dist + ' · projection H' + H; } },
      bz: { aria: 'Circle of residues modulo m; star of the multiples of a modulo m', a: 'a', m: 'modulus m',
        out: function (a, m, g, x, y, inv, orb) { return 'gcd(' + a + ', ' + m + ') = ' + g + ' · Bézout: ' + a + ' × (' + x + ') + ' + m + ' × (' + y + ') = ' + g + ' · ' + inv + ' · ' + orb; },
        inv: function (a, m, i) { return 'inverse of ' + a + ' modulo ' + m + ': ' + i; }, noinv: function (a, m) { return a + ' has no inverse modulo ' + m; },
        orb: function (k, m) { return 'the multiples of a reach ' + k + ' residues out of ' + m; } }
    }
  });

  /* ---- 1. derivatives of sin, cos and composites ---- */
  labs['fre-derivee'] = function (root) {
    var st = { fn: 'sin(ax+b)', x0: 1, a: 2, b: 0.5 };
    var funcs = {
      'sin x': { f: function (x) { return Math.sin(x); }, d: function (x) { return Math.cos(x); } },
      'cos x': { f: function (x) { return Math.cos(x); }, d: function (x) { return -Math.sin(x); } },
      'sin(ax+b)': { f: function (x) { return Math.sin(st.a * x + st.b); }, d: function (x) { return st.a * Math.cos(st.a * x + st.b); } },
      'cos(ax+b)': { f: function (x) { return Math.cos(st.a * x + st.b); }, d: function (x) { return -st.a * Math.sin(st.a * x + st.b); } },
      '(ax+b)³': { f: function (x) { return Math.pow(st.a * x + st.b, 3); }, d: function (x) { return 3 * st.a * Math.pow(st.a * x + st.b, 2); } }
    };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'fre-de-fn' }, wrap, T.de.f);
    var sel = html('select', { id: 'fre-de-fn' }, wrap);
    Object.keys(funcs).forEach(function (k) { html('option', { value: k }, sel, 'f(x) = ' + k); });
    sel.value = st.fn;
    var svg = frame(root, 420, 280, T.de.aria), out = readout(root);
    var m = { ox: 210, oy: 140, sx: 30, sy: 30 };
    axes(svg, m, [-7, 7], [-4, 4], 420, 280);
    var curve = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var tl = line(svg, 0, 0, 0, 0, 'tangent'), p0 = svgEl('circle', { r: 5, 'class': 'pt' }, svg);
    function update() {
      var F = funcs[st.fn], x0 = st.x0, f0 = F.f(x0), d0 = F.d(x0), h = 1e-4;
      curve.setAttribute('d', plot(F.f, -7, 7, m, 400));
      var yl = f0 + d0 * (-7 - x0), yr = f0 + d0 * (7 - x0);
      tl.setAttribute('x1', m.ox - 7 * m.sx); tl.setAttribute('y1', clamp(m.oy - yl * m.sy, -3000, 3000));
      tl.setAttribute('x2', m.ox + 7 * m.sx); tl.setAttribute('y2', clamp(m.oy - yr * m.sy, -3000, 3000));
      p0.setAttribute('cx', m.ox + x0 * m.sx); p0.setAttribute('cy', clamp(m.oy - f0 * m.sy, -3000, 3000));
      var num = (F.f(x0 + h) - F.f(x0 - h)) / (2 * h);
      var nm = 'f(x) = ' + st.fn.replace(/a/g, sg(st.a, 1)).replace(/\+b/g, (st.b < 0 ? '−' + sg(-st.b, 1) : '+' + sg(st.b, 1)));
      out.textContent = T.de.out(nm, sg(x0, 1), sg(f0, 4), sg(d0, 4), sg(num, 4), sg(Math.abs(num - d0), 6));
    }
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    slider(ctl, T.de.x, -6, 6, 0.1, st.x0, function (v) { st.x0 = v; update(); });
    slider(ctl, T.de.a, -3, 3, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.de.b, -3, 3, 0.5, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---- 2. convexity and inflection points ---- */
  labs['fre-convexite'] = function (root) {
    var s23 = Math.sqrt(2 / 3);
    var funcs = {
      'x³ − 3x': { f: function (x) { return x * x * x - 3 * x; }, d: function (x) { return 3 * x * x - 3; }, d2: function (x) { return 6 * x; }, infl: [0], sy: 24, oy: 140 },
      'x⁴/4 − x²': { f: function (x) { return x * x * x * x / 4 - x * x; }, d: function (x) { return x * x * x - 2 * x; }, d2: function (x) { return 3 * x * x - 2; }, infl: [-s23, s23], sy: 30, oy: 190 },
      'sin x': { f: Math.sin, d: Math.cos, d2: function (x) { return -Math.sin(x); }, infl: [-Math.PI, 0, Math.PI], sy: 40, oy: 140 },
      'e^(−x²/2)': { f: function (x) { return Math.exp(-x * x / 2); }, d: function (x) { return -x * Math.exp(-x * x / 2); }, d2: function (x) { return (x * x - 1) * Math.exp(-x * x / 2); }, infl: [-1, 1], sy: 100, oy: 220 }
    };
    var st = { fn: 'x³ − 3x', x0: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'fre-cv-fn' }, wrap, T.cv.f);
    var sel = html('select', { id: 'fre-cv-fn' }, wrap);
    Object.keys(funcs).forEach(function (k) { html('option', { value: k }, sel, 'f(x) = ' + k); });
    var svg = frame(root, 420, 280, T.cv.aria), out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var F = funcs[st.fn], x0 = st.x0, m = { ox: 210, oy: F.oy, sx: 55, sy: F.sy }, f0 = F.f(x0), d0 = F.d(x0), i;
      g.textContent = '';
      axes(g, m, [-3, 3], [-6, 6], 420, 280);
      svgEl('path', { 'class': 'curve', fill: 'none', d: plot(F.f, -3.8, 3.8, m, 400) }, g);
      line(g, m.ox - 3.8 * m.sx, m.oy - (f0 + d0 * (-3.8 - x0)) * m.sy, m.ox + 3.8 * m.sx, m.oy - (f0 + d0 * (3.8 - x0)) * m.sy, 'tangent');
      F.infl.forEach(function (c) { svgEl('circle', { cx: m.ox + c * m.sx, cy: m.oy - F.f(c) * m.sy, r: 6, fill: 'none', stroke: 'var(--accent2)', 'stroke-width': 2.5 }, g); });
      svgEl('circle', { cx: m.ox + x0 * m.sx, cy: m.oy - f0 * m.sy, r: 5, 'class': 'pt' }, g);
      var f2 = F.d2(x0), lo = 1e9, hi = -1e9, dd;
      for (i = -20; i <= 20; i++) { var x = x0 + i * 0.025; dd = F.f(x) - (f0 + d0 * (x - x0)); lo = Math.min(lo, dd); hi = Math.max(hi, dd); }
      var side = lo >= -1e-9 ? T.cv.above : (hi <= 1e-9 ? T.cv.below : T.cv.cross);
      var msg = Math.abs(f2) < 0.01 ? T.cv.zero : (f2 > 0 ? T.cv.cvx : T.cv.ccv);
      out.textContent = T.cv.out('f(x) = ' + st.fn, sg(x0, 2), sg(f2, 3), msg, side);
    }
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    slider(ctl, T.cv.x, -3, 3, 0.05, st.x0, function (v) { st.x0 = v; update(); });
    update();
  };

  /* ---- 3. y' = ay + b ---- */
  labs['fre-equadiff'] = function (root) {
    var st = { a: -1, b: 2, y0: -3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 280, T.eq.aria), out = readout(root);
    var m = { ox: 40, oy: 140, sx: 85, sy: 24 };
    var g = svgEl('g', {}, svg);
    function update() {
      var a = st.a, b = st.b, y0 = st.y0, x, y;
      g.textContent = '';
      axes(g, m, [0, 4], [-5, 5], 420, 280);
      for (x = 0; x <= 4.01; x += 0.5) for (y = -5; y <= 5; y++) {
        var s = a * y + b, n = Math.sqrt(1 + (s * m.sy / m.sx) * (s * m.sy / m.sx)), dx = 9 / n, dy = 9 * (s * m.sy / m.sx) / n;
        var px = m.ox + x * m.sx, py = m.oy - y * m.sy;
        line(g, px - dx, py + dy, px + dx, py - dy, 'dash');
      }
      var f, sol, eqv, beh;
      if (Math.abs(a) < 1e-9) {
        f = function (t) { return y0 + b * t; };
        sol = 'y = ' + sg(y0, 2) + ' + ' + sg(b, 2) + 'x'; eqv = T.eq.eqno; beh = T.eq.cst;
      } else {
        var K = y0 + b / a, e0 = -b / a;
        f = function (t) { return K * Math.exp(a * t) + e0; };
        sol = 'y = ' + sg(K, 3) + ' e^(' + sg(a, 2) + 'x) ' + (e0 < 0 ? '− ' + sg(-e0, 3) : '+ ' + sg(e0, 3));
        eqv = 'y = ' + sg(e0, 3); beh = a < 0 ? T.eq.att : T.eq.rep;
        line(g, 0, m.oy - e0 * m.sy, 420, m.oy - e0 * m.sy, 'tangent');
      }
      svgEl('path', { 'class': 'curve', fill: 'none', d: plot(f, 0, 4, m, 200) }, g);
      svgEl('circle', { cx: m.ox, cy: m.oy - y0 * m.sy, r: 5, 'class': 'pt' }, g);
      out.textContent = T.eq.out(sol, eqv, sg(f(1), 3), sg(f(2), 3), beh);
    }
    slider(ctl, T.eq.a, -2, 2, 0.1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.eq.b, -3, 3, 0.5, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.eq.y0, -4, 4, 0.5, st.y0, function (v) { st.y0 = v; update(); });
    update();
  };

  /* ---- 4. area between two curves / integration by parts ---- */
  labs['fre-aire'] = function (root) {
    var st = { a: -1, b: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 280, T.ai.aria), out = readout(root);
    var m = { ox: 150, oy: 250, sx: 65, sy: 20 };
    function f(x) { return x * Math.exp(x); } function gg(x) { return Math.exp(x); }
    function H(x) { return (2 - x) * Math.exp(x); } function P(x) { return (x - 1) * Math.exp(x); }
    var g = svgEl('g', {}, svg);
    function update() {
      var a = st.a, b = st.b, i, n = 160, d1 = '', d2 = '';
      g.textContent = '';
      axes(g, m, [-2, 2], [-1, 11], 420, 280);
      if (a < b) {
        for (i = 0; i < n; i++) {
          var x1 = a + (b - a) * i / n, x2 = a + (b - a) * (i + 1) / n;
          var q = 'M' + (m.ox + x1 * m.sx) + ' ' + (m.oy - f(x1) * m.sy) + 'L' + (m.ox + x2 * m.sx) + ' ' + (m.oy - f(x2) * m.sy) +
            'L' + (m.ox + x2 * m.sx) + ' ' + (m.oy - gg(x2) * m.sy) + 'L' + (m.ox + x1 * m.sx) + ' ' + (m.oy - gg(x1) * m.sy) + 'Z';
          if (gg((x1 + x2) / 2) >= f((x1 + x2) / 2)) d1 += q; else d2 += q;
        }
        svgEl('path', { d: d1, 'class': 'sq1', 'fill-opacity': 0.5 }, g);
        svgEl('path', { d: d2, 'class': 'sq2', 'fill-opacity': 0.5 }, g);
      }
      svgEl('path', { 'class': 'curve', fill: 'none', d: plot(gg, -2.2, 2.2, m, 200) }, g);
      svgEl('path', { 'class': 'seg', fill: 'none', d: plot(f, -2.2, 2.2, m, 200) }, g);
      text(g, 395, 30, 'eˣ', 'end'); text(g, 395, 90, 'x·eˣ', 'end');
      if (!(a < b)) { out.textContent = T.ai.bad; return; }
      var num = simpson(function (x) { return Math.abs(gg(x) - f(x)); }, a, b, 2000), ex;
      if (a < 1 && b > 1) ex = Math.abs(H(1) - H(a)) + Math.abs(H(b) - H(1)); else ex = Math.abs(H(b) - H(a));
      out.textContent = T.ai.out(sg(a, 1), sg(b, 1), sg(num, 4), sg(ex, 4), sg(P(b) - P(a), 4), '');
    }
    slider(ctl, T.ai.a, -2, 2, 0.1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.ai.b, -2, 2, 0.1, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---- 5. random variable: mean and variance ---- */
  labs['fre-variable'] = function (root) {
    var st = { w: [1, 2, 4, 3], a: 2, b: -1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 290, T.va.aria), out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var w = st.w, S = w[0] + w[1] + w[2] + w[3], i;
      g.textContent = '';
      if (S === 0) { out.textContent = T.va.zero; return; }
      var p = w.map(function (v) { return v / S; }), e = 0, e2 = 0;
      for (i = 0; i < 4; i++) { e += i * p[i]; e2 += i * i * p[i]; }
      var v = e2 - e * e, s = Math.sqrt(Math.max(v, 0)), a = st.a, b = st.b;
      var ey = a * e + b, vy = a * a * v, sy = Math.abs(a) * s;
      /* top: X on [-0.5, 3.5] ; bottom: Y on its own range */
      function panel(vals, oy, ymean, ysd, lab) {
        var lo = Math.min.apply(null, vals) - 0.7, hi = Math.max.apply(null, vals) + 0.7, sx = 360 / (hi - lo);
        function X(x) { return 30 + (x - lo) * sx; }
        line(g, 20, oy, 400, oy, 'axis');
        svgEl('rect', { x: X(ymean - ysd), y: oy - 100, width: Math.max(2 * ysd * sx, 1), height: 100, fill: 'var(--ok)', 'fill-opacity': 0.15 }, g);
        for (var j = 0; j < 4; j++) {
          var h = 90 * p[j] / 0.6;
          svgEl('rect', { x: X(vals[j]) - 9, y: oy - h, width: 18, height: h, 'class': lab === 'X' ? 'sq1' : 'sq2' }, g).setAttribute('aria-hidden', 'true');
          text(g, X(vals[j]), oy + 15, sg(vals[j], 1), 'middle');
        }
        svgEl('path', { d: 'M' + X(ymean) + ' ' + (oy + 2) + 'l-6 12h12z', fill: 'var(--accent2)' }, g);
        text(g, 12, oy - 88, lab);
      }
      panel([0, 1, 2, 3], 120, e, s, 'X');
      panel([b, a + b, 2 * a + b, 3 * a + b], 260, ey, sy, 'Y');
      out.textContent = T.va.out('(' + p.map(function (q) { return sg(q, 2); }).join(' ; ') + ')', sg(e, 3), sg(v, 3), sg(s, 3), sg(ey, 3), sg(vy, 3), sg(sy, 3));
    }
    for (var i = 0; i < 4; i++) (function (i) {
      slider(ctl, T.va.w + 'X = ' + i, 0, 10, 1, st.w[i], function (v) { st.w[i] = v; update(); });
    })(i);
    slider(ctl, T.va.a, -2, 3, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.va.b, -3, 3, 0.5, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---- 6. sampling and fluctuation interval ---- */
  labs['fre-fluctuation'] = function (root) {
    var st = { p: 0.4, n: 100 }, freqs = [], count = 0, inside = 0;
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 280, T.fl.aria), out = readout(root);
    var g = svgEl('g', {}, svg);
    function band() { var s = 1.96 * Math.sqrt(st.p * (1 - st.p) / st.n); return [Math.max(0, st.p - s), Math.min(1, st.p + s)]; }
    function clear() { freqs = []; count = 0; inside = 0; }
    function draw(k) {
      var b = band(), i, j, c;
      for (i = 0; i < k; i++) {
        c = 0; for (j = 0; j < st.n; j++) if (Math.random() < st.p) c++;
        var f = c / st.n; freqs.push(f); if (freqs.length > 100) freqs.shift();
        count++; if (f >= b[0] - 1e-12 && f <= b[1] + 1e-12) inside++;
      }
      update();
    }
    function update() {
      var b = band(), s = Math.sqrt(st.p * (1 - st.p) / st.n), lo = Math.max(0, st.p - 5 * s), hi = Math.min(1, st.p + 5 * s);
      if (hi - lo < 0.05) { lo = Math.max(0, st.p - 0.05); hi = Math.min(1, st.p + 0.05); }
      function Y(f) { return 260 - (f - lo) / (hi - lo) * 240; }
      g.textContent = '';
      line(g, 30, 260, 410, 260, 'axis'); line(g, 30, 20, 30, 260, 'axis');
      svgEl('rect', { x: 30, y: Y(b[1]), width: 380, height: Math.max(Y(b[0]) - Y(b[1]), 1), fill: 'var(--ok)', 'fill-opacity': 0.2 }, g);
      line(g, 30, Y(st.p), 410, Y(st.p), 'dash');
      text(g, 34, 14, 'f'); text(g, 400, 276, '№', 'end');
      freqs.forEach(function (f, i) {
        var out_ = f < b[0] - 1e-12 || f > b[1] + 1e-12;
        svgEl('circle', { cx: 36 + i * 3.7, cy: Y(f), r: 2.6, fill: out_ ? 'var(--accent2)' : 'var(--accent)' }, g);
      });
      if (!count) out.textContent = T.fl.none(sg(b[0], 3), sg(b[1], 3));
      else out.textContent = T.fl.out(count, inside, sg(100 * inside / count, 1), sg(b[0], 3), sg(b[1], 3), sg(freqs[freqs.length - 1], 3));
    }
    slider(ctl, T.fl.p, 0.1, 0.9, 0.05, st.p, function (v) { st.p = v; clear(); update(); });
    slider(ctl, T.fl.n, 10, 2000, 10, st.n, function (v) { st.n = v; clear(); update(); });
    button(ctl, T.fl.one, function () { draw(1); });
    button(ctl, T.fl.many, function () { draw(100); });
    button(ctl, T.fl.reset, function () { clear(); update(); });
    update();
  };

  /* ---- 7. logarithm and exponential equations ---- */
  labs['fre-logexp'] = function (root) {
    var st = { a: 2, b: 10 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 280, T.lg.aria), out = readout(root);
    var m = { ox: 90, oy: 250, sx: 40, sy: 11 };
    var g = svgEl('g', {}, svg);
    function update() {
      var a = st.a, b = st.b, x = Math.log(b) / Math.log(a);
      g.textContent = '';
      axes(g, m, [-2, 8], [0, 22], 420, 280);
      svgEl('path', { 'class': 'curve', fill: 'none', d: plot(function (t) { return Math.pow(a, t); }, -2.2, 8, m, 300) }, g);
      line(g, 0, m.oy - b * m.sy, 420, m.oy - b * m.sy, 'tangent');
      line(g, m.ox + x * m.sx, m.oy - b * m.sy, m.ox + x * m.sx, m.oy, 'dash');
      svgEl('circle', { cx: m.ox + x * m.sx, cy: m.oy - b * m.sy, r: 5, 'class': 'pt' }, g);
      var dig = b >= 1 ? T.lg.dig(Math.floor(Math.log(b) / Math.LN10 + 1e-12) + 1) : T.lg.dig0;
      var l10 = Math.log(b) / Math.LN10, ratio = l10 / (Math.log(a) / Math.LN10);
      out.textContent = T.lg.out(sg(a, 1), sg(b, 1), sg(x, 4), sg(Math.pow(a, x), 3), sg(l10, 4), sg(ratio, 4), dig);
    }
    slider(ctl, T.lg.a, 1.2, 6, 0.1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.lg.b, 0.5, 20, 0.5, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---- 8. recurrence sequences: cobweb ---- */
  labs['fre-recurrence'] = function (root) {
    var st = { fn: 'a', k: 2, u0: 0.5, n: 6 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'fre-rc-fn' }, wrap, T.rc.f);
    var sel = html('select', { id: 'fre-rc-fn' }, wrap);
    html('option', { value: 'a' }, sel, T.rc.fa); html('option', { value: 'b' }, sel, T.rc.fb);
    var svg = frame(root, 420, 300, T.rc.aria), out = readout(root);
    var m = { ox: 40, oy: 270, sx: 60, sy: 60 };
    var g = svgEl('g', {}, svg);
    function update() {
      var k = st.k, f, Lm;
      if (st.fn === 'a') { f = function (x) { return Math.sqrt(x + k); }; Lm = (1 + Math.sqrt(1 + 4 * k)) / 2; }
      else { k = Math.min(k, 2); f = function (x) { return 2 * k / (1 + x); }; Lm = (-1 + Math.sqrt(1 + 8 * k)) / 2; }
      g.textContent = '';
      axes(g, m, [0, 5], [0, 4], 420, 300);
      line(g, m.ox, m.oy, m.ox + 4 * m.sx, m.oy - 4 * m.sy, 'dash');
      svgEl('path', { 'class': 'curve', fill: 'none', d: plot(f, 0, 6, m, 200) }, g);
      var u = st.u0, path = 'M' + m.ox + u * m.sx + ' ' + m.oy, i, terms = [sg(u, 3)], v;
      path = 'M' + (m.ox + u * m.sx) + ' ' + m.oy;
      for (i = 0; i < st.n; i++) {
        v = f(u);
        path += 'L' + (m.ox + u * m.sx) + ' ' + (m.oy - v * m.sy) + 'L' + (m.ox + v * m.sx) + ' ' + (m.oy - v * m.sy);
        u = v; if (i < 7) terms.push(sg(u, 3));
      }
      svgEl('path', { d: path, fill: 'none', stroke: 'var(--accent2)', 'stroke-width': 1.6 }, g);
      svgEl('circle', { cx: m.ox + Lm * m.sx, cy: m.oy - Lm * m.sy, r: 5, 'class': 'pt2' }, g);
      out.textContent = T.rc.out(terms.join(' ; ') + (st.n > 7 ? ' …' : ''), sg(Lm, 4), sg(Math.abs(u - Lm), 6), st.fn === 'a' ? T.rc.mono : T.rc.alt);
    }
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    slider(ctl, T.rc.k, 0.1, 2, 0.1, st.k, function (v) { st.k = v; update(); });
    slider(ctl, T.rc.u0, 0, 4, 0.1, st.u0, function (v) { st.u0 = v; update(); });
    slider(ctl, T.rc.n, 0, 15, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---- 9. planes and vectors in space ---- */
  labs['fre-plan'] = function (root) {
    var st = { a: 1, b: 2, c: 2, d: 3, mx: 2, my: 2, mz: 2, v: 30 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 300, T.pl.aria), out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var n = [st.a, st.b, st.c], nn = n[0] * n[0] + n[1] * n[1] + n[2] * n[2], th = st.v * Math.PI / 180, ph = 0.42;
      g.textContent = '';
      function P(p) {
        var u = p[0] * Math.cos(th) - p[1] * Math.sin(th), dep = p[0] * Math.sin(th) + p[1] * Math.cos(th);
        return [210 + 27 * u, 150 - 27 * (p[2] * Math.cos(ph) + dep * Math.sin(ph) * 0.6)];
      }
      function seg(p, q, cls) { var a = P(p), b = P(q); return line(g, a[0], a[1], b[0], b[1], cls); }
      seg([-5, 0, 0], [5, 0, 0], 'axis'); seg([0, -5, 0], [0, 5, 0], 'axis'); seg([0, 0, -4], [0, 0, 4], 'axis');
      var lx = P([5.3, 0, 0]), ly = P([0, 5.3, 0]), lz = P([0, 0, 4.3]);
      text(g, lx[0], lx[1], 'x'); text(g, ly[0], ly[1], 'y'); text(g, lz[0], lz[1], 'z');
      if (nn === 0) { out.textContent = T.pl.bad; return; }
      var nl = Math.sqrt(nn), nh = n.map(function (q) { return q / nl; });
      var h0 = nh.map(function (q) { return q * st.d / nl; });
      var ax = Math.abs(n[0]) <= Math.abs(n[1]) && Math.abs(n[0]) <= Math.abs(n[2]) ? [1, 0, 0] : (Math.abs(n[1]) <= Math.abs(n[2]) ? [0, 1, 0] : [0, 0, 1]);
      function cross(p, q) { return [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; }
      var u = cross(nh, ax), ul = Math.hypot(u[0], u[1], u[2]); u = u.map(function (q) { return q / ul; });
      var v = cross(nh, u), s = 3.5, pts = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(function (c) {
        return P([h0[0] + s * (c[0] * u[0] + c[1] * v[0]), h0[1] + s * (c[0] * u[1] + c[1] * v[1]), h0[2] + s * (c[0] * u[2] + c[1] * v[2])]);
      });
      svgEl('polygon', { points: pts.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '), 'class': 'sq1', 'fill-opacity': 0.3 }, g);
      var M = [st.mx, st.my, st.mz], val = n[0] * M[0] + n[1] * M[1] + n[2] * M[2] - st.d;
      var H = M.map(function (q, i) { return q - val / nn * n[i]; });
      seg(h0, [h0[0] + 1.6 * nh[0], h0[1] + 1.6 * nh[1], h0[2] + 1.6 * nh[2]], 'seg');
      seg(M, H, 'tangent');
      var pm = P(M), ph2 = P(H);
      svgEl('circle', { cx: pm[0], cy: pm[1], r: 5, 'class': 'pt' }, g); text(g, pm[0] + 7, pm[1] - 6, 'M');
      svgEl('circle', { cx: ph2[0], cy: ph2[1], r: 4, 'class': 'pt2' }, g); text(g, ph2[0] + 7, ph2[1] + 14, 'H');
      var eq = (st.a + 'x + ' + st.b + 'y + ' + st.c + 'z = ' + st.d).replace(/\+ -/g, '− ').replace(/-/g, '−');
      out.textContent = T.pl.out(eq, '(' + n.join(' ; ') + ')', sg(val, 2), sg(Math.abs(val) / nl, 4), '(' + H.map(function (q) { return sg(q, 3); }).join(' ; ') + ')');
    }
    slider(ctl, T.pl.a, -3, 3, 1, st.a, function (q) { st.a = q; update(); });
    slider(ctl, T.pl.b, -3, 3, 1, st.b, function (q) { st.b = q; update(); });
    slider(ctl, T.pl.c, -3, 3, 1, st.c, function (q) { st.c = q; update(); });
    slider(ctl, T.pl.d, -6, 6, 1, st.d, function (q) { st.d = q; update(); });
    slider(ctl, T.pl.mx, -4, 4, 0.5, st.mx, function (q) { st.mx = q; update(); });
    slider(ctl, T.pl.my, -4, 4, 0.5, st.my, function (q) { st.my = q; update(); });
    slider(ctl, T.pl.mz, -4, 4, 0.5, st.mz, function (q) { st.mz = q; update(); });
    slider(ctl, T.pl.v, -80, 80, 5, st.v, function (q) { st.v = q; update(); });
    update();
  };

  /* ---- 10. congruences and Bézout ---- */
  labs['fre-bezout'] = function (root) {
    var st = { a: 7, m: 12 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 300, T.bz.aria), out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var a = st.a, m = st.m, e = gcdExt(a, m), gd = e[0], i;
      g.textContent = '';
      var R = 115, cx = 210, cy = 150;
      function P(k) { var t = 2 * Math.PI * k / m - Math.PI / 2; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; }
      svgEl('circle', { cx: cx, cy: cy, r: R, fill: 'none', stroke: 'var(--mute)', 'stroke-dasharray': '3 4' }, g);
      var size = m / gd, pts = [], k;
      for (i = 0; i < size; i++) { k = (i * a) % m; pts.push(P(k)); }
      var d = 'M' + pts.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + 'Z';
      svgEl('path', { d: d, fill: 'none', stroke: 'var(--accent2)', 'stroke-width': 1.5 }, g);
      for (k = 0; k < m; k++) {
        var q = P(k), hit = k % gd === 0;
        svgEl('circle', { cx: q[0], cy: q[1], r: hit ? 5 : 3, 'class': hit ? 'pt' : 'pt2' }, g);
        var tq = P(k); text(g, cx + (tq[0] - cx) * 1.14, cy + (tq[1] - cy) * 1.14 + 4, String(k), 'middle').setAttribute('font-size', 10);
      }
      text(g, cx, cy + 4, 'mod ' + m, 'middle');
      var inv = gd === 1 ? T.bz.inv(a, m, mod(e[1], m)) : T.bz.noinv(a, m);
      out.textContent = T.bz.out(a, m, gd, sg(e[1], 0), sg(e[2], 0), inv, T.bz.orb(size, m));
    }
    slider(ctl, T.bz.a, 1, 60, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.bz.m, 2, 36, 1, st.m, function (v) { st.m = v; update(); });
    update();
  };
})();
