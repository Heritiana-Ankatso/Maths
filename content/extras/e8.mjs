export default {
  'ib/ib-derivative': {
    fr: {
      example: `<p><b>Méthode : dériver à partir de la définition</b> (taux d’accroissement, puis $h\\to 0$).</p>
<p>Trouver $f'(x)$ pour $f(x)=3x^{2}-2x+1$, puis $f'(2)$.</p>
<ol>
<li>On écrit le quotient $\\dfrac{f(x+h)-f(x)}{h}$, car c’est la pente de la sécante : on ne peut pas prendre $h=0$ directement (division par 0).</li>
<li>On développe et on simplifie, pour faire apparaître un facteur $h$ au numérateur :</li>
</ol>
$$\\begin{aligned}&\\dfrac{f(x+h)-f(x)}{h}\\\\&=\\dfrac{6xh+3h^{2}-2h}{h}\\\\&=6x+3h-2\\end{aligned}$$
<ol start="3">
<li>On fait tendre $h$ vers 0 : le terme $3h$ disparaît, donc $f'(x)=6x-2$.</li>
<li>On remplace : $f'(2)=12-2=10$.</li>
</ol>
<p><b>Contrôle :</b> avec la règle des puissances, $(3x^{2})'=6x$, $(-2x)'=-2$ ✓. Avec $h=0{,}001$, le quotient vaut $10{,}003$, proche de 10 ✓.</p>`,
      mistakes: `<ul>
<li>❌ Écrire $\\dfrac{(x+h)^{2}-x^{2}}{h}=\\dfrac{h^{2}}{h}=h$ → on a oublié le double produit dans $(x+h)^{2}$ → ✅ $(x+h)^{2}-x^{2}=2xh+h^{2}$, donc le quotient vaut $2x+h$.</li>
<li>❌ Remplacer $h$ par 0 avant de simplifier, et obtenir $\\tfrac{0}{0}$ → on divise par zéro → ✅ simplifier d’abord par $h$, puis faire $h\\to 0$.</li>
<li>❌ Pour $y=x^{3}-3x$ en $x=2$, dire que la normale a pour pente 9 (la même que la tangente) → la normale est perpendiculaire à la tangente → ✅ sa pente est $-\\tfrac{1}{9}$.</li>
</ul>`,
      recap: `<ul>
<li>$f'(a)$ est la limite, quand $h\\to 0$, de la pente de la sécante $\\dfrac{f(a+h)-f(a)}{h}$ ; c’est la pente de la tangente.</li>
<li>$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}x^{n}=nx^{n-1}$.</li>
<li>Méthode : développer, simplifier le facteur $h$, puis faire $h\\to 0$.</li>
<li>Tangente : $y-f(a)=f'(a)(x-a)$ ; normale : pente $-\\dfrac{1}{f'(a)}$.</li>
<li>$f'(x)=0$ donne les points stationnaires ; le signe de $f''$ donne leur nature.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: differentiate from first principles</b> (gradient of a chord, then let $h\\to 0$).</p>
<p>Find $f'(x)$ for $f(x)=3x^{2}-2x+1$, then $f'(2)$.</p>
<ol>
<li>Write the quotient $\\dfrac{f(x+h)-f(x)}{h}$, because it is the gradient of the chord; we cannot put $h=0$ straight away (division by 0).</li>
<li>Expand and simplify so that a factor $h$ appears in the numerator:</li>
</ol>
$$\\begin{aligned}&\\dfrac{f(x+h)-f(x)}{h}\\\\&=\\dfrac{6xh+3h^{2}-2h}{h}\\\\&=6x+3h-2\\end{aligned}$$
<ol start="3">
<li>Let $h\\to 0$: the term $3h$ vanishes, so $f'(x)=6x-2$.</li>
<li>Substitute: $f'(2)=12-2=10$.</li>
</ol>
<p><b>Check:</b> by the power rule, $(3x^{2})'=6x$ and $(-2x)'=-2$ ✓. With $h=0.001$ the quotient is $10.003$, close to 10 ✓.</p>`,
      mistakes: `<ul>
<li>❌ Writing $\\dfrac{(x+h)^{2}-x^{2}}{h}=\\dfrac{h^{2}}{h}=h$ → the middle term of $(x+h)^{2}$ was forgotten → ✅ $(x+h)^{2}-x^{2}=2xh+h^{2}$, so the quotient is $2x+h$.</li>
<li>❌ Putting $h=0$ before simplifying and getting $\\tfrac{0}{0}$ → that divides by zero → ✅ cancel $h$ first, then let $h\\to 0$.</li>
<li>❌ For $y=x^{3}-3x$ at $x=2$, giving the normal gradient 9 (same as the tangent) → the normal is perpendicular to the tangent → ✅ its gradient is $-\\tfrac{1}{9}$.</li>
</ul>`,
      recap: `<ul>
<li>$f'(a)$ is the limit, as $h\\to 0$, of the chord gradient $\\dfrac{f(a+h)-f(a)}{h}$; it is the gradient of the tangent.</li>
<li>$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}x^{n}=nx^{n-1}$.</li>
<li>Method: expand, cancel the factor $h$, then let $h\\to 0$.</li>
<li>Tangent: $y-f(a)=f'(a)(x-a)$; normal: gradient $-\\dfrac{1}{f'(a)}$.</li>
<li>$f'(x)=0$ gives stationary points; the sign of $f''$ gives their nature.</li>
</ul>`,
    },
  },

  'malagasy/isa-voalohany-sivana': {
    fr: {
      example: `<p><b>Méthode : tester la primalité avec les nombres premiers $\\le\\sqrt{n}$.</b></p>
<p>139 est-il premier ?</p>
<ol>
<li>On cherche jusqu’où tester : $11^{2}=121<139<144=12^{2}$, donc $\\sqrt{139}<12$. Si 139 était composé, il aurait un diviseur premier $\\le 11$ (théorème 1).</li>
<li>On teste seulement les nombres premiers 2, 3, 5, 7, 11, car tout autre diviseur serait un multiple d’eux :</li>
</ol>
$$\\begin{aligned}139&=2\\times 69+1\\\\&=3\\times 46+1\\\\&=5\\times 27+4\\\\&=7\\times 19+6\\\\&=11\\times 12+7\\end{aligned}$$
<ol start="3">
<li>Aucun reste n’est nul : aucun ne divise 139, donc <b>139 est premier</b>.</li>
</ol>
<p><b>Contrôle :</b> $13\\times 13=169>139$, donc inutile d’aller plus loin ; et $7\\times 20=140$, voisin de 139 mais pas égal ✓.</p>`,
      mistakes: `<ul>
<li>❌ « 1 est premier » → 1 n’a qu’un seul diviseur, et il en faut exactement deux → ✅ les nombres premiers commencent à 2.</li>
<li>❌ « 51 est premier car il n’est pas divisible par 2, 5 ni 7 » → on a oublié de tester 3 → ✅ $51=3\\times 17$, donc composé.</li>
<li>❌ Tester tous les nombres jusqu’à $n-1$, ou s’arrêter trop tôt à 5 pour 127 → ✅ on teste les nombres premiers jusqu’à $\\sqrt{n}$ inclus : pour 127, jusqu’à 11 (car $\\sqrt{127}<12$).</li>
</ul>`,
      recap: `<ul>
<li>Un nombre premier $p\\ge 2$ n’a que deux diviseurs : 1 et $p$. Le nombre 1 n’est pas premier.</li>
<li>Si $n$ est composé, il a un diviseur $d$ avec $2\\le d\\le\\sqrt{n}$.</li>
<li>Pour $n\\le 100$, tester 2, 3, 5, 7 suffit. Il y a 25 nombres premiers $\\le 100$.</li>
<li>Il existe une infinité de nombres premiers.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : jerena raha isa voalohany ny $n$ amin’ny fizarana azy amin’ireo isa voalohany $\\le\\sqrt{n}$.</b></p>
<p>Isa voalohany ve ny 139 ?</p>
<ol>
<li>Jereo hatraiza no hizaràna : $11^{2}=121<139<144=12^{2}$, ka $\\sqrt{139}<12$. Raha composé ny 139, dia misy mpzara voalohany $\\le 11$ izy (teorema 1).</li>
<li>Izay isa voalohany 2, 3, 5, 7, 11 ihany no zaraina, satria mpzara hafa rehetra dia maromaro amin’ireo :</li>
</ol>
$$\\begin{aligned}139&=2\\times 69+1\\\\&=3\\times 46+1\\\\&=5\\times 27+4\\\\&=7\\times 19+6\\\\&=11\\times 12+7\\end{aligned}$$
<ol start="3">
<li>Tsy misy sisa 0 : tsy misy mizara ny 139, ka <b>isa voalohany ny 139</b>.</li>
</ol>
<p><b>Fanamarinana :</b> $13\\times 13=169>139$, ka tsy ilaina ny mandeha lavitra kokoa ; ary $7\\times 20=140$, akaiky ny 139 nefa tsy mitovy ✓.</p>`,
      mistakes: `<ul>
<li>❌ « Isa voalohany ny 1 » → mpzara iray ihany no ananany, kanefa roa no ilaina → ✅ manomboka amin’ny 2 ny isa voalohany.</li>
<li>❌ « Isa voalohany ny 51, satria tsy mizarana amin’ny 2, 5 na 7 » → hadino ny 3 → ✅ $51=3\\times 17$, ka composé.</li>
<li>❌ Mizara hatramin’ny $n-1$, na mijanona haingana loatra amin’ny 5 ho an’ny 127 → ✅ zaraina amin’ny isa voalohany hatramin’ny $\\sqrt{n}$ : ho an’ny 127, hatramin’ny 11 (satria $\\sqrt{127}<12$).</li>
</ul>`,
      recap: `<ul>
<li>Isa voalohany ny $p\\ge 2$ raha 1 sy $p$ ihany no mpzara azy. Tsy isa voalohany ny 1.</li>
<li>Raha composé ny $n$, dia misy mpzara $d$ izay $2\\le d\\le\\sqrt{n}$.</li>
<li>Ho an’ny $n\\le 100$, ampy ny mizara amin’ny 2, 3, 5, 7. Misy isa voalohany 25 $\\le 100$.</li>
<li>Tsy misy fetra ny isa voalohany.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: test primality with the primes $\\le\\sqrt{n}$.</b></p>
<p>Is 139 prime?</p>
<ol>
<li>Decide how far to test: $11^{2}=121<139<144=12^{2}$, so $\\sqrt{139}<12$. If 139 were composite it would have a prime divisor $\\le 11$ (theorem 1).</li>
<li>Test only the primes 2, 3, 5, 7, 11, since any other divisor would be a multiple of one of them:</li>
</ol>
$$\\begin{aligned}139&=2\\times 69+1\\\\&=3\\times 46+1\\\\&=5\\times 27+4\\\\&=7\\times 19+6\\\\&=11\\times 12+7\\end{aligned}$$
<ol start="3">
<li>No remainder is 0, so none of them divides 139: <b>139 is prime</b>.</li>
</ol>
<p><b>Check:</b> $13\\times 13=169>139$, so there is no need to go further; and $7\\times 20=140$ is close to 139 but not equal ✓.</p>`,
      mistakes: `<ul>
<li>❌ "1 is prime" → 1 has only one divisor and a prime needs exactly two → ✅ primes start at 2.</li>
<li>❌ "51 is prime because 2, 5 and 7 do not divide it" → 3 was forgotten → ✅ $51=3\\times 17$, so it is composite.</li>
<li>❌ Testing every number up to $n-1$, or stopping too early at 5 for 127 → ✅ test the primes up to and including $\\sqrt{n}$: for 127, up to 11 (since $\\sqrt{127}<12$).</li>
</ul>`,
      recap: `<ul>
<li>A prime $p\\ge 2$ has exactly two divisors: 1 and $p$. The number 1 is not prime.</li>
<li>If $n$ is composite, it has a divisor $d$ with $2\\le d\\le\\sqrt{n}$.</li>
<li>For $n\\le 100$, testing 2, 3, 5, 7 is enough. There are 25 primes $\\le 100$.</li>
<li>There are infinitely many primes.</li>
</ul>`,
    },
  },

  'pearson/pearson-tree-probability': {
    fr: {
      example: `<p><b>Méthode : arbre de probabilités sans remise</b> (multiplier le long des chemins, additionner les chemins).</p>
<p>Un sac contient 3 jetons rouges et 5 bleus. On en tire deux sans remise. Trouver $P(\\text{exactement un rouge})$.</p>
<ol>
<li>Premier tirage : $P(R)=\\tfrac{3}{8}$ et $P(B)=\\tfrac{5}{8}$. Sans remise, il reste 7 jetons pour le second tirage : les fractions changent.</li>
<li>Deux chemins donnent exactement un rouge. On multiplie le long de chaque chemin :</li>
</ol>
$$\\begin{aligned}P(RB)&=\\tfrac{3}{8}\\times\\tfrac{5}{7}=\\tfrac{15}{56}\\\\P(BR)&=\\tfrac{5}{8}\\times\\tfrac{3}{7}=\\tfrac{15}{56}\\end{aligned}$$
<ol start="3">
<li>Les chemins sont incompatibles, donc on additionne : $\\tfrac{15}{56}+\\tfrac{15}{56}=\\tfrac{30}{56}=\\tfrac{15}{28}$.</li>
</ol>
<p><b>Contrôle :</b> $P(RR)=\\tfrac{3}{8}\\times\\tfrac{2}{7}=\\tfrac{6}{56}$ et $P(BB)=\\tfrac{5}{8}\\times\\tfrac{4}{7}=\\tfrac{20}{56}$ ; la somme des quatre chemins est $\\tfrac{6+15+15+20}{56}=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Sans remise, écrire $P(RB)=\\tfrac{3}{8}\\times\\tfrac{5}{8}$ → après un tirage il ne reste que 7 jetons → ✅ $\\tfrac{3}{8}\\times\\tfrac{5}{7}$.</li>
<li>❌ Additionner le long d’un chemin : $\\tfrac{3}{8}+\\tfrac{5}{7}$ → « puis » se traduit par un produit → ✅ on multiplie le long du chemin, on additionne entre chemins.</li>
<li>❌ Pour « exactement un rouge », ne compter que le chemin $RB$ → l’ordre $BR$ donne aussi un seul rouge → ✅ $P=P(RB)+P(BR)=\\tfrac{15}{28}$.</li>
</ul>`,
      recap: `<ul>
<li>Les branches qui partent d’un même point ont pour somme 1.</li>
<li>On multiplie le long d’un chemin : $P(A\\text{ puis }B)=P(A)\\times P(B\\mid A)$.</li>
<li>On additionne les chemins qui réalisent l’événement.</li>
<li>Sans remise, les fractions du second tirage changent (un jeton de moins).</li>
<li>« Au moins un » $=1-P(\\text{aucun})$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: tree diagram without replacement</b> (multiply along paths, add paths).</p>
<p>A bag holds 3 red and 5 blue counters. Two are taken without replacement. Find $P(\\text{exactly one red})$.</p>
<ol>
<li>First pick: $P(R)=\\tfrac{3}{8}$ and $P(B)=\\tfrac{5}{8}$. Without replacement 7 counters remain, so the second-pick fractions change.</li>
<li>Two paths give exactly one red. Multiply along each path:</li>
</ol>
$$\\begin{aligned}P(RB)&=\\tfrac{3}{8}\\times\\tfrac{5}{7}=\\tfrac{15}{56}\\\\P(BR)&=\\tfrac{5}{8}\\times\\tfrac{3}{7}=\\tfrac{15}{56}\\end{aligned}$$
<ol start="3">
<li>The paths cannot happen together, so add: $\\tfrac{15}{56}+\\tfrac{15}{56}=\\tfrac{30}{56}=\\tfrac{15}{28}$.</li>
</ol>
<p><b>Check:</b> $P(RR)=\\tfrac{3}{8}\\times\\tfrac{2}{7}=\\tfrac{6}{56}$ and $P(BB)=\\tfrac{5}{8}\\times\\tfrac{4}{7}=\\tfrac{20}{56}$; the four paths sum to $\\tfrac{6+15+15+20}{56}=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Without replacement, writing $P(RB)=\\tfrac{3}{8}\\times\\tfrac{5}{8}$ → only 7 counters are left after the first pick → ✅ $\\tfrac{3}{8}\\times\\tfrac{5}{7}$.</li>
<li>❌ Adding along a path: $\\tfrac{3}{8}+\\tfrac{5}{7}$ → "and then" means multiply → ✅ multiply along a path, add between paths.</li>
<li>❌ For "exactly one red", counting only the path $RB$ → the order $BR$ also has one red → ✅ $P=P(RB)+P(BR)=\\tfrac{15}{28}$.</li>
</ul>`,
      recap: `<ul>
<li>Branches leaving the same point add up to 1.</li>
<li>Multiply along a path: $P(A\\text{ then }B)=P(A)\\times P(B\\mid A)$.</li>
<li>Add the paths that make the event happen.</li>
<li>Without replacement the second-pick fractions change (one counter fewer).</li>
<li>"At least one" $=1-P(\\text{none})$.</li>
</ul>`,
    },
  },

  'francais/arithmetique-congruences-bezout': {
    fr: {
      example: `<p><b>Méthode : résoudre une congruence $ax\\equiv b$ avec l’inverse de $a$ (Euclide, puis Bézout).</b></p>
<p>Résoudre $5x\\equiv 4\\pmod{17}$.</p>
<ol>
<li>$\\operatorname{pgcd}(5,17)=1$ (17 est premier) : 5 est inversible modulo 17, donc on peut « diviser par 5 ».</li>
<li>Algorithme d’Euclide, puis on remonte pour obtenir la relation de Bézout :</li>
</ol>
$$\\begin{aligned}17&=3\\times 5+2\\\\5&=2\\times 2+1\\\\1&=5-2\\times 2\\\\&=5-2(17-3\\times 5)\\\\&=7\\times 5-2\\times 17\\end{aligned}$$
<ol start="3">
<li>Modulo 17, $7\\times 5\\equiv 1$ : l’inverse de 5 est 7.</li>
<li>On multiplie par 7 : $x\\equiv 7\\times 4=28\\equiv 11\\pmod{17}$.</li>
</ol>
<p><b>Contrôle :</b> $5\\times 11=55=3\\times 17+4$, donc $55\\equiv 4\\pmod{17}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ De $5x\\equiv 4\\pmod{17}$, écrire $x\\equiv\\tfrac{4}{5}$ → la division n’existe pas modulo $m$ → ✅ multiplier par l’inverse de 5, qui est 7 : $x\\equiv 28\\equiv 11$.</li>
<li>❌ Calculer l’inverse sans vérifier que $\\operatorname{pgcd}(a,m)=1$ → par exemple 6 n’a pas d’inverse modulo 15 ($\\operatorname{pgcd}=3$) → ✅ vérifier le pgcd d’abord.</li>
<li>❌ Calculer $7^{100}\\equiv 7\\times 100\\pmod{100}$ → un exposant n’est pas un facteur → ✅ chercher une puissance congrue à 1 : $7^{4}\\equiv 1$, donc $7^{100}=(7^{4})^{25}\\equiv 1$.</li>
</ul>`,
      recap: `<ul>
<li>$a\\equiv b\\pmod m$ signifie que $m$ divise $a-b$ ; les congruences se somment et se multiplient.</li>
<li>Bézout : il existe $u,v$ avec $au+bv=\\operatorname{pgcd}(a,b)$ ; pgcd $=1$ si et seulement si on peut obtenir 1.</li>
<li>Si $au+mv=1$, alors $u$ est l’inverse de $a$ modulo $m$.</li>
<li>Méthode : Euclide, remonter pour Bézout, multiplier la congruence par l’inverse, vérifier.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: solve a congruence $ax\\equiv b$ using the inverse of $a$ (Euclid, then Bézout).</b></p>
<p>Solve $5x\\equiv 4\\pmod{17}$.</p>
<ol>
<li>$\\gcd(5,17)=1$ (17 is prime), so 5 is invertible modulo 17: we can "divide by 5".</li>
<li>Euclid's algorithm, then work back up to get the Bézout relation:</li>
</ol>
$$\\begin{aligned}17&=3\\times 5+2\\\\5&=2\\times 2+1\\\\1&=5-2\\times 2\\\\&=5-2(17-3\\times 5)\\\\&=7\\times 5-2\\times 17\\end{aligned}$$
<ol start="3">
<li>Modulo 17, $7\\times 5\\equiv 1$: the inverse of 5 is 7.</li>
<li>Multiply by 7: $x\\equiv 7\\times 4=28\\equiv 11\\pmod{17}$.</li>
</ol>
<p><b>Check:</b> $5\\times 11=55=3\\times 17+4$, so $55\\equiv 4\\pmod{17}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ From $5x\\equiv 4\\pmod{17}$, writing $x\\equiv\\tfrac{4}{5}$ → there is no division modulo $m$ → ✅ multiply by the inverse of 5, which is 7: $x\\equiv 28\\equiv 11$.</li>
<li>❌ Looking for an inverse without checking $\\gcd(a,m)=1$ → e.g. 6 has no inverse modulo 15 ($\\gcd=3$) → ✅ check the gcd first.</li>
<li>❌ Replacing $7^{100}$ by $7\\times 100$ when reducing → an exponent is not a factor → ✅ reduce the base modulo $m$ and look for a power congruent to 1 (here $7^{4}\\equiv 1\\pmod{100}$).</li>
</ul>`,
      recap: `<ul>
<li>$a\\equiv b\\pmod m$ means $m$ divides $a-b$; congruences can be added and multiplied.</li>
<li>Bézout: there are $u,v$ with $au+bv=\\gcd(a,b)$; the gcd is 1 exactly when 1 can be obtained.</li>
<li>If $au+mv=1$, then $u$ is the inverse of $a$ modulo $m$.</li>
<li>Method: Euclid, work back for Bézout, multiply the congruence by the inverse, check.</li>
</ul>`,
    },
  },

  'sat/sat-probability': {
    fr: {
      example: `<p><b>Méthode : probabilité conditionnelle en restreignant l’ensemble des issues.</b></p>
<p>On lance deux dés équilibrés. Sachant qu’au moins un dé montre un 4, quelle est la probabilité que la somme soit 7 ?</p>
<ol>
<li>« Sachant que » réduit l’univers : on ne garde que les issues où un dé au moins montre 4. On utilise le complémentaire : issues sans aucun 4 : $5\\times 5=25$, donc avec au moins un 4 : $36-25=11$.</li>
<li>Parmi ces 11 issues, on cherche celles de somme 7 : $(3,4)$ et $(4,3)$, soit 2 issues (les autres issues de somme 7 n’ont pas de 4).</li>
<li>Issues équiprobables, donc on divise par les issues de l’univers réduit, pas par 36 :</li>
</ol>
$$P=\\dfrac{2}{11}$$
<p><b>Contrôle :</b> on retrouve $\\dfrac{P(A\\text{ et }B)}{P(B)}=\\dfrac{2/36}{11/36}=\\dfrac{2}{11}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Diviser par 36 alors que l’énoncé dit « sachant que » → l’univers est réduit → ✅ diviser par le nombre d’issues de la condition (ici 11).</li>
<li>❌ Compter $6+6=12$ issues avec au moins un 4 → l’issue $(4,4)$ est comptée deux fois → ✅ il y en a 11 ($36-25$).</li>
<li>❌ Croire que $P(A\\mid B)=P(B\\mid A)$ → par exemple $P(\\text{4 présent}\\mid\\text{somme 7})=\\tfrac{2}{6}$, pas $\\tfrac{2}{11}$ → ✅ identifier la condition : c’est ce qui vient après « sachant que ».</li>
</ul>`,
      recap: `<ul>
<li>Deux dés : 36 issues équiprobables ; $P=\\dfrac{\\text{favorables}}{36}$.</li>
<li>« Au moins un » : utiliser $1-P(\\text{aucun})$.</li>
<li>« Sachant que » : se restreindre à la condition, puis $\\dfrac{\\text{issues communes}}{\\text{issues de la condition}}$.</li>
<li>Événements indépendants : $P(A\\text{ et }B)=P(A)P(B)$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: conditional probability by restricting the sample space.</b></p>
<p>Two fair dice are rolled. Given that at least one die shows a 4, what is the probability that the sum is 7?</p>
<ol>
<li>"Given that" shrinks the sample space: keep only outcomes with at least one 4. Use the complement: outcomes with no 4 number $5\\times 5=25$, so outcomes with at least one 4 number $36-25=11$.</li>
<li>Among those 11, find the ones with sum 7: $(3,4)$ and $(4,3)$, so 2 outcomes (the other outcomes with sum 7 contain no 4).</li>
<li>Outcomes are equally likely, so divide by the size of the reduced space, not by 36:</li>
</ol>
$$P=\\dfrac{2}{11}$$
<p><b>Check:</b> this matches $\\dfrac{P(A\\text{ and }B)}{P(B)}=\\dfrac{2/36}{11/36}=\\dfrac{2}{11}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Dividing by 36 when the question says "given that" → the sample space is reduced → ✅ divide by the number of outcomes in the condition (here 11).</li>
<li>❌ Counting $6+6=12$ outcomes with at least one 4 → $(4,4)$ is counted twice → ✅ there are 11 ($36-25$).</li>
<li>❌ Assuming $P(A\\mid B)=P(B\\mid A)$ → e.g. $P(\\text{a 4 appears}\\mid\\text{sum is 7})=\\tfrac{2}{6}$, not $\\tfrac{2}{11}$ → ✅ find the condition: it is what comes after "given that".</li>
</ul>`,
      recap: `<ul>
<li>Two dice: 36 equally likely outcomes; $P=\\dfrac{\\text{favourable}}{36}$.</li>
<li>"At least one": use $1-P(\\text{none})$.</li>
<li>"Given that": restrict to the condition, then $\\dfrac{\\text{outcomes in both}}{\\text{outcomes in the condition}}$.</li>
<li>Independent events: $P(A\\text{ and }B)=P(A)P(B)$.</li>
</ul>`,
    },
  },

  'malagasy/operasiona-fraction': {
    fr: {
      example: `<p><b>Méthode : additionner, puis diviser par une fraction (multiplier par l’inverse).</b></p>
<p>Calculer $\\left(\\dfrac{2}{3}+\\dfrac{3}{4}\\right)\\div\\dfrac{5}{6}$.</p>
<ol>
<li>On commence par la parenthèse. Dénominateur commun le plus petit : 12, car $3$ et $4$ divisent 12.</li>
</ol>
$$\\begin{aligned}\\dfrac{2}{3}+\\dfrac{3}{4}&=\\dfrac{8}{12}+\\dfrac{9}{12}\\\\&=\\dfrac{17}{12}\\end{aligned}$$
<ol start="2">
<li>Diviser par $\\dfrac{5}{6}$, c’est multiplier par son inverse $\\dfrac{6}{5}$ (théorème 2).</li>
<li>On simplifie avant de multiplier, pour garder de petits nombres : $\\dfrac{6}{12}=\\dfrac{1}{2}$.</li>
</ol>
$$\\dfrac{17}{12}\\times\\dfrac{6}{5}=\\dfrac{17}{2\\times 5}=\\dfrac{17}{10}$$
<p><b>Contrôle :</b> $\\dfrac{17}{12}\\approx 1{,}42$ et $\\dfrac{5}{6}\\approx 0{,}83$, donc le quotient est un peu supérieur à 1 ; $\\dfrac{17}{10}\\times\\dfrac{5}{6}=\\dfrac{17}{12}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\dfrac{2}{3}+\\dfrac{3}{4}=\\dfrac{5}{7}$ → on n’additionne pas les dénominateurs → ✅ $\\dfrac{8}{12}+\\dfrac{9}{12}=\\dfrac{17}{12}$.</li>
<li>❌ $\\dfrac{3}{4}\\div\\dfrac{1}{8}=\\dfrac{3}{4}\\times\\dfrac{1}{8}=\\dfrac{3}{32}$ → on a oublié de retourner la seconde fraction → ✅ $\\dfrac{3}{4}\\times 8=6$.</li>
<li>❌ Laisser $\\dfrac{6}{12}$ ou $\\dfrac{18}{12}$ comme réponse finale → ✅ diviser par le PGCD : $\\dfrac{6}{12}=\\dfrac{1}{2}$ et $\\dfrac{18}{12}=\\dfrac{3}{2}$.</li>
</ul>`,
      recap: `<ul>
<li>Produit : $\\dfrac{a}{b}\\times\\dfrac{c}{d}=\\dfrac{a\\times c}{b\\times d}$.</li>
<li>Quotient : $\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{a}{b}\\times\\dfrac{d}{c}$.</li>
<li>Somme : réduire au même dénominateur, puis additionner les numérateurs seulement.</li>
<li>Toujours simplifier le résultat avec le PGCD.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : ampio aloha, avy eo zarao amin’ny fraction iray (ampitomboy amin’ny mifanohitra aminy).</b></p>
<p>Kajio $\\left(\\dfrac{2}{3}+\\dfrac{3}{4}\\right)\\div\\dfrac{5}{6}$.</p>
<ol>
<li>Atombohy amin’ny kitapo. Isa ambany iraisana kely indrindra : 12, satria mizara ny 12 ny $3$ sy ny $4$.</li>
</ol>
$$\\begin{aligned}\\dfrac{2}{3}+\\dfrac{3}{4}&=\\dfrac{8}{12}+\\dfrac{9}{12}\\\\&=\\dfrac{17}{12}\\end{aligned}$$
<ol start="2">
<li>Ny fizarana amin’ny $\\dfrac{5}{6}$ dia fampitomboana amin’ny mifanohitra aminy $\\dfrac{6}{5}$ (teorema 2).</li>
<li>Atao tsotra aloha vao mampitombo, mba ho kely ny isa : $\\dfrac{6}{12}=\\dfrac{1}{2}$.</li>
</ol>
$$\\dfrac{17}{12}\\times\\dfrac{6}{5}=\\dfrac{17}{2\\times 5}=\\dfrac{17}{10}$$
<p><b>Fanamarinana :</b> $\\dfrac{17}{12}\\approx 1{,}42$ ary $\\dfrac{5}{6}\\approx 0{,}83$, ka ambony kely noho ny 1 ny valiny ; $\\dfrac{17}{10}\\times\\dfrac{5}{6}=\\dfrac{17}{12}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\dfrac{2}{3}+\\dfrac{3}{4}=\\dfrac{5}{7}$ → tsy ampiana ny isa ambany → ✅ $\\dfrac{8}{12}+\\dfrac{9}{12}=\\dfrac{17}{12}$.</li>
<li>❌ $\\dfrac{3}{4}\\div\\dfrac{1}{8}=\\dfrac{3}{4}\\times\\dfrac{1}{8}=\\dfrac{3}{32}$ → hadino ny mamadika ny faharoa → ✅ $\\dfrac{3}{4}\\times 8=6$.</li>
<li>❌ Ambara ho valiny farany ny $\\dfrac{6}{12}$ na $\\dfrac{18}{12}$ → ✅ zarao amin’ny mpzara iraisana lehibe indrindra : $\\dfrac{6}{12}=\\dfrac{1}{2}$ ary $\\dfrac{18}{12}=\\dfrac{3}{2}$.</li>
</ul>`,
      recap: `<ul>
<li>Fampitomboana : $\\dfrac{a}{b}\\times\\dfrac{c}{d}=\\dfrac{a\\times c}{b\\times d}$.</li>
<li>Fizarana : $\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{a}{b}\\times\\dfrac{d}{c}$.</li>
<li>Fitambarana : ataovy mitovy ny isa ambany, avy eo ny isa ambony ihany no ampiana.</li>
<li>Ataovy tsotra foana ny valiny amin’ny mpzara iraisana lehibe indrindra.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: add, then divide by a fraction (multiply by its reciprocal).</b></p>
<p>Calculate $\\left(\\dfrac{2}{3}+\\dfrac{3}{4}\\right)\\div\\dfrac{5}{6}$.</p>
<ol>
<li>Start with the bracket. Lowest common denominator: 12, because both $3$ and $4$ divide 12.</li>
</ol>
$$\\begin{aligned}\\dfrac{2}{3}+\\dfrac{3}{4}&=\\dfrac{8}{12}+\\dfrac{9}{12}\\\\&=\\dfrac{17}{12}\\end{aligned}$$
<ol start="2">
<li>Dividing by $\\dfrac{5}{6}$ means multiplying by its reciprocal $\\dfrac{6}{5}$ (theorem 2).</li>
<li>Simplify before multiplying to keep the numbers small: $\\dfrac{6}{12}=\\dfrac{1}{2}$.</li>
</ol>
$$\\dfrac{17}{12}\\times\\dfrac{6}{5}=\\dfrac{17}{2\\times 5}=\\dfrac{17}{10}$$
<p><b>Check:</b> $\\dfrac{17}{12}\\approx 1.42$ and $\\dfrac{5}{6}\\approx 0.83$, so the quotient is a little above 1; and $\\dfrac{17}{10}\\times\\dfrac{5}{6}=\\dfrac{17}{12}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\dfrac{2}{3}+\\dfrac{3}{4}=\\dfrac{5}{7}$ → denominators are not added → ✅ $\\dfrac{8}{12}+\\dfrac{9}{12}=\\dfrac{17}{12}$.</li>
<li>❌ $\\dfrac{3}{4}\\div\\dfrac{1}{8}=\\dfrac{3}{4}\\times\\dfrac{1}{8}=\\dfrac{3}{32}$ → the second fraction was not flipped → ✅ $\\dfrac{3}{4}\\times 8=6$.</li>
<li>❌ Leaving $\\dfrac{6}{12}$ or $\\dfrac{18}{12}$ as the final answer → ✅ divide by the HCF: $\\dfrac{6}{12}=\\dfrac{1}{2}$ and $\\dfrac{18}{12}=\\dfrac{3}{2}$.</li>
</ul>`,
      recap: `<ul>
<li>Product: $\\dfrac{a}{b}\\times\\dfrac{c}{d}=\\dfrac{a\\times c}{b\\times d}$.</li>
<li>Quotient: $\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{a}{b}\\times\\dfrac{d}{c}$.</li>
<li>Sum: use a common denominator, then add the numerators only.</li>
<li>Always simplify the result using the HCF.</li>
</ul>`,
    },
  },

  'ib/ib-trig-graphs': {
    fr: {
      example: `<p><b>Méthode : résoudre $k\\sin x=c$ avec la symétrie du sinus.</b></p>
<p>Résoudre $5\\sin x=2$ pour $0^\\circ\\le x\\le 360^\\circ$.</p>
<ol>
<li>On isole le sinus : $\\sin x=\\dfrac{2}{5}=0{,}4$. Comme $0<0{,}4<1$, il y a deux solutions dans un tour.</li>
<li>La calculatrice (en degrés) donne l’angle aigu : $x=\\arcsin 0{,}4\\approx 23{,}6^\\circ$.</li>
<li>Comme $\\sin(180^\\circ-x)=\\sin x$, une seconde solution est $180^\\circ-23{,}6^\\circ=156{,}4^\\circ$.</li>
<li>On ajoute $360^\\circ$ aux solutions seulement si elles restent dans l’intervalle : ici $383{,}6^\\circ>360^\\circ$, donc non.</li>
</ol>
<p>Solutions : $x\\approx 23{,}6^\\circ$ et $x\\approx 156{,}4^\\circ$.</p>
<p><b>Contrôle :</b> $\\sin 156{,}4^\\circ\\approx 0{,}400$ ✓, et $5\\times 0{,}4=2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Donner seulement $x=23{,}6^\\circ$ pour $\\sin x=0{,}4$ → la calculatrice ne donne que la première solution → ✅ ajouter $180^\\circ-23{,}6^\\circ=156{,}4^\\circ$.</li>
<li>❌ Pour $h(t)=6+2{,}5\\sin(30t)^\\circ$, donner l’amplitude $8{,}5$ ou la période 30 → l’amplitude est $\\lvert a\\rvert=2{,}5$ et la période vaut $\\tfrac{360}{30}=12$ → ✅ amplitude $2{,}5$, période 12.</li>
<li>❌ Calculer avec la calculatrice en radians alors que $x$ est en degrés (ou l’inverse) → $\\sin 30$ vaut $0{,}5$ en degrés mais $-0{,}99$ en radians → ✅ vérifier le mode avant de calculer.</li>
</ul>`,
      recap: `<ul>
<li>$g(x)=a\\sin(b(x-c))+d$ : amplitude $\\lvert a\\rvert$, axe médian $y=d$, période $\\dfrac{360^\\circ}{b}$ ($\\dfrac{2\\pi}{b}$ en radians).</li>
<li>Maximum $d+\\lvert a\\rvert$, minimum $d-\\lvert a\\rvert$.</li>
<li>$\\sin x=s$ : $x=\\arcsin s$ et $x=180^\\circ-\\arcsin s$, puis on ajoute des périodes.</li>
<li>$\\sin^{2}\\theta+\\cos^{2}\\theta=1$ et $\\sin 2\\theta=2\\sin\\theta\\cos\\theta$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: solve $k\\sin x=c$ using the symmetry of sine.</b></p>
<p>Solve $5\\sin x=2$ for $0^\\circ\\le x\\le 360^\\circ$.</p>
<ol>
<li>Isolate the sine: $\\sin x=\\dfrac{2}{5}=0.4$. Since $0<0.4<1$, there are two solutions in one turn.</li>
<li>The calculator (in degrees) gives the acute angle: $x=\\arcsin 0.4\\approx 23.6^\\circ$.</li>
<li>Because $\\sin(180^\\circ-x)=\\sin x$, a second solution is $180^\\circ-23.6^\\circ=156.4^\\circ$.</li>
<li>Add $360^\\circ$ to a solution only if it stays in the interval: here $383.6^\\circ>360^\\circ$, so no.</li>
</ol>
<p>Solutions: $x\\approx 23.6^\\circ$ and $x\\approx 156.4^\\circ$.</p>
<p><b>Check:</b> $\\sin 156.4^\\circ\\approx 0.400$ ✓, and $5\\times 0.4=2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Giving only $x=23.6^\\circ$ for $\\sin x=0.4$ → the calculator returns just the first solution → ✅ also use $180^\\circ-23.6^\\circ=156.4^\\circ$.</li>
<li>❌ For $h(t)=6+2.5\\sin(30t)^\\circ$, stating amplitude $8.5$ or period 30 → amplitude is $\\lvert a\\rvert=2.5$ and the period is $\\tfrac{360}{30}=12$ → ✅ amplitude $2.5$, period 12.</li>
<li>❌ Using the calculator in radian mode when $x$ is in degrees (or the reverse) → $\\sin 30$ is $0.5$ in degrees but $-0.99$ in radians → ✅ check the mode before calculating.</li>
</ul>`,
      recap: `<ul>
<li>$g(x)=a\\sin(b(x-c))+d$: amplitude $\\lvert a\\rvert$, midline $y=d$, period $\\dfrac{360^\\circ}{b}$ ($\\dfrac{2\\pi}{b}$ in radians).</li>
<li>Maximum $d+\\lvert a\\rvert$, minimum $d-\\lvert a\\rvert$.</li>
<li>$\\sin x=s$: $x=\\arcsin s$ and $x=180^\\circ-\\arcsin s$, then add periods.</li>
<li>$\\sin^{2}\\theta+\\cos^{2}\\theta=1$ and $\\sin 2\\theta=2\\sin\\theta\\cos\\theta$.</li>
</ul>`,
    },
  },

  'francais/produit-scalaire': {
    fr: {
      example: `<p><b>Méthode : calculer un angle avec le produit scalaire.</b></p>
<p>Angle entre $\\vec u(2\\,;3)$ et $\\vec v(-1\\,;4)$.</p>
<ol>
<li>On calcule le produit scalaire avec les coordonnées (repère orthonormé) : $\\vec u\\cdot\\vec v=2\\times(-1)+3\\times 4=10$.</li>
<li>On calcule les normes, car la définition $\\vec u\\cdot\\vec v=\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta$ les utilise :</li>
</ol>
$$\\begin{aligned}\\|\\vec u\\|&=\\sqrt{4+9}=\\sqrt{13}\\\\\\|\\vec v\\|&=\\sqrt{1+16}=\\sqrt{17}\\end{aligned}$$
<ol start="3">
<li>On isole le cosinus : $\\cos\\theta=\\dfrac{10}{\\sqrt{13}\\sqrt{17}}=\\dfrac{10}{\\sqrt{221}}\\approx 0{,}673$.</li>
<li>On en déduit $\\theta=\\arccos(0{,}673)\\approx 47{,}7^\\circ$.</li>
</ol>
<p><b>Contrôle :</b> le produit scalaire est positif, donc l’angle est aigu ✓ ; $\\sqrt{13}\\sqrt{17}\\cos 47{,}7^\\circ\\approx 10$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Calculer $\\vec u\\cdot\\vec v=(2-1\\,;3+4)$ → le produit scalaire est un nombre, pas un vecteur → ✅ $2\\times(-1)+3\\times 4=10$.</li>
<li>❌ Oublier les racines : $\\cos\\theta=\\dfrac{10}{13\\times 17}$ → les normes sont $\\sqrt{13}$ et $\\sqrt{17}$ → ✅ $\\cos\\theta=\\dfrac{10}{\\sqrt{13}\\sqrt{17}}$.</li>
<li>❌ Conclure que $\\vec u(4\\,;-2)$ et $\\vec v(1\\,;2)$ ne sont pas orthogonaux parce que leurs coordonnées « ne se ressemblent pas » → ✅ calculer : $4\\times 1+(-2)\\times 2=0$, donc orthogonaux.</li>
</ul>`,
      recap: `<ul>
<li>$\\vec u\\cdot\\vec v=\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta=xx'+yy'$ (repère orthonormé).</li>
<li>$\\vec u\\cdot\\vec v=0$ si et seulement si les vecteurs sont orthogonaux.</li>
<li>$\\vec u\\cdot\\vec u=\\|\\vec u\\|^{2}$ ; le produit est symétrique et distributif.</li>
<li>Angle : $\\cos\\theta=\\dfrac{\\vec u\\cdot\\vec v}{\\|\\vec u\\|\\|\\vec v\\|}$ ; positif si aigu, négatif si obtus.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: find an angle using the dot product.</b></p>
<p>Angle between $\\vec u(2\\,;3)$ and $\\vec v(-1\\,;4)$.</p>
<ol>
<li>Compute the dot product from the coordinates (orthonormal frame): $\\vec u\\cdot\\vec v=2\\times(-1)+3\\times 4=10$.</li>
<li>Compute the lengths, because the definition $\\vec u\\cdot\\vec v=\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta$ uses them:</li>
</ol>
$$\\begin{aligned}\\|\\vec u\\|&=\\sqrt{4+9}=\\sqrt{13}\\\\\\|\\vec v\\|&=\\sqrt{1+16}=\\sqrt{17}\\end{aligned}$$
<ol start="3">
<li>Isolate the cosine: $\\cos\\theta=\\dfrac{10}{\\sqrt{13}\\sqrt{17}}=\\dfrac{10}{\\sqrt{221}}\\approx 0.673$.</li>
<li>Hence $\\theta=\\arccos(0.673)\\approx 47.7^\\circ$.</li>
</ol>
<p><b>Check:</b> the dot product is positive, so the angle is acute ✓; $\\sqrt{13}\\sqrt{17}\\cos 47.7^\\circ\\approx 10$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Computing $\\vec u\\cdot\\vec v=(2-1\\,;3+4)$ → the dot product is a number, not a vector → ✅ $2\\times(-1)+3\\times 4=10$.</li>
<li>❌ Forgetting the roots: $\\cos\\theta=\\dfrac{10}{13\\times 17}$ → the lengths are $\\sqrt{13}$ and $\\sqrt{17}$ → ✅ $\\cos\\theta=\\dfrac{10}{\\sqrt{13}\\sqrt{17}}$.</li>
<li>❌ Deciding $\\vec u(4\\,;-2)$ and $\\vec v(1\\,;2)$ are not perpendicular because the coordinates "look different" → ✅ compute: $4\\times 1+(-2)\\times 2=0$, so they are perpendicular.</li>
</ul>`,
      recap: `<ul>
<li>$\\vec u\\cdot\\vec v=\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta=xx'+yy'$ (orthonormal frame).</li>
<li>$\\vec u\\cdot\\vec v=0$ exactly when the vectors are perpendicular.</li>
<li>$\\vec u\\cdot\\vec u=\\|\\vec u\\|^{2}$; the product is symmetric and distributive.</li>
<li>Angle: $\\cos\\theta=\\dfrac{\\vec u\\cdot\\vec v}{\\|\\vec u\\|\\|\\vec v\\|}$; positive if acute, negative if obtuse.</li>
</ul>`,
    },
  },

  'francais/cercle-trigonometrique': {
    fr: {
      example: `<p><b>Méthode : se ramener à un angle connu par symétrie.</b></p>
<p>Calculer $\\cos\\dfrac{4\\pi}{3}$ et $\\sin\\dfrac{4\\pi}{3}$.</p>
<ol>
<li>On cherche une écriture $\\pi+\\theta$ avec $\\theta$ connu : $\\dfrac{4\\pi}{3}=\\pi+\\dfrac{\\pi}{3}$, et $\\dfrac{\\pi}{3}$ figure dans le tableau des valeurs.</li>
<li>Le point d’angle $\\pi+\\theta$ est le symétrique de celui d’angle $\\theta$ par rapport à $O$ : les deux coordonnées changent de signe.</li>
</ol>
$$\\begin{aligned}\\cos\\dfrac{4\\pi}{3}&=-\\cos\\dfrac{\\pi}{3}=-\\dfrac{1}{2}\\\\\\sin\\dfrac{4\\pi}{3}&=-\\sin\\dfrac{\\pi}{3}=-\\dfrac{\\sqrt3}{2}\\end{aligned}$$
<p><b>Contrôle :</b> $\\dfrac{4\\pi}{3}$ est entre $\\pi$ et $\\dfrac{3\\pi}{2}$ (troisième quadrant), où cosinus et sinus sont négatifs ✓. Et $\\left(-\\dfrac{1}{2}\\right)^{2}+\\left(-\\dfrac{\\sqrt3}{2}\\right)^{2}=\\dfrac{1}{4}+\\dfrac{3}{4}=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Convertir $150^\\circ$ en $\\dfrac{150\\pi}{360}$ → la formule utilise $180^\\circ=\\pi$ → ✅ $\\dfrac{150\\pi}{180}=\\dfrac{5\\pi}{6}$.</li>
<li>❌ $\\cos(\\pi-x)=\\cos x$ → le point d’angle $\\pi-x$ a une abscisse opposée → ✅ $\\cos(\\pi-x)=-\\cos x$ et $\\sin(\\pi-x)=\\sin x$.</li>
<li>❌ De $\\cos x=\\dfrac12$, garder seulement $x=\\dfrac{\\pi}{3}$ dans $[0\\,;2\\pi]$ → le cosinus vaut aussi $\\dfrac12$ en $-\\dfrac{\\pi}{3}$, soit $\\dfrac{5\\pi}{3}$ → ✅ deux solutions : $\\dfrac{\\pi}{3}$ et $\\dfrac{5\\pi}{3}$.</li>
</ul>`,
      recap: `<ul>
<li>$180^\\circ=\\pi$ rad ; $x$ degrés valent $\\dfrac{x\\pi}{180}$ rad.</li>
<li>$\\cos\\theta$ est l’abscisse et $\\sin\\theta$ l’ordonnée du point du cercle ; $\\cos^2\\theta+\\sin^2\\theta=1$.</li>
<li>Symétries : $-\\theta$ (même $\\cos$, $\\sin$ opposé), $\\pi-\\theta$ (même $\\sin$, $\\cos$ opposé), $\\pi+\\theta$ (les deux opposés).</li>
<li>Méthode : se ramener à $0,\\tfrac{\\pi}{6},\\tfrac{\\pi}{4},\\tfrac{\\pi}{3},\\tfrac{\\pi}{2}$ par symétrie.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: reduce to a known angle using symmetry.</b></p>
<p>Find $\\cos\\dfrac{4\\pi}{3}$ and $\\sin\\dfrac{4\\pi}{3}$.</p>
<ol>
<li>Look for a form $\\pi+\\theta$ with $\\theta$ known: $\\dfrac{4\\pi}{3}=\\pi+\\dfrac{\\pi}{3}$, and $\\dfrac{\\pi}{3}$ is in the table of values.</li>
<li>The point at angle $\\pi+\\theta$ is the reflection through $O$ of the point at angle $\\theta$: both coordinates change sign.</li>
</ol>
$$\\begin{aligned}\\cos\\dfrac{4\\pi}{3}&=-\\cos\\dfrac{\\pi}{3}=-\\dfrac{1}{2}\\\\\\sin\\dfrac{4\\pi}{3}&=-\\sin\\dfrac{\\pi}{3}=-\\dfrac{\\sqrt3}{2}\\end{aligned}$$
<p><b>Check:</b> $\\dfrac{4\\pi}{3}$ lies between $\\pi$ and $\\dfrac{3\\pi}{2}$ (third quadrant), where cosine and sine are negative ✓. And $\\left(-\\dfrac{1}{2}\\right)^{2}+\\left(-\\dfrac{\\sqrt3}{2}\\right)^{2}=\\dfrac{1}{4}+\\dfrac{3}{4}=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Converting $150^\\circ$ as $\\dfrac{150\\pi}{360}$ → the conversion uses $180^\\circ=\\pi$ → ✅ $\\dfrac{150\\pi}{180}=\\dfrac{5\\pi}{6}$.</li>
<li>❌ $\\cos(\\pi-x)=\\cos x$ → the point at angle $\\pi-x$ has the opposite x-coordinate → ✅ $\\cos(\\pi-x)=-\\cos x$ and $\\sin(\\pi-x)=\\sin x$.</li>
<li>❌ From $\\cos x=\\dfrac12$, keeping only $x=\\dfrac{\\pi}{3}$ in $[0\\,;2\\pi]$ → cosine is also $\\dfrac12$ at $-\\dfrac{\\pi}{3}$, i.e. $\\dfrac{5\\pi}{3}$ → ✅ two solutions: $\\dfrac{\\pi}{3}$ and $\\dfrac{5\\pi}{3}$.</li>
</ul>`,
      recap: `<ul>
<li>$180^\\circ=\\pi$ rad; $x$ degrees equal $\\dfrac{x\\pi}{180}$ rad.</li>
<li>$\\cos\\theta$ is the x-coordinate and $\\sin\\theta$ the y-coordinate of the point on the circle; $\\cos^2\\theta+\\sin^2\\theta=1$.</li>
<li>Symmetries: $-\\theta$ (same $\\cos$, opposite $\\sin$), $\\pi-\\theta$ (same $\\sin$, opposite $\\cos$), $\\pi+\\theta$ (both opposite).</li>
<li>Method: reduce to $0,\\tfrac{\\pi}{6},\\tfrac{\\pi}{4},\\tfrac{\\pi}{3},\\tfrac{\\pi}{2}$ by symmetry.</li>
</ul>`,
    },
  },

  'francais/fonctions-reference': {
    fr: {
      example: `<p><b>Méthode : résoudre $|ax+b|\\le r$ en le lisant comme une distance.</b></p>
<p>Résoudre dans $\\mathbb{R}$ : $|3x-1|\\le 8$.</p>
<ol>
<li>$|X|\\le r$ signifie que $X$ est à distance au plus $r$ de 0, donc $-r\\le X\\le r$. Ici $X=3x-1$ et $r=8$ :</li>
</ol>
$$-8\\le 3x-1\\le 8$$
<ol start="2">
<li>On ajoute 1 à chaque membre (on garde l’encadrement) : $-7\\le 3x\\le 9$.</li>
<li>On divise par $3>0$ : le sens des inégalités ne change pas.</li>
</ol>
$$-\\dfrac{7}{3}\\le x\\le 3$$
<p>Ensemble des solutions : $\\left[-\\dfrac{7}{3}\\,;\\,3\\right]$.</p>
<p><b>Contrôle :</b> pour $x=3$ : $|9-1|=8$ ✓ ; pour $x=-\\dfrac{7}{3}$ : $|-7-1|=8$ ✓ ; pour $x=0$ : $|-1|=1\\le 8$ ✓ ; pour $x=4$ : $|11|=11>8$, exclu ✓.</p>`,
      mistakes: `<ul>
<li>❌ $|x-2|=5\\Rightarrow x=7$ seulement → la valeur absolue accepte deux signes → ✅ $x-2=5$ ou $x-2=-5$, donc $x=7$ ou $x=-3$.</li>
<li>❌ $x^{2}\\ge 4\\Rightarrow x\\ge 2$ → on oublie les nombres négatifs, comme $(-3)^{2}=9\\ge 4$ → ✅ $x\\le -2$ ou $x\\ge 2$.</li>
<li>❌ De $\\dfrac{1}{x}$ décroissante sur $]-\\infty\\,;0[$ et $]0\\,;+\\infty[$, conclure qu’elle est décroissante sur $\\mathbb{R}^{*}$ → $\\dfrac{1}{-1}=-1<\\dfrac{1}{1}=1$ avec $-1<1$ → ✅ décroissante sur chaque intervalle séparément, pas sur la réunion.</li>
</ul>`,
      recap: `<ul>
<li>$x^{2}$ et $|x|$ sont paires : décroissantes sur $]-\\infty\\,;0]$, croissantes sur $[0\\,;+\\infty[$.</li>
<li>$\\dfrac{1}{x}$ est impaire, décroissante sur chaque intervalle ; $\\sqrt{x}$ est croissante sur $[0\\,;+\\infty[$.</li>
<li>Pour $0<x<1$ : $x^{2}<x<\\sqrt{x}$ ; pour $x>1$ : $\\sqrt{x}<x<x^{2}$.</li>
<li>$|x-a|\\le r\\iff a-r\\le x\\le a+r$ (distance à $a$).</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: solve $|ax+b|\\le r$ by reading it as a distance.</b></p>
<p>Solve in $\\mathbb{R}$: $|3x-1|\\le 8$.</p>
<ol>
<li>$|X|\\le r$ means $X$ is at distance at most $r$ from 0, so $-r\\le X\\le r$. Here $X=3x-1$ and $r=8$:</li>
</ol>
$$-8\\le 3x-1\\le 8$$
<ol start="2">
<li>Add 1 to every part (the double inequality stays valid): $-7\\le 3x\\le 9$.</li>
<li>Divide by $3>0$: the direction of the inequalities does not change.</li>
</ol>
$$-\\dfrac{7}{3}\\le x\\le 3$$
<p>Solution set: $\\left[-\\dfrac{7}{3}\\,;\\,3\\right]$.</p>
<p><b>Check:</b> for $x=3$: $|9-1|=8$ ✓; for $x=-\\dfrac{7}{3}$: $|-7-1|=8$ ✓; for $x=0$: $|-1|=1\\le 8$ ✓; for $x=4$: $|11|=11>8$, excluded ✓.</p>`,
      mistakes: `<ul>
<li>❌ $|x-2|=5\\Rightarrow x=7$ only → an absolute value allows two signs → ✅ $x-2=5$ or $x-2=-5$, so $x=7$ or $x=-3$.</li>
<li>❌ $x^{2}\\ge 4\\Rightarrow x\\ge 2$ → negative numbers are forgotten, e.g. $(-3)^{2}=9\\ge 4$ → ✅ $x\\le -2$ or $x\\ge 2$.</li>
<li>❌ Since $\\dfrac{1}{x}$ is decreasing on $]-\\infty\\,;0[$ and on $]0\\,;+\\infty[$, concluding it is decreasing on $\\mathbb{R}^{*}$ → $-1<1$ but $\\dfrac{1}{-1}=-1<\\dfrac{1}{1}=1$ → ✅ decreasing on each interval separately, not on their union.</li>
</ul>`,
      recap: `<ul>
<li>$x^{2}$ and $|x|$ are even: decreasing on $]-\\infty\\,;0]$, increasing on $[0\\,;+\\infty[$.</li>
<li>$\\dfrac{1}{x}$ is odd, decreasing on each interval; $\\sqrt{x}$ is increasing on $[0\\,;+\\infty[$.</li>
<li>For $0<x<1$: $x^{2}<x<\\sqrt{x}$; for $x>1$: $\\sqrt{x}<x<x^{2}$.</li>
<li>$|x-a|\\le r\\iff a-r\\le x\\le a+r$ (distance from $a$).</li>
</ul>`,
    },
  },
};
