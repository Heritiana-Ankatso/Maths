// Static site generator. Usage: node build.mjs   (writes ./docs)
import fs from 'node:fs';
import katex from 'katex';
import path from 'node:path';
import { LANGS, LANG_NAMES, LANG_CODES, UI, TRACKS, GROUPS, METHOD } from './content/ui.mjs';
import { LESSONS } from './content/lessons.mjs';

const OUT = process.env.OUT || 'docs';
fs.rmSync(OUT, { recursive: true, force: true });
/* ---- maths typesetting: $…$ inline, $$…$$ display, rendered at build time with KaTeX ---- */
const decode = (t) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&#36;/g, '\\$').replace(/&nbsp;/g, '\u00a0');
let currentPage = '';
/* aligned rows lacking an "&" make KaTeX right-align that row: give every row one */
function fixAligned(t) {
  return t.replace(/\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}/g, (_, body) => {
    const rows = body.split(/\\\\/);
    const has = rows.some((r) => r.includes('&'));
    if (!has) return `\\begin{aligned}${body}\\end{aligned}`;
    return `\\begin{aligned}${rows.map((r) => (r.trim() && !r.includes('&') ? '&' + r.trimStart() : r)).join('\\\\')}\\end{aligned}`;
  });
}
function renderTex(src, display) {
  try {
    return katex.renderToString(fixAligned(decode(src)), { displayMode: display, throwOnError: true, output: 'htmlAndMathml', strict: 'ignore', trust: false });
  } catch (e) {
    console.error(`KaTeX error in ${currentPage}: ${e.message.split('\n')[0]} :: ${src.slice(0, 80)}`);
    process.exitCode = 1;
    return `<span class="texerr">${src}</span>`;
  }
}
const SYM = { '⇒': '\\Rightarrow', '⇐': '\\Leftarrow', '⇔': '\\Leftrightarrow', '∀': '\\forall', '∃': '\\exists', '∈': '\\in', '∉': '\\notin', '≈': '\\approx', '≠': '\\neq', '≤': '\\le', '≥': '\\ge', '∞': '\\infty', '∪': '\\cup', '∩': '\\cap', '⊂': '\\subset', '∅': '\\emptyset', 'ℝ': '\\mathbb{R}', 'ℕ': '\\mathbb{N}', 'ℤ': '\\mathbb{Z}', 'ℚ': '\\mathbb{Q}', 'ℂ': '\\mathbb{C}' };
const SYMRE = new RegExp('[' + Object.keys(SYM).join('') + ']', 'g');
function typeset(h) {
  /* symbols typed as plain characters in prose (outside $…$) are typeset too: the text font lacks many of them */
  h = h.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/).map((part, i) => (i % 2 ? part : part.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, txt) => (tag ? tag : txt.replace(SYMRE, (c) => `$${SYM[c]}$`))))).join('');
  return h.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => `<div class="mathline">${renderTex(m, true)}</div>`)
          .replace(/\$([^$\n]+?)\$([.,;:?!)\u00bb]*)/g, (_, m, pu) => {
            const r = renderTex(m, false);
            /* short formulas stay in one piece and keep their trailing punctuation */
            return m.length <= 22 ? `<span class="nb">${r}${pu}</span>` : (pu ? `${r}\u2060${pu}` : r);
          });
}
const plainTitle = (t) => t.replace(/\$([^$]+)\$/g, (_, m) => m.replace(/\\dots|\\ldots/g, '…').replace(/\\times/g, '×').replace(/\\cdot/g, '·').replace(/\\le(q)?\b/g, '≤').replace(/\\ge(q)?\b/g, '≥').replace(/\\ne(q)?\b/g, '≠').replace(/\\pi/g, 'π').replace(/\\sqrt\{([^}]*)\}/g, '√$1').replace(/\\(?:d?frac)\{([^}]*)\}\{([^}]*)\}/g, '$1/$2').replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\^\{([^}]*)\}/g, '^$1').replace(/_\{([^}]*)\}/g, '_$1').replace(/\\[a-zA-Z]+\s?/g, '').replace(/[{}]/g, ''));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---- registry of pages: key -> { lang -> relative file path } ---- */
const reg = new Map();
function add(key, lang, file) { if (!reg.has(key)) reg.set(key, {}); reg.get(key)[lang] = file; }
for (const l of LANGS) {
  add('home', l, `${l}/index.html`);
  for (const t of TRACKS) add(`track:${t.id}`, l, `${l}/${t.id}/index.html`);
  add('method', l, `${l}/method.html`);
}
for (const ls of LESSONS) for (const l of LANGS) if (ls[l]) add(`lesson:${ls.track}/${ls.id}`, l, `${l}/${ls.track}/${ls.id}.html`);

