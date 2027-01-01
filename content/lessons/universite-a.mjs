export const addons = {
'limite-derivee': {
fr: {
formaliseMore: `<div class="thm"><p><b>Définition.</b> $f$ est dérivable en $a$ si</p>$$g(h)=\\frac{f(a+h)-f(a)}{h}$$<p>a une limite $f^{\\prime}(a)$ quand $h\\to 0$.</p></div>
<div class="thm"><p><b>Théorème.</b> Si $f$ est dérivable en $a$, elle est continue en $a$.</p></div>
<p><b>Preuve.</b> Pour $h\\ne 0, f(a+h)-f(a)=h\\cdot g(h)$. Quand $h\\to 0, g(h)\\to f^{\\prime}(a)$ et $h\\to 0$, donc le produit tend vers $0\\cdot f^{\\prime}(a)=0$ (la limite d’un produit est le produit des limites). Ainsi $f(a+h)\\to f(a)$. ∎ La réciproque est fausse : voir l’exercice 3.</p>`,
practice: [
{ q: `<p>Démontrer avec $\\varepsilon$ et $\\delta$ que</p>$$\\lim_{h\\to 0} (3h+2)=2.$$`, a: `<p>$|(3h+2)-2|=3|h|$. Soit $\\varepsilon \\gt 0$ ; posons $\\delta=\\frac{\\varepsilon}{3}$. Si $0\\lt |h|\\lt \\delta$ alors $3|h|\\lt \\varepsilon$. ∎</p>` },
{ q: `<p>Montrer que $(x^{3})^{\\prime}=3x^{2}$ en un point $a$, en trouvant $\\delta$ en fonction de $\\varepsilon$.</p>`, a: `<p>$(a+h)^{3}-a^{3}=h(3a^{2}+3ah+h^{2})$, donc $g(h)-3a^{2}=3ah+h^{2}=h(3a+h)$. Si $|h|\\le 1$ alors $|h(3a+h)|\\le |h|(3|a|+1)$. Posons</p>$$\\delta=\\min\\left(1, \\frac{\\varepsilon}{3|a|+1}\\right)$$<p>: pour $0\\lt |h|\\lt \\delta$, l’écart est $\\lt \\varepsilon$. ∎</p>` },
{ q: `<p>Montrer que $f(x)=|x|$ n’est pas dérivable en 0, bien qu’elle y soit continue.</p>`, a: `<p>Continue : $||x|-0|=|x|$, prendre $\\delta=\\varepsilon$. Pour la dérivée, $g(h)=\\frac{|h|}{h}$ vaut 1 pour $h\\gt 0$ et $-1$ pour $h\\lt 0$. Si $g$ avait une limite $L$, prenons $\\varepsilon=1$ : il existe $\\delta$ tel que $|g(h)-L|\\lt 1$ pour $0\\lt |h|\\lt \\delta$. Avec $h=\\pm \\frac{\\delta}{2}$ : $|1-L|\\lt 1$ et $|-1-L|\\lt 1$. Alors $2=|(1-L)+(1+L)|\\le |1-L|+|1+L|\\lt 2$, absurde. ∎</p>` },
{ q: `<p>Démontrer la règle du produit : si $f$ et $g$ sont dérivables en $a, (fg)^{\\prime}(a)=f^{\\prime}(a)g(a)+f(a)g^{\\prime}(a)$.</p>`, a: `$$\\begin{aligned}&(fg)(a+h)-(fg)(a) \\\\ &=f(a+h)[g(a+h)-g(a)] \\\\ &\\quad{}+g(a)[f(a+h)-f(a)].\\end{aligned}$$<p>Divisons par $h$ et faisons tendre $h$ vers 0 : $f(a+h)\\to f(a)$ (continuité, théorème ci-dessus), et les deux quotients tendent vers $g^{\\prime}(a)$ et $f^{\\prime}(a)$. D’où le résultat. ∎</p>` }
] },
en: {
formaliseMore: `<div class="thm"><p><b>Definition.</b> $f$ is differentiable at $a$ if</p>$$g(h)=\\frac{f(a+h)-f(a)}{h}$$<p>has a limit $f^{\\prime}(a)$ as $h\\to 0$.</p></div>
<div class="thm"><p><b>Theorem.</b> If $f$ is differentiable at $a$ then it is continuous at $a$.</p></div>
<p><b>Proof.</b> For $h\\ne 0, f(a+h)-f(a)=h\\cdot g(h)$. As $h\\to 0, g(h)\\to f^{\\prime}(a)$ and $h\\to 0$, so the product tends to $0\\cdot f^{\\prime}(a)=0$ (the limit of a product is the product of the limits). Hence $f(a+h)\\to f(a)$. ∎ The converse is false: see exercise 3.</p>`,
practice: [
{ q: `<p>Prove with $\\varepsilon$ and $\\delta$ that</p>$$\\lim_{h\\to 0} (3h+2)=2.$$`, a: `<p>$|(3h+2)-2|=3|h|$. Given $\\varepsilon \\gt 0$ let $\\delta=\\frac{\\varepsilon}{3}$. If $0\\lt |h|\\lt \\delta$ then $3|h|\\lt \\varepsilon$. ∎</p>` },
{ q: `<p>Show that $(x^{3})^{\\prime}=3x^{2}$ at a point $a$, finding $\\delta$ in terms of $\\varepsilon$.</p>`, a: `<p>$(a+h)^{3}-a^{3}=h(3a^{2}+3ah+h^{2})$, so $g(h)-3a^{2}=3ah+h^{2}=h(3a+h)$. If $|h|\\le 1$ then $|h(3a+h)|\\le |h|(3|a|+1)$. Let</p>$$\\delta=\\min\\left(1, \\frac{\\varepsilon}{3|a|+1}\\right)$$<p>: for $0\\lt |h|\\lt \\delta$ the gap is $\\lt \\varepsilon$. ∎</p>` },
{ q: `<p>Show that $f(x)=|x|$ is not differentiable at 0 although it is continuous there.</p>`, a: `<p>Continuous: $||x|-0|=|x|$, take $\\delta=\\varepsilon$. For the derivative, $g(h)=\\frac{|h|}{h}$ equals 1 for $h\\gt 0$ and $-1$ for $h\\lt 0$. If $g$ had a limit $L$, take $\\varepsilon=1$: there is $\\delta$ with $|g(h)-L|\\lt 1$ for $0\\lt |h|\\lt \\delta$. With $h=\\pm \\frac{\\delta}{2}$: $|1-L|\\lt 1$ and $|-1-L|\\lt 1$. Then $2=|(1-L)+(1+L)|\\le |1-L|+|1+L|\\lt 2$, absurd. ∎</p>` },
{ q: `<p>Prove the product rule: if $f$ and $g$ are differentiable at $a, (fg)^{\\prime}(a)=f^{\\prime}(a)g(a)+f(a)g^{\\prime}(a)$.</p>`, a: `$$\\begin{aligned}&(fg)(a+h)-(fg)(a) \\\\ &=f(a+h)[g(a+h)-g(a)] \\\\ &\\quad{}+g(a)[f(a+h)-f(a)].\\end{aligned}$$<p>Divide by $h$ and let $h\\to 0$: $f(a+h)\\to f(a)$ (continuity, theorem above) and the two quotients tend to $g^{\\prime}(a)$ and $f^{\\prime}(a)$. Hence the result. ∎</p>` }
] }
},
'recurrence': {
fr: {
formaliseMore: `<div class="thm"><p><b>Récurrence forte.</b> Si pour tout $n\\ge 1$, [$P(1), \\dots , P(n-1)$ vraies] $\\Rightarrow P(n)$, alors $P(n)$ est vraie pour tout $n\\ge 1$.</p></div>
<div class="thm"><p><b>Inégalité de Bernoulli.</b> Pour tout réel $x\\ge -1$ et tout entier $n\\ge 0$ : $(1+x)^{n}\\ge 1+nx$.</p></div>
<p><b>Preuve.</b> Pour $n=0$ : $1\\ge 1$. Si $(1+x)^{n}\\ge 1+nx$, comme $1+x\\ge 0$ on peut multiplier :</p>$$\\begin{aligned}(1+x)^{n+1} &\\ge (1+nx)(1+x) \\\\ &=1+(n+1)x+nx^{2} \\\\ &\\ge 1+(n+1)x.\\qquad\\blacksquare\\end{aligned}$$
<p><b>Attention.</b> Les deux étapes sont indispensables. Sans initialisation, « $n=n+1$ » se « démontre » par récurrence ; sans hérédité, vérifier 1000 cas ne prouve rien.</p>`,
practice: [
{ q: `<p>Démontrer que</p>$$\\begin{aligned}&1^{2}+2^{2}+\\dots +n^{2} \\\\ &=\\frac{n(n+1)(2n+1)}{6}.\\end{aligned}$$`, a: `<p>$n=1$ : $1=1\\cdot 2\\cdot \\frac{3}{6}$. Hérédité :</p>$$\\begin{aligned}&\\frac{n(n+1)(2n+1)}{6}+(n+1)^{2} \\\\ &=(n+1)\\frac{[n(2n+1)+6(n+1)]}{6} \\\\ &=\\frac{(n+1)(2n^{2}+7n+6)}{6} \\\\ &=\\frac{(n+1)(n+2)(2n+3)}{6},\\end{aligned}$$<p>formule au rang $n+1$. ∎</p>` },
{ q: `<p>Montrer que $7^{n}-1$ est divisible par 6 pour tout $n\\ge 0$.</p>`, a: `<p>$n=0$ : 0. Si $6\\mid 7^{n}-1$, alors $7^{n+1}-1=7(7^{n}-1)+6$, multiple de 6. ∎</p>` },
{ q: `<p>Soit $(F_{n})$ la suite de Fibonacci : $F_{1}=F_{2}=1, F_{n+2}=F_{n+1}+F_{n}$. Montrer que $F_{1}+\\dots +F_{n}=F_{n+2}-1$.</p>`, a: `<p>$n=1$ : $F_{1}=1=F_{3}-1=2-1$. Hérédité :</p>$$\\begin{aligned}&F_{1}+\\dots +F_{n}+F_{n+1} \\\\ &=F_{n+2}-1+F_{n+1} \\\\ &=F_{n+3}-1.\\qquad\\blacksquare\\end{aligned}$$` },
{ q: `<p>Par récurrence forte, montrer que tout entier $n\\ge 2$ est un produit de nombres premiers.</p>`, a: `<p>Supposons le résultat pour tous les entiers de 2 à $n-1$. Si $n$ est premier, c’est un produit d’un seul facteur. Sinon $n=ab$ avec $2\\le a, b\\le n-1$ ; par hypothèse $a$ et $b$ sont des produits de premiers, donc $n$ aussi. ∎</p>` },
{ q: `<p>« Démonstration » : tous les chevaux d’un troupeau de $n$ chevaux ont la même couleur. $n=1$ : évident. Hérédité : dans un troupeau de $n+1$ chevaux, retirons un cheval : les $n$ restants ont la même couleur ; remettons-le et retirons-en un autre : les $n$ restants ont la même couleur ; les deux groupes se recoupent, donc tous les chevaux ont la même couleur. Où est l’erreur ?</p>`, a: `<p>L’argument « les deux groupes se recoupent » suppose qu’il y a un cheval commun aux deux groupes de $n$ chevaux, ce qui exige $n\\ge 2$. Pour passer de $n=1$ à $n+1=2$, les deux groupes sont {cheval 1} et {cheval 2}, sans cheval commun : l’implication $P(1)\\Rightarrow P(2)$ est fausse. L’hérédité n’est donc pas valable pour tout $n\\ge 1$.</p>` }
] },
en: {
formaliseMore: `<div class="thm"><p><b>Strong induction.</b> If for every $n\\ge 1$, [$P(1), \\dots , P(n-1)$ true] $\\Rightarrow P(n)$, then $P(n)$ is true for every $n\\ge 1$.</p></div>
<div class="thm"><p><b>Bernoulli’s inequality.</b> For every real $x\\ge -1$ and integer $n\\ge 0$: $(1+x)^{n}\\ge 1+nx$.</p></div>
<p><b>Proof.</b> For $n=0$: $1\\ge 1$. If $(1+x)^{n}\\ge 1+nx$, since $1+x\\ge 0$ we may multiply:</p>$$\\begin{aligned}(1+x)^{n+1} &\\ge (1+nx)(1+x) \\\\ &=1+(n+1)x+nx^{2} \\\\ &\\ge 1+(n+1)x.\\qquad\\blacksquare\\end{aligned}$$
<p><b>Warning.</b> Both steps are essential. Without the base case, “$n=n+1$” can be “proved” by induction; without the inductive step, checking 1000 cases proves nothing.</p>`,
practice: [
{ q: `<p>Prove that</p>$$\\begin{aligned}&1^{2}+2^{2}+\\dots +n^{2} \\\\ &=\\frac{n(n+1)(2n+1)}{6}.\\end{aligned}$$`, a: `<p>$n=1$: $1=1\\cdot 2\\cdot \\frac{3}{6}$. Inductive step:</p>$$\\begin{aligned}&\\frac{n(n+1)(2n+1)}{6}+(n+1)^{2} \\\\ &=(n+1)\\frac{[n(2n+1)+6(n+1)]}{6} \\\\ &=\\frac{(n+1)(2n^{2}+7n+6)}{6} \\\\ &=\\frac{(n+1)(n+2)(2n+3)}{6},\\end{aligned}$$<p>the formula at rank $n+1$. ∎</p>` },
{ q: `<p>Show that $7^{n}-1$ is divisible by 6 for every $n\\ge 0$.</p>`, a: `<p>$n=0$: 0. If $6\\mid 7^{n}-1$ then $7^{n+1}-1=7(7^{n}-1)+6$, a multiple of 6. ∎</p>` },
{ q: `<p>Let $(F_{n})$ be the Fibonacci sequence: $F_{1}=F_{2}=1, F_{n+2}=F_{n+1}+F_{n}$. Show that $F_{1}+\\dots +F_{n}=F_{n+2}-1$.</p>`, a: `<p>$n=1$: $F_{1}=1=F_{3}-1=2-1$. Inductive step:</p>$$\\begin{aligned}&F_{1}+\\dots +F_{n}+F_{n+1} \\\\ &=F_{n+2}-1+F_{n+1} \\\\ &=F_{n+3}-1.\\qquad\\blacksquare\\end{aligned}$$` },
{ q: `<p>Using strong induction show that every integer $n\\ge 2$ is a product of primes.</p>`, a: `<p>Assume the result for all integers from 2 to $n-1$. If $n$ is prime it is a product of one factor. Otherwise $n=ab$ with $2\\le a, b\\le n-1$; by hypothesis $a$ and $b$ are products of primes, hence so is $n$. ∎</p>` },
{ q: `<p>“Proof” that all horses in a herd of $n$ horses have the same colour. $n=1$: obvious. Step: in a herd of $n+1$ horses remove one: the remaining $n$ have the same colour; put it back and remove another: the remaining $n$ have the same colour; the two groups overlap, so all horses share one colour. Where is the error?</p>`, a: `<p>The claim “the two groups overlap” needs a horse common to both groups of $n$ horses, which requires $n\\ge 2$. From $n=1$ to $n+1=2$ the two groups are {horse 1} and {horse 2}, with no common horse: the implication $P(1)\\Rightarrow P(2)$ is false. The inductive step is therefore not valid for every $n\\ge 1$.</p>` }
] }
}
};
