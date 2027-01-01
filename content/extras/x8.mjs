export default {
  'olympiade/droite-euler': {
    fr: {
      example: `<p><b>Méthode : placer $O$ à l’origine et utiliser $\\overrightarrow{OH}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$.</b></p>
<p>Le cercle circonscrit a pour centre $O=(0,0)$ et pour rayon $5$ ; $A=(5,0)$, $B=(3,4)$, $C=(-4,3)$.</p>
<ol><li>Vérifions que les trois points sont sur le cercle : $3^2+4^2=25$ et $(-4)^2+3^2=25$. Le théorème s’applique donc avec $O$ pour origine.</li>
<li>Le théorème dit que $H$ a pour coordonnées la somme de celles de $A$, $B$, $C$ (plus court que d’intersecter deux hauteurs) :</li></ol>
$$\\begin{aligned}H &=(5+3-4\\,;\\,0+4+3) \\\\ &=(4\\,;\\,7).\\end{aligned}$$
<ol start="3"><li>$G$ est la moyenne des sommets : $G=\\left(\\tfrac43\\,;\\,\\tfrac73\\right)$, donc $\\overrightarrow{OH}=3\\,\\overrightarrow{OG}$.</li>
<li><b>Vérification</b> avec une hauteur : $\\overrightarrow{AH}=(-1\\,;\\,7)$ et $\\overrightarrow{BC}=(-7\\,;\\,-1)$, d’où $\\overrightarrow{AH}\\cdot\\overrightarrow{BC}=7-7=0$ ✓. Avec $\\overrightarrow{BH}=(1\\,;\\,3)$ et $\\overrightarrow{AC}=(-9\\,;\\,3)$ : $-9+9=0$ ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ Écrire $\\overrightarrow{OH}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$ pour un point $O$ quelconque (par exemple le milieu d’un côté) → la formule n’est vraie que si $O$ est le <i>centre du cercle circonscrit</i> → ✅ vérifier d’abord que $OA=OB=OC$.</li>
<li>❌ Confondre $G$ et $H$ : $G=\\left(\\tfrac43;\\tfrac73\\right)$ est la <i>moyenne</i> des sommets, pas leur somme $(4;7)$ → la somme donne $H$ (quand $O$ est l’origine) → ✅ $H=A+B+C$ et $G=\\tfrac13(A+B+C)$.</li>
<li>❌ Dire « $HG=GO$ » ou « $OG=2\\,GH$ » → le rapport est $HG=2\\,GO$, $G$ est au tiers de $[OH]$ à partir de $O$ → ✅ avec $O=(0,0)$ et $H=(4;7)$ le tiers est bien $\\left(\\tfrac43;\\tfrac73\\right)$.</li>
</ul>`,
      recap: `<ul>
<li>$O$, $G$, $H$ sont alignés (droite d’Euler) et $\\overrightarrow{OH}=3\\,\\overrightarrow{OG}$, donc $HG=2\\,GO$.</li>
<li>Avec $O$ pour origine : $H=A+B+C$ et $G=\\tfrac13(A+B+C)$.</li>
<li>Dans un triangle équilatéral $G=O=H$ ; dans un triangle rectangle, $H$ est le sommet de l’angle droit.</li>
<li>Méthode : placer $O$ à l’origine, additionner les coordonnées, puis vérifier une hauteur au produit scalaire.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : atao foiben’ny repère ny $O$, ary ampiasaina ny $\\overrightarrow{OH}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$.</b></p>
<p>Ny boribory manodidina dia manana foibe $O=(0,0)$ sy ray $5$ ; $A=(5,0)$, $B=(3,4)$, $C=(-4,3)$.</p>
<ol><li>Hamarino fa eo amin’ny boribory ireo teboka telo : $3^2+4^2=25$ ary $(-4)^2+3^2=25$. Azo ampiasaina àry ny teorema.</li>
<li>Ny coordonnées an’ny $H$ dia ny fitambaran’ny an’ny $A$, $B$, $C$ (haingana kokoa noho ny mikajy fihaonan’ny haavo roa) :</li></ol>
$$\\begin{aligned}H &=(5+3-4\\,;\\,0+4+3) \\\\ &=(4\\,;\\,7).\\end{aligned}$$
<ol start="3"><li>Ny $G$ dia ny salan’ny tampon’ny telozoro : $G=\\left(\\tfrac43\\,;\\,\\tfrac73\\right)$, ka $\\overrightarrow{OH}=3\\,\\overrightarrow{OG}$.</li>
<li><b>Fanamarinana</b> amin’ny haavo iray : $\\overrightarrow{AH}=(-1\\,;\\,7)$ ary $\\overrightarrow{BC}=(-7\\,;\\,-1)$, ka produit scalaire $=7-7=0$ ✓. Ary $\\overrightarrow{BH}=(1\\,;\\,3)$, $\\overrightarrow{AC}=(-9\\,;\\,3)$ : $-9+9=0$ ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ Manoratra $\\overrightarrow{OH}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$ amin’ny teboka $O$ hafa (oh : afovoan’ny andaniny) → tsy marina izany raha tsy foiben’ny boribory manodidina ny $O$ → ✅ hamarino aloha fa $OA=OB=OC$.</li>
<li>❌ Mampitovy ny $G$ sy $H$ : $G=\\left(\\tfrac43;\\tfrac73\\right)$ no salan’ny tampon’ny telozoro, fa tsy ny fitambarany $(4;7)$ → ny fitambarana no $H$ → ✅ $H=A+B+C$ ary $G=\\tfrac13(A+B+C)$.</li>
<li>❌ Manoratra hoe « $HG=GO$ » → ny marina dia $HG=2\\,GO$, ampahatelon’ny $[OH]$ manomboka amin’ny $O$ ny $G$ → ✅ $O=(0,0)$ ary $H=(4;7)$, ny ampahatelony dia $\\left(\\tfrac43;\\tfrac73\\right)$.</li>
</ul>`,
      recap: `<ul>
<li>Eo amin’ny tsipika iray ny $O$, $G$, $H$ (tsipika Euler) ary $\\overrightarrow{OH}=3\\,\\overrightarrow{OG}$, ka $HG=2\\,GO$.</li>
<li>Raha $O$ no niandohana : $H=A+B+C$ ary $G=\\tfrac13(A+B+C)$.</li>
<li>Telozoro mitovy lafiny telo : $G=O=H$. Telozoro mahitsizoro : $H$ no tampon’ny zoro mahitsy.</li>
<li>Fomba : atao niandohana ny $O$, ampiana ny coordonnées, avy eo hamarinina ny haavo amin’ny produit scalaire.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: put $O$ at the origin and use $\\overrightarrow{OH}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$.</b></p>
<p>The circumcircle has centre $O=(0,0)$ and radius $5$; $A=(5,0)$, $B=(3,4)$, $C=(-4,3)$.</p>
<ol><li>Check that all three points lie on the circle: $3^2+4^2=25$ and $(-4)^2+3^2=25$. So the theorem applies with $O$ as origin.</li>
<li>The theorem says the coordinates of $H$ are the sums of those of $A$, $B$, $C$ (much shorter than intersecting two altitudes):</li></ol>
$$\\begin{aligned}H &=(5+3-4\\,;\\,0+4+3) \\\\ &=(4\\,;\\,7).\\end{aligned}$$
<ol start="3"><li>$G$ is the average of the vertices: $G=\\left(\\tfrac43\\,;\\,\\tfrac73\\right)$, so $\\overrightarrow{OH}=3\\,\\overrightarrow{OG}$.</li>
<li><b>Check</b> with an altitude: $\\overrightarrow{AH}=(-1\\,;\\,7)$ and $\\overrightarrow{BC}=(-7\\,;\\,-1)$, so $\\overrightarrow{AH}\\cdot\\overrightarrow{BC}=7-7=0$ ✓. Also $\\overrightarrow{BH}=(1\\,;\\,3)$, $\\overrightarrow{AC}=(-9\\,;\\,3)$: $-9+9=0$ ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ Writing $\\overrightarrow{OH}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$ for any point $O$ (say the midpoint of a side) → it only holds when $O$ is the <i>circumcentre</i> → ✅ first check that $OA=OB=OC$.</li>
<li>❌ Mixing up $G$ and $H$: $G=\\left(\\tfrac43;\\tfrac73\\right)$ is the <i>average</i> of the vertices, not their sum $(4;7)$ → the sum gives $H$ (with $O$ as origin) → ✅ $H=A+B+C$ and $G=\\tfrac13(A+B+C)$.</li>
<li>❌ Saying “$HG=GO$” or “$OG=2\\,GH$” → the ratio is $HG=2\\,GO$, so $G$ is one third of the way from $O$ to $H$ → ✅ with $O=(0,0)$ and $H=(4;7)$ that third is $\\left(\\tfrac43;\\tfrac73\\right)$.</li>
</ul>`,
      recap: `<ul>
<li>$O$, $G$, $H$ are collinear (the Euler line) and $\\overrightarrow{OH}=3\\,\\overrightarrow{OG}$, so $HG=2\\,GO$.</li>
<li>With $O$ as origin: $H=A+B+C$ and $G=\\tfrac13(A+B+C)$.</li>
<li>In an equilateral triangle $G=O=H$; in a right triangle, $H$ is the right-angle vertex.</li>
<li>Method: put $O$ at the origin, add the coordinates, then check one altitude with a dot product.</li>
</ul>`
    }
  },

  'francais/vecteurs-repere': {
    fr: {
      example: `<p><b>Méthode : traduire « parallélogramme » par l’égalité de deux vecteurs, puis comparer les coordonnées.</b></p>
<p>Dans un repère orthonormé, $A(2\\,;\\,-1)$, $B(5\\,;\\,3)$, $C(-1\\,;\\,4)$. On cherche $D$ tel que $ABDC$ soit un parallélogramme.</p>
<ol><li>$ABDC$ est un parallélogramme si et seulement si $\\overrightarrow{AB}=\\overrightarrow{CD}$ : deux vecteurs égaux ont les mêmes coordonnées, ce qui donne des équations simples.</li>
<li>$\\overrightarrow{AB}(5-2\\,;\\,3-(-1))=(3\\,;\\,4)$ (arrivée moins départ).</li>
<li>$\\overrightarrow{CD}(x_D+1\\,;\\,y_D-4)=(3\\,;\\,4)$, donc $x_D=2$ et $y_D=8$ : $D(2\\,;\\,8)$.</li>
<li><b>Vérification</b> avec les milieux des diagonales : $[AD]$ a pour milieu $\\left(\\tfrac{2+2}{2}\\,;\\,\\tfrac{-1+8}{2}\\right)=(2\\,;\\,3{,}5)$ et $[BC]$ a pour milieu $\\left(\\tfrac{5-1}{2}\\,;\\,\\tfrac{3+4}{2}\\right)=(2\\,;\\,3{,}5)$ ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ $\\overrightarrow{AB}=(x_A-x_B\\,;\\,y_A-y_B)$, soit $(-3\\,;\\,-4)$ pour $A(2;-1)$, $B(5;3)$ → c’est le vecteur $\\overrightarrow{BA}$ → ✅ toujours « arrivée moins départ » : $(3\\,;\\,4)$.</li>
<li>❌ Milieu de $[AB]$ avec $A(1;1)$, $B(5;9)$ : $(1+5\\,;\\,1+9)=(6\\,;\\,10)$ → on a oublié de diviser par 2 → ✅ $(3\\,;\\,5)$.</li>
<li>❌ Longueur pour $\\overrightarrow{AB}(5\\,;\\,12)$ : $5+12=17$, ou $5^2+12^2=169$ → il manque la racine et les carrés → ✅ $AB=\\sqrt{25+144}=13$.</li>
</ul>`,
      recap: `<ul>
<li>$\\overrightarrow{AB}(x_B-x_A\\,;\\,y_B-y_A)$ : arrivée moins départ.</li>
<li>Milieu de $[AB]$ : $\\left(\\tfrac{x_A+x_B}{2}\\,;\\,\\tfrac{y_A+y_B}{2}\\right)$. Longueur (repère orthonormé) : $AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.</li>
<li>Parallélogramme $ABDC$ $\\iff$ $\\overrightarrow{AB}=\\overrightarrow{CD}$ $\\iff$ $[AD]$ et $[BC]$ ont le même milieu.</li>
<li>Colinéarité de $(x\\,;\\,y)$ et $(x'\\,;\\,y')$ : $xy'-x'y=0$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: turn “parallelogram” into equality of two vectors, then compare coordinates.</b></p>
<p>In an orthonormal frame, $A(2\\,;\\,-1)$, $B(5\\,;\\,3)$, $C(-1\\,;\\,4)$. We look for $D$ such that $ABDC$ is a parallelogram.</p>
<ol><li>$ABDC$ is a parallelogram if and only if $\\overrightarrow{AB}=\\overrightarrow{CD}$: equal vectors have equal coordinates, which gives simple equations.</li>
<li>$\\overrightarrow{AB}(5-2\\,;\\,3-(-1))=(3\\,;\\,4)$ (end minus start).</li>
<li>$\\overrightarrow{CD}(x_D+1\\,;\\,y_D-4)=(3\\,;\\,4)$, so $x_D=2$ and $y_D=8$: $D(2\\,;\\,8)$.</li>
<li><b>Check</b> with the midpoints of the diagonals: $[AD]$ has midpoint $\\left(\\tfrac{2+2}{2}\\,;\\,\\tfrac{-1+8}{2}\\right)=(2\\,;\\,3.5)$ and $[BC]$ has midpoint $\\left(\\tfrac{5-1}{2}\\,;\\,\\tfrac{3+4}{2}\\right)=(2\\,;\\,3.5)$ ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ $\\overrightarrow{AB}=(x_A-x_B\\,;\\,y_A-y_B)$, giving $(-3\\,;\\,-4)$ for $A(2;-1)$, $B(5;3)$ → that is $\\overrightarrow{BA}$ → ✅ always “end minus start”: $(3\\,;\\,4)$.</li>
<li>❌ Midpoint of $[AB]$ with $A(1;1)$, $B(5;9)$: $(1+5\\,;\\,1+9)=(6\\,;\\,10)$ → the division by 2 is missing → ✅ $(3\\,;\\,5)$.</li>
<li>❌ Length for $\\overrightarrow{AB}(5\\,;\\,12)$: $5+12=17$, or $5^2+12^2=169$ → squares and the square root are missing → ✅ $AB=\\sqrt{25+144}=13$.</li>
</ul>`,
      recap: `<ul>
<li>$\\overrightarrow{AB}(x_B-x_A\\,;\\,y_B-y_A)$: end minus start.</li>
<li>Midpoint of $[AB]$: $\\left(\\tfrac{x_A+x_B}{2}\\,;\\,\\tfrac{y_A+y_B}{2}\\right)$. Length (orthonormal frame): $AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.</li>
<li>Parallelogram $ABDC$ $\\iff$ $\\overrightarrow{AB}=\\overrightarrow{CD}$ $\\iff$ $[AD]$ and $[BC]$ share a midpoint.</li>
<li>Collinearity of $(x\\,;\\,y)$ and $(x'\\,;\\,y')$: $xy'-x'y=0$.</li>
</ul>`
    }
  },

  'universite/polynomes-de-taylor': {
    fr: {
      example: `<p><b>Méthode : calculer les dérivées en 0, écrire $T_3$, puis borner le reste avec $M\\dfrac{|x|^{n+1}}{(n+1)!}$.</b></p>
<p>Approchons $e^{0{,}2}$ à l’aide de $f(x)=e^{2x}$ en $x=0{,}1$.</p>
<ol><li>Dérivées en 0 (chaque dérivation multiplie par 2) : $f(0)=1$, $f'(0)=2$, $f''(0)=4$, $f'''(0)=8$.</li>
<li>On divise par $k!$ : $T_3(x)=1+2x+2x^2+\\tfrac43x^3$.</li>
<li>En $x=0{,}1$ :</li></ol>
$$\\begin{aligned}T_3(0{,}1) &=1+0{,}2+0{,}02 \\\\ &\\quad{}+0{,}001333 \\\\ &\\approx 1{,}221333.\\end{aligned}$$
<ol start="4"><li>Reste : $f^{(4)}(t)=16e^{2t}\\le 16e^{0{,}2}<20$ sur $[0\\,;\\,0{,}1]$, donc $|R_3(0{,}1)|\\le 20\\times\\dfrac{0{,}1^4}{24}<0{,}00009$.</li>
<li><b>Vérification</b> : $e^{0{,}2}=1{,}221403\\ldots$, l’écart vaut environ $0{,}00007$, inférieur à la borne ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ $T_2(x)=1+x+x^2$ pour $e^x$ → on a oublié de diviser par $k!$ → ✅ $1+x+\\tfrac{x^2}{2}$ (le coefficient est $f''(0)/2!$).</li>
<li>❌ $T_3(x)=x+\\tfrac{x^3}{6}$ pour $\\sin x$ → les dérivées en 0 sont $0,1,0,-1$, donc le signe alterne → ✅ $T_3(x)=x-\\tfrac{x^3}{6}$.</li>
<li>❌ Utiliser $T_n(2)=1+2+4+\\cdots+2^n$ pour approcher $\\tfrac1{1-2}=-1$ → la série n’approche $\\tfrac1{1-x}$ que pour $|x|<1$, ici les sommes partielles grandissent → ✅ vérifier la condition $|R_n(x)|\\to0$ avant d’approcher.</li>
</ul>`,
      recap: `<ul>
<li>$T_n(x)=\\displaystyle\\sum_{k=0}^{n}f^{(k)}(0)\\dfrac{x^k}{k!}$ : même valeur et mêmes dérivées que $f$ en 0 jusqu’à l’ordre $n$.</li>
<li>Reste : $f(x)=T_n(x)+R_n(x)$ avec $|R_n(x)|\\le M\\dfrac{|x|^{n+1}}{(n+1)!}$ si $|f^{(n+1)}|\\le M$.</li>
<li>Pour $e^x$, $\\sin x$, $\\cos x$, le reste tend vers 0 pour tout $x$ ; pour $\\tfrac1{1-x}$ et $\\ln(1+x)$, seulement si $|x|<1$ (ou $x=1$ pour $\\ln$).</li>
<li>Méthode : dérivées en 0, divisions par $k!$, évaluation, majoration du reste.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: compute the derivatives at 0, write $T_3$, then bound the remainder with $M\\dfrac{|x|^{n+1}}{(n+1)!}$.</b></p>
<p>Let us approximate $e^{0.2}$ using $f(x)=e^{2x}$ at $x=0.1$.</p>
<ol><li>Derivatives at 0 (each differentiation multiplies by 2): $f(0)=1$, $f'(0)=2$, $f''(0)=4$, $f'''(0)=8$.</li>
<li>Divide by $k!$: $T_3(x)=1+2x+2x^2+\\tfrac43x^3$.</li>
<li>At $x=0.1$:</li></ol>
$$\\begin{aligned}T_3(0.1) &=1+0.2+0.02 \\\\ &\\quad{}+0.001333 \\\\ &\\approx 1.221333.\\end{aligned}$$
<ol start="4"><li>Remainder: $f^{(4)}(t)=16e^{2t}\\le 16e^{0.2}<20$ on $[0\\,;\\,0.1]$, so $|R_3(0.1)|\\le 20\\times\\dfrac{0.1^4}{24}<0.00009$.</li>
<li><b>Check</b>: $e^{0.2}=1.221403\\ldots$, the gap is about $0.00007$, below the bound ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ $T_2(x)=1+x+x^2$ for $e^x$ → the division by $k!$ was forgotten → ✅ $1+x+\\tfrac{x^2}{2}$ (the coefficient is $f''(0)/2!$).</li>
<li>❌ $T_3(x)=x+\\tfrac{x^3}{6}$ for $\\sin x$ → the derivatives at 0 are $0,1,0,-1$, so the sign alternates → ✅ $T_3(x)=x-\\tfrac{x^3}{6}$.</li>
<li>❌ Using $T_n(2)=1+2+4+\\cdots+2^n$ to approximate $\\tfrac1{1-2}=-1$ → the polynomials only approach $\\tfrac1{1-x}$ for $|x|<1$, here the sums grow → ✅ check that $|R_n(x)|\\to0$ before approximating.</li>
</ul>`,
      recap: `<ul>
<li>$T_n(x)=\\displaystyle\\sum_{k=0}^{n}f^{(k)}(0)\\dfrac{x^k}{k!}$: same value and same derivatives as $f$ at 0 up to order $n$.</li>
<li>Remainder: $f(x)=T_n(x)+R_n(x)$ with $|R_n(x)|\\le M\\dfrac{|x|^{n+1}}{(n+1)!}$ if $|f^{(n+1)}|\\le M$.</li>
<li>For $e^x$, $\\sin x$, $\\cos x$ the remainder tends to 0 for every $x$; for $\\tfrac1{1-x}$ and $\\ln(1+x)$ only when $|x|<1$ (or $x=1$ for $\\ln$).</li>
<li>Method: derivatives at 0, divide by $k!$, evaluate, bound the remainder.</li>
</ul>`
    }
  },

  'olympiade/denombrement-bijections': {
    fr: {
      example: `<p><b>Méthode : double comptage des couples (comité, deux responsables distincts).</b></p>
<p>Montrons que $k(k-1)\\,C(n,k)=n(n-1)\\,C(n-2,k-2)$, puis testons avec $n=6$, $k=3$.</p>
<ol><li>On compte les triplets $(S,p,s)$ : $S$ est un comité de $k$ personnes parmi $n$, $p$ le président et $s$ le secrétaire, avec $p\\ne s$ dans $S$. Un même ensemble compté de deux façons donne la même valeur, d’où l’égalité.</li>
<li><i>Par comité d’abord</i> : $C(n,k)$ choix de $S$, puis $k$ choix de $p$ et $k-1$ choix de $s$ : $k(k-1)\\,C(n,k)$.</li>
<li><i>Par responsables d’abord</i> : $n$ choix de $p$, $n-1$ de $s$, puis on complète par $k-2$ personnes parmi les $n-2$ restantes : $n(n-1)\\,C(n-2,k-2)$.</li>
<li><b>Vérification</b> pour $n=6$, $k=3$ :</li></ol>
$$\\begin{aligned}3\\cdot2\\cdot C(6,3) &=6\\cdot20 \\\\ &=120, \\\\ 6\\cdot5\\cdot C(4,1) &=30\\cdot4 \\\\ &=120.\\end{aligned}$$`,
      mistakes: `<ul>
<li>❌ « Six personnes se serrent la main deux à deux : $6\\times5=30$ poignées » → chaque poignée est comptée deux fois (de $A$ vers $B$ et de $B$ vers $A$) → ✅ $\\dfrac{6\\times5}{2}=15=C(6,2)$.</li>
<li>❌ Remplacer $\\left\\lfloor\\tfrac Nd\\right\\rfloor$ par $\\tfrac Nd$ : pour $N=6$ et $d=4$ on compterait $1{,}5$ multiple → un nombre de multiples est entier → ✅ $\\sum_{d}\\lfloor\\tfrac6d\\rfloor=6+3+2+1+1+1=14=\\sum_m\\tau(m)=1+2+2+3+2+4$.</li>
<li>❌ « $S\\mapsto S\\cup\\{1\\}$ est une bijection entre les parties de $\\{1,\\dots,n\\}$ » → elle envoie $\\varnothing$ et $\\{1\\}$ sur la même partie, elle n’est pas injective → ✅ pour une bijection, utiliser $S\\mapsto S\\,\\triangle\\,\\{1\\}$ (ajouter 1 s’il manque, le retirer sinon).</li>
</ul>`,
      recap: `<ul>
<li>Bijection entre ensembles finis : $|A|=|B|$ ; il faut une application injective <i>et</i> surjective (ou une réciproque explicite).</li>
<li>Double comptage : un ensemble de couples se compte par lignes ou par colonnes, avec le même total.</li>
<li>Exemples à retenir : $C(n,k)=C(n,n-k)$, $k\\,C(n,k)=n\\,C(n-1,k-1)$, $\\sum_k C(n,k)^2=C(2n,n)$.</li>
<li>Méthode : inventer une histoire (comité, couples) qui rend les deux membres de l’égalité évidents.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: double counting of (committee, two distinct officers).</b></p>
<p>Let us show that $k(k-1)\\,C(n,k)=n(n-1)\\,C(n-2,k-2)$, then test with $n=6$, $k=3$.</p>
<ol><li>We count triples $(S,p,s)$: $S$ is a committee of $k$ people among $n$, $p$ its president and $s$ its secretary, with $p\\ne s$ both in $S$. One set counted in two ways gives one value, hence the equality.</li>
<li><i>Committee first</i>: $C(n,k)$ choices of $S$, then $k$ choices of $p$ and $k-1$ of $s$: $k(k-1)\\,C(n,k)$.</li>
<li><i>Officers first</i>: $n$ choices of $p$, $n-1$ of $s$, then complete with $k-2$ people among the $n-2$ left: $n(n-1)\\,C(n-2,k-2)$.</li>
<li><b>Check</b> for $n=6$, $k=3$:</li></ol>
$$\\begin{aligned}3\\cdot2\\cdot C(6,3) &=6\\cdot20 \\\\ &=120, \\\\ 6\\cdot5\\cdot C(4,1) &=30\\cdot4 \\\\ &=120.\\end{aligned}$$`,
      mistakes: `<ul>
<li>❌ “Six people shake hands in pairs: $6\\times5=30$ handshakes” → each handshake is counted twice (from $A$ to $B$ and from $B$ to $A$) → ✅ $\\dfrac{6\\times5}{2}=15=C(6,2)$.</li>
<li>❌ Replacing $\\left\\lfloor\\tfrac Nd\\right\\rfloor$ by $\\tfrac Nd$: for $N=6$, $d=4$ we would count $1.5$ multiples → a number of multiples is an integer → ✅ $\\sum_{d}\\lfloor\\tfrac6d\\rfloor=6+3+2+1+1+1=14=\\sum_m\\tau(m)=1+2+2+3+2+4$.</li>
<li>❌ “$S\\mapsto S\\cup\\{1\\}$ is a bijection on the subsets of $\\{1,\\dots,n\\}$” → it sends $\\varnothing$ and $\\{1\\}$ to the same subset, so it is not injective → ✅ for a bijection use $S\\mapsto S\\,\\triangle\\,\\{1\\}$ (add 1 if missing, remove it otherwise).</li>
</ul>`,
      recap: `<ul>
<li>Bijection between finite sets: $|A|=|B|$; you need a map that is injective <i>and</i> surjective (or an explicit inverse).</li>
<li>Double counting: a set of pairs is counted by rows or by columns, with the same total.</li>
<li>Results to remember: $C(n,k)=C(n,n-k)$, $k\\,C(n,k)=n\\,C(n-1,k-1)$, $\\sum_k C(n,k)^2=C(2n,n)$.</li>
<li>Method: invent a story (committee, pairs) that makes both sides of the identity obvious.</li>
</ul>`
    }
  },

  'universite/valeurs-propres-2x2': {
    fr: {
      example: `<p><b>Méthode : équation $\\lambda^2-\\operatorname{tr}\\lambda+\\det=0$, puis un vecteur propre par valeur propre.</b></p>
<p>Soit $A=\\begin{pmatrix}1&2\\\\3&2\\end{pmatrix}$.</p>
<ol><li>$\\operatorname{tr}=1+2=3$ et $\\det=1\\cdot2-2\\cdot3=-4$. Les valeurs propres sont les racines de $\\lambda^2-3\\lambda-4=(\\lambda-4)(\\lambda+1)$ : $\\lambda=4$ ou $\\lambda=-1$.</li>
<li>Pour $\\lambda=4$ : $(A-4I)v=0$ s’écrit $-3x+2y=0$ (la seconde ligne est l’opposée de la première, car le déterminant est nul). Un vecteur non nul : $v=(2\\,;\\,3)$.</li>
<li>Pour $\\lambda=-1$ : $2x+2y=0$, donc $v=(1\\,;\\,-1)$.</li>
<li><b>Vérification</b> : $A(2\\,;\\,3)=(2+6\\,;\\,6+6)=(8\\,;\\,12)=4\\,(2\\,;\\,3)$ ✓ et $A(1\\,;\\,-1)=(1-2\\,;\\,3-2)=(-1\\,;\\,1)=-1\\,(1\\,;\\,-1)$ ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ Écrire $\\lambda^2+3\\lambda-4=0$ pour $\\operatorname{tr}=3$, $\\det=-4$ → le signe devant la trace est moins, on trouve alors $1$ et $-4$ au lieu de $4$ et $-1$ → ✅ $\\lambda^2-\\operatorname{tr}\\lambda+\\det=0$.</li>
<li>❌ Pour $\\lambda=4$ et $A$ ci-dessus, calculer $A^2v=2\\cdot4\\,v=8v$ → on multiplie par $\\lambda$ à chaque application, pas par $n\\lambda$ → ✅ $A^2v=4^2v=16v$.</li>
<li>❌ Conclure qu’une rotation de $90^\\circ$ a des valeurs propres réelles → ici $\\operatorname{tr}=0$, $\\det=1$, $\\operatorname{tr}^2-4\\det=-4<0$ : aucune racine réelle → ✅ aucune direction propre réelle.</li>
</ul>`,
      recap: `<ul>
<li>$\\lambda$ est valeur propre de $A$ s’il existe $v\\ne0$ avec $Av=\\lambda v$.</li>
<li>Les valeurs propres sont les racines de $\\lambda^2-\\operatorname{tr}(A)\\lambda+\\det(A)$ ; leur nombre dépend du signe de $\\operatorname{tr}^2-4\\det$.</li>
<li>Vecteurs propres de valeurs propres distinctes : indépendants ; ils forment une base et $A^nv_i=\\lambda_i^nv_i$.</li>
<li>Méthode : trace et déterminant, racines, résoudre $(A-\\lambda I)v=0$, vérifier $Av=\\lambda v$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: solve $\\lambda^2-\\operatorname{tr}\\lambda+\\det=0$, then find one eigenvector for each eigenvalue.</b></p>
<p>Let $A=\\begin{pmatrix}1&2\\\\3&2\\end{pmatrix}$.</p>
<ol><li>$\\operatorname{tr}=1+2=3$ and $\\det=1\\cdot2-2\\cdot3=-4$. The eigenvalues are the roots of $\\lambda^2-3\\lambda-4=(\\lambda-4)(\\lambda+1)$: $\\lambda=4$ or $\\lambda=-1$.</li>
<li>For $\\lambda=4$: $(A-4I)v=0$ reads $-3x+2y=0$ (the second row is the opposite of the first, because the determinant is zero). A nonzero vector: $v=(2\\,;\\,3)$.</li>
<li>For $\\lambda=-1$: $2x+2y=0$, so $v=(1\\,;\\,-1)$.</li>
<li><b>Check</b>: $A(2\\,;\\,3)=(2+6\\,;\\,6+6)=(8\\,;\\,12)=4\\,(2\\,;\\,3)$ ✓ and $A(1\\,;\\,-1)=(1-2\\,;\\,3-2)=(-1\\,;\\,1)=-1\\,(1\\,;\\,-1)$ ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ Writing $\\lambda^2+3\\lambda-4=0$ for $\\operatorname{tr}=3$, $\\det=-4$ → the trace has a minus sign, otherwise you get $1$ and $-4$ instead of $4$ and $-1$ → ✅ $\\lambda^2-\\operatorname{tr}\\lambda+\\det=0$.</li>
<li>❌ For $\\lambda=4$ and $A$ above, computing $A^2v=2\\cdot4\\,v=8v$ → each application multiplies by $\\lambda$, not by $n\\lambda$ → ✅ $A^2v=4^2v=16v$.</li>
<li>❌ Concluding that a $90^\\circ$ rotation has real eigenvalues → here $\\operatorname{tr}=0$, $\\det=1$, $\\operatorname{tr}^2-4\\det=-4<0$: no real root → ✅ no real eigen-direction.</li>
</ul>`,
      recap: `<ul>
<li>$\\lambda$ is an eigenvalue of $A$ if some $v\\ne0$ satisfies $Av=\\lambda v$.</li>
<li>Eigenvalues are the roots of $\\lambda^2-\\operatorname{tr}(A)\\lambda+\\det(A)$; how many depends on the sign of $\\operatorname{tr}^2-4\\det$.</li>
<li>Eigenvectors for distinct eigenvalues are independent; they form a basis and $A^nv_i=\\lambda_i^nv_i$.</li>
<li>Method: trace and determinant, roots, solve $(A-\\lambda I)v=0$, check $Av=\\lambda v$.</li>
</ul>`
    }
  },

  'francais/echantillonnage-fluctuation-grands-nombres': {
    fr: {
      example: `<p><b>Méthode : calculer l’intervalle de fluctuation à 95 %, puis comparer la fréquence observée.</b></p>
<p>Un fabricant annonce $20\\,\\%$ de pièces défectueuses ($p=0{,}2$). Dans un échantillon de $n=625$ pièces, on en trouve $150$ défectueuses. L’annonce est-elle crédible ?</p>
<ol><li>Conditions : $n\\ge30$, $np=125\\ge5$, $n(1-p)=500\\ge5$, l’intervalle asymptotique est donc utilisable.</li>
<li>Demi-largeur : $1{,}96\\sqrt{\\dfrac{p(1-p)}{n}}$.</li></ol>
$$\\begin{aligned}\\sqrt{\\frac{0{,}2\\times0{,}8}{625}} &=\\sqrt{0{,}000256} \\\\ &=0{,}016, \\\\ 1{,}96\\times0{,}016 &\\approx0{,}0314.\\end{aligned}$$
<ol start="3"><li>Intervalle : $[0{,}1686\\,;\\,0{,}2314]$.</li>
<li>Fréquence observée : $\\tfrac{150}{625}=0{,}24$, hors de l’intervalle : on <b>rejette</b> l’annonce, avec un risque d’environ $5\\,\\%$ de se tromper.</li></ol>`,
      mistakes: `<ul>
<li>❌ Demi-largeur $1{,}96\\times\\dfrac{0{,}5\\times0{,}5}{100}=0{,}0049$ pour $p=0{,}5$, $n=100$ → la racine carrée est oubliée → ✅ $1{,}96\\sqrt{\\dfrac{0{,}25}{100}}=1{,}96\\times0{,}05=0{,}098$.</li>
<li>❌ « Avec $n=200$ au lieu de $100$, la bande est deux fois plus étroite » → la largeur est proportionnelle à $\\tfrac1{\\sqrt n}$ et $\\tfrac1{\\sqrt2}\\approx0{,}71$ → ✅ pour la diviser par 2 il faut $n=400$.</li>
<li>❌ « $0{,}52$ est dans $[0{,}402\\,;\\,0{,}598]$, donc la pièce est équilibrée, c’est prouvé » → on a seulement <i>pas de raison de rejeter</i> $p=0{,}5$ → ✅ conclure « l’hypothèse n’est pas rejetée au seuil de 95 % ».</li>
</ul>`,
      recap: `<ul>
<li>Fréquence d’un échantillon : $E(F)=p$, $V(F)=\\dfrac{p(1-p)}{n}$.</li>
<li>Intervalle de fluctuation à 95 % : $\\left[p-1{,}96\\sqrt{\\tfrac{p(1-p)}{n}}\\,;\\,p+1{,}96\\sqrt{\\tfrac{p(1-p)}{n}}\\right]$ (si $n\\ge30$, $np\\ge5$, $n(1-p)\\ge5$).</li>
<li>Fréquence observée hors de l’intervalle : on rejette l’hypothèse sur $p$ ; dedans : on ne la rejette pas.</li>
<li>Largeur proportionnelle à $\\tfrac1{\\sqrt n}$ ; loi des grands nombres : $P(|F-p|\\ge\\delta)\\le\\tfrac1{4n\\delta^2}\\to0$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: compute the 95 % fluctuation interval, then compare the observed frequency.</b></p>
<p>A manufacturer claims $20\\,\\%$ of parts are defective ($p=0.2$). In a sample of $n=625$ parts, $150$ are defective. Is the claim credible?</p>
<ol><li>Conditions: $n\\ge30$, $np=125\\ge5$, $n(1-p)=500\\ge5$, so the asymptotic interval can be used.</li>
<li>Half-width: $1.96\\sqrt{\\dfrac{p(1-p)}{n}}$.</li></ol>
$$\\begin{aligned}\\sqrt{\\frac{0.2\\times0.8}{625}} &=\\sqrt{0.000256} \\\\ &=0.016, \\\\ 1.96\\times0.016 &\\approx0.0314.\\end{aligned}$$
<ol start="3"><li>Interval: $[0.1686\\,;\\,0.2314]$.</li>
<li>Observed frequency: $\\tfrac{150}{625}=0.24$, outside the interval: we <b>reject</b> the claim, with about a $5\\,\\%$ risk of being wrong.</li></ol>`,
      mistakes: `<ul>
<li>❌ Half-width $1.96\\times\\dfrac{0.5\\times0.5}{100}=0.0049$ for $p=0.5$, $n=100$ → the square root is missing → ✅ $1.96\\sqrt{\\dfrac{0.25}{100}}=1.96\\times0.05=0.098$.</li>
<li>❌ “With $n=200$ instead of $100$, the band is twice as narrow” → the width is proportional to $\\tfrac1{\\sqrt n}$ and $\\tfrac1{\\sqrt2}\\approx0.71$ → ✅ to halve it you need $n=400$.</li>
<li>❌ “$0.52$ is in $[0.402\\,;\\,0.598]$, so the coin is fair, it is proved” → we merely have <i>no reason to reject</i> $p=0.5$ → ✅ conclude “the hypothesis is not rejected at the 95 % level”.</li>
</ul>`,
      recap: `<ul>
<li>Sample frequency: $E(F)=p$, $V(F)=\\dfrac{p(1-p)}{n}$.</li>
<li>95 % fluctuation interval: $\\left[p-1.96\\sqrt{\\tfrac{p(1-p)}{n}}\\,;\\,p+1.96\\sqrt{\\tfrac{p(1-p)}{n}}\\right]$ (if $n\\ge30$, $np\\ge5$, $n(1-p)\\ge5$).</li>
<li>Observed frequency outside the interval: reject the hypothesis on $p$; inside: do not reject it.</li>
<li>Width proportional to $\\tfrac1{\\sqrt n}$; law of large numbers: $P(|F-p|\\ge\\delta)\\le\\tfrac1{4n\\delta^2}\\to0$.</li>
</ul>`
    }
  },

  'francais/algorithmique-boucles-variables': {
    fr: {
      example: `<p><b>Méthode : suivre les variables à la main dans un tableau, tour par tour.</b></p>
<p>Un capital de $200$ € est placé à $5\\,\\%$ par an. Combien d’années pour atteindre $300$ € ?</p>
<pre><code>c = 200
n = 0
while c &lt; 300:
    c = c * 1.05
    n = n + 1</code></pre>
<ol><li>Avant la boucle : $c=200$, $n=0$. L’invariant est « $c=200\\times1{,}05^n$ ».</li>
<li>Le test $c&lt;300$ est fait <i>avant</i> chaque tour, donc on s’arrête dès que $c\\ge300$. Les valeurs de $c$ (arrondies) : $n=1$ : $210$ ; $n=2$ : $220{,}5$ ; … ; $n=8$ : $295{,}49$ ; $n=9$ : $310{,}27$.</li>
<li>À $n=8$, $c<300$ : la boucle continue. À $n=9$, $c\\ge300$ : elle s’arrête et $n=9$.</li>
<li><b>Vérification</b> : $200\\times1{,}05^8\\approx295{,}49<300\\le200\\times1{,}05^9\\approx310{,}27$, donc $9$ est le plus petit entier convenable ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ Échanger deux variables par <code>a = b</code> puis <code>b = a % b</code> pour $a=48$, $b=18$ → après la première ligne $a$ vaut déjà $18$ et $b=18\\,\\%\\,18=0$ : on affiche $18$ au lieu de $6$ → ✅ calculer d’abord <code>r = a % b</code>, puis <code>a = b</code>, <code>b = r</code> : $(18,12)$, $(12,6)$, $(6,0)$.</li>
<li>❌ Calculer $1+2+3+4+5$ avec <code>for i in range(1, 5)</code> → <code>range(1, 5)</code> s’arrête à $4$ : on obtient $10$ → ✅ <code>range(1, 6)</code> donne $15$.</li>
<li>❌ Écrire <code>while c &gt; 300</code> pour le seuil précédent → à l’entrée $c=200$ n’est pas $&gt;300$, la boucle ne s’exécute pas et $n=0$ → ✅ on continue <i>tant que</i> le seuil n’est pas atteint : <code>while c &lt; 300</code>.</li>
</ul>`,
      recap: `<ul>
<li>Affectation <code>x = expression</code> : on calcule avec les valeurs actuelles, puis on range le résultat.</li>
<li><code>while</code> répète tant que la condition est vraie ; <code>for i in range(1, n+1)</code> répète pour $i=1,\\dots,n$.</li>
<li>Euclide : <code>r = a % b</code>, puis <code>a = b</code>, <code>b = r</code>, jusqu’à $b=0$ ; le PGCD est $a$.</li>
<li>Pour prouver une boucle : un <b>invariant</b> et une quantité qui <b>décroît</b> (ou croît vers le seuil) pour garantir l’arrêt.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: follow the variables by hand in a table, one turn at a time.</b></p>
<p>A capital of $200$ € earns $5\\,\\%$ per year. How many years to reach $300$ €?</p>
<pre><code>c = 200
n = 0
while c &lt; 300:
    c = c * 1.05
    n = n + 1</code></pre>
<ol><li>Before the loop: $c=200$, $n=0$. The invariant is “$c=200\\times1.05^n$”.</li>
<li>The test $c&lt;300$ is made <i>before</i> each turn, so we stop as soon as $c\\ge300$. Values of $c$ (rounded): $n=1$: $210$; $n=2$: $220.5$; … ; $n=8$: $295.49$; $n=9$: $310.27$.</li>
<li>At $n=8$, $c<300$: the loop goes on. At $n=9$, $c\\ge300$: it stops and $n=9$.</li>
<li><b>Check</b>: $200\\times1.05^8\\approx295.49<300\\le200\\times1.05^9\\approx310.27$, so $9$ is the smallest suitable integer ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ Updating with <code>a = b</code> then <code>b = a % b</code> for $a=48$, $b=18$ → after the first line $a$ is already $18$ and $b=18\\,\\%\\,18=0$: the output is $18$ instead of $6$ → ✅ compute <code>r = a % b</code> first, then <code>a = b</code>, <code>b = r</code>: $(18,12)$, $(12,6)$, $(6,0)$.</li>
<li>❌ Computing $1+2+3+4+5$ with <code>for i in range(1, 5)</code> → <code>range(1, 5)</code> stops at $4$: the result is $10$ → ✅ <code>range(1, 6)</code> gives $15$.</li>
<li>❌ Writing <code>while c &gt; 300</code> for the threshold above → at the start $c=200$ is not $&gt;300$, the loop never runs and $n=0$ → ✅ keep going <i>while</i> the threshold is not reached: <code>while c &lt; 300</code>.</li>
</ul>`,
      recap: `<ul>
<li>Assignment <code>x = expression</code>: compute with the current values, then store the result.</li>
<li><code>while</code> repeats as long as the condition is true; <code>for i in range(1, n+1)</code> repeats for $i=1,\\dots,n$.</li>
<li>Euclid: <code>r = a % b</code>, then <code>a = b</code>, <code>b = r</code>, until $b=0$; the GCD is $a$.</li>
<li>To prove a loop: an <b>invariant</b> and a quantity that <b>decreases</b> (or grows towards the threshold) so it must stop.</li>
</ul>`
    }
  },

  'ib/ib-volumes-revolution': {
    fr: {
      example: `<p><b>Méthode : bornes par intersection, puis aire $\\int(f-g)$ et volume $\\pi\\int(f^2-g^2)$.</b></p>
<p>Soit $R$ la région entre $f(x)=\\sqrt x$ et $g(x)=x$. Calculer son aire puis le volume obtenu en la faisant tourner autour de l’axe des $x$.</p>
<ol><li>Bornes : $\\sqrt x=x\\Rightarrow x=0$ ou $x=1$. Sur $]0\\,;\\,1[$, $\\sqrt x>x$ (par exemple $\\sqrt{0{,}25}=0{,}5>0{,}25$), donc $f$ est au-dessus.</li>
<li>Aire :</li></ol>
$$\\begin{aligned}\\int_0^1(\\sqrt x-x)\\,\\mathrm dx &=\\left[\\tfrac23x^{3/2}-\\tfrac{x^2}2\\right]_0^1 \\\\ &=\\tfrac23-\\tfrac12=\\tfrac16.\\end{aligned}$$
<ol start="3"><li>Volume : le solide est un disque percé (rayon extérieur $f$, intérieur $g$), on soustrait donc les <i>volumes</i> des deux solides :</li></ol>
$$\\begin{aligned}V &=\\pi\\int_0^1(x-x^2)\\,\\mathrm dx \\\\ &=\\pi\\left(\\tfrac12-\\tfrac13\\right)=\\tfrac\\pi6 \\\\ &\\approx0{,}524.\\end{aligned}$$
<ol start="4"><li><b>Vérification</b> : $V>0$ et l’aire est positive ; $V<\\pi\\int_0^1x\\,\\mathrm dx=\\tfrac\\pi2$ (le solide plein de $y=\\sqrt x$), cohérent ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ $V=\\pi\\int_0^1(\\sqrt x-x)^2\\,\\mathrm dx=\\tfrac\\pi{30}$ → on a élevé la <i>différence</i> au carré, alors qu’il faut soustraire les carrés → ✅ $V=\\pi\\int_0^1(x-x^2)\\,\\mathrm dx=\\tfrac\\pi6$.</li>
<li>❌ Volume de $y=x$ sur $[0\\,;\\,3]$ : $\\pi\\int_0^3x\\,\\mathrm dx=\\tfrac{9\\pi}2$ (ou oublier $\\pi$ : $9$) → le rayon du disque est $y$, l’aire est $\\pi y^2$ → ✅ $\\pi\\int_0^3x^2\\,\\mathrm dx=9\\pi$.</li>
<li>❌ Aire entre $y=x$ et $y=x^2$ calculée par $\\int_0^1(x^2-x)\\,\\mathrm dx=-\\tfrac16$ → la fonction du dessus a été mise en second → ✅ $\\int_0^1(x-x^2)\\,\\mathrm dx=\\tfrac16$ (croquis d’abord, une aire est positive).</li>
</ul>`,
      recap: `<ul>
<li>Rotation autour de l’axe des $x$ : $V=\\pi\\displaystyle\\int_a^by^2\\,\\mathrm dx$ (somme de disques d’aire $\\pi y^2$).</li>
<li>Entre $f\\ge g\\ge0$ : $V=\\pi\\displaystyle\\int_a^b(f^2-g^2)\\,\\mathrm dx$, et non $\\pi\\int(f-g)^2$.</li>
<li>Aire entre deux courbes avec $f\\ge g$ : $\\displaystyle\\int_a^b(f-g)\\,\\mathrm dx$.</li>
<li>Méthode : croquis, bornes en résolvant $f=g$, courbe du dessus, intégrale, vérification d’ordre de grandeur.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: limits from the intersections, then area $\\int(f-g)$ and volume $\\pi\\int(f^2-g^2)$.</b></p>
<p>Let $R$ be the region between $f(x)=\\sqrt x$ and $g(x)=x$. Find its area, then the volume when it is rotated about the $x$-axis.</p>
<ol><li>Limits: $\\sqrt x=x\\Rightarrow x=0$ or $x=1$. On $(0\\,;\\,1)$, $\\sqrt x>x$ (for example $\\sqrt{0.25}=0.5>0.25$), so $f$ is the upper curve.</li>
<li>Area:</li></ol>
$$\\begin{aligned}\\int_0^1(\\sqrt x-x)\\,\\mathrm dx &=\\left[\\tfrac23x^{3/2}-\\tfrac{x^2}2\\right]_0^1 \\\\ &=\\tfrac23-\\tfrac12=\\tfrac16.\\end{aligned}$$
<ol start="3"><li>Volume: the solid is a disc with a hole (outer radius $f$, inner radius $g$), so we subtract the <i>volumes</i> of the two solids:</li></ol>
$$\\begin{aligned}V &=\\pi\\int_0^1(x-x^2)\\,\\mathrm dx \\\\ &=\\pi\\left(\\tfrac12-\\tfrac13\\right)=\\tfrac\\pi6 \\\\ &\\approx0.524.\\end{aligned}$$
<ol start="4"><li><b>Check</b>: $V>0$ and the area is positive; $V<\\pi\\int_0^1x\\,\\mathrm dx=\\tfrac\\pi2$ (the full solid of $y=\\sqrt x$), which is consistent ✓.</li></ol>`,
      mistakes: `<ul>
<li>❌ $V=\\pi\\int_0^1(\\sqrt x-x)^2\\,\\mathrm dx=\\tfrac\\pi{30}$ → the <i>difference</i> was squared, but you must subtract the squares → ✅ $V=\\pi\\int_0^1(x-x^2)\\,\\mathrm dx=\\tfrac\\pi6$.</li>
<li>❌ Volume of $y=x$ on $[0\\,;\\,3]$: $\\pi\\int_0^3x\\,\\mathrm dx=\\tfrac{9\\pi}2$ (or forgetting $\\pi$: $9$) → the disc radius is $y$, its area is $\\pi y^2$ → ✅ $\\pi\\int_0^3x^2\\,\\mathrm dx=9\\pi$.</li>
<li>❌ Area between $y=x$ and $y=x^2$ computed as $\\int_0^1(x^2-x)\\,\\mathrm dx=-\\tfrac16$ → the upper function was put second → ✅ $\\int_0^1(x-x^2)\\,\\mathrm dx=\\tfrac16$ (sketch first; an area is positive).</li>
</ul>`,
      recap: `<ul>
<li>Rotation about the $x$-axis: $V=\\pi\\displaystyle\\int_a^by^2\\,\\mathrm dx$ (sum of discs of area $\\pi y^2$).</li>
<li>Between $f\\ge g\\ge0$: $V=\\pi\\displaystyle\\int_a^b(f^2-g^2)\\,\\mathrm dx$, not $\\pi\\int(f-g)^2$.</li>
<li>Area between two curves with $f\\ge g$: $\\displaystyle\\int_a^b(f-g)\\,\\mathrm dx$.</li>
<li>Method: sketch, limits from $f=g$, identify the upper curve, integrate, sanity-check the size.</li>
</ul>`
    }
  }
};
