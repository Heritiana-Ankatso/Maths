export default {
  'sat/sat-exponential': {
    fr: {
      example: `<p><b>Méthode : repérer le facteur multiplicatif, puis écrire $a\\,b^{t}$.</b></p>
<p>Un ordinateur acheté 1&nbsp;200&nbsp;&#36; perd 20 % de sa valeur chaque année. Quelle est sa valeur après 3 ans ?</p>
<ol>
<li>Une perte de 20 % correspond à $r=-0{,}20$, donc à chaque année on multiplie par $1+r=0{,}8$ (on garde 80 % de la valeur).</li>
<li>La valeur de départ est $a=1\\,200$ et le temps se compte en années, donc $V(t)=1\\,200\\times 0{,}8^{t}$.</li>
<li>Pour $t=3$ :
$$\\begin{aligned}
V(3) &= 1\\,200\\times 0{,}8^{3} \\\\
&= 1\\,200\\times 0{,}512 \\\\
&= 614{,}4\\,.
\\end{aligned}$$</li>
<li>Vérification année par année : $1\\,200\\to 960\\to 768\\to 614{,}4$. ✓</li>
</ol>
<p>L’ordinateur vaut 614,40&nbsp;&#36; après 3 ans.</p>`,
      mistakes: `<ul>
<li>❌ « Croissance de 5 % : $f(t)=200\\,(0{,}05)^{t}$ » → $0{,}05$ est le taux, pas le facteur : la quantité s’effondrerait (après 2 ans on aurait $0{,}5$) → ✅ $f(t)=200\\,(1{,}05)^{t}$, soit $220{,}5$ après 2 ans.</li>
<li>❌ « Deux baisses de 15 % font 30 % de baisse : $24\\,000\\times 0{,}7$ » → la deuxième baisse s’applique à une valeur déjà réduite → ✅ $24\\,000\\times 0{,}85^{2}=17\\,340$ (baisse totale de 27,75 %).</li>
<li>❌ « $1{,}2^{t}=2{,}4^{\\frac{t}{2}}$ » → on a multiplié par 2 au lieu de mettre au carré → ✅ $1{,}2^{t}=(1{,}2^{2})^{\\frac{t}{2}}=1{,}44^{\\frac{t}{2}}$.</li>
</ul>`,
      recap: `<ul>
<li>Variation de $r$ % par période : facteur $1+r$, donc $f(t)=a(1+r)^{t}$ (avec $r<0$ pour une baisse).</li>
<li>Multiplication par $b$ toutes les $p$ périodes : $f(t)=a\\,b^{\\frac{t}{p}}$.</li>
<li>Les pourcentages successifs se multiplient, ils ne s’additionnent pas.</li>
<li>Pour changer de période : $b^{t}=(b^{2})^{\\frac{t}{2}}$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: find the multiplying factor, then write $a\\,b^{t}$.</b></p>
<p>A laptop bought for &#36;1,200 loses 20% of its value each year. What is it worth after 3 years?</p>
<ol>
<li>A 20% loss means $r=-0.20$, so each year we multiply by $1+r=0.8$ (we keep 80% of the value).</li>
<li>The starting value is $a=1{,}200$ and time is counted in years, so $V(t)=1{,}200\\times 0.8^{t}$.</li>
<li>For $t=3$:
$$\\begin{aligned}
V(3) &= 1{,}200\\times 0.8^{3} \\\\
&= 1{,}200\\times 0.512 \\\\
&= 614.4\\,.
\\end{aligned}$$</li>
<li>Check year by year: $1{,}200\\to 960\\to 768\\to 614.4$. ✓</li>
</ol>
<p>The laptop is worth &#36;614.40 after 3 years.</p>`,
      mistakes: `<ul>
<li>❌ "5% growth: $f(t)=200\\,(0.05)^{t}$" → $0.05$ is the rate, not the factor, so the quantity would collapse (after 2 years it would be $0.5$) → ✅ $f(t)=200\\,(1.05)^{t}$, which gives $220.5$ after 2 years.</li>
<li>❌ "Two 15% drops make a 30% drop: $24{,}000\\times 0.7$" → the second drop applies to a value that is already smaller → ✅ $24{,}000\\times 0.85^{2}=17{,}340$ (a total drop of 27.75%).</li>
<li>❌ "$1.2^{t}=2.4^{\\frac{t}{2}}$" → that doubles 1.2 instead of squaring it → ✅ $1.2^{t}=(1.2^{2})^{\\frac{t}{2}}=1.44^{\\frac{t}{2}}$.</li>
</ul>`,
      recap: `<ul>
<li>A change of $r$ per period has factor $1+r$, so $f(t)=a(1+r)^{t}$ (with $r<0$ for a decrease).</li>
<li>Multiplying by $b$ every $p$ periods gives $f(t)=a\\,b^{\\frac{t}{p}}$.</li>
<li>Successive percentages multiply; they do not add.</li>
<li>To change the period length: $b^{t}=(b^{2})^{\\frac{t}{2}}$.</li>
</ul>`,
    },
  },

  'malagasy/fampitoviana': {
    fr: {
      example: `<p><b>Méthode : regrouper les $x$ d’un côté et les nombres de l’autre, en faisant la même chose des deux côtés.</b></p>
<p>Résolvons $7x-4=3x+20$.</p>
<ol>
<li>On retire $3x$ des deux côtés pour n’avoir des $x$ que d’un seul côté : $4x-4=20$.</li>
<li>On ajoute 4 des deux côtés pour isoler $4x$ : $4x=24$.</li>
<li>On divise les deux côtés par 4 (non nul) : $x=6$.</li>
<li>Vérification dans l’équation de départ : à gauche $7\\times 6-4=38$, à droite $3\\times 6+20=38$. ✓</li>
</ol>
<p>Chaque étape est réversible, donc $x=6$ est la seule solution.</p>`,
      mistakes: `<ul>
<li>❌ $2x+3=11\\Rightarrow 2x=11+3=14$ → on a ajouté 3 au lieu de le retirer (les deux côtés doivent subir la même opération) → ✅ $2x=11-3=8$, donc $x=4$.</li>
<li>❌ $2x+6=10\\Rightarrow x+6=5$ → on a divisé un seul terme par 2 → ✅ on divise tout le membre : $x+3=5$, donc $x=2$ (contrôle : $2\\times 2+6=10$).</li>
<li>❌ $5x-7=2x+11\\Rightarrow 3x=11-7=4$ → après avoir retiré $2x$, le $-7$ est resté à gauche et doit être traité → ✅ $3x-7=11$, puis $3x=18$, donc $x=6$.</li>
</ul>`,
      recap: `<ul>
<li>Une équation est une balance : ce que l’on fait d’un côté, on le fait de l’autre.</li>
<li>$ax+b=c\\iff x=\\dfrac{c-b}{a}$ si $a\\ne 0$.</li>
<li>Méthode : regrouper les $x$, isoler $ax$, puis diviser par $a$.</li>
<li>Toujours vérifier en remplaçant $x$ dans l’équation de départ.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : ataovy miaraka amin’ny lafiny iray ny $x$ rehetra, ary ny isa rehetra amin’ny lafiny iray hafa. Izay atao amin’ny lafiny iray dia atao amin’ny lafiny faharoa.</b></p>
<p>Vahaolana ny $7x-4=3x+20$.</p>
<ol>
<li>Esorina $3x$ eo amin’ny lafiny roa, mba ho eo amin’ny lafiny iray ihany ny $x$ : $4x-4=20$.</li>
<li>Ampiana 4 eo amin’ny lafiny roa, mba ho irery ny $4x$ : $4x=24$.</li>
<li>Zaraina amin’ny 4 ny lafiny roa (tsy 0 ny 4) : $x=6$.</li>
<li>Fanamarinana amin’ny fampitoviana voalohany : eo ankavia $7\\times 6-4=38$, eo ankavanana $3\\times 6+20=38$. ✓</li>
</ol>
<p>Azo averina ny dingana rehetra, ka $x=6$ no vahaolana tokana.</p>`,
      mistakes: `<ul>
<li>❌ $2x+3=11\\Rightarrow 2x=11+3=14$ → nampiana 3 fa tsy nesorina → ✅ $2x=11-3=8$, ka $x=4$.</li>
<li>❌ $2x+6=10\\Rightarrow x+6=5$ → ny $2x$ ihany no nozarazaraina amin’ny 2 → ✅ zaraina ny lafiny manontolo : $x+3=5$, ka $x=2$ (fanamarinana : $2\\times 2+6=10$).</li>
<li>❌ $5x-7=2x+11\\Rightarrow 3x=11-7=4$ → rehefa nesorina ny $2x$, mbola eo ankavia ny $-7$ → ✅ $3x-7=11$, avy eo $3x=18$, ka $x=6$.</li>
</ul>`,
      recap: `<ul>
<li>Toy ny mizana ny fampitoviana : izay atao amin’ny lafiny iray dia atao amin’ny lafiny faharoa.</li>
<li>$ax+b=c\\iff x=\\dfrac{c-b}{a}$ raha $a\\ne 0$.</li>
<li>Fomba : atambatra ny $x$, asiana irery ny $ax$, avy eo zaraina amin’ny $a$.</li>
<li>Hamarino foana amin’ny fampitoviana voalohany.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: gather the $x$ terms on one side and the numbers on the other, doing the same to both sides.</b></p>
<p>Let us solve $7x-4=3x+20$.</p>
<ol>
<li>Subtract $3x$ from both sides so the $x$ terms are on one side only: $4x-4=20$.</li>
<li>Add 4 to both sides to leave $4x$ alone: $4x=24$.</li>
<li>Divide both sides by 4 (which is not zero): $x=6$.</li>
<li>Check in the original equation: left side $7\\times 6-4=38$, right side $3\\times 6+20=38$. ✓</li>
</ol>
<p>Every step is reversible, so $x=6$ is the only solution.</p>`,
      mistakes: `<ul>
<li>❌ $2x+3=11\\Rightarrow 2x=11+3=14$ → 3 was added instead of subtracted (we must undo the $+3$) → ✅ $2x=11-3=8$, so $x=4$.</li>
<li>❌ $2x+6=10\\Rightarrow x+6=5$ → only one term was divided by 2 → ✅ divide the whole side: $x+3=5$, so $x=2$ (check: $2\\times 2+6=10$).</li>
<li>❌ $5x-7=2x+11\\Rightarrow 3x=11-7=4$ → after removing $2x$, the $-7$ is still on the left and must be dealt with → ✅ $3x-7=11$, then $3x=18$, so $x=6$.</li>
</ul>`,
      recap: `<ul>
<li>An equation is a balance: whatever you do to one side, do to the other.</li>
<li>$ax+b=c\\iff x=\\dfrac{c-b}{a}$ when $a\\ne 0$.</li>
<li>Method: gather the $x$ terms, isolate $ax$, then divide by $a$.</li>
<li>Always check by putting $x$ back into the original equation.</li>
</ul>`,
    },
  },

  'malagasy/isa-ratsy-tsara': {
    fr: {
      example: `<p><b>Méthode : transformer chaque soustraction en addition de l’opposé, puis avancer ou reculer sur la droite graduée.</b></p>
<p>Calculons $(-6)-(-11)+(-9)$.</p>
<ol>
<li>Soustraire $-11$ revient à ajouter son opposé $+11$ (Théorème 1 : $a-b=a+(-b)$). On obtient $(-6)+11+(-9)$.</li>
<li>On effectue de gauche à droite : $(-6)+11$ : on part de $-6$ et on avance de 11 vers la droite, on arrive à $5$.</li>
<li>Ensuite $5+(-9)$ : on recule de 9 vers la gauche, on arrive à $-4$.</li>
<li>Vérification en regroupant autrement : $-6-9=-15$, puis $-15+11=-4$. ✓</li>
</ol>
<p>Donc $(-6)-(-11)+(-9)=-4$.</p>`,
      mistakes: `<ul>
<li>❌ $5-(-3)=2$ → on a retranché 3 au lieu de retrancher un nombre négatif → ✅ $5-(-3)=5+3=8$.</li>
<li>❌ $(-4)+(-6)=10$ → on a mélangé avec la règle des signes du produit ; pour une somme, deux reculs s’additionnent dans le même sens → ✅ $(-4)+(-6)=-10$.</li>
<li>❌ « La distance entre $-2$ et $7$ est $7-2=5$ » → on a oublié le signe de $-2$ → ✅ $|-2-7|=|-9|=9$.</li>
</ul>`,
      recap: `<ul>
<li>$a+b$ : on part de $a$ et on avance de $|b|$, à droite si $b>0$, à gauche si $b<0$.</li>
<li>$a-b=a+(-b)$ : soustraire un nombre, c’est ajouter son opposé.</li>
<li>La distance entre $a$ et $b$ vaut $|a-b|$ et n’est jamais négative.</li>
<li>Règle des signes du produit : $(-a)\\times(-b)=a\\times b$ et $(-a)\\times b=-(a\\times b)$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : ovay ho fitambarana amin’ny mifanohitra ny fanalana rehetra, avy eo mandroso na miverina eo amin’ny tsipika misy fanisana.</b></p>
<p>Kajio ny $(-6)-(-11)+(-9)$.</p>
<ol>
<li>Ny fanalana ny $-11$ dia mitovy amin’ny fanampiana ny mifanohitra aminy, izany hoe $+11$ (Teorema 1 : $a-b=a+(-b)$). Ka $(-6)+11+(-9)$.</li>
<li>Kajiana avy ankavia mankavanana : $(-6)+11$ : manomboka amin’ny $-6$, mandroso 11 mankany ankavanana, tonga amin’ny $5$.</li>
<li>Avy eo $5+(-9)$ : miverina 9 mankany ankavia, tonga amin’ny $-4$.</li>
<li>Fanamarinana amin’ny fomba hafa : $-6-9=-15$, avy eo $-15+11=-4$. ✓</li>
</ol>
<p>Ka $(-6)-(-11)+(-9)=-4$.</p>`,
      mistakes: `<ul>
<li>❌ $5-(-3)=2$ → nesorina 3 fa tsy isa ratsy no nesorina → ✅ $5-(-3)=5+3=8$.</li>
<li>❌ $(-4)+(-6)=10$ → nitambolana tamin’ny lalàna momba ny famantarana amin’ny famindrana ; amin’ny fitambarana, mitovy lalana ny fiverenana roa → ✅ $(-4)+(-6)=-10$.</li>
<li>❌ « Ny elanelana eo amin’ny $-2$ sy $7$ dia $7-2=5$ » → hadino ny famantarana ratsy an’ny $-2$ → ✅ $|-2-7|=|-9|=9$.</li>
</ul>`,
      recap: `<ul>
<li>$a+b$ : miainga amin’ny $a$ ary mandroso $|b|$, mankany ankavanana raha $b>0$, mankany ankavia raha $b<0$.</li>
<li>$a-b=a+(-b)$ : ny fanalana isa dia fampiana ny mifanohitra aminy.</li>
<li>Ny elanelana eo amin’ny $a$ sy $b$ dia $|a-b|$, ary tsy ratsy mihitsy.</li>
<li>Lalàna momba ny famantarana amin’ny famindrana : $(-a)\\times(-b)=a\\times b$ ary $(-a)\\times b=-(a\\times b)$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: turn every subtraction into adding the opposite, then move along the number line.</b></p>
<p>Let us compute $(-6)-(-11)+(-9)$.</p>
<ol>
<li>Subtracting $-11$ is the same as adding its opposite $+11$ (Theorem 1: $a-b=a+(-b)$). We get $(-6)+11+(-9)$.</li>
<li>Work from left to right. $(-6)+11$: start at $-6$ and move 11 to the right, landing on $5$.</li>
<li>Then $5+(-9)$: move 9 to the left, landing on $-4$.</li>
<li>Check by grouping differently: $-6-9=-15$, then $-15+11=-4$. ✓</li>
</ol>
<p>So $(-6)-(-11)+(-9)=-4$.</p>`,
      mistakes: `<ul>
<li>❌ $5-(-3)=2$ → we subtracted 3 instead of subtracting a negative number → ✅ $5-(-3)=5+3=8$.</li>
<li>❌ $(-4)+(-6)=10$ → this mixes up the sign rule for products; in a sum, two moves to the left add up in the same direction → ✅ $(-4)+(-6)=-10$.</li>
<li>❌ "The distance between $-2$ and $7$ is $7-2=5$" → the sign of $-2$ was forgotten → ✅ $|-2-7|=|-9|=9$.</li>
</ul>`,
      recap: `<ul>
<li>$a+b$: start at $a$ and move $|b|$, right if $b>0$, left if $b<0$.</li>
<li>$a-b=a+(-b)$: subtracting a number means adding its opposite.</li>
<li>The distance between $a$ and $b$ is $|a-b|$, never negative.</li>
<li>Sign rule for products: $(-a)\\times(-b)=a\\times b$ and $(-a)\\times b=-(a\\times b)$.</li>
</ul>`,
    },
  },

  'francais/suites-arithmetiques-geometriques': {
    fr: {
      example: `<p><b>Méthode : une suite géométrique est connue par deux termes ; on cherche la raison, puis $u_0$, puis on applique la formule de la somme.</b></p>
<p>Une suite géométrique à termes positifs vérifie $u_1=12$ et $u_3=48$. Calculons $u_0+u_1+\\dots+u_7$.</p>
<ol>
<li>De $u_1$ à $u_3$ on multiplie deux fois par $q$ : $u_3=u_1q^{2}$, donc $q^{2}=\\dfrac{48}{12}=4$ et $q=2$ (termes positifs).</li>
<li>On remonte : $u_0=\\dfrac{u_1}{q}=6$.</li>
<li>De $u_0$ à $u_7$ il y a $8$ termes, et $q\\ne 1$ :
$$\\begin{aligned}
S &= 6\\times\\frac{1-2^{8}}{1-2} \\\\
&= 6\\times 255 \\\\
&= 1\\,530\\,.
\\end{aligned}$$</li>
<li>Vérification : $6+12+24+48+96+192+384+768=1\\,530$. ✓</li>
</ol>`,
      mistakes: `<ul>
<li>❌ « $u_0=6$, $q=2$, donc $u_3=(6\\times 2)^{3}=1\\,728$ » → la puissance ne porte que sur $q$ → ✅ $u_3=6\\times 2^{3}=48$.</li>
<li>❌ « $1+2+4+\\dots+2^{9}=\\dfrac{1-2^{9}}{1-2}=511$ » → de $2^{0}$ à $2^{9}$ il y a 10 termes, donc l’exposant de la formule est $n+1=10$ → ✅ $\\dfrac{1-2^{10}}{1-2}=1\\,023$.</li>
<li>❌ « $1,2,4,7$ est géométrique car $\\tfrac21=\\tfrac42$ » → il faut vérifier tous les rapports consécutifs : $\\tfrac74\\ne 2$ → ✅ ce n’est ni arithmétique (différences $1,2,3$) ni géométrique.</li>
</ul>`,
      recap: `<ul>
<li>Arithmétique : $u_{n+1}=u_n+r$, $u_n=u_0+nr$, somme $=\\dfrac{(n+1)(u_0+u_n)}{2}$.</li>
<li>Géométrique : $u_{n+1}=q\\,u_n$, $u_n=u_0q^{n}$, somme $=u_0\\dfrac{1-q^{n+1}}{1-q}$ si $q\\ne 1$.</li>
<li>De $u_0$ à $u_n$, il y a $n+1$ termes : attention à l’exposant et au facteur de la somme.</li>
<li>Pour reconnaître le type, on teste les différences (arithmétique) ou les rapports (géométrique) sur tous les termes consécutifs.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: a geometric sequence is known from two terms; find the ratio, then $u_0$, then use the sum formula.</b></p>
<p>A geometric sequence with positive terms has $u_1=12$ and $u_3=48$. Let us compute $u_0+u_1+\\dots+u_7$.</p>
<ol>
<li>From $u_1$ to $u_3$ we multiply twice by $q$: $u_3=u_1q^{2}$, so $q^{2}=\\dfrac{48}{12}=4$ and $q=2$ (terms are positive).</li>
<li>Step back: $u_0=\\dfrac{u_1}{q}=6$.</li>
<li>From $u_0$ to $u_7$ there are $8$ terms, and $q\\ne 1$:
$$\\begin{aligned}
S &= 6\\times\\frac{1-2^{8}}{1-2} \\\\
&= 6\\times 255 \\\\
&= 1{,}530\\,.
\\end{aligned}$$</li>
<li>Check: $6+12+24+48+96+192+384+768=1{,}530$. ✓</li>
</ol>`,
      mistakes: `<ul>
<li>❌ "$u_0=6$, $q=2$, so $u_3=(6\\times 2)^{3}=1{,}728$" → the power applies to $q$ only → ✅ $u_3=6\\times 2^{3}=48$.</li>
<li>❌ "$1+2+4+\\dots+2^{9}=\\dfrac{1-2^{9}}{1-2}=511$" → from $2^{0}$ to $2^{9}$ there are 10 terms, so the exponent in the formula is $n+1=10$ → ✅ $\\dfrac{1-2^{10}}{1-2}=1{,}023$.</li>
<li>❌ "$1,2,4,7$ is geometric because $\\tfrac21=\\tfrac42$" → every consecutive ratio must be checked: $\\tfrac74\\ne 2$ → ✅ it is neither arithmetic (differences $1,2,3$) nor geometric.</li>
</ul>`,
      recap: `<ul>
<li>Arithmetic: $u_{n+1}=u_n+r$, $u_n=u_0+nr$, sum $=\\dfrac{(n+1)(u_0+u_n)}{2}$.</li>
<li>Geometric: $u_{n+1}=q\\,u_n$, $u_n=u_0q^{n}$, sum $=u_0\\dfrac{1-q^{n+1}}{1-q}$ if $q\\ne 1$.</li>
<li>From $u_0$ to $u_n$ there are $n+1$ terms: watch the exponent and the factor in the sum.</li>
<li>To identify the type, test differences (arithmetic) or ratios (geometric) on all consecutive terms.</li>
</ul>`,
    },
  },

  'malagasy/suites-arith-geom': {
    fr: {
      example: `<p><b>Méthode : avec deux termes d’une suite arithmétique, on trouve la raison $r$, puis $u_0$, puis on utilise la formule de la somme.</b></p>
<p>Une suite arithmétique vérifie $u_2=9$ et $u_7=29$. Calculons $u_0+u_1+\\dots+u_{10}$.</p>
<ol>
<li>De $u_2$ à $u_7$ on ajoute 5 fois $r$ : $u_7-u_2=5r$, donc $5r=20$ et $r=4$.</li>
<li>On remonte : $u_0=u_2-2r=9-8=1$.</li>
<li>On a $u_{10}=1+10\\times 4=41$.</li>
<li>De $u_0$ à $u_{10}$ il y a $11$ termes :
$$\\begin{aligned}
S &= \\frac{11\\,(1+41)}{2} \\\\
&= 11\\times 21 \\\\
&= 231\\,.
\\end{aligned}$$</li>
<li>Vérification : la moyenne des termes est $\\dfrac{1+41}{2}=21$ et il y en a 11, donc $11\\times 21=231$. ✓</li>
</ol>`,
      mistakes: `<ul>
<li>❌ « $u_0=1$, $r=4$, donc $u_{10}=1+11\\times 4=45$ » → de $u_0$ à $u_{10}$ on ajoute $r$ dix fois, pas onze → ✅ $u_{10}=1+10\\times 4=41$.</li>
<li>❌ « $u_0+\\dots+u_{10}=\\dfrac{10\\,(1+41)}{2}=210$ » → il y a 11 termes de $u_0$ à $u_{10}$ → ✅ $\\dfrac{11\\,(1+41)}{2}=231$.</li>
<li>❌ « Une croissance de 3 % par an : $q=0{,}03$ » → $0{,}03$ est le taux ; on multiplie par $1+0{,}03$ → ✅ $q=1{,}03$ et $u_n=u_0\\times 1{,}03^{n}$.</li>
</ul>`,
      recap: `<ul>
<li>Arithmétique : on ajoute $r$ ; $u_n=u_0+nr$ ; les points sont alignés.</li>
<li>Géométrique : on multiplie par $q$ ; $u_n=u_0q^{n}$ ; une hausse de $p$ % correspond à $q=1+\\tfrac{p}{100}$.</li>
<li>Somme arithmétique : $\\dfrac{(n+1)(u_0+u_n)}{2}$ ; somme géométrique : $u_0\\dfrac{1-q^{n+1}}{1-q}$ ($q\\ne 1$).</li>
<li>De $u_0$ à $u_n$, il y a $n+1$ termes mais $n$ pas.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : rehefa fantatra ny terme roa amin’ny suite arithmétique, tadiavina aloha ny raison $r$, avy eo ny $u_0$, ary ampiasaina ny raikipohy momba ny fitambarana.</b></p>
<p>Suite arithmétique izay $u_2=9$ ary $u_7=29$. Kajio ny $u_0+u_1+\\dots+u_{10}$.</p>
<ol>
<li>Avy amin’ny $u_2$ ka hatramin’ny $u_7$, ampiana in-5 ny $r$ : $u_7-u_2=5r$, ka $5r=20$ ary $r=4$.</li>
<li>Miverina aoriana : $u_0=u_2-2r=9-8=1$.</li>
<li>Ka $u_{10}=1+10\\times 4=41$.</li>
<li>Avy amin’ny $u_0$ ka hatramin’ny $u_{10}$, misy terme $11$ :
$$\\begin{aligned}
S &= \\frac{11\\,(1+41)}{2} \\\\
&= 11\\times 21 \\\\
&= 231\\,.
\\end{aligned}$$</li>
<li>Fanamarinana : ny salan’isa amin’ny terme dia $\\dfrac{1+41}{2}=21$ ary 11 ny isany, ka $11\\times 21=231$. ✓</li>
</ol>`,
      mistakes: `<ul>
<li>❌ « $u_0=1$, $r=4$, ka $u_{10}=1+11\\times 4=45$ » → avy amin’ny $u_0$ ka hatramin’ny $u_{10}$, in-10 no ampiana ny $r$, fa tsy in-11 → ✅ $u_{10}=1+10\\times 4=41$.</li>
<li>❌ « $u_0+\\dots+u_{10}=\\dfrac{10\\,(1+41)}{2}=210$ » → terme 11 no misy avy amin’ny $u_0$ ka hatramin’ny $u_{10}$ → ✅ $\\dfrac{11\\,(1+41)}{2}=231$.</li>
<li>❌ « Mitombo 3 % isan-taona : $q=0{,}03$ » → $0{,}03$ no taha ; ampitomboina amin’ny $1+0{,}03$ → ✅ $q=1{,}03$ ary $u_n=u_0\\times 1{,}03^{n}$.</li>
</ul>`,
      recap: `<ul>
<li>Arithmétique : ampiana $r$ ; $u_n=u_0+nr$ ; mitsivalana ny teboka.</li>
<li>Géométrique : ampitomboina amin’ny $q$ ; $u_n=u_0q^{n}$ ; fitomboana $p$ % dia $q=1+\\tfrac{p}{100}$.</li>
<li>Fitambarana arithmétique : $\\dfrac{(n+1)(u_0+u_n)}{2}$ ; fitambarana géométrique : $u_0\\dfrac{1-q^{n+1}}{1-q}$ ($q\\ne 1$).</li>
<li>Avy amin’ny $u_0$ ka hatramin’ny $u_n$, misy terme $n+1$ nefa dingana $n$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: from two terms of an arithmetic sequence, find the common difference $r$, then $u_0$, then use the sum formula.</b></p>
<p>An arithmetic sequence has $u_2=9$ and $u_7=29$. Let us compute $u_0+u_1+\\dots+u_{10}$.</p>
<ol>
<li>From $u_2$ to $u_7$ we add $r$ five times: $u_7-u_2=5r$, so $5r=20$ and $r=4$.</li>
<li>Step back: $u_0=u_2-2r=9-8=1$.</li>
<li>Then $u_{10}=1+10\\times 4=41$.</li>
<li>From $u_0$ to $u_{10}$ there are $11$ terms:
$$\\begin{aligned}
S &= \\frac{11\\,(1+41)}{2} \\\\
&= 11\\times 21 \\\\
&= 231\\,.
\\end{aligned}$$</li>
<li>Check: the average of the terms is $\\dfrac{1+41}{2}=21$ and there are 11 of them, so $11\\times 21=231$. ✓</li>
</ol>`,
      mistakes: `<ul>
<li>❌ "$u_0=1$, $r=4$, so $u_{10}=1+11\\times 4=45$" → from $u_0$ to $u_{10}$ we add $r$ ten times, not eleven → ✅ $u_{10}=1+10\\times 4=41$.</li>
<li>❌ "$u_0+\\dots+u_{10}=\\dfrac{10\\,(1+41)}{2}=210$" → there are 11 terms from $u_0$ to $u_{10}$ → ✅ $\\dfrac{11\\,(1+41)}{2}=231$.</li>
<li>❌ "Growth of 3% per year: $q=0.03$" → $0.03$ is the rate; we multiply by $1+0.03$ → ✅ $q=1.03$ and $u_n=u_0\\times 1.03^{n}$.</li>
</ul>`,
      recap: `<ul>
<li>Arithmetic: add $r$; $u_n=u_0+nr$; the points are aligned.</li>
<li>Geometric: multiply by $q$; $u_n=u_0q^{n}$; a rise of $p$% means $q=1+\\tfrac{p}{100}$.</li>
<li>Arithmetic sum: $\\dfrac{(n+1)(u_0+u_n)}{2}$; geometric sum: $u_0\\dfrac{1-q^{n+1}}{1-q}$ ($q\\ne 1$).</li>
<li>From $u_0$ to $u_n$ there are $n+1$ terms but only $n$ steps.</li>
</ul>`,
    },
  },

  'malagasy/fizarana-sisa-euclide': {
    fr: {
      example: `<p><b>Méthode : trouver le plus grand multiple du diviseur qui ne dépasse pas le dividende, puis calculer le reste.</b></p>
<p>On range 389 bonbons dans des sachets de 25. Combien de sachets pleins, et combien de bonbons restent ?</p>
<ol>
<li>On cherche le plus grand $q$ tel que $25\\times q\\le 389$ (un sachet plein = un groupe de 25).</li>
<li>$25\\times 15=375\\le 389$ et $25\\times 16=400>389$, donc $q=15$.</li>
<li>Le reste est ce qui n’est pas rangé : $r=389-375=14$.</li>
<li>On écrit l’égalité : $389=25\\times 15+14$, avec $14<25$.</li>
<li>Vérification : $25\\times 15=375$ et $375+14=389$. ✓ Le reste est bien inférieur au diviseur.</li>
</ol>
<p>Réponse : 15 sachets pleins et 14 bonbons restants.</p>`,
      mistakes: `<ul>
<li>❌ $50=7\\times 6+8$ → le reste 8 est plus grand que le diviseur 7, on peut encore faire un groupe → ✅ $50=7\\times 7+1$, avec $1<7$.</li>
<li>❌ « $389\\div 25\\approx 15{,}56$, on arrondit : $q=16$ » → $25\\times 16=400$ dépasse 389 et le reste serait négatif → ✅ on prend toujours le quotient par défaut : $q=15$ et $r=14$.</li>
<li>❌ « Nous sommes lundi, dans 30 jours : $30=7\\times 4+2$, donc 4 jours de plus, vendredi » → c’est le reste qui donne le décalage, pas le quotient → ✅ $+2$ jours : mercredi.</li>
</ul>`,
      recap: `<ul>
<li>Pour $a\\ge 0$ et $b\\ge 1$ : $a=bq+r$ avec $0\\le r<b$, et $q$, $r$ sont uniques.</li>
<li>Méthode : chercher le plus grand multiple de $b$ qui ne dépasse pas $a$, puis $r=a-bq$.</li>
<li>Le reste est toujours strictement plus petit que le diviseur ; $r=0$ signifie que $b$ divise $a$.</li>
<li>Vérification : $b\\times q+r$ doit redonner $a$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : tadiavo ny maromaro lehibe indrindra an’ny mpzara tsy mihoatra ny isa zaraina, avy eo kajio ny sisa.</b></p>
<p>Atao anaty kitapo 25 isaky ny iray ny mofomamy 389. Firy ny kitapo feno ary firy ny mofomamy tavela ?</p>
<ol>
<li>Tadiavo ny $q$ lehibe indrindra izay $25\\times q\\le 389$ (kitapo feno iray = andiany 25).</li>
<li>$25\\times 15=375\\le 389$ ary $25\\times 16=400>389$, ka $q=15$.</li>
<li>Ny sisa dia izay tsy voapetraka : $r=389-375=14$.</li>
<li>Soraty ny fitovian’ny fizarana : $389=25\\times 15+14$, ary $14<25$.</li>
<li>Fanamarinana : $25\\times 15=375$ ary $375+14=389$. ✓ Latsaky ny mpzara ny sisa.</li>
</ol>
<p>Valiny : kitapo feno 15 ary mofomamy tavela 14.</p>`,
      mistakes: `<ul>
<li>❌ $50=7\\times 6+8$ → lehibe noho ny mpzara 7 ny sisa 8, mbola azo atao andiany iray → ✅ $50=7\\times 7+1$, ary $1<7$.</li>
<li>❌ « $389\\div 25\\approx 15{,}56$, ataovy 16 : $q=16$ » → $25\\times 16=400$ dia mihoatra ny 389, ka ho ratsy ny sisa → ✅ raisina foana ny quotient kely kokoa : $q=15$ ary $r=14$.</li>
<li>❌ « Alatsinainy ankehitriny, aorian’ny 30 andro : $30=7\\times 4+2$, ka 4 andro fanampiny, Zoma » → ny sisa no mampiova ny andro, fa tsy ny quotient → ✅ $+2$ andro : Alarobia.</li>
</ul>`,
      recap: `<ul>
<li>Ho an’ny $a\\ge 0$ sy $b\\ge 1$ : $a=bq+r$ ary $0\\le r<b$ ; tokana ny $q$ sy $r$.</li>
<li>Fomba : tadiavo ny maromaro lehibe indrindra an’ny $b$ tsy mihoatra ny $a$, avy eo $r=a-bq$.</li>
<li>Latsaky ny mpzara foana ny sisa ; $r=0$ dia midika hoe mizara ny $a$ ny $b$.</li>
<li>Fanamarinana : $b\\times q+r$ tsy maintsy mitovy amin’ny $a$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: find the largest multiple of the divisor that does not exceed the dividend, then compute the remainder.</b></p>
<p>389 sweets are packed into bags of 25. How many full bags are there, and how many sweets are left over?</p>
<ol>
<li>We look for the largest $q$ with $25\\times q\\le 389$ (one full bag is one group of 25).</li>
<li>$25\\times 15=375\\le 389$ and $25\\times 16=400>389$, so $q=15$.</li>
<li>The remainder is what has not been packed: $r=389-375=14$.</li>
<li>Write the equality: $389=25\\times 15+14$, with $14<25$.</li>
<li>Check: $25\\times 15=375$ and $375+14=389$. ✓ The remainder is smaller than the divisor.</li>
</ol>
<p>Answer: 15 full bags and 14 sweets left over.</p>`,
      mistakes: `<ul>
<li>❌ $50=7\\times 6+8$ → the remainder 8 is bigger than the divisor 7, so another group of 7 still fits → ✅ $50=7\\times 7+1$, with $1<7$.</li>
<li>❌ "$389\\div 25\\approx 15.56$, round up: $q=16$" → $25\\times 16=400$ is more than 389, so the remainder would be negative → ✅ always take the quotient rounded down: $q=15$ and $r=14$.</li>
<li>❌ "Today is Monday, in 30 days: $30=7\\times 4+2$, so 4 more days, Friday" → the remainder gives the shift, not the quotient → ✅ $+2$ days: Wednesday.</li>
</ul>`,
      recap: `<ul>
<li>For $a\\ge 0$ and $b\\ge 1$: $a=bq+r$ with $0\\le r<b$, and $q$, $r$ are unique.</li>
<li>Method: find the largest multiple of $b$ not exceeding $a$, then $r=a-bq$.</li>
<li>The remainder is always smaller than the divisor; $r=0$ means $b$ divides $a$.</li>
<li>Check: $b\\times q+r$ must give back $a$.</li>
</ul>`,
    },
  },

  'malagasy/pitagora': {
    fr: {
      example: `<p><b>Méthode : pour un côté de l’angle droit inconnu, on part de $a^2+b^2=c^2$ et on isole le carré cherché.</b></p>
<p>Un triangle rectangle a une hypoténuse de 17 cm et un côté de l’angle droit de 8 cm. Quel est l’autre côté ?</p>
<ol>
<li>L’hypoténuse est le côté opposé à l’angle droit : $c=17$. On pose $a=8$ et $b$ inconnu.</li>
<li>Le théorème donne $a^2+b^2=c^2$, donc $b^2=c^2-a^2$ (on retire $a^2$ des deux côtés).
$$\\begin{aligned}
b^{2} &= 17^{2}-8^{2} \\\\
&= 289-64 \\\\
&= 225\\,.
\\end{aligned}$$</li>
<li>$b$ est une longueur positive dont le carré vaut 225, donc $b=\\sqrt{225}=15$ cm.</li>
<li>Vérification : $8^{2}+15^{2}=64+225=289=17^{2}$. ✓ Et 17 est bien le plus grand côté.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ « Côtés 6 et 8 : l’hypoténuse vaut $6+8=14$ » → on additionne les carrés, pas les longueurs → ✅ $6^2+8^2=100$ et $c=10$.</li>
<li>❌ « Hypoténuse 13, un côté 5 : $b^2=13^2+5^2=194$ » → pour un côté de l’angle droit, on retranche → ✅ $b^2=169-25=144$, donc $b=12$.</li>
<li>❌ « $6^2+8^2=100$, donc la diagonale vaut 100 m » → on a oublié la racine carrée → ✅ $c=\\sqrt{100}=10$ m.</li>
</ul>`,
      recap: `<ul>
<li>Dans un triangle rectangle : $a^2+b^2=c^2$, où $c$ est l’hypoténuse (le plus grand côté).</li>
<li>Hypoténuse : $c=\\sqrt{a^2+b^2}$ ; côté de l’angle droit : $b=\\sqrt{c^2-a^2}$.</li>
<li>Réciproque : si $a^2+b^2=c^2$ avec $c$ le plus grand côté, le triangle est rectangle.</li>
<li>Ne pas oublier la racine carrée à la fin du calcul.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : rehefa tsy fantatra ny lafin’ny zoro mahitsy iray, atombohy amin’ny $a^2+b^2=c^2$ ary asiana irery ny efamira tadiavina.</b></p>
<p>Telozoro mahitsizoro iray : hypoténuse 17 cm ary lafin’ny zoro mahitsy 8 cm. Inona ny lafiny iray hafa ?</p>
<ol>
<li>Ny hypoténuse dia ny lafiny mifanohitra amin’ny zoro mahitsy : $c=17$. Ataovy $a=8$ ary $b$ no tsy fantatra.</li>
<li>Araka ny teorema, $a^2+b^2=c^2$, ka $b^2=c^2-a^2$ (esorina $a^2$ eo amin’ny lafiny roa).
$$\\begin{aligned}
b^{2} &= 17^{2}-8^{2} \\\\
&= 289-64 \\\\
&= 225\\,.
\\end{aligned}$$</li>
<li>Halavana tsara ny $b$ ary 225 ny efamirany, ka $b=\\sqrt{225}=15$ cm.</li>
<li>Fanamarinana : $8^{2}+15^{2}=64+225=289=17^{2}$. ✓ Ary 17 no lafiny lava indrindra.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ « Lafiny 6 sy 8 : ny hypoténuse dia $6+8=14$ » → ny efamira no ampitambarina, fa tsy ny halavany → ✅ $6^2+8^2=100$ ary $c=10$.</li>
<li>❌ « Hypoténuse 13, lafiny iray 5 : $b^2=13^2+5^2=194$ » → rehefa tadiavina ny lafin’ny zoro mahitsy, esorina ny efamira → ✅ $b^2=169-25=144$, ka $b=12$.</li>
<li>❌ « $6^2+8^2=100$, ka 100 m ny diagonaly » → hadino ny fakan-tsiry (racine carrée) → ✅ $c=\\sqrt{100}=10$ m.</li>
</ul>`,
      recap: `<ul>
<li>Ao amin’ny telozoro mahitsizoro : $a^2+b^2=c^2$, ary $c$ no hypoténuse (lafiny lava indrindra).</li>
<li>Hypoténuse : $c=\\sqrt{a^2+b^2}$ ; lafin’ny zoro mahitsy : $b=\\sqrt{c^2-a^2}$.</li>
<li>Teorema mifanohitra : raha $a^2+b^2=c^2$ ary $c$ no lafiny lava indrindra, dia mahitsizoro ny telozoro.</li>
<li>Aza adino ny racine carrée amin’ny farany.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: to find an unknown leg, start from $a^2+b^2=c^2$ and isolate the square you need.</b></p>
<p>A right triangle has hypotenuse 17 cm and one leg of 8 cm. What is the other leg?</p>
<ol>
<li>The hypotenuse is the side opposite the right angle: $c=17$. Let $a=8$ and $b$ unknown.</li>
<li>The theorem gives $a^2+b^2=c^2$, so $b^2=c^2-a^2$ (subtract $a^2$ from both sides).
$$\\begin{aligned}
b^{2} &= 17^{2}-8^{2} \\\\
&= 289-64 \\\\
&= 225\\,.
\\end{aligned}$$</li>
<li>$b$ is a positive length whose square is 225, so $b=\\sqrt{225}=15$ cm.</li>
<li>Check: $8^{2}+15^{2}=64+225=289=17^{2}$. ✓ And 17 is indeed the longest side.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ "Legs 6 and 8: the hypotenuse is $6+8=14$" → it is the squares that are added, not the lengths → ✅ $6^2+8^2=100$ and $c=10$.</li>
<li>❌ "Hypotenuse 13, one leg 5: $b^2=13^2+5^2=194$" → to find a leg we subtract → ✅ $b^2=169-25=144$, so $b=12$.</li>
<li>❌ "$6^2+8^2=100$, so the diagonal is 100 m" → the square root was forgotten → ✅ $c=\\sqrt{100}=10$ m.</li>
</ul>`,
      recap: `<ul>
<li>In a right triangle: $a^2+b^2=c^2$, where $c$ is the hypotenuse (the longest side).</li>
<li>Hypotenuse: $c=\\sqrt{a^2+b^2}$; a leg: $b=\\sqrt{c^2-a^2}$.</li>
<li>Converse: if $a^2+b^2=c^2$ with $c$ the longest side, the triangle is right-angled.</li>
<li>Do not forget the square root at the end.</li>
</ul>`,
    },
  },

  'malagasy/refy-halavana-lanja-habe': {
    fr: {
      example: `<p><b>Méthode : convertir toutes les mesures dans la même petite unité, calculer, puis reconvertir.</b></p>
<p>Une marchande prépare 3 sacs de 750 g de riz et y ajoute un paquet de 1 kg 250 g. Quelle masse totale en kg ?</p>
<ol>
<li>On ne peut additionner que des mesures de même unité : on passe tout en grammes, car 1 kg $=1\\,000$ g.</li>
<li>Les sacs : $3\\times 750=2\\,250$ g.</li>
<li>Le paquet : 1 kg 250 g $=1\\,000+250=1\\,250$ g.</li>
<li>Total : $2\\,250+1\\,250=3\\,500$ g.</li>
<li>On reconvertit en kg en divisant par $1\\,000$ (la virgule se décale de 3 rangs vers la gauche) : $3\\,500$ g $=3{,}5$ kg.</li>
<li>Vérification directement en kg : $3\\times 0{,}75+1{,}25=2{,}25+1{,}25=3{,}5$. ✓</li>
</ol>`,
      mistakes: `<ul>
<li>❌ « 0,04 km $=4$ m » → on a décalé la virgule de 2 rangs au lieu de 3 → ✅ $0{,}04\\times 1\\,000=40$ m.</li>
<li>❌ « 1 km 50 m $=1{,}50$ km » → 50 m est $0{,}050$ km, il faut trois chiffres après la virgule → ✅ 1 km 50 m $=1{,}05$ km.</li>
<li>❌ « 750 g est plus lourd que 0,8 kg car $750>0{,}8$ » → on compare des nombres d’unités différentes → ✅ $0{,}8$ kg $=800$ g, donc 0,8 kg est plus lourd.</li>
</ul>`,
      recap: `<ul>
<li>1 km $=1\\,000$ m ; 1 kg $=1\\,000$ g ; 1 L $=1\\,000$ mL.</li>
<li>Grande unité → petite unité : on multiplie par $1\\,000$ ; petite → grande : on divise par $1\\,000$.</li>
<li>On n’additionne ni ne compare que des mesures de même unité.</li>
<li>Le sens de la conversion se contrôle : une petite unité donne un grand nombre.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : ovay ho singa kely mitovy ny refy rehetra, kajio, avy eo ovay ho singa lehibe.</b></p>
<p>Mikarakara gony vary 750 g telo ny mpivarotra iray, ary manampy fonosana 1 kg 250 g. Firy kg ny lanjany rehetra ?</p>
<ol>
<li>Afaka mampitambatra refy mitovy singa ihany isika : ovay ho gramma ny rehetra, satria 1 kg $=1\\,000$ g.</li>
<li>Ny gony : $3\\times 750=2\\,250$ g.</li>
<li>Ny fonosana : 1 kg 250 g $=1\\,000+250=1\\,250$ g.</li>
<li>Fitambarana : $2\\,250+1\\,250=3\\,500$ g.</li>
<li>Ovay ho kg amin’ny fizarana amin’ny $1\\,000$ (mifindra telo toerana mankany ankavia ny faingo) : $3\\,500$ g $=3{,}5$ kg.</li>
<li>Fanamarinana mivantana amin’ny kg : $3\\times 0{,}75+1{,}25=2{,}25+1{,}25=3{,}5$. ✓</li>
</ol>`,
      mistakes: `<ul>
<li>❌ « 0,04 km $=4$ m » → roa toerana ihany no nafindra ny faingo fa tsy telo → ✅ $0{,}04\\times 1\\,000=40$ m.</li>
<li>❌ « 1 km 50 m $=1{,}50$ km » → $0{,}050$ km ny 50 m, telo ny isa aorian’ny faingo → ✅ 1 km 50 m $=1{,}05$ km.</li>
<li>❌ « Mavesatra kokoa ny 750 g noho ny 0,8 kg satria $750>0{,}8$ » → singa samy hafa no nampitahaina → ✅ $0{,}8$ kg $=800$ g, ka mavesatra kokoa ny 0,8 kg.</li>
</ul>`,
      recap: `<ul>
<li>1 km $=1\\,000$ m ; 1 kg $=1\\,000$ g ; 1 L $=1\\,000$ mL.</li>
<li>Singa lehibe → singa kely : ampitomboina amin’ny $1\\,000$ ; singa kely → singa lehibe : zaraina amin’ny $1\\,000$.</li>
<li>Refy mitovy singa ihany no ampitambarina na ampitahaina.</li>
<li>Hamarino ny lalana : singa kely dia isa lehibe kokoa.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: convert every measure to the same small unit, calculate, then convert back.</b></p>
<p>A trader prepares 3 bags of rice of 750 g each and adds a packet of 1 kg 250 g. What is the total mass in kg?</p>
<ol>
<li>We can only add measures in the same unit, so we change everything to grams, since 1 kg $=1{,}000$ g.</li>
<li>The bags: $3\\times 750=2{,}250$ g.</li>
<li>The packet: 1 kg 250 g $=1{,}000+250=1{,}250$ g.</li>
<li>Total: $2{,}250+1{,}250=3{,}500$ g.</li>
<li>Convert back to kg by dividing by $1{,}000$ (the decimal point moves 3 places left): $3{,}500$ g $=3.5$ kg.</li>
<li>Check directly in kg: $3\\times 0.75+1.25=2.25+1.25=3.5$. ✓</li>
</ol>`,
      mistakes: `<ul>
<li>❌ "0.04 km $=4$ m" → the decimal point moved 2 places instead of 3 → ✅ $0.04\\times 1{,}000=40$ m.</li>
<li>❌ "1 km 50 m $=1.50$ km" → 50 m is $0.050$ km, so three digits are needed after the point → ✅ 1 km 50 m $=1.05$ km.</li>
<li>❌ "750 g is heavier than 0.8 kg because $750>0.8$" → numbers in different units were compared → ✅ $0.8$ kg $=800$ g, so 0.8 kg is heavier.</li>
</ul>`,
      recap: `<ul>
<li>1 km $=1{,}000$ m; 1 kg $=1{,}000$ g; 1 L $=1{,}000$ mL.</li>
<li>Big unit → small unit: multiply by $1{,}000$; small → big: divide by $1{,}000$.</li>
<li>Only add or compare measures in the same unit.</li>
<li>Sanity check: a smaller unit gives a bigger number.</li>
</ul>`,
    },
  },
};
