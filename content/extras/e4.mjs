export default {
  'olympiade/somme-impairs': {
    fr: {
      example: `<p><b>Méthode :</b> compléter la somme pour retrouver « les $n$ premiers impairs » et utiliser $n^2$.</p>
<p>Calculer $S=21+23+25+\\dots+59$.</p>
<ol>
<li>Cette somme ne commence pas à 1, donc on ne peut pas appliquer directement la formule. On écrit $$\\begin{aligned}S&=(1+3+\\dots+59)\\\\&\\quad-(1+3+\\dots+19)\\end{aligned}$$ pour retirer les impairs qui manquent au début.</li>
<li>On trouve le rang du dernier terme : $59=2\\times 30-1$, donc la première somme contient $n=30$ termes et vaut $30^2=900$.</li>
<li>De même $19=2\\times 10-1$, donc la seconde vaut $10^2=100$.</li>
<li>$S=900-100=800$.</li>
</ol>
<p><b>Vérification :</b> il y a $\\frac{59-21}{2}+1=20$ termes, de moyenne $\\frac{21+59}{2}=40$ ; $20\\times 40=800$. ✓</p>`,
      mistakes: `<ul>
<li>❌ $1+3+\\dots+11=11^2=121$ → on a pris le dernier terme pour $n$ ; or $n$ est le <i>nombre</i> de termes → ✅ $11=2\\times 6-1$, donc $n=6$ et la somme vaut $6^2=36$.</li>
<li>❌ $2+4+6+8=4^2=16$ → la formule $n^2$ est réservée aux impairs → ✅ pour les pairs, $2+4+6+8=4\\times 5=20$.</li>
<li>❌ pour $n=4$, $\\tfrac{4\\times 5}{2^2}=5$ pour $1^3+\\dots+4^3$ → le carré doit porter sur toute la fraction → ✅ $\\left(\\tfrac{4\\times 5}{2}\\right)^2=10^2=100$.</li>
</ul>`,
      recap: `<ul>
<li>La somme des $n$ premiers impairs vaut $1+3+\\dots+(2n-1)=n^2$.</li>
<li>Le $k$-ième impair est $2k-1$ : pour trouver $n$, résoudre $2n-1=$ dernier terme.</li>
<li>Somme qui ne commence pas à 1 : soustraire deux sommes « depuis 1 ».</li>
<li>Pairs : $2+4+\\dots+2n=n(n+1)$. Cubes : $1^3+\\dots+n^3=\\left(\\tfrac{n(n+1)}{2}\\right)^2$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba :</b> ataovy ho « isa impair $n$ voalohany » ny fitambarana, dia ampiasao ny $n^2$.</p>
<p>Kajio ny $S=21+23+25+\\dots+59$.</p>
<ol>
<li>Tsy manomboka amin’ny 1 ity fitambarana ity. Noho izany dia soratana hoe $$\\begin{aligned}S&=(1+3+\\dots+59)\\\\&\\quad-(1+3+\\dots+19)\\end{aligned}$$ mba hesorina ny isa impair tsy ilaina.</li>
<li>$59=2\\times 30-1$, ka $n=30$ ny fitambarana voalohany : $30^2=900$.</li>
<li>$19=2\\times 10-1$, ka $10^2=100$ ny faharoa.</li>
<li>$S=900-100=800$.</li>
</ol>
<p><b>Fanamarinana :</b> misy teny $\\frac{59-21}{2}+1=20$, ary salan’izy ireo $\\frac{21+59}{2}=40$ ; $20\\times 40=800$. ✓</p>`,
      mistakes: `<ul>
<li>❌ $1+3+\\dots+11=11^2=121$ → ny teny farany no noraisina ho $n$, fa ny isan’ny teny no $n$ → ✅ $11=2\\times 6-1$, ka $n=6$ ary $6^2=36$.</li>
<li>❌ $2+4+6+8=4^2=16$ → ny $n^2$ dia ho an’ny isa impair ihany → ✅ ho an’ny isa pair : $2+4+6+8=4\\times 5=20$.</li>
<li>❌ ho an’ny $n=4$, $\\tfrac{4\\times 5}{2^2}=5$ ho an’ny $1^3+\\dots+4^3$ → ny carré dia an’ny fraction manontolo → ✅ $\\left(\\tfrac{4\\times 5}{2}\\right)^2=10^2=100$.</li>
</ul>`,
      recap: `<ul>
<li>Ny fitambaran’ny isa impair $n$ voalohany : $1+3+\\dots+(2n-1)=n^2$.</li>
<li>Ny isa impair faha-$k$ dia $2k-1$ : vahaolano ny $2n-1=$ teny farany mba hahitana ny $n$.</li>
<li>Raha tsy manomboka amin’ny 1 : esory ny fitambarana roa manomboka amin’ny 1.</li>
<li>Isa pair : $2+4+\\dots+2n=n(n+1)$. Cube : $1^3+\\dots+n^3=\\left(\\tfrac{n(n+1)}{2}\\right)^2$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method:</b> complete the sum so it becomes "the first $n$ odd numbers", then use $n^2$.</p>
<p>Compute $S=21+23+25+\\dots+59$.</p>
<ol>
<li>The sum does not start at 1, so the formula does not apply directly. Write $$\\begin{aligned}S&=(1+3+\\dots+59)\\\\&\\quad-(1+3+\\dots+19)\\end{aligned}$$ to remove the odd numbers missing at the start.</li>
<li>Find the position of the last term: $59=2\\times 30-1$, so the first sum has $n=30$ terms and equals $30^2=900$.</li>
<li>Likewise $19=2\\times 10-1$, so the second equals $10^2=100$.</li>
<li>$S=900-100=800$.</li>
</ol>
<p><b>Check:</b> there are $\\frac{59-21}{2}+1=20$ terms with average $\\frac{21+59}{2}=40$; $20\\times 40=800$. ✓</p>`,
      mistakes: `<ul>
<li>❌ $1+3+\\dots+11=11^2=121$ → the last term was used as $n$, but $n$ is the <i>number</i> of terms → ✅ $11=2\\times 6-1$, so $n=6$ and the sum is $6^2=36$.</li>
<li>❌ $2+4+6+8=4^2=16$ → $n^2$ is only for odd numbers → ✅ for even numbers, $2+4+6+8=4\\times 5=20$.</li>
<li>❌ for $n=4$, $\\tfrac{4\\times 5}{2^2}=5$ for $1^3+\\dots+4^3$ → the square must cover the whole fraction → ✅ $\\left(\\tfrac{4\\times 5}{2}\\right)^2=10^2=100$.</li>
</ul>`,
      recap: `<ul>
<li>The sum of the first $n$ odd numbers is $1+3+\\dots+(2n-1)=n^2$.</li>
<li>The $k$-th odd number is $2k-1$: solve $2n-1=$ last term to find $n$.</li>
<li>A sum not starting at 1: subtract two sums that start at 1.</li>
<li>Evens: $2+4+\\dots+2n=n(n+1)$. Cubes: $1^3+\\dots+n^3=\\left(\\tfrac{n(n+1)}{2}\\right)^2$.</li>
</ul>`
    }
  },

  'malagasy/fiasa-linear-proportionnalite': {
    fr: {
      example: `<p><b>Méthode :</b> trouver $a$ avec une valeur connue, puis utiliser $f(x)=ax$ dans les deux sens.</p>
<p>6 m de tissu coûtent 21 000 Ar. On suppose le prix proportionnel à la longueur. Quel est le prix de 10 m ? Quelle longueur achète-t-on pour 56 000 Ar ?</p>
<ol>
<li>Prix proportionnel à la longueur : $f(x)=ax$, où $x$ est la longueur en m.</li>
<li>On connaît $f(6)=21\\,000$. Comme $a=\\dfrac{f(x)}{x}$, on a $a=\\dfrac{21\\,000}{6}=3\\,500$ (prix d'un mètre).</li>
<li>$f(10)=3\\,500\\times 10=35\\,000$ Ar.</li>
<li>Pour 56 000 Ar on résout $3\\,500x=56\\,000$, donc $x=\\dfrac{56\\,000}{3\\,500}=16$ m.</li>
</ol>
<p><b>Vérification :</b> $f(6)=3\\,500\\times 6=21\\,000$ ✓ et $3\\,500\\times 16=56\\,000$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $f(x)=2x+3$ est linéaire » → $f(2)=7$ et $f(4)=11\\ne 2\\times 7$ : doubler $x$ ne double pas $f(x)$ → ✅ une fonction linéaire s'écrit $ax$, sans terme constant ; sa droite passe par l'origine.</li>
<li>❌ $f(5)=20$ donc $a=\\dfrac{5}{20}=0{,}25$ → on a inversé le quotient → ✅ $a=\\dfrac{f(5)}{5}=\\dfrac{20}{5}=4$.</li>
<li>❌ $f(x)=3x$ donc $f(-5)=15$ → erreur de signe → ✅ $f(-5)=3\\times(-5)=-15$.</li>
</ul>`,
      recap: `<ul>
<li>Fonction linéaire : $f(x)=ax$ ; elle décrit une situation de proportionnalité.</li>
<li>$a=\\dfrac{f(x)}{x}=f(1)$ ; $f(0)=0$ et $f(\\lambda x)=\\lambda f(x)$.</li>
<li>Sa représentation est une droite passant par l'origine ; $a$ est la pente.</li>
<li>Méthode : calculer $a$ avec une valeur connue, puis $f(x)=ax$ ou $x=\\dfrac{f(x)}{a}$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba :</b> tadiavo ny $a$ amin’ny sanda fantatra, avy eo ampiasao ny $f(x)=ax$ amin’ny lafiny roa.</p>
<p>Lamba 6 m dia 21 000 Ar. Lasa mitovy tahana amin’ny halavany ny vidiny. Hoatrinona ny vidin’ny 10 m ? Ohatrinona ny halavany raha 56 000 Ar ?</p>
<ol>
<li>Mitovy tahana ny vidiny sy ny halavany : $f(x)=ax$, ary $x$ no halavany amin’ny m.</li>
<li>Fantatra fa $f(6)=21\\,000$. Satria $a=\\dfrac{f(x)}{x}$, dia $a=\\dfrac{21\\,000}{6}=3\\,500$ (vidin’ny 1 m).</li>
<li>$f(10)=3\\,500\\times 10=35\\,000$ Ar.</li>
<li>Ho an’ny 56 000 Ar : $3\\,500x=56\\,000$, ka $x=\\dfrac{56\\,000}{3\\,500}=16$ m.</li>
</ol>
<p><b>Fanamarinana :</b> $3\\,500\\times 6=21\\,000$ ✓ ary $3\\,500\\times 16=56\\,000$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $f(x)=2x+3$ dia linéaire » → $f(2)=7$ ary $f(4)=11\\ne 2\\times 7$ : tsy roa heny ny $f(x)$ rehefa roa heny ny $x$ → ✅ ny fiasa linéaire dia $ax$ fotsiny, tsy misy isa fanampiny ; mandalo ny $(0\\,;\\,0)$ ny tsipika.</li>
<li>❌ $f(5)=20$ ka $a=\\dfrac{5}{20}=0{,}25$ → nivadika ny fizarana → ✅ $a=\\dfrac{f(5)}{5}=\\dfrac{20}{5}=4$.</li>
<li>❌ $f(x)=3x$ ka $f(-5)=15$ → diso ny famantarana → ✅ $f(-5)=3\\times(-5)=-15$.</li>
</ul>`,
      recap: `<ul>
<li>Fiasa linéaire : $f(x)=ax$ ; izy no mamaritra ny proportionnalité.</li>
<li>$a=\\dfrac{f(x)}{x}=f(1)$ ; $f(0)=0$ ary $f(\\lambda x)=\\lambda f(x)$.</li>
<li>Tsipika mahitsy mandalo ny $(0\\,;\\,0)$ no curve-ny ; ny $a$ no fiolahana.</li>
<li>Fomba : kajio ny $a$ amin’ny sanda fantatra, avy eo $f(x)=ax$ na $x=\\dfrac{f(x)}{a}$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method:</b> find $a$ from one known value, then use $f(x)=ax$ in both directions.</p>
<p>6 m of cloth cost 21&#8239;000 Ar. Assume the price is proportional to the length. What do 10 m cost? How many metres can be bought for 56&#8239;000 Ar?</p>
<ol>
<li>Price proportional to length: $f(x)=ax$, where $x$ is the length in m.</li>
<li>We know $f(6)=21\\,000$. Since $a=\\dfrac{f(x)}{x}$, we get $a=\\dfrac{21\\,000}{6}=3\\,500$ (the price of one metre).</li>
<li>$f(10)=3\\,500\\times 10=35\\,000$ Ar.</li>
<li>For 56&#8239;000 Ar solve $3\\,500x=56\\,000$, so $x=\\dfrac{56\\,000}{3\\,500}=16$ m.</li>
</ol>
<p><b>Check:</b> $3\\,500\\times 6=21\\,000$ ✓ and $3\\,500\\times 16=56\\,000$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ "$f(x)=2x+3$ is linear" → $f(2)=7$ and $f(4)=11\\ne 2\\times 7$: doubling $x$ does not double $f(x)$ → ✅ a linear function is just $ax$, with no constant term; its line passes through the origin.</li>
<li>❌ $f(5)=20$ so $a=\\dfrac{5}{20}=0.25$ → the quotient was upside down → ✅ $a=\\dfrac{f(5)}{5}=\\dfrac{20}{5}=4$.</li>
<li>❌ $f(x)=3x$ so $f(-5)=15$ → sign error → ✅ $f(-5)=3\\times(-5)=-15$.</li>
</ul>`,
      recap: `<ul>
<li>Linear function: $f(x)=ax$; it describes a proportional situation.</li>
<li>$a=\\dfrac{f(x)}{x}=f(1)$; $f(0)=0$ and $f(\\lambda x)=\\lambda f(x)$.</li>
<li>Its graph is a straight line through the origin; $a$ is the slope.</li>
<li>Method: find $a$ from a known value, then use $f(x)=ax$ or $x=\\dfrac{f(x)}{a}$.</li>
</ul>`
    }
  },

  'francais/ipp-aire-entre-courbes': {
    fr: {
      example: `<p><b>Méthode :</b> intégration par parties, en choisissant pour $u$ la fonction qui se simplifie quand on la dérive.</p>
<p>Calculer $I=\\displaystyle\\int_{1}^{\\mathrm{e}}x\\ln x\\,\\mathrm{d}x$.</p>
<ol>
<li>On choisit $u=\\ln x$ (sa dérivée $\\frac{1}{x}$ est plus simple) et $v'=x$, donc $u'=\\frac{1}{x}$ et $v=\\frac{x^2}{2}$.</li>
<li>On applique la formule : $$\\begin{aligned}I&=\\left[\\frac{x^2}{2}\\ln x\\right]_{1}^{\\mathrm{e}}-\\int_{1}^{\\mathrm{e}}\\frac{x^2}{2}\\times\\frac{1}{x}\\,\\mathrm{d}x\\\\&=\\frac{\\mathrm{e}^2}{2}-\\int_{1}^{\\mathrm{e}}\\frac{x}{2}\\,\\mathrm{d}x.\\end{aligned}$$ Le produit a disparu : il reste une intégrale simple.</li>
<li>$\\displaystyle\\int_{1}^{\\mathrm{e}}\\frac{x}{2}\\,\\mathrm{d}x=\\left[\\frac{x^2}{4}\\right]_{1}^{\\mathrm{e}}=\\frac{\\mathrm{e}^2-1}{4}$.</li>
<li>$I=\\dfrac{\\mathrm{e}^2}{2}-\\dfrac{\\mathrm{e}^2-1}{4}=\\dfrac{\\mathrm{e}^2+1}{4}$.</li>
</ol>
<p><b>Vérification :</b> $\\frac{\\mathrm{e}^2+1}{4}\\approx 2{,}10$ ; une valeur approchée de l'intégrale (sur $[1\\,;\\,\\mathrm{e}]$, $x\\ln x$ va de 0 à $\\mathrm{e}\\approx 2{,}72$) donne bien $2{,}10$. ✓</p>`,
      mistakes: `<ul>
<li>❌ $\\displaystyle\\int_{0}^{1}x\\mathrm{e}^{x}\\mathrm{d}x=\\frac{1}{2}(\\mathrm{e}-1)$ → une primitive d'un produit n'est pas le produit des primitives → ✅ par parties : $[x\\mathrm{e}^{x}]_{0}^{1}-\\int_{0}^{1}\\mathrm{e}^{x}\\mathrm{d}x$, soit $\\mathrm{e}-(\\mathrm{e}-1)=1$.</li>
<li>❌ $\\displaystyle\\int_{0}^{\\pi/2}x\\cos x\\,\\mathrm{d}x=\\frac{\\pi}{2}+1$ → erreur de signe : la formule contient $-\\int u'v$ → ✅ $\\left[x\\sin x\\right]_{0}^{\\pi/2}-\\int_{0}^{\\pi/2}\\sin x\\,\\mathrm{d}x=\\frac{\\pi}{2}-1$.</li>
<li>❌ aire entre $f$ et $g$ sur $[0\\,;\\,2]$ : $\\int_0^2(g-f)=-2$ (car $H(2)-H(0)=0-2$) → les courbes se croisent en 1, les signes se compensent, et une aire n'est jamais négative → ✅ couper en 1 : $(\\mathrm{e}-2)+\\mathrm{e}=2\\mathrm{e}-2\\approx 3{,}44$.</li>
</ul>`,
      recap: `<ul>
<li>$\\displaystyle\\int_{a}^{b}uv'=[uv]_{a}^{b}-\\int_{a}^{b}u'v$ : elle vient de $(uv)'=u'v+uv'$.</li>
<li>Choisir $u$ que la dérivation simplifie ($x$, $\\ln x$, $x^2$) et $v'$ facile à intégrer ($\\mathrm{e}^{x}$, $\\sin x$, $x$).</li>
<li>Aire entre deux courbes : $\\int_{a}^{b}|g-f|$ ; si $g\\ge f$, c'est $\\int(g-f)$.</li>
<li>Si les courbes se croisent, découper aux abscisses d'intersection et additionner des aires positives.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method:</b> integration by parts, choosing as $u$ the function that gets simpler when differentiated.</p>
<p>Compute $I=\\displaystyle\\int_{1}^{\\mathrm{e}}x\\ln x\\,\\mathrm{d}x$.</p>
<ol>
<li>Take $u=\\ln x$ (its derivative $\\frac{1}{x}$ is simpler) and $v'=x$, so $u'=\\frac{1}{x}$ and $v=\\frac{x^2}{2}$.</li>
<li>Apply the formula: $$\\begin{aligned}I&=\\left[\\frac{x^2}{2}\\ln x\\right]_{1}^{\\mathrm{e}}-\\int_{1}^{\\mathrm{e}}\\frac{x^2}{2}\\times\\frac{1}{x}\\,\\mathrm{d}x\\\\&=\\frac{\\mathrm{e}^2}{2}-\\int_{1}^{\\mathrm{e}}\\frac{x}{2}\\,\\mathrm{d}x.\\end{aligned}$$ The product is gone: a simple integral remains.</li>
<li>$\\displaystyle\\int_{1}^{\\mathrm{e}}\\frac{x}{2}\\,\\mathrm{d}x=\\left[\\frac{x^2}{4}\\right]_{1}^{\\mathrm{e}}=\\frac{\\mathrm{e}^2-1}{4}$.</li>
<li>$I=\\dfrac{\\mathrm{e}^2}{2}-\\dfrac{\\mathrm{e}^2-1}{4}=\\dfrac{\\mathrm{e}^2+1}{4}$.</li>
</ol>
<p><b>Check:</b> $\\frac{\\mathrm{e}^2+1}{4}\\approx 2.10$; a numerical estimate of the integral (on $[1,\\mathrm{e}]$, $x\\ln x$ goes from 0 to $\\mathrm{e}\\approx 2.72$) gives $2.10$. ✓</p>`,
      mistakes: `<ul>
<li>❌ $\\displaystyle\\int_{0}^{1}x\\mathrm{e}^{x}\\mathrm{d}x=\\frac{1}{2}(\\mathrm{e}-1)$ → an antiderivative of a product is not the product of antiderivatives → ✅ by parts: $[x\\mathrm{e}^{x}]_{0}^{1}-\\int_{0}^{1}\\mathrm{e}^{x}\\mathrm{d}x$, so $\\mathrm{e}-(\\mathrm{e}-1)=1$.</li>
<li>❌ $\\displaystyle\\int_{0}^{\\pi/2}x\\cos x\\,\\mathrm{d}x=\\frac{\\pi}{2}+1$ → sign error: the formula has $-\\int u'v$ → ✅ $\\left[x\\sin x\\right]_{0}^{\\pi/2}-\\int_{0}^{\\pi/2}\\sin x\\,\\mathrm{d}x$, so $\\frac{\\pi}{2}-1$.</li>
<li>❌ area between $f$ and $g$ on $[0,2]$: $\\int_0^2(g-f)=-2$ (as $H(2)-H(0)=0-2$) → the curves cross at 1, the signs cancel, and an area is never negative → ✅ split at 1: $(\\mathrm{e}-2)+\\mathrm{e}=2\\mathrm{e}-2\\approx 3.44$.</li>
</ul>`,
      recap: `<ul>
<li>$\\displaystyle\\int_{a}^{b}uv'=[uv]_{a}^{b}-\\int_{a}^{b}u'v$: it comes from $(uv)'=u'v+uv'$.</li>
<li>Choose $u$ that simplifies when differentiated ($x$, $\\ln x$, $x^2$) and $v'$ easy to integrate ($\\mathrm{e}^{x}$, $\\sin x$, $x$).</li>
<li>Area between two curves: $\\int_{a}^{b}|g-f|$; if $g\\ge f$ it is $\\int(g-f)$.</li>
<li>If the curves cross, split at the crossing points and add positive areas.</li>
</ul>`
    }
  },

  'francais/derivees-trigo-composees': {
    fr: {
      example: `<p><b>Méthode :</b> reconnaître une composée, dériver « de l'extérieur vers l'intérieur » et multiplier par la dérivée de l'intérieur.</p>
<p>Dériver $f(x)=\\sin^3(2x)$ et calculer $f'\\left(\\frac{\\pi}{12}\\right)$.</p>
<ol>
<li>On lit $f=w^3$ avec $w(x)=\\sin(2x)$ : c'est une puissance d'une fonction.</li>
<li>Formule $(w^3)'=3w'w^2$, donc il faut $w'$.</li>
<li>$w=\\sin(2x)$ est elle-même composée : $w'(x)=2\\cos(2x)$.</li>
<li>$$\\begin{aligned}f'(x)&=3\\times 2\\cos(2x)\\times\\sin^2(2x)\\\\&=6\\sin^2(2x)\\cos(2x).\\end{aligned}$$</li>
<li>En $x=\\frac{\\pi}{12}$ : $2x=\\frac{\\pi}{6}$, $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$ et $\\cos\\frac{\\pi}{6}=\\frac{\\sqrt3}{2}$, donc $f'=6\\times\\frac{1}{4}\\times\\frac{\\sqrt3}{2}=\\frac{3\\sqrt3}{4}$.</li>
</ol>
<p><b>Vérification :</b> $\\frac{3\\sqrt3}{4}\\approx 1{,}299$ ; le taux $\\frac{f(x+h)-f(x-h)}{2h}$ avec $h=10^{-6}$ donne aussi $1{,}299$. ✓</p>`,
      mistakes: `<ul>
<li>❌ $(\\sin 3x)'=\\cos 3x$ → on a oublié la dérivée de l'intérieur $3x$ → ✅ $(\\sin 3x)'=3\\cos 3x$.</li>
<li>❌ $(\\cos 2x)'=2\\sin 2x$ → signe perdu : $\\cos'=-\\sin$ → ✅ $(\\cos 2x)'=-2\\sin 2x$.</li>
<li>❌ $(\\sin^2 x)'=2\\sin x$ → on dérive la puissance mais pas $\\sin x$ lui-même → ✅ $(\\sin^2 x)'=2\\sin x\\cos x$ ($=\\sin 2x$).</li>
</ul>`,
      recap: `<ul>
<li>$\\sin'=\\cos$ et $\\cos'=-\\sin$ (angles en radians).</li>
<li>$(g\\circ u)'=u'\\times g'(u)$ : dériver l'extérieur, puis multiplier par la dérivée de l'intérieur.</li>
<li>$(\\sin u)'=u'\\cos u$, $(\\cos u)'=-u'\\sin u$, $(u^n)'=nu'u^{n-1}$, $(\\mathrm{e}^u)'=u'\\mathrm{e}^u$.</li>
<li>Cas $u=ax+b$ : $(g(ax+b))'=a\\,g'(ax+b)$ ; le décalage $b$ ne change pas la pente.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method:</b> recognise a composite function, differentiate "outside in", and multiply by the derivative of the inside.</p>
<p>Differentiate $f(x)=\\sin^3(2x)$ and compute $f'\\left(\\frac{\\pi}{12}\\right)$.</p>
<ol>
<li>Read $f=w^3$ with $w(x)=\\sin(2x)$: it is a power of a function.</li>
<li>Formula $(w^3)'=3w'w^2$, so we need $w'$.</li>
<li>$w=\\sin(2x)$ is itself composite: $w'(x)=2\\cos(2x)$.</li>
<li>$$\\begin{aligned}f'(x)&=3\\times 2\\cos(2x)\\times\\sin^2(2x)\\\\&=6\\sin^2(2x)\\cos(2x).\\end{aligned}$$</li>
<li>At $x=\\frac{\\pi}{12}$: $2x=\\frac{\\pi}{6}$, $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$ and $\\cos\\frac{\\pi}{6}=\\frac{\\sqrt3}{2}$, so $f'=6\\times\\frac{1}{4}\\times\\frac{\\sqrt3}{2}=\\frac{3\\sqrt3}{4}$.</li>
</ol>
<p><b>Check:</b> $\\frac{3\\sqrt3}{4}\\approx 1.299$; the rate $\\frac{f(x+h)-f(x-h)}{2h}$ with $h=10^{-6}$ also gives $1.299$. ✓</p>`,
      mistakes: `<ul>
<li>❌ $(\\sin 3x)'=\\cos 3x$ → the derivative of the inside $3x$ was forgotten → ✅ $(\\sin 3x)'=3\\cos 3x$.</li>
<li>❌ $(\\cos 2x)'=2\\sin 2x$ → lost sign: $\\cos'=-\\sin$ → ✅ $(\\cos 2x)'=-2\\sin 2x$.</li>
<li>❌ $(\\sin^2 x)'=2\\sin x$ → the power was differentiated but not $\\sin x$ itself → ✅ $(\\sin^2 x)'=2\\sin x\\cos x$ ($=\\sin 2x$).</li>
</ul>`,
      recap: `<ul>
<li>$\\sin'=\\cos$ and $\\cos'=-\\sin$ (angles in radians).</li>
<li>$(g\\circ u)'=u'\\times g'(u)$: differentiate the outside, then multiply by the derivative of the inside.</li>
<li>$(\\sin u)'=u'\\cos u$, $(\\cos u)'=-u'\\sin u$, $(u^n)'=nu'u^{n-1}$, $(\\mathrm{e}^u)'=u'\\mathrm{e}^u$.</li>
<li>Case $u=ax+b$: $(g(ax+b))'=a\\,g'(ax+b)$; the shift $b$ does not change the slope.</li>
</ul>`
    }
  },

  'malagasy/telozoro-tsipika-manokana': {
    fr: {
      example: `<p><b>Méthode :</b> calculer le centre de gravité avec les coordonnées, puis vérifier qu'il est aux $\\tfrac{2}{3}$ de la médiane.</p>
<p>Triangle $A(2\\,;\\,1)$, $B(8\\,;\\,3)$, $C(5\\,;\\,8)$. Trouver $G$ et vérifier $AG=\\tfrac{2}{3}AM$, où $M$ est le milieu de $[BC]$.</p>
<ol>
<li>Les médianes se coupent en $G$, et $G$ est la moyenne des trois sommets. On calcule donc $$G=\\left(\\frac{2+8+5}{3}\\,;\\,\\frac{1+3+8}{3}\\right)=(5\\,;\\,4).$$</li>
<li>Le milieu de $[BC]$ est $M=\\left(\\frac{8+5}{2}\\,;\\,\\frac{3+8}{2}\\right)=(6{,}5\\,;\\,5{,}5)$.</li>
<li>Pour vérifier, on part de $A$ et on avance des $\\tfrac{2}{3}$ du vecteur $\\overrightarrow{AM}=(4{,}5\\,;\\,4{,}5)$ : $$A+\\tfrac{2}{3}\\overrightarrow{AM}=(2+3\\,;\\,1+3)=(5\\,;\\,4).$$</li>
</ol>
<p><b>Vérification :</b> on retrouve bien $G(5\\,;\\,4)$, donc $G$ est sur la médiane issue de $A$, aux $\\tfrac{2}{3}$ de sa longueur. ✓</p>`,
      mistakes: `<ul>
<li>❌ « 4, 6 et 11 : chaque côté est plus petit que 11 donc le triangle existe » → il faut comparer le plus grand côté à la somme des deux autres → ✅ $4+6=10<11$ : impossible (et avec 3, 4, 7 : $3+4=7$, les points sont alignés).</li>
<li>❌ $AM=9$ donc $AG=\\tfrac{1}{3}\\times 9=3$ (ou la moitié, 4,5) → $G$ est aux $\\tfrac{2}{3}$ à partir du sommet → ✅ $AG=\\tfrac{2}{3}\\times 9=6$ et $GM=3$.</li>
<li>❌ pour $A(0\\,;\\,0)$, $B(4\\,;\\,0)$, $C(0\\,;\\,6)$, le centre du cercle circonscrit est $G\\left(\\tfrac{4}{3}\\,;\\,2\\right)$ → $G$ vient des médianes, le centre du cercle des médiatrices → ✅ c'est $O(2\\,;\\,3)$, milieu de $[BC]$ (triangle rectangle en $A$), et $OA=OB=OC=\\sqrt{13}$.</li>
</ul>`,
      recap: `<ul>
<li>Inégalité triangulaire : $BC\\le AB+AC$ ; on peut construire un triangle si le plus grand côté est strictement inférieur à la somme des deux autres.</li>
<li>Médianes : concourantes en $G=\\dfrac{A+B+C}{3}$, avec $AG=\\tfrac{2}{3}AM$.</li>
<li>Médiatrices : concourantes en $O$, centre du cercle circonscrit ($OA=OB=OC$).</li>
<li>Hauteurs : concourantes en l'orthocentre $H$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba :</b> kajio amin’ny coordonnées ny $G$, avy eo hamarino fa $\\tfrac{2}{3}$ amin’ny médiane izy.</p>
<p>Telozoro $A(2\\,;\\,1)$, $B(8\\,;\\,3)$, $C(5\\,;\\,8)$. Tadiavo ny $G$ ary hamarino fa $AG=\\tfrac{2}{3}AM$, izay $M$ no afovoan’ny $[BC]$.</p>
<ol>
<li>Mihaona amin’ny $G$ ny médiane telo, ary ny $G$ dia salan’ny tampon-doha telo. Noho izany : $$G=\\left(\\frac{2+8+5}{3}\\,;\\,\\frac{1+3+8}{3}\\right)=(5\\,;\\,4).$$</li>
<li>Ny afovoan’ny $[BC]$ dia $M=\\left(\\frac{8+5}{2}\\,;\\,\\frac{3+8}{2}\\right)=(6{,}5\\,;\\,5{,}5)$.</li>
<li>Hamarinana : avy amin’ny $A$, mandroso $\\tfrac{2}{3}$ amin’ny $\\overrightarrow{AM}=(4{,}5\\,;\\,4{,}5)$ : $$A+\\tfrac{2}{3}\\overrightarrow{AM}=(2+3\\,;\\,1+3)=(5\\,;\\,4).$$</li>
</ol>
<p><b>Fanamarinana :</b> hita indray ny $G(5\\,;\\,4)$, ka ao amin’ny médiane avy amin’ny $A$ ny $G$, $\\tfrac{2}{3}$ amin’ny halavany. ✓</p>`,
      mistakes: `<ul>
<li>❌ « 4, 6 ary 11 : latsaky ny 11 ny lafiny rehetra, ka misy ny telozoro » → ny lafiny lava indrindra no ampitahaina amin’ny fitambaran’ny roa hafa → ✅ $4+6=10<11$ : tsy azo atao (ary ho an’ny 3, 4, 7 : $3+4=7$, ripaka tsipika mahitsy).</li>
<li>❌ $AM=9$ ka $AG=\\tfrac{1}{3}\\times 9=3$ (na antsasany, 4,5) → $\\tfrac{2}{3}$ no elanelan’ny $A$ sy $G$ → ✅ $AG=\\tfrac{2}{3}\\times 9=6$ ary $GM=3$.</li>
<li>❌ ho an’ny $A(0\\,;\\,0)$, $B(4\\,;\\,0)$, $C(0\\,;\\,6)$, ny afovoan’ny boribory dia $G\\left(\\tfrac{4}{3}\\,;\\,2\\right)$ → ny $G$ dia avy amin’ny médiane ; ny afovoan’ny boribory dia avy amin’ny médiatrice → ✅ $O(2\\,;\\,3)$, afovoan’ny $[BC]$ (mahitsizoro ao $A$), ary $OA=OB=OC=\\sqrt{13}$.</li>
</ul>`,
      recap: `<ul>
<li>Tsy fitoviana telozoro : $BC\\le AB+AC$ ; azo atao ny telozoro raha latsaky ny fitambaran’ny roa hafa ny lafiny lava indrindra.</li>
<li>Médiane : mihaona ao $G=\\dfrac{A+B+C}{3}$, ary $AG=\\tfrac{2}{3}AM$.</li>
<li>Médiatrice : mihaona ao $O$, afovoan’ny boribory mandalo ny tampon-doha telo ($OA=OB=OC$).</li>
<li>Haavo : mihaona ao $H$ (orthocentre).</li>
</ul>`
    },
    en: {
      example: `<p><b>Method:</b> compute the centroid with coordinates, then check it lies $\\tfrac{2}{3}$ of the way along the median.</p>
<p>Triangle $A(2\\,;\\,1)$, $B(8\\,;\\,3)$, $C(5\\,;\\,8)$. Find $G$ and check $AG=\\tfrac{2}{3}AM$, where $M$ is the midpoint of $[BC]$.</p>
<ol>
<li>The medians meet at $G$, the average of the three vertices. So $$G=\\left(\\frac{2+8+5}{3}\\,;\\,\\frac{1+3+8}{3}\\right)=(5\\,;\\,4).$$</li>
<li>The midpoint of $[BC]$ is $M=\\left(\\frac{8+5}{2}\\,;\\,\\frac{3+8}{2}\\right)=(6.5\\,;\\,5.5)$.</li>
<li>To check, start at $A$ and go $\\tfrac{2}{3}$ of the way along $\\overrightarrow{AM}=(4.5\\,;\\,4.5)$: $$A+\\tfrac{2}{3}\\overrightarrow{AM}=(2+3\\,;\\,1+3)=(5\\,;\\,4).$$</li>
</ol>
<p><b>Check:</b> we get $G(5\\,;\\,4)$ again, so $G$ is on the median from $A$, at $\\tfrac{2}{3}$ of its length. ✓</p>`,
      mistakes: `<ul>
<li>❌ "4, 6 and 11: every side is less than 11, so the triangle exists" → the largest side must be compared with the sum of the other two → ✅ $4+6=10<11$: impossible (and for 3, 4, 7: $3+4=7$, the points are collinear).</li>
<li>❌ $AM=9$ so $AG=\\tfrac{1}{3}\\times 9=3$ (or half, 4.5) → $G$ is $\\tfrac{2}{3}$ of the way from the vertex → ✅ $AG=\\tfrac{2}{3}\\times 9=6$ and $GM=3$.</li>
<li>❌ for $A(0\\,;\\,0)$, $B(4\\,;\\,0)$, $C(0\\,;\\,6)$, the circumcentre is $G\\left(\\tfrac{4}{3}\\,;\\,2\\right)$ → $G$ comes from the medians, the circumcentre from the perpendicular bisectors → ✅ it is $O(2\\,;\\,3)$, midpoint of $[BC]$ (right angle at $A$), and $OA=OB=OC=\\sqrt{13}$.</li>
</ul>`,
      recap: `<ul>
<li>Triangle inequality: $BC\\le AB+AC$; a triangle exists if the largest side is strictly less than the sum of the other two.</li>
<li>Medians: concurrent at $G=\\dfrac{A+B+C}{3}$, with $AG=\\tfrac{2}{3}AM$.</li>
<li>Perpendicular bisectors: concurrent at $O$, the circumcentre ($OA=OB=OC$).</li>
<li>Altitudes: concurrent at the orthocentre $H$.</li>
</ul>`
    }
  },

  'malagasy/kajy-litera': {
    fr: {
      example: `<p><b>Méthode :</b> factoriser avec une identité remarquable lue de droite à gauche, puis résoudre avec « produit nul ».</p>
<p>Factoriser $16x^2-40x+25$, puis résoudre $16x^2-40x+25=0$.</p>
<ol>
<li>Il y a trois termes avec un signe $-$ au milieu : on pense à $(a-b)^2=a^2-2ab+b^2$.</li>
<li>On cherche $a$ et $b$ : $16x^2=(4x)^2$ donc $a=4x$ ; $25=5^2$ donc $b=5$.</li>
<li>On contrôle le terme du milieu : $2ab=2\\times 4x\\times 5=40x$ ✓. Donc $16x^2-40x+25=(4x-5)^2$.</li>
<li>Un carré est nul seulement si sa base l'est : $4x-5=0$, donc $x=\\dfrac{5}{4}$.</li>
</ol>
<p><b>Vérification :</b> pour $x=\\frac{5}{4}$, $16\\times\\frac{25}{16}-40\\times\\frac{5}{4}+25=25-50+25=0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x+5)^2=x^2+25$ → on a oublié le double produit ; pour $x=1$ : $36\\ne 26$ → ✅ $(x+5)^2=x^2+10x+25$.</li>
<li>❌ $(x-4)^2=x^2-8x-16$ → un carré n'est jamais négatif, $(-4)^2=+16$ → ✅ $(x-4)^2=x^2-8x+16$.</li>
<li>❌ $x^2-9=(x-3)^2$ → $(x-3)^2=x^2-6x+9$ n'est pas $x^2-9$ → ✅ $x^2-9=(x-3)(x+3)$.</li>
</ul>`,
      recap: `<ul>
<li>$(a+b)^2=a^2+2ab+b^2$ ; $(a-b)^2=a^2-2ab+b^2$ ; $(a+b)(a-b)=a^2-b^2$.</li>
<li>Développer : produit $\\to$ somme. Factoriser : somme $\\to$ produit.</li>
<li>Factoriser : facteur commun d'abord, sinon reconnaître une identité (deux carrés et un double produit, ou une différence de carrés).</li>
<li>Produit nul : $A\\times B=0\\Rightarrow A=0$ ou $B=0$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba :</b> ataovy ho vokatra amin’ny fitoviana miavaka vakiana avy any ankavanana mankany ankavia, avy eo vahaolana amin’ny « vokatra mitovy 0 ».</p>
<p>Ataovy ho vokatra ny $16x^2-40x+25$, avy eo vahaolano $16x^2-40x+25=0$.</p>
<ol>
<li>Misy teny telo ary $-$ eo afovoany : tadidio ny $(a-b)^2=a^2-2ab+b^2$.</li>
<li>Tadiavo ny $a$ sy $b$ : $16x^2=(4x)^2$ ka $a=4x$ ; $25=5^2$ ka $b=5$.</li>
<li>Jereo ny teny afovoany : $2ab=2\\times 4x\\times 5=40x$ ✓. Ka $16x^2-40x+25=(4x-5)^2$.</li>
<li>Carré dia 0 raha 0 ny fototra : $4x-5=0$, ka $x=\\dfrac{5}{4}$.</li>
</ol>
<p><b>Fanamarinana :</b> ho an’ny $x=\\frac{5}{4}$, $16\\times\\frac{25}{16}-40\\times\\frac{5}{4}+25=25-50+25=0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x+5)^2=x^2+25$ → nohadinoina ny $2ab$ ; ho an’ny $x=1$ : $36\\ne 26$ → ✅ $(x+5)^2=x^2+10x+25$.</li>
<li>❌ $(x-4)^2=x^2-8x-16$ → tsy mety ho ambanin’ny 0 ny carré, $(-4)^2=+16$ → ✅ $(x-4)^2=x^2-8x+16$.</li>
<li>❌ $x^2-9=(x-3)^2$ → $(x-3)^2=x^2-6x+9$, tsy $x^2-9$ → ✅ $x^2-9=(x-3)(x+3)$.</li>
</ul>`,
      recap: `<ul>
<li>$(a+b)^2=a^2+2ab+b^2$ ; $(a-b)^2=a^2-2ab+b^2$ ; $(a+b)(a-b)=a^2-b^2$.</li>
<li>Mamelatra : vokatra $\\to$ fitambarana. Manao ho vokatra : fitambarana $\\to$ vokatra.</li>
<li>Manao ho vokatra : tadiavo aloha ny anton-javatra iraisana ; raha tsy misy, jereo ny fitoviana miavaka.</li>
<li>Vokatra mitovy 0 : $A\\times B=0\\Rightarrow A=0$ na $B=0$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method:</b> factorise with a special identity read right to left, then solve using the zero-product rule.</p>
<p>Factorise $16x^2-40x+25$, then solve $16x^2-40x+25=0$.</p>
<ol>
<li>Three terms with a $-$ in the middle: think of $(a-b)^2=a^2-2ab+b^2$.</li>
<li>Find $a$ and $b$: $16x^2=(4x)^2$ so $a=4x$; $25=5^2$ so $b=5$.</li>
<li>Check the middle term: $2ab=2\\times 4x\\times 5=40x$ ✓. So $16x^2-40x+25=(4x-5)^2$.</li>
<li>A square is zero only when its base is: $4x-5=0$, so $x=\\dfrac{5}{4}$.</li>
</ol>
<p><b>Check:</b> for $x=\\frac{5}{4}$, $16\\times\\frac{25}{16}-40\\times\\frac{5}{4}+25=25-50+25=0$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x+5)^2=x^2+25$ → the middle term $2ab$ is missing; for $x=1$: $36\\ne 26$ → ✅ $(x+5)^2=x^2+10x+25$.</li>
<li>❌ $(x-4)^2=x^2-8x-16$ → $(-4)^2=+16$, a square is never negative → ✅ $(x-4)^2=x^2-8x+16$.</li>
<li>❌ $x^2-9=(x-3)^2$ → $(x-3)^2=x^2-6x+9$, not $x^2-9$ → ✅ $x^2-9=(x-3)(x+3)$.</li>
</ul>`,
      recap: `<ul>
<li>$(a+b)^2=a^2+2ab+b^2$; $(a-b)^2=a^2-2ab+b^2$; $(a+b)(a-b)=a^2-b^2$.</li>
<li>Expand: product $\\to$ sum. Factorise: sum $\\to$ product.</li>
<li>To factorise: look for a common factor first, otherwise recognise an identity (two squares and a double product, or a difference of squares).</li>
<li>Zero product: $A\\times B=0\\Rightarrow A=0$ or $B=0$.</li>
</ul>`
    }
  },

  'malagasy/isa-toerana-lehibe': {
    fr: {
      example: `<p><b>Méthode :</b> placer les chiffres dans le tableau des rangs, lire la valeur de chacun, puis comparer de gauche à droite.</p>
<p>Étudier le nombre 5 306 482 et le comparer à 5 360 482.</p>
<ol>
<li>On place les chiffres : 5 millions, 3 centaines de mille, 0 dizaine de mille, 6 mille, 4 centaines, 8 dizaines, 2 unités. Le rang donne la valeur.</li>
<li>Décomposition : $$5\\,306\\,482=5\\,000\\,000+300\\,000+6\\,000+400+80+2.$$ Le 0 ne s'écrit pas dans la somme, mais il tient la place des dizaines de mille.</li>
<li>Le 3 est aux centaines de mille : sa valeur est 300 000.</li>
<li>Comparaison : les deux nombres ont 7 chiffres. On lit de gauche à droite : 5 = 5, 3 = 3, puis 0 contre 6. Comme $0<6$, on a $5\\,306\\,482<5\\,360\\,482$.</li>
</ol>
<p><b>Vérification :</b> la différence $5\\,360\\,482-5\\,306\\,482$ vaut $54\\,000$, positive. ✓</p>`,
      mistakes: `<ul>
<li>❌ « deux mille quarante » s'écrit 2 40 → on a oublié le 0 de la centaine, qui garde la place → ✅ $2\\,040$.</li>
<li>❌ dans 4 072 351, le 7 vaut 7 → la valeur dépend du rang ; le 7 est aux dizaines de mille → ✅ il vaut $70\\,000$.</li>
<li>❌ $99\\,999>100\\,000$ car $9>1$ → on a comparé les premiers chiffres sans compter les chiffres → ✅ 100 000 a 6 chiffres et 99 999 en a 5, donc $99\\,999<100\\,000$.</li>
</ul>`,
      recap: `<ul>
<li>La valeur d'un chiffre dépend de son rang : unités, dizaines, centaines, mille, dizaines de mille, centaines de mille, millions.</li>
<li>Un nombre se décompose en somme des valeurs de ses chiffres ; le 0 garde une place vide.</li>
<li>Comparer : d'abord le nombre de chiffres, puis de gauche à droite jusqu'au premier chiffre différent.</li>
<li>Multiplier par 10 décale les chiffres d'un rang vers la gauche (on ajoute un 0).</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba :</b> apetraho ao amin’ny tabilao ny tarehimarika, vakio ny sandan’ny tsirairay, avy eo ampitahao avy any ankavia mankany ankavanana.</p>
<p>Fantaro ny isa 5 306 482 ary ampitahao amin’ny 5 360 482.</p>
<ol>
<li>Apetraka ny tarehimarika : 5 tapitrisa, 3 hetsy, 0 alina, 6 arivo, 4 zato, 8 folo, 2 ray. Ny toerana no mamaritra ny sanda.</li>
<li>Fanorenana : $$5\\,306\\,482=5\\,000\\,000+300\\,000+6\\,000+400+80+2.$$ Tsy soratana ao amin’ny fitambarana ny 0, fa mitazona ny toeran’ny alina izy.</li>
<li>Ny 3 dia eo amin’ny hetsy : 300 000 ny sandany.</li>
<li>Fampitahana : 7 ny tarehimarika amin’ny roa. Vakiana avy any ankavia : 5 = 5, 3 = 3, avy eo 0 sy 6. Satria $0<6$, dia $5\\,306\\,482<5\\,360\\,482$.</li>
</ol>
<p><b>Fanamarinana :</b> ny fahasamihafana $5\\,360\\,482-5\\,306\\,482$ dia $54\\,000$, tsara. ✓</p>`,
      mistakes: `<ul>
<li>❌ « roa arivo sy efa-polo » soratana hoe 2 40 → nohadinoina ny 0 eo amin’ny zato, izay mitazona ny toerana → ✅ $2\\,040$.</li>
<li>❌ ao amin’ny 4 072 351, 7 ny sandan’ny 7 → miankina amin’ny toerana ny sanda ; eo amin’ny alina ny 7 → ✅ $70\\,000$ ny sandany.</li>
<li>❌ $99\\,999>100\\,000$ satria $9>1$ → ny tarehimarika voalohany ihany no nampitahaina, tsy nisy nanisa ny isan’ny tarehimarika → ✅ 6 ny tarehimarika amin’ny 100 000 ary 5 amin’ny 99 999, ka $99\\,999<100\\,000$.</li>
</ul>`,
      recap: `<ul>
<li>Miankina amin’ny toerana ny sandan’ny tarehimarika : ray, folo, zato, arivo, alina, hetsy, tapitrisa.</li>
<li>Ny isa dia fitambaran’ny sandan’ny tarehimarika ; ny 0 dia mitazona toerana foana.</li>
<li>Fampitahana : ny isan’ny tarehimarika aloha, avy eo avy any ankavia hatramin’ny tarehimarika voalohany tsy mitovy.</li>
<li>Ny fampitomboana amin’ny 10 dia mampifindra ny tarehimarika toerana iray mankany ankavanana (ampiana 0).</li>
</ul>`
    },
    en: {
      example: `<p><b>Method:</b> place the digits in the place-value table, read the value of each, then compare from left to right.</p>
<p>Study the number 5,306,482 and compare it with 5,360,482.</p>
<ol>
<li>Place the digits: 5 millions, 3 hundred-thousands, 0 ten-thousands, 6 thousands, 4 hundreds, 8 tens, 2 ones. The place gives the value.</li>
<li>Expanded form: $$5\\,306\\,482=5\\,000\\,000+300\\,000+6\\,000+400+80+2.$$ The 0 is not written in the sum, but it holds the ten-thousands place.</li>
<li>The 3 is in the hundred-thousands place: its value is 300,000.</li>
<li>Comparison: both numbers have 7 digits. Read from the left: 5 = 5, 3 = 3, then 0 against 6. Since $0<6$, $5\\,306\\,482<5\\,360\\,482$.</li>
</ol>
<p><b>Check:</b> the difference $5\\,360\\,482-5\\,306\\,482$ is $54\\,000$, positive. ✓</p>`,
      mistakes: `<ul>
<li>❌ "two thousand forty" is written 2 40 → the 0 in the hundreds place was forgotten; it holds the place → ✅ $2\\,040$.</li>
<li>❌ in 4,072,351 the 7 is worth 7 → a digit's value depends on its place; the 7 is in the ten-thousands place → ✅ it is worth $70\\,000$.</li>
<li>❌ $99\\,999>100\\,000$ because $9>1$ → only the first digits were compared, without counting digits → ✅ 100,000 has 6 digits and 99,999 has 5, so $99\\,999<100\\,000$.</li>
</ul>`,
      recap: `<ul>
<li>A digit's value depends on its place: ones, tens, hundreds, thousands, ten-thousands, hundred-thousands, millions.</li>
<li>A number is the sum of the values of its digits; a 0 holds an empty place.</li>
<li>To compare: first the number of digits, then left to right up to the first different digit.</li>
<li>Multiplying by 10 shifts every digit one place to the left (add a 0).</li>
</ul>`
    }
  },

  'malagasy/coordonnees-halavirana': {
    fr: {
      example: `<p><b>Méthode :</b> différences de coordonnées, théorème de Pythagore, puis moyenne des coordonnées pour le milieu.</p>
<p>$A(-1\\,;\\,-2)$ et $B(4\\,;\\,10)$. Calculer $AB$ et le milieu $M$ de $[AB]$.</p>
<ol>
<li>On calcule les écarts : $x_B-x_A=4-(-1)=5$ et $y_B-y_A=10-(-2)=12$. Ce sont les côtés de l'angle droit du triangle rectangle de la figure.</li>
<li>Par Pythagore : $$\\begin{aligned}AB&=\\sqrt{5^2+12^2}\\\\&=\\sqrt{25+144}\\\\&=\\sqrt{169}=13.\\end{aligned}$$</li>
<li>Le milieu est la moyenne des coordonnées : $$M=\\left(\\frac{-1+4}{2}\\,;\\,\\frac{-2+10}{2}\\right)=(1{,}5\\,;\\,4).$$</li>
</ol>
<p><b>Vérification :</b> $MA^2=(2{,}5)^2+6^2=6{,}25+36=42{,}25=6{,}5^2$, donc $MA=6{,}5=\\frac{13}{2}$ : $M$ est bien au milieu. ✓</p>`,
      mistakes: `<ul>
<li>❌ $AB=25+144=169$ → on a oublié la racine carrée ; 169 est $AB^2$ → ✅ $AB=\\sqrt{169}=13$.</li>
<li>❌ $\\sqrt{25+144}=5+12=17$ → la racine d'une somme n'est pas la somme des racines → ✅ $\\sqrt{169}=13$.</li>
<li>❌ pour $A(-1\\,;\\,-2)$ et $B(4\\,;\\,10)$ : $x_B-x_A=4-1=3$ → la soustraction d'un nombre négatif a été mal faite → ✅ $4-(-1)=5$.</li>
</ul>`,
      recap: `<ul>
<li>$AB=\\sqrt{\\Delta x^2+\\Delta y^2}$ avec $\\Delta x=x_B-x_A$ et $\\Delta y=y_B-y_A$ (repère orthonormé) : c'est Pythagore.</li>
<li>Milieu de $[AB]$ : $\\left(\\dfrac{x_A+x_B}{2}\\,;\\,\\dfrac{y_A+y_B}{2}\\right)$.</li>
<li>Méthode : écarts $\\to$ carrés $\\to$ somme $\\to$ racine ; attention aux signes avec les nombres négatifs.</li>
<li>$ABC$ est rectangle en $A$ si $BC^2=AB^2+AC^2$.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba :</b> fahasamihafan’ny coordonnées, teorema an’i Pitagora, avy eo salan’ny coordonnées ho an’ny afovoany.</p>
<p>$A(-1\\,;\\,-2)$ ary $B(4\\,;\\,10)$. Kajio ny $AB$ sy ny afovoan’ny $[AB]$, izay $M$.</p>
<ol>
<li>Kajio ny fahasamihafana : $x_B-x_A=4-(-1)=5$ ary $y_B-y_A=10-(-2)=12$. Ireo no lafin’ny zoro mahitsy ao amin’ny telozoro mahitsizoro eo amin’ny sary.</li>
<li>Araka ny teorema an’i Pitagora : $$\\begin{aligned}AB&=\\sqrt{5^2+12^2}\\\\&=\\sqrt{25+144}\\\\&=\\sqrt{169}=13.\\end{aligned}$$</li>
<li>Ny afovoany dia salan’ny coordonnées : $$M=\\left(\\frac{-1+4}{2}\\,;\\,\\frac{-2+10}{2}\\right)=(1{,}5\\,;\\,4).$$</li>
</ol>
<p><b>Fanamarinana :</b> $MA^2=(2{,}5)^2+6^2=6{,}25+36=42{,}25=6{,}5^2$, ka $MA=6{,}5=\\frac{13}{2}$ : afovoany marina ny $M$. ✓</p>`,
      mistakes: `<ul>
<li>❌ $AB=25+144=169$ → nohadinoina ny racine carrée ; ny 169 dia $AB^2$ → ✅ $AB=\\sqrt{169}=13$.</li>
<li>❌ $\\sqrt{25+144}=5+12=17$ → tsy mitovy amin’ny fitambaran’ny racine ny racine an’ny fitambarana → ✅ $\\sqrt{169}=13$.</li>
<li>❌ ho an’ny $A(-1\\,;\\,-2)$ sy $B(4\\,;\\,10)$ : $x_B-x_A=4-1=3$ → diso ny fanalana isa ambanin’ny 0 → ✅ $4-(-1)=5$.</li>
</ul>`,
      recap: `<ul>
<li>$AB=\\sqrt{\\Delta x^2+\\Delta y^2}$ izay $\\Delta x=x_B-x_A$ ary $\\Delta y=y_B-y_A$ (repère orthonormé) : teorema an’i Pitagora izany.</li>
<li>Afovoan’ny $[AB]$ : $\\left(\\dfrac{x_A+x_B}{2}\\,;\\,\\dfrac{y_A+y_B}{2}\\right)$.</li>
<li>Fomba : fahasamihafana $\\to$ carré $\\to$ fitambarana $\\to$ racine ; mitandrema ny famantarana rehefa isa ambanin’ny 0.</li>
<li>Mahitsizoro ao $A$ ny $ABC$ raha $BC^2=AB^2+AC^2$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method:</b> coordinate differences, Pythagoras' theorem, then the average of the coordinates for the midpoint.</p>
<p>$A(-1\\,;\\,-2)$ and $B(4\\,;\\,10)$. Find $AB$ and the midpoint $M$ of $[AB]$.</p>
<ol>
<li>Find the differences: $x_B-x_A=4-(-1)=5$ and $y_B-y_A=10-(-2)=12$. These are the legs of the right triangle in the figure.</li>
<li>By Pythagoras: $$\\begin{aligned}AB&=\\sqrt{5^2+12^2}\\\\&=\\sqrt{25+144}\\\\&=\\sqrt{169}=13.\\end{aligned}$$</li>
<li>The midpoint is the average of the coordinates: $$M=\\left(\\frac{-1+4}{2}\\,;\\,\\frac{-2+10}{2}\\right)=(1.5\\,;\\,4).$$</li>
</ol>
<p><b>Check:</b> $MA^2=(2.5)^2+6^2=6.25+36=42.25=6.5^2$, so $MA=6.5=\\frac{13}{2}$: $M$ is indeed the midpoint. ✓</p>`,
      mistakes: `<ul>
<li>❌ $AB=25+144=169$ → the square root was forgotten; 169 is $AB^2$ → ✅ $AB=\\sqrt{169}=13$.</li>
<li>❌ $\\sqrt{25+144}=5+12=17$ → the root of a sum is not the sum of the roots → ✅ $\\sqrt{169}=13$.</li>
<li>❌ for $A(-1\\,;\\,-2)$ and $B(4\\,;\\,10)$: $x_B-x_A=4-1=3$ → subtracting a negative number went wrong → ✅ $4-(-1)=5$.</li>
</ul>`,
      recap: `<ul>
<li>$AB=\\sqrt{\\Delta x^2+\\Delta y^2}$ with $\\Delta x=x_B-x_A$ and $\\Delta y=y_B-y_A$ (orthonormal frame): it is Pythagoras.</li>
<li>Midpoint of $[AB]$: $\\left(\\dfrac{x_A+x_B}{2}\\,;\\,\\dfrac{y_A+y_B}{2}\\right)$.</li>
<li>Method: differences $\\to$ squares $\\to$ sum $\\to$ root; watch the signs with negative numbers.</li>
<li>$ABC$ has a right angle at $A$ if $BC^2=AB^2+AC^2$.</li>
</ul>`
    }
  }
};