const rel = (from, to) => { const r = path.relative(path.dirname(from), to).split(path.sep).join('/'); return r || path.basename(to); };


/* ---- design: icons and illustrations (inline SVG, no requests) ---- */
const MARK = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="9" fill="var(--accent)"/><path d="M8 24V9l16 15z" fill="none" stroke="var(--on-accent)" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 19h5v5" fill="none" stroke="var(--on-accent)" stroke-width="2"/><circle cx="23" cy="9" r="3" fill="#f0c15a"/></svg>`;
const FAVICON = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#0c6863"/><path d="M8 24V9l16 15z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><circle cx="23" cy="9" r="3" fill="#f0c15a"/></svg>');
const ic = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const ICONS = {
  francais: ic('<path d="M4 20 12 4l8 16z"/><path d="M4 20h16"/><circle cx="12" cy="14" r="2.2"/>'),
  malagasy: ic('<path d="M12 21v-9"/><path d="M12 12c-4 0-7-2-7-5 3-1 5 0 7 2 2-2 4-3 7-2 0 3-3 5-7 5z"/><path d="M9 21h6"/>'),
  ib: ic('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c3 3 3 14 0 17-3-3-3-14 0-17z"/>'),
  pearson: ic('<path d="M4 4v16h16"/><path d="M6 17c3-13 8-13 10-6 1 3 2 4 3 3"/>'),
  sat: ic('<path d="M5 20l1-4L17 5l3 3L9 19z"/><path d="M15 7l3 3"/>'),
  olympiade: ic('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3"/><path d="M12 13v4M8.5 20h7M10 17h4"/>'),
  universite: ic('<path d="M3 9l9-4 9 4-9 4z"/><path d="M7 11v5c0 1.5 2.5 3 5 3s5-1.500 5-3v-5"/><path d="M21 9v6"/>'),
  free: ic('<path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>'),
  noads: ic('<circle cx="12" cy="12" r="8.500"/><path d="M6 6l12 12"/>'),
  offline: ic('<path d="M5 13a10 10 0 0 1 14 0M8 16a6 6 0 0 1 8 0"/><circle cx="12" cy="19" r="1"/><path d="M4 4l16 16"/>'),
  phone: ic('<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>'),
  search: ic('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>'),
  menu: ic('<path d="M4 7h16M4 12h16M4 17h16"/>')
};
const CHIP_ICONS = ['free', 'noads', 'offline', 'phone'];
const chipIcon = (u, i) => CHIP_ICONS[u.chips.length === 3 && i === 2 ? 3 : i];
const HERO_ART = `<svg class="art" viewBox="0 0 220 160" aria-hidden="true" focusable="false"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 140h190M30 150V20" stroke="var(--mute)" stroke-width="2" opacity=".5"/><path d="M40 130C70 20 110 20 150 130" stroke="var(--accent)" stroke-width="5"/><path d="M110 140V62" stroke="var(--accent2)" stroke-width="3" stroke-dasharray="6 6"/><path d="M130 60l60 60H130z" fill="var(--gold)" fill-opacity=".35" stroke="var(--accent2)" stroke-width="4"/><path d="M130 105h15v15" stroke="var(--accent2)" stroke-width="3"/></g><circle cx="110" cy="62" r="7" fill="var(--accent2)"/><circle cx="60" cy="90" r="6" fill="var(--accent)"/><circle cx="175" cy="40" r="22" fill="none" stroke="var(--s3)" stroke-width="4" opacity=".7"/></svg>`;

/* each figure lives in one bundle: a lesson page loads labs.js plus only the bundle(s) that define its figure */
const LAB_FILES = {};
for (const f of fs.existsSync('assets/labs') ? fs.readdirSync('assets/labs').filter((x) => x.endsWith('.js')).sort() : []) {
  const src = fs.readFileSync(`assets/labs/${f}`, 'utf8');
  for (const m of src.matchAll(/labs(?:\.(\w+)|\[\s*['"]([^'"]+)['"]\s*\])\s*=/g)) (LAB_FILES[m[1] || m[2]] ??= []).push(`assets/labs/${f}`);
}
const SCRIPTS = ['assets/labs.js'];

