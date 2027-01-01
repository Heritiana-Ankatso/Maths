// Static site generator. Usage: node build.mjs   (writes ./docs)
import fs from 'node:fs';
import katex from 'katex';
import path from 'node:path';
import { LANGS, LANG_NAMES, UI, TRACKS, GROUPS, METHOD } from './content/ui.mjs';
import { LESSONS } from './content/lessons.mjs';

const OUT = process.env.OUT || 'docs';
fs.rmSync(OUT, { recursive: true, force: true });
/* ---- maths typesetting: $…$ inline, $$…$$ display, rendered at build time with KaTeX ---- */
const decode = (t) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&#36;/g, '\\$').replace(/&nbsp;/g, '\u00a0');
let currentPage = '';
function renderTex(src, display) {
  try {
    return katex.renderToString(decode(src), { displayMode: display, throwOnError: true, output: 'htmlAndMathml', strict: 'ignore', trust: false });
  } catch (e) {
    console.error(`KaTeX error in ${currentPage}: ${e.message.split('\n')[0]} :: ${src.slice(0, 80)}`);
    process.exitCode = 1;
    return `<span class="texerr">${src}</span>`;
  }
}
function typeset(h) {
  return h.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => `<div class="mathline">${renderTex(m, true)}</div>`)
          .replace(/\$([^$\n]+?)\$/g, (_, m) => renderTex(m, false));
}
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

const SCRIPTS = ['assets/labs.js', ...(fs.existsSync('assets/labs') ? fs.readdirSync('assets/labs').filter((f) => f.endsWith('.js')).sort().map((f) => `assets/labs/${f}`) : [])];

