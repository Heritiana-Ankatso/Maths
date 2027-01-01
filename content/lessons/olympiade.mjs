/* Lessons of one track. Format: see content/AUTHORING.md */
const base = [
{ id: 'angle-inscrit', track: 'olympiade', lab: 'inscribed',
  fr: {
  title: 'Angle inscrit et angle au centre', level: 'Géométrie',
  observe: '<p>Déplacez le point P sur le cercle. Les points A et B sont fixes. Lisez l’angle APB et l’angle au centre AOB.</p>',
  conjecture: '<ul><li>L’angle APB change-t-il quand P se déplace sur le grand arc ?</li><li>Quel rapport entre APB et AOB ? Et quand P passe sur le petit arc ?</li></ul>',
  formalise: '<div class="thm"><p><b>Théorème.</b> Un angle inscrit vaut la moitié de l’angle au centre qui intercepte le même arc : ∠APB = ½ ∠AOB.</p></div><p><b>Preuve (cas où O est sur [PA]).</b> Le triangle OPB est isocèle (OP = OB) donc ∠OBP = ∠OPB. L’angle extérieur ∠AOB = ∠OPB + ∠OBP = 2∠APB. Le cas général s’y ramène en traçant le diamètre issu de P et en additionnant ou soustrayant deux angles.</p><p><b>Conséquence.</b> Dans un quadrilatère inscrit, les angles opposés sont supplémentaires : ils interceptent les deux arcs complémentaires, qui totalisent 360°, donc leur somme vaut 180°.</p>'
  },
  mg: {
  title: 'Zoro voasoratra sy zoro afovoany', level: 'Geometrika',
  observe: '<p>Afindrao ny teboka P eo amin’ny boribory. Tsy mihetsika ny A sy B. Jereo ny zoro APB sy ny zoro afovoany AOB.</p>',
  conjecture: '<ul><li>Miova ve ny zoro APB rehefa mihetsika ny P eo amin’ny ampahan-boribory lehibe ?</li><li>Inona ny fifandraisana eo amin’ny APB sy AOB ? Ahoana rehefa eo amin’ny ampahan-boribory kely ny P ?</li></ul>',
  formalise: '<div class="thm"><p><b>Teorema.</b> Ny zoro voasoratra dia antsasaky ny zoro afovoany mifanaraka aminy : ∠APB = ½ ∠AOB.</p></div><p><b>Porofo (rehefa eo amin’ny [PA] ny O).</b> Mitovy lafiny roa ny telozoro OPB (OP = OB), noho izany ∠OBP = ∠OPB. Ny zoro ivelany ∠AOB = ∠OPB + ∠OBP = 2∠APB. Ny raharaha hafa dia averina amin’izany amin’ny fanaovana ny savaivo mivoaka avy amin’ny P.</p>'
  },
  en: {
  title: 'Inscribed angle and central angle', level: 'Geometry',
  observe: '<p>Move P around the circle. A and B stay fixed. Read angle APB and the central angle AOB.</p>',
  conjecture: '<ul><li>Does angle APB change as P moves along the major arc?</li><li>What is the relation between APB and AOB? What happens when P crosses to the minor arc?</li></ul>',
  formalise: '<div class="thm"><p><b>Theorem.</b> An inscribed angle is half the central angle on the same arc: ∠APB = ½ ∠AOB.</p></div><p><b>Proof (case O on segment PA).</b> Triangle OPB is isosceles (OP = OB), so ∠OBP = ∠OPB. The exterior angle ∠AOB = ∠OPB + ∠OBP = 2∠APB. The general case reduces to this one by drawing the diameter through P and adding or subtracting two angles.</p><p><b>Consequence.</b> In a cyclic quadrilateral opposite angles add to 180°: they stand on complementary arcs totalling 360°.</p>'
  } },
{ id: 'somme-impairs', track: 'olympiade', lab: 'oddsquare',
  fr: {
  title: 'Preuves sans mots : 1 + 3 + 5 + … = n²', level: 'Arithmétique',
  observe: '<p>Faites varier <i>n</i>. Chaque couche en L (alternativement bleue et orange) ajoute un nombre impair de carreaux.</p>',
  conjecture: '<ul><li>Combien de carreaux contient la <i>k</i>-ième couche ?</li><li>Quelle formule pour la somme des <i>n</i> premiers impairs ?</li></ul>',
  formalise: '<div class="thm"><p><b>Énoncé.</b> 1 + 3 + 5 + … + (2<i>n</i> − 1) = <i>n</i>².</p></div><p><b>Preuve.</b> La <i>k</i>-ième couche est un L formé de <i>k</i> carreaux en ligne et de <i>k</i> − 1 en colonne : 2<i>k</i> − 1 carreaux. Empiler les <i>n</i> premières couches reconstruit un carré <i>n</i> × <i>n</i>.</p><p><b>À explorer.</b> Calculez 1³ + 2³ + … + <i>n</i>³ pour <i>n</i> = 1, 2, 3, 4. Que remarquez-vous ?</p>'
  },
  mg: {
  title: 'Porofo tsy misy teny : 1 + 3 + 5 + … = n²', level: 'Aritmetika',
  observe: '<p>Ovay ny <i>n</i>. Ny sosona tsirairay miendrika L (manga sy volomboasary mifandimby) dia manampy isa impair.</p>',
  conjecture: '<ul><li>Firy ny efamira ao amin’ny sosona faha-<i>k</i> ?</li><li>Inona ny formula ho an’ny fitambaran’ny <i>n</i> voalohany ?</li></ul>',
  formalise: '<div class="thm"><p><b>Fanambarana.</b> 1 + 3 + 5 + … + (2<i>n</i> − 1) = <i>n</i>².</p></div><p><b>Porofo.</b> Ny sosona faha-<i>k</i> dia L misy efamira <i>k</i> mitsivalana sy <i>k</i> − 1 mitsangana : 2<i>k</i> − 1. Rehefa atambatra ny sosona <i>n</i> voalohany dia tonga efamira <i>n</i> × <i>n</i>.</p>'
  },
  en: {
  title: 'Proofs without words: 1 + 3 + 5 + … = n²', level: 'Number theory',
  observe: '<p>Vary <i>n</i>. Each L-shaped layer (alternately blue and orange) adds an odd number of cells.</p>',
  conjecture: '<ul><li>How many cells does the <i>k</i>-th layer contain?</li><li>What formula gives the sum of the first <i>n</i> odd numbers?</li></ul>',
  formalise: '<div class="thm"><p><b>Claim.</b> 1 + 3 + 5 + … + (2<i>n</i> − 1) = <i>n</i>².</p></div><p><b>Proof.</b> The <i>k</i>-th layer is an L of <i>k</i> cells in a row and <i>k</i> − 1 in a column: 2<i>k</i> − 1 cells. Stacking the first <i>n</i> layers rebuilds an <i>n</i> × <i>n</i> square.</p><p><b>To explore.</b> Compute 1³ + 2³ + … + <i>n</i>³ for <i>n</i> = 1, 2, 3, 4. What do you notice?</p>'
  } }
];

import { addons } from './olympiade-a.mjs';
import b from './olympiade-b.mjs';
import c from './olympiade-c.mjs';
import { more as mgMore, full as mgFull } from './olympiade-mg.mjs';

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
