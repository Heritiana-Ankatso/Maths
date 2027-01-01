/* Additions to the two original olympiad lessons: extra formalise text and practice (fr/en). */
export const addons = {
'angle-inscrit': {
fr: {
formaliseMore: `<p><b>Preuve du cas général.</b> Soit $P$ un point du cercle, distinct de $A$ et $B$, et $P'$ le point diamétralement opposé à $P$. Si $O$ n’est pas sur $[PA]$ ni $[PB]$, on applique le cas particulier deux fois : $\\widehat{APP'}=\\tfrac12\\widehat{AOP'}$ et $\\widehat{BPP'}=\\tfrac12\\widehat{BOP'}$. Selon que $P'$ est à l’intérieur ou à l’extérieur de l’angle $\\widehat{APB}$, on additionne ou on soustrait :</p>
$$\\begin{aligned}\\widehat{APB} &=\\widehat{APP'}\\pm\\widehat{P'PB} \\\\ &=\\tfrac12\\bigl(\\widehat{AOP'}\\pm\\widehat{P'OB}\\bigr) \\\\ &=\\tfrac12\\,\\widehat{AOB}.\\end{aligned}$$
<p><b>Corollaire (Thalès).</b> Si $[AB]$ est un diamètre, $\\widehat{AOB}=180^\\circ$ donc $\\widehat{APB}=90^\\circ$ pour tout $P$ du cercle.</p>`,
practice: [
{ q: `<p>Un triangle $ABC$ est inscrit dans un cercle de centre $O$ et $\\widehat{ACB}=35^\\circ$. Calculer $\\widehat{AOB}$ ($O$ et $C$ du même côté de $(AB)$).</p>`, a: `<p>L’angle inscrit $\\widehat{ACB}$ et l’angle au centre $\\widehat{AOB}$ interceptent le même arc $AB$ :</p>$$\\widehat{AOB}=2\\times 35^\\circ=70^\\circ.$$` },
{ q: `<p>Un quadrilatère $ABCD$ est inscrit dans un cercle, avec $\\widehat{A}=100^\\circ$ et $\\widehat{B}=70^\\circ$. Calculer $\\widehat{C}$ et $\\widehat{D}$.</p>`, a: `<p>Les angles opposés d’un quadrilatère inscrit sont supplémentaires :</p>$$\\begin{aligned}\\widehat{C} &=180^\\circ-100^\\circ \\\\ &=80^\\circ,\\qquad \\widehat{D} \\\\ &=180^\\circ-70^\\circ \\\\ &=110^\\circ.\\end{aligned}$$<p>Contrôle : $100+70+80+110=360^\\circ$.</p>` },
{ q: `<p>Soit $[AB]$ un diamètre d’un cercle de centre $O$ et $P$ un point du cercle, différent de $A$ et $B$. Calculer $\\widehat{APB}$, puis prouver que les triangles $OPA$ et $OPB$ sont isocèles.</p>`, a: `<p>$\\widehat{AOB}=180^\\circ$ ($A$, $O$, $B$ alignés), donc $\\widehat{APB}=90^\\circ$ (théorème de l’angle inscrit). De plus $OA=OP=OB=$ rayon : $OPA$ est isocèle en $O$ et $OPB$ aussi.</p>` },
{ q: `<p><b>Réciproque de Thalès.</b> Soit $ABP$ un triangle avec $\\widehat{APB}=90^\\circ$ et $M$ le milieu de $[AB]$. Montrer que $MP=\\dfrac{AB}{2}$, c’est-à-dire que $P$ est sur le cercle de diamètre $[AB]$.</p>`, a: `<p>Soit $P'$ le symétrique de $P$ par rapport à $M$. Les diagonales $[AB]$ et $[PP']$ de $APBP'$ se coupent en leur milieu commun $M$ : c’est un parallélogramme. Il a un angle droit en $P$, c’est donc un rectangle, et les diagonales d’un rectangle sont égales : $PP'=AB$. Comme $M$ est le milieu de $[PP']$, $MP=\\dfrac{PP'}{2}=\\dfrac{AB}{2}$. ∎</p>` }
] },
en: {
formaliseMore: `<p><b>Proof of the general case.</b> Let $P$ be a point of the circle other than $A$ and $B$, and $P'$ the point diametrically opposite $P$. If $O$ is on neither $[PA]$ nor $[PB]$, apply the special case twice: $\\widehat{APP'}=\\tfrac12\\widehat{AOP'}$ and $\\widehat{BPP'}=\\tfrac12\\widehat{BOP'}$. Depending on whether $P'$ lies inside or outside angle $\\widehat{APB}$, add or subtract:</p>
$$\\begin{aligned}\\widehat{APB} &=\\widehat{APP'}\\pm\\widehat{P'PB} \\\\ &=\\tfrac12\\bigl(\\widehat{AOP'}\\pm\\widehat{P'OB}\\bigr) \\\\ &=\\tfrac12\\,\\widehat{AOB}.\\end{aligned}$$
<p><b>Corollary (Thales).</b> If $[AB]$ is a diameter then $\\widehat{AOB}=180^\\circ$, so $\\widehat{APB}=90^\\circ$ for every $P$ on the circle.</p>`,
practice: [
{ q: `<p>A triangle $ABC$ is inscribed in a circle with centre $O$ and $\\widehat{ACB}=35^\\circ$. Find $\\widehat{AOB}$ ($O$ and $C$ on the same side of $(AB)$).</p>`, a: `<p>The inscribed angle $\\widehat{ACB}$ and the central angle $\\widehat{AOB}$ stand on the same arc $AB$, so</p>$$\\widehat{AOB}=2\\times 35^\\circ=70^\\circ.$$` },
{ q: `<p>A quadrilateral $ABCD$ is inscribed in a circle with $\\widehat{A}=100^\\circ$ and $\\widehat{B}=70^\\circ$. Find $\\widehat{C}$ and $\\widehat{D}$.</p>`, a: `<p>Opposite angles of a cyclic quadrilateral are supplementary:</p>$$\\begin{aligned}\\widehat{C} &=180^\\circ-100^\\circ \\\\ &=80^\\circ,\\qquad \\widehat{D} \\\\ &=180^\\circ-70^\\circ \\\\ &=110^\\circ.\\end{aligned}$$<p>Check: $100+70+80+110=360^\\circ$.</p>` },
{ q: `<p>Let $[AB]$ be a diameter of a circle with centre $O$ and $P$ a point of the circle other than $A$, $B$. Find $\\widehat{APB}$ and prove that triangles $OPA$ and $OPB$ are isosceles.</p>`, a: `<p>$\\widehat{AOB}=180^\\circ$ ($A$, $O$, $B$ collinear) so $\\widehat{APB}=90^\\circ$ by the inscribed angle theorem. Also $OA=OP=OB=$ radius, so $OPA$ and $OPB$ are isosceles at $O$.</p>` },
{ q: `<p><b>Converse of Thales.</b> Let $ABP$ be a triangle with $\\widehat{APB}=90^\\circ$ and $M$ the midpoint of $[AB]$. Show $MP=\\dfrac{AB}{2}$, i.e. $P$ lies on the circle with diameter $[AB]$.</p>`, a: `<p>Let $P'$ be the reflection of $P$ in $M$. The diagonals $[AB]$ and $[PP']$ of $APBP'$ bisect each other at $M$, so it is a parallelogram. It has a right angle at $P$, hence it is a rectangle, and the diagonals of a rectangle are equal: $PP'=AB$. Since $M$ is the midpoint of $[PP']$, $MP=\\dfrac{PP'}{2}=\\dfrac{AB}{2}$. ∎</p>` }
] }
},
'somme-impairs': {
fr: {
formaliseMore: `<p><b>Deuxième preuve (algèbre).</b> $n^2-(n-1)^2=2n-1$ pour tout $n\\ge 1$. En sommant de $k=1$ à $n$ la relation $k^2-(k-1)^2=2k-1$, les termes de gauche se télescopent :</p>
$$n^2-0^2=1+3+\\dots+(2n-1).$$
<p><b>Pour aller plus loin.</b></p>
$$\\begin{aligned}&1^3+2^3+\\dots+n^3 \\\\ &=(1+2+\\dots+n)^2 \\\\ &=\\left(\\frac{n(n+1)}{2}\\right)^2.\\end{aligned}$$
<p>Vérification : $n=4$ donne $1+8+27+64=100=10^2$.</p>`,
practice: [
{ q: `<p>Calculer $1+3+5+\\dots+99$.</p>`, a: `<p>Le dernier terme est $99=2\\cdot 50-1$, donc la somme vaut $50^2=2500$.</p>` },
{ q: `<p>Montrer que $2+4+\\dots+2n=n(n+1)$.</p>`, a: `<p>Chaque terme pair $2k$ vaut $(2k-1)+1$. La somme est donc</p>$$\\begin{aligned}&\\bigl(1+3+\\dots+(2n-1)\\bigr)+n \\\\ &=n^2+n \\\\ &=n(n+1).\\end{aligned}$$` },
{ q: `<p>On note $T_n=1+2+\\dots+n=\\dfrac{n(n+1)}{2}$. Montrer que $T_{n-1}+T_n=n^2$ (deux nombres triangulaires consécutifs donnent un carré).</p>`, a: `$$\\begin{aligned}&T_{n-1}+T_n \\\\ &=\\frac{(n-1)n}{2}+\\frac{n(n+1)}{2} \\\\ &=\\frac{n\\bigl((n-1)+(n+1)\\bigr)}{2} \\\\ &=\\frac{n\\cdot 2n}{2}=n^2.\\end{aligned}$$<p>∎</p>` },
{ q: `<p>Démontrer par récurrence que $1^3+2^3+\\dots+n^3=\\left(\\dfrac{n(n+1)}{2}\\right)^2$.</p>`, a: `<p>Pour $n=1$ : $1=1^2$. Hérédité : si la formule est vraie au rang $n$, alors</p>$$\\begin{aligned}1^3+\\dots+n^3+(n+1)^3&=\\left(\\frac{n(n+1)}{2}\\right)^2+(n+1)^3\\\\&=(n+1)^2\\left(\\frac{n^2}{4}+n+1\\right)\\\\&=\\frac{(n+1)^2(n+2)^2}{4}=\\left(\\frac{(n+1)(n+2)}{2}\\right)^2,\\end{aligned}$$<p>ce qui est la formule au rang $n+1$. ∎</p>` }
] },
en: {
formaliseMore: `<p><b>Second proof (algebra).</b> $n^2-(n-1)^2=2n-1$ for every $n\\ge 1$. Sum the relation $k^2-(k-1)^2=2k-1$ over $k=1,\\dots,n$: the left-hand sides telescope to</p>
$$n^2-0^2=1+3+\\dots+(2n-1).$$
<p><b>Going further.</b></p>
$$\\begin{aligned}&1^3+2^3+\\dots+n^3 \\\\ &=(1+2+\\dots+n)^2 \\\\ &=\\left(\\frac{n(n+1)}{2}\\right)^2.\\end{aligned}$$
<p>Check: $n=4$ gives $1+8+27+64=100=10^2$.</p>`,
practice: [
{ q: `<p>Compute $1+3+5+\\dots+99$.</p>`, a: `<p>The last term is $99=2\\cdot 50-1$, so the sum is $50^2=2500$.</p>` },
{ q: `<p>Show that $2+4+\\dots+2n=n(n+1)$.</p>`, a: `<p>Each even term $2k$ equals $(2k-1)+1$. So the sum is</p>$$\\begin{aligned}&\\bigl(1+3+\\dots+(2n-1)\\bigr)+n \\\\ &=n^2+n \\\\ &=n(n+1).\\end{aligned}$$` },
{ q: `<p>Let $T_n=1+2+\\dots+n=\\dfrac{n(n+1)}{2}$. Show that $T_{n-1}+T_n=n^2$ (two consecutive triangular numbers add up to a square).</p>`, a: `$$\\begin{aligned}&T_{n-1}+T_n \\\\ &=\\frac{(n-1)n}{2}+\\frac{n(n+1)}{2} \\\\ &=\\frac{n\\bigl((n-1)+(n+1)\\bigr)}{2} \\\\ &=\\frac{n\\cdot 2n}{2}=n^2.\\end{aligned}$$<p>∎</p>` },
{ q: `<p>Prove by induction that $1^3+2^3+\\dots+n^3=\\left(\\dfrac{n(n+1)}{2}\\right)^2$.</p>`, a: `<p>For $n=1$: $1=1^2$. Inductive step: if the formula holds at rank $n$ then</p>$$\\begin{aligned}1^3+\\dots+n^3+(n+1)^3&=\\left(\\frac{n(n+1)}{2}\\right)^2+(n+1)^3\\\\&=(n+1)^2\\left(\\frac{n^2}{4}+n+1\\right)\\\\&=\\frac{(n+1)^2(n+2)^2}{4}=\\left(\\frac{(n+1)(n+2)}{2}\\right)^2,\\end{aligned}$$<p>which is the formula at rank $n+1$. ∎</p>` }
] }
}
};