function layout({ lang, file, key, title, body }) {
  currentPage = file;
  body = typeset(body);
  const u = UI[lang];
  const sw = LANGS.map((l) => {
    const target = reg.get(key)?.[l] || `${l}/index.html`;
    return l === lang ? `<span aria-current="true" lang="${l}">${LANG_NAMES[l]}</span>` :
      `<a href="${rel(file, target)}" lang="${l}" hreflang="${l}">${LANG_NAMES[l]}</a>`;
  }).join('');
  const home = rel(file, `${lang}/index.html`);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · ${u.site}</title>
<meta name="description" content="${esc(u.intro)}">
<link rel="stylesheet" href="${rel(file, 'assets/katex/katex.min.css')}">
<link rel="stylesheet" href="${rel(file, 'assets/style.css')}">
</head>
<body>
<a class="skip" href="#main">${u.skip}</a>
<header class="site"><div class="wrap">
<a class="brand" href="${home}">${u.site}<small>${u.tagline}</small></a>
<nav class="main" aria-label="${u.home}"><a href="${home}">${u.home}</a><a href="${home}#tracks">${u.tracks}</a><a href="${rel(file, `${lang}/method.html`)}">${u.method}</a></nav>
<nav class="lang" aria-label="Language / Langue / Fiteny">${sw}</nav>
</div></header>
<main id="main"><div class="wrap">
${body}
</div></main>
<footer><div class="wrap"><p>${u.promise}</p><p>${u.footer}</p></div></footer>
${SCRIPTS.map((f) => `<script src="${rel(file, f)}" defer></script>`).join('\n')}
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
  return `<p class="crumbs"><a href="${rel(file, `${lang}/index.html`)}">${u.home}</a>${parts.map(([t, href]) => ` › ${href ? `<a href="${rel(file, href)}">${esc(t)}</a>` : esc(t)}`).join('')}</p>`;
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

/* ---- home pages ---- */
for (const l of LANGS) {
  const u = UI[l], file = `${l}/index.html`;
  const card = (t) => {
    const langs = LANGS.filter((x) => LESSONS.some((ls) => ls.track === t.id && ls[x]));
    const tags = langs.map((x) => `<span class="tag">${LANG_NAMES[x]}</span>`).join('');
    return `<li><a class="t" href="${rel(file, `${l}/${t.id}/index.html`)}">${esc(t.title[l])}</a><p>${esc(t.desc[l])}</p><p>${tags}</p></li>`;
  };
  const groups = Object.keys(GROUPS).map((g) => `<h3>${esc(GROUPS[g][l])}</h3><ul class="cards">${TRACKS.filter((t) => t.group === g).map(card).join('')}</ul>`).join('');
  const body = `<h1>${u.site} · ${u.tagline}</h1>
<p class="lead">${u.intro}</p>
<h2>${u.methodTitle}</h2>
<div class="steps3">${['observe', 'conjecture', 'formalise'].map((s, i) => `<div><b>${i + 1}. ${u.steps[s]}</b>${u.stepsText[s]}</div>`).join('')}</div>
<p><a href="${rel(file, `${l}/method.html`)}">${u.method} →</a></p>
<h2 id="tracks">${u.tracks}</h2>${groups}${notes(l, 'x')}`;
  write(file, layout({ lang: l, file, key: 'home', title: u.home, body }));
}

/* ---- root page: language chooser (docs/index.html, and ./index.html for GitHub Pages serving the repo root) ---- */
const chooser = (pre) => `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Isa · Mathématiques · Matematika · Mathematics</title>
<meta name="claude:search" content="Isa is a free interactive mathematics site in French, Malagasy and English. Pick a language, then follow a track: national and international curricula, Olympiad or university basics. Each lesson lets you manipulate a figure, state a conjecture, then read the proof. Light page with sliders and draggable diagrams.">
<link rel="stylesheet" href="${pre}assets/style.css"></head>
<body><main id="main"><div class="wrap">
<h1>Isa</h1>
<p class="lead">Mathématiques libres · Matematika maimaim-poana · Free mathematics</p>
<div class="langpick">${LANGS.map((l) => `<a href="${pre}${l}/index.html" lang="${l}" hreflang="${l}">${LANG_NAMES[l]}</a>`).join('')}</div>
</div></main></body></html>
`;
write('index.html', chooser(''));
if (!process.env.OUT) { fs.writeFileSync('index.html', chooser('docs/')); fs.writeFileSync('.nojekyll', ''); }

/* ---- track index + lessons ---- */
for (const t of TRACKS) for (const l of LANGS) {
  const u = UI[l], file = `${l}/${t.id}/index.html`;
  const RANK = [/Sixi[eè]me|Year 7/, /Cinqui[eè]me|Year 8/, /Quatri[eè]me|Year 9/, /Troisi[eè]me|Year 10/, /Seconde|Year 11/, /Premi[eè]re|Year 12/, /Terminale|Year 13/];
  const rk = (ls) => { const i = RANK.findIndex((r) => r.test(ls[l].level)); return i < 0 ? 0 : i; };
  const here = LESSONS.filter((ls) => ls.track === t.id && ls[l]).map((ls, i) => [ls, i]).sort((a, b) => (t.id === 'francais' || t.id === 'malagasy') ? rk(a[0]) - rk(b[0]) || a[1] - b[1] : a[1] - b[1]).map((x) => x[0]);
  let body = `${crumbs(file, l, [[t.title[l]]])}<h1>${esc(t.title[l])}</h1><p class="lead">${esc(t.desc[l])}</p>${notes(l, t.id)}`;
  if (here.length) {
    body += `<h2>${u.lessons}</h2><ul class="cards">${here.map((ls) => `<li><a class="t" href="${ls.id}.html">${esc(ls[l].title)}</a><p><span class="tag">${u.level}</span>${esc(ls[l].level)}</p></li>`).join('')}</ul>`;
  } else {
    const others = LANGS.filter((x) => x !== l && LESSONS.some((ls) => ls.track === t.id && ls[x]));
    body += `<p class="notice">${u.onlyIn} ${others.map((x) => `<a href="${rel(file, `${x}/${t.id}/index.html`)}" lang="${x}">${LANG_NAMES[x]}</a>`).join(' · ')}</p>`;
  }
  write(file, layout({ lang: l, file, key: `track:${t.id}`, title: t.title[l], body }));
}
for (const ls of LESSONS) for (const l of LANGS) {
  if (!ls[l]) continue;
  const u = UI[l], c = ls[l], t = TRACKS.find((x) => x.id === ls.track), file = `${l}/${ls.track}/${ls.id}.html`;
  const sec = (id, n, inner) => `<section class="step" id="${id}"><h2><span class="num" aria-hidden="true">${n}</span>${u.steps[id]}</h2>${inner}</section>`;
  const body = `${crumbs(file, l, [[t.title[l], `${l}/${t.id}/index.html`], [c.title]])}
<h1>${esc(c.title)}</h1><p><span class="tag">${u.level}</span>${esc(c.level)}</p>
${sec('observe', 1, c.observe + labDiv(ls.lab))}
${sec('conjecture', 2, c.conjecture)}
${sec('formalise', 3, c.formalise)}
${c.practice ? `<section class="step" id="practice"><h2><span class="num" aria-hidden="true">4</span>${u.practice}</h2>${c.practice.map((q) => `<div class="ex">${q.q}<details><summary>${u.solution}</summary>${q.a}</details></div>`).join('')}</section>` : ''}
${notes(l, ls.track)}
<p><a href="${rel(file, `${l}/${ls.track}/index.html`)}">← ${u.backTrack}</a></p>`;
  write(file, layout({ lang: l, file, key: `lesson:${ls.track}/${ls.id}`, title: c.title, body }));
}

/* ---- method page ---- */
for (const l of LANGS) {
  const u = UI[l], file = `${l}/method.html`;
  write(file, layout({ lang: l, file, key: 'method', title: u.methodTitle, body: `${crumbs(file, l, [[u.methodTitle]])}<h1>${u.methodTitle}</h1>${METHOD[l]}` }));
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
console.log('pages:', fs.readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith('.html')).length);
