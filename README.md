# Isa — free mathematics

A free maths resource for students and teachers, first of all in Madagascar.
Every lesson follows three steps: **observe** (manipulate a figure), **conjecture** (state what you noticed), **formalise** (state it precisely and prove it).

- Interface and lessons in **French, Malagasy and English**.
- Separate tracks: French curriculum, Malagasy curriculum, IB, SAT, Olympiad, university basics.
- Collections: laboratory, curiosities, foundations, challenges, history, reading.
- No ads, no accounts, no tracking, no external requests. Plain HTML, CSS and JavaScript.

## Build

```
node build.mjs     # regenerates ./docs from ./content and ./assets
```

`docs/` is the published site (serve it with any static host, e.g. GitHub Pages from the `/docs` folder). Open `docs/index.html` directly to use it offline.

## Adding content

- Lessons: `content/lessons.mjs` (one entry per lesson, one block per language; a track page lists only the languages that exist).
- Collections: `content/collections.mjs`. Interface strings, tracks and labs: `content/ui.mjs`.
- Labs: `assets/labs.js` (one function per lab, attached with `<div data-lab="name">`).

## Status

The Malagasy texts and the curriculum alignments still need review by teachers before they are relied on.
