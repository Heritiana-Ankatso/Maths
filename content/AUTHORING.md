# Writing lessons

One file per track in `content/lessons/<track>.mjs`, exporting an array. Track ids: francais, malagasy, ib, pearson, sat, olympiade, universite.

```js
{ id: 'unique-slug', track: 'francais', lab: 'parabola',   // lab = key in assets/labs*.js
  fr: { title: '…', level: '…',
        observe: '<p>…what to do with the figure…</p>',
        conjecture: '<ul><li>guiding question</li>…</ul>',
        formalise: '<div class="thm"><p><b>Théorème.</b> …</p></div><p><b>Preuve.</b> …</p>',
        practice: [ { q: '<p>exercise</p>', a: '<p>worked solution</p>' }, … ] } }
```

- A block exists per language the lesson is written in (`fr`, `mg`, `en`). Pages are generated only for the blocks present.
- `observe` comes before the figure; the figure is inserted by the builder (from `lab`). Write instructions that make the student *do* something with it and notice something specific.
- `conjecture`: 2–4 guiding questions. The student must be able to state the result before seeing it.
- `formalise`: precise statement, then a complete proof (or a clearly marked proof sketch where a full proof is beyond the level). Mathematics must be correct: check every computation.
- `practice`: 3–5 exercises of rising difficulty with full worked solutions, in the style of the track (exam-style for IB/Pearson/SAT, proof/olympiad style for olympiade, etc.).
- Formulas: plain HTML/Unicode (`<i>x</i>`, `<sup>2</sup>`, `²`, `√`, `≤`, `∈`…). No external library. Escape `<`, `>` inside maths as `&lt;`, `&gt;`.
- Do not name or identify any person (author, teacher, employer). No tracking, no external URLs or images.

## Adding a figure (lab)

Create `assets/labs/<name>.js`, an IIFE that adds functions to `window.IsaLabs.labs` (see `assets/labs.js` for the existing ones and helper functions in `window.IsaLabs`). A lab is `function (root)`: build controls and an SVG inside `root`, and keep a `readout` (role=status) that states the numbers. Labs must be usable by keyboard and touch, and must not use `eval`, network or storage. Strings: `IsaLabs.t({fr:{…},mg:{…},en:{…}})`.

## Checking

`OUT=/tmp/out-<yourtrack> node build.mjs` builds to a private folder (never run plain `node build.mjs`: it rewrites `docs/`). Then open pages with headless Chromium (Playwright is installed: `require('playwright')`) and check: no console errors, the figure appears, readout has no NaN.
