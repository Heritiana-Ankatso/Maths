/* Figures (prefix frd-) for the French-curriculum track, part D (collège + Seconde gaps). Vanilla JS, no eval, no network, no storage. */
(function () {
  'use strict';
  var L = window.IsaLabs; if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
    readout = L.readout, drag = L.drag, line = L.line, clamp = L.clamp, fmt = L.fmt, labs = L.labs;

  function sg(x, d) { return fmt(x, d === undefined ? 2 : d).replace('-', '−'); }
  function text(svg, x, y, s, anchor, cls) {
    var t = svgEl('text', { x: x, y: y, 'class': cls || 'lbl', 'text-anchor': anchor || 'start' }, svg);
    t.textContent = s; return t;
  }
  function pt(svg, cls, r, label) { return svgEl('circle', { r: r, 'class': cls, 'aria-label': label || '' }, svg); }
  function shape(tag, attrs, parent) { var e = svgEl(tag, attrs, parent); if (attrs.fill) e.style.fill = attrs.fill; return e; }
  function ctls(root) { return html('div', { 'class': 'controls' }, root); }
  var selId = 0;
  function sel(root, label, opts, val, cb) {
    var id = 'frd-sel' + (++selId);
    var w = html('div', { 'class': 'ctl' }, root);
    html('label', { 'for': id }, w, label);
    var s = html('select', { id: id }, w);
    opts.forEach(function (o) { var e = html('option', { value: o[0] }, s, o[1]); if (String(o[0]) === String(val)) e.selected = true; });
    s.addEventListener('change', function () { cb(s.value); });
    return s;
  }
  function setL(l, x1, y1, x2, y2) { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); }
  function setC(c, x, y) { c.setAttribute('cx', x); c.setAttribute('cy', y); }
  function setT(t, x, y) { t.setAttribute('x', x); t.setAttribute('y', y); }
  /* circular sector from angle a0 to a1 (radians, svg orientation, a1 > a0) */
  function wedgePath(cx, cy, r, a0, a1) {
    var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    return 'M' + cx + ' ' + cy + 'L' + x0 + ' ' + y0 + 'A' + r + ' ' + r + ' 0 ' + ((a1 - a0) > Math.PI ? 1 : 0) + ' 1 ' + x1 + ' ' + y1 + 'Z';
  }
  function axes(svg, w, h, ox, oy, s, xr, yr) {
    for (var x = xr[0]; x <= xr[1]; x++) line(svg, ox + x * s, 0, ox + x * s, h, x === 0 ? 'axis' : 'grid');
    for (var y = yr[0]; y <= yr[1]; y++) line(svg, 0, oy - y * s, w, oy - y * s, y === 0 ? 'axis' : 'grid');
  }
  /* draggable lattice point p = [x, y] with box lim = [xmin, xmax, ymin, ymax] */
  function latt(svg, handle, p, lim, ox, oy, s, update) {
    drag(svg, handle, function (x, y) {
      p[0] = clamp(Math.round((x - ox) / s), lim[0], lim[1]);
      p[1] = clamp(Math.round((oy - y) / s), lim[2], lim[3]); update();
    }, function (dx, dy) {
      p[0] = clamp(p[0] + dx, lim[0], lim[1]); p[1] = clamp(p[1] - dy, lim[2], lim[3]); update();
    });
  }
  function prettyRoot(n) { /* sqrt of an integer: exact if square */
    var r = Math.sqrt(n);
    return Number.isInteger(r) ? sg(r, 0) : '√' + n + ' ≈ ' + sg(r, 2);
  }

  var T = L.t({
    fr: {
      an: { aria: 'Deux droites d1 et d2 coupées par une sécante, ou un triangle avec la parallèle à (AB) passant par C', mode: 'Figure', sec: 'deux droites et une sécante', tri: 'triangle et parallèle',
        pair: 'Paire d’angles', corr: 'correspondants', alt: 'alternes-internes', coi: 'co-internes', th: 'angle θ', tilt: 'inclinaison de d₂ (°)', hintT: 'Déplacez A, B ou C (souris, doigt ou flèches du clavier).',
        nm: { corr: 'correspondants', alt: 'alternes-internes', coi: 'co-internes' },
        outS: function (nm, a, b, eq, par) { return 'Angles ' + nm + ' : ' + a + '° et ' + b + '° · ' + eq + ' · ' + par; },
        equal: 'égaux', supp: 'supplémentaires (somme 180°)', diff: 'différents', sum180: function (s) { return 'somme = ' + s + '°'; },
        parY: 'd₁ ∥ d₂', parN: 'd₁ et d₂ ne sont pas parallèles',
        outT: function (a, b, c, s) { return 'A = ' + a + '° · B = ' + b + '° · C = ' + c + '° · somme = ' + s + '° · la parallèle à (AB) donne deux angles alternes-internes égaux à A et à B'; },
        flat: 'A, B, C sont alignés : pas de triangle.' },
      sc: { aria: 'Symétrie centrale de centre O : points A, B et leurs images A′, B′', hint: 'Déplacez O, A ou B (souris, doigt ou flèches du clavier).',
        flat: 'O, A, B sont alignés (ou confondus) : le quadrilatère ABA′B′ est aplati.',
        out: function (o, a1, b1, ab, nat) { return 'O' + o + ' · A′' + a1 + ' · B′' + b1 + ' · O est le milieu de [AA′] et de [BB′] · AB = A′B′ = ' + ab + ' · ABA′B′ est ' + nat; },
        par: 'un parallélogramme', rec: 'un rectangle (OA = OB)', los: 'un losange (OA ⊥ OB)', car: 'un carré (OA = OB et OA ⊥ OB)' },
      rp: { aria: 'Trois points A, B, C dans un repère orthonormé', hint: 'Déplacez A, B ou C (souris, doigt ou flèches du clavier).',
        out: function (ab, ac, bc, m, nat) { return 'AB² = ' + ab + ' · AC² = ' + ac + ' · BC² = ' + bc + ' · milieu de [AB] = ' + m + ' · ' + nat; },
        ab: function (a, b) { return 'AB = ' + a + ' (Δx = ' + b[0] + ', Δy = ' + b[1] + ')'; },
        flat: 'ABC est aplati (points alignés)', iso: 'isocèle en ', rect: 'rectangle en ', none: 'triangle quelconque', eq: 'équilatéral', and: ' et ' },
      bx: { aria: 'Diagramme en boîte d’une série de 12 valeurs avec moyenne et écart-type', set: 'Série', last: 'plus grande valeur',
        s1: 'série A (régulière)', s2: 'série B (resserrée)', s3: 'série C (deux groupes)',
        out: function (mn, q1, m, q3, mx, iq, mean, sd) { return 'min ' + mn + ' · Q₁ ' + q1 + ' · médiane ' + m + ' · Q₃ ' + q3 + ' · max ' + mx + ' · écart interquartile ' + iq + ' · moyenne ' + mean + ' · écart-type σ ' + sd; },
        lm: 'moyenne', sdl: 'moyenne ± σ' },
      ec: { aria: 'Fréquences observées dans 100 échantillons et intervalle de fluctuation', p: 'proportion p', n: 'taille n', sim: 'Simuler 100 échantillons',
        out: function (n, p, a, b, k) { return 'n = ' + n + ', p = ' + p + ' · intervalle [p − 1/√n ; p + 1/√n] = [' + a + ' ; ' + b + '] · ' + k + ' échantillons sur 100 ont leur fréquence dans l’intervalle'; },
        hint: 'Chaque point est la fréquence observée dans un échantillon. Cliquez pour en tirer 100 nouveaux.' },
      al: { aria: 'Programme Python exécuté pas à pas avec le tableau des variables', prog: 'Programme', euclid: 'Algorithme d’Euclide', seuil: 'Recherche d’un seuil', somme: 'Somme 1 + … + n',
        a: 'a', b: 'b', rate: 'taux (%)', target: 'objectif', n: 'n', next: 'Pas suivant', all: 'Aller à la fin', reset: 'Recommencer',
        out: function (k, N, line, vars, res) { return 'pas ' + k + '/' + N + ' · ligne ' + line + ' · ' + vars + (res ? ' · affiche ' + res : ''); },
        start: 'avant l’exécution', testY: 'test vrai', testN: 'test faux : on sort de la boucle' },
      lg: { aria: 'Les entiers de 1 à 30 colorés selon les propositions P et Q', pair: 'Énoncés', n: 'n',
        out: function (pq, imp, rec, ctr, nval) { return pq + ' · ' + imp + ' · ' + rec + ' · ' + ctr + ' · ' + nval; },
        P: 'P', Q: 'Q', both: 'P et Q', onlyP: 'P seulement', onlyQ: 'Q seulement', none: 'ni P ni Q',
        imp: function (v, c) { return 'P ⇒ Q : ' + (v ? 'vraie sur 1 à 30' : 'fausse (contre-exemple n = ' + c + ')'); },
        rec: function (v, c) { return 'réciproque Q ⇒ P : ' + (v ? 'vraie sur 1 à 30' : 'fausse (contre-exemple n = ' + c + ')'); },
        ctr: function (v) { return 'contraposée (non Q ⇒ non P) : ' + (v ? 'vraie' : 'fausse') + ', comme P ⇒ Q'; },
        nval: function (n, p, q) { return 'pour n = ' + n + ' : P ' + (p ? 'vraie' : 'fausse') + ', Q ' + (q ? 'vraie' : 'fausse'); },
        pairs: [
          ['n est multiple de 6', 'n est pair'], ['n est un nombre premier supérieur à 2', 'n est impair'], ['n² est pair', 'n est pair'],
          ['n se termine par 5', 'n est multiple de 5'], ['n est multiple de 3', 'n est multiple de 6'], ['n est multiple de 4', 'n est multiple de 8']] },
      pa: { aria: 'Patron ou section d’un solide', solid: 'Solide', box: 'pavé droit', cyl: 'cylindre', cone: 'cône', sec: 'section du cône parallèle à la base',
        a: 'a', b: 'b', c: 'c', r: 'rayon r', h: 'hauteur h', k: 'k (en dixièmes)',
        outBox: function (a, b, c, s, v) { return 'pavé ' + a + ' × ' + b + ' × ' + c + ' · 6 faces · aire = 2(ab + bc + ca) = ' + s + ' · volume abc = ' + v; },
        outCyl: function (r, h, w, lat, tot, v) { return 'cylindre r = ' + r + ', h = ' + h + ' · rectangle ' + w + ' × ' + h + ' (2πr × h) · aire latérale = ' + lat + ' · aire totale = ' + tot + ' · volume = ' + v; },
        outCone: function (r, h, g, ang, lat, tot, v) { return 'cône r = ' + r + ', h = ' + h + ' · génératrice g = √(r² + h²) = ' + g + ' · secteur d’angle ' + ang + '° · aire latérale πrg = ' + lat + ' · aire totale = ' + tot + ' · volume = ' + v; },
        outSec: function (k, rr, ar, vr, A, V) { return 'section à ' + k + ' de la hauteur depuis le sommet · rayon de la section = ' + rr + ' · aire = k² × aire de la base = ' + ar + ' (' + A + ') · petit cône : volume = k³ × V = ' + vr + ' (' + V + ')'; } },
      tr: { aria: 'Triangle ABC et son image A′B′C′ par une rotation ou une homothétie de centre O', mode: 'Transformation', rot: 'rotation', hom: 'homothétie', ang: 'angle (°)', k: 'rapport k', hint: 'Déplacez le centre O (souris, doigt ou flèches du clavier).',
        outR: function (a, oa, oa1, ab, ab1, s, s1) { return 'rotation d’angle ' + a + '° · OA = ' + oa + ', OA′ = ' + oa1 + ' · AB = ' + ab + ', A′B′ = ' + ab1 + ' · aire ' + s + ' → ' + s1 + ' (conservée)'; },
        outH: function (k, oa, oa1, ab, ab1, s, s1) { return 'homothétie de rapport ' + k + ' · OA = ' + oa + ', OA′ = ' + oa1 + ' = |k| × OA · AB = ' + ab + ', A′B′ = ' + ab1 + ' = |k| × AB · aire ' + s + ' → ' + s1 + ' = k² × aire'; } },
      li: { aria: 'Droite y = ax + b et points d’abscisses entières', a: 'coefficient a', b: 'ordonnée à l’origine b', x: 'abscisse x',
        outP: function (f, x, y, q, t) { return f + ' · proportionnelle · en x = ' + x + ' : y = ' + y + ', y/x = ' + q + ' = a · f(1), f(2), f(3) = ' + t; },
        outA: function (f, x, y, t, d) { return f + ' · non proportionnelle (b ≠ 0) · en x = ' + x + ' : y = ' + y + ' · f(1), f(2), f(3) = ' + t + ' · f(2) − 2 f(1) = ' + d + ' ≠ 0'; },
        x0: 'x = 0 : pas de rapport y/x' }
    },
    en: {
      an: { aria: 'Two lines d1 and d2 cut by a transversal, or a triangle with the parallel to (AB) through C', mode: 'Figure', sec: 'two lines and a transversal', tri: 'triangle and parallel',
        pair: 'Pair of angles', corr: 'corresponding', alt: 'alternate interior', coi: 'co-interior', th: 'angle θ', tilt: 'tilt of d₂ (°)', hintT: 'Move A, B or C (mouse, finger or keyboard arrows).',
        nm: { corr: 'corresponding', alt: 'alternate interior', coi: 'co-interior' },
        outS: function (nm, a, b, eq, par) { return nm.charAt(0).toUpperCase() + nm.slice(1) + ' angles: ' + a + '° and ' + b + '° · ' + eq + ' · ' + par; },
        equal: 'equal', supp: 'supplementary (sum 180°)', diff: 'different', sum180: function (s) { return 'sum = ' + s + '°'; },
        parY: 'd₁ ∥ d₂', parN: 'd₁ and d₂ are not parallel',
        outT: function (a, b, c, s) { return 'A = ' + a + '° · B = ' + b + '° · C = ' + c + '° · sum = ' + s + '° · the parallel to (AB) gives two alternate interior angles equal to A and to B'; },
        flat: 'A, B, C are collinear: no triangle.' },
      sc: { aria: 'Point reflection (central symmetry) about O: points A, B and their images A′, B′', hint: 'Move O, A or B (mouse, finger or keyboard arrows).',
        flat: 'O, A, B are collinear (or coincide): the quadrilateral ABA′B′ is flat.',
        out: function (o, a1, b1, ab, nat) { return 'O' + o + ' · A′' + a1 + ' · B′' + b1 + ' · O is the midpoint of [AA′] and of [BB′] · AB = A′B′ = ' + ab + ' · ABA′B′ is ' + nat; },
        par: 'a parallelogram', rec: 'a rectangle (OA = OB)', los: 'a rhombus (OA ⊥ OB)', car: 'a square (OA = OB and OA ⊥ OB)' },
      rp: { aria: 'Three points A, B, C in an orthonormal frame', hint: 'Move A, B or C (mouse, finger or keyboard arrows).',
        out: function (ab, ac, bc, m, nat) { return 'AB² = ' + ab + ' · AC² = ' + ac + ' · BC² = ' + bc + ' · midpoint of [AB] = ' + m + ' · ' + nat; },
        ab: function (a, b) { return 'AB = ' + a + ' (Δx = ' + b[0] + ', Δy = ' + b[1] + ')'; },
        flat: 'ABC is flat (collinear points)', iso: 'isosceles at ', rect: 'right-angled at ', none: 'scalene triangle', eq: 'equilateral', and: ' and ' },
      bx: { aria: 'Box plot of a series of 12 values with mean and standard deviation', set: 'Series', last: 'largest value',
        s1: 'series A (regular)', s2: 'series B (tight)', s3: 'series C (two groups)',
        out: function (mn, q1, m, q3, mx, iq, mean, sd) { return 'min ' + mn + ' · Q₁ ' + q1 + ' · median ' + m + ' · Q₃ ' + q3 + ' · max ' + mx + ' · interquartile range ' + iq + ' · mean ' + mean + ' · standard deviation σ ' + sd; },
        lm: 'mean', sdl: 'mean ± σ' },
      ec: { aria: 'Frequencies observed in 100 samples and the fluctuation interval', p: 'proportion p', n: 'size n', sim: 'Simulate 100 samples',
        out: function (n, p, a, b, k) { return 'n = ' + n + ', p = ' + p + ' · interval [p − 1/√n ; p + 1/√n] = [' + a + ' ; ' + b + '] · ' + k + ' samples out of 100 have their frequency in the interval'; },
        hint: 'Each dot is the frequency observed in one sample. Click to draw 100 new ones.' },
      al: { aria: 'Python program run step by step with the table of variables', prog: 'Program', euclid: 'Euclid’s algorithm', seuil: 'Threshold search', somme: 'Sum 1 + … + n',
        a: 'a', b: 'b', rate: 'rate (%)', target: 'target', n: 'n', next: 'Next step', all: 'Run to the end', reset: 'Restart',
        out: function (k, N, line, vars, res) { return 'step ' + k + '/' + N + ' · line ' + line + ' · ' + vars + (res ? ' · prints ' + res : ''); },
        start: 'before execution', testY: 'test true', testN: 'test false: leave the loop' },
      lg: { aria: 'The integers 1 to 30 coloured according to statements P and Q', pair: 'Statements', n: 'n',
        out: function (pq, imp, rec, ctr, nval) { return pq + ' · ' + imp + ' · ' + rec + ' · ' + ctr + ' · ' + nval; },
        P: 'P', Q: 'Q', both: 'P and Q', onlyP: 'P only', onlyQ: 'Q only', none: 'neither',
        imp: function (v, c) { return 'P ⇒ Q: ' + (v ? 'true on 1 to 30' : 'false (counter-example n = ' + c + ')'); },
        rec: function (v, c) { return 'converse Q ⇒ P: ' + (v ? 'true on 1 to 30' : 'false (counter-example n = ' + c + ')'); },
        ctr: function (v) { return 'contrapositive (not Q ⇒ not P): ' + (v ? 'true' : 'false') + ', same as P ⇒ Q'; },
        nval: function (n, p, q) { return 'for n = ' + n + ': P ' + (p ? 'true' : 'false') + ', Q ' + (q ? 'true' : 'false'); },
        pairs: [
          ['n is a multiple of 6', 'n is even'], ['n is a prime greater than 2', 'n is odd'], ['n² is even', 'n is even'],
          ['n ends in 5', 'n is a multiple of 5'], ['n is a multiple of 3', 'n is a multiple of 6'], ['n is a multiple of 4', 'n is a multiple of 8']] },
      pa: { aria: 'Net or cross-section of a solid', solid: 'Solid', box: 'cuboid', cyl: 'cylinder', cone: 'cone', sec: 'section of the cone parallel to the base',
        a: 'a', b: 'b', c: 'c', r: 'radius r', h: 'height h', k: 'k (in tenths)',
        outBox: function (a, b, c, s, v) { return 'cuboid ' + a + ' × ' + b + ' × ' + c + ' · 6 faces · area = 2(ab + bc + ca) = ' + s + ' · volume abc = ' + v; },
        outCyl: function (r, h, w, lat, tot, v) { return 'cylinder r = ' + r + ', h = ' + h + ' · rectangle ' + w + ' × ' + h + ' (2πr × h) · lateral area = ' + lat + ' · total area = ' + tot + ' · volume = ' + v; },
        outCone: function (r, h, g, ang, lat, tot, v) { return 'cone r = ' + r + ', h = ' + h + ' · slant height g = √(r² + h²) = ' + g + ' · sector angle ' + ang + '° · lateral area πrg = ' + lat + ' · total area = ' + tot + ' · volume = ' + v; },
        outSec: function (k, rr, ar, vr, A, V) { return 'section at ' + k + ' of the height from the apex · section radius = ' + rr + ' · area = k² × base area = ' + ar + ' (' + A + ') · small cone: volume = k³ × V = ' + vr + ' (' + V + ')'; } },
      tr: { aria: 'Triangle ABC and its image A′B′C′ under a rotation or a dilation centred at O', mode: 'Transformation', rot: 'rotation', hom: 'dilation (homothety)', ang: 'angle (°)', k: 'ratio k', hint: 'Move the centre O (mouse, finger or keyboard arrows).',
        outR: function (a, oa, oa1, ab, ab1, s, s1) { return 'rotation by ' + a + '° · OA = ' + oa + ', OA′ = ' + oa1 + ' · AB = ' + ab + ', A′B′ = ' + ab1 + ' · area ' + s + ' → ' + s1 + ' (unchanged)'; },
        outH: function (k, oa, oa1, ab, ab1, s, s1) { return 'dilation of ratio ' + k + ' · OA = ' + oa + ', OA′ = ' + oa1 + ' = |k| × OA · AB = ' + ab + ', A′B′ = ' + ab1 + ' = |k| × AB · area ' + s + ' → ' + s1 + ' = k² × area'; } },
      li: { aria: 'Line y = ax + b and points with integer x-coordinates', a: 'coefficient a', b: 'intercept b', x: 'x-coordinate x',
        outP: function (f, x, y, q, t) { return f + ' · proportional · at x = ' + x + ': y = ' + y + ', y/x = ' + q + ' = a · f(1), f(2), f(3) = ' + t; },
        outA: function (f, x, y, t, d) { return f + ' · not proportional (b ≠ 0) · at x = ' + x + ': y = ' + y + ' · f(1), f(2), f(3) = ' + t + ' · f(2) − 2 f(1) = ' + d + ' ≠ 0'; },
        x0: 'x = 0: no ratio y/x' }
    }
  });

  /* ------------------------------------------------------------ 1. angles */
  labs['frd-angles'] = function (root) {
    var st = { mode: 'sec', pair: 'alt', th: 65, tilt: 0 };
    var P = { A: [-4, 1], B: [3, 1], C: [-1, 5] };
    var c = ctls(root), box = html('div', {}, root);
    var hint = html('p', { 'class': 'hint' }, box, '');
    var ctlSec = ctls(root), ctlPair = null;
    var svg = frame(root, 400, 280, T.an.aria), out = readout(root);
    var d1 = line(svg, 0, 0, 0, 0, 'curve'), d2 = line(svg, 0, 0, 0, 0, 'curve'), tr = line(svg, 0, 0, 0, 0, 'seg');
    var w1 = svgEl('path', { fill: '#4a90c2', 'fill-opacity': .55, stroke: 'none' }, svg), w2 = svgEl('path', { fill: '#d9822b', 'fill-opacity': .55, stroke: 'none' }, svg);
    var lb = [text(svg, 0, 0, 'd₁'), text(svg, 0, 0, 'd₂')];
    var tri = svgEl('polygon', { 'class': 'tri' }, svg), par = line(svg, 0, 0, 0, 0, 'tangent');
    var ar = [svgEl('path', { fill: '#4a90c2', 'fill-opacity': .55 }, svg), svgEl('path', { fill: '#d9822b', 'fill-opacity': .55 }, svg), svgEl('path', { fill: '#3f9a64', 'fill-opacity': .55 }, svg)];
    var hs = {}, labs3 = {}, ox = 200, oy = 220, s = 22;
    ['A', 'B', 'C'].forEach(function (k) { hs[k] = pt(svg, 'pt', 9, k); hs[k].setAttribute('role', 'img'); labs3[k] = text(svg, 0, 0, k); });
    sel(c, T.an.mode, [['sec', T.an.sec], ['tri', T.an.tri]], 'sec', function (v) { st.mode = v; update(); });
    var selPair = sel(ctlSec, T.an.pair, [['corr', T.an.corr], ['alt', T.an.alt], ['coi', T.an.coi]], 'alt', function (v) { st.pair = v; update(); });
    void selPair; void ctlPair;
    var sTh = slider(ctlSec, T.an.th, 40, 140, 5, 65, function (v) { st.th = v; update(); });
    var sTi = slider(ctlSec, T.an.tilt, -20, 20, 5, 0, function (v) { st.tilt = v; update(); });
    function rad(d) { return d * Math.PI / 180; }
    function updateSec() {
      var th = rad(st.th), dl = rad(st.tilt), P1 = [200, 90], t = 100 / Math.sin(th), P2 = [200 + t * Math.cos(th), 190];
      var ux = Math.cos(th), uy = Math.sin(th);
      setL(d1, 5, 90, 395, 90); setL(d2, P2[0] - 240 * Math.cos(dl), 190 - 240 * Math.sin(dl), P2[0] + 240 * Math.cos(dl), 190 + 240 * Math.sin(dl));
      setL(tr, P1[0] - 60 * ux, 90 - 60 * uy, P2[0] + 60 * ux, 190 + 60 * uy);
      setT(lb[0], 12, 82); setT(lb[1], 12, 206);
      var a0 = 0, a1 = th, b0, b1, r = 30, val2;
      if (st.pair === 'corr') { b0 = dl; b1 = th; val2 = st.th - st.tilt; }
      else if (st.pair === 'alt') { b0 = Math.PI + dl; b1 = th + Math.PI; val2 = st.th - st.tilt; }
      else { b0 = th + Math.PI; b1 = 2 * Math.PI + dl; val2 = 180 - st.th + st.tilt; }
      w1.setAttribute('d', wedgePath(P1[0], P1[1], r, a0, a1)); w2.setAttribute('d', wedgePath(P2[0], P2[1], r, b0, b1));
      var eqv = Math.abs(val2 - st.th) < 1e-9, sup = Math.abs(val2 + st.th - 180) < 1e-9;
      var rel = st.pair === 'coi' ? (sup ? T.an.supp : T.an.diff + ' · ' + T.an.sum180(st.th + val2)) : (eqv ? T.an.equal : T.an.diff);
      out.textContent = T.an.outS(T.an.nm[st.pair], sg(st.th, 0), sg(val2, 0), rel, st.tilt === 0 ? T.an.parY : T.an.parN);
    }
    function ang(V, U, W) { /* angle at V between U and W, as [a0, a1, degrees] in svg orientation */
      var a = Math.atan2(U[1] - V[1], U[0] - V[0]), b = Math.atan2(W[1] - V[1], W[0] - V[0]), d = b - a;
      while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI;
      return d >= 0 ? [a, a + d, d * 180 / Math.PI] : [b, b - d, -d * 180 / Math.PI];
    }
    function updateTri() {
      var XY = {}; ['A', 'B', 'C'].forEach(function (k) { XY[k] = [ox + P[k][0] * s, oy - P[k][1] * s]; setC(hs[k], XY[k][0], XY[k][1]); setT(labs3[k], XY[k][0] + 11, XY[k][1] - 9); });
      tri.setAttribute('points', ['A', 'B', 'C'].map(function (k) { return XY[k].join(','); }).join(' '));
      var cross = (P.B[0] - P.A[0]) * (P.C[1] - P.A[1]) - (P.B[1] - P.A[1]) * (P.C[0] - P.A[0]);
      var dx = XY.B[0] - XY.A[0], dy = XY.B[1] - XY.A[1], n = Math.hypot(dx, dy) || 1;
      setL(par, XY.C[0] - 400 * dx / n, XY.C[1] - 400 * dy / n, XY.C[0] + 400 * dx / n, XY.C[1] + 400 * dy / n);
      if (cross === 0) { ar.forEach(function (e) { e.setAttribute('d', ''); }); out.textContent = T.an.flat; return; }
      var ks = [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B']], v = [];
      ks.forEach(function (q, i) { var g = ang(XY[q[0]], XY[q[1]], XY[q[2]]); ar[i].setAttribute('d', wedgePath(XY[q[0]][0], XY[q[0]][1], 22, g[0], g[1])); v.push(g[2]); });
      out.textContent = T.an.outT(sg(v[0], 1), sg(v[1], 1), sg(v[2], 1), sg(v[0] + v[1] + v[2], 0));
    }
    function update() {
      var sec = st.mode === 'sec';
      [d1, d2, tr, w1, w2, lb[0], lb[1]].forEach(function (e) { e.style.display = sec ? '' : 'none'; });
      [tri, par, ar[0], ar[1], ar[2], hs.A, hs.B, hs.C, labs3.A, labs3.B, labs3.C].forEach(function (e) { e.style.display = sec ? 'none' : ''; });
      ctlSec.style.display = sec ? '' : 'none'; hint.textContent = sec ? '' : T.an.hintT;
      if (sec) updateSec(); else updateTri();
    }
    void sTh; void sTi;
    ['A', 'B', 'C'].forEach(function (k) { latt(svg, hs[k], P[k], [-8, 8, -1, 8], ox, oy, s, update); });
    update();
  };

  /* -------------------------------------------------- 2. symétrie centrale */
  labs['frd-symcentrale'] = function (root) {
    var O = [0, 0], A = [-3, 2], B = [2, 3], ox = 200, oy = 150, s = 24;
    html('p', { 'class': 'hint' }, root, T.sc.hint);
    var svg = frame(root, 400, 300, T.sc.aria), out = readout(root);
    axes(svg, 400, 300, ox, oy, s, [-8, 8], [-6, 6]);
    var poly = svgEl('polygon', { 'class': 'tri' }, svg), d1 = line(svg, 0, 0, 0, 0, 'dash'), d2 = line(svg, 0, 0, 0, 0, 'dash');
    var H = {}, Lb = {}, Im = {}, ImL = {};
    [['O', O], ['A', A], ['B', B]].forEach(function (q) { H[q[0]] = pt(svg, 'pt', 9, q[0]); H[q[0]].setAttribute('role', 'img'); Lb[q[0]] = text(svg, 0, 0, q[0]); });
    ['A′', 'B′'].forEach(function (k) { Im[k] = pt(svg, 'pt2', 6, k); ImL[k] = text(svg, 0, 0, k); });
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    function v(p) { return '(' + sg(p[0], 0) + ' ; ' + sg(p[1], 0) + ')'; }
    function update() {
      var A1 = [2 * O[0] - A[0], 2 * O[1] - A[1]], B1 = [2 * O[0] - B[0], 2 * O[1] - B[1]];
      [['O', O], ['A', A], ['B', B]].forEach(function (q) { setC(H[q[0]], X(q[1][0]), Y(q[1][1])); setT(Lb[q[0]], X(q[1][0]) + 11, Y(q[1][1]) - 9); });
      [['A′', A1], ['B′', B1]].forEach(function (q) { setC(Im[q[0]], X(q[1][0]), Y(q[1][1])); setT(ImL[q[0]], X(q[1][0]) + 10, Y(q[1][1]) - 8); });
      poly.setAttribute('points', [A, B, A1, B1].map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      setL(d1, X(A[0]), Y(A[1]), X(A1[0]), Y(A1[1])); setL(d2, X(B[0]), Y(B[1]), X(B1[0]), Y(B1[1]));
      var ua = [A[0] - O[0], A[1] - O[1]], ub = [B[0] - O[0], B[1] - O[1]];
      var cross = ua[0] * ub[1] - ua[1] * ub[0], dot = ua[0] * ub[0] + ua[1] * ub[1];
      if (cross === 0) { out.textContent = T.sc.flat; return; }
      var eq = ua[0] * ua[0] + ua[1] * ua[1] === ub[0] * ub[0] + ub[1] * ub[1], pe = dot === 0;
      var nat = eq && pe ? T.sc.car : eq ? T.sc.rec : pe ? T.sc.los : T.sc.par;
      out.textContent = T.sc.out(v(O), v(A1), v(B1), sg(Math.hypot(B[0] - A[0], B[1] - A[1]), 2), nat);
    }
    [O, A, B].forEach(function (p, i) { latt(svg, H[['O', 'A', 'B'][i]], p, [-7, 7, -5, 5], ox, oy, s, update); });
    update();
  };

  /* --------------------------------------------------------- 3. repérage */
  labs['frd-repere'] = function (root) {
    var P = { A: [-3, -1], B: [2, 2], C: [-3, 3] }, ox = 200, oy = 150, s = 24;
    html('p', { 'class': 'hint' }, root, T.rp.hint);
    var svg = frame(root, 400, 300, T.rp.aria), out = readout(root);
    axes(svg, 400, 300, ox, oy, s, [-8, 8], [-6, 6]);
    var poly = shape('polygon', { 'class': 'tri' }, svg), legs = shape('polyline', { 'class': 'tangent', fill: 'none' }, svg), mid = pt(svg, 'dot', 4, '');
    var H = {}, Lb = {};
    ['A', 'B', 'C'].forEach(function (k) { H[k] = pt(svg, 'pt', 9, k); H[k].setAttribute('role', 'img'); Lb[k] = text(svg, 0, 0, k); });
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    function update() {
      var A = P.A, B = P.B, C = P.C;
      ['A', 'B', 'C'].forEach(function (k) { setC(H[k], X(P[k][0]), Y(P[k][1])); setT(Lb[k], X(P[k][0]) + 11, Y(P[k][1]) - 9); });
      poly.setAttribute('points', [A, B, C].map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      legs.setAttribute('points', [X(A[0]) + ',' + Y(A[1]), X(B[0]) + ',' + Y(A[1]), X(B[0]) + ',' + Y(B[1])].join(' '));
      setC(mid, X((A[0] + B[0]) / 2), Y((A[1] + B[1]) / 2));
      function d2(p, q) { return (q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1]); }
      var ab = d2(A, B), ac = d2(A, C), bc = d2(B, C);
      var cross = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]), nat;
      if (cross === 0) nat = T.rp.flat;
      else {
        var parts = [];
        if (ab === ac && ac === bc) parts.push(T.rp.eq);
        else { if (ab === ac) parts.push(T.rp.iso + 'A'); if (ab === bc) parts.push(T.rp.iso + 'B'); if (ac === bc) parts.push(T.rp.iso + 'C'); }
        if (ab + ac === bc) parts.push(T.rp.rect + 'A'); if (ab + bc === ac) parts.push(T.rp.rect + 'B'); if (ac + bc === ab) parts.push(T.rp.rect + 'C');
        nat = parts.length ? 'ABC ' + parts.join(T.rp.and) : T.rp.none;
      }
      var m = '(' + sg((A[0] + B[0]) / 2, 1) + ' ; ' + sg((A[1] + B[1]) / 2, 1) + ')';
      out.textContent = T.rp.out(ab, ac, bc, m, nat) + ' · ' + T.rp.ab(prettyRoot(ab), [sg(B[0] - A[0], 0), sg(B[1] - A[1], 0)]);
    }
    ['A', 'B', 'C'].forEach(function (k) { latt(svg, H[k], P[k], [-7, 7, -5, 5], ox, oy, s, update); });
    update();
  };

  /* -------------------------------------------------- 4. diagramme en boîte */
  labs['frd-boite'] = function (root) {
    var SETS = [[4, 5, 6, 7, 8, 8, 9, 10, 11, 12, 13, 14], [2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8], [1, 1, 2, 2, 3, 10, 11, 18, 19, 19, 20, 20]];
    var st = { k: 0, last: 14 };
    var c = ctls(root);
    var svg = frame(root, 400, 190, T.bx.aria), out = readout(root);
    var x0 = 20, u = 6;
    function X(v) { return x0 + v * u; }
    for (var g = 0; g <= 60; g += 10) { line(svg, X(g), 120, X(g), 126, 'axis'); text(svg, X(g), 142, String(g), 'middle'); }
    line(svg, X(0), 120, X(60), 120, 'axis');
    var dots = [], i;
    for (i = 0; i < 12; i++) dots.push(svgEl('circle', { r: 3.5, fill: '#4a90c2', stroke: 'none', 'fill-opacity': .8 }, svg));
    var wh = line(svg, 0, 0, 0, 0, 'curve'), bx = svgEl('rect', { 'class': 'tri', 'stroke-width': 2 }, svg), md = line(svg, 0, 0, 0, 0, 'seg');
    md.setAttribute('stroke-width', 4);
    var sdL = line(svg, 0, 0, 0, 0, 'tangent'), mk = svgEl('path', { fill: '#3f9a64', stroke: 'var(--fg)' }, svg);
    var tq = [text(svg, 0, 0, 'Q₁', 'middle'), text(svg, 0, 0, 'Me', 'middle'), text(svg, 0, 0, 'Q₃', 'middle')];
    text(svg, 22, 175, '▲ ' + T.bx.lm + '   ─ ─ ' + T.bx.sdl);
    sel(c, T.bx.set, [[0, T.bx.s1], [1, T.bx.s2], [2, T.bx.s3]], 0, function (v) { st.k = +v; update(); });
    slider(c, T.bx.last, 0, 60, 1, 14, function (v) { st.last = v; update(); });
    function update() {
      var a = SETS[st.k].slice(); a[11] = Math.max(st.last, a[10]);
      var n = 12, q1 = a[Math.ceil(n / 4) - 1], q3 = a[Math.ceil(3 * n / 4) - 1], me = (a[5] + a[6]) / 2;
      var mean = a.reduce(function (p, q) { return p + q; }, 0) / n, sd = Math.sqrt(a.reduce(function (p, q) { return p + q * q; }, 0) / n - mean * mean);
      a.forEach(function (v, j) { dots[j].setAttribute('cx', X(v)); dots[j].setAttribute('cy', 105 - 6 * (a.slice(0, j).filter(function (w) { return w === v; }).length)); });
      setL(wh, X(a[0]), 60, X(a[11]), 60);
      bx.setAttribute('x', X(q1)); bx.setAttribute('y', 40); bx.setAttribute('width', Math.max(X(q3) - X(q1), 1)); bx.setAttribute('height', 40);
      setL(md, X(me), 40, X(me), 80);
      setL(sdL, X(mean - sd), 90, X(mean + sd), 90);
      var m = X(mean); mk.setAttribute('d', 'M' + m + ' 95L' + (m - 6) + ' 108L' + (m + 6) + ' 108Z');
      setT(tq[0], X(q1), 34); setT(tq[1], X(me), 34); setT(tq[2], X(q3), 34);
      out.textContent = T.bx.out(a[0], q1, sg(me, 1), q3, a[11], q3 - q1, sg(mean, 2), sg(sd, 2));
    }
    update();
  };

  /* ---------------------------------------------- 5. échantillonnage */
  labs['frd-echantillon'] = function (root) {
    var st = { p: 0.5, n: 100, seed: 12345, f: [] };
    function rng() { st.seed = (st.seed + 0x6D2B79F5) | 0; var t = Math.imul(st.seed ^ (st.seed >>> 15), 1 | st.seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    var c = ctls(root);
    html('p', { 'class': 'hint' }, root, T.ec.hint);
    var svg = frame(root, 400, 240, T.ec.aria), out = readout(root);
    var band = svgEl('rect', { fill: '#3f9a64', 'fill-opacity': .18, y: 10, height: 190 }, svg);
    line(svg, 20, 200, 380, 200, 'axis');
    for (var g = 0; g <= 10; g++) { line(svg, 20 + g * 36, 200, 20 + g * 36, 206, 'axis'); text(svg, 20 + g * 36, 222, sg(g / 10, 1), 'middle'); }
    var pl = line(svg, 0, 10, 0, 200, 'dash'), dg = svgEl('g', {}, svg);
    function X(f) { return 20 + 360 * f; }
    function draw() {
      while (dg.firstChild) dg.removeChild(dg.firstChild);
      var lo = st.p - 1 / Math.sqrt(st.n), hi = st.p + 1 / Math.sqrt(st.n), cnt = {}, k = 0;
      band.setAttribute('x', X(lo)); band.setAttribute('width', X(hi) - X(lo));
      setL(pl, X(st.p), 10, X(st.p), 200);
      st.f.forEach(function (f) {
        var b = Math.round(f * 100), h = cnt[b] = (cnt[b] || 0) + 1, inside = f >= lo - 1e-12 && f <= hi + 1e-12;
        if (inside) k++;
        svgEl('circle', { cx: X(b / 100), cy: 196 - (h - 1) * 7, r: 3.2, fill: inside ? '#3f9a64' : '#d9822b', stroke: 'none' }, dg);
      });
      out.textContent = T.ec.out(st.n, sg(st.p, 2), sg(Math.max(lo, 0), 3), sg(Math.min(hi, 1), 3), k);
    }
    function sim() {
      st.f = [];
      for (var i = 0; i < 100; i++) { var h = 0; for (var j = 0; j < st.n; j++) if (rng() < st.p) h++; st.f.push(h / st.n); }
      draw();
    }
    slider(c, T.ec.p, 0.1, 0.9, 0.05, 0.5, function (v) { st.p = v; sim(); });
    sel(c, T.ec.n, [[25, '25'], [100, '100'], [400, '400'], [1600, '1600']], 100, function (v) { st.n = +v; sim(); });
    button(c, T.ec.sim, sim);
    sim();
  };

  /* ---------------------------------------------------- 6. algorithmique */
  labs['frd-algo'] = function (root) {
    var st = { prog: 'euclid', a: 84, b: 36, rate: 3, target: 2000, n: 6, step: 0, trace: [], code: [] };
    var c = ctls(root), c2 = ctls(root);
    var box = html('div', { 'class': 'algo', style: 'display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-start' }, root);
    var pre = html('ol', { 'class': 'code', 'aria-label': T.al.aria, style: 'font-family:monospace;margin:0;padding:.4rem .4rem .4rem 2.4rem;border:1px solid var(--line);border-radius:.4rem;background:var(--card);min-width:16rem' }, box);
    var tab = html('table', { 'class': 'vars', style: 'border-collapse:collapse;font-variant-numeric:tabular-nums' }, box);
    var out = readout(root);
    function V(o) { var s = []; for (var k in o) s.push(k + ' = ' + (typeof o[k] === 'number' ? sg(Math.round(o[k] * 1e6) / 1e6, 2) : o[k])); return s.join(', '); }
    function build() {
      var tr = [], code;
      function push(line, vars, note) { var cp = {}; for (var k in vars) cp[k] = vars[k]; tr.push({ line: line, vars: cp, note: note || '' }); }
      if (st.prog === 'euclid') {
        var a = st.a, b = st.b, r;
        code = ['a = ' + st.a, 'b = ' + st.b, 'while b != 0:', '    r = a % b', '    a = b', '    b = r', 'print(a)'];
        push(1, { a: a }); push(2, { a: a, b: b });
        for (var guard = 0; guard < 60; guard++) {
          push(3, { a: a, b: b }, b !== 0 ? T.al.testY : T.al.testN);
          if (b === 0) break;
          r = a % b; push(4, { a: a, b: b, r: r }); a = b; push(5, { a: a, b: b, r: r }); b = r; push(6, { a: a, b: b, r: r });
        }
        push(7, { a: a, b: b }, '');
        tr[tr.length - 1].res = String(a);
      } else if (st.prog === 'seuil') {
        var cap = 1000, n = 0, q = 1 + st.rate / 100;
        code = ['c = 1000', 'n = 0', 'while c < ' + st.target + ':', '    c = c * ' + sg(q, 2), '    n = n + 1', 'print(n)'];
        push(1, { c: cap }); push(2, { c: cap, n: n });
        for (var g2 = 0; g2 < 400; g2++) {
          push(3, { c: cap, n: n }, cap < st.target ? T.al.testY : T.al.testN);
          if (!(cap < st.target)) break;
          cap = cap * q; push(4, { c: cap, n: n }); n = n + 1; push(5, { c: cap, n: n });
        }
        push(6, { c: cap, n: n }); tr[tr.length - 1].res = String(n);
      } else {
        var s = 0, i;
        code = ['s = 0', 'for i in range(1, ' + (st.n + 1) + '):', '    s = s + i', 'print(s)'];
        push(1, { s: s });
        for (i = 1; i <= st.n; i++) { push(2, { s: s, i: i }); s = s + i; push(3, { s: s, i: i }); }
        push(2, { s: s }, T.al.testN); push(4, { s: s }); tr[tr.length - 1].res = String(s);
      }
      st.trace = tr; st.code = code; st.step = 0; render();
    }
    function render() {
      while (pre.firstChild) pre.removeChild(pre.firstChild);
      var cur = st.step > 0 ? st.trace[st.step - 1] : null;
      st.code.forEach(function (l, i) {
        var li = html('li', { style: 'white-space:pre;' + (cur && cur.line === i + 1 ? 'background:var(--c2);font-weight:700' : '') }, pre, l);
        if (cur && cur.line === i + 1) li.setAttribute('aria-current', 'step');
      });
      while (tab.firstChild) tab.removeChild(tab.firstChild);
      var vars = cur ? cur.vars : {}, thead = html('tr', {}, tab), tb = html('tr', {}, tab), k;
      for (k in vars) {
        html('th', { style: 'border:1px solid var(--line);padding:.2rem .8rem;background:var(--c1)' }, thead, k);
        html('td', { style: 'border:1px solid var(--line);padding:.2rem .8rem;text-align:center' }, tb, typeof vars[k] === 'number' ? sg(Math.round(vars[k] * 1e6) / 1e6, 2) : String(vars[k]));
      }
      var N = st.trace.length;
      out.textContent = T.al.out(st.step, N, cur ? cur.line : '–', cur ? V(cur.vars) + (cur.note ? ' (' + cur.note + ')' : '') : T.al.start, cur && cur.res ? cur.res : '');
    }
    var ctlBox = html('div', { 'class': 'controls' }, c);
    function controls() {
      while (ctlBox.firstChild) ctlBox.removeChild(ctlBox.firstChild);
      if (st.prog === 'euclid') { slider(ctlBox, T.al.a, 1, 200, 1, st.a, function (v) { st.a = v; build(); }); slider(ctlBox, T.al.b, 1, 200, 1, st.b, function (v) { st.b = v; build(); }); }
      else if (st.prog === 'seuil') { slider(ctlBox, T.al.rate, 1, 10, 1, st.rate, function (v) { st.rate = v; build(); }); slider(ctlBox, T.al.target, 1500, 5000, 500, st.target, function (v) { st.target = v; build(); }); }
      else slider(ctlBox, T.al.n, 1, 12, 1, st.n, function (v) { st.n = v; build(); });
    }
    sel(c, T.al.prog, [['euclid', T.al.euclid], ['seuil', T.al.seuil], ['somme', T.al.somme]], 'euclid', function (v) { st.prog = v; controls(); build(); });
    button(c2, T.al.next, function () { if (st.step < st.trace.length) { st.step++; render(); } });
    button(c2, T.al.all, function () { st.step = st.trace.length; render(); });
    button(c2, T.al.reset, function () { st.step = 0; render(); });
    controls(); build();
  };

  /* ------------------------------------------------------------ 7. logique */
  labs['frd-logique'] = function (root) {
    var PR = [
      [function (n) { return n % 6 === 0; }, function (n) { return n % 2 === 0; }],
      [function (n) { if (n < 3) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }, function (n) { return n % 2 === 1; }],
      [function (n) { return (n * n) % 2 === 0; }, function (n) { return n % 2 === 0; }],
      [function (n) { return n % 10 === 5; }, function (n) { return n % 5 === 0; }],
      [function (n) { return n % 3 === 0; }, function (n) { return n % 6 === 0; }],
      [function (n) { return n % 4 === 0; }, function (n) { return n % 8 === 0; }]];
    var st = { k: 0, n: 12 }, c = ctls(root);
    var svg = frame(root, 400, 200, T.lg.aria), out = readout(root), info = html('p', { 'class': 'hint' }, root);
    var cells = [], i;
    for (i = 1; i <= 30; i++) {
      var col = (i - 1) % 10, row = Math.floor((i - 1) / 10);
      var g = svgEl('g', {}, svg);
      cells.push({ c: svgEl('circle', { cx: 25 + col * 38, cy: 35 + row * 50, r: 16, stroke: 'var(--fg)', 'stroke-width': 1 }, g), t: text(g, 25 + col * 38, 40 + row * 50, String(i), 'middle') });
    }
    text(svg, 6, 190, '');
    var leg = [[T.lg.both, '#3f9a64'], [T.lg.onlyP, '#4a90c2'], [T.lg.onlyQ, '#d9822b'], [T.lg.none, 'var(--card)']];
    leg.forEach(function (l, j) { svgEl('rect', { x: 8 + j * 98, y: 176, width: 10, height: 10, fill: l[1], stroke: 'var(--fg)' }, svg); text(svg, 22 + j * 98, 186, l[0]); });
    sel(c, T.lg.pair, T.lg.pairs.map(function (p, j) { return [j, 'P : ' + p[0] + '  →  Q : ' + p[1]]; }), 0, function (v) { st.k = +v; update(); });
    slider(c, T.lg.n, 1, 30, 1, 12, function (v) { st.n = v; update(); });
    function update() {
      var p = PR[st.k][0], q = PR[st.k][1], ce1 = null, ce2 = null, n;
      for (n = 1; n <= 30; n++) {
        var a = p(n), b = q(n);
        if (a && !b && ce1 === null) ce1 = n; if (b && !a && ce2 === null) ce2 = n;
        cells[n - 1].c.setAttribute('fill', a && b ? '#3f9a64' : a ? '#4a90c2' : b ? '#d9822b' : 'var(--card)');
        cells[n - 1].c.setAttribute('stroke-width', n === st.n ? 4 : 1);
      }
      var pp = T.lg.pairs[st.k];
      info.textContent = 'P : ' + pp[0] + ' · Q : ' + pp[1];
      out.textContent = T.lg.out('', T.lg.imp(ce1 === null, ce1), T.lg.rec(ce2 === null, ce2), T.lg.ctr(ce1 === null), T.lg.nval(st.n, p(st.n), q(st.n))).replace(/^ · /, '');
    }
    update();
  };

  /* ---------------------------------------------- 8. patrons et sections */
  labs['frd-patrons'] = function (root) {
    var st = { s: 'box', a: 3, b: 2, c: 1, r: 2, h: 4, k: 5 };
    var c = ctls(root), cs = ctls(root), svg = frame(root, 400, 290, T.pa.aria), out = readout(root);
    var g = svgEl('g', {}, svg);
    function clear() { while (g.firstChild) g.removeChild(g.firstChild); while (cs.firstChild) cs.removeChild(cs.firstChild); }
    function rect(x, y, w, h, cl) { return shape('rect', { x: x, y: y, width: w, height: h, 'class': 'tri', fill: cl || 'rgba(127,127,127,.15)' }, g); }
    function pr(v) { return sg(v, 2); }
    function draw() {
      while (g.firstChild) g.removeChild(g.firstChild);
      var PI = Math.PI, a = st.a, b = st.b, cc = st.c, r = st.r, h = st.h, u;
      if (st.s === 'box') {
        u = Math.min(380 / (a + 2 * cc), 270 / (2 * b + 2 * cc));
        var X0 = (400 - (a + 2 * cc) * u) / 2, Y0 = (290 - (2 * b + 2 * cc) * u) / 2;
        rect(X0 + cc * u, Y0, a * u, cc * u, '#d9822b55'); rect(X0 + cc * u, Y0 + cc * u, a * u, b * u, '#4a90c255');
        rect(X0, Y0 + cc * u, cc * u, b * u, '#3f9a6455'); rect(X0 + (cc + a) * u, Y0 + cc * u, cc * u, b * u, '#3f9a6455');
        rect(X0 + cc * u, Y0 + (cc + b) * u, a * u, cc * u, '#d9822b55'); rect(X0 + cc * u, Y0 + (2 * cc + b) * u, a * u, b * u, '#4a90c255');
        out.textContent = T.pa.outBox(a, b, cc, 2 * (a * b + b * cc + cc * a), a * b * cc);
      } else if (st.s === 'cyl') {
        u = Math.min(380 / (2 * PI * r), 270 / (h + 4 * r));
        var W = 2 * PI * r * u, X1 = (400 - W) / 2, Y1 = (290 - (h + 4 * r) * u) / 2;
        shape('circle', { cx: 200, cy: Y1 + r * u, r: r * u, 'class': 'tri', fill: '#4a90c255' }, g);
        rect(X1, Y1 + 2 * r * u, W, h * u, '#d9822b55');
        shape('circle', { cx: 200, cy: Y1 + (2 * r + h) * u + r * u, r: r * u, 'class': 'tri', fill: '#4a90c255' }, g);
        out.textContent = T.pa.outCyl(r, h, pr(2 * PI * r), pr(2 * PI * r * h), pr(2 * PI * r * (r + h)), pr(PI * r * r * h));
      } else if (st.s === 'cone') {
        var gg = Math.sqrt(r * r + h * h), ang = 2 * PI * r / gg;
        u = Math.min(190 / gg, 255 / (gg + 2 * r + 0.3));
        var cx0 = 200 - Math.max(0, 0) * u, ay = 25;
        var a0 = PI / 2 - ang / 2, a1 = PI / 2 + ang / 2, R = gg * u;
        var x0 = cx0 + R * Math.cos(a0), y0 = ay + R * Math.sin(a0), x1 = cx0 + R * Math.cos(a1), y1 = ay + R * Math.sin(a1);
        shape('path', { d: 'M' + cx0 + ' ' + ay + 'L' + x0 + ' ' + y0 + 'A' + R + ' ' + R + ' 0 ' + (ang > PI ? 1 : 0) + ' 1 ' + x1 + ' ' + y1 + 'Z', 'class': 'tri', fill: '#d9822b55' }, g);
        shape('circle', { cx: cx0, cy: ay + R + r * u + 4, r: r * u, 'class': 'tri', fill: '#4a90c255' }, g);
        out.textContent = T.pa.outCone(r, h, pr(gg), sg(ang * 180 / PI, 1), pr(PI * r * gg), pr(PI * r * (r + gg)), pr(PI * r * r * h / 3));
      } else {
        var R0 = 3, H0 = 6, k = st.k / 10, us = 38, apx = 200, apy = 20, by = apy + H0 * us / 1.2 * 1.0;
        var hh = H0 * us * 0.8, bx = R0 * us * 1.3;
        shape('polygon', { points: apx + ',' + apy + ' ' + (apx - bx) + ',' + (apy + hh) + ' ' + (apx + bx) + ',' + (apy + hh), 'class': 'tri', fill: '#4a90c233' }, g);
        shape('ellipse', { cx: apx, cy: apy + hh, rx: bx, ry: 14, 'class': 'tri', fill: '#4a90c255' }, g);
        var sy = apy + k * hh;
        shape('ellipse', { cx: apx, cy: sy, rx: k * bx, ry: Math.max(k * 14, 1), 'class': 'tri', fill: '#d9822b88' }, g);
        svgEl('line', { x1: apx, y1: apy, x2: apx, y2: apy + hh, 'class': 'dash' }, g);
        void by;
        var A = PI * R0 * R0, V = PI * R0 * R0 * H0 / 3;
        out.textContent = T.pa.outSec(sg(k, 1), sg(k * R0, 2), pr(k * k * A), pr(k * k * k * V), pr(A), pr(V));
      }
    }
    function controls() {
      while (cs.firstChild) cs.removeChild(cs.firstChild);
      function sl(lbl, mn, mx, key) { slider(cs, lbl, mn, mx, 1, st[key], function (v) { st[key] = v; draw(); }); }
      if (st.s === 'box') { sl(T.pa.a, 1, 6, 'a'); sl(T.pa.b, 1, 6, 'b'); sl(T.pa.c, 1, 6, 'c'); }
      else if (st.s === 'cyl') { sl(T.pa.r, 1, 4, 'r'); sl(T.pa.h, 1, 8, 'h'); }
      else if (st.s === 'cone') { sl(T.pa.r, 1, 5, 'r'); sl(T.pa.h, 1, 8, 'h'); }
      else sl(T.pa.k, 1, 10, 'k');
    }
    sel(c, T.pa.solid, [['box', T.pa.box], ['cyl', T.pa.cyl], ['cone', T.pa.cone], ['sec', T.pa.sec]], 'box', function (v) { st.s = v; controls(); draw(); });
    void clear; controls(); draw();
  };

  /* ---------------------------------------- 9. rotations et homothéties */
  labs['frd-transfo'] = function (root) {
    var st = { mode: 'rot', ang: 90, k: 2 }, O = [0, 0], ox = 200, oy = 150, s = 18;
    var TRI = [[2, 1], [5, 1], [2, 3]], nm = ['A', 'B', 'C'];
    var c = ctls(root), cs = ctls(root);
    html('p', { 'class': 'hint' }, root, T.tr.hint);
    var svg = frame(root, 400, 300, T.tr.aria), out = readout(root);
    axes(svg, 400, 300, ox, oy, s, [-11, 11], [-8, 8]);
    var p1 = shape('polygon', { 'class': 'tri' }, svg), p2 = shape('polygon', { 'class': 'tri', fill: 'rgba(217,130,43,.3)' }, svg);
    var r1 = line(svg, 0, 0, 0, 0, 'dash'), r2 = line(svg, 0, 0, 0, 0, 'dash'), hO = pt(svg, 'pt', 9, 'O'); hO.setAttribute('role', 'img');
    var lo = text(svg, 0, 0, 'O'), l1 = nm.map(function (t) { return text(svg, 0, 0, t); }), l2 = nm.map(function (t) { return text(svg, 0, 0, t + '′'); });
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    var slA = null, slK = null;
    function update() {
      var im = TRI.map(function (p) {
        var dx = p[0] - O[0], dy = p[1] - O[1];
        if (st.mode === 'rot') { var t = st.ang * Math.PI / 180; return [O[0] + dx * Math.cos(t) - dy * Math.sin(t), O[1] + dx * Math.sin(t) + dy * Math.cos(t)]; }
        return [O[0] + st.k * dx, O[1] + st.k * dy];
      });
      setC(hO, X(O[0]), Y(O[1])); setT(lo, X(O[0]) + 11, Y(O[1]) - 9);
      p1.setAttribute('points', TRI.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      p2.setAttribute('points', im.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      TRI.forEach(function (p, i) { setT(l1[i], X(p[0]) + 6, Y(p[1]) - 6); setT(l2[i], X(im[i][0]) + 6, Y(im[i][1]) - 6); });
      setL(r1, X(O[0]), Y(O[1]), X(TRI[0][0]), Y(TRI[0][1])); setL(r2, X(O[0]), Y(O[1]), X(im[0][0]), Y(im[0][1]));
      function d(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
      function area(t) { return Math.abs((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0])) / 2; }
      var a0 = area(TRI), a1 = area(im);
      if (st.mode === 'rot') out.textContent = T.tr.outR(sg(st.ang, 0), sg(d(O, TRI[0]), 2), sg(d(O, im[0]), 2), sg(d(TRI[0], TRI[1]), 2), sg(d(im[0], im[1]), 2), sg(a0, 2), sg(a1, 2));
      else out.textContent = T.tr.outH(sg(st.k, 2), sg(d(O, TRI[0]), 2), sg(d(O, im[0]), 2), sg(d(TRI[0], TRI[1]), 2), sg(d(im[0], im[1]), 2), sg(a0, 2), sg(a1, 2));
      cs.firstChild && 0;
    }
    function controls() {
      while (cs.firstChild) cs.removeChild(cs.firstChild);
      if (st.mode === 'rot') slider(cs, T.tr.ang, -180, 180, 15, st.ang, function (v) { st.ang = v; update(); });
      else slider(cs, T.tr.k, -2, 2, 0.25, st.k, function (v) { st.k = v; update(); });
    }
    sel(c, T.tr.mode, [['rot', T.tr.rot], ['hom', T.tr.hom]], 'rot', function (v) { st.mode = v; controls(); update(); });
    void slA; void slK;
    latt(svg, hO, O, [-6, 6, -4, 4], ox, oy, s, update);
    controls(); update();
  };

  /* ---------------------------------------- 10. fonctions linéaires */
  labs['frd-lineaire'] = function (root) {
    var st = { a: 1.5, b: 0, x: 2 }, ox = 200, oy = 150, s = 24;
    var c = ctls(root), svg = frame(root, 400, 300, T.li.aria), out = readout(root);
    axes(svg, 400, 300, ox, oy, s, [-8, 8], [-6, 6]);
    var ln = line(svg, 0, 0, 0, 0, 'curve'), dots = [1, 2, 3].map(function () { return pt(svg, 'pt2', 5, ''); }), cur = pt(svg, 'pt', 7, '');
    var v1 = line(svg, 0, 0, 0, 0, 'dash');
    slider(c, T.li.a, -3, 3, 0.5, 1.5, function (v) { st.a = v; update(); });
    slider(c, T.li.b, -4, 4, 1, 0, function (v) { st.b = v; update(); });
    slider(c, T.li.x, -5, 5, 0.5, 2, function (v) { st.x = v; update(); });
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    function fm(a, b) {
      var f = 'f(x) = ' + (a === 0 ? '' : (a === 1 ? '' : a === -1 ? '−' : sg(a, 1)) + 'x');
      if (b !== 0) f += (a === 0 ? sg(b, 0) : (b > 0 ? ' + ' : ' − ') + sg(Math.abs(b), 0)); else if (a === 0) f += '0';
      return f;
    }
    function update() {
      var a = st.a, b = st.b, x = st.x, f = function (t) { return a * t + b; };
      setL(ln, X(-12), Y(f(-12)), X(12), Y(f(12)));
      dots.forEach(function (d, i) { setC(d, X(i + 1), Y(f(i + 1))); });
      setC(cur, X(x), Y(f(x))); setL(v1, X(x), Y(0), X(x), Y(f(x)));
      var tri = sg(f(1), 1) + ' ; ' + sg(f(2), 1) + ' ; ' + sg(f(3), 1);
      if (b === 0) out.textContent = x === 0 ? T.li.outP(fm(a, b), sg(x, 1), sg(f(x), 1), '–', tri) + ' (' + T.li.x0 + ')' : T.li.outP(fm(a, b), sg(x, 1), sg(f(x), 1), sg(f(x) / x, 2), tri);
      else out.textContent = T.li.outA(fm(a, b), sg(x, 1), sg(f(x), 1), tri, sg(f(2) - 2 * f(1), 1));
    }
    update();
  };
})();
