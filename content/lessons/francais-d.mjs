/* Lessons of the French collège + Seconde, part D (gaps found against the official programmes). Figures: assets/labs/francais-d.js (prefix frd-). Format: see content/AUTHORING.md */
export default [

/* ---------------------------------------------------------------- 1. angles */
{ id: 'angles-paralleles-somme', track: 'francais', lab: 'frd-angles',
fr: {
  title: 'Angles, droites parallèles et somme des angles', level: 'Cinquième → Quatrième',
 observe: `<p>Dans le mode « deux droites et une sécante », choisissez une paire d’angles (<b>correspondants</b>, <b>alternes-internes</b>, <b>co-internes</b>) et faites varier l’angle $\\theta$ de la sécante. Lisez les deux mesures. Puis inclinez la droite $d_{2}$ avec le curseur : que deviennent les mesures ?</p><p>Passez ensuite au mode « triangle et parallèle » : déplacez $A,B,C$ et regardez la somme des trois angles.</p>`,
 conjecture: `<ul><li>Quand $d_{1}\\parallel d_{2}$, quelles paires d’angles sont égales ? lesquelles ont pour somme $180^\\circ$ ?</li><li>Quand $d_{2}$ est inclinée, les angles alternes-internes peuvent-ils rester égaux ?</li><li>Quelle est la somme des angles d’un triangle, quels que soient les points $A,B,C$ ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Propriété admise (point de départ).</b> Deux droites coupées par une sécante sont parallèles si et seulement si les angles <b>correspondants</b> sont égaux.</p></div>
<div class="thm"><p><b>Théorème.</b> Soit une sécante qui coupe $d_{1}$ et $d_{2}$.</p><ol><li>Si $d_{1}\\parallel d_{2}$, les angles <b>alternes-internes</b> sont égaux et les angles <b>co-internes</b> sont supplémentaires (somme $180^\\circ$). Réciproquement, si des angles alternes-internes sont égaux, $d_{1}\\parallel d_{2}$.</li><li>La somme des angles d’un triangle est $180^\\circ$.</li><li>Un angle extérieur d’un triangle est égal à la somme des deux angles intérieurs non adjacents.</li></ol></div>
<p><b>Preuve.</b> (1) Notons $\\alpha$ l’angle alterne-interne situé en $P_{1}$, et $\\beta$ son alterne-interne en $P_{2}$. L’angle $\\beta$ est <b>opposé par le sommet</b> à un angle $\\gamma$ en $P_{2}$, donc $\\beta=\\gamma$. Or $\\gamma$ et $\\alpha$ sont correspondants. Si $d_{1}\\parallel d_{2}$, la propriété admise donne $\\gamma=\\alpha$, donc $\\beta=\\alpha$. Réciproquement, si $\\beta=\\alpha$, alors $\\gamma=\\beta=\\alpha$ : les correspondants sont égaux et les droites sont parallèles. Les angles co-internes $\\alpha$ et $\\delta$ : $\\delta$ et $\\beta$ forment un angle plat, donc $\\delta=180^\\circ-\\beta=180^\\circ-\\alpha$.</p>
<p>(2) Soit $ABC$ et la parallèle à $(AB)$ passant par $C$. Avec la sécante $(AC)$, l’angle que fait cette parallèle avec $[CA]$ (du côté opposé à $B$) est alterne-interne avec l’angle $\\hat{A}$ : il vaut $\\hat{A}$. De même, avec la sécante $(BC)$, l’angle de l’autre côté vaut $\\hat{B}$. Autour de $C$, les trois angles $\\hat{A},\\hat{C},\\hat{B}$ forment un angle plat : $\\hat{A}+\\hat{B}+\\hat{C}=180^\\circ$.</p>
<p>(3) Si $D$ est sur $(BC)$ après $C$, l’angle extérieur $ACD$ vaut $180^\\circ-\\hat{C}$ (angle plat) $=\\hat{A}+\\hat{B}$ d’après (2). ∎</p>
<p><b>Corollaire.</b> La somme des angles d’un polygone convexe à $n$ côtés est $(n-2)\\times 180^\\circ$ : on le découpe en $n-2$ triangles à partir d’un sommet.</p>`,
 practice: [
 { q: `<p>Deux droites parallèles sont coupées par une sécante ; un des huit angles mesure $65^\\circ$. Donner les sept autres.</p>`,
 a: `<p>Les angles opposés par le sommet sont égaux, les angles adjacents sont supplémentaires, et les correspondants sont égaux (parallèles). Il y a donc quatre angles de <b>$65^\\circ$</b> et quatre angles de $180^\\circ-65^\\circ=$ <b>$115^\\circ$</b>.</p>` },
 { q: `<p>Un triangle $ABC$ a $\\hat{A}=48^\\circ$ et $\\hat{B}=73^\\circ$. Calculer $\\hat{C}$. Si $ABC$ est isocèle en $A$ avec $\\hat{A}=40^\\circ$, calculer $\\hat{B}$.</p>`,
 a: `<p>$\\hat{C}=180^\\circ-48^\\circ-73^\\circ=$ <b>$59^\\circ$</b>. Isocèle en $A$ : $\\hat{B}=\\hat{C}$, donc $2\\hat{B}=180^\\circ-40^\\circ=140^\\circ$ et $\\hat{B}=$ <b>$70^\\circ$</b>.</p>` },
 { q: `<p>Les droites $(AB)$ et $(CD)$ sont coupées par la sécante $(AC)$. Des angles alternes-internes mesurent $70^\\circ$ et $70^\\circ$ dans un cas, $70^\\circ$ et $75^\\circ$ dans un autre. Que peut-on dire ?</p>`,
 a: `<p>Cas 1 : alternes-internes égaux, donc $(AB)\\parallel(CD)$ (réciproque). Cas 2 : $70^\\circ\\ne 75^\\circ$, donc les droites ne sont <b>pas parallèles</b> (sinon ces angles seraient égaux).</p>` },
 { q: `<p>Un triangle a deux angles de $50^\\circ$ et $60^\\circ$. Quelle est la mesure de l’angle extérieur au troisième sommet ? Redémontrer le résultat sans calculer le troisième angle.</p>`,
 a: `<p>L’angle extérieur vaut $50^\\circ+60^\\circ=$ <b>$110^\\circ$</b>. Preuve : l’angle intérieur au troisième sommet est $180^\\circ-50^\\circ-60^\\circ=70^\\circ$, et l’angle extérieur est son supplémentaire : $180^\\circ-70^\\circ=110^\\circ$. En général, $180^\\circ-\\hat{C}=\\hat{A}+\\hat{B}$ car $\\hat{A}+\\hat{B}+\\hat{C}=180^\\circ$.</p>` },
 { q: `<p>Démontrer que la somme des angles d’un quadrilatère convexe est $360^\\circ$, puis calculer l’angle d’un hexagone régulier.</p>`,
 a: `<p>La diagonale $[AC]$ coupe le quadrilatère $ABCD$ en deux triangles $ABC$ et $ACD$. La somme de tous les angles est $2\\times 180^\\circ=$ <b>$360^\\circ$</b> (les angles en $A$ et en $C$ se décomposent). Hexagone : $(6-2)\\times 180^\\circ=720^\\circ$, soit $720^\\circ\\div 6=$ <b>$120^\\circ$</b> par angle (6 angles égaux).</p>` }
 ]
},
en: {
  title: 'Angles, parallel lines and the angle sum', level: 'Year 8 → Year 9 (Cinquième → Quatrième)',
 observe: `<p>In the “two lines and a transversal” mode, pick a pair of angles (<b>corresponding</b>, <b>alternate interior</b>, <b>co-interior</b>) and change the angle $\\theta$ of the transversal. Read both measures. Then tilt the line $d_{2}$ with the slider: what happens to the measures?</p><p>Switch to the “triangle and parallel” mode: move $A,B,C$ and watch the sum of the three angles.</p>`,
 conjecture: `<ul><li>When $d_{1}\\parallel d_{2}$, which pairs of angles are equal? Which add up to $180^\\circ$?</li><li>When $d_{2}$ is tilted, can alternate interior angles stay equal?</li><li>What is the sum of the angles of a triangle, whatever the points $A,B,C$?</li></ul>`,
 formalise: `<div class="thm"><p><b>Accepted property (starting point).</b> Two lines cut by a transversal are parallel if and only if the <b>corresponding</b> angles are equal.</p></div>
<div class="thm"><p><b>Theorem.</b> A transversal cuts $d_{1}$ and $d_{2}$.</p><ol><li>If $d_{1}\\parallel d_{2}$, the <b>alternate interior</b> angles are equal and the <b>co-interior</b> angles are supplementary (sum $180^\\circ$). Conversely, if alternate interior angles are equal, then $d_{1}\\parallel d_{2}$.</li><li>The angles of a triangle add up to $180^\\circ$.</li><li>An exterior angle of a triangle equals the sum of the two non-adjacent interior angles.</li></ol></div>
<p><b>Proof.</b> (1) Let $\\alpha$ be the alternate interior angle at $P_{1}$ and $\\beta$ its alternate partner at $P_{2}$. The angle $\\beta$ is <b>vertically opposite</b> to an angle $\\gamma$ at $P_{2}$, so $\\beta=\\gamma$. Now $\\gamma$ and $\\alpha$ are corresponding. If $d_{1}\\parallel d_{2}$, the accepted property gives $\\gamma=\\alpha$, hence $\\beta=\\alpha$. Conversely, if $\\beta=\\alpha$ then $\\gamma=\\beta=\\alpha$: corresponding angles are equal, so the lines are parallel. For co-interior angles $\\alpha$ and $\\delta$: $\\delta$ and $\\beta$ make a straight angle, so $\\delta=180^\\circ-\\beta=180^\\circ-\\alpha$.</p>
<p>(2) Take $ABC$ and the parallel to $(AB)$ through $C$. With the transversal $(AC)$, the angle this parallel makes with $[CA]$ (on the side opposite to $B$) is alternate interior to $\\hat{A}$, so it equals $\\hat{A}$. Likewise, with the transversal $(BC)$, the angle on the other side equals $\\hat{B}$. Around $C$, the three angles $\\hat{A},\\hat{C},\\hat{B}$ make a straight angle: $\\hat{A}+\\hat{B}+\\hat{C}=180^\\circ$.</p>
<p>(3) If $D$ lies on $(BC)$ beyond $C$, the exterior angle $ACD$ equals $180^\\circ-\\hat{C}$ (straight angle) $=\\hat{A}+\\hat{B}$ by (2). ∎</p>
<p><b>Corollary.</b> The angles of a convex $n$-gon add up to $(n-2)\\times 180^\\circ$: cut it into $n-2$ triangles from one vertex.</p>`,
 practice: [
 { q: `<p>Two parallel lines are cut by a transversal; one of the eight angles measures $65^\\circ$. Give the other seven.</p>`,
 a: `<p>Vertically opposite angles are equal, adjacent angles are supplementary, and corresponding angles are equal (parallel lines). So four angles are <b>$65^\\circ$</b> and four are $180^\\circ-65^\\circ=$ <b>$115^\\circ$</b>.</p>` },
 { q: `<p>A triangle $ABC$ has $\\hat{A}=48^\\circ$ and $\\hat{B}=73^\\circ$. Find $\\hat{C}$. If $ABC$ is isosceles at $A$ with $\\hat{A}=40^\\circ$, find $\\hat{B}$.</p>`,
 a: `<p>$\\hat{C}=180^\\circ-48^\\circ-73^\\circ=$ <b>$59^\\circ$</b>. Isosceles at $A$: $\\hat{B}=\\hat{C}$, so $2\\hat{B}=180^\\circ-40^\\circ=140^\\circ$ and $\\hat{B}=$ <b>$70^\\circ$</b>.</p>` },
 { q: `<p>Lines $(AB)$ and $(CD)$ are cut by the transversal $(AC)$. Alternate interior angles measure $70^\\circ$ and $70^\\circ$ in one case, $70^\\circ$ and $75^\\circ$ in another. What can you conclude?</p>`,
 a: `<p>Case 1: equal alternate interior angles, so $(AB)\\parallel(CD)$ (converse). Case 2: $70^\\circ\\ne 75^\\circ$, so the lines are <b>not parallel</b> (otherwise these angles would be equal).</p>` },
 { q: `<p>A triangle has two angles of $50^\\circ$ and $60^\\circ$. What is the exterior angle at the third vertex? Prove the result without computing the third angle.</p>`,
 a: `<p>The exterior angle is $50^\\circ+60^\\circ=$ <b>$110^\\circ$</b>. Proof: the interior angle at the third vertex is $180^\\circ-50^\\circ-60^\\circ=70^\\circ$, and the exterior angle is its supplement: $180^\\circ-70^\\circ=110^\\circ$. In general, $180^\\circ-\\hat{C}=\\hat{A}+\\hat{B}$ because $\\hat{A}+\\hat{B}+\\hat{C}=180^\\circ$.</p>` },
 { q: `<p>Prove that the angles of a convex quadrilateral add up to $360^\\circ$, then find the angle of a regular hexagon.</p>`,
 a: `<p>The diagonal $[AC]$ cuts the quadrilateral $ABCD$ into two triangles $ABC$ and $ACD$. The total of all angles is $2\\times 180^\\circ=$ <b>$360^\\circ$</b> (the angles at $A$ and $C$ split up). Hexagon: $(6-2)\\times 180^\\circ=720^\\circ$, so $720^\\circ\\div 6=$ <b>$120^\\circ$</b> per angle (six equal angles).</p>` }
 ]
}},

/* ------------------------------------------------- 2. symétrie centrale */
{ id: 'symetrie-centrale-parallelogramme', track: 'francais', lab: 'frd-symcentrale',
fr: {
  title: 'Symétrie centrale et parallélogramme', level: 'Cinquième',
 observe: `<p>Le point $A'$ est le symétrique de $A$ par rapport à $O$, de même pour $B'$. Déplacez $O,A,B$ et observez le quadrilatère $ABA'B'$.</p><p>Essayez de placer $A$ et $B$ pour que $OA=OB$, puis pour que $(OA)\\perp(OB)$, puis les deux à la fois. Lisez la nature du quadrilatère.</p>`,
 conjecture: `<ul><li>Que dire de $O$ par rapport à $[AA']$ et $[BB']$ ?</li><li>Comparez les longueurs $AB$ et $A'B'$, et les directions de $(AB)$ et $(A'B')$.</li><li>Quand $ABA'B'$ est-il un rectangle ? un losange ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définition.</b> Le symétrique de $A$ par rapport à $O$ est le point $A'$ tel que $O$ est le milieu de $[AA']$.</p></div>
<div class="thm"><p><b>Théorème.</b></p><ol><li>La symétrie centrale conserve les longueurs, l’alignement et les angles ; l’image d’une droite est une droite <b>parallèle</b>.</li><li>Un quadrilatère est un parallélogramme si et seulement si ses diagonales ont <b>même milieu</b>.</li><li>Un parallélogramme est un rectangle si et seulement si ses diagonales ont même longueur ; c’est un losange si et seulement si ses diagonales sont perpendiculaires.</li></ol></div>
<p><b>Preuve.</b> (1) Soient $M,N$ et leurs symétriques $M',N'$ par rapport à $O$ ($O$ non aligné avec $M,N$). Les triangles $OMN$ et $OM'N'$ ont $OM=OM',ON=ON'$ et des angles en $O$ opposés par le sommet, donc égaux : ils sont isométriques, d’où $MN=M'N'$ et $\\hat{O}MN=\\hat{O}M'N'$. Ces deux angles sont alternes-internes pour les droites $(MN),(M'N')$ et la sécante $(MM')$ : elles sont parallèles (réciproque de la leçon sur les angles).</p>
<p>(2) Si les diagonales $[AC]$ et $[BD]$ ont même milieu $O$, alors $C$ et $D$ sont les symétriques de $A$ et $B$ : par (1), $(AB)\\parallel(CD)$ et $(BC)\\parallel(DA)$ (même argument avec $B,C$) : c’est un parallélogramme. Réciproquement, soit $ABCD$ un parallélogramme, $O$ le milieu de $[AC]$ et $D'$ le symétrique de $B$ par rapport à $O$. Par ce qui précède, $ABCD'$ est un parallélogramme : $(CD')$ est la parallèle à $(AB)$ passant par $C$, et $(AD')$ la parallèle à $(BC)$ passant par $A$. Ce sont aussi les droites $(CD)$ et $(AD)$ ; elles se coupent en un seul point, donc $D'=D$ et $O$ est le milieu de $[BD]$.</p>
<p>(3) Les diagonales d’un parallélogramme ont même milieu $O$. Elles sont égales $\\iff OA=OB$ ; alors le triangle $AOB$ est isocèle, et les triangles $ABC$ et $BAD$ ont $AB$ commun, $BC=AD,AC=BD$ : ils sont isométriques, donc $\\hat{A}BC=\\hat{B}AD$ ; ces angles sont co-internes pour $(AD)\\parallel(BC)$, donc de somme $180^\\circ$ : chacun vaut $90^\\circ$. Réciproquement un rectangle a ses diagonales égales (triangles rectangles $ABC,BAD$, même preuve). Si $AC\\perp BD,(OB)$ est hauteur et médiane du triangle $ABC$, qui est donc isocèle en $B$ : $AB=BC$, le parallélogramme est un losange ; la réciproque se démontre en lisant l’argument à l’envers (médiane d’un triangle isocèle $=$ hauteur). ∎</p>`,
 practice: [
 { q: `<p>Dans un repère, $O(1\\,;\\,2)$ et $A(4\\,;\\,3)$. Calculer les coordonnées du symétrique $A'$ de $A$ par rapport à $O$.</p>`,
 a: `<p>$O$ est le milieu de $[AA']$ : $1=\\frac{4+x'}{2}$ donc $x'=-2;\\ 2=\\frac{3+y'}{2}$ donc $y'=1$. <b>$A'(-2\\,;\\,1)$</b>.</p>` },
 { q: `<p>$A(-1\\,;\\,0),B(3\\,;\\,1),C(4\\,;\\,4)$. Trouver $D$ pour que $ABCD$ soit un parallélogramme et le vérifier.</p>`,
 a: `<p>Les diagonales $[AC]$ et $[BD]$ ont même milieu. Milieu de $[AC]$ : (1,5 ; 2). $D$ est le symétrique de $B$ : $x_{D}=2\\times 1{,}5-3=0,y_{D}=2\\times 2-1=3$ : <b>$D(0\\,;\\,3)$</b>. Vérification : le déplacement de $A$ vers $B$ est (4 ; 1), de $D$ vers $C$ aussi $(4-0\\,;\\,4-3)=(4\\,;\\,1)$. ✓</p>` },
 { q: `<p>Démontrer qu’un quadrilatère dont les diagonales ont même milieu et même longueur est un rectangle.</p>`,
 a: `<p>Même milieu : parallélogramme (théorème, 2). Diagonales égales : rectangle (théorème, 3).</p>` },
 { q: `<p>Démontrer que le symétrique d’un cercle de centre $A$ et de rayon $r$ par rapport à $O$ est le cercle de centre $A'$ et de rayon $r$.</p>`,
 a: `<p>Soit $M$ sur le cercle $(AM=r)$ et $M'$ son symétrique. La symétrie conserve les longueurs : $A'M'=AM=r$, donc $M'$ est sur le cercle de centre $A'$, rayon $r$. Réciproquement tout point $N$ de ce cercle est le symétrique de son propre symétrique, qui est sur le premier cercle.</p>` },
 { q: `<p>$ABCD$ est un parallélogramme avec $AB=AD$. Montrer que ses diagonales sont perpendiculaires.</p>`,
 a: `<p>Soit $O$ le milieu de $[BD]$ (et de $[AC]$). Le triangle $ABD$ est isocèle en $A$ : la médiane $(AO)$ est aussi hauteur, donc $(AC)\\perp(BD)$. $ABCD$ est un losange.</p>` }
 ]
},
en: {
  title: 'Point reflection and parallelograms', level: 'Year 8 (Cinquième)',
 observe: `<p>The point $A'$ is the image of $A$ under the point reflection (central symmetry) about $O$; the same for $B'$. Move $O,A,B$ and look at the quadrilateral $ABA'B'$.</p><p>Try to place $A$ and $B$ so that $OA=OB$, then so that $(OA)\\perp(OB)$, then both. Read the nature of the quadrilateral.</p>`,
 conjecture: `<ul><li>What can you say about $O$ with respect to $[AA']$ and $[BB']$?</li><li>Compare the lengths $AB$ and $A'B'$, and the directions of $(AB)$ and $(A'B')$.</li><li>When is $ABA'B'$ a rectangle? a rhombus?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definition.</b> The image of $A$ under the point reflection about $O$ is the point $A'$ such that $O$ is the midpoint of $[AA']$.</p></div>
<div class="thm"><p><b>Theorem.</b></p><ol><li>The point reflection preserves lengths, alignment and angles; the image of a line is a <b>parallel</b> line.</li><li>A quadrilateral is a parallelogram if and only if its diagonals have the <b>same midpoint</b>.</li><li>A parallelogram is a rectangle if and only if its diagonals have equal length; it is a rhombus if and only if its diagonals are perpendicular.</li></ol></div>
<p><b>Proof.</b> (1) Let $M,N$ have images $M',N'$ about $O$ ($O$ not collinear with $M,N$). Triangles $OMN$ and $OM'N'$ have $OM=OM',ON=ON'$ and vertically opposite, hence equal, angles at $O$: they are congruent, so $MN=M'N'$ and $\\hat{O}MN=\\hat{O}M'N'$. These two angles are alternate interior for the lines $(MN),(M'N')$ and the transversal $(MM')$: the lines are parallel (converse in the lesson on angles).</p>
<p>(2) If the diagonals $[AC]$ and $[BD]$ have the same midpoint $O$, then $C$ and $D$ are the images of $A$ and $B$: by (1), $(AB)\\parallel(CD)$ and $(BC)\\parallel(DA)$ (same argument with $B,C$): a parallelogram. Conversely, let $ABCD$ be a parallelogram, $O$ the midpoint of $[AC]$ and $D'$ the image of $B$ about $O$. By the above, $ABCD'$ is a parallelogram: $(CD')$ is the parallel to $(AB)$ through $C$, and $(AD')$ the parallel to $(BC)$ through $A$. These are also the lines $(CD)$ and $(AD)$; they meet in a single point, so $D'=D$ and $O$ is the midpoint of $[BD]$.</p>
<p>(3) The diagonals of a parallelogram share a midpoint $O$. They are equal $\\iff OA=OB$; then triangles $ABC$ and $BAD$ have $AB$ in common, $BC=AD,AC=BD$: they are congruent, so $\\hat{A}BC=\\hat{B}AD$; these angles are co-interior for $(AD)\\parallel(BC)$, so they add up to $180^\\circ$: each is $90^\\circ$. Conversely a rectangle has equal diagonals (right triangles $ABC,BAD$, same proof). If $AC\\perp BD,(OB)$ is both altitude and median of triangle $ABC$, which is therefore isosceles at $B$: $AB=BC$, so the parallelogram is a rhombus; the converse is the same argument read backwards (the median of an isosceles triangle is also its altitude). ∎</p>`,
 practice: [
 { q: `<p>In a frame, $O(1,2)$ and $A(4,3)$. Find the coordinates of the image $A'$ of $A$ about $O$.</p>`,
 a: `<p>$O$ is the midpoint of $[AA']$: $1=\\frac{4+x'}{2}$ so $x'=-2;\\ 2=\\frac{3+y'}{2}$ so $y'=1$. <b>$A'(-2,1)$</b>.</p>` },
 { q: `<p>$A(-1,0),B(3,1),C(4,4)$. Find $D$ so that $ABCD$ is a parallelogram and check it.</p>`,
 a: `<p>The diagonals $[AC]$ and $[BD]$ have the same midpoint. Midpoint of $[AC]$: (1.5, 2). $D$ is the image of $B$: $x_{D}=2\\times 1.5-3=0,y_{D}=2\\times 2-1=3$: <b>$D(0,3)$</b>. Check: the move from $A$ to $B$ is (4, 1), and from $D$ to $C$ it is $(4-0,4-3)=(4,1)$. ✓</p>` },
 { q: `<p>Prove that a quadrilateral whose diagonals have the same midpoint and the same length is a rectangle.</p>`,
 a: `<p>Same midpoint: parallelogram (theorem, 2). Equal diagonals: rectangle (theorem, 3).</p>` },
 { q: `<p>Prove that the image of a circle with centre $A$ and radius $r$ about $O$ is the circle with centre $A'$ and radius $r$.</p>`,
 a: `<p>Let $M$ lie on the circle $(AM=r)$ and $M'$ be its image. The reflection preserves lengths: $A'M'=AM=r$, so $M'$ is on the circle with centre $A'$, radius $r$. Conversely every point $N$ of that circle is the image of its own image, which lies on the first circle.</p>` },
 { q: `<p>$ABCD$ is a parallelogram with $AB=AD$. Show that its diagonals are perpendicular.</p>`,
 a: `<p>Let $O$ be the midpoint of $[BD]$ (and of $[AC]$). Triangle $ABD$ is isosceles at $A$: the median $(AO)$ is also an altitude, so $(AC)\\perp(BD)$. $ABCD$ is a rhombus.</p>` }
 ]
}},

/* ------------------------------------------------ 3. repérage et distance */
{ id: 'reperage-distance-plan', track: 'francais', lab: 'frd-repere',
fr: {
  title: 'Repérage dans le plan, distance et milieu', level: 'Cinquième → Seconde',
 observe: `<p>Trois points à coordonnées entières sont placés dans un repère orthonormé. Déplacez-les et lisez $AB^2,AC^2,BC^2$, le milieu de $[AB]$ et la nature du triangle. Le triangle en pointillés est le triangle rectangle qui donne $AB$.</p><p>Placez les points pour obtenir un triangle isocèle, puis un triangle rectangle.</p>`,
 conjecture: `<ul><li>Comment calculer $AB^2$ à partir des coordonnées de $A$ et $B$ ?</li><li>Quel lien entre les trois carrés $AB^2,AC^2,BC^2$ quand le triangle est rectangle ?</li><li>Comment obtenir le milieu de $[AB]$ ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Théorème.</b> Dans un repère orthonormé, avec $A(x_{A}\\,;\\,y_{A})$ et $B(x_{B}\\,;\\,y_{B})$ :</p><ol><li>$AB=\\sqrt{(x_{B}-x_{A})^2+(y_{B}-y_{A})^2}$.</li><li>Le milieu de $[AB]$ est $M\\left(\\frac{x_{A}+x_{B}}{2}\\,;\\,\\frac{y_{A}+y_{B}}{2}\\right)$.</li><li>Le cercle de centre $\\Omega(a\\,;\\,b)$ et de rayon $r$ est l’ensemble des points $(x\\,;\\,y)$ tels que $(x-a)^2+(y-b)^2=r^2$.</li><li>Le triangle $ABC$ est rectangle en $A$ si et seulement si $AB^2+AC^2=BC^2$.</li></ol></div>
<p><b>Preuve.</b> (1) Soit $H(x_{B}\\,;\\,y_{A})$. Le triangle $AHB$ est rectangle en $H$ ($AH$ est horizontal, $HB$ vertical, le repère est orthogonal) avec $AH=|x_{B}-x_{A}|$ et $HB=|y_{B}-y_{A}|$ (le repère est normé). Le théorème de Pythagore donne $AB^2$. (Si $H=A$ ou $B$, la formule est évidente.)</p>
<p>(2) Posons $M$ comme indiqué. Par (1), $$\\begin{aligned}AM^2 &=\\left(\\frac{x_{B}-x_{A}}{2}\\right)^2+\\left(\\frac{y_{B}-y_{A}}{2}\\right)^2 \\\\ &=\\frac{AB^2}{4},\\end{aligned}$$ et de même $MB^2=\\frac{AB^2}{4}$. Donc $AM=MB=\\frac{AB}{2}$, d’où $AM+MB=AB$ : égalité dans l’inégalité triangulaire, donc $M$ est sur $[AB]$, équidistant des extrémités : c’est le milieu.</p>
<p>(3) Par (1), la distance de $(x\\,;\\,y)$ à $\\Omega$ est $\\sqrt{(x-a)^2+(y-b)^2}$, égale à $r$ si et seulement si son carré vaut $r^2(r>0)$.</p>
<p>(4) Théorème de Pythagore et sa réciproque, appliqués avec les carrés calculés par (1). ∎</p>`,
 practice: [
 { q: `<p>$A(-2\\,;\\,1)$ et $B(4\\,;\\,9)$. Calculer $AB$ et le milieu de $[AB]$.</p>`,
 a: `<p>$AB^2=6^2+8^2=100,AB=$ <b>10</b>. Milieu : $\\left(\\frac{-2+4}{2}\\,;\\,\\frac{1+9}{2}\\right)=$ <b>(1 ; 5)</b>.</p>` },
 { q: `<p>$A(0\\,;\\,0),B(4\\,;\\,3),C(-3\\,;\\,4)$. Quelle est la nature du triangle $ABC$ ?</p>`,
 a: `<p>$$\\begin{aligned}&AB^2=16+9=25, \\\\ &AC^2=9+16=25, \\\\ &BC^2=49+1=50.\\end{aligned}$$ $AB=AC$ : isocèle en $A$. $AB^2+AC^2=50=BC^2$ : rectangle en $A$. Le triangle est <b>rectangle isocèle en $A$</b>.</p>` },
 { q: `<p>Trouver le point $M$ de l’axe des abscisses équidistant de $A(1\\,;\\,3)$ et $B(5\\,;\\,1)$.</p>`,
 a: `<p>$M(x\\,;\\,0)$. $MA^2=(x-1)^2+9,MB^2=(x-5)^2+1$. Égalité : $x^2-2x+10=x^2-10x+26$, donc $8x=16$ et $x=2$. <b>$M(2\\,;\\,0)$</b> ; vérification : $MA^2=1+9=10=MB^2=9+1$.</p>` },
 { q: `<p>$A(1\\,;\\,1),B(5\\,;\\,2),C(6\\,;\\,6),D(2\\,;\\,5)$. Montrer que $ABCD$ est un losange, mais pas un carré.</p>`,
 a: `<p>Milieu de $[AC]$ : (3,5 ; 3,5) ; milieu de $[BD]$ : (3,5 ; 3,5) : parallélogramme. $AB^2=16+1=17$ et $BC^2=1+16=17$ : deux côtés consécutifs égaux, donc losange. Diagonales : $AC^2=50,BD^2=9+9=18\\ne 50$ : pas un rectangle, donc <b>pas un carré</b>.</p>` },
 { q: `<p>Combien de points à coordonnées entières le cercle de centre $O(0\\,;\\,0)$ et de rayon 5 contient-il ?</p>`,
 a: `<p>On cherche $x^2+y^2=25$ avec $|x|,|y|\\le 5$. Les carrés possibles : 0, 1, 4, 9, 16, 25. Décompositions de 25 : $0+25,9+16,16+9,25+0$. Points : $(\\pm 5\\,;\\,0),(0\\,;\\,\\pm 5)$ soit 4 points ; $(\\pm 3\\,;\\,\\pm 4),(\\pm 4\\,;\\,\\pm 3)$ soit 8 points. Total : <b>12 points</b>.</p>` }
 ]
},
en: {
  title: 'Coordinates in the plane, distance and midpoint', level: 'Year 8 → Year 11 (Cinquième → Seconde)',
 observe: `<p>Three points with integer coordinates sit in an orthonormal frame. Move them and read $AB^2,AC^2,BC^2$, the midpoint of $[AB]$ and the nature of the triangle. The dashed right triangle is the one that gives $AB$.</p><p>Place the points to get an isosceles triangle, then a right-angled one.</p>`,
 conjecture: `<ul><li>How do you compute $AB^2$ from the coordinates of $A$ and $B$?</li><li>What relation holds between $AB^2,AC^2,BC^2$ when the triangle is right-angled?</li><li>How do you get the midpoint of $[AB]$?</li></ul>`,
 formalise: `<div class="thm"><p><b>Theorem.</b> In an orthonormal frame, with $A(x_{A},y_{A})$ and $B(x_{B},y_{B})$:</p><ol><li>$AB=\\sqrt{(x_{B}-x_{A})^2+(y_{B}-y_{A})^2}$.</li><li>The midpoint of $[AB]$ is $M\\left(\\frac{x_{A}+x_{B}}{2},\\frac{y_{A}+y_{B}}{2}\\right)$.</li><li>The circle with centre $\\Omega(a,b)$ and radius $r$ is the set of points $(x,y)$ with $(x-a)^2+(y-b)^2=r^2$.</li><li>Triangle $ABC$ is right-angled at $A$ if and only if $AB^2+AC^2=BC^2$.</li></ol></div>
<p><b>Proof.</b> (1) Let $H(x_{B},y_{A})$. Triangle $AHB$ is right-angled at $H$ ($AH$ is horizontal, $HB$ vertical; the frame is orthogonal) with $AH=|x_{B}-x_{A}|$ and $HB=|y_{B}-y_{A}|$ (the frame is normed). Pythagoras gives $AB^2$. (If $H=A$ or $B$, the formula is obvious.)</p>
<p>(2) Define $M$ as stated. By (1), $$\\begin{aligned}AM^2 &=\\left(\\frac{x_{B}-x_{A}}{2}\\right)^2+\\left(\\frac{y_{B}-y_{A}}{2}\\right)^2 \\\\ &=\\frac{AB^2}{4},\\end{aligned}$$ and likewise $MB^2=\\frac{AB^2}{4}$. So $AM=MB=\\frac{AB}{2}$ and $AM+MB=AB$: equality in the triangle inequality, so $M$ is on $[AB]$, equidistant from the ends: the midpoint.</p>
<p>(3) By (1), the distance from $(x,y)$ to $\\Omega$ is $\\sqrt{(x-a)^2+(y-b)^2}$, which equals $r$ if and only if its square is $r^2(r>0)$.</p>
<p>(4) Pythagoras’ theorem and its converse, applied with the squares computed by (1). ∎</p>`,
 practice: [
 { q: `<p>$A(-2,1)$ and $B(4,9)$. Find $AB$ and the midpoint of $[AB]$.</p>`,
 a: `<p>$AB^2=6^2+8^2=100,AB=$ <b>10</b>. Midpoint: $\\left(\\frac{-2+4}{2},\\frac{1+9}{2}\\right)=$ <b>(1, 5)</b>.</p>` },
 { q: `<p>$A(0,0),B(4,3),C(-3,4)$. What kind of triangle is $ABC$?</p>`,
 a: `<p>$$\\begin{aligned}&AB^2=16+9=25, \\\\ &AC^2=9+16=25, \\\\ &BC^2=49+1=50.\\end{aligned}$$ $AB=AC$: isosceles at $A$. $AB^2+AC^2=50=BC^2$: right-angled at $A$. The triangle is <b>right isosceles at $A$</b>.</p>` },
 { q: `<p>Find the point $M$ on the x-axis equidistant from $A(1,3)$ and $B(5,1)$.</p>`,
 a: `<p>$M(x,0)$. $MA^2=(x-1)^2+9,MB^2=(x-5)^2+1$. Equating: $x^2-2x+10=x^2-10x+26$, so $8x=16$ and $x=2$. <b>$M(2,0)$</b>; check: $MA^2=1+9=10=MB^2=9+1$.</p>` },
 { q: `<p>$A(1,1),B(5,2),C(6,6),D(2,5)$. Show that $ABCD$ is a rhombus but not a square.</p>`,
 a: `<p>Midpoint of $[AC]$: (3.5, 3.5); midpoint of $[BD]$: (3.5, 3.5): a parallelogram. $AB^2=16+1=17$ and $BC^2=1+16=17$: two consecutive sides are equal, so it is a rhombus. Diagonals: $AC^2=50,BD^2=9+9=18\\ne 50$: not a rectangle, hence <b>not a square</b>.</p>` },
 { q: `<p>How many points with integer coordinates lie on the circle with centre $O(0,0)$ and radius 5?</p>`,
 a: `<p>We need $x^2+y^2=25$ with $|x|,|y|\\le 5$. Possible squares: 0, 1, 4, 9, 16, 25. Decompositions of 25: $0+25,9+16,16+9,25+0$. Points: $(\\pm 5,0),(0,\\pm 5)$, that is 4 points; $(\\pm 3,\\pm 4),(\\pm 4,\\pm 3)$, that is 8 points. Total: <b>12 points</b>.</p>` }
 ]
}},

/* -------------------------------------------- 4. quartiles, boîtes, σ */
{ id: 'quartiles-boite-ecart-type', track: 'francais', lab: 'frd-boite',
fr: {
  title: 'Quartiles, diagramme en boîte et écart-type', level: 'Seconde',
 observe: `<p>Une série de 12 valeurs est représentée par des points et par un diagramme en boîte : les moustaches vont du minimum au maximum, la boîte de $Q_{1}$ à $Q_{3}$, le trait épais est la médiane. Le triangle vert est la moyenne, le tireté vert l’intervalle moyenne $\\pm\\sigma$.</p><p>Changez de série, puis déplacez le curseur de la plus grande valeur. Quelles quantités bougent ? lesquelles restent fixes ?</p>`,
 conjecture: `<ul><li>Quelle proportion de la série se trouve dans la boîte ?</li><li>Une valeur extrême modifie-t-elle plus la médiane ou la moyenne ? l’écart interquartile ou l’écart-type ?</li><li>Deux séries de même moyenne peuvent-elles avoir des écarts-types très différents ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définitions.</b> Pour une série de $n$ valeurs rangées par ordre croissant : la <b>médiane</b> partage la série en deux moitiés ; le <b>premier quartile</b> $Q_{1}$ est la plus petite valeur de la série telle qu’au moins 25 % des valeurs lui soient inférieures ou égales ; $Q_{3}$ est la plus petite valeur telle qu’au moins 75 % des valeurs lui soient inférieures ou égales. L’<b>écart interquartile</b> est $Q_{3}-Q_{1}$. La <b>variance</b> est $V=\\frac{1}{n}\\sum(x_{i}-m)^2$ et l’<b>écart-type</b> $\\sigma=\\sqrt{V}$, où $m$ est la moyenne.</p></div>
<div class="thm"><p><b>Théorème.</b></p><ol><li>$Q_{1}$ est la valeur de rang $\\lceil\\frac{n}{4}\\rceil$ et $Q_{3}$ celle de rang $\\lceil\\frac{3n}{4}\\rceil$ ; plus de 50 % des valeurs sont dans $[Q_{1}\\,;\\,Q_{3}]$.</li><li>$V=\\frac{1}{n}\\sum x_{i}^2-m^2$.</li><li>Si $y_{i}=ax_{i}+b$, alors la moyenne devient $am+b$ et l’écart-type $|a|\\sigma$.</li></ol></div>
<p><b>Preuve.</b> (1) Le rang $k$ est le plus petit entier avec $\\frac{k}{n}\\ge\\frac{1}{4}$, soit $k=\\lceil\\frac{n}{4}\\rceil$ ; idem pour $\\frac{3}{4}$. Les valeurs strictement inférieures à $Q_{1}$ occupent des rangs $<\\lceil\\frac{n}{4}\\rceil$ : leur proportion est $<25\\,\\%$. Les valeurs strictement supérieures à $Q_{3}$ sont au plus 25 %. Les valeurs hors de $[Q_{1}\\,;\\,Q_{3}]$ sont donc en proportion $<25\\,\\%+25\\,\\%=50\\,\\%$, et plus de 50 % sont dans la boîte.</p>
<p>(2) $$\\begin{aligned}\\frac{1}{n}\\sum(x_{i}-m)^2 &=\\frac{1}{n}\\sum x_{i}^2-2m\\cdot\\frac{1}{n}\\sum x_{i}+m^2 \\\\ &=\\frac{1}{n}\\sum x_{i}^2-2m^2+m^2 \\\\ &=\\frac{1}{n}\\sum x_{i}^2-m^2.\\end{aligned}$$</p>
<p>(3) La moyenne des $y_{i}$ est $am+b$ (linéarité). Alors $y_{i}-(am+b)=a(x_{i}-m)$, donc la variance est $a^2V$ et l’écart-type $\\sqrt{a^2V}=|a|\\sigma$. ∎</p>
<p><b>Lecture.</b> Médiane et quartiles sont <em>robustes</em> : ils ne changent pas quand la plus grande valeur grandit. Moyenne et écart-type ne le sont pas.</p>`,
 practice: [
 { q: `<p>Série : 3, 5, 6, 8, 9, 12, 14, 15, 17, 20. Donner médiane, $Q_{1},Q_{3}$ et l’écart interquartile.</p>`,
 a: `<p>$n=10$. Médiane : $\\frac{9+12}{2}=$ <b>10,5</b>. $Q_{1}$ : rang $\\lceil 2{,}5\\rceil=3$, donc <b>6</b>. $Q_{3}$ : rang $\\lceil 7{,}5\\rceil=8$, donc <b>15</b>. Écart interquartile : $15-6=$ <b>9</b>.</p>` },
 { q: `<p>Calculer la moyenne et l’écart-type de 2, 4, 4, 4, 5, 5, 7, 9.</p>`,
 a: `<p>Somme $=40,m=5$. Somme des carrés $=4+16+16+16+25+25+49+81=232$, donc $V=\\frac{232}{8}-25=29-25=4$ et $\\sigma=$ <b>2</b>.</p>` },
 { q: `<p>Deux classes ont la même moyenne 12 : les notes de $A$ sont 11, 12, 12, 13 ; celles de $B$ sont 4, 10, 14, 20. Comparer leurs écarts-types et commenter.</p>`,
 a: `<p>Classe $A$ : $V=\\frac{1+0+0+1}{4}=0{,}5,\\sigma_{A}=\\sqrt{0{,}5}\\approx$ <b>0,71</b>. Classe $B$ : $V=\\frac{64+4+4+64}{4}=34,\\sigma_{B}=\\sqrt{34}\\approx$ <b>5,83</b>. Même moyenne, mais les notes de $B$ sont beaucoup plus dispersées.</p>` },
 { q: `<p>Des températures en °C ont pour moyenne 20 et écart-type 3. Donner moyenne et écart-type en °F, sachant que $F=1{,}8C+32$.</p>`,
 a: `<p>Par le théorème (3), avec $a=1{,}8$ et $b=32$ : moyenne $=1{,}8\\times 20+32=$ <b>$68^\\circ\\text{F}$</b> ; écart-type $=1{,}8\\times 3=$ <b>$5{,}4^\\circ\\text{F}$</b> (le décalage $b$ ne change pas la dispersion).</p>` },
 { q: `<p>La série 3, 4, 5, 6, 7 reçoit une sixième valeur, 100. Comparer avant/après moyenne, médiane, $Q_{1},Q_{3}$.</p>`,
 a: `<p>Avant : moyenne 5, médiane $5,Q_{1}=$ rang $\\lceil 1{,}25\\rceil=2$ : $4;\\ Q_{3}=$ rang $\\lceil 3{,}75\\rceil=4$ : 6. Après $(n=6)$ : moyenne $=\\frac{125}{6}\\approx$ <b>20,8</b> ; médiane $=\\frac{5+6}{2}=$ <b>5,5</b> ; $Q_{1}=$ rang $\\lceil 1{,}5\\rceil=2$ : <b>4</b> ; $Q_{3}=$ rang $\\lceil 4{,}5\\rceil=5$ : <b>7</b>. La moyenne est multipliée par plus de 4, médiane et quartiles bougent à peine.</p>` }
 ]
},
en: {
  title: 'Quartiles, box plots and standard deviation', level: 'Year 10 (Seconde)',
 observe: `<p>A series of 12 values is shown as dots and as a box plot: the whiskers go from the minimum to the maximum, the box from $Q_{1}$ to $Q_{3}$, the thick bar is the median. The green triangle is the mean, the green dashes are the interval mean $\\pm\\sigma$.</p><p>Change the series, then move the slider for the largest value. Which quantities move? Which stay fixed?</p>`,
 conjecture: `<ul><li>What share of the series lies inside the box?</li><li>Does an extreme value change the median or the mean more? The interquartile range or the standard deviation?</li><li>Can two series with the same mean have very different standard deviations?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definitions.</b> For $n$ values sorted in increasing order: the <b>median</b> splits the series into two halves; the <b>first quartile</b> $Q_{1}$ is the smallest value of the series such that at least 25% of the values are less than or equal to it; $Q_{3}$ is the smallest value such that at least 75% of the values are less than or equal to it. The <b>interquartile range</b> is $Q_{3}-Q_{1}$. The <b>variance</b> is $V=\\frac{1}{n}\\sum(x_{i}-m)^2$ and the <b>standard deviation</b> $\\sigma=\\sqrt{V}$, where $m$ is the mean.</p></div>
<div class="thm"><p><b>Theorem.</b></p><ol><li>$Q_{1}$ is the value of rank $\\lceil\\frac{n}{4}\\rceil$ and $Q_{3}$ the value of rank $\\lceil\\frac{3n}{4}\\rceil$; more than 50% of the values lie in $[Q_{1},Q_{3}]$.</li><li>$V=\\frac{1}{n}\\sum x_{i}^2-m^2$.</li><li>If $y_{i}=ax_{i}+b$, the mean becomes $am+b$ and the standard deviation $|a|\\sigma$.</li></ol></div>
<p><b>Proof.</b> (1) The rank $k$ is the least integer with $\\frac{k}{n}\\ge\\frac{1}{4}$, i.$\\mathrm{e}$. $k=\\lceil\\frac{n}{4}\\rceil$; same for $\\frac{3}{4}$. Values strictly below $Q_{1}$ have ranks $<\\lceil\\frac{n}{4}\\rceil$: their share is $<25\\,\\%$. Values strictly above $Q_{3}$ are at most 25%. So values outside $[Q_{1},Q_{3}]$ are $<25\\,\\%+25\\,\\%=50\\,\\%$, and more than 50% are inside the box.</p>
<p>(2) $$\\begin{aligned}\\frac{1}{n}\\sum(x_{i}-m)^2 &=\\frac{1}{n}\\sum x_{i}^2-2m\\cdot\\frac{1}{n}\\sum x_{i}+m^2 \\\\ &=\\frac{1}{n}\\sum x_{i}^2-2m^2+m^2 \\\\ &=\\frac{1}{n}\\sum x_{i}^2-m^2.\\end{aligned}$$</p>
<p>(3) The mean of the $y_{i}$ is $am+b$ (linearity). Then $y_{i}-(am+b)=a(x_{i}-m)$, so the variance is $a^2V$ and the standard deviation $\\sqrt{a^2V}=|a|\\sigma$. ∎</p>
<p><b>Reading.</b> The median and quartiles are <em>robust</em>: they do not change when the largest value grows. The mean and standard deviation are not.</p>`,
 practice: [
 { q: `<p>Series: 3, 5, 6, 8, 9, 12, 14, 15, 17, 20. Find the median, $Q_{1},Q_{3}$ and the interquartile range.</p>`,
 a: `<p>$n=10$. Median: $\\frac{9+12}{2}=$ <b>10.5</b>. $Q_{1}$: rank $\\lceil 2.5\\rceil=3$, so <b>6</b>. $Q_{3}$: rank $\\lceil 7.5\\rceil=8$, so <b>15</b>. Interquartile range: $15-6=$ <b>9</b>.</p>` },
 { q: `<p>Compute the mean and standard deviation of 2, 4, 4, 4, 5, 5, 7, 9.</p>`,
 a: `<p>Sum $=40,m=5$. Sum of squares $=4+16+16+16+25+25+49+81=232$, so $V=\\frac{232}{8}-25=29-25=4$ and $\\sigma=$ <b>2</b>.</p>` },
 { q: `<p>Two classes have the same mean 12: class $A$ has marks 11, 12, 12, 13; class $B$ has 4, 10, 14, 20. Compare their standard deviations and comment.</p>`,
 a: `<p>Class $A$: $V=\\frac{1+0+0+1}{4}=0.5,\\sigma_{A}=\\sqrt{0.5}\\approx$ <b>0.71</b>. Class $B$: $V=\\frac{64+4+4+64}{4}=34,\\sigma_{B}=\\sqrt{34}\\approx$ <b>5.83</b>. Same mean, but the marks of $B$ are far more spread out.</p>` },
 { q: `<p>Temperatures in °C have mean 20 and standard deviation 3. Give the mean and standard deviation in °F, given $F=1.8C+32$.</p>`,
 a: `<p>By theorem (3) with $a=1.8$ and $b=32$: mean $=1.8\\times 20+32=$ <b>$68^\\circ\\text{F}$</b>; standard deviation $=1.8\\times 3=$ <b>$5.4^\\circ\\text{F}$</b> (the shift $b$ does not change the spread).</p>` },
 { q: `<p>The series 3, 4, 5, 6, 7 receives a sixth value, 100. Compare the mean, median, $Q_{1},Q_{3}$ before and after.</p>`,
 a: `<p>Before: mean 5, median $5,Q_{1}=$ rank $\\lceil 1.25\\rceil=2$: $4;\\ Q_{3}=$ rank $\\lceil 3.75\\rceil=4$: 6. After $(n=6)$: mean $=\\frac{125}{6}\\approx$ <b>20.8</b>; median $=\\frac{5+6}{2}=$ <b>5.5</b>; $Q_{1}=$ rank $\\lceil 1.5\\rceil=2$: <b>4</b>; $Q_{3}=$ rank $\\lceil 4.5\\rceil=5$: <b>7</b>. The mean is multiplied by more than 4; the median and quartiles hardly move.</p>` }
 ]
}},

/* ------------------------------------------- 5. échantillonnage */
{ id: 'echantillonnage-fluctuation', track: 'francais', lab: 'frd-echantillon',
fr: {
  title: 'Échantillonnage et fluctuation', level: 'Seconde',
 observe: `<p>On tire 100 échantillons de taille $n$ dans une population où la proportion d’un caractère est $p$. Chaque point est la fréquence observée dans un échantillon. La bande verte est l’intervalle $\\left[p-\\frac{1}{\\sqrt{n}}\\,;\\,p+\\frac{1}{\\sqrt{n}}\\right]$.</p><p>Faites varier $n$ (25, 100, 400, 1600) et $p$, cliquez plusieurs fois sur « Simuler » et notez le nombre d’échantillons dans la bande.</p>`,
 conjecture: `<ul><li>Quand $n$ grandit, que devient la largeur du nuage de points ?</li><li>Combien d’échantillons sur 100 sortent de la bande, en général ?</li><li>Si une fréquence observée est hors de la bande, que peut-on penser de la valeur supposée de $p$ ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Propriété (admise en partie).</b> Si $p\\in[0{,}2\\,;\\,0{,}8]$ et $n\\ge 25$, la fréquence $f$ d’un échantillon aléatoire de taille $n$ appartient à $I=\\left[p-\\frac{1}{\\sqrt{n}}\\,;\\,p+\\frac{1}{\\sqrt{n}}\\right]$ avec une probabilité d’au moins 0,95. $I$ est un <b>intervalle de fluctuation au seuil de 95 %</b>.</p></div>
<div class="thm"><p><b>Règle de décision.</b> On fait l’hypothèse que la proportion vaut $p$. Si la fréquence observée $f$ est hors de $I$, on <b>rejette</b> l’hypothèse (avec un risque d’erreur d’environ 5 %) ; sinon on ne la rejette pas, ce qui ne prouve pas qu’elle soit vraie.</p></div>
<div class="thm"><p><b>Estimation.</b> Si $n\\ge 25$ et si la fréquence observée $f$ vérifie $0{,}2\\le f\\le 0{,}8$, alors $\\left[f-\\frac{1}{\\sqrt{n}}\\,;\\,f+\\frac{1}{\\sqrt{n}}\\right]$ est un <b>intervalle de confiance</b> de $p$ au niveau 95 % (au moins).</p></div>
<p><b>Explication.</b> Pour $n$ grand, la loi binomiale est proche d’une loi normale d’écart-type $\\sqrt{\\frac{p(1-p)}{n}}$, et 95 % des fréquences sont à moins de 1,96 écart-type de $p$ (ce résultat est admis à ce niveau). Or $p(1-p)\\le\\frac{1}{4}$ (car $\\frac{1}{4}-p(1-p)=\\left(p-\\frac{1}{2}\\right)^2\\ge 0$), donc $$\\begin{aligned}1{,}96\\sqrt{\\frac{p(1-p)}{n}} &\\le 1{,}96\\times\\frac{1}{2\\sqrt{n}} \\\\ &=\\frac{0{,}98}{\\sqrt{n}} <\\frac{1}{\\sqrt{n}}\\end{aligned}$$ : l’intervalle proposé est un peu plus large que l’intervalle à $1{,}96\\sigma$, donc sa probabilité est au moins 0,95. Pour l’estimation : $$f\\in\\left[p-\\frac{1}{\\sqrt{n}}\\,;\\,p+\\frac{1}{\\sqrt{n}}\\right]\\iff p\\in\\left[f-\\frac{1}{\\sqrt{n}}\\,;\\,f+\\frac{1}{\\sqrt{n}}\\right]\\,,$$ deux écritures équivalentes d’$|f-p|\\le\\frac{1}{\\sqrt{n}}$.</p>
<p><b>Conséquence.</b> La largeur $\\frac{2}{\\sqrt{n}}$ est divisée par 2 quand $n$ est multiplié par 4 : pour gagner une décimale de précision il faut 100 fois plus de données.</p>`,
 practice: [
 { q: `<p>Une urne contient, dit-on, 50 % de boules rouges. On tire 100 boules (avec remise) : 63 sont rouges. Rejette-t-on l’hypothèse ?</p>`,
 a: `<p>$$\\begin{aligned}I &=[0{,}5-0{,}1\\,;\\,0{,}5+0{,}1] \\\\ &=[0{,}4\\,;\\,0{,}6].\\end{aligned}$$ $f=0{,}63\\notin I$ : on <b>rejette</b> l’hypothèse $p=0{,}5$ (risque d’environ 5 %).</p>` },
 { q: `<p>Une pièce est lancée 400 fois : 228 « pile ». La pièce est-elle équilibrée ?</p>`,
 a: `<p>$f=\\frac{228}{400}=0{,}57$. $$\\begin{aligned}I &=\\left[0{,}5-\\frac{1}{20}\\,;\\,0{,}5+\\frac{1}{20}\\right] \\\\ &=[0{,}45\\,;\\,0{,}55].\\end{aligned}$$ $0{,}57\\notin I$ : on soupçonne que la pièce est <b>truquée</b> (au seuil de 5 %).</p>` },
 { q: `<p>Un sondage sur 1 000 personnes donne 54 % d’opinions favorables. Donner un intervalle de confiance. Peut-on affirmer qu’une majorité est favorable ?</p>`,
 a: `<p>$\\frac{1}{\\sqrt{1000}}\\approx 0{,}0316$. Intervalle : $[0{,}54-0{,}0316\\,;\\,0{,}54+0{,}0316]\\approx$ <b>[0,508 ; 0,572]</b>. La borne inférieure dépasse 0,5 : avec une confiance d’au moins 95 %, la majorité est favorable.</p>` },
 { q: `<p>Quelle taille d’échantillon faut-il pour que l’intervalle de confiance ait une demi-largeur au plus 0,02 ?</p>`,
 a: `<p>$\\frac{1}{\\sqrt{n}}\\le 0{,}02\\iff\\sqrt{n}\\ge 50\\iff n\\ge$ <b>2 500</b>.</p>` }
 ]
},
en: {
  title: 'Sampling and fluctuation', level: 'Year 10 (Seconde)',
 observe: `<p>We draw 100 samples of size $n$ from a population in which the proportion with some trait is $p$. Each dot is the frequency observed in one sample. The green band is the interval $\\left[p-\\frac{1}{\\sqrt{n}},p+\\frac{1}{\\sqrt{n}}\\right]$.</p><p>Change $n$ (25, 100, 400, 1600) and $p$, click “Simulate” several times and note how many samples fall in the band.</p>`,
 conjecture: `<ul><li>As $n$ grows, what happens to the width of the cloud of dots?</li><li>How many samples out of 100 fall outside the band, typically?</li><li>If an observed frequency is outside the band, what can you think of the assumed value of $p$?</li></ul>`,
 formalise: `<div class="thm"><p><b>Property (partly accepted).</b> If $p\\in[0.2,0.8]$ and $n\\ge 25$, the frequency $f$ of a random sample of size $n$ lies in $I=\\left[p-\\frac{1}{\\sqrt{n}},p+\\frac{1}{\\sqrt{n}}\\right]$ with probability at least 0.95. $I$ is a <b>95% fluctuation interval</b>.</p></div>
<div class="thm"><p><b>Decision rule.</b> Assume the proportion is $p$. If the observed frequency $f$ is outside $I$, <b>reject</b> the assumption (with an error risk of about 5%); otherwise do not reject it, which does not prove it true.</p></div>
<div class="thm"><p><b>Estimation.</b> If $n\\ge 25$ and the observed frequency $f$ satisfies $0.2\\le f\\le 0.8$, then $\\left[f-\\frac{1}{\\sqrt{n}},f+\\frac{1}{\\sqrt{n}}\\right]$ is a <b>confidence interval</b> for $p$ at level 95% (at least).</p></div>
<p><b>Explanation.</b> For large $n$ the binomial law is close to a normal law with standard deviation $\\sqrt{\\frac{p(1-p)}{n}}$, and 95% of the frequencies are within 1.96 standard deviations of $p$ (accepted at this level). Now $p(1-p)\\le\\frac{1}{4}$ (because $\\frac{1}{4}-p(1-p)=\\left(p-\\frac{1}{2}\\right)^2\\ge 0$), so $$\\begin{aligned}1.96\\sqrt{\\frac{p(1-p)}{n}} &\\le 1.96\\times\\frac{1}{2\\sqrt{n}} \\\\ &=\\frac{0.98}{\\sqrt{n}} <\\frac{1}{\\sqrt{n}}\\end{aligned}$$: the proposed interval is slightly wider than the $1.96\\sigma$ interval, so its probability is at least 0.95. For the estimation: $$f\\in\\left[p-\\frac{1}{\\sqrt{n}},p+\\frac{1}{\\sqrt{n}}\\right]\\iff p\\in\\left[f-\\frac{1}{\\sqrt{n}},f+\\frac{1}{\\sqrt{n}}\\right]\\,,$$ two ways of writing $|f-p|\\le\\frac{1}{\\sqrt{n}}$.</p>
<p><b>Consequence.</b> The width $\\frac{2}{\\sqrt{n}}$ is halved when $n$ is multiplied by 4: one more decimal of precision needs 100 times more data.</p>`,
 practice: [
 { q: `<p>An urn is said to hold 50% red balls. We draw 100 balls (with replacement): 63 are red. Do we reject the claim?</p>`,
 a: `<p>$I=[0.5-0.1,0.5+0.1]=[0.4,0.6]$. $f=0.63\\notin I$: we <b>reject</b> $p=0.5$ (risk about 5%).</p>` },
 { q: `<p>A coin is tossed 400 times: 228 heads. Is the coin fair?</p>`,
 a: `<p>$f=\\frac{228}{400}=0.57$. $$\\begin{aligned}I &=\\left[0.5-\\frac{1}{20},0.5+\\frac{1}{20}\\right] \\\\ &=[0.45,0.55].\\end{aligned}$$ $0.57\\notin I$: we suspect the coin is <b>biased</b> (5% level).</p>` },
 { q: `<p>A poll of 1,000 people gives 54% in favour. Give a confidence interval. Can we say a majority is in favour?</p>`,
 a: `<p>$\\frac{1}{\\sqrt{1000}}\\approx 0.0316$. Interval: $[0.54-0.0316,0.54+0.0316]\\approx$ <b>[0.508, 0.572]</b>. The lower bound exceeds 0.5: with at least 95% confidence, a majority is in favour.</p>` },
 { q: `<p>What sample size makes the confidence interval’s half-width at most 0.02?</p>`,
 a: `<p>$\\frac{1}{\\sqrt{n}}\\le 0.02\\iff\\sqrt{n}\\ge 50\\iff n\\ge$ <b>2,500</b>.</p>` }
 ]
}},

/* ------------------------------------------------ 6. algorithmique */
{ id: 'algorithmique-boucles-variables', track: 'francais', lab: 'frd-algo',
fr: {
  title: 'Algorithmique : variables et boucles (Euclide, seuil)', level: 'Seconde',
 observe: `<p>La figure exécute un petit programme Python <b>pas à pas</b> : la ligne en surbrillance vient d’être exécutée, le tableau donne les valeurs des variables. Choisissez « Algorithme d’Euclide », laissez $a=84$ et $b=36$, cliquez sur « Pas suivant » jusqu’à la fin. Recommencez avec d’autres valeurs.</p><p>Puis choisissez « Recherche d’un seuil » : un capital de 1000 € placé à $t\\,\\%$ par an ; combien d’années pour atteindre l’objectif ? Essayez $t=1,3,10$.</p>`,
 conjecture: `<ul><li>Que calcule le programme d’Euclide ? Que remarquez-vous sur les valeurs de $b$ ?</li><li>Pourquoi la boucle « tant que » s’arrête-t-elle ?</li><li>Dans la recherche de seuil, que vaut $n$ à la fin, et comment le justifier ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Vocabulaire.</b> Une <b>variable</b> est un nom qui désigne une valeur ; l’<b>affectation</b> <code>x = expression</code> calcule l’expression avec les valeurs actuelles puis range le résultat dans $x$. Une boucle <code>while condition:</code> répète son bloc tant que la condition est vraie ; <code>for i in range(1, n+1):</code> le répète pour $i=1,\\ldots,n$.</p></div>
<div class="thm"><p><b>Théorème (Euclide).</b> Pour deux entiers $$\\begin{aligned}&a\\ge b>0, \\\\ &\\operatorname{PGCD}(a\\,;\\,b)=\\operatorname{PGCD}(b\\,;\\,r)\\end{aligned}$$ où $r$ est le reste de la division de $a$ par $b$. Le programme de la figure se termine et affiche $\\operatorname{PGCD}(a\\,;\\,b)$.</p></div>
<p><b>Preuve.</b> Écrivons $a=bq+r$. Tout diviseur commun de $a$ et $b$ divise $a-bq=r$ ; tout diviseur commun de $b$ et $r$ divise $bq+r=a$. Les couples $(a,b)$ et $(b,r)$ ont donc les mêmes diviseurs communs, donc le même PGCD. À chaque tour, $b$ est remplacé par $r<b$ : la suite des valeurs de $b$ est une suite d’entiers positifs ou nuls <b>strictement décroissante</b>, elle ne peut être infinie : la boucle s’arrête, avec $b=0$. À ce moment $\\operatorname{PGCD}(a\\,;\\,0)=a$, qui est le PGCD de départ (invariant : le PGCD de $(a,b)$ ne change pas). ∎</p>
<div class="thm"><p><b>Méthode : invariant et terminaison.</b> Pour prouver une boucle, on cherche (i) une propriété <b>invariante</b> vraie avant la boucle et conservée à chaque tour, (ii) une quantité entière qui <b>décroît</b> (ou une suite croissante qui finit par franchir la condition).</p></div>
<p><b>Exemple : recherche de seuil.</b> Le programme calcule $c=1000\\times q^{n}$ (avec $q=1+\\frac{t}{100}$) ; l’invariant est « $c=1000q^{n}$ ». Comme $q>1,c$ croît vers l’infini, donc la condition $c<$ objectif finit par être fausse. Le programme affiche le <b>plus petit</b> $n$ tel que $1000q^{n}\\ge$ objectif, car $c$ est croissante et le test est fait avant chaque nouvelle année. Exemple : $$\\begin{aligned}1000\\times 1{,}03^{23} &\\approx 1973{,}59 \\\\ &<2000 \\\\ &\\le 1000\\times 1{,}03^{24} \\\\ &\\approx 2032{,}79,\\end{aligned}$$ donc $n=24$.</p>`,
 practice: [
 { q: `<p>Exécuter à la main l’algorithme d’Euclide pour $a=252,b=198$.</p>`,
 a: `<p>$252\\,\\%198=54$, donc $(a,b)=(198\\,;\\,54)$. $198\\,\\%54=36\\to(54\\,;\\,36)$. $54\\,\\%36=18\\to(36\\,;\\,18)$. $36\\,\\%18=0\\to(18\\,;\\,0)$. Le programme affiche <b>18</b> $=\\operatorname{PGCD}(252\\,;\\,198)$.</p>` },
 { q: `<p>Un capital de 1000 € est placé à 3 % par an. Combien d’années faut-il pour dépasser 2000 € ? Vérifier avec la figure, et expliquer pourquoi le programme ne peut pas tourner indéfiniment.</p>`,
 a: `<p>$$\\begin{aligned}&1000\\times 1{,}03^{n}\\ge 2000 \\\\ &\\iff n\\ge\\frac{\\ln 2}{\\ln 1{,}03}\\approx 23{,}45,\\end{aligned}$$ donc $n=$ <b>24</b> $$(1000\\times 1{,}03^{23}\\approx 1973{,}59\\,;\\,1000\\times 1{,}03^{24}\\approx 2032{,}79)\\,.$$ Le capital est multiplié par $1{,}03>1$ à chaque tour : il tend vers $+\\infty$ et dépasse 2000 en un nombre fini de tours.</p>` },
 { q: `<p>Écrire un programme Python qui affiche le plus petit entier $n$ tel que $n^2>500$.</p>`,
 a: `<p><code>n = 0</code><br><code>while n * n &lt;= 500:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;n = n + 1</code><br><code>print(n)</code></p><p>Comme $22^2=484\\le 500$ et $23^2=529>500$, le programme affiche <b>23</b>. Terminaison : $n^2$ croît et dépasse 500.</p>` },
 { q: `<p>Démontrer que le programme « <code>s = 0</code> ; <code>for i in range(1, n+1): s = s + i</code> » termine avec $s=\\frac{n(n+1)}{2}$. Calculer pour $n=100$.</p>`,
 a: `<p>Invariant : après le tour $i,s=\\frac{i(i+1)}{2}$. Avant la boucle $(i=0),s=0$ ✓. Si c’est vrai au tour $i-1$, alors $$\\begin{aligned}s &=\\frac{(i-1)i}{2}+i \\\\ &=\\frac{i(i-1+2)}{2} =\\frac{i(i+1)}{2}\\end{aligned}$$ ✓. Au dernier tour, $i=n$. Pour $n=100$ : $100\\times\\frac{101}{2}=$ <b>5050</b>.</p>` },
 { q: `<p>Que se passe-t-il si, dans le programme de seuil, on remplace le taux par 0 % ? Comment corriger ?</p>`,
 a: `<p>Avec $q=1,c$ reste égal à 1000 : la condition $c<2000$ reste vraie, la boucle ne s’arrête <b>jamais</b> (boucle infinie). Il faut tester avant que le taux est strictement positif, ou limiter le nombre de tours.</p>` }
 ]
},
en: {
  title: 'Algorithms: variables and loops (Euclid, threshold search)', level: 'Year 10 (Seconde)',
 observe: `<p>The figure runs a small Python program <b>step by step</b>: the highlighted line has just been executed, the table shows the variables. Choose “Euclid’s algorithm”, keep $a=84$ and $b=36$, click “Next step” until the end. Repeat with other values.</p><p>Then choose “Threshold search”: a capital of €1000 invested at $t\\,\\%$ a year; how many years to reach the target? Try $t=1,3,10$.</p>`,
 conjecture: `<ul><li>What does Euclid’s program compute? What do you notice about the values of $b$?</li><li>Why does the “while” loop stop?</li><li>In the threshold search, what is $n$ at the end, and how can we justify it?</li></ul>`,
 formalise: `<div class="thm"><p><b>Vocabulary.</b> A <b>variable</b> is a name for a value; the <b>assignment</b> <code>x = expression</code> evaluates the expression with the current values and stores the result in $x$. A loop <code>while condition:</code> repeats its block as long as the condition is true; <code>for i in range(1, n+1):</code> repeats it for $i=1,\\ldots,n$.</p></div>
<div class="thm"><p><b>Theorem (Euclid).</b> For integers $a\\ge b>0$, GCD$(a,b)=$ GCD$(b,r)$ where $r$ is the remainder of $a$ divided by $b$. The program in the figure terminates and prints GCD$(a,b)$.</p></div>
<p><b>Proof.</b> Write $a=bq+r$. Any common divisor of $a$ and $b$ divides $a-bq=r$; any common divisor of $b$ and $r$ divides $bq+r=a$. So the pairs $(a,b)$ and $(b,r)$ have the same common divisors, hence the same GCD. At each turn $b$ is replaced by $r<b$: the values of $b$ form a <b>strictly decreasing</b> sequence of non-negative integers, which cannot be infinite: the loop stops, with $b=0$. Then GCD$(a,0)=a$, which is the original GCD (invariant: the GCD of $(a,b)$ never changes). ∎</p>
<div class="thm"><p><b>Method: invariant and termination.</b> To prove a loop, look for (i) an <b>invariant</b> property true before the loop and preserved at each turn, (ii) an integer quantity that <b>decreases</b> (or an increasing sequence that eventually crosses the condition).</p></div>
<p><b>Example: threshold search.</b> The program computes $c=1000\\times q^{n}$ (with $q=1+\\frac{t}{100}$); the invariant is “$c=1000q^{n}$”. Since $q>1,c$ grows without bound, so the condition $c<$ target eventually fails. The program prints the <b>smallest</b> $n$ with $1000q^{n}\\ge$ target, because $c$ is increasing and the test is made before each new year. Example: $$\\begin{aligned}1000\\times 1.03^{23} &\\approx 1973.59 \\\\ &<2000 \\\\ &\\le 1000\\times 1.03^{24} \\\\ &\\approx 2032.79,\\end{aligned}$$ so $n=24$.</p>`,
 practice: [
 { q: `<p>Run Euclid’s algorithm by hand for $a=252,b=198$.</p>`,
 a: `<p>$252\\,\\%198=54$, so $(a,b)=(198,54)$. $198\\,\\%54=36\\to(54,36)$. $54\\,\\%36=18\\to(36,18)$. $36\\,\\%18=0\\to(18,0)$. The program prints <b>18</b> $=$ GCD(252, 198).</p>` },
 { q: `<p>A capital of €1000 is invested at 3% a year. How many years are needed to exceed €2000? Check with the figure and explain why the program cannot run forever.</p>`,
 a: `<p>$$\\begin{aligned}&1000\\times 1.03^{n}\\ge 2000 \\\\ &\\iff n\\ge\\frac{\\ln 2}{\\ln 1.03}\\approx 23.45,\\end{aligned}$$ so $n=$ <b>24</b> $$(1000\\times 1.03^{23}\\approx 1973.59\\,;\\,1000\\times 1.03^{24}\\approx 2032.79)\\,.$$ The capital is multiplied by $1.03>1$ each turn: it tends to $+\\infty$ and passes 2000 after finitely many turns.</p>` },
 { q: `<p>Write a Python program printing the smallest integer $n$ with $n^2>500$.</p>`,
 a: `<p><code>n = 0</code><br><code>while n * n &lt;= 500:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;n = n + 1</code><br><code>print(n)</code></p><p>Since $22^2=484\\le 500$ and $23^2=529>500$, it prints <b>23</b>. Termination: $n^2$ increases and passes 500.</p>` },
 { q: `<p>Prove that the program “<code>s = 0</code>; <code>for i in range(1, n+1): s = s + i</code>” ends with $s=\\frac{n(n+1)}{2}$. Compute it for $n=100$.</p>`,
 a: `<p>Invariant: after turn $i,s=\\frac{i(i+1)}{2}$. Before the loop $(i=0),s=0$ ✓. If true at turn $i-1$, then $$\\begin{aligned}s &=\\frac{(i-1)i}{2}+i \\\\ &=\\frac{i(i-1+2)}{2} =\\frac{i(i+1)}{2}\\end{aligned}$$ ✓. At the last turn, $i=n$. For $n=100$: $100\\times\\frac{101}{2}=$ <b>5050</b>.</p>` },
 { q: `<p>What happens if the rate in the threshold program is replaced by 0%? How can it be fixed?</p>`,
 a: `<p>With $q=1,c$ stays at 1000: the condition $c<2000$ stays true and the loop <b>never</b> stops (infinite loop). Check beforehand that the rate is strictly positive, or cap the number of turns.</p>` }
 ]
}},

/* ------------------------------------------------------------ 7. logique */
{ id: 'logique-implication-absurde', track: 'francais', lab: 'frd-logique',
fr: {
  title: 'Logique : implication, réciproque, contraposée, absurde', level: 'Seconde',
 observe: `<p>Les entiers de 1 à 30 sont colorés selon deux propriétés $P$ et $Q$ (vert : $P$ et $Q$ ; bleu : $P$ seulement ; orange : $Q$ seulement). Choisissez un couple d’énoncés ; la ligne de résultat indique si « $P\\Rightarrow Q$ », sa réciproque et sa contraposée sont vraies sur ces 30 nombres, et donne un contre-exemple.</p><p>Essayez les six couples. Repérez ceux où $P\\Rightarrow Q$ est vraie mais pas la réciproque, et celui où les deux sont vraies.</p>`,
 conjecture: `<ul><li>Si $P\\Rightarrow Q$ est vraie, y a-t-il des cellules bleues ? Où est la zone de $P$ par rapport à celle de $Q$ ?</li><li>La réciproque a-t-elle toujours la même valeur que $P\\Rightarrow Q$ ?</li><li>La contraposée a-t-elle toujours la même valeur que $P\\Rightarrow Q$ ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définitions.</b> « $P\\Rightarrow Q$ » est fausse uniquement quand $P$ est vraie et $Q$ fausse. La <b>réciproque</b> est « $Q\\Rightarrow P$ », la <b>contraposée</b> « non $Q\\Rightarrow$ non $P$ ». « $P\\iff Q$ » signifie « $P\\Rightarrow Q$ et $Q\\Rightarrow P$ ».</p></div>
<div class="thm"><p><b>Théorème.</b></p><ol><li>Une implication et sa contraposée sont équivalentes ; la réciproque n’est pas équivalente à l’implication.</li><li>La négation de « $P\\Rightarrow Q$ » est « $P$ et non $Q$ ». Pour réfuter un énoncé « pour tout $n,P(n)\\Rightarrow Q(n)$ », <b>un contre-exemple</b> suffit ; pour le démontrer, des exemples ne suffisent jamais.</li><li>(<b>Raisonnement par l’absurde</b>) Pour démontrer $R$, on suppose non $R$ et on en déduit une contradiction.</li><li>$\\sqrt{2}$ est irrationnel.</li></ol></div>
<p><b>Preuve.</b> (1) Table de vérité (V $=$ vrai, F $=$ faux) :</p>
<table><tr><th>$P$</th><th>$Q$</th><th>$P\\Rightarrow Q$</th><th>non $Q\\Rightarrow$ non $P$</th><th>$Q\\Rightarrow P$</th></tr><tr><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td></tr><tr><td>V</td><td>F</td><td>F</td><td>F</td><td>V</td></tr><tr><td>F</td><td>V</td><td>V</td><td>V</td><td>F</td></tr><tr><td>F</td><td>F</td><td>V</td><td>V</td><td>V</td></tr></table>
<p>Les colonnes 3 et 4 sont identiques (par exemple ligne 2 : non $Q$ vraie et non $P$ fausse, donc la contraposée est fausse) ; la colonne 5 diffère de la colonne 3 aux lignes 2 et 3. Lu sur la figure : « $P\\Rightarrow Q$ » signifie que l’ensemble des points de $P$ est contenu dans celui de $Q$ (aucune cellule bleue).</p>
<p>(2) « $P\\Rightarrow Q$ » est fausse exactement quand $P$ est vraie et $Q$ fausse (table). Un seul $n$ qui vérifie $P(n)$ et non $Q(n)$ réfute donc l’énoncé universel.</p>
<p>(4) <b>Lemme</b> : si $n^2$ est pair, alors $n$ est pair. Par contraposée : si $n$ est impair, $n=2k+1$ et $n^2=4k^2+4k+1=2(2k^2+2k)+1$ est impair. <b>Absurde</b> : supposons $\\sqrt{2}=\\frac{p}{q}$ avec $p,q$ entiers positifs et la fraction irréductible. Alors $p^2=2q^2$, donc $p^2$ est pair, donc $p$ est pair (lemme) : $p=2m$. Alors $4m^2=2q^2$, soit $q^2=2m^2$, donc $q$ est pair aussi. Les deux nombres sont pairs : la fraction n’était pas irréductible. Contradiction : $\\sqrt{2}$ n’est pas rationnel. ∎</p>
<p><b>Attention.</b> Sur la figure, la vérification ne porte que sur 1 à 30 : une implication « vraie sur 1 à 30 » n’est pas démontrée pour tous les entiers.</p>`,
 practice: [
 { q: `<p>Énoncer la réciproque et la contraposée de : « Si un quadrilatère est un rectangle, alors ses diagonales ont même longueur. » Lesquelles sont vraies ?</p>`,
 a: `<p>Réciproque : « si les diagonales d’un quadrilatère ont même longueur, c’est un rectangle » : <b>fausse</b> (un trapèze isocèle a des diagonales égales sans être un rectangle). Contraposée : « si un quadrilatère n’a pas ses diagonales égales, ce n’est pas un rectangle » : <b>vraie</b>, comme l’implication.</p>` },
 { q: `<p>Démontrer par contraposition : si $n^2$ est multiple de 3, alors $n$ est multiple de 3.</p>`,
 a: `<p>Contraposée : si $n$ n’est pas multiple de 3, alors $n^2$ ne l’est pas. Si $n=3k+1,n^2=9k^2+6k+1=3(3k^2+2k)+1$ ; si $$\\begin{aligned}&n=3k+2, \\\\ &n^2 \\\\ &\\quad =9k^2+12k+4 \\\\ &\\quad =3(3k^2+4k+1)+1.\\end{aligned}$$ Dans les deux cas le reste est 1 : $n^2$ n’est pas multiple de 3. ∎</p>` },
 { q: `<p>Montrer que l’affirmation « pour tout entier $n,n^2+n+41$ est premier » est fausse.</p>`,
 a: `<p>Contre-exemple : $n=40$ donne $1600+40+41=1681=41^2$, qui n’est pas premier. (Les 40 premières valeurs, de $n=0$ à 39, sont premières : des exemples ne prouvent rien.)</p>` },
 { q: `<p>Démontrer par l’absurde que $\\sqrt{3}$ est irrationnel (on pourra utiliser l’exercice 2).</p>`,
 a: `<p>Supposons $\\sqrt{3}=\\frac{p}{q}$ avec $\\frac{p}{q}$ irréductible. Alors $p^2=3q^2$, donc 3 divise $p^2$, donc 3 divise $p$ (exercice 2) : $p=3m$. Alors $9m^2=3q^2$, soit $q^2=3m^2$, et 3 divise $q$. Ainsi 3 divise $p$ et $q$ : la fraction n’est pas irréductible. Contradiction. ∎</p>` },
 { q: `<p>Écrire la négation de : « Tous les multiples de 4 sont des multiples de 8 », puis dire laquelle des deux est vraie.</p>`,
 a: `<p>Négation : « il existe un multiple de 4 qui n’est pas multiple de 8 ». Elle est <b>vraie</b> : 4 est multiple de 4 et pas de 8 (contre-exemple). L’énoncé initial est donc faux.</p>` }
 ]
},
en: {
  title: 'Logic: implication, converse, contrapositive, contradiction', level: 'Year 10 (Seconde)',
 observe: `<p>The integers 1 to 30 are coloured by two properties $P$ and $Q$ (green: $P$ and $Q$; blue: $P$ only; orange: $Q$ only). Choose a pair of statements; the result line says whether “$P\\Rightarrow Q$”, its converse and its contrapositive are true on these 30 numbers, and gives a counter-example.</p><p>Try the six pairs. Find those where $P\\Rightarrow Q$ is true but the converse is not, and the one where both are true.</p>`,
 conjecture: `<ul><li>If $P\\Rightarrow Q$ is true, are there blue cells? Where is the region of $P$ compared with that of $Q$?</li><li>Does the converse always have the same value as $P\\Rightarrow Q$?</li><li>Does the contrapositive always have the same value as $P\\Rightarrow Q$?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definitions.</b> “$P\\Rightarrow Q$” is false only when $P$ is true and $Q$ false. The <b>converse</b> is “$Q\\Rightarrow P$”, the <b>contrapositive</b> “not $Q\\Rightarrow$ not $P$”. “$P\\iff Q$” means “$P\\Rightarrow Q$ and $Q\\Rightarrow P$”.</p></div>
<div class="thm"><p><b>Theorem.</b></p><ol><li>An implication and its contrapositive are equivalent; the converse is not equivalent to the implication.</li><li>The negation of “$P\\Rightarrow Q$” is “$P$ and not $Q$”. To refute “for all $n,P(n)\\Rightarrow Q(n)$”, <b>one counter-example</b> is enough; to prove it, examples never suffice.</li><li>(<b>Proof by contradiction</b>) To prove $R$, assume not $R$ and derive a contradiction.</li><li>$\\sqrt{2}$ is irrational.</li></ol></div>
<p><b>Proof.</b> (1) Truth table (T $=$ true, F $=$ false):</p>
<table><tr><th>$P$</th><th>$Q$</th><th>$P\\Rightarrow Q$</th><th>not $Q\\Rightarrow$ not $P$</th><th>$Q\\Rightarrow P$</th></tr><tr><td>T</td><td>T</td><td>T</td><td>T</td><td>T</td></tr><tr><td>T</td><td>F</td><td>F</td><td>F</td><td>T</td></tr><tr><td>F</td><td>T</td><td>T</td><td>T</td><td>F</td></tr><tr><td>F</td><td>F</td><td>T</td><td>T</td><td>T</td></tr></table>
<p>Columns 3 and 4 are identical (for example row 2: not $Q$ is true and not $P$ false, so the contrapositive is false); column 5 differs from column 3 in rows 2 and 3. On the figure: “$P\\Rightarrow Q$” means that the set of points of $P$ is contained in that of $Q$ (no blue cell).</p>
<p>(2) “$P\\Rightarrow Q$” is false exactly when $P$ is true and $Q$ false (table). A single $n$ with $P(n)$ and not $Q(n)$ refutes the universal statement.</p>
<p>(4) <b>Lemma</b>: if $n^2$ is even then $n$ is even. By contrapositive: if $n$ is odd, $n=2k+1$ and $n^2=4k^2+4k+1=2(2k^2+2k)+1$ is odd. <b>Contradiction</b>: suppose $\\sqrt{2}=\\frac{p}{q}$ with $p,q$ positive integers and the fraction in lowest terms. Then $p^2=2q^2$, so $p^2$ is even, so $p$ is even (lemma): $p=2m$. Then $4m^2=2q^2$, i.$\\mathrm{e}$. $q^2=2m^2$, so $q$ is even too. Both are even: the fraction was not in lowest terms. Contradiction: $\\sqrt{2}$ is not rational. ∎</p>
<p><b>Careful.</b> On the figure the check covers only 1 to 30: an implication “true on 1 to 30” is not proved for all integers.</p>`,
 practice: [
 { q: `<p>State the converse and the contrapositive of: “If a quadrilateral is a rectangle, then its diagonals are equal.” Which are true?</p>`,
 a: `<p>Converse: “if the diagonals of a quadrilateral are equal, it is a rectangle”: <b>false</b> (an isosceles trapezoid has equal diagonals without being a rectangle). Contrapositive: “if a quadrilateral does not have equal diagonals, it is not a rectangle”: <b>true</b>, like the implication.</p>` },
 { q: `<p>Prove by contrapositive: if $n^2$ is a multiple of 3, then $n$ is a multiple of 3.</p>`,
 a: `<p>Contrapositive: if $n$ is not a multiple of 3, neither is $n^2$. If $n=3k+1,n^2=9k^2+6k+1=3(3k^2+2k)+1$; if $$\\begin{aligned}&n=3k+2, \\\\ &n^2 \\\\ &\\quad =9k^2+12k+4 \\\\ &\\quad =3(3k^2+4k+1)+1.\\end{aligned}$$ In both cases the remainder is 1: $n^2$ is not a multiple of 3. ∎</p>` },
 { q: `<p>Show that the claim “for every integer $n,n^2+n+41$ is prime” is false.</p>`,
 a: `<p>Counter-example: $n=40$ gives $1600+40+41=1681=41^2$, which is not prime. (The first 40 values, $n=0$ to 39, are prime: examples prove nothing.)</p>` },
 { q: `<p>Prove by contradiction that $\\sqrt{3}$ is irrational (you may use exercise 2).</p>`,
 a: `<p>Suppose $\\sqrt{3}=\\frac{p}{q}$ in lowest terms. Then $p^2=3q^2$, so 3 divides $p^2$, so 3 divides $p$ (exercise 2): $p=3m$. Then $9m^2=3q^2$, i.$\\mathrm{e}$. $q^2=3m^2$, and 3 divides $q$. So 3 divides both $p$ and $q$: the fraction is not in lowest terms. Contradiction. ∎</p>` },
 { q: `<p>Write the negation of “All multiples of 4 are multiples of 8”, then say which of the two is true.</p>`,
 a: `<p>Negation: “there is a multiple of 4 that is not a multiple of 8”. It is <b>true</b>: 4 is a multiple of 4 and not of 8 (counter-example). The original statement is false.</p>` }
 ]
}},

/* ---------------------------------------------- 8. patrons et sections */
{ id: 'patrons-sections-solides', track: 'francais', lab: 'frd-patrons',
fr: {
  title: 'Patrons et sections de solides', level: 'Quatrième → Troisième',
 observe: `<p>Choisissez un solide et faites varier ses dimensions : la figure dessine son <b>patron</b> (le solide « déplié ») et la ligne de résultat donne l’aire et le volume. Pour le cône, regardez l’angle du secteur. Choisissez enfin « section du cône parallèle à la base » et déplacez le curseur $k$ : le disque orange est la section.</p>`,
 conjecture: `<ul><li>Quelles formes entrent dans le patron d’un cylindre ? d’un cône ? Quelles longueurs doivent être égales pour que le patron se referme ?</li><li>Quand on coupe un cône par un plan parallèle à la base, quelle est la forme de la section ?</li><li>Si le rayon de la section vaut $k$ fois celui de la base, par combien l’aire de la section est-elle multipliée ? le volume du petit cône ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Théorème (patrons).</b></p><ol><li>Pavé droit $a\\times b\\times c$ : six rectangles, aire $2(ab+bc+ca)$, volume $abc$.</li><li>Cylindre de rayon $r$ et de hauteur $h$ : un rectangle $2\\pi r\\times h$ et deux disques ; aire latérale $2\\pi rh$, aire totale $2\\pi r(r+h)$, volume $\\pi r^2h$.</li><li>Cône de rayon $r$ et de hauteur $h$, de génératrice $g=\\sqrt{r^2+h^2}$ : un disque et un <b>secteur</b> de rayon $g$ et d’angle $360^\\circ\\times\\frac{r}{g}$ ; aire latérale $\\pi rg$, volume $\\frac{\\pi r^2h}{3}$.</li></ol></div>
<div class="thm"><p><b>Théorème (sections).</b> Un cône (ou une pyramide) de sommet $S$ est coupé par un plan parallèle à la base, à la distance $k\\times h$ de $S$ $(0<k<1)$. Alors la section est une <b>réduction</b> de la base de rapport $k$ : les longueurs sont multipliées par $k$, l’aire par $k^2$, et le petit cône (ou la petite pyramide) a un volume $k^3$ fois celui du grand. De plus : la section d’un pavé par un plan parallèle à une face est un rectangle identique à cette face ; celle d’un cylindre par un plan perpendiculaire à l’axe est un disque de même rayon, par un plan contenant l’axe un rectangle $2r\\times h$ ; celle d’une sphère de centre $O$ et de rayon $r$ par un plan situé à la distance $d<r$ de $O$ est un cercle de rayon $\\sqrt{r^2-d^2}$ (si $d=r$, le plan est tangent et la section est un point ; si $d>r$, la section est vide).</p></div>
<p><b>Preuve.</b> (1) et (2) : le patron se recolle, les aires s’additionnent. Dans le cylindre, le rectangle s’enroule sur le cercle de base : sa largeur est le périmètre $2\\pi r$. (3) Le secteur s’enroule sur le cercle de base : la longueur de son arc, $\\frac{\\theta}{360^\\circ}\\times 2\\pi g$, doit valoir $2\\pi r$, d’où $\\theta=360^\\circ\\times\\frac{r}{g}$. Son aire est $\\frac{\\theta}{360^\\circ}\\times\\pi g^2=\\frac{r}{g}\\pi g^2=\\pi rg$.</p>
<p>Sections. Dans un plan contenant l’axe $[SO]$, le théorème de Thalès dans les triangles $SO'M'$ et $SOM$ (avec $O'$ sur $[SO],M'$ sur $[SM],(O'M')\\parallel(OM)$) donne $\\frac{O'M'}{OM}=\\frac{SO'}{SO}=k$. Le rayon de la section est donc $kr$ et la section est un disque ; son aire est $\\pi(kr)^2=k^2\\pi r^2$. Le petit cône a pour rayon $kr$ et pour hauteur $kh$ : son volume est $\\frac{1}{3}\\pi(kr)^2(kh)=k^3\\frac{1}{3}\\pi r^2h$. Pour une pyramide, même raisonnement avec la base : chaque longueur est multipliée par $k$. ∎</p>`,
 practice: [
 { q: `<p>Un pavé droit mesure $4\\,\\text{cm}\\times 3\\,\\text{cm}\\times 2\\,\\text{cm}$. Calculer son aire totale et son volume.</p>`,
 a: `<p>Aire $=2(4\\times 3+3\\times 2+2\\times 4)=2(12+6+8)=$ <b>52 cm²</b>. Volume $=4\\times 3\\times 2=$ <b>24 cm³</b>.</p>` },
 { q: `<p>Cône de rayon 3 cm et de hauteur 4 cm : calculer la génératrice, l’angle du secteur du patron, l’aire latérale et le volume.</p>`,
 a: `<p>$g=\\sqrt{9+16}=$ <b>5 cm</b>. Angle $=360^\\circ\\times\\frac{3}{5}=$ <b>$216^\\circ$</b>. Aire latérale $=\\pi\\times 3\\times 5=15\\pi\\approx$ <b>47,1 cm²</b>. Volume $=\\pi\\times 9\\times\\frac{4}{3}=12\\pi\\approx$ <b>37,7 cm³</b>.</p>` },
 { q: `<p>Cylindre de rayon 2 cm et de hauteur 5 cm : dimensions du patron, aire totale, aire de la section par un plan contenant l’axe.</p>`,
 a: `<p>Rectangle $4\\pi\\times 5\\,\\text{cm}(\\approx 12{,}57\\times 5)$ et deux disques de rayon 2. Aire latérale $20\\pi$, bases $2\\times 4\\pi=8\\pi$, aire totale <b>$28\\pi\\approx 87{,}96\\,\\text{cm}^2$</b>. Section par l’axe : rectangle $4\\times 5$, aire <b>20 cm²</b>.</p>` },
 { q: `<p>Une pyramide de hauteur 12 cm a une base d’aire 90 cm². On la coupe par un plan parallèle à la base, à 4 cm du sommet. Calculer l’aire de la section et les volumes de la petite pyramide et du tronc.</p>`,
 a: `<p>$k=\\frac{4}{12}=\\frac{1}{3}$. Aire de la section $=\\frac{90}{9}=$ <b>10 cm²</b>. Volume total $=\\frac{1}{3}\\times 90\\times 12=360\\,\\text{cm}^3$. Petite pyramide : $\\frac{360}{27}=\\frac{40}{3}\\approx$ <b>13,3 cm³</b>. Tronc : $360-\\frac{40}{3}=\\frac{1040}{3}\\approx$ <b>346,7 cm³</b>.</p>` },
 { q: `<p>Un verre conique (sommet en bas) de hauteur 12 cm et de rayon 6 cm est rempli d’eau jusqu’à la moitié de sa hauteur. Quel volume d’eau contient-il ?</p>`,
 a: `<p>L’eau forme un petit cône de rapport $k=\\frac{1}{2}$ : volume $=k^3\\times$ volume du verre $=\\frac{1}{8}\\times\\frac{1}{3}\\pi\\times 36\\times 12=\\frac{1}{8}\\times 144\\pi=$ <b>$18\\pi\\approx 56{,}5\\,\\text{cm}^3$</b> (soit seulement $\\frac{1}{8}$ du verre).</p>` }
 ]
},
en: {
  title: 'Nets and sections of solids', level: 'Year 9 → Year 10 (Quatrième → Troisième)',
 observe: `<p>Choose a solid and change its dimensions: the figure draws its <b>net</b> (the solid unfolded) and the result line gives the area and volume. For the cone, look at the angle of the sector. Finally choose “section of the cone parallel to the base” and move the slider $k$: the orange disc is the section.</p>`,
 conjecture: `<ul><li>Which shapes make up the net of a cylinder? of a cone? Which lengths must be equal so that the net closes up?</li><li>When a cone is cut by a plane parallel to the base, what shape is the section?</li><li>If the section’s radius is $k$ times the base radius, by what factor is the section’s area multiplied? the volume of the small cone?</li></ul>`,
 formalise: `<div class="thm"><p><b>Theorem (nets).</b></p><ol><li>Cuboid $a\\times b\\times c$: six rectangles, area $2(ab+bc+ca)$, volume $abc$.</li><li>Cylinder of radius $r$ and height $h$: a $2\\pi r\\times h$ rectangle and two discs; lateral area $2\\pi rh$, total area $2\\pi r(r+h)$, volume $\\pi r^2h$.</li><li>Cone of radius $r$ and height $h$, slant height $g=\\sqrt{r^2+h^2}$: a disc and a <b>sector</b> of radius $g$ and angle $360^\\circ\\times\\frac{r}{g}$; lateral area $\\pi rg$, volume $\\frac{\\pi r^2h}{3}$.</li></ol></div>
<div class="thm"><p><b>Theorem (sections).</b> A cone (or pyramid) with apex $S$ is cut by a plane parallel to the base at distance $k\\times h$ from $S$ $(0<k<1)$. Then the section is a <b>reduction</b> of the base with ratio $k$: lengths are multiplied by $k$, area by $k^2$, and the small cone (or pyramid) has $k^3$ times the volume of the big one. Also: the section of a cuboid by a plane parallel to a face is a rectangle identical to that face; that of a cylinder by a plane perpendicular to the axis is a disc of the same radius, by a plane containing the axis a $2r\\times h$ rectangle; that of a sphere of centre $O$ and radius $r$ by a plane at distance $d<r$ from $O$ is a circle of radius $\\sqrt{r^2-d^2}$ (if $d=r$ the plane is tangent and the section is a single point; if $d>r$ the section is empty).</p></div>
<p><b>Proof.</b> (1) and (2): the net folds back up, areas add. In the cylinder the rectangle wraps around the base circle: its width is the perimeter $2\\pi r$. (3) The sector wraps around the base circle: the length of its arc, $\\frac{\\theta}{360^\\circ}\\times 2\\pi g$, must equal $2\\pi r$, so $\\theta=360^\\circ\\times\\frac{r}{g}$. Its area is $\\frac{\\theta}{360^\\circ}\\times\\pi g^2=\\frac{r}{g}\\pi g^2=\\pi rg$.</p>
<p>Sections. In a plane containing the axis $[SO]$, the intercept theorem in triangles $SO'M'$ and $SOM$ (with $O'$ on $[SO],M'$ on $[SM],(O'M')\\parallel(OM)$) gives $\\frac{O'M'}{OM}=\\frac{SO'}{SO}=k$. So the section has radius $kr$ and is a disc; its area is $\\pi(kr)^2=k^2\\pi r^2$. The small cone has radius $kr$ and height $kh$: its volume is $\\frac{1}{3}\\pi(kr)^2(kh)=k^3\\frac{1}{3}\\pi r^2h$. For a pyramid, the same argument on the base: every length is multiplied by $k$. ∎</p>`,
 practice: [
 { q: `<p>A cuboid measures $4\\,\\text{cm}\\times 3\\,\\text{cm}\\times 2\\,\\text{cm}$. Find its total area and volume.</p>`,
 a: `<p>Area $=2(4\\times 3+3\\times 2+2\\times 4)=2(12+6+8)=$ <b>52 cm²</b>. Volume $=4\\times 3\\times 2=$ <b>24 cm³</b>.</p>` },
 { q: `<p>Cone of radius 3 cm and height 4 cm: find the slant height, the sector angle of the net, the lateral area and the volume.</p>`,
 a: `<p>$g=\\sqrt{9+16}=$ <b>5 cm</b>. Angle $=360^\\circ\\times\\frac{3}{5}=$ <b>$216^\\circ$</b>. Lateral area $=\\pi\\times 3\\times 5=15\\pi\\approx$ <b>47.1 cm²</b>. Volume $=\\pi\\times 9\\times\\frac{4}{3}=12\\pi\\approx$ <b>37.7 cm³</b>.</p>` },
 { q: `<p>Cylinder of radius 2 cm and height 5 cm: dimensions of the net, total area, area of the section by a plane containing the axis.</p>`,
 a: `<p>Rectangle $4\\pi\\times 5\\,\\text{cm}(\\approx 12.57\\times 5)$ and two discs of radius 2. Lateral area $20\\pi$, bases $2\\times 4\\pi=8\\pi$, total area <b>$28\\pi\\approx 87.96\\,\\text{cm}^2$</b>. Section through the axis: a $4\\times 5$ rectangle, area <b>20 cm²</b>.</p>` },
 { q: `<p>A pyramid of height 12 cm has a base of area 90 cm². It is cut by a plane parallel to the base, 4 cm from the apex. Find the area of the section and the volumes of the small pyramid and of the frustum.</p>`,
 a: `<p>$k=\\frac{4}{12}=\\frac{1}{3}$. Area of the section $=\\frac{90}{9}=$ <b>10 cm²</b>. Total volume $=\\frac{1}{3}\\times 90\\times 12=360\\,\\text{cm}^3$. Small pyramid: $\\frac{360}{27}=\\frac{40}{3}\\approx$ <b>13.3 cm³</b>. Frustum: $360-\\frac{40}{3}=\\frac{1040}{3}\\approx$ <b>346.7 cm³</b>.</p>` },
 { q: `<p>A conical glass (apex down) of height 12 cm and radius 6 cm is filled with water up to half its height. What volume of water does it hold?</p>`,
 a: `<p>The water forms a small cone of ratio $k=\\frac{1}{2}$: volume $=k^3\\times$ glass volume $=\\frac{1}{8}\\times\\frac{1}{3}\\pi\\times 36\\times 12=\\frac{1}{8}\\times 144\\pi=$ <b>$18\\pi\\approx 56.5\\,\\text{cm}^3$</b> (only $\\frac{1}{8}$ of the glass).</p>` }
 ]
}},

/* ------------------------------------- 9. rotations et homothéties */
{ id: 'rotations-homotheties', track: 'francais', lab: 'frd-transfo',
fr: {
  title: 'Rotations et homothéties', level: 'Troisième',
 observe: `<p>Le triangle $ABC$ (gris) a pour image $A'B'C'$ (orange). En mode « rotation », changez l’angle ; en mode « homothétie », changez le rapport $k$ (essayez aussi des valeurs négatives). Déplacez le centre $O$.</p><p>Comparez dans la ligne de résultat les longueurs $AB$ et $A'B',OA$ et $OA'$, et les aires.</p>`,
 conjecture: `<ul><li>Que conserve une rotation : les longueurs ? les angles ? les aires ?</li><li>Que devient l’aire par une homothétie de rapport $k$ ? et une longueur ?</li><li>Que peut-on dire des droites $(AB)$ et $(A'B')$ dans chaque cas ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définitions.</b> La <b>rotation</b> de centre $O$ et d’angle $\\theta$ envoie $M$ sur le point $M'$ tel que $OM'=OM$ et l’angle $MOM'=\\theta$ (dans le sens choisi). L’<b>homothétie</b> de centre $O$ et de rapport $k\\ne 0$ envoie $M$ sur $M'$ tel que $OM'=kOM$ (vecteurs), c’est-à-dire $M'$ sur la droite $(OM)$ avec $OM'=|k|OM$, du même côté de $O$ si $k>0$, du côté opposé si $k<0$.</p></div>
<div class="thm"><p><b>Théorème.</b></p><ol><li>Une rotation conserve les longueurs, les angles, l’alignement et les aires.</li><li>Une homothétie de rapport $k$ multiplie les longueurs par $|k|$ et les aires par $k^2$ ; elle conserve les angles ; l’image d’une droite est une droite <b>parallèle</b>.</li></ol></div>
<p><b>Preuve</b> (repère orthonormé d’origine $O$). (1) La rotation d’angle $\\theta$ envoie $M(x\\,;\\,y)$ sur $M'(x\\cos\\theta-y\\sin\\theta\\,;\\,x\\sin\\theta+y\\cos\\theta)$. Pour deux points $M,N$ d’écart $(u\\,;\\,v)=(x_{N}-x_{M}\\,;\\,y_{N}-y_{M})$, l’écart entre les images est $(u\\cos\\theta-v\\sin\\theta\\,;\\,u\\sin\\theta+v\\cos\\theta)$, et son carré vaut $u^2\\cos^2\\theta+v^2\\sin^2\\theta+u^2\\sin^2\\theta+v^2\\cos^2\\theta=u^2+v^2$ (les doubles produits s’annulent). Donc $M'N'=MN$ : les longueurs sont conservées ; un triangle et son image ont des côtés égaux, donc sont isométriques, d’où mêmes angles et mêmes aires ; trois points alignés $(MN+NP=MP)$ ont des images alignées pour la même raison.</p>
<p>(2) $M'(kx\\,;\\,ky),N'(kx_{N}\\,;\\,ky_{N})$ : l’écart est $(ku\\,;\\,kv)$, donc $M'N'=\\sqrt{k^2(u^2+v^2)}=|k|MN$, et les vecteurs $\\overrightarrow{M'N'}$ et $\\overrightarrow{MN}$ sont proportionnels : $(M'N')\\parallel(MN)$. Un triangle et son image ont des côtés proportionnels (rapport $|k|$), donc les mêmes angles, et une aire multipliée par $|k|^2=k^2$ (base et hauteur multipliées par $|k|$). ∎</p>
<p><b>Lien avec Thalès.</b> Si $M$ et $N$ sont les images de $B$ et $C$ par l’homothétie de centre $A$ et de rapport $k$ $(0<k<1)$, on retrouve $(MN)\\parallel(BC)$ et $MN=kBC$.</p>`,
 practice: [
 { q: `<p>Dans un repère orthonormé, la rotation de centre $O(0\\,;\\,0)$ et d’angle $90^\\circ$ (sens trigonométrique) envoie $(x\\,;\\,y)$ sur $(-y\\,;\\,x)$. Donner les images de $A(3\\,;\\,1)$ et $B(5\\,;\\,1)$ et vérifier que $AB=A'B'$.</p>`,
 a: `<p>$A'(-1\\,;\\,3)$ et $B'(-1\\,;\\,5)$. $AB=2$ et $A'B'=5-3=2$ ✓ ; de plus $OA^2=10=OA'^2=1+9$.</p>` },
 { q: `<p>Homothétie de centre $O$ et de rapport $-2$. Images de $A(1\\,;\\,3)$ et $B(2\\,;\\,1)$ ? Comparer $AB$ et $A'B'$.</p>`,
 a: `<p>$A'(-2\\,;\\,-6),B'(-4\\,;\\,-2)$. $$\\begin{aligned}&AB=\\sqrt{1+4}=\\sqrt{5}; \\\\ &\\ A'B' \\\\ &\\quad =\\sqrt{4+16} \\\\ &\\quad =\\sqrt{20} \\\\ &\\quad =2\\sqrt{5} \\\\ &\\quad =2AB \\\\ &\\quad =|-2|AB\\end{aligned}$$ ✓. Les vecteurs $\\overrightarrow{AB}(1\\,;\\,-2)$ et $\\overrightarrow{A'B'}(-2\\,;\\,4)=-2\\overrightarrow{AB}$ : droites parallèles.</p>` },
 { q: `<p>Un triangle d’aire 5 cm² et de périmètre 12 cm est agrandi par une homothétie de rapport 3. Donner l’aire et le périmètre de l’image. Même question avec le rapport $-\\frac{1}{2}$.</p>`,
 a: `<p>Rapport 3 : périmètre $12\\times 3=$ <b>36 cm</b>, aire $5\\times 9=$ <b>45 cm²</b>. Rapport $-\\frac{1}{2}$ : périmètre $12\\times\\frac{1}{2}=$ <b>6 cm</b>, aire $5\\times\\frac{1}{4}=$ <b>1,25 cm²</b> (on utilise $|k|$ pour les longueurs, $k^2$ pour les aires).</p>` },
 { q: `<p>Soit $ABC$ un triangle, $M$ le milieu de $[AB],N$ celui de $[AC]$. Montrer à l’aide d’une homothétie que $(MN)\\parallel(BC)$ et $MN=\\frac{BC}{2}$.</p>`,
 a: `<p>L’homothétie de centre $A$ et de rapport $\\frac{1}{2}$ envoie $B$ sur $M$ et $C$ sur $N$. Par le théorème, l’image de $(BC)$ est la droite $(MN)$, parallèle à $(BC)$, et $MN=\\frac{1}{2}BC$. ∎</p>` },
 { q: `<p>Composer deux rotations de centre $O$ et d’angle $90^\\circ$ : quelle transformation obtient-on ? Et si $OA=4$ et que $A'$ est l’image de $A$ par la rotation de $60^\\circ$ de centre $O$, que vaut $AA'$ ?</p>`,
 a: `<p>$(x\\,;\\,y)\\to(-y\\,;\\,x)\\to(-x\\,;\\,-y)$ : on obtient la <b>symétrie centrale</b> de centre $O$ (angle $180^\\circ$). Pour $60^\\circ$ : $OA=OA'=4$ et l’angle en $O$ vaut $60^\\circ$, donc le triangle $OAA'$ est isocèle avec un angle de $60^\\circ$ : ses deux autres angles valent $\\frac{180^\\circ-60^\\circ}{2}=60^\\circ$, il est équilatéral et $AA'=$ <b>4</b>.</p>` }
 ]
},
en: {
  title: 'Rotations and dilations (homotheties)', level: 'Year 10 (Troisième)',
 observe: `<p>Triangle $ABC$ (grey) has image $A'B'C'$ (orange). In “rotation” mode change the angle; in “dilation” mode change the ratio $k$ (also try negative values). Move the centre $O$.</p><p>In the result line compare the lengths $AB$ and $A'B',OA$ and $OA'$, and the areas.</p>`,
 conjecture: `<ul><li>What does a rotation preserve: lengths? angles? areas?</li><li>What happens to area under a dilation of ratio $k$? and to a length?</li><li>What can you say about the lines $(AB)$ and $(A'B')$ in each case?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definitions.</b> The <b>rotation</b> with centre $O$ and angle $\\theta$ sends $M$ to the point $M'$ with $OM'=OM$ and angle $MOM'=\\theta$ (in the chosen direction). The <b>dilation</b> (homothety) with centre $O$ and ratio $k\\ne 0$ sends $M$ to $M'$ with $OM'=kOM$ (vectors), i.$\\mathrm{e}$. $M'$ on the line $(OM)$ with $OM'=|k|OM$, on the same side of $O$ if $k>0$, on the opposite side if $k<0$.</p></div>
<div class="thm"><p><b>Theorem.</b></p><ol><li>A rotation preserves lengths, angles, alignment and areas.</li><li>A dilation of ratio $k$ multiplies lengths by $|k|$ and areas by $k^2$; it preserves angles; the image of a line is a <b>parallel</b> line.</li></ol></div>
<p><b>Proof</b> (orthonormal frame with origin $O$). (1) The rotation by $\\theta$ sends $M(x,y)$ to $M'(x\\cos\\theta-y\\sin\\theta,x\\sin\\theta+y\\cos\\theta)$. For two points $M,N$ with difference $(u,v)=(x_{N}-x_{M},y_{N}-y_{M})$, the difference of the images is $(u\\cos\\theta-v\\sin\\theta,u\\sin\\theta+v\\cos\\theta)$, whose square is $u^2\\cos^2\\theta+v^2\\sin^2\\theta+u^2\\sin^2\\theta+v^2\\cos^2\\theta=u^2+v^2$ (the cross terms cancel). So $M'N'=MN$: lengths are preserved; a triangle and its image have equal sides, so are congruent, hence same angles and areas; three collinear points $(MN+NP=MP)$ have collinear images for the same reason.</p>
<p>(2) $M'(kx,ky),N'(kx_{N},ky_{N})$: the difference is $(ku,kv)$, so $M'N'=\\sqrt{k^2(u^2+v^2)}=|k|MN$, and the vectors $\\overrightarrow{M'N'}$ and $\\overrightarrow{MN}$ are proportional: $(M'N')\\parallel(MN)$. A triangle and its image have proportional sides (ratio $|k|$), so the same angles, and an area multiplied by $|k|^2=k^2$ (base and height are multiplied by $|k|$). ∎</p>
<p><b>Link with the intercept theorem.</b> If $M$ and $N$ are the images of $B$ and $C$ under the dilation with centre $A$ and ratio $k$ $(0<k<1)$, we recover $(MN)\\parallel(BC)$ and $MN=kBC$.</p>`,
 practice: [
 { q: `<p>In an orthonormal frame, the rotation with centre $O(0,0)$ and angle $90^\\circ$ (anticlockwise) sends $(x,y)$ to $(-y,x)$. Give the images of $A(3,1)$ and $B(5,1)$ and check that $AB=A'B'$.</p>`,
 a: `<p>$A'(-1,3)$ and $B'(-1,5)$. $AB=2$ and $A'B'=5-3=2$ ✓; also $OA^2=10=OA'^2=1+9$.</p>` },
 { q: `<p>Dilation with centre $O$ and ratio $-2$. Images of $A(1,3)$ and $B(2,1)$? Compare $AB$ and $A'B'$.</p>`,
 a: `<p>$A'(-2,-6),B'(-4,-2)$. $$\\begin{aligned}&AB=\\sqrt{1+4}=\\sqrt{5}; \\\\ &\\ A'B' \\\\ &\\quad =\\sqrt{4+16} \\\\ &\\quad =\\sqrt{20} \\\\ &\\quad =2\\sqrt{5} \\\\ &\\quad =2AB \\\\ &\\quad =|-2|AB\\end{aligned}$$ ✓. The vectors $\\overrightarrow{AB}(1,-2)$ and $\\overrightarrow{A'B'}(-2,4)=-2\\overrightarrow{AB}$: parallel lines.</p>` },
 { q: `<p>A triangle of area 5 cm² and perimeter 12 cm is enlarged by a dilation of ratio 3. Give the area and perimeter of the image. Same question with ratio $-\\frac{1}{2}$.</p>`,
 a: `<p>Ratio 3: perimeter $12\\times 3=$ <b>36 cm</b>, area $5\\times 9=$ <b>45 cm²</b>. Ratio $-\\frac{1}{2}$: perimeter $12\\times\\frac{1}{2}=$ <b>6 cm</b>, area $5\\times\\frac{1}{4}=$ <b>1.25 cm²</b> (use $|k|$ for lengths, $k^2$ for areas).</p>` },
 { q: `<p>Let $ABC$ be a triangle, $M$ the midpoint of $[AB],N$ that of $[AC]$. Use a dilation to show that $(MN)\\parallel(BC)$ and $MN=\\frac{BC}{2}$.</p>`,
 a: `<p>The dilation with centre $A$ and ratio $\\frac{1}{2}$ sends $B$ to $M$ and $C$ to $N$. By the theorem, the image of $(BC)$ is the line $(MN)$, parallel to $(BC)$, and $MN=\\frac{1}{2}BC$. ∎</p>` },
 { q: `<p>Compose two rotations with centre $O$ and angle $90^\\circ$: what transformation results? And if $OA=4$ and $A'$ is the image of $A$ under the $60^\\circ$ rotation about $O$, what is $AA'$?</p>`,
 a: `<p>$(x,y)\\to(-y,x)\\to(-x,-y)$: the result is the <b>point reflection</b> about $O$ (angle $180^\\circ$). For $60^\\circ$: $OA=OA'=4$ and the angle at $O$ is $60^\\circ$, so triangle $OAA'$ is isosceles with a $60^\\circ$ angle: its other two angles are $\\frac{180^\\circ-60^\\circ}{2}=60^\\circ$, it is equilateral and $AA'=$ <b>4</b>.</p>` }
 ]
}},

/* ------------------------------------ 10. fonctions linéaires, proportionnalité */
{ id: 'fonctions-lineaires-proportionnalite', track: 'francais', lab: 'frd-lineaire',
fr: {
  title: 'Fonctions linéaires et proportionnalité (graphique)', level: 'Quatrième → Troisième',
 observe: `<p>La droite est la courbe de $f(x)=ax+b$. Les trois points verts ont pour abscisses 1, 2, 3. Mettez d’abord $b=0$ et faites varier $a$ et $x$ : lisez le quotient $\\frac{y}{x}$. Puis donnez à $b$ une valeur non nulle.</p>`,
 conjecture: `<ul><li>Quand $b=0$, que vaut $\\frac{y}{x}$ pour tous les points ? Par quel point particulier passe la droite ?</li><li>Quand $f(x)=ax$, que devient $f(x)$ si on double $x$ ? si on additionne deux valeurs de $x$ ?</li><li>Quand $b\\ne 0$, ces propriétés persistent-elles ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définition.</b> Une <b>fonction linéaire</b> est une fonction $f$ : $x\\mapsto ax$ ($a$ est le coefficient). Deux grandeurs sont <b>proportionnelles</b> si leurs mesures $x$ et $y$ vérifient $y=ax$ pour un nombre $a$ fixé, le coefficient de proportionnalité.</p></div>
<div class="thm"><p><b>Théorème.</b></p><ol><li>Si $f(x)=ax$, alors $f(kx)=kf(x)$ et $f(x+x')=f(x)+f(x')$.</li><li>La courbe de $f$ est la droite passant par l’origine et par le point $(1\\,;\\,a);\\ a$ est sa pente : quand $x$ augmente de $1,y$ augmente de $a$.</li><li>Un tableau de valeurs $(x_{i}\\,;\\,y_{i}),x_{i}\\ne 0$, est un tableau de proportionnalité si et seulement si les quotients $\\frac{y_{i}}{x_{i}}$ sont tous égaux, si et seulement si les points sont alignés avec l’origine.</li><li>Si $g(x)=ax+b$ avec $b\\ne 0$, alors $g$ n’est <b>pas</b> proportionnelle : $g(2)-2g(1)=-b\\ne 0$.</li></ol></div>
<p><b>Preuve.</b> (1) $a(kx)=k(ax)$ et $a(x+x')=ax+ax'$ (distributivité). (2) Le point $(x\\,;\\,ax)$ vérifie $y=ax$ ; pour $x=0$ on trouve l’origine, pour $x=1$ le point $(1\\,;\\,a)$. Deux points $(x\\,;\\,ax),(x'\\,;\\,ax')$ ont une différence d’ordonnées $a(x'-x)$ : le rapport est le même pour tout couple, donc la pente est constante égale à $a$ et les points sont alignés (Thalès dans les triangles rectangles formés avec l’axe). (3) Si $\\frac{y_{i}}{x_{i}}=a$ pour tout $i$, alors $y_{i}=ax_{i}$, les points sont sur la droite $y=ax$ qui passe par $O$. Réciproquement une droite non verticale passant par $O$ a une équation $y=ax$, donc $\\frac{y_{i}}{x_{i}}=a$. (4) $g(2)-2g(1)=(2a+b)-2(a+b)=-b$. ∎</p>
<p><b>Lecture graphique.</b> Pour trouver le coefficient, on lit un point de la droite à coordonnées entières $(x\\,;\\,y)$ et on calcule $\\frac{y}{x}$. Une droite qui ne passe pas par l’origine ne représente jamais une situation de proportionnalité.</p>`,
 practice: [
 { q: `<p>Le tableau $(x\\,;\\,y)$ : (2 ; 3), (5 ; 7,5), (8 ; 12) est-il de proportionnalité ? Même question pour (2 ; 5), (5 ; 11), (8 ; 17).</p>`,
 a: `<p>Premier tableau : $$\\begin{aligned}&\\frac{3}{2}=1{,}5; \\\\ &\\ \\frac{7{,}5}{5}=1{,}5; \\\\ &\\ \\frac{12}{8}=1{,}5\\end{aligned}$$ : <b>oui</b>, $y=1{,}5x$. Second : $\\frac{5}{2}=2{,}5;\\ \\frac{11}{5}=2{,}2$ : quotients différents, <b>non</b> (on a $y=2x+1$ : ordonnée à l’origine 1).</p>` },
 { q: `<p>Une voiture consomme 6,5 L pour 100 km. Exprimer la consommation $f(d)$ pour $d$ km, puis pour 340 km.</p>`,
 a: `<p>Coefficient : $\\frac{6{,}5}{100}=0{,}065\\,\\text{L/km}$, donc $f(d)=0{,}065d$. $f(340)=0{,}065\\times 340=$ <b>22,1 L</b>.</p>` },
 { q: `<p>Une droite passe par l’origine et par le point (4 ; 10). Donner $f(x),f(-2)$, et l’antécédent de 17,5.</p>`,
 a: `<p>$a=\\frac{10}{4}=2{,}5$, donc $f(x)=2{,}5x$. $f(-2)=$ <b>$-5$</b>. $2{,}5x=17{,}5\\iff x=$ <b>7</b>.</p>` },
 { q: `<p>Un article coûte $p$ euros ; une remise de 20 % est appliquée. Montrer que le prix remisé est une fonction linéaire de $p$ et en donner le coefficient. Quel prix initial donne 36 € après remise ?</p>`,
 a: `<p>Prix remisé $=p-0{,}2p=0{,}8p$ : fonction linéaire de coefficient <b>0,8</b> (multiplier par $0{,}8=$ baisser de 20 %). $0{,}8p=36\\iff p=\\frac{36}{0{,}8}=$ <b>45 €</b>.</p>` },
 { q: `<p>Deux cyclistes : le premier parcourt 210 km en 3 h, le second 150 km en 2 h, à vitesse constante. Comparer les pentes de leurs droites distance-temps. Lequel est le plus rapide ?</p>`,
 a: `<p>Premier : $d=70t$ (pente $\\frac{210}{3}=70\\,\\text{km/h}$). Second : $d=75t$ $\\left(\\frac{150}{2}=75\\,\\text{km/h}\\right)$. La pente est la vitesse : le second, plus raide, est <b>plus rapide</b> $(75>70)$.</p>` }
 ]
},
en: {
  title: 'Linear functions and proportionality (graph)', level: 'Year 9 → Year 10 (Quatrième → Troisième)',
 observe: `<p>The line is the graph of $f(x)=ax+b$. The three green points have $x$-coordinates 1, 2, 3. First set $b=0$ and vary $a$ and $x$: read the quotient $\\frac{y}{x}$. Then give $b$ a non-zero value.</p>`,
 conjecture: `<ul><li>When $b=0$, what is $\\frac{y}{x}$ for all points? Through which special point does the line pass?</li><li>When $f(x)=ax$, what happens to $f(x)$ if you double $x$? if you add two values of $x$?</li><li>When $b\\ne 0$, do these properties persist?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definition.</b> A <b>linear function</b> is a function $f$: $x\\mapsto ax$ ($a$ is the coefficient). Two quantities are <b>proportional</b> if their measures $x$ and $y$ satisfy $y=ax$ for a fixed number $a$, the constant of proportionality.</p></div>
<div class="thm"><p><b>Theorem.</b></p><ol><li>If $f(x)=ax$, then $f(kx)=kf(x)$ and $f(x+x')=f(x)+f(x')$.</li><li>The graph of $f$ is the line through the origin and the point $(1,a);\\ a$ is its slope: when $x$ increases by $1,y$ increases by $a$.</li><li>A table of values $(x_{i},y_{i}),x_{i}\\ne 0$, is a proportionality table if and only if all quotients $\\frac{y_{i}}{x_{i}}$ are equal, if and only if the points are collinear with the origin.</li><li>If $g(x)=ax+b$ with $b\\ne 0$, then $g$ is <b>not</b> proportional: $g(2)-2g(1)=-b\\ne 0$.</li></ol></div>
<p><b>Proof.</b> (1) $a(kx)=k(ax)$ and $a(x+x')=ax+ax'$ (distributivity). (2) The point $(x,ax)$ satisfies $y=ax$; for $x=0$ we get the origin, for $x=1$ the point $(1,a)$. Two points $(x,ax),(x',ax')$ differ in ordinate by $a(x'-x)$: the ratio is the same for every pair, so the slope is constant and equal to $a$, and the points are collinear (intercept theorem in the right triangles formed with the axis). (3) If $\\frac{y_{i}}{x_{i}}=a$ for all $i$, then $y_{i}=ax_{i}$, so the points lie on the line $y=ax$ through $O$. Conversely a non-vertical line through $O$ has an equation $y=ax$, so $\\frac{y_{i}}{x_{i}}=a$. (4) $g(2)-2g(1)=(2a+b)-2(a+b)=-b$. ∎</p>
<p><b>Reading a graph.</b> To find the coefficient, read a point of the line with integer coordinates $(x,y)$ and compute $\\frac{y}{x}$. A line that misses the origin never represents a proportional situation.</p>`,
 practice: [
 { q: `<p>Is the table $(x,y)$: (2, 3), (5, 7.5), (8, 12) a proportionality table? Same question for (2, 5), (5, 11), (8, 17).</p>`,
 a: `<p>First table: $$\\begin{aligned}&\\frac{3}{2}=1.5; \\\\ &\\ \\frac{7.5}{5}=1.5; \\\\ &\\ \\frac{12}{8}=1.5\\end{aligned}$$: <b>yes</b>, $y=1.5x$. Second: $\\frac{5}{2}=2.5;\\ \\frac{11}{5}=2.2$: different quotients, <b>no</b> (here $y=2x+1$: intercept 1).</p>` },
 { q: `<p>A car uses 6.5 L per 100 km. Express the fuel used $f(d)$ for $d$ km, then for 340 km.</p>`,
 a: `<p>Coefficient: $\\frac{6.5}{100}=0.065\\,\\text{L/km}$, so $f(d)=0.065d$. $f(340)=0.065\\times 340=$ <b>22.1 L</b>.</p>` },
 { q: `<p>A line passes through the origin and the point (4, 10). Give $f(x),f(-2)$, and the input that gives 17.5.</p>`,
 a: `<p>$a=\\frac{10}{4}=2.5$, so $f(x)=2.5x$. $f(-2)=$ <b>$-5$</b>. $2.5x=17.5\\iff x=$ <b>7</b>.</p>` },
 { q: `<p>An item costs $p$ euros; a 20% discount is applied. Show that the discounted price is a linear function of $p$ and give its coefficient. Which original price gives €36 after the discount?</p>`,
 a: `<p>Discounted price $=p-0.2p=0.8p$: a linear function with coefficient <b>0.8</b> (multiplying by $0.8=$ decreasing by 20%). $0.8p=36\\iff p=\\frac{36}{0.8}=$ <b>€45</b>.</p>` },
 { q: `<p>Two cyclists: the first rides 210 km in 3 h, the second 150 km in 2 h, at constant speed. Compare the slopes of their distance-time lines. Which is faster?</p>`,
 a: `<p>First: $d=70t$ (slope $\\frac{210}{3}=70\\,\\text{km/h}$). Second: $d=75t$ $\\left(\\frac{150}{2}=75\\,\\text{km/h}\\right)$. The slope is the speed: the second, steeper, is <b>faster</b> $(75>70)$.</p>` }
 ]
}},

];
