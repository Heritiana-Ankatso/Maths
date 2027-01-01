/* Lessons of one track. Format: see content/AUTHORING.md */
const base = [
{ id: 'limite-derivee', track: 'universite', lab: 'tangent',
  fr: {
  title: 'La dérivée avec $\\varepsilon$ et $\\delta$', level: 'Analyse',
  observe: '<p>Même expérience que la sécante : réduisez $h$ et regardez la pente se rapprocher de la pente de la tangente. Combien faut-il réduire $h$ pour que l’écart soit inférieur à 0,01 ? à 0,001 ?</p>',
  conjecture: '<ul><li>Pour $f(x)=x^{2}$, l’écart entre la pente de la sécante et la pente de la tangente est-il proportionnel à $h$ ?</li><li>Peut-on toujours choisir $h$ assez petit pour rendre cet écart aussi petit que l’on veut ?</li></ul>',
  formalise: '<div class="thm"><p><b>Définition.</b> $\\lim_{h\\to 0} g(h)=L$ signifie : pour tout $\\varepsilon \\gt 0$ il existe $\\delta \\gt 0$ tel que pour tout $h$ avec $0\\lt |h|\\lt \\delta, |g(h)-L|\\lt \\varepsilon$.</p></div><p><b>Exemple.</b> Pour $f(x)=x^{2}$ en $a, g(h)=\\frac{(a+h)^{2}-a^{2}}{h}=2a+h$. Alors $|g(h)-2a|=|h|$. Étant donné $\\varepsilon \\gt 0$, on prend $\\delta=\\varepsilon$ : si $0\\lt |h|\\lt \\varepsilon$ alors $|g(h)-2a|\\lt \\varepsilon$. Donc $f^{\\prime}(a)=2a$, avec la preuve qu’on peut toujours gagner « le jeu de l’$\\varepsilon$ ».</p>'
  },
  mg: {
  title: 'Ny derivé miaraka amin’ny $\\varepsilon$ sy $\\delta$', level: 'Analiza',
  observe: '<p>Ataovy kely kokoa ny $h$ ary jereo ny fiolahan’ny tsipika manapaka manakaiky ny an’ny tangente. Hatraiza ny fanamaivanana ny $h$ vao latsaka 0,01 ny elanelana ? 0,001 ?</p>',
  conjecture: '<ul><li>Ho an’ny $f(x)=x^{2}$, mifanitsy amin’ny $h$ ve ny elanelana eo amin’ny fiolahan’ny tsipika manapaka sy ny an’ny tangente ?</li><li>Azo atao foana ve ny misafidy $h$ kely araka ny tiana mba hanakely izany elanelana izany ?</li></ul>',
  formalise: '<div class="thm"><p><b>Famaritana.</b> $\\lim_{h\\to 0} g(h)=L$ dia midika fa ho an’ny $\\varepsilon \\gt 0$ rehetra misy $\\delta \\gt 0$ ka ho an’ny $h$ rehetra misy $0\\lt |h|\\lt \\delta$, dia $|g(h)-L|\\lt \\varepsilon$.</p></div><p><b>Ohatra.</b> Ho an’ny $f(x)=x^{2}, g(h)=2a+h$, ka $|g(h)-2a|=|h|$. Raha omena $\\varepsilon$, alao $\\delta=\\varepsilon$ : dia latsaka $\\varepsilon$ ny elanelana. Noho izany $f^{\\prime}(a)=2a$.</p>'
  },
  en: {
  title: 'The derivative with $\\varepsilon$ and $\\delta$', level: 'Analysis',
  observe: '<p>Same experiment as the secant: shrink $h$ and watch the slope approach the tangent slope. How small must $h$ be for the gap to drop below 0.01? Below 0.001?</p>',
  conjecture: '<ul><li>For $f(x)=x^{2}$, is the gap between the secant slope and the tangent slope proportional to $h$?</li><li>Can we always choose $h$ small enough to make that gap as small as we like?</li></ul>',
  formalise: '<div class="thm"><p><b>Definition.</b> $\\lim_{h\\to 0} g(h)=L$ means: for every $\\varepsilon \\gt 0$ there is $\\delta \\gt 0$ such that for all $h$ with $0\\lt |h|\\lt \\delta, |g(h)-L|\\lt \\varepsilon$.</p></div><p><b>Example.</b> For $f(x)=x^{2}$ at $a, g(h)=\\frac{(a+h)^{2}-a^{2}}{h}=2a+h$, so $|g(h)-2a|=|h|$. Given $\\varepsilon \\gt 0$ take $\\delta=\\varepsilon$: if $0\\lt |h|\\lt \\varepsilon$ then $|g(h)-2a|\\lt \\varepsilon$. Hence $f^{\\prime}(a)=2a$, and we have proved we can always win the “$\\varepsilon$ game”.</p>'
  } },
{ id: 'recurrence', track: 'universite', lab: 'oddsquare',
  fr: {
  title: 'Preuve par récurrence', level: 'Logique',
  observe: '<p>Faites passer $n$ de 1 à 12 un pas à la fois. À chaque pas, qu’ajoute-t-on à la figure, et que devient le total ?</p>',
  conjecture: '<ul><li>Si la formule $1+3+\\dots +(2n-1)=n^{2}$ est vraie pour un certain $n$, pourquoi est-elle vraie pour $n+1$ ?</li><li>Cela suffit-il pour la prouver pour tous les $n$ ?</li></ul>',
  formalise: '<div class="thm"><p><b>Principe de récurrence.</b> Si $P(1)$ est vraie, et si $P(n)\\Rightarrow P(n+1)$ pour tout $n\\ge 1$, alors $P(n)$ est vraie pour tout $n\\ge 1$.</p></div><p><b>Exemple.</b> $P(n)$ : $1+3+\\dots +(2n-1)=n^{2}$. Initialisation : $1=1^{2}$. Hérédité : si $P(n)$ est vraie, alors $1+\\dots +(2n-1)+(2n+1)=n^{2}+2n+1=(n+1)^{2}$, donc $P(n+1)$.</p>'
  },
  mg: {
  title: 'Porofo amin’ny famerimberenana', level: 'Lojika',
  observe: '<p>Ovay ny $n$ hatramin’ny 1 ka hatramin’ny 12, dingana iray isaky ny mandeha. Inona no ampidirina amin’ny sary isaky ny dingana ?</p>',
  conjecture: '<ul><li>Raha marina ho an’ny $n$ iray ny formula $1+3+\\dots +(2n-1)=n^{2}$, nahoana no marina koa ho an’ny $n+1$ ?</li><li>Ampy ve izany hanaporofoana azy ho an’ny $n$ rehetra ?</li></ul>',
  formalise: '<div class="thm"><p><b>Fitsipika.</b> Raha marina ny $P(1)$ ary ny $P(n)\\Rightarrow P(n+1)$ ho an’ny $n\\ge 1$ rehetra, dia marina ny $P(n)$ ho an’ny $n\\ge 1$ rehetra.</p></div><p><b>Ohatra.</b> Fanombohana : $1=1^{2}$. Fandehanana : raha marina ny $P(n)$, dia $n^{2}+(2n+1)=(n+1)^{2}$, izany hoe marina ny $P(n+1)$.</p>'
  },
  en: {
  title: 'Proof by induction', level: 'Logic',
  observe: '<p>Step $n$ from 1 up to 12. At each step, what is added to the picture, and what happens to the total?</p>',
  conjecture: '<ul><li>If $1+3+\\dots +(2n-1)=n^{2}$ holds for some $n$, why does it hold for $n+1$?</li><li>Is that enough to prove it for every $n$?</li></ul>',
  formalise: '<div class="thm"><p><b>Principle of induction.</b> If $P(1)$ is true, and $P(n)\\Rightarrow P(n+1)$ for every $n\\ge 1$, then $P(n)$ is true for every $n\\ge 1$.</p></div><p><b>Example.</b> $P(n)$: $1+3+\\dots +(2n-1)=n^{2}$. Base case: $1=1^{2}$. Inductive step: if $P(n)$ holds, then $1+\\dots +(2n-1)+(2n+1)=n^{2}+2n+1=(n+1)^{2}$, so $P(n+1)$.</p>'
  } }
];

import { addons } from './universite-a.mjs';
import b from './universite-b.mjs';
import c from './universite-c.mjs';
import { more as mgMore, full as mgFull } from './universite-mg.mjs';

const merged = base.map((l) => {
  const out = { ...l };
  for (const lang of ['fr', 'en']) {
    const a = addons[l.id] && addons[l.id][lang];
    if (a) out[lang] = { ...l[lang], formalise: l[lang].formalise + a.formaliseMore, practice: a.practice };
  }
  return out;
});

for (const l of merged) {
  const m = mgMore[l.id];
  if (m && l.mg) l.mg = { ...l.mg, formalise: l.mg.formalise + m.formaliseMore, practice: m.practice };
}
const withMg = [...b, ...c].map((l) => (mgFull[l.id] ? { ...l, mg: mgFull[l.id] } : l));

export default [...merged, ...withMg];
