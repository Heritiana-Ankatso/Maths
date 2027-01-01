/* Figures of the Malagasy arithmetic lessons (prefix mgd-). Vanilla JS, no network, no storage, no eval. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame, readout = L.readout,
    line = L.line, fmt = L.fmt, clamp = L.clamp, t = L.t, labs = L.labs;

  function nf(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }
  function text(svg, s, x, y, anchor, size, cls) {
    var e = svgEl('text', { x: x, y: y, 'class': cls || 'lbl', 'text-anchor': anchor || 'middle' }, svg);
    if (size) e.style.fontSize = size + 'px';
    e.textContent = s; return e;
  }
  function rect(g, x, y, w, h, cls, fill) {
    var r = svgEl('rect', { x: x, y: y, width: Math.max(0, w), height: Math.max(0, h), 'class': cls || '' }, g);
    if (fill) r.style.fill = fill;
    return r;
  }
  function stroke(e, color, w, dash) { e.style.stroke = color; e.style.strokeWidth = w || 2; if (dash) e.style.strokeDasharray = dash; return e; }
  function digits(n, len) { var s = String(n); while (s.length < len) s = '0' + s; return s.split('').map(Number); }

  /* ---------- 1. place value ---------- */
  labs['mgd-place'] = function (root) {
    var T = t({
      fr: { m: 'Millions (0 à 9)', th: 'Partie « mille » (0 à 999)', u: 'Partie « unités » (0 à 999)', alt: 'Tableau de numération de 7 colonnes : unités à millions',
        names: ['millions', 'c. de mille', 'd. de mille', 'mille', 'centaines', 'dizaines', 'unités'],
        out: function (n, ex) { return 'Nombre : ' + n + ' = ' + ex; }, zero: 'Nombre : 0' },
      mg: { m: 'Tapitrisa (0 ka hatramin’ny 9)', th: 'Ampahany « arivo » (0 ka hatramin’ny 999)', u: 'Ampahany « ray » (0 ka hatramin’ny 999)', alt: 'Tabilao misy tsanganana 7 : ray ka hatramin’ny tapitrisa',
        names: ['tapitrisa', 'hetsy', 'alina', 'arivo', 'zato', 'folo', 'ray'],
        out: function (n, ex) { return 'Isa : ' + n + ' = ' + ex; }, zero: 'Isa : 0' },
      en: { m: 'Millions (0 to 9)', th: '“Thousands” part (0 to 999)', u: '“Ones” part (0 to 999)', alt: 'Place-value table with 7 columns: ones to millions',
        names: ['millions', '100 000s', '10 000s', 'thousands', 'hundreds', 'tens', 'ones'],
        out: function (n, ex) { return 'Number: ' + n + ' = ' + ex; }, zero: 'Number: 0' }
    });
    var st = { m: 4, th: 82, u: 359 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 170;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var n = st.m * 1000000 + st.th * 1000 + st.u;
      var d = digits(n, 7), w = 54, x0 = 11, lead = true, parts = [];
      for (var i = 0; i < 7; i++) {
        var pw = Math.pow(10, 6 - i), cx = x0 + i * w + w / 2;
        rect(g, x0 + i * w + 2, 30, w - 4, 70, i < 1 ? 'layer1' : (i < 4 ? 'layer0' : 'layer1'), 'none').style.stroke = 'var(--mute)';
        text(g, nf(pw), cx, 20, 'middle', 11);
        text(g, T.names[i], cx, 124, 'middle', 10);
        if (d[i] !== 0) lead = false;
        var dg = text(g, String(d[i]), cx, 78, 'middle', 38);
        if (lead && i < 6) dg.style.opacity = '0.25';
        if (d[i] !== 0) parts.push(d[i] * pw === pw ? nf(pw) : d[i] + '×' + nf(pw));
      }
      out.textContent = n === 0 ? T.zero : T.out(nf(n), parts.join(' + '));
    }
    slider(ctl, T.m, 0, 9, 1, st.m, function (v) { st.m = v; update(); });
    slider(ctl, T.th, 0, 999, 1, st.th, function (v) { st.th = v; update(); });
    slider(ctl, T.u, 0, 999, 1, st.u, function (v) { st.u = v; update(); });
    update();
  };

  /* ---------- 2. column addition / subtraction ---------- */
  labs['mgd-addsub'] = function (root) {
    var T = t({
      fr: { a: 'Premier nombre', b: 'Deuxième nombre', add: 'Addition', sub: 'Soustraction', alt: 'Opération posée en colonnes avec les retenues',
        ret: 'retenues', emp: 'emprunts',
        oa: function (a, b, r, c) { return nf(a) + ' + ' + nf(b) + ' = ' + nf(r) + ' · ' + c + ' retenue(s)'; },
        os: function (a, b, r, c) { return nf(a) + ' − ' + nf(b) + ' = ' + nf(r) + ' · ' + c + ' emprunt(s) (le plus grand nombre est placé en haut)'; } },
      mg: { a: 'Isa voalohany', b: 'Isa faharoa', add: 'Fanampiana', sub: 'Fanalana', alt: 'Fanaovana an-tsanganana misy ny retenue',
        ret: 'retenue', emp: 'findrana',
        oa: function (a, b, r, c) { return nf(a) + ' + ' + nf(b) + ' = ' + nf(r) + ' · retenue : ' + c; },
        os: function (a, b, r, c) { return nf(a) + ' − ' + nf(b) + ' = ' + nf(r) + ' · findrana : ' + c + ' (ny isa lehibe kokoa no apetraka eny ambony)'; } },
      en: { a: 'First number', b: 'Second number', add: 'Addition', sub: 'Subtraction', alt: 'Column arithmetic with carries',
        ret: 'carries', emp: 'borrows',
        oa: function (a, b, r, c) { return nf(a) + ' + ' + nf(b) + ' = ' + nf(r) + ' · ' + c + ' carry(ies)'; },
        os: function (a, b, r, c) { return nf(a) + ' − ' + nf(b) + ' = ' + nf(r) + ' · ' + c + ' borrow(s) (the larger number is on top)'; } }
    });
    var st = { a: 478, b: 365, sub: false };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 230;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var top = st.a, bot = st.b;
      if (st.sub && bot > top) { top = st.b; bot = st.a; }
      var da = digits(top, 5), db = digits(bot, 5), res = [0, 0, 0, 0, 0], mark = [0, 0, 0, 0, 0], cnt = 0, c = 0, i, v, extra = 0;
      for (i = 4; i >= 0; i--) {
        if (!st.sub) {
          v = da[i] + db[i] + c; res[i] = v % 10; c = v >= 10 ? 1 : 0; mark[i] = c; if (c) cnt++;
        } else {
          v = da[i] - c - db[i];
          if (v < 0) { v += 10; c = 1; cnt++; } else c = 0;
          res[i] = v; mark[i] = c;
        }
      }
      if (!st.sub && c) extra = 1;
      var total = Number((extra ? '1' : '') + res.join(''));
      var x0 = 130, w = 48, y = [50, 100, 150, 200];
      var lead = true, first = function (arr, i2) { for (var k = 0; k < i2; k++) if (arr[k] !== 0) return false; return true; };
      text(g, st.sub ? '−' : '+', x0 - 40, y[1], 'middle', 34);
      line(g, x0 - 60, 118, x0 + 5 * w + 5, 118, 'axis');
      for (i = 0; i < 5; i++) {
        var cx = x0 + i * w + w / 2;
        if (mark[i] && i > 0) {
          var m = text(g, '1', x0 + (i - 1) * w + w / 2, 28, 'middle', 16);
          m.style.fill = 'var(--accent2)'; m.style.fontWeight = '700';
        }
        var e1 = text(g, String(da[i]), cx, y[0] + 20, 'middle', 32); if (first(da, i) && i < 4) e1.style.opacity = '0.12';
        var e2 = text(g, String(db[i]), cx, y[1] + 12, 'middle', 32); if (first(db, i) && i < 4) e2.style.opacity = '0.12';
        var e3 = text(g, String(res[i]), cx, y[2] + 24, 'middle', 32);
        e3.style.fill = 'var(--ok)'; if (first(res, i) && i < 4 && !extra) e3.style.opacity = '0.12';
      }
      if (extra) { var e4 = text(g, '1', x0 - w / 2 + w / 2 - 0, y[2] + 24, 'middle', 32); e4.style.fill = 'var(--ok)'; }
      text(g, st.sub ? T.emp : T.ret, 8, 28, 'start', 13).style.fill = 'var(--accent2)';
      lead = lead && true; void lead;
      out.textContent = st.sub ? T.os(top, bot, total, cnt) : T.oa(top, bot, total, cnt);
    }
    slider(ctl, T.a, 0, 9999, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, 0, 9999, 1, st.b, function (v) { st.b = v; update(); });
    var bar = html('div', { 'class': 'ctl' }, ctl);
    button(bar, T.add, function () { st.sub = false; update(); });
    button(bar, T.sub, function () { st.sub = true; update(); });
    update();
  };

  /* ---------- 3. multiplication: area model ---------- */
  labs['mgd-mult'] = function (root) {
    var T = t({
      fr: { a: 'Premier facteur (1 à 99)', b: 'Deuxième facteur (1 à 99)', alt: 'Rectangle découpé en quatre parties : dizaines et unités de chaque facteur',
        out: function (a, b, p, s) { return a + ' × ' + b + ' = ' + p + ' = ' + s; } },
      mg: { a: 'Isa voalohany (1 ka hatramin’ny 99)', b: 'Isa faharoa (1 ka hatramin’ny 99)', alt: 'Efatra-zoro mahitsizoro zarazaraina efatra : folo sy ray an’ny isa tsirairay',
        out: function (a, b, p, s) { return a + ' × ' + b + ' = ' + p + ' = ' + s; } },
      en: { a: 'First factor (1 to 99)', b: 'Second factor (1 to 99)', alt: 'Rectangle cut into four parts: tens and ones of each factor',
        out: function (a, b, p, s) { return a + ' × ' + b + ' = ' + p + ' = ' + s; } }
    });
    var st = { a: 23, b: 14 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 330, k = 3, ox = 60, oy = 30;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var a1 = Math.floor(st.a / 10) * 10, a0 = st.a % 10, b1 = Math.floor(st.b / 10) * 10, b0 = st.b % 10;
      var xs = [[0, a1], [a1, a0]], ys = [[0, b1], [b1, b0]], terms = [], fills = ['#4a90c2', '#d9822b', '#2d7a4f', '#8a6bbf'];
      for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) {
        var w = xs[i][1], h = ys[j][1];
        if (w > 0 && h > 0) {
          var r = rect(g, ox + xs[i][0] * k, oy + ys[j][0] * k, w * k, h * k, '', fills[j * 2 + i]);
          r.style.opacity = '0.55'; r.style.stroke = 'var(--fg)';
          var fs = Math.min(16, Math.max(8, Math.min(w * k / 5, h * k / 1.6)));
          text(g, w * h, ox + (xs[i][0] + w / 2) * k, oy + (ys[j][0] + h / 2) * k + fs / 3, 'middle', fs);
          terms.push(w * h);
        }
      }
      text(g, a1 > 0 ? a1 : '', ox + a1 * k / 2, oy - 8, 'middle', 13);
      text(g, a0 > 0 ? a0 : '', ox + (a1 + a0 / 2) * k, oy - 8, 'middle', 13);
      text(g, b1 > 0 ? b1 : '', ox - 6, oy + b1 * k / 2 + 4, 'end', 13);
      text(g, b0 > 0 ? b0 : '', ox - 6, oy + (b1 + b0 / 2) * k + 4, 'end', 13);
      out.textContent = T.out(st.a, st.b, st.a * st.b, terms.join(' + '));
    }
    slider(ctl, T.a, 1, 99, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, 1, 99, 1, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---------- 4. Euclidean division ---------- */
  labs['mgd-div'] = function (root) {
    var T = t({
      fr: { a: 'Dividende a (0 à 100)', b: 'Diviseur b (1 à 12)', alt: 'Cases alignées par groupes de b ; le reste est en rouge',
        out: function (a, b, q, r) { return a + ' = ' + b + ' × ' + q + ' + ' + r + ' · quotient ' + q + ', reste ' + r + ' (0 ≤ ' + r + ' < ' + b + ')'; } },
      mg: { a: 'Isa zaraina a (0 ka hatramin’ny 100)', b: 'Mpzara b (1 ka hatramin’ny 12)', alt: 'Efajoro voasokajy isaky ny b ; mena ny sisa',
        out: function (a, b, q, r) { return a + ' = ' + b + ' × ' + q + ' + ' + r + ' · quotient ' + q + ', sisa ' + r + ' (0 ≤ ' + r + ' < ' + b + ')'; } },
      en: { a: 'Dividend a (0 to 100)', b: 'Divisor b (1 to 12)', alt: 'Cells in groups of b; the remainder is in red',
        out: function (a, b, q, r) { return a + ' = ' + b + ' × ' + q + ' + ' + r + ' · quotient ' + q + ', remainder ' + r + ' (0 ≤ ' + r + ' < ' + b + ')'; } }
    });
    var st = { a: 47, b: 6 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 150, per = 25, cw = 15;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var q = Math.floor(st.a / st.b), r = st.a % st.b;
      for (var i = 0; i < st.a; i++) {
        var row = Math.floor(i / per), col = i % per, grp = Math.floor(i / st.b);
        var rc = rect(g, 12 + col * cw, 10 + row * (cw + 8), cw - 2, cw - 2, '', i >= st.b * q ? '#c0392b' : (grp % 2 ? '#d9822b' : '#4a90c2'));
        rc.style.stroke = 'var(--bg)';
      }
      out.textContent = T.out(st.a, st.b, q, r);
    }
    slider(ctl, T.a, 0, 100, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, 1, 12, 1, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---------- 5. measures ---------- */
  labs['mgd-units'] = function (root) {
    var T = t({
      fr: { q: ['Longueur (km → m)', 'Masse (kg → g)', 'Contenance (L → mL)'], v: 'Valeur dans la grande unité', alt: 'Barre graduée de 0 à 10 dans la grande unité',
        big: ['km', 'kg', 'L'], small: ['m', 'g', 'mL'],
        ctx: ['route entre deux villages', 'sac de riz', 'bidon d’eau'],
        out: function (v, b, s, bu, su, c) { return c + ' : ' + v + ' ' + bu + ' = ' + s + ' ' + su + ' (× 1 000). Retour : ' + s + ' ' + su + ' ÷ 1 000 = ' + v + ' ' + bu + '.'; } },
      mg: { q: ['Halavana (km → m)', 'Lanja (kg → g)', 'Habe-rano (L → mL)'], v: 'Sanda amin’ny singa lehibe', alt: 'Tsipika misy tondro avy amin’ny 0 hatramin’ny 10 amin’ny singa lehibe',
        big: ['km', 'kg', 'L'], small: ['m', 'g', 'mL'],
        ctx: ['lalana eo amin’ny tanàna roa', 'gony vary', 'bidon rano'],
        out: function (v, b, s, bu, su, c) { return c + ' : ' + v + ' ' + bu + ' = ' + s + ' ' + su + ' (× 1 000). Miverina : ' + s + ' ' + su + ' ÷ 1 000 = ' + v + ' ' + bu + '.'; } },
      en: { q: ['Length (km → m)', 'Mass (kg → g)', 'Capacity (L → mL)'], v: 'Value in the big unit', alt: 'Scale from 0 to 10 in the big unit',
        big: ['km', 'kg', 'L'], small: ['m', 'g', 'mL'],
        ctx: ['road between two villages', 'sack of rice', 'water can'],
        out: function (v, b, s, bu, su, c) { return c + ': ' + v + ' ' + bu + ' = ' + s + ' ' + su + ' (× 1 000). Back: ' + s + ' ' + su + ' ÷ 1 000 = ' + v + ' ' + bu + '.'; } }
    });
    var st = { q: 0, v: 2.5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 110;
    var bar = html('div', { 'class': 'ctl' }, ctl);
    T.q.forEach(function (lab, i) { button(bar, lab, function () { st.q = i; update(); }); });
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var v = st.v, s = Math.round(v * 100) * 10;
      rect(g, 20, 30, 360, 24, '', 'none').style.stroke = 'var(--mute)';
      rect(g, 20, 30, 36 * v, 24, '', ['#4a90c2', '#d9822b', '#2d7a4f'][st.q]).style.opacity = '0.7';
      for (var i = 0; i <= 10; i++) { line(g, 20 + 36 * i, 54, 20 + 36 * i, 62, 'axis'); text(g, String(i), 20 + 36 * i, 78, 'middle', 12); }
      text(g, T.big[st.q], 390, 96, 'end', 12);
      out.textContent = T.out(fmt(v), '', nf(s), T.big[st.q], T.small[st.q], T.ctx[st.q]);
    }
    var sl = slider(ctl, T.v, 0, 10, 0.05, st.v, function (v) { st.v = v; update(); });
    void sl;
    update();
  };

  /* ---------- 6. time and money ---------- */
  labs['mgd-timemoney'] = function (root) {
    var T = t({
      fr: { h: 'Heure de départ', m: 'Minutes de départ', d: 'Durée (minutes)', p: 'Prix unitaire (Ar)', n: 'Quantité', pay: 'Somme donnée (Ar)',
        alt: 'Deux horloges (départ et arrivée) et une barre montrant le prix, la somme donnée et la monnaie',
        ot: function (s, d, e, day) { return 'Départ ' + s + ' + durée ' + d + ' = arrivée ' + e + (day ? ' (le lendemain)' : '') + '.'; },
        om: function (tot, pay, ch) { return ch >= 0 ? 'Prix total ' + nf(tot) + ' Ar · donné ' + nf(pay) + ' Ar · monnaie à rendre ' + nf(ch) + ' Ar.' : 'Prix total ' + nf(tot) + ' Ar · donné ' + nf(pay) + ' Ar · il manque ' + nf(-ch) + ' Ar.'; },
        lp: 'Prix', lg: 'Donné', a: 'départ', b: 'arrivée', hm: function (h, m) { return h + ' h ' + (m < 10 ? '0' : '') + m; }, dur: function (d) { return Math.floor(d / 60) + ' h ' + (d % 60) + ' min'; } },
      mg: { h: 'Ora hiainana', m: 'Minitra hiainana', d: 'Faharetana (minitra)', p: 'Vidiny isaky ny iray (Ar)', n: 'Isa', pay: 'Vola omena (Ar)',
        alt: 'Famantaranandro roa (fiaingana sy fahatongavana) sy tsipika mampiseho ny vidiny, ny vola omena ary ny vola averina',
        ot: function (s, d, e, day) { return 'Fiaingana ' + s + ' + faharetana ' + d + ' = fahatongavana ' + e + (day ? ' (nyampitso)' : '') + '.'; },
        om: function (tot, pay, ch) { return ch >= 0 ? 'Vidiny rehetra ' + nf(tot) + ' Ar · omena ' + nf(pay) + ' Ar · vola averina ' + nf(ch) + ' Ar.' : 'Vidiny rehetra ' + nf(tot) + ' Ar · omena ' + nf(pay) + ' Ar · tsy ampy ' + nf(-ch) + ' Ar.'; },
        lp: 'Vidiny', lg: 'Omena', a: 'fiaingana', b: 'fahatongavana', hm: function (h, m) { return h + ' ora ' + (m < 10 ? '0' : '') + m; }, dur: function (d) { return Math.floor(d / 60) + ' ora ' + (d % 60) + ' min'; } },
      en: { h: 'Start hour', m: 'Start minutes', d: 'Duration (minutes)', p: 'Unit price (Ar)', n: 'Quantity', pay: 'Amount given (Ar)',
        alt: 'Two clocks (start and arrival) and a bar showing the price, the amount given and the change',
        ot: function (s, d, e, day) { return 'Start ' + s + ' + duration ' + d + ' = arrival ' + e + (day ? ' (next day)' : '') + '.'; },
        om: function (tot, pay, ch) { return ch >= 0 ? 'Total price ' + nf(tot) + ' Ar · given ' + nf(pay) + ' Ar · change ' + nf(ch) + ' Ar.' : 'Total price ' + nf(tot) + ' Ar · given ' + nf(pay) + ' Ar · ' + nf(-ch) + ' Ar short.'; },
        lp: 'Price', lg: 'Given', a: 'start', b: 'arrival', hm: function (h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }, dur: function (d) { return Math.floor(d / 60) + ' h ' + (d % 60) + ' min'; } }
    });
    var st = { h: 7, m: 45, d: 170, p: 2800, n: 3, pay: 10000 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 240;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function clock(cx, cy, r, h, m, label) {
      var c = svgEl('circle', { cx: cx, cy: cy, r: r, fill: 'none' }, g); c.style.stroke = 'var(--mute)'; c.style.strokeWidth = 2;
      for (var i = 0; i < 12; i++) {
        var a = i * Math.PI / 6;
        line(g, cx + (r - 6) * Math.sin(a), cy - (r - 6) * Math.cos(a), cx + r * Math.sin(a), cy - r * Math.cos(a), 'axis');
      }
      var am = m * Math.PI / 30, ah = ((h % 12) + m / 60) * Math.PI / 6;
      stroke(line(g, cx, cy, cx + (r - 8) * Math.sin(am), cy - (r - 8) * Math.cos(am), ''), 'var(--accent2)', 2);
      stroke(line(g, cx, cy, cx + (r - 22) * Math.sin(ah), cy - (r - 22) * Math.cos(ah), ''), 'var(--fg)', 4);
      text(g, label, cx, cy + r + 18, 'middle', 13);
    }
    function update() {
      g.textContent = '';
      var s = st.h * 60 + st.m, e = s + st.d, day = e >= 1440, e2 = e % 1440;
      var eh = Math.floor(e2 / 60), em = e2 % 60;
      clock(90, 70, 52, st.h, st.m, T.a + ' ' + T.hm(st.h, st.m));
      clock(250, 70, 52, eh, em, T.b + ' ' + T.hm(eh, em));
      var tot = st.p * st.n, ch = st.pay - tot, sc = 340 / 40000;
      text(g, '→', 170, 76, 'middle', 24);
      text(g, T.dur(st.d), 170, 158, 'middle', 12);
      var r1 = rect(g, 30, 168, Math.min(tot, 40000) * sc, 20, '', '#4a90c2'); r1.style.opacity = '0.75';
      var r2 = rect(g, 30, 196, Math.min(Math.max(st.pay, 0), 40000) * sc, 20, '', ch >= 0 ? '#2d7a4f' : '#c0392b'); r2.style.opacity = '0.75';
      text(g, T.lp + ' ' + nf(tot) + ' Ar', 34, 183, 'start', 12); text(g, T.lg + ' ' + nf(st.pay) + ' Ar', 34, 211, 'start', 12);
      out.textContent = T.ot(T.hm(st.h, st.m), T.dur(st.d), T.hm(eh, em), day) + ' ' + T.om(tot, st.pay, ch);
    }
    slider(ctl, T.h, 0, 23, 1, st.h, function (v) { st.h = v; update(); });
    slider(ctl, T.m, 0, 59, 5, st.m, function (v) { st.m = v; update(); });
    slider(ctl, T.d, 0, 600, 5, st.d, function (v) { st.d = v; update(); });
    slider(ctl, T.p, 500, 5000, 100, st.p, function (v) { st.p = v; update(); });
    slider(ctl, T.n, 1, 10, 1, st.n, function (v) { st.n = v; update(); });
    slider(ctl, T.pay, 0, 20000, 500, st.pay, function (v) { st.pay = v; update(); });
    update();
  };

  /* ---------- 7. sieve ---------- */
  labs['mgd-sieve'] = function (root) {
    var T = t({
      fr: { s: 'Étape du crible (0 à 4)', alt: 'Grille des nombres de 1 à 100 ; les multiples barrés sont grisés',
        o0: function (k) { return 'Étape 0 : aucun nombre barré. Candidats (2 à 100) : ' + k + '.'; },
        o: function (i, p, k, c) { return 'Étape ' + i + ' : on barre les multiples de ' + p + ' (sauf ' + p + '). Il reste ' + k + ' candidats (2 à 100)' + (i === 4 ? ' : ce sont les ' + c + ' nombres premiers ≤ 100.' : '.'); } },
      mg: { s: 'Dingana amin’ny sivana (0 ka hatramin’ny 4)', alt: 'Tabilao misy ny isa 1 ka hatramin’ny 100 ; ny maromaro voasava dia miloko fotsy-mainty',
        o0: function (k) { return 'Dingana 0 : tsy misy isa voasava. Isa mbola mety (2 ka hatramin’ny 100) : ' + k + '.'; },
        o: function (i, p, k, c) { return 'Dingana ' + i + ' : savaina ny maromaron’ny ' + p + ' (afa-tsy ny ' + p + '). Mijanona ' + k + ' isa mbola mety (2 ka hatramin’ny 100)' + (i === 4 ? ' : ireo no isa voalohany ' + c + ' ≤ 100.' : '.'); } },
      en: { s: 'Sieve step (0 to 4)', alt: 'Grid of the numbers 1 to 100; struck multiples are greyed',
        o0: function (k) { return 'Step 0: nothing struck out. Candidates (2 to 100): ' + k + '.'; },
        o: function (i, p, k, c) { return 'Step ' + i + ': strike the multiples of ' + p + ' (except ' + p + '). ' + k + ' candidates remain (2 to 100)' + (i === 4 ? ': these are the ' + c + ' primes up to 100.' : '.'); } }
    });
    var st = { s: 0 }, P = [2, 3, 5, 7];
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 330;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var left = 0, i, n;
      for (n = 1; n <= 100; n++) {
        var crossed = false, isP = false;
        for (i = 0; i < st.s; i++) if (n % P[i] === 0 && n !== P[i]) crossed = true;
        for (i = 0; i < st.s; i++) if (n === P[i]) isP = true;
        if (n > 1 && !crossed) left++;
        var col = (n - 1) % 10, row = Math.floor((n - 1) / 10);
        var r = rect(g, 10 + col * 38, 8 + row * 32, 36, 30, '', n === 1 || crossed ? 'none' : (isP ? '#2d7a4f' : '#4a90c2'));
        r.style.stroke = 'var(--line)'; r.style.opacity = n === 1 || crossed ? '1' : '0.45';
        var tx = text(g, String(n), 28 + col * 38, 28 + row * 32, 'middle', 14);
        if (n === 1 || crossed) tx.style.opacity = '0.3';
      }
      out.textContent = st.s === 0 ? T.o0(left) : T.o(st.s, P[st.s - 1], left, left);
    }
    slider(ctl, T.s, 0, 4, 1, st.s, function (v) { st.s = v; update(); });
    update();
  };

  /* ---------- 8. linear function ---------- */
  labs['mgd-linear'] = function (root) {
    var T = t({
      fr: { a: 'Coefficient a', x: 'Valeur de x', alt: 'Graphique de f(x) = ax : une droite passant par l’origine',
        out: function (a, x, y, y2, q) { return 'f(x) = ' + a + 'x · f(' + x + ') = ' + y + ' · f(' + fmt(2 * x) + ') = ' + y2 + ' = 2 × ' + y + (q === null ? ' · x = 0 : f(0) = 0, le point (0 ; 0) est sur la droite.' : ' · f(x) ÷ x = ' + q + ' = a'); } },
      mg: { a: 'Coefficient a', x: 'Sanda an’ny x', alt: 'Sary an’ny f(x) = ax : tsipika mahitsy mandalo ny (0 ; 0)',
        out: function (a, x, y, y2, q) { return 'f(x) = ' + a + 'x · f(' + x + ') = ' + y + ' · f(' + fmt(2 * x) + ') = ' + y2 + ' = 2 × ' + y + (q === null ? ' · x = 0 : f(0) = 0, eo amin’ny tsipika ny teboka (0 ; 0).' : ' · f(x) ÷ x = ' + q + ' = a'); } },
      en: { a: 'Coefficient a', x: 'Value of x', alt: 'Graph of f(x) = ax: a line through the origin',
        out: function (a, x, y, y2, q) { return 'f(x) = ' + a + 'x · f(' + x + ') = ' + y + ' · f(' + fmt(2 * x) + ') = ' + y2 + ' = 2 × ' + y + (q === null ? ' · x = 0: f(0) = 0, the point (0, 0) is on the line.' : ' · f(x) ÷ x = ' + q + ' = a'); } }
    });
    var st = { a: 2, x: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 320, ox = 200, oy = 160, kx = 32, ky = 15;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return ox + x * kx; } function Y(y) { return oy - y * ky; }
    function update() {
      g.textContent = '';
      var i;
      for (i = -6; i <= 6; i++) line(g, X(i), 0, X(i), H, i === 0 ? 'axis' : 'grid');
      for (i = -10; i <= 10; i++) line(g, 0, Y(i), W, Y(i), i === 0 ? 'axis' : 'grid');
      text(g, 'x', W - 8, oy - 6, 'end', 13); text(g, 'y', ox + 10, 12, 'start', 13);
      var ymax = 10.5, xe = st.a === 0 ? 6 : Math.min(6, ymax / Math.abs(st.a));
      line(g, X(-xe), Y(-st.a * xe), X(xe), Y(st.a * xe), 'curve');
      var y = st.a * st.x, y2 = st.a * 2 * st.x;
      line(g, X(st.x), Y(0), X(st.x), Y(y), 'dash');
      line(g, X(0), Y(y), X(st.x), Y(y), 'dash');
      svgEl('circle', { cx: X(st.x), cy: Y(y), r: 6, 'class': 'pt' }, g);
      if (Math.abs(y2) <= 10 && Math.abs(2 * st.x) <= 6) svgEl('circle', { cx: X(2 * st.x), cy: Y(y2), r: 6, 'class': 'pt2' }, g);
      out.textContent = T.out(fmt(st.a), fmt(st.x), fmt(y), fmt(y2), st.x === 0 ? null : fmt(y / st.x));
    }
    slider(ctl, T.a, -3, 3, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.x, -5, 5, 0.5, st.x, function (v) { st.x = v; update(); });
    update();
  };

  /* ---------- 9. rotation ---------- */
  labs['mgd-rotation'] = function (root) {
    var T = t({
      fr: { ang: 'Angle (degrés)', ccw: 'Sens inverse des aiguilles d’une montre', cw: 'Sens des aiguilles d’une montre', q: '90°', h: '180°',
        alt: 'Une figure en forme de F et son image par la rotation de centre O',
        kinds: ['angle nul', 'angle aigu', 'angle droit', 'angle obtus', 'angle plat', 'angle rentrant', 'tour complet'],
        dirs: ['sens inverse des aiguilles', 'sens des aiguilles'],
        out: function (a, d, k, pt, img, tu) { return 'Rotation de ' + a + '° (' + d + ') · ' + k + ' · ' + tu + ' · P(3 ; 1) devient P′' + img; } },
      mg: { ang: 'Zoro (degre)', ccw: 'Mifanohitra amin’ny fihodinan’ny fanondro ora', cw: 'Araka ny fihodinan’ny fanondro ora', q: '90°', h: '180°',
        alt: 'Endrika F iray sy ny sarin’izy rehefa hodinina manodidina ny afovoany O',
        kinds: ['zoro 0', 'zoro somary kely (aigu)', 'zoro mahitsy', 'zoro lehibe (obtus)', 'zoro fisaka', 'zoro mihoatra ny 180°', 'fihodinana iray manontolo'],
        dirs: ['mifanohitra amin’ny fanondro ora', 'araka ny fanondro ora'],
        out: function (a, d, k, pt, img, tu) { return 'Fihodinana ' + a + '° (' + d + ') · ' + k + ' · ' + tu + ' · ny P(3 ; 1) dia lasa P′' + img; } },
      en: { ang: 'Angle (degrees)', ccw: 'Anticlockwise', cw: 'Clockwise', q: '90°', h: '180°',
        alt: 'An F-shaped figure and its image under the rotation about the centre O',
        kinds: ['zero angle', 'acute angle', 'right angle', 'obtuse angle', 'straight angle', 'reflex angle', 'full turn'],
        dirs: ['anticlockwise', 'clockwise'],
        out: function (a, d, k, pt, img, tu) { return 'Rotation by ' + a + '° (' + d + ') · ' + k + ' · ' + tu + ' · P(3, 1) goes to P′' + img; } }
    });
    T.turns = { fr: function (a) { return fmt(a / 90, 2) + ' quart(s) de tour'; }, mg: function (a) { return fmt(a / 90, 2) + ' ampahefatry ny fihodinana'; }, en: function (a) { return fmt(a / 90, 2) + ' quarter-turn(s)'; } };
    var lang = L.lang;
    var tf = T.turns[lang] || T.turns.en;
    var st = { a: 90, cw: false };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 320, ox = 200, oy = 160, k = 30;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var F = [[1, 1], [3, 1], [3, 1.6], [1.7, 1.6], [1.7, 2.1], [2.6, 2.1], [2.6, 2.7], [1.7, 2.7], [1.7, 3.5], [1, 3.5]];
    function rot(p, deg) { var r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
    function pts(arr) { return arr.map(function (p) { return (ox + p[0] * k).toFixed(1) + ',' + (oy - p[1] * k).toFixed(1); }).join(' '); }
    function update() {
      g.textContent = '';
      var i, a = st.cw ? -st.a : st.a;
      for (i = -6; i <= 6; i++) line(g, ox + i * k, 0, ox + i * k, H, i === 0 ? 'axis' : 'grid');
      for (i = -5; i <= 5; i++) line(g, 0, oy - i * k, W, oy - i * k, i === 0 ? 'axis' : 'grid');
      var f0 = svgEl('polygon', { points: pts(F) }, g); f0.style.fill = 'none'; f0.style.stroke = 'var(--mute)'; f0.style.strokeDasharray = '5 4';
      var f1 = svgEl('polygon', { points: pts(F.map(function (p) { return rot(p, a); })) }, g); f1.style.fill = '#d9822b'; f1.style.fillOpacity = '0.5'; f1.style.stroke = 'var(--accent2)'; f1.style.strokeWidth = 2;
      var P = [3, 1], Q = rot(P, a);
      svgEl('circle', { cx: ox + P[0] * k, cy: oy - P[1] * k, r: 5, 'class': 'pt2' }, g);
      svgEl('circle', { cx: ox + Q[0] * k, cy: oy - Q[1] * k, r: 5, 'class': 'pt' }, g);
      text(g, 'P', ox + P[0] * k + 8, oy - P[1] * k - 6, 'start', 13); text(g, 'P′', ox + Q[0] * k + 8, oy - Q[1] * k - 6, 'start', 13);
      svgEl('circle', { cx: ox, cy: oy, r: 4, fill: 'var(--fg)' }, g); text(g, 'O', ox - 8, oy + 16, 'end', 13);
      var kind = st.a === 0 ? 0 : st.a < 90 ? 1 : st.a === 90 ? 2 : st.a < 180 ? 3 : st.a === 180 ? 4 : st.a < 360 ? 5 : 6;
      var qx = Math.abs(Q[0]) < 1e-9 ? 0 : Q[0], qy = Math.abs(Q[1]) < 1e-9 ? 0 : Q[1];
      out.textContent = T.out(st.a, T.dirs[st.cw ? 1 : 0], T.kinds[kind], '', ' (' + fmt(qx) + ' ; ' + fmt(qy) + ')', tf(st.a));
    }
    var s = slider(ctl, T.ang, 0, 360, 15, st.a, function (v) { st.a = v; update(); });
    var bar = html('div', { 'class': 'ctl' }, ctl);
    button(bar, T.q, function () { st.a = 90; s.input.value = 90; s.out.textContent = '90'; update(); });
    button(bar, T.h, function () { st.a = 180; s.input.value = 180; s.out.textContent = '180'; update(); });
    button(bar, T.ccw, function () { st.cw = false; update(); });
    button(bar, T.cw, function () { st.cw = true; update(); });
    update();
  };

  /* ---------- 10. area under x^2 ---------- */
  labs['mgd-integral'] = function (root) {
    var T = t({
      fr: { b: 'Borne b', n: 'Nombre de rectangles n', alt: 'Courbe de x² entre 0 et b avec des rectangles sous la courbe (bleu) et au-dessus (contour)',
        out: function (n, b, lo, up, ex) { return 'n = ' + n + ' rectangles sur [0 ; ' + b + '] · somme par défaut = ' + lo + ' · somme par excès = ' + up + ' · aire exacte b³/3 = ' + ex + ' · écart = b³/n'; } },
      mg: { b: 'Sisin-tany b', n: 'Isan’ny efatra-zoro mahitsizoro n', alt: 'Courbe an’ny x² eo anelanelan’ny 0 sy b misy efatra-zoro mahitsizoro ambanin’ny courbe (manga) sy ambonin’ny courbe (sisiny)',
        out: function (n, b, lo, up, ex) { return 'n = ' + n + ' efatra-zoro eo amin’ny [0 ; ' + b + '] · fitambarana ambany = ' + lo + ' · fitambarana ambony = ' + up + ' · velarana marina b³/3 = ' + ex + ' · elanelana = b³/n'; } },
      en: { b: 'Upper limit b', n: 'Number of rectangles n', alt: 'Curve of x² between 0 and b with rectangles under the curve (blue) and over it (outline)',
        out: function (n, b, lo, up, ex) { return 'n = ' + n + ' rectangles on [0, ' + b + '] · lower sum = ' + lo + ' · upper sum = ' + up + ' · exact area b³/3 = ' + ex + ' · gap = b³/n'; } }
    });
    var st = { b: 3, n: 6 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var W = 400, H = 300, ox = 40, oy = 270, kx = 100, ky = 27;
    var svg = frame(root, W, H, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function X(x) { return ox + x * kx; } function Y(y) { return oy - y * ky; }
    function update() {
      g.textContent = '';
      var i, b = st.b, n = st.n, w = b / n, lo = 0, up = 0;
      for (i = 0; i <= 3; i++) line(g, X(i), 10, X(i), oy, i === 0 ? 'axis' : 'grid');
      for (i = 0; i <= 9; i++) line(g, ox, Y(i), ox + 3.2 * kx, Y(i), i === 0 ? 'axis' : 'grid');
      for (i = 0; i < n; i++) {
        var x0 = i * w, x1 = (i + 1) * w;
        lo += w * x0 * x0; up += w * x1 * x1;
        var up_r = rect(g, X(x0), Y(x1 * x1), w * kx, x1 * x1 * ky, '', 'none'); up_r.style.stroke = 'var(--accent2)'; up_r.style.strokeWidth = 1.2;
        var lo_r = rect(g, X(x0), Y(x0 * x0), w * kx, x0 * x0 * ky, '', '#4a90c2'); lo_r.style.opacity = '0.55'; lo_r.style.stroke = 'var(--bg)';
      }
      var d = '';
      for (i = 0; i <= 120; i++) { var x = b * i / 120; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(x * x).toFixed(1) + ' '; }
      svgEl('path', { d: d, fill: 'none', 'class': 'curve' }, g);
      text(g, 'y = x²', X(b) - 4, Y(b * b) - 8, 'end', 13);
      out.textContent = T.out(n, fmt(b), fmt(lo, 3), fmt(up, 3), fmt(b * b * b / 3, 3));
    }
    slider(ctl, T.b, 1, 3, 0.5, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.n, 1, 40, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };
})();
