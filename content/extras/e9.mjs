export default {
  'malagasy/isa-desimaly': {
    fr: {
      example: `<p><b>Méthode :</b> passer en fraction sur $10^k$, simplifier, puis comparer rang par rang.</p>
<p><b>Énoncé.</b> Écrire $3{,}45$ en fraction irréductible, puis comparer $3{,}45$ et $3{,}5$.</p>
<ol>
<li>Il y a deux chiffres après la virgule, donc $k=2$ et $N=345$ : $3{,}45=\\tfrac{345}{100}$ (théorème 1).</li>
<li>On simplifie par 5, facteur commun aux deux nombres : $\\tfrac{345}{100}=\\tfrac{69}{20}$. Comme $69=3\\times 23$ et $20=2^2\\times 5$ n’ont plus de facteur commun, la fraction est irréductible.</li>
<li>On compare rang par rang : parties entières égales (3), mais dixièmes 4 et 5. Le premier rang différent décide (théorème 3) : $3{,}45<3{,}5$.</li>
</ol>
<p><b>Vérification.</b> $3{,}5=\\tfrac{350}{100}$, et $350>345$ ✓. Aussi $20\\times 3{,}45=69$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $0{,}45>0{,}6$ car $45>6$ » → on ne lit pas les chiffres comme un entier, on compare rang par rang → ✅ dixièmes : $4<6$, donc $0{,}45<0{,}6$.</li>
<li>❌ « $2{,}35\\times 10=2{,}350$ » (on ajoute un zéro) → ce zéro ne change pas la valeur du nombre → ✅ on décale la virgule d’un rang : $23{,}5$.</li>
<li>❌ « $\\tfrac{1}{6}$ est décimal car 6 est divisible par 2 » → 6 contient aussi le facteur 3 → ✅ $\\tfrac{1}{6}=0{,}1666\\ldots$ n’est pas décimal, alors que $\\tfrac{1}{8}=0{,}125$ l’est.</li>
</ul>`,
      recap: `<ul>
<li>Un décimal à $k$ chiffres après la virgule vaut $\\tfrac{N}{10^k}$, avec $N$ entier : $2{,}35=\\tfrac{235}{100}$.</li>
<li>Multiplier par 10 : la virgule avance d’un rang vers la droite.</li>
<li>Comparer : partie entière, puis dixièmes, centièmes… Le premier rang différent décide.</li>
<li>Une fraction irréductible est décimale si et seulement si son dénominateur n’a que les facteurs 2 et 5.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> ataovy fraction manana ambany $10^k$, ahena, ary ampitahao isa isa ny toerana.</p>
<p><b>Fanontaniana.</b> Soraty ho fraction tsy azo ahena ny $3{,}45$, avy eo ampitahao ny $3{,}45$ sy ny $3{,}5$.</p>
<ol>
<li>Roa ny isa aorian’ny faingo, ka $k=2$ ary $N=345$ : $3{,}45=\\tfrac{345}{100}$ (teorema 1).</li>
<li>Ahena amin’ny 5, satria mizara ny isa roa izy : $\\tfrac{345}{100}=\\tfrac{69}{20}$. $69=3\\times 23$ ary $20=2^2\\times 5$ : tsy misy mpizara iraisana intsony, ka tsy azo ahena intsony.</li>
<li>Ampitahao isa isa : mitovy ny ampahany manontolo (3), fa 4 sy 5 ny ampahasampolo. Ny isa voalohany tsy mitovy no mamaritra (teorema 3) : $3{,}45<3{,}5$.</li>
</ol>
<p><b>Fanamarinana.</b> $3{,}5=\\tfrac{350}{100}$, ary $350>345$ ✓. Ary $20\\times 3{,}45=69$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $0{,}45>0{,}6$ satria $45>6$ » → tsy vakina ho isa manontolo ny isa aorian’ny faingo → ✅ ampahasampolo : $4<6$, ka $0{,}45<0{,}6$.</li>
<li>❌ « $2{,}35\\times 10=2{,}350$ » (manampy aotra) → tsy manova ny sandan’ny isa ny aotra → ✅ afindra toerana iray mankany ankavanana ny faingo : $23{,}5$.</li>
<li>❌ « $\\tfrac{1}{6}$ dia isa desimaly satria mizara ny 6 ny 2 » → misy 3 koa ao amin’ny 6 → ✅ $\\tfrac{1}{6}=0{,}1666\\ldots$ tsy isa desimaly mifarana, fa ny $\\tfrac{1}{8}=0{,}125$ kosa eny.</li>
</ul>`,
      recap: `<ul>
<li>Ny isa desimaly misy $k$ isa aorian’ny faingo dia $\\tfrac{N}{10^k}$, izay $N$ isa manontolo : $2{,}35=\\tfrac{235}{100}$.</li>
<li>Ampitomboina 10 : mifindra toerana iray mankany ankavanana ny faingo.</li>
<li>Fampitahana : ampahany manontolo aloha, avy eo ampahasampolo, ampahanjato… Ny isa voalohany tsy mitovy no mamaritra.</li>
<li>Ny fraction tsy azo ahena dia isa desimaly raha 2 sy 5 ihany no mizara ny ambany.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> turn it into a fraction over $10^k$, simplify, then compare place by place.</p>
<p><b>Problem.</b> Write $3.45$ as an irreducible fraction, then compare $3.45$ and $3.5$.</p>
<ol>
<li>There are two digits after the point, so $k=2$ and $N=345$: $3.45=\\tfrac{345}{100}$ (theorem 1).</li>
<li>Divide top and bottom by 5, their common factor: $\\tfrac{345}{100}=\\tfrac{69}{20}$. Since $69=3\\times 23$ and $20=2^2\\times 5$ share no factor, the fraction is irreducible.</li>
<li>Compare place by place: the whole parts are equal (3), but the tenths are 4 and 5. The first place that differs decides (theorem 3): $3.45<3.5$.</li>
</ol>
<p><b>Check.</b> $3.5=\\tfrac{350}{100}$ and $350>345$ ✓. Also $20\\times 3.45=69$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$0.45>0.6$ because $45>6$” → the digits are not read as a whole number; compare place by place → ✅ tenths: $4<6$, so $0.45<0.6$.</li>
<li>❌ “$2.35\\times 10=2.350$” (adding a zero) → a trailing zero does not change the value → ✅ move the point one place to the right: $23.5$.</li>
<li>❌ “$\\tfrac{1}{6}$ is a terminating decimal because 6 is divisible by 2” → 6 also has the factor 3 → ✅ $\\tfrac{1}{6}=0.1666\\ldots$ does not terminate, while $\\tfrac{1}{8}=0.125$ does.</li>
</ul>`,
      recap: `<ul>
<li>A decimal with $k$ digits after the point equals $\\tfrac{N}{10^k}$ with $N$ a whole number: $2.35=\\tfrac{235}{100}$.</li>
<li>Multiplying by 10 moves the point one place to the right.</li>
<li>To compare: whole part, then tenths, hundredths… The first place that differs decides.</li>
<li>An irreducible fraction is a terminating decimal exactly when its denominator has only the prime factors 2 and 5.</li>
</ul>`,
    },
  },

  'francais/calcul-litteral-developper-factoriser': {
    fr: {
      example: `<p><b>Méthode :</b> développer un produit de deux parenthèses avec la double distributivité.</p>
<p><b>Énoncé.</b> Développer et réduire $(3x-2)(x+5)$.</p>
<ol>
<li>On multiplie chaque terme de la première parenthèse par chaque terme de la seconde (c’est la règle $(a+b)(c+d)=ac+ad+bc+bd$), sans oublier les signes : $$\\begin{aligned}(3x-2)(x+5)&=3x\\cdot x+3x\\cdot 5-2\\cdot x-2\\cdot 5\\\\&=3x^2+15x-2x-10.\\end{aligned}$$</li>
<li>On réduit : les termes en $x$ sont semblables, donc $15x-2x=13x$. Le résultat est $3x^2+13x-10$.</li>
</ol>
<p><b>Vérification.</b> On teste deux valeurs. Pour $x=1$ : $(1)(6)=6$ et $3+13-10=6$ ✓. Pour $x=2$ : $(4)(7)=28$ et $12+26-10=28$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $-2(x-3)=-2x-6$ → $-2\\times(-3)$ vaut $+6$, pas $-6$ → ✅ $-2(x-3)=-2x+6$.</li>
<li>❌ $(x+3)^2=x^2+9$ → c’est le produit $(x+3)(x+3)$, il y a quatre termes : pour $x=1$, $16\\neq 1+9$ → ✅ $x^2+3x+3x+9=x^2+6x+9$.</li>
<li>❌ « $(x-1)(x+4)=6$ donc $x-1=6$ ou $x+4=6$ » → la règle du produit nul ne marche que pour un produit égal à 0 ; $x=7$ donne $6\\times 11=66$ → ✅ on développe : $x^2+3x-10=0$, soit $(x-2)(x+5)=0$, donc $x=2$ ou $x=-5$.</li>
</ul>`,
      recap: `<ul>
<li>$k(a+b)=ka+kb$ et $(a+b)(c+d)=ac+ad+bc+bd$ : développer, c’est passer du produit à la somme.</li>
<li>Factoriser, c’est l’inverse : repérer le facteur commun ($6x^2+9x=3x(2x+3)$).</li>
<li>Attention aux signes : $-(a-b)=-a+b$.</li>
<li>$AB=0$ si et seulement si $A=0$ ou $B=0$ : on se ramène à 0 avant de factoriser.</li>
<li>On vérifie toujours en redéveloppant ou en testant une valeur.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> expand a product of two brackets using the double distributive law.</p>
<p><b>Problem.</b> Expand and simplify $(3x-2)(x+5)$.</p>
<ol>
<li>Multiply every term of the first bracket by every term of the second (the rule $(a+b)(c+d)=ac+ad+bc+bd$), keeping the signs: $$\\begin{aligned}(3x-2)(x+5)&=3x\\cdot x+3x\\cdot 5-2\\cdot x-2\\cdot 5\\\\&=3x^2+15x-2x-10.\\end{aligned}$$</li>
<li>Collect like terms: both middle terms contain $x$, so $15x-2x=13x$. The result is $3x^2+13x-10$.</li>
</ol>
<p><b>Check.</b> Test two values. For $x=1$: $(1)(6)=6$ and $3+13-10=6$ ✓. For $x=2$: $(4)(7)=28$ and $12+26-10=28$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $-2(x-3)=-2x-6$ → $-2\\times(-3)$ is $+6$, not $-6$ → ✅ $-2(x-3)=-2x+6$.</li>
<li>❌ $(x+3)^2=x^2+9$ → it is the product $(x+3)(x+3)$ with four terms: for $x=1$, $16\\neq 1+9$ → ✅ $x^2+3x+3x+9=x^2+6x+9$.</li>
<li>❌ “$(x-1)(x+4)=6$ so $x-1=6$ or $x+4=6$” → the zero-product rule only works when the product equals 0; $x=7$ gives $6\\times 11=66$ → ✅ expand: $x^2+3x-10=0$, i.e. $(x-2)(x+5)=0$, so $x=2$ or $x=-5$.</li>
</ul>`,
      recap: `<ul>
<li>$k(a+b)=ka+kb$ and $(a+b)(c+d)=ac+ad+bc+bd$: expanding turns a product into a sum.</li>
<li>Factorising is the reverse: spot the common factor ($6x^2+9x=3x(2x+3)$).</li>
<li>Watch the signs: $-(a-b)=-a+b$.</li>
<li>$AB=0$ if and only if $A=0$ or $B=0$: move everything to one side to get 0 first.</li>
<li>Always check by re-expanding or by testing a value.</li>
</ul>`,
    },
  },

  'francais/quartiles-boite-ecart-type': {
    fr: {
      example: `<p><b>Méthode :</b> ranger la série, puis lire les quartiles aux rangs $\\lceil\\tfrac{n}{4}\\rceil$ et $\\lceil\\tfrac{3n}{4}\\rceil$.</p>
<p><b>Énoncé.</b> Série rangée (11 valeurs) : 3, 5, 6, 8, 9, 11, 12, 14, 15, 17, 20. Donner médiane, $Q_1$, $Q_3$ et l’écart interquartile.</p>
<ol>
<li>La série est déjà rangée (il faut toujours la ranger avant). Ici $n=11$.</li>
<li>Médiane : valeur centrale, rang 6, donc $11$.</li>
<li>$\\tfrac{n}{4}=2{,}75$, qu’on arrondit vers le haut (plus petit entier $k$ avec $\\tfrac{k}{n}\\ge\\tfrac14$) : rang 3, donc $Q_1=6$. De même $\\tfrac{3n}{4}=8{,}25$ donne le rang 9 et $Q_3=15$.</li>
<li>Écart interquartile : $Q_3-Q_1=15-6=9$.</li>
</ol>
<p><b>Vérification.</b> Valeurs $\\le 6$ : 3 sur 11, soit $27\\,\\%\\ge 25\\,\\%$ ; valeurs $\\le 5$ : 2 sur 11, soit $18\\,\\%<25\\,\\%$ ✓. Pour $Q_3$ : $9/11\\approx 82\\,\\%\\ge 75\\,\\%$ et $8/11\\approx 73\\,\\%<75\\,\\%$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Pour $n=10$, $\\tfrac{n}{4}=2{,}5$ donc $Q_1$ est la moyenne des 2<sup>e</sup> et 3<sup>e</sup> valeurs → la définition donne une valeur de la série → ✅ on arrondit vers le haut : $Q_1$ est la 3<sup>e</sup> valeur.</li>
<li>❌ Pour 2, 4, 6 (moyenne 4) : $V=\\tfrac{4+16+36}{3}\\approx 18{,}7$ → on a oublié de retrancher $m^2$ → ✅ $V=\\tfrac{56}{3}-16=\\tfrac{8}{3}$, et $\\sigma=\\sqrt{V}$.</li>
<li>❌ Températures : $\\sigma_F=1{,}8\\times 3+32$ → ajouter 32 décale toutes les valeurs sans changer leur dispersion → ✅ $\\sigma_F=1{,}8\\times 3=5{,}4$ (alors que la moyenne devient $1{,}8\\times 20+32=68$).</li>
</ul>`,
      recap: `<ul>
<li>$Q_1$ et $Q_3$ sont les valeurs de rang $\\lceil\\tfrac{n}{4}\\rceil$ et $\\lceil\\tfrac{3n}{4}\\rceil$ de la série rangée ; écart interquartile $=Q_3-Q_1$.</li>
<li>Plus de 50 % des valeurs sont dans $[Q_1\\,;\\,Q_3]$ (la « boîte »).</li>
<li>$V=\\tfrac{1}{n}\\sum x_i^2-m^2$ et $\\sigma=\\sqrt{V}$.</li>
<li>Si $y=ax+b$ : moyenne $am+b$, écart-type $|a|\\sigma$.</li>
<li>Médiane et quartiles résistent aux valeurs extrêmes ; moyenne et écart-type non.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> sort the data, then read the quartiles at positions $\\lceil\\tfrac{n}{4}\\rceil$ and $\\lceil\\tfrac{3n}{4}\\rceil$.</p>
<p><b>Problem.</b> Sorted data (11 values): 3, 5, 6, 8, 9, 11, 12, 14, 15, 17, 20. Find the median, $Q_1$, $Q_3$ and the interquartile range.</p>
<ol>
<li>The data is already sorted (always sort first). Here $n=11$.</li>
<li>Median: the middle value, position 6, so $11$.</li>
<li>$\\tfrac{n}{4}=2.75$, rounded up (smallest integer $k$ with $\\tfrac{k}{n}\\ge\\tfrac14$): position 3, so $Q_1=6$. Likewise $\\tfrac{3n}{4}=8.25$ gives position 9 and $Q_3=15$.</li>
<li>Interquartile range: $Q_3-Q_1=15-6=9$.</li>
</ol>
<p><b>Check.</b> Values $\\le 6$: 3 out of 11, i.e. $27\\,\\%\\ge 25\\,\\%$; values $\\le 5$: 2 out of 11, i.e. $18\\,\\%<25\\,\\%$ ✓. For $Q_3$: $9/11\\approx 82\\,\\%\\ge 75\\,\\%$ and $8/11\\approx 73\\,\\%<75\\,\\%$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ For $n=10$, $\\tfrac{n}{4}=2.5$ so $Q_1$ is the average of the 2nd and 3rd values → the definition picks a value of the data → ✅ round up: $Q_1$ is the 3rd value.</li>
<li>❌ For 2, 4, 6 (mean 4): $V=\\tfrac{4+16+36}{3}\\approx 18.7$ → the $m^2$ was not subtracted → ✅ $V=\\tfrac{56}{3}-16=\\tfrac{8}{3}$, and $\\sigma=\\sqrt{V}$.</li>
<li>❌ Temperatures: $\\sigma_F=1.8\\times 3+32$ → adding 32 shifts every value without changing the spread → ✅ $\\sigma_F=1.8\\times 3=5.4$ (while the mean becomes $1.8\\times 20+32=68$).</li>
</ul>`,
      recap: `<ul>
<li>$Q_1$ and $Q_3$ are the values at positions $\\lceil\\tfrac{n}{4}\\rceil$ and $\\lceil\\tfrac{3n}{4}\\rceil$ of the sorted data; interquartile range $=Q_3-Q_1$.</li>
<li>More than 50% of the values lie in $[Q_1\\,;\\,Q_3]$ (the “box”).</li>
<li>$V=\\tfrac{1}{n}\\sum x_i^2-m^2$ and $\\sigma=\\sqrt{V}$.</li>
<li>If $y=ax+b$: mean $am+b$, standard deviation $|a|\\sigma$.</li>
<li>Median and quartiles resist extreme values; mean and standard deviation do not.</li>
</ul>`,
    },
  },

  'francais/echantillonnage-fluctuation': {
    fr: {
      example: `<p><b>Méthode :</b> test de décision avec l’intervalle de fluctuation $\\left[p-\\tfrac{1}{\\sqrt{n}}\\,;\\,p+\\tfrac{1}{\\sqrt{n}}\\right]$.</p>
<p><b>Énoncé.</b> Un fabricant affirme que 30 % de ses pièces sont de première qualité. Sur 400 pièces choisies au hasard, 152 le sont. Peut-on croire le fabricant ?</p>
<ol>
<li>Hypothèse : $p=0{,}3$. Conditions : $p\\in[0{,}2\\,;\\,0{,}8]$ et $n=400\\ge 25$, la propriété s’applique.</li>
<li>$\\tfrac{1}{\\sqrt{400}}=\\tfrac{1}{20}=0{,}05$, donc $I=[0{,}25\\,;\\,0{,}35]$.</li>
<li>On compare des fréquences : $f=\\tfrac{152}{400}=0{,}38$.</li>
<li>$0{,}38\\notin I$ : on rejette l’hypothèse, avec un risque d’erreur d’environ 5 %.</li>
</ol>
<p><b>Vérification.</b> $0{,}38-0{,}3=0{,}08>0{,}05$ : l’écart dépasse bien la demi-largeur de $I$. Conclusion : l’affirmation est sans doute exagérée.</p>`,
      mistakes: `<ul>
<li>❌ « $f=0{,}46\\in[0{,}3\\,;\\,0{,}5]$, donc la proportion vaut 0,4 » → rester dans $I$ ne prouve rien → ✅ on ne rejette pas l’hypothèse, c’est tout.</li>
<li>❌ $n=100$ : $\\tfrac{1}{\\sqrt{100}}=0{,}01$ → $\\sqrt{100}=10$, pas 100 → ✅ $\\tfrac{1}{10}=0{,}1$, donc $I=[0{,}3\\,;\\,0{,}5]$ pour $p=0{,}4$.</li>
<li>❌ « 46 boules rouges n’est pas dans $[0{,}3\\,;\\,0{,}5]$ » → on compare un effectif à un intervalle de fréquences → ✅ $f=\\tfrac{46}{100}=0{,}46$, qui est dans l’intervalle.</li>
</ul>`,
      recap: `<ul>
<li>Pour $p\\in[0{,}2\\,;\\,0{,}8]$ et $n\\ge 25$ : $I=\\left[p-\\tfrac{1}{\\sqrt{n}}\\,;\\,p+\\tfrac{1}{\\sqrt{n}}\\right]$ contient $f$ avec une probabilité d’au moins 0,95.</li>
<li>Décision : $f\\notin I$ → on rejette l’hypothèse (risque d’environ 5 %) ; $f\\in I$ → on ne la rejette pas (sans la prouver).</li>
<li>Estimation : $\\left[f-\\tfrac{1}{\\sqrt{n}}\\,;\\,f+\\tfrac{1}{\\sqrt{n}}\\right]$ est un intervalle de confiance de $p$.</li>
<li>Largeur $\\tfrac{2}{\\sqrt{n}}$ : pour la diviser par 2, il faut 4 fois plus de données.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> decision test using the fluctuation interval $\\left[p-\\tfrac{1}{\\sqrt{n}}\\,;\\,p+\\tfrac{1}{\\sqrt{n}}\\right]$.</p>
<p><b>Problem.</b> A manufacturer claims that 30% of its parts are top quality. In a random sample of 400 parts, 152 are. Should we believe the claim?</p>
<ol>
<li>Hypothesis: $p=0.3$. Conditions: $p\\in[0.2\\,;\\,0.8]$ and $n=400\\ge 25$, so the property applies.</li>
<li>$\\tfrac{1}{\\sqrt{400}}=\\tfrac{1}{20}=0.05$, so $I=[0.25\\,;\\,0.35]$.</li>
<li>We compare frequencies: $f=\\tfrac{152}{400}=0.38$.</li>
<li>$0.38\\notin I$: we reject the hypothesis, with an error risk of about 5%.</li>
</ol>
<p><b>Check.</b> $0.38-0.3=0.08>0.05$: the gap really exceeds the half-width of $I$. Conclusion: the claim is probably exaggerated.</p>`,
      mistakes: `<ul>
<li>❌ “$f=0.46\\in[0.3\\,;\\,0.5]$, so the proportion is 0.4” → being inside $I$ proves nothing → ✅ we simply do not reject the hypothesis.</li>
<li>❌ $n=100$: $\\tfrac{1}{\\sqrt{100}}=0.01$ → $\\sqrt{100}=10$, not 100 → ✅ $\\tfrac{1}{10}=0.1$, so $I=[0.3\\,;\\,0.5]$ for $p=0.4$.</li>
<li>❌ “46 red balls is not in $[0.3\\,;\\,0.5]$” → a count is compared with an interval of frequencies → ✅ $f=\\tfrac{46}{100}=0.46$, which is inside.</li>
</ul>`,
      recap: `<ul>
<li>For $p\\in[0.2\\,;\\,0.8]$ and $n\\ge 25$: $I=\\left[p-\\tfrac{1}{\\sqrt{n}}\\,;\\,p+\\tfrac{1}{\\sqrt{n}}\\right]$ contains $f$ with probability at least 0.95.</li>
<li>Decision: $f\\notin I$ → reject the hypothesis (risk about 5%); $f\\in I$ → do not reject it (this does not prove it).</li>
<li>Estimation: $\\left[f-\\tfrac{1}{\\sqrt{n}}\\,;\\,f+\\tfrac{1}{\\sqrt{n}}\\right]$ is a confidence interval for $p$.</li>
<li>The width is $\\tfrac{2}{\\sqrt{n}}$: halving it takes 4 times more data.</li>
</ul>`,
    },
  },

  'malagasy/sehatra-habe': {
    fr: {
      example: `<p><b>Méthode :</b> utiliser le périmètre pour trouver la largeur, puis calculer l’aire.</p>
<p><b>Énoncé.</b> Une rizière rectangulaire a un périmètre de 46 m et une longueur de 15 m. Quelle est sa largeur, puis son aire ?</p>
<ol>
<li>Le périmètre est $2(L+l)$ (théorème 1). Donc $L+l=\\tfrac{46}{2}=23$ : on divise par 2 pour défaire le facteur 2.</li>
<li>La largeur est $l=23-15=8$ m.</li>
<li>L’aire est $L\\times l=15\\times 8=120\\ \\text{m}^2$, soit $0{,}012$ ha.</li>
</ol>
<p><b>Vérification.</b> $2(15+8)=46$ ✓. Et d’après le théorème 2, l’aire maximale pour ce périmètre est $\\left(\\tfrac{46}{4}\\right)^2=132{,}25$ : $120\\le 132{,}25$ est cohérent.</p>`,
      mistakes: `<ul>
<li>❌ Champ de 40 m sur 25 m : périmètre $=40+25=65$ m → un rectangle a quatre côtés → ✅ $2(40+25)=130$ m.</li>
<li>❌ Triangle de base 30 m et de hauteur 18 m : aire $=30\\times 18=540\\ \\text{m}^2$ → c’est l’aire du rectangle ; le triangle en est la moitié → ✅ $\\tfrac{30\\times 18}{2}=270\\ \\text{m}^2$.</li>
<li>❌ « 1 ha $=100\\ \\text{m}^2$, donc $1\\,000\\ \\text{m}^2=10$ ha » → 1 ha $=10\\,000\\ \\text{m}^2$ → ✅ $1\\,000\\ \\text{m}^2=0{,}1$ ha.</li>
</ul>`,
      recap: `<ul>
<li>Rectangle : aire $L\\times l$, périmètre $2(L+l)$.</li>
<li>Triangle : aire $\\tfrac{b\\times h}{2}$ (la hauteur est perpendiculaire à la base).</li>
<li>À périmètre fixé, le carré a la plus grande aire : $\\left(\\tfrac{P}{4}\\right)^2$.</li>
<li>1 hectare $=10\\,000\\ \\text{m}^2$ ; l’aire s’exprime en unités carrées, le périmètre en unités de longueur.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> ampiasaina ny manodidina hitadiavana ny sakany, avy eo kajiana ny velarana.</p>
<p><b>Fanontaniana.</b> Saham-bary efatra-zoro mahitsizoro : 46 m ny manodidina ary 15 m ny lavany. Hoatrinona ny sakany, ary ny velarany ?</p>
<ol>
<li>Ny manodidina dia $2(L+l)$ (teorema 1). Ka $L+l=\\tfrac{46}{2}=23$ : zarazaraina 2 mba hanaovana ny 2 ho very.</li>
<li>Ny sakany dia $l=23-15=8$ m.</li>
<li>Ny velarana dia $L\\times l=15\\times 8=120\\ \\text{m}^2$, izany hoe $0{,}012$ hektara.</li>
</ol>
<p><b>Fanamarinana.</b> $2(15+8)=46$ ✓. Araka ny teorema 2, ny velarana lehibe indrindra ho an’io manodidina io dia $\\left(\\tfrac{46}{4}\\right)^2=132{,}25$ : mifanaraka ny $120\\le 132{,}25$.</p>`,
      mistakes: `<ul>
<li>❌ Saha 40 m sy 25 m : manodidina $=40+25=65$ m → efatra ny lafin’ny efatra-zoro mahitsizoro → ✅ $2(40+25)=130$ m.</li>
<li>❌ Telozoro manana fototra 30 m sy haavo 18 m : velarana $=30\\times 18=540\\ \\text{m}^2$ → izany no velaran’ny efatra-zoro mahitsizoro ; antsasany ny an’ny telozoro → ✅ $\\tfrac{30\\times 18}{2}=270\\ \\text{m}^2$.</li>
<li>❌ « 1 hektara $=100\\ \\text{m}^2$, ka $1\\,000\\ \\text{m}^2=10$ hektara » → 1 hektara $=10\\,000\\ \\text{m}^2$ → ✅ $1\\,000\\ \\text{m}^2=0{,}1$ hektara.</li>
</ul>`,
      recap: `<ul>
<li>Efatra-zoro mahitsizoro : velarana $L\\times l$, manodidina $2(L+l)$.</li>
<li>Telozoro : velarana $\\tfrac{b\\times h}{2}$ (mahitsy amin’ny fototra ny haavo).</li>
<li>Rehefa raikitra ny manodidina, ny efamira no manana velarana lehibe indrindra : $\\left(\\tfrac{P}{4}\\right)^2$.</li>
<li>1 hektara $=10\\,000\\ \\text{m}^2$ ; efamira ny velarana, ary refy lavitra ny manodidina.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> use the perimeter to find the width, then compute the area.</p>
<p><b>Problem.</b> A rectangular rice field has a perimeter of 46 m and a length of 15 m. What are its width and its area?</p>
<ol>
<li>The perimeter is $2(L+l)$ (theorem 1). So $L+l=\\tfrac{46}{2}=23$: we halve it to undo the factor 2.</li>
<li>The width is $l=23-15=8$ m.</li>
<li>The area is $L\\times l=15\\times 8=120\\ \\text{m}^2$, that is $0.012$ ha.</li>
</ol>
<p><b>Check.</b> $2(15+8)=46$ ✓. Also, by theorem 2 the largest possible area for this perimeter is $\\left(\\tfrac{46}{4}\\right)^2=132.25$, and $120\\le 132.25$ is consistent.</p>`,
      mistakes: `<ul>
<li>❌ Field 40 m by 25 m: perimeter $=40+25=65$ m → a rectangle has four sides → ✅ $2(40+25)=130$ m.</li>
<li>❌ Triangle with base 30 m and height 18 m: area $=30\\times 18=540\\ \\text{m}^2$ → that is the rectangle’s area; the triangle is half of it → ✅ $\\tfrac{30\\times 18}{2}=270\\ \\text{m}^2$.</li>
<li>❌ “1 ha $=100\\ \\text{m}^2$, so $1\\,000\\ \\text{m}^2=10$ ha” → 1 ha $=10\\,000\\ \\text{m}^2$ → ✅ $1\\,000\\ \\text{m}^2=0.1$ ha.</li>
</ul>`,
      recap: `<ul>
<li>Rectangle: area $L\\times l$, perimeter $2(L+l)$.</li>
<li>Triangle: area $\\tfrac{b\\times h}{2}$ (the height is perpendicular to the base).</li>
<li>For a fixed perimeter, the square has the largest area: $\\left(\\tfrac{P}{4}\\right)^2$.</li>
<li>1 hectare $=10\\,000\\ \\text{m}^2$; area is in square units, perimeter in length units.</li>
</ul>`,
    },
  },

  'malagasy/integrale-velarana-ambanin-courbe': {
    fr: {
      example: `<p><b>Méthode :</b> encadrer l’aire sous $y=x^2$ par des sommes de rectangles, puis comparer à $\\tfrac{b^3}{3}$.</p>
<p><b>Énoncé.</b> Pour $y=x^2$ sur $[0\\,;\\,4]$ avec $n=4$, calculer les sommes par défaut et par excès, puis $\\int_0^4 x^2\\,\\mathrm{d}x$.</p>
<ol>
<li>La largeur de chaque rectangle est $\\tfrac{4}{4}=1$ : les bords sont $0,1,2,3,4$.</li>
<li>La fonction est croissante, donc la hauteur minimale d’un rectangle est à son bord gauche. Par défaut : $1\\times(0+1+4+9)=14$.</li>
<li>La hauteur maximale est à son bord droit. Par excès : $1\\times(1+4+9+16)=30$.</li>
<li>Par le théorème 2 : $\\int_0^4 x^2\\,\\mathrm{d}x=\\tfrac{4^3}{3}=\\tfrac{64}{3}\\approx 21{,}33$.</li>
</ol>
<p><b>Vérification.</b> $14\\le 21{,}33\\le 30$ ✓, et $30-14=16=\\tfrac{b^3}{n}=\\tfrac{64}{4}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\int_0^6 x\\,\\mathrm{d}x=6^2=36$ → l’aire est celle d’un triangle de base 6 et de hauteur 6, donc on divise par 2 → ✅ $\\tfrac{6^2}{2}=18$.</li>
<li>❌ $\\int_0^3 x^2\\,\\mathrm{d}x=3^3=27$ → on oublie le facteur $\\tfrac13$ du théorème 2 → ✅ $\\tfrac{3^3}{3}=9$.</li>
<li>❌ Sur $[0\\,;\\,2]$ avec $n=2$, « somme par défaut $=1\\times(1+4)=5$ » → pour une fonction croissante, la hauteur minimale est à gauche → ✅ par défaut $1\\times(0+1)=1$ ; $5$ est la somme par excès, et $1\\le\\tfrac{8}{3}\\le 5$.</li>
</ul>`,
      recap: `<ul>
<li>$\\int_0^b f(x)\\,\\mathrm{d}x$ est l’aire entre la courbe ($f\\ge 0$) et l’axe des abscisses : elle est coincée entre les sommes par défaut et par excès.</li>
<li>$\\int_0^b c\\,\\mathrm{d}x=cb$ et $\\int_0^b x\\,\\mathrm{d}x=\\tfrac{b^2}{2}$.</li>
<li>$\\int_0^b x^2\\,\\mathrm{d}x=\\tfrac{b^3}{3}$.</li>
<li>Pour $f$ croissante : hauteur minimale à gauche de chaque rectangle, maximale à droite.</li>
<li>Avec $F'=f$, on a $\\int_a^b f=F(b)-F(a)$ (admis ici).</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> ataovy eo anelanelan’ny fitambaran’ny efatra-zoro mahitsizoro ny velarana eo ambanin’ny $y=x^2$, avy eo ampitahao amin’ny $\\tfrac{b^3}{3}$.</p>
<p><b>Fanontaniana.</b> Ho an’ny $y=x^2$ eo amin’ny $[0\\,;\\,4]$ sy $n=4$, kajio ny fitambarana ambany sy ambony, avy eo ny $\\int_0^4 x^2\\,\\mathrm{d}x$.</p>
<ol>
<li>Ny sakan’ny efatra-zoro tsirairay dia $\\tfrac{4}{4}=1$ : ny sisiny dia $0,1,2,3,4$.</li>
<li>Mitombo ny courbe, ka ny haavo ambany indrindra dia eo amin’ny sisiny havia. Fitambarana ambany : $1\\times(0+1+4+9)=14$.</li>
<li>Ny haavo ambony indrindra dia eo amin’ny sisiny havanana. Fitambarana ambony : $1\\times(1+4+9+16)=30$.</li>
<li>Araka ny teorema 2 : $\\int_0^4 x^2\\,\\mathrm{d}x=\\tfrac{4^3}{3}=\\tfrac{64}{3}\\approx 21{,}33$.</li>
</ol>
<p><b>Fanamarinana.</b> $14\\le 21{,}33\\le 30$ ✓, ary $30-14=16=\\tfrac{b^3}{n}=\\tfrac{64}{4}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\int_0^6 x\\,\\mathrm{d}x=6^2=36$ → telozoro manana fototra 6 sy haavo 6 ny velarana, ka zaraina 2 → ✅ $\\tfrac{6^2}{2}=18$.</li>
<li>❌ $\\int_0^3 x^2\\,\\mathrm{d}x=3^3=27$ → hadino ny $\\tfrac13$ ao amin’ny teorema 2 → ✅ $\\tfrac{3^3}{3}=9$.</li>
<li>❌ Eo amin’ny $[0\\,;\\,2]$ sy $n=2$, « fitambarana ambany $=1\\times(1+4)=5$ » → rehefa mitombo ny courbe, ny haavo ambany indrindra dia eo havia → ✅ ambany $1\\times(0+1)=1$ ; ny $5$ no fitambarana ambony, ary $1\\le\\tfrac{8}{3}\\le 5$.</li>
</ul>`,
      recap: `<ul>
<li>$\\int_0^b f(x)\\,\\mathrm{d}x$ dia ny velarana eo anelanelan’ny courbe ($f\\ge 0$) sy ny axe $x$ : eo anelanelan’ny fitambarana ambany sy ambony izy.</li>
<li>$\\int_0^b c\\,\\mathrm{d}x=cb$ ary $\\int_0^b x\\,\\mathrm{d}x=\\tfrac{b^2}{2}$.</li>
<li>$\\int_0^b x^2\\,\\mathrm{d}x=\\tfrac{b^3}{3}$.</li>
<li>Raha mitombo ny $f$ : haavo ambany indrindra eo havia, ambony indrindra eo havanana.</li>
<li>Raha $F'=f$, dia $\\int_a^b f=F(b)-F(a)$ (tsy porofoina eto).</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> bracket the area under $y=x^2$ between sums of rectangles, then compare with $\\tfrac{b^3}{3}$.</p>
<p><b>Problem.</b> For $y=x^2$ on $[0\\,;\\,4]$ with $n=4$, compute the lower and upper sums, then $\\int_0^4 x^2\\,\\mathrm{d}x$.</p>
<ol>
<li>Each rectangle has width $\\tfrac{4}{4}=1$: the edges are $0,1,2,3,4$.</li>
<li>The function is increasing, so a rectangle’s smallest height is at its left edge. Lower sum: $1\\times(0+1+4+9)=14$.</li>
<li>The largest height is at its right edge. Upper sum: $1\\times(1+4+9+16)=30$.</li>
<li>By theorem 2: $\\int_0^4 x^2\\,\\mathrm{d}x=\\tfrac{4^3}{3}=\\tfrac{64}{3}\\approx 21.33$.</li>
</ol>
<p><b>Check.</b> $14\\le 21.33\\le 30$ ✓, and $30-14=16=\\tfrac{b^3}{n}=\\tfrac{64}{4}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\int_0^6 x\\,\\mathrm{d}x=6^2=36$ → the area is a triangle with base 6 and height 6, so halve it → ✅ $\\tfrac{6^2}{2}=18$.</li>
<li>❌ $\\int_0^3 x^2\\,\\mathrm{d}x=3^3=27$ → the factor $\\tfrac13$ of theorem 2 is missing → ✅ $\\tfrac{3^3}{3}=9$.</li>
<li>❌ On $[0\\,;\\,2]$ with $n=2$, “lower sum $=1\\times(1+4)=5$” → for an increasing function the smallest height is on the left → ✅ lower $1\\times(0+1)=1$; $5$ is the upper sum, and $1\\le\\tfrac{8}{3}\\le 5$.</li>
</ul>`,
      recap: `<ul>
<li>$\\int_0^b f(x)\\,\\mathrm{d}x$ is the area between the curve ($f\\ge 0$) and the $x$-axis: it lies between the lower and upper sums.</li>
<li>$\\int_0^b c\\,\\mathrm{d}x=cb$ and $\\int_0^b x\\,\\mathrm{d}x=\\tfrac{b^2}{2}$.</li>
<li>$\\int_0^b x^2\\,\\mathrm{d}x=\\tfrac{b^3}{3}$.</li>
<li>For increasing $f$: smallest height at the left of each rectangle, largest at the right.</li>
<li>If $F'=f$ then $\\int_a^b f=F(b)-F(a)$ (stated without proof here).</li>
</ul>`,
    },
  },

  'francais/limites-suites': {
    fr: {
      example: `<p><b>Méthode :</b> lever une forme indéterminée $\\tfrac{\\infty}{\\infty}$ en factorisant le terme dominant.</p>
<p><b>Énoncé.</b> Limite de $u_n=\\dfrac{6n^2+n}{2n^2-3}$ quand $n\\to+\\infty$.</p>
<ol>
<li>Numérateur et dénominateur tendent vers $+\\infty$ : c’est une forme indéterminée, on ne peut pas conclure directement.</li>
<li>On factorise $n^2$, le terme dominant, en haut et en bas : $$u_n=\\frac{n^2\\left(6+\\frac{1}{n}\\right)}{n^2\\left(2-\\frac{3}{n^2}\\right)}=\\frac{6+\\frac{1}{n}}{2-\\frac{3}{n^2}}.$$</li>
<li>On simplifie par $n^2$ (non nul). Comme $\\tfrac{1}{n}\\to 0$ et $\\tfrac{3}{n^2}\\to 0$, le théorème sur les opérations donne $u_n\\to\\tfrac{6}{2}=3$.</li>
</ol>
<p><b>Vérification.</b> Pour $n=1\\,000$ : $u_n=\\tfrac{6\\,001\\,000}{1\\,999\\,997}\\approx 3{,}0006$, proche de 3 ✓.</p>`,
      mistakes: `<ul>
<li>❌ $n^2-n$ : « $+\\infty-\\infty=0$ » → c’est une forme indéterminée ; pour $n=100$ on trouve $9\\,900$ → ✅ on factorise : $n^2\\left(1-\\tfrac{1}{n}\\right)\\to+\\infty$.</li>
<li>❌ « $(-1)^n$ n’a pas de limite, donc $\\tfrac{(-1)^n}{n}$ non plus » → le quotient a un autre comportement → ✅ $-\\tfrac{1}{n}\\le\\tfrac{(-1)^n}{n}\\le\\tfrac{1}{n}$, et le théorème des gendarmes donne la limite 0.</li>
<li>❌ « $-2<1$, donc $(-2)^n\\to 0$ » → la condition est $-1<q<1$ → ✅ $(-2)^n$ vaut $-2,\\,4,\\,-8,\\,16,\\ldots$ : pas de limite (car $q\\le-1$).</li>
</ul>`,
      recap: `<ul>
<li>$q^n\\to+\\infty$ si $q>1$ ; $q^n\\to 0$ si $-1<q<1$ ; pas de limite si $q\\le-1$.</li>
<li>Somme, produit, quotient : on passe à la limite, sauf pour les formes indéterminées ($\\infty-\\infty$, $0\\times\\infty$, $\\tfrac{\\infty}{\\infty}$, $\\tfrac{0}{0}$).</li>
<li>Forme indéterminée : on factorise le terme dominant.</li>
<li>Comparaison : $u_n\\ge v_n$ et $v_n\\to+\\infty$ donnent $u_n\\to+\\infty$. Gendarmes : $v_n\\le u_n\\le w_n$ avec la même limite $\\ell$ donne $u_n\\to\\ell$.</li>
<li>Une suite croissante et majorée converge.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> resolve an indeterminate form $\\tfrac{\\infty}{\\infty}$ by factoring out the dominant term.</p>
<p><b>Problem.</b> Find the limit of $u_n=\\dfrac{6n^2+n}{2n^2-3}$ as $n\\to+\\infty$.</p>
<ol>
<li>Numerator and denominator both tend to $+\\infty$: this is an indeterminate form, so we cannot conclude directly.</li>
<li>Factor out $n^2$, the dominant term, on top and bottom: $$u_n=\\frac{n^2\\left(6+\\frac{1}{n}\\right)}{n^2\\left(2-\\frac{3}{n^2}\\right)}=\\frac{6+\\frac{1}{n}}{2-\\frac{3}{n^2}}.$$</li>
<li>Cancel $n^2$ (non-zero). Since $\\tfrac{1}{n}\\to 0$ and $\\tfrac{3}{n^2}\\to 0$, the rules for operations give $u_n\\to\\tfrac{6}{2}=3$.</li>
</ol>
<p><b>Check.</b> For $n=1\\,000$: $u_n=\\tfrac{6\\,001\\,000}{1\\,999\\,997}\\approx 3.0006$, close to 3 ✓.</p>`,
      mistakes: `<ul>
<li>❌ $n^2-n$: “$+\\infty-\\infty=0$” → it is an indeterminate form; for $n=100$ we get $9\\,900$ → ✅ factor: $n^2\\left(1-\\tfrac{1}{n}\\right)\\to+\\infty$.</li>
<li>❌ “$(-1)^n$ has no limit, so $\\tfrac{(-1)^n}{n}$ has none either” → the quotient behaves differently → ✅ $-\\tfrac{1}{n}\\le\\tfrac{(-1)^n}{n}\\le\\tfrac{1}{n}$, and the squeeze theorem gives the limit 0.</li>
<li>❌ “$-2<1$, so $(-2)^n\\to 0$” → the condition is $-1<q<1$ → ✅ $(-2)^n$ is $-2,\\,4,\\,-8,\\,16,\\ldots$: no limit (since $q\\le-1$).</li>
</ul>`,
      recap: `<ul>
<li>$q^n\\to+\\infty$ if $q>1$; $q^n\\to 0$ if $-1<q<1$; no limit if $q\\le-1$.</li>
<li>Sum, product, quotient: take limits, except for indeterminate forms ($\\infty-\\infty$, $0\\times\\infty$, $\\tfrac{\\infty}{\\infty}$, $\\tfrac{0}{0}$).</li>
<li>Indeterminate form: factor out the dominant term.</li>
<li>Comparison: $u_n\\ge v_n$ and $v_n\\to+\\infty$ give $u_n\\to+\\infty$. Squeeze: $v_n\\le u_n\\le w_n$ with the same limit $\\ell$ gives $u_n\\to\\ell$.</li>
<li>An increasing, bounded-above sequence converges.</li>
</ul>`,
    },
  },

  'olympiade/equations-fonctionnelles': {
    fr: {
      example: `<p><b>Méthode :</b> se ramener à l’équation de Cauchy par un changement de fonction, puis vérifier.</p>
<p><b>Énoncé.</b> Trouver les fonctions continues $f:\\mathbb{R}\\to\\mathbb{R}$ telles que $f(x+y)=f(x)+f(y)+3xy$.</p>
<ol>
<li>Le terme $3xy$ gêne. On cherche à l’absorber : $(x+y)^2=x^2+2xy+y^2$ contient $2xy$, donc on pose $g(x)=f(x)-\\tfrac32x^2$.</li>
<li>On calcule $$\\begin{aligned}g(x+y)&=f(x)+f(y)+3xy-\\tfrac32(x^2+2xy+y^2)\\\\&=g(x)+g(y).\\end{aligned}$$ Donc $g$ vérifie l’équation de Cauchy.</li>
<li>$g$ est continue, donc $g(x)=cx$ avec $c=g(1)$ (théorème de Cauchy). Ainsi $f(x)=cx+\\tfrac32x^2$.</li>
<li>Vérification (obligatoire) : $f(x+y)=c(x+y)+\\tfrac32(x+y)^2$, et $f(x)+f(y)+3xy=c(x+y)+\\tfrac32x^2+\\tfrac32y^2+3xy$ : les deux sont égaux ✓.</li>
</ol>
<p>Solutions : $f(x)=cx+\\tfrac32x^2$, pour tout réel $c$.</p>`,
      mistakes: `<ul>
<li>❌ « $f(x+y)=f(x)+f(y)$ donc $f(x)=cx$ » sans hypothèse sur $f$ → on ne prouve que $f(q)=qf(1)$ pour $q$ rationnel → ✅ il faut aussi que $f$ soit monotone ou continue pour conclure sur tous les réels.</li>
<li>❌ « $f(0)=0$ donc $c=f(0)$ » → $c$ est la pente, $c=f(1)$ → ✅ $f(x)=3x$ vérifie $f(0)=0$ mais $c=f(1)=3$.</li>
<li>❌ Oublier la vérification : de $f(x)=x+1$ on croit tirer $f(x+y)=f(x)+f(y)$ → $f(1+1)=3$ mais $f(1)+f(1)=4$ → ✅ on remplace la fonction trouvée dans l’équation de départ, et on garde seulement celles qui marchent.</li>
</ul>`,
      recap: `<ul>
<li>Cauchy : $f(x+y)=f(x)+f(y)$ donne $f(0)=0$, $f$ impaire, $f(q)=qf(1)$ pour tout rationnel $q$.</li>
<li>Avec $f$ monotone ou continue : $f(x)=cx$ pour tout réel $x$, avec $c=f(1)$.</li>
<li>Substitutions : essayer $0$, $1$, $y=-x$, $y=1-x$, $y=f(x)\\dots$ pour obtenir parité, injectivité ou un système.</li>
<li>Si un terme gêne, poser $g=f-(\\text{terme connu})$ pour se ramener à un cas connu.</li>
<li>Toujours vérifier à la fin que la fonction trouvée convient.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> reduce to Cauchy’s equation with a change of function, then check.</p>
<p><b>Problem.</b> Find all continuous $f:\\mathbb{R}\\to\\mathbb{R}$ such that $f(x+y)=f(x)+f(y)+3xy$.</p>
<ol>
<li>The term $3xy$ is in the way. We try to absorb it: $(x+y)^2=x^2+2xy+y^2$ contains $2xy$, so we set $g(x)=f(x)-\\tfrac32x^2$.</li>
<li>Compute $$\\begin{aligned}g(x+y)&=f(x)+f(y)+3xy-\\tfrac32(x^2+2xy+y^2)\\\\&=g(x)+g(y).\\end{aligned}$$ So $g$ satisfies Cauchy’s equation.</li>
<li>$g$ is continuous, so $g(x)=cx$ with $c=g(1)$ (Cauchy’s theorem). Hence $f(x)=cx+\\tfrac32x^2$.</li>
<li>Check (compulsory): $f(x+y)=c(x+y)+\\tfrac32(x+y)^2$, and $f(x)+f(y)+3xy=c(x+y)+\\tfrac32x^2+\\tfrac32y^2+3xy$: both are equal ✓.</li>
</ol>
<p>Solutions: $f(x)=cx+\\tfrac32x^2$ for any real $c$.</p>`,
      mistakes: `<ul>
<li>❌ “$f(x+y)=f(x)+f(y)$ so $f(x)=cx$” with no assumption on $f$ → this only proves $f(q)=qf(1)$ for rational $q$ → ✅ $f$ must also be monotone or continuous to conclude for all reals.</li>
<li>❌ “$f(0)=0$ so $c=f(0)$” → $c$ is the slope, $c=f(1)$ → ✅ $f(x)=3x$ has $f(0)=0$ but $c=f(1)=3$.</li>
<li>❌ Skipping the check: believing $f(x)=x+1$ satisfies $f(x+y)=f(x)+f(y)$ → $f(1+1)=3$ but $f(1)+f(1)=4$ → ✅ substitute the function found into the original equation and keep only those that work.</li>
</ul>`,
      recap: `<ul>
<li>Cauchy: $f(x+y)=f(x)+f(y)$ gives $f(0)=0$, $f$ odd, $f(q)=qf(1)$ for every rational $q$.</li>
<li>With $f$ monotone or continuous: $f(x)=cx$ for all real $x$, with $c=f(1)$.</li>
<li>Substitutions: try $0$, $1$, $y=-x$, $y=1-x$, $y=f(x)\\dots$ to get parity, injectivity or a system.</li>
<li>If a term is in the way, set $g=f-(\\text{known term})$ to reach a known case.</li>
<li>Always check at the end that the function found works.</li>
</ul>`,
    },
  },

  'malagasy/diagrama-statistika': {
    fr: {
      example: `<p><b>Méthode :</b> effectif → fréquence → pourcentage → angle du diagramme circulaire.</p>
<p><b>Énoncé.</b> Fruit préféré de 40 élèves : mangue 14, banane 12, ananas 10, pomme 4. Calculer fréquences, pourcentages et angles.</p>
<ol>
<li>Total : $N=14+12+10+4=40$ ✓.</li>
<li>Fréquence $f_i=\\tfrac{n_i}{N}$ : $\\tfrac{14}{40}=0{,}35$ ; $\\tfrac{12}{40}=0{,}3$ ; $\\tfrac{10}{40}=0{,}25$ ; $\\tfrac{4}{40}=0{,}1$.</li>
<li>Pourcentage $=f_i\\times 100$ : $35\\,\\%$, $30\\,\\%$, $25\\,\\%$, $10\\,\\%$.</li>
<li>L’angle est proportionnel à l’effectif : $\\alpha_i=360^\\circ\\times f_i$, soit $126^\\circ$, $108^\\circ$, $90^\\circ$, $36^\\circ$.</li>
</ol>
<p><b>Vérification.</b> Les fréquences : $0{,}35+0{,}3+0{,}25+0{,}1=1$ ✓. Les angles : $126+108+90+36=360^\\circ$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « 14 élèves sur 40, donc 14 % » → l’effectif n’est pas un pourcentage → ✅ $\\tfrac{14}{40}=0{,}35=35\\,\\%$.</li>
<li>❌ « $35\\,\\%$ donc un angle de $35^\\circ$ » → le cercle entier fait $360^\\circ$ et non 100 → ✅ $360^\\circ\\times 0{,}35=126^\\circ$.</li>
<li>❌ Diagramme en barres pour 10 et 12 dont l’axe commence à 8 : les barres mesurent 2 et 4, « le double » → l’axe doit partir de 0 → ✅ la vraie comparaison est $\\tfrac{12}{10}=1{,}2$, soit 20 % de plus.</li>
</ul>`,
      recap: `<ul>
<li>$N=n_1+\\ldots+n_k$ et $f_i=\\tfrac{n_i}{N}$ ; le pourcentage est $f_i\\times 100$.</li>
<li>La somme des fréquences vaut $1$ (100 %).</li>
<li>Diagramme circulaire : $\\alpha_i=360^\\circ\\times f_i$, la somme des angles vaut $360^\\circ$.</li>
<li>Diagramme en barres : hauteur proportionnelle à l’effectif, à condition que l’axe parte de 0.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> isa (effectif) → fréquence → isan-jato → zoro ao amin’ny diagrama boribory.</p>
<p><b>Fanontaniana.</b> Voankazo tiana indrindra amin’ny mpianatra 40 : mangoro 14, akondro 12, mananasy 10, paoma 4. Kajio ny fréquence, ny isan-jato ary ny zoro.</p>
<ol>
<li>Fitambarana : $N=14+12+10+4=40$ ✓.</li>
<li>Fréquence $f_i=\\tfrac{n_i}{N}$ : $\\tfrac{14}{40}=0{,}35$ ; $\\tfrac{12}{40}=0{,}3$ ; $\\tfrac{10}{40}=0{,}25$ ; $\\tfrac{4}{40}=0{,}1$.</li>
<li>Isan-jato $=f_i\\times 100$ : $35\\,\\%$, $30\\,\\%$, $25\\,\\%$, $10\\,\\%$.</li>
<li>Mitovy tahana amin’ny isa ny zoro : $\\alpha_i=360^\\circ\\times f_i$, izany hoe $126^\\circ$, $108^\\circ$, $90^\\circ$, $36^\\circ$.</li>
</ol>
<p><b>Fanamarinana.</b> Fréquence : $0{,}35+0{,}3+0{,}25+0{,}1=1$ ✓. Zoro : $126+108+90+36=360^\\circ$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « 14 amin’ny 40, ka 14 % » → tsy isan-jato ny isa (effectif) → ✅ $\\tfrac{14}{40}=0{,}35=35\\,\\%$.</li>
<li>❌ « $35\\,\\%$, ka zoro $35^\\circ$ » → $360^\\circ$ ny boribory manontolo, fa tsy 100 → ✅ $360^\\circ\\times 0{,}35=126^\\circ$.</li>
<li>❌ Diagrama andry ho an’ny 10 sy 12, manomboka amin’ny 8 ny axe : 2 sy 4 ny andry, « roa heny » → tsy maintsy manomboka amin’ny 0 ny axe → ✅ tena fampitahana : $\\tfrac{12}{10}=1{,}2$, izany hoe 20 % fotsiny.</li>
</ul>`,
      recap: `<ul>
<li>$N=n_1+\\ldots+n_k$ ary $f_i=\\tfrac{n_i}{N}$ ; ny isan-jato dia $f_i\\times 100$.</li>
<li>$1$ (100 %) ny fitambaran’ny fréquence.</li>
<li>Diagrama boribory : $\\alpha_i=360^\\circ\\times f_i$, ary $360^\\circ$ ny fitambaran’ny zoro.</li>
<li>Diagrama andry : mitovy tahana amin’ny isa ny haavo, raha manomboka amin’ny 0 ny axe.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> count → frequency → percentage → pie-chart angle.</p>
<p><b>Problem.</b> Favourite fruit of 40 pupils: mango 14, banana 12, pineapple 10, apple 4. Find the frequencies, percentages and angles.</p>
<ol>
<li>Total: $N=14+12+10+4=40$ ✓.</li>
<li>Frequency $f_i=\\tfrac{n_i}{N}$: $\\tfrac{14}{40}=0.35$; $\\tfrac{12}{40}=0.3$; $\\tfrac{10}{40}=0.25$; $\\tfrac{4}{40}=0.1$.</li>
<li>Percentage $=f_i\\times 100$: $35\\%$, $30\\%$, $25\\%$, $10\\%$.</li>
<li>The angle is proportional to the count: $\\alpha_i=360^\\circ\\times f_i$, that is $126^\\circ$, $108^\\circ$, $90^\\circ$, $36^\\circ$.</li>
</ol>
<p><b>Check.</b> Frequencies: $0.35+0.3+0.25+0.1=1$ ✓. Angles: $126+108+90+36=360^\\circ$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “14 pupils out of 40, so 14%” → a count is not a percentage → ✅ $\\tfrac{14}{40}=0.35=35\\%$.</li>
<li>❌ “$35\\%$ so an angle of $35^\\circ$” → the full circle is $360^\\circ$, not 100 → ✅ $360^\\circ\\times 0.35=126^\\circ$.</li>
<li>❌ Bar chart for 10 and 12 whose axis starts at 8: the bars measure 2 and 4, “twice as tall” → the axis must start at 0 → ✅ the true comparison is $\\tfrac{12}{10}=1.2$, only 20% more.</li>
</ul>`,
      recap: `<ul>
<li>$N=n_1+\\ldots+n_k$ and $f_i=\\tfrac{n_i}{N}$; the percentage is $f_i\\times 100$.</li>
<li>The frequencies add up to $1$ (100%).</li>
<li>Pie chart: $\\alpha_i=360^\\circ\\times f_i$, and the angles add up to $360^\\circ$.</li>
<li>Bar chart: height proportional to the count, provided the axis starts at 0.</li>
</ul>`,
    },
  },

  'olympiade/inegalite-am-gm': {
    fr: {
      example: `<p><b>Méthode :</b> appliquer l’IAG à deux termes dont le produit est constant.</p>
<p><b>Énoncé.</b> Trouver le minimum de $x+\\dfrac{9}{x}$ pour $x>0$.</p>
<ol>
<li>Les deux termes $x$ et $\\tfrac{9}{x}$ sont positifs et leur produit vaut $9$, une constante : l’IAG est adaptée.</li>
<li>$$\\frac{x+\\frac{9}{x}}{2}\\ge\\sqrt{x\\cdot\\frac{9}{x}}=3,$$ donc $x+\\tfrac{9}{x}\\ge 6$.</li>
<li>Égalité si et seulement si $x=\\tfrac{9}{x}$, soit $x^2=9$, donc $x=3$ (car $x>0$). Le minimum est atteint, il vaut donc bien $6$.</li>
</ol>
<p><b>Vérification.</b> $x=3$ : $3+3=6$ ✓. Autres valeurs : $x=1$ donne $10$ et $x=2$ donne $6{,}5$, toutes deux $\\ge 6$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Utiliser $x+\\tfrac{1}{x}\\ge 2$ pour $x=-2$ : $-2-\\tfrac{1}{2}=-2{,}5<2$ → l’IAG exige des nombres positifs → ✅ ne l’appliquer qu’avec $x>0$.</li>
<li>❌ Minimum de $x+\\tfrac{4}{x^2}$ : « $\\ge 2\\sqrt{\\tfrac{4}{x}}$ » → le produit $\\tfrac{4}{x}$ n’est pas constant, on n’obtient pas un nombre → ✅ on découpe $\\tfrac{x}{2}+\\tfrac{x}{2}+\\tfrac{4}{x^2}$, de produit $1$ : $\\ge 3\\sqrt[3]{1}=3$, égalité pour $x=2$.</li>
<li>❌ Minimum de $x+\\tfrac{1}{x}$ pour $x\\ge 2$ : « $2$ » → l’égalité exige $x=1$, qui n’est pas permis → ✅ la valeur $2$ n’est pas atteinte ; le minimum est $2+\\tfrac12=\\tfrac52$, en $x=2$.</li>
</ul>`,
      recap: `<ul>
<li>Pour $a,b\\ge 0$ : $\\tfrac{a+b}{2}\\ge\\sqrt{ab}$, égalité si et seulement si $a=b$.</li>
<li>Pour $a,b,c\\ge 0$ : $\\tfrac{a+b+c}{3}\\ge\\sqrt[3]{abc}$, égalité si et seulement si $a=b=c$.</li>
<li>Méthode : choisir des termes dont le produit est constant (en découpant au besoin).</li>
<li>Toujours vérifier que l’égalité est possible, sinon la borne n’est pas un minimum.</li>
<li>À somme fixée le produit est maximal quand les termes sont égaux ; à produit fixé, la somme est minimale.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> ampiasaina ny IAG amin’ny teny roa izay raikitra ny vokatra.</p>
<p><b>Fanontaniana.</b> Tadiavo ny sanda kely indrindra an’ny $x+\\dfrac{9}{x}$ ho an’ny $x>0$.</p>
<ol>
<li>Positif ny teny roa, $x$ sy $\\tfrac{9}{x}$, ary $9$ ny vokatra, izany hoe raikitra : mety ny IAG.</li>
<li>$$\\frac{x+\\frac{9}{x}}{2}\\ge\\sqrt{x\\cdot\\frac{9}{x}}=3,$$ ka $x+\\tfrac{9}{x}\\ge 6$.</li>
<li>Mitovy raha $x=\\tfrac{9}{x}$ ihany, izany hoe $x^2=9$, ka $x=3$ (satria $x>0$). Tratra ny fitovian’izy ireo, ka ny $6$ no sanda kely indrindra.</li>
</ol>
<p><b>Fanamarinana.</b> $x=3$ : $3+3=6$ ✓. Sanda hafa : $x=1$ dia $10$ ary $x=2$ dia $6{,}5$, samy $\\ge 6$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Ampiasaina ny $x+\\tfrac{1}{x}\\ge 2$ ho an’ny $x=-2$ : $-2-\\tfrac{1}{2}=-2{,}5<2$ → positif ny isa ilaina amin’ny IAG → ✅ ampiasaina ho an’ny $x>0$ ihany.</li>
<li>❌ Sanda kely indrindra an’ny $x+\\tfrac{4}{x^2}$ : « $\\ge 2\\sqrt{\\tfrac{4}{x}}$ » → tsy raikitra ny vokatra $\\tfrac{4}{x}$, ka tsy isa no azo → ✅ zaraina ho $\\tfrac{x}{2}+\\tfrac{x}{2}+\\tfrac{4}{x^2}$, vokatra $1$ : $\\ge 3\\sqrt[3]{1}=3$, mitovy rehefa $x=2$.</li>
<li>❌ Sanda kely indrindra an’ny $x+\\tfrac{1}{x}$ ho an’ny $x\\ge 2$ : « $2$ » → mitaky $x=1$ ny fitovian’izy ireo, ary tsy azo atao izany → ✅ tsy tratra ny $2$ ; ny sanda kely indrindra dia $2+\\tfrac12=\\tfrac52$, rehefa $x=2$.</li>
</ul>`,
      recap: `<ul>
<li>Ho an’ny $a,b\\ge 0$ : $\\tfrac{a+b}{2}\\ge\\sqrt{ab}$, mitovy raha $a=b$ ihany.</li>
<li>Ho an’ny $a,b,c\\ge 0$ : $\\tfrac{a+b+c}{3}\\ge\\sqrt[3]{abc}$, mitovy raha $a=b=c$ ihany.</li>
<li>Fomba : misafidia teny izay raikitra ny vokatra (zarao raha ilaina).</li>
<li>Jereo foana raha azo atao ny fitoviana ; raha tsy izany dia tsy sanda kely indrindra ilay fetra.</li>
<li>Rehefa raikitra ny fitambarana, lehibe indrindra ny vokatra rehefa mitovy ny teny ; rehefa raikitra ny vokatra, kely indrindra ny fitambarana.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> apply AM-GM to two terms whose product is constant.</p>
<p><b>Problem.</b> Find the minimum of $x+\\dfrac{9}{x}$ for $x>0$.</p>
<ol>
<li>Both terms $x$ and $\\tfrac{9}{x}$ are positive and their product is $9$, a constant: AM-GM fits.</li>
<li>$$\\frac{x+\\frac{9}{x}}{2}\\ge\\sqrt{x\\cdot\\frac{9}{x}}=3,$$ so $x+\\tfrac{9}{x}\\ge 6$.</li>
<li>Equality holds if and only if $x=\\tfrac{9}{x}$, i.e. $x^2=9$, so $x=3$ (as $x>0$). The bound is reached, so the minimum really is $6$.</li>
</ol>
<p><b>Check.</b> $x=3$: $3+3=6$ ✓. Other values: $x=1$ gives $10$ and $x=2$ gives $6.5$, both $\\ge 6$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Using $x+\\tfrac{1}{x}\\ge 2$ for $x=-2$: $-2-\\tfrac{1}{2}=-2.5<2$ → AM-GM needs non-negative numbers → ✅ only use it when $x>0$.</li>
<li>❌ Minimum of $x+\\tfrac{4}{x^2}$: “$\\ge 2\\sqrt{\\tfrac{4}{x}}$” → the product $\\tfrac{4}{x}$ is not constant, so no number comes out → ✅ split into $\\tfrac{x}{2}+\\tfrac{x}{2}+\\tfrac{4}{x^2}$, with product $1$: $\\ge 3\\sqrt[3]{1}=3$, equality at $x=2$.</li>
<li>❌ Minimum of $x+\\tfrac{1}{x}$ for $x\\ge 2$: “$2$” → equality needs $x=1$, which is not allowed → ✅ $2$ is never reached; the minimum is $2+\\tfrac12=\\tfrac52$, at $x=2$.</li>
</ul>`,
      recap: `<ul>
<li>For $a,b\\ge 0$: $\\tfrac{a+b}{2}\\ge\\sqrt{ab}$, with equality if and only if $a=b$.</li>
<li>For $a,b,c\\ge 0$: $\\tfrac{a+b+c}{3}\\ge\\sqrt[3]{abc}$, with equality if and only if $a=b=c$.</li>
<li>Method: choose terms whose product is constant (split terms if needed).</li>
<li>Always check that equality is possible; otherwise the bound is not a minimum.</li>
<li>For a fixed sum the product is largest when the terms are equal; for a fixed product the sum is smallest.</li>
</ul>`,
    },
  },
};
