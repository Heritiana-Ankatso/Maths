export default {
  'universite/espaces-vectoriels-bases': {
    fr: {
      example: `<p><b>Méthode : déterminant, puis formules de Cramer.</b> Montrer que $u=(2,1)$ et $v=(1,3)$ forment une base de $\\mathbb{R}^{2}$ et trouver les coordonnées de $w=(4,7)$.</p>
<ol>
<li>On calcule $\\det(u,v)=2\\cdot 3-1\\cdot 1=5$. Comme $5\\ne 0$, le théorème 1 donne directement une base : pas besoin de vérifier séparément liberté et génération.</li>
<li>Le déterminant est non nul, donc les coordonnées existent et sont uniques. On applique les formules :
$$\\begin{aligned}\\alpha&=\\tfrac{4\\cdot 3-7\\cdot 1}{5}=1,\\\\ \\beta&=\\tfrac{2\\cdot 7-1\\cdot 4}{5}=2.\\end{aligned}$$</li>
<li>Vérification (toujours utile, car une erreur de signe est vite arrivée) : $1\\cdot(2,1)+2\\cdot(1,3)=(2+2,\\,1+6)$ $=(4,7)=w$ ✓.</li>
</ol>
<p>Conclusion : $w=u+2v$, les coordonnées de $w$ dans la base $(u,v)$ sont $(1,2)$.</p>`,
      mistakes: `<ul>
<li>❌ « $(2,4)$ et $(1,2)$ : ils sont différents, donc c'est une base » → être différents ne suffit pas : $\\det=2\\cdot 2-4\\cdot 1=0$, car $(2,4)=2(1,2)$ ✅ une famille est une base si et seulement si $\\det\\ne 0$.</li>
<li>❌ « $(1,0,0),(0,1,0),(1,1,0)$ sont 3 vecteurs de $\\mathbb{R}^{3}$, donc une base » → avoir le bon nombre de vecteurs ne suffit pas : $(1,1,0)=(1,0,0)+(0,1,0)$, la famille est liée ✅ il faut aussi l'indépendance (ou la génération).</li>
<li>❌ « $F=\\{(x,y) : x+y=1\\}$ est un sous-espace » → $(0,0)$ n'y est pas ($0+0\\ne 1$) ✅ un sous-espace contient toujours le vecteur nul.</li>
</ul>`,
      recap: `<ul>
<li>Une base est une famille à la fois <b>libre</b> et <b>génératrice</b> ; les coordonnées d'un vecteur dans une base sont uniques.</li>
<li>Dans $\\mathbb{R}^{2}$ : $(u,v)$ est une base $\\iff\\det(u,v)\\ne 0$ ; trois vecteurs sont toujours liés.</li>
<li>Toutes les bases d'un espace de dimension finie ont le même nombre d'éléments : la <b>dimension</b> ($2$ pour $\\mathbb{R}^{2}$, $3$ pour $\\mathbb{R}^{3}$).</li>
<li>Méthode : calculer le déterminant, résoudre le système, puis vérifier en recomposant $\\alpha u+\\beta v$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: determinant, then Cramer's formulas.</b> Show that $u=(2,1)$ and $v=(1,3)$ form a basis of $\\mathbb{R}^{2}$ and find the coordinates of $w=(4,7)$.</p>
<ol>
<li>Compute $\\det(u,v)=2\\cdot 3-1\\cdot 1=5$. Since $5\\ne 0$, Theorem 1 gives a basis straight away: there is no need to check independence and spanning separately.</li>
<li>With a non-zero determinant the coordinates exist and are unique, so we apply the formulas:
$$\\begin{aligned}\\alpha&=\\tfrac{4\\cdot 3-7\\cdot 1}{5}=1,\\\\ \\beta&=\\tfrac{2\\cdot 7-1\\cdot 4}{5}=2.\\end{aligned}$$</li>
<li>Check (always worth doing, a sign slip is easy): $1\\cdot(2,1)+2\\cdot(1,3)=(2+2,\\,1+6)$ $=(4,7)=w$ ✓.</li>
</ol>
<p>Conclusion: $w=u+2v$, so the coordinates of $w$ in the basis $(u,v)$ are $(1,2)$.</p>`,
      mistakes: `<ul>
<li>❌ "$(2,4)$ and $(1,2)$ are different, so they form a basis" → being different is not enough: $\\det=2\\cdot 2-4\\cdot 1=0$ because $(2,4)=2(1,2)$ ✅ a pair is a basis if and only if $\\det\\ne 0$.</li>
<li>❌ "$(1,0,0),(0,1,0),(1,1,0)$ are 3 vectors of $\\mathbb{R}^{3}$, so a basis" → having the right number of vectors is not enough: $(1,1,0)=(1,0,0)+(0,1,0)$, so the family is dependent ✅ you must also check independence (or spanning).</li>
<li>❌ "$F=\\{(x,y) : x+y=1\\}$ is a subspace" → $(0,0)$ is not in it ($0+0\\ne 1$) ✅ a subspace always contains the zero vector.</li>
</ul>`,
      recap: `<ul>
<li>A basis is a family that is both <b>independent</b> and <b>spanning</b>; coordinates in a basis are unique.</li>
<li>In $\\mathbb{R}^{2}$: $(u,v)$ is a basis $\\iff\\det(u,v)\\ne 0$; three vectors are always dependent.</li>
<li>All bases of a finite-dimensional space have the same size: the <b>dimension</b> ($2$ for $\\mathbb{R}^{2}$, $3$ for $\\mathbb{R}^{3}$).</li>
<li>Method: compute the determinant, solve the system, then check by rebuilding $\\alpha u+\\beta v$.</li>
</ul>`
    }
  },

  'francais/perimetres-aires-disque': {
    fr: {
      example: `<p><b>Méthode : décomposer en figures simples.</b> Un bassin circulaire de diamètre $4$ m est creusé dans une pelouse rectangulaire de $10$ m sur $6$ m. Quelle est l'aire de gazon restant ?</p>
<ol>
<li>L'aire du gazon est celle du rectangle <b>moins</b> celle du disque : on soustrait ce qui n'est pas du gazon.</li>
<li>Rectangle : $10\\times 6=60$ m$^{2}$.</li>
<li>Le disque : la formule utilise le <b>rayon</b>, pas le diamètre. Rayon $=4\\div 2=2$ m, donc aire $=\\pi\\times 2^{2}=4\\pi$ m$^{2}$ $\\approx 12{,}57$ m$^{2}$.</li>
<li>Gazon : $60-4\\pi\\approx 47{,}43$ m$^{2}$, soit environ $47{,}4$ m$^{2}$.</li>
</ol>
<p>Vérification : le bassin ($\\approx 12{,}6$ m$^{2}$) occupe un cinquième de la pelouse environ, et $60-12{,}6\\approx 47{,}4$ ✓. Le résultat est bien inférieur à $60$.</p>`,
      mistakes: `<ul>
<li>❌ Disque de diamètre $10$ cm : « $\\pi\\times 10^{2}=100\\pi$ » → $10$ est le diamètre, pas le rayon ✅ $r=5$, aire $=\\pi\\times 5^{2}=25\\pi$ cm$^{2}$.</li>
<li>❌ Parallélogramme de base $8$, côté penché $5$, hauteur $4$ : « $8\\times 5=40$ » → le côté penché n'est pas la hauteur ✅ aire $=8\\times 4=32$ (le côté penché ne sert que pour le périmètre).</li>
<li>❌ « Si on double le rayon, l'aire double » (de $9\\pi$ à $18\\pi$) → l'aire est multipliée par $k^{2}$ ✅ pour $r=3$ puis $r=6$ : $9\\pi\\to 36\\pi$, soit $4$ fois plus.</li>
</ul>`,
      recap: `<ul>
<li>Rectangle : $L\\times \\ell$ ; parallélogramme : $b\\times h$ ; triangle : $b\\times\\tfrac{h}{2}$ ; trapèze : $(B+b)\\times\\tfrac{h}{2}$.</li>
<li>Disque de rayon $r$ : aire $\\pi r^{2}$, périmètre $2\\pi r$ ; penser à passer du diamètre au rayon.</li>
<li>La hauteur est perpendiculaire à la base ; le périmètre utilise tous les côtés, l'aire seulement base et hauteur.</li>
<li>Si les longueurs sont multipliées par $k$ : périmètres $\\times k$, aires $\\times k^{2}$. Et $1$ ha $=10\\,000$ m$^{2}$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: split into simple shapes.</b> A circular pond of diameter $4$ m is dug in a rectangular lawn measuring $10$ m by $6$ m. What area of grass is left?</p>
<ol>
<li>The grass is the rectangle <b>minus</b> the disc: we subtract what is not grass.</li>
<li>Rectangle: $10\\times 6=60$ m$^{2}$.</li>
<li>The disc: the formula uses the <b>radius</b>, not the diameter. Radius $=4\\div 2=2$ m, so area $=\\pi\\times 2^{2}=4\\pi$ m$^{2}$ $\\approx 12.57$ m$^{2}$.</li>
<li>Grass: $60-4\\pi\\approx 47.43$ m$^{2}$, about $47.4$ m$^{2}$.</li>
</ol>
<p>Check: the pond ($\\approx 12.6$ m$^{2}$) takes about a fifth of the lawn, and $60-12.6\\approx 47.4$ ✓. The answer is less than $60$, as it must be.</p>`,
      mistakes: `<ul>
<li>❌ Disc of diameter $10$ cm: "$\\pi\\times 10^{2}=100\\pi$" → $10$ is the diameter, not the radius ✅ $r=5$, area $=\\pi\\times 5^{2}=25\\pi$ cm$^{2}$.</li>
<li>❌ Parallelogram with base $8$, slanted side $5$, height $4$: "$8\\times 5=40$" → the slanted side is not the height ✅ area $=8\\times 4=32$ (the slanted side is only used for the perimeter).</li>
<li>❌ "Doubling the radius doubles the area" ($9\\pi$ to $18\\pi$) → area is multiplied by $k^{2}$ ✅ for $r=3$ then $r=6$: $9\\pi\\to 36\\pi$, which is $4$ times as much.</li>
</ul>`,
      recap: `<ul>
<li>Rectangle: $L\\times w$; parallelogram: $b\\times h$; triangle: $b\\times\\tfrac{h}{2}$; trapezium: $(B+b)\\times\\tfrac{h}{2}$.</li>
<li>Disc of radius $r$: area $\\pi r^{2}$, circumference $2\\pi r$; remember to turn a diameter into a radius.</li>
<li>The height is perpendicular to the base; the perimeter uses every side, the area only base and height.</li>
<li>If lengths are multiplied by $k$: perimeters $\\times k$, areas $\\times k^{2}$. And $1$ ha $=10\\,000$ m$^{2}$.</li>
</ul>`
    }
  },

  'olympiade/puissance-point-axe-radical': {
    fr: {
      example: `<p><b>Méthode : la puissance d'un point est la même pour toute droite.</b> Un cercle a pour rayon $R=6$ et centre $O$. Un point $P$ est tel que $PO=4$. Une corde $[AB]$ passe par $P$ avec $PA=4$. Calculer $PB$ et la longueur de la corde.</p>
<ol>
<li>$P$ est à l'intérieur ($4<6$). La puissance de $P$ ne dépend pas de la droite choisie : on la calcule avec $O$ et $R$, où l'on connaît tout.</li>
<li>$PA\\cdot PB=|PO^{2}-R^{2}|=|16-36|=20.$</li>
<li>On utilise la droite qui nous intéresse : $4\\cdot PB=20$, donc $PB=5$.</li>
<li>Comme $P$ est entre $A$ et $B$, $AB=PA+PB=9$.</li>
</ol>
<p>Vérification : la corde la plus longue est un diamètre, $12$ ; le diamètre par $P$ donne $PA=2$ et $PB=10$, bien $2\\cdot 10=20$ ✓, et $9\\le 12$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $P$ intérieur, $PO=4$, $R=6$ : « $PA\\cdot PB=16-36=-20$ » → un produit de longueurs est positif ✅ $PA\\cdot PB=|PO^{2}-R^{2}|=20$ (le signe $-$ vaut pour le produit scalaire).</li>
<li>❌ $PO=13$, $R=5$ : « la tangente vaut $PT=13-5=8$ » → ce serait la distance au point le plus proche, pas à un point de tangence ✅ $PT^{2}=PO^{2}-R^{2}=144$, donc $PT=12$.</li>
<li>❌ $PA=4$, $PB=9$ : « $PT$ vient de $4+9=13$ » → c'est le <b>produit</b> qui compte ✅ $PT^{2}=4\\cdot 9=36$, $PT=6$.</li>
</ul>`,
      recap: `<ul>
<li>Pour toute sécante issue de $P$ : $PA\\cdot PB=|PO^{2}-R^{2}|$, valeur qui ne dépend que de $P$ et du cercle.</li>
<li>Tangente depuis un point extérieur : $PT^{2}=PO^{2}-R^{2}=PA\\cdot PB$.</li>
<li>Le produit scalaire $\\overrightarrow{PA}\\cdot\\overrightarrow{PB}=PO^{2}-R^{2}$ est positif à l'extérieur, négatif à l'intérieur, nul sur le cercle.</li>
<li>Axe radical de deux cercles : points de même puissance, droite perpendiculaire à $O_{1}O_{2}$ (la droite $(AB)$ si les cercles se coupent).</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: the power of a point is the same for every line.</b> A circle has radius $R=6$ and centre $O$. A point $P$ satisfies $PO=4$. A chord $[AB]$ passes through $P$ with $PA=4$. Find $PB$ and the length of the chord.</p>
<ol>
<li>$P$ is inside ($4<6$). Its power does not depend on the chosen line, so we compute it from $O$ and $R$, where everything is known.</li>
<li>$PA\\cdot PB=|PO^{2}-R^{2}|=|16-36|=20.$</li>
<li>Now use the line we care about: $4\\cdot PB=20$, so $PB=5$.</li>
<li>Since $P$ lies between $A$ and $B$, $AB=PA+PB=9$.</li>
</ol>
<p>Check: the longest chord is a diameter, $12$; the diameter through $P$ gives $PA=2$ and $PB=10$, and indeed $2\\cdot 10=20$ ✓, while $9\\le 12$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $P$ inside, $PO=4$, $R=6$: "$PA\\cdot PB=16-36=-20$" → a product of lengths is positive ✅ $PA\\cdot PB=|PO^{2}-R^{2}|=20$ (the minus sign belongs to the dot product).</li>
<li>❌ $PO=13$, $R=5$: "the tangent length is $PT=13-5=8$" → that is the distance to the nearest point of the circle, not to a point of tangency ✅ $PT^{2}=PO^{2}-R^{2}=144$, so $PT=12$.</li>
<li>❌ $PA=4$, $PB=9$: "$PT$ comes from $4+9=13$" → it is the <b>product</b> that matters ✅ $PT^{2}=4\\cdot 9=36$, $PT=6$.</li>
</ul>`,
      recap: `<ul>
<li>For every secant from $P$: $PA\\cdot PB=|PO^{2}-R^{2}|$, a value that depends only on $P$ and the circle.</li>
<li>Tangent from an outside point: $PT^{2}=PO^{2}-R^{2}=PA\\cdot PB$.</li>
<li>The dot product $\\overrightarrow{PA}\\cdot\\overrightarrow{PB}=PO^{2}-R^{2}$ is positive outside, negative inside, zero on the circle.</li>
<li>Radical axis of two circles: points of equal power, a line perpendicular to $O_{1}O_{2}$ (the line $(AB)$ if the circles meet).</li>
</ul>`
    }
  },

  'sat/sat-percent-rates': {
    fr: {
      example: `<p><b>Méthode : des coefficients multiplicateurs.</b> Un article coûte &#36;60. Son prix augmente de $15\\,\\%$, puis le nouveau prix baisse de $10\\,\\%$. Quel est le prix final et la variation totale en pourcentage ?</p>
<ol>
<li>Une hausse de $15\\,\\%$ multiplie par $1+0{,}15=1{,}15$ ; une baisse de $10\\,\\%$ multiplie par $1-0{,}10=0{,}90$. Les variations successives se <b>multiplient</b>, elles ne s'additionnent pas.</li>
<li>Coefficient global : $1{,}15\\times 0{,}90=1{,}035$.</li>
<li>Prix final : $60\\times 1{,}035=62{,}10$, soit &#36;62,10.</li>
<li>Variation totale : $1{,}035-1=0{,}035$, soit $+3{,}5\\,\\%$.</li>
</ol>
<p>Vérification pas à pas : $60\\times 1{,}15=69$, puis $69\\times 0{,}90=62{,}10$ ✓. La variation est $\\tfrac{62{,}1-60}{60}=0{,}035$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $+15\\,\\%$ puis $-10\\,\\%$ font $+5\\,\\%$, donc $60\\to 63$ » → la baisse porte sur le prix déjà augmenté ✅ $1{,}15\\times 0{,}90=1{,}035$, prix $62{,}10$.</li>
<li>❌ Après $+25\\,\\%$, le prix est &#36;75 : « l'ancien prix est $75\\times 0{,}75=56{,}25$ » → $25\\,\\%$ de l'ancien prix n'est pas $25\\,\\%$ du nouveau ✅ $75\\div 1{,}25=60$.</li>
<li>❌ De $40$ à $50$ : « $\\tfrac{10}{50}=20\\,\\%$ » → on divise par la valeur de <b>départ</b> ✅ $\\tfrac{50-40}{40}=25\\,\\%$.</li>
</ul>`,
      recap: `<ul>
<li>Une variation de $p\\,\\%$ multiplie par $1+\\tfrac{p}{100}$ ($p$ négatif pour une baisse).</li>
<li>Variations successives : on multiplie les coefficients ; on n'additionne jamais les pourcentages.</li>
<li>Pour revenir en arrière : diviser par le coefficient, ancien $=\\tfrac{\\text{nouveau}}{1+p/100}$.</li>
<li>Variation de $a$ à $b$ : $\\tfrac{b-a}{a}\\times 100$, toujours divisé par la valeur de départ.</li>
<li>Taux et unités : multiplier par des fractions égales à $1$ et vérifier que les unités se simplifient.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: use multipliers.</b> An item costs &#36;60. Its price rises by $15\\,\\%$, then the new price falls by $10\\,\\%$. What is the final price and the overall percent change?</p>
<ol>
<li>A $15\\,\\%$ increase multiplies by $1+0.15=1.15$; a $10\\,\\%$ decrease multiplies by $1-0.10=0.90$. Successive changes <b>multiply</b>; they do not add.</li>
<li>Overall multiplier: $1.15\\times 0.90=1.035$.</li>
<li>Final price: $60\\times 1.035=62.10$, that is &#36;62.10.</li>
<li>Overall change: $1.035-1=0.035$, so $+3.5\\,\\%$.</li>
</ol>
<p>Step-by-step check: $60\\times 1.15=69$, then $69\\times 0.90=62.10$ ✓. The change is $\\tfrac{62.1-60}{60}=0.035$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ "$+15\\,\\%$ then $-10\\,\\%$ make $+5\\,\\%$, so $60\\to 63$" → the decrease applies to the already increased price ✅ $1.15\\times 0.90=1.035$, price $62.10$.</li>
<li>❌ After $+25\\,\\%$ the price is &#36;75: "the old price is $75\\times 0.75=56.25$" → $25\\,\\%$ of the old price is not $25\\,\\%$ of the new one ✅ $75\\div 1.25=60$.</li>
<li>❌ From $40$ to $50$: "$\\tfrac{10}{50}=20\\,\\%$" → divide by the <b>starting</b> value ✅ $\\tfrac{50-40}{40}=25\\,\\%$.</li>
</ul>`,
      recap: `<ul>
<li>A change of $p\\,\\%$ multiplies by $1+\\tfrac{p}{100}$ ($p$ negative for a decrease).</li>
<li>Successive changes: multiply the multipliers; never add the percents.</li>
<li>To undo a change, divide by its multiplier: $\\text{old}=\\tfrac{\\text{new}}{1+p/100}$.</li>
<li>Change from $a$ to $b$: $\\tfrac{b-a}{a}\\times 100$, always divided by the starting value.</li>
<li>Rates and units: multiply by fractions equal to $1$ and check that the units cancel.</li>
</ul>`
    }
  },

  'francais/angles-paralleles-somme': {
    fr: {
      example: `<p><b>Méthode : traduire la figure en équation.</b> Deux droites parallèles $d_{1}$ et $d_{2}$ sont coupées par une sécante. Deux angles alternes-internes mesurent $(3x+10)^\\circ$ et $(5x-30)^\\circ$. Trouver $x$, puis l'angle co-interne de l'un d'eux.</p>
<ol>
<li>Les droites sont parallèles, donc les angles alternes-internes sont <b>égaux</b> : $3x+10=5x-30$.</li>
<li>On regroupe : $40=2x$, donc $x=20$.</li>
<li>Les angles mesurent $3\\times 20+10=70$ degrés, et $5\\times 20-30=70$ degrés : les deux expressions donnent la même valeur ✓.</li>
<li>Un angle co-interne est <b>supplémentaire</b> (somme de $180^\\circ$) : $180^\\circ-70^\\circ=110^\\circ$.</li>
</ol>
<p>Vérification : $70^\\circ+110^\\circ=180^\\circ$ ✓, et les angles alternes-internes sont bien égaux.</p>`,
      mistakes: `<ul>
<li>❌ « Les angles co-internes sont égaux : $65^\\circ$ et $65^\\circ$ » → avec des parallèles, ils sont supplémentaires ✅ $180^\\circ-65^\\circ=115^\\circ$.</li>
<li>❌ Triangle avec $\\hat{A}=50^\\circ$, $\\hat{B}=60^\\circ$ : « l'angle extérieur en $C$ vaut $180^\\circ-50^\\circ-60^\\circ=70^\\circ$ » → $70^\\circ$ est l'angle $\\hat{C}$ intérieur ✅ l'angle extérieur vaut $50^\\circ+60^\\circ=110^\\circ$ (ou $180^\\circ-70^\\circ$).</li>
<li>❌ « La somme des angles d'un quadrilatère convexe est $180^\\circ$ » → $180^\\circ$ est la somme pour un triangle ✅ $(4-2)\\times 180^\\circ=360^\\circ$.</li>
</ul>`,
      recap: `<ul>
<li>Droites parallèles : angles correspondants égaux, alternes-internes égaux, co-internes supplémentaires ($180^\\circ$).</li>
<li>Réciproque : des angles alternes-internes égaux prouvent que les droites sont parallèles.</li>
<li>Somme des angles d'un triangle : $180^\\circ$ ; un angle extérieur égale la somme des deux angles intérieurs non adjacents.</li>
<li>Polygone convexe à $n$ côtés : $(n-2)\\times 180^\\circ$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: turn the figure into an equation.</b> Two parallel lines $d_{1}$ and $d_{2}$ are cut by a transversal. Two alternate interior angles measure $(3x+10)^\\circ$ and $(5x-30)^\\circ$. Find $x$, then the co-interior angle of one of them.</p>
<ol>
<li>The lines are parallel, so alternate interior angles are <b>equal</b>: $3x+10=5x-30$.</li>
<li>Collect terms: $40=2x$, so $x=20$.</li>
<li>The angles measure $3\\times 20+10=70$ degrees and $5\\times 20-30=70$ degrees: both expressions give the same value ✓.</li>
<li>A co-interior angle is <b>supplementary</b> (sum $180^\\circ$): $180^\\circ-70^\\circ=110^\\circ$.</li>
</ol>
<p>Check: $70^\\circ+110^\\circ=180^\\circ$ ✓, and the alternate interior angles are indeed equal.</p>`,
      mistakes: `<ul>
<li>❌ "Co-interior angles are equal: $65^\\circ$ and $65^\\circ$" → with parallel lines they are supplementary ✅ $180^\\circ-65^\\circ=115^\\circ$.</li>
<li>❌ Triangle with $\\hat{A}=50^\\circ$, $\\hat{B}=60^\\circ$: "the exterior angle at $C$ is $180^\\circ-50^\\circ-60^\\circ=70^\\circ$" → $70^\\circ$ is the interior angle $\\hat{C}$ ✅ the exterior angle is $50^\\circ+60^\\circ=110^\\circ$ (or $180^\\circ-70^\\circ$).</li>
<li>❌ "The angles of a convex quadrilateral add up to $180^\\circ$" → $180^\\circ$ is the sum for a triangle ✅ $(4-2)\\times 180^\\circ=360^\\circ$.</li>
</ul>`,
      recap: `<ul>
<li>Parallel lines: corresponding angles equal, alternate interior angles equal, co-interior angles supplementary ($180^\\circ$).</li>
<li>Converse: equal alternate interior angles prove the lines are parallel.</li>
<li>Angle sum of a triangle: $180^\\circ$; an exterior angle equals the sum of the two non-adjacent interior angles.</li>
<li>Convex $n$-gon: $(n-2)\\times 180^\\circ$.</li>
</ul>`
    }
  },

  'ib/ib-vectors': {
    fr: {
      example: `<p><b>Méthode : angle entre deux droites par les vecteurs directeurs.</b> Soit $\\ell_{1}: \\mathbf{r}=(1,2)+\\lambda(3,1)$ et $\\ell_{2}: \\mathbf{r}=(0,4)+\\mu(1,2)$. Trouver l'angle aigu entre elles.</p>
<ol>
<li>L'angle entre deux droites est celui de leurs <b>vecteurs directeurs</b>, ici $\\mathbf{d}_{1}=(3,1)$ et $\\mathbf{d}_{2}=(1,2)$ ; les points de passage n'interviennent pas.</li>
<li>Produit scalaire : $\\mathbf{d}_{1}\\cdot\\mathbf{d}_{2}=3\\cdot 1+1\\cdot 2=5$.</li>
<li>Normes : $|\\mathbf{d}_{1}|=\\sqrt{10}$, $|\\mathbf{d}_{2}|=\\sqrt{5}$.</li>
<li>On isole le cosinus :
$$\\cos\\theta=\\frac{5}{\\sqrt{10}\\sqrt{5}}=\\frac{5}{5\\sqrt{2}}=\\frac{1}{\\sqrt{2}}.$$</li>
<li>Donc $\\theta=45^\\circ$ (angle aigu, car $\\cos\\theta>0$).</li>
</ol>
<p>Vérification : $\\cos 45^\\circ=\\tfrac{1}{\\sqrt 2}$ ✓, et $\\mathbf{d}_{1}\\cdot\\mathbf{d}_{2}\\ne 0$, donc les droites ne sont pas perpendiculaires, ce qui est cohérent.</p>`,
      mistakes: `<ul>
<li>❌ $(2,-1)\\cdot(3,4)=(6,-4)$ → le produit scalaire est un <b>nombre</b>, pas un vecteur ✅ $2\\cdot 3+(-1)\\cdot 4=2$.</li>
<li>❌ $\\mathbf{a}=(3,4)$, $\\mathbf{b}=(5,12)$ : « $\\cos\\theta=\\tfrac{63}{5}$ » → on a oublié une norme (et un cosinus ne dépasse jamais $1$) ✅ $\\cos\\theta=\\tfrac{63}{5\\times 13}=\\tfrac{63}{65}$.</li>
<li>❌ Pour $\\mathbf{r}=(1,2)+\\lambda(3,1)$ et $\\mathbf{r}=(0,4)+\\mu(1,2)$ : « on utilise $(1,2)$ et $(0,4)$ » → ce sont des points de passage ✅ on utilise les vecteurs directeurs $(3,1)$ et $(1,2)$.</li>
</ul>`,
      recap: `<ul>
<li>$\\mathbf{a}\\cdot\\mathbf{b}=a_{1}b_{1}+a_{2}b_{2}=|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$ : un nombre, pas un vecteur.</li>
<li>Vecteurs non nuls perpendiculaires $\\iff\\mathbf{a}\\cdot\\mathbf{b}=0$ ; parallèles $\\iff$ l'un est un multiple de l'autre.</li>
<li>Angle : $\\cos\\theta=\\tfrac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$ ; et $\\mathbf{a}\\cdot\\mathbf{a}=|\\mathbf{a}|^{2}$.</li>
<li>Droite : $\\mathbf{r}=\\mathbf{p}+\\lambda\\mathbf{d}$ ; l'angle entre deux droites se lit sur leurs vecteurs directeurs.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: the angle between two lines from their direction vectors.</b> Let $\\ell_{1}: \\mathbf{r}=(1,2)+\\lambda(3,1)$ and $\\ell_{2}: \\mathbf{r}=(0,4)+\\mu(1,2)$. Find the acute angle between them.</p>
<ol>
<li>The angle between two lines is the angle between their <b>direction vectors</b>, here $\\mathbf{d}_{1}=(3,1)$ and $\\mathbf{d}_{2}=(1,2)$; the points the lines pass through play no part.</li>
<li>Scalar product: $\\mathbf{d}_{1}\\cdot\\mathbf{d}_{2}=3\\cdot 1+1\\cdot 2=5$.</li>
<li>Magnitudes: $|\\mathbf{d}_{1}|=\\sqrt{10}$, $|\\mathbf{d}_{2}|=\\sqrt{5}$.</li>
<li>Rearrange the formula for the cosine:
$$\\cos\\theta=\\frac{5}{\\sqrt{10}\\sqrt{5}}=\\frac{5}{5\\sqrt{2}}=\\frac{1}{\\sqrt{2}}.$$</li>
<li>So $\\theta=45^\\circ$ (acute, since $\\cos\\theta>0$).</li>
</ol>
<p>Check: $\\cos 45^\\circ=\\tfrac{1}{\\sqrt 2}$ ✓, and $\\mathbf{d}_{1}\\cdot\\mathbf{d}_{2}\\ne 0$, so the lines are not perpendicular, which is consistent.</p>`,
      mistakes: `<ul>
<li>❌ $(2,-1)\\cdot(3,4)=(6,-4)$ → the scalar product is a <b>number</b>, not a vector ✅ $2\\cdot 3+(-1)\\cdot 4=2$.</li>
<li>❌ $\\mathbf{a}=(3,4)$, $\\mathbf{b}=(5,12)$: "$\\cos\\theta=\\tfrac{63}{5}$" → a magnitude was forgotten (and a cosine can never exceed $1$) ✅ $\\cos\\theta=\\tfrac{63}{5\\times 13}=\\tfrac{63}{65}$.</li>
<li>❌ For $\\mathbf{r}=(1,2)+\\lambda(3,1)$ and $\\mathbf{r}=(0,4)+\\mu(1,2)$: "use $(1,2)$ and $(0,4)$" → those are points on the lines ✅ use the direction vectors $(3,1)$ and $(1,2)$.</li>
</ul>`,
      recap: `<ul>
<li>$\\mathbf{a}\\cdot\\mathbf{b}=a_{1}b_{1}+a_{2}b_{2}=|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$: a number, not a vector.</li>
<li>Non-zero vectors are perpendicular $\\iff\\mathbf{a}\\cdot\\mathbf{b}=0$; parallel $\\iff$ one is a multiple of the other.</li>
<li>Angle: $\\cos\\theta=\\tfrac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$; and $\\mathbf{a}\\cdot\\mathbf{a}=|\\mathbf{a}|^{2}$.</li>
<li>Line: $\\mathbf{r}=\\mathbf{p}+\\lambda\\mathbf{d}$; the angle between two lines comes from their direction vectors.</li>
</ul>`
    }
  },

  'ib/ib-induction-contradiction': {
    fr: {
      example: `<p><b>Méthode : récurrence en quatre temps.</b> Démontrer que pour tout $n\\ge 1$ :
$$\\begin{aligned}&1\\cdot 2+2\\cdot 3+\\cdots+n(n+1)\\\\ &=\\tfrac{n(n+1)(n+2)}{3}.\\end{aligned}$$</p>
<ol>
<li><b>Initialisation</b> : pour $n=1$, le membre de gauche vaut $2$ et celui de droite $\\tfrac{1\\cdot 2\\cdot 3}{3}=2$ ✓. Sans ce premier cas, la chaîne n'a pas de début.</li>
<li><b>Hérédité</b> : on suppose la formule vraie pour un $k\\ge 1$ fixé. La somme jusqu'à $k+1$ est la somme jusqu'à $k$ plus le nouveau terme $(k+1)(k+2)$ : on remplace la première par l'hypothèse.
$$\\begin{aligned}&\\tfrac{k(k+1)(k+2)}{3}+(k+1)(k+2)\\\\ &=\\tfrac{(k+1)(k+2)(k+3)}{3}.\\end{aligned}$$</li>
<li>C'est la formule pour $n=k+1$, donc $P(k)\\Rightarrow P(k+1)$.</li>
<li><b>Conclusion</b> : par récurrence, vrai pour tout $n\\ge 1$. ∎</li>
</ol>
<p>Contrôle numérique : pour $n=2$, $2+6=8$ et $\\tfrac{2\\cdot 3\\cdot 4}{3}=8$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « La formule marche pour $n=1,2,3,4,5$, donc pour tout $n$ » → des exemples ne prouvent pas un énoncé général ✅ il faut une initialisation <b>et</b> une hérédité pour tout $k$.</li>
<li>❌ Montrer « $n^{2}+n$ est impair » : l'hérédité marche ($(k+1)^{2}+(k+1)=k^{2}+k+2(k+1)$, impair si $k^{2}+k$ l'est) mais on oublie l'initialisation → pour $n=1$, $1+1=2$ est pair ✅ l'énoncé est faux ; l'hérédité seule ne suffit pas.</li>
<li>❌ Pour prouver « tout nombre premier $>2$ est impair » par l'absurde, on suppose « tout nombre premier est pair » → ce n'est pas la négation ✅ la négation est « il existe un premier $>2$ pair ».</li>
</ul>`,
      recap: `<ul>
<li>Récurrence : (a) $P(1)$ vraie ; (b) pour tout $k\\ge 1$, $P(k)\\Rightarrow P(k+1)$ ; alors $P(n)$ pour tout $n\\ge 1$.</li>
<li>Dans l'hérédité, on part de $P(k)$ (hypothèse) et on arrive à $P(k+1)$ ; on n'admet jamais $P(k+1)$.</li>
<li>Conclure par une phrase qui cite l'initialisation et l'hérédité.</li>
<li>Absurde : écrire correctement la négation de $Q$, en déduire une contradiction, puis conclure que $Q$ est vrai.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: induction in four moves.</b> Prove that for all $n\\ge 1$:
$$\\begin{aligned}&1\\cdot 2+2\\cdot 3+\\cdots+n(n+1)\\\\ &=\\tfrac{n(n+1)(n+2)}{3}.\\end{aligned}$$</p>
<ol>
<li><b>Base case</b>: for $n=1$, the left side is $2$ and the right side is $\\tfrac{1\\cdot 2\\cdot 3}{3}=2$ ✓. Without this first case the chain has no start.</li>
<li><b>Inductive step</b>: assume the formula holds for some fixed $k\\ge 1$. The sum up to $k+1$ is the sum up to $k$ plus the new term $(k+1)(k+2)$, and we replace the first part using the assumption.
$$\\begin{aligned}&\\tfrac{k(k+1)(k+2)}{3}+(k+1)(k+2)\\\\ &=\\tfrac{(k+1)(k+2)(k+3)}{3}.\\end{aligned}$$</li>
<li>This is the formula for $n=k+1$, so $P(k)\\Rightarrow P(k+1)$.</li>
<li><b>Conclusion</b>: by induction, true for all $n\\ge 1$. ∎</li>
</ol>
<p>Numerical check: for $n=2$, $2+6=8$ and $\\tfrac{2\\cdot 3\\cdot 4}{3}=8$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ "The formula works for $n=1,2,3,4,5$, so for all $n$" → examples do not prove a general statement ✅ you need a base case <b>and</b> an inductive step for every $k$.</li>
<li>❌ Proving "$n^{2}+n$ is odd": the step works ($(k+1)^{2}+(k+1)=k^{2}+k+2(k+1)$, odd if $k^{2}+k$ is) but the base case is forgotten → for $n=1$, $1+1=2$ is even ✅ the statement is false; the step alone is not enough.</li>
<li>❌ To prove "every prime $>2$ is odd" by contradiction, assuming "every prime is even" → that is not the negation ✅ the negation is "some prime $>2$ is even".</li>
</ul>`,
      recap: `<ul>
<li>Induction: (a) $P(1)$ true; (b) for every $k\\ge 1$, $P(k)\\Rightarrow P(k+1)$; then $P(n)$ holds for all $n\\ge 1$.</li>
<li>In the inductive step, start from $P(k)$ (the assumption) and reach $P(k+1)$; never assume $P(k+1)$.</li>
<li>End with a sentence citing both the base case and the inductive step.</li>
<li>Contradiction: write the negation of $Q$ correctly, derive an absurdity, then conclude $Q$ is true.</li>
</ul>`
    }
  },

  'francais/volumes-solides': {
    fr: {
      example: `<p><b>Méthode : découper le solide.</b> Une glace est formée d'un cône de rayon $3$ cm et de hauteur $9$ cm, surmonté d'une demi-boule de rayon $3$ cm. Calculer son volume exact, puis approché.</p>
<ol>
<li>On découpe en deux solides dont on connaît les formules : le volume total est la somme.</li>
<li>Cône : $\\tfrac{1}{3}\\pi r^{2}h=\\tfrac{1}{3}\\pi\\times 3^{2}\\times 9=27\\pi$ cm$^{3}$ (le facteur $\\tfrac13$ est propre au cône).</li>
<li>Demi-boule : la moitié de $\\tfrac{4}{3}\\pi r^{3}$, soit $\\tfrac{2}{3}\\pi\\times 3^{3}=18\\pi$ cm$^{3}$.</li>
<li>Total : $27\\pi+18\\pi=45\\pi$ cm$^{3}$ $\\approx 141{,}4$ cm$^{3}$, soit environ $141$ mL.</li>
</ol>
<p>Vérification : le cône seul fait $27\\pi\\approx 84{,}8$ cm$^{3}$ et la demi-boule $18\\pi\\approx 56{,}5$ cm$^{3}$ ; leur somme $141{,}3$ est cohérente avec $141{,}4$ (écart d'arrondi) ✓.</p>`,
      mistakes: `<ul>
<li>❌ Cône de rayon $3$ et de hauteur $9$ : « $\\pi\\times 3^{2}\\times 9=81\\pi$ » → c'est le volume du cylindre ✅ le cône en fait le tiers : $27\\pi$.</li>
<li>❌ « Si le rayon d'une boule double, son volume double » → les volumes sont multipliés par $k^{3}$ ✅ $r=3$ : $36\\pi$ ; $r=6$ : $288\\pi$, soit $8$ fois plus.</li>
<li>❌ « $2{,}5$ m$^{3}=250$ L » → $1$ m$^{3}=1\\,000$ L ✅ $2{,}5$ m$^{3}=2\\,500$ L.</li>
</ul>`,
      recap: `<ul>
<li>Prisme, cylindre : $B\\times h$ ; pyramide, cône : $B\\times\\tfrac{h}{3}$ ; boule : $\\tfrac{4}{3}\\pi r^{3}$.</li>
<li>Pour un solide composé, on découpe en solides simples et on additionne (ou on soustrait).</li>
<li>Agrandissement de rapport $k$ : longueurs $\\times k$, aires $\\times k^{2}$, volumes $\\times k^{3}$.</li>
<li>Unités : $1$ dm$^{3}=1$ L, $1$ m$^{3}=1\\,000$ L, $1$ cm$^{3}=1$ mL.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: cut the solid into pieces.</b> An ice cream is made of a cone of radius $3$ cm and height $9$ cm, topped with a hemisphere of radius $3$ cm. Find its exact volume, then an approximate one.</p>
<ol>
<li>Split it into two solids whose formulas we know: the total volume is the sum.</li>
<li>Cone: $\\tfrac{1}{3}\\pi r^{2}h=\\tfrac{1}{3}\\pi\\times 3^{2}\\times 9=27\\pi$ cm$^{3}$ (the factor $\\tfrac13$ belongs to the cone).</li>
<li>Hemisphere: half of $\\tfrac{4}{3}\\pi r^{3}$, that is $\\tfrac{2}{3}\\pi\\times 3^{3}=18\\pi$ cm$^{3}$.</li>
<li>Total: $27\\pi+18\\pi=45\\pi$ cm$^{3}$ $\\approx 141.4$ cm$^{3}$, about $141$ mL.</li>
</ol>
<p>Check: the cone alone is $27\\pi\\approx 84.8$ cm$^{3}$ and the hemisphere $18\\pi\\approx 56.5$ cm$^{3}$; their sum $141.3$ agrees with $141.4$ (rounding) ✓.</p>`,
      mistakes: `<ul>
<li>❌ Cone of radius $3$ and height $9$: "$\\pi\\times 3^{2}\\times 9=81\\pi$" → that is the volume of the cylinder ✅ the cone is one third of it: $27\\pi$.</li>
<li>❌ "If the radius of a sphere doubles, its volume doubles" → volumes are multiplied by $k^{3}$ ✅ $r=3$: $36\\pi$; $r=6$: $288\\pi$, which is $8$ times as much.</li>
<li>❌ "$2.5$ m$^{3}=250$ L" → $1$ m$^{3}=1\\,000$ L ✅ $2.5$ m$^{3}=2\\,500$ L.</li>
</ul>`,
      recap: `<ul>
<li>Prism, cylinder: $B\\times h$; pyramid, cone: $B\\times\\tfrac{h}{3}$; ball: $\\tfrac{4}{3}\\pi r^{3}$.</li>
<li>For a compound solid, cut it into simple solids and add (or subtract).</li>
<li>Enlargement by a factor $k$: lengths $\\times k$, areas $\\times k^{2}$, volumes $\\times k^{3}$.</li>
<li>Units: $1$ dm$^{3}=1$ L, $1$ m$^{3}=1\\,000$ L, $1$ cm$^{3}=1$ mL.</li>
</ul>`
    }
  }
};
