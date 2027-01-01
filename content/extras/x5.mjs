export default {
  'universite/somme-riemann': {
    fr: {
      example: `<p><b>Méthode :</b> encadrer l'intégrale d'une fonction croissante par les sommes de gauche et de droite, puis comparer à la valeur exacte. Prenons $f(x)=x^{2}$ sur $[0,3]$ avec $n=3$.</p>
<ol>
<li>On calcule le pas : $\\Delta=\\frac{3-0}{3}=1$, donc $x_{i}=0,1,2,3$. On découpe ainsi en rectangles de largeur 1.</li>
<li>Somme de gauche (on utilise $x_{0},x_{1},x_{2}$) : $G_{3}=1\\times(0+1+4)=5$.</li>
<li>Somme de droite (on utilise $x_{1},x_{2},x_{3}$) : $D_{3}=1\\times(1+4+9)=14$.</li>
<li>Comme $f$ est croissante, l'encadrement s'applique : $5\\le\\int_{0}^{3}x^{2}dx\\le 14$. L'écart $D_{3}-G_{3}=9$ est bien $\\frac{(3-0)(9-0)}{3}$.</li>
<li>Somme du milieu : $1\\times(0{,}5^{2}+1{,}5^{2}+2{,}5^{2})=8{,}75$, beaucoup plus proche de l'intégrale.</li>
</ol>
<p><b>Vérification :</b> l'intégrale vaut $\\frac{3^{3}}{3}=9$, et $5\\le 9\\le 14$ ; la somme du milieu ($8{,}75$) n'est qu'à $0{,}25$ de $9$.</p>`,
      mistakes: `<ul>
<li>❌ Pour $f$ croissante, écrire $D_{n}\\le\\int f\\le G_{n}$ → c'est inversé : à droite les rectangles dépassent la courbe → ✅ $G_{n}\\le\\int f\\le D_{n}$ (pour $f$ décroissante, c'est l'inverse).</li>
<li>❌ Pour $\\Delta=1$ et $n=3$ points $0,1,2,3$, additionner 4 valeurs dans la somme de gauche : $0+1+4+9=14$ → il n'y a que $n=3$ rectangles, donc on s'arrête à $x_{n-1}$ → ✅ $G_{3}=0+1+4=5$.</li>
<li>❌ Pour $n=6$ ($\\Delta=0{,}5$), écrire $G_{6}=0+0{,}25+1+2{,}25+4+6{,}25=13{,}75$ → on oublie le pas : chaque terme est une aire $\\Delta\\times f(x_{i})$ → ✅ $G_{6}=0{,}5\\times 13{,}75=6{,}875$.</li>
</ul>`,
      recap: `<ul>
<li>Pas : $\\Delta=\\frac{b-a}{n}$ ; $x_{i}=a+i\\Delta$.</li>
<li>Gauche : $G_{n}=\\Delta\\sum_{i=0}^{n-1}f(x_{i})$ ; droite : $D_{n}=\\Delta\\sum_{i=1}^{n}f(x_{i})$.</li>
<li>Si $f$ est croissante : $G_{n}\\le\\int_{a}^{b}f\\le D_{n}$, et $D_{n}-G_{n}=\\frac{(b-a)(f(b)-f(a))}{n}\\to 0$.</li>
<li>L'intégrale d'une fonction continue est la limite commune de ces sommes ; le théorème fondamental donne $F'=f$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> ataovy encadrement ny integrale an'ny fiasa mitombo amin'ny fitambarana havia sy havanana, avy eo ampitahao amin'ny sanda marina. Raisintsika ny $f(x)=x^{2}$ ao amin'ny $[0,3]$ misy $n=3$.</p>
<ol>
<li>Kajio ny $\\Delta=\\frac{3-0}{3}=1$, ka $x_{i}=0,1,2,3$. Izany hoe efatra-zoro mahitsizoro misy sakany 1.</li>
<li>Fitambarana havia (ampiasaina ny $x_{0},x_{1},x_{2}$) : $G_{3}=1\\times(0+1+4)=5$.</li>
<li>Fitambarana havanana (ampiasaina ny $x_{1},x_{2},x_{3}$) : $D_{3}=1\\times(1+4+9)=14$.</li>
<li>Satria mitombo ny $f$, mihatra ny encadrement : $5\\le\\int_{0}^{3}x^{2}dx\\le 14$. Ny elanelana $D_{3}-G_{3}=9$ dia mitovy amin'ny $\\frac{(3-0)(9-0)}{3}$.</li>
<li>Fitambarana afovoany : $1\\times(0{,}5^{2}+1{,}5^{2}+2{,}5^{2})=8{,}75$, akaiky kokoa ny integrale.</li>
</ol>
<p><b>Fanamarinana :</b> $\\frac{3^{3}}{3}=9$ ny integrale, ary $5\\le 9\\le 14$. Ny afovoany ($8{,}75$) dia $0{,}25$ monja no lavitra ny $9$.</p>`,
      mistakes: `<ul>
<li>❌ Ho an'ny $f$ mitombo, manoratra $D_{n}\\le\\int f\\le G_{n}$ → diso ny filaharana : ny havanana no mihoatra ny curve → ✅ $G_{n}\\le\\int f\\le D_{n}$ (raha mihena ny $f$, mifanohitra izany).</li>
<li>❌ Ho an'ny $\\Delta=1$ sy $n=3$, manampy sanda 4 amin'ny fitambarana havia : $0+1+4+9=14$ → 3 ihany ny efatra-zoro mahitsizoro, ka mijanona amin'ny $x_{n-1}$ → ✅ $G_{3}=0+1+4=5$.</li>
<li>❌ Adino ny mampitombo amin'ny $\\Delta$ : ho an'ny $n=6$ ($\\Delta=0{,}5$) manao $G_{6}=13{,}75$ → velarana ny teny tsirairay, $\\Delta\\times f(x_{i})$ → ✅ $G_{6}=0{,}5\\times 13{,}75=6{,}875$.</li>
</ul>`,
      recap: `<ul>
<li>$\\Delta=\\frac{b-a}{n}$ ; $x_{i}=a+i\\Delta$.</li>
<li>Havia : $G_{n}=\\Delta\\sum_{i=0}^{n-1}f(x_{i})$ ; havanana : $D_{n}=\\Delta\\sum_{i=1}^{n}f(x_{i})$.</li>
<li>Raha mitombo ny $f$ : $G_{n}\\le\\int_{a}^{b}f\\le D_{n}$, ary $D_{n}-G_{n}=\\frac{(b-a)(f(b)-f(a))}{n}\\to 0$.</li>
<li>Ny integrale dia limite iraisan'ireo fitambarana ireo ; ny teorema fototra dia manome $F'=f$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> bracket the integral of an increasing function between the left and right sums, then compare with the exact value. Take $f(x)=x^{2}$ on $[0,3]$ with $n=3$.</p>
<ol>
<li>Find the step: $\\Delta=\\frac{3-0}{3}=1$, so $x_{i}=0,1,2,3$. This cuts the interval into rectangles of width 1.</li>
<li>Left sum (uses $x_{0},x_{1},x_{2}$): $G_{3}=1\\times(0+1+4)=5$.</li>
<li>Right sum (uses $x_{1},x_{2},x_{3}$): $D_{3}=1\\times(1+4+9)=14$.</li>
<li>Since $f$ is increasing, bracketing applies: $5\\le\\int_{0}^{3}x^{2}dx\\le 14$. The gap $D_{3}-G_{3}=9$ matches $\\frac{(3-0)(9-0)}{3}$.</li>
<li>Midpoint sum: $1\\times(0.5^{2}+1.5^{2}+2.5^{2})=8.75$, much closer to the integral.</li>
</ol>
<p><b>Check:</b> the integral is $\\frac{3^{3}}{3}=9$, and $5\\le 9\\le 14$; the midpoint sum ($8.75$) is only $0.25$ away from $9$.</p>`,
      mistakes: `<ul>
<li>❌ For increasing $f$, writing $D_{n}\\le\\int f\\le G_{n}$ → this is reversed: on the right the rectangles stick out above the curve → ✅ $G_{n}\\le\\int f\\le D_{n}$ (for decreasing $f$ it is the other way round).</li>
<li>❌ With $\\Delta=1$ and points $0,1,2,3$, adding four values in the left sum: $0+1+4+9=14$ → there are only $n=3$ rectangles, so the left sum stops at $x_{n-1}$ → ✅ $G_{3}=0+1+4=5$.</li>
<li>❌ Forgetting the step: for $n=6$ ($\\Delta=0.5$) writing $G_{6}=13.75$ → each term is an area $\\Delta\\times f(x_{i})$ → ✅ $G_{6}=0.5\\times 13.75=6.875$.</li>
</ul>`,
      recap: `<ul>
<li>Step: $\\Delta=\\frac{b-a}{n}$; $x_{i}=a+i\\Delta$.</li>
<li>Left: $G_{n}=\\Delta\\sum_{i=0}^{n-1}f(x_{i})$; right: $D_{n}=\\Delta\\sum_{i=1}^{n}f(x_{i})$.</li>
<li>If $f$ is increasing: $G_{n}\\le\\int_{a}^{b}f\\le D_{n}$ and $D_{n}-G_{n}=\\frac{(b-a)(f(b)-f(a))}{n}\\to 0$.</li>
<li>The integral of a continuous function is the common limit of these sums; the fundamental theorem gives $F'=f$.</li>
</ul>`,
    },
  },

  'francais/exponentielle': {
    fr: {
      example: `<p><b>Méthode :</b> étudier les variations d'un produit avec la dérivée d'un produit, en utilisant $\\mathrm{e}^{x}>0$. Soit $f(x)=(2x+1)\\mathrm{e}^{-x}$.</p>
<ol>
<li>On dérive un produit $uv$ avec $u=2x+1$, $v=\\mathrm{e}^{-x}$ : $u'=2$ et $v'=-\\mathrm{e}^{-x}$.</li>
<li>$f'(x)=2\\mathrm{e}^{-x}-(2x+1)\\mathrm{e}^{-x}=(1-2x)\\mathrm{e}^{-x}$, en factorisant par $\\mathrm{e}^{-x}$ pour lire le signe.</li>
<li>Comme $\\mathrm{e}^{-x}>0$, le signe de $f'(x)$ est celui de $1-2x$ : positif pour $x<\\frac{1}{2}$, négatif pour $x>\\frac{1}{2}$.</li>
<li>Donc $f$ croît sur $]-\\infty\\,;\\tfrac{1}{2}]$ puis décroît, avec un maximum $f(\\tfrac{1}{2})=2\\mathrm{e}^{-1/2}\\approx 1{,}21$.</li>
</ol>
<p><b>Vérification :</b> $f(0)=1$ et $f'(0)=1$ ; la tangente en $0$ est $y=x+1$, cohérente avec une fonction croissante en $0$ et $f(0)=1<1{,}21$.</p>`,
      mistakes: `<ul>
<li>❌ Dériver $\\mathrm{e}^{-x}$ en $\\mathrm{e}^{-x}$ → on oublie la dérivée de l'exposant $-x$, qui vaut $-1$ → ✅ $(\\mathrm{e}^{-x})'=-\\mathrm{e}^{-x}$.</li>
<li>❌ Écrire $\\mathrm{e}^{2}\\times\\mathrm{e}^{3}=\\mathrm{e}^{6}$ → on multiplie les exposants au lieu de les additionner → ✅ $\\mathrm{e}^{2}\\times\\mathrm{e}^{3}=\\mathrm{e}^{5}$, et $(\\mathrm{e}^{2})^{3}=\\mathrm{e}^{6}$.</li>
<li>❌ Résoudre $(1-2x)\\mathrm{e}^{-x}=0$ en disant que $\\mathrm{e}^{-x}=0$ est possible → l'exponentielle ne s'annule jamais → ✅ il reste $1-2x=0$, soit $x=\\frac{1}{2}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\exp'=\\exp$, $\\exp(0)=1$ ; on note $\\mathrm{e}^{x}$ et $\\mathrm{e}=\\exp(1)\\approx 2{,}718$.</li>
<li>$\\mathrm{e}^{x+y}=\\mathrm{e}^{x}\\mathrm{e}^{y}$, $\\mathrm{e}^{-x}=\\frac{1}{\\mathrm{e}^{x}}$, $(\\mathrm{e}^{x})^{n}=\\mathrm{e}^{nx}$.</li>
<li>$\\mathrm{e}^{x}>0$ pour tout $x$ : $\\exp$ est strictement croissante, et $\\mathrm{e}^{x}\\ge 1+x$.</li>
<li>Pour étudier $f$ : dériver, factoriser par l'exponentielle, lire le signe du facteur restant.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> study the variations of a product using the product rule and the fact that $\\mathrm{e}^{x}>0$. Let $f(x)=(2x+1)\\mathrm{e}^{-x}$.</p>
<ol>
<li>Differentiate a product $uv$ with $u=2x+1$, $v=\\mathrm{e}^{-x}$: $u'=2$ and $v'=-\\mathrm{e}^{-x}$.</li>
<li>$f'(x)=2\\mathrm{e}^{-x}-(2x+1)\\mathrm{e}^{-x}=(1-2x)\\mathrm{e}^{-x}$, factorising by $\\mathrm{e}^{-x}$ so the sign can be read off.</li>
<li>Since $\\mathrm{e}^{-x}>0$, the sign of $f'(x)$ is that of $1-2x$: positive for $x<\\frac{1}{2}$, negative for $x>\\frac{1}{2}$.</li>
<li>So $f$ increases on $]-\\infty\\,;\\tfrac{1}{2}]$ then decreases, with maximum $f(\\tfrac{1}{2})=2\\mathrm{e}^{-1/2}\\approx 1.21$.</li>
</ol>
<p><b>Check:</b> $f(0)=1$ and $f'(0)=1$; the tangent at $0$ is $y=x+1$, consistent with $f$ increasing at $0$ and $f(0)=1<1.21$.</p>`,
      mistakes: `<ul>
<li>❌ Differentiating $\\mathrm{e}^{-x}$ as $\\mathrm{e}^{-x}$ → the derivative of the exponent $-x$, which is $-1$, is forgotten → ✅ $(\\mathrm{e}^{-x})'=-\\mathrm{e}^{-x}$.</li>
<li>❌ Writing $\\mathrm{e}^{2}\\times\\mathrm{e}^{3}=\\mathrm{e}^{6}$ → the exponents are multiplied instead of added → ✅ $\\mathrm{e}^{2}\\times\\mathrm{e}^{3}=\\mathrm{e}^{5}$, while $(\\mathrm{e}^{2})^{3}=\\mathrm{e}^{6}$.</li>
<li>❌ Solving $(1-2x)\\mathrm{e}^{-x}=0$ by allowing $\\mathrm{e}^{-x}=0$ → the exponential never vanishes → ✅ only $1-2x=0$ remains, so $x=\\frac{1}{2}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\exp'=\\exp$ and $\\exp(0)=1$; we write $\\mathrm{e}^{x}$ and $\\mathrm{e}=\\exp(1)\\approx 2.718$.</li>
<li>$\\mathrm{e}^{x+y}=\\mathrm{e}^{x}\\mathrm{e}^{y}$, $\\mathrm{e}^{-x}=\\frac{1}{\\mathrm{e}^{x}}$, $(\\mathrm{e}^{x})^{n}=\\mathrm{e}^{nx}$.</li>
<li>$\\mathrm{e}^{x}>0$ for all $x$: $\\exp$ is strictly increasing, and $\\mathrm{e}^{x}\\ge 1+x$.</li>
<li>To study $f$: differentiate, factorise by the exponential, read the sign of the remaining factor.</li>
</ul>`,
    },
  },

  'pearson/pearson-triangle-area': {
    fr: {
      example: `<p><b>Méthode :</b> loi des sinus pour trouver un côté, puis aire $\\frac{1}{2}ab\\sin C$. Dans $ABC$, $A=35^\\circ$, $B=80^\\circ$ et $BC=a=7$ cm. On cherche $AC=b$ puis l'aire.</p>
<ol>
<li>On trouve l'angle manquant : $C=180^\\circ-35^\\circ-80^\\circ=65^\\circ$.</li>
<li>On connaît un côté et son angle opposé ($a$ et $A$), et on cherche $b$ opposé à $B$ : la loi des sinus convient.</li>
<li>$\\dfrac{b}{\\sin 80^\\circ}=\\dfrac{7}{\\sin 35^\\circ}$, donc $b=7\\times\\dfrac{0{,}98481}{0{,}57358}\\approx 12{,}0$ cm.</li>
<li>Les côtés $a$ et $b$ entourent l'angle $C$ : aire $=\\frac{1}{2}\\times 7\\times 12{,}02\\times\\sin 65^\\circ\\approx 38{,}1$ cm².</li>
</ol>
<p><b>Vérification :</b> avec un autre couple, $c=7\\times\\frac{\\sin 65^\\circ}{\\sin 35^\\circ}\\approx 11{,}06$ et $\\frac{1}{2}\\times 7\\times 11{,}06\\times\\sin 80^\\circ\\approx 38{,}1$ cm² : même aire.</p>`,
      mistakes: `<ul>
<li>❌ Aire $=\\frac{1}{2}ab\\sin A$ avec $A$ qui n'est pas entre $a$ et $b$ → l'angle doit être l'angle <em>compris</em> entre les deux côtés → ✅ aire $=\\frac{1}{2}ab\\sin C$.</li>
<li>❌ Écrire $\\dfrac{b}{\\sin A}=\\dfrac{a}{\\sin B}$ → chaque côté est divisé par le sinus de l'angle qui lui est <em>opposé</em> → ✅ $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}$.</li>
<li>❌ Prendre $040^\\circ$ pour le relèvement de $P$ depuis $Q$ parce que le bateau va de $P$ à $Q$ sur $040^\\circ$ → le relèvement du retour diffère de $180^\\circ$ → ✅ $040^\\circ+180^\\circ=220^\\circ$.</li>
</ul>`,
      recap: `<ul>
<li>Aire $=\\frac{1}{2}ab\\sin C$ ($C$ est l'angle entre $a$ et $b$).</li>
<li>Loi des sinus : $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}$ (côté et angle opposé).</li>
<li>Loi des cosinus : $c^{2}=a^{2}+b^{2}-2ab\\cos C$.</li>
<li>Relèvement : angle horaire depuis le nord, trois chiffres ; retour $=+180^\\circ$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> sine rule to find a side, then area $=\\frac{1}{2}ab\\sin C$. In triangle $ABC$, $A=35^\\circ$, $B=80^\\circ$ and $BC=a=7$ cm. Find $AC=b$, then the area.</p>
<ol>
<li>Find the missing angle: $C=180^\\circ-35^\\circ-80^\\circ=65^\\circ$.</li>
<li>We know a side and its opposite angle ($a$ and $A$) and want $b$, opposite $B$: the sine rule fits.</li>
<li>$\\dfrac{b}{\\sin 80^\\circ}=\\dfrac{7}{\\sin 35^\\circ}$, so $b=7\\times\\dfrac{0.98481}{0.57358}\\approx 12.0$ cm.</li>
<li>Sides $a$ and $b$ enclose angle $C$: area $=\\frac{1}{2}\\times 7\\times 12.02\\times\\sin 65^\\circ\\approx 38.1$ cm².</li>
</ol>
<p><b>Check:</b> using another pair, $c=7\\times\\frac{\\sin 65^\\circ}{\\sin 35^\\circ}\\approx 11.06$ and $\\frac{1}{2}\\times 7\\times 11.06\\times\\sin 80^\\circ\\approx 38.1$ cm²: the same area.</p>`,
      mistakes: `<ul>
<li>❌ Area $=\\frac{1}{2}ab\\sin A$ when $A$ is not between sides $a$ and $b$ → the angle must be the <em>included</em> angle → ✅ area $=\\frac{1}{2}ab\\sin C$.</li>
<li>❌ Writing $\\dfrac{b}{\\sin A}=\\dfrac{a}{\\sin B}$ → each side is divided by the sine of the angle <em>opposite</em> it → ✅ $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}$.</li>
<li>❌ Taking the bearing of $P$ from $Q$ to be $040^\\circ$ because the ship went $P\\to Q$ on $040^\\circ$ → the return bearing differs by $180^\\circ$ → ✅ $040^\\circ+180^\\circ=220^\\circ$.</li>
</ul>`,
      recap: `<ul>
<li>Area $=\\frac{1}{2}ab\\sin C$ ($C$ is the angle between $a$ and $b$).</li>
<li>Sine rule: $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}$ (side and opposite angle).</li>
<li>Cosine rule: $c^{2}=a^{2}+b^{2}-2ab\\cos C$.</li>
<li>Bearing: clockwise from north, three digits; the back bearing is $\\pm 180^\\circ$.</li>
</ul>`,
    },
  },

  'ib/ib-binomial': {
    fr: {
      example: `<p><b>Méthode :</b> « au moins $k$ » se calcule par le complémentaire. Soit $X\\sim B(6;0{,}4)$ ; on cherche $P(X\\ge 2)$ et l'espérance.</p>
<ol>
<li>On vérifie les conditions : 6 épreuves indépendantes, succès avec la même probabilité $0{,}4$.</li>
<li>« $X\\ge 2$ » a cinq valeurs à calculer ; son complémentaire « $X\\le 1$ » n'en a que deux.</li>
<li>$P(X=0)=0{,}6^{6}=0{,}046656$.</li>
<li>$P(X=1)=6\\times 0{,}4\\times 0{,}6^{5}=0{,}186624$.</li>
<li>$P(X\\ge 2)=1-0{,}046656-0{,}186624=0{,}76672\\approx 0{,}767$.</li>
<li>$E(X)=6\\times 0{,}4=2{,}4$ et $\\operatorname{Var}(X)=6\\times 0{,}4\\times 0{,}6=1{,}44$.</li>
</ol>
<p><b>Vérification :</b> la valeur la plus probable est proche de $E(X)=2{,}4$, donc $P(X\\ge 2)$ doit être grande ; $0{,}767$ est cohérent.</p>`,
      mistakes: `<ul>
<li>❌ $P(X\\ge 2)=1-P(X\\le 2)$ → on retire aussi $P(X=2)$, qui fait partie de l'événement → ✅ $P(X\\ge 2)=1-P(X\\le 1)$.</li>
<li>❌ $P(X=1)=0{,}4\\times 0{,}6^{5}$ pour $n=6$ → on oublie les $\\binom{6}{1}=6$ places possibles du succès → ✅ $P(X=1)=6\\times 0{,}4\\times 0{,}6^{5}$.</li>
<li>❌ $\\operatorname{Var}(X)=np=2{,}4$ → c'est l'espérance ; la variance a le facteur $q=1-p$ en plus → ✅ $\\operatorname{Var}(X)=npq=1{,}44$.</li>
</ul>`,
      recap: `<ul>
<li>$X\\sim B(n;p)$ : nombre de succès de $n$ épreuves indépendantes de probabilité $p$.</li>
<li>$P(X=k)=\\binom{n}{k}p^{k}q^{n-k}$, avec $q=1-p$.</li>
<li>$E(X)=np$ et $\\operatorname{Var}(X)=npq$.</li>
<li>« Au moins $k$ » : $P(X\\ge k)=1-P(X\\le k-1)$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> “at least $k$” is found with the complement. Let $X\\sim B(6, 0.4)$; find $P(X\\ge 2)$ and the mean.</p>
<ol>
<li>Check the conditions: 6 independent trials, each with the same success probability $0.4$.</li>
<li>“$X\\ge 2$” has five values to add; its complement “$X\\le 1$” has only two.</li>
<li>$P(X=0)=0.6^{6}=0.046656$.</li>
<li>$P(X=1)=6\\times 0.4\\times 0.6^{5}=0.186624$.</li>
<li>$P(X\\ge 2)=1-0.046656-0.186624=0.76672\\approx 0.767$.</li>
<li>$E(X)=6\\times 0.4=2.4$ and $\\operatorname{Var}(X)=6\\times 0.4\\times 0.6=1.44$.</li>
</ol>
<p><b>Check:</b> the most likely value is near $E(X)=2.4$, so $P(X\\ge 2)$ should be large; $0.767$ is consistent.</p>`,
      mistakes: `<ul>
<li>❌ $P(X\\ge 2)=1-P(X\\le 2)$ → this also removes $P(X=2)$, which belongs to the event → ✅ $P(X\\ge 2)=1-P(X\\le 1)$.</li>
<li>❌ $P(X=1)=0.4\\times 0.6^{5}$ for $n=6$ → the $C(6,1)=6$ possible positions of the success are forgotten → ✅ $P(X=1)=6\\times 0.4\\times 0.6^{5}$.</li>
<li>❌ $\\operatorname{Var}(X)=np=2.4$ → that is the mean; the variance has the extra factor $q=1-p$ → ✅ $\\operatorname{Var}(X)=npq=1.44$.</li>
</ul>`,
      recap: `<ul>
<li>$X\\sim B(n, p)$: number of successes in $n$ independent trials of probability $p$.</li>
<li>$P(X=k)=C(n,k)p^{k}q^{n-k}$, with $q=1-p$.</li>
<li>$E(X)=np$ and $\\operatorname{Var}(X)=npq$.</li>
<li>“At least $k$”: $P(X\\ge k)=1-P(X\\le k-1)$.</li>
</ul>`,
    },
  },

  'pearson/pearson-sets-venn': {
    fr: {
      example: `<p><b>Méthode :</b> remplir le diagramme de Venn en commençant par l'intersection. Dans un groupe de 50 personnes, 30 boivent du thé, 22 du café et 8 ni l'un ni l'autre. Combien boivent les deux ? Quelle est la probabilité de choisir quelqu'un qui boit seulement du café ?</p>
<ol>
<li>Ceux qui boivent au moins l'une des deux boissons : $50-8=42$.</li>
<li>La formule de comptage donne $42=30+22-x$, donc $x=10$ personnes boivent les deux (l'intersection est comptée deux fois dans $30+22$).</li>
<li>Thé seulement : $30-10=20$ ; café seulement : $22-10=12$.</li>
<li>Probabilité d'un buveur de café seul : $\\frac{12}{50}=\\frac{6}{25}$.</li>
</ol>
<p><b>Vérification :</b> $20+10+12+8=50$, le total du groupe.</p>`,
      mistakes: `<ul>
<li>❌ $n(A\\cup B)=30+22=52$ pour un groupe de 50 → on compte deux fois ceux de $A\\cap B$ → ✅ $n(A\\cup B)=30+22-10=42$.</li>
<li>❌ Écrire « thé seulement $=30$ » dans le diagramme → 30 comprend déjà l'intersection → ✅ thé seulement $=30-10=20$.</li>
<li>❌ $(A\\cup B)'=A'\\cup B'$ → la loi de De Morgan change le symbole : « ou » devient « et » → ✅ $(A\\cup B)'=A'\\cap B'$.</li>
</ul>`,
      recap: `<ul>
<li>$A\\cup B$ : dans $A$ ou $B$ ; $A\\cap B$ : dans les deux ; $A'$ : hors de $A$.</li>
<li>$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$.</li>
<li>De Morgan : $(A\\cup B)'=A'\\cap B'$ et $(A\\cap B)'=A'\\cup B'$.</li>
<li>Méthode : intersection d'abord, puis « seulement » par soustraction, puis l'extérieur par le total.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> fill in the Venn diagram starting with the intersection. In a group of 50 people, 30 drink tea, 22 drink coffee and 8 drink neither. How many drink both? What is the probability that a person chosen at random drinks coffee only?</p>
<ol>
<li>People who drink at least one of the two: $50-8=42$.</li>
<li>The counting formula gives $42=30+22-x$, so $x=10$ people drink both (the intersection is counted twice in $30+22$).</li>
<li>Tea only: $30-10=20$; coffee only: $22-10=12$.</li>
<li>Probability of coffee only: $\\frac{12}{50}=\\frac{6}{25}$.</li>
</ol>
<p><b>Check:</b> $20+10+12+8=50$, the size of the group.</p>`,
      mistakes: `<ul>
<li>❌ $n(A\\cup B)=30+22=52$ in a group of 50 → those in $A\\cap B$ are counted twice → ✅ $n(A\\cup B)=30+22-10=42$.</li>
<li>❌ Writing “tea only $=30$” in the diagram → 30 already includes the overlap → ✅ tea only $=30-10=20$.</li>
<li>❌ $(A\\cup B)'=A'\\cup B'$ → De Morgan changes the symbol, and here it must become “and” → ✅ $(A\\cup B)'=A'\\cap B'$.</li>
</ul>`,
      recap: `<ul>
<li>$A\\cup B$: in $A$ or $B$; $A\\cap B$: in both; $A'$: not in $A$.</li>
<li>$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$.</li>
<li>De Morgan: $(A\\cup B)'=A'\\cap B'$ and $(A\\cap B)'=A'\\cup B'$.</li>
<li>Method: intersection first, then the “only” regions by subtraction, then the outside from the total.</li>
</ul>`,
    },
  },

  'universite/probabilites-discretes-bayes': {
    fr: {
      example: `<p><b>Méthode :</b> formule de Bayes avec une partition par les causes. Une usine a deux machines : $M_{1}$ produit 60 % des pièces, dont 2 % sont défectueuses ; $M_{2}$ produit 40 %, dont 5 % sont défectueuses. Une pièce défectueuse est trouvée : quelle est la probabilité qu'elle vienne de $M_{1}$ ?</p>
<ol>
<li>$M_{1},M_{2}$ forment une partition, et $D$ = « défectueuse ». On connaît $P(D\\mid M_{i})$ et on cherche $P(M_{1}\\mid D)$, l'inverse : c'est Bayes.</li>
<li>Probabilités totales : $P(D)=0{,}6\\times 0{,}02+0{,}4\\times 0{,}05=0{,}012+0{,}020=0{,}032$.</li>
<li>$$\\begin{aligned}P(M_{1}\\mid D)&=\\frac{0{,}6\\times 0{,}02}{0{,}032} \\\\ &=\\frac{0{,}012}{0{,}032}=\\frac{3}{8}.\\end{aligned}$$</li>
</ol>
<p><b>Vérification :</b> $P(M_{2}\\mid D)=\\frac{0{,}020}{0{,}032}=\\frac{5}{8}$ et $\\frac{3}{8}+\\frac{5}{8}=1$. Bien que $M_{1}$ produise plus, $M_{2}$ est plus probable, car elle fait plus de défauts.</p>`,
      mistakes: `<ul>
<li>❌ Confondre $P(D\\mid M_{1})=0{,}02$ avec $P(M_{1}\\mid D)$ → ce sont deux probabilités différentes (l'ordre du conditionnement compte) → ✅ $P(M_{1}\\mid D)=\\frac{3}{8}$.</li>
<li>❌ Diviser par $P(M_{1})=0{,}6$ au lieu de $P(D)$ → on conditionne par l'événement observé → ✅ diviser par $P(D)=0{,}032$.</li>
<li>❌ $P(D)=0{,}02+0{,}05=0{,}07$ → on oublie de pondérer par la part de chaque machine → ✅ $P(D)=0{,}6\\times 0{,}02+0{,}4\\times 0{,}05=0{,}032$.</li>
</ul>`,
      recap: `<ul>
<li>$P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}$, donc $P(A\\cap B)=P(A\\mid B)P(B)$.</li>
<li>Probabilités totales : $P(A)=\\sum P(A\\mid B_{i})P(B_{i})$.</li>
<li>Bayes : $P(B_{j}\\mid A)=\\frac{P(A\\mid B_{j})P(B_{j})}{P(A)}$.</li>
<li>$E(X+Y)=EX+EY$ ; $\\operatorname{Var}(X)=E(X^{2})-(EX)^{2}$ ; $\\operatorname{Var}(aX+b)=a^{2}\\operatorname{Var}(X)$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> Bayes' formula with a partition by causes. A factory has two machines: $M_{1}$ makes 60% of the parts, of which 2% are defective; $M_{2}$ makes 40%, of which 5% are defective. A defective part is found: what is the probability that it came from $M_{1}$?</p>
<ol>
<li>$M_{1},M_{2}$ form a partition, and $D$ = “defective”. We know $P(D\\mid M_{i})$ and want the reverse, $P(M_{1}\\mid D)$: that is Bayes.</li>
<li>Total probability: $P(D)=0.6\\times 0.02+0.4\\times 0.05=0.012+0.020=0.032$.</li>
<li>$$\\begin{aligned}P(M_{1}\\mid D)&=\\frac{0.6\\times 0.02}{0.032} \\\\ &=\\frac{0.012}{0.032}=\\frac{3}{8}.\\end{aligned}$$</li>
</ol>
<p><b>Check:</b> $P(M_{2}\\mid D)=\\frac{0.020}{0.032}=\\frac{5}{8}$ and $\\frac{3}{8}+\\frac{5}{8}=1$. Although $M_{1}$ makes more parts, $M_{2}$ is the more likely source because it makes more defects.</p>`,
      mistakes: `<ul>
<li>❌ Confusing $P(D\\mid M_{1})=0.02$ with $P(M_{1}\\mid D)$ → these are different probabilities (the order of conditioning matters) → ✅ $P(M_{1}\\mid D)=\\frac{3}{8}$.</li>
<li>❌ Dividing by $P(M_{1})=0.6$ instead of $P(D)$ → we condition on the event that was observed → ✅ divide by $P(D)=0.032$.</li>
<li>❌ $P(D)=0.02+0.05=0.07$ → each machine's share is left out → ✅ $P(D)=0.6\\times 0.02+0.4\\times 0.05=0.032$.</li>
</ul>`,
      recap: `<ul>
<li>$P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}$, so $P(A\\cap B)=P(A\\mid B)P(B)$.</li>
<li>Total probability: $P(A)=\\sum P(A\\mid B_{i})P(B_{i})$.</li>
<li>Bayes: $P(B_{j}\\mid A)=\\frac{P(A\\mid B_{j})P(B_{j})}{P(A)}$.</li>
<li>$E(X+Y)=EX+EY$; $\\operatorname{Var}(X)=E(X^{2})-(EX)^{2}$; $\\operatorname{Var}(aX+b)=a^{2}\\operatorname{Var}(X)$.</li>
</ul>`,
    },
  },

  'francais/pgcd-arithmetique': {
    fr: {
      example: `<p><b>Méthode :</b> algorithme d'Euclide, puis PPCM et fraction irréductible. Soit $a=252$ et $b=198$.</p>
<ol>
<li>Division euclidienne de $252$ par $198$ : $252=1\\times 198+54$. Le PGCD ne change pas si on remplace $(252,198)$ par $(198,54)$.</li>
<li>$198=3\\times 54+36$, donc on passe à $(54,36)$.</li>
<li>$54=1\\times 36+18$, donc on passe à $(36,18)$.</li>
<li>$36=2\\times 18+0$ : le dernier reste non nul est $18$, donc $\\operatorname{PGCD}(252,198)=18$.</li>
<li>Le PPCM se déduit de $\\operatorname{PGCD}\\times\\operatorname{PPCM}=a\\times b$ : $\\operatorname{PPCM}=\\frac{252\\times 198}{18}=2\\,772$.</li>
<li>On divise par le PGCD : $\\frac{252}{198}=\\frac{252\\div 18}{198\\div 18}=\\frac{14}{11}$.</li>
</ol>
<p><b>Vérification :</b> $18\\times 14=252$ et $18\\times 11=198$ ; $14$ et $11$ sont premiers entre eux, donc la fraction est irréductible.</p>`,
      mistakes: `<ul>
<li>❌ Donner le dernier reste, $0$, comme PGCD → le PGCD est le dernier reste <em>non nul</em> → ✅ $\\operatorname{PGCD}(252,198)=18$.</li>
<li>❌ Simplifier $\\frac{252}{198}$ par $2$ et s'arrêter à $\\frac{126}{99}$ → il reste un diviseur commun ($9$) → ✅ diviser par le PGCD $18$ pour obtenir $\\frac{14}{11}$.</li>
<li>❌ Prendre $\\operatorname{PPCM}=a\\times b=49\\,896$ → cela n'est vrai que si $a$ et $b$ sont premiers entre eux → ✅ $\\operatorname{PPCM}=\\frac{a\\times b}{\\operatorname{PGCD}}=2\\,772$.</li>
</ul>`,
      recap: `<ul>
<li>Si $a=bq+r$, alors $\\operatorname{PGCD}(a,b)=\\operatorname{PGCD}(b,r)$ ; le PGCD est le dernier reste non nul.</li>
<li>$\\operatorname{PGCD}(a,b)\\times\\operatorname{PPCM}(a,b)=a\\times b$.</li>
<li>Fraction irréductible : diviser numérateur et dénominateur par leur PGCD.</li>
<li>Avec les facteurs premiers : PGCD = facteurs communs à l'exposant le plus petit.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> Euclid's algorithm, then LCM and lowest terms. Let $a=252$ and $b=198$.</p>
<ol>
<li>Euclidean division of $252$ by $198$: $252=1\\times 198+54$. The GCD does not change if $(252,198)$ is replaced by $(198,54)$.</li>
<li>$198=3\\times 54+36$, so we move on to $(54,36)$.</li>
<li>$54=1\\times 36+18$, so we move on to $(36,18)$.</li>
<li>$36=2\\times 18+0$: the last non-zero remainder is $18$, so $\\operatorname{GCD}(252,198)=18$.</li>
<li>The LCM follows from $\\operatorname{GCD}\\times\\operatorname{LCM}=a\\times b$: $\\operatorname{LCM}=\\frac{252\\times 198}{18}=2\\,772$.</li>
<li>Divide by the GCD: $\\frac{252}{198}=\\frac{252\\div 18}{198\\div 18}=\\frac{14}{11}$.</li>
</ol>
<p><b>Check:</b> $18\\times 14=252$ and $18\\times 11=198$; $14$ and $11$ are coprime, so the fraction is in lowest terms.</p>`,
      mistakes: `<ul>
<li>❌ Giving the final remainder, $0$, as the GCD → the GCD is the last <em>non-zero</em> remainder → ✅ $\\operatorname{GCD}(252,198)=18$.</li>
<li>❌ Simplifying $\\frac{252}{198}$ by $2$ and stopping at $\\frac{126}{99}$ → a common divisor ($9$) remains → ✅ divide by the GCD $18$ to get $\\frac{14}{11}$.</li>
<li>❌ Taking $\\operatorname{LCM}=a\\times b=49\\,896$ → that is only true when $a$ and $b$ are coprime → ✅ $\\operatorname{LCM}=\\frac{a\\times b}{\\operatorname{GCD}}=2\\,772$.</li>
</ul>`,
      recap: `<ul>
<li>If $a=bq+r$, then $\\operatorname{GCD}(a,b)=\\operatorname{GCD}(b,r)$; the GCD is the last non-zero remainder.</li>
<li>$\\operatorname{GCD}(a,b)\\times\\operatorname{LCM}(a,b)=a\\times b$.</li>
<li>Lowest terms: divide numerator and denominator by their GCD.</li>
<li>With prime factors: GCD = common factors with the smallest exponent.</li>
</ul>`,
    },
  },

  'universite/determinant': {
    fr: {
      example: `<p><b>Méthode :</b> calculer $\\det$, l'interpréter comme facteur d'aire, puis inverser avec la formule $2\\times 2$. Soit $A=\\begin{pmatrix}4 & 3 \\\\ 2 & 2\\end{pmatrix}$.</p>
<ol>
<li>$\\det A=4\\times 2-3\\times 2=2$.</li>
<li>$\\det A\\ne 0$ : $A$ est inversible. Le déterminant est positif, donc l'orientation est conservée et les aires sont multipliées par $2$ (le carré unité devient un parallélogramme d'aire $2$).</li>
<li>On échange les termes de la diagonale, on change le signe des deux autres, et on divise par $\\det A$ :</li>
</ol>
$$A^{-1}=\\frac{1}{2}\\begin{pmatrix}2 & -3 \\\\ -2 & 4\\end{pmatrix}.$$
<p><b>Vérification :</b></p>
$$\\begin{aligned}&A\\begin{pmatrix}2 & -3 \\\\ -2 & 4\\end{pmatrix} \\\\ &=\\begin{pmatrix}8-6 & -12+12 \\\\ 4-4 & -6+8\\end{pmatrix} \\\\ &=\\begin{pmatrix}2 & 0 \\\\ 0 & 2\\end{pmatrix}=2I,\\end{aligned}$$
<p>donc, en divisant par $2$, $AA^{-1}=I$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\det\\begin{pmatrix}4 & 3 \\\\ 2 & 2\\end{pmatrix}=4\\times 3-2\\times 2=8$ → on multiplie les mauvais termes → ✅ $ad-bc=4\\times 2-3\\times 2=2$ (diagonale moins anti-diagonale).</li>
<li>❌ Écrire $A^{-1}=\\frac{1}{2}\\begin{pmatrix}2 & 3 \\\\ 2 & 4\\end{pmatrix}$ → on oublie de changer les signes de $b$ et $c$ → ✅ $\\frac{1}{2}\\begin{pmatrix}2 & -3 \\\\ -2 & 4\\end{pmatrix}$.</li>
<li>❌ $\\det(A+B)=\\det A+\\det B$ → le déterminant n'est multiplicatif que pour le produit → ✅ $\\det(AB)=\\det A\\cdot\\det B$ ; par exemple $\\det(2A)=4\\det A$ en dimension 2.</li>
</ul>`,
      recap: `<ul>
<li>$\\det\\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix}=ad-bc$ ; l'aire du parallélogramme engendré par $(a,c)$ et $(b,d)$ est $|ad-bc|$.</li>
<li>Le signe de $\\det$ dit si l'orientation est conservée ($+$) ou inversée ($-$).</li>
<li>$\\det(AB)=\\det A\\cdot\\det B$ et $\\det(A^{-1})=\\frac{1}{\\det A}$.</li>
<li>$A$ est inversible $\\iff\\det A\\ne 0$, et $A^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d & -b \\\\ -c & a\\end{pmatrix}$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> kajio ny $\\det$, mazava ho facteur d'aire, avy eo ataovy inverse amin'ny formula $2\\times 2$. Raha $A=\\begin{pmatrix}4 & 3 \\\\ 2 & 2\\end{pmatrix}$.</p>
<ol>
<li>$\\det A=4\\times 2-3\\times 2=2$.</li>
<li>$\\det A\\ne 0$ : inversible ny $A$. Tsara ny déterminant, ka voatahiry ny orientation ary mitombo in-$2$ ny velarana (ny carré unité dia lasa parallélogramme misy velarana $2$).</li>
<li>Ovay toerana ny teny eo amin'ny diagonale, ovay famantarana ny roa hafa, ary zarao amin'ny $\\det A$ :</li>
</ol>
$$A^{-1}=\\frac{1}{2}\\begin{pmatrix}2 & -3 \\\\ -2 & 4\\end{pmatrix}.$$
<p><b>Fanamarinana :</b></p>
$$\\begin{aligned}&A\\begin{pmatrix}2 & -3 \\\\ -2 & 4\\end{pmatrix} \\\\ &=\\begin{pmatrix}8-6 & -12+12 \\\\ 4-4 & -6+8\\end{pmatrix} \\\\ &=\\begin{pmatrix}2 & 0 \\\\ 0 & 2\\end{pmatrix}=2I,\\end{aligned}$$
<p>ka rehefa zaraina amin'ny $2$, $AA^{-1}=I$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\det\\begin{pmatrix}4 & 3 \\\\ 2 & 2\\end{pmatrix}=4\\times 3-2\\times 2=8$ → diso ny teny ampitomboina → ✅ $ad-bc=4\\times 2-3\\times 2=2$.</li>
<li>❌ Manoratra $A^{-1}=\\frac{1}{2}\\begin{pmatrix}2 & 3 \\\\ 2 & 4\\end{pmatrix}$ → adino ny manova famantarana ny $b$ sy $c$ → ✅ $\\frac{1}{2}\\begin{pmatrix}2 & -3 \\\\ -2 & 4\\end{pmatrix}$.</li>
<li>❌ $\\det(A+B)=\\det A+\\det B$ → ny vokatra ihany no mitombo amin'ny déterminant → ✅ $\\det(AB)=\\det A\\cdot\\det B$.</li>
</ul>`,
      recap: `<ul>
<li>$\\det\\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix}=ad-bc$ ; ny velaran'ny parallélogramme naterak'ny $(a,c)$ sy $(b,d)$ dia $|ad-bc|$.</li>
<li>Ny famantarana ny $\\det$ dia milaza raha voatahiry $(+)$ na nivadika $(-)$ ny orientation.</li>
<li>$\\det(AB)=\\det A\\cdot\\det B$ ary $\\det(A^{-1})=\\frac{1}{\\det A}$.</li>
<li>Inversible ny $A$ raha $\\det A\\ne 0$ ihany, ary $A^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d & -b \\\\ -c & a\\end{pmatrix}$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> compute $\\det$, read it as an area factor, then invert with the $2\\times 2$ formula. Let $A=\\begin{pmatrix}4 & 3 \\\\ 2 & 2\\end{pmatrix}$.</p>
<ol>
<li>$\\det A=4\\times 2-3\\times 2=2$.</li>
<li>$\\det A\\ne 0$, so $A$ is invertible. The determinant is positive, so orientation is preserved and areas are multiplied by $2$ (the unit square becomes a parallelogram of area $2$).</li>
<li>Swap the diagonal entries, change the sign of the other two, and divide by $\\det A$:</li>
</ol>
$$A^{-1}=\\frac{1}{2}\\begin{pmatrix}2 & -3 \\\\ -2 & 4\\end{pmatrix}.$$
<p><b>Check:</b></p>
$$\\begin{aligned}&A\\begin{pmatrix}2 & -3 \\\\ -2 & 4\\end{pmatrix} \\\\ &=\\begin{pmatrix}8-6 & -12+12 \\\\ 4-4 & -6+8\\end{pmatrix} \\\\ &=\\begin{pmatrix}2 & 0 \\\\ 0 & 2\\end{pmatrix}=2I,\\end{aligned}$$
<p>so dividing by $2$ gives $AA^{-1}=I$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\det\\begin{pmatrix}4 & 3 \\\\ 2 & 2\\end{pmatrix}=4\\times 3-2\\times 2=8$ → the wrong entries are multiplied → ✅ $ad-bc=4\\times 2-3\\times 2=2$ (diagonal minus anti-diagonal).</li>
<li>❌ Writing $A^{-1}=\\frac{1}{2}\\begin{pmatrix}2 & 3 \\\\ 2 & 4\\end{pmatrix}$ → the signs of $b$ and $c$ are not changed → ✅ $\\frac{1}{2}\\begin{pmatrix}2 & -3 \\\\ -2 & 4\\end{pmatrix}$.</li>
<li>❌ $\\det(A+B)=\\det A+\\det B$ → the determinant is multiplicative only for products → ✅ $\\det(AB)=\\det A\\cdot\\det B$; for example $\\det(2A)=4\\det A$ in dimension 2.</li>
</ul>`,
      recap: `<ul>
<li>$\\det\\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix}=ad-bc$; the parallelogram spanned by $(a,c)$ and $(b,d)$ has area $|ad-bc|$.</li>
<li>The sign of $\\det$ tells whether orientation is preserved ($+$) or reversed ($-$).</li>
<li>$\\det(AB)=\\det A\\cdot\\det B$ and $\\det(A^{-1})=\\frac{1}{\\det A}$.</li>
<li>$A$ is invertible $\\iff\\det A\\ne 0$, and $A^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d & -b \\\\ -c & a\\end{pmatrix}$.</li>
</ul>`,
    },
  },
};