function layout({ lang, file, key, title, body, scripts = [], desc, crumbNav = '' }) {
  currentPage = file;
  body = typeset(body);
  const u = UI[lang];
  const sw = LANGS.map((l) => {
    const target = reg.get(key)?.[l] || `${l}/index.html`;
    const inner = `<span class="short" aria-hidden="true">${LANG_CODES[l]}</span><span class="long">${LANG_NAMES[l]}</span><span class="sr">${LANG_NAMES[l]}</span>`;
    return l === lang ? `<span aria-current="true" lang="${l}">${inner}</span>` :
      `<a href="${rel(file, target)}" lang="${l}" hreflang="${l}">${inner}</a>`;
  }).join('');
  const home = rel(file, `${lang}/index.html`);
  const links = [[home, u.home], [`${home}#tracks`, u.tracks], [rel(file, `${lang}/method.html`), u.method]];
  const cur = key === 'home' ? 0 : key === 'method' ? 2 : -1;
  const navLinks = links.map(([h, t], i) => `<a href="${h}"${i === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#fbf6ec" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1a2125" media="(prefers-color-scheme: dark)">
<title>${esc(plainTitle(title))} · ${u.site}</title>
<meta name="description" content="${esc(desc || u.intro)}">
<link rel="icon" href="${FAVICON}">
<link rel="preload" href="${rel(file, 'assets/fonts/nunito-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${rel(file, 'assets/katex/katex.min.css')}">
<link rel="stylesheet" href="${rel(file, 'assets/style.css')}">
</head>
<body>
<a class="skip" href="#main">${u.skip}</a>
<header class="site"><div class="wrap">
<a class="brand" href="${home}">${MARK}<b>${u.site}</b><small>${u.tagline}</small></a>
<nav class="main" aria-label="${u.menu}">${navLinks}</nav>
<details class="menu"><summary aria-label="${u.menu}">${ICONS.menu}</summary><nav class="panel" aria-label="${u.menu}">${navLinks}</nav></details>
<nav class="lang" aria-label="Language / Langue / Fiteny">${sw}</nav>
</div></header>
<main id="main"><div class="wrap${crumbNav === 'narrow' ? ' narrow' : ''}">
${body}
</div></main>
<footer><div class="wrap"><p>${u.promise}</p><p>${u.footer}</p></div></footer>
${[...SCRIPTS, ...scripts].map((f) => `<script src="${rel(file, f)}" defer></script>`).join('\n')}
<script>if("serviceWorker"in navigator)addEventListener("load",function(){navigator.serviceWorker.register("${rel(file, 'sw.js')}").catch(function(){})})</script>
</body>
</html>
`;
}
function write(file, html) {
  const p = path.join(OUT, file);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
}
const crumbs = (file, lang, parts) => {
  const u = UI[lang];
  const items = [[u.home, `${lang}/index.html`], ...parts];
  return `<nav class="crumbs" aria-label="${u.crumbs}"><ol>${items.map(([t, href], i) => `<li>${href ? `<a href="${rel(file, href)}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join('')}</ol></nav>`;
};
const notes = (l, track) => {
  const u = UI[l], out = [];
  if (l === 'mg') out.push(u.noteMg);
  if (track === 'francais') out.push(u.noteSylFrance);
  else if (track === 'malagasy') out.push(u.noteSylMadagascar);
  else if (['ib', 'pearson', 'sat'].includes(track)) out.push(u.noteSylIntl);
  return out.length ? `<div class="notice">${out.map((x) => `<p>${x}</p>`).join('')}</div>` : '';
};
const labDiv = (id) => `<div class="lab" data-lab="${id}"></div>`;

/* ---- lesson lists: grouped by level, in the order shown on the track page (also used for previous/next) ---- */
const FR_RANK = [/Sixi[eè]me/, /Cinqui[eè]me/, /Quatri[eè]me/, /Troisi[eè]me/, /Seconde/, /Premi[eè]re/, /Terminale/];
const MG_RANK = [/Primaire|Primary/, /Fototra|Fondamentaux|Fundamentals/, /Coll[eè]ge|Middle/, /Antonony|Interm[eé]diaire|Intermediate/, /Seconde|Grade 10/, /Premi[eè]re|Grade 11/, /Terminale|Grade 12|Final year/];
const rankOf = (list, txt) => { const i = list.findIndex((r) => r.test(txt)); return i < 0 ? list.length : i; };
const topicOf = (txt) => txt.split(' · ')[0].replace(/\s*\([^)]*\)\s*$/, '').trim();
function trackGroups(t, l) {
  const here = LESSONS.filter((ls) => ls.track === t.id && ls[l]);
  const groups = []; // { key, title, items }
  const put = (key, title, ls) => { let g = groups.find((x) => x.key === key); if (!g) groups.push(g = { key, title, items: [] }); g.items.push(ls); };
  for (const ls of here) {
    const txt = ls[l].level;
    if (t.id === 'francais') { const r = rankOf(FR_RANK, txt); put(r, r < FR_RANK.length ? txt.match(FR_RANK[r])[0] : txt, ls); }
    else if (t.id === 'malagasy') { const r = rankOf(MG_RANK, txt); put(r, txt, ls); }
    else { const tp = topicOf(txt); put(tp, tp, ls); }
  }
  if (t.id === 'francais' || t.id === 'malagasy') groups.sort((a, b) => a.key - b.key);
  return groups;
}
const orderCache = new Map();
const lessonOrder = (t, l) => { const k = t.id + l; if (!orderCache.has(k)) orderCache.set(k, trackGroups(t, l).flatMap((g) => g.items)); return orderCache.get(k); };

/* ---- home pages ---- */
const TCOL = ['', 'c2', 'c3', 'c4'];
for (const l of LANGS) {
  const u = UI[l], file = `${l}/index.html`;
  const card = (t, i) => {
    const n = LESSONS.filter((ls) => ls.track === t.id && ls[l]).length;
    const langs = LANGS.filter((x) => LESSONS.some((ls) => ls.track === t.id && ls[x]));
    const tags = langs.map((x) => `<span class="tag" lang="${x}">${LANG_NAMES[x]}</span>`).join('');
    const count = n ? u.lessonCount(n) : `0 · ${u.onlyIn.replace(/[:：]\s*$/, '')}`;
    return `<li class="tcard ${TCOL[i % 4]}"><span class="ico">${ICONS[t.id] || ''}</span><a class="t" href="${rel(file, `${l}/${t.id}/index.html`)}">${esc(t.title[l])}</a><p>${esc(t.desc[l])}</p><p class="count">${n ? count : ''}</p><p class="tags">${tags}</p></li>`;
  };
  let ci = 0;
  const groups = Object.keys(GROUPS).map((g) => `<h3 class="group-h">${esc(GROUPS[g][l])}</h3><ul class="cards">${TRACKS.filter((t) => t.group === g).map((t) => card(t, ci++)).join('')}</ul>`).join('');
  const others = LANGS.filter((x) => x !== l).map((x) => `<a class="btn ghost" href="${rel(file, `${x}/index.html`)}" lang="${x}" hreflang="${x}">${LANG_NAMES[x]}</a>`).join('');
  const st = u.stepsShort;
  const stepsList = [['observe', u.stepsText.observe], ['conjecture', u.stepsText.conjecture], ['formalise', u.stepsText.formalise], ['practice', u.stepsText4.practice]];
  const body = `<section class="hero" aria-labelledby="hero-t">${HERO_ART}
<h1 id="hero-t">${u.heroTitle}</h1>
<p class="lead">${u.intro}</p>
<p><a class="btn" href="#tracks">${u.start} ↓</a></p>
<div class="readin"><span class="lbl2">${u.otherLangs} :</span>${others}</div>
<ul class="chips">${u.chips.map((c, i) => `<li>${ICONS[chipIcon(u, i)]}${c}</li>`).join('')}</ul>
</section>
<h2 id="tracks">${u.tracks}</h2>${groups}
<h2>${u.methodTitle}</h2>
<ol class="steps4">${stepsList.map(([k, d], i) => `<li><span class="n" aria-hidden="true">${i + 1}</span><b>${st[k]}</b><span class="d">${d}</span></li>`).join('')}</ol>
<p><a href="${rel(file, `${l}/method.html`)}">${u.method} →</a></p>
${notes(l, 'x')}`;
  write(file, layout({ lang: l, file, key: 'home', title: u.home, body }));
}

/* ---- root page: language chooser (docs/index.html, and ./index.html for GitHub Pages serving the repo root) ---- */
const chooser = (pre) => `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#fbf6ec" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#1a2125" media="(prefers-color-scheme: dark)">
<title>Isa · Mathématiques · Matematika · Mathematics</title>
<link rel="icon" href="${FAVICON}">
<meta name="claude:search" content="Isa is a free interactive mathematics site in French, Malagasy and English. Pick a language, then follow a track: national and international curricula, Olympiad or university basics. Each lesson lets you manipulate a figure, state a conjecture, then read the proof. Light page with sliders and draggable diagrams.">
<link rel="stylesheet" href="${pre}assets/style.css"></head>
<body><main id="main"><div class="wrap narrow chooser"><section class="hero">${HERO_ART}
<div style="display:flex;justify-content:center">${MARK.replace('<svg ', '<svg width="64" height="64" ')}</div>
<h1>Isa</h1>
<p class="lead">${UI.fr.chooserLead}</p>
<div class="langpick">${LANGS.map((l) => `<a href="${pre}${l}/index.html" lang="${l}" hreflang="${l}">${LANG_NAMES[l]}<small>${{ fr: 'Mathématiques libres', mg: 'Matematika maimaim-poana', en: 'Free mathematics' }[l]}</small></a>`).join('')}</div>
</section></div></main></body></html>
`;
write('index.html', chooser(''));
if (!process.env.OUT) { fs.writeFileSync('index.html', chooser('docs/')); fs.writeFileSync('.nojekyll', ''); }

/* ---- track index + lessons ---- */
for (const t of TRACKS) for (const l of LANGS) {
  const u = UI[l], file = `${l}/${t.id}/index.html`;
  const groups = trackGroups(t, l);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  let body = `${crumbs(file, l, [[t.title[l]]])}<div class="lesson-head"><h1>${esc(t.title[l])}</h1><p class="lead">${esc(t.desc[l])}</p></div>${notes(l, t.id)}`;
  let scripts = [];
  if (total) {
    let idx = 0;
    const multi = groups.length > 1;
    if (total > 8) {
      scripts = ['assets/filter.js'];
      body += `<div class="filter" role="search"><label class="sr" for="lesson-filter">${u.filterLabel}</label>${ICONS.search}<input id="lesson-filter" type="search" placeholder="${esc(u.filterPh)}" autocomplete="off" enterkeyhint="search"></div><p id="no-match" class="nomatch" role="status" hidden>${u.noMatch}</p>`;
    }
    body += groups.map((g) => `<section class="lgroup">${multi ? `<h2>${esc(g.title)} <span class="n">${g.items.length}</span></h2>` : `<h2 class="sr">${u.lessons}</h2>`}<ol class="lessons">${g.items.map((ls) => {
      idx++;
      const lv = ls[l].level;
      return `<li data-lesson><a href="${ls.id}.html"><span class="idx" aria-hidden="true">${idx}</span><span>${esc(ls[l].title)}${multi && lv !== g.title ? `<small>${esc(lv)}</small>` : !multi ? `<small>${esc(lv)}</small>` : ''}</span></a></li>`;
    }).join('')}</ol></section>`).join('');
  } else {
    const others = LANGS.filter((x) => x !== l && LESSONS.some((ls) => ls.track === t.id && ls[x]));
    body += `<p class="notice">${u.onlyIn} ${others.map((x) => `<a href="${rel(file, `${x}/${t.id}/index.html`)}" lang="${x}">${LANG_NAMES[x]}</a>`).join(' · ')}</p>`;
  }
  write(file, layout({ lang: l, file, key: `track:${t.id}`, title: t.title[l], body, scripts, crumbNav: 'narrow' }));
}
const XT = { fr: ['Exemple résolu', 'Erreurs fréquentes', 'À retenir'], mg: ['Ohatra vahaina', 'Fahadisoana mahazatra', 'Tadidio'], en: ['Worked example', 'Common mistakes', 'Key points'] };
const extras = (c, l) => [['example', 0], ['mistakes', 1], ['recap', 2]].filter(([k]) => c[k]).map(([k, i]) => `<aside class="extra extra-${k}"><h3>${XT[l][i]}</h3>${c[k]}</aside>`).join('');
for (const ls of LESSONS) for (const l of LANGS) {
  if (!ls[l]) continue;
  const u = UI[l], c = ls[l], t = TRACKS.find((x) => x.id === ls.track), file = `${l}/${ls.track}/${ls.id}.html`;
  const order = lessonOrder(t, l), pos = order.indexOf(ls);
  const prev = order[pos - 1], next = order[pos + 1];
  const sec = (id, n, inner) => `<section class="step" id="${id}"><h2><span class="num" aria-hidden="true">${n}</span>${u.steps[id]}</h2>${inner}</section>`;
  const stepItems = [['observe', 'observe'], ['conjecture', 'conjecture'], ['formalise', 'formalise'], ...(c.practice ? [['practice', 'practice']] : [])];
  const stepnav = `<nav class="stepnav" aria-label="${u.stepsNav}"><ol style="${stepItems.length === 3 ? 'grid-template-columns:repeat(3,1fr)' : ''}">${stepItems.map(([id, k], i) => `<li><a href="#${id}"><span class="n" aria-hidden="true">${i + 1}</span>${u.stepsShort[k]}</a></li>`).join('')}</ol></nav>`;
  const pn = (prev || next) ? `<nav class="pn" aria-label="${esc(t.title[l])}">${prev ? `<a class="prev" rel="prev" href="${prev.id}.html"><small>← ${u.prev}</small>${esc(prev[l].title)}</a>` : ''}${next ? `<a class="next" rel="next" href="${next.id}.html"><small>${u.next} →</small>${esc(next[l].title)}</a>` : ''}</nav>` : '';
  const body = `${crumbs(file, l, [[t.title[l], `${l}/${t.id}/index.html`], [c.title]])}
<div class="lesson-head"><h1>${esc(c.title)}</h1><p><span class="tag">${u.level}</span>${esc(c.level)}</p></div>
${stepnav}
${sec('observe', 1, c.observe + labDiv(ls.lab))}
${sec('conjecture', 2, c.conjecture)}
${sec('formalise', 3, c.formalise + extras(c, l))}
${c.practice ? `<section class="step" id="practice"><h2><span class="num" aria-hidden="true">4</span>${u.practice}</h2><ol class="exlist">${c.practice.map((q) => `<li class="ex">${q.q.replace(/^(\s*<p>)\s*(?:<b>\s*)?(?:Q\s*)?\d+\s*[.)]\s*(?:<\/b>)?\s*/, '$1')}<details><summary>${u.solution}</summary>${q.a}</details></li>`).join('')}</ol></section>` : ''}
${pn}
${notes(l, ls.track)}
<p><a class="backlink" href="${rel(file, `${l}/${ls.track}/index.html`)}">← ${u.backTrack}</a></p>`;
  write(file, layout({ lang: l, file, key: `lesson:${ls.track}/${ls.id}`, title: c.title, body, scripts: LAB_FILES[ls.lab] || [], crumbNav: 'narrow' }));
}

/* ---- method page ---- */
for (const l of LANGS) {
  const u = UI[l], file = `${l}/method.html`;
  write(file, layout({ lang: l, file, key: 'method', title: u.methodTitle, crumbNav: 'narrow', body: `${crumbs(file, l, [[u.methodTitle]])}<h1>${u.methodTitle}</h1><div class="prose">${METHOD[l]}</div>` }));
}

/* ---- assets ---- */
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.cpSync('assets', path.join(OUT, 'assets'), { recursive: true });
{ /* KaTeX: stylesheet + woff2 fonts only, served from this site */
  const kd = path.join(OUT, 'assets', 'katex'); fs.mkdirSync(path.join(kd, 'fonts'), { recursive: true });
  const src = 'node_modules/katex/dist';
  let css = fs.readFileSync(path.join(src, 'katex.min.css'), 'utf8');
  css = css.replace(/,url\([^)]*\.woff\) format\("woff"\),url\([^)]*\.ttf\) format\("truetype"\)/g, '');
  fs.writeFileSync(path.join(kd, 'katex.min.css'), css);
  for (const f of fs.readdirSync(path.join(src, 'fonts'))) if (f.endsWith('.woff2')) fs.copyFileSync(path.join(src, 'fonts', f), path.join(kd, 'fonts', f));
}
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'sw.js'), `/* offline copy of every page and asset already visited; network first so updates arrive */
const C = 'isa-v${Date.now().toString(36)}';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(C).then((h) => h.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
});
`);

console.log('pages:', fs.readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith('.html')).length);
