// Static site generator. Usage: node build.mjs   (writes ./docs)
import fs from 'node:fs';
import path from 'node:path';
import { LANGS, LANG_NAMES, UI, TRACKS, COLLECTIONS, LABS } from './content/ui.mjs';
import { LESSONS } from './content/lessons.mjs';
import { ITEMS } from './content/collections.mjs';

const OUT = 'docs';
fs.rmSync(OUT, { recursive: true, force: true });
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---- registry of pages: key -> { lang -> relative file path } ---- */
const reg = new Map();
function add(key, lang, file) { if (!reg.has(key)) reg.set(key, {}); reg.get(key)[lang] = file; }
for (const l of LANGS) {
  add('home', l, `${l}/index.html`);
  for (const t of TRACKS) add(`track:${t.id}`, l, `${l}/${t.id}/index.html`);
  for (const c of COLLECTIONS) add(`coll:${c.id}`, l, `${l}/${c.id}/index.html`);
  for (const lab of LABS) add(`lab:${lab.id}`, l, `${l}/laboratoire/${lab.id}.html`);
}
for (const ls of LESSONS) for (const l of LANGS) if (ls[l]) add(`lesson:${ls.id}`, l, `${l}/${ls.track}/${ls.id}.html`);

const rel = (from, to) => { const r = path.relative(path.dirname(from), to).split(path.sep).join('/'); return r || path.basename(to); };

function layout({ lang, file, key, title, body }) {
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
<link rel="stylesheet" href="${rel(file, 'assets/style.css')}">
</head>
<body>
<a class="skip" href="#main">${u.skip}</a>
<header class="site"><div class="wrap">
<a class="brand" href="${home}">${u.site}<small>${u.tagline}</small></a>
<nav class="main" aria-label="${u.home}"><a href="${home}">${u.home}</a><a href="${home}#tracks">${u.tracks}</a><a href="${home}#collections">${u.collections}</a></nav>
<nav class="lang" aria-label="Language / Langue / Fiteny">${sw}</nav>
</div></header>
<main id="main"><div class="wrap">
${body}
</div></main>
<footer><div class="wrap"><p>${u.promise}</p><p>${u.footer}</p></div></footer>
<script src="${rel(file, 'assets/labs.js')}" defer></script>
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
const labDiv = (id) => `<div class="lab" data-lab="${id}"></div>`;

/* ---- home pages ---- */
for (const l of LANGS) {
  const u = UI[l], file = `${l}/index.html`;
  const trackCards = TRACKS.map((t) => {
    const langs = LANGS.filter((x) => LESSONS.some((ls) => ls.track === t.id && ls[x]));
    const tags = langs.map((x) => `<span class="tag">${LANG_NAMES[x]}</span>`).join('');
    return `<li><a class="t" href="${rel(file, `${l}/${t.id}/index.html`)}">${esc(t.title[l])}</a><p>${esc(t.desc[l])}</p><p>${tags}</p></li>`;
  }).join('');
  const collCards = COLLECTIONS.map((c) => `<li><a class="t" href="${rel(file, `${l}/${c.id}/index.html`)}">${esc(c.title[l])}</a><p>${esc(c.desc[l])}</p></li>`).join('');
  const body = `<h1>${u.site} · ${u.tagline}</h1>
<p class="lead">${u.intro}</p>
<h2>${u.method}</h2>
<div class="steps3">${['observe', 'conjecture', 'formalise'].map((s, i) => `<div><b>${i + 1}. ${u.steps[s]}</b>${u.stepsText[s]}</div>`).join('')}</div>
<h2 id="tracks">${u.tracks}</h2><ul class="cards">${trackCards}</ul>
<h2 id="collections">${u.collections}</h2><ul class="cards">${collCards}</ul>`;
  write(file, layout({ lang: l, file, key: 'home', title: u.home, body }));
}

/* ---- root page: language chooser ---- */
write('index.html', `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Isa · Mathématiques · Matematika · Mathematics</title>
<link rel="stylesheet" href="assets/style.css"></head>
<body><main id="main"><div class="wrap">
<h1>Isa</h1>
<p class="lead">Mathématiques libres · Matematika maimaim-poana · Free mathematics</p>
<div class="langpick">${LANGS.map((l) => `<a href="${l}/index.html" lang="${l}" hreflang="${l}">${LANG_NAMES[l]}</a>`).join('')}</div>
</div></main></body></html>
`);

/* ---- track index + lessons ---- */
for (const t of TRACKS) for (const l of LANGS) {
  const u = UI[l], file = `${l}/${t.id}/index.html`;
  const here = LESSONS.filter((ls) => ls.track === t.id && ls[l]);
  let body = `${crumbs(file, l, [[t.title[l]]])}<h1>${esc(t.title[l])}</h1><p class="lead">${esc(t.desc[l])}</p>`;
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
<p><a href="${rel(file, `${l}/${ls.track}/index.html`)}">← ${u.backTrack}</a></p>`;
  write(file, layout({ lang: l, file, key: `lesson:${ls.id}`, title: c.title, body }));
}

/* ---- collections ---- */
for (const c of COLLECTIONS) for (const l of LANGS) {
  const u = UI[l], file = `${l}/${c.id}/index.html`;
  let body = `${crumbs(file, l, [[c.title[l]]])}<h1>${esc(c.title[l])}</h1><p class="lead">${esc(c.desc[l])}</p>`;
  if (c.id === 'laboratoire') {
    body += `<ul class="cards">${LABS.map((lab) => `<li><a class="t" href="${lab.id}.html">${esc(lab.title[l])}</a><p>${esc(lab.desc[l])}</p></li>`).join('')}</ul>`;
  } else {
    const items = ITEMS[c.id][l] || [];
    body += items.map((it) => `<h2>${esc(it.t)}</h2>${it.h}${it.a ? `<details><summary>${u.solution}</summary>${it.a}</details>` : ''}`).join('');
  }
  write(file, layout({ lang: l, file, key: `coll:${c.id}`, title: c.title[l], body }));
}
for (const lab of LABS) for (const l of LANGS) {
  const u = UI[l], file = `${l}/laboratoire/${lab.id}.html`;
  const used = LESSONS.filter((ls) => ls.lab === lab.id && ls[l]);
  const coll = COLLECTIONS.find((c) => c.id === 'laboratoire');
  const body = `${crumbs(file, l, [[coll.title[l], `${l}/laboratoire/index.html`], [lab.title[l]]])}
<h1>${esc(lab.title[l])}</h1><p class="lead">${esc(lab.desc[l])}</p>
${labDiv(lab.id)}<p>${u.labPrompt}</p>
${used.length ? `<h2>${u.used}</h2><ul>${used.map((ls) => `<li><a href="${rel(file, `${l}/${ls.track}/${ls.id}.html`)}">${esc(ls[l].title)}</a></li>`).join('')}</ul>` : ''}`;
  write(file, layout({ lang: l, file, key: `lab:${lab.id}`, title: lab.title[l], body }));
}

/* ---- assets ---- */
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const f of ['style.css', 'labs.js']) fs.copyFileSync(path.join('assets', f), path.join(OUT, 'assets', f));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log('pages:', fs.readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith('.html')).length);
