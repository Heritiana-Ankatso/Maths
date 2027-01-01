/* Additions to the two original olympiad lessons: extra formalise text and practice (fr/en). */
export const addons = {
'angle-inscrit': {
fr: {
formaliseMore: `<p><b>Preuve du cas général.</b> Soit P un point du cercle, distinct de A et B, et P′ le point diamétralement opposé à P. Si O n’est pas sur [PA] ni [PB], on applique le cas particulier deux fois : ∠APP′ = ½ ∠AOP′ et ∠BPP′ = ½ ∠BOP′. Selon que P′ est à l’intérieur ou à l’extérieur de l’angle APB, on additionne ou on soustrait : ∠APB = ∠APP′ ± ∠P′PB = ½(∠AOP′ ± ∠P′OB) = ½ ∠AOB.</p>
<p><b>Corollaire (Thalès).</b> Si [AB] est un diamètre, ∠AOB = 180° donc ∠APB = 90° pour tout P du cercle.</p>`,
practice: [
{ q: `<p>Un triangle ABC est inscrit dans un cercle de centre O et ∠ACB = 35°. Calculer ∠AOB (O et C du même côté de (AB)).</p>`, a: `<p>L’angle inscrit ∠ACB et l’angle au centre ∠AOB interceptent le même arc AB : ∠AOB = 2 × 35° = 70°.</p>` },
{ q: `<p>Un quadrilatère ABCD est inscrit dans un cercle, avec ∠A = 100° et ∠B = 70°. Calculer ∠C et ∠D.</p>`, a: `<p>Les angles opposés d’un quadrilatère inscrit sont supplémentaires : ∠C = 180° − 100° = 80° et ∠D = 180° − 70° = 110°. Contrôle : 100 + 70 + 80 + 110 = 360°.</p>` },
{ q: `<p>Soit [AB] un diamètre d’un cercle de centre O et P un point du cercle, différent de A et B. Calculer ∠APB, puis prouver que les triangles OPA et OPB sont isocèles.</p>`, a: `<p>∠AOB = 180° (A, O, B alignés), donc ∠APB = 90° (théorème de l’angle inscrit). De plus OA = OP = OB = rayon : OPA est isocèle en O et OPB aussi.</p>` },
{ q: `<p><b>Réciproque de Thalès.</b> Soit ABP un triangle avec ∠APB = 90° et M le milieu de [AB]. Montrer que MP = AB/2, c’est-à-dire que P est sur le cercle de diamètre [AB].</p>`, a: `<p>Soit P′ le symétrique de P par rapport à M. Les diagonales [AB] et [PP′] de APBP′ se coupent en leur milieu commun M : c’est un parallélogramme. Il a un angle droit en P, c’est donc un rectangle, et les diagonales d’un rectangle sont égales : PP′ = AB. Comme M est le milieu de [PP′], MP = PP′/2 = AB/2. ∎</p>` }
] },
en: {
formaliseMore: `<p><b>Proof of the general case.</b> Let P be a point of the circle other than A and B, and P′ the point diametrically opposite P. If O is on neither [PA] nor [PB], apply the special case twice: ∠APP′ = ½ ∠AOP′ and ∠BPP′ = ½ ∠BOP′. Depending on whether P′ lies inside or outside angle APB, add or subtract: ∠APB = ∠APP′ ± ∠P′PB = ½(∠AOP′ ± ∠P′OB) = ½ ∠AOB.</p>
<p><b>Corollary (Thales).</b> If [AB] is a diameter then ∠AOB = 180°, so ∠APB = 90° for every P on the circle.</p>`,
practice: [
{ q: `<p>A triangle ABC is inscribed in a circle with centre O and ∠ACB = 35°. Find ∠AOB (O and C on the same side of (AB)).</p>`, a: `<p>The inscribed angle ∠ACB and the central angle ∠AOB stand on the same arc AB, so ∠AOB = 2 × 35° = 70°.</p>` },
{ q: `<p>A quadrilateral ABCD is inscribed in a circle with ∠A = 100° and ∠B = 70°. Find ∠C and ∠D.</p>`, a: `<p>Opposite angles of a cyclic quadrilateral are supplementary: ∠C = 180° − 100° = 80°, ∠D = 180° − 70° = 110°. Check: 100 + 70 + 80 + 110 = 360°.</p>` },
{ q: `<p>Let [AB] be a diameter of a circle with centre O and P a point of the circle other than A, B. Find ∠APB and prove that triangles OPA and OPB are isosceles.</p>`, a: `<p>∠AOB = 180° (A, O, B collinear) so ∠APB = 90° by the inscribed angle theorem. Also OA = OP = OB = radius, so OPA and OPB are isosceles at O.</p>` },
{ q: `<p><b>Converse of Thales.</b> Let ABP be a triangle with ∠APB = 90° and M the midpoint of [AB]. Show MP = AB/2, i.e. P lies on the circle with diameter [AB].</p>`, a: `<p>Let P′ be the reflection of P in M. The diagonals [AB] and [PP′] of APBP′ bisect each other at M, so it is a parallelogram. It has a right angle at P, hence it is a rectangle, and the diagonals of a rectangle are equal: PP′ = AB. Since M is the midpoint of [PP′], MP = PP′/2 = AB/2. ∎</p>` }
] }
},
'somme-impairs': {
fr: {
formaliseMore: `<p><b>Deuxième preuve (algèbre).</b> n² − (n − 1)² = 2n − 1 pour tout n ≥ 1. En sommant de k = 1 à n la relation k² − (k − 1)² = 2k − 1, les termes de gauche se télescopent : n² − 0² = 1 + 3 + … + (2n − 1).</p>
<p><b>Pour aller plus loin.</b> 1³ + 2³ + … + n³ = (1 + 2 + … + n)² = (n(n + 1)/2)². Vérification : n = 4 donne 1 + 8 + 27 + 64 = 100 = 10².</p>`,
practice: [
{ q: `<p>Calculer 1 + 3 + 5 + … + 99.</p>`, a: `<p>Le dernier terme est 99 = 2·50 − 1, donc la somme vaut 50² = 2500.</p>` },
{ q: `<p>Montrer que 2 + 4 + … + 2n = n(n + 1).</p>`, a: `<p>Chaque terme pair 2k vaut (2k − 1) + 1. La somme est donc (1 + 3 + … + (2n − 1)) + n = n² + n = n(n + 1).</p>` },
{ q: `<p>On note T<sub>n</sub> = 1 + 2 + … + n = n(n + 1)/2. Montrer que T<sub>n−1</sub> + T<sub>n</sub> = n² (deux nombres triangulaires consécutifs donnent un carré).</p>`, a: `<p>T<sub>n−1</sub> + T<sub>n</sub> = (n − 1)n/2 + n(n + 1)/2 = n((n − 1) + (n + 1))/2 = n·2n/2 = n². ∎</p>` },
{ q: `<p>Démontrer par récurrence que 1³ + 2³ + … + n³ = (n(n + 1)/2)².</p>`, a: `<p>Pour n = 1 : 1 = 1². Hérédité : si la formule est vraie au rang n, alors 1³ + … + n³ + (n + 1)³ = (n(n + 1)/2)² + (n + 1)³ = (n + 1)²(n²/4 + n + 1) = (n + 1)²(n + 2)²/4 = ((n + 1)(n + 2)/2)², ce qui est la formule au rang n + 1. ∎</p>` }
] },
en: {
formaliseMore: `<p><b>Second proof (algebra).</b> n² − (n − 1)² = 2n − 1 for every n ≥ 1. Sum the relation k² − (k − 1)² = 2k − 1 over k = 1, …, n: the left-hand sides telescope to n² − 0² = 1 + 3 + … + (2n − 1).</p>
<p><b>Going further.</b> 1³ + 2³ + … + n³ = (1 + 2 + … + n)² = (n(n + 1)/2)². Check: n = 4 gives 1 + 8 + 27 + 64 = 100 = 10².</p>`,
practice: [
{ q: `<p>Compute 1 + 3 + 5 + … + 99.</p>`, a: `<p>The last term is 99 = 2·50 − 1, so the sum is 50² = 2500.</p>` },
{ q: `<p>Show that 2 + 4 + … + 2n = n(n + 1).</p>`, a: `<p>Each even term 2k equals (2k − 1) + 1. So the sum is (1 + 3 + … + (2n − 1)) + n = n² + n = n(n + 1).</p>` },
{ q: `<p>Let T<sub>n</sub> = 1 + 2 + … + n = n(n + 1)/2. Show that T<sub>n−1</sub> + T<sub>n</sub> = n² (two consecutive triangular numbers add up to a square).</p>`, a: `<p>T<sub>n−1</sub> + T<sub>n</sub> = (n − 1)n/2 + n(n + 1)/2 = n((n − 1) + (n + 1))/2 = n·2n/2 = n². ∎</p>` },
{ q: `<p>Prove by induction that 1³ + 2³ + … + n³ = (n(n + 1)/2)².</p>`, a: `<p>For n = 1: 1 = 1². Inductive step: if the formula holds at rank n then 1³ + … + n³ + (n + 1)³ = (n(n + 1)/2)² + (n + 1)³ = (n + 1)²(n²/4 + n + 1) = (n + 1)²(n + 2)²/4 = ((n + 1)(n + 2)/2)², which is the formula at rank n + 1. ∎</p>` }
] }
}
};
