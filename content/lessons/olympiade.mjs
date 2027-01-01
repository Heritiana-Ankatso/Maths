/* Lessons of one track. Format: see content/AUTHORING.md */
const base = [
{ id: 'angle-inscrit', track: 'olympiade', lab: 'inscribed',
  fr: {
  title: 'Angle inscrit et angle au centre', level: 'Géométrie',
  observe: '<p>Déplacez le point $P$ sur le cercle. Les points $A$ et $B$ sont fixes. Lisez l’angle $\\widehat{APB}$ et l’angle au centre $\\widehat{AOB}$.</p>',
  conjecture: '<ul><li>L’angle $\\widehat{APB}$ change-t-il quand $P$ se déplace sur le grand arc ?</li><li>Quel rapport entre $\\widehat{APB}$ et $\\widehat{AOB}$ ? Et quand $P$ passe sur le petit arc ?</li></ul>',
  formalise: '<div class="thm"><p><b>Théorème.</b> Soit $A$, $B$, $P$ trois points distincts d’un cercle de centre $O$. L’angle inscrit $\\widehat{APB}$ vaut la moitié de l’angle au centre qui intercepte le même arc, c’est-à-dire l’arc $AB$ ne contenant pas $P$ (cet angle au centre peut dépasser $180^\\circ$ : angle rentrant) :</p>$$\\widehat{APB}=\\tfrac12\\,\\widehat{AOB}.$$</div><p><b>Preuve (cas où $O$ est sur $[PA]$).</b> Le triangle $OPB$ est isocèle ($OP=OB$) donc $\\widehat{OBP}=\\widehat{OPB}$. L’angle extérieur vaut $\\widehat{AOB}=\\widehat{OPB}+\\widehat{OBP}=2\\,\\widehat{APB}$. Le cas général s’y ramène en traçant le diamètre issu de $P$ et en additionnant ou soustrayant deux angles.</p><p><b>Conséquence.</b> Dans un quadrilatère inscrit, les angles opposés sont supplémentaires : ils interceptent les deux arcs complémentaires, qui totalisent $360^\\circ$, donc leur somme vaut $180^\\circ$.</p>'
  },
  mg: {
  title: 'Zoro voasoratra sy zoro afovoany', level: 'Geometrika',
  observe: '<p>Afindrao ny teboka $P$ eo amin’ny boribory. Tsy mihetsika ny $A$ sy $B$. Jereo ny zoro $\\widehat{APB}$ sy ny zoro afovoany $\\widehat{AOB}$.</p>',
  conjecture: '<ul><li>Miova ve ny zoro $\\widehat{APB}$ rehefa mihetsika ny $P$ eo amin’ny ampahan-boribory lehibe ?</li><li>Inona ny fifandraisana eo amin’ny $\\widehat{APB}$ sy $\\widehat{AOB}$ ? Ahoana rehefa eo amin’ny ampahan-boribory kely ny $P$ ?</li></ul>',
  formalise: '<div class="thm"><p><b>Teorema.</b> Raisina ny teboka telo samy hafa $A$, $B$, $P$ eo amin’ny boribory afovoany $O$. Ny zoro voasoratra $\\widehat{APB}$ dia antsasaky ny zoro afovoany mifanaraka aminy, izany hoe ilay voarohirohin’ny ampahan-boribory $AB$ tsy ahitana ny $P$ (mety hihoatra ny $180^\\circ$ io zoro afovoany io) :</p>$$\\widehat{APB}=\\tfrac12\\,\\widehat{AOB}.$$</div><p><b>Porofo (rehefa eo amin’ny $[PA]$ ny $O$).</b> Mitovy lafiny roa ny telozoro $OPB$ ($OP=OB$), noho izany $\\widehat{OBP}=\\widehat{OPB}$. Ny zoro ivelany $\\widehat{AOB}=\\widehat{OPB}+\\widehat{OBP}=2\\,\\widehat{APB}$. Ny raharaha hafa dia averina amin’izany amin’ny fanaovana ny savaivo mivoaka avy amin’ny $P$.</p>'
  },
  en: {
  title: 'Inscribed angle and central angle', level: 'Geometry',
  observe: '<p>Move $P$ around the circle. $A$ and $B$ stay fixed. Read angle $\\widehat{APB}$ and the central angle $\\widehat{AOB}$.</p>',
  conjecture: '<ul><li>Does angle $\\widehat{APB}$ change as $P$ moves along the major arc?</li><li>What is the relation between $\\widehat{APB}$ and $\\widehat{AOB}$? What happens when $P$ crosses to the minor arc?</li></ul>',
  formalise: '<div class="thm"><p><b>Theorem.</b> Let $A$, $B$, $P$ be three distinct points on a circle with centre $O$. The inscribed angle $\\widehat{APB}$ is half the central angle on the same arc, that is the arc $AB$ not containing $P$ (this central angle may exceed $180^\\circ$: a reflex angle):</p>$$\\widehat{APB}=\\tfrac12\\,\\widehat{AOB}.$$</div><p><b>Proof (case $O$ on segment $PA$).</b> Triangle $OPB$ is isosceles ($OP=OB$), so $\\widehat{OBP}=\\widehat{OPB}$. The exterior angle is $\\widehat{AOB}=\\widehat{OPB}+\\widehat{OBP}=2\\,\\widehat{APB}$. The general case reduces to this one by drawing the diameter through $P$ and adding or subtracting two angles.</p><p><b>Consequence.</b> In a cyclic quadrilateral opposite angles add to $180^\\circ$: they stand on complementary arcs totalling $360^\\circ$.</p>'
  } },
{ id: 'somme-impairs', track: 'olympiade', lab: 'oddsquare',
  fr: {
  title: 'Preuves sans mots : $1+3+5+\\dots=n^2$', level: 'Arithmétique',
  observe: '<p>Faites varier $n$. Chaque couche en $L$ (alternativement bleue et orange) ajoute un nombre impair de carreaux.</p>',
  conjecture: '<ul><li>Combien de carreaux contient la $k$-ième couche ?</li><li>Quelle formule pour la somme des $n$ premiers impairs ?</li></ul>',
  formalise: '<div class="thm"><p><b>Énoncé.</b> Pour tout entier $n\\ge 1$ :</p>$$1+3+5+\\dots+(2n-1)=n^2.$$</div><p><b>Preuve.</b> La $k$-ième couche est un $L$ formé de $k$ carreaux en ligne et de $k-1$ en colonne : $2k-1$ carreaux. Empiler les $n$ premières couches reconstruit un carré $n\\times n$.</p><p><b>À explorer.</b> Calculez $1^3+2^3+\\dots+n^3$ pour $n=1,2,3,4$. Que remarquez-vous ?</p>'
  },
  mg: {
  title: 'Porofo tsy misy teny : $1+3+5+\\dots=n^2$', level: 'Aritmetika',
  observe: '<p>Ovay ny $n$. Ny sosona tsirairay miendrika $L$ (manga sy volomboasary mifandimby) dia manampy isa impair.</p>',
  conjecture: '<ul><li>Firy ny efamira ao amin’ny sosona faha-$k$ ?</li><li>Inona ny formula ho an’ny fitambaran’ny $n$ voalohany ?</li></ul>',
  formalise: '<div class="thm"><p><b>Fanambarana.</b> Ho an’ny isa manontolo rehetra $n\\ge 1$ :</p>$$1+3+5+\\dots+(2n-1)=n^2.$$</div><p><b>Porofo.</b> Ny sosona faha-$k$ dia $L$ misy efamira $k$ mitsivalana sy $k-1$ mitsangana : $2k-1$. Rehefa atambatra ny sosona $n$ voalohany dia tonga efamira $n\\times n$.</p>'
  },
  en: {
  title: 'Proofs without words: $1+3+5+\\dots=n^2$', level: 'Number theory',
  observe: '<p>Vary $n$. Each $L$-shaped layer (alternately blue and orange) adds an odd number of cells.</p>',
  conjecture: '<ul><li>How many cells does the $k$-th layer contain?</li><li>What formula gives the sum of the first $n$ odd numbers?</li></ul>',
  formalise: '<div class="thm"><p><b>Claim.</b> For every integer $n\\ge 1$:</p>$$1+3+5+\\dots+(2n-1)=n^2.$$</div><p><b>Proof.</b> The $k$-th layer is an $L$ of $k$ cells in a row and $k-1$ in a column: $2k-1$ cells. Stacking the first $n$ layers rebuilds an $n\\times n$ square.</p><p><b>To explore.</b> Compute $1^3+2^3+\\dots+n^3$ for $n=1,2,3,4$. What do you notice?</p>'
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
