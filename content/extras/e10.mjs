export default {
  'malagasy/isan-jato': {
    fr: {
      example: `<p><b>Méthode : composer deux évolutions avec les coefficients multiplicateurs.</b></p>
<p>Un téléphone coûte 80 000 Ar. Le magasin fait une remise de 10 %, puis une seconde remise de 5 % sur le prix déjà réduit. Quel est le prix final ?</p>
<ol>
<li>Une baisse de 10 % multiplie par $1-\\tfrac{10}{100}=0{,}9$ : c’est le coefficient de la première remise.</li>
<li>Une baisse de 5 % multiplie par $0{,}95$.</li>
<li>Deux évolutions successives se composent en multipliant les coefficients (théorème 2) :</li>
</ol>
$$\\begin{aligned}k&=0{,}9\\times 0{,}95\\\\ &=0{,}855\\,.\\end{aligned}$$
<ol start="4">
<li>Prix final : $80\\,000\\times 0{,}855=68\\,400$ Ar.</li>
<li>Remise totale : $1-0{,}855=0{,}145$, soit $14{,}5\\,\\%$ (et non 15 %).</li>
</ol>
<p><b>Vérification :</b> $80\\,000\\times 0{,}9=72\\,000$ puis $72\\,000\\times 0{,}95=68\\,400$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $+20\\,\\%$ puis $-20\\,\\%$ : on revient au prix de départ » → le second pourcentage porte sur le nouveau prix, pas sur l’ancien : $1{,}2\\times 0{,}8=0{,}96$ ✅ soit $-4\\,\\%$.</li>
<li>❌ « Après une hausse de 20 %, le prix est 36 000 Ar, donc l’ancien est $36\\,000-20\\,\\%$ » → les 20 % se calculent sur l’ancien prix ✅ ancien prix $=\\dfrac{36\\,000}{1{,}2}=30\\,000$ Ar.</li>
<li>❌ « 200 000 Ar à 5 % pendant 2 ans : $200\\,000\\times 1{,}05\\times 2=420\\,000$ » → on multiplie deux fois par $1{,}05$, on ne multiplie pas par 2 ✅ $200\\,000\\times 1{,}05^2=220\\,500$ Ar.</li>
</ul>`,
      recap: `<ul>
<li>Hausse de $p$ % : coefficient $1+\\tfrac{p}{100}$. Baisse de $p$ % : coefficient $1-\\tfrac{p}{100}$.</li>
<li>Deux évolutions successives : on multiplie les coefficients (on n’additionne pas les pourcentages).</li>
<li>Pour retrouver le prix de départ, on divise par le coefficient.</li>
<li>Intérêts composés : $C\\left(1+\\tfrac{t}{100}\\right)^n$ après $n$ ans.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : ampitomboy ny koeffisiana mpampitombo rehefa misesy roa misesy.</b></p>
<p>Telefaona iray dia 80 000 Ar. Mihena 10 % ny vidiny, avy eo mihena 5 % indray ny vidiny efa nihena. Ohatrinona ny vidiny farany ?</p>
<ol>
<li>Ny fihenana 10 % dia mampitombo amin’ny $1-\\tfrac{10}{100}=0{,}9$.</li>
<li>Ny fihenana 5 % dia mampitombo amin’ny $0{,}95$.</li>
<li>Ny fiovana roa mifanesy dia mampitombo ny koeffisiana (teorema 2) :</li>
</ol>
$$\\begin{aligned}k&=0{,}9\\times 0{,}95\\\\ &=0{,}855\\,.\\end{aligned}$$
<ol start="4">
<li>Vidiny farany : $80\\,000\\times 0{,}855=68\\,400$ Ar.</li>
<li>Fihenam-bidy rehetra : $1-0{,}855=0{,}145$, izany hoe $14{,}5\\,\\%$ (fa tsy 15 %).</li>
</ol>
<p><b>Fanamarinana :</b> $80\\,000\\times 0{,}9=72\\,000$, avy eo $72\\,000\\times 0{,}95=68\\,400$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $+20\\,\\%$ avy eo $-20\\,\\%$ : miverina amin’ny vidiny voalohany » → ny 20 % faharoa dia alaina amin’ny vidiny vaovao, tsy ny taloha : $1{,}2\\times 0{,}8=0{,}96$ ✅ izany hoe $-4\\,\\%$.</li>
<li>❌ « Aorian’ny fiakarana 20 %, 36 000 Ar ny vidiny, ka ny taloha dia $36\\,000-20\\,\\%$ » → ny 20 % dia alaina amin’ny vidiny taloha ✅ taloha $=\\dfrac{36\\,000}{1{,}2}=30\\,000$ Ar.</li>
<li>❌ « 200 000 Ar amin’ny 5 % nandritra ny 2 taona : $200\\,000\\times 1{,}05\\times 2=420\\,000$ » → ampitomboina indroa amin’ny $1{,}05$, fa tsy amin’ny 2 ✅ $200\\,000\\times 1{,}05^2=220\\,500$ Ar.</li>
</ul>`,
      recap: `<ul>
<li>Fiakarana $p$ % : koeffisiana $1+\\tfrac{p}{100}$. Fihenana $p$ % : koeffisiana $1-\\tfrac{p}{100}$.</li>
<li>Fiovana roa mifanesy : ampitomboy ny koeffisiana (aza ampiana ny isan-jato).</li>
<li>Hitadiavana ny vidiny taloha : zaraina amin’ny koeffisiana.</li>
<li>Zanabola mitambatra : $C\\left(1+\\tfrac{t}{100}\\right)^n$ aorian’ny $n$ taona.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: combine two changes using multipliers.</b></p>
<p>A phone costs 80 000 Ar. The shop takes 10% off, then a further 5% off the already reduced price. What is the final price?</p>
<ol>
<li>A 10% decrease multiplies by $1-\\tfrac{10}{100}=0.9$.</li>
<li>A 5% decrease multiplies by $0.95$.</li>
<li>Successive changes combine by multiplying the multipliers (theorem 2):</li>
</ol>
$$\\begin{aligned}k&=0.9\\times 0.95\\\\ &=0.855\\,.\\end{aligned}$$
<ol start="4">
<li>Final price: $80\\,000\\times 0.855=68\\,400$ Ar.</li>
<li>Total discount: $1-0.855=0.145$, that is $14.5\\%$ (not 15%).</li>
</ol>
<p><b>Check:</b> $80\\,000\\times 0.9=72\\,000$, then $72\\,000\\times 0.95=68\\,400$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$+20\\%$ then $-20\\%$ brings us back to the start” → the second percentage is taken on the new price, not the old one: $1.2\\times 0.8=0.96$ ✅ a $4\\%$ decrease.</li>
<li>❌ “After a 20% rise the price is 36 000 Ar, so the old price is $36\\,000-20\\%$” → the 20% is taken on the old price ✅ old price $=\\dfrac{36\\,000}{1.2}=30\\,000$ Ar.</li>
<li>❌ “200 000 Ar at 5% for 2 years: $200\\,000\\times 1.05\\times 2=420\\,000$” → we multiply by $1.05$ twice, not by 2 ✅ $200\\,000\\times 1.05^2=220\\,500$ Ar.</li>
</ul>`,
      recap: `<ul>
<li>Increase of $p$%: multiplier $1+\\tfrac{p}{100}$. Decrease of $p$%: multiplier $1-\\tfrac{p}{100}$.</li>
<li>Successive changes: multiply the multipliers (never add the percentages).</li>
<li>To find the starting value, divide by the multiplier.</li>
<li>Compound interest: $C\\left(1+\\tfrac{t}{100}\\right)^n$ after $n$ years.</li>
</ul>`
    }
  },

  'ib/ib-exponential': {
    fr: {
      example: `<p><b>Méthode : isoler la puissance, puis prendre le logarithme.</b></p>
<p>Une voiture achetée 12 000 perd 10 % de sa valeur par an : $V=12\\,000\\times 0{,}9^{t}$ ($t$ en années). Quand vaut-elle 7 000 ?</p>
<ol>
<li>On écrit l’équation $12\\,000\\times 0{,}9^{t}=7\\,000$.</li>
<li>On isole la puissance en divisant par $12\\,000$ : $0{,}9^{t}=\\tfrac{7}{12}$.</li>
<li>L’inconnue est en exposant : on prend $\\ln$ des deux membres et on utilise $\\ln(b^{t})=t\\ln b$.</li>
</ol>
$$\\begin{aligned}t\\ln 0{,}9&=\\ln\\tfrac{7}{12}\\\\ t&=\\dfrac{\\ln(7/12)}{\\ln 0{,}9}\\\\ &=\\dfrac{-0{,}5390}{-0{,}10536}\\\\ &\\approx 5{,}12\\,.\\end{aligned}$$
<p>Les deux logarithmes sont négatifs (nombres inférieurs à 1), donc le quotient est positif.</p>
<p><b>Vérification :</b> $12\\,000\\times 0{,}9^{5{,}12}\\approx 7\\,000$ ✓. Environ 5,12 ans.</p>`,
      mistakes: `<ul>
<li>❌ $\\ln(2+3)=\\ln 2+\\ln 3$ → le logarithme transforme les produits en sommes, pas les sommes ✅ $\\ln 2+\\ln 3=\\ln 6$, alors que $\\ln(2+3)=\\ln 5$.</li>
<li>❌ « $5\\times 3^{x}=200$ donc $15^{x}=200$ » → la base 3 est seule à porter l’exposant ✅ $3^{x}=40$, puis $x=\\dfrac{\\ln 40}{\\ln 3}\\approx 3{,}36$.</li>
<li>❌ $\\dfrac{\\ln 8}{\\ln 2}=\\ln\\tfrac{8}{2}=\\ln 4$ → un quotient de logarithmes n’est pas le logarithme d’un quotient ✅ $\\dfrac{\\ln 8}{\\ln 2}=\\log_2 8=3$.</li>
</ul>`,
      recap: `<ul>
<li>$f(x)=ab^{x}$ : $f(0)=a$, on multiplie par $b$ quand $x$ augmente de 1, et $f(x)>0$.</li>
<li>$\\log_b(mn)=\\log_b m+\\log_b n$ ; $\\log_b(m^{k})=k\\log_b m$ ; $\\log_b m=\\dfrac{\\ln m}{\\ln b}$.</li>
<li>Équation $ab^{x}=c$ : isoler $b^{x}$, puis $x=\\dfrac{\\ln(c/a)}{\\ln b}$.</li>
<li>Doublement : $T=\\dfrac{\\ln 2}{\\ln b}$ ; toujours vérifier le domaine ($\\log$ d’un nombre $>0$).</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: isolate the power, then take logarithms.</b></p>
<p>A car bought for 12 000 loses 10% of its value each year: $V=12\\,000\\times 0.9^{t}$ ($t$ in years). When is it worth 7 000?</p>
<ol>
<li>Write the equation $12\\,000\\times 0.9^{t}=7\\,000$.</li>
<li>Isolate the power by dividing by $12\\,000$: $0.9^{t}=\\tfrac{7}{12}$.</li>
<li>The unknown is in the exponent, so take $\\ln$ of both sides and use $\\ln(b^{t})=t\\ln b$.</li>
</ol>
$$\\begin{aligned}t\\ln 0.9&=\\ln\\tfrac{7}{12}\\\\ t&=\\dfrac{\\ln(7/12)}{\\ln 0.9}\\\\ &=\\dfrac{-0.5390}{-0.10536}\\\\ &\\approx 5.12\\,.\\end{aligned}$$
<p>Both logarithms are negative (numbers below 1), so the quotient is positive.</p>
<p><b>Check:</b> $12\\,000\\times 0.9^{5.12}\\approx 7\\,000$ ✓. About 5.12 years.</p>`,
      mistakes: `<ul>
<li>❌ $\\ln(2+3)=\\ln 2+\\ln 3$ → logarithms turn products into sums, not sums ✅ $\\ln 2+\\ln 3=\\ln 6$, whereas $\\ln(2+3)=\\ln 5$.</li>
<li>❌ “$5\\times 3^{x}=200$ so $15^{x}=200$” → only the 3 carries the exponent ✅ $3^{x}=40$, then $x=\\dfrac{\\ln 40}{\\ln 3}\\approx 3.36$.</li>
<li>❌ $\\dfrac{\\ln 8}{\\ln 2}=\\ln\\tfrac{8}{2}=\\ln 4$ → a quotient of logarithms is not the logarithm of a quotient ✅ $\\dfrac{\\ln 8}{\\ln 2}=\\log_2 8=3$.</li>
</ul>`,
      recap: `<ul>
<li>$f(x)=ab^{x}$: $f(0)=a$, the value is multiplied by $b$ when $x$ goes up by 1, and $f(x)>0$.</li>
<li>$\\log_b(mn)=\\log_b m+\\log_b n$; $\\log_b(m^{k})=k\\log_b m$; $\\log_b m=\\dfrac{\\ln m}{\\ln b}$.</li>
<li>Equation $ab^{x}=c$: isolate $b^{x}$, then $x=\\dfrac{\\ln(c/a)}{\\ln b}$.</li>
<li>Doubling time: $T=\\dfrac{\\ln 2}{\\ln b}$; always check the domain (the log of a number $>0$).</li>
</ul>`
    }
  },

  'malagasy/exponentielle-logarithme-mg': {
    fr: {
      example: `<p><b>Méthode : poser $X=\\exp(x)$ pour se ramener à une équation du second degré.</b></p>
<p>Résoudre $\\exp(2x)-3\\exp(x)+2=0$.</p>
<ol>
<li>On a $\\exp(2x)=\\exp(x+x)=\\left(\\exp(x)\\right)^2$ (théorème 1). Posons $X=\\exp(x)$ : l’équation devient $X^2-3X+2=0$.</li>
<li>Factorisons : $(X-1)(X-2)=0$, donc $X=1$ ou $X=2$.</li>
<li>Les deux valeurs sont $>0$, donc acceptables (car $\\exp(x)>0$). On revient à $x$ avec $\\ln$ :</li>
</ol>
$$\\begin{aligned}\\exp(x)=1&\\Leftrightarrow x=\\ln 1=0\\,,\\\\ \\exp(x)=2&\\Leftrightarrow x=\\ln 2\\,.\\end{aligned}$$
<p><b>Vérification :</b> pour $x=\\ln 2$, $\\exp(2\\ln 2)=4$ et $4-3\\times 2+2=0$ ✓ ; pour $x=0$ : $1-3+2=0$ ✓. Solutions : $0$ et $\\ln 2$.</p>`,
      mistakes: `<ul>
<li>❌ $\\exp(a+b)=\\exp(a)+\\exp(b)$ → avec $a=b=0$ on aurait $1=2$ ✅ $\\exp(a+b)=\\exp(a)\\cdot\\exp(b)$.</li>
<li>❌ $\\ln(a+b)=\\ln a+\\ln b$ → avec $a=b=1$ : $\\ln 2\\ne 0$ ✅ $\\ln a+\\ln b=\\ln(ab)$ ; il n’y a pas de formule simple pour $\\ln(a+b)$.</li>
<li>❌ « $\\exp(x)=-2$ donc $x=\\ln(-2)$ » → $\\exp(x)>0$ et $\\ln$ n’est défini que sur $]0\\,;+\\infty[$ ✅ l’équation n’a aucune solution.</li>
</ul>`,
      recap: `<ul>
<li>$\\exp'=\\exp$, $\\exp(0)=1$, $\\exp(x)>0$, $\\exp$ est croissante.</li>
<li>$\\exp(a+b)=\\exp(a)\\exp(b)$ ; $\\ln(ab)=\\ln a+\\ln b$ ; $\\ln'(x)=\\dfrac1x$.</li>
<li>$\\ln$ est la réciproque de $\\exp$ : $\\exp(x)=c\\Leftrightarrow x=\\ln c$ (pour $c>0$).</li>
<li>Méthode : poser $X=\\exp(x)$, résoudre, garder seulement $X>0$, revenir à $x$ avec $\\ln$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : atao $X=\\exp(x)$ mba hahatonga ny équation ho degré faharoa.</b></p>
<p>Vahaolano : $\\exp(2x)-3\\exp(x)+2=0$.</p>
<ol>
<li>$\\exp(2x)=\\exp(x+x)=\\left(\\exp(x)\\right)^2$ (teorema 1). Atao $X=\\exp(x)$ : ho $X^2-3X+2=0$ ny équation.</li>
<li>Atao factor : $(X-1)(X-2)=0$, ka $X=1$ na $X=2$.</li>
<li>Tsara roa ireo (satria $\\exp(x)>0$), ka azo ekena. Miverina amin’ny $x$ amin’ny $\\ln$ :</li>
</ol>
$$\\begin{aligned}\\exp(x)=1&\\Leftrightarrow x=\\ln 1=0\\,,\\\\ \\exp(x)=2&\\Leftrightarrow x=\\ln 2\\,.\\end{aligned}$$
<p><b>Fanamarinana :</b> raha $x=\\ln 2$, $\\exp(2\\ln 2)=4$ ary $4-3\\times 2+2=0$ ✓ ; raha $x=0$ : $1-3+2=0$ ✓. Vahaolana : $0$ sy $\\ln 2$.</p>`,
      mistakes: `<ul>
<li>❌ $\\exp(a+b)=\\exp(a)+\\exp(b)$ → raha $a=b=0$ dia ho $1=2$ ✅ $\\exp(a+b)=\\exp(a)\\cdot\\exp(b)$.</li>
<li>❌ $\\ln(a+b)=\\ln a+\\ln b$ → raha $a=b=1$ : $\\ln 2\\ne 0$ ✅ $\\ln a+\\ln b=\\ln(ab)$ ; tsy misy fomba tsotra ho an’ny $\\ln(a+b)$.</li>
<li>❌ « $\\exp(x)=-2$ ka $x=\\ln(-2)$ » → $\\exp(x)>0$ ary ny $\\ln$ dia voafaritra ho an’ny isa tsara ihany ✅ tsy misy vahaolana ny équation.</li>
</ul>`,
      recap: `<ul>
<li>$\\exp'=\\exp$, $\\exp(0)=1$, $\\exp(x)>0$, mitombo ny $\\exp$.</li>
<li>$\\exp(a+b)=\\exp(a)\\exp(b)$ ; $\\ln(ab)=\\ln a+\\ln b$ ; $\\ln'(x)=\\dfrac1x$.</li>
<li>Ny $\\ln$ no mifamadika amin’ny $\\exp$ : $\\exp(x)=c\\Leftrightarrow x=\\ln c$ (raha $c>0$).</li>
<li>Fomba : atao $X=\\exp(x)$, vahaolana, tazony ny $X>0$ ihany, miverina amin’ny $x$ amin’ny $\\ln$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: set $X=\\exp(x)$ to reduce to a quadratic equation.</b></p>
<p>Solve $\\exp(2x)-3\\exp(x)+2=0$.</p>
<ol>
<li>We have $\\exp(2x)=\\exp(x+x)=\\left(\\exp(x)\\right)^2$ (theorem 1). Let $X=\\exp(x)$: the equation becomes $X^2-3X+2=0$.</li>
<li>Factorise: $(X-1)(X-2)=0$, so $X=1$ or $X=2$.</li>
<li>Both values are $>0$, so they are acceptable (since $\\exp(x)>0$). Go back to $x$ with $\\ln$:</li>
</ol>
$$\\begin{aligned}\\exp(x)=1&\\Leftrightarrow x=\\ln 1=0\\,,\\\\ \\exp(x)=2&\\Leftrightarrow x=\\ln 2\\,.\\end{aligned}$$
<p><b>Check:</b> for $x=\\ln 2$, $\\exp(2\\ln 2)=4$ and $4-3\\times 2+2=0$ ✓; for $x=0$: $1-3+2=0$ ✓. Solutions: $0$ and $\\ln 2$.</p>`,
      mistakes: `<ul>
<li>❌ $\\exp(a+b)=\\exp(a)+\\exp(b)$ → with $a=b=0$ this would give $1=2$ ✅ $\\exp(a+b)=\\exp(a)\\cdot\\exp(b)$.</li>
<li>❌ $\\ln(a+b)=\\ln a+\\ln b$ → with $a=b=1$: $\\ln 2\\ne 0$ ✅ $\\ln a+\\ln b=\\ln(ab)$; there is no simple formula for $\\ln(a+b)$.</li>
<li>❌ “$\\exp(x)=-2$ so $x=\\ln(-2)$” → $\\exp(x)>0$ and $\\ln$ is only defined on $]0\\,;+\\infty[$ ✅ the equation has no solution.</li>
</ul>`,
      recap: `<ul>
<li>$\\exp'=\\exp$, $\\exp(0)=1$, $\\exp(x)>0$, and $\\exp$ is increasing.</li>
<li>$\\exp(a+b)=\\exp(a)\\exp(b)$; $\\ln(ab)=\\ln a+\\ln b$; $\\ln'(x)=\\dfrac1x$.</li>
<li>$\\ln$ is the inverse of $\\exp$: $\\exp(x)=c\\Leftrightarrow x=\\ln c$ (for $c>0$).</li>
<li>Method: set $X=\\exp(x)$, solve, keep only $X>0$, return to $x$ with $\\ln$.</li>
</ul>`
    }
  },

  'malagasy/herin-isa-fototra': {
    fr: {
      example: `<p><b>Méthode : extraire les carrés parfaits sous la racine.</b></p>
<p>Simplifier $\\sqrt{72}+\\sqrt{18}$.</p>
<ol>
<li>On cherche le plus grand carré parfait qui divise chaque nombre : $72=36\\times 2$ et $18=9\\times 2$.</li>
<li>On utilise $\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$ (théorème 2), pour sortir les racines exactes :</li>
</ol>
$$\\begin{aligned}\\sqrt{72}&=\\sqrt{36}\\times\\sqrt2=6\\sqrt2\\,,\\\\ \\sqrt{18}&=\\sqrt{9}\\times\\sqrt2=3\\sqrt2\\,.\\end{aligned}$$
<ol start="3">
<li>Les deux termes ont maintenant le même facteur $\\sqrt2$, comme $6a+3a=9a$ : $6\\sqrt2+3\\sqrt2=9\\sqrt2$.</li>
</ol>
<p><b>Vérification :</b> $\\sqrt{72}\\approx 8{,}485$ et $\\sqrt{18}\\approx 4{,}243$, somme $\\approx 12{,}728$ ; $9\\sqrt2\\approx 9\\times 1{,}4142=12{,}728$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $2^3\\times 2^2=4^5$ → on additionne les exposants sans changer la base ✅ $2^3\\times 2^2=2^5=32$.</li>
<li>❌ $-5^2$ ou $(-5)^2=-25$ → un carré n’est jamais négatif : $(-5)\\times(-5)=+25$ ✅ $(-5)^2=25$ (en revanche $-5^2=-25$, car l’exposant ne porte que sur 5).</li>
<li>❌ $\\sqrt{9+16}=\\sqrt9+\\sqrt{16}=7$ → la racine ne se distribue pas sur une somme ✅ $\\sqrt{9+16}=\\sqrt{25}=5$.</li>
</ul>`,
      recap: `<ul>
<li>$a^m\\cdot a^n=a^{m+n}$ ; $(a^m)^n=a^{mn}$ ; $(ab)^n=a^nb^n$ ; $\\dfrac{a^m}{a^n}=a^{m-n}$ ; $a^0=1$.</li>
<li>$\\sqrt a$ est le nombre positif dont le carré est $a$ : $(\\sqrt a)^2=a$.</li>
<li>$\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$, mais $\\sqrt{a+b}\\ne\\sqrt a+\\sqrt b$.</li>
<li>$\\sqrt2$ n’est pas une fraction (preuve par l’absurde).</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : esory ao ambanin’ny fototra efamira ny efamira tonga lafatra.</b></p>
<p>Ataovy tsotra : $\\sqrt{72}+\\sqrt{18}$.</p>
<ol>
<li>Tadiavo ny efamira tonga lafatra lehibe indrindra mizara ny isa tsirairay : $72=36\\times 2$ ary $18=9\\times 2$.</li>
<li>Ampiasao ny $\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$ (teorema 2) :</li>
</ol>
$$\\begin{aligned}\\sqrt{72}&=\\sqrt{36}\\times\\sqrt2=6\\sqrt2\\,,\\\\ \\sqrt{18}&=\\sqrt{9}\\times\\sqrt2=3\\sqrt2\\,.\\end{aligned}$$
<ol start="3">
<li>Samy manana $\\sqrt2$ ny andininy roa, tahaka ny $6a+3a=9a$ : $6\\sqrt2+3\\sqrt2=9\\sqrt2$.</li>
</ol>
<p><b>Fanamarinana :</b> $\\sqrt{72}\\approx 8{,}485$ ary $\\sqrt{18}\\approx 4{,}243$, fitambarana $\\approx 12{,}728$ ; $9\\sqrt2\\approx 9\\times 1{,}4142=12{,}728$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $2^3\\times 2^2=4^5$ → ampiana ny herin’isa, fa tsy miova ny fototra ✅ $2^3\\times 2^2=2^5=32$.</li>
<li>❌ $(-5)^2=-25$ → tsy mety ho ratsy ny efamira : $(-5)\\times(-5)=+25$ ✅ $(-5)^2=25$ (fa $-5^2=-25$, satria ny 5 ihany no misy ny herin’isa).</li>
<li>❌ $\\sqrt{9+16}=\\sqrt9+\\sqrt{16}=7$ → tsy azo zaraina amin’ny fitambarana ny fototra efamira ✅ $\\sqrt{9+16}=\\sqrt{25}=5$.</li>
</ul>`,
      recap: `<ul>
<li>$a^m\\cdot a^n=a^{m+n}$ ; $(a^m)^n=a^{mn}$ ; $(ab)^n=a^nb^n$ ; $\\dfrac{a^m}{a^n}=a^{m-n}$ ; $a^0=1$.</li>
<li>$\\sqrt a$ dia ny isa tsy ratsy izay ny efamirany dia $a$ : $(\\sqrt a)^2=a$.</li>
<li>$\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$, fa $\\sqrt{a+b}\\ne\\sqrt a+\\sqrt b$.</li>
<li>Tsy fraction ny $\\sqrt2$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: pull perfect squares out of the root.</b></p>
<p>Simplify $\\sqrt{72}+\\sqrt{18}$.</p>
<ol>
<li>Find the largest perfect square dividing each number: $72=36\\times 2$ and $18=9\\times 2$.</li>
<li>Use $\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$ (theorem 2) to take out the exact roots:</li>
</ol>
$$\\begin{aligned}\\sqrt{72}&=\\sqrt{36}\\times\\sqrt2=6\\sqrt2\\,,\\\\ \\sqrt{18}&=\\sqrt{9}\\times\\sqrt2=3\\sqrt2\\,.\\end{aligned}$$
<ol start="3">
<li>Both terms now share the factor $\\sqrt2$, just like $6a+3a=9a$: $6\\sqrt2+3\\sqrt2=9\\sqrt2$.</li>
</ol>
<p><b>Check:</b> $\\sqrt{72}\\approx 8.485$ and $\\sqrt{18}\\approx 4.243$, sum $\\approx 12.728$; $9\\sqrt2\\approx 9\\times 1.4142=12.728$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $2^3\\times 2^2=4^5$ → we add the exponents and keep the same base ✅ $2^3\\times 2^2=2^5=32$.</li>
<li>❌ $(-5)^2=-25$ → a square is never negative: $(-5)\\times(-5)=+25$ ✅ $(-5)^2=25$ (whereas $-5^2=-25$, because the exponent applies only to 5).</li>
<li>❌ $\\sqrt{9+16}=\\sqrt9+\\sqrt{16}=7$ → a root does not split over a sum ✅ $\\sqrt{9+16}=\\sqrt{25}=5$.</li>
</ul>`,
      recap: `<ul>
<li>$a^m\\cdot a^n=a^{m+n}$; $(a^m)^n=a^{mn}$; $(ab)^n=a^nb^n$; $\\dfrac{a^m}{a^n}=a^{m-n}$; $a^0=1$.</li>
<li>$\\sqrt a$ is the non-negative number whose square is $a$: $(\\sqrt a)^2=a$.</li>
<li>$\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$, but $\\sqrt{a+b}\\ne\\sqrt a+\\sqrt b$.</li>
<li>$\\sqrt2$ is not a fraction (proof by contradiction).</li>
</ul>`
    }
  },

  'francais/trigonometrie-triangle-rectangle': {
    fr: {
      example: `<p><b>Méthode : choisir le bon rapport (SOH-CAH-TOA, ici « sinus »).</b></p>
<p>Une échelle de $6\\ \\text{m}$ est appuyée contre un mur et fait un angle de $70^\\circ$ avec le sol. À quelle hauteur touche-t-elle le mur ? À quelle distance du mur est son pied ?</p>
<ol>
<li>Le triangle est rectangle (mur et sol). L’échelle est l’hypoténuse : $6$. La hauteur cherchée $h$ est le côté opposé à l’angle de $70^\\circ$.</li>
<li>On connaît l’hypoténuse et on cherche l’opposé : le rapport qui relie ces deux côtés est le sinus.</li>
</ol>
$$\\begin{aligned}\\sin 70^\\circ&=\\dfrac{h}{6}\\\\ h&=6\\sin 70^\\circ\\approx 5{,}64\\ \\text{m}\\,.\\end{aligned}$$
<ol start="3">
<li>Le pied est le côté adjacent : $d=6\\cos 70^\\circ\\approx 2{,}05\\ \\text{m}$.</li>
</ol>
<p><b>Vérification par Pythagore :</b> $5{,}638^2+2{,}052^2\\approx 31{,}79+4{,}21=36=6^2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $\\sin A=\\dfrac{\\text{adjacent}}{\\text{hypoténuse}}$ » → c’est la définition du cosinus ✅ $\\sin A=\\dfrac{\\text{opposé}}{\\text{hypoténuse}}$ ; avant de calculer, repérer l’hypoténuse puis l’opposé et l’adjacent <em>par rapport à l’angle</em>.</li>
<li>❌ « $\\tan x=\\dfrac34$ donc $x=0{,}75^\\circ$ » → $0{,}75$ est la valeur de la tangente, pas l’angle ✅ $x=\\tan^{-1}(0{,}75)\\approx 36{,}9^\\circ$.</li>
<li>❌ « $\\sin A+\\cos A=1$ » → pour $A=30^\\circ$ : $0{,}5+0{,}866\\ne 1$ ✅ ce sont les <em>carrés</em> : $\\cos^2A+\\sin^2A=1$.</li>
</ul>`,
      recap: `<ul>
<li>$\\cos A=\\dfrac{\\text{adjacent}}{\\text{hypoténuse}}$, $\\sin A=\\dfrac{\\text{opposé}}{\\text{hypoténuse}}$, $\\tan A=\\dfrac{\\text{opposé}}{\\text{adjacent}}$.</li>
<li>Ces rapports ne dépendent que de l’angle, pas de la taille du triangle.</li>
<li>$\\tan A=\\dfrac{\\sin A}{\\cos A}$ et $\\cos^2A+\\sin^2A=1$.</li>
<li>Méthode : nommer les côtés par rapport à l’angle, choisir le rapport, résoudre ; calculatrice en mode degrés.</li>
<li>Pour trouver un angle, utiliser $\\sin^{-1}$, $\\cos^{-1}$ ou $\\tan^{-1}$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: choose the right ratio (here the sine).</b></p>
<p>A $6\\ \\text{m}$ ladder leans against a wall and makes an angle of $70^\\circ$ with the ground. How high up the wall does it reach? How far is its foot from the wall?</p>
<ol>
<li>The triangle is right-angled (wall and ground). The ladder is the hypotenuse: $6$. The height $h$ is the side opposite the $70^\\circ$ angle.</li>
<li>We know the hypotenuse and want the opposite side: the ratio linking them is the sine.</li>
</ol>
$$\\begin{aligned}\\sin 70^\\circ&=\\dfrac{h}{6}\\\\ h&=6\\sin 70^\\circ\\approx 5.64\\ \\text{m}\\,.\\end{aligned}$$
<ol start="3">
<li>The foot is the adjacent side: $d=6\\cos 70^\\circ\\approx 2.05\\ \\text{m}$.</li>
</ol>
<p><b>Check with Pythagoras:</b> $5.638^2+2.052^2\\approx 31.79+4.21=36=6^2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$\\sin A=\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$” → that is the definition of cosine ✅ $\\sin A=\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$; first find the hypotenuse, then the opposite and adjacent sides <em>relative to the angle</em>.</li>
<li>❌ “$\\tan x=\\dfrac34$ so $x=0.75^\\circ$” → $0.75$ is the value of the tangent, not the angle ✅ $x=\\tan^{-1}(0.75)\\approx 36.9^\\circ$.</li>
<li>❌ “$\\sin A+\\cos A=1$” → for $A=30^\\circ$: $0.5+0.866\\ne 1$ ✅ it is the <em>squares</em>: $\\cos^2A+\\sin^2A=1$.</li>
</ul>`,
      recap: `<ul>
<li>$\\cos A=\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$, $\\sin A=\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$, $\\tan A=\\dfrac{\\text{opposite}}{\\text{adjacent}}$.</li>
<li>These ratios depend only on the angle, not on the size of the triangle.</li>
<li>$\\tan A=\\dfrac{\\sin A}{\\cos A}$ and $\\cos^2A+\\sin^2A=1$.</li>
<li>Method: label the sides relative to the angle, choose the ratio, solve; calculator in degree mode.</li>
<li>To find an angle, use $\\sin^{-1}$, $\\cos^{-1}$ or $\\tan^{-1}$.</li>
</ul>`
    }
  },

  'malagasy/statistika': {
    fr: {
      example: `<p><b>Méthode : ranger les données, puis lire moyenne, médiane, mode et étendue.</b></p>
<p>Six élèves ont obtenu ces notes : 9, 5, 14, 7, 9, 6. Calculer les quatre indicateurs.</p>
<ol>
<li>On range par ordre croissant (indispensable pour la médiane) : 5, 6, 7, 9, 9, 14.</li>
<li>Moyenne : somme $=5+6+7+9+9+14=50$, donc $m=\\dfrac{50}{6}\\approx 8{,}33$.</li>
<li>Médiane : $n=6$ est pair, on fait la moyenne des 3<sup>e</sup> et 4<sup>e</sup> valeurs : $\\dfrac{7+9}{2}=8$.</li>
<li>Mode : 9, la valeur la plus fréquente (2 fois).</li>
<li>Étendue : $14-5=9$.</li>
</ol>
<p><b>Vérification :</b> la somme des écarts à la moyenne doit valoir 0, c’est-à-dire $6\\times\\tfrac{50}{6}=50$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Médiane de 9, 5, 14, 7, 9, 6 lue sans ranger (« 14 ») → la médiane est au milieu de la liste <em>rangée</em> ✅ 5, 6, 7, 9, 9, 14 donne $\\dfrac{7+9}{2}=8$.</li>
<li>❌ Classe A (20 élèves) de moyenne 10 et classe B (30 élèves) de moyenne 14 : « $\\dfrac{10+14}{2}=12$ » → les effectifs sont différents ✅ $\\dfrac{20\\times 10+30\\times 14}{50}=\\dfrac{620}{50}=12{,}4$.</li>
<li>❌ Pour 2, 2, 2, 5 : « le mode est 3 » → le mode est la valeur, pas le nombre de fois ✅ le mode est 2 (il apparaît 3 fois).</li>
</ul>`,
      recap: `<ul>
<li>Moyenne $m=\\dfrac{x_1+\\ldots+x_n}{n}$ ; étendue $=$ plus grande valeur $-$ plus petite.</li>
<li>Médiane : valeur centrale de la liste rangée (ou moyenne des deux valeurs centrales si $n$ est pair).</li>
<li>Mode : la valeur la plus fréquente.</li>
<li>Moyenne de groupes : pondérer par les effectifs, ne pas faire la moyenne des moyennes.</li>
<li>Avec une valeur extrême, la médiane est plus fiable que la moyenne.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : alahatra ny angona, avy eo jereo ny salan’isa, median, mode ary elanelana.</b></p>
<p>Mpianatra enina no nahazo ireto naoty ireto : 9, 5, 14, 7, 9, 6. Kajio ny efatra.</p>
<ol>
<li>Alahatra araka ny lehibe (tsy maintsy atao ho an’ny median) : 5, 6, 7, 9, 9, 14.</li>
<li>Salan’isa : fitambarana $=5+6+7+9+9+14=50$, ka $m=\\dfrac{50}{6}\\approx 8{,}33$.</li>
<li>Median : tambiny ny $n=6$, ka alaina ny salan’ny sanda fahatelo sy fahefatra : $\\dfrac{7+9}{2}=8$.</li>
<li>Mode : 9, satria miseho matetika indrindra (indroa).</li>
<li>Elanelana : $14-5=9$.</li>
</ol>
<p><b>Fanamarinana :</b> 0 ny fitambaran’ny fahasamihafana amin’ny salan’isa, izany hoe $6\\times\\tfrac{50}{6}=50$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Median an’ny 9, 5, 14, 7, 9, 6 novakiana tsy nalahatra (« 14 ») → ny median dia eo afovoan’ny lisitra <em>voalahatra</em> ✅ 5, 6, 7, 9, 9, 14 dia manome $\\dfrac{7+9}{2}=8$.</li>
<li>❌ Kilasy A (mpianatra 20) salan’isa 10, kilasy B (mpianatra 30) salan’isa 14 : « $\\dfrac{10+14}{2}=12$ » → tsy mitovy ny isan’ny mpianatra ✅ $\\dfrac{20\\times 10+30\\times 14}{50}=\\dfrac{620}{50}=12{,}4$.</li>
<li>❌ Ho an’ny 2, 2, 2, 5 : « 3 ny mode » → ny mode dia ny sanda, fa tsy ny isan’ny fisehoany ✅ 2 ny mode (miseho in-3).</li>
</ul>`,
      recap: `<ul>
<li>Salan’isa $m=\\dfrac{x_1+\\ldots+x_n}{n}$ ; elanelana $=$ lehibe indrindra $-$ kely indrindra.</li>
<li>Median : sanda afovoany rehefa voalahatra (na ny salan’ny roa afovoany raha tambiny ny $n$).</li>
<li>Mode : ny sanda miseho matetika indrindra.</li>
<li>Salan’isa vondrona maromaro : ampitomboy amin’ny isan’ny mpikambana, aza ataon’ny salan’isa ny salan’isa.</li>
<li>Raha misy sanda lehibe loatra na kely loatra, ny median no tsara kokoa noho ny salan’isa.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: order the data, then read off the mean, median, mode and range.</b></p>
<p>Six students scored: 9, 5, 14, 7, 9, 6. Find the four measures.</p>
<ol>
<li>Order the scores (essential for the median): 5, 6, 7, 9, 9, 14.</li>
<li>Mean: sum $=5+6+7+9+9+14=50$, so $m=\\dfrac{50}{6}\\approx 8.33$.</li>
<li>Median: $n=6$ is even, so average the 3rd and 4th values: $\\dfrac{7+9}{2}=8$.</li>
<li>Mode: 9, the most frequent value (twice).</li>
<li>Range: $14-5=9$.</li>
</ol>
<p><b>Check:</b> the deviations from the mean add to 0, that is $6\\times\\tfrac{50}{6}=50$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Median of 9, 5, 14, 7, 9, 6 read without ordering (“14”) → the median is the middle of the <em>ordered</em> list ✅ 5, 6, 7, 9, 9, 14 gives $\\dfrac{7+9}{2}=8$.</li>
<li>❌ Class A (20 students) has mean 10 and class B (30 students) has mean 14: “$\\dfrac{10+14}{2}=12$” → the group sizes differ ✅ $\\dfrac{20\\times 10+30\\times 14}{50}=\\dfrac{620}{50}=12.4$.</li>
<li>❌ For 2, 2, 2, 5: “the mode is 3” → the mode is the value, not the count ✅ the mode is 2 (it appears 3 times).</li>
</ul>`,
      recap: `<ul>
<li>Mean $m=\\dfrac{x_1+\\ldots+x_n}{n}$; range $=$ largest $-$ smallest.</li>
<li>Median: middle value of the ordered list (average of the two middle values if $n$ is even).</li>
<li>Mode: the most frequent value.</li>
<li>Mean of several groups: weight by group sizes, never average the averages.</li>
<li>With an extreme value, the median is more reliable than the mean.</li>
</ul>`
    }
  },

  'francais/equations-premier-degre': {
    fr: {
      example: `<p><b>Méthode : développer, regrouper les $x$ d’un côté, diviser.</b></p>
<p>Résoudre $7-3(x-1)=x+2$.</p>
<ol>
<li>On développe d’abord, en distribuant le $-3$ aux deux termes : $7-3x+3=x+2$, soit $10-3x=x+2$.</li>
<li>On regroupe : on ajoute $3x$ aux deux membres (principe d’équivalence) pour garder les $x$ du même côté : $10=4x+2$.</li>
<li>On retranche $2$ aux deux membres : $8=4x$.</li>
<li>On divise par $4$, qui est non nul : $x=2$.</li>
</ol>
<p><b>Vérification :</b> à gauche, $7-3(2-1)=7-3=4$ ; à droite, $2+2=4$ ✓. La solution est $x=2$.</p>`,
      mistakes: `<ul>
<li>❌ $-3(x-1)=-3x-3$ → le signe $-$ se distribue aussi sur $-1$ ✅ $-3(x-1)=-3x+3$.</li>
<li>❌ $3x+4=x+10\\Rightarrow 3x+x=10-4$ → un terme qui change de membre change de signe ✅ $3x-x=10-4$, donc $2x=6$ et $x=3$ (vérif. : $13=13$).</li>
<li>❌ $2x+6=10\\Rightarrow x+6=5$ → on a divisé un seul terme par 2 ✅ on divise tout : $x+3=5$, ou on retranche d’abord 6 : $2x=4$, $x=2$.</li>
</ul>`,
      recap: `<ul>
<li>On peut ajouter, retrancher, multiplier ou diviser les deux membres par un nombre non nul.</li>
<li>Étapes : développer, regrouper les $x$ d’un côté et les nombres de l’autre, diviser.</li>
<li>$ax+b=cx+d$ : une solution si $a\\ne c$, aucune si $a=c$ et $b\\ne d$, toutes si $a=c$ et $b=d$.</li>
<li>Toujours vérifier en remplaçant $x$ dans l’équation de départ.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: expand, collect the $x$ terms on one side, divide.</b></p>
<p>Solve $7-3(x-1)=x+2$.</p>
<ol>
<li>Expand first, distributing the $-3$ to both terms: $7-3x+3=x+2$, so $10-3x=x+2$.</li>
<li>Collect: add $3x$ to both sides (equivalence principle) so that the $x$ terms are on one side: $10=4x+2$.</li>
<li>Subtract $2$ from both sides: $8=4x$.</li>
<li>Divide by $4$, which is non-zero: $x=2$.</li>
</ol>
<p><b>Check:</b> left side $7-3(2-1)=7-3=4$; right side $2+2=4$ ✓. The solution is $x=2$.</p>`,
      mistakes: `<ul>
<li>❌ $-3(x-1)=-3x-3$ → the minus sign also multiplies the $-1$ ✅ $-3(x-1)=-3x+3$.</li>
<li>❌ $3x+4=x+10\\Rightarrow 3x+x=10-4$ → a term that crosses the equals sign changes sign ✅ $3x-x=10-4$, so $2x=6$ and $x=3$ (check: $13=13$).</li>
<li>❌ $2x+6=10\\Rightarrow x+6=5$ → only one term was divided by 2 ✅ divide everything: $x+3=5$, or subtract 6 first: $2x=4$, $x=2$.</li>
</ul>`,
      recap: `<ul>
<li>You may add, subtract, multiply or divide both sides by a non-zero number.</li>
<li>Steps: expand, collect $x$ terms on one side and numbers on the other, divide.</li>
<li>$ax+b=cx+d$: one solution if $a\\ne c$, none if $a=c$ and $b\\ne d$, all numbers if $a=c$ and $b=d$.</li>
<li>Always check by substituting $x$ into the original equation.</li>
</ul>`
    }
  },

  'pearson/pearson-differentiation': {
    fr: {
      example: `<p><b>Méthode : dériver pour obtenir la pente, puis écrire la droite.</b></p>
<p>Pour $y=x^3-3x+2$, trouver la tangente et la normale au point d’abscisse $x=2$.</p>
<ol>
<li>Ordonnée du point : $y=8-6+2=4$, donc le point est $(2,4)$.</li>
<li>La pente de la tangente est la dérivée : $y'=3x^2-3$, donc $y'(2)=12-3=9$.</li>
<li>Tangente : $y-4=9(x-2)$, soit $y=9x-14$.</li>
<li>La normale est perpendiculaire : sa pente $m$ vérifie $9m=-1$, donc $m=-\\tfrac19$.</li>
</ol>
$$\\begin{aligned}y-4&=-\\tfrac19(x-2)\\\\ x+9y&=38\\,.\\end{aligned}$$
<p><b>Vérification :</b> $(2,4)$ est sur la tangente ($18-14=4$) et sur la normale ($2+36=38$) ✓.</p>`,
      mistakes: `<ul>
<li>❌ « La pente en $x=2$ vaut $f(2)=4$ » → la pente est la dérivée, pas la valeur de la fonction ✅ $f'(2)=3\\times 4-3=9$.</li>
<li>❌ « Tangente de pente $9$, donc normale de pente $-9$ » → $9\\times(-9)=-81\\ne -1$ ✅ pente de la normale $=-\\dfrac{1}{9}$ (opposé <em>et</em> inverse).</li>
<li>❌ Pour $f(x)=x^3-3x$, en $x=1$ : « $f''(1)=6>0$ donc maximum » → $f''>0$ donne un minimum ✅ minimum en $x=1$ ; en $x=-1$, $f''=-6<0$ donne un maximum.</li>
</ul>`,
      recap: `<ul>
<li>Tangente en $x=a$ : $y-f(a)=f'(a)(x-a)$.</li>
<li>Normale : pente $-\\dfrac{1}{f'(a)}$ ; deux droites sont perpendiculaires si $m_1m_2=-1$.</li>
<li>$\\dfrac{\\mathrm d}{\\mathrm dx}(ax^n)=anx^{n-1}$.</li>
<li>Points stationnaires : résoudre $f'(x)=0$ ; $f''<0$ maximum, $f''>0$ minimum, $f''=0$ : étudier le signe de $f'$.</li>
<li>$f$ est croissante où $f'>0$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: differentiate to get the gradient, then write the line.</b></p>
<p>For $y=x^3-3x+2$, find the tangent and the normal at the point where $x=2$.</p>
<ol>
<li>The $y$-coordinate: $y=8-6+2=4$, so the point is $(2,4)$.</li>
<li>The gradient of the tangent is the derivative: $y'=3x^2-3$, so $y'(2)=12-3=9$.</li>
<li>Tangent: $y-4=9(x-2)$, that is $y=9x-14$.</li>
<li>The normal is perpendicular: its gradient $m$ satisfies $9m=-1$, so $m=-\\tfrac19$.</li>
</ol>
$$\\begin{aligned}y-4&=-\\tfrac19(x-2)\\\\ x+9y&=38\\,.\\end{aligned}$$
<p><b>Check:</b> $(2,4)$ lies on the tangent ($18-14=4$) and on the normal ($2+36=38$) ✓.</p>`,
      mistakes: `<ul>
<li>❌ “The gradient at $x=2$ is $f(2)=4$” → the gradient is the derivative, not the value of the function ✅ $f'(2)=3\\times 4-3=9$.</li>
<li>❌ “Tangent gradient $9$, so normal gradient $-9$” → $9\\times(-9)=-81\\ne -1$ ✅ normal gradient $=-\\dfrac{1}{9}$ (negative <em>and</em> reciprocal).</li>
<li>❌ For $f(x)=x^3-3x$ at $x=1$: “$f''(1)=6>0$ so it is a maximum” → $f''>0$ means a minimum ✅ minimum at $x=1$; at $x=-1$, $f''=-6<0$ gives a maximum.</li>
</ul>`,
      recap: `<ul>
<li>Tangent at $x=a$: $y-f(a)=f'(a)(x-a)$.</li>
<li>Normal: gradient $-\\dfrac{1}{f'(a)}$; two lines are perpendicular if $m_1m_2=-1$.</li>
<li>$\\dfrac{\\mathrm d}{\\mathrm dx}(ax^n)=anx^{n-1}$.</li>
<li>Stationary points: solve $f'(x)=0$; $f''<0$ is a maximum, $f''>0$ a minimum, $f''=0$: check the sign of $f'$.</li>
<li>$f$ is increasing where $f'>0$.</li>
</ul>`
    }
  },

  'sat/sat-linear-equations': {
    fr: {
      example: `<p><b>Méthode : développer, regrouper, diviser, puis vérifier (réponse à produire).</b></p>
<p>Si $2(x+5)-3=5x-14$, quelle est la valeur de $x$ ?</p>
<ol>
<li>On développe la parenthèse : $2x+10-3=5x-14$.</li>
<li>On simplifie chaque membre : $2x+7=5x-14$.</li>
<li>On retranche $2x$ aux deux membres pour regrouper les $x$ : $7=3x-14$.</li>
<li>On ajoute $14$ : $21=3x$.</li>
<li>On divise par $3$ : $x=7$.</li>
</ol>
<p><b>Vérification :</b> à gauche, $2(7+5)-3=24-3=21$ ; à droite, $5\\times 7-14=35-14=21$ ✓. On écrit $7$ dans la grille.</p>`,
      mistakes: `<ul>
<li>❌ $3(x-2)=3x-2$ → le facteur 3 multiplie chaque terme ✅ $3(x-2)=3x-6$.</li>
<li>❌ $5-(2x-3)=5-2x-3$ → le signe $-$ devant la parenthèse change les deux signes ✅ $5-(2x-3)=5-2x+3=8-2x$.</li>
<li>❌ $2(x+1)=2x+5$ donne $2=5$, « donc $x=0$ » → une égalité fausse signifie qu’aucun $x$ ne convient ✅ aucune solution ; (et si l’on obtient $0=0$, tout réel est solution).</li>
</ul>`,
      recap: `<ul>
<li>$ax+b=cx+d$ : une solution si $a\\ne c$, aucune si $a=c$ et $b\\ne d$, une infinité si $a=c$ et $b=d$.</li>
<li>Méthode : développer (attention aux signes), regrouper les $x$, isoler, diviser.</li>
<li>Expressions équivalentes : développer les deux et comparer les coefficients.</li>
<li>Vérifier en remplaçant ; en choix multiple, on peut tester les options.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: expand, collect, divide, then check (student-produced response).</b></p>
<p>If $2(x+5)-3=5x-14$, what is the value of $x$?</p>
<ol>
<li>Expand the bracket: $2x+10-3=5x-14$.</li>
<li>Simplify each side: $2x+7=5x-14$.</li>
<li>Subtract $2x$ from both sides to collect the $x$ terms: $7=3x-14$.</li>
<li>Add $14$: $21=3x$.</li>
<li>Divide by $3$: $x=7$.</li>
</ol>
<p><b>Check:</b> left side $2(7+5)-3=24-3=21$; right side $5\\times 7-14=35-14=21$ ✓. Grid in $7$.</p>`,
      mistakes: `<ul>
<li>❌ $3(x-2)=3x-2$ → the 3 multiplies every term ✅ $3(x-2)=3x-6$.</li>
<li>❌ $5-(2x-3)=5-2x-3$ → the minus in front of the bracket flips both signs ✅ $5-(2x-3)=5-2x+3=8-2x$.</li>
<li>❌ $2(x+1)=2x+5$ gives $2=5$, “so $x=0$” → a false statement means no value of $x$ works ✅ no solution (and if you reach $0=0$, every real number is a solution).</li>
</ul>`,
      recap: `<ul>
<li>$ax+b=cx+d$: one solution if $a\\ne c$, none if $a=c$ and $b\\ne d$, infinitely many if $a=c$ and $b=d$.</li>
<li>Method: expand (watch the signs), collect the $x$ terms, isolate, divide.</li>
<li>Equivalent expressions: expand both and compare coefficients.</li>
<li>Check by substituting; in multiple choice you can test the options.</li>
</ul>`
    }
  },

  'malagasy/boribory': {
    fr: {
      example: `<p><b>Méthode : différence de deux aires de disques.</b></p>
<p>Un bassin circulaire de rayon $3\\ \\text{m}$ est entouré d’une allée de $1\\ \\text{m}$ de large. Quelle est l’aire de l’allée ?</p>
<ol>
<li>L’allée est la couronne entre deux cercles de même centre : il suffit de retrancher l’aire du bassin à celle du grand disque.</li>
<li>Le rayon du grand disque est $3+1=4\\ \\text{m}$ (on ajoute la largeur au rayon, pas au diamètre).</li>
<li>On utilise $A=\\pi r^2$ deux fois :</li>
</ol>
$$\\begin{aligned}A&=\\pi\\times 4^2-\\pi\\times 3^2\\\\ &=16\\pi-9\\pi\\\\ &=7\\pi\\approx 21{,}99\\ \\text{m}^2\\,.\\end{aligned}$$
<p><b>Vérification :</b> $16\\pi\\approx 50{,}27$ et $9\\pi\\approx 28{,}27$, et $50{,}27-28{,}27=22{,}0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $r=5$ : « $C=\\pi r^2$ et $A=2\\pi r$ » → on a échangé les formules ✅ $C=2\\pi r=10\\pi\\approx 31{,}42$ (une longueur) et $A=\\pi r^2=25\\pi\\approx 78{,}54$ (une aire).</li>
<li>❌ Le diamètre est $10$ : « $A=\\pi\\times 10^2=100\\pi$ » → la formule demande le rayon ✅ $r=\\dfrac{10}{2}=5$, donc $A=25\\pi$.</li>
<li>❌ « Si le rayon double, l’aire double aussi » → l’aire est multipliée par $k^2$ ✅ de $r=3$ à $r=6$ : $9\\pi\\to 36\\pi$, soit $4$ fois plus.</li>
</ul>`,
      recap: `<ul>
<li>Diamètre $d=2r$ ; le rapport $\\dfrac{C}{d}$ vaut toujours $\\pi\\approx 3{,}14159$ (et $\\pi$ n’est pas une fraction).</li>
<li>Circonférence $C=2\\pi r$ ; aire du disque $A=\\pi r^2$.</li>
<li>Rayon $\\times k$ : longueurs $\\times k$, aire $\\times k^2$.</li>
<li>Arc d’angle $\\theta^\\circ$ : $\\dfrac{\\theta}{360}\\times 2\\pi r$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : ny hasamihafan’ny velaran’ny kapila boribory roa.</b></p>
<p>Dobo boribory manana taratra $3\\ \\text{m}$ no voahodidin’ny lalana $1\\ \\text{m}$ ny sakany. Inona ny velaran’ny lalana ?</p>
<ol>
<li>Ny lalana dia eo anelanelan’ny boribory roa mitovy afovoany : esorina amin’ny velaran’ny kapila lehibe ny velaran’ny dobo.</li>
<li>Ny taratry ny kapila lehibe dia $3+1=4\\ \\text{m}$ (ampiana amin’ny taratra ny sakany).</li>
<li>Ampiasaina indroa ny $A=\\pi r^2$ :</li>
</ol>
$$\\begin{aligned}A&=\\pi\\times 4^2-\\pi\\times 3^2\\\\ &=16\\pi-9\\pi\\\\ &=7\\pi\\approx 21{,}99\\ \\text{m}^2\\,.\\end{aligned}$$
<p><b>Fanamarinana :</b> $16\\pi\\approx 50{,}27$ ary $9\\pi\\approx 28{,}27$, ka $50{,}27-28{,}27=22{,}0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $r=5$ : « $C=\\pi r^2$ ary $A=2\\pi r$ » → nifanakalozina ny formula ✅ $C=2\\pi r=10\\pi\\approx 31{,}42$ (halavana) ary $A=\\pi r^2=25\\pi\\approx 78{,}54$ (velarana).</li>
<li>❌ $10$ ny savaivony : « $A=\\pi\\times 10^2=100\\pi$ » → ny taratra no ilaina amin’ny formula ✅ $r=\\dfrac{10}{2}=5$, ka $A=25\\pi$.</li>
<li>❌ « Raha roa heny ny taratra, roa heny koa ny velarana » → ampitomboina $k^2$ ny velarana ✅ avy amin’ny $r=3$ ka $r=6$ : $9\\pi\\to 36\\pi$, izany hoe in-$4$.</li>
</ul>`,
      recap: `<ul>
<li>Savaivony $d=2r$ ; ny tahan’ny $\\dfrac{C}{d}$ dia $\\pi\\approx 3{,}14159$ foana (tsy fraction ny $\\pi$).</li>
<li>Manodidina $C=2\\pi r$ ; velaran’ny kapila boribory $A=\\pi r^2$.</li>
<li>Taratra $\\times k$ : halavana $\\times k$, velarana $\\times k^2$.</li>
<li>Ampahany amin’ny manodidina (zoro $\\theta^\\circ$) : $\\dfrac{\\theta}{360}\\times 2\\pi r$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: subtract the areas of two discs.</b></p>
<p>A circular pond of radius $3\\ \\text{m}$ is surrounded by a path $1\\ \\text{m}$ wide. What is the area of the path?</p>
<ol>
<li>The path is the ring between two circles with the same centre: subtract the pond’s area from the area of the large disc.</li>
<li>The large disc has radius $3+1=4\\ \\text{m}$ (add the width to the radius, not the diameter).</li>
<li>Use $A=\\pi r^2$ twice:</li>
</ol>
$$\\begin{aligned}A&=\\pi\\times 4^2-\\pi\\times 3^2\\\\ &=16\\pi-9\\pi\\\\ &=7\\pi\\approx 21.99\\ \\text{m}^2\\,.\\end{aligned}$$
<p><b>Check:</b> $16\\pi\\approx 50.27$ and $9\\pi\\approx 28.27$, and $50.27-28.27=22.0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $r=5$: “$C=\\pi r^2$ and $A=2\\pi r$” → the formulas are swapped ✅ $C=2\\pi r=10\\pi\\approx 31.42$ (a length) and $A=\\pi r^2=25\\pi\\approx 78.54$ (an area).</li>
<li>❌ The diameter is $10$: “$A=\\pi\\times 10^2=100\\pi$” → the formula needs the radius ✅ $r=\\dfrac{10}{2}=5$, so $A=25\\pi$.</li>
<li>❌ “If the radius doubles, the area doubles too” → the area is multiplied by $k^2$ ✅ from $r=3$ to $r=6$: $9\\pi\\to 36\\pi$, which is $4$ times bigger.</li>
</ul>`,
      recap: `<ul>
<li>Diameter $d=2r$; the ratio $\\dfrac{C}{d}$ is always $\\pi\\approx 3.14159$ (and $\\pi$ is not a fraction).</li>
<li>Circumference $C=2\\pi r$; area of a disc $A=\\pi r^2$.</li>
<li>Radius $\\times k$: lengths $\\times k$, area $\\times k^2$.</li>
<li>Arc for an angle of $\\theta^\\circ$: $\\dfrac{\\theta}{360}\\times 2\\pi r$.</li>
</ul>`
    }
  }
};
