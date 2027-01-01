/* Each lesson: observe (with a lab) → conjecture → formalise.
   Formulas are plain HTML/Unicode so pages need no external library. */

export const LESSONS = [
/* ================= FRENCH CURRICULUM ================= */
{ id: 'pythagore', track: 'francais', lab: 'pythag', fr: {
  title: 'Le théorème de Pythagore', level: 'Collège',
  observe: '<p>Déplacez les curseurs <i>a</i> et <i>b</i> : ce sont les côtés de l’angle droit. Trois carrés sont construits sur les trois côtés du triangle. Lisez les aires affichées sous la figure.</p>',
  conjecture: '<ul><li>Comparez l’aire du grand carré (c²) à celles des deux petits (a² et b²). Que remarquez-vous ?</li><li>Est-ce vrai pour toutes les valeurs de <i>a</i> et <i>b</i> ? Essayez <i>a</i> = <i>b</i>, puis un côté très petit.</li><li>Écrivez votre conjecture en une phrase.</li></ul>',
  formalise: '<div class="thm"><p><b>Théorème.</b> Dans un triangle rectangle dont les côtés de l’angle droit mesurent <i>a</i> et <i>b</i> et l’hypoténuse <i>c</i> : <i>a</i>² + <i>b</i>² = <i>c</i>².</p></div><p><b>Preuve.</b> Prenons un grand carré de côté <i>a</i> + <i>b</i>. On peut le découper de deux façons : avec quatre copies du triangle et un carré de côté <i>c</i>, ou avec quatre copies du triangle et deux carrés de côtés <i>a</i> et <i>b</i>. En comparant les aires : 4·(<i>ab</i>/2) + <i>c</i>² = 4·(<i>ab</i>/2) + <i>a</i>² + <i>b</i>². Donc <i>c</i>² = <i>a</i>² + <i>b</i>².</p><p><b>Réciproque.</b> Si <i>a</i>² + <i>b</i>² = <i>c</i>² dans un triangle, il est rectangle : construisez un triangle rectangle de côtés <i>a</i> et <i>b</i>, son hypoténuse <i>c′</i> vérifie <i>c′</i>² = <i>a</i>² + <i>b</i>² = <i>c</i>², donc <i>c′</i> = <i>c</i> et les deux triangles sont égaux.</p>'
} },
{ id: 'second-degre', track: 'francais', lab: 'parabola', fr: {
  title: 'Second degré : parabole, racines, discriminant', level: 'Première',
  observe: '<p>La courbe est celle de <i>f</i>(<i>x</i>) = <i>a</i>x² + <i>b</i>x + <i>c</i>. Faites varier <i>a</i>, <i>b</i> et <i>c</i>. Repérez le sommet (point vert) et les points où la courbe coupe l’axe horizontal (points orange).</p>',
  conjecture: '<ul><li>Quel est le rôle du signe de <i>a</i> ?</li><li>Combien y a-t-il de racines selon la valeur de Δ = <i>b</i>² − 4<i>ac</i> ?</li><li>Où se trouve l’abscisse du sommet lorsque les racines existent : que remarquez-vous par rapport à elles ?</li></ul>',
  formalise: '<div class="thm"><p><b>Théorème.</b> Pour <i>a</i> ≠ 0, <i>a</i>x² + <i>b</i>x + <i>c</i> = <i>a</i>(x + <i>b</i>/2<i>a</i>)² − Δ/(4<i>a</i>). Si Δ &gt; 0 il y a deux racines (−<i>b</i> ± √Δ)/(2<i>a</i>) ; si Δ = 0 une racine double −<i>b</i>/(2<i>a</i>) ; si Δ &lt; 0 aucune racine réelle. Le sommet est (−<i>b</i>/(2<i>a</i>) ; −Δ/(4<i>a</i>)).</p></div><p><b>Preuve.</b> <i>a</i>x² + <i>b</i>x + <i>c</i> = <i>a</i>(x² + (<i>b</i>/<i>a</i>)x) + <i>c</i> = <i>a</i>[(x + <i>b</i>/2<i>a</i>)² − <i>b</i>²/4<i>a</i>²] + <i>c</i> = <i>a</i>(x + <i>b</i>/2<i>a</i>)² − (<i>b</i>² − 4<i>ac</i>)/(4<i>a</i>). Un carré est toujours ≥ 0 : l’équation <i>f</i>(x) = 0 équivaut à (x + <i>b</i>/2<i>a</i>)² = Δ/(4<i>a</i>²), qui a deux, une ou zéro solution selon le signe de Δ.</p>'
} },
{ id: 'nombre-derive', track: 'francais', lab: 'tangent', fr: {
  title: 'Nombre dérivé et tangente', level: 'Première',
  observe: '<p>Choisissez une fonction et un point <i>x</i>₀ (point orange). La droite orange passe par ce point et par le point vert d’abscisse <i>x</i>₀ + <i>h</i> : c’est une sécante. La droite verte en pointillés est la tangente. Réduisez <i>h</i> peu à peu.</p>',
  conjecture: '<ul><li>Quand <i>h</i> devient très petit (positif ou négatif), vers quoi tend la pente de la sécante ?</li><li>Pour <i>f</i>(x) = x², comparez la pente de la tangente et <i>x</i>₀. Quelle formule proposez-vous ?</li><li>Et pour <i>x</i>³/4 ?</li></ul>',
  formalise: '<div class="thm"><p><b>Définition.</b> <i>f</i> est dérivable en <i>a</i> si (<i>f</i>(<i>a</i> + <i>h</i>) − <i>f</i>(<i>a</i>))/<i>h</i> a une limite <i>f′</i>(<i>a</i>) quand <i>h</i> tend vers 0. La tangente en <i>a</i> a pour équation y = <i>f</i>(<i>a</i>) + <i>f′</i>(<i>a</i>)(x − <i>a</i>).</p></div><p><b>Exemple.</b> Pour <i>f</i>(x) = x² : ((<i>a</i> + <i>h</i>)² − <i>a</i>²)/<i>h</i> = (2<i>ah</i> + <i>h</i>²)/<i>h</i> = 2<i>a</i> + <i>h</i>, qui tend vers 2<i>a</i>. Donc <i>f′</i>(<i>a</i>) = 2<i>a</i>, ce que votre expérience suggérait.</p>'
} },

/* ================= MALAGASY CURRICULUM ================= */
{ id: 'pitagora', track: 'malagasy', lab: 'pythag',
  mg: {
  title: 'Teorema Pitagora', level: 'Fototra',
  observe: '<p>Ovay ny <i>a</i> sy ny <i>b</i>, izay lafin’ny zoro mahitsy amin’ny telozoro mahitsizoro. Misy efamira telo apetraka eo amin’ny lafiny telo. Jereo ny velarany eo ambanin’ny sary.</p>',
  conjecture: '<ul><li>Fintino ny velaran’ny efamira lehibe (c²) amin’ny an’ny roa kely (a² sy b²). Inona no hitanao ?</li><li>Mitovy foana ve izany na inona na inona ny <i>a</i> sy <i>b</i> ? Andramo <i>a</i> = <i>b</i>, ary lafiny kely dia kely.</li><li>Soraty amin’ny fehezanteny iray ny tombanao.</li></ul>',
  formalise: '<div class="thm"><p><b>Teorema.</b> Raha <i>a</i> sy <i>b</i> no lafin’ny zoro mahitsy ary <i>c</i> ny lafiny mifanohitra amin’ny zoro mahitsy, dia <i>a</i>² + <i>b</i>² = <i>c</i>².</p></div><p><b>Porofo.</b> Alao ny efamira lehibe manana lafiny <i>a</i> + <i>b</i>. Azo zaraina amin’ny fomba roa izy : telozoro efatra mitovy sy efamira lafiny <i>c</i>, na telozoro efatra mitovy sy efamira roa lafiny <i>a</i> sy <i>b</i>. Mitovy ny velarana : 4·(<i>ab</i>/2) + <i>c</i>² = 4·(<i>ab</i>/2) + <i>a</i>² + <i>b</i>². Noho izany <i>c</i>² = <i>a</i>² + <i>b</i>².</p><p><b>Ohatra amin’ny fiainana.</b> Tohatra 5 m mitanila amin’ny rindrina, 3 m ny elanelana eo amin’ny tongony sy ny rindrina : ny haavon’ny rindrina tratra dia √(5² − 3²) = 4 m. Ny tady misy fatotra 3, 4 ary 5 dia mahatonga zoro mahitsy (3² + 4² = 5²) ; fomba fampiasan’ny mpanamboatra trano izany.</p>'
  },
  fr: {
  title: 'Le théorème de Pythagore (exemples de chez nous)', level: 'Fondamentaux',
  observe: '<p>Déplacez <i>a</i> et <i>b</i>, les côtés de l’angle droit, et lisez les aires des trois carrés sous la figure.</p>',
  conjecture: '<ul><li>Comparez l’aire du grand carré à la somme des deux autres.</li><li>Est-ce toujours vrai ? Testez des cas extrêmes.</li></ul>',
  formalise: '<div class="thm"><p><b>Théorème.</b> <i>a</i>² + <i>b</i>² = <i>c</i>² dans tout triangle rectangle d’hypoténuse <i>c</i>.</p></div><p><b>Preuve.</b> Un carré de côté <i>a</i> + <i>b</i> se découpe de deux manières (voir la leçon du parcours français) : 4·(<i>ab</i>/2) + <i>c</i>² = 4·(<i>ab</i>/2) + <i>a</i>² + <i>b</i>².</p><p><b>Deux applications concrètes.</b> Une échelle de 5 m posée à 3 m d’un mur atteint √(5² − 3²) = 4 m de hauteur. Une corde à nœuds de longueurs 3, 4 et 5 donne un angle droit (3² + 4² = 5²) : méthode utilisée pour tracer les angles droits d’une maison.</p>'
  } },
{ id: 'zoro-telozoro', track: 'malagasy', lab: 'angles',
  mg: {
  title: 'Fitambaran’ny zoro telozoro', level: 'Fototra',
  observe: '<p>Tariho ny tampon-doha telo (A, B, C) ary jereo ny zoro tsirairay sy ny fitambarany eo ambanin’ny sary.</p>',
  conjecture: '<ul><li>Inona ny fitambaran’ny zoro telo rehefa manova ny telozoro ianao ?</li><li>Misy fotoana tsy mitovy ve ny valiny ? Andramo telozoro lava sy tery dia tery.</li></ul>',
  formalise: '<div class="thm"><p><b>Teorema.</b> Ny fitambaran’ny zoron’ny telozoro rehetra dia 180°.</p></div><p><b>Porofo.</b> Ataovy mifanitsy amin’ny AB ny tsipika mitsangana amin’ny C. Mitovy ny zoro alterne-interne : ny zoro ao A dia mitovy amin’ny zoro iray eo amin’ny C, ary ny zoro ao B dia mitovy amin’ny zoro iray hafa eo amin’ny C. Miaraka amin’ny zoro ao C dia zoro telo no mameno tsipika mahitsy, izany hoe 180°.</p>'
  },
  fr: {
  title: 'Somme des angles d’un triangle', level: 'Fondamentaux',
  observe: '<p>Tirez les trois sommets et lisez la somme des angles sous la figure.</p>',
  conjecture: '<ul><li>Que vaut la somme des trois angles quand vous déformez le triangle ?</li><li>Essayez des triangles très allongés ou presque plats.</li></ul>',
  formalise: '<div class="thm"><p><b>Théorème.</b> La somme des angles d’un triangle vaut 180°.</p></div><p><b>Preuve.</b> Menons par C la parallèle à (AB). Les angles alternes-internes sont égaux : l’angle en A se retrouve en C d’un côté, l’angle en B de l’autre. Avec l’angle en C, on obtient trois angles qui forment un angle plat : 180°.</p>'
  } },

/* ================= IB ================= */
{ id: 'ib-quadratics', track: 'ib', lab: 'parabola', en: {
  title: 'Quadratic functions: three forms, one graph', level: 'Functions',
  observe: '<p>Vary <i>a</i>, <i>b</i> and <i>c</i>. Watch the vertex (green) and the <i>x</i>-intercepts (orange). The discriminant is shown below the graph.</p>',
  conjecture: '<ul><li>What does the sign of <i>a</i> do to the graph?</li><li>How does the number of <i>x</i>-intercepts depend on the discriminant?</li><li>Where is the axis of symmetry compared with the two roots?</li></ul>',
  formalise: '<div class="thm"><p><b>Three forms.</b> Standard: <i>f</i>(x) = <i>ax</i>² + <i>bx</i> + <i>c</i>. Factorised: <i>a</i>(x − <i>p</i>)(x − <i>q</i>), roots <i>p</i>, <i>q</i>. Vertex: <i>a</i>(x − <i>h</i>)² + <i>k</i>, with the vertex at (<i>h</i>, <i>k</i>). The axis of symmetry is x = −<i>b</i>/(2<i>a</i>).</p></div><p><b>Show that</b> the axis of symmetry lies midway between the roots. <i>Answer.</i> The roots are (−<i>b</i> ± √Δ)/(2<i>a</i>); their mean is −<i>b</i>/(2<i>a</i>).</p><p><b>Command terms.</b> “Find” asks for an answer; “Show that” asks you to reach a given result with every step visible; “Hence” means use the previous result.</p>'
} },
{ id: 'ib-derivative', track: 'ib', lab: 'tangent', en: {
  title: 'The derivative as a limit', level: 'Calculus',
  observe: '<p>Choose a function and a point <i>x</i>₀. The orange line is a secant through two points at distance <i>h</i>. The dashed green line is the tangent. Make <i>h</i> smaller and smaller, from both sides.</p>',
  conjecture: '<ul><li>What happens to the secant slope as <i>h</i> → 0?</li><li>For <i>f</i>(x) = x², how does the tangent slope depend on <i>x</i>₀?</li><li>Guess the tangent slope for <i>x</i>³/4 at <i>x</i>₀ = 2, then check it.</li></ul>',
  formalise: '<div class="thm"><p><b>Definition.</b> <i>f′</i>(<i>a</i>) = lim<sub><i>h</i>→0</sub> (<i>f</i>(<i>a</i> + <i>h</i>) − <i>f</i>(<i>a</i>))/<i>h</i>. The gradient of the tangent at x = <i>a</i> is <i>f′</i>(<i>a</i>).</p></div><p><b>Show that</b> if <i>f</i>(x) = x³ then <i>f′</i>(x) = 3x². <i>Answer.</i> ((x + <i>h</i>)³ − x³)/<i>h</i> = (3x²<i>h</i> + 3x<i>h</i>² + <i>h</i>³)/<i>h</i> = 3x² + 3x<i>h</i> + <i>h</i>², which tends to 3x². This is the power rule d/dx xⁿ = nxⁿ⁻¹ for n = 3.</p>'
} },

/* ================= PEARSON EDEXCEL ================= */
{ id: 'pearson-angles', track: 'pearson', lab: 'angles', en: {
  title: 'Angle facts and why they hold', level: 'International GCSE · Geometry',
  observe: '<p>Drag the vertices of the triangle. Read each angle and the sum below the figure.</p>',
  conjecture: '<ul><li>What is the sum of the interior angles, whatever the triangle?</li><li>Extend one side of the triangle. What can you say about the exterior angle compared with the two interior angles it is not next to?</li><li>Write both ideas as sentences.</li></ul>',
  formalise: '<div class="thm"><p><b>Angle facts.</b> The interior angles of a triangle add up to 180°. An exterior angle equals the sum of the two opposite interior angles.</p></div><p><b>Proof of the second fact.</b> Let the interior angles be <i>a</i>, <i>b</i>, <i>c</i>, and extend the side beside <i>c</i>. The exterior angle <i>e</i> and <i>c</i> lie on a straight line, so <i>e</i> + <i>c</i> = 180°. Since <i>a</i> + <i>b</i> + <i>c</i> = 180°, we get <i>e</i> = <i>a</i> + <i>b</i>.</p><p><b>Exam habit.</b> When a question says “give reasons”, write each fact in words (“angles on a straight line add to 180°”) next to the step that uses it.</p>'
} },

/* ================= SAT ================= */
{ id: 'sat-quadratics', track: 'sat', lab: 'parabola', en: {
  title: 'Quadratics: solutions, vertex and the discriminant', level: 'Advanced Math',
  observe: '<p>Vary <i>a</i>, <i>b</i> and <i>c</i>. Count how many times the curve crosses the horizontal axis, and watch the discriminant.</p>',
  conjecture: '<ul><li>When does the curve never touch the <i>x</i>-axis?</li><li>When does it touch it at exactly one point?</li><li>If <i>a</i> &gt; 0, is the vertex the highest or the lowest point?</li></ul>',
  formalise: '<div class="thm"><p>For <i>ax</i>² + <i>bx</i> + <i>c</i> = 0: if <i>b</i>² − 4<i>ac</i> &gt; 0 there are 2 real solutions, if = 0 there is 1, if &lt; 0 there are none. The vertex is at x = −<i>b</i>/(2<i>a</i>); it is the minimum if <i>a</i> &gt; 0 and the maximum if <i>a</i> &lt; 0.</p></div><p><b>Practice.</b> For what value of <i>k</i> does x² + 6x + <i>k</i> = 0 have exactly one solution? <i>Solution.</i> The discriminant must be 0: 36 − 4<i>k</i> = 0, so <i>k</i> = 9. On the test, plug a value back in to check: x² + 6x + 9 = (x + 3)².</p>'
} },
{ id: 'sat-probability', track: 'sat', lab: 'dice', en: {
  title: 'Probability with two dice', level: 'Problem-Solving and Data Analysis',
  observe: '<p>Roll two dice many times. The bars show how often each sum appears; the dots show the theoretical probability.</p>',
  conjecture: '<ul><li>Which sum is most common? Why?</li><li>Do the bars match the dots better after 10 rolls or after 1,000?</li><li>Guess the probability of rolling a 7.</li></ul>',
  formalise: '<div class="thm"><p>With fair dice there are 36 equally likely outcomes. P(event) = (favourable outcomes) / 36. For sum <i>s</i> the number of favourable outcomes is 6 − |<i>s</i> − 7|.</p></div><p><b>Practice.</b> A fair die is rolled twice. What is the probability that the sum is at least 10? <i>Solution.</i> Sum 10: 3 ways, 11: 2 ways, 12: 1 way. Total 6 of 36 = 1/6.</p>'
} },

/* ================= OLYMPIAD ================= */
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
  observe: '<p>Ovay ny <i>n</i>. Ny sosona tsirairay miendrika L (manga sy volomboasary mifandimby) dia manampy isa tsy mifamadika.</p>',
  conjecture: '<ul><li>Firy ny efamira ao amin’ny sosona faha-<i>k</i> ?</li><li>Inona ny formula ho an’ny fitambaran’ny <i>n</i> voalohany ?</li></ul>',
  formalise: '<div class="thm"><p><b>Fanambarana.</b> 1 + 3 + 5 + … + (2<i>n</i> − 1) = <i>n</i>².</p></div><p><b>Porofo.</b> Ny sosona faha-<i>k</i> dia L misy efamira <i>k</i> mitsivalana sy <i>k</i> − 1 mitsangana : 2<i>k</i> − 1. Rehefa atambatra ny sosona <i>n</i> voalohany dia tonga efamira <i>n</i> × <i>n</i>.</p>'
  },
  en: {
  title: 'Proofs without words: 1 + 3 + 5 + … = n²', level: 'Number theory',
  observe: '<p>Vary <i>n</i>. Each L-shaped layer (alternately blue and orange) adds an odd number of cells.</p>',
  conjecture: '<ul><li>How many cells does the <i>k</i>-th layer contain?</li><li>What formula gives the sum of the first <i>n</i> odd numbers?</li></ul>',
  formalise: '<div class="thm"><p><b>Claim.</b> 1 + 3 + 5 + … + (2<i>n</i> − 1) = <i>n</i>².</p></div><p><b>Proof.</b> The <i>k</i>-th layer is an L of <i>k</i> cells in a row and <i>k</i> − 1 in a column: 2<i>k</i> − 1 cells. Stacking the first <i>n</i> layers rebuilds an <i>n</i> × <i>n</i> square.</p><p><b>To explore.</b> Compute 1³ + 2³ + … + <i>n</i>³ for <i>n</i> = 1, 2, 3, 4. What do you notice?</p>'
  } },

/* ================= UNIVERSITY BASICS ================= */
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
