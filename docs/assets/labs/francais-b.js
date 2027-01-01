/* Figures for the French collège lessons (francais-b). Vanilla JS, no network, no storage. */
(function () {
  'use strict';
  var L = window.IsaLabs; if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
    readout = L.readout, drag = L.drag, line = L.line, clamp = L.clamp, fmt = L.fmt;
  var labs = L.labs;
  var EN = L.lang === 'en';
  var T = L.t({
    fr: {
      fr: { aria: 'Fraction représentée par une barre découpée en parts égales', n: 'numérateur n', d: 'dénominateur d',
        out: function (n, d, v, p, red, kind) { return n + '/' + d + ' = ' + v + ' · soit ' + p + ' % · fraction irréductible : ' + red + ' · ' + kind; },
        term: 'écriture décimale limitée', per: 'écriture décimale illimitée périodique', int: 'c’est un nombre entier' },
      re: { aria: 'Droite graduée de −20 à 20 et flèches', a: 'nombre a', b: 'nombre b', op: 'Opération : ', add: 'addition', sub: 'soustraction',
        addo: function (a, b, r) { return a + ' + ' + b + ' = ' + r; },
        subo: function (a, b, nb, r) { return a + ' − ' + b + ' = ' + a + ' + ' + nb + ' = ' + r; },
        pre: ' · flèche orange : de 0 à a · flèche bleue : on repart de a et on se déplace de b (ou de −b)' },
      dv: { aria: 'Rectangle de côtés a + b et c + d découpé en quatre rectangles',
        out: function (a, b, c, d, t, p1, p2, p3, p4, s) { return '(' + a + ' + ' + b + ')(' + c + ' + ' + d + ') = ' + t + ' · ac + ad + bc + bd = ' + p1 + ' + ' + p2 + ' + ' + p3 + ' + ' + p4 + ' = ' + s; } },
      id: { aria: 'Grand carré de côté a + b découpé en a², deux rectangles ab et b²',
        out: function (a, b, s1, s2, d) { return '(a + b)² = ' + s1 + ' · (a − b)² = ' + s2 + ' · a² − b² = (a + b)(a − b) = ' + d; } },
      pu: { aria: 'Facteurs répétés : m facteurs orange puis n facteurs bleus', base: 'base a', m: 'exposant m', n: 'exposant n',
        out: function (a, m, n, vm, vn, pr, qu, pw) { return 'a = ' + a + ' · ' + a + '^' + m + ' = ' + vm + ' · ' + a + '^' + n + ' = ' + vn + ' · produit : ' + a + '^' + (m + n) + ' = ' + pr + ' · quotient : ' + qu + ' · (' + a + '^' + m + ')^' + n + ' = ' + a + '^' + (m * n) + ' = ' + pw; } },
      ra: { aria: 'Carré d’aire A et ses carrés voisins d’aire entière', a: 'aire A',
        out: function (A, r, k, form, kind) { return 'A = ' + A + ' · côté √' + A + ' ≈ ' + r + ' · entre ' + k + ' et ' + (k + 1) + ' · ' + form + ' · ' + kind; },
        perf: 'racine entière', irr: 'nombre irrationnel (son écriture décimale ne finit jamais et ne se répète pas)' },
      sy: { aria: 'Repère avec deux points A et B, leur médiatrice et un point M', hint: 'Déplacez A, B ou M : souris, doigt, ou flèches du clavier (pas de 1).',
        a: 'point A', b: 'point B', m: 'point M', same: 'A et B sont confondus : pas de médiatrice.',
        out: function (A, B, M, ma, mb, on) { return 'A' + A + ' · B' + B + ' · M' + M + ' · MA = ' + ma + ' · MB = ' + mb + ' · ' + (on ? 'MA = MB : M est sur la médiatrice de [AB]' : 'MA ≠ MB : M n’est pas sur la médiatrice'); } },
      tr: { aria: 'Triangle de côtés a, b, c et une famille de droites remarquables', a: 'côté a = BC', b: 'côté b = CA', c: 'côté c = AB', sel: 'Droites : ',
        med: 'médianes (point G)', mdt: 'médiatrices (point O)', alt: 'hauteurs (point H)', bis: 'bissectrices (point I)',
        none: function (a, b, c, p) { return 'a = ' + a + ', b = ' + b + ', c = ' + c + ' : le plus grand côté est ≥ la somme des deux autres → ce triangle n’existe pas.'; },
        flat: 'égalité : les trois points sont alignés, le triangle est aplati.',
        out: function (a, b, c, p, k) { return 'a = ' + a + ', b = ' + b + ', c = ' + c + ' · a < b + c, b < a + c, c < a + b : vrai · périmètre = ' + p + ' · ' + k; },
        acute: 'triangle acutangle', right: 'triangle rectangle', obtuse: 'triangle obtusangle',
        G: function (d) { return 'G est situé aux 2/3 de chaque médiane à partir du sommet (AG = ' + d + ')'; },
        O: function (r) { return 'O est équidistant des sommets : OA = OB = OC = ' + r + ' (cercle circonscrit)'; },
        H: function (i) { return i; }, Hin: 'H est à l’intérieur du triangle', Hout: 'H est à l’extérieur du triangle', Hon: 'H est le sommet de l’angle droit',
        I: function (r) { return 'I est équidistant des trois côtés : distance = ' + r + ' (cercle inscrit)'; } },
      ai: { aria: 'Figure plane dont on calcule l’aire et le périmètre', sel: 'Figure : ', rect: 'rectangle', tri: 'triangle', par: 'parallélogramme', tra: 'trapèze', dis: 'disque',
        b: 'base', h: 'hauteur', w: 'largeur', l: 'longueur', c: 'décalage du sommet', bb: 'grande base', sb: 'petite base', r: 'rayon r', sd: 'décalage du sommet',
        out: function (nm, f, A, P) { return nm + ' · aire : ' + f + ' = ' + A + ' · ' + P; } },
      vo: { aria: 'Volumes d’un cylindre, d’un cône et d’une sphère en barres', r: 'rayon r', h: 'hauteur h', cyl: 'cylindre', con: 'cône', sph: 'sphère',
        out: function (v1, v2, v3, q, s) { return 'cylindre πr²h = ' + v1 + ' · cône πr²h/3 = ' + v2 + ' (cône ÷ cylindre = ' + q + ') · sphère 4πr³/3 = ' + v3 + ' · sphère ÷ cylindre = ' + s; } },
      sy2: { aria: 'Deux droites d’équations a x + b y = c et leur point d’intersection', a1: 'a₁', b1: 'b₁', c1: 'c₁', a2: 'a₂', b2: 'b₂', c2: 'c₂',
        one: function (e1, e2, x, y) { return '(S) ' + e1 + ' et ' + e2 + ' · solution unique : x = ' + x + ' et y = ' + y; },
        par: function (e1, e2) { return '(S) ' + e1 + ' et ' + e2 + ' · droites parallèles : aucune solution'; },
        conf: function (e1, e2) { return '(S) ' + e1 + ' et ' + e2 + ' · droites confondues : une infinité de solutions'; },
        deg: 'une des équations est 0x + 0y = c : ce n’est pas une droite.' },
      pg: { aria: 'Rectangle a × b pavé par des carrés de côté égal au PGCD', a: 'nombre a', b: 'nombre b',
        out: function (a, b, steps, g, m, ra, rb, n) { return 'algorithme d’Euclide : ' + steps + ' · PGCD(' + a + ', ' + b + ') = ' + g + ' · PPCM = ' + m + ' · ' + a + '/' + b + ' = ' + ra + '/' + rb + ' · ' + n + ' carrés de côté ' + g; } }
    },
    en: {
      fr: { aria: 'Fraction shown as a bar cut into equal parts', n: 'numerator n', d: 'denominator d',
        out: function (n, d, v, p, red, kind) { return n + '/' + d + ' = ' + v + ' · that is ' + p + ' % · lowest terms: ' + red + ' · ' + kind; },
        term: 'terminating decimal', per: 'non-terminating repeating decimal', int: 'a whole number' },
      re: { aria: 'Number line from −20 to 20 with arrows', a: 'number a', b: 'number b', op: 'Operation: ', add: 'addition', sub: 'subtraction',
        addo: function (a, b, r) { return a + ' + ' + b + ' = ' + r; },
        subo: function (a, b, nb, r) { return a + ' − ' + b + ' = ' + a + ' + ' + nb + ' = ' + r; },
        pre: ' · orange arrow: from 0 to a · blue arrow: start from a and move by b (or by −b)' },
      dv: { aria: 'Rectangle with sides a + b and c + d cut into four rectangles',
        out: function (a, b, c, d, t, p1, p2, p3, p4, s) { return '(' + a + ' + ' + b + ')(' + c + ' + ' + d + ') = ' + t + ' · ac + ad + bc + bd = ' + p1 + ' + ' + p2 + ' + ' + p3 + ' + ' + p4 + ' = ' + s; } },
      id: { aria: 'Big square of side a + b cut into a², two rectangles ab and b²',
        out: function (a, b, s1, s2, d) { return '(a + b)² = ' + s1 + ' · (a − b)² = ' + s2 + ' · a² − b² = (a + b)(a − b) = ' + d; } },
      pu: { aria: 'Repeated factors: m orange factors then n blue factors', base: 'base a', m: 'exponent m', n: 'exponent n',
        out: function (a, m, n, vm, vn, pr, qu, pw) { return 'a = ' + a + ' · ' + a + '^' + m + ' = ' + vm + ' · ' + a + '^' + n + ' = ' + vn + ' · product: ' + a + '^' + (m + n) + ' = ' + pr + ' · quotient: ' + qu + ' · (' + a + '^' + m + ')^' + n + ' = ' + a + '^' + (m * n) + ' = ' + pw; } },
      ra: { aria: 'Square of area A and neighbouring squares with whole-number area', a: 'area A',
        out: function (A, r, k, form, kind) { return 'A = ' + A + ' · side √' + A + ' ≈ ' + r + ' · between ' + k + ' and ' + (k + 1) + ' · ' + form + ' · ' + kind; },
        perf: 'a whole number', irr: 'an irrational number (its decimal expansion never ends and never repeats)' },
      sy: { aria: 'Grid with two points A and B, their perpendicular bisector and a point M', hint: 'Move A, B or M: mouse, finger or keyboard arrows (steps of 1).',
        a: 'point A', b: 'point B', m: 'point M', same: 'A and B coincide: no perpendicular bisector.',
        out: function (A, B, M, ma, mb, on) { return 'A' + A + ' · B' + B + ' · M' + M + ' · MA = ' + ma + ' · MB = ' + mb + ' · ' + (on ? 'MA = MB: M is on the perpendicular bisector of [AB]' : 'MA ≠ MB: M is not on the perpendicular bisector'); } },
      tr: { aria: 'Triangle with sides a, b, c and a family of special lines', a: 'side a = BC', b: 'side b = CA', c: 'side c = AB', sel: 'Lines: ',
        med: 'medians (point G)', mdt: 'perpendicular bisectors (point O)', alt: 'altitudes (point H)', bis: 'angle bisectors (point I)',
        none: function (a, b, c, p) { return 'a = ' + a + ', b = ' + b + ', c = ' + c + ': the longest side is ≥ the sum of the other two → this triangle does not exist.'; },
        flat: 'equality: the three points are collinear, the triangle is flat.',
        out: function (a, b, c, p, k) { return 'a = ' + a + ', b = ' + b + ', c = ' + c + ' · a < b + c, b < a + c, c < a + b: true · perimeter = ' + p + ' · ' + k; },
        acute: 'acute triangle', right: 'right triangle', obtuse: 'obtuse triangle',
        G: function (d) { return 'G lies 2/3 of the way along each median from the vertex (AG = ' + d + ')'; },
        O: function (r) { return 'O is equidistant from the vertices: OA = OB = OC = ' + r + ' (circumcircle)'; },
        H: function (i) { return i; }, Hin: 'H is inside the triangle', Hout: 'H is outside the triangle', Hon: 'H is the right-angle vertex',
        I: function (r) { return 'I is equidistant from the three sides: distance = ' + r + ' (incircle)'; } },
      ai: { aria: 'Plane shape whose area and perimeter are computed', sel: 'Shape: ', rect: 'rectangle', tri: 'triangle', par: 'parallelogram', tra: 'trapezium', dis: 'disc',
        b: 'base', h: 'height', w: 'width', l: 'length', c: 'apex offset', bb: 'long base', sb: 'short base', r: 'radius r', sd: 'apex offset',
        out: function (nm, f, A, P) { return nm + ' · area: ' + f + ' = ' + A + ' · ' + P; } },
      vo: { aria: 'Volumes of a cylinder, a cone and a sphere as bars', r: 'radius r', h: 'height h', cyl: 'cylinder', con: 'cone', sph: 'sphere',
        out: function (v1, v2, v3, q, s) { return 'cylinder πr²h = ' + v1 + ' · cone πr²h/3 = ' + v2 + ' (cone ÷ cylinder = ' + q + ') · sphere 4πr³/3 = ' + v3 + ' · sphere ÷ cylinder = ' + s; } },
      sy2: { aria: 'Two lines a x + b y = c and their intersection point', a1: 'a₁', b1: 'b₁', c1: 'c₁', a2: 'a₂', b2: 'b₂', c2: 'c₂',
        one: function (e1, e2, x, y) { return '(S) ' + e1 + ' and ' + e2 + ' · unique solution: x = ' + x + ' and y = ' + y; },
        par: function (e1, e2) { return '(S) ' + e1 + ' and ' + e2 + ' · parallel lines: no solution'; },
        conf: function (e1, e2) { return '(S) ' + e1 + ' and ' + e2 + ' · same line: infinitely many solutions'; },
        deg: 'one equation is 0x + 0y = c: it is not a line.' },
      pg: { aria: 'Rectangle a × b tiled with squares whose side is the GCD', a: 'number a', b: 'number b',
        out: function (a, b, steps, g, m, ra, rb, n) { return 'Euclid’s algorithm: ' + steps + ' · GCD(' + a + ', ' + b + ') = ' + g + ' · LCM = ' + m + ' · ' + a + '/' + b + ' = ' + ra + '/' + rb + ' · ' + n + ' squares of side ' + g; } }
    }
  });

  function sg(x, d) { return fmt(x, d).replace('-', '−'); }
  function text(svg, x, y, s, anchor, cls) {
    var t = svgEl('text', { x: x, y: y, 'class': cls || 'lbl', 'text-anchor': anchor || 'start' }, svg);
    t.textContent = s; return t;
  }
  function clear(g) { while (g.firstChild) g.removeChild(g.firstChild); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function big(x) { return x < 1e12 ? String(x) : x.toExponential(3).replace('.', EN ? '.' : ',').replace('e+', ' × 10^'); }
  function pick(ctl, label, opts, cb) {
    var w = html('div', { 'class': 'ctl' }, ctl), id = 'frbsel' + Math.random().toString(36).slice(2, 7);
    html('label', { 'for': id }, w, label);
    var s = html('select', { id: id }, w);
    opts.forEach(function (o) { html('option', { value: o.v }, s, o.l); });
    s.addEventListener('change', function () { cb(s.value); });
    return s;
  }
  function poly(svg, pts, cls) {
    return svgEl('polygon', { points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), 'class': cls }, svg);
  }

  /* ---- 1. fractions et décimaux ---- */
  labs['frb-fraction'] = function (root) {
    var st = { n: 3, d: 4 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 260, T.fr.aria);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      clear(g);
      var n = st.n, d = st.d, rows = Math.max(1, Math.ceil(n / d)), rh = Math.min(30, 240 / rows), w = 360 / d;
      for (var r = 0; r < rows; r++) for (var i = 0; i < d; i++) {
        svgEl('rect', { x: 20 + i * w, y: 10 + r * (rh + 2), width: w, height: rh, 'class': r * d + i < n ? 'sq2' : 'sq1', 'fill-opacity': r * d + i < n ? .7 : .12 }, g);
      }
      var gg = gcd(n, d), rn = n / (gg || 1), rd = d / (gg || 1);
      if (n === 0) { rn = 0; rd = 1; }
      var x = n / d, kind;
      var q = rd; while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5;
      kind = rd === 1 ? T.fr.int : (q === 1 ? T.fr.term : T.fr.per);
      out.textContent = T.fr.out(n, d, fmt(x, 4), fmt(x * 100, 2), rd === 1 ? String(rn) : rn + '/' + rd, kind);
    }
    slider(ctl, T.fr.n, 0, 12, 1, st.n, function (v) { st.n = v; update(); });
    slider(ctl, T.fr.d, 1, 12, 1, st.d, function (v) { st.d = v; update(); });
    update();
  };

  /* ---- 2. nombres relatifs ---- */
  labs['frb-relatifs'] = function (root) {
    var st = { a: 4, b: -7, sub: false };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 440, 150, T.re.aria);
    var out = readout(root);
    function X(v) { return 220 + v * 10; }
    line(svg, 10, 90, 430, 90, 'axis');
    for (var v = -20; v <= 20; v += 5) {
      line(svg, X(v), 84, X(v), 96, 'axis');
      text(svg, X(v), 114, String(v).replace('-', '−'), 'middle');
    }
    var g = svgEl('g', {}, svg);
    function arrow(x1, x2, y, cls) {
      if (x1 === x2) return;
      line(g, x1, y, x2, y, cls).setAttribute('stroke-width', 4);
      var s = x2 > x1 ? -1 : 1;
      svgEl('polygon', { points: x2 + ',' + y + ' ' + (x2 + s * 9) + ',' + (y - 6) + ' ' + (x2 + s * 9) + ',' + (y + 6), 'class': 'pt' }, g);
    }
    var btn = button(ctl, T.re.op + T.re.add, function () { st.sub = !st.sub; update(); });
    function update() {
      clear(g);
      btn.textContent = T.re.op + (st.sub ? T.re.sub : T.re.add);
      var a = st.a, b = st.sub ? -st.b : st.b, r = a + b;
      arrow(X(0), X(a), 60, 'seg');
      arrow(X(a), X(r), 40, 'curve');
      svgEl('circle', { cx: X(r), cy: 90, r: 6, 'class': 'pt2' }, g);
      text(g, X(r), 28, sg(r), 'middle');
      var s = st.sub ? T.re.subo(sg(a), st.b < 0 ? '(' + sg(st.b) + ')' : sg(st.b), b < 0 ? '(' + sg(b) + ')' : sg(b), sg(r))
        : T.re.addo(sg(a), st.b < 0 ? '(' + sg(st.b) + ')' : sg(st.b), sg(r));
      out.textContent = s + T.re.pre;
    }
    slider(ctl, T.re.a, -10, 10, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.re.b, -10, 10, 1, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---- 3. développer / factoriser ---- */
  labs['frb-developper'] = function (root) {
    var st = { a: 5, b: 3, c: 4, d: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 320, T.dv.aria);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      clear(g);
      var a = st.a, b = st.b, c = st.c, d = st.d, u = 16, x0 = 20, y0 = 20;
      var cls = ['sq1', 'sq2', 'sq3', 'sq1'];
      var R = [[0, 0, a, c, 'ac'], [a, 0, b, c, 'bc'], [0, c, a, d, 'ad'], [a, c, b, d, 'bd']];
      R.forEach(function (r, i) {
        svgEl('rect', { x: x0 + r[0] * u, y: y0 + r[1] * u, width: r[2] * u, height: r[3] * u, 'class': cls[i], 'fill-opacity': i === 3 ? .3 : .55 }, g);
        text(g, x0 + (r[0] + r[2] / 2) * u, y0 + (r[1] + r[3] / 2) * u + 5, r[4], 'middle');
      });
      var p1 = a * c, p2 = b * c, p3 = a * d, p4 = b * d;
      out.textContent = T.dv.out(a, b, c, d, (a + b) * (c + d), p1, p3, p2, p4, p1 + p3 + p2 + p4);
      text(g, x0 + (a + b) * u + 6, y0 + 12, 'a + b = ' + (a + b) + ' (a = ' + a + ', b = ' + b + ')');
      text(g, x0 + (a + b) * u + 6, y0 + 32, 'c + d = ' + (c + d) + ' (c = ' + c + ', d = ' + d + ')');
    }
    slider(ctl, 'a', 1, 9, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', 1, 9, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'c', 1, 9, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, 'd', 1, 9, 1, st.d, function (v) { st.d = v; update(); });
    update();
  };

  /* ---- 4. identités remarquables ---- */
  labs['frb-identites'] = function (root) {
    var st = { a: 6, b: 3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 330, T.id.aria);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      clear(g);
      var a = st.a, b = st.b, u = 15, x0 = 20, y0 = 20;
      svgEl('rect', { x: x0, y: y0, width: a * u, height: a * u, 'class': 'sq1' }, g); text(g, x0 + a * u / 2, y0 + a * u / 2 + 5, 'a² = ' + a * a, 'middle');
      svgEl('rect', { x: x0 + a * u, y: y0, width: b * u, height: a * u, 'class': 'sq2' }, g); text(g, x0 + (a + b / 2) * u, y0 + a * u / 2 + 5, 'ab', 'middle');
      svgEl('rect', { x: x0, y: y0 + a * u, width: a * u, height: b * u, 'class': 'sq2' }, g); text(g, x0 + a * u / 2, y0 + (a + b / 2) * u + 5, 'ab = ' + a * b, 'middle');
      svgEl('rect', { x: x0 + a * u, y: y0 + a * u, width: b * u, height: b * u, 'class': 'sq3' }, g); text(g, x0 + (a + b / 2) * u, y0 + (a + b / 2) * u + 5, 'b²', 'middle');
      out.textContent = T.id.out(a, b, (a + b) * (a + b) + ' = ' + a * a + ' + ' + 2 * a * b + ' + ' + b * b, (a - b) * (a - b) + ' = ' + a * a + ' − ' + 2 * a * b + ' + ' + b * b, sg(a * a - b * b) + ' = ' + (a + b) + ' × ' + sg(a - b));
    }
    slider(ctl, 'a', 1, 12, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', 1, 12, 1, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---- 5. puissances ---- */
  labs['frb-puissances'] = function (root) {
    var st = { a: 2, m: 3, n: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 130, T.pu.aria);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      clear(g);
      var a = st.a, m = st.m, n = st.n, w = 30;
      for (var i = 0; i < m + n; i++) {
        svgEl('rect', { x: 20 + i * w, y: 30, width: w - 3, height: 30, 'class': i < m ? 'sq2' : 'sq1' }, g);
        text(g, 20 + i * w + (w - 3) / 2, 51, String(a), 'middle');
      }
      text(g, 20, 20, 'm = ' + m + ' | n = ' + n + ' → m + n = ' + (m + n));
      text(g, 20, 100, 'a' + sup(m) + ' × a' + sup(n) + ' = a' + sup(m + n), 'start');
      var vm = Math.pow(a, m), vn = Math.pow(a, n), pr = Math.pow(a, m + n);
      var qu = m >= n ? a + '^' + (m - n) + ' = ' + big(Math.pow(a, m - n)) : a + '^−' + (n - m) + ' = 1/' + big(Math.pow(a, n - m));
      out.textContent = T.pu.out(a, m, n, big(vm), big(vn), big(pr), qu, big(Math.pow(a, m * n)));
    }
    slider(ctl, T.pu.base, 2, 9, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.pu.m, 0, 6, 1, st.m, function (v) { st.m = v; update(); });
    slider(ctl, T.pu.n, 0, 6, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---- 6. racines carrées ---- */
  labs['frb-racines'] = function (root) {
    var st = { A: 12 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 320, T.ra.aria);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      clear(g);
      var A = st.A, r = Math.sqrt(A), k = Math.floor(r + 1e-9), u = 20, x0 = 20, y0 = 300;
      svgEl('rect', { x: x0, y: y0 - (k + 1) * u, width: (k + 1) * u, height: (k + 1) * u, fill: 'none', 'class': 'dash' }, g);
      svgEl('rect', { x: x0, y: y0 - r * u, width: r * u, height: r * u, 'class': 'sq1' }, g);
      svgEl('rect', { x: x0, y: y0 - k * u, width: k * u, height: k * u, fill: 'none', 'class': 'circ' }, g);
      text(g, x0 + r * u + 6, y0 - r * u / 2, '√' + A + ' ≈ ' + fmt(r, 3));
      text(g, x0 + 6, y0 - 6, 'A = ' + A);
      var s = 1; for (var i = 1; i * i <= A; i++) if (A % (i * i) === 0) s = i;
      var m = A / (s * s), form;
      if (m === 1) form = '√' + A + ' = ' + s;
      else if (s === 1) form = '√' + A + ' ' + (EN ? 'cannot be simplified' : 'ne se simplifie pas');
      else form = '√' + A + ' = √(' + s * s + ' × ' + m + ') = ' + s + '√' + m;
      out.textContent = T.ra.out(A, fmt(r, 4), k, form, m === 1 ? T.ra.perf : T.ra.irr);
    }
    slider(ctl, T.ra.a, 1, 200, 1, st.A, function (v) { st.A = v; update(); });
    update();
  };

  /* ---- 7. symétrie axiale et médiatrice ---- */
  labs['frb-symetrie'] = function (root) {
    var st = { A: [-5, 2], B: [3, -3], M: [1, 4] };
    var ctl = html('p', { 'class': 'hint' }, root, T.sy.hint);
    var svg = frame(root, 400, 300, T.sy.aria);
    var out = readout(root);
    var u = 20, ox = 200, oy = 150;
    function X(x) { return ox + x * u; } function Y(y) { return oy - y * u; }
    for (var i = -10; i <= 10; i++) line(svg, X(i), 0, X(i), 300, i === 0 ? 'axis' : 'grid');
    for (var j = -7; j <= 7; j++) line(svg, 0, Y(j), 400, Y(j), j === 0 ? 'axis' : 'grid');
    var med = line(svg, 0, 0, 0, 0, 'tangent'), seg = line(svg, 0, 0, 0, 0, 'seg');
    var ma = line(svg, 0, 0, 0, 0, 'dash'), mb = line(svg, 0, 0, 0, 0, 'dash');
    var mid = svgEl('circle', { r: 3.5, 'class': 'dot' }, svg);
    var hs = {}, ls = {};
    [['A', 'pt'], ['B', 'pt'], ['M', 'pt2']].forEach(function (p) {
      hs[p[0]] = svgEl('circle', { r: 8, 'class': p[1], role: 'button', 'aria-label': T.sy[p[0].toLowerCase()] }, svg);
      ls[p[0]] = text(svg, 0, 0, p[0]);
    });
    function set(k, x, y) { st[k] = [clamp(Math.round(x), -9, 9), clamp(Math.round(y), -6, 6)]; update(); }
    ['A', 'B', 'M'].forEach(function (k) {
      drag(svg, hs[k], function (px, py) { set(k, (px - ox) / u, (oy - py) / u); }, function (dx, dy) { set(k, st[k][0] + dx, st[k][1] - dy); });
    });
    function update() {
      var A = st.A, B = st.B, M = st.M;
      ['A', 'B', 'M'].forEach(function (k) {
        hs[k].setAttribute('cx', X(st[k][0])); hs[k].setAttribute('cy', Y(st[k][1]));
        ls[k].setAttribute('x', X(st[k][0]) + 11); ls[k].setAttribute('y', Y(st[k][1]) - 9);
      });
      seg.setAttribute('x1', X(A[0])); seg.setAttribute('y1', Y(A[1])); seg.setAttribute('x2', X(B[0])); seg.setAttribute('y2', Y(B[1]));
      ma.setAttribute('x1', X(M[0])); ma.setAttribute('y1', Y(M[1])); ma.setAttribute('x2', X(A[0])); ma.setAttribute('y2', Y(A[1]));
      mb.setAttribute('x1', X(M[0])); mb.setAttribute('y1', Y(M[1])); mb.setAttribute('x2', X(B[0])); mb.setAttribute('y2', Y(B[1]));
      var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[0] - A[0], dy = B[1] - A[1];
      var d2a = (M[0] - A[0]) * (M[0] - A[0]) + (M[1] - A[1]) * (M[1] - A[1]);
      var d2b = (M[0] - B[0]) * (M[0] - B[0]) + (M[1] - B[1]) * (M[1] - B[1]);
      if (dx === 0 && dy === 0) {
        med.style.display = 'none'; mid.style.display = 'none';
        out.textContent = T.sy.same; return;
      }
      med.style.display = ''; mid.style.display = '';
      med.setAttribute('x1', X(mx + 40 * dy)); med.setAttribute('y1', Y(my - 40 * dx));
      med.setAttribute('x2', X(mx - 40 * dy)); med.setAttribute('y2', Y(my + 40 * dx));
      mid.setAttribute('cx', X(mx)); mid.setAttribute('cy', Y(my));
      function P(p) { return '(' + sg(p[0]) + ' ; ' + sg(p[1]) + ')'; }
      out.textContent = T.sy.out(P(A), P(B), P(M), fmt(Math.sqrt(d2a), 2), fmt(Math.sqrt(d2b), 2), d2a === d2b);
    }
    update();
  };

  /* ---- 8. triangles : inégalité triangulaire, droites remarquables ---- */
  labs['frb-triangle'] = function (root) {
    var st = { a: 7, b: 6, c: 5, kind: 'med' };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.tr.aria);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    pick(ctl, T.tr.sel, [{ v: 'med', l: T.tr.med }, { v: 'mdt', l: T.tr.mdt }, { v: 'alt', l: T.tr.alt }, { v: 'bis', l: T.tr.bis }], function (v) { st.kind = v; update(); });
    function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    function update() {
      clear(g);
      var a = st.a, b = st.b, c = st.c, mx = Math.max(a, b, c), sum = a + b + c;
      if (mx >= sum - mx) {
        if (mx === sum - mx) { out.textContent = T.tr.none(a, b, c) + ' ' + T.tr.flat; } else out.textContent = T.tr.none(a, b, c);
        if (mx === sum - mx) line(g, 40, 150, 360, 150, 'seg');
        return;
      }
      var Bp = [0, 0], Cp = [a, 0], ax = (a * a + c * c - b * b) / (2 * a), ay = Math.sqrt(Math.max(0, c * c - ax * ax)), Ap = [ax, ay];
      var minx = Math.min(0, ax), maxx = Math.max(a, ax), sc = Math.min(340 / (maxx - minx), 220 / ay, 40);
      var offx = 200 - sc * (minx + maxx) / 2, offy = 150 + sc * ay / 2;
      function P(p) { return [offx + sc * p[0], offy - sc * p[1]]; }
      function mid(p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
      function foot(V, Q, R) { var dx = R[0] - Q[0], dy = R[1] - Q[1], t = ((V[0] - Q[0]) * dx + (V[1] - Q[1]) * dy) / (dx * dx + dy * dy); return [Q[0] + t * dx, Q[1] + t * dy]; }
      function seg(p, q, cls) { var s = P(p), e = P(q); return line(g, s[0], s[1], e[0], e[1], cls || 'tangent'); }
      poly(g, [P(Ap), P(Bp), P(Cp)], 'tri');
      var V = [[Ap, Bp, Cp], [Bp, Cp, Ap], [Cp, Ap, Bp]], pt, info, nm;
      var d = 2 * (Ap[0] * (Bp[1] - Cp[1]) + Bp[0] * (Cp[1] - Ap[1]) + Cp[0] * (Ap[1] - Bp[1]));
      var O = [((Ap[0] * Ap[0] + Ap[1] * Ap[1]) * (Bp[1] - Cp[1]) + (Bp[0] * Bp[0] + Bp[1] * Bp[1]) * (Cp[1] - Ap[1]) + (Cp[0] * Cp[0] + Cp[1] * Cp[1]) * (Ap[1] - Bp[1])) / d,
        ((Ap[0] * Ap[0] + Ap[1] * Ap[1]) * (Cp[0] - Bp[0]) + (Bp[0] * Bp[0] + Bp[1] * Bp[1]) * (Ap[0] - Cp[0]) + (Cp[0] * Cp[0] + Cp[1] * Cp[1]) * (Bp[0] - Ap[0])) / d];
      var sq = [a * a, b * b, c * c].sort(function (x, y) { return x - y; });
      var kind = Math.abs(sq[2] - sq[0] - sq[1]) < 1e-9 ? T.tr.right : (sq[2] > sq[0] + sq[1] ? T.tr.obtuse : T.tr.acute);
      if (st.kind === 'med') {
        V.forEach(function (v) { seg(v[0], mid(v[1], v[2])); });
        pt = [(Ap[0] + Bp[0] + Cp[0]) / 3, (Ap[1] + Bp[1] + Cp[1]) / 3]; nm = 'G';
        var med = mid(Bp, Cp); info = T.tr.G(fmt(dist(Ap, pt), 2) + ' = 2/3 × ' + fmt(dist(Ap, med), 2));
      } else if (st.kind === 'mdt') {
        V.forEach(function (v) { var m = mid(v[1], v[2]), dx = v[2][1] - v[1][1], dy = v[1][0] - v[2][0]; seg([m[0] - dx, m[1] - dy], [m[0] + dx, m[1] + dy]); });
        pt = O; nm = 'O'; info = T.tr.O(fmt(dist(O, Ap), 2));
        svgEl('circle', { cx: P(O)[0], cy: P(O)[1], r: sc * dist(O, Ap), fill: 'none', 'class': 'dash' }, g);
      } else if (st.kind === 'alt') {
        V.forEach(function (v) { var f = foot(v[0], v[1], v[2]); seg([v[0][0] - 1.5 * (f[0] - v[0][0]), v[0][1] - 1.5 * (f[1] - v[0][1])], [v[0][0] + 2 * (f[0] - v[0][0]), v[0][1] + 2 * (f[1] - v[0][1])]); });
        pt = [Ap[0] + Bp[0] + Cp[0] - 2 * O[0], Ap[1] + Bp[1] + Cp[1] - 2 * O[1]]; nm = 'H';
        info = T.tr.H(kind === T.tr.right ? T.tr.Hon : (kind === T.tr.acute ? T.tr.Hin : T.tr.Hout));
      } else {
        var lens = [a, b, c]; // opposite to A, B, C
        var Dd = [[b * Bp[0] + c * Cp[0], b * Bp[1] + c * Cp[1]], [a * Ap[0] + c * Cp[0] + 0, a * Ap[1] + c * Cp[1]], [a * Ap[0] + b * Bp[0], a * Ap[1] + b * Bp[1]]];
        var den = [b + c, a + c, a + b], Vs = [Ap, Bp, Cp];
        // foot on the opposite side: vertex A -> (bB + cC)/(b+c); B -> (aA + cC)/(a+c); C -> (aA + bB)/(a+b)
        for (var i = 0; i < 3; i++) seg(Vs[i], [Dd[i][0] / den[i], Dd[i][1] / den[i]]);
        pt = [(a * Ap[0] + b * Bp[0] + c * Cp[0]) / sum, (a * Ap[1] + b * Bp[1] + c * Cp[1]) / sum]; nm = 'I';
        var p = sum / 2, area = Math.sqrt(p * (p - a) * (p - b) * (p - c)), r = area / p;
        info = T.tr.I(fmt(r, 2));
        svgEl('circle', { cx: P(pt)[0], cy: P(pt)[1], r: sc * r, fill: 'none', 'class': 'dash' }, g);
      }
      var pp = P(pt);
      svgEl('circle', { cx: pp[0], cy: pp[1], r: 5, 'class': 'pt2' }, g);
      text(g, pp[0] + 8, pp[1] - 8, nm);
      [['A', Ap], ['B', Bp], ['C', Cp]].forEach(function (q) {
        var s = P(q[1]); svgEl('circle', { cx: s[0], cy: s[1], r: 4, 'class': 'dot' }, g);
        text(g, s[0] + (q[0] === 'B' ? -16 : q[0] === 'C' ? 8 : -4), s[1] + (q[0] === 'A' ? -10 : 16), q[0]);
      });
      out.textContent = T.tr.out(a, b, c, a + b + c, kind + ' · ' + info);
    }
    slider(ctl, T.tr.a, 1, 12, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.tr.b, 1, 12, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.tr.c, 1, 12, 1, st.c, function (v) { st.c = v; update(); });
    update();
  };

  /* ---- 9. périmètres et aires ---- */
  labs['frb-aires'] = function (root) {
    var st = { shape: 'rect', p: 8, q: 5, s: 3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.ai.aria);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var sl = {};
    pick(ctl, T.ai.sel, [['rect', T.ai.rect], ['tri', T.ai.tri], ['par', T.ai.par], ['tra', T.ai.tra], ['dis', T.ai.dis]].map(function (o) { return { v: o[0], l: o[1] }; }), function (v) { st.shape = v; update(); });
    sl.p = slider(ctl, '', 1, 12, 1, st.p, function (v) { st.p = v; update(); });
    sl.q = slider(ctl, '', 1, 12, 1, st.q, function (v) { st.q = v; update(); });
    sl.s = slider(ctl, '', 1, 12, 1, st.s, function (v) { st.s = v; update(); });
    function lab(k, name, show) { var w = sl[k].input.parentNode; w.firstChild.textContent = name; w.style.display = show ? '' : 'none'; }
    function update() {
      clear(g);
      var sh = st.shape, p = st.p, q = st.q, s = st.s, u = 20, x0 = 30, y0 = 270, A, P, f, nm, pts;
      if (sh === 'rect') { lab('p', T.ai.l, 1); lab('q', T.ai.w, 1); lab('s', '', 0); nm = T.ai.rect; A = p * q; P = 2 * (p + q); f = p + ' × ' + q; pts = [[0, 0], [p, 0], [p, q], [0, q]]; }
      if (sh === 'tri') { lab('p', T.ai.b, 1); lab('q', T.ai.h, 1); lab('s', T.ai.c, 1); nm = T.ai.tri; A = p * q / 2; P = p + Math.hypot(s, q) + Math.hypot(p - s, q); f = p + ' × ' + q + ' ÷ 2'; pts = [[0, 0], [p, 0], [s, q]]; }
      if (sh === 'par') { lab('p', T.ai.b, 1); lab('q', T.ai.h, 1); lab('s', T.ai.c, 1); nm = T.ai.par; A = p * q; P = 2 * (p + Math.hypot(s, q)); f = p + ' × ' + q; pts = [[0, 0], [p, 0], [p + s, q], [s, q]]; }
      if (sh === 'tra') { lab('p', T.ai.bb, 1); lab('q', T.ai.h, 1); lab('s', T.ai.sb, 1); nm = T.ai.tra; var sb = Math.min(s, p); A = (p + sb) * q / 2; P = p + sb + 2 * Math.hypot((p - sb) / 2, q); f = '(' + p + ' + ' + sb + ') × ' + q + ' ÷ 2'; pts = [[0, 0], [p, 0], [(p + sb) / 2, q], [(p - sb) / 2, q]]; }
      if (sh === 'dis') { lab('p', T.ai.r, 1); lab('q', '', 0); lab('s', '', 0); nm = T.ai.dis; A = Math.PI * p * p; P = 2 * Math.PI * p; f = 'π × ' + p + '²'; }
      if (sh === 'dis') {
        u = 10;
        svgEl('circle', { cx: 200, cy: 150, r: p * u, 'class': 'sq1' }, g);
        line(g, 200, 150, 200 + p * u, 150, 'seg'); text(g, 200 + p * u / 2, 142, 'r = ' + p, 'middle');
        out.textContent = T.ai.out(nm, f, fmt(A, 2), (EN ? 'circumference 2πr = ' : 'périmètre 2πr = ') + fmt(P, 2));
        return;
      }
      var wmax = Math.max.apply(null, pts.map(function (z) { return z[0]; })), hmax = q;
      u = Math.min(20, 340 / wmax, 220 / hmax);
      x0 = 200 - u * wmax / 2; y0 = 150 + u * hmax / 2;
      var pp = pts.map(function (z) { return [x0 + z[0] * u, y0 - z[1] * u]; });
      poly(g, pp, 'sq1');
      var hx = sh === 'rect' ? pts[0][0] : (sh === 'tri' ? s : (sh === 'par' ? s : (p - sb) / 2));
      if (sh !== 'rect') { line(g, x0 + hx * u, y0, x0 + hx * u, y0 - q * u, 'dash'); text(g, x0 + hx * u + 4, y0 - q * u / 2, 'h = ' + q); }
      out.textContent = T.ai.out(nm, f, fmt(A, 2), (EN ? 'perimeter = ' : 'périmètre = ') + fmt(P, 2));
    }
    update();
  };

  /* ---- 10. volumes ---- */
  labs['frb-volumes'] = function (root) {
    var st = { r: 3, h: 6 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 280, T.vo.aria);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      clear(g);
      var r = st.r, h = st.h, v1 = Math.PI * r * r * h, v2 = v1 / 3, v3 = 4 * Math.PI * r * r * r / 3;
      var mx = Math.max(v1, v3), H = 200, cl = ['sq1', 'sq2', 'sq3'], nm = [T.vo.cyl, T.vo.con, T.vo.sph];
      [v1, v2, v3].forEach(function (v, i) {
        var hh = H * v / mx;
        svgEl('rect', { x: 40 + i * 120, y: 230 - hh, width: 80, height: hh, 'class': cl[i] }, g);
        text(g, 80 + i * 120, 250, nm[i], 'middle'); text(g, 80 + i * 120, 224 - hh, fmt(v, 1), 'middle');
      });
      out.textContent = T.vo.out(fmt(v1, 2), fmt(v2, 2), fmt(v3, 2), fmt(v2 / v1, 3), fmt(v3 / v1, 3));
    }
    slider(ctl, T.vo.r, 1, 8, 1, st.r, function (v) { st.r = v; update(); });
    slider(ctl, T.vo.h, 1, 16, 1, st.h, function (v) { st.h = v; update(); });
    update();
  };

  /* ---- 11. systèmes de deux équations ---- */
  function term(c, v, first) {
    if (c === 0) return '';
    var ab = Math.abs(c), s = (ab === 1 ? '' : ab) + v;
    return first ? (c < 0 ? '−' : '') + s : (c < 0 ? ' − ' : ' + ') + s;
  }
  function eqStr(a, b, c) {
    var s = term(a, 'x', true);
    if (b !== 0) s += a === 0 ? term(b, 'y', true) : term(b, 'y', false);
    if (!s) s = '0';
    return s + ' = ' + sg(c);
  }
  labs['frb-systeme'] = function (root) {
    var st = { a1: 1, b1: 1, c1: 5, a2: 2, b2: -1, c2: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.sy2.aria);
    var out = readout(root);
    var u = 20, ox = 200, oy = 150;
    function X(x) { return ox + x * u; } function Y(y) { return oy - y * u; }
    for (var i = -10; i <= 10; i++) line(svg, X(i), 0, X(i), 300, i === 0 ? 'axis' : 'grid');
    for (var j = -7; j <= 7; j++) line(svg, 0, Y(j), 400, Y(j), j === 0 ? 'axis' : 'grid');
    var l1 = line(svg, 0, 0, 0, 0, 'curve'), l2 = line(svg, 0, 0, 0, 0, 'seg');
    var pt = svgEl('circle', { r: 6, 'class': 'pt2' }, svg);
    function draw(l, a, b, c) {
      if (a === 0 && b === 0) { l.style.display = 'none'; return; }
      l.style.display = '';
      var p, q;
      if (b !== 0) { p = [-12, (c + 12 * a) / b]; q = [12, (c - 12 * a) / b]; } else { p = [c / a, -12]; q = [c / a, 12]; }
      l.setAttribute('x1', X(p[0])); l.setAttribute('y1', Y(p[1])); l.setAttribute('x2', X(q[0])); l.setAttribute('y2', Y(q[1]));
    }
    function update() {
      var s = st, e1 = eqStr(s.a1, s.b1, s.c1), e2 = eqStr(s.a2, s.b2, s.c2);
      draw(l1, s.a1, s.b1, s.c1); draw(l2, s.a2, s.b2, s.c2);
      pt.style.display = 'none';
      if ((s.a1 === 0 && s.b1 === 0) || (s.a2 === 0 && s.b2 === 0)) { out.textContent = '(S) ' + e1 + ' · ' + e2 + ' · ' + T.sy2.deg; return; }
      var D = s.a1 * s.b2 - s.a2 * s.b1;
      if (D !== 0) {
        var x = (s.c1 * s.b2 - s.c2 * s.b1) / D, y = (s.a1 * s.c2 - s.a2 * s.c1) / D;
        pt.setAttribute('cx', X(x)); pt.setAttribute('cy', Y(y));
        pt.style.display = (Math.abs(x) <= 10 && Math.abs(y) <= 7.5) ? '' : 'none';
        out.textContent = T.sy2.one(e1, e2, sg(x, 3), sg(y, 3));
      } else if (s.a1 * s.c2 === s.a2 * s.c1 && s.b1 * s.c2 === s.b2 * s.c1) out.textContent = T.sy2.conf(e1, e2);
      else out.textContent = T.sy2.par(e1, e2);
    }
    ['a1', 'b1', 'a2', 'b2'].forEach(function (k) { slider(ctl, T.sy2[k], -5, 5, 1, st[k], function (v) { st[k] = v; update(); }); });
    ['c1', 'c2'].forEach(function (k) { slider(ctl, T.sy2[k], -12, 12, 1, st[k], function (v) { st[k] = v; update(); }); });
    update();
  };

  /* ---- 12. PGCD ---- */
  labs['frb-pgcd'] = function (root) {
    var st = { a: 84, b: 36 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 270, T.pg.aria);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      clear(g);
      var a = st.a, b = st.b, gg = gcd(a, b), sc = Math.min(360 / a, 240 / b), x0 = 20, y0 = 10;
      svgEl('rect', { x: x0, y: y0, width: a * sc, height: b * sc, 'class': 'sq1', 'fill-opacity': .25 }, g);
      var d = '';
      for (var i = 0; i <= a; i += gg) d += 'M' + (x0 + i * sc).toFixed(1) + ' ' + y0 + 'V' + (y0 + b * sc).toFixed(1);
      for (var j = 0; j <= b; j += gg) d += 'M' + x0 + ' ' + (y0 + j * sc).toFixed(1) + 'H' + (x0 + a * sc).toFixed(1);
      svgEl('path', { d: d, 'class': 'axis', fill: 'none', 'stroke-width': 1 }, g);
      svgEl('rect', { x: x0, y: y0, width: gg * sc, height: gg * sc, 'class': 'sq2' }, g);
      var steps = [], x = a, y = b;
      if (x < y) { var t = x; x = y; y = t; }
      while (y) { steps.push(x + ' = ' + y + ' × ' + Math.floor(x / y) + ' + ' + (x % y)); var r = x % y; x = y; y = r; }
      out.textContent = T.pg.out(a, b, steps.join(' ; '), gg, a / gg * b, a / gg, b / gg, (a / gg) * (b / gg));
    }
    slider(ctl, T.pg.a, 1, 120, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.pg.b, 1, 120, 1, st.b, function (v) { st.b = v; update(); });
    update();
  };
})();
