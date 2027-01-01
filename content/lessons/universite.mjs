/* Lessons of one track. Format: see content/AUTHORING.md */
const base = [
{ id: 'limite-derivee', track: 'universite', lab: 'tangent',
  fr: {
  title: 'La dérivée avec ε et δ', level: 'Analyse',
  observe: '<p>Même expérience que la sécante : réduisez <i>h</i> et regardez la pente se rapprocher de la pente de la tangente. Combien faut-il réduire <i>h</i> pour que l’écart soit inférieur à 0,01 ? à 0,001 ?</p>',
  conjecture: '<ul><li>Pour <i>f</i>(x) = x², l’écart entre la pente de la sécante et la pente de la tangente est-il proportionnel à <i>h</i> ?</li><li>Peut-on toujours choisir <i>h</i> assez petit pour rendre cet écart aussi petit que l’on veut ?</li></ul>',
  formalise: '<div class="thm"><p><b>Définition.</b> lim<sub><i>h</i>→0</sub> <i>g</i>(<i>h</i>) = <i>L</i> signifie : pour tout ε &gt; 0 il existe δ &gt; 0 tel que pour tout <i>h</i> avec 0 &lt; |<i>h</i>| &lt; δ, |<i>g</i>(<i>h</i>) − <i>L</i>| &lt; ε.</p></div><p><b>Exemple.</b> Pour <i>f</i>(x) = x² en <i>a</i>, <i>g</i>(<i>h</i>) = ((<i>a</i> + <i>h</i>)² − <i>a</i>²)/<i>h</i> = 2<i>a</i> + <i>h</i>. Alors |<i>g</i>(<i>h</i>) − 2<i>a</i>| = |<i>h</i>|. Étant donné ε &gt; 0, on prend δ = ε : si 0 &lt; |<i>h</i>| &lt; ε alors |<i>g</i>(<i>h</i>) − 2<i>a</i>| &lt; ε. Donc <i>f′</i>(<i>a</i>) = 2<i>a</i>, avec la preuve qu’on peut toujours gagner « le jeu de l’ε ».</p>'
  },
  mg: {
  title: 'Ny derivé miaraka amin’ny ε sy δ', level: 'Analiza',
  observe: '<p>Ataovy kely kokoa ny <i>h</i> ary jereo ny fiolahan’ny tsipika manapaka manakaiky ny an’ny tangente. Hatraiza ny fanamaivanana ny <i>h</i> vao latsaka 0,01 ny elanelana ? 0,001 ?</p>',
  conjecture: '<ul><li>Ho an’ny <i>f</i>(x) = x², mifanitsy amin’ny <i>h</i> ve ny elanelana eo amin’ny fiolahan’ny tsipika manapaka sy ny an’ny tangente ?</li><li>Azo atao foana ve ny misafidy <i>h</i> kely araka ny tiana mba hanakely izany elanelana izany ?</li></ul>',
  formalise: '<div class="thm"><p><b>Famaritana.</b> lim<sub><i>h</i>→0</sub> <i>g</i>(<i>h</i>) = <i>L</i> dia midika fa ho an’ny ε &gt; 0 rehetra misy δ &gt; 0 ka ho an’ny <i>h</i> rehetra misy 0 &lt; |<i>h</i>| &lt; δ, dia |<i>g</i>(<i>h</i>) − <i>L</i>| &lt; ε.</p></div><p><b>Ohatra.</b> Ho an’ny <i>f</i>(x) = x², <i>g</i>(<i>h</i>) = 2<i>a</i> + <i>h</i>, ka |<i>g</i>(<i>h</i>) − 2<i>a</i>| = |<i>h</i>|. Raha omena ε, alao δ = ε : dia latsaka ε ny elanelana. Noho izany <i>f′</i>(<i>a</i>) = 2<i>a</i>.</p>'
  },
  en: {
  title: 'The derivative with ε and δ', level: 'Analysis',
  observe: '<p>Same experiment as the secant: shrink <i>h</i> and watch the slope approach the tangent slope. How small must <i>h</i> be for the gap to drop below 0.01? Below 0.001?</p>',
  conjecture: '<ul><li>For <i>f</i>(x) = x², is the gap between the secant slope and the tangent slope proportional to <i>h</i>?</li><li>Can we always choose <i>h</i> small enough to make that gap as small as we like?</li></ul>',
  formalise: '<div class="thm"><p><b>Definition.</b> lim<sub><i>h</i>→0</sub> <i>g</i>(<i>h</i>) = <i>L</i> means: for every ε &gt; 0 there is δ &gt; 0 such that for all <i>h</i> with 0 &lt; |<i>h</i>| &lt; δ, |<i>g</i>(<i>h</i>) − <i>L</i>| &lt; ε.</p></div><p><b>Example.</b> For <i>f</i>(x) = x² at <i>a</i>, <i>g</i>(<i>h</i>) = ((<i>a</i> + <i>h</i>)² − <i>a</i>²)/<i>h</i> = 2<i>a</i> + <i>h</i>, so |<i>g</i>(<i>h</i>) − 2<i>a</i>| = |<i>h</i>|. Given ε &gt; 0 take δ = ε: if 0 &lt; |<i>h</i>| &lt; ε then |<i>g</i>(<i>h</i>) − 2<i>a</i>| &lt; ε. Hence <i>f′</i>(<i>a</i>) = 2<i>a</i>, and we have proved we can always win the “ε game”.</p>'
  } },
{ id: 'recurrence', track: 'universite', lab: 'oddsquare',
  fr: {
  title: 'Preuve par récurrence', level: 'Logique',
  observe: '<p>Faites passer <i>n</i> de 1 à 12 un pas à la fois. À chaque pas, qu’ajoute-t-on à la figure, et que devient le total ?</p>',
  conjecture: '<ul><li>Si la formule 1 + 3 + … + (2<i>n</i> − 1) = <i>n</i>² est vraie pour un certain <i>n</i>, pourquoi est-elle vraie pour <i>n</i> + 1 ?</li><li>Cela suffit-il pour la prouver pour tous les <i>n</i> ?</li></ul>',
  formalise: '<div class="thm"><p><b>Principe de récurrence.</b> Si <i>P</i>(1) est vraie, et si <i>P</i>(<i>n</i>) ⇒ <i>P</i>(<i>n</i> + 1) pour tout <i>n</i> ≥ 1, alors <i>P</i>(<i>n</i>) est vraie pour tout <i>n</i> ≥ 1.</p></div><p><b>Exemple.</b> <i>P</i>(<i>n</i>) : 1 + 3 + … + (2<i>n</i> − 1) = <i>n</i>². Initialisation : 1 = 1². Hérédité : si <i>P</i>(<i>n</i>) est vraie, alors 1 + … + (2<i>n</i> − 1) + (2<i>n</i> + 1) = <i>n</i>² + 2<i>n</i> + 1 = (<i>n</i> + 1)², donc <i>P</i>(<i>n</i> + 1).</p>'
  },
  mg: {
  title: 'Porofo amin’ny famerimberenana', level: 'Lojika',
  observe: '<p>Ovay ny <i>n</i> hatramin’ny 1 ka hatramin’ny 12, dingana iray isaky ny mandeha. Inona no ampidirina amin’ny sary isaky ny dingana ?</p>',
  conjecture: '<ul><li>Raha marina ho an’ny <i>n</i> iray ny formula 1 + 3 + … + (2<i>n</i> − 1) = <i>n</i>², nahoana no marina koa ho an’ny <i>n</i> + 1 ?</li><li>Ampy ve izany hanaporofoana azy ho an’ny <i>n</i> rehetra ?</li></ul>',
  formalise: '<div class="thm"><p><b>Fitsipika.</b> Raha marina ny <i>P</i>(1) ary ny <i>P</i>(<i>n</i>) ⇒ <i>P</i>(<i>n</i> + 1) ho an’ny <i>n</i> ≥ 1 rehetra, dia marina ny <i>P</i>(<i>n</i>) ho an’ny <i>n</i> ≥ 1 rehetra.</p></div><p><b>Ohatra.</b> Fanombohana : 1 = 1². Fandehanana : raha marina ny <i>P</i>(<i>n</i>), dia <i>n</i>² + (2<i>n</i> + 1) = (<i>n</i> + 1)², izany hoe marina ny <i>P</i>(<i>n</i> + 1).</p>'
  },
  en: {
  title: 'Proof by induction', level: 'Logic',
  observe: '<p>Step <i>n</i> from 1 up to 12. At each step, what is added to the picture, and what happens to the total?</p>',
  conjecture: '<ul><li>If 1 + 3 + … + (2<i>n</i> − 1) = <i>n</i>² holds for some <i>n</i>, why does it hold for <i>n</i> + 1?</li><li>Is that enough to prove it for every <i>n</i>?</li></ul>',
  formalise: '<div class="thm"><p><b>Principle of induction.</b> If <i>P</i>(1) is true, and <i>P</i>(<i>n</i>) ⇒ <i>P</i>(<i>n</i> + 1) for every <i>n</i> ≥ 1, then <i>P</i>(<i>n</i>) is true for every <i>n</i> ≥ 1.</p></div><p><b>Example.</b> <i>P</i>(<i>n</i>): 1 + 3 + … + (2<i>n</i> − 1) = <i>n</i>². Base case: 1 = 1². Inductive step: if <i>P</i>(<i>n</i>) holds, then 1 + … + (2<i>n</i> − 1) + (2<i>n</i> + 1) = <i>n</i>² + 2<i>n</i> + 1 = (<i>n</i> + 1)², so <i>P</i>(<i>n</i> + 1).</p>'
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
