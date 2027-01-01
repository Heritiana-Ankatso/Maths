export default {
  'francais/fonctions-affines': {
    fr: {
      example: `<p><b>Méthode : trouver une fonction affine à partir de deux points.</b> Déterminer $f$ affine telle que $f(-1)=8$ et $f(2)=-1$.</p>
<ol>
<li>On calcule la pente, car $m$ est le rapport « accroissement de $y$ sur accroissement de $x$ » :
$$\\begin{aligned} m&=\\frac{-1-8}{2-(-1)} \\\\ &=\\frac{-9}{3}=-3. \\end{aligned}$$</li>
<li>On écrit que la droite passe par le premier point, car $f(-1)=m\\times(-1)+p$ doit valoir $8$ : $p=8-(-3)\\times(-1)=8-3=5$.</li>
<li>On conclut : $f(x)=-3x+5$.</li>
<li>Contrôle avec le point qu’on n’a pas utilisé pour $p$ : $f(2)=-6+5=-1$ ✓. Comme $m<0$, la fonction est décroissante, ce qui est cohérent avec le passage de $8$ à $-1$.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Pour $A(1\\,;3)$ et $B(4\\,;9)$, écrire $m=\\frac{4-1}{9-3}=\\frac12$ → on a inversé : la pente est la variation de $y$ divisée par celle de $x$ → ✅ $m=\\frac{9-3}{4-1}=2$.</li>
<li>❌ Avec $m=2$ et $A(2\\,;1)$, écrire $p=1+2\\times 2=5$ → de $1=2\\times 2+p$ on tire $p$ en soustrayant, pas en ajoutant → ✅ $p=1-4=-3$.</li>
<li>❌ Résoudre $-4x+3=11$ en écrivant $x=\\frac{8}{4}=2$ → on a oublié le signe : on divise par $-4$ → ✅ $x=\\frac{8}{-4}=-2$ (contrôle : $-4\\times(-2)+3=11$).</li>
</ul>`,
      recap: `<ul>
<li>$f(x)=mx+p$ : $p=f(0)$ est l’ordonnée à l’origine, $m$ est la pente.</li>
<li>$m=\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$ : le même nombre quels que soient les deux points choisis.</li>
<li>$m>0$ : croissante ; $m<0$ : décroissante ; $m=0$ : constante.</li>
<li>Méthode : calculer $m$, puis $p=y_A-m\\,x_A$, puis vérifier avec l’autre point.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: finding an affine function from two points.</b> Find the affine function $f$ with $f(-1)=8$ and $f(2)=-1$.</p>
<ol>
<li>Compute the slope, because $m$ is the ratio “change in $y$ over change in $x$”:
$$\\begin{aligned} m&=\\frac{-1-8}{2-(-1)} \\\\ &=\\frac{-9}{3}=-3. \\end{aligned}$$</li>
<li>Make the line pass through the first point, because $f(-1)=m\\times(-1)+p$ must equal $8$: $p=8-(-3)\\times(-1)=8-3=5$.</li>
<li>Conclude: $f(x)=-3x+5$.</li>
<li>Check with the point not used to find $p$: $f(2)=-6+5=-1$ ✓. Since $m<0$ the function is decreasing, which fits going from $8$ down to $-1$.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ For $A(1,3)$ and $B(4,9)$, writing $m=\\frac{4-1}{9-3}=\\frac12$ → this is upside down: the slope is the change in $y$ divided by the change in $x$ → ✅ $m=\\frac{9-3}{4-1}=2$.</li>
<li>❌ With $m=2$ and $A(2,1)$, writing $p=1+2\\times 2=5$ → from $1=2\\times 2+p$ we find $p$ by subtracting, not adding → ✅ $p=1-4=-3$.</li>
<li>❌ Solving $-4x+3=11$ as $x=\\frac{8}{4}=2$ → the sign was lost: we divide by $-4$ → ✅ $x=\\frac{8}{-4}=-2$ (check: $-4\\times(-2)+3=11$).</li>
</ul>`,
      recap: `<ul>
<li>$f(x)=mx+p$: $p=f(0)$ is the $y$-intercept and $m$ is the slope.</li>
<li>$m=\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$: the same number whichever two points you pick.</li>
<li>$m>0$: increasing; $m<0$: decreasing; $m=0$: constant.</li>
<li>Method: compute $m$, then $p=y_A-m\\,x_A$, then check with the other point.</li>
</ul>`
    }
  },

  'malagasy/fiasa-fototra-carre-inverse': {
    fr: {
      example: `<p><b>Méthode : encadrer en utilisant le sens de variation.</b> Si $-4\\le x\\le -1$, encadrer $x^2$ et $\\dfrac1x$.</p>
<ol>
<li>On repère le signe : $x$ reste dans $]-\\infty\\,;0[$, donc on est sur un seul côté de $0$ et le sens de variation est bien défini.</li>
<li>Le carré est décroissant sur $]-\\infty\\,;0]$, donc l’ordre s’inverse : $(-1)^2\\le x^2\\le(-4)^2$, soit $1\\le x^2\\le 16$.</li>
<li>L’inverse est décroissante sur $]-\\infty\\,;0[$, donc l’ordre s’inverse aussi :
$$\\begin{aligned} \\frac{1}{-1}&\\le\\frac1x\\le\\frac{1}{-4} \\\\ -1&\\le\\frac1x\\le-\\frac14. \\end{aligned}$$</li>
<li>Contrôle avec $x=-2$ : $x^2=4\\in[1\\,;16]$ et $\\frac1x=-\\frac12\\in[-1\\,;-\\frac14]$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ « $-3<-2$ donc $(-3)^2<(-2)^2$ » → le carré est décroissant sur les négatifs, l’ordre s’inverse → ✅ $(-3)^2=9>4=(-2)^2$.</li>
<li>❌ « $\\frac1x$ est décroissante sur $\\mathbb{R}^*$, donc $\\frac1{-1}>\\frac11$ » → elle l’est séparément sur chaque côté de $0$, pas sur la réunion → ✅ $\\frac1{-1}=-1<1=\\frac11$.</li>
<li>❌ $x^2<16\\Rightarrow x<4$ → $x=-5$ convient pour $x<4$ mais $25\\ge16$ → ✅ $x^2<16\\iff -4<x<4$.</li>
</ul>`,
      recap: `<ul>
<li>$x^2$ : décroissante sur $]-\\infty\\,;0]$, croissante sur $[0\\,;+\\infty[$, minimum $0$ ; fonction paire.</li>
<li>$\\frac1x$ : décroissante sur $]-\\infty\\,;0[$ et sur $]0\\,;+\\infty[$ séparément, pas sur leur réunion ; fonction impaire.</li>
<li>Fonction décroissante : elle inverse l’ordre des inégalités ; croissante : elle le garde.</li>
<li>Pour encadrer : repérer l’intervalle, choisir le bon sens de variation, appliquer la fonction aux bornes.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : manisy fetra amin’ny fampiasana ny fihenana na ny fitomboana.</b> Raha $-4\\le x\\le -1$, omeo ny fetra ho an’ny $x^2$ sy $\\dfrac1x$.</p>
<ol>
<li>Jereo aloha ny famantarana : ratsy foana ny $x$, ka eo amin’ny lafiny iray ihany amin’ny $0$ isika.</li>
<li>Mihena ny $x^2$ eo amin’ny $]-\\infty\\,;0]$, ka mivadika ny filaharana : $(-1)^2\\le x^2\\le(-4)^2$, izany hoe $1\\le x^2\\le 16$.</li>
<li>Mihena koa ny $\\dfrac1x$ eo amin’ny $]-\\infty\\,;0[$, ka mivadika ny filaharana :
$$\\begin{aligned} \\frac{1}{-1}&\\le\\frac1x\\le\\frac{1}{-4} \\\\ -1&\\le\\frac1x\\le-\\frac14. \\end{aligned}$$</li>
<li>Fanamarinana amin’ny $x=-2$ : $x^2=4$, eo anelanelan’ny $1$ sy $16$ ; $\\frac1x=-\\frac12$, eo anelanelan’ny $-1$ sy $-\\frac14$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ « $-3<-2$, ka $(-3)^2<(-2)^2$ » → mihena ny $x^2$ eo amin’ny isa ratsy, ka mivadika ny filaharana → ✅ $(-3)^2=9>4=(-2)^2$.</li>
<li>❌ « mihena ny $\\frac1x$ eo amin’ny isa rehetra, ka $\\frac1{-1}>\\frac11$ » → mihena izy eo amin’ny lafiny tsirairay fa tsy eo amin’ny roa miaraka → ✅ $\\frac1{-1}=-1<1=\\frac11$.</li>
<li>❌ $x^2<16\\Rightarrow x<4$ → ny $x=-5$ dia $<4$ nefa $25\\ge16$ → ✅ $x^2<16\\iff -4<x<4$.</li>
</ul>`,
      recap: `<ul>
<li>$x^2$ : mihena eo amin’ny $]-\\infty\\,;0]$, mitombo eo amin’ny $[0\\,;+\\infty[$, minimum $0$ ; fiasa « pair ».</li>
<li>$\\frac1x$ : mihena eo amin’ny $]-\\infty\\,;0[$ sy eo amin’ny $]0\\,;+\\infty[$ samirery, fa tsy eo amin’ny roa miaraka ; fiasa « impair ».</li>
<li>Fiasa mihena : mivadika ny filaharana ; fiasa mitombo : tsy miova.</li>
<li>Hanaovana fetra : jereo ny elanelana, fidio ny fihenana na fitomboana, ampiasao amin’ireo fetra roa.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: bounding with the direction of variation.</b> If $-4\\le x\\le -1$, bound $x^2$ and $\\dfrac1x$.</p>
<ol>
<li>Check the sign: $x$ stays in $]-\\infty\\,;0[$, so we are on one side of $0$ and the direction of variation is well defined.</li>
<li>The square is decreasing on $]-\\infty\\,;0]$, so the order reverses: $(-1)^2\\le x^2\\le(-4)^2$, that is $1\\le x^2\\le 16$.</li>
<li>The reciprocal is decreasing on $]-\\infty\\,;0[$, so the order reverses again:
$$\\begin{aligned} \\frac{1}{-1}&\\le\\frac1x\\le\\frac{1}{-4} \\\\ -1&\\le\\frac1x\\le-\\frac14. \\end{aligned}$$</li>
<li>Check with $x=-2$: $x^2=4\\in[1,16]$ and $\\frac1x=-\\frac12\\in[-1,-\\frac14]$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ “$-3<-2$ so $(-3)^2<(-2)^2$” → the square is decreasing on negative numbers, so the order reverses → ✅ $(-3)^2=9>4=(-2)^2$.</li>
<li>❌ “$\\frac1x$ is decreasing on $\\mathbb{R}^*$, so $\\frac1{-1}>\\frac11$” → it is decreasing on each side of $0$ separately, not on the union → ✅ $\\frac1{-1}=-1<1=\\frac11$.</li>
<li>❌ $x^2<16\\Rightarrow x<4$ → $x=-5$ satisfies $x<4$ but $25\\ge16$ → ✅ $x^2<16\\iff -4<x<4$.</li>
</ul>`,
      recap: `<ul>
<li>$x^2$: decreasing on $]-\\infty\\,;0]$, increasing on $[0\\,;+\\infty[$, minimum $0$; an even function.</li>
<li>$\\frac1x$: decreasing on $]-\\infty\\,;0[$ and on $]0\\,;+\\infty[$ separately, not on their union; an odd function.</li>
<li>A decreasing function reverses inequalities; an increasing one keeps them.</li>
<li>To bound: find the interval, pick the right direction of variation, apply the function to both ends.</li>
</ul>`
    }
  },

  'malagasy/proportionnalite': {
    fr: {
      example: `<p><b>Méthode : passer par le coefficient de proportionnalité.</b> 8 stylos coûtent 6 000 Ar. Combien coûtent 13 stylos ?</p>
<ol>
<li>Le prix est proportionnel au nombre de stylos (même prix unitaire), on peut donc utiliser $y=k\\cdot x$.</li>
<li>On trouve $k$, le prix d’un stylo, car $k=\\dfrac{y}{x}$ : $k=6\\,000\\div 8=750$ Ar.</li>
<li>On applique $y=k\\cdot x$ pour $x=13$ :
$$\\begin{aligned} y&=750\\times 13 \\\\ &=9\\,750. \\end{aligned}$$</li>
<li>Contrôle : $\\dfrac{9\\,750}{13}=750$, le même coefficient ✓. De plus $13>8$, donc le prix doit être supérieur à 6 000 Ar ✓.</li>
</ol>
<p>Réponse : 9 750 Ar.</p>`,
      mistakes: `<ul>
<li>❌ Le tableau $(2\\,;6)$, $(4\\,;8)$ est « proportionnel parce qu’on ajoute 2 » → on doit comparer les quotients : $\\frac62=3$ mais $\\frac84=2$ → ✅ ce n’est pas un tableau de proportionnalité.</li>
<li>❌ Pour 13 stylos, écrire $x=\\dfrac{8\\times 13}{6\\,000}$ → le produit en croix est mal placé → ✅ $x=\\dfrac{6\\,000\\times 13}{8}$, soit $9\\,750$.</li>
<li>❌ Le kilo coûte 1 200 Ar ; pour 250 g, calculer $250\\times 1\\,200$ → unités mélangées → ✅ $250\\ \\text{g}=0{,}25\\ \\text{kg}$ et $0{,}25\\times 1\\,200=300$ Ar.</li>
</ul>`,
      recap: `<ul>
<li>$x$ et $y$ sont proportionnelles si $y=k\\cdot x$ ; $k=\\dfrac yx$ est constant.</li>
<li>Si $x$ est multiplié par $\\lambda$, $y$ aussi ; la courbe est une droite passant par l’origine.</li>
<li>Produits en croix : si $\\dfrac{y_1}{x_1}=\\dfrac{y_2}{x_2}$, alors $y_1x_2=y_2x_1$.</li>
<li>Méthode : trouver $k$ avec un couple connu, puis calculer $y=k\\cdot x$ ; vérifier les unités.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : mampiasa ny koeffisiana.</b> 8 penina dia 6 000 Ar. Ohatrinona ny 13 penina ?</p>
<ol>
<li>Mitovy tahana ny vidiny sy ny isan’ny penina (mitovy ny vidin’ny iray), ka azo ampiasaina ny $y=k\\cdot x$.</li>
<li>Tadiavo ny $k$, izany hoe ny vidin’ny penina iray, satria $k=\\dfrac{y}{x}$ : $k=6\\,000\\div 8=750$ Ar.</li>
<li>Ampiasao ny $y=k\\cdot x$ ho an’ny $x=13$ :
$$\\begin{aligned} y&=750\\times 13 \\\\ &=9\\,750. \\end{aligned}$$</li>
<li>Fanamarinana : $\\dfrac{9\\,750}{13}=750$, mitovy ny koeffisiana ✓. Ary $13>8$, ka tsy maintsy mihoatra ny 6 000 Ar ny vidiny ✓.</li>
</ol>
<p>Valiny : 9 750 Ar.</p>`,
      mistakes: `<ul>
<li>❌ « Mitovy tahana ny tabilao $(2\\,;6)$, $(4\\,;8)$ satria miampy 2 » → ampitahao ny tahana : $\\frac62=3$ nefa $\\frac84=2$ → ✅ tsy mitovy tahana ny tabilao.</li>
<li>❌ Ho an’ny 13 penina, manoratra $x=\\dfrac{8\\times 13}{6\\,000}$ → diso ny toeran’ny isa → ✅ $x=\\dfrac{6\\,000\\times 13}{8}$, $x=9\\,750$.</li>
<li>❌ 1 200 Ar ny kilao ; ho an’ny 250 g, manao $250\\times 1\\,200$ → nifangaro ny singa → ✅ $250\\ \\text{g}=0{,}25\\ \\text{kg}$ ary $0{,}25\\times 1\\,200=300$ Ar.</li>
</ul>`,
      recap: `<ul>
<li>Mitovy tahana ny $x$ sy ny $y$ raha $y=k\\cdot x$ ; mitovy foana ny $k=\\dfrac yx$.</li>
<li>Raha ampitomboina amin’ny $\\lambda$ ny $x$, dia ampitomboina amin’ny $\\lambda$ koa ny $y$ ; tsipika mahitsy mandalo ny fiaviana ny sary.</li>
<li>Produits en croix : raha $\\dfrac{y_1}{x_1}=\\dfrac{y_2}{x_2}$, dia $y_1x_2=y_2x_1$.</li>
<li>Fomba : tadiavo ny $k$ amin’ny tsiroaroa fantatra, avy eo kajio $y=k\\cdot x$ ; jereo ny singa (g, kg).</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: go through the constant of proportionality.</b> 8 pens cost 6,000 Ar. How much do 13 pens cost?</p>
<ol>
<li>The price is proportional to the number of pens (same price for each), so we can use $y=k\\cdot x$.</li>
<li>Find $k$, the price of one pen, because $k=\\dfrac{y}{x}$: $k=6{,}000\\div 8=750$ Ar.</li>
<li>Apply $y=k\\cdot x$ with $x=13$:
$$\\begin{aligned} y&=750\\times 13 \\\\ &=9{,}750. \\end{aligned}$$</li>
<li>Check: $\\dfrac{9{,}750}{13}=750$, the same constant ✓. Also $13>8$, so the price must be more than 6,000 Ar ✓.</li>
</ol>
<p>Answer: 9,750 Ar.</p>`,
      mistakes: `<ul>
<li>❌ The table $(2,6)$, $(4,8)$ is “proportional because we add 2” → compare the quotients: $\\frac62=3$ but $\\frac84=2$ → ✅ it is not a proportion table.</li>
<li>❌ For 13 pens, writing $x=\\dfrac{8\\times 13}{6{,}000}$ → the cross-multiplication is misplaced → ✅ $x=\\dfrac{6{,}000\\times 13}{8}$, so $x=9{,}750$.</li>
<li>❌ A kilogram costs 1,200 Ar; for 250 g, computing $250\\times 1{,}200$ → mixed units → ✅ $250\\ \\text{g}=0.25\\ \\text{kg}$ and $0.25\\times 1{,}200=300$ Ar.</li>
</ul>`,
      recap: `<ul>
<li>$x$ and $y$ are proportional if $y=k\\cdot x$; the quotient $k=\\dfrac yx$ is constant.</li>
<li>If $x$ is multiplied by $\\lambda$, so is $y$; the graph is a straight line through the origin.</li>
<li>Cross-multiplication: if $\\dfrac{y_1}{x_1}=\\dfrac{y_2}{x_2}$, then $y_1x_2=y_2x_1$.</li>
<li>Method: find $k$ from a known pair, then compute $y=k\\cdot x$; check the units.</li>
</ul>`
    }
  },

  'malagasy/fiasa-afine': {
    fr: {
      example: `<p><b>Méthode : déterminer $a$ et $b$, puis trouver le zéro.</b> La droite d’une fonction affine $f$ passe par $(2\\,;1)$ et $(6\\,;9)$. Trouver $f(x)$ et le $x$ tel que $f(x)=0$.</p>
<ol>
<li>On calcule $a$, car le taux de variation d’une fonction affine est constant et vaut $a$ :
$$\\begin{aligned} a&=\\frac{9-1}{6-2} \\\\ &=\\frac84=2. \\end{aligned}$$</li>
<li>On utilise un point pour $b$, car $y_1=ax_1+b$ : $b=y_1-ax_1=1-2\\times 2=-3$.</li>
<li>Donc $f(x)=2x-3$.</li>
<li>Pour $f(x)=0$ : $2x-3=0$, donc $x=-\\dfrac ba=\\dfrac32$.</li>
<li>Contrôle : $f(6)=12-3=9$ ✓ et $f\\left(\\frac32\\right)=3-3=0$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Prendre $b=y_1-a$ pour $(2\\,;1)$ et $a=2$ : $b=1-2=-1$ → on a oublié de multiplier $a$ par $x_1$ → ✅ $b=1-2\\times 2=-3$.</li>
<li>❌ Pour $f(x)=2x-3$, écrire que $f(x)=0$ donne $x=-3$ → $b$ n’est pas le zéro, c’est $f(0)$ → ✅ $2x=3$, donc $x=\\frac32$.</li>
<li>❌ Croire que $f(x)=2x-3$ donne $f(4)=2\\times 4-3=5$ et en déduire $f(8)=10$ (« le double de $x$, le double de $f$ ») → une fonction affine avec $b\\ne0$ n’est pas proportionnelle → ✅ $f(8)=16-3=13$.</li>
</ul>`,
      recap: `<ul>
<li>$f(x)=ax+b$ : $b=f(0)$ ; $a$ est la variation de $y$ quand $x$ augmente de $1$.</li>
<li>$a=\\dfrac{y_2-y_1}{x_2-x_1}$ et $b=y_1-ax_1$.</li>
<li>Si $a\\ne0$, $f(x)=0$ pour $x=-\\dfrac ba$.</li>
<li>Méthode : $a$ d’abord, $b$ ensuite, puis vérification avec l’autre point.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : tadiavo ny $a$ sy ny $b$, avy eo ny zero.</b> Mandalo ny $(2\\,;1)$ sy $(6\\,;9)$ ny sarin’ny fiasa afine $f$. Tadiavo ny $f(x)$ sy ny $x$ izay $f(x)=0$.</p>
<ol>
<li>Kajio ny $a$, satria mitovy foana ny fiolahana amin’ny fiasa afine ary $a$ izany :
$$\\begin{aligned} a&=\\frac{9-1}{6-2} \\\\ &=\\frac84=2. \\end{aligned}$$</li>
<li>Ampiasao ny teboka iray ho an’ny $b$, satria $y_1=ax_1+b$ : $b=y_1-ax_1=1-2\\times 2=-3$.</li>
<li>Ka $f(x)=2x-3$.</li>
<li>Ho an’ny $f(x)=0$ : $2x-3=0$, ka $x=-\\dfrac ba=\\dfrac32$.</li>
<li>Fanamarinana : $f(6)=12-3=9$ ✓ ary $f\\left(\\frac32\\right)=3-3=0$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Ho an’ny $(2\\,;1)$ sy $a=2$, manoratra $b=1-2=-1$ → nohadinoina ny manampitombo ny $a$ amin’ny $x_1$ → ✅ $b=1-2\\times 2=-3$.</li>
<li>❌ Ho an’ny $f(x)=2x-3$, manao hoe $f(x)=0$ rehefa $x=-3$ → tsy ny zero ny $b$, fa $f(0)$ → ✅ $2x=3$, ka $x=\\frac32$.</li>
<li>❌ Mihevitra fa $f(4)=2\\times 4-3=5$ ka $f(8)=10$ (« roa heny ny $x$, roa heny ny $f$ ») → tsy mitovy tahana ny fiasa afine raha $b\\ne0$ → ✅ $f(8)=16-3=13$.</li>
</ul>`,
      recap: `<ul>
<li>$f(x)=ax+b$ : $b=f(0)$ ; ny $a$ no fiovan’ny $y$ rehefa mitombo 1 ny $x$.</li>
<li>$a=\\dfrac{y_2-y_1}{x_2-x_1}$ ary $b=y_1-ax_1$.</li>
<li>Raha $a\\ne0$, $f(x)=0$ rehefa $x=-\\dfrac ba$.</li>
<li>Fomba : ny $a$ aloha, ny $b$ avy eo, dia hamarino amin’ny teboka faharoa.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: find $a$ and $b$, then the zero.</b> The line of an affine function $f$ passes through $(2,1)$ and $(6,9)$. Find $f(x)$ and the $x$ with $f(x)=0$.</p>
<ol>
<li>Compute $a$, because the rate of change of an affine function is constant and equals $a$:
$$\\begin{aligned} a&=\\frac{9-1}{6-2} \\\\ &=\\frac84=2. \\end{aligned}$$</li>
<li>Use one point for $b$, because $y_1=ax_1+b$: $b=y_1-ax_1=1-2\\times 2=-3$.</li>
<li>So $f(x)=2x-3$.</li>
<li>For $f(x)=0$: $2x-3=0$, so $x=-\\dfrac ba=\\dfrac32$.</li>
<li>Check: $f(6)=12-3=9$ ✓ and $f\\left(\\frac32\\right)=3-3=0$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ For $(2,1)$ and $a=2$, taking $b=1-2=-1$ → $a$ was not multiplied by $x_1$ → ✅ $b=1-2\\times 2=-3$.</li>
<li>❌ For $f(x)=2x-3$, saying $f(x)=0$ gives $x=-3$ → $b$ is not the zero, it is $f(0)$ → ✅ $2x=3$, so $x=\\frac32$.</li>
<li>❌ Thinking $f(4)=2\\times 4-3=5$ gives $f(8)=10$ (“double $x$, double $f$”) → an affine function with $b\\ne0$ is not proportional → ✅ $f(8)=16-3=13$.</li>
</ul>`,
      recap: `<ul>
<li>$f(x)=ax+b$: $b=f(0)$; $a$ is the change in $y$ when $x$ increases by $1$.</li>
<li>$a=\\dfrac{y_2-y_1}{x_2-x_1}$ and $b=y_1-ax_1$.</li>
<li>If $a\\ne0$, $f(x)=0$ at $x=-\\dfrac ba$.</li>
<li>Method: $a$ first, then $b$, then check with the other point.</li>
</ul>`
    }
  },

  'francais/nombre-derive': {
    fr: {
      example: `<p><b>Méthode : tangente par le taux d’accroissement.</b> Pour $f(x)=x^3$, trouver $f'(-1)$ et la tangente en $-1$.</p>
<ol>
<li>On écrit le taux d’accroissement en $a=-1$, car $f'(a)$ en est la limite :
$$\\begin{aligned} \\frac{(-1+h)^3-(-1)^3}{h} &=\\frac{3h-3h^2+h^3}{h} \\\\ &=3-3h+h^2. \\end{aligned}$$</li>
<li>On a simplifié par $h$ avant de faire tendre $h$ vers $0$ (on ne peut pas remplacer $h$ par $0$ dans un quotient par $h$).</li>
<li>Quand $h\\to0$, on obtient $3$ : $f'(-1)=3$.</li>
<li>La tangente est $y=f(a)+f'(a)(x-a)$ avec $f(-1)=-1$ :
$$\\begin{aligned} y&=-1+3(x+1) \\\\ &=3x+2. \\end{aligned}$$</li>
<li>Contrôle : en $x=-1$, $3\\times(-1)+2=-1=f(-1)$ ✓, la droite passe bien par le point de la courbe.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Remplacer directement $h$ par $0$ dans $\\frac{(a+h)^2-a^2}{h}$ → on obtient $\\frac00$, qui n’a pas de sens → ✅ on développe et simplifie d’abord : $2a+h$, puis $h\\to0$ donne $2a$.</li>
<li>❌ Écrire $(a+h)^2=a^2+h^2$ → on oublie le double produit → ✅ $(a+h)^2=a^2+2ah+h^2$.</li>
<li>❌ Tangente à $x^2$ en $1$ : $y=2(x-1)$ → on a oublié $f(a)$, la droite ne passe pas par $(1\\,;1)$ → ✅ $y=1+2(x-1)=2x-1$.</li>
</ul>`,
      recap: `<ul>
<li>Taux d’accroissement : $\\dfrac{f(a+h)-f(a)}{h}$, pente de la sécante.</li>
<li>$f'(a)$ est sa limite quand $h\\to0$ : pente de la tangente.</li>
<li>Tangente en $a$ : $y=f(a)+f'(a)(x-a)$.</li>
<li>Résultats vus : $(x^2)'=2a$ en $a$ ; $(x^3)'=3a^2$ en $a$.</li>
<li>Méthode : développer, simplifier par $h$, puis faire tendre $h$ vers $0$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: tangent from the difference quotient.</b> For $f(x)=x^3$, find $f'(-1)$ and the tangent at $-1$.</p>
<ol>
<li>Write the difference quotient at $a=-1$, since $f'(a)$ is its limit:
$$\\begin{aligned} \\frac{(-1+h)^3-(-1)^3}{h} &=\\frac{3h-3h^2+h^3}{h} \\\\ &=3-3h+h^2. \\end{aligned}$$</li>
<li>We cancelled $h$ before letting $h$ tend to $0$ (we cannot put $h=0$ in a quotient by $h$).</li>
<li>As $h\\to0$ this tends to $3$: $f'(-1)=3$.</li>
<li>The tangent is $y=f(a)+f'(a)(x-a)$ with $f(-1)=-1$:
$$\\begin{aligned} y&=-1+3(x+1) \\\\ &=3x+2. \\end{aligned}$$</li>
<li>Check: at $x=-1$, $3\\times(-1)+2=-1=f(-1)$ ✓, so the line does touch the curve at that point.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Putting $h=0$ straight into $\\frac{(a+h)^2-a^2}{h}$ → this gives $\\frac00$, which is meaningless → ✅ expand and cancel first: $2a+h$, then $h\\to0$ gives $2a$.</li>
<li>❌ Writing $(a+h)^2=a^2+h^2$ → the middle term is missing → ✅ $(a+h)^2=a^2+2ah+h^2$.</li>
<li>❌ Tangent to $x^2$ at $1$: $y=2(x-1)$ → $f(a)$ was forgotten, so the line misses $(1,1)$ → ✅ $y=1+2(x-1)=2x-1$.</li>
</ul>`,
      recap: `<ul>
<li>Difference quotient: $\\dfrac{f(a+h)-f(a)}{h}$, the slope of the secant.</li>
<li>$f'(a)$ is its limit as $h\\to0$: the slope of the tangent.</li>
<li>Tangent at $a$: $y=f(a)+f'(a)(x-a)$.</li>
<li>Results seen: $x^2$ has derivative $2a$ at $a$; $x^3$ has $3a^2$.</li>
<li>Method: expand, cancel $h$, then let $h$ tend to $0$.</li>
</ul>`
    }
  },

  'pearson/pearson-completing-square-fractions': {
    fr: {
      example: `<p><b>Méthode : compléter le carré.</b> Écrire $x^2+6x-2$ sous forme canonique, donner son minimum, puis résoudre $x^2+6x-2=0$.</p>
<ol>
<li>On prend la moitié du coefficient de $x$ : $\\frac62=3$. On forme $(x+3)^2=x^2+6x+9$, qui contient déjà $x^2+6x$.</li>
<li>On corrige le $9$ ajouté en le retirant :
$$\\begin{aligned} x^2+6x-2&=(x+3)^2-9-2 \\\\ &=(x+3)^2-11. \\end{aligned}$$</li>
<li>Un carré est toujours $\\ge0$ : le minimum est $-11$, atteint en $x=-3$.</li>
<li>Pour résoudre, on isole le carré : $(x+3)^2=11$, donc $x+3=\\pm\\sqrt{11}$ et $x=-3\\pm\\sqrt{11}$.</li>
<li>Contrôle pour $x=-3+\\sqrt{11}$ :
$$\\begin{aligned} & (9-6\\sqrt{11}+11)+(-18+6\\sqrt{11})-2 \\\\ &=0. \\end{aligned}$$</li>
</ol>`,
      mistakes: `<ul>
<li>❌ $x^2+6x-2=(x+6)^2-2$ → on a oublié de prendre la moitié de $6$, et $(x+6)^2$ développé donne $x^2+12x+36$ → ✅ $(x+3)^2-9-2=(x+3)^2-11$.</li>
<li>❌ $\\dfrac{x+4}{x+5}=\\dfrac45$ en simplifiant par $x$ → on ne simplifie que des facteurs, pas des termes ; pour $x=1$, $\\frac56\\ne\\frac45$ → ✅ cette fraction ne se simplifie pas.</li>
<li>❌ $(x+3)^2=11\\Rightarrow x=-3\\pm11$ → on a oublié la racine carrée → ✅ $x=-3\\pm\\sqrt{11}$.</li>
</ul>`,
      recap: `<ul>
<li>$x^2+bx+c=\\left(x+\\frac b2\\right)^2+c-\\frac{b^2}{4}$ : sommet en $x=-\\frac b2$.</li>
<li>Méthode : moitié de $b$, carré, puis retirer le carré de cette moitié.</li>
<li>$(x+p)^2=q$ avec $q\\ge0$ donne $x=-p\\pm\\sqrt q$.</li>
<li>Fractions : factoriser, simplifier les facteurs communs (jamais les termes), réduire au même dénominateur.</li>
<li>En résolvant une équation fractionnaire, rejeter les valeurs qui annulent un dénominateur.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: completing the square.</b> Write $x^2+6x-2$ in completed-square form, give its minimum, then solve $x^2+6x-2=0$.</p>
<ol>
<li>Take half the coefficient of $x$: $\\frac62=3$. Form $(x+3)^2=x^2+6x+9$, which already contains $x^2+6x$.</li>
<li>Correct for the extra $9$ by subtracting it:
$$\\begin{aligned} x^2+6x-2&=(x+3)^2-9-2 \\\\ &=(x+3)^2-11. \\end{aligned}$$</li>
<li>A square is always $\\ge0$, so the minimum value is $-11$, reached at $x=-3$.</li>
<li>To solve, isolate the square: $(x+3)^2=11$, so $x+3=\\pm\\sqrt{11}$ and $x=-3\\pm\\sqrt{11}$.</li>
<li>Check with $x=-3+\\sqrt{11}$:
$$\\begin{aligned} & (9-6\\sqrt{11}+11)+(-18+6\\sqrt{11})-2 \\\\ &=0. \\end{aligned}$$</li>
</ol>`,
      mistakes: `<ul>
<li>❌ $x^2+6x-2=(x+6)^2-2$ → half of $6$ was not taken; $(x+6)^2$ expands to $x^2+12x+36$ → ✅ $(x+3)^2-9-2=(x+3)^2-11$.</li>
<li>❌ $\\dfrac{x+4}{x+5}=\\dfrac45$ by cancelling $x$ → only factors can be cancelled, not terms; for $x=1$, $\\frac56\\ne\\frac45$ → ✅ this fraction does not simplify.</li>
<li>❌ $(x+3)^2=11\\Rightarrow x=-3\\pm11$ → the square root was forgotten → ✅ $x=-3\\pm\\sqrt{11}$.</li>
</ul>`,
      recap: `<ul>
<li>$x^2+bx+c=\\left(x+\\frac b2\\right)^2+c-\\frac{b^2}{4}$: the vertex is at $x=-\\frac b2$.</li>
<li>Method: half of $b$, square it, then subtract the square of that half.</li>
<li>$(x+p)^2=q$ with $q\\ge0$ gives $x=-p\\pm\\sqrt q$.</li>
<li>Fractions: factorise, cancel common factors (never terms), use a common denominator.</li>
<li>When solving a fractional equation, reject values that make a denominator zero.</li>
</ul>`
    }
  },

  'francais/patrons-sections-solides': {
    fr: {
      example: `<p><b>Méthode : patron d’un cône à partir de $r$ et $h$.</b> Cône de rayon $5$ cm et de hauteur $12$ cm : génératrice, angle du secteur, aire latérale, volume.</p>
<ol>
<li>La génératrice est l’hypoténuse du triangle rectangle de côtés $r$ et $h$ (Pythagore) : $g=\\sqrt{25+144}=13$ cm.</li>
<li>Le secteur du patron s’enroule sur le cercle de base : son arc doit valoir $2\\pi r$. Donc $\\theta=360^\\circ\\times\\frac rg=360^\\circ\\times\\frac5{13}\\approx138{,}5^\\circ$.</li>
<li>Aire latérale $=\\pi rg=\\pi\\times5\\times13=65\\pi\\approx204{,}2\\ \\text{cm}^2$.</li>
<li>Volume : $\\frac13\\pi r^2h=\\frac13\\pi\\times25\\times12=100\\pi\\approx314{,}2\\ \\text{cm}^3$.</li>
<li>Contrôle de l’arc : $\\frac5{13}\\times2\\pi\\times13=10\\pi=2\\pi\\times5$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Angle du secteur $=360^\\circ\\times\\frac{r}{h}=360^\\circ\\times\\frac5{12}$ → c’est la génératrice $g$ qui est le rayon du secteur, pas $h$ → ✅ $360^\\circ\\times\\frac5{13}$.</li>
<li>❌ Volume du cône de rayon $5$ et de hauteur $12$ : $\\pi\\times25\\times12=300\\pi$ → le facteur $\\frac13$ est oublié → ✅ $100\\pi$.</li>
<li>❌ Le rayon de la section est multiplié par $k=\\frac12$, donc le volume du petit cône aussi : « moitié » → les volumes sont multipliés par $k^3$ → ✅ $\\frac18$ du volume.</li>
</ul>`,
      recap: `<ul>
<li>Cylindre : rectangle $2\\pi r\\times h$ et deux disques ; volume $\\pi r^2h$.</li>
<li>Cône : disque et secteur de rayon $g=\\sqrt{r^2+h^2}$ et d’angle $360^\\circ\\times\\frac rg$ ; aire latérale $\\pi rg$ ; volume $\\frac13\\pi r^2h$.</li>
<li>Section parallèle à la base : réduction de rapport $k$.</li>
<li>Longueurs $\\times k$, aires $\\times k^2$, volumes $\\times k^3$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: net of a cone from $r$ and $h$.</b> Cone with radius $5$ cm and height $12$ cm: slant height, sector angle, lateral area, volume.</p>
<ol>
<li>The slant height is the hypotenuse of the right triangle with legs $r$ and $h$ (Pythagoras): $g=\\sqrt{25+144}=13$ cm.</li>
<li>The sector of the net rolls onto the base circle, so its arc must equal $2\\pi r$. Hence $\\theta=360^\\circ\\times\\frac rg=360^\\circ\\times\\frac5{13}\\approx138.5^\\circ$.</li>
<li>Lateral area $=\\pi rg=\\pi\\times5\\times13=65\\pi\\approx204.2\\ \\text{cm}^2$.</li>
<li>Volume: $\\frac13\\pi r^2h=\\frac13\\pi\\times25\\times12=100\\pi\\approx314.2\\ \\text{cm}^3$.</li>
<li>Check the arc: $\\frac5{13}\\times2\\pi\\times13=10\\pi=2\\pi\\times5$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Sector angle $=360^\\circ\\times\\frac{r}{h}=360^\\circ\\times\\frac5{12}$ → the sector’s radius is the slant height $g$, not $h$ → ✅ $360^\\circ\\times\\frac5{13}$.</li>
<li>❌ Volume of the cone with radius $5$ and height $12$: $\\pi\\times25\\times12=300\\pi$ → the factor $\\frac13$ is missing → ✅ $100\\pi$.</li>
<li>❌ The radius of the section is multiplied by $k=\\frac12$, so the small cone has “half” the volume → volumes scale by $k^3$ → ✅ $\\frac18$ of the volume.</li>
</ul>`,
      recap: `<ul>
<li>Cylinder: a $2\\pi r\\times h$ rectangle and two discs; volume $\\pi r^2h$.</li>
<li>Cone: a disc and a sector of radius $g=\\sqrt{r^2+h^2}$ and angle $360^\\circ\\times\\frac rg$; lateral area $\\pi rg$; volume $\\frac13\\pi r^2h$.</li>
<li>A section parallel to the base is a reduction of ratio $k$.</li>
<li>Lengths $\\times k$, areas $\\times k^2$, volumes $\\times k^3$.</li>
</ul>`
    }
  },

  'malagasy/mety-hitranga-fepetra': {
    fr: {
      example: `<p><b>Méthode : arbre pondéré, probabilités totales puis Bayes.</b> Une usine a deux machines : $A$ produit $40\\ \\%$ des pièces, $B$ produit $60\\ \\%$. $5\\ \\%$ des pièces de $A$ et $2\\ \\%$ de celles de $B$ sont défectueuses ($D$). Une pièce est défectueuse : quelle est la probabilité qu’elle vienne de $A$ ?</p>
<ol>
<li>On multiplie le long de chaque chemin (règle de l’arbre) : $P(A\\cap D)=0{,}4\\times0{,}05=0{,}02$ et $P(B\\cap D)=0{,}6\\times0{,}02=0{,}012$.</li>
<li>On additionne les chemins qui mènent à $D$ (probabilités totales) : $P(D)=0{,}02+0{,}012=0{,}032$.</li>
<li>On cherche $P_D(A)$, « sachant $D$ », donc on divise par $P(D)$ :
$$\\begin{aligned} P_D(A)&=\\frac{0{,}02}{0{,}032} \\\\ &=0{,}625. \\end{aligned}$$</li>
<li>Contrôle : $P_D(A)+P_D(B)=\\frac{0{,}02+0{,}012}{0{,}032}=1$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Confondre $P_D(A)$ et $P_A(D)$ : « $P_D(A)=0{,}05$ » → $0{,}05$ est la probabilité d’être défectueuse <i>sachant</i> $A$ → ✅ $P_D(A)=0{,}625$.</li>
<li>❌ $P(D)=0{,}05+0{,}02=0{,}07$ → on a oublié de pondérer par la part de chaque machine → ✅ $0{,}4\\times0{,}05+0{,}6\\times0{,}02=0{,}032$.</li>
<li>❌ Sac de 4 rouges et 6 bleues, deux tirages sans remise : $P(\\text{2 rouges})=\\frac4{10}\\times\\frac4{10}=0{,}16$ → sans remise, il reste 9 boules dont 3 rouges → ✅ $\\frac4{10}\\times\\frac39=\\frac2{15}$.</li>
</ul>`,
      recap: `<ul>
<li>$P_A(B)=\\dfrac{P(A\\cap B)}{P(A)}$, donc $P(A\\cap B)=P(A)\\,P_A(B)$.</li>
<li>Probabilités totales : $P(B)=P(A)P_A(B)+P(\\bar A)P_{\\bar A}(B)$.</li>
<li>Bayes : $P_B(A)=\\dfrac{P(A\\cap B)}{P(B)}$ ; en général $P_B(A)\\ne P_A(B)$.</li>
<li>Arbre : on multiplie le long d’un chemin, on additionne les chemins.</li>
<li>Indépendance : $P(A\\cap B)=P(A)P(B)$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : hazo misy ny mety hitranga, probabilité totale, avy eo Bayes.</b> Milina roa no ao amin’ny orinasa : ny $A$ no mamokatra $40\\ \\%$ amin’ny singa, ny $B$ $60\\ \\%$. $5\\ \\%$ amin’ny singan’ny $A$ ary $2\\ \\%$ amin’ny an’ny $B$ no diso ($D$). Diso ny singa iray : inona ny mety hitranga ho avy amin’ny $A$ izy ?</p>
<ol>
<li>Ampitomboina ny mety hitranga eo amin’ny sampana ao anaty làlana iray : $P(A\\cap D)=0{,}4\\times0{,}05=0{,}02$ ary $P(B\\cap D)=0{,}6\\times0{,}02=0{,}012$.</li>
<li>Ampiana ny làlana mitarika amin’ny $D$ : $P(D)=0{,}02+0{,}012=0{,}032$.</li>
<li>Tadiavina ny $P_D(A)$, « fantatra fa $D$ », ka zaraina amin’ny $P(D)$ :
$$\\begin{aligned} P_D(A)&=\\frac{0{,}02}{0{,}032} \\\\ &=0{,}625. \\end{aligned}$$</li>
<li>Fanamarinana : $P_D(A)+P_D(B)=\\frac{0{,}02+0{,}012}{0{,}032}=1$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Mampifangaro ny $P_D(A)$ sy $P_A(D)$ : « $P_D(A)=0{,}05$ » → ny $0{,}05$ dia ny mety ho diso <i>fantatra fa</i> $A$ → ✅ $P_D(A)=0{,}625$.</li>
<li>❌ $P(D)=0{,}05+0{,}02=0{,}07$ → nohadinoina ny fampitomboana amin’ny anjaran’ny milina tsirairay → ✅ $0{,}4\\times0{,}05+0{,}6\\times0{,}02=0{,}032$.</li>
<li>❌ Kitapo misy baolina mena 4 sy manga 6, maka roa tsy averina : $P(\\text{mena roa})=\\frac4{10}\\times\\frac4{10}=0{,}16$ → tsy averina, sisa 9 ny baolina ary 3 no mena → ✅ $\\frac4{10}\\times\\frac39=\\frac2{15}$.</li>
</ul>`,
      recap: `<ul>
<li>$P_A(B)=\\dfrac{P(A\\cap B)}{P(A)}$, ka $P(A\\cap B)=P(A)\\,P_A(B)$.</li>
<li>Probabilité totale : $P(B)=P(A)P_A(B)+P(\\bar A)P_{\\bar A}(B)$.</li>
<li>Bayes : $P_B(A)=\\dfrac{P(A\\cap B)}{P(B)}$ ; amin’ny ankapobeny $P_B(A)\\ne P_A(B)$.</li>
<li>Hazo : ampitomboina ny sampana ao anaty làlana, ampiana ny làlana.</li>
<li>Mahaleo tena : $P(A\\cap B)=P(A)P(B)$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: weighted tree, total probability, then Bayes.</b> A factory has two machines: $A$ makes $40\\ \\%$ of the parts and $B$ makes $60\\ \\%$. $5\\ \\%$ of $A$’s parts and $2\\ \\%$ of $B$’s are defective ($D$). A part is defective: what is the probability that it came from $A$?</p>
<ol>
<li>Multiply along each path (tree rule): $P(A\\cap D)=0.4\\times0.05=0.02$ and $P(B\\cap D)=0.6\\times0.02=0.012$.</li>
<li>Add the paths leading to $D$ (total probability): $P(D)=0.02+0.012=0.032$.</li>
<li>We want $P_D(A)$, “given $D$”, so divide by $P(D)$:
$$\\begin{aligned} P_D(A)&=\\frac{0.02}{0.032} \\\\ &=0.625. \\end{aligned}$$</li>
<li>Check: $P_D(A)+P_D(B)=\\frac{0.02+0.012}{0.032}=1$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Mixing up $P_D(A)$ and $P_A(D)$: “$P_D(A)=0.05$” → $0.05$ is the chance of being defective <i>given</i> $A$ → ✅ $P_D(A)=0.625$.</li>
<li>❌ $P(D)=0.05+0.02=0.07$ → the share of each machine was not used as a weight → ✅ $0.4\\times0.05+0.6\\times0.02=0.032$.</li>
<li>❌ Bag with 4 red and 6 blue balls, two draws without replacement: $P(\\text{2 red})=\\frac4{10}\\times\\frac4{10}=0.16$ → without replacement, 9 balls remain and 3 are red → ✅ $\\frac4{10}\\times\\frac39=\\frac2{15}$.</li>
</ul>`,
      recap: `<ul>
<li>$P_A(B)=\\dfrac{P(A\\cap B)}{P(A)}$, so $P(A\\cap B)=P(A)\\,P_A(B)$.</li>
<li>Total probability: $P(B)=P(A)P_A(B)+P(\\bar A)P_{\\bar A}(B)$.</li>
<li>Bayes: $P_B(A)=\\dfrac{P(A\\cap B)}{P(B)}$; in general $P_B(A)\\ne P_A(B)$.</li>
<li>Tree: multiply along a path, add the paths.</li>
<li>Independence: $P(A\\cap B)=P(A)P(B)$.</li>
</ul>`
    }
  }
};
