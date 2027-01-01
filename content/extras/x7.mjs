export default {
  'olympiade/pigeonhole': {
    fr: {
      example: `<p><b>Méthode : choisir les tiroirs, puis compter.</b> Montrons que parmi 5 points d’un triangle équilatéral de côté 1, deux sont à distance $\\le \\tfrac{1}{2}$.</p>
<ol>
<li>Les milieux des côtés découpent le triangle en 4 petits triangles équilatéraux de côté $\\tfrac{1}{2}$. Ce sont nos tiroirs : ils couvrent tout le triangle, et le diamètre d’un tiroir est connu.</li>
<li>On a 5 points pour 4 tiroirs, et $5\\gt 4$ : deux points sont dans le même petit triangle (bord compris).</li>
<li>Dans un triangle équilatéral de côté $\\tfrac{1}{2}$, la plus grande distance entre deux points est celle de ses sommets, soit $\\tfrac{1}{2}$. Donc ces deux points sont à distance $\\le \\tfrac{1}{2}$. ∎</li>
</ol>
<p><b>Vérification :</b> 4 points ne suffisent pas. Les trois sommets et le centre sont à distance $1$ ou $\\tfrac{1}{\\sqrt{3}}\\approx 0{,}58\\gt \\tfrac{1}{2}$ : le « 5 » est bien nécessaire.</p>`,
      mistakes: `<ul>
<li>❌ « 25 objets dans 6 tiroirs : un tiroir en contient au moins $\\lfloor 25/6\\rfloor =4$ » → on a oublié d’arrondir vers le haut ✅ $\\lceil 25/6\\rceil =5$ (car $6\\times 4=24\\lt 25$).</li>
<li>❌ « Je choisis 5 nombres dans $\\{1,\\dots ,10\\}$, il y en a deux de somme 11 (5 tiroirs) » → il faut $m\\gt n$ : $1,2,3,4,5$ n’ont aucune somme égale à 11 ✅ il faut 6 nombres.</li>
<li>❌ « 4 points dans un carré de côté 1 : deux sont à distance $\\le \\tfrac{\\sqrt{2}}{2}$ » → les 4 sommets sont deux à deux à distance $\\ge 1$ ✅ avec $k=2$, il faut $k^{2}+1=5$ points.</li>
</ul>`,
      recap: `<ul>
<li>$m$ objets dans $n$ tiroirs : un tiroir en contient au moins $\\lceil \\tfrac{m}{n}\\rceil$ ; si $m\\gt n$, au moins deux.</li>
<li>Le principe ne dit pas <i>quel</i> tiroir : il garantit seulement son existence.</li>
<li>Tout l’art est de choisir les tiroirs : petits carrés, restes modulo $n$, parités, partie impaire…</li>
<li>Vérifier que les tiroirs couvrent tous les objets et qu’on a bien $m\\gt n$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : fidio ny tiroir, avy eo isao.</b> Aporofo fa amin’ny teboka 5 ao anaty telozoro ekilaterale misy lafiny 1, misy roa izay tsy mihoatra ny $\\tfrac{1}{2}$ ny elanelany.</p>
<ol>
<li>Ny afovoan’ny lafiny dia mizara ny telozoro ho telozoro ekilaterale kely 4 misy lafiny $\\tfrac{1}{2}$. Ireo no tiroir : mandrakotra ny telozoro manontolo izy, ary fantatra ny elanelana lehibe indrindra ao anatiny.</li>
<li>Teboka 5 no misy ary tiroir 4 : $5\\gt 4$. Noho izany, misy teboka roa ao anaty telozoro kely iray (miaraka amin’ny sisiny).</li>
<li>Ao anaty telozoro ekilaterale misy lafiny $\\tfrac{1}{2}$, ny elanelana lehibe indrindra dia ny eo amin’ny tendrony roa, izany hoe $\\tfrac{1}{2}$. Ka ny teboka roa dia tsy mihoatra ny $\\tfrac{1}{2}$ ny elanelany. ∎</li>
</ol>
<p><b>Fanamarinana :</b> tsy ampy ny teboka 4. Ny tendrony telo sy ny afovoany dia misy elanelana $1$ na $\\tfrac{1}{\\sqrt{3}}\\approx 0{,}58\\gt \\tfrac{1}{2}$. Ilaina tokoa ny 5.</p>`,
      mistakes: `<ul>
<li>❌ « Zavatra 25 ao anaty tiroir 6 : misy tiroir iray misy $\\lfloor 25/6\\rfloor =4$ farafahakeliny » → adino ny manatratra ny isa ambony ✅ $\\lceil 25/6\\rceil =5$ (satria $6\\times 4=24\\lt 25$).</li>
<li>❌ « Misafidy isa 5 ao amin’ny $\\{1,\\dots ,10\\}$, misy roa izay 11 ny fitambarany (tiroir 5) » → tsy maintsy $m\\gt n$ : ny $1,2,3,4,5$ dia tsy misy fitambarana 11 ✅ ilaina ny isa 6.</li>
<li>❌ « Teboka 4 ao anaty efamira misy lafiny 1 : misy roa tsy mihoatra ny $\\tfrac{\\sqrt{2}}{2}$ ny elanelany » → ny zoro efatra dia samy manana elanelana $\\ge 1$ ✅ amin’ny $k=2$, ilaina ny teboka $k^{2}+1=5$.</li>
</ul>`,
      recap: `<ul>
<li>Zavatra $m$ ao anaty tiroir $n$ : misy tiroir iray misy $\\lceil \\tfrac{m}{n}\\rceil$ farafahakeliny ; raha $m\\gt n$, roa farafahakeliny.</li>
<li>Tsy lazain’ny fitsipika hoe <i>iza</i> no tiroir : ny fisiany ihany no azo antoka.</li>
<li>Ny sarotra dia ny mifidy ny tiroir : efamira kely, sisa modulo $n$, parité…</li>
<li>Jereo fa mandrakotra ny zavatra rehetra ny tiroir ary $m\\gt n$ tokoa.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: choose the drawers, then count.</b> Let us show that among 5 points in an equilateral triangle of side 1, two are at distance $\\le \\tfrac{1}{2}$.</p>
<ol>
<li>The midpoints of the sides cut the triangle into 4 small equilateral triangles of side $\\tfrac{1}{2}$. These are our drawers: they cover the whole triangle and we know the diameter of each.</li>
<li>There are 5 points and 4 drawers, and $5\\gt 4$: two points lie in the same small triangle (boundary included).</li>
<li>In an equilateral triangle of side $\\tfrac{1}{2}$ the largest distance between two points is between two vertices, namely $\\tfrac{1}{2}$. So these two points are at distance $\\le \\tfrac{1}{2}$. ∎</li>
</ol>
<p><b>Check:</b> 4 points are not enough. The three vertices and the centre are at distance $1$ or $\\tfrac{1}{\\sqrt{3}}\\approx 0.58\\gt \\tfrac{1}{2}$ from each other, so the “5” is really needed.</p>`,
      mistakes: `<ul>
<li>❌ “25 objects in 6 drawers: some drawer has at least $\\lfloor 25/6\\rfloor =4$” → we forgot to round up ✅ $\\lceil 25/6\\rceil =5$ (because $6\\times 4=24\\lt 25$).</li>
<li>❌ “I pick 5 numbers in $\\{1,\\dots ,10\\}$, so two of them add up to 11 (5 drawers)” → we need $m\\gt n$: $1,2,3,4,5$ have no pair with sum 11 ✅ we need 6 numbers.</li>
<li>❌ “4 points in a unit square: two are within $\\tfrac{\\sqrt{2}}{2}$” → the 4 corners are pairwise at distance $\\ge 1$ ✅ with $k=2$ we need $k^{2}+1=5$ points.</li>
</ul>`,
      recap: `<ul>
<li>$m$ objects in $n$ drawers: some drawer holds at least $\\lceil \\tfrac{m}{n}\\rceil$; if $m\\gt n$, at least two.</li>
<li>The principle does not say <i>which</i> drawer: it only guarantees that one exists.</li>
<li>The art is choosing the drawers: small squares, remainders mod $n$, parities, odd parts…</li>
<li>Check that the drawers cover every object and that $m\\gt n$.</li>
</ul>`
    }
  },

  'francais/rotations-homotheties': {
    fr: {
      example: `<p><b>Méthode : homothétie de centre $C$ qui n’est pas l’origine, avec les vecteurs.</b> Soit $C(1\\,;\\,1)$, $A(3\\,;\\,2)$, $B(0\\,;\\,2)$ et $h$ l’homothétie de centre $C$ et de rapport $2$. Trouvons $A'$ et $B'$.</p>
<ol>
<li>Par définition, $\\overrightarrow{CA'}=2\\,\\overrightarrow{CA}$. Il faut donc partir du vecteur $\\overrightarrow{CA}$, pas des coordonnées de $A$.</li>
<li>$\\overrightarrow{CA}(2\\,;\\,1)$ donc $\\overrightarrow{CA'}(4\\,;\\,2)$ et $A'(1+4\\,;\\,1+2)=(5\\,;\\,3)$.</li>
<li>$\\overrightarrow{CB}(-1\\,;\\,1)$ donc $\\overrightarrow{CB'}(-2\\,;\\,2)$ et $B'(-1\\,;\\,3)$.</li>
</ol>
<p><b>Vérification :</b> $\\overrightarrow{AB}(-3\\,;\\,0)$ et $\\overrightarrow{A'B'}(-6\\,;\\,0)=2\\,\\overrightarrow{AB}$. Donc $A'B'=6=2\\times 3=2AB$ et $(A'B')\\parallel(AB)$ : c’est bien ce que le théorème annonce.</p>`,
      mistakes: `<ul>
<li>❌ Rapport 4, aire 2 cm² : « l’aire image vaut $2\\times 4=8$ cm² » → l’aire est multipliée par $k^2$, pas par $k$ ✅ $2\\times 16=32$ cm².</li>
<li>❌ Rapport $-2$, $AB=3$ : « $A'B'=-2\\times 3=-6$ » → une longueur ne peut pas être négative ✅ $A'B'=|-2|\\times 3=6$ (le signe de $k$ donne seulement le côté de $O$).</li>
<li>❌ Rotation de $90^\\circ$ de centre $C(1\\,;\\,0)$ et $A(3\\,;\\,1)$ : « $A'=(-1\\,;\\,3)$ » → la formule $(x\\,;\\,y)\\mapsto(-y\\,;\\,x)$ vaut seulement pour le centre $O$ ✅ $\\overrightarrow{CA}(2\\,;\\,1)\\mapsto(-1\\,;\\,2)$, donc $A'(0\\,;\\,2)$ (et $CA'=CA=\\sqrt{5}$).</li>
</ul>`,
      recap: `<ul>
<li>Rotation : conserve longueurs, angles, alignement et aires ; $OM'=OM$.</li>
<li>Homothétie de rapport $k$ : longueurs $\\times |k|$, aires $\\times k^2$, angles conservés, droite $\\to$ droite parallèle.</li>
<li>Homothétie : $\\overrightarrow{OM'}=k\\,\\overrightarrow{OM}$ ; $k\\lt 0$ place $M'$ de l’autre côté de $O$.</li>
<li>Centre différent de l’origine : on travaille d’abord avec les vecteurs issus du centre.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: a homothety whose centre is not the origin, using vectors.</b> Let $C(1\\,;\\,1)$, $A(3\\,;\\,2)$, $B(0\\,;\\,2)$, and let $h$ be the homothety with centre $C$ and ratio $2$. Find $A'$ and $B'$.</p>
<ol>
<li>By definition $\\overrightarrow{CA'}=2\\,\\overrightarrow{CA}$, so we must start from the vector $\\overrightarrow{CA}$, not from the coordinates of $A$.</li>
<li>$\\overrightarrow{CA}(2\\,;\\,1)$, so $\\overrightarrow{CA'}(4\\,;\\,2)$ and $A'(1+4\\,;\\,1+2)=(5\\,;\\,3)$.</li>
<li>$\\overrightarrow{CB}(-1\\,;\\,1)$, so $\\overrightarrow{CB'}(-2\\,;\\,2)$ and $B'(-1\\,;\\,3)$.</li>
</ol>
<p><b>Check:</b> $\\overrightarrow{AB}(-3\\,;\\,0)$ and $\\overrightarrow{A'B'}(-6\\,;\\,0)=2\\,\\overrightarrow{AB}$. So $A'B'=6=2\\times 3=2AB$ and $(A'B')\\parallel(AB)$, exactly as the theorem says.</p>`,
      mistakes: `<ul>
<li>❌ Ratio 4, area 2 cm²: “the image has area $2\\times 4=8$ cm²” → areas are multiplied by $k^2$, not $k$ ✅ $2\\times 16=32$ cm².</li>
<li>❌ Ratio $-2$, $AB=3$: “$A'B'=-2\\times 3=-6$” → a length cannot be negative ✅ $A'B'=|-2|\\times 3=6$ (the sign of $k$ only tells which side of $O$).</li>
<li>❌ $90^\\circ$ rotation about $C(1\\,;\\,0)$, $A(3\\,;\\,1)$: “$A'=(-1\\,;\\,3)$” → the formula $(x\\,;\\,y)\\mapsto(-y\\,;\\,x)$ only holds for centre $O$ ✅ $\\overrightarrow{CA}(2\\,;\\,1)\\mapsto(-1\\,;\\,2)$, so $A'(0\\,;\\,2)$ (and $CA'=CA=\\sqrt{5}$).</li>
</ul>`,
      recap: `<ul>
<li>Rotation: preserves lengths, angles, alignment and areas; $OM'=OM$.</li>
<li>Homothety of ratio $k$: lengths $\\times |k|$, areas $\\times k^2$, angles preserved, a line becomes a parallel line.</li>
<li>Homothety: $\\overrightarrow{OM'}=k\\,\\overrightarrow{OM}$; $k\\lt 0$ puts $M'$ on the other side of $O$.</li>
<li>Centre not at the origin: first work with vectors starting at the centre.</li>
</ul>`
    }
  },

  'ib/ib-integration': {
    fr: {
      example: `<p><b>Méthode : aire entre une courbe et l’axe des $x$, en tenant compte du signe.</b> Calculons l’aire de la région limitée par $y=x^{2}-6x+8$ et l’axe des $x$.</p>
<ol>
<li><b>Bornes :</b> $x^{2}-6x+8=(x-2)(x-4)=0$ donne $x=2$ et $x=4$.</li>
<li><b>Signe :</b> en $x=3$, $y=9-18+8=-1\\lt 0$ : la courbe est sous l’axe, donc l’intégrale serait négative ; l’aire est son opposée.</li>
<li><b>Primitive et calcul :</b></li>
</ol>
$$\\begin{aligned}
\\mathcal{A}&=-\\int_{2}^{4}(x^{2}-6x+8)\\,\\mathrm{d}x \\\\
&=-\\left[\\tfrac{x^{3}}{3}-3x^{2}+8x\\right]_{2}^{4} \\\\
&=-\\left(\\tfrac{16}{3}-\\tfrac{20}{3}\\right) \\\\
&=\\tfrac{4}{3}.
\\end{aligned}$$
<p><b>Vérification :</b> $F(4)=\\tfrac{64}{3}-48+32=\\tfrac{16}{3}$ et $F(2)=\\tfrac{8}{3}-12+16=\\tfrac{20}{3}$. De plus une arche de parabole de largeur $2$ a pour aire $\\tfrac{2^{3}}{6}=\\tfrac{4}{3}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « Aire entre $y=x^{2}-3x$ et l’axe, de 0 à 3 : $\\int_{0}^{3}(x^{2}-3x)\\,\\mathrm{d}x=-\\tfrac{9}{2}$ » → une aire n’est jamais négative : la courbe est sous l’axe ✅ $\\mathcal{A}=\\tfrac{9}{2}$.</li>
<li>❌ $\\int x^{3}\\,\\mathrm{d}x=x^{4}$ → on a oublié de diviser par le nouvel exposant (la dérivée de $x^{4}$ est $4x^{3}$) ✅ $\\tfrac{x^{4}}{4}+C$, et $\\int_{0}^{2}x^{3}\\,\\mathrm{d}x=4$.</li>
<li>❌ « $f'(x)=2x$ et $f(0)=3$, donc $f(x)=x^{2}$ » → on a oublié la constante $C$ ; $f(0)=0\\ne 3$ ✅ $f(x)=x^{2}+C$ avec $C=3$, soit $f(x)=x^{2}+3$.</li>
</ul>`,
      recap: `<ul>
<li>$\\int x^{n}\\,\\mathrm{d}x=\\tfrac{x^{n+1}}{n+1}+C$ pour $n\\ne -1$ ; on intègre terme à terme.</li>
<li>$\\int_{a}^{b}f(x)\\,\\mathrm{d}x=F(b)-F(a)$ où $F'=f$ ($f$ continue).</li>
<li>Aire : chercher les bornes (zéros), étudier le signe, puis intégrer $|f|$ ; entre deux courbes, on intègre « haut $-$ bas ».</li>
<li>Méthodes numériques : trapèzes et rectangles convergent vers l’intégrale quand $n\\to\\infty$.</li>
<li>Une condition comme $f(1)=5$ fixe la constante $C$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: area between a curve and the $x$-axis, taking the sign into account.</b> Let us find the area of the region bounded by $y=x^{2}-6x+8$ and the $x$-axis.</p>
<ol>
<li><b>Limits:</b> $x^{2}-6x+8=(x-2)(x-4)=0$ gives $x=2$ and $x=4$.</li>
<li><b>Sign:</b> at $x=3$, $y=9-18+8=-1\\lt 0$: the curve is below the axis, so the integral would be negative; the area is its opposite.</li>
<li><b>Antiderivative and evaluation:</b></li>
</ol>
$$\\begin{aligned}
\\mathcal{A}&=-\\int_{2}^{4}(x^{2}-6x+8)\\,\\mathrm{d}x \\\\
&=-\\left[\\tfrac{x^{3}}{3}-3x^{2}+8x\\right]_{2}^{4} \\\\
&=-\\left(\\tfrac{16}{3}-\\tfrac{20}{3}\\right) \\\\
&=\\tfrac{4}{3}.
\\end{aligned}$$
<p><b>Check:</b> $F(4)=\\tfrac{64}{3}-48+32=\\tfrac{16}{3}$ and $F(2)=\\tfrac{8}{3}-12+16=\\tfrac{20}{3}$. Also, a parabola arch of width $2$ has area $\\tfrac{2^{3}}{6}=\\tfrac{4}{3}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “Area between $y=x^{2}-3x$ and the axis, from 0 to 3: $\\int_{0}^{3}(x^{2}-3x)\\,\\mathrm{d}x=-\\tfrac{9}{2}$” → an area is never negative: the curve is below the axis ✅ $\\mathcal{A}=\\tfrac{9}{2}$.</li>
<li>❌ $\\int x^{3}\\,\\mathrm{d}x=x^{4}$ → we forgot to divide by the new power (the derivative of $x^{4}$ is $4x^{3}$) ✅ $\\tfrac{x^{4}}{4}+C$, and $\\int_{0}^{2}x^{3}\\,\\mathrm{d}x=4$.</li>
<li>❌ “$f'(x)=2x$ and $f(0)=3$, so $f(x)=x^{2}$” → the constant $C$ was forgotten; $f(0)=0\\ne 3$ ✅ $f(x)=x^{2}+C$ with $C=3$, so $f(x)=x^{2}+3$.</li>
</ul>`,
      recap: `<ul>
<li>$\\int x^{n}\\,\\mathrm{d}x=\\tfrac{x^{n+1}}{n+1}+C$ for $n\\ne -1$; integrate term by term.</li>
<li>$\\int_{a}^{b}f(x)\\,\\mathrm{d}x=F(b)-F(a)$ where $F'=f$ ($f$ continuous).</li>
<li>Area: find the limits (zeros), check the sign, then integrate $|f|$; between two curves integrate “top $-$ bottom”.</li>
<li>Numerical methods: trapezia and rectangles converge to the integral as $n\\to\\infty$.</li>
<li>A condition such as $f(1)=5$ fixes the constant $C$.</li>
</ul>`
    }
  },

  'olympiade/recurrence-triominos': {
    fr: {
      example: `<p><b>Méthode : démonstration par récurrence en trois temps.</b> Montrons que pour tout $n\\ge 1$ : $P(n)\\;:\\; 1+3+5+\\dots +(2n-1)=n^{2}$.</p>
<ol>
<li><b>Initialisation :</b> pour $n=1$, le membre de gauche vaut $1$ et $1^{2}=1$. Sans ce point de départ, la chaîne des implications ne démarre pas.</li>
<li><b>Hérédité :</b> on fixe un $n\\ge 1$ et on suppose $P(n)$. On ajoute le terme suivant, $2n+1$ :</li>
</ol>
$$\\begin{aligned}
1+3+\\dots +(2n-1)+(2n+1)&=n^{2}+(2n+1) \\\\
&=(n+1)^{2}.
\\end{aligned}$$
<p>C’est exactement $P(n+1)$ : on a utilisé l’hypothèse pour remplacer la somme déjà connue.</p>
<ol start="3">
<li><b>Conclusion :</b> $P(1)$ est vraie et $P(n)\\Rightarrow P(n+1)$, donc $P(n)$ est vraie pour tout $n\\ge 1$.</li>
</ol>
<p><b>Vérification :</b> $n=5$ : $1+3+5+7+9=25=5^{2}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $4^{n}+1$ est divisible par 3 : $4^{n+1}+1=4(4^{n}+1)-3$, donc l’hérédité marche » → on a oublié l’initialisation ; $4^{1}+1=5$ n’est pas divisible par 3 ✅ l’hérédité seule ne prouve rien, il faut aussi un premier cas vrai.</li>
<li>❌ « Supposons $P(n)$ vraie pour tout $n$, montrons $P(n+1)$ » → c’est supposer ce qu’on veut démontrer ✅ on suppose $P(n)$ pour <i>un</i> entier $n$ fixé et on en déduit $P(n+1)$.</li>
<li>❌ Pavage : « on montre seulement qu’on peut paver $2^{n}\\times 2^{n}$ privé d’un <i>coin</i> » → dans les trois autres quadrants la case manquante est près du centre, pas un coin ✅ l’énoncé doit valoir pour une case quelconque.</li>
</ul>`,
      recap: `<ul>
<li>Récurrence : initialisation ($P(n_0)$ vraie) + hérédité ($P(n)\\Rightarrow P(n+1)$) ⇒ $P(n)$ pour tout $n\\ge n_0$.</li>
<li>Dans l’hérédité, $n$ est fixé : on utilise l’hypothèse de récurrence pour atteindre $P(n+1)$.</li>
<li>Pavage : $2^n\\times 2^n$ privé d’une case quelconque se pave avec $\\tfrac{4^n-1}{3}$ triominos.</li>
<li>Renforcer l’énoncé (« case quelconque ») rend souvent l’hérédité possible.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : porofo amin’ny famerimberenana amin’ny dingana telo.</b> Aporofo fa ho an’ny $n\\ge 1$ rehetra : $P(n)\\;:\\; 1+3+5+\\dots +(2n-1)=n^{2}$.</p>
<ol>
<li><b>Fanombohana :</b> amin’ny $n=1$, ny ankavia dia $1$ ary $1^{2}=1$. Raha tsy misy ity fanombohana ity, tsy mandeha ny rojo.</li>
<li><b>Fandehanana :</b> raisina $n\\ge 1$ ary ataontsika fa marina ny $P(n)$. Ampiana ny teny manaraka, $2n+1$ :</li>
</ol>
$$\\begin{aligned}
1+3+\\dots +(2n-1)+(2n+1)&=n^{2}+(2n+1) \\\\
&=(n+1)^{2}.
\\end{aligned}$$
<p>Io ny $P(n+1)$ marina : nampiasaina ny hypothèse de récurrence hanolorana ny fitambarana fantatra.</p>
<ol start="3">
<li><b>Famaranana :</b> marina ny $P(1)$ ary $P(n)\\Rightarrow P(n+1)$, ka marina ny $P(n)$ ho an’ny $n\\ge 1$ rehetra.</li>
</ol>
<p><b>Fanamarinana :</b> $n=5$ : $1+3+5+7+9=25=5^{2}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « Azo zaraina amin’ny 3 ny $4^{n}+1$ : $4^{n+1}+1=4(4^{n}+1)-3$, ka mandeha ny fandehanana » → adino ny fanombohana ; $4^{1}+1=5$ dia tsy azo zaraina amin’ny 3 ✅ tsy ampy ny fandehanana irery, ilaina ihany koa ny tranga voalohany marina.</li>
<li>❌ « Ataontsika fa marina ny $P(n)$ ho an’ny $n$ rehetra, aporofo ny $P(n+1)$ » → izany dia manaiky ny zavatra tian’ny hoporofoina ✅ ataontsika fa marina ny $P(n)$ ho an’ny $n$ <i>iray</i> voafidy, dia alaina ny $P(n+1)$.</li>
<li>❌ Fandrakofana : « aporofo fotsiny fa azo rakofana ny $2^{n}\\times 2^{n}$ esorina <i>zoro</i> » → ao amin’ny quadrant telo hafa, ny efamira tsy ampy dia eo akaikin’ny afovoany, tsy zoro ✅ tsy maintsy marina ho an’ny efamira na inona na inona ny fanambarana.</li>
</ul>`,
      recap: `<ul>
<li>Famerimberenana : fanombohana (marina ny $P(n_0)$) + fandehanana ($P(n)\\Rightarrow P(n+1)$) ⇒ $P(n)$ ho an’ny $n\\ge n_0$ rehetra.</li>
<li>Ao amin’ny fandehanana, voafidy ny $n$ : ampiasaina ny hypothèse de récurrence mba hahatongavana amin’ny $P(n+1)$.</li>
<li>Fandrakofana : azo rakofana amin’ny triomino $\\tfrac{4^n-1}{3}$ ny $2^n\\times 2^n$ esorina efamira na inona na inona.</li>
<li>Ny fampatanjahana ny fanambarana (« efamira na inona na inona ») no mahatonga matetika ny fandehanana ho azo atao.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: a proof by induction in three steps.</b> Let us show that for all $n\\ge 1$: $P(n)\\;:\\; 1+3+5+\\dots +(2n-1)=n^{2}$.</p>
<ol>
<li><b>Base case:</b> for $n=1$ the left side is $1$ and $1^{2}=1$. Without this starting point the chain of implications never begins.</li>
<li><b>Inductive step:</b> fix $n\\ge 1$ and assume $P(n)$. Add the next term, $2n+1$:</li>
</ol>
$$\\begin{aligned}
1+3+\\dots +(2n-1)+(2n+1)&=n^{2}+(2n+1) \\\\
&=(n+1)^{2}.
\\end{aligned}$$
<p>This is exactly $P(n+1)$: we used the hypothesis to replace the sum we already know.</p>
<ol start="3">
<li><b>Conclusion:</b> $P(1)$ is true and $P(n)\\Rightarrow P(n+1)$, so $P(n)$ holds for every $n\\ge 1$.</li>
</ol>
<p><b>Check:</b> $n=5$: $1+3+5+7+9=25=5^{2}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$4^{n}+1$ is divisible by 3: $4^{n+1}+1=4(4^{n}+1)-3$, so the inductive step works” → the base case is missing; $4^{1}+1=5$ is not divisible by 3 ✅ the inductive step alone proves nothing, we also need a first true case.</li>
<li>❌ “Assume $P(n)$ for all $n$, and show $P(n+1)$” → this assumes what we want to prove ✅ assume $P(n)$ for <i>one</i> fixed $n$ and deduce $P(n+1)$.</li>
<li>❌ Tiling: “we only prove that $2^{n}\\times 2^{n}$ minus a <i>corner</i> can be tiled” → in the other three quadrants the missing cell is near the centre, not a corner ✅ the statement must hold for any removed cell.</li>
</ul>`,
      recap: `<ul>
<li>Induction: base case ($P(n_0)$ true) + inductive step ($P(n)\\Rightarrow P(n+1)$) ⇒ $P(n)$ for all $n\\ge n_0$.</li>
<li>In the inductive step $n$ is fixed: use the induction hypothesis to reach $P(n+1)$.</li>
<li>Tiling: a $2^n\\times 2^n$ board minus any one cell is tiled by $\\tfrac{4^n-1}{3}$ L-triominoes.</li>
<li>Strengthening the statement (“any cell”) often makes the inductive step possible.</li>
</ul>`
    }
  },

  'universite/arithmetique-modulaire': {
    fr: {
      example: `<p><b>Méthode : résoudre $ax\\equiv b\\pmod{n}$ en inversant $a$.</b> Résolvons $5x\\equiv 4\\pmod{13}$.</p>
<ol>
<li><b>Inversible ?</b> $\\operatorname{pgcd}(5,13)=1$, donc le théorème 2 garantit un inverse de $5$ modulo $13$.</li>
<li><b>Trouver l’inverse</b> par l’algorithme d’Euclide remonté (Bézout) :</li>
</ol>
$$\\begin{aligned}
13&=2\\cdot 5+3, \\\\
5&=1\\cdot 3+2, \\\\
3&=1\\cdot 2+1, \\\\
1&=2\\cdot 13-5\\cdot 5.
\\end{aligned}$$
<p>Donc $-5\\cdot 5\\equiv 1\\pmod{13}$ : l’inverse est $-5\\equiv 8$.</p>
<ol start="3">
<li><b>Multiplier</b> les deux côtés par $8$ (autorisé, proposition 1) : $x\\equiv 8\\cdot 4=32\\equiv 6\\pmod{13}$.</li>
</ol>
<p><b>Vérification :</b> $5\\cdot 6=30=2\\cdot 13+4\\equiv 4$ ✓. Et $5\\cdot 8=40=3\\cdot 13+1\\equiv 1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $6\\cdot 2\\equiv 6\\cdot 5\\pmod 9$, donc $2\\equiv 5\\pmod 9$ » → $6$ n’est pas inversible modulo $9$ ($\\operatorname{pgcd}=3$), on ne peut pas simplifier ✅ on obtient seulement $2\\equiv 5\\pmod 3$ (on divise aussi le module).</li>
<li>❌ « $2^{10}\\bmod 7$ : $10\\equiv 3\\pmod 7$, donc $2^{10}\\equiv 2^{3}=8\\equiv 1$ » → c’est l’exposant qui se réduit modulo $p-1=6$, pas modulo $7$ ✅ $10\\equiv 4\\pmod 6$, donc $2^{10}\\equiv 2^{4}=16\\equiv 2$ (et $1024=7\\cdot 146+2$).</li>
<li>❌ « $2^{8}\\equiv 1\\pmod 9$ par Fermat » → Fermat exige $p$ premier, et $9=3^2$ ne l’est pas ✅ $2^{8}=256=9\\cdot 28+4\\equiv 4\\pmod 9$.</li>
</ul>`,
      recap: `<ul>
<li>$a\\equiv b\\pmod n$ signifie $n\\mid a-b$ ; on peut additionner et multiplier les congruences.</li>
<li>$a$ est inversible modulo $n$ si et seulement si $\\operatorname{pgcd}(a,n)=1$ ; l’inverse se trouve avec Bézout.</li>
<li>On ne simplifie par $a$ que s’il est inversible modulo $n$.</li>
<li>Fermat : $p$ premier, $p\\nmid a$ ⇒ $a^{p-1}\\equiv 1\\pmod p$ ; les exposants se réduisent modulo $p-1$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : famahana ny $ax\\equiv b\\pmod{n}$ amin’ny fakana ny inverse an’ny $a$.</b> Vahaolana ny $5x\\equiv 4\\pmod{13}$.</p>
<ol>
<li><b>Inversible ve ?</b> $\\operatorname{pgcd}(5,13)=1$, ka manome antoka ny teorema 2 fa misy inverse ny $5$ modulo $13$.</li>
<li><b>Hitady ny inverse</b> amin’ny algorithme d’Euclide miakatra (Bézout) :</li>
</ol>
$$\\begin{aligned}
13&=2\\cdot 5+3, \\\\
5&=1\\cdot 3+2, \\\\
3&=1\\cdot 2+1, \\\\
1&=2\\cdot 13-5\\cdot 5.
\\end{aligned}$$
<p>Dia $-5\\cdot 5\\equiv 1\\pmod{13}$ : ny inverse dia $-5\\equiv 8$.</p>
<ol start="3">
<li><b>Ampitomboina</b> amin’ny $8$ ny andaniny roa (azo atao, propozisiona 1) : $x\\equiv 8\\cdot 4=32\\equiv 6\\pmod{13}$.</li>
</ol>
<p><b>Fanamarinana :</b> $5\\cdot 6=30=2\\cdot 13+4\\equiv 4$ ✓. Ary $5\\cdot 8=40=3\\cdot 13+1\\equiv 1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $6\\cdot 2\\equiv 6\\cdot 5\\pmod 9$, ka $2\\equiv 5\\pmod 9$ » → tsy inversible modulo $9$ ny $6$ ($\\operatorname{pgcd}=3$), ka tsy azo atao ny manala azy ✅ azo ihany $2\\equiv 5\\pmod 3$ (zaraina koa ny modulo).</li>
<li>❌ « $2^{10}\\bmod 7$ : $10\\equiv 3\\pmod 7$, ka $2^{10}\\equiv 2^{3}=8\\equiv 1$ » → ny exposant no mihena modulo $p-1=6$, fa tsy modulo $7$ ✅ $10\\equiv 4\\pmod 6$, ka $2^{10}\\equiv 2^{4}=16\\equiv 2$ (ary $1024=7\\cdot 146+2$).</li>
<li>❌ « $2^{8}\\equiv 1\\pmod 9$ araka an’i Fermat » → mitaky $p$ premier i Fermat, ary $9=3^2$ dia tsy premier ✅ $2^{8}=256=9\\cdot 28+4\\equiv 4\\pmod 9$.</li>
</ul>`,
      recap: `<ul>
<li>$a\\equiv b\\pmod n$ dia midika hoe $n\\mid a-b$ ; azo atao ny manampy sy mampitombo congruence.</li>
<li>Inversible modulo $n$ ny $a$ raha $\\operatorname{pgcd}(a,n)=1$ ihany ; hita amin’ny Bézout ny inverse.</li>
<li>Tsy azo asimplifiana amin’ny $a$ afa-tsy raha inversible modulo $n$ izy.</li>
<li>Fermat : $p$ premier, $p\\nmid a$ ⇒ $a^{p-1}\\equiv 1\\pmod p$ ; ny exposant dia mihena modulo $p-1$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: solve $ax\\equiv b\\pmod{n}$ by inverting $a$.</b> Let us solve $5x\\equiv 4\\pmod{13}$.</p>
<ol>
<li><b>Invertible?</b> $\\gcd(5,13)=1$, so Theorem 2 guarantees an inverse of $5$ modulo $13$.</li>
<li><b>Find the inverse</b> with the Euclidean algorithm run backwards (Bézout):</li>
</ol>
$$\\begin{aligned}
13&=2\\cdot 5+3, \\\\
5&=1\\cdot 3+2, \\\\
3&=1\\cdot 2+1, \\\\
1&=2\\cdot 13-5\\cdot 5.
\\end{aligned}$$
<p>So $-5\\cdot 5\\equiv 1\\pmod{13}$: the inverse is $-5\\equiv 8$.</p>
<ol start="3">
<li><b>Multiply</b> both sides by $8$ (allowed, Proposition 1): $x\\equiv 8\\cdot 4=32\\equiv 6\\pmod{13}$.</li>
</ol>
<p><b>Check:</b> $5\\cdot 6=30=2\\cdot 13+4\\equiv 4$ ✓. And $5\\cdot 8=40=3\\cdot 13+1\\equiv 1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$6\\cdot 2\\equiv 6\\cdot 5\\pmod 9$, so $2\\equiv 5\\pmod 9$” → $6$ is not invertible modulo $9$ ($\\gcd=3$), so we cannot cancel it ✅ we only get $2\\equiv 5\\pmod 3$ (the modulus is divided too).</li>
<li>❌ “$2^{10}\\bmod 7$: $10\\equiv 3\\pmod 7$, so $2^{10}\\equiv 2^{3}=8\\equiv 1$” → the exponent is reduced modulo $p-1=6$, not modulo $7$ ✅ $10\\equiv 4\\pmod 6$, so $2^{10}\\equiv 2^{4}=16\\equiv 2$ (and $1024=7\\cdot 146+2$).</li>
<li>❌ “$2^{8}\\equiv 1\\pmod 9$ by Fermat” → Fermat needs $p$ prime, and $9=3^2$ is not ✅ $2^{8}=256=9\\cdot 28+4\\equiv 4\\pmod 9$.</li>
</ul>`,
      recap: `<ul>
<li>$a\\equiv b\\pmod n$ means $n\\mid a-b$; congruences can be added and multiplied.</li>
<li>$a$ is invertible modulo $n$ if and only if $\\gcd(a,n)=1$; find the inverse with Bézout.</li>
<li>Cancel $a$ only when it is invertible modulo $n$.</li>
<li>Fermat: $p$ prime, $p\\nmid a$ ⇒ $a^{p-1}\\equiv 1\\pmod p$; exponents reduce modulo $p-1$.</li>
</ul>`
    }
  },

  'universite/continuite-tvi': {
    fr: {
      example: `<p><b>Méthode : trouver $\\delta$ en majorant le facteur gênant.</b> Montrons que $f(x)=\\tfrac{1}{x}$ est continue en $a=2$ et trouvons $\\delta$ pour $\\varepsilon=0{,}1$.</p>
<ol>
<li><b>Écrire la différence :</b> $\\left|\\tfrac{1}{x}-\\tfrac{1}{2}\\right|=\\tfrac{|x-2|}{2|x|}$. On veut faire apparaître $|x-2|$, qu’on contrôle.</li>
<li><b>Borner l’autre facteur :</b> si $|x-2|\\lt 1$, alors $x\\gt 1$, donc $\\tfrac{1}{2|x|}\\lt \\tfrac{1}{2}$. Ainsi $|f(x)-f(2)|\\lt \\tfrac{|x-2|}{2}$.</li>
<li><b>Choisir $\\delta$ :</b> il suffit que $\\tfrac{|x-2|}{2}\\le \\varepsilon$, c’est-à-dire $|x-2|\\le 2\\varepsilon$. Donc $\\delta=\\min(1,2\\varepsilon)$, soit $\\delta=0{,}2$ pour $\\varepsilon=0{,}1$.</li>
</ol>
<p><b>Vérification :</b> $x=2{,}2$ : $\\left|\\tfrac{1}{2{,}2}-\\tfrac{1}{2}\\right|\\approx 0{,}045\\lt 0{,}1$ ✓ ; $x=1{,}8$ : $\\approx 0{,}056\\lt 0{,}1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $f(x)=\\tfrac{1}{x}$ sur $[-1,1]$ : $f(-1)=-1\\lt 0\\lt 1=f(1)$, donc le TVI donne un zéro » → $f$ n’est pas continue en $0$ ✅ sans continuité sur tout l’intervalle, le TVI ne s’applique pas (ici $f$ ne s’annule jamais).</li>
<li>❌ « $f(x)=(x-1)^{2}$ : $f(0)=1\\gt 0$ et $f(2)=1\\gt 0$, donc pas de zéro » → le TVI donne une condition suffisante, pas nécessaire ✅ pas de changement de signe n’implique rien ; ici $f(1)=0$.</li>
<li>❌ « Pour $x^{2}$ en $a$, je prends $\\delta=\\tfrac{\\varepsilon}{|x+a|}$ » → $\\delta$ dépend de $x$, alors qu’il ne doit dépendre que de $a$ et $\\varepsilon$ ✅ on majore d’abord $|x+a|\\lt 2|a|+1$ et $\\delta=\\min\\left(1,\\tfrac{\\varepsilon}{2|a|+1}\\right)$.</li>
</ul>`,
      recap: `<ul>
<li>$f$ continue en $a$ : $\\forall\\varepsilon\\gt 0,\\exists\\delta\\gt 0$, $|x-a|\\lt\\delta\\Rightarrow|f(x)-f(a)|\\lt\\varepsilon$.</li>
<li>Méthode : écrire $|f(x)-f(a)|$, faire apparaître $|x-a|$, majorer le reste avec $|x-a|\\lt 1$, puis choisir $\\delta$.</li>
<li>$\\delta$ dépend de $a$ et de $\\varepsilon$, jamais de $x$.</li>
<li>TVI : $f$ continue sur $[a,b]$ et $f(a)\\lt 0\\lt f(b)$ ⇒ il existe $c\\in(a,b)$ avec $f(c)=0$.</li>
<li>Pour un zéro ou un point fixe : appliquer le TVI à $f$ ou à $f(x)-x$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : hitady ny $\\delta$ amin’ny fametrahana fetra ambony ho an’ny anton-kevitra manahirana.</b> Aporofo fa continue ao amin’ny $a=2$ ny $f(x)=\\tfrac{1}{x}$ ary tadiavo ny $\\delta$ ho an’ny $\\varepsilon=0{,}1$.</p>
<ol>
<li><b>Soraty ny fahasamihafana :</b> $\\left|\\tfrac{1}{x}-\\tfrac{1}{2}\\right|=\\tfrac{|x-2|}{2|x|}$. Tadiavina ny $|x-2|$, satria azontsika fehezina izy.</li>
<li><b>Ataovy voafetra ny anton-kevitra iray hafa :</b> raha $|x-2|\\lt 1$, dia $x\\gt 1$, ka $\\tfrac{1}{2|x|}\\lt \\tfrac{1}{2}$. Dia $|f(x)-f(2)|\\lt \\tfrac{|x-2|}{2}$.</li>
<li><b>Fidio ny $\\delta$ :</b> ampy raha $\\tfrac{|x-2|}{2}\\le \\varepsilon$, izany hoe $|x-2|\\le 2\\varepsilon$. Ka $\\delta=\\min(1,2\\varepsilon)$, izany hoe $\\delta=0{,}2$ ho an’ny $\\varepsilon=0{,}1$.</li>
</ol>
<p><b>Fanamarinana :</b> $x=2{,}2$ : $\\left|\\tfrac{1}{2{,}2}-\\tfrac{1}{2}\\right|\\approx 0{,}045\\lt 0{,}1$ ✓ ; $x=1{,}8$ : $\\approx 0{,}056\\lt 0{,}1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $f(x)=\\tfrac{1}{x}$ ao amin’ny $[-1,1]$ : $f(-1)=-1\\lt 0\\lt 1=f(1)$, ka manome zero ny TVI » → tsy continue ao amin’ny $0$ ny $f$ ✅ raha tsy continue amin’ny elanelana manontolo, tsy azo ampiharina ny TVI (eto tsy mahatratra zero mihitsy ny $f$).</li>
<li>❌ « $f(x)=(x-1)^{2}$ : $f(0)=1\\gt 0$ ary $f(2)=1\\gt 0$, ka tsy misy zero » → fepetra ampy fa tsy ilaina ny TVI ✅ ny tsy fiovan’ny famantarana dia tsy milaza na inona na inona ; eto $f(1)=0$.</li>
<li>❌ « Ho an’ny $x^{2}$ ao amin’ny $a$, alaiko ny $\\delta=\\tfrac{\\varepsilon}{|x+a|}$ » → miankina amin’ny $x$ ny $\\delta$, nefa tokony ho an’ny $a$ sy $\\varepsilon$ ihany ✅ asiana fetra aloha ny $|x+a|\\lt 2|a|+1$, ary $\\delta=\\min\\left(1,\\tfrac{\\varepsilon}{2|a|+1}\\right)$.</li>
</ul>`,
      recap: `<ul>
<li>$f$ continue ao amin’ny $a$ : $\\forall\\varepsilon\\gt 0,\\exists\\delta\\gt 0$, $|x-a|\\lt\\delta\\Rightarrow|f(x)-f(a)|\\lt\\varepsilon$.</li>
<li>Fomba : soraty ny $|f(x)-f(a)|$, asehoy ny $|x-a|$, asio fetra ny ambiny amin’ny $|x-a|\\lt 1$, dia fidio ny $\\delta$.</li>
<li>Miankina amin’ny $a$ sy $\\varepsilon$ ny $\\delta$, fa tsy ny $x$ mihitsy.</li>
<li>TVI : $f$ continue ao amin’ny $[a,b]$ ary $f(a)\\lt 0\\lt f(b)$ ⇒ misy $c\\in(a,b)$ izay $f(c)=0$.</li>
<li>Ho an’ny zero na teboka tsy mivadika : ampiharo ny TVI amin’ny $f$ na $f(x)-x$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: find $\\delta$ by bounding the awkward factor.</b> Let us show that $f(x)=\\tfrac{1}{x}$ is continuous at $a=2$ and find $\\delta$ for $\\varepsilon=0.1$.</p>
<ol>
<li><b>Write the difference:</b> $\\left|\\tfrac{1}{x}-\\tfrac{1}{2}\\right|=\\tfrac{|x-2|}{2|x|}$. We want $|x-2|$ to appear, since we can control it.</li>
<li><b>Bound the other factor:</b> if $|x-2|\\lt 1$ then $x\\gt 1$, so $\\tfrac{1}{2|x|}\\lt \\tfrac{1}{2}$. Hence $|f(x)-f(2)|\\lt \\tfrac{|x-2|}{2}$.</li>
<li><b>Choose $\\delta$:</b> it is enough that $\\tfrac{|x-2|}{2}\\le \\varepsilon$, i.e. $|x-2|\\le 2\\varepsilon$. So $\\delta=\\min(1,2\\varepsilon)$, which is $\\delta=0.2$ for $\\varepsilon=0.1$.</li>
</ol>
<p><b>Check:</b> $x=2.2$: $\\left|\\tfrac{1}{2.2}-\\tfrac{1}{2}\\right|\\approx 0.045\\lt 0.1$ ✓; $x=1.8$: $\\approx 0.056\\lt 0.1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$f(x)=\\tfrac{1}{x}$ on $[-1,1]$: $f(-1)=-1\\lt 0\\lt 1=f(1)$, so the IVT gives a zero” → $f$ is not continuous at $0$ ✅ without continuity on the whole interval the IVT does not apply (here $f$ never vanishes).</li>
<li>❌ “$f(x)=(x-1)^{2}$: $f(0)=1\\gt 0$ and $f(2)=1\\gt 0$, so there is no zero” → the IVT is a sufficient condition, not a necessary one ✅ no sign change tells us nothing; here $f(1)=0$.</li>
<li>❌ “For $x^{2}$ at $a$, I take $\\delta=\\tfrac{\\varepsilon}{|x+a|}$” → $\\delta$ depends on $x$, but it may only depend on $a$ and $\\varepsilon$ ✅ first bound $|x+a|\\lt 2|a|+1$, then $\\delta=\\min\\left(1,\\tfrac{\\varepsilon}{2|a|+1}\\right)$.</li>
</ul>`,
      recap: `<ul>
<li>$f$ continuous at $a$: $\\forall\\varepsilon\\gt 0,\\exists\\delta\\gt 0$, $|x-a|\\lt\\delta\\Rightarrow|f(x)-f(a)|\\lt\\varepsilon$.</li>
<li>Method: write $|f(x)-f(a)|$, make $|x-a|$ appear, bound the rest using $|x-a|\\lt 1$, then choose $\\delta$.</li>
<li>$\\delta$ depends on $a$ and $\\varepsilon$, never on $x$.</li>
<li>IVT: $f$ continuous on $[a,b]$ and $f(a)\\lt 0\\lt f(b)$ ⇒ some $c\\in(a,b)$ has $f(c)=0$.</li>
<li>For a zero or a fixed point: apply the IVT to $f$ or to $f(x)-x$.</li>
</ul>`
    }
  },

  'francais/fractions-decimaux': {
    fr: {
      example: `<p><b>Méthode : soustraire deux fractions en les mettant au même dénominateur.</b> Calculons $\\dfrac{7}{8}-\\dfrac{5}{12}$.</p>
<ol>
<li><b>Pourquoi un même dénominateur ?</b> On ne peut additionner ou soustraire que des parts de même taille : des huitièmes et des douzièmes ne se comptent pas ensemble.</li>
<li><b>Dénominateur commun :</b> le plus petit multiple commun de $8$ et $12$ est $24$ ($8\\times 3$ et $12\\times 2$).</li>
<li><b>Réécrire</b> (on multiplie haut et bas par le même nombre) : $\\dfrac{7}{8}=\\dfrac{21}{24}$ et $\\dfrac{5}{12}=\\dfrac{10}{24}$.</li>
<li><b>Soustraire</b> les numérateurs : $\\dfrac{21-10}{24}=\\dfrac{11}{24}$. Cette fraction est irréductible, car $11$ est premier et ne divise pas $24$.</li>
</ol>
<p><b>Vérification :</b> $\\dfrac{7}{8}=0{,}875$ et $\\dfrac{5}{12}\\approx 0{,}4167$, leur différence est environ $0{,}4583$, et $11\\div 24\\approx 0{,}4583$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\dfrac{1}{2}+\\dfrac{1}{3}=\\dfrac{2}{5}$ → on ne peut pas additionner les dénominateurs (et $\\dfrac{2}{5}=0{,}4$ est plus petit que $\\dfrac{1}{2}$) ✅ $\\dfrac{3}{6}+\\dfrac{2}{6}=\\dfrac{5}{6}$.</li>
<li>❌ « $\\dfrac{6}{15}$ n’est pas décimal, car $3$ divise $15$ » → on n’a pas simplifié d’abord ✅ $\\dfrac{6}{15}=\\dfrac{2}{5}=0{,}4$, décimal.</li>
<li>❌ « $0{,}45\\gt 0{,}6$ car $45\\gt 6$ » → on compare les chiffres après la virgule comme des entiers ✅ on égalise les décimales : $0{,}45$ et $0{,}60$, donc $0{,}45\\lt 0{,}6$.</li>
</ul>`,
      recap: `<ul>
<li>$\\dfrac{a}{b}$ est le nombre $x$ tel que $b\\cdot x=a$ ; $\\dfrac{ka}{kb}=\\dfrac{a}{b}$.</li>
<li>Pour additionner, soustraire ou comparer : même dénominateur, puis on calcule sur les numérateurs.</li>
<li>Une fraction irréductible $\\dfrac{p}{q}$ est décimale si et seulement si $q=2^{\\alpha}5^{\\beta}$.</li>
<li>Toujours simplifier avant de conclure.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: subtract two fractions by giving them the same denominator.</b> Let us compute $\\dfrac{7}{8}-\\dfrac{5}{12}$.</p>
<ol>
<li><b>Why a common denominator?</b> We can only add or subtract pieces of the same size: eighths and twelfths cannot be counted together.</li>
<li><b>Common denominator:</b> the smallest common multiple of $8$ and $12$ is $24$ ($8\\times 3$ and $12\\times 2$).</li>
<li><b>Rewrite</b> (multiply top and bottom by the same number): $\\dfrac{7}{8}=\\dfrac{21}{24}$ and $\\dfrac{5}{12}=\\dfrac{10}{24}$.</li>
<li><b>Subtract</b> the numerators: $\\dfrac{21-10}{24}=\\dfrac{11}{24}$. This fraction is in lowest terms, since $11$ is prime and does not divide $24$.</li>
</ol>
<p><b>Check:</b> $\\dfrac{7}{8}=0.875$ and $\\dfrac{5}{12}\\approx 0.4167$, their difference is about $0.4583$, and $11\\div 24\\approx 0.4583$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\dfrac{1}{2}+\\dfrac{1}{3}=\\dfrac{2}{5}$ → denominators are not added (and $\\dfrac{2}{5}=0.4$ is less than $\\dfrac{1}{2}$) ✅ $\\dfrac{3}{6}+\\dfrac{2}{6}=\\dfrac{5}{6}$.</li>
<li>❌ “$\\dfrac{6}{15}$ is not a decimal, because $3$ divides $15$” → we did not simplify first ✅ $\\dfrac{6}{15}=\\dfrac{2}{5}=0.4$, a decimal.</li>
<li>❌ “$0.45\\gt 0.6$ because $45\\gt 6$” → the digits after the point were compared as whole numbers ✅ equalise the decimal places: $0.45$ and $0.60$, so $0.45\\lt 0.6$.</li>
</ul>`,
      recap: `<ul>
<li>$\\dfrac{a}{b}$ is the number $x$ with $b\\cdot x=a$; $\\dfrac{ka}{kb}=\\dfrac{a}{b}$.</li>
<li>To add, subtract or compare: same denominator, then work on the numerators.</li>
<li>A fraction $\\dfrac{p}{q}$ in lowest terms is a decimal if and only if $q=2^{\\alpha}5^{\\beta}$.</li>
<li>Always simplify before concluding.</li>
</ul>`
    }
  },

  'olympiade/collatz': {
    fr: {
      example: `<p><b>Méthode : calculer une trajectoire pas à pas, puis la vérifier en remontant.</b> Calculons la trajectoire de $12$.</p>
<ol>
<li><b>À chaque étape, regarder la parité :</b> pair → on divise par $2$ ; impair → on calcule $3n+1$ (règle de $f$).</li>
<li>$12\\to 6\\to 3$ (pair, pair), puis $3$ est impair : $3\\cdot 3+1=10$.</li>
<li>$10\\to 5$, puis $5$ est impair : $3\\cdot 5+1=16$.</li>
<li>$16\\to 8\\to 4\\to 2\\to 1$.</li>
</ol>
<p>Trajectoire : $12,6,3,10,5,16,8,4,2,1$, soit <b>9 étapes</b>, avec un maximum égal à $16$.</p>
<p><b>Vérification (proposition 1) :</b> on remonte depuis $1$ avec $m\\mapsto 2m$, et $\\tfrac{m-1}{3}$ quand $m\\equiv 4\\pmod 6$. On a $16\\equiv 4$, d’où $\\tfrac{16-1}{3}=5$ ; $10\\equiv 4$, d’où $\\tfrac{10-1}{3}=3$. On retrouve bien $1,2,4,8,16,5,10,3,6,12$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « Vérifié jusqu’à des milliards, donc la conjecture est démontrée » → des exemples, même très nombreux, ne prouvent pas un énoncé pour <i>tous</i> les $n$ ✅ c’est une vérification ; il faudrait un argument valable pour tout $n$.</li>
<li>❌ « $6$ est suivi de $3\\cdot 6+1=19$ » → $6$ est pair, la règle $3n+1$ ne s’applique qu’aux impairs ✅ $f(6)=\\tfrac{6}{2}=3$.</li>
<li>❌ « Antécédents de $8$ : $16$ et $\\tfrac{8-1}{3}=\\tfrac{7}{3}$ » → $\\tfrac{7}{3}$ n’est pas un entier, et $8\\equiv 2\\pmod 6$ ✅ le seul antécédent de $8$ est $16$.</li>
</ul>`,
      recap: `<ul>
<li>$f(n)=\\tfrac{n}{2}$ si $n$ pair, $3n+1$ si $n$ impair ; la trajectoire itère $f$ jusqu’à $1$.</li>
<li>Conjecture de Collatz : elle atteint $1$ pour tout $n\\ge 1$ (ouverte : ni prouvée, ni réfutée).</li>
<li>Remonter : $m$ a pour antécédent $2m$, et $\\tfrac{m-1}{3}$ seulement si $m\\equiv 4\\pmod 6$.</li>
<li>$n_k=\\tfrac{4^k-1}{3}$ atteint $1$ en $2k+1$ étapes ; exemples et preuve sont deux choses différentes.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : kajio dingana isan-dingana ny lalana, avy eo hamarino amin’ny fiakarana.</b> Kajio ny lalan’ny $12$.</p>
<ol>
<li><b>Isaky ny dingana, jereo ny pair na impair :</b> pair → zaraina amin’ny $2$ ; impair → kajiana ny $3n+1$ (fitsipiky ny $f$).</li>
<li>$12\\to 6\\to 3$ (pair, pair), dia impair ny $3$ : $3\\cdot 3+1=10$.</li>
<li>$10\\to 5$, dia impair ny $5$ : $3\\cdot 5+1=16$.</li>
<li>$16\\to 8\\to 4\\to 2\\to 1$.</li>
</ol>
<p>Lalana : $12,6,3,10,5,16,8,4,2,1$, izany hoe <b>dingana 9</b>, ary $16$ ny sanda lehibe indrindra.</p>
<p><b>Fanamarinana (propozisiona 1) :</b> miakatra avy amin’ny $1$ amin’ny $m\\mapsto 2m$, ary $\\tfrac{m-1}{3}$ raha $m\\equiv 4\\pmod 6$. $16\\equiv 4$, ka $\\tfrac{16-1}{3}=5$ ; $10\\equiv 4$, ka $\\tfrac{10-1}{3}=3$. Hita indray ny $1,2,4,8,16,5,10,3,6,12$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « Nohamarinina hatramin’ny arivo tapitrisa, ka voaporofo ny tombana » → ny ohatra, na betsaka aza, dia tsy manaporofo ho an’ny $n$ <i>rehetra</i> ✅ fanamarinana izany ; mila fitsipika mety ho an’ny $n$ rehetra ny porofo.</li>
<li>❌ « Ny $6$ dia arahin’ny $3\\cdot 6+1=19$ » → pair ny $6$, ny $3n+1$ dia ho an’ny impair ihany ✅ $f(6)=\\tfrac{6}{2}=3$.</li>
<li>❌ « Ny antécédent an’ny $8$ : $16$ sy $\\tfrac{8-1}{3}=\\tfrac{7}{3}$ » → tsy isa manontolo ny $\\tfrac{7}{3}$, ary $8\\equiv 2\\pmod 6$ ✅ ny $16$ ihany no antécédent an’ny $8$.</li>
</ul>`,
      recap: `<ul>
<li>$f(n)=\\tfrac{n}{2}$ raha pair, $3n+1$ raha impair ; ny lalana dia famerimberenana ny $f$ mandra-pahatongan’ny $1$.</li>
<li>Tombana an’i Collatz : mahatratra ny $1$ ny $n\\ge 1$ rehetra (mbola tsy voavaha : tsy voaporofo, tsy voafoana).</li>
<li>Miakatra : ny antécédent an’ny $m$ dia $2m$, ary $\\tfrac{m-1}{3}$ raha $m\\equiv 4\\pmod 6$ ihany.</li>
<li>$n_k=\\tfrac{4^k-1}{3}$ dia mahatratra ny $1$ amin’ny dingana $2k+1$ ; samy hafa ny ohatra sy ny porofo.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: compute a trajectory step by step, then check it by going backwards.</b> Let us compute the trajectory of $12$.</p>
<ol>
<li><b>At each step look at the parity:</b> even → divide by $2$; odd → compute $3n+1$ (the rule for $f$).</li>
<li>$12\\to 6\\to 3$ (even, even), then $3$ is odd: $3\\cdot 3+1=10$.</li>
<li>$10\\to 5$, then $5$ is odd: $3\\cdot 5+1=16$.</li>
<li>$16\\to 8\\to 4\\to 2\\to 1$.</li>
</ol>
<p>Trajectory: $12,6,3,10,5,16,8,4,2,1$, that is <b>9 steps</b>, with maximum value $16$.</p>
<p><b>Check (Proposition 1):</b> go back up from $1$ using $m\\mapsto 2m$, and $\\tfrac{m-1}{3}$ when $m\\equiv 4\\pmod 6$. We have $16\\equiv 4$, giving $\\tfrac{16-1}{3}=5$; $10\\equiv 4$, giving $\\tfrac{10-1}{3}=3$. We recover $1,2,4,8,16,5,10,3,6,12$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “Checked up to billions, so the conjecture is proved” → examples, however many, do not prove a statement for <i>all</i> $n$ ✅ this is verification; a proof needs an argument valid for every $n$.</li>
<li>❌ “$6$ is followed by $3\\cdot 6+1=19$” → $6$ is even, and $3n+1$ is only for odd numbers ✅ $f(6)=\\tfrac{6}{2}=3$.</li>
<li>❌ “Predecessors of $8$: $16$ and $\\tfrac{8-1}{3}=\\tfrac{7}{3}$” → $\\tfrac{7}{3}$ is not an integer, and $8\\equiv 2\\pmod 6$ ✅ the only predecessor of $8$ is $16$.</li>
</ul>`,
      recap: `<ul>
<li>$f(n)=\\tfrac{n}{2}$ if $n$ is even, $3n+1$ if odd; the trajectory iterates $f$ until it reaches $1$.</li>
<li>Collatz conjecture: it reaches $1$ for every $n\\ge 1$ (open: neither proved nor refuted).</li>
<li>Going backwards: $m$ has predecessor $2m$, and $\\tfrac{m-1}{3}$ only if $m\\equiv 4\\pmod 6$.</li>
<li>$n_k=\\tfrac{4^k-1}{3}$ reaches $1$ in $2k+1$ steps; examples and proofs are different things.</li>
</ul>`
    }
  }
};
