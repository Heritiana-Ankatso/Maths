/* French blocks for the IB and Pearson lessons (merged by content/lessons.mjs). */
export default {
'ib-quadratics': {
  title: 'Fonctions du second degré : trois formes, une seule courbe', level: 'Fonctions',
  observe: `<p>Faites varier $a$, $b$ et $c$. Observez le sommet (vert) et les points d’intersection avec l’axe des $x$ (orange). Le discriminant est affiché sous le graphique.</p><p>Fixez $a=1$, $b=-4$, puis faites varier $c$ de $-6$ à 6. Notez (Write down) les valeurs de $c$ pour lesquelles le graphique a 2, 1 et 0 point d’intersection avec l’axe des $x$.</p>`,
  conjecture: `<ul><li>Quel effet le signe de $a$ a-t-il sur la courbe ?</li><li>Comment le nombre de points d’intersection avec l’axe des $x$ dépend-il du discriminant ?</li><li>Où se situe l’axe de symétrie par rapport aux deux racines ? Comparez le milieu des racines avec l’abscisse du sommet.</li></ul>`,
  formalise: `<div class="thm"><p><b>Trois formes.</b> Soit $a\\ne 0$. Forme développée : $f(x)=ax^{2}+bx+c$. Forme factorisée (seulement lorsque $\\Delta\\ge 0$, voir ci-dessous) : $a(x-p)(x-q)$, de racines $p$, $q$. Forme canonique : $a(x-h)^{2}+k$, de sommet $(h,k)$. Ici $h=-\\dfrac{b}{2a}$ et $k=c-\\dfrac{b^{2}}{4a}$.</p><p><b>Discriminant.</b> Posons $\\Delta=b^{2}-4ac$. L’équation $ax^{2}+bx+c=0$ a deux racines réelles si $\\Delta>0$, une racine double si $\\Delta=0$, aucune si $\\Delta<0$.</p></div>
<p><b>Preuve.</b> On met sous forme canonique $(a\\ne 0)$ :</p>
$$ax^{2}+bx+c=a(x+\\frac{b}{2a})^{2}+c-\\dfrac{b^{2}}{4a}\\,.$$
<p>C’est la forme canonique avec $h=-\\dfrac{b}{2a}$, $k=-\\dfrac{\\Delta}{4a}$. En l’égalant à 0, on obtient $(x-h)^{2}=\\dfrac{\\Delta}{4a^{2}}$. Un carré n’est jamais négatif : il n’y a donc pas de solution réelle si $\\Delta<0$ ; une seule solution si $\\Delta=0$ ; et deux, $x=h\\pm\\dfrac{\\sqrt{\\Delta}}{2a}$, si $\\Delta>0$. ∎</p>
<p><b>Montrer que (Show that)</b> l’axe de symétrie se trouve à égale distance des deux racines. <em>Réponse.</em> Les racines sont $\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$ ; leur moyenne est $-\\dfrac{b}{2a}=h$.</p>
<p><b>Somme et produit des racines.</b> Si les racines sont $\\alpha$ et $\\beta$, alors</p>$$ax^{2}+bx+c=a(x-\\alpha)(x-\\beta)\\,,$$<p>et l’identification des coefficients donne $\\alpha+\\beta=-\\dfrac{b}{a}$ et $\\alpha\\beta=\\dfrac{c}{a}$.</p>
<p><b>Termes d’instruction (command terms).</b> « Trouver (Find) » demande une réponse avec les calculs utiles ; « Écrire (Write down) » demande peu ou pas de calculs ; « Montrer que (Show that) » demande d’aboutir à un résultat donné en détaillant chaque étape ; « En déduire (Hence) » impose d’utiliser le résultat précédent.</p>`,
  practice: [
  { q: `<p><b>1.</b> Soit $f(x)=2x^{2}-12x+10$.<br>(a) Écrire (Write) $f(x)$ sous la forme $a(x-h)^{2}+k$.<br>(b) Écrire les coordonnées du sommet et l’équation de l’axe de symétrie.<br>(c) En déduire (Hence) les points d’intersection avec l’axe des $x$.</p>`,
    a: `<p>(a)</p>$$\\begin{aligned}
2x^{2}-12x+10 &=2(x^{2}-6x)+10 \\\\
&=2((x-3)^{2}-9)+10 \\\\
&= \\boldsymbol{2(x-3)^{2}-8}
\\,.
\\end{aligned}$$<p>(b) Sommet $(3,-8)$ ; axe $x=3$.</p><p>(c) $2(x-3)^{2}=8$, donc $(x-3)^{2}=4$, $x-3=\\pm 2$, d’où <b>$x=1$ et $x=5$</b>. Vérification :</p>$$2(x-1)(x-5)=2x^{2}-12x+10$$<p>✓.</p>` },
  { q: `<p><b>2.</b> Trouver (Find) l’ensemble des valeurs de $k$ pour lesquelles $2x^{2}+kx+2=0$ a deux racines réelles distinctes.</p>`,
    a: `<p>$\\Delta=k^{2}-4\\cdot 2\\cdot 2=k^{2}-16$. Deux racines distinctes exigent $\\Delta>0$ : $k^{2}>16$, donc <b>$k<-4$ ou $k>4$</b>.</p>` },
  { q: `<p><b>3.</b> Les racines de $x^{2}-5x+3=0$ sont $\\alpha$ et $\\beta$.<br>(a) Écrire $\\alpha+\\beta$ et $\\alpha\\beta$.<br>(b) Trouver $\\alpha^{2}+\\beta^{2}$.<br>(c) En déduire une équation du second degré à coefficients entiers dont les racines sont $\\alpha^{2}$ et $\\beta^{2}$.</p>`,
    a: `<p>(a) $\\alpha+\\beta=5$, $\\alpha\\beta=3$.</p><p>(b)</p>$$\\begin{aligned}
\\alpha^{2}+\\beta^{2} &=(\\alpha+\\beta)^{2}-2\\alpha\\beta \\\\
&=25-6 \\\\
&=\\boldsymbol{19}
\\,.
\\end{aligned}$$<p>(c) Les nouvelles racines ont pour somme 19 et pour produit $\\alpha^{2}\\beta^{2}=(\\alpha\\beta)^{2}=9$. Une équation est $x^{2}-$ (somme)$x+$ produit $=0$, donc <b>$x^{2}-19x+9=0$</b>.</p>` },
  { q: `<p><b>4.</b> Soit $f(x)=-x^{2}+4x+5$.<br>(a) Trouver les coordonnées du sommet.<br>(b) En déduire l’ensemble image de $f$ (range).<br>(c) En déduire les valeurs de $k$ pour lesquelles $f(x)=k$ a deux solutions réelles distinctes.</p>`,
    a: `<p>(a)</p>$$\\begin{aligned}
-x^{2}+4x+5 &=-(x^{2}-4x)+5 \\\\
&=-((x-2)^{2}-4)+5 \\\\
&=-(x-2)^{2}+9
\\end{aligned}\\,.$$<p>Sommet <b>(2, 9)</b>.</p><p>(b) La parabole est tournée vers le bas, donc la valeur maximale est 9 : ensemble image <b>$f(x)\\le 9$</b>.</p><p>(c) Une droite horizontale $y=k$ coupe la courbe en deux points exactement lorsqu’elle est située sous le sommet : <b>$k<9$</b>. (Vérification avec le discriminant de $-x^{2}+4x+5-k=0$ :</p>$$\\begin{aligned}
\\Delta=16+4(5-k)=36-4k>0 &\\Leftrightarrow k<9
\\end{aligned}$$<p>✓.)</p>` }
  ]
},
'ib-transformations': {
  title: 'Transformations de graphiques', level: 'Fonctions',
  observe: `<p>La courbe en pointillés est le graphique de référence $y=f(x)$ ; la courbe en trait plein est $y=a\\,f(b(x-h))+k$. Commencez avec $a=b=1$, $h=k=0$, puis modifiez <b>un seul curseur à la fois</b>. Le point orange suit l’image du point $(0,f(0))$.</p><p>Essayez chacune des quatre fonctions. Puis choisissez $f(x)=x^{2}$, fixez $b=2$ et $h=2$ ensemble, et lisez où se trouve le sommet (le point orange).</p>`,
  conjecture: `<ul><li>Quels curseurs déplacent la courbe latéralement, et dans quel sens pour une valeur positive ?</li><li>Quel curseur étire verticalement, et que se passe-t-il quand il est négatif ?</li><li>Si $b=2$, la courbe devient-elle plus large ou plus étroite ? Dans quel rapport ?</li><li>Quand $b$ et $h$ sont tous deux non nuls, la translation vaut-elle $h$ ou $\\dfrac{h}{b}$ ? Regardez le point orange.</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Soit $g(x)=a\\,f(b(x-h))+k$ avec $a$, $b\\ne 0$. Alors $(p,q)$ appartient à $y=f(x)$ si et seulement si $(h+\\frac{p}{b},aq+k)$ appartient à $y=g(x)$. Par conséquent, le graphique de $g$ s’obtient à partir de celui de $f$ par : un étirement horizontal de rapport $\\dfrac{1}{\\lvert b\\rvert }$ (et une réflexion par rapport à l’axe des $y$ si $b<0$), un étirement vertical de rapport $\\lvert a\\rvert $ (et une réflexion par rapport à l’axe des $x$ si $a<0$), puis une translation de vecteur $(h,k)$.</p></div>
<p><b>Preuve.</b> Supposons $q=f(p)$. Alors</p>$$\\begin{aligned}
g(h+\\frac{p}{b}) &=a\\,f(b\\cdot\\frac{p}{b})+k \\\\
&=a\\,f(p)+k \\\\
&=aq+k
\\end{aligned}\\,.$$<p>Réciproquement, tout point du graphique de $g$ est de la forme $(x,g(x))$ ; posons $p=b(x-h)$, donc $x=h+\\dfrac{p}{b}$ et $g(x)=a\\,f(p)+k$, qui est l’image de $(p,f(p))$. Ainsi l’application $(p,q)\\mapsto(h+\\frac{p}{b},aq+k)$ envoie le graphique de $f$ sur celui de $g$. Son effet sur la première coordonnée est « diviser par $b$, puis ajouter $h$ », et sur la seconde « multiplier par $a$, puis ajouter $k$ ». ∎</p>
<p><b>Remarque (pourquoi la translation vaut $h$ et non $\\dfrac{h}{b}$).</b> Dans $f(b(x-h))$, la translation a lieu <em>après</em> l’étirement. Si l’on écrit plutôt $f(bx-m)$, alors $h=\\dfrac{m}{b}$. Factorisez toujours $b$ d’abord.</p>`,
  practice: [
  { q: `<p><b>1.</b> Le point $A(2,-3)$ appartient au graphique de $y=f(x)$. Trouver (Find) les coordonnées de l’image de A sur le graphique de<br>(a) $y=f(x+1)-4$ ; (b) $y=2f(x)$ ; (c) $y=f(\\tfrac12x)$ ; (d) $y=-f(x)$.</p>`,
    a: `<p>(a) $f(x+1)$ correspond à une translation de vecteur $(-1,0)$ et $-4$ translate de 4 vers le bas : $(2-1,-3-4)=\\boldsymbol{(1,-7)}$.</p><p>(b) Étirement vertical de rapport 2 : <b>$(2,-6)$</b>.</p><p>(c) Étirement horizontal de rapport 2 : <b>$(4,-3)$</b>. Vérification : $f(\\tfrac12\\cdot 4)=f(2)=-3$ ✓.</p><p>(d) Réflexion par rapport à l’axe des $x$ : <b>(2, 3)</b>.</p>` },
  { q: `<p><b>2.</b> Le graphique de $y=x^{2}$ est transformé en celui de $y=-2x^{2}+8x-5$.<br>(a) Montrer que (Show that)</p>$$-2x^{2}+8x-5=-2(x-2)^{2}+3\\,.$$<p>(b) En déduire (Hence) une suite de transformations qui envoie $y=x^{2}$ sur ce graphique (Describe).</p>`,
    a: `<p>(a)</p>$$\\begin{aligned}
-2x^{2}+8x-5 &=-2(x^{2}-4x)-5 \\\\
&=-2((x-2)^{2}-4)-5 \\\\
&=-2(x-2)^{2}+8-5 \\\\
&=-2(x-2)^{2}+3
\\end{aligned}$$<p>∎.</p><p>(b) $y=x^{2}\\to y=(x-2)^{2}$ : translation de vecteur (2, 0). $\\to y=2(x-2)^{2}$ : étirement vertical de rapport 2. $\\to y=-2(x-2)^{2}$ : réflexion par rapport à l’axe des $x$. $\\to y=-2(x-2)^{2}+3$ : translation de vecteur (0, 3). Le sommet passe de (0, 0) à <b>(2, 3)</b>.</p>` },
  { q: `<p><b>3.</b> Soit $f(x)=x^{3}$ et $g(x)=(2x-6)^{3}$.<br>(a) Écrire $g(x)$ sous la forme $f(b(x-h))$.<br>(b) Décrire (Describe) les transformations qui envoient le graphique de $f$ sur celui de $g$.<br>(c) Trouver l’image du point $(-1,-1)$ et vérifier qu’elle appartient à $y=g(x)$.</p>`,
    a: `<p>(a) $2x-6=2(x-3)$, donc $g(x)=f(2(x-3))$ : $b=2$, $h=3$.</p><p>(b) Un étirement horizontal de rapport ½ (vers l’axe des $y$), puis une translation de vecteur (3, 0).</p><p>(c)</p>$$\\begin{aligned}
(p,q)\\mapsto(h+\\frac{p}{b},q) &=(3-\\tfrac12,-1) \\\\
&=\\boldsymbol{(2{,}5;-1)}
\\,.
\\end{aligned}$$<p>Vérification :</p>$$\\begin{aligned}
g(2{,}5) &=(5-6)^{3} \\\\
&=(-1)^{3} \\\\
&=-1
\\end{aligned}$$<p>✓.</p>` },
  { q: `<p><b>4.</b> Soit $g(x)=3-2\\lvert x+1\\rvert $.<br>(a) Décrire les transformations à partir de $y=\\lvert x\\rvert $.<br>(b) Écrire les coordonnées du sommet.<br>(c) Trouver l’ordonnée à l’origine et les abscisses des points d’intersection avec l’axe des $x$.</p>`,
    a: `<p>(a) $\\lvert x\\rvert \\to\\lvert x+1\\rvert $ : translation $(-1,0)$ ; $\\to 2\\lvert x+1\\rvert $ : étirement vertical de rapport 2 ; $\\to-2\\lvert x+1\\rvert $ : réflexion par rapport à l’axe des $x$ ; $\\to 3-2\\lvert x+1\\rvert $ : translation (0, 3).</p><p>(b) Le sommet de $\\lvert x\\rvert $ en (0, 0) devient <b>$(-1,3)$</b>, un maximum.</p><p>(c) Ordonnée à l’origine : $g(0)=3-2=\\boldsymbol{1}$. Intersections avec l’axe des $x$ : $2\\lvert x+1\\rvert =3$, donc $x+1=\\pm 1{,}5$, d’où <b>$x=0{,}5$ et $x=-2{,}5$</b>.</p>` }
  ]
},
'ib-exponential': {
  title: 'Fonctions exponentielles et logarithmes', level: 'Fonctions',
  observe: `<p>La courbe est $y=a\\times b^{x}$. Les points verts marquent $x=0$, 1, 2, 3, 4, 5. Fixez $a=1$ et $b=2$, puis lisez la hauteur des points. Fixez ensuite $b=1{,}5$, puis $b=0{,}5$.</p><p>Lisez le texte sous le graphique : il donne le temps de doublement (ou de division par deux) pour les valeurs de $b$ que vous choisissez.</p>`,
  conjecture: `<ul><li>Par quel nombre multiplie-t-on la hauteur d’un point pour obtenir le suivant ? Quel lien a ce nombre avec $b$ ?</li><li>Que fait $a$ à la courbe ? Où chaque courbe coupe-t-elle l’axe des $y$ ?</li><li>La courbe touche-t-elle ou coupe-t-elle jamais l’axe des $x$ ?</li><li>Pour $b=2$, combien de temps faut-il pour doubler ? Pour $b=4$ ? Devinez le temps de doublement sous forme de formule en $b$.</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème 1.</b> Pour $f(x)=ab^{x}$ $(a>0,b>0,b\\ne 1)$ : $f(0)=a$ ; $f(x+1)=bf(x)$ pour tout $x$ ; $f(x)>0$ pour tout $x$ ; et pour $b>1$ la valeur double au bout de $T=\\dfrac{\\ln 2}{\\ln b}$, quel que soit le point de départ $x$.</p><p><b>Théorème 2 (propriétés des logarithmes).</b> Pour $b>0$, $b\\ne 1$, et $m$, $n>0$ : $\\log_{b}(mn)=\\log_{b}m+\\log_{b}n$ ; $\\log_{b}(m^{k})=k\\log_{b}m$ ; $\\log_{b}m=\\dfrac{\\ln m}{\\ln b}$.</p></div>
<p><b>Preuve du théorème 1.</b> $f(0)=ab^{0}=a$. $f(x+1)=ab^{x+1}=b\\cdot ab^{x}$. Une puissance d’un nombre positif est positive. Pour le doublement :</p>$$\\begin{aligned}
f(x+T)=2f(x) &\\Leftrightarrow b^{T}=2 \\\\
&\\Leftrightarrow T\\ln b=\\ln 2 \\\\
&\\Leftrightarrow T=\\dfrac{\\ln 2}{\\ln b}
\\,,
\\end{aligned}$$<p>indépendant de $x$. ∎</p>
<p><b>Preuve du théorème 2.</b> Posons $p=\\log_{b}m$ et $q=\\log_{b}n$, donc $m=b^{p}$ et $n=b^{q}$. Alors $mn=b^{p}b^{q}=b^{p+q}$, ce qui signifie $\\log_{b}(mn)=p+q$. De plus $m^{k}=(b^{p})^{k}=b^{kp}$, donc $\\log_{b}(m^{k})=kp$. Pour le changement de base, on prend le ln de $m=b^{p}$ : $\\ln m=p\\ln b$. ∎</p>
<p><b>Modèles exponentiels.</b> Comme $b^{x}=e^{x\\ln b}$, tout modèle $ab^{x}$ peut s’écrire $ae^{kx}$ avec $k=\\ln b$. Croissance si $k>0$, décroissance si $k<0$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Une population de bactéries est modélisée par $P=200\\times 1{,}5^{t}$, où $t$ est en heures.<br>(a) Écrire la population initiale.<br>(b) Trouver la population après 3 heures.<br>(c) Trouver le temps nécessaire pour que la population atteigne 1000. Donner la réponse avec 3 chiffres significatifs.</p>`,
    a: `<p>(a) $P(0)=\\boldsymbol{200}$.</p><p>(b)</p>$$\\begin{aligned}
P(3) &=200\\times 1{,}5^{3} \\\\
&=200\\times 3{,}375 \\\\
&=\\boldsymbol{675}
\\,.
\\end{aligned}$$<p>(c)</p>$$\\begin{aligned}
200\\times 1{,}5^{t}=1000 &\\Rightarrow 1{,}5^{t}=5 \\\\
&\\Rightarrow t=\\dfrac{\\ln 5}{\\ln 1{,}5}=\\dfrac{1{,}6094}{0{,}40547}=3{,}9694\\ldots\\approx \\boldsymbol{3{,}97}\\ \\text{heures}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>2.</b> Résoudre (Solve) $\\log_{2}(x+3)+\\log_{2}(x-3)=4$.</p>`,
    a: `<p>Avec la propriété du produit, $\\log_{2}((x+3)(x-3))=4$, donc $x^{2}-9=2^{4}=16$ et $x^{2}=25$, $x=\\pm 5$. Les logarithmes exigent $x-3>0$, donc $x=-5$ est rejeté. <b>$x=5$</b>. Vérification : $\\log_{2}8+\\log_{2}2=3+1=4$ ✓.</p>` },
  { q: `<p><b>3.</b> On donne $\\log_{a}5=p$ et $\\log_{a}3=q$. Exprimer en fonction de $p$ et $q$ :<br>(a) $\\log_{a}15$ ; (b) $\\log_{a}(\\frac{25}{3})$ ; (c) $\\log_{a}\\sqrt{45}$.</p>`,
    a: `<p>(a) $\\log_{a}(5\\times 3)=\\boldsymbol{p+q}$.</p><p>(b) $\\log_{a}25-\\log_{a}3=2p-q$, donc <b>$2p-q$</b>.</p><p>(c) $45=3^{2}\\times 5$, donc</p>$$\\begin{aligned}
\\log_{a}\\sqrt{45} &=\\tfrac12(2q+p) \\\\
&=\\boldsymbol{q+\\tfrac12p}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>4.</b> La masse d’un échantillon radioactif est $m=80e^{-0{,}05t}$ grammes, $t$ en années.<br>(a) Trouver la demi-vie.<br>(b) En déduire, ou par une autre méthode, à quel moment il reste 10 g.</p>`,
    a: `<p>(a)</p>$$\\begin{aligned}
e^{-0{,}05T}=\\tfrac12 &\\Rightarrow-0{,}05T=-\\ln 2 \\\\
&\\Rightarrow T=\\dfrac{\\ln 2}{0{,}05}=13{,}86\\ldots\\approx \\boldsymbol{13{,}9}\\ \\text{ans}
\\,.
\\end{aligned}$$<p>(b) $10=80\\times(\\tfrac12)^{3}$, donc il faut trois demi-vies : $3\\times 13{,}863=41{,}59\\ldots\\approx$ <b>41,6 ans</b>. (Directement : $e^{-0{,}05t}=\\dfrac{1}{8}\\Rightarrow t=\\dfrac{\\ln 8}{0{,}05}$ ✓.)</p>` }
  ]
},
'ib-trig-graphs': {
  title: 'Fonctions trigonométriques comme modèles', level: 'Géométrie et trigonométrie',
  observe: `<p>La courbe est $y=a\\sin(b(x-c))+d$, avec $x$ en degrés. La droite verte en pointillés est l’axe médian (midline). Commencez avec $a=2$, $b=1$, $c=0$, $d=0$, puis modifiez un curseur à la fois. Passez à cos et comparez avec sin.</p>`,
  conjecture: `<ul><li>Quel curseur change la hauteur des ondes, et lequel la longueur d’une onde ?</li><li>Si $b=2$, quelle est la longueur d’une période ? Et si $b=3$ ?</li><li>Quelle translation du graphique du cosinus donne celui du sinus ?</li><li>Comment lire le maximum et le minimum à partir de $a$ et $d$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Soit $g(x)=a\\sin(b(x-c))+d$ avec $a\\ne 0$, $b>0$. Alors son ensemble image est $[d-\\lvert a\\rvert ,d+\\lvert a\\rvert ]$ (amplitude $\\lvert a\\rvert $, axe médian $y=d$), et sa plus petite période strictement positive est $\\dfrac{2\\pi}{b}$ ($\\dfrac{360^\\circ}{b}$ si $x$ est en degrés). Il en va de même pour cos, et $\\cos x=\\sin(x+90^\\circ)$.</p></div>
<p><b>Preuve.</b> Comme $-1\\le\\sin\\theta\\le 1$ et que toute valeur de $[-1,1]$ est atteinte, $a\\sin\\theta$ prend exactement les valeurs comprises entre $-\\lvert a\\rvert $ et $\\lvert a\\rvert $ ; l’ajout de $d$ donne l’ensemble image. Pour la période, $g(x+p)=g(x)$ pour tout $x\\Leftrightarrow\\sin(\\theta+bp)=\\sin\\theta$ pour tout $\\theta$ (on pose $\\theta=b(x-c)$). Le sinus a pour plus petite période strictement positive $2\\pi$, donc $bp$ doit être un multiple entier strictement positif de $2\\pi$, et le plus petit est $p=\\dfrac{2\\pi}{b}$. Pour la dernière affirmation, sur le cercle unité une rotation de $90^\\circ$ envoie $(\\cos x,\\sin x)$ sur $(-\\sin x,\\cos x)$, donc $\\sin(x+90^\\circ)=\\cos x$. ∎</p>
<p><b>Identité très utilisée.</b> $\\sin^{2}\\theta+\\cos^{2}\\theta=1$ (Pythagore sur le cercle unité) ; et $\\sin 2\\theta=2\\sin\\theta\\cos\\theta$.</p>
<p><b>Résolution d’équations.</b> Pour $\\sin x=s$ avec $0<s<1$ dans $[0^\\circ,360^\\circ]$, les solutions sont $x=$ arcsin $s$ et $x=180^\\circ-$ arcsin $s$, car $\\sin(180^\\circ-x)=\\sin x$. Utilisez la symétrie du graphique pour trouver toutes les solutions dans l’intervalle.</p>`,
  practice: [
  { q: `<p><b>1.</b> La profondeur de l’eau dans un port est modélisée par $h(t)=6+2{,}5\\sin(30t)^\\circ$, où $t$ est le temps en heures après minuit.<br>(a) Écrire (Write down) la profondeur maximale, la profondeur minimale et la période.<br>(b) Trouver (Find) la profondeur à $t=1$.<br>(c) Trouver les valeurs de $t$, $0\\le t\\le 12$, pour lesquelles $h=7{,}25$.<br>(d) Pendant combien de temps, durant les 12 premières heures, la profondeur est-elle d’au moins 8 m ? Donner la réponse avec 2 décimales.</p>`,
    a: `<p>(a) Maximum $6+2{,}5=$ <b>8,5 m</b>, minimum $6-2{,}5=$ <b>3,5 m</b>, période $\\dfrac{360}{30}=$ <b>12 heures</b>.</p><p>(b)</p>$$\\begin{aligned}
h(1) &=6+2{,}5\\sin 30^\\circ \\\\
&=6+1{,}25 \\\\
&=
\\end{aligned}$$<p><b>7,25 m</b>.</p><p>(c)</p>$$\\begin{aligned}
2{,}5\\sin(30t)=1{,}25 &\\Rightarrow\\sin(30t)=0{,}5 \\\\
&\\Rightarrow 30t=30^\\circ
\\end{aligned}$$<p>ou $150^\\circ$, car $0\\le 30t\\le 360^\\circ$ et $\\sin\\theta=\\sin(180^\\circ-\\theta)$. Donc <b>$t=1$ et $t=5$</b>.</p><p>(d) $h\\ge 8\\Leftrightarrow\\sin(30t)\\ge 0{,}8$. arcsin $0{,}8=53{,}13^\\circ$, donc</p>$$\\begin{aligned}
53{,}13^\\circ &\\le 30t \\\\
&\\le 180^\\circ-53{,}13^\\circ \\\\
&=126{,}87^\\circ
\\end{aligned}\\,.$$<p>L’intervalle a une largeur de $73{,}74^\\circ$, donc la durée est $\\dfrac{73{,}74}{30}=$ <b>2,46 heures</b>.</p>` },
  { q: `<p><b>2.</b> Résoudre $2\\cos x=1$ pour $0^\\circ\\le x\\le 360^\\circ$.</p>`,
    a: `<p>$\\cos x=\\tfrac12$, donc $x=60^\\circ$ ou, par symétrie du cosinus par rapport à $180^\\circ$, $x=360^\\circ-60^\\circ=\\boldsymbol{300^\\circ}$. Solutions : <b>$60^\\circ$ et $300^\\circ$</b>.</p>` },
  { q: `<p><b>3.</b> La fonction $y=a\\cos(bx)+d$ ($x$ en degrés, $a$, $b>0$) a pour maximum 7, pour minimum $-1$ et pour période $120^\\circ$. Trouver $a$, $b$ et $d$.</p>`,
    a: `<p>$d$ est l’axe médian $=\\dfrac{7+(-1)}{2}=\\boldsymbol{3}$ ; l’amplitude $a=\\dfrac{7-(-1)}{2}=\\boldsymbol{4}$ ; période $\\dfrac{360}{b}=120\\Rightarrow\\boldsymbol{b=3}$. Vérification : $y(0)=4+3=7$ (maximum) ✓.</p>` },
  { q: `<p><b>4.</b> Résoudre $2\\sin^{2}x+\\sin x-1=0$ pour $0\\le x\\le 2\\pi$ (radians).</p>`,
    a: `<p>Posons $s=\\sin x$ :</p>$$\\begin{aligned}
2s^{2}+s-1 &=(2s-1)(s+1) \\\\
&=0
\\,,
\\end{aligned}$$<p>donc $s=\\tfrac12$ ou $s=-1$.</p><p>$\\sin x=\\tfrac12$ : $x=\\dfrac{\\pi}{6}$ ou $\\pi-\\dfrac{\\pi}{6}=\\dfrac{5\\pi}{6}$. $\\sin x=-1$ : $x=\\dfrac{3\\pi}{2}$. Solutions : <b>$\\dfrac{\\pi}{6}$, $\\dfrac{5\\pi}{6}$, $\\dfrac{3\\pi}{2}$</b>.</p>` },
  { q: `<p><b>5.</b> L’angle $\\theta$ est aigu et $\\sin\\theta=\\dfrac{3}{5}$. Trouver $\\cos\\theta$, $\\tan\\theta$ et $\\sin 2\\theta$.</p>`,
    a: `<p>$\\cos^{2}\\theta=1-\\dfrac{9}{25}=\\dfrac{16}{25}$ et $\\theta$ est aigu, donc $\\cos\\theta=\\boldsymbol{\\dfrac{4}{5}}$. $\\tan\\theta=\\sin/$cos = <b>$\\dfrac{3}{4}$</b>.</p>$$\\begin{aligned}
\\sin 2\\theta &=2\\sin\\theta\\cos\\theta \\\\
&=2\\cdot(\\frac{3}{5})(\\frac{4}{5}) \\\\
&=\\boldsymbol{\\dfrac{24}{25}}
\\,.
\\end{aligned}$$` }
  ]
},
'ib-cosine-rule': {
  title: 'Loi des cosinus, loi des sinus et aire d’un triangle', level: 'Géométrie et trigonométrie',
  observe: `<p>Choisissez deux côtés $a$, $b$ et l’angle $C$ compris entre eux. La figure détermine le troisième côté $c$, les deux autres angles, l’aire, et les trois rapports $\\dfrac{a}{\\sin A}$, $\\dfrac{b}{\\sin B}$, $\\dfrac{c}{\\sin C}$. Fixez $C=90^\\circ$, puis diminuez-le et augmentez-le.</p>`,
  conjecture: `<ul><li>Pour $C=90^\\circ$, que vous apprend la valeur de $c$ ? Qu’est-ce qui change dans la formule quand $C$ n’est pas de $90^\\circ$ ?</li><li>Comparez $c^{2}$ avec $a^{2}+b^{2}$ quand $C$ est aigu et quand il est obtus.</li><li>Que remarquez-vous à propos des trois rapports en bas de l’affichage ?</li><li>Pour quel $C$ l’aire est-elle maximale, $a$ et $b$ étant fixés ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Dans le triangle $ABC$, avec les notations usuelles :<br>(1) $c^{2}=a^{2}+b^{2}-2ab\\cos C$ (loi des cosinus, cosine rule) ;<br>(2) Aire $=\\tfrac12ab\\sin C$ ;<br>(3) $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}$ (loi des sinus, sine rule).</p></div>
<p><b>Preuve.</b> Plaçons $C$ à l’origine, $B=(a,0)$ et $A=(b\\cos C,b\\sin C)$. Par la formule de la distance,</p>
$$\\begin{aligned}
c^{2} &=(a-b\\cos C)^{2}+(b\\sin C)^{2} \\\\
&=a^{2}-2ab\\cos C+b^{2}(\\cos^{2}C+\\sin^{2}C) \\\\
&=a^{2}+b^{2}-2ab\\cos C
\\end{aligned}\\,.$$
<p>Cela démontre (1) pour tout angle $C$ (aigu, droit ou obtus). Pour (2), prenons $BC$ comme base : sa longueur est $a$, et la hauteur est l’ordonnée de $A$, $b\\sin C$. Donc l’aire est $\\tfrac12a\\cdot b\\sin C$. Pour (3), l’aire peut se calculer à partir de n’importe quel sommet :</p>$$\\begin{aligned}
\\tfrac12ab\\sin C &=\\tfrac12bc\\sin A \\\\
&=\\tfrac12ac\\sin B
\\,.
\\end{aligned}$$<p>Divisons les trois par $\\tfrac12abc$ : $\\dfrac{\\sin C}{c}=\\dfrac{\\sin A}{a}=\\dfrac{\\sin B}{b}$. ∎</p>
<p><b>Quelle loi utiliser ?</b> Deux côtés et l’angle compris (SAS) ou trois côtés (SSS) : loi des cosinus. Deux angles et un côté (AAS) ou deux côtés et un angle non compris (SSA) : loi des sinus. Dans le cas SSA, il peut y avoir <em>deux</em> triangles, car $\\sin\\theta=\\sin(180^\\circ-\\theta)$ ; vérifiez si $180^\\circ$ moins l’angle calculé convient aussi.</p>`,
  practice: [
  { q: `<p><b>1.</b> Un triangle a pour côtés 3, 5 et 7. <b>Montrer que (Show that)</b> son plus grand angle est de $120^\\circ$. En déduire (Hence) son aire, sous forme exacte.</p>`,
    a: `<p>Le plus grand angle $\\theta$ est opposé au côté 7.</p>$$\\begin{aligned}
\\cos\\theta &=\\dfrac{3^{2}+5^{2}-7^{2}}{2\\cdot 3\\cdot 5} \\\\
&=\\dfrac{9+25-49}{30} \\\\
&=-\\dfrac{15}{30} \\\\
&=-\\tfrac12
\\,,
\\end{aligned}$$<p>et l’angle de ]$0^\\circ$, $180^\\circ$[ dont le cosinus vaut $-\\tfrac12$ est $120^\\circ$ ∎.</p><p>Aire</p>$$\\begin{aligned}
 &=\\tfrac12\\cdot 3\\cdot 5\\cdot\\sin 120^\\circ \\\\
&=(\\frac{15}{2})(\\frac{\\sqrt{3}}{2}) \\\\
&= \\boldsymbol{\\dfrac{15\\sqrt{3}}{4}}
\\end{aligned}$$<p>$\\approx 6{,}50$.</p>` },
  { q: `<p><b>2.</b> Dans le triangle $ABC$, $AB=7$ cm, $AC=9$ cm et l’angle $BAC=40^\\circ$. Trouver (a) $BC$ ; (b) l’aire du triangle. Donner les réponses avec 3 chiffres significatifs.</p>`,
    a: `<p>(a)</p>$$\\begin{aligned}
BC^{2} &=7^{2}+9^{2}-2\\cdot 7\\cdot 9\\cos 40^\\circ \\\\
&=130-126(0{,}76604) \\\\
&=130-96{,}521 \\\\
&=33{,}478
\\,,
\\end{aligned}$$<p>donc $BC=$ <b>5,79 cm</b>.</p><p>(b) Aire</p>$$\\begin{aligned}
 &=\\tfrac12\\cdot 7\\cdot 9\\cdot\\sin 40^\\circ \\\\
&=31{,}5\\times 0{,}64279 \\\\
&=
\\end{aligned}$$<p><b>20,2 $\\text{cm}^{2}$</b>.</p>` },
  { q: `<p><b>3.</b> Dans le triangle $PQR$, l’angle $P=35^\\circ$, l’angle $Q=75^\\circ$ et $q=12$ cm (le côté opposé à $Q$). Trouver $p$.</p>`,
    a: `<p>Par la loi des sinus, $\\dfrac{p}{\\sin 35^\\circ}=\\dfrac{12}{\\sin 75^\\circ}$, donc</p>$$\\begin{aligned}
p &=\\dfrac{12\\sin 35^\\circ}{\\sin 75^\\circ} \\\\
&=\\dfrac{12(0{,}57358)}{0{,}96593} \\\\
&= \\boldsymbol{7{,}13}\\ \\text{cm}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>4.</b> Dans le triangle $ABC$, $AB=10$ cm, $BC=7$ cm et l’angle $A=30^\\circ$. Trouver les deux valeurs possibles de l’angle $C$, et expliquer (explain) pourquoi les deux sont possibles.</p>`,
    a: `<p>Loi des sinus : $\\dfrac{\\sin C}{10}=\\dfrac{\\sin 30^\\circ}{7}$, donc</p>$$\\begin{aligned}
\\sin C &=\\dfrac{10(0{,}5)}{7} \\\\
&=\\dfrac{5}{7} \\\\
&=0{,}7143
\\,.
\\end{aligned}$$<p>Alors $C=45{,}6^\\circ$ ou $C=180^\\circ-45{,}6^\\circ=\\boldsymbol{134{,}4^\\circ}$ (à 0,1 près).</p><p>Les deux sont possibles car dans chaque cas $A+C<180^\\circ$ $(30^\\circ+134{,}4^\\circ=164{,}4^\\circ)$, donc un troisième angle $B$ existe ($104{,}4^\\circ$ ou $15{,}6^\\circ$). Le côté $BC=7$ est plus court que $AB=10$ mais plus long que $10\\sin 30^\\circ=5$, ce qui est la condition pour avoir deux triangles.</p>` }
  ]
},
'ib-binomial': {
  title: 'La loi binomiale', level: 'Statistiques et probabilités',
  observe: `<p>Les barres montrent $P(X=k)$ pour $X$ ~ $B(n,p)$. Les barres bleues correspondent à $k\\le$ la valeur choisie de $k$. Fixez $n=10$ et $p=0{,}5$ ; puis changez $p$ en 0,2 et 0,8, puis augmentez $n$ jusqu’à 30.</p>`,
  conjecture: `<ul><li>Où se trouve la barre la plus haute, par rapport à $np$ ?</li><li>Pour quel $p$ la forme est-elle symétrique ?</li><li>Que devient la forme quand $n$ augmente ?</li><li>Comparez la variance avec $np$ quand $p=0{,}5$ et quand $p$ est proche de 0 ou de 1. Devinez une formule.</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Soit $X$ le nombre de succès dans $n$ épreuves indépendantes, chacune de probabilité de succès $p$, et posons $q=1-p$. Alors $P(X=k)=C(n,k)p^{k}q^{n-k}$ pour $k=0$, 1, …, $n$, où $C(n,k)=n$!/($k$!$(n-k)$!). De plus $E(X)=np$ et Var$(X)=npq$.</p></div>
<p><b>Preuve.</b> Une suite particulière comportant exactement $k$ succès et $n-k$ échecs a pour probabilité $p^{k}q^{n-k}$ par indépendance. Le nombre de telles suites est le nombre de façons de choisir lesquelles des $n$ épreuves sont des succès, $C(n,k)$. L’addition de ces cas disjoints donne la formule. Les probabilités ont pour somme 1 car, d’après la formule du binôme,</p>$$\\begin{aligned}
\\sum C(n,k)p^{k}q^{n-k} &=(p+q)^{n} \\\\
&=1
\\,.
\\end{aligned}$$
<p>Pour l’espérance et la variance, écrivons $X=X_{1}+\\ldots+X_{n}$, où $X_{i}=1$ si l’épreuve $i$ réussit et 0 sinon. Alors $E(X_{i})=p$ et $E(X_{i}^{2})=p$, donc Var$(X_{i})=p-p^{2}=pq$. L’espérance est additive, donc $E(X)=np$ ; les variances de variables indépendantes s’additionnent, donc Var$(X)=npq$. ∎</p>
<p><b>Avec une calculatrice.</b> $P(X=k)$ est « binomial pdf » (BinomialFDP), $P(X\\le k)$ est « binomial cdf » (BinomialFRép). Pour « au moins $k$ », utilisez</p>$$P(X\\ge k)=1-P(X\\le k-1)\\,.$$`,
  practice: [
  { q: `<p><b>1.</b> $X$ ~ $B(8;0{,}3)$. Trouver (Find) (a) $P(X=3)$ ; (b) $P(X\\le 1)$ ; (c) $E(X)$ et Var$(X)$. Donner les probabilités avec 3 chiffres significatifs.</p>`,
    a: `<p>(a) $C(8,3)=56$, donc</p>$$\\begin{aligned}
P(X=3) &=56(0{,}3)^{3}(0{,}7)^{5} \\\\
&=56\\times 0{,}027\\times 0{,}16807 \\\\
&=0{,}25412 \\\\
&\\approx \\boldsymbol{0{,}254}
\\,.
\\end{aligned}$$<p>(b)</p>$$\\begin{aligned}
P(X=0)+P(X=1) &=0{,}7^{8}+8(0{,}3)(0{,}7)^{7} \\\\
&=0{,}057648+0{,}197650 \\\\
&=0{,}255298 \\\\
&\\approx \\boldsymbol{0{,}255}
\\,.
\\end{aligned}$$<p>(c) $E(X)=8\\times 0{,}3=\\boldsymbol{2{,}4}$ ; Var$(X)=8\\times 0{,}3\\times 0{,}7=\\boldsymbol{1{,}68}$.</p>` },
  { q: `<p><b>2.</b> Une pièce équilibrée est lancée 10 fois. Trouver la probabilité d’obtenir au moins 8 fois pile.</p>`,
    a: `<p>$X$ ~ $B(10,\\tfrac12)$.</p>$$\\begin{aligned}
P(X\\ge 8) &=\\dfrac{C(10,8)+C(10,9)+C(10,10)}{2^{10}} \\\\
&=\\dfrac{45+10+1}{1024} \\\\
&=\\dfrac{56}{1024} \\\\
&=\\dfrac{7}{128} \\\\
&\\approx \\boldsymbol{0{,}0547}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>3.</b> Un dé équilibré est lancé $n$ fois. (a) Écrire une expression de la probabilité d’obtenir au moins un 6. (b) En déduire (Hence) la plus petite valeur de $n$ pour laquelle cette probabilité dépasse 0,95.</p>`,
    a: `<p>(a) « Au moins un 6 » est le contraire de « aucun 6 » : $1-(\\frac{5}{6})^{n}$.</p><p>(b)</p>$$\\begin{aligned}
1-(\\frac{5}{6})^{n}>0{,}95 &\\Leftrightarrow(\\frac{5}{6})^{n}<0{,}05 \\\\
&\\Leftrightarrow n\\ln(\\frac{5}{6})<\\ln 0{,}05
\\end{aligned}\\,.$$<p>Comme $\\ln(\\frac{5}{6})<0$, la division renverse l’inégalité :</p>$$\\begin{aligned}
n &>\\dfrac{\\ln 0{,}05}{\\ln(\\frac{5}{6})} \\\\
&=\\dfrac{-2{,}9957}{-0{,}18232} \\\\
&=16{,}43
\\end{aligned}\\,.$$<p>Le plus petit entier est <b>$n=17$</b>.</p>` },
  { q: `<p><b>4.</b> $X$ ~ $B(n,p)$ a pour espérance 12 et pour variance 7,2. Trouver $n$ et $p$.</p>`,
    a: `<p>$np=12$ et $npq=7{,}2$. En divisant, $q=\\dfrac{7{,}2}{12}=0{,}6$, donc <b>$p=0{,}4$</b> et $n=\\dfrac{12}{0{,}4}=\\boldsymbol{30}$.</p>` }
  ]
},
'ib-derivative': {
  title: 'La dérivée comme limite', level: 'Analyse',
  observe: `<p>Choisissez une fonction et un point $x_{0}$. La droite orange est une sécante passant par deux points à la distance $h$. La droite verte en pointillés est la tangente. Rendez $h$ de plus en plus petit, des deux côtés.</p>`,
  conjecture: `<ul><li>Que devient la pente de la sécante quand $h\\to 0$ ?</li><li>Pour $f(x)=x^{2}$, comment la pente de la tangente dépend-elle de $x_{0}$ ?</li><li>Devinez la pente de la tangente à $\\dfrac{x^{3}}{4}$ en $x_{0}=2$, puis vérifiez.</li></ul>`,
  formalise: `<div class="thm"><p><b>Définition.</b></p>$$f'(a)=\\lim_{h\\to 0}\\dfrac{f(a+h)-f(a)}{h}\\,,$$<p>si cette limite existe et est finie.</p><p>Le coefficient directeur (gradient) de la tangente en $x=a$ est $f'(a)$.</p><p><b>Théorème (dérivée d’une puissance).</b> Pour un entier strictement positif $n$, $\\dfrac{\\mathrm{d}}{\\mathrm{d}x}x^{n}=nx^{n-1}$.</p></div>
<p><b>Montrer que (Show that)</b> si $f(x)=x^{3}$ alors $f'(x)=3x^{2}$. <em>Réponse.</em></p>$$\\begin{aligned}
\\dfrac{(x+h)^{3}-x^{3}}{h} &=\\dfrac{3x^{2}h+3xh^{2}+h^{3}}{h} \\\\
&=3x^{2}+3xh+h^{2}
\\,,
\\end{aligned}$$<p>qui tend vers $3x^{2}$.</p>
<p><b>Preuve de la dérivée d’une puissance.</b> D’après la formule du binôme, $(x+h)^{n}=x^{n}+nx^{n-1}h+h^{2}\\cdot$(un polynôme en $x$ et $h$). On soustrait $x^{n}$ et on divise par $h$ : le quotient vaut $nx^{n-1}+h\\cdot$(un polynôme), qui tend vers $nx^{n-1}$ quand $h\\to 0$. ∎</p>
<p><b>Utiliser la dérivée.</b> Là où $f'(x)=0$, le graphique a un point stationnaire. Si $f''>0$ en ce point, c’est un minimum local ; si $f''<0$, un maximum local. La tangente en $x=a$ a pour équation $y-f(a)=f'(a)(x-a)$ ; la normale a pour pente $-\\dfrac{1}{f'(a)}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Utiliser la définition de la dérivée pour trouver (Find) $f'(x)$ avec $f(x)=x^{2}+3x$.</p>`,
    a: `$$\\begin{aligned}
\\dfrac{f(x+h)-f(x)}{h} &=\\dfrac{(x+h)^{2}+3(x+h)-x^{2}-3x}{h} \\\\
&=\\dfrac{2xh+h^{2}+3h}{h} \\\\
&=2x+3+h
\\end{aligned}\\,.$$<p>Quand $h\\to 0$, <b>$f'(x)=2x+3$</b>.</p>` },
  { q: `<p><b>2.</b> La courbe $y=x^{3}-3x$ passe par le point d’abscisse $x=2$. Trouver l’équation (a) de la tangente ; (b) de la normale, en ce point.</p>`,
    a: `<p>$y(2)=8-6=2$. $y'=3x^{2}-3$, donc la pente en $x=2$ est $12-3=9$.</p><p>(a) $y-2=9(x-2)$, soit <b>$y=9x-16$</b>.</p><p>(b) La normale a pour pente $-\\dfrac{1}{9}$ : $y-2=-(\\frac{1}{9})(x-2)$, soit <b>$x+9y=20$</b>.</p>` },
  { q: `<p><b>3.</b> Soit $f(x)=x^{3}-6x^{2}+9x+1$. Trouver les coordonnées des points stationnaires et déterminer leur nature.</p>`,
    a: `$$\\begin{aligned}
f'(x)=3x^{2}-12x+9=3(x-1)(x-3)=0 \\\\
&\\Rightarrow x=1
\\end{aligned}$$<p>ou 3. $f(1)=1-6+9+1=5$ ; $f(3)=27-54+27+1=1$. $f''(x)=6x-12$.</p><p>$f''(1)=-6<0$ : <b>maximum local en (1, 5)</b>. $f''(3)=6>0$ : <b>minimum local en (3, 1)</b>.</p>` },
  { q: `<p><b>4.</b> Une boîte ouverte a une base carrée de côté $x$ cm et un volume de 500 $\\text{cm}^{3}$. (a) <b>Montrer que (Show that)</b> l’aire extérieure (base et quatre côtés) est $S=x^{2}+\\dfrac{2000}{x}$. (b) Trouver la valeur de $x$ qui minimise $S$, et justifier qu’il s’agit d’un minimum. (c) Trouver la valeur minimale de $S$.</p>`,
    a: `<p>(a) La hauteur est $h=\\dfrac{500}{x^{2}}$. Base $x^{2}$, quatre côtés $4xh=4x\\cdot\\dfrac{500}{x^{2}}=\\dfrac{2000}{x}$. Donc $S=x^{2}+\\dfrac{2000}{x}$ ∎.</p><p>(b)</p>$$\\begin{aligned}
S'=2x-\\dfrac{2000}{x^{2}}=0 &\\Rightarrow x^{3}=1000 \\\\
&\\Rightarrow\\boldsymbol{x=10}
\\,.
\\end{aligned}$$<p>$S''=2+\\dfrac{4000}{x^{3}}>0$ pour $x>0$, donc c’est un minimum.</p><p>(c) $S(10)=100+200=$ <b>300 $\\text{cm}^{2}$</b>.</p>` }
  ]
},
'ib-integration': {
  title: 'Intégration : aire sous une courbe', level: 'Analyse',
  observe: `<p>Choisissez une fonction et un intervalle. Utilisez les « rectangles à gauche » et faites passer $n$ de 1 à 100 ; observez l’approximation et l’erreur dans l’affichage. Comparez ensuite « à droite », « point milieu » et « trapèzes » pour le même $n$.</p>`,
  conjecture: `<ul><li>Quand $n$ augmente, vers quel nombre les approximations tendent-elles ?</li><li>Pour $x^{2}$ sur [0, 3], les rectangles à gauche sont-ils trop petits ou trop grands ? Pourquoi ? Et les rectangles à droite ?</li><li>Quelle méthode a la plus petite erreur pour le même $n$ ?</li><li>L’aire exacte de $x^{2}$ sur [0, 3] est 9 et celle de $x^{3}$ sur [0, 2] est 4. Devinez l’aire de $x^{2}$ sur $[0,b]$.</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> $\\int_{0}^{b}x^{2}\\mathrm{d}x=\\dfrac{b^{3}}{3}$, et plus généralement $\\int x^{n}\\mathrm{d}x=\\dfrac{x^{n+1}}{n+1}+C$ $(n\\ne-1)$. Le théorème fondamental : si $f$ est continue sur $[a\\,;b]$ et $F'=f$ alors $\\int_{a}^{b}f(x)\\mathrm{d}x=F(b)-F(a)$.</p></div>
<p><b>Preuve de la première affirmation.</b> Découpons $[0,b]$ en $n$ bandes de largeur $\\dfrac{b}{n}$. Comme $x^{2}$ est croissante, les rectangles à droite donnent une somme supérieure $U_{n}$ et les rectangles à gauche une somme inférieure $L_{n}$, avec $L_{n}\\le$ aire $\\le U_{n}$. Or</p>
$$\\begin{aligned}
U_{n} &=\\sum_{i=1}^{n}(\\frac{ib}{n})^{2}\\cdot(\\frac{b}{n}) \\\\
&=(\\frac{b^{3}}{n^{3}})\\cdot\\dfrac{n(n+1)(2n+1)}{6} \\\\
&=(\\frac{b^{3}}{3})(1+\\frac{1}{n})(1+\\frac{1}{2n})
\\,,
\\end{aligned}$$
<p>en utilisant $\\sum i^{2}=\\dfrac{n(n+1)(2n+1)}{6}$. De plus $U_{n}-L_{n}=(\\frac{b}{n})(b^{2}-0)=\\dfrac{b^{3}}{n}$ (les sommes ne diffèrent que par le dernier et le premier rectangle). Quand $n\\to\\infty$, $U_{n}\\to\\dfrac{b^{3}}{3}$ et $L_{n}\\to\\dfrac{b^{3}}{3}$, donc l’aire est encadrée et vaut $\\dfrac{b^{3}}{3}$ ∎. Pour $b=3$, cela donne 9, la valeur de la figure.</p>
<p><b>Pourquoi le théorème fondamental fonctionne.</b> Soit $A(x)$ l’aire jusqu’à $x$. Une bande fine de largeur $h$ a une aire d’environ $f(x)h$, donc $\\dfrac{A(x+h)-A(x)}{h}\\to f(x)$ : la dérivée de la fonction aire est $f$. Toute primitive $F$ diffère de $A$ d’une constante, donc $F(b)-F(a)=A(b)-A(a)$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Trouver (Find) $\\int(3x^{2}-4x+5)\\mathrm{d}x$.</p>`,
    a: `<p>On intègre terme à terme : <b>$x^{3}-2x^{2}+5x+C$</b>. (La dérivation donne $3x^{2}-4x+5$ ✓.)</p>` },
  { q: `<p><b>2.</b> Trouver l’aire de la région délimitée par la courbe $y=x^{2}-4$ et l’axe des $x$.</p>`,
    a: `<p>La courbe coupe l’axe en $x=\\pm 2$ et se situe sous lui entre ces valeurs, donc l’aire est</p>$$\\begin{aligned}
\\int_{-2}^{2}(4-x^{2})\\mathrm{d}x &=[4x-\\frac{x^{3}}{3}]_{-2}^{2} \\\\
&=(8-\\frac{8}{3})-(-8+\\frac{8}{3}) \\\\
&=16-\\dfrac{16}{3} \\\\
&= \\boldsymbol{\\dfrac{32}{3}}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>3.</b> Une fonction vérifie $f'(x)=6x^{2}-2$ et $f(1)=5$. Trouver $f(x)$.</p>`,
    a: `<p>$f(x)=2x^{3}-2x+C$.</p>$$\\begin{aligned}
f(1)=2-2+C=5 &\\Rightarrow C=5
\\,.
\\end{aligned}$$<p>Donc <b>$f(x)=2x^{3}-2x+5$</b>.</p>` },
  { q: `<p><b>4.</b> Trouver l’aire comprise entre la droite $y=x+2$ et la courbe $y=x^{2}$.</p>`,
    a: `<p>Intersections :</p>$$\\begin{aligned}
x^{2}=x+2 &\\Rightarrow(x-2)(x+1)=0 \\\\
&\\Rightarrow x=-1
\\,,
\\end{aligned}$$<p>2. Entre ces valeurs la droite est au-dessus de la courbe, donc aire</p>$$\\begin{aligned}
 &=\\int_{-1}^{2}(x+2-x^{2})\\mathrm{d}x \\\\
&=[\\frac{x^{2}}{2}+2x-\\frac{x^{3}}{3}]_{-1}^{2} \\\\
&=(2+4-\\frac{8}{3})-(\\tfrac12-2+\\frac{1}{3}) \\\\
&=\\dfrac{10}{3}+\\dfrac{7}{6} \\\\
&= \\boldsymbol{\\dfrac{9}{2}}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>5.</b> Utiliser la méthode des trapèzes avec 4 bandes pour estimer (Estimate) $\\int_{0}^{2}x^{2}\\mathrm{d}x$. L’estimation est-elle par excès ou par défaut ? Donner une raison.</p>`,
    a: `<p>Largeur $h=0{,}5$, valeurs 0 ; 0,25 ; 1 ; 2,25 ; 4. Estimation</p>$$\\begin{aligned}
 &=\\tfrac12\\cdot 0{,}5\\cdot[0+4+2(0{,}25+1+2{,}25)] \\\\
&=0{,}25\\times 11 \\\\
&= \\boldsymbol{2{,}75}
\\,.
\\end{aligned}$$<p>La valeur exacte est $\\dfrac{8}{3}\\approx 2{,}667$, c’est donc une <b>estimation par excès</b> : $x^{2}$ est convexe (courbée vers le haut), donc chaque corde se situe au-dessus de la courbe.</p>` }
  ]
},
'ib-sequences': {
  title: 'Suites et séries arithmétiques et géométriques', level: 'Nombres et algèbre',
  observe: `<p>Choisissez « arithmetic » (arithmétique) avec $u_{1}=3$, $d=2$ et $n=8$. Les barres bleues sont les termes ; les points verts sont les sommes partielles $S_{k}$. Lisez $u_{n}$ et $S_{n}$ dans l’affichage, puis changez $d$.</p><p>Choisissez maintenant « geometric » (géométrique) avec $u_{1}=4$ et $r=0{,}5$. Faites passer $n$ de 2 à 15 et observez les points verts. Recommencez avec $r=-0{,}5$, puis avec $r=1{,}5$.</p>`,
  conjecture: `<ul><li>Dans une suite arithmétique, comment obtient-on $u_{n}$ à partir de $u_{1}$ et $d$ ? Comparez $S_{n}$ avec $n$ fois la moyenne du premier et du dernier terme.</li><li>Dans une suite géométrique, par quoi multiplie-t-on pour passer d’un terme au suivant ?</li><li>Pour quelles valeurs de $r$ les sommes partielles se stabilisent-elles sur un nombre fixe ? Pour $u_{1}=4$ et $r=0{,}5$, vers quel nombre tendent-elles ? Devinez une formule en $u_{1}$ et $r$.</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> (1) Suite arithmétique de premier terme $u_{1}$ et de raison (common difference) $d$ : $u_{n}=u_{1}+(n-1)d$ et</p>$$\\begin{aligned}
S_{n} &=(\\frac{n}{2})(u_{1}+u_{n}) \\\\
&=(\\frac{n}{2})(2u_{1}+(n-1)d)
\\end{aligned}\\,.$$<p>(2) Suite géométrique de raison (common ratio) $r$ : $u_{n}=u_{1}r^{n-1}$, et pour $r\\ne 1$, $S_{n}=\\dfrac{u_{1}(1-r^{n})}{1-r}$.<br>(3) Si $\\lvert r\\rvert <1$ alors $r^{n}\\to 0$, donc la somme infinie existe : $S_{\\infty}=\\dfrac{u_{1}}{1-r}$.</p></div>
<p><b>Preuve de (1).</b> Chaque pas ajoute $d$, donc après $n-1$ pas $u_{n}=u_{1}+(n-1)d$. Écrivons la somme deux fois, la seconde à l’envers :</p>
<p class="mathline">$S_{n}=u_{1}+(u_{1}+d)+\\ldots+u_{n}$, &nbsp; $S_{n}=u_{n}+(u_{n}-d)+\\ldots+u_{1}$.</p>
<p>En additionnant colonne par colonne, chaque paire a pour somme $u_{1}+u_{n}$, et il y a $n$ paires, donc $2S_{n}=n(u_{1}+u_{n})$. ∎</p>
<p><b>Preuve de (2) et (3).</b> $S_{n}=u_{1}+u_{1}r+\\ldots+u_{1}r^{n-1}$. Multiplions par $r$ : $rS_{n}=u_{1}r+\\ldots+u_{1}r^{n}$. En soustrayant, tous les termes du milieu se simplifient : $S_{n}-rS_{n}=u_{1}-u_{1}r^{n}$, donc $(1-r)S_{n}=u_{1}(1-r^{n})$. Si $\\lvert r\\rvert <1$, $r^{n}$ devient aussi petit qu’on veut, donc $S_{n}\\to\\dfrac{u_{1}}{1-r}$. Si $\\lvert r\\rvert \\ge 1$, les termes ne tendent pas vers 0, donc les sommes ne peuvent pas se stabiliser. ∎</p>
<p><b>Utiliser les résultats.</b> Pour trouver $n$ dans une équation telle que $r^{n}<c$, prenez des logarithmes ; quand vous divisez par un logarithme négatif, renversez l’inégalité. Pour des intérêts composés au taux $i$ par an, le capital forme une suite géométrique de raison $1+i$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Une suite arithmétique vérifie $u_{3}=11$ et $u_{8}=31$.<br>(a) Trouver $d$ et $u_{1}$.<br>(b) Trouver $u_{20}$.<br>(c) Trouver $S_{20}$.</p>`,
    a: `<p>(a) $u_{8}-u_{3}=5d=20$, donc <b>$d=4$</b>. Alors $u_{1}=u_{3}-2d=11-8=\\boldsymbol{3}$.</p><p>(b) $u_{20}=3+19\\times 4=\\boldsymbol{79}$.</p><p>(c)</p>$$\\begin{aligned}
S_{20} &=(\\frac{20}{2})(3+79) \\\\
&=10\\times 82 \\\\
&=\\boldsymbol{820}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>2.</b> Une suite arithmétique a pour premier terme 5 et pour raison 3. Trouver la plus petite valeur de $n$ pour laquelle $S_{n}>1000$.</p>`,
    a: `$$\\begin{aligned}
S_{n} &=(\\frac{n}{2})(10+3(n-1)) \\\\
&=(\\frac{n}{2})(3n+7)
\\end{aligned}\\,.$$<p>Il faut $3n^{2}+7n-2000>0$. La racine positive est</p>$$\\begin{aligned}
n &=\\dfrac{-7+\\sqrt{49+24000}}{6} \\\\
&=\\dfrac{-7+155{,}08}{6} \\\\
&\\approx 24{,}68
\\,,
\\end{aligned}$$<p>donc $n\\ge 25$. Vérification :</p>$$\\begin{aligned}
S_{25} &=12{,}5\\times 82 \\\\
&=1025 \\\\
&>1000
\\end{aligned}$$<p>et $S_{24}=12\\times 79=948<1000$. La plus petite valeur est <b>$n=25$</b>.</p>` },
  { q: `<p><b>3.</b> Une suite géométrique vérifie $u_{2}=6$ et $u_{5}=48$. Trouver (a) la raison ; (b) $u_{1}$ ; (c) $S_{8}$.</p>`,
    a: `<p>(a) $\\dfrac{u_{5}}{u_{2}}=r^{3}=8$, donc <b>$r=2$</b> (la racine cubique réelle).</p><p>(b) $u_{1}=\\dfrac{u_{2}}{r}=\\boldsymbol{3}$.</p><p>(c)</p>$$\\begin{aligned}
S_{8} &=\\dfrac{3(2^{8}-1)}{2-1} \\\\
&=3\\times 255 \\\\
&=\\boldsymbol{765}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>4.</b> Considérons la série géométrique $12+6+3+\\ldots$<br>(a) Écrire la raison.<br>(b) Trouver la somme infinie.<br>(c) Trouver le plus petit $n$ tel que $S_{\\infty}-S_{n}<0{,}01$.</p>`,
    a: `<p>(a) $r=\\dfrac{6}{12}=$ <b>½</b>.</p><p>(b) $S_{\\infty}=\\dfrac{12}{1-\\tfrac12}=\\boldsymbol{24}$.</p><p>(c)</p>$$\\begin{aligned}
S_{\\infty}-S_{n} &=24-24(1-(\\tfrac12)^{n}) \\\\
&=24(\\tfrac12)^{n}
\\end{aligned}\\,.$$<p>Il faut $24(\\tfrac12)^{n}<0{,}01$, donc $2^{n}>2400$. Comme $2^{11}=2048<2400$ et $2^{12}=4096>2400$, la plus petite valeur est <b>$n=12$</b>.</p>` },
  { q: `<p><b>5.</b> Une somme de 2000 &#36; est placée à 3,5 % par an, à intérêts composés, les intérêts étant ajoutés à la fin de chaque année.<br>(a) Trouver la valeur après 10 ans, au dollar près.<br>(b) Trouver le nombre d’années complètes au bout desquelles la valeur dépasse 3000 &#36; pour la première fois.<br>(c) À la place, 500 &#36; sont versés au début de chaque année pendant 10 ans au même taux. Trouver la valeur totale à la fin de la $10^{e}$ année, au dollar près.</p>`,
    a: `<p>(a) La valeur, en dollars, est</p>$$\\begin{aligned}
2000\\times 1{,}035^{10} &=2000\\times 1{,}41060 \\\\
&= \\boldsymbol{2821}
\\,.
\\end{aligned}$$<p>(b)</p>$$\\begin{aligned}
2000\\times 1{,}035^{n}>3000 &\\Rightarrow 1{,}035^{n}>1{,}5 \\\\
&\\Rightarrow n>\\dfrac{\\ln 1{,}5}{\\ln 1{,}035}=11{,}79
\\,,
\\end{aligned}$$<p>donc <b>12 ans</b>. ($11^{e}$ année : 2919,94 &#36; ; $12^{e}$ année : 3022,14 &#36;.)</p><p>(c) Le premier versement rapporte 10 ans d’intérêts, le dernier 1 an, donc le total est</p>$$500(1{,}035+1{,}035^{2}+\\cdots+1{,}035^{10})$$<p>C’est une série géométrique de premier terme $500\\times 1{,}035=517{,}5$, de raison 1,035 et de 10 termes.</p>$$\\begin{aligned}
S_{10} &=\\dfrac{517{,}5(1{,}035^{10}-1)}{0{,}035} \\\\
&=517{,}5\\times 11{,}7314 \\\\
&= \\boldsymbol{6071}
\\,.
\\end{aligned}$$` }
  ]
},
'ib-vectors': {
  title: 'Vecteurs : produit scalaire, angles et droites', level: 'Géométrie et trigonométrie',
  observe: `<p>La flèche bleue est $\\mathbf{a}$, la flèche orange est $\\mathbf{b}$ et la flèche verte est $\\mathbf{a}+\\mathbf{b}$, toutes tracées depuis l’origine. Fixez $\\mathbf{a}=(3,1)$ et $\\mathbf{b}=(1,3)$, puis modifiez une composante à la fois. Lisez $\\mathbf{a}\\cdot\\mathbf{b}$ et l’angle dans l’affichage.</p><p>Trouvez des réglages où l’affichage indique « perpendicular » (perpendiculaires), et des réglages où il indique « parallel » (parallèles). Quelle est la valeur de $\\mathbf{a}\\cdot\\mathbf{b}$ à chaque fois ?</p>`,
  conjecture: `<ul><li>Comment obtient-on $\\mathbf{a}+\\mathbf{b}$ à partir des composantes de $\\mathbf{a}$ et $\\mathbf{b}$ ? Quelle figure forment $\\mathbf{a}$, $\\mathbf{b}$ et $\\mathbf{a}+\\mathbf{b}$ ?</li><li>Quand les vecteurs sont perpendiculaires, que vaut $\\mathbf{a}\\cdot\\mathbf{b}$ ? Pouvez-vous deviner comment $\\mathbf{a}\\cdot\\mathbf{b}$ se calcule à partir des composantes ?</li><li>Comparez $\\mathbf{a}\\cdot\\mathbf{b}$ avec $\\lvert \\mathbf{a}\\rvert \\lvert \\mathbf{b}\\rvert \\cos\\theta$ pour quelques réglages.</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Pour $\\mathbf{a}=(a_{1},a_{2})$ et $\\mathbf{b}=(b_{1},b_{2})$, et, lorsque $\\mathbf{a}$ et $\\mathbf{b}$ sont non nuls, $\\theta$ l’angle entre eux $(0^\\circ\\le\\theta\\le 180^\\circ)$ (la formule avec $\\cos\\theta$ ne vaut que pour des vecteurs non nuls) :</p>$$\\begin{aligned}
\\mathbf{a}\\cdot\\mathbf{b} &=a_{1}b_{1}+a_{2}b_{2} \\\\
&=\\lvert \\mathbf{a}\\rvert \\lvert \\mathbf{b}\\rvert \\cos\\theta
\\end{aligned}\\,.$$<p>Conséquences : $\\mathbf{a}\\cdot\\mathbf{a}=\\lvert \\mathbf{a}\\rvert ^{2}$ ; deux vecteurs non nuls sont perpendiculaires si et seulement si $\\mathbf{a}\\cdot\\mathbf{b}=0$ ; deux vecteurs non nuls sont parallèles si et seulement si l’un est un multiple scalaire de l’autre.</p></div>
<p><b>Preuve.</b> Traçons $\\mathbf{a}$ et $\\mathbf{b}$ depuis le même point. Le troisième côté du triangle est $\\mathbf{a}-\\mathbf{b}$, de longueur $\\lvert \\mathbf{a}-\\mathbf{b}\\rvert $. La loi des cosinus donne</p>
$$\\lvert \\mathbf{a}-\\mathbf{b}\\rvert ^{2}=\\lvert \\mathbf{a}\\rvert ^{2}+\\lvert \\mathbf{b}\\rvert ^{2}-2\\lvert \\mathbf{a}\\rvert \\lvert \\mathbf{b}\\rvert \\cos\\theta\\,.$$
<p>En composantes, le membre de gauche vaut</p>$$(a_{1}-b_{1})^{2}+(a_{2}-b_{2})^{2}=\\lvert \\mathbf{a}\\rvert ^{2}+\\lvert \\mathbf{b}\\rvert ^{2}-2(a_{1}b_{1}+a_{2}b_{2})\\,.$$<p>En comparant les deux expressions, $a_{1}b_{1}+a_{2}b_{2}=\\lvert \\mathbf{a}\\rvert \\lvert \\mathbf{b}\\rvert \\cos\\theta$. Perpendiculaires signifie $\\theta=90^\\circ$ et $\\cos\\theta=0$, pour des vecteurs non nuls. ∎</p>
<p><b>Droites.</b> La droite passant par le point de vecteur position $\\mathbf{p}$ et de vecteur directeur $\\mathbf{d}$ a pour équation vectorielle $\\mathbf{r}=\\mathbf{p}+\\lambda\\mathbf{d}$ ($\\lambda$ réel). L’angle entre deux droites est l’angle (aigu) entre leurs vecteurs directeurs. Le vecteur de $A$ à $B$ est $\\overrightarrow{AB}=\\mathbf{b}-\\mathbf{a}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Soit $\\mathbf{a}=(3,-1)$ et $\\mathbf{b}=(2,4)$.<br>(a) Trouver (Find) $\\mathbf{a}+\\mathbf{b}$ et $2\\mathbf{a}-\\mathbf{b}$.<br>(b) Trouver $\\lvert \\mathbf{a}\\rvert $.<br>(c) Trouver $\\mathbf{a}\\cdot\\mathbf{b}$.<br>(d) En déduire (Hence) l’angle entre $\\mathbf{a}$ et $\\mathbf{b}$, à 0,1 près.</p>`,
    a: `<p>(a) $\\mathbf{a}+\\mathbf{b}=$ <b>(5, 3)</b> ;</p>$$\\begin{aligned}
2\\mathbf{a}-\\mathbf{b} &=(6-2,-2-4) \\\\
&=\\boldsymbol{(4,-6)}
\\,.
\\end{aligned}$$<p>(b) $\\lvert \\mathbf{a}\\rvert =\\sqrt{9+1}=\\boldsymbol{\\sqrt{10}}$.</p><p>(c) $\\mathbf{a}\\cdot\\mathbf{b}=3(2)+(-1)(4)=\\boldsymbol{2}$.</p><p>(d) $\\lvert \\mathbf{b}\\rvert =\\sqrt{20}$, donc $\\cos\\theta=2$/($\\sqrt{10}$ $\\sqrt{20}$) $=\\dfrac{2}{\\sqrt{200}}=0{,}14142$, et $\\theta=\\boldsymbol{81{,}9^\\circ}$.</p>` },
  { q: `<p><b>2.</b> Soit $\\mathbf{u}=(k,3)$ et $\\mathbf{v}=(6,-2)$. Trouver la valeur de $k$ pour laquelle (a) $\\mathbf{u}$ et $\\mathbf{v}$ sont perpendiculaires ; (b) $\\mathbf{u}$ et $\\mathbf{v}$ sont parallèles.</p>`,
    a: `<p>(a) $\\mathbf{u}\\cdot\\mathbf{v}=6k-6=0$, donc <b>$k=1$</b>.</p><p>(b) Parallèles signifie $(k,3)=t(6,-2)$ pour un certain $t$. La seconde composante donne $3=-2t$, donc $t=-\\dfrac{3}{2}$ et $k=6t=\\boldsymbol{-9}$. Vérification : $(-9,3)=-1{,}5(6,-2)$ ✓.</p>` },
  { q: `<p><b>3.</b> Les points sont $A(1,2)$, $B(4,6)$ et $C(8,3)$.<br>(a) Trouver les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{BC}$.<br>(b) <b>Montrer que (Show that)</b> le triangle $ABC$ est rectangle et isocèle, et trouver son aire.<br>(c) En déduire (Hence) les coordonnées de $D$ tel que $ABCD$ soit un carré.</p>`,
    a: `<p>(a) $\\overrightarrow{AB}=(3,4)$ et $\\overrightarrow{BC}=(4,-3)$.</p><p>(b) $\\overrightarrow{AB}\\cdot\\overrightarrow{BC}=12-12=0$, donc l’angle en $B$ est de $90^\\circ$. $\\lvert \\overrightarrow{AB}\\rvert =\\sqrt{9+16}=5$ et $\\lvert \\overrightarrow{BC}\\rvert =\\sqrt{16+9}=5$, donc $AB=BC$ ∎. Aire $=\\tfrac12\\times 5\\times 5=\\boldsymbol{12{,}5}$.</p><p>(c) Dans le carré, $\\overrightarrow{AD}=\\overrightarrow{BC}$, donc</p>$$\\begin{aligned}
D &=A+\\overrightarrow{BC} \\\\
&=(1+4,2-3) \\\\
&=\\boldsymbol{(5,-1)}
\\,.
\\end{aligned}$$<p>Vérification : $\\overrightarrow{DC}=(3,4)=\\overrightarrow{AB}$ ✓.</p>` },
  { q: `<p><b>4.</b> La droite $l_{1}$ a pour équation $\\mathbf{r}=(1,2)+\\lambda(3,-1)$ et la droite $l_{2}$ a pour équation $\\mathbf{r}=(0,1)+\\mu(2,1)$.<br>(a) Déterminer (Determine) si le point $(10,-1)$ appartient à $l_{1}$.<br>(b) Trouver l’angle aigu entre $l_{1}$ et $l_{2}$.</p>`,
    a: `<p>(a) La première composante donne $1+3\\lambda=10$, donc $\\lambda=3$. La seconde composante donne alors $2-3=-1$ ✓. Donc <b>oui</b>, le point appartient à $l_{1}$ (pour $\\lambda=3$).</p><p>(b) Vecteurs directeurs $(3,-1)$ et (2, 1) : produit scalaire $6-1=5$ ; normes $\\sqrt{10}$ et $\\sqrt{5}$. $\\cos\\theta=\\dfrac{5}{\\sqrt{50}}=\\dfrac{1}{\\sqrt{2}}$, donc $\\theta=\\boldsymbol{45^\\circ}$.</p>` },
  { q: `<p><b>5.</b> Les vecteurs $\\mathbf{p}$ et $\\mathbf{q}$ vérifient $\\lvert \\mathbf{p}\\rvert =4$ et $\\lvert \\mathbf{q}\\rvert =5$, et l’angle entre eux est de $60^\\circ$. Trouver (a) $\\mathbf{p}\\cdot\\mathbf{q}$ ; (b) $\\lvert \\mathbf{p}+\\mathbf{q}\\rvert $.</p>`,
    a: `<p>(a) $\\mathbf{p}\\cdot\\mathbf{q}=4\\times 5\\times\\cos 60^\\circ=\\boldsymbol{10}$.</p><p>(b)</p>$$\\begin{aligned}
\\lvert \\mathbf{p}+\\mathbf{q}\\rvert ^{2} &=(\\mathbf{p}+\\mathbf{q})\\cdot(\\mathbf{p}+\\mathbf{q}) \\\\
&=\\lvert \\mathbf{p}\\rvert ^{2}+2\\mathbf{p}\\cdot\\mathbf{q}+\\lvert \\mathbf{q}\\rvert ^{2} \\\\
&=16+20+25 \\\\
&=61
\\,,
\\end{aligned}$$<p>donc $\\lvert \\mathbf{p}+\\mathbf{q}\\rvert =\\boldsymbol{\\sqrt{61}}$ $\\approx 7{,}81$.</p>` }
  ]
},
'pearson-angles': {
  title: 'Les angles et pourquoi leurs propriétés sont vraies', level: 'International GCSE · Géométrie',
  observe: `<p>Déplacez les sommets du triangle. Lisez chaque angle et la somme sous la figure. Essayez un triangle très aplati et un triangle obtus.</p>`,
  conjecture: `<ul><li>Quelle est la somme des angles intérieurs, quel que soit le triangle ?</li><li>Prolongez un côté du triangle. Que pouvez-vous dire de l’angle extérieur par rapport aux deux angles intérieurs qui ne lui sont pas adjacents ?</li><li>Écrivez ces deux idées sous forme de phrases. Devinez ensuite la somme des angles intérieurs d’un quadrilatère, et d’un pentagone.</li></ul>`,
  formalise: `<div class="thm"><p><b>Propriétés des angles.</b> (1) Les angles sur une droite ont pour somme $180^\\circ$. (2) Les angles intérieurs d’un triangle ont pour somme $180^\\circ$. (3) Un angle extérieur d’un triangle est égal à la somme des deux angles intérieurs opposés. (4) Les angles intérieurs d’un polygone à $n$ côtés ont pour somme $(n-2)\\times 180^\\circ$.</p></div>
<p><b>Preuve de (2).</b> Par le sommet $C$, traçons la parallèle à $AB$. L’angle entre cette droite et $CA$ est égal à l’angle $A$ (angles alternes-internes), et l’angle entre elle et $CB$ est égal à l’angle $B$ (angles alternes-internes). Avec l’angle $C$, ils forment un angle plat, donc $A+B+C=180^\\circ$.</p>
<p><b>Preuve de (3).</b> Soient $a$, $b$, $c$ les angles intérieurs, et prolongeons le côté voisin de $c$. L’angle extérieur $e$ et $c$ sont sur une droite, donc $e+c=180^\\circ$. Comme $a+b+c=180^\\circ$, on obtient $e=a+b$.</p>
<p><b>Preuve de (4).</b> Depuis un sommet, traçons les diagonales vers tous les sommets non adjacents. Cela découpe le polygone en $n-2$ triangles, et les angles des triangles forment exactement les angles intérieurs du polygone. La somme est donc $(n-2)\\times 180^\\circ$. Pour un polygone régulier, chaque angle extérieur vaut $\\dfrac{360^\\circ}{n}$ (les angles extérieurs ont toujours pour somme $360^\\circ$).</p>
<p><b>Réflexe d’examen.</b> Quand une question dit « justifier » (« give reasons »), écrivez chaque propriété en toutes lettres (« les angles sur une droite ont pour somme $180^\\circ$ ») à côté de l’étape qui l’utilise.</p>`,
  practice: [
  { q: `<p><b>1.</b> Dans le triangle $ABC$, l’angle $A=2x^\\circ$, l’angle $B=(x+30)^\\circ$ et l’angle $C=(3x-12)^\\circ$. Trouver (Find) $x$ et les trois angles.</p>`,
    a: `<p>Les angles d’un triangle ont pour somme $180^\\circ$ :</p>$$\\begin{aligned}
2x+x+30+3x-12=180 &\\Rightarrow 6x+18=180 \\\\
&\\Rightarrow x=27
\\end{aligned}\\,.$$<p>Donc $A=\\boldsymbol{54^\\circ}$, $B=\\boldsymbol{57^\\circ}$, $C=\\boldsymbol{69^\\circ}$. Vérification : $54+57+69=180$ ✓.</p>` },
  { q: `<p><b>2.</b> Dans le triangle $PQR$, le côté $QR$ est prolongé jusqu’en $S$. L’angle $PRS=112^\\circ$ et l’angle $QPR=65^\\circ$. Trouver l’angle $PQR$, en donnant une raison.</p>`,
    a: `<p>L’angle extérieur $PRS$ est égal à la somme des deux angles intérieurs opposés : $112^\\circ=65^\\circ+PQR$. Donc l’angle $PQR=\\boldsymbol{47^\\circ}$ (angle extérieur d’un triangle = somme des angles intérieurs opposés).</p>` },
  { q: `<p><b>3.</b> Chaque angle intérieur d’un polygone régulier mesure $156^\\circ$. Trouver le nombre de côtés.</p>`,
    a: `<p>Chaque angle extérieur vaut $180^\\circ-156^\\circ=24^\\circ$ (angles sur une droite). Les angles extérieurs de tout polygone ont pour somme $360^\\circ$, donc le nombre de côtés est $360\\div 24=\\boldsymbol{15}$. Vérification avec $(15-2)\\times 180^\\circ\\div 15=156^\\circ$ ✓.</p>` },
  { q: `<p><b>4.</b> Le triangle $ABC$ vérifie $AB=AC$. Le côté $BC$ est prolongé jusqu’en $D$ et l’angle $ACD=130^\\circ$. Trouver l’angle $BAC$. Donner une raison pour chaque étape.</p>`,
    a: `<p>Angle $ACB=180^\\circ-130^\\circ=50^\\circ$ (angles sur une droite). Angle $ABC=$ angle $ACB=50^\\circ$ (angles à la base d’un triangle isocèle). Angle</p>$$\\begin{aligned}
BAC &=180^\\circ-50^\\circ-50^\\circ \\\\
&=\\boldsymbol{80^\\circ}
\\end{aligned}$$<p>(somme des angles d’un triangle). Vérification par la propriété de l’angle extérieur : $80^\\circ+50^\\circ=130^\\circ$ ✓.</p>` }
  ]
},
'pearson-pythagoras': {
  title: 'Le théorème de Pythagore et sa réciproque', level: 'International GCSE · Géométrie',
  observe: `<p>Le triangle a pour côtés de l’angle droit $a$ et $b$ ; un carré est construit sur chaque côté. Modifiez $a$ et $b$. Lisez les aires des trois carrés dans l’affichage. Essayez $a=3$, $b=4$, puis $a=6$, $b=8$.</p>`,
  conjecture: `<ul><li>Quel lien y a-t-il entre l’aire du plus grand carré (sur l’hypoténuse) et celles des deux autres ?</li><li>Dépend-il de la taille ou de la forme du triangle ?</li><li>Si les trois carrés vérifient cette relation, le triangle est-il nécessairement rectangle ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Dans un triangle rectangle de côtés de l’angle droit $a$, $b$ et d’hypoténuse $c$, $a^{2}+b^{2}=c^{2}$. <b>Réciproque.</b> Si un triangle a des côtés vérifiant $a^{2}+b^{2}=c^{2}$, il est rectangle, l’angle droit étant opposé à $c$.</p></div>
<p><b>Preuve.</b> Prenons quatre exemplaires du triangle et disposons-les dans un carré de côté $a+b$, de sorte que leurs hypoténuses forment un carré incliné de côté $c$ au milieu. Le grand carré a pour aire $(a+b)^{2}=a^{2}+2ab+b^{2}$. C’est aussi le carré incliné plus quatre triangles : $c^{2}+4\\cdot\\tfrac12ab=c^{2}+2ab$. En égalant, $a^{2}+b^{2}=c^{2}$.</p>
<p><b>Preuve de la réciproque.</b> Soit un triangle de côtés $a$, $b$, $c$ avec $a^{2}+b^{2}=c^{2}$ ; construisons un triangle rectangle de côtés de l’angle droit $a$ et $b$. D’après le théorème, son hypoténuse $c'$ vérifie $c'^{2}=a^{2}+b^{2}=c^{2}$, donc $c'=c$. Les deux triangles ont trois côtés égaux, ils sont donc isométriques (SSS), et le triangle initial a un angle droit opposé à $c$. ∎</p>
<p><b>Triplets pythagoriciens.</b> Solutions en nombres entiers comme (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29). Les multiples d’un triplet sont des triplets.</p>`,
  practice: [
  { q: `<p><b>1.</b> Un triangle rectangle a des côtés de l’angle droit de 7 cm et 24 cm. Trouver (Find) l’hypoténuse.</p>`,
    a: `$$\\begin{aligned}
c^{2} &=7^{2}+24^{2} \\\\
&=49+576 \\\\
&=625
\\,,
\\end{aligned}$$<p>donc $c=$ <b>25 cm</b>.</p>` },
  { q: `<p><b>2.</b> Une échelle de 6,5 m de long est appuyée contre un mur vertical. Son pied est à 2,5 m du mur. À quelle hauteur sur le mur arrive-t-elle ?</p>`,
    a: `<p>L’échelle est l’hypoténuse : hauteur²</p>$$=6{,}5^{2}-2{,}5^{2}=42{,}25-6{,}25=36\\,,$$<p>donc la hauteur est <b>6 m</b>.</p>` },
  { q: `<p><b>3.</b> Montrer qu’un triangle de côtés 20 cm, 21 cm et 29 cm est rectangle (Show that).</p>`,
    a: `<p>Le plus grand côté est 29. $20^{2}+21^{2}=400+441=841$ et $29^{2}=841$. Comme $20^{2}+21^{2}=29^{2}$, la réciproque du théorème de Pythagore montre que le triangle est rectangle, l’angle droit étant opposé au côté de 29 cm ∎.</p>` },
  { q: `<p><b>4.</b> Un pavé droit mesure 3 cm sur 4 cm sur 12 cm. Trouver la longueur de la plus grande diagonale (d’un coin au coin opposé).</p>`,
    a: `<p>La diagonale de la face 3 sur 4 vaut $\\sqrt{9+16}=5$. Cette diagonale et l’arête de 12 cm sont les côtés de l’angle droit d’un triangle rectangle dont l’hypoténuse est la diagonale de l’espace : $\\sqrt{5^{2}+12^{2}}=\\sqrt{169}=$ <b>13 cm</b>. (De façon équivalente $\\sqrt{3^{2}+4^{2}+12^{2}}$.)</p>` },
  { q: `<p><b>5.</b> Un triangle isocèle a deux côtés égaux de 13 cm et une base de 10 cm. Trouver sa hauteur et son aire.</p>`,
    a: `<p>La hauteur partage la base en deux moitiés de 5 cm. Hauteur² $=13^{2}-5^{2}=169-25=144$, donc la hauteur est <b>12 cm</b>. Aire $=\\tfrac12\\times 10\\times 12=$ <b>60 $\\text{cm}^{2}$</b>.</p>` }
  ]
},
'pearson-circle-theorems': {
  title: 'Théorèmes sur le cercle : angle au centre', level: 'International GCSE · Géométrie',
  observe: `<p>Les points $A$ et $B$ sont fixes ; déplacez $P$ autour du cercle. Lisez l’angle inscrit $APB$ et l’angle au centre $AOB$. Essayez de placer $P$ sur l’arc supérieur, puis sur l’arc inférieur.</p>`,
  conjecture: `<ul><li>Comment l’angle $APB$ se compare-t-il à $AOB$ quand $P$ est sur le grand arc ?</li><li>L’angle $APB$ change-t-il quand $P$ se déplace sur le même arc ?</li><li>Que se passe-t-il quand $P$ est sur l’autre arc (le petit arc) ? Cherchez une relation entre les deux valeurs de $APB$.</li><li>Et si $AB$ était un diamètre ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> L’angle au centre d’un cercle est le double de l’angle inscrit (à la circonférence) qui intercepte le même arc. <b>Corollaires.</b> (a) Les angles inscrits dans un même segment sont égaux. (b) L’angle inscrit dans un demi-cercle est de $90^\\circ$. (c) Les angles opposés d’un quadrilatère inscrit dans un cercle (cyclic quadrilateral) ont pour somme $180^\\circ$. (d) Une tangente est perpendiculaire au rayon au point de contact.</p></div>
<p><b>Preuve</b> (pour $P$ sur le grand arc, avec $O$ à l’intérieur de l’angle $APB$). Traçons le diamètre $PQ$ passant par $O$. Le triangle $OPA$ est isocèle ($OP=OA=$ rayon), donc $\\widehat{OAP}=\\widehat{OPA}=\\alpha$. L’angle extérieur $\\widehat{AOQ}$ de ce triangle est égal à la somme des deux angles opposés : $\\widehat{AOQ}=2\\alpha$. De même, le triangle $OPB$ donne $\\widehat{BOQ}=2\\beta$, où $\\beta=\\widehat{OPB}$. En additionnant,</p>$$\\begin{aligned}
\\widehat{AOB} &=2\\alpha+2\\beta \\\\
&=2(\\alpha+\\beta) \\\\
&=2\\widehat{APB}
\\,.
\\end{aligned}$$<p>(Si $O$ n’est pas à l’intérieur de l’angle, on soustrait au lieu d’additionner.) ∎</p>
<p><b>Preuve des corollaires.</b> (a) Chacun de ces angles est la moitié du même angle au centre. (b) Quand $AB$ est un diamètre, l’angle au centre est de $180^\\circ$, donc l’angle inscrit dans le demi-cercle est de $90^\\circ$. (c) Pour $P$ sur le grand arc, $\\widehat{APB}=\\tfrac12\\widehat{AOB}$ ; pour $Q$ sur le petit arc, $\\widehat{AQB}$ est la moitié de l’angle rentrant $360^\\circ-\\widehat{AOB}$. La somme est</p>$$\\tfrac12(\\widehat{AOB}+360^\\circ-\\widehat{AOB})=180^\\circ\\,.$$<p>(d) Les points d’une tangente autres que le point de contact sont à l’extérieur du cercle, donc le point de contact est le point de la tangente le plus proche du centre ; la plus courte distance d’un point à une droite est la perpendiculaire.</p>`,
  practice: [
  { q: `<p><b>1.</b> $O$ est le centre d’un cercle et l’angle $AOB=110^\\circ$. Trouver (Find) l’angle $APB$ lorsque $P$ est sur (a) le grand arc ; (b) le petit arc.</p>`,
    a: `<p>(a) L’angle inscrit est la moitié de l’angle au centre : <b>$55^\\circ$</b>.</p><p>(b) $P$ est sur l’arc opposé, donc $APB$ et l’angle issu du grand arc sont des angles opposés d’un quadrilatère inscrit : $180^\\circ-55^\\circ=\\boldsymbol{125^\\circ}$.</p>` },
  { q: `<p><b>2.</b> $AB$ est un diamètre d’un cercle et $C$ est un point du cercle. L’angle $CAB=28^\\circ$. Trouver l’angle $ABC$. Donner des raisons.</p>`,
    a: `<p>Angle $ACB=90^\\circ$ (angle inscrit dans un demi-cercle). Angle</p>$$\\begin{aligned}
ABC &=180^\\circ-90^\\circ-28^\\circ \\\\
&=\\boldsymbol{62^\\circ}
\\end{aligned}$$<p>(somme des angles d’un triangle).</p>` },
  { q: `<p><b>3.</b> $ABCD$ est un quadrilatère inscrit dans un cercle, avec l’angle $ABC=(3x+5)^\\circ$ et l’angle $ADC=(2x+15)^\\circ$. Trouver $x$ et les deux angles.</p>`,
    a: `<p>Les angles opposés d’un quadrilatère inscrit ont pour somme $180^\\circ$ :</p>$$\\begin{aligned}
3x+5+2x+15=180 &\\Rightarrow 5x=160 \\\\
&\\Rightarrow x=32
\\,.
\\end{aligned}$$<p>Angle $ABC=\\boldsymbol{101^\\circ}$ et angle $ADC=\\boldsymbol{79^\\circ}$ (somme $180^\\circ$ ✓).</p>` },
  { q: `<p><b>4.</b> $PT$ est une tangente à un cercle de rayon 5 cm et de centre $O$, qui le touche en $T$. $OP=13$ cm. Trouver $PT$ et l’angle $OPT$ à 0,1 près.</p>`,
    a: `<p>La tangente est perpendiculaire au rayon, donc l’angle $OTP=90^\\circ$. Par le théorème de Pythagore, $PT^{2}=13^{2}-5^{2}=144$, donc $PT=$ <b>12 cm</b>. $\\sin(OPT)=\\dfrac{5}{13}$, donc l’angle $OPT=\\boldsymbol{22{,}6^\\circ}$.</p>` }
  ]
},
'pearson-simultaneous': {
  title: 'Systèmes d’équations', level: 'International GCSE · Algèbre',
  observe: `<p>Chaque droite est la représentation graphique d’une équation $y=mx+c$. Le point vert marque leur intersection. Modifiez les coefficients directeurs et les ordonnées à l’origine. Trouvez des réglages où les droites sont parallèles, et des réglages où elles sont confondues.</p>`,
  conjecture: `<ul><li>Quand deux droites se coupent-elles en un seul point ? Quels curseurs en décident ?</li><li>Quand n’y a-t-il aucune solution ? Quand y en a-t-il une infinité ?</li><li>L’abscisse du point d’intersection résout $m_{1}x+c_{1}=m_{2}x+c_{2}$. Pouvez-vous résoudre cette équation en $x$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Le système $a_{1}x+b_{1}y=k_{1}$, $a_{2}x+b_{2}y=k_{2}$ a exactement une solution si et seulement si $a_{1}b_{2}-a_{2}b_{1}\\ne 0$, à savoir $x=\\dfrac{k_{1}b_{2}-k_{2}b_{1}}{a_{1}b_{2}-a_{2}b_{1}}$, $y=\\dfrac{a_{1}k_{2}-a_{2}k_{1}}{a_{1}b_{2}-a_{2}b_{1}}$. Si cette quantité est nulle, les droites sont parallèles : soit aucune solution, soit une infinité (droites confondues).</p></div>
<p><b>Preuve.</b> Multiplions la première équation par $b_{2}$, la seconde par $b_{1}$, et soustrayons : $(a_{1}b_{2}-a_{2}b_{1})x=k_{1}b_{2}-k_{2}b_{1}$. Si la parenthèse est non nulle, cela donne $x$. En multipliant la première équation par $a_{2}$, la seconde par $a_{1}$ et en soustrayant, on obtient $(a_{1}b_{2}-a_{2}b_{1})y=a_{1}k_{2}-a_{2}k_{1}$, ce qui donne $y$. Ces valeurs vérifient les deux équations (par substitution), donc la solution existe et est unique. Si la parenthèse est nulle, les coefficients directeurs $-\\dfrac{a}{b}$ sont égaux et les droites sont parallèles. ∎</p>
<p><b>Méthodes.</b> <em>Substitution</em> : résoudre une équation pour une variable et la substituer. <em>Élimination</em> : additionner ou soustraire des multiples des équations pour supprimer une variable. Pour une droite et une courbe, substituez la droite dans la courbe et résolvez l’équation du second degré obtenue : le discriminant indique si la droite coupe la courbe, la touche ou la manque.</p>`,
  practice: [
  { q: `<p><b>1.</b> Résoudre (Solve) $3x+2y=16$ et $x-y=2$.</p>`,
    a: `<p>D’après la seconde, $x=y+2$. Substituons :</p>$$\\begin{aligned}
3(y+2)+2y=16 &\\Rightarrow 5y=10 \\\\
&\\Rightarrow y=2
\\,,
\\end{aligned}$$<p>$x=4$. Vérification : $12+4=16$ ✓, $4-2=2$ ✓. <b>$x=4$, $y=2$</b>.</p>` },
  { q: `<p><b>2.</b> Résoudre $2x+3y=12$ et $5x-2y=11$.</p>`,
    a: `<p>Multiplions la première par 2 : $4x+6y=24$. Multiplions la seconde par 3 : $15x-6y=33$. Additionnons : $19x=57$, $x=3$. Puis $6+3y=12$, $y=2$. Vérification : $15-4=11$ ✓. <b>$x=3$, $y=2$</b>.</p>` },
  { q: `<p><b>3.</b> Les billets d’un spectacle coûtent 8000 Ar pour un adulte et 5000 Ar pour un enfant. 120 billets ont été vendus pour un total de 795 000 Ar. Combien de billets adultes ont été vendus ?</p>`,
    a: `<p>Soit $a$ adultes et $c$ enfants : $a+c=120$ et $8000a+5000c=795$ 000, soit $8a+5c=795$. En substituant $c=120-a$ :</p>$$\\begin{aligned}
8a+600-5a=795 &\\Rightarrow 3a=195 \\\\
&\\Rightarrow a=\\boldsymbol{65}
\\end{aligned}$$<p>(et $c=55$). Vérification : $520+275=795$ ✓.</p>` },
  { q: `<p><b>4.</b> Résoudre $y=x+1$ et $x^{2}+y^{2}=25$.</p>`,
    a: `<p>Substituons :</p>$$\\begin{aligned}
x^{2}+(x+1)^{2}=25 &\\Rightarrow 2x^{2}+2x-24=0 \\\\
&\\Rightarrow x^{2}+x-12=0 \\\\
&\\Rightarrow(x+4)(x-3)=0
\\end{aligned}\\,.$$<p>Donc $x=-4$, $y=-3$ ou $x=3$, $y=4$. Vérification de (3, 4) : $9+16=25$ ✓. Solutions : <b>$(-4,-3)$ et (3, 4)</b>.</p>` },
  { q: `<p><b>5.</b> La droite $y=x+k$ et la courbe $y=x^{2}-3x+5$ se rencontrent en des points dont les abscisses vérifient une équation du second degré. (a) Trouver cette équation. (b) Trouver la valeur de $k$ pour laquelle la droite est tangente à la courbe, ainsi que le point de contact. (c) Donner (State) les valeurs de $k$ pour lesquelles la droite ne rencontre pas la courbe.</p>`,
    a: `<p>(a)</p>$$\\begin{aligned}
x+k=x^{2}-3x+5 &\\Rightarrow\\boldsymbol{x^{2}-4x+(5-k)=0}
\\,.
\\end{aligned}$$<p>(b) Tangente quand le discriminant est nul :</p>$$\\begin{aligned}
16-4(5-k)=4k-4=0 &\\Rightarrow\\boldsymbol{k=1}
\\,.
\\end{aligned}$$<p>Alors $x^{2}-4x+4=0$, $x=2$, $y=3$ : le point de contact est <b>(2, 3)</b>. Vérification sur la courbe : $4-6+5=3$ ✓.</p><p>(c) Pas d’intersection quand $4k-4<0$, soit <b>$k<1$</b>.</p>` }
  ]
},
'pearson-circle-line': {
  title: 'Cercles et droites en coordonnées', level: 'A level · Pure · Géométrie analytique',
  observe: `<p>Le cercle a pour centre $(h,k)$ et pour rayon $r$ ; la droite est $y=mx+c$. Déplacez la droite jusqu’à ce qu’elle touche tout juste le cercle. Lisez la distance du centre à la droite et comparez-la au rayon.</p>`,
  conjecture: `<ul><li>Quand la droite coupe-t-elle le cercle deux fois, le touche-t-elle, ou le manque-t-elle ? Comparez la distance au centre avec $r$.</li><li>Au point de contact, quel angle la tangente forme-t-elle avec le rayon ?</li><li>Voyez-vous un lien avec le discriminant de l’équation obtenue en substituant la droite dans l’équation du cercle ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> (1) Le cercle de centre $(h,k)$ et de rayon $r$ a pour équation $(x-h)^{2}+(y-k)^{2}=r^{2}$. (2) La droite $y=mx+c$ le rencontre en deux points, en un point (tangente) ou en aucun selon que la distance $d=\\dfrac{\\lvert mh-k+c\\rvert }{\\sqrt{1+m^{2}}}$ du centre à la droite est inférieure à, égale à ou supérieure à $r$. (3) La tangente en un point $T$ est perpendiculaire au rayon passant par $T$.</p></div>
<p><b>Preuve.</b> (1) Un point $(x,y)$ est sur le cercle exactement quand sa distance au centre est $r$ ; on élève au carré la formule de la distance. (2) Abaissons la perpendiculaire du centre à la droite. En $x=h$, l’écart vertical entre le centre et la droite est $\\lvert mh+c-k\\rvert $. La distance perpendiculaire est cet écart multiplié par $\\cos\\varphi$, où $\\varphi$ est l’angle de la droite avec l’horizontale, $\\tan\\varphi=m$, donc $\\cos\\varphi=\\dfrac{1}{\\sqrt{1+m^{2}}}$ ; cela donne $d$. Le point de la droite le plus proche du centre est le pied de la perpendiculaire. Si $d<r$, ce point est à l’intérieur du cercle et la droite sort du cercle des deux côtés ; si $d=r$, il est sur le cercle et tout autre point de la droite est plus éloigné (à l’extérieur) ; si $d>r$, tous les points sont à l’extérieur. (3) C’est le cas $d=r$ : le point de contact est le pied de la perpendiculaire issue du centre. ∎</p>
<p><b>Test algébrique.</b> Substituons $y=mx+c$ dans l’équation :</p>$$(1+m^{2})x^{2}+2(m(c-k)-h)x+h^{2}+(c-k)^{2}-r^{2}=0\\,.$$<p>Son discriminant est positif, nul ou négatif exactement dans les trois cas ci-dessus. <b>Forme générale.</b> $x^{2}+y^{2}+2gx+2fy+c=0$ a pour centre $(-g,-f)$ et pour rayon $\\sqrt{g^{2}+f^{2}-c}$ (lorsque cette quantité est réelle et positive).</p>`,
  practice: [
  { q: `<p><b>1.</b> Un cercle a pour équation $x^{2}+y^{2}-6x+4y-12=0$. Trouver (Find) son centre et son rayon.</p>`,
    a: `<p>On complète les carrés :</p>$$(x-3)^{2}-9+(y+2)^{2}-4-12=0\\Rightarrow(x-3)^{2}+(y+2)^{2}=25\\,.$$<p>Centre <b>$(3,-2)$</b>, rayon <b>5</b>.</p>` },
  { q: `<p><b>2.</b> Les points $A(1,2)$ et $B(7,10)$ sont les extrémités d’un diamètre d’un cercle. Trouver l’équation du cercle.</p>`,
    a: `<p>Centre = milieu de $AB=(4,6)$. Rayon</p>$$=\\tfrac12AB=\\tfrac12\\sqrt{6^{2}+8^{2}}=\\tfrac12\\times 10=5\\,.$$<p>Équation : <b>$(x-4)^{2}+(y-6)^{2}=25$</b>. Vérification avec $A$ : $9+16=25$ ✓.</p>` },
  { q: `<p><b>3.</b> Trouver l’équation de la tangente au cercle $x^{2}+y^{2}=25$ au point (3, 4).</p>`,
    a: `<p>Le rayon de (0, 0) à (3, 4) a pour pente $\\dfrac{4}{3}$. La tangente est perpendiculaire, de pente $-\\dfrac{3}{4}$. Équation :</p>$$\\begin{aligned}
y-4=-(\\frac{3}{4})(x-3) &\\Rightarrow 4y-16=-3x+9 \\\\
&\\Rightarrow \\boldsymbol{3x+4y=25}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>4.</b> La droite $y=x+k$ et le cercle $x^{2}+y^{2}=8$. Trouver les valeurs de $k$ pour lesquelles la droite est tangente, et l’intervalle de valeurs de $k$ pour lesquelles elle coupe le cercle en deux points.</p>`,
    a: `<p>Substituons :</p>$$\\begin{aligned}
x^{2}+(x+k)^{2}=8 &\\Rightarrow 2x^{2}+2kx+k^{2}-8=0
\\,.
\\end{aligned}$$<p>Discriminant : $4k^{2}-8(k^{2}-8)=64-4k^{2}$. Tangente quand $64-4k^{2}=0$ : <b>$k=\\pm 4$</b>. Deux points quand $64-4k^{2}>0$ : <b>$-4<k<4$</b>. (Vérification avec la distance : $\\dfrac{\\lvert k\\rvert }{\\sqrt{2}}=2\\sqrt{2}\\Rightarrow\\lvert k\\rvert =4$ ✓.)</p>` },
  { q: `<p><b>5.</b> La droite $y=2x-5$ coupe le cercle $x^{2}+y^{2}=25$ en $P$ et $Q$. Trouver les coordonnées de $P$ et $Q$ et la longueur de la corde $PQ$.</p>`,
    a: `<p>Substituons :</p>$$\\begin{aligned}
x^{2}+(2x-5)^{2}=25 &\\Rightarrow 5x^{2}-20x=0 \\\\
&\\Rightarrow x=0
\\end{aligned}$$<p>ou 4. Les points sont <b>$(0,-5)$</b> et <b>(4, 3)</b> (vérification : $16+9=25$ ✓).</p>$$\\begin{aligned}
PQ &=\\sqrt{4^{2}+8^{2}} \\\\
&=\\sqrt{80} \\\\
&=\\boldsymbol{4\\sqrt{5}}
\\end{aligned}$$<p>$\\approx 8{,}94$. Vérification : la distance du centre à la droite $2x-y-5=0$ est $\\dfrac{5}{\\sqrt{5}}=\\sqrt{5}$, et la demi-corde est $\\sqrt{25-5}=\\sqrt{20}=2\\sqrt{5}$ ✓.</p>` }
  ]
},
'pearson-triangle-area': {
  title: 'Aire d’un triangle, loi des sinus et relèvements', level: 'International GCSE · Trigonométrie',
  observe: `<p>Fixez les deux côtés $a$ et $b$ et l’angle $C$ compris entre eux. Lisez l’aire dans l’affichage. Fixez $a=8$ et $b=6$, et faites passer $C$ de $20^\\circ$ à $160^\\circ$. Notez la valeur de $C$ pour laquelle l’aire est maximale.</p>`,
  conjecture: `<ul><li>Pour $a=8$, $b=6$ et $C=90^\\circ$, quelle est l’aire ? Pouvez-vous obtenir une formule en $a$, $b$ et $C$ ?</li><li>Les aires pour $C=30^\\circ$ et $C=150^\\circ$ sont égales. Pourquoi ?</li><li>Regardez les trois rapports $\\dfrac{a}{\\sin A}$, $\\dfrac{b}{\\sin B}$, $\\dfrac{c}{\\sin C}$. Que constatez-vous ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Dans un triangle de côtés $a$, $b$, $c$ opposés aux angles $A$, $B$, $C$ : Aire $=\\tfrac12ab\\sin C$, et $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}$. De plus $c^{2}=a^{2}+b^{2}-2ab\\cos C$.</p></div>
<p><b>Preuve.</b> Traçons la hauteur $h$ issue de $A$ sur la droite $BC$. Dans le triangle rectangle formé avec le côté $b$, $h=b\\sin C$ (cela reste vrai pour $C$ obtus, puisque $\\sin(180^\\circ-C)=\\sin C$). Aire $=\\tfrac12\\times$ base × hauteur $=\\tfrac12a\\cdot b\\sin C$. La même hauteur, vue depuis le triangle de côté $c$, donne $h=c\\sin B$. Donc $b\\sin C=c\\sin B$, soit $\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}$ ; en recommençant avec une autre hauteur, on obtient le troisième rapport. ∎</p>
<p><b>Relèvements (bearings).</b> Un relèvement est un angle mesuré dans le sens des aiguilles d’une montre à partir du nord, écrit avec trois chiffres (par ex. $040^\\circ$). Le relèvement de $A$ depuis $B$ et celui de $B$ depuis $A$ diffèrent de $180^\\circ$. Tracez une ligne nord en chaque point et utilisez « les angles co-intérieurs ont pour somme $180^\\circ$ » ou « les angles alternes-internes sont égaux » pour trouver les angles du triangle.</p>`,
  practice: [
  { q: `<p><b>1.</b> Trouver (Find) l’aire d’un triangle ayant deux côtés de 8 cm et 11 cm et un angle compris de $37^\\circ$. Donner la réponse avec 3 chiffres significatifs.</p>`,
    a: `<p>Aire</p>$$\\begin{aligned}
 &=\\tfrac12\\times 8\\times 11\\times\\sin 37^\\circ \\\\
&=44\\times 0{,}60182 \\\\
&=
\\end{aligned}$$<p><b>26,5 $\\text{cm}^{2}$</b>.</p>` },
  { q: `<p><b>2.</b> Dans le triangle $ABC$, $AB=12$ cm, l’angle $A=48^\\circ$ et l’angle $B=71^\\circ$. Trouver $BC$.</p>`,
    a: `<p>Angle $C=180^\\circ-48^\\circ-71^\\circ=61^\\circ$. $BC$ est opposé à $A$ et $AB$ est opposé à $C$ : $\\dfrac{BC}{\\sin 48^\\circ}=\\dfrac{12}{\\sin 61^\\circ}$. $BC=12\\times\\dfrac{0{,}74314}{0{,}87462}=$ <b>10,2 cm</b>.</p>` },
  { q: `<p><b>3.</b> Un navire quitte le port $P$ et parcourt 15 km au relèvement $040^\\circ$ jusqu’en $Q$. Il parcourt ensuite 20 km au relèvement $110^\\circ$ jusqu’en $R$. Trouver (a) la distance $PR$ ; (b) le relèvement de $R$ depuis $P$.</p>`,
    a: `<p>(a) Le relèvement de $P$ depuis $Q$ est $040^\\circ+180^\\circ=220^\\circ$. Le navire vire au $110^\\circ$, donc l’angle $PQR=220^\\circ-110^\\circ=110^\\circ$. Loi des cosinus :</p>$$\\begin{aligned}
PR^{2} &=15^{2}+20^{2}-2\\times 15\\times 20\\times\\cos 110^\\circ \\\\
&=625+600\\times 0{,}34202 \\\\
&=830{,}2
\\,,
\\end{aligned}$$<p>donc $PR=$ <b>28,8 km</b>.</p><p>(b) Loi des sinus : $\\dfrac{\\sin(QPR)}{20}=\\dfrac{\\sin 110^\\circ}{28{,}81}$, donc</p>$$\\begin{aligned}
\\sin(QPR) &=20\\times\\dfrac{0{,}93969}{28{,}813} \\\\
&=0{,}6523
\\,,
\\end{aligned}$$<p>angle $QPR=40{,}7^\\circ$ (aigu, car il est opposé au côté le plus court $20<28{,}8$ et ne peut pas être obtus). Le relèvement de $R$ depuis $P$ est $040^\\circ+40{,}7^\\circ=\\boldsymbol{081^\\circ}$ au degré près.</p>` },
  { q: `<p><b>4.</b> Un triangle a des côtés de 10 cm et 12 cm et une aire de 30 $\\text{cm}^{2}$. Trouver les deux mesures possibles de l’angle compris entre ces côtés.</p>`,
    a: `$$\\begin{aligned}
\\tfrac12\\times 10\\times 12\\times\\sin\\theta=30 &\\Rightarrow 60\\sin\\theta=30 \\\\
&\\Rightarrow\\sin\\theta=\\tfrac12
\\end{aligned}\\,.$$<p>Donc <b>$\\theta=30^\\circ$ ou $\\theta=150^\\circ$</b>.</p>` }
  ]
},
'pearson-normal': {
  title: 'La loi normale', level: 'A level · Statistiques',
  observe: `<p>La courbe représente $X$ ~ $N(\\mu,\\sigma^{2})$. L’aire colorée est la probabilité que $X$ soit compris entre « from » et « to ». Fixez $\\mu=50$, $\\sigma=10$, from $=40$, to $=60$. Changez ensuite $\\sigma$ en gardant les mêmes bornes. Puis fixez from $=\\mu-\\sigma$ et to $=\\mu+\\sigma$ pour plusieurs valeurs différentes de $\\mu$ et $\\sigma$.</p>`,
  conjecture: `<ul><li>Comment l’aire colorée change-t-elle quand $\\sigma$ diminue, les bornes restant fixes ?</li><li>Quelle est la probabilité à moins d’un $\\sigma$ de $\\mu$ ? Dépend-elle de $\\mu$ et de $\\sigma$ ?</li><li>Quelle est la probabilité à moins de deux $\\sigma$, et à moins de trois $\\sigma$ ?</li><li>Pourquoi la réponse pourrait-elle dépendre seulement du nombre de $\\sigma$ qui séparent les bornes de $\\mu$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème (standardisation, ou centrage-réduction).</b> Si $X$ ~ $N(\\mu,\\sigma^{2})$ avec $\\sigma>0$, alors $Z=\\dfrac{X-\\mu}{\\sigma}$ ~ $N(0,1)$, et</p>$$P(a<X<b)=\\Phi(\\frac{b-\\mu}{\\sigma})-\\Phi(\\frac{a-\\mu}{\\sigma})\\,,$$<p>où $\\Phi(z)=P(Z<z)$. Par symétrie, $\\Phi(-z)=1-\\Phi(z)$. Approximativement, $P(\\lvert X-\\mu\\rvert <\\sigma)=0{,}6827$, $P(\\lvert X-\\mu\\rvert <2\\sigma)=0{,}9545$, $P(\\lvert X-\\mu\\rvert <3\\sigma)=0{,}9973$.</p></div>
<p><b>Preuve.</b></p>$$P(a<X<b)=\\int_{a}^{b}(\\frac{1}{\\sigma\\sqrt{2\\pi}})e^{-\\frac{(x-\\mu)^{2}}{2\\sigma^{2}}}\\mathrm{d}x\\,.$$<p>Posons $z=\\dfrac{x-\\mu}{\\sigma}$, $\\mathrm{d}x=\\sigma\\mathrm{d}z$ : l’intégrale devient $\\int_{\\frac{a-\\mu}{\\sigma}}^{\\frac{b-\\mu}{\\sigma}}(\\frac{1}{\\sqrt{2\\pi}})e^{-\\frac{z^{2}}{2}}\\mathrm{d}z$, qui est l’aire sous la courbe standard entre ces bornes. La symétrie vient du fait que la densité est une fonction paire de $z$. Enfin</p>$$\\begin{aligned}
P(\\lvert Z\\rvert <1) &=\\Phi(1)-\\Phi(-1) \\\\
&=2\\Phi(1)-1 \\\\
&=2(0{,}8413)-1 \\\\
&=0{,}6827
\\,,
\\end{aligned}$$<p>et de même pour 2 et 3. ∎</p>
<p><b>Calculatrice.</b> Utilisez « normal cdf » (NormalFRép) avec la borne inférieure, la borne supérieure, $\\mu$ et $\\sigma$ (l’écart type, pas la variance). Pour les problèmes inverses, utilisez « inverse normal » (FracNormale). Valeurs utiles : $\\Phi(1)=0{,}8413$, $\\Phi(1{,}5)=0{,}9332$, $\\Phi(1{,}645)=0{,}95$, $\\Phi(2)=0{,}9772$.</p>`,
  practice: [
  { q: `<p><b>1.</b> $X$ ~ $N(50,10^{2})$. Trouver (Find) (a) $P(X<65)$ ; (b) $P(40<X<65)$.</p>`,
    a: `<p>(a) $z=\\dfrac{65-50}{10}=1{,}5$, donc P $=\\Phi(1{,}5)=\\boldsymbol{0{,}9332}$.</p><p>(b) $z$ de $\\dfrac{40-50}{10}=-1$ à 1,5 :</p>$$\\begin{aligned}
\\Phi(1{,}5)-\\Phi(-1) &=0{,}9332-(1-0{,}8413) \\\\
&=0{,}9332-0{,}1587 \\\\
&= \\boldsymbol{0{,}7745}
\\,.
\\end{aligned}$$<p>(Vérification avec la figure : $\\mu=50$, $\\sigma=10$, from $=40$, to $=65$ donne 0,7745.)</p>` },
  { q: `<p><b>2.</b> La taille des élèves est modélisée par $N(170,8^{2})$ cm. Trouver la probabilité qu’un élève choisi au hasard mesure plus de 182 cm.</p>`,
    a: `<p>$z=\\dfrac{182-170}{8}=1{,}5$.</p>$$\\begin{aligned}
P(X>182) &=1-\\Phi(1{,}5) \\\\
&=1-0{,}9332 \\\\
&=\\boldsymbol{0{,}0668}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>3.</b> La masse d’un paquet de riz suit $N(250,4^{2})$ g. Les 5 % de paquets les plus légers sont rejetés. Trouver la masse en dessous de laquelle un paquet est rejeté.</p>`,
    a: `<p>On cherche $m$ tel que $P(X<m)=0{,}05$. $\\Phi(z)=0{,}05$ donne $z=-1{,}645$ (par symétrie avec $\\Phi(1{,}645)=0{,}95$). Donc</p>$$\\begin{aligned}
m &=250-1{,}645\\times 4 \\\\
&=250-6{,}58 \\\\
&=
\\end{aligned}$$<p><b>243,4 g</b> (à 0,1 près).</p>` },
  { q: `<p><b>4.</b> $X$ ~ $N(\\mu,\\sigma^{2})$ avec $P(X<20)=0{,}1587$ et $P(X<50)=0{,}9332$. Trouver $\\mu$ et $\\sigma$.</p>`,
    a: `<p>D’après les tables, $\\Phi(-1)=0{,}1587$ et $\\Phi(1{,}5)=0{,}9332$, donc $\\dfrac{20-\\mu}{\\sigma}=-1$ et $\\dfrac{50-\\mu}{\\sigma}=1{,}5$. Soustrayons : $\\dfrac{30}{\\sigma}=2{,}5\\Rightarrow\\boldsymbol{\\sigma=12}$. Alors $\\mu=20+12=\\boldsymbol{32}$. Vérification : $\\dfrac{50-32}{12}=1{,}5$ ✓.</p>` }
  ]
},
'pearson-differentiation': {
  title: 'Tangentes, normales et points stationnaires', level: 'A level · Pure · Dérivation',
  observe: `<p>Choisissez $f(x)=x^{2}$ et faites glisser $x_{0}$ de $-3$ à 3 avec $h$ très petit (par exemple 0,05). Lisez la pente de la tangente pour chaque $x_{0}$. Faites de même pour $\\dfrac{x^{3}}{4}$ et pour $\\sin x$. Trouvez les $x_{0}$ où la tangente est horizontale.</p>`,
  conjecture: `<ul><li>Pour $x^{2}$, quelle est la pente de la tangente sous forme de formule en $x_{0}$ ?</li><li>Où la tangente est-elle horizontale pour $\\sin x$ dans cette fenêtre ? Que fait la courbe à cet endroit ?</li><li>La normale est perpendiculaire à la tangente. Si la pente de la tangente est $m$, devinez la pente de la normale.</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Si $f$ est dérivable en $a$, la tangente à $y=f(x)$ en $x=a$ est $y-f(a)=f'(a)(x-a)$, et (si $f'(a)\\ne 0$) la normale est $y-f(a)=-(\\frac{1}{f'(a)})(x-a)$. De plus, si deux droites ont pour pentes $m_{1}$, $m_{2}$, alors elles sont perpendiculaires si et seulement si $m_{1}m_{2}=-1$.</p></div>
<p><b>Preuve.</b> La tangente est la droite passant par $(a,f(a))$ de pente $f'(a)$ (la limite des pentes des sécantes). Pour des droites perpendiculaires : les vecteurs directeurs $(1,m_{1})$ et $(1,m_{2})$ sont perpendiculaires si et seulement si leur produit scalaire est nul : $1+m_{1}m_{2}=0$. ∎</p>
<p><b>À partir de la définition.</b> Pour $f(x)=x^{2}$ :</p>$$\\dfrac{f(x+h)-f(x)}{h}=2x+h\\to 2x\\,.$$<p>Plus généralement $\\dfrac{\\mathrm{d}}{\\mathrm{d}x}(ax^{n})=anx^{n-1}$.</p>
<p><b>Points stationnaires.</b> Résolvez $f'(x)=0$. La fonction est croissante là où $f'>0$, décroissante là où $f'<0$. En un point stationnaire, $f''<0$ indique un maximum et $f''>0$ un minimum ; si $f''=0$, examinez le signe de $f'$ de chaque côté.</p>`,
  practice: [
  { q: `<p><b>1.</b> La courbe $C$ a pour équation $y=x^{2}-4x+1$. Trouver (Find) les équations de la tangente et de la normale à $C$ au point d’abscisse $x=3$.</p>`,
    a: `<p>$y(3)=9-12+1=-2$. $y'=2x-4=2$ en $x=3$. Tangente :</p>$$\\begin{aligned}
y+2=2(x-3) &\\Rightarrow\\boldsymbol{y=2x-8}
\\,.
\\end{aligned}$$<p>Normale : pente $-\\tfrac12$ :</p>$$\\begin{aligned}
y+2=-\\tfrac12(x-3) &\\Rightarrow\\boldsymbol{y=-\\tfrac12x-\\tfrac12}
\\,,
\\end{aligned}$$<p>ou $x+2y+1=0$.</p>` },
  { q: `<p><b>2.</b> Trouver les coordonnées du point de la courbe $y=x^{2}$ où la tangente est parallèle à la droite $y=6x+1$.</p>`,
    a: `<p>Parallèle signifie pente 6 : $2x=6\\Rightarrow x=3$, $y=9$. Le point est <b>(3, 9)</b>.</p>` },
  { q: `<p><b>3.</b> $f(x)=2x^{3}-9x^{2}+12x$. (a) Trouver les points stationnaires et déterminer leur nature. (b) Donner (State) les valeurs de $x$ pour lesquelles $f$ est croissante.</p>`,
    a: `<p>(a)</p>$$\\begin{aligned}
f'(x) &=6x^{2}-18x+12 \\\\
&=6(x-1)(x-2)
\\end{aligned}\\,.$$<p>Stationnaire en $x=1$ : $f=2-9+12=5$ ; et en $x=2$ : $f=16-36+24=4$. $f''=12x-18$ : $f''(1)=-6<0$ donc <b>(1, 5) est un maximum local</b> ; $f''(2)=6>0$ donc <b>(2, 4) est un minimum local</b>.</p><p>(b) $f'>0$ quand $(x-1)(x-2)>0$ : <b>$x<1$ ou $x>2$</b>.</p>` },
  { q: `<p><b>4.</b> La droite $y=3x-1$ touche la courbe $y=x^{2}+px+q$ au point d’abscisse $x=2$. Trouver $p$ et $q$.</p>`,
    a: `<p>Les pentes coïncident en $x=2$ : $2(2)+p=3\\Rightarrow\\boldsymbol{p=-1}$. Les valeurs de $y$ coïncident : la droite donne $3(2)-1=5$, la courbe donne $4-2+q=2+q$, donc <b>$q=3$</b>. Vérification : $y=x^{2}-x+3$ rencontre $y=3x-1$ là où $x^{2}-4x+4=(x-2)^{2}=0$, une racine double ✓.</p>` }
  ]
},
'pearson-transformations': {
  title: 'Transformations et vecteurs', level: 'International GCSE · Géométrie',
  observe: `<p>Le triangle $ABC$ (bleu) a pour sommets $A(1,1)$, $B(4,1)$ et $C(1,3)$. Choisissez une transformation et lisez dans l’affichage où va chaque sommet. Commencez par la translation de vecteur colonne (3, 2), et modifiez les deux curseurs.</p><p>Essayez ensuite chaque réflexion et chaque rotation. Enfin, choisissez l’agrandissement et fixez le rapport à 2, puis à 0,5, puis à $-1$.</p>`,
  conjecture: `<ul><li>Pour une translation de vecteur $(p,q)$, comment les coordonnées d’un point changent-elles ?</li><li>Que deviennent les coordonnées par réflexion par rapport à l’axe des $x$ ? Par rapport à la droite $y=x$ ?</li><li>Pour une rotation de $90^\\circ$ dans le sens inverse des aiguilles d’une montre autour de $O$, devinez l’image de $(x,y)$. Vérifiez-la avec $A$, $B$ et $C$.</li><li>Quand le rapport est 2, que deviennent les longueurs ? Et l’aire du triangle (3 $\\text{unités}^{2}$) ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> L’image du point $(x,y)$ est :<br>• translation de vecteur colonne $(p,q)$ : $(x+p,y+q)$ ;<br>• réflexion par rapport à l’axe des $x$ : $(x,-y)$ ; par rapport à l’axe des $y$ : $(-x,y)$ ; par rapport à $y=x$ : $(y,x)$ ; par rapport à $y=-x$ : $(-y,-x)$ ;<br>• rotation autour de l’origine de $90^\\circ$ dans le sens inverse des aiguilles d’une montre : $(-y,x)$ ; de $180^\\circ$ : $(-x,-y)$ ; de $90^\\circ$ dans le sens des aiguilles d’une montre : $(y,-x)$ ;<br>• agrandissement de centre l’origine et de rapport $k$ : $(kx,ky)$. Les longueurs sont multipliées par $\\lvert k\\rvert $ et les aires par $k^{2}$.<br>Les translations, réflexions et rotations donnent des figures isométriques (congruent) ; les agrandissements donnent des figures semblables.</p></div>
<p><b>Preuve (rotation).</b> Écrivons le point sous la forme $(x,y)=\\rho(\\cos\\varphi,\\sin\\varphi)$, où $\\rho$ est sa distance à $O$. Une rotation de $90^\\circ$ dans le sens inverse des aiguilles d’une montre ajoute $90^\\circ$ à l’angle et conserve la distance :</p>$$\\begin{aligned}
\\rho(\\cos(\\varphi+90^\\circ),\\sin(\\varphi+90^\\circ)) \\\\
&=\\rho(-\\sin\\varphi,\\cos\\varphi) \\\\
&=(-y,x)
\\end{aligned}\\,.$$<p>La rotation de $90^\\circ$ dans le sens des aiguilles d’une montre l’annule : $(y,-x)$.</p>
<p><b>Preuve (réflexion par rapport à $y=x$, et agrandissement).</b> Le miroir $y=x$ est la médiatrice du segment joignant $(x,y)$ à $(y,x)$ : le milieu $(\\frac{x+y}{2},\\frac{x+y}{2})$ est sur la droite, et le segment a pour pente $-1$, perpendiculaire à la droite. Pour un agrandissement, chaque vecteur position est multiplié par $k$, donc la distance entre deux points (la longueur de la différence de leurs vecteurs position) est multipliée par $\\lvert k\\rvert $. Un triangle de base $b$ et de hauteur $h$ devient un triangle de base $\\lvert k\\rvert b$ et de hauteur $\\lvert k\\rvert h$, donc son aire est multipliée par $k^{2}$. ∎</p>
<p><b>Vecteurs.</b> Le vecteur de $A(x_{1},y_{1})$ à $B(x_{2},y_{2})$ est <b>AB</b> $=(x_{2}-x_{1},y_{2}-y_{1})$ et sa longueur est $\\sqrt{(x_{2}-x_{1})^{2}+(y_{2}-y_{1})^{2}}$. <b>Réflexe d’examen.</b> « Décrire complètement (Describe fully) » exige le <em>type</em> et tous ses éléments : une translation demande le vecteur colonne ; une réflexion l’équation de l’axe du miroir ; une rotation le centre, l’angle et le sens ; un agrandissement le centre et le rapport.</p>`,
  practice: [
  { q: `<p><b>1.</b> Le point $A$ est (2, 3). Écrire (Write down) les coordonnées de l’image de $A$ par<br>(a) une translation de vecteur $(-4,1)$ ;<br>(b) une réflexion par rapport à l’axe des $x$ ;<br>(c) une réflexion par rapport à la droite $y=x$ ;<br>(d) une rotation de $90^\\circ$ dans le sens inverse des aiguilles d’une montre autour de $O$ ;<br>(e) un agrandissement de centre $O$ et de rapport $-2$.</p>`,
    a: `<p>(a) $(2-4,3+1)=\\boldsymbol{(-2,4)}$. (b) <b>$(2,-3)$</b>. (c) <b>(3, 2)</b>. (d) $(-y,x)=\\boldsymbol{(-3,2)}$. (e)</p>$$(-2\\times 2,-2\\times 3)=\\boldsymbol{(-4,-6)}\\,.$$` },
  { q: `<p><b>2.</b> Le triangle $ABC$ a pour sommets $A(1,1)$, $B(4,1)$ et $C(1,3)$. Son image a pour sommets $A'(-1,-1)$, $B'(-1,-4)$ et $C'(-3,-1)$. Décrire complètement la transformation unique.</p>`,
    a: `<p>L’image a la même taille, c’est donc une réflexion ou une rotation. L’application envoie $(1,1)\\to(-1,-1)$, $(4,1)\\to(-1,-4)$, $(1,3)\\to(-3,-1)$ : dans chaque cas $(x,y)\\to(-y,-x)$. C’est une <b>réflexion par rapport à la droite $y=-x$</b>. (Une rotation conserverait l’orientation de $A$, $B$, $C$ ; ici l’ordre est inversé, ce qui confirme une réflexion.)</p>` },
  { q: `<p><b>3.</b> Un triangle $T$ a une aire de 12 $\\text{cm}^{2}$. (a) Il est agrandi avec un rapport de 2,5. Trouver l’aire de l’image. (b) Un autre agrandissement envoie $T$ sur un triangle d’aire 108 $\\text{cm}^{2}$. Trouver le rapport, sachant qu’il est positif.</p>`,
    a: `<p>(a) Rapport d’aires $=2{,}5^{2}=6{,}25$, donc l’aire est $12\\times 6{,}25=$ <b>75 $\\text{cm}^{2}$</b>.</p><p>(b) $k^{2}=\\dfrac{108}{12}=9$, donc $k=\\boldsymbol{3}$ (en prenant la valeur positive).</p>` },
  { q: `<p><b>4.</b> Les points sont $A(1,2)$ et $B(5,5)$.<br>(a) Écrire <b>AB</b> sous forme de vecteur colonne.<br>(b) Trouver la longueur $AB$.<br>(c) Le point $C$ est tel que <b>AC</b> $=2$<b>AB</b>. Trouver les coordonnées de $C$.<br>(d) Trouver les coordonnées du milieu de $AB$.</p>`,
    a: `<p>(a) <b>AB</b> $=(5-1,5-2)=$ <b>(4, 3)</b>.</p><p>(b) $AB=\\sqrt{16+9}=\\boldsymbol{5}$.</p><p>(c) <b>AC</b> $=(8,6)$, donc $C=(1+8,2+6)=$ <b>(9, 8)</b>.</p><p>(d) Milieu $=(\\frac{1+5}{2},\\frac{2+5}{2})=$ <b>(3 ; 3,5)</b>.</p>` },
  { q: `<p><b>5.</b> Le point $P(3,1)$ subit une rotation de $90^\\circ$ dans le sens des aiguilles d’une montre autour de $O$, puis son image est réfléchie par rapport à l’axe des $y$.<br>(a) Trouver la position finale de $P$.<br>(b) Montrer que (Show that) la composée de ces deux transformations, appliquée à un point quelconque $(x,y)$, est la réflexion par rapport à la droite $y=-x$.</p>`,
    a: `<p>(a) $90^\\circ$ dans le sens des aiguilles d’une montre : $(x,y)\\to(y,-x)$, donc $(3,1)\\to(1,-3)$. Réflexion par rapport à l’axe des $y$ : $(x,y)\\to(-x,y)$, donc $(1,-3)\\to$ <b>$(-1,-3)$</b>.</p><p>(b) $(x,y)\\to(y,-x)\\to(-y,-x)$. C’est la réflexion par rapport à $y=-x$ ∎. Vérification avec $P$ : $(-1,-3)$ ✓.</p>` }
  ]
},
'pearson-trig-graphs': {
  title: 'Graphiques du sinus et du cosinus, et résolution d’équations trigonométriques', level: 'International GCSE · Trigonométrie',
  observe: `<p>Commencez avec « sin », $a=1$, $b=1$, $c=0$, $d=0$. Lisez le maximum, le minimum et la période. Fixez ensuite $b=2$ et $b=3$, puis $a=3$, en ne changeant qu’une valeur à la fois.</p><p>Réinitialisez ensuite, choisissez « cos » et fixez $c=90$. Comparez cette courbe avec le graphique de $\\sin(c=0)$. Enfin, fixez $d=1$ et décrivez ce qui arrive au maximum et au minimum.</p>`,
  conjecture: `<ul><li>Quelles sont les plus grandes et les plus petites valeurs de $\\sin x$ et $\\cos x$ ? Au bout de combien de degrés le graphique se répète-t-il ?</li><li>Comment la période dépend-elle de $b$ dans $\\sin(bx)$ ?</li><li>Quelle translation du graphique du cosinus donne celui du sinus ?</li><li>Regardez le graphique du sinus entre $0^\\circ$ et $180^\\circ$ : pour une hauteur telle que 0,5, combien de valeurs de $x$ donnent cette hauteur, et quel lien y a-t-il entre elles ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Pour tout angle $x$ : $-1\\le\\sin x\\le 1$ et $-1\\le\\cos x\\le 1$ ; les deux se répètent tous les $360^\\circ$ ; $\\tan x=\\dfrac{\\sin x}{\\cos x}$ se répète tous les $180^\\circ$. De plus<br>$\\sin(180^\\circ-x)=\\sin x$, $\\cos(360^\\circ-x)=\\cos x$, $\\tan(180^\\circ+x)=\\tan x$, et $\\cos(x-90^\\circ)=\\sin x$.<br>Donc pour $0^\\circ\\le x\\le 360^\\circ$, si $\\alpha$ est la valeur donnée par la calculatrice : $\\sin x=s$ donne $x=\\alpha$ et $180^\\circ-\\alpha$ ; $\\cos x=c$ donne $x=\\alpha$ et $360^\\circ-\\alpha$ ; $\\tan x=t$ donne $x=\\alpha$ et $\\alpha+180^\\circ$ (ajoutez d’abord $360^\\circ$ aux valeurs négatives de $\\alpha$).<br>Le graphique de $y=a\\sin(bx)+d$ a pour amplitude $\\lvert a\\rvert $, pour période $\\dfrac{360^\\circ}{b}$ et pour axe médian $y=d$.</p></div>
<p><b>Preuve.</b> Sur le cercle unité, le point d’angle $x$ est $(\\cos x,\\sin x)$, donc les deux coordonnées sont comprises entre $-1$ et 1, et un tour complet ramène au même point. La réflexion du point par rapport à l’axe des $y$ donne le point d’angle $180^\\circ-x$ : l’ordonnée est inchangée, donc $\\sin(180^\\circ-x)=\\sin x$, et l’abscisse change de signe, donc $\\cos(180^\\circ-x)=-\\cos x$. La réflexion par rapport à l’axe des $x$ donne l’angle $-x$ (ou $360^\\circ-x$) : $\\cos(360^\\circ-x)=\\cos x$ et $\\sin(360^\\circ-x)=-\\sin x$. La rotation de $90^\\circ$ du point d’angle $x-90^\\circ$ donne le point d’angle $x$ ; la rotation $(u,v)\\to(-v,u)$ montre que $\\sin x=\\cos(x-90^\\circ)$. Pour tan : les points d’angles $x$ et $x+180^\\circ$ sont opposés, donc les deux coordonnées changent de signe et leur rapport est inchangé. Pour le graphique de $a\\sin(bx)+d$ : les valeurs de $\\sin(bx)$ remplissent $[-1,1]$, et l’argument $bx$ augmente de $360^\\circ$ quand $x$ augmente de $\\dfrac{360^\\circ}{b}$. ∎</p>
<p><b>Valeurs exactes.</b> $\\sin 30^\\circ=\\tfrac12$, $\\cos 60^\\circ=\\tfrac12$, $\\sin 45^\\circ=\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$, $\\sin 60^\\circ=\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$, $\\tan 45^\\circ=1$, $\\tan 30^\\circ=\\dfrac{1}{\\sqrt{3}}$, $\\tan 60^\\circ=\\sqrt{3}$.</p>
<p><b>Attention.</b> Ne divisez jamais les deux membres d’une équation par $\\sin x$ (vous perdriez les solutions pour lesquelles $\\sin x=0$). Factorisez plutôt.</p>`,
  practice: [
  { q: `<p><b>1.</b> Considérons le graphique de $y=3\\sin 2x^\\circ$.<br>(a) Écrire (Write down) l’amplitude et la période.<br>(b) Résoudre (Solve) $3\\sin 2x^\\circ=1{,}5$ pour $0\\le x\\le 360$.</p>`,
    a: `<p>(a) Amplitude <b>3</b> ; période $\\dfrac{360^\\circ}{2}=\\boldsymbol{180^\\circ}$.</p><p>(b) $\\sin 2x=0{,}5$. Pour $0\\le 2x\\le 720$, les solutions sont $2x=30$, 150, 390, 510 (en ajoutant 360 aux deux premières). Donc <b>$x=15$, 75, 195, 255</b>.</p>` },
  { q: `<p><b>2.</b> (a) Résoudre $2\\cos x^\\circ+1=0$ pour $0\\le x\\le 360$.<br>(b) Sachant que $\\sin 40^\\circ=0{,}6428$ (à 4 décimales), écrire un autre angle compris entre $0^\\circ$ et $360^\\circ$ ayant le même sinus, et la valeur de $\\sin 220^\\circ$.</p>`,
    a: `<p>(a) $\\cos x=-\\tfrac12$. La calculatrice donne $\\alpha=120^\\circ$ ; l’autre solution est $360^\\circ-120^\\circ=240^\\circ$. Donc <b>$x=120$ et 240</b>.</p><p>(b) $\\sin(180^\\circ-40^\\circ)=\\sin 40^\\circ$, donc l’autre angle est <b>$140^\\circ$</b>.</p>$$\\begin{aligned}
\\sin 220^\\circ &=\\sin(180^\\circ+40^\\circ) \\\\
&=-\\sin 40^\\circ \\\\
&= \\boldsymbol{-0{,}6428}
\\end{aligned}$$<p>(le point est réfléchi par rapport à l’origine).</p>` },
  { q: `<p><b>3.</b> Résoudre $\\tan x^\\circ=-1$ pour $0\\le x\\le 360$.</p>`,
    a: `<p>La calculatrice donne $\\alpha=-45^\\circ$. On ajoute $360^\\circ$ : $315^\\circ$. La tangente se répète tous les $180^\\circ$, donc l’autre solution est $315^\\circ-180^\\circ=135^\\circ$. <b>$x=135$ et 315</b>. Vérification :</p>$$\\begin{aligned}
\\tan 135^\\circ &=\\dfrac{\\sin 135^\\circ}{\\cos 135^\\circ} \\\\
&=\\dfrac{\\frac{\\sqrt{2}}{2}}{-\\frac{\\sqrt{2}}{2}} \\\\
&=-1
\\end{aligned}$$<p>✓.</p>` },
  { q: `<p><b>4.</b> Résoudre $2\\sin^{2}x^\\circ=\\sin x^\\circ$ pour $0\\le x\\le 360$.</p>`,
    a: `<p>On réarrange : $2\\sin^{2}x-\\sin x=0$, donc $\\sin x(2\\sin x-1)=0$. Soit $\\sin x=0$, d’où $x=0$, 180, 360 ; soit $\\sin x=\\tfrac12$, d’où $x=30$ et $180-30=150$. Solutions : <b>$x=0$, 30, 150, 180, 360</b>. (Diviser par $\\sin x$ aurait fait perdre 0, 180 et 360.)</p>` },
  { q: `<p><b>5.</b> La fonction $y=p\\cos(qx^\\circ)+r$, avec $p>0$ et $q>0$, a pour valeur maximale 4, pour valeur minimale $-2$ et pour période $72^\\circ$.<br>(a) Trouver $p$, $q$ et $r$.<br>(b) Trouver la valeur de $y$ pour $x=12$.</p>`,
    a: `<p>(a) $r$ est l’axe médian : $\\dfrac{4+(-2)}{2}=\\boldsymbol{1}$. $p$ est l’amplitude : $\\dfrac{4-(-2)}{2}=\\boldsymbol{3}$. Période $\\dfrac{360}{q}=72$ donne <b>$q=5$</b>.</p><p>(b)</p>$$\\begin{aligned}
y &=3\\cos 60^\\circ+1 \\\\
&=3(0{,}5)+1 \\\\
&=\\boldsymbol{2{,}5}
\\,.
\\end{aligned}$$` }
  ]
}
};
