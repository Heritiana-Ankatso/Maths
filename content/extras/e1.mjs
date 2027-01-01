export default {
  'sat/sat-circles': {
    fr: {
      example: `<p><b>Méthode : compléter le carré</b> pour lire le centre et le rayon.</p>
<p>Cercle d’équation $x^2+y^2+6x-8y-11=0$.</p>
<ol>
<li>On regroupe les $x$, les $y$ et on isole la constante, pour préparer deux carrés : $(x^2+6x)+(y^2-8y)=11$.</li>
<li>On ajoute aux <b>deux membres</b> $\\left(\\tfrac{6}{2}\\right)^2=9$ et $\\left(\\tfrac{8}{2}\\right)^2=16$, pour que chaque parenthèse devienne un carré parfait.</li>
</ol>
$$\\begin{aligned}(x^2+6x+9)+(y^2-8y+16)&=11+9+16\\\\(x+3)^2+(y-4)^2&=36\\end{aligned}$$
<ol start="3">
<li>On compare à $(x-h)^2+(y-k)^2=r^2$ : $h=-3$, $k=4$ et $r^2=36$, donc centre $(-3,4)$ et rayon $6$.</li>
</ol>
<p><b>Contrôle :</b> le point $(3,4)$ est à distance $6$ du centre. Dans l’équation de départ : $9+16+18-32-11=0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $(x+3)^2+(y-4)^2=36$ a pour centre $(3,-4)$ » → le signe est opposé à celui écrit dans la parenthèse → ✅ centre $(-3,4)$.</li>
<li>❌ « $r^2=36$ donc $r=18$ » → le second membre est $r^2$, pas $2r$ → ✅ $r=\\sqrt{36}=6$.</li>
<li>❌ Écrire $(x^2+6x+9)+(y^2-8y+16)=11$ → on a ajouté $9+16$ à gauche seulement, l’égalité est fausse → ✅ ajouter aussi $9+16$ à droite : $=36$.</li>
</ul>`,
      recap: `<ul>
<li>Cercle de centre $(h,k)$ et de rayon $r$ : $(x-h)^2+(y-k)^2=r^2$.</li>
<li>Méthode : regrouper, ajouter $\\left(\\tfrac{D}{2}\\right)^2$ et $\\left(\\tfrac{E}{2}\\right)^2$ <b>aux deux membres</b>, puis lire $h$, $k$ et $r^2$.</li>
<li>Un point est à l’intérieur si $(x-h)^2+(y-k)^2<r^2$, sur le cercle si c’est égal, à l’extérieur sinon.</li>
<li>Tangente : substituer la droite dans l’équation, puis discriminant nul.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: complete the square</b> to read off the centre and radius.</p>
<p>A circle has equation $x^2+y^2+6x-8y-11=0$.</p>
<ol>
<li>Group the $x$ terms and the $y$ terms and move the constant across, ready for two squares: $(x^2+6x)+(y^2-8y)=11$.</li>
<li>Add $\\left(\\tfrac{6}{2}\\right)^2=9$ and $\\left(\\tfrac{8}{2}\\right)^2=16$ to <b>both sides</b>, so each bracket becomes a perfect square.</li>
</ol>
$$\\begin{aligned}(x^2+6x+9)+(y^2-8y+16)&=11+9+16\\\\(x+3)^2+(y-4)^2&=36\\end{aligned}$$
<ol start="3">
<li>Compare with $(x-h)^2+(y-k)^2=r^2$: $h=-3$, $k=4$, $r^2=36$, so the centre is $(-3,4)$ and the radius is $6$.</li>
</ol>
<p><b>Check:</b> the point $(3,4)$ is $6$ units from the centre. In the original equation: $9+16+18-32-11=0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$(x+3)^2+(y-4)^2=36$ has centre $(3,-4)$” → the centre has the opposite sign to the one inside the bracket → ✅ centre $(-3,4)$.</li>
<li>❌ “$r^2=36$ so $r=18$” → the right-hand side is $r^2$, not $2r$ → ✅ $r=\\sqrt{36}=6$.</li>
<li>❌ Writing $(x^2+6x+9)+(y^2-8y+16)=11$ → $9+16$ was added on the left only, so the equation is no longer true → ✅ add $9+16$ on the right too: $=36$.</li>
</ul>`,
      recap: `<ul>
<li>A circle with centre $(h,k)$ and radius $r$ has equation $(x-h)^2+(y-k)^2=r^2$.</li>
<li>Method: group terms, add $\\left(\\tfrac{D}{2}\\right)^2$ and $\\left(\\tfrac{E}{2}\\right)^2$ to <b>both sides</b>, then read $h$, $k$ and $r^2$.</li>
<li>A point is inside if $(x-h)^2+(y-k)^2<r^2$, on the circle if equal, outside if greater.</li>
<li>Tangent line: substitute it into the circle equation and set the discriminant to zero.</li>
</ul>`,
    },
  },

  'malagasy/tsy-fitoviana': {
    fr: {
      example: `<p><b>Méthode : isoler $x$</b> en inversant le sens quand on divise par un nombre négatif.</p>
<p>Résoudre $-3x+7\\ge 22$.</p>
<ol>
<li>On retranche $7$ aux deux membres pour isoler le terme en $x$ (cela ne change pas le sens) : $-3x\\ge 15$.</li>
<li>On divise par $-3$. Le nombre est <b>négatif</b>, donc le sens s’inverse (théorème 1 (3)) : $x\\le -5$.</li>
<li>Solutions : tous les réels $x\\le -5$.</li>
</ol>
<p><b>Contrôle :</b> $x=-6$ donne $18+7=25\\ge 22$ ✓ ; $x=-5$ donne $15+7=22\\ge 22$ ✓ ; $x=-4$ donne $12+7=19<22$, il est bien exclu.</p>`,
      mistakes: `<ul>
<li>❌ $-3x\\ge 15\\Rightarrow x\\ge -5$ → on a oublié d’inverser en divisant par $-3$ ($x=0$ donne $7\\ge 22$, faux) → ✅ $x\\le -5$.</li>
<li>❌ $2x-1<7\\Rightarrow 2x<6$ → pour faire disparaître $-1$ on ajoute $1$, on ne le retranche pas → ✅ $2x<8$, donc $x<4$.</li>
<li>❌ « $3<x\\le 5$ : les entiers sont 3, 4 et 5 » → le signe $<$ exclut la borne $3$ → ✅ seulement 4 et 5.</li>
</ul>`,
      recap: `<ul>
<li>Ajouter ou retrancher le même nombre aux deux membres ne change pas le sens.</li>
<li>Multiplier ou diviser par un nombre positif conserve le sens ; par un nombre <b>négatif</b>, il s’inverse.</li>
<li>Si $a>0$ : $ax+b\\le c\\iff x\\le\\tfrac{c-b}{a}$ ; si $a<0$ : $x\\ge\\tfrac{c-b}{a}$.</li>
<li>Contrôler avec un nombre dans la solution et un nombre en dehors.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> ataovy irery ny $x$, ary ovay ny famantarana rehefa zaraina amin’ny isa ratsy.</p>
<p>Vahaolano : $-3x+7\\ge 22$.</p>
<ol>
<li>Esorina $7$ amin’ny lafiny roa mba hijanona irery ny $x$ (tsy miova ny famantarana) : $-3x\\ge 15$.</li>
<li>Zaraina $-3$. Isa <b>ratsy</b> izy io, ka mivadika ny famantarana (teorema 1 (3)) : $x\\le -5$.</li>
<li>Vahaolana : ny $x$ rehetra $\\le -5$.</li>
</ol>
<p><b>Fanamarinana :</b> $x=-6$ dia $18+7=25\\ge 22$ ✓ ; $x=-5$ dia $15+7=22\\ge 22$ ✓ ; $x=-4$ dia $12+7=19<22$, ka tsy vahaolana izy.</p>`,
      mistakes: `<ul>
<li>❌ $-3x\\ge 15\\Rightarrow x\\ge -5$ → hadino ny mamadika ny famantarana rehefa zaraina $-3$ ($x=0$ dia $7\\ge 22$, diso) → ✅ $x\\le -5$.</li>
<li>❌ $2x-1<7\\Rightarrow 2x<6$ → mba hanaisotra ny $-1$ dia ampiana $1$, tsy esorina → ✅ $2x<8$, ka $x<4$.</li>
<li>❌ « $3<x\\le 5$ : ny isa manontolo dia 3, 4 ary 5 » → ny $<$ dia manilika ny $3$ → ✅ 4 sy 5 ihany.</li>
</ul>`,
      recap: `<ul>
<li>Ny fampidirana na fanalana isa iray amin’ny lafiny roa dia tsy manova ny famantarana.</li>
<li>Ny fampitomboana na fizarana amin’ny isa tsara dia mitazona ny famantarana ; amin’ny isa <b>ratsy</b>, mivadika izy.</li>
<li>Raha $a>0$ : $ax+b\\le c\\iff x\\le\\tfrac{c-b}{a}$ ; raha $a<0$ : $x\\ge\\tfrac{c-b}{a}$.</li>
<li>Hamarino amin’ny isa iray anatin’ny vahaolana sy iray ivelany.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: isolate $x$</b>, reversing the sign when dividing by a negative number.</p>
<p>Solve $-3x+7\\ge 22$.</p>
<ol>
<li>Subtract $7$ from both sides to leave the $x$ term alone (the direction does not change): $-3x\\ge 15$.</li>
<li>Divide by $-3$. This number is <b>negative</b>, so the inequality reverses (theorem 1 (3)): $x\\le -5$.</li>
<li>The solutions are all real numbers $x\\le -5$.</li>
</ol>
<p><b>Check:</b> $x=-6$ gives $18+7=25\\ge 22$ ✓; $x=-5$ gives $15+7=22\\ge 22$ ✓; $x=-4$ gives $12+7=19<22$, so it is correctly excluded.</p>`,
      mistakes: `<ul>
<li>❌ $-3x\\ge 15\\Rightarrow x\\ge -5$ → the sign was not reversed when dividing by $-3$ ($x=0$ gives $7\\ge 22$, false) → ✅ $x\\le -5$.</li>
<li>❌ $2x-1<7\\Rightarrow 2x<6$ → to remove $-1$ you add $1$, you do not subtract it → ✅ $2x<8$, so $x<4$.</li>
<li>❌ “$3<x\\le 5$: the integers are 3, 4 and 5” → the strict sign $<$ excludes $3$ → ✅ only 4 and 5.</li>
</ul>`,
      recap: `<ul>
<li>Adding or subtracting the same number on both sides keeps the direction.</li>
<li>Multiplying or dividing by a positive number keeps it; by a <b>negative</b> number it reverses.</li>
<li>If $a>0$: $ax+b\\le c\\iff x\\le\\tfrac{c-b}{a}$; if $a<0$: $x\\ge\\tfrac{c-b}{a}$.</li>
<li>Check with one number inside the solution set and one outside.</li>
</ul>`,
    },
  },

  'francais/second-degre': {
    fr: {
      example: `<p><b>Méthode : discriminant</b> pour résoudre $ax^2+bx+c=0$ et trouver le sommet.</p>
<p>Étudier $f(x)=2x^2-3x-5$.</p>
<ol>
<li>On identifie $a=2$, $b=-3$, $c=-5$ et on calcule $\\Delta$, qui décide du nombre de racines : $\\Delta=(-3)^2-4\\times2\\times(-5)=9+40=49$.</li>
<li>$\\Delta>0$ : deux racines, $\\sqrt{49}=7$ :</li>
</ol>
$$\\begin{aligned}x_1&=\\frac{3-7}{4}=-1\\\\x_2&=\\frac{3+7}{4}=\\frac{5}{2}\\end{aligned}$$
<ol start="3">
<li>Sommet : $x=-\\tfrac{b}{2a}=\\tfrac{3}{4}$ et $y=-\\tfrac{\\Delta}{4a}=-\\tfrac{49}{8}$.</li>
</ol>
<p><b>Contrôle :</b> somme $-1+\\tfrac52=\\tfrac32=-\\tfrac ba$ ✓ ; produit $-\\tfrac52=\\tfrac ca$ ✓ ; et $f(-1)=2+3-5=0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\Delta=9-4\\times2\\times5=-31$, « pas de racine » → $c=-5$, donc $-4ac=+40$ → ✅ $\\Delta=9+40=49$.</li>
<li>❌ $x=\\dfrac{3\\pm7}{2}$ → le dénominateur est $2a=4$, pas $2$ → ✅ $x=\\dfrac{3\\pm7}{4}$, soit $-1$ et $\\tfrac52$.</li>
<li>❌ $x^2-2x-3<0\\Rightarrow x<-1$ ou $x>3$ → avec $a>0$, le trinôme est négatif <b>entre</b> les racines → ✅ $-1<x<3$.</li>
</ul>`,
      recap: `<ul>
<li>$\\Delta=b^2-4ac$ : deux racines si $\\Delta>0$, une double si $\\Delta=0$, aucune si $\\Delta<0$.</li>
<li>Racines : $x=\\dfrac{-b\\pm\\sqrt\\Delta}{2a}$ ; somme $-\\tfrac ba$ et produit $\\tfrac ca$.</li>
<li>Sommet : $\\left(-\\tfrac{b}{2a}\\,;-\\tfrac{\\Delta}{4a}\\right)$.</li>
<li>Signe du trinôme : signe de $a$ à l’extérieur des racines, signe de $-a$ entre elles.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: the discriminant</b> to solve $ax^2+bx+c=0$ and find the vertex.</p>
<p>Study $f(x)=2x^2-3x-5$.</p>
<ol>
<li>Read $a=2$, $b=-3$, $c=-5$ and compute $\\Delta$, which decides how many roots there are: $\\Delta=(-3)^2-4\\times2\\times(-5)=9+40=49$.</li>
<li>$\\Delta>0$: two roots, with $\\sqrt{49}=7$:</li>
</ol>
$$\\begin{aligned}x_1&=\\frac{3-7}{4}=-1\\\\x_2&=\\frac{3+7}{4}=\\frac{5}{2}\\end{aligned}$$
<ol start="3">
<li>Vertex: $x=-\\tfrac{b}{2a}=\\tfrac{3}{4}$ and $y=-\\tfrac{\\Delta}{4a}=-\\tfrac{49}{8}$.</li>
</ol>
<p><b>Check:</b> sum $-1+\\tfrac52=\\tfrac32=-\\tfrac ba$ ✓; product $-\\tfrac52=\\tfrac ca$ ✓; and $f(-1)=2+3-5=0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\Delta=9-4\\times2\\times5=-31$, “no roots” → $c=-5$, so $-4ac=+40$ → ✅ $\\Delta=9+40=49$.</li>
<li>❌ $x=\\dfrac{3\\pm7}{2}$ → the denominator is $2a=4$, not $2$ → ✅ $x=\\dfrac{3\\pm7}{4}$, giving $-1$ and $\\tfrac52$.</li>
<li>❌ $x^2-2x-3<0\\Rightarrow x<-1$ or $x>3$ → with $a>0$ the quadratic is negative <b>between</b> the roots → ✅ $-1<x<3$.</li>
</ul>`,
      recap: `<ul>
<li>$\\Delta=b^2-4ac$: two roots if $\\Delta>0$, one repeated root if $\\Delta=0$, none if $\\Delta<0$.</li>
<li>Roots: $x=\\dfrac{-b\\pm\\sqrt\\Delta}{2a}$; sum $-\\tfrac ba$, product $\\tfrac ca$.</li>
<li>Vertex: $\\left(-\\tfrac{b}{2a}\\,;-\\tfrac{\\Delta}{4a}\\right)$.</li>
<li>Sign: the sign of $a$ outside the roots, the sign of $-a$ between them.</li>
</ul>`,
    },
  },

  'malagasy/zoro-telozoro': {
    fr: {
      example: `<p><b>Méthode : poser une équation</b> à partir de « la somme des angles vaut $180^{\\circ}$ ».</p>
<p>Un triangle a pour angles $x$, $2x$ et $3x+30^{\\circ}$. Trouver chaque angle.</p>
<ol>
<li>Les trois angles d’un triangle ont pour somme $180^{\\circ}$ : c’est ce qui relie les trois expressions.</li>
<li>On écrit l’équation : $x+2x+(3x+30^{\\circ})=180^{\\circ}$.</li>
<li>On regroupe : $6x+30^{\\circ}=180^{\\circ}$, donc $6x=150^{\\circ}$ et $x=25^{\\circ}$.</li>
<li>Angles : $25^{\\circ}$, $2\\times25^{\\circ}=50^{\\circ}$ et $3\\times25^{\\circ}+30^{\\circ}=105^{\\circ}$.</li>
</ol>
<p><b>Contrôle :</b> $25^{\\circ}+50^{\\circ}+105^{\\circ}=180^{\\circ}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $A=60^{\\circ}$, $B=70^{\\circ}$, donc $C=360^{\\circ}-130^{\\circ}=230^{\\circ}$ → $360^{\\circ}$ est la somme pour un quadrilatère, pas pour un triangle → ✅ $C=180^{\\circ}-130^{\\circ}=50^{\\circ}$.</li>
<li>❌ $A=30^{\\circ}$, $B=80^{\\circ}$ : « l’angle extérieur en $C$ est $180^{\\circ}-30^{\\circ}-80^{\\circ}=70^{\\circ}$ » → on a calculé l’angle $C$ lui-même → ✅ angle extérieur $=A+B=110^{\\circ}$.</li>
<li>❌ Triangle isocèle de sommet $50^{\\circ}$ : « les angles de base valent $50^{\\circ}$ » → ils ne valent pas l’angle au sommet → ✅ $\\dfrac{180^{\\circ}-50^{\\circ}}{2}=65^{\\circ}$.</li>
</ul>`,
      recap: `<ul>
<li>La somme des angles d’un triangle vaut $180^{\\circ}$ ; celle d’un quadrilatère convexe, $360^{\\circ}$.</li>
<li>Deux angles connus : le troisième est $180^{\\circ}$ moins leur somme.</li>
<li>Un angle extérieur est égal à la somme des deux angles intérieurs non adjacents.</li>
<li>Angles inconnus : écrire la somme $=180^{\\circ}$ et résoudre.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> manao ny fampitoviana avy amin’ny hoe « $180^{\\circ}$ ny fitambaran’ny zoro ».</p>
<p>Ny zoron’ny telozoro iray dia $x$, $2x$ ary $3x+30^{\\circ}$. Tadiavo ny zoro tsirairay.</p>
<ol>
<li>$180^{\\circ}$ ny fitambaran’ny zoro telo amin’ny telozoro : izany no mampifandray ireo fanehoan-kevitra telo.</li>
<li>Soratana ny fampitoviana : $x+2x+(3x+30^{\\circ})=180^{\\circ}$.</li>
<li>Angonina : $6x+30^{\\circ}=180^{\\circ}$, ka $6x=150^{\\circ}$ ary $x=25^{\\circ}$.</li>
<li>Ny zoro : $25^{\\circ}$, $2\\times25^{\\circ}=50^{\\circ}$ ary $3\\times25^{\\circ}+30^{\\circ}=105^{\\circ}$.</li>
</ol>
<p><b>Fanamarinana :</b> $25^{\\circ}+50^{\\circ}+105^{\\circ}=180^{\\circ}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $A=60^{\\circ}$, $B=70^{\\circ}$, ka $C=360^{\\circ}-130^{\\circ}=230^{\\circ}$ → ny $360^{\\circ}$ dia ho an’ny efatra-zoro, tsy ho an’ny telozoro → ✅ $C=180^{\\circ}-130^{\\circ}=50^{\\circ}$.</li>
<li>❌ $A=30^{\\circ}$, $B=80^{\\circ}$ : « ny zoro ivelany ao $C$ dia $180^{\\circ}-30^{\\circ}-80^{\\circ}=70^{\\circ}$ » → ny zoro $C$ ihany no voaisa → ✅ zoro ivelany $=A+B=110^{\\circ}$.</li>
<li>❌ Telozoro manana lafiny roa mitovy, $50^{\\circ}$ ny zoro eo an-tampony : « $50^{\\circ}$ koa ny zoro ambany » → tsy mitovy amin’ny zoro eo an-tampony izy ireo → ✅ $\\dfrac{180^{\\circ}-50^{\\circ}}{2}=65^{\\circ}$.</li>
</ul>`,
      recap: `<ul>
<li>$180^{\\circ}$ ny fitambaran’ny zoron’ny telozoro ; $360^{\\circ}$ ho an’ny efatra-zoro (convexe).</li>
<li>Rehefa fantatra ny zoro roa : ny fahatelo $=180^{\\circ}-$ ny fitambarany.</li>
<li>Ny zoro ivelany dia mitovy amin’ny fitambaran’ny zoro roa anatiny tsy mifanila aminy.</li>
<li>Raha tsy fantatra ny zoro : soraty ny fitambarana $=180^{\\circ}$ ary vahaolana.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: write an equation</b> from “the angles add up to $180^{\\circ}$”.</p>
<p>A triangle has angles $x$, $2x$ and $3x+30^{\\circ}$. Find each angle.</p>
<ol>
<li>The three angles of a triangle add up to $180^{\\circ}$: this is what links the three expressions.</li>
<li>Write the equation: $x+2x+(3x+30^{\\circ})=180^{\\circ}$.</li>
<li>Collect terms: $6x+30^{\\circ}=180^{\\circ}$, so $6x=150^{\\circ}$ and $x=25^{\\circ}$.</li>
<li>The angles are $25^{\\circ}$, $2\\times25^{\\circ}=50^{\\circ}$ and $3\\times25^{\\circ}+30^{\\circ}=105^{\\circ}$.</li>
</ol>
<p><b>Check:</b> $25^{\\circ}+50^{\\circ}+105^{\\circ}=180^{\\circ}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $A=60^{\\circ}$, $B=70^{\\circ}$, so $C=360^{\\circ}-130^{\\circ}=230^{\\circ}$ → $360^{\\circ}$ is the total for a quadrilateral, not a triangle → ✅ $C=180^{\\circ}-130^{\\circ}=50^{\\circ}$.</li>
<li>❌ $A=30^{\\circ}$, $B=80^{\\circ}$: “the exterior angle at $C$ is $180^{\\circ}-30^{\\circ}-80^{\\circ}=70^{\\circ}$” → that is angle $C$ itself → ✅ exterior angle $=A+B=110^{\\circ}$.</li>
<li>❌ Isosceles triangle with apex $50^{\\circ}$: “the base angles are $50^{\\circ}$ too” → they are not equal to the apex angle → ✅ $\\dfrac{180^{\\circ}-50^{\\circ}}{2}=65^{\\circ}$.</li>
</ul>`,
      recap: `<ul>
<li>The angles of a triangle add up to $180^{\\circ}$; those of a convex quadrilateral, to $360^{\\circ}$.</li>
<li>With two angles known, the third is $180^{\\circ}$ minus their sum.</li>
<li>An exterior angle equals the sum of the two opposite interior angles.</li>
<li>Unknown angles: write the sum $=180^{\\circ}$ and solve.</li>
</ul>`,
    },
  },

  'pearson/pearson-normal': {
    fr: {
      example: `<p><b>Méthode : standardiser</b> pour se ramener à $Z\\sim N(0,1)$.</p>
<p>$X\\sim N(60,5^2)$. Calculer $P(55<X<68)$.</p>
<ol>
<li>On centre et on réduit avec $\\mu=60$ et $\\sigma=5$ (l’écart type, pas la variance), pour utiliser les valeurs de $\\Phi$ : $z=\\dfrac{x-60}{5}$.</li>
<li>Bornes : $\\dfrac{55-60}{5}=-1$ et $\\dfrac{68-60}{5}=1{,}6$.</li>
<li>On écrit la probabilité comme différence de deux valeurs de $\\Phi$ :</li>
</ol>
$$\\begin{aligned}&P(-1<Z<1{,}6)\\\\&=\\Phi(1{,}6)-\\Phi(-1)\\\\&=0{,}9452-0{,}1587\\\\&=0{,}7865\\end{aligned}$$
<p><b>Contrôle :</b> la calculatrice (normal cdf, bornes $55$ et $68$, $\\mu=60$, $\\sigma=5$) donne $0{,}7865$ ✓, valeur comprise entre $0$ et $1$ et raisonnable : les bornes sont à $1\\sigma$ et $1{,}6\\sigma$ de $\\mu$.</p>`,
      mistakes: `<ul>
<li>❌ $z=\\dfrac{68-60}{25}=0{,}32$ pour $N(60,5^2)$ → on a divisé par la variance $\\sigma^2$ → ✅ $z=\\dfrac{8}{5}=1{,}6$.</li>
<li>❌ $P(X>68)=\\Phi(1{,}6)=0{,}9452$ → $\\Phi$ donne $P(Z<z)$, pas $P(Z>z)$ → ✅ $1-0{,}9452=0{,}0548$.</li>
<li>❌ $\\Phi(-1)=-0{,}8413$ → une probabilité n’est jamais négative → ✅ $\\Phi(-1)=1-\\Phi(1)=0{,}1587$.</li>
</ul>`,
      recap: `<ul>
<li>$X\\sim N(\\mu,\\sigma^2)$ : $Z=\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$, avec $\\sigma$ l’écart type.</li>
<li>$P(a<X<b)=\\Phi\\!\\left(\\tfrac{b-\\mu}{\\sigma}\\right)-\\Phi\\!\\left(\\tfrac{a-\\mu}{\\sigma}\\right)$ ; $P(X>b)=1-\\Phi\\!\\left(\\tfrac{b-\\mu}{\\sigma}\\right)$.</li>
<li>Symétrie : $\\Phi(-z)=1-\\Phi(z)$.</li>
<li>À $1\\sigma$, $2\\sigma$, $3\\sigma$ de $\\mu$ : environ $68{,}3\\ \\%$, $95{,}5\\ \\%$, $99{,}7\\ \\%$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: standardise</b> to reduce to $Z\\sim N(0,1)$.</p>
<p>$X\\sim N(60,5^2)$. Find $P(55<X<68)$.</p>
<ol>
<li>Standardise with $\\mu=60$ and $\\sigma=5$ (the standard deviation, not the variance), so that the values of $\\Phi$ can be used: $z=\\dfrac{x-60}{5}$.</li>
<li>Limits: $\\dfrac{55-60}{5}=-1$ and $\\dfrac{68-60}{5}=1.6$.</li>
<li>Write the probability as a difference of two values of $\\Phi$:</li>
</ol>
$$\\begin{aligned}&P(-1<Z<1.6)\\\\&=\\Phi(1.6)-\\Phi(-1)\\\\&=0.9452-0.1587\\\\&=0.7865\\end{aligned}$$
<p><b>Check:</b> the calculator (normal cdf, limits $55$ and $68$, $\\mu=60$, $\\sigma=5$) gives $0.7865$ ✓, and it is sensible: the limits are $1\\sigma$ and $1.6\\sigma$ from $\\mu$.</p>`,
      mistakes: `<ul>
<li>❌ $z=\\dfrac{68-60}{25}=0.32$ for $N(60,5^2)$ → this divides by the variance $\\sigma^2$ → ✅ $z=\\dfrac{8}{5}=1.6$.</li>
<li>❌ $P(X>68)=\\Phi(1.6)=0.9452$ → $\\Phi$ gives $P(Z<z)$, not $P(Z>z)$ → ✅ $1-0.9452=0.0548$.</li>
<li>❌ $\\Phi(-1)=-0.8413$ → a probability is never negative → ✅ $\\Phi(-1)=1-\\Phi(1)=0.1587$.</li>
</ul>`,
      recap: `<ul>
<li>$X\\sim N(\\mu,\\sigma^2)$: $Z=\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$, where $\\sigma$ is the standard deviation.</li>
<li>$P(a<X<b)=\\Phi\\!\\left(\\tfrac{b-\\mu}{\\sigma}\\right)-\\Phi\\!\\left(\\tfrac{a-\\mu}{\\sigma}\\right)$; $P(X>b)=1-\\Phi\\!\\left(\\tfrac{b-\\mu}{\\sigma}\\right)$.</li>
<li>Symmetry: $\\Phi(-z)=1-\\Phi(z)$.</li>
<li>Within $1\\sigma$, $2\\sigma$, $3\\sigma$ of $\\mu$: about $68.3\\%$, $95.5\\%$, $99.7\\%$.</li>
</ul>`,
    },
  },

  'francais/identites-remarquables': {
    fr: {
      example: `<p><b>Méthode : reconnaître une identité remarquable</b> pour factoriser, puis résoudre.</p>
<p>Résoudre $4x^2-20x+25=9$.</p>
<ol>
<li>On regarde le membre de gauche : $4x^2=(2x)^2$ et $25=5^2$ sont des carrés. Le double produit $2\\times2x\\times5=20x$ correspond au terme central : c’est du type $a^2-2ab+b^2$ avec $a=2x$ et $b=5$.</li>
<li>On factorise : $(2x-5)^2=9$. Une équation de la forme « carré $=9$ » se résout facilement.</li>
<li>Donc $2x-5=3$ ou $2x-5=-3$, soit $x=4$ ou $x=1$.</li>
</ol>
<p><b>Contrôle :</b> $x=4$ : $64-80+25=9$ ✓ ; $x=1$ : $4-20+25=9$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x+4)^2=x^2+16$ → on a oublié le double produit → ✅ $(x+4)^2=x^2+8x+16$.</li>
<li>❌ $(2x-3)^2=4x^2-6x+9$ → le double produit est $2\\times2x\\times3=12x$, pas $6x$ → ✅ $4x^2-12x+9$.</li>
<li>❌ $(x-6)^2=x^2-12x-36$ → $(-6)^2=+36$ : un carré n’est jamais négatif → ✅ $x^2-12x+36$.</li>
</ul>`,
      recap: `<ul>
<li>$(a+b)^2=a^2+2ab+b^2$.</li>
<li>$(a-b)^2=a^2-2ab+b^2$.</li>
<li>$(a+b)(a-b)=a^2-b^2$.</li>
<li>Pour factoriser : repérer deux carrés et vérifier que le terme central est $\\pm2ab$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: spot a special product</b> to factorise, then solve.</p>
<p>Solve $4x^2-20x+25=9$.</p>
<ol>
<li>Look at the left side: $4x^2=(2x)^2$ and $25=5^2$ are squares. The cross term $2\\times2x\\times5=20x$ matches the middle term, so it has the form $a^2-2ab+b^2$ with $a=2x$, $b=5$.</li>
<li>Factorise: $(2x-5)^2=9$. An equation of the form “square $=9$” is easy to solve.</li>
<li>So $2x-5=3$ or $2x-5=-3$, giving $x=4$ or $x=1$.</li>
</ol>
<p><b>Check:</b> $x=4$: $64-80+25=9$ ✓; $x=1$: $4-20+25=9$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x+4)^2=x^2+16$ → the middle term was forgotten → ✅ $(x+4)^2=x^2+8x+16$.</li>
<li>❌ $(2x-3)^2=4x^2-6x+9$ → the middle term is $2\\times2x\\times3=12x$, not $6x$ → ✅ $4x^2-12x+9$.</li>
<li>❌ $(x-6)^2=x^2-12x-36$ → $(-6)^2=+36$: a square is never negative → ✅ $x^2-12x+36$.</li>
</ul>`,
      recap: `<ul>
<li>$(a+b)^2=a^2+2ab+b^2$.</li>
<li>$(a-b)^2=a^2-2ab+b^2$.</li>
<li>$(a+b)(a-b)=a^2-b^2$.</li>
<li>To factorise: find two squares and check that the middle term is $\\pm2ab$.</li>
</ul>`,
    },
  },

  'francais/convexite-inflexion': {
    fr: {
      example: `<p><b>Méthode : étudier le signe de $f''$</b> pour la convexité et l’inflexion.</p>
<p>Étudier $f(x)=2x^3-3x^2$.</p>
<ol>
<li>On dérive deux fois, car la convexité dépend de $f''$ : $f'(x)=6x^2-6x$, puis $f''(x)=12x-6=6(2x-1)$.</li>
<li>On étudie le signe : $f''<0$ pour $x<\\tfrac12$, $f''>0$ pour $x>\\tfrac12$.</li>
<li>Donc $f$ est concave sur $\\left]-\\infty\\,;\\tfrac12\\right[$ et convexe sur $\\left]\\tfrac12\\,;+\\infty\\right[$.</li>
<li>$f''$ s’annule <b>en changeant de signe</b> en $\\tfrac12$ : point d’inflexion, d’ordonnée $f\\!\\left(\\tfrac12\\right)=\\tfrac28-\\tfrac34=-\\tfrac12$.</li>
</ol>
<p><b>Contrôle :</b> le point d’inflexion est $\\left(\\tfrac12\\,;-\\tfrac12\\right)$ ; $f''(0)=-6<0$ et $f''(1)=6>0$ confirment le changement de signe.</p>`,
      mistakes: `<ul>
<li>❌ « $f'(x)>0$ donc $f$ est convexe » → $f'>0$ dit seulement que $f$ croît ($\\sqrt x$ croît mais est concave) → ✅ regarder le signe de $f''$.</li>
<li>❌ « $f''(0)=0$ pour $f(x)=x^6$, donc inflexion en $0$ » → $f''=30x^4\\ge0$ ne change pas de signe → ✅ pas d’inflexion.</li>
<li>❌ « $f''(x)<0$ donc $f$ est convexe » (pour $\\ln$, $f''=-\\tfrac1{x^2}$) → $f''<0$ signifie concave → ✅ $\\ln$ est concave sur $]0\\,;+\\infty[$.</li>
</ul>`,
      recap: `<ul>
<li>$f''\\ge0$ sur $I$ : $f$ est convexe, sa courbe est au-dessus de ses tangentes.</li>
<li>$f''\\le0$ sur $I$ : $f$ est concave, sa courbe est sous ses tangentes.</li>
<li>Point d’inflexion : $f''$ s’annule <b>et change de signe</b> ; la tangente traverse la courbe.</li>
<li>$f''(c)=0$ seul ne suffit pas.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: study the sign of $f''$</b> for convexity and inflection.</p>
<p>Study $f(x)=2x^3-3x^2$.</p>
<ol>
<li>Differentiate twice, because convexity depends on $f''$: $f'(x)=6x^2-6x$, then $f''(x)=12x-6=6(2x-1)$.</li>
<li>Study the sign: $f''<0$ for $x<\\tfrac12$, $f''>0$ for $x>\\tfrac12$.</li>
<li>So $f$ is concave on $\\left]-\\infty\\,;\\tfrac12\\right[$ and convex on $\\left]\\tfrac12\\,;+\\infty\\right[$.</li>
<li>$f''$ is zero <b>and changes sign</b> at $\\tfrac12$: an inflection point, with $y=f\\!\\left(\\tfrac12\\right)=\\tfrac28-\\tfrac34=-\\tfrac12$.</li>
</ol>
<p><b>Check:</b> the inflection point is $\\left(\\tfrac12\\,;-\\tfrac12\\right)$; $f''(0)=-6<0$ and $f''(1)=6>0$ confirm the sign change.</p>`,
      mistakes: `<ul>
<li>❌ “$f'(x)>0$ so $f$ is convex” → $f'>0$ only says $f$ is increasing ($\\sqrt x$ increases but is concave) → ✅ look at the sign of $f''$.</li>
<li>❌ “$f''(0)=0$ for $f(x)=x^6$, so there is an inflection at $0$” → $f''=30x^4\\ge0$ does not change sign → ✅ no inflection.</li>
<li>❌ “$f''(x)<0$ so $f$ is convex” (for $\\ln$, $f''=-\\tfrac1{x^2}$) → $f''<0$ means concave → ✅ $\\ln$ is concave on $]0\\,;+\\infty[$.</li>
</ul>`,
      recap: `<ul>
<li>$f''\\ge0$ on $I$: $f$ is convex, its curve lies above its tangents.</li>
<li>$f''\\le0$ on $I$: $f$ is concave, its curve lies below its tangents.</li>
<li>Inflection point: $f''$ is zero <b>and changes sign</b>; the tangent crosses the curve.</li>
<li>$f''(c)=0$ alone is not enough.</li>
</ul>`,
    },
  },

  'pearson/pearson-coordinate-geometry': {
    fr: {
      example: `<p><b>Méthode : milieu, pente, puis pente perpendiculaire</b> pour la médiatrice.</p>
<p>A($-3$ ; 2) et B(5 ; 6). Trouver l’équation de la médiatrice de [AB].</p>
<ol>
<li>La médiatrice passe par le milieu de [AB] : $M\\left(\\tfrac{-3+5}{2}\\,;\\tfrac{2+6}{2}\\right)=(1\\,;4)$.</li>
<li>Pente de (AB) : $m=\\dfrac{6-2}{5-(-3)}=\\dfrac{4}{8}=\\dfrac12$.</li>
<li>La médiatrice est perpendiculaire à (AB), donc $m_1m_2=-1$ : sa pente est $-2$.</li>
<li>Équation : $y-4=-2(x-1)$, soit $y=-2x+6$, ou $2x+y=6$.</li>
</ol>
<p><b>Contrôle :</b> le point $(0\\,;6)$ est sur la droite et $PA^2=9+16=25=PB^2=25+0$ ✓ ; $AB=\\sqrt{64+16}=4\\sqrt5$.</p>`,
      mistakes: `<ul>
<li>❌ Pente perpendiculaire de $\\tfrac12$ égale à $-\\tfrac12$ → on a seulement changé le signe → ✅ on inverse <b>et</b> on change le signe : $-2$.</li>
<li>❌ Pente $=\\dfrac{x_2-x_1}{y_2-y_1}=\\dfrac{8}{4}=2$ → numérateur et dénominateur sont inversés → ✅ $\\dfrac{y_2-y_1}{x_2-x_1}=\\dfrac12$.</li>
<li>❌ $y-4=-2(x+1)$ avec le milieu $(1\\,;4)$ → dans $y-y_1=m(x-x_1)$ on retranche l’abscisse $1$ → ✅ $y-4=-2(x-1)$.</li>
</ul>`,
      recap: `<ul>
<li>Pente $m=\\dfrac{y_2-y_1}{x_2-x_1}$ ; milieu : moyennes des coordonnées.</li>
<li>Longueur $AB=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.</li>
<li>Droite par $(x_1\\,;y_1)$ de pente $m$ : $y-y_1=m(x-x_1)$.</li>
<li>Parallèles : même pente ; perpendiculaires : $m_1m_2=-1$.</li>
<li>Médiatrice : milieu + pente perpendiculaire.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: midpoint, gradient, then perpendicular gradient</b> for the perpendicular bisector.</p>
<p>A($-3$, 2) and B(5, 6). Find the equation of the perpendicular bisector of [AB].</p>
<ol>
<li>The bisector passes through the midpoint of [AB]: $M\\left(\\tfrac{-3+5}{2},\\tfrac{2+6}{2}\\right)=(1,4)$.</li>
<li>Gradient of AB: $m=\\dfrac{6-2}{5-(-3)}=\\dfrac{4}{8}=\\dfrac12$.</li>
<li>The bisector is perpendicular to AB, so $m_1m_2=-1$: its gradient is $-2$.</li>
<li>Equation: $y-4=-2(x-1)$, so $y=-2x+6$, or $2x+y=6$.</li>
</ol>
<p><b>Check:</b> the point $(0,6)$ lies on the line and $PA^2=9+16=25=PB^2=25+0$ ✓; also $AB=\\sqrt{64+16}=4\\sqrt5$.</p>`,
      mistakes: `<ul>
<li>❌ Perpendicular gradient of $\\tfrac12$ is $-\\tfrac12$ → only the sign was changed → ✅ flip <b>and</b> change the sign: $-2$.</li>
<li>❌ Gradient $=\\dfrac{x_2-x_1}{y_2-y_1}=\\dfrac{8}{4}=2$ → numerator and denominator are swapped → ✅ $\\dfrac{y_2-y_1}{x_2-x_1}=\\dfrac12$.</li>
<li>❌ $y-4=-2(x+1)$ with midpoint $(1,4)$ → in $y-y_1=m(x-x_1)$ you subtract the $x$-coordinate $1$ → ✅ $y-4=-2(x-1)$.</li>
</ul>`,
      recap: `<ul>
<li>Gradient $m=\\dfrac{y_2-y_1}{x_2-x_1}$; midpoint: the averages of the coordinates.</li>
<li>Length $AB=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.</li>
<li>Line through $(x_1,y_1)$ with gradient $m$: $y-y_1=m(x-x_1)$.</li>
<li>Parallel lines: equal gradients; perpendicular lines: $m_1m_2=-1$.</li>
<li>Perpendicular bisector: midpoint + perpendicular gradient.</li>
</ul>`,
    },
  },
};
