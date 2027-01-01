/* Interactive labs. Vanilla JS, no dependencies, no network access. */
(function () {
  'use strict';
  var lang = document.documentElement.lang || 'fr';
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- UI strings ---------- */
  function fmtFor(l) {
    return function (x, d) {
      d = d === undefined ? 2 : d;
      var s = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toString();
      if (s === '-0') s = '0';
      return l === 'en' ? s : s.replace('.', ',');
    };
  }
  var fmt = fmtFor(lang);

  var S = {
    fr: {
      drag: 'Déplacez le point (souris, doigt ou flèches du clavier).',
      line: 'a = 0 : ce n’est plus une parabole mais une droite.',
      r2: 'deux racines', r1: 'une racine double', r0: 'aucune racine réelle',
      parab: function (a, b, c, D, r, v) { return 'Δ = b² − 4ac = ' + D + ' → ' + r + '. Sommet : ' + v + '.'; },
      pythag: function (a, b, A, B, C, c) { return 'a² = ' + A + ' · b² = ' + B + ' · a² + b² = ' + C + ' · c² = ' + c; },
      insc: function (p, o) { return 'Angle inscrit APB = ' + p + '° · angle au centre AOB = ' + o + '°'; },
      angs: function (a, b, c, s) { return 'Angles : ' + a + '° + ' + b + '° + ' + c + '° = ' + s + '°'; },
      fn: 'Fonction', hzero: 'h = 0 : la sécante n’existe pas. Approchez-vous de 0 sans l’atteindre.',
      tang: function (h, m, d) { return 'Pente de la sécante (h = ' + h + ') : ' + m + ' · pente de la tangente : ' + d; },
      r1d: 'Lancer 1 fois', r100: 'Lancer 100 fois', r1000: 'Lancer 1000 fois', reset: 'Effacer',
      dice: function (n, best) { return n === 0 ? 'Aucun lancer pour l’instant. Lancez deux dés !' : n + ' lancers de deux dés. Somme la plus fréquente : ' + best + '. Les points ● montrent la probabilité théorique.'; },
      sumLbl: 'Somme des deux dés', odd: function (n, s) { return s + ' = ' + n + '²'; },
      total: 'Nombre de carrés'
    },
    mg: {
      drag: 'Afindrao ny teboka (totozy, rantsan-tànana, na ny tsipìka amin’ny klavie).',
      line: 'a = 0 : tsy parabola intsony fa tsipika mahitsy.',
      r2: 'fototra roa', r1: 'fototra roa mitovy', r0: 'tsy misy fototra ara-bolatena',
      parab: function (a, b, c, D, r, v) { return 'Δ = b² − 4ac = ' + D + ' → ' + r + '. Tampon-dohany : ' + v + '.'; },
      pythag: function (a, b, A, B, C, c) { return 'a² = ' + A + ' · b² = ' + B + ' · a² + b² = ' + C + ' · c² = ' + c; },
      insc: function (p, o) { return 'Zoro voasoratra APB = ' + p + '° · zoro afovoany AOB = ' + o + '°'; },
      angs: function (a, b, c, s) { return 'Zoro : ' + a + '° + ' + b + '° + ' + c + '° = ' + s + '°'; },
      fn: 'Fiasa', hzero: 'h = 0 : tsy misy ny tsipika manapaka. Manakaiky ny 0 nefa aza tonga mihitsy.',
      tang: function (h, m, d) { return 'Fiolahan’ny tsipika manapaka (h = ' + h + ') : ' + m + ' · fiolahan’ny tangente : ' + d; },
      r1d: 'Manipy indray mandeha', r100: 'Manipy in-100', r1000: 'Manipy in-1000', reset: 'Fafao',
      dice: function (n, best) { return n === 0 ? 'Mbola tsy nisy fanipy. Tsindrio ny bokotra mba hanipy kasa roa !' : 'Fanipy ' + n + ' ny kasa roa. Fitambarana miseho matetika indrindra : ' + best + '. Ny ● dia ny mety hitranga araka ny teoria.'; },
      sumLbl: 'Fitambaran’ny kasa roa', odd: function (n, s) { return s + ' = ' + n + '²'; },
      total: 'Isan’ny efamira'
    },
    en: {
      drag: 'Move the point (mouse, finger or keyboard arrows).',
      line: 'a = 0: this is a straight line, not a parabola.',
      r2: 'two roots', r1: 'one repeated root', r0: 'no real roots',
      parab: function (a, b, c, D, r, v) { return 'Discriminant b² − 4ac = ' + D + ' → ' + r + '. Vertex: ' + v + '.'; },
      pythag: function (a, b, A, B, C, c) { return 'a² = ' + A + ' · b² = ' + B + ' · a² + b² = ' + C + ' · c² = ' + c; },
      insc: function (p, o) { return 'Inscribed angle APB = ' + p + '° · central angle AOB = ' + o + '°'; },
      angs: function (a, b, c, s) { return 'Angles: ' + a + '° + ' + b + '° + ' + c + '° = ' + s + '°'; },
      fn: 'Function', hzero: 'h = 0: the secant does not exist. Get close to 0 without reaching it.',
      tang: function (h, m, d) { return 'Secant slope (h = ' + h + '): ' + m + ' · tangent slope: ' + d; },
      r1d: 'Roll once', r100: 'Roll 100 times', r1000: 'Roll 1000 times', reset: 'Clear',
      dice: function (n, best) { return n === 0 ? 'No rolls yet. Roll two dice!' : n + ' rolls of two dice. Most frequent sum: ' + best + '. The ● dots show the theoretical probability.'; },
      sumLbl: 'Sum of the two dice', odd: function (n, s) { return s + ' = ' + n + '²'; },
      total: 'Number of squares'
    }
  };
  var T = S[lang] || S.fr;

  /* ---------- helpers ---------- */
  function svgEl(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function html(tag, attrs, parent, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  var uid = 0;
  function slider(root, label, min, max, step, val, cb) {
    var id = 'lab-s' + (++uid);
    var wrap = html('div', { 'class': 'ctl' }, root);
    var lab = html('label', { 'for': id }, wrap, label);
    var inp = html('input', { type: 'range', id: id, min: min, max: max, step: step, value: val }, wrap);
    var out = html('output', { 'for': id }, wrap, fmt(+val));
    inp.addEventListener('input', function () { out.textContent = fmt(+inp.value); cb(+inp.value); });
    void lab;
    return { input: inp, out: out };
  }
  function button(root, label, cb) {
    var b = html('button', { type: 'button' }, root, label);
    b.addEventListener('click', cb);
    return b;
  }
  function frame(root, w, h, desc) {
    var svg = svgEl('svg', { viewBox: '0 0 ' + w + ' ' + h, role: 'img', 'aria-label': desc || '', 'class': 'plot' }, root);
    return svg;
  }
  function readout(root) {
    var el = html('p', { 'class': 'readout', role: 'status', 'aria-live': 'polite' }, root);
    /* labs assign a one-line string with " · " between quantities and " → " before conclusions:
       show each quantity unbroken, wrapped as a flowing list, ratios as stacked fractions */
    Object.defineProperty(el, 'textContent', { configurable: true, get: function () { return el.innerText; }, set: function (s) {
      while (el.firstChild) el.removeChild(el.firstChild);
      String(s).split(/\s→\s/).forEach(function (blk, bi) {
        if (bi) { var br = document.createElement('span'); br.className = 'ro-br'; el.appendChild(br); }
        blk.split(/\s·\s/).forEach(function (seg) {
          var sp = document.createElement('span'); sp.className = seg.length > 26 ? 'ro long' : 'ro';
          var m = /^([A-Za-z\u0391-\u03c9']{1,3})\/([A-Za-z\u0391-\u03c9']{1,3})\s*=\s*(.+)$/.exec(seg);
          if (m) {
            sp.innerHTML = '<span class="frac"><span>' + m[1] + '</span><span>' + m[2] + '</span></span>&nbsp;=&nbsp;' + m[3];
          } else { sp.appendChild(document.createTextNode(seg)); }
          el.appendChild(sp);
        });
      });
    } });
    return el;
  }
  function toSvg(svg, e) {
    var pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }
  function drag(svg, handle, onMove, onKey) {
    handle.setAttribute('tabindex', '0');
    handle.style.cursor = 'grab';
    handle.style.touchAction = 'none';
    var hit = null;
    if (handle.tagName.toLowerCase() === 'circle' && window.MutationObserver && handle.parentNode) {
      /* larger invisible touch target (>= 44 px on phones) that follows the visible handle */
      hit = svgEl('circle', { 'class': 'hit', r: 28, 'aria-hidden': 'true' });
      handle.parentNode.insertBefore(hit, handle);
      var sync = function () {
        ['cx', 'cy', 'transform'].forEach(function (a) {
          var v = handle.getAttribute(a);
          if (v === null) hit.removeAttribute(a); else hit.setAttribute(a, v);
        });
      };
      sync();
      new MutationObserver(sync).observe(handle, { attributes: true, attributeFilter: ['cx', 'cy', 'transform'] });
    }
    function start(e) {
      var tgt = e.currentTarget;
      try { tgt.setPointerCapture(e.pointerId); } catch (err) {}
      function mv(ev) { var p = toSvg(svg, ev); onMove(p.x, p.y); }
      function up() {
        tgt.removeEventListener('pointermove', mv); tgt.removeEventListener('pointerup', up);
        tgt.removeEventListener('pointercancel', up);
      }
      tgt.addEventListener('pointermove', mv);
      tgt.addEventListener('pointerup', up);
      tgt.addEventListener('pointercancel', up);
      e.preventDefault();
    }
    handle.addEventListener('pointerdown', start);
    if (hit) { hit.style.touchAction = 'none'; hit.style.cursor = 'grab'; hit.addEventListener('pointerdown', start); }
    handle.addEventListener('keydown', function (e) {
      var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d) { onKey(d[0], d[1]); e.preventDefault(); }
    });
  }
  function line(svg, x1, y1, x2, y2, cls) {
    return svgEl('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': cls || '' }, svg);
  }
  function grid(svg, w, h, ox, oy, sx, sy, xr, yr) {
    for (var x = Math.ceil(xr[0]); x <= xr[1]; x++) line(svg, ox + x * sx, 0, ox + x * sx, h, x === 0 ? 'axis' : 'grid');
    for (var y = Math.ceil(yr[0]); y <= yr[1]; y++) line(svg, 0, oy - y * sy, w, oy - y * sy, y === 0 ? 'axis' : 'grid');
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function deg(r) { return r * 180 / Math.PI; }

  /* ---------- labs ---------- */
  var labs = {};

  labs.parabola = function (root) {
    var st = { a: 1, b: -2, c: -3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, 'y = ax² + bx + c');
    var out = readout(root);
    var W = 400, H = 300, ox = 200, oy = 150, sx = 33.33, sy = 18.75;
    grid(svg, W, H, ox, oy, sx, sy, [-6, 6], [-8, 8]);
    var path = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var rootsG = svgEl('g', {}, svg);
    var vertex = svgEl('circle', { r: 5, 'class': 'pt2' }, svg);
    function update() {
      var a = st.a, b = st.b, c = st.c, d = '';
      for (var x = -6; x <= 6.001; x += 0.1) {
        var y = a * x * x + b * x + c;
        d += (d ? 'L' : 'M') + (ox + x * sx).toFixed(1) + ' ' + (oy - y * sy).toFixed(1);
      }
      path.setAttribute('d', d);
      rootsG.textContent = '';
      if (a === 0) { vertex.setAttribute('cx', -99); out.textContent = T.line; return; }
      var D = b * b - 4 * a * c, vx = -b / (2 * a), vy = a * vx * vx + b * vx + c;
      vertex.setAttribute('cx', ox + vx * sx); vertex.setAttribute('cy', oy - vy * sy);
      var r, txt;
      if (D > 1e-9) {
        r = T.r2; var s = Math.sqrt(D), r1 = (-b - s) / (2 * a), r2 = (-b + s) / (2 * a);
        [r1, r2].forEach(function (x) { svgEl('circle', { cx: ox + x * sx, cy: oy, r: 5, 'class': 'pt' }, rootsG); });
        txt = r + ' (' + fmt(r1) + ' ; ' + fmt(r2) + ')';
      } else if (Math.abs(D) <= 1e-9) {
        r = T.r1; svgEl('circle', { cx: ox + vx * sx, cy: oy, r: 5, 'class': 'pt' }, rootsG); txt = r + ' (' + fmt(vx) + ')';
      } else { r = T.r0; txt = r; }
      out.textContent = T.parab(a, b, c, fmt(D), txt, '(' + fmt(vx) + ' ; ' + fmt(vy) + ')');
    }
    slider(ctl, 'a', -3, 3, 0.25, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', -6, 6, 0.5, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'c', -6, 6, 0.5, st.c, function (v) { st.c = v; update(); });
    update();
  };

  labs.pythag = function (root) {
    var st = { a: 3, b: 4 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 320, 'Pythagoras');
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function poly(pts, cls, label, lx, ly) {
      svgEl('polygon', { points: pts.map(function (p) { return p.join(','); }).join(' '), 'class': cls }, g);
      if (label) { var t = svgEl('text', { x: lx, y: ly, 'class': 'lbl', 'text-anchor': 'middle' }, g); t.textContent = label; }
    }
    function update() {
      var a = st.a, b = st.b, c = Math.sqrt(a * a + b * b);
      /* maths coords: C=(0,0), A=(b,0), B=(0,a). Squares outward. */
      var minX = -a, maxX = a + b, minY = -b, maxY = a + b;
      var k = Math.min(360 / (maxX - minX), 280 / (maxY - minY));
      var offx = 20 - minX * k + (360 - (maxX - minX) * k) / 2, offy = 20 + maxY * k + (280 - (maxY - minY) * k) / 2;
      function P(x, y) { return [(offx + x * k).toFixed(1), (offy - y * k).toFixed(1)]; }
      g.textContent = '';
      poly([P(0, 0), P(b, 0), P(b, -b), P(0, -b)], 'sq1', 'b²', +P(b / 2, -b / 2)[0], +P(b / 2, -b / 2)[1]);
      poly([P(0, 0), P(0, a), P(-a, a), P(-a, 0)], 'sq2', 'a²', +P(-a / 2, a / 2)[0], +P(-a / 2, a / 2)[1]);
      poly([P(b, 0), P(0, a), P(a, a + b), P(a + b, b)], 'sq3', 'c²', +P((a + b) / 2 + 0, (a + b) / 2)[0], +P((a + b) / 2, (a + b) / 2)[1]);
      poly([P(0, 0), P(b, 0), P(0, a)], 'tri');
      var r = function (x) { return fmt(x, 2); };
      out.textContent = T.pythag(a, b, r(a * a), r(b * b), r(a * a + b * b), r(c * c));
    }
    slider(ctl, 'a', 1, 8, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', 1, 8, 0.5, st.b, function (v) { st.b = v; update(); });
    update();
  };

  labs.inscribed = function (root) {
    html('p', { 'class': 'hint' }, root, T.drag);
    var svg = frame(root, 400, 300, 'Inscribed angle');
    var out = readout(root);
    var cx = 200, cy = 150, R = 110, thA = 215, thB = 325, thP = 90;
    function pos(t) { var r = t * Math.PI / 180; return [cx + R * Math.cos(r), cy - R * Math.sin(r)]; }
    svgEl('circle', { cx: cx, cy: cy, r: R, 'class': 'circ' }, svg);
    var A = pos(thA), B = pos(thB);
    var lOA = line(svg, cx, cy, A[0], A[1], 'dash'), lOB = line(svg, cx, cy, B[0], B[1], 'dash');
    var lPA = line(svg, 0, 0, 0, 0, 'seg'), lPB = line(svg, 0, 0, 0, 0, 'seg');
    svgEl('circle', { cx: cx, cy: cy, r: 3, 'class': 'dot' }, svg);
    function label(t, x, y) { var e = svgEl('text', { x: x, y: y, 'class': 'lbl' }, svg); e.textContent = t; return e; }
    label('O', cx + 6, cy - 6); label('A', A[0] - 16, A[1] + 16); label('B', B[0] + 6, B[1] + 16);
    svgEl('circle', { cx: A[0], cy: A[1], r: 4, 'class': 'dot' }, svg);
    svgEl('circle', { cx: B[0], cy: B[1], r: 4, 'class': 'dot' }, svg);
    var P = svgEl('circle', { r: 9, 'class': 'pt', 'aria-label': 'P' }, svg);
    var lp = label('P', 0, 0);
    function update() {
      var p = pos(thP);
      P.setAttribute('cx', p[0]); P.setAttribute('cy', p[1]);
      lp.setAttribute('x', p[0] + 12); lp.setAttribute('y', p[1] - 10);
      lPA.setAttribute('x1', p[0]); lPA.setAttribute('y1', p[1]); lPA.setAttribute('x2', A[0]); lPA.setAttribute('y2', A[1]);
      lPB.setAttribute('x1', p[0]); lPB.setAttribute('y1', p[1]); lPB.setAttribute('x2', B[0]); lPB.setAttribute('y2', B[1]);
      var ux = A[0] - p[0], uy = A[1] - p[1], vx = B[0] - p[0], vy = B[1] - p[1];
      var ang = deg(Math.acos((ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy))));
      var ox = A[0] - cx, oy = A[1] - cy, qx = B[0] - cx, qy = B[1] - cy;
      var cen = deg(Math.acos((ox * qx + oy * qy) / (R * R)));
      out.textContent = T.insc(fmt(ang, 1), fmt(cen, 1));
    }
    function setFrom(x, y) {
      thP = deg(Math.atan2(cy - y, x - cx));
      if (Math.abs(thP - thA) < 3 || Math.abs(thP - thB) < 3 || Math.abs(thP - thA + 360) < 3) return;
      update();
    }
    drag(svg, P, setFrom, function (dx) { var n = thP - dx * 3; if (Math.abs(n - thA) > 4 && Math.abs(n - thB) > 4) { thP = n; update(); } });
    update();
  };

  labs.angles = function (root) {
    html('p', { 'class': 'hint' }, root, T.drag);
    var svg = frame(root, 400, 300, 'Triangle');
    var out = readout(root);
    var V = [[70, 240], [330, 220], [170, 50]], names = ['A', 'B', 'C'];
    var poly = svgEl('polygon', { 'class': 'tri' }, svg);
    var labels = [0, 1, 2].map(function () { return svgEl('text', { 'class': 'lbl', 'text-anchor': 'middle' }, svg); });
    var handles = V.map(function (v, i) {
      var h = svgEl('circle', { r: 9, 'class': 'pt', 'aria-label': names[i] }, svg);
      drag(svg, h, function (x, y) { V[i] = [clamp(x, 10, 390), clamp(y, 10, 290)]; update(); },
        function (dx, dy) { V[i] = [clamp(V[i][0] + dx * 6, 10, 390), clamp(V[i][1] + dy * 6, 10, 290)]; update(); });
      return h;
    });
    function update() {
      poly.setAttribute('points', V.map(function (v) { return v.join(','); }).join(' '));
      var angs = [];
      for (var i = 0; i < 3; i++) {
        var p = V[i], q = V[(i + 1) % 3], r = V[(i + 2) % 3];
        var u = [q[0] - p[0], q[1] - p[1]], w = [r[0] - p[0], r[1] - p[1]];
        var lu = Math.hypot(u[0], u[1]) || 1, lw = Math.hypot(w[0], w[1]) || 1;
        var cs = clamp((u[0] * w[0] + u[1] * w[1]) / (lu * lw), -1, 1);
        angs.push(deg(Math.acos(cs)));
        var bx = u[0] / lu + w[0] / lw, by = u[1] / lu + w[1] / lw, bl = Math.hypot(bx, by) || 1;
        handles[i].setAttribute('cx', p[0]); handles[i].setAttribute('cy', p[1]);
        labels[i].setAttribute('x', p[0] + 34 * bx / bl); labels[i].setAttribute('y', p[1] + 34 * by / bl + 4);
        labels[i].textContent = Math.round(angs[i]) + '°';
      }
      out.textContent = T.angs(fmt(angs[0], 1), fmt(angs[1], 1), fmt(angs[2], 1), fmt(angs[0] + angs[1] + angs[2], 1));
    }
    update();
  };

  labs.tangent = function (root) {
    var funcs = {
      'x²': { f: function (x) { return x * x; }, d: function (x) { return 2 * x; } },
      'x³/4': { f: function (x) { return x * x * x / 4; }, d: function (x) { return 3 * x * x / 4; } },
      'sin x': { f: Math.sin, d: Math.cos }
    };
    var st = { fn: 'x²', x0: 1, h: 1.5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'lab-fn' }, wrap, T.fn);
    var sel = html('select', { id: 'lab-fn' }, wrap);
    Object.keys(funcs).forEach(function (k) { html('option', { value: k }, sel, 'f(x) = ' + k); });
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    var svg = frame(root, 400, 300, 'Secant and tangent');
    var out = readout(root);
    var ox = 200, oy = 200, sx = 50, sy = 25;
    grid(svg, 400, 300, ox, oy, sx, sy, [-4, 4], [-8, 4]);
    var curve = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var tl = line(svg, 0, 0, 0, 0, 'tangent'), sl = line(svg, 0, 0, 0, 0, 'seg');
    var p0 = svgEl('circle', { r: 5, 'class': 'pt' }, svg), p1 = svgEl('circle', { r: 5, 'class': 'pt2' }, svg);
    function X(x) { return ox + x * sx; } function Y(y) { return oy - y * sy; }
    function update() {
      var F = funcs[st.fn], d = '';
      for (var x = -4; x <= 4.001; x += 0.05) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(F.f(x)).toFixed(1);
      curve.setAttribute('d', d);
      var f0 = F.f(st.x0), m0 = F.d(st.x0);
      tl.setAttribute('x1', X(-4)); tl.setAttribute('y1', Y(f0 + m0 * (-4 - st.x0)));
      tl.setAttribute('x2', X(4)); tl.setAttribute('y2', Y(f0 + m0 * (4 - st.x0)));
      p0.setAttribute('cx', X(st.x0)); p0.setAttribute('cy', Y(f0));
      if (Math.abs(st.h) < 0.005) { sl.setAttribute('x1', -9); sl.setAttribute('x2', -9); p1.setAttribute('cx', -99); out.textContent = T.hzero; return; }
      var x1 = st.x0 + st.h, f1 = F.f(x1), m = (f1 - f0) / st.h;
      sl.setAttribute('x1', X(-4)); sl.setAttribute('y1', Y(f0 + m * (-4 - st.x0)));
      sl.setAttribute('x2', X(4)); sl.setAttribute('y2', Y(f0 + m * (4 - st.x0)));
      p1.setAttribute('cx', X(x1)); p1.setAttribute('cy', Y(f1));
      out.textContent = T.tang(fmt(st.h), fmt(m, 4), fmt(m0, 4));
    }
    slider(ctl, 'x₀', -3, 3, 0.1, st.x0, function (v) { st.x0 = v; update(); });
    slider(ctl, 'h', -2, 2, 0.01, st.h, function (v) { st.h = v; update(); });
    update();
  };

  labs.dice = function (root) {
    var counts = [], total = 0, i;
    for (i = 0; i <= 12; i++) counts.push(0);
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 240, T.sumLbl);
    var out = readout(root);
    var bars = [], dots = [];
    for (i = 2; i <= 12; i++) {
      var x = 20 + (i - 2) * 33;
      bars.push(svgEl('rect', { x: x, width: 26, 'class': 'bar' }, svg));
      dots.push(svgEl('circle', { cx: x + 13, r: 5, 'class': 'pt2' }, svg));
      var t = svgEl('text', { x: x + 13, y: 232, 'class': 'lbl', 'text-anchor': 'middle' }, svg); t.textContent = i;
    }
    line(svg, 10, 210, 390, 210, 'axis');
    function roll(n) { for (var k = 0; k < n; k++) { counts[1 + Math.ceil(Math.random() * 6) + Math.ceil(Math.random() * 6) - 1]++; total++; } update(); }
    function update() {
      var max = 0.2, best = 2;
      for (var s = 2; s <= 12; s++) { if (total && counts[s] / total > max) max = counts[s] / total * 1.1; if (counts[s] > counts[best]) best = s; }
      for (s = 2; s <= 12; s++) {
        var fr = total ? counts[s] / total : 0, h = fr / max * 190;
        bars[s - 2].setAttribute('y', 210 - h); bars[s - 2].setAttribute('height', h);
        dots[s - 2].setAttribute('cy', 210 - (6 - Math.abs(s - 7)) / 36 / max * 190);
      }
      out.textContent = T.dice(total, best);
    }
    button(ctl, T.r1d, function () { roll(1); });
    button(ctl, T.r100, function () { roll(100); });
    button(ctl, T.r1000, function () { roll(1000); });
    button(ctl, T.reset, function () { counts = counts.map(function () { return 0; }); total = 0; update(); });
    update();
  };

  labs.oddsquare = function (root) {
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, '1 + 3 + 5 + … = n²');
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update(n) {
      g.textContent = '';
      var cell = Math.min(270 / n, 40), x0 = 200 - n * cell / 2, y0 = 150 - n * cell / 2;
      for (var i = 1; i <= n; i++) for (var j = 1; j <= n; j++) {
        var k = Math.max(i, j);
        svgEl('rect', { x: x0 + (j - 1) * cell, y: y0 + (i - 1) * cell, width: cell, height: cell, 'class': 'layer' + (k % 2) }, g);
      }
      var terms = [];
      for (var t = 1; t <= n; t++) terms.push(2 * t - 1);
      out.textContent = terms.join(' + ') + ' = ' + T.odd(n, n * n) + ' · ' + T.total + ' : ' + n * n;
    }
    slider(ctl, 'n', 1, 12, 1, 5, update);
    update(5);
  };

  /* Other files (assets/labs/*.js) add labs through window.IsaLabs. */
  window.IsaLabs = {
    labs: labs, lang: lang, fmt: fmt, svgEl: svgEl, html: html, slider: slider, button: button,
    frame: frame, readout: readout, toSvg: toSvg, drag: drag, line: line, grid: grid, clamp: clamp, deg: deg,
    /* pick the strings of the current language: IsaLabs.t({fr:{..},mg:{..},en:{..}}) */
    t: function (d) { return d[lang] || d.en || d.fr; }
  };

  function boot() {
    var nodes = document.querySelectorAll('[data-lab]');
    for (var i = 0; i < nodes.length; i++) {
      var name = nodes[i].getAttribute('data-lab');
      if (labs[name] && !nodes[i].hasAttribute('data-ready')) { nodes[i].setAttribute('data-ready', '1'); labs[name](nodes[i]); }
    }
  }
  document.addEventListener('DOMContentLoaded', boot);
})();
