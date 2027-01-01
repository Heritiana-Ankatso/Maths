/* Pearson Edexcel-style lessons, second set. Format: see content/AUTHORING.md */
export default [
{ id: 'pearson-indices-surds-logs', track: 'pearson', lab: 'prb-indices',
en: {
  title: 'Indices, surds and logarithms', level: 'International GCSE / A level · Number and algebra',
  observe: `<p>Choose a base $b$ and move $u$ and $v$. The line shows the exponents $u$, $v$ and $u + v$; the readout gives $x = b^u$, $y = b^v$, their product and their logarithms. Then move $n$ and watch $\\sqrt{n}$ being simplified (try 72, 50, 18, 97).</p>`,
  conjecture: `<ul><li>What happens to the exponent when you multiply $x$ by $y$? When you divide?</li><li>How does $\\log_b(xy)$ compare with $\\log_bx$ and $\\log_by$?</li><li>For which values of $n$ does $\\sqrt{n}$ simplify? What do they have in common?</li></ul>`,
  formalise: `<div class="thm"><p><b>Indices.</b> For $a > 0$: $a^ma^n = a^{m + n}$, $a^m \\div a^n = a^{m - n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$, $a^{-n} = \\dfrac{1}{a^n}$, $a^{1/n} = \\sqrt[n]{a}$.</p><p><b>Surds.</b> $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ and $\\sqrt{\\frac{a}{b}} = \\dfrac{\\sqrt{a}}{\\sqrt{b}}$ for $a$, $b > 0$.</p><p><b>Logarithms.</b> $\\log_ax = y$ means $a^y = x\\ {(a > 0, a \\ne 1, x > 0)}$. Then $\\log_a(xy) = \\log_ax + \\log_ay$; $\\log_a\\left(\\frac{x}{y}\\right) = \\log_ax - \\log_ay$; $\\log_a(x^k) = k\\log_ax$; $\\log_ax = \\log_cx \\div \\log_ca$ for $c > 0$, $c \\ne 1$.</p></div>
<p><b>Proofs.</b> $a^m \\times a^0$ must equal $a^{m + 0} = a^m$, so $a^0 = 1$; likewise $a^n \\times a^{-n} = a^0 = 1$ gives $a^{-n} = \\dfrac{1}{a^n}$. For surds, $(\\sqrt{a}\\sqrt{b})^2 = ab$ and $\\sqrt{a}\\sqrt{b} > 0$, so $\\sqrt{a}\\sqrt{b}$ is the positive square root of $ab$.</p>
<p>For logarithms write $x = a^p$ and $y = a^q$, so $\\log_ax = p$ and $\\log_ay = q$. Then $xy = a^{p + q}$, hence $\\log_a(xy) = p + q$. Similarly $\\frac{x}{y} = a^{p - q}$ and $x^k = a^{kp}$. For change of base let $y = \\log_ax$, so $x = a^y$; take $\\log_c$ of both sides: $\\log_cx = y\\log_ca$. ∎</p>
<p><b>Rationalising.</b> $\\mathord{(p + \\sqrt{q})}{(p - \\sqrt{q})} = p^2 - q$, which is rational. So $\\dfrac{1}{p + \\sqrt{q}} = \\dfrac{p - \\sqrt{q}}{p^2 - q}$. To simplify $\\sqrt{n}$, pull out the largest square factor: $\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Write $\\sqrt{72} - \\sqrt{18} + \\sqrt{50}$ in the form $k\\sqrt{2}$.</p>`,
    a: `<p>$\\sqrt{72} = 6\\sqrt{2}$, $\\sqrt{18} = 3\\sqrt{2}$, $\\sqrt{50} = 5\\sqrt{2}$. So $6\\sqrt{2} - 3\\sqrt{2} + 5\\sqrt{2} =$ <b>$8\\sqrt{2}$</b>.</p>` },
  { q: `<p><b>2.</b> Rationalise the denominator of $\\dfrac{6}{3 - \\sqrt{3}}$, and expand and simplify $\\mathord{(2 + \\sqrt{3})}^2$.</p>`,
    a: `$$\\begin{aligned}&\\dfrac{6}{3 - \\sqrt{3}} \\\\ &= \\dfrac{6(3 + \\sqrt{3})}{(3 - \\sqrt{3})(3 + \\sqrt{3})} \\\\ &= \\dfrac{6(3 + \\sqrt{3})}{9 - 3} \\\\ &= \\boldsymbol{3 + \\sqrt{3}}.\\end{aligned}$$<p> Also $\\mathord{(2 + \\sqrt{3})}^2 = 4 + 4\\sqrt{3} + 3 =$ <b>$7 + 4\\sqrt{3}$</b>.</p>` },
  { q: `<p><b>3.</b> Solve $2^{x + 1} = 8^{x - 2}$.</p>`,
    a: `<p>Write $8 = 2^3$, so $8^{x - 2} = 2^{3(x - 2)}$. Equal powers of 2: $x + 1 = 3x - 6$, so $2x = 7$ and $x =$ <b>3.5</b>. Check: $2^{4.5}$ and $8^{1.5} = 2^{4.5}$ ✓.</p>` },
  { q: `<p><b>4.</b> Given $\\log_a2 = p$ and $\\log_a3 = q$, express (a) $\\log_a24$, (b) $\\log_a\\sqrt{12}$ in terms of $p$ and $q$.</p>`,
    a: `<p>(a) $24 = 2^3 \\times 3$, so $\\log_a24 = 3p + q$. (b) $\\sqrt{12} = {(2^2 \\times 3)}^{1/2}$, so $\\log_a\\sqrt{12} = \\frac{1}{2}{(2p + q)} =$ <b>$p + \\frac{1}{2}q$</b>.</p>` },
  { q: `<p><b>5.</b> (a) Solve $\\log_2{(x + 3)} + \\log_2{(x - 3)} = 4$. (b) Solve $3^x = 20$, giving $x$ to 3 significant figures.</p>`,
    a: `<p>(a) Combine: $\\log_2{((x + 3)(x - 3))} = 4$, so $x^2 - 9 = 2^4 = 16$, $x^2 = 25$. Both logarithms need a positive argument, so $x > 3$; reject $x = -5$. <b>$x = 5$</b>. Check: $\\log_28 + \\log_22 = 3 + 1 = 4$ ✓. (b) $x = \\log 20 \\div \\log 3 = 2.9957 \\div 1.0986$ (natural logs) $=$ <b>2.73</b>. Check: $3^{2.73} \\approx 20.0$ ✓.</p>` }
  ]
},
fr: {
  title: 'Puissances, radicaux et logarithmes', level: 'International GCSE / A level · Nombres et algèbre',
  observe: `<p>Choisissez une base $b$ et déplacez $u$ et $v$. La droite montre les exposants $u$, $v$ et $u + v$ ; le bandeau donne $x = b^u$, $y = b^v$, leur produit et leurs logarithmes. Déplacez ensuite $n$ et observez la simplification de $\\sqrt{n}$ (essayez 72, 50, 18, 97).</p>`,
  conjecture: `<ul><li>Que devient l’exposant quand on multiplie $x$ par $y$ ? Quand on divise ?</li><li>Comment $\\log_b(xy)$ se compare-t-il à $\\log_bx$ et $\\log_by$ ?</li><li>Pour quelles valeurs de $n$ le radical $\\sqrt{n}$ se simplifie-t-il ? Qu’ont-elles en commun ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Puissances.</b> Pour $a > 0$ : $a^ma^n = a^{m + n}$, $a^m \\div a^n = a^{m - n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$, $a^{-n} = \\dfrac{1}{a^n}$, $a^{1/n} = \\sqrt[n]{a}$.</p><p><b>Radicaux.</b> $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ et $\\sqrt{\\frac{a}{b}} = \\dfrac{\\sqrt{a}}{\\sqrt{b}}$ pour $a$, $b > 0$.</p><p><b>Logarithmes.</b> $\\log_ax = y$ signifie $a^y = x\\ {(a > 0, a \\ne 1, x > 0)}$. Alors $\\log_a(xy) = \\log_ax + \\log_ay$ ; $\\log_a\\left(\\frac{x}{y}\\right) = \\log_ax - \\log_ay$ ; $\\log_a(x^k) = k\\log_ax$ ; $\\log_ax = \\log_cx \\div \\log_ca$ pour $c > 0$, $c \\ne 1$.</p></div>
<p><b>Preuves.</b> $a^m \\times a^0$ doit valoir $a^{m + 0} = a^m$, donc $a^0 = 1$ ; de même $a^n \\times a^{-n} = a^0 = 1$ donne $a^{-n} = \\dfrac{1}{a^n}$. Pour les radicaux, $(\\sqrt{a}\\sqrt{b})^2 = ab$ et $\\sqrt{a}\\sqrt{b} > 0$, donc $\\sqrt{a}\\sqrt{b}$ est la racine carrée positive de $ab$.</p>
<p>Pour les logarithmes, écrivons $x = a^p$ et $y = a^q$, donc $\\log_ax = p$ et $\\log_ay = q$. Alors $xy = a^{p + q}$, d’où $\\log_a(xy) = p + q$. De même $\\frac{x}{y} = a^{p - q}$ et $x^k = a^{kp}$. Pour le changement de base, posons $y = \\log_ax$, donc $x = a^y$ ; en prenant $\\log_c$ des deux côtés : $\\log_cx = y\\log_ca$. ∎</p>
<p><b>Rationaliser.</b> $\\mathord{(p + \\sqrt{q})}{(p - \\sqrt{q})} = p^2 - q$, qui est rationnel. Donc $\\dfrac{1}{p + \\sqrt{q}} = \\dfrac{p - \\sqrt{q}}{p^2 - q}$. Pour simplifier $\\sqrt{n}$, on extrait le plus grand carré qui divise $n$ : $\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Écrire $\\sqrt{72} - \\sqrt{18} + \\sqrt{50}$ sous la forme $k\\sqrt{2}$.</p>`,
    a: `<p>$\\sqrt{72} = 6\\sqrt{2}$, $\\sqrt{18} = 3\\sqrt{2}$, $\\sqrt{50} = 5\\sqrt{2}$. Donc $6\\sqrt{2} - 3\\sqrt{2} + 5\\sqrt{2} =$ <b>$8\\sqrt{2}$</b>.</p>` },
  { q: `<p><b>2.</b> Rendre rationnel le dénominateur de $\\dfrac{6}{3 - \\sqrt{3}}$, puis développer et simplifier $\\mathord{(2 + \\sqrt{3})}^2$.</p>`,
    a: `$$\\begin{aligned}&\\dfrac{6}{3 - \\sqrt{3}} \\\\ &= \\dfrac{6(3 + \\sqrt{3})}{(3 - \\sqrt{3})(3 + \\sqrt{3})} \\\\ &= \\dfrac{6(3 + \\sqrt{3})}{9 - 3} \\\\ &= \\boldsymbol{3 + \\sqrt{3}}.\\end{aligned}$$<p> Et $\\mathord{(2 + \\sqrt{3})}^2 = 4 + 4\\sqrt{3} + 3 =$ <b>$7 + 4\\sqrt{3}$</b>.</p>` },
  { q: `<p><b>3.</b> Résoudre $2^{x + 1} = 8^{x - 2}$.</p>`,
    a: `<p>On écrit $8 = 2^3$, donc $8^{x - 2} = 2^{3(x - 2)}$. Les puissances de 2 étant égales : $x + 1 = 3x - 6$, donc $2x = 7$ et $x =$ <b>3,5</b>. Vérification : $2^{4{,}5}$ et $8^{1{,}5} = 2^{4{,}5}$ ✓.</p>` },
  { q: `<p><b>4.</b> Sachant que $\\log_a2 = p$ et $\\log_a3 = q$, exprimer (a) $\\log_a24$, (b) $\\log_a\\sqrt{12}$ en fonction de $p$ et $q$.</p>`,
    a: `<p>(a) $24 = 2^3 \\times 3$, donc $\\log_a24 = 3p + q$. (b) $\\sqrt{12} = {(2^2 \\times 3)}^{1/2}$, donc $\\log_a\\sqrt{12} = \\frac{1}{2}{(2p + q)} =$ <b>$p + \\frac{1}{2}q$</b>.</p>` },
  { q: `<p><b>5.</b> (a) Résoudre $\\log_2{(x + 3)} + \\log_2{(x - 3)} = 4$. (b) Résoudre $3^x = 20$ ; donner $x$ avec 3 chiffres significatifs.</p>`,
    a: `<p>(a) On regroupe : $\\log_2{((x + 3)(x - 3))} = 4$, donc $x^2 - 9 = 2^4 = 16$, $x^2 = 25$. Les deux arguments doivent être positifs, donc $x > 3$ ; on rejette $x = -5$. <b>$x = 5$</b>. Vérification : $\\log_28 + \\log_22 = 3 + 1 = 4$ ✓. (b) $x = \\log 20 \\div \\log 3 = 2{,}9957 \\div 1{,}0986$ (logarithmes népériens) $=$ <b>2,73</b>. Vérification : $3^{2{,}73} \\approx 20{,}0$ ✓.</p>` }
  ]
} },
{ id: 'pearson-standard-ratio', track: 'pearson', lab: 'prb-proportion',
en: {
  title: 'Standard form, ratio and proportion', level: 'International GCSE · Number',
  observe: `<p>Switch between direct and inverse proportion. Move $k$ and $x$. The green ring marks $2x$. Compare $y$ at $x$ and at $2x$, and read the constant product or quotient in the readout. The “power of ten” slider shows $y \\times 10^e$ in standard form.</p>`,
  conjecture: `<ul><li>In direct proportion, what happens to $y$ when $x$ is doubled? What stays constant?</li><li>In inverse proportion, what happens to $y$? What stays constant?</li><li>How can you decide whether a number is in standard form $a \\times 10^n$?</li></ul>`,
  formalise: `<div class="thm"><p><b>Standard form.</b> A number is in standard form if it is written $a \\times 10^n$ with $1 \\le a < 10$ and $n$ an integer. <b>Ratio.</b> To share a quantity $Q$ in the ratio $a$ : $b$ : $c$, one part is $\\dfrac{Q}{a + b + c}$. <b>Proportion.</b> $y \\propto f(x)$ means $y = kf(x)$ for a constant $k$. Direct: $y = kx$; inverse: $y = \\frac{k}{x}$.</p></div>
<p><b>Why it works.</b> If $y = kx$ then $\\frac{y}{x} = k$ is constant, and replacing $x$ by $2x$ gives $k(2x) = 2y$. If $y = \\frac{k}{x}$ then $xy = k$ is constant, and $\\dfrac{k}{2x} = \\frac{y}{2}$. For standard form multiply the mantissas and add the exponents: $\\mathord{(a \\times 10^m)}{(b \\times 10^n)} = ab \\times 10^{m + n}$, then adjust if $ab \\ge 10$.</p>
<p><b>Method.</b> (1) Use the given pair of values to find $k$. (2) Write the equation with $k$ in it. (3) Substitute the new value. For ratio problems that change, call the parts $a$k, $b$k and write an equation.</p>`,
  practice: [
  { q: `<p><b>1.</b> Calculate $\\mathord{(3.2 \\times 10^5)} \\times{(4 \\times 10^{-8})}$, giving the answer in standard form.</p>`,
    a: `<p>$3.2 \\times 4 = 12.8$ and $10^5 \\times 10^{-8} = 10^{-3}$, so the product is $12.8 \\times 10^{-3}$. Since $12.8 \\ge 10$, rewrite: <b>$1.28 \\times 10^{-2}$</b>.</p>` },
  { q: `<p><b>2.</b> The ratio of boys to girls in a club is $3 : 5$. After 12 girls leave, the ratio is $3 : 2$. How many boys and girls were there at first?</p>`,
    a: `<p>Boys $3k$, girls $5k$. After 12 girls leave: $\\dfrac{3k}{5k - 12} = \\frac{3}{2}$, so $6k = 15k - 36$ and $k = 4$. There were <b>12 boys and 20 girls</b>. Check: $12 : 8 = 3 : 2$ ✓.</p>` },
  { q: `<p><b>3.</b> $y$ is directly proportional to $x^2$. When $x = 5$, $y = 50$. Find $y$ when $x = 8$.</p>`,
    a: `<p>$y = kx^2$; $50 = k \\times 25$, so $k = 2$. Then $y = 2 \\times 64 =$ <b>128</b>.</p>` },
  { q: `<p><b>4.</b> $y$ is inversely proportional to $x^2$. When $x = 3$, $y = 4$. Find the positive value of $x$ for which $y = 9$.</p>`,
    a: `<p>$y = \\dfrac{k}{x^2}$; $4 = \\frac{k}{9}$, so $k = 36$. Then $9 = \\dfrac{36}{x^2}$, $x^2 = 4$ and $x =$ <b>2</b>.</p>` },
  { q: `<p><b>5.</b> A car drives 150 km at 60 km/h and a further 150 km at 100 km/h. Find the average speed for the whole journey. Then a block of density $7.8 \\times 10^3$ kg/m³ has volume $1.2 \\times 10^{-4}$ m³: find its mass in standard form.</p>`,
    a: `<p>Times: $\\frac{150}{60} = 2.5$ h and $\\frac{150}{100} = 1.5$ h. Average speed = total distance ÷ total time $= \\frac{300}{4} =$ <b>75 km/h</b> (not the mean of 60 and 100). Mass = density × volume $= 7.8 \\times 1.2 \\times 10^{3 - 4} = 9.36 \\times 10^{-1}$ kg $=$ <b>$9.36 \\times 10^{-1}$ kg</b>.</p>` }
  ]
},
fr: {
  title: 'Écriture scientifique, rapports et proportionnalité', level: 'International GCSE · Nombres',
  observe: `<p>Passez de la proportionnalité directe à la proportionnalité inverse. Déplacez $k$ et $x$. L’anneau vert marque $2x$. Comparez $y$ en $x$ et en $2x$, et lisez le produit ou le quotient constant dans le bandeau. Le curseur « puissance de dix » affiche $y \\times 10^e$ en écriture scientifique.</p>`,
  conjecture: `<ul><li>En proportionnalité directe, que devient $y$ quand on double $x$ ? Qu’est-ce qui reste constant ?</li><li>En proportionnalité inverse, que devient $y$ ? Qu’est-ce qui reste constant ?</li><li>Comment savoir si un nombre est en écriture scientifique $a \\times 10^n$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Écriture scientifique.</b> Un nombre est en écriture scientifique s’il s’écrit $a \\times 10^n$ avec $1 \\le a < 10$ et $n$ entier. <b>Rapport.</b> Pour partager une quantité $Q$ dans le rapport $a$ : $b$ : $c$, une part vaut $\\dfrac{Q}{a + b + c}$. <b>Proportionnalité.</b> $y \\propto f(x)$ signifie $y = kf(x)$ avec $k$ constant. Directe : $y = kx$ ; inverse : $y = \\frac{k}{x}$.</p></div>
<p><b>Pourquoi ça marche.</b> Si $y = kx$, alors $\\frac{y}{x} = k$ est constant, et en remplaçant $x$ par $2x$ on obtient $k(2x) = 2y$. Si $y = \\frac{k}{x}$, alors $xy = k$ est constant, et $\\dfrac{k}{2x} = \\frac{y}{2}$. En écriture scientifique, on multiplie les mantisses et on additionne les exposants : $\\mathord{(a \\times 10^m)}{(b \\times 10^n)} = ab \\times 10^{m + n}$, puis on corrige si $ab \\ge 10$.</p>
<p><b>Méthode.</b> (1) Utiliser le couple de valeurs donné pour trouver $k$. (2) Écrire l’équation avec $k$. (3) Remplacer par la nouvelle valeur. Pour les problèmes de rapports qui changent, on note les parts $a$k, $b$k et on écrit une équation.</p>`,
  practice: [
  { q: `<p><b>1.</b> Calculer $\\mathord{(3{,}2 \\times 10^5)} \\times{(4 \\times 10^{-8})}$ ; donner le résultat en écriture scientifique.</p>`,
    a: `<p>$3{,}2 \\times 4 = 12{,}8$ et $10^5 \\times 10^{-8} = 10^{-3}$, donc le produit est $12{,}8 \\times 10^{-3}$. Comme $12{,}8 \\ge 10$, on réécrit : <b>$1{,}28 \\times 10^{-2}$</b>.</p>` },
  { q: `<p><b>2.</b> Dans un club, le rapport garçons : filles est $3 : 5$. Après le départ de 12 filles, le rapport est $3 : 2$. Combien y avait-il de garçons et de filles au départ ?</p>`,
    a: `<p>Garçons $3k$, filles $5k$. Après le départ de 12 filles : $\\dfrac{3k}{5k - 12} = \\frac{3}{2}$, donc $6k = 15k - 36$ et $k = 4$. Il y avait <b>12 garçons et 20 filles</b>. Vérification : $12 : 8 = 3 : 2$ ✓.</p>` },
  { q: `<p><b>3.</b> $y$ est directement proportionnel à $x^2$. Pour $x = 5$, $y = 50$. Trouver $y$ pour $x = 8$.</p>`,
    a: `<p>$y = kx^2$ ; $50 = k \\times 25$, donc $k = 2$. Alors $y = 2 \\times 64 =$ <b>128</b>.</p>` },
  { q: `<p><b>4.</b> $y$ est inversement proportionnel à $x^2$. Pour $x = 3$, $y = 4$. Trouver la valeur positive de $x$ pour laquelle $y = 9$.</p>`,
    a: `<p>$y = \\dfrac{k}{x^2}$ ; $4 = \\frac{k}{9}$, donc $k = 36$. Alors $9 = \\dfrac{36}{x^2}$, $x^2 = 4$ et $x =$ <b>2</b>.</p>` },
  { q: `<p><b>5.</b> Une voiture roule 150 km à 60 km/h puis 150 km à 100 km/h. Trouver la vitesse moyenne sur tout le trajet. Ensuite, un bloc de masse volumique $7{,}8 \\times 10^3$ kg/m³ a un volume de $1{,}2 \\times 10^{-4}$ m³ : trouver sa masse en écriture scientifique.</p>`,
    a: `<p>Durées : $\\frac{150}{60} = 2{,}5$ h et $\\frac{150}{100} = 1{,}5$ h. Vitesse moyenne = distance totale ÷ durée totale $= \\frac{300}{4} =$ <b>75 km/h</b> (et non la moyenne de 60 et 100). Masse = masse volumique × volume $= 7{,}8 \\times 1{,}2 \\times 10^{3 - 4} = 9{,}36 \\times 10^{-1}$ kg $=$ <b>$9{,}36 \\times 10^{-1}$ kg</b>.</p>` }
  ]
} },
{ id: 'pearson-sets-venn', track: 'pearson', lab: 'prb-venn',
en: {
  title: 'Sets and Venn diagrams', level: 'International GCSE · Number and probability',
  observe: `<p>Move $n(\\xi)$, $n(A)$, $n(B)$ and $n{(A \\cap B)}$. The diagram shows how many elements are in each region. Try to make the overlap as large as possible, then 0. Note what happens to the number outside both circles.</p>`,
  conjecture: `<ul><li>How do you find the number in $A \\cup B$ from $n(A)$, $n(B)$ and $n{(A \\cap B)}$? Why is subtracting needed?</li><li>How do you find the number of elements in neither set?</li><li>What is the relation between $\\mathord{(A \\cup B)}'$ and $A' \\cap B'$?</li></ul>`,
  formalise: `<div class="thm"><p><b>Notation.</b> $\\xi$ universal set; $A \\cup B$ (union: in $A$ or $B$ or both); $A \\cap B$ (intersection: in both); $A'$ (complement: in $\\xi$ but not in $A$); $\\varnothing$ empty set; $x \\in A$; $A \\subset B$ (subset). <b>Counting.</b> $n{(A \\cup B)} = n(A) + n(B) - n{(A \\cap B)}$. <b>De Morgan.</b> $\\mathord{(A \\cup B)}' = A' \\cap B'$ and $\\mathord{(A \\cap B)}' = A' \\cup B'$.</p></div>
<p><b>Proof of the counting formula.</b> Counting $n(A) + n(B)$ counts every element of $A \\cap B$ twice and every other element of $A \\cup B$ once. Subtracting $n{(A \\cap B)}$ once leaves each element counted exactly once.</p>
<p><b>Proof of $\\mathord{(A \\cup B)}' = A' \\cap B'$.</b> An element is in $\\mathord{(A \\cup B)}'$ $\\iff$ it is not in $A \\cup B$ $\\iff$ it is not in $A$ <em>and</em> not in $B$ $\\iff$ it is in $A' \\cap B'$. ∎ The second law is proved the same way with “or” and “and” swapped.</p>
<p><b>Method.</b> Fill in the intersection first, then the “only” regions by subtraction, then the outside from the total.</p>`,
  practice: [
  { q: `<p><b>1.</b> $\\xi = \\{1, 2, \\ldots, 12\\}$, $A$ = {even numbers}, $B$ = {multiples of 3}. List $A \\cap B$, $A \\cup B$ and $\\mathord{(A \\cup B)}'$.</p>`,
    a: `<p>$A = \\{2, 4, 6, 8, 10, 12\\}$, $B = \\{3, 6, 9, 12\\}$. $A \\cap B =$ <b>$\\{6, 12\\}$</b>. $A \\cup B =$ <b>$\\{2, 3, 4, 6, 8, 9, 10, 12\\}$</b> (8 elements $= 6 + 4 - 2$). $\\mathord{(A \\cup B)}' =$ <b>$\\{1, 5, 7, 11\\}$</b>.</p>` },
  { q: `<p><b>2.</b> In a class of 40 students, 25 study French, 18 study Spanish and 6 study neither. How many study both? A student is chosen at random: find the probability that they study French but not Spanish.</p>`,
    a: `<p>34 students study at least one language: $34 = 25 + 18 - x$, so $x =$ <b>9</b>. Only French: $25 - 9 = 16$. Probability $= \\frac{16}{40} =$ <b>$\\frac{2}{5}$</b>.</p>` },
  { q: `<p><b>3.</b> In a Venn diagram with $\\xi = 57$ people, $2x$ are in $A$ only, $x$ in both, $x + 6$ in $B$ only and $2x - 3$ in neither. Find $x$ and the probability that a person is in exactly one set.</p>`,
    a: `<p>Total: $2x + x + {(x + 6)} + {(2x - 3)} = 6x + 3 = 57$, so $x =$ <b>9</b>. Regions: $A$ only 18, both 9, $B$ only 15, neither 15 ($18 + 9 + 15 + 15 = 57$ ✓). Exactly one set: $18 + 15 = 33$, so probability $= \\frac{33}{57} =$ <b>$\\frac{11}{19}$</b>.</p>` },
  { q: `<p><b>4.</b> $n(A) = 20$, $n(B) = 15$ and $n{(A \\cup B)} = 27$. Find $n{(A \\cap B)}$, $n{(A' \\cap B)}$ and the proportion of $A$ that is also in $B$.</p>`,
    a: `<p>$27 = 20 + 15 - n{(A \\cap B)}$, so $n{(A \\cap B)} =$ <b>8</b>. $B$ only: $15 - 8 =$ <b>7</b> $= n{(A' \\cap B)}$. Proportion: $\\frac{8}{20} =$ <b>$\\frac{2}{5}$</b>.</p>` },
  { q: `<p><b>5.</b> Use a Venn diagram or a proof to show that $\\mathord{(A \\cap B)}' = A' \\cup B'$.</p>`,
    a: `<p>An element is in $\\mathord{(A \\cap B)}'$ $\\iff$ it is not in both $A$ and $B$ $\\iff$ it is not in $A$ <em>or</em> it is not in $B$ $\\iff$ it is in $A' \\cup B'$. ∎ On a diagram, the shaded region outside the overlap is the union of “outside $A$” and “outside $B$”.</p>` }
  ]
},
fr: {
  title: 'Ensembles et diagrammes de Venn', level: 'International GCSE · Nombres et probabilités',
  observe: `<p>Déplacez $n(\\xi)$, $n(A)$, $n(B)$ et $n{(A \\cap B)}$. Le diagramme indique le nombre d’éléments de chaque région. Essayez de rendre l’intersection la plus grande possible, puis nulle. Notez ce que devient le nombre d’éléments hors des deux cercles.</p>`,
  conjecture: `<ul><li>Comment trouver le nombre d’éléments de $A \\cup B$ à partir de $n(A)$, $n(B)$ et $n{(A \\cap B)}$ ? Pourquoi faut-il soustraire ?</li><li>Comment trouver le nombre d’éléments dans aucun des deux ensembles ?</li><li>Quel lien y a-t-il entre $\\mathord{(A \\cup B)}'$ et $A' \\cap B'$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Notation.</b> $\\xi$ ensemble de référence ; $A \\cup B$ (réunion : dans $A$ ou $B$ ou les deux) ; $A \\cap B$ (intersection : dans les deux) ; $A'$ (complémentaire : dans $\\xi$ mais pas dans $A$) ; $\\varnothing$ ensemble vide ; $x \\in A$ ; $A \\subset B$ (inclusion). <b>Dénombrement.</b> $n{(A \\cup B)} = n(A) + n(B) - n{(A \\cap B)}$. <b>Lois de De Morgan.</b> $\\mathord{(A \\cup B)}' = A' \\cap B'$ et $\\mathord{(A \\cap B)}' = A' \\cup B'$.</p></div>
<p><b>Preuve de la formule de dénombrement.</b> En comptant $n(A) + n(B)$, on compte deux fois chaque élément de $A \\cap B$ et une fois chaque autre élément de $A \\cup B$. En retirant une fois $n{(A \\cap B)}$, chaque élément est compté exactement une fois.</p>
<p><b>Preuve de $\\mathord{(A \\cup B)}' = A' \\cap B'$.</b> Un élément est dans $\\mathord{(A \\cup B)}'$ $\\iff$ il n’est pas dans $A \\cup B$ $\\iff$ il n’est ni dans $A$ <em>ni</em> dans $B$ $\\iff$ il est dans $A' \\cap B'$. ∎ La seconde loi se prouve de même en échangeant « ou » et « et ».</p>
<p><b>Méthode.</b> On remplit d’abord l’intersection, puis les régions « seulement » par soustraction, puis l’extérieur à partir du total.</p>`,
  practice: [
  { q: `<p><b>1.</b> $\\xi = \\{1, 2, \\ldots, 12\\}$, $A$ = {nombres pairs}, $B$ = {multiples de 3}. Lister $A \\cap B$, $A \\cup B$ et $\\mathord{(A \\cup B)}'$.</p>`,
    a: `<p>$A = \\{2, 4, 6, 8, 10, 12\\}$, $B = \\{3, 6, 9, 12\\}$. $A \\cap B =$ <b>$\\{6, 12\\}$</b>. $A \\cup B =$ <b>$\\{2, 3, 4, 6, 8, 9, 10, 12\\}$</b> (8 éléments $= 6 + 4 - 2$). $\\mathord{(A \\cup B)}' =$ <b>$\\{1, 5, 7, 11\\}$</b>.</p>` },
  { q: `<p><b>2.</b> Dans une classe de 40 élèves, 25 étudient le français, 18 l’espagnol et 6 aucune des deux langues. Combien étudient les deux ? On choisit un élève au hasard : trouver la probabilité qu’il étudie le français mais pas l’espagnol.</p>`,
    a: `<p>34 élèves étudient au moins une langue : $34 = 25 + 18 - x$, donc $x =$ <b>9</b>. Français seulement : $25 - 9 = 16$. Probabilité $= \\frac{16}{40} =$ <b>$\\frac{2}{5}$</b>.</p>` },
  { q: `<p><b>3.</b> Dans un diagramme de Venn avec $\\xi = 57$ personnes, $2x$ sont dans $A$ seulement, $x$ dans les deux, $x + 6$ dans $B$ seulement et $2x - 3$ dans aucun. Trouver $x$ et la probabilité qu’une personne soit dans exactement un ensemble.</p>`,
    a: `<p>Total : $2x + x + {(x + 6)} + {(2x - 3)} = 6x + 3 = 57$, donc $x =$ <b>9</b>. Régions : A seulement 18, les deux 9, $B$ seulement 15, aucun 15 ($18 + 9 + 15 + 15 = 57$ ✓). Exactement un ensemble : $18 + 15 = 33$, donc probabilité $= \\frac{33}{57} =$ <b>$\\frac{11}{19}$</b>.</p>` },
  { q: `<p><b>4.</b> $n(A) = 20$, $n(B) = 15$ et $n{(A \\cup B)} = 27$. Trouver $n{(A \\cap B)}$, $n{(A' \\cap B)}$ et la proportion de $A$ qui est aussi dans $B$.</p>`,
    a: `<p>$27 = 20 + 15 - n{(A \\cap B)}$, donc $n{(A \\cap B)} =$ <b>8</b>. $B$ seulement : $15 - 8 =$ <b>7</b> $= n{(A' \\cap B)}$. Proportion : $\\frac{8}{20} =$ <b>$\\frac{2}{5}$</b>.</p>` },
  { q: `<p><b>5.</b> Montrer, avec un diagramme de Venn ou une preuve, que $\\mathord{(A \\cap B)}' = A' \\cup B'$.</p>`,
    a: `<p>Un élément est dans $\\mathord{(A \\cap B)}'$ $\\iff$ il n’est pas dans $A$ et $B$ à la fois $\\iff$ il n’est pas dans $A$ <em>ou</em> il n’est pas dans $B$ $\\iff$ il est dans $A' \\cup B'$. ∎ Sur un diagramme, la région grisée hors de l’intersection est la réunion de « hors de $A$ » et « hors de $B$ ».</p>` }
  ]
} },
{ id: 'pearson-tree-probability', track: 'pearson', lab: 'prb-tree',
en: {
  title: 'Probability with tree diagrams', level: 'International GCSE · Probability',
  observe: `<p>The bag holds red and blue counters and two are drawn. Change the numbers and switch between “with replacement” and “without replacement”. Read the probability on each branch and the product at the end of each path. Watch how the second-stage fractions change when the first counter is not put back.</p>`,
  conjecture: `<ul><li>Why do the four end-probabilities always add up to 1?</li><li>With replacement, why are the second-stage branches the same whatever the first draw? Why not without replacement?</li><li>How do you get $P(\\text{same colour})$ and $P(\\text{different colours})$ from the tree?</li></ul>`,
  formalise: `<div class="thm"><p><b>Rules.</b> (1) The probabilities on the branches leaving any point add to 1. (2) Multiply along a path to get the probability of that outcome: $P(A\\text{~then~}B) = P(A) \\times P(B\\mid A)$. (3) Add the probabilities of all paths that give the event. For independent events $P{(A \\cap B)} = P(A) \\times P(B)$. <b>Conditional probability.</b> $P(B\\mid A) = \\dfrac{P(A \\cap B)}{P(A)}$.</p></div>
<p><b>Why multiplying works.</b> Out of $N$ equally likely repetitions, about $NP(A)$ give A first; among those, a fraction $P(B\\mid A)$ also give B. So the fraction of all repetitions giving “A then B” is $P(A)P(B\\mid A)$. Adding is allowed because different paths are mutually exclusive. For the bag with $r$ red and $b$ blue counters $\\mathord{(T = r + b)}$, without replacement: $P(RR) = \\dfrac{r(r - 1)}{T(T - 1)}$; with replacement: $P(RR) = \\dfrac{r^2}{T^2}$.</p>
<p><b>Complement shortcut.</b> “At least one” $= 1 - P(\\text{none})$. It is usually much faster than adding every path.</p>`,
  practice: [
  { q: `<p><b>1.</b> A bag has 4 red and 6 blue counters. Two are drawn <em>with</em> replacement. Find $P(\\text{both red})$ and $P(\\text{the same colour})$.</p>`,
    a: `<p>$P(R) = \\frac{4}{10}$, $P(B) = \\frac{6}{10}$. $P(RR) = \\frac{16}{100} =$ <b>$\\frac{4}{25}$</b>. $P(BB) = \\frac{36}{100}$. </p>$$\\begin{aligned}&P(\\text{same}) \\\\ &= \\frac{16}{100} + \\frac{36}{100} \\\\ &= \\frac{52}{100} = \\boldsymbol{\\frac{13}{25}}.\\end{aligned}$$` },
  { q: `<p><b>2.</b> The same bag, but the two counters are drawn <em>without</em> replacement. Find $P(\\text{different colours})$.</p>`,
    a: `<p>$P(RB) = \\frac{4}{10} \\times \\frac{6}{9} = \\frac{24}{90}$, $P(BR) = \\frac{6}{10} \\times \\frac{4}{9} = \\frac{24}{90}$. $P(\\text{different}) = \\frac{48}{90} =$ <b>$\\frac{8}{15}$</b>.</p>` },
  { q: `<p><b>3.</b> A bag contains 5 red, 3 green and 2 yellow counters. Two are taken without replacement. Find $P(\\text{at least one red})$.</p>`,
    a: `<p>Not red: 5 counters of 10. $P(\\text{no red}) = \\frac{5}{10} \\times \\frac{4}{9} = \\frac{20}{90} = \\frac{2}{9}$. So $P(\\text{at least one red}) = 1 - \\frac{2}{9} =$ <b>$\\frac{7}{9}$</b>.</p>` },
  { q: `<p><b>4.</b> For the bag of question 1 drawn without replacement, find $P(\\text{both red~}\\mid \\text{~the two counters} \\text{ have the same colour})$.</p>`,
    a: `<p>$P(RR) = \\frac{4}{10} \\times \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15}$. $P(BB) = \\frac{6}{10} \\times \\frac{5}{9} = \\frac{30}{90} = \\frac{1}{3}$. $P(\\text{same}) = \\frac{2}{15} + \\frac{5}{15} = \\frac{7}{15}$. $P(RR\\mid \\text{~same}) = \\dfrac{\\frac{2}{15}}{\\frac{7}{15}} =$ <b>$\\frac{2}{7}$</b>.</p>` },
  { q: `<p><b>5.</b> A biased coin lands heads with probability 0.6. It is tossed three times. Find the probability of exactly two heads.</p>`,
    a: `<p>There are 3 orders (HHT, HTH, THH), each with probability $0.6 \\times 0.6 \\times 0.4 = 0.144$. Total $= 3 \\times 0.144 =$ <b>0.432</b>.</p>` }
  ]
},
fr: {
  title: 'Probabilités et arbres', level: 'International GCSE · Probabilités',
  observe: `<p>Le sac contient des jetons rouges et bleus et on en tire deux. Changez les nombres et alternez entre « avec remise » et « sans remise ». Lisez la probabilité de chaque branche et le produit au bout de chaque chemin. Observez comment les fractions du second tirage changent quand le premier jeton n’est pas remis.</p>`,
  conjecture: `<ul><li>Pourquoi les quatre probabilités finales ont-elles toujours pour somme 1 ?</li><li>Avec remise, pourquoi les branches du second tirage sont-elles les mêmes quel que soit le premier tirage ? Et pourquoi pas sans remise ?</li><li>Comment obtenir $P(\\text{même couleur})$ et $P(\\text{couleurs différentes})$ à partir de l’arbre ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Règles.</b> (1) Les probabilités des branches qui partent d’un même point ont pour somme 1. (2) On multiplie le long d’un chemin pour obtenir la probabilité de l’issue : $P(A\\text{~puis~}B) = P(A) \\times P(B\\mid A)$. (3) On additionne les probabilités de tous les chemins qui réalisent l’événement. Pour des événements indépendants, $P{(A \\cap B)} = P(A) \\times P(B)$. <b>Probabilité conditionnelle.</b> $P(B\\mid A) = \\dfrac{P(A \\cap B)}{P(A)}$.</p></div>
<p><b>Pourquoi on multiplie.</b> Sur $N$ répétitions équiprobables, environ $NP(A)$ donnent A au premier tirage ; parmi elles, une proportion $P(B\\mid A)$ donne aussi B. La proportion de toutes les répétitions donnant « A puis B » est donc $P(A)P(B\\mid A)$. On peut additionner car les chemins différents sont incompatibles. Pour un sac de $r$ jetons rouges et $b$ bleus $\\mathord{(T = r + b)}$, sans remise : $P(RR) = \\dfrac{r(r - 1)}{T(T - 1)}$ ; avec remise : $P(RR) = \\dfrac{r^2}{T^2}$.</p>
<p><b>Raccourci par le complémentaire.</b> « Au moins un » $= 1 - P(\\text{aucun})$. C’est en général bien plus rapide que d’additionner tous les chemins.</p>`,
  practice: [
  { q: `<p><b>1.</b> Un sac contient 4 jetons rouges et 6 bleus. On en tire deux <em>avec</em> remise. Trouver $P(\\text{deux rouges})$ et $P(\\text{même couleur})$.</p>`,
    a: `<p>$P(R) = \\frac{4}{10}$, $P(B) = \\frac{6}{10}$. $P(RR) = \\frac{16}{100} =$ <b>$\\frac{4}{25}$</b>. $P(BB) = \\frac{36}{100}$. </p>$$\\begin{aligned}&P(\\text{même couleur}) \\\\ &= \\frac{16}{100} + \\frac{36}{100} \\\\ &= \\frac{52}{100} = \\boldsymbol{\\frac{13}{25}}.\\end{aligned}$$` },
  { q: `<p><b>2.</b> Même sac, mais les deux jetons sont tirés <em>sans</em> remise. Trouver $P(\\text{couleurs différentes})$.</p>`,
    a: `<p>$P(RB) = \\frac{4}{10} \\times \\frac{6}{9} = \\frac{24}{90}$, $P(BR) = \\frac{6}{10} \\times \\frac{4}{9} = \\frac{24}{90}$. $P(\\text{différentes}) = \\frac{48}{90} =$ <b>$\\frac{8}{15}$</b>.</p>` },
  { q: `<p><b>3.</b> Un sac contient 5 jetons rouges, 3 verts et 2 jaunes. On en prend deux sans remise. Trouver $P(\\text{au moins un rouge})$.</p>`,
    a: `<p>Non rouges : 5 jetons sur 10. </p>$$\\begin{aligned}&P(\\text{aucun rouge}) \\\\ &= \\frac{5}{10} \\times \\frac{4}{9} = \\frac{20}{90} \\\\ &= \\frac{2}{9}.\\end{aligned}$$<p> Donc $P(\\text{au moins un rouge}) = 1 - \\frac{2}{9} =$ <b>$\\frac{7}{9}$</b>.</p>` },
  { q: `<p><b>4.</b> Pour le sac de la question 1, tiré sans remise, trouver $P(\\text{deux rouges~}\\mid \\text{~les deux jetons ont la même couleur})$.</p>`,
    a: `<p>$P(RR) = \\frac{4}{10} \\times \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15}$. $P(BB) = \\frac{6}{10} \\times \\frac{5}{9} = \\frac{30}{90} = \\frac{1}{3}$. </p>$$\\begin{aligned}&P(\\text{même couleur}) \\\\ &= \\frac{2}{15} + \\frac{5}{15} = \\frac{7}{15}.\\end{aligned}$$$$\\begin{aligned}&P(RR\\mid \\text{~même couleur}) \\\\ &= \\dfrac{\\frac{2}{15}}{\\frac{7}{15}} = \\boldsymbol{\\frac{2}{7}}.\\end{aligned}$$` },
  { q: `<p><b>5.</b> Une pièce truquée donne pile avec la probabilité 0,6. On la lance trois fois. Trouver la probabilité d’obtenir exactement deux piles.</p>`,
    a: `<p>Il y a 3 ordres (PPF, PFP, FPP), chacun de probabilité $0{,}6 \\times 0{,}6 \\times 0{,}4 = 0{,}144$. Total $= 3 \\times 0{,}144 =$ <b>0,432</b>.</p>` }
  ]
} },
{ id: 'pearson-histogram-cumulative', track: 'pearson', lab: 'prb-histo',
en: {
  title: 'Histograms with unequal widths and cumulative frequency', level: 'International GCSE · Statistics',
  observe: `<p>The four classes have widths 10, 10, 20 and 40. Change the frequencies and watch the bars (frequency density) and the cumulative frequency graph. The orange points on the cumulative graph are the lower quartile, median and upper quartile. Make one class much larger and see which bar and which quartile move.</p>`,
  conjecture: `<ul><li>Why is the height of a bar the frequency divided by the class width, not the frequency itself?</li><li>What does the area of a bar represent?</li><li>How can you read the median and quartiles from the cumulative frequency graph?</li></ul>`,
  formalise: `<div class="thm"><p><b>Histogram.</b> $\\text{frequency density} = \\dfrac{\\text{frequency}}{\\text{class width}}$, and the area of a bar equals the frequency of its class. <b>Cumulative frequency.</b> Plot the running total against the <em>upper</em> class boundary and join the points. The median is at $\\frac{N}{2}$, the lower quartile $Q_1$ at $\\frac{N}{4}$ and the upper quartile $Q_3$ at $\\dfrac{3N}{4}$; the interquartile range is $Q_3 - Q_1$.</p></div>
<p><b>Why.</b> If we gave the bars the frequency as height, a wide class would look bigger only because it is wide. Equal areas must mean equal frequencies, so $\\text{height} \\times \\text{width} = \\text{frequency}$, giving $\\text{height} = \\dfrac{\\text{frequency}}{\\text{width}}$. Reading a quartile by straight lines between points assumes the values are spread evenly inside each class: in a class from $L$ to $U$ with cumulative frequencies $c_0$ and $c_1$, the value at cumulative frequency $t$ is $L + \\dfrac{t - c_0}{c_1 - c_0} \\times{(U - L)}$.</p>
<p><b>Estimated mean</b> $= \\dfrac{\\sum(\\text{midpoint} \\times \\text{frequency})}{\\sum \\text{frequency}}$. It is an estimate because the true values inside classes are unknown.</p>`,
  practice: [
  { q: `<p><b>1.</b> A survey of 60 journey times $t$ (minutes) gave these frequencies: $0 < t \\le 10$: 12; $10 < t \\le 20$: 18; $20 < t \\le 40$: 20; $40 < t \\le 80$: 10. Find the frequency density of each class.</p>`,
    a: `<p>Widths 10, 10, 20, 40. Frequency densities: $\\frac{12}{10} =$ <b>1.2</b>, $\\frac{18}{10} =$ <b>1.8</b>, $\\frac{20}{20} =$ <b>1</b>, $\\frac{10}{40} =$ <b>0.25</b>.</p>` },
  { q: `<p><b>2.</b> In another histogram, the bar for 20–30 is 2.4 units high and the bar for 30–50 is 1.6 units high. How many observations are in each class?</p>`,
    a: `<p>Frequency = density × width. 20–30: $2.4 \\times 10 =$ <b>24</b>. 30–50: $1.6 \\times 20 =$ <b>32</b>.</p>` },
  { q: `<p><b>3.</b> For the data of question 1, estimate the median, the lower and upper quartiles and the interquartile range.</p>`,
    a: `<p>Cumulative frequencies at 10, 20, 40, 80: 12, 30, 50, 60. $N = 60$. Median: 30th value, exactly at <b>20</b>. $Q_1$: 15th value, in the class 10–20: $10 + \\dfrac{15 - 12}{18} \\times 10 \\approx$ <b>11.7</b>. $Q_3$: 45th value, in 20–40: $20 + \\dfrac{45 - 30}{20} \\times 20 =$ <b>35</b>. $\\text{IQR} \\approx 35 - 11.7 =$ <b>23.3</b>.</p>` },
  { q: `<p><b>4.</b> For the same data, estimate (a) how many journeys took more than 30 minutes, (b) the mean journey time.</p>`,
    a: `<p>(a) The class 20–40 has density 1 per minute, so 30–40 holds 10 journeys; add the 10 journeys in 40–80: <b>20</b>. (b) Midpoints 5, 15, 30, 60: </p>$$\\begin{aligned}&\\dfrac{1}{60}\\bigl(12 \\times 5 + 18 \\times 15 \\\\ &\\qquad + 20 \\times 30 + 10 \\times 60\\bigr) \\\\ &= \\dfrac{60 + 270 + 600 + 600}{60} \\\\ &= \\frac{1530}{60} = \\boldsymbol{25.5}\\end{aligned}$$<p> minutes.</p>` },
  { q: `<p><b>5.</b> Estimate the 90th percentile of the data of question 1, and explain why the answer is only an estimate.</p>`,
    a: `<p>90% of $60 = 54$, in the class 40–80 (cumulative 50 to 60): $40 + \\dfrac{54 - 50}{10} \\times 40 =$ <b>56</b> minutes. It is an estimate because we assume the 10 observations of that class are evenly spread over 40–80, but we only know how many lie in the class, not where.</p>` }
  ]
},
fr: {
  title: 'Histogrammes à classes inégales et fréquences cumulées', level: 'International GCSE · Statistiques',
  observe: `<p>Les quatre classes ont pour largeurs 10, 10, 20 et 40. Modifiez les effectifs et observez les barres (densité de fréquence) et le graphique des fréquences cumulées. Les points orange du graphique cumulé sont le premier quartile, la médiane et le troisième quartile. Agrandissez fortement une classe et voyez quelle barre et quel quartile bougent.</p>`,
  conjecture: `<ul><li>Pourquoi la hauteur d’une barre est-elle l’effectif divisé par la largeur de la classe, et non l’effectif lui-même ?</li><li>Que représente l’aire d’une barre ?</li><li>Comment lire la médiane et les quartiles sur le graphique des fréquences cumulées ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Histogramme.</b> $\\text{densité de fréquence} = \\dfrac{\\text{effectif}}{\\text{largeur de la classe}}$, et l’aire d’une barre est égale à l’effectif de sa classe. <b>Fréquences cumulées.</b> On place l’effectif cumulé en fonction de la borne <em>supérieure</em> de chaque classe et on relie les points. La médiane correspond à $\\frac{N}{2}$, le premier quartile $Q_1$ à $\\frac{N}{4}$ et le troisième quartile $Q_3$ à $\\dfrac{3N}{4}$ ; l’écart interquartile est $Q_3 - Q_1$.</p></div>
<p><b>Pourquoi.</b> Si la hauteur était l’effectif, une classe large paraîtrait plus grande simplement parce qu’elle est large. Des aires égales doivent représenter des effectifs égaux : $\\text{hauteur} \\times \\text{largeur} = \\text{effectif}$, donc $\\text{hauteur} = \\dfrac{\\text{effectif}}{\\text{largeur}}$. Lire un quartile sur des segments suppose que les valeurs sont réparties uniformément dans chaque classe : dans une classe de $L$ à $U$ d’effectifs cumulés $c_0$ et $c_1$, la valeur d’effectif cumulé $t$ est $L + \\dfrac{t - c_0}{c_1 - c_0} \\times{(U - L)}$.</p>
<p><b>Moyenne estimée</b> $= \\dfrac{\\sum(\\text{centre} \\times \\text{effectif})}{\\sum \\text{effectifs}}$. C’est une estimation car les vraies valeurs à l’intérieur des classes sont inconnues.</p>`,
  practice: [
  { q: `<p><b>1.</b> Une enquête sur 60 durées de trajet $t$ (minutes) donne les effectifs : $0 < t \\le 10 : 12$ ; $10 < t \\le 20 : 18$ ; $20 < t \\le 40 : 20$ ; $40 < t \\le 80 : 10$. Trouver la densité de fréquence de chaque classe.</p>`,
    a: `<p>Largeurs 10, 10, 20, 40. Densités : $\\frac{12}{10} =$ <b>1,2</b>, $\\frac{18}{10} =$ <b>1,8</b>, $\\frac{20}{20} =$ <b>1</b>, $\\frac{10}{40} =$ <b>0,25</b>.</p>` },
  { q: `<p><b>2.</b> Dans un autre histogramme, la barre de 20–30 mesure 2,4 unités de haut et celle de 30–50 mesure 1,6. Combien y a-t-il d’observations dans chaque classe ?</p>`,
    a: `<p>Effectif = densité × largeur. 20–$30 : 2{,}4 \\times 10 =$ <b>24</b>. 30–$50 : 1{,}6 \\times 20 =$ <b>32</b>.</p>` },
  { q: `<p><b>3.</b> Pour les données de la question 1, estimer la médiane, les quartiles et l’écart interquartile.</p>`,
    a: `<p>Effectifs cumulés en 10, 20, 40, $80 : 12$, 30, 50, 60. $N = 60$. Médiane : $30^e$ valeur, exactement en <b>20</b>. $Q_1$ : $15^e$ valeur, dans la classe 10–$20 : 10 + \\dfrac{15 - 12}{18} \\times 10 \\approx$ <b>11,7</b>. $Q_3$ : $45^e$ valeur, dans 20–$40 : 20 + \\dfrac{45 - 30}{20} \\times 20 =$ <b>35</b>. Écart interquartile $\\approx 35 - 11{,}7 =$ <b>23,3</b>.</p>` },
  { q: `<p><b>4.</b> Pour les mêmes données, estimer (a) combien de trajets ont duré plus de 30 minutes, (b) la durée moyenne.</p>`,
    a: `<p>(a) La classe 20–40 a une densité de 1 par minute, donc 30–40 contient 10 trajets ; on ajoute les 10 trajets de 40–80 : <b>20</b>. (b) Centres 5, 15, 30, 60 : </p>$$\\begin{aligned}&\\dfrac{1}{60}\\bigl(12 \\times 5 + 18 \\times 15 \\\\ &\\qquad + 20 \\times 30 + 10 \\times 60\\bigr) \\\\ &= \\dfrac{60 + 270 + 600 + 600}{60} \\\\ &= \\frac{1530}{60} = \\boldsymbol{25{,}5}\\end{aligned}$$<p> minutes.</p>` },
  { q: `<p><b>5.</b> Estimer le $90^e$ centile des données de la question 1 et expliquer pourquoi ce n’est qu’une estimation.</p>`,
    a: `<p>90 % de $60 = 54$, dans la classe 40–80 (cumul de 50 à 60) : $40 + \\dfrac{54 - 50}{10} \\times 40 =$ <b>56</b> minutes. C’est une estimation car on suppose les 10 observations de cette classe réparties uniformément sur 40–80, alors qu’on sait seulement combien il y en a dans la classe, pas où elles sont.</p>` }
  ]
} },
{ id: 'pearson-arc-sector-solids', track: 'pearson', lab: 'prb-solids',
en: {
  title: 'Arc length, sector area, volume and surface area', level: 'International GCSE · Mensuration',
  observe: `<p>Choose a shape and move $r$, $h$ and $\\theta$. For the sector, read arc length and area; for the solids read the volume and surface area. Double $r$ and see what happens to the area and to the volume.</p>`,
  conjecture: `<ul><li>What fraction of the full circle is a sector of angle $\\theta$? How does that give its arc length and area?</li><li>If you double every length of a solid, by what factor do the surface area and the volume change?</li><li>Can you link the volume of the cone to that of the cylinder with the same $r$ and $h$?</li></ul>`,
  formalise: `<div class="thm"><p><b>Sector of angle $\\theta^\\circ$ and radius $r$.</b> arc $= \\dfrac{\\theta}{360} \\times 2\\pi r$; area $= \\dfrac{\\theta}{360} \\times \\pi r^2$. <b>Solids.</b> Cylinder: $V = \\pi r^2h$, curved area $2\\pi rh$. Cone: $V = \\frac{1}{3}\\pi r^2h$, curved area $\\pi rl$ with slant height $l = \\sqrt{r^2 + h^2}$. Sphere: $V = \\frac{4}{3}\\pi r^3$, surface area $4\\pi r^2$. Total surface area includes the flat faces.</p></div>
<p><b>Derivation (sector and cone).</b> A sector of angle $\\theta$ is the fraction $\\dfrac{\\theta}{360}$ of a full circle, so its arc and area are that fraction of $2\\pi r$ and $\\pi r^2$. A cone’s curved surface unrolls into a sector of radius $l$ whose arc is the base circumference $2\\pi r$; its fraction of the full circle of radius $l$ is $\\dfrac{2\\pi r}{2\\pi l} = \\frac{r}{l}$, so its area is $\\frac{r}{l} \\times \\pi l^2 = \\pi rl$. ∎ A cylinder’s curved surface unrolls into a rectangle $2\\pi r$ by $h$. The cone volume $\\frac{1}{3}\\pi r^2h$ is one third of the cylinder’s, a result whose proof needs integration (A level): $\\int_0^h \\pi \\left(\\dfrac{rx}{h}\\right)^2\\,\\mathrm{d}x = \\dfrac{\\pi r^2h}{3}$.</p>
<p><b>Scaling.</b> A length scale factor $k$ gives area scale factor $k^2$ and volume scale factor $k^3$. Leave answers in terms of $\\pi$ if asked for an exact value.</p>`,
  practice: [
  { q: `<p><b>1.</b> A sector has radius 9 cm and angle $80^\\circ$. Find its arc length and its area, in terms of $\\pi$ and to 3 s.f.</p>`,
    a: `<p>Fraction $\\frac{80}{360} = \\frac{2}{9}$. Arc $= \\frac{2}{9} \\times 2\\pi \\times 9 =$ <b>$4\\pi \\approx 12.6$ cm</b>. Area $= \\frac{2}{9} \\times \\pi \\times 81 =$ <b>$18\\pi \\approx 56.5$ cm²</b>.</p>` },
  { q: `<p><b>2.</b> A cone has base radius 6 cm and height 8 cm. Find its slant height, its volume and its total surface area.</p>`,
    a: `<p>$l = \\sqrt{36 + 64} =$ <b>10 cm</b>. $V = \\frac{1}{3}\\pi \\times 36 \\times 8 =$ <b>$96\\pi \\approx 302$ cm³</b>. Curved area $= \\pi \\times 6 \\times 10 = 60\\pi$; base $= 36\\pi$. Total $=$ <b>$96\\pi \\approx 302$ cm²</b>.</p>` },
  { q: `<p><b>3.</b> A solid metal sphere of radius 3 cm is melted and recast as a solid cylinder of radius 2 cm. Find the height of the cylinder.</p>`,
    a: `<p>Volumes are equal: $\\frac{4}{3}\\pi \\times 27 = 36\\pi = \\pi \\times 2^2 \\times h = 4\\pi h$. So $h =$ <b>9 cm</b>.</p>` },
  { q: `<p><b>4.</b> A solid is a cylinder of radius 5 cm and height 12 cm with a hemisphere of radius 5 cm on top. Find its exact volume and total surface area.</p>`,
    a: `<p>Volume </p>$$\\begin{aligned}&= \\pi \\times 25 \\times 12 \\\\ &\\quad + \\frac{1}{2} \\times \\frac{4}{3}\\pi \\times 125 \\\\ &= 300\\pi + \\dfrac{250\\pi}{3}\\end{aligned}$$<p>$=$ <b>$\\dfrac{1150\\pi}{3}$ cm³</b> ($\\approx 1204$ cm³). Surface: curved cylinder $2\\pi \\times 5 \\times 12 = 120\\pi$; base circle $25\\pi$; curved hemisphere $2\\pi \\times 25 = 50\\pi$. Total $=$ <b>$195\\pi$ cm²</b> ($\\approx 613$ cm²). The circle where they join is inside, so it is not counted.</p>` },
  { q: `<p><b>5.</b> A sector of radius 12 cm and angle $150^\\circ$ is bent to make the curved surface of a cone. Find the base radius and the height of the cone.</p>`,
    a: `<p>Arc $= \\frac{150}{360} \\times 2\\pi \\times 12 = 10\\pi$, which becomes the base circumference: $2\\pi r = 10\\pi$, so $r =$ <b>5 cm</b>. The slant height is the sector radius, $l = 12$. Height $= \\sqrt{144 - 25} = \\sqrt{119} \\approx$ <b>10.9 cm</b>.</p>` }
  ]
},
fr: {
  title: 'Longueur d’arc, aire d’un secteur, volumes et aires des solides', level: 'International GCSE · Mesures',
  observe: `<p>Choisissez une figure et déplacez $r$, $h$ et $\\theta$. Pour le secteur, lisez la longueur de l’arc et l’aire ; pour les solides, lisez le volume et l’aire. Doublez $r$ et voyez ce que deviennent l’aire et le volume.</p>`,
  conjecture: `<ul><li>Quelle fraction du disque est un secteur d’angle $\\theta$ ? Comment en déduire la longueur de l’arc et l’aire ?</li><li>Si l’on double toutes les longueurs d’un solide, par quel facteur l’aire et le volume sont-ils multipliés ?</li><li>Pouvez-vous relier le volume du cône à celui du cylindre de mêmes $r$ et $h$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Secteur d’angle $\\theta^\\circ$ et de rayon $r$.</b> arc $= \\dfrac{\\theta}{360} \\times 2\\pi r$ ; aire $= \\dfrac{\\theta}{360} \\times \\pi r^2$. <b>Solides.</b> Cylindre : $V = \\pi r^2h$, aire latérale $2\\pi rh$. Cône : $V = \\frac{1}{3}\\pi r^2h$, aire latérale $\\pi rl$ avec la génératrice $l = \\sqrt{r^2 + h^2}$. Sphère : $V = \\frac{4}{3}\\pi r^3$, aire $4\\pi r^2$. L’aire totale comprend les faces planes.</p></div>
<p><b>Démonstration (secteur et cône).</b> Un secteur d’angle $\\theta$ est la fraction $\\dfrac{\\theta}{360}$ du disque, donc son arc et son aire sont cette fraction de $2\\pi r$ et de $\\pi r^2$. La surface latérale d’un cône se déroule en un secteur de rayon $l$ dont l’arc est le périmètre de la base $2\\pi r$ ; sa fraction du disque de rayon $l$ est $\\dfrac{2\\pi r}{2\\pi l} = \\frac{r}{l}$, donc son aire est $\\frac{r}{l} \\times \\pi l^2 = \\pi rl$. ∎ La surface latérale d’un cylindre se déroule en un rectangle de $2\\pi r$ sur $h$. Le volume du cône $\\frac{1}{3}\\pi r^2h$ est le tiers de celui du cylindre ; la preuve demande l’intégration (niveau A level) : $\\int_0^h \\pi \\left(\\dfrac{rx}{h}\\right)^2\\,\\mathrm{d}x = \\dfrac{\\pi r^2h}{3}$.</p>
<p><b>Agrandissement.</b> Un rapport $k$ sur les longueurs donne un rapport $k^2$ sur les aires et $k^3$ sur les volumes. Laissez les réponses en fonction de $\\pi$ si l’on demande une valeur exacte.</p>`,
  practice: [
  { q: `<p><b>1.</b> Un secteur a pour rayon 9 cm et pour angle $80^\\circ$. Trouver la longueur de son arc et son aire, en fonction de $\\pi$ puis à 3 chiffres significatifs.</p>`,
    a: `<p>Fraction $\\frac{80}{360} = \\frac{2}{9}$. Arc $= \\frac{2}{9} \\times 2\\pi \\times 9 =$ <b>$4\\pi \\approx 12{,}6$ cm</b>. Aire $= \\frac{2}{9} \\times \\pi \\times 81 =$ <b>$18\\pi \\approx 56{,}5$ cm²</b>.</p>` },
  { q: `<p><b>2.</b> Un cône a pour rayon de base 6 cm et pour hauteur 8 cm. Trouver sa génératrice, son volume et son aire totale.</p>`,
    a: `<p>$l = \\sqrt{36 + 64} =$ <b>10 cm</b>. $V = \\frac{1}{3}\\pi \\times 36 \\times 8 =$ <b>$96\\pi \\approx 302$ cm³</b>. Aire latérale $= \\pi \\times 6 \\times 10 = 60\\pi$ ; base $= 36\\pi$. Total $=$ <b>$96\\pi \\approx 302$ cm²</b>.</p>` },
  { q: `<p><b>3.</b> Une sphère métallique pleine de rayon 3 cm est fondue et recoulée en un cylindre plein de rayon 2 cm. Trouver la hauteur du cylindre.</p>`,
    a: `<p>Les volumes sont égaux : $\\frac{4}{3}\\pi \\times 27 = 36\\pi = \\pi \\times 2^2 \\times h = 4\\pi h$. Donc $h =$ <b>9 cm</b>.</p>` },
  { q: `<p><b>4.</b> Un solide est formé d’un cylindre de rayon 5 cm et de hauteur 12 cm surmonté d’une demi-sphère de rayon 5 cm. Trouver son volume exact et son aire totale.</p>`,
    a: `<p>Volume </p>$$\\begin{aligned}&= \\pi \\times 25 \\times 12 \\\\ &\\quad + \\frac{1}{2} \\times \\frac{4}{3}\\pi \\times 125 \\\\ &= 300\\pi + \\dfrac{250\\pi}{3}\\end{aligned}$$<p>$=$ <b>$\\dfrac{1150\\pi}{3}$ cm³</b> ($\\approx 1204$ cm³). Surface : cylindre latéral $2\\pi \\times 5 \\times 12 = 120\\pi$ ; disque de base $25\\pi$ ; demi-sphère $2\\pi \\times 25 = 50\\pi$. Total $=$ <b>$195\\pi$ cm²</b> ($\\approx 613$ cm²). Le disque de jonction est à l’intérieur, il n’est pas compté.</p>` },
  { q: `<p><b>5.</b> Un secteur de rayon 12 cm et d’angle $150^\\circ$ est enroulé pour former la surface latérale d’un cône. Trouver le rayon de base et la hauteur du cône.</p>`,
    a: `<p>Arc $= \\frac{150}{360} \\times 2\\pi \\times 12 = 10\\pi$, qui devient le périmètre de la base : $2\\pi r = 10\\pi$, donc $r =$ <b>5 cm</b>. La génératrice est le rayon du secteur, $l = 12$. Hauteur $= \\sqrt{144 - 25} = \\sqrt{119} \\approx$ <b>10,9 cm</b>.</p>` }
  ]
} },
{ id: 'pearson-completing-square-fractions', track: 'pearson', lab: 'prb-complsq',
en: {
  title: 'Completing the square and algebraic fractions', level: 'International GCSE / A level · Algebra',
  observe: `<p>Move $b$ and $c$ for $y = x^2 + bx + c$. The orange point is the vertex; the green points are the roots when they exist. Compare the vertex coordinates with $-\\frac{b}{2}$ and $c - \\dfrac{b^2}{4}$ in the readout. Find $b$, $c$ so that the curve just touches the $x$-axis.</p>`,
  conjecture: `<ul><li>What is the $x$-coordinate of the vertex in terms of $b$? What is the minimum value?</li><li>When are there two, one or no roots?</li><li>How can the same idea help you solve $x^2 + bx + c = 0$ exactly?</li></ul>`,
  formalise: `<div class="thm"><p><b>Completing the square.</b> $x^2 + bx + c = \\left(x + \\frac{b}{2}\\right)^2 + \\left(c - \\dfrac{b^2}{4}\\right)$. More generally $ax^2 + bx + c = a\\left(x + \\dfrac{b}{2a}\\right)^2 + c - \\dfrac{b^2}{4a}$. The graph has vertex $\\left(-\\dfrac{b}{2a}, c - \\dfrac{b^2}{4a}\\right)$. <b>Algebraic fractions.</b> Factorise, then cancel common <em>factors</em> (never common terms); add or subtract over a common denominator; when solving, multiply by the common denominator and reject values that make a denominator 0.</p></div>
<p><b>Proof.</b> Expand $\\left(x + \\frac{b}{2}\\right)^2 = x^2 + bx + \\dfrac{b^2}{4}$, so $x^2 + bx + c = \\left(x + \\frac{b}{2}\\right)^2 - \\dfrac{b^2}{4} + c$. A square is never negative, so the expression is smallest when $x = -\\frac{b}{2}$. Solving $\\left(x + \\frac{b}{2}\\right)^2 = \\dfrac{b^2}{4} - c$ gives $x = -\\frac{b}{2} \\pm \\sqrt{\\frac{b^2}{4} - c}$, which is real exactly when $b^2 - 4c \\ge 0$. ∎</p>
<p><b>Fractions.</b> $\\frac{a}{p} + \\frac{b}{q} = \\dfrac{aq + bp}{pq}$. For instance </p>$$\\begin{aligned}&\\dfrac{x^2 - 9}{x^2 + 5x + 6} \\\\ &= \\dfrac{(x - 3)(x + 3)}{(x + 2)(x + 3)} \\\\ &= \\dfrac{x - 3}{x + 2},\\end{aligned}$$<p> valid for $x \\ne -2$, $-3$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Simplify $\\dfrac{x^2 - 9}{x^2 + 5x + 6}$.</p>`,
    a: `<p>Numerator $\\mathord{(x - 3)}{(x + 3)}$; denominator $\\mathord{(x + 2)}{(x + 3)}$. Cancel the common factor $x + 3$: <b>$\\dfrac{x - 3}{x + 2}$</b>.</p>` },
  { q: `<p><b>2.</b> Write $\\dfrac{3}{x + 1} + \\dfrac{2}{x - 2}$ as a single fraction.</p>`,
    a: `<p>Common denominator $\\mathord{(x + 1)}{(x - 2)}$: numerator $3{(x - 2)} + 2{(x + 1)} = 5x - 4$. Answer: <b>$\\dfrac{5x - 4}{(x + 1)(x - 2)}$</b>.</p>` },
  { q: `<p><b>3.</b> Write $x^2 - 8x + 3$ in the form $\\mathord{(x - p)}^2 + q$. State the minimum value and where it occurs, and solve $x^2 - 8x + 3 = 0$ exactly.</p>`,
    a: `<p>$x^2 - 8x + 3 = {(x - 4)}^2 - 16 + 3 =$ <b>$\\mathord{(x - 4)}^2 - 13$</b>. Minimum $-13$ at $x = 4$. Solving $\\mathord{(x - 4)}^2 = 13$: $x =$ <b>$4 \\pm \\sqrt{13}$</b>.</p>` },
  { q: `<p><b>4.</b> Write $2x^2 + 12x + 5$ in the form $a{(x + p)}^2 + q$, and solve $2x^2 + 12x + 5 = 0$.</p>`,
    a: `<p>$2{(x^2 + 6x)} + 5 = 2{((x + 3)^2 - 9)} + 5 =$ <b>$2{(x + 3)}^2 - 13$</b>. Setting it to 0: $\\mathord{(x + 3)}^2 = \\frac{13}{2}$, so $x =$ <b>$-3 \\pm \\dfrac{\\sqrt{26}}{2}$</b> ($\\approx -0.45$ and $-5.55$).</p>` },
  { q: `<p><b>5.</b> Solve $\\dfrac{3}{x + 1} + \\dfrac{2}{x - 2} = 1$, giving exact answers.</p>`,
    a: `<p>Using question 2: $\\mathord{(5x - 4)} = {(x + 1)}{(x - 2)} = x^2 - x - 2$, so $x^2 - 6x + 2 = 0$. Complete the square: $\\mathord{(x - 3)}^2 = 7$, so $x =$ <b>$3 \\pm \\sqrt{7}$</b> ($\\approx 5.65$ or 0.35; neither makes a denominator zero).</p>` }
  ]
},
fr: {
  title: 'Forme canonique et fractions algébriques', level: 'International GCSE / A level · Algèbre',
  observe: `<p>Déplacez $b$ et $c$ pour $y = x^2 + bx + c$. Le point orange est le sommet ; les points verts sont les racines quand elles existent. Comparez les coordonnées du sommet avec $-\\frac{b}{2}$ et $c - \\dfrac{b^2}{4}$ dans le bandeau. Trouvez $b$ et $c$ pour que la courbe touche juste l’axe des $x$.</p>`,
  conjecture: `<ul><li>Quelle est l’abscisse du sommet en fonction de $b$ ? Quel est le minimum ?</li><li>Quand y a-t-il deux, une ou zéro racine ?</li><li>Comment la même idée aide-t-elle à résoudre exactement $x^2 + bx + c = 0$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Forme canonique.</b> $x^2 + bx + c = \\left(x + \\frac{b}{2}\\right)^2 + \\left(c - \\dfrac{b^2}{4}\\right)$. Plus généralement $ax^2 + bx + c = a\\left(x + \\dfrac{b}{2a}\\right)^2 + c - \\dfrac{b^2}{4a}$. Le graphique a pour sommet $\\left(-\\dfrac{b}{2a}, c - \\dfrac{b^2}{4a}\\right)$. <b>Fractions algébriques.</b> On factorise, puis on simplifie les <em>facteurs</em> communs (jamais les termes) ; on additionne ou soustrait sur un dénominateur commun ; pour résoudre, on multiplie par le dénominateur commun et on rejette les valeurs qui annulent un dénominateur.</p></div>
<p><b>Preuve.</b> On développe $\\left(x + \\frac{b}{2}\\right)^2 = x^2 + bx + \\dfrac{b^2}{4}$, donc $x^2 + bx + c = \\left(x + \\frac{b}{2}\\right)^2 - \\dfrac{b^2}{4} + c$. Un carré n’est jamais négatif : l’expression est minimale pour $x = -\\frac{b}{2}$. Résoudre $\\left(x + \\frac{b}{2}\\right)^2 = \\dfrac{b^2}{4} - c$ donne $x = -\\frac{b}{2} \\pm \\sqrt{\\frac{b^2}{4} - c}$, réel exactement quand $b^2 - 4c \\ge 0$. ∎</p>
<p><b>Fractions.</b> $\\frac{a}{p} + \\frac{b}{q} = \\dfrac{aq + bp}{pq}$. Par exemple </p>$$\\begin{aligned}&\\dfrac{x^2 - 9}{x^2 + 5x + 6} \\\\ &= \\dfrac{(x - 3)(x + 3)}{(x + 2)(x + 3)} \\\\ &= \\dfrac{x - 3}{x + 2},\\end{aligned}$$<p> valable pour $x \\ne -2$, $-3$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Simplifier $\\dfrac{x^2 - 9}{x^2 + 5x + 6}$.</p>`,
    a: `<p>Numérateur $\\mathord{(x - 3)}{(x + 3)}$ ; dénominateur $\\mathord{(x + 2)}{(x + 3)}$. On simplifie le facteur commun $x + 3$ : <b>$\\dfrac{x - 3}{x + 2}$</b>.</p>` },
  { q: `<p><b>2.</b> Écrire $\\dfrac{3}{x + 1} + \\dfrac{2}{x - 2}$ sous la forme d’une seule fraction.</p>`,
    a: `<p>Dénominateur commun $\\mathord{(x + 1)}{(x - 2)}$ : numérateur $3{(x - 2)} + 2{(x + 1)} = 5x - 4$. Réponse : <b>$\\dfrac{5x - 4}{(x + 1)(x - 2)}$</b>.</p>` },
  { q: `<p><b>3.</b> Écrire $x^2 - 8x + 3$ sous la forme $\\mathord{(x - p)}^2 + q$. Donner le minimum et où il est atteint, puis résoudre exactement $x^2 - 8x + 3 = 0$.</p>`,
    a: `<p>$x^2 - 8x + 3 = {(x - 4)}^2 - 16 + 3 =$ <b>$\\mathord{(x - 4)}^2 - 13$</b>. Minimum $-13$ atteint en $x = 4$. En résolvant $\\mathord{(x - 4)}^2 = 13$ : $x =$ <b>$4 \\pm \\sqrt{13}$</b>.</p>` },
  { q: `<p><b>4.</b> Écrire $2x^2 + 12x + 5$ sous la forme $a{(x + p)}^2 + q$ puis résoudre $2x^2 + 12x + 5 = 0$.</p>`,
    a: `<p>$2{(x^2 + 6x)} + 5 = 2{((x + 3)^2 - 9)} + 5 =$ <b>$2{(x + 3)}^2 - 13$</b>. En posant $= 0$ : $\\mathord{(x + 3)}^2 = \\frac{13}{2}$, donc $x =$ <b>$-3 \\pm \\dfrac{\\sqrt{26}}{2}$</b> ($\\approx -0{,}45$ et $-5{,}55$).</p>` },
  { q: `<p><b>5.</b> Résoudre $\\dfrac{3}{x + 1} + \\dfrac{2}{x - 2} = 1$ ; donner des valeurs exactes.</p>`,
    a: `<p>D’après la question $2 : 5x - 4 = {(x + 1)}{(x - 2)} = x^2 - x - 2$, donc $x^2 - 6x + 2 = 0$. On complète le carré : $\\mathord{(x - 3)}^2 = 7$, donc $x =$ <b>$3 \\pm \\sqrt{7}$</b> ($\\approx 5{,}65$ ou 0,35 ; aucune n’annule un dénominateur).</p>` }
  ]
} },
{ id: 'pearson-coordinate-geometry', track: 'pearson', lab: 'prb-coord',
en: {
  title: 'Coordinate geometry: gradient, midpoint and perpendicular lines', level: 'International GCSE / A level · Coordinate geometry',
  observe: `<p>Move the coordinates of A and B. Read the gradient of AB, the midpoint M, the length and the equation of the perpendicular bisector (green dashes). Make AB horizontal, then vertical, and see what happens to the gradients.</p>`,
  conjecture: `<ul><li>How do the gradient of AB and the gradient of its perpendicular bisector relate?</li><li>Where does the perpendicular bisector cross AB?</li><li>How is the length AB related to the differences in the coordinates?</li></ul>`,
  formalise: `<div class="thm"><p><b>Formulas.</b> For $A(x_1, y_1)$ and $B(x_2, y_2)$: gradient $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$ (needs $x_1 \\ne x_2$, i.e. a non-vertical line); midpoint $\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$; length $AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. Line through $(x_1, y_1)$ with gradient $m$: $y - y_1 = m{(x - x_1)}$. For two non-vertical lines with gradients $m_1$, $m_2$: they are parallel if and only if $m_1 = m_2$, and perpendicular if and only if $m_1m_2 = -1$.</p></div>
<p><b>Proof of $m_1m_2 = -1$.</b> Take a line with direction $(1, m)$. Rotating it by $90^\\circ$ gives the direction $(-m, 1)$, whose gradient is $\\dfrac{1}{-m} = -\\frac{1}{m}$. The product is $m \\times \\left(-\\frac{1}{m}\\right) = -1$. (Check: the dot product $(1)(-m) + (m)(1) = 0$.) ∎</p>
<p><b>Perpendicular bisector of AB.</b> It is the set of points equidistant from A and B: $\\mathord{(x - x_1)}^2 + {(y - y_1)}^2 = {(x - x_2)}^2 + {(y - y_2)}^2$. Expanding and simplifying gives a straight line, which passes through the midpoint and has gradient $-\\frac{1}{m}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> $A(-2, 1)$ and $B(4, 9)$. Find the gradient of AB, its midpoint and its length.</p>`,
    a: `<p>Gradient $= \\dfrac{9 - 1}{4 - (-2)} = \\frac{8}{6} =$ <b>$\\frac{4}{3}$</b>. Midpoint $= (1, 5)$. Length $= \\sqrt{6^2 + 8^2} = \\sqrt{100} =$ <b>10</b>.</p>` },
  { q: `<p><b>2.</b> Find the equation of the line through $(3, -1)$ parallel to $2x + 3y = 6$.</p>`,
    a: `<p>$2x + 3y = 6 \\Rightarrow y = -\\frac{2}{3}x + 2$, gradient $-\\frac{2}{3}$. Then $y + 1 = -\\frac{2}{3}{(x - 3)}$, so $3y + 3 = -2x + 6$, giving <b>$2x + 3y = 3$</b>. Check $(3, -1)$: $6 - 3 = 3$ ✓.</p>` },
  { q: `<p><b>3.</b> $A(1, 2)$, $B(5, 8)$. Find the equation of the perpendicular bisector of AB.</p>`,
    a: `<p>Midpoint $M(3, 5)$. Gradient $AB = \\frac{6}{4} = \\frac{3}{2}$, so the perpendicular gradient is $-\\frac{2}{3}$. $y - 5 = -\\frac{2}{3}{(x - 3)} \\Rightarrow 3y - 15 = -2x + 6 \\Rightarrow$ <b>$2x + 3y = 21$</b>.</p>` },
  { q: `<p><b>4.</b> $A(0, 0)$, $B(4, 2)$, $C(-1, 2)$. Show that angle BAC is a right angle and find the area of triangle ABC.</p>`,
    a: `<p>Gradient $AB = \\frac{2}{4} = \\frac{1}{2}$; gradient $AC = \\dfrac{2}{-1} = -2$. Product $= -1$, so $AB \\perp AC$ ✓. $AB = \\sqrt{20}$, $AC = \\sqrt{5}$. Area $= \\frac{1}{2} \\times \\sqrt{20} \\times \\sqrt{5} = \\frac{1}{2} \\times \\sqrt{100} =$ <b>5</b>.</p>` },
  { q: `<p><b>5.</b> Find the point P on the $y$-axis that is equidistant from $A(2, 3)$ and $B(6, -1)$.</p>`,
    a: `<p>$P = (0, t)$. $PA^2 = 4 + {(t - 3)}^2$, $PB^2 = 36 + {(t + 1)}^2$. Equal: $4 + t^2 - 6t + 9 = 36 + t^2 + 2t + 1$, so $13 - 6t = 37 + 2t$, $t = -3$. <b>$P(0, -3)$</b>. Check: $PA^2 = 4 + 36 = 40$ and $PB^2 = 36 + 4 = 40$ ✓.</p>` }
  ]
},
fr: {
  title: 'Géométrie analytique : pente, milieu et droites perpendiculaires', level: 'International GCSE / A level · Géométrie analytique',
  observe: `<p>Déplacez les coordonnées de A et B. Lisez la pente de (AB), le milieu M, la longueur et l’équation de la médiatrice (pointillés verts). Rendez (AB) horizontale, puis verticale, et observez ce que deviennent les pentes.</p>`,
  conjecture: `<ul><li>Quel lien y a-t-il entre la pente de (AB) et celle de sa médiatrice ?</li><li>Où la médiatrice coupe-t-elle (AB) ?</li><li>Comment la longueur AB dépend-elle des différences de coordonnées ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Formules.</b> Pour A($x_1$ ; $y_1$) et B($x_2$ ; $y_2$) : pente $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$ (il faut $x_1 \\ne x_2$, droite non verticale) ; milieu ($\\dfrac{x_1 + x_2}{2}$ ; $\\dfrac{y_1 + y_2}{2}$) ; longueur $AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. Droite passant par ($x_1$ ; $y_1$) de pente $m$ : $y - y_1 = m{(x - x_1)}$. Pour deux droites non verticales de pentes $m_1$, $m_2$ : elles sont parallèles si et seulement si $m_1 = m_2$, et perpendiculaires si et seulement si $m_1m_2 = -1$.</p></div>
<p><b>Preuve de $m_1m_2 = -1$.</b> Une droite de direction (1 ; $m$) tournée de $90^\\circ$ a pour direction ($-m$ ; 1), de pente $\\dfrac{1}{-m} = -\\frac{1}{m}$. Le produit est $m \\times \\left(-\\frac{1}{m}\\right) = -1$. (Vérification : le produit scalaire $(1)(-m) + (m)(1) = 0$.) ∎</p>
<p><b>Médiatrice de [AB].</b> C’est l’ensemble des points équidistants de A et B : $\\mathord{(x - x_1)}^2 + {(y - y_1)}^2 = {(x - x_2)}^2 + {(y - y_2)}^2$. En développant et en simplifiant, on obtient une droite, qui passe par le milieu et a pour pente $-\\frac{1}{m}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> A($-2$ ; 1) et B(4 ; 9). Trouver la pente de (AB), son milieu et sa longueur.</p>`,
    a: `<p>Pente $= \\dfrac{9 - 1}{4 - (-2)} = \\frac{8}{6} =$ <b>$\\frac{4}{3}$</b>. Milieu = (1 ; 5). Longueur $= \\sqrt{6^2 + 8^2} = \\sqrt{100} =$ <b>10</b>.</p>` },
  { q: `<p><b>2.</b> Trouver l’équation de la droite passant par (3 ; $-1$) et parallèle à $2x + 3y = 6$.</p>`,
    a: `<p>$2x + 3y = 6 \\Rightarrow y = -\\frac{2}{3}x + 2$, de pente $-\\frac{2}{3}$. Alors $y + 1 = -\\frac{2}{3}{(x - 3)}$, donc $3y + 3 = -2x + 6$, soit <b>$2x + 3y = 3$</b>. Vérification en (3 ; $-1$) : $6 - 3 = 3$ ✓.</p>` },
  { q: `<p><b>3.</b> A(1 ; 2), B(5 ; 8). Trouver l’équation de la médiatrice de [AB].</p>`,
    a: `<p>Milieu M(3 ; 5). Pente de (AB) $= \\frac{6}{4} = \\frac{3}{2}$, donc la pente perpendiculaire est $-\\frac{2}{3}$. $y - 5 = -\\frac{2}{3}{(x - 3)} \\Rightarrow 3y - 15 = -2x + 6 \\Rightarrow$ <b>$2x + 3y = 21$</b>.</p>` },
  { q: `<p><b>4.</b> A(0 ; 0), B(4 ; 2), C($-1$ ; 2). Montrer que l’angle BAC est droit et trouver l’aire du triangle ABC.</p>`,
    a: `<p>Pente de (AB) $= \\frac{2}{4} = \\frac{1}{2}$ ; pente de (AC) $= \\dfrac{2}{-1} = -2$. Produit $= -1$, donc (AB) $\\perp$ (AC) ✓. $AB = \\sqrt{20}$, $AC = \\sqrt{5}$. Aire $= \\frac{1}{2} \\times \\sqrt{20} \\times \\sqrt{5} = \\frac{1}{2} \\times \\sqrt{100} =$ <b>5</b>.</p>` },
  { q: `<p><b>5.</b> Trouver le point P de l’axe des $y$ équidistant de A(2 ; 3) et B(6 ; $-1$).</p>`,
    a: `<p>$P$ = (0 ; $t$). $PA^2 = 4 + {(t - 3)}^2$, $PB^2 = 36 + {(t + 1)}^2$. Égalité : $4 + t^2 - 6t + 9 = 36 + t^2 + 2t + 1$, donc $13 - 6t = 37 + 2t$, $t = -3$. <b>P(0 ; $-3$)</b>. Vérification : $PA^2 = 4 + 36 = 40$ et $PB^2 = 36 + 4 = 40$ ✓.</p>` }
  ]
} },
{ id: 'pearson-binomial-induction', track: 'pearson', lab: 'prb-binom',
en: {
  title: 'Binomial expansion of (1 + x)ⁿ and proof by induction', level: 'A level · Pure mathematics',
  observe: `<p>Choose $n$ and $x$. The bars are the terms $C(n, k)x^k$, the numbers below are the coefficients. Reduce “terms kept” and compare the partial sum with the exact value of $\\mathord{(1 + x)}^n$. Try small $x$ such as 0.05, then larger.</p>`,
  conjecture: `<ul><li>Look at the coefficient rows for $n = 1, 2, 3, 4, 5$. How is each row built from the previous one?</li><li>Why does keeping only a few terms work so well when $x$ is small?</li><li>Can you be sure the pattern holds for <i>every</i> $n$? What kind of proof would do that?</li></ul>`,
  formalise: `<div class="thm"><p><b>Binomial theorem.</b> For every positive integer $n$, $\\mathord{(1 + x)}^n = \\sum_{k = 0}^n C(n, k)x^k$, where $C(n, k) = \\dfrac{n!}{k!(n - k)!}$. Consequently $\\mathord{(a + b)}^n = \\Sigma C(n, k)a^{n - k}b^k$.</p></div>
<p><b>Proof by induction.</b> <em>Structure:</em> (1) show the statement for $n = 1$; (2) assume it for $n = m$, and prove it for $m + 1$; (3) conclude it holds for all positive integers $n$.</p>
<p><em>Pascal’s rule:</em> </p>$$\\begin{aligned}&C(m, k) + C{(m, k - 1)} \\\\ &= \\dfrac{m!}{k!(m - k)!} \\\\ &\\quad + \\dfrac{m!}{(k - 1)!(m - k + 1)!} \\\\ &= \\dfrac{m!((m - k + 1) + k)}{k!(m - k + 1)!} \\\\ &= \\dfrac{(m + 1)!}{k!(m + 1 - k)!} \\\\ &= C{(m + 1, k)}.\\end{aligned}$$
<p><em>Base:</em> $\\mathord{(1 + x)}^1 = 1 + x = C(1,0) + C(1,1)x$ ✓. <em>Step:</em> assume $\\mathord{(1 + x)}^m = \\Sigma C(m, k)x^k$. Then $\\mathord{(1 + x)}^{m + 1} = {(1 + x)}\\Sigma C(m, k)x^k$. The coefficient of $x^k$ is $C(m, k)$ (from the 1) plus $C{(m, k - 1)}$ (from the $x$), which equals $C{(m + 1, k)}$ by Pascal’s rule. So the statement holds for $m + 1$. By induction it holds for all $n \\ge 1$. ∎</p>
<p><b>Use.</b> For small $|x|$, $\\mathord{(1 + x)}^n \\approx 1 + nx + \\dfrac{n(n - 1)x^2}{2}$, because higher powers of $x$ are much smaller. Other induction proofs use the same three-part structure (see the exercises).</p>`,
  practice: [
  { q: `<p><b>1.</b> Expand $\\mathord{(1 + 2x)}^5$ up to and including the term in $x^3$.</p>`,
    a: `<p>Replace $x$ by $2x$ in $1 + 5x + 10x^2 + 10x^3 + \\cdots$: $1 + 5(2x) + 10(2x)^2 + 10(2x)^3 =$ <b>$1 + 10x + 40x^2 + 80x^3 + \\cdots$</b></p>` },
  { q: `<p><b>2.</b> Use the first four terms of the expansion of $\\mathord{(1 + 0.02)}^8$ to estimate $1.02^8$, and give the answer to 4 significant figures.</p>`,
    a: `$$\\begin{aligned}&1 + 8(0.02) \\\\ &\\quad + 28(0.02)^2 \\\\ &\\quad + 56(0.02)^3 \\\\ &= 1 + 0.16 + 0.0112 \\\\ &\\quad + 0.000448 \\\\ &= 1.171648 \\approx \\boldsymbol{1.172}.\\end{aligned}$$<p> (The exact value is 1.17166, so the estimate is very close.)</p>` },
  { q: `<p><b>3.</b> Find (a) the coefficient of $x^2$ in the expansion of $\\mathord{(3 - 2x)}^5$, (b) the coefficient of $x^3$ in $\\mathord{(2 + x)}^6$.</p>`,
    a: `<p>(a) $C(5,2) \\times 3^3 \\times(-2)^2 = 10 \\times 27 \\times 4 =$ <b>1080</b>. (b) $C(6,3) \\times 2^3 = 20 \\times 8 =$ <b>160</b>.</p>` },
  { q: `<p><b>4.</b> Prove by induction that $1^2 + 2^2 + \\cdots + n^2 = \\dfrac{n(n + 1)(2n + 1)}{6}$ for all positive integers $n$.</p>`,
    a: `<p><em>Base</em> $n = 1$: left side 1, right side $1 \\times 2 \\times \\frac{3}{6} = 1$ ✓. <em>Assume</em> true for $n = k$. Then </p>$$\\begin{aligned}&1^2 + \\cdots + {(k + 1)}^2 \\\\ &= \\dfrac{k(k + 1)(2k + 1)}{6} \\\\ &\\quad + {(k + 1)}^2 \\\\ &= \\dfrac{(k + 1)[k(2k + 1) + 6(k + 1)]}{6} \\\\ &= \\dfrac{(k + 1)(2k^2 + 7k + 6)}{6} \\\\ &= \\dfrac{(k + 1)(k + 2)(2k + 3)}{6},\\end{aligned}$$<p> which is the formula with $n = k + 1$. So true for $k + 1$ whenever true for $k$; with the base case, true for all $n \\ge 1$. ∎</p>` },
  { q: `<p><b>5.</b> Prove by induction that $7^n - 1$ is divisible by 6 for every positive integer $n$.</p>`,
    a: `<p><em>Base</em> $n = 1$: $7 - 1 = 6$ ✓. <em>Assume</em> $7^k - 1 = 6m$ for some integer $m$. Then </p>$$\\begin{aligned}&7^{k + 1} - 1 \\\\ &= 7{(7^k - 1)} + 6 \\\\ &= 7 \\times 6m + 6 = 6{(7m + 1)},\\end{aligned}$$<p> a multiple of 6. So true for $k + 1$; by induction true for all $n \\ge 1$. ∎</p>` }
  ]
},
fr: {
  title: 'Développement binomial de (1 + x)ⁿ et raisonnement par récurrence', level: 'A level · Mathématiques pures',
  observe: `<p>Choisissez $n$ et $x$. Les barres sont les termes $C(n, k)x^k$, les nombres en dessous sont les coefficients. Diminuez « termes conservés » et comparez la somme partielle à la valeur exacte de $\\mathord{(1 + x)}^n$. Essayez un petit $x$ comme 0,05, puis des valeurs plus grandes.</p>`,
  conjecture: `<ul><li>Observez les lignes de coefficients pour $n = 1, 2, 3, 4, 5$. Comment chaque ligne se construit-elle à partir de la précédente ?</li><li>Pourquoi garder peu de termes suffit-il quand $x$ est petit ?</li><li>Peut-on être sûr que la régularité vaut pour <i>tout</i> $n$ ? Quel type de preuve permet de l’affirmer ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Formule du binôme.</b> Pour tout entier $n \\ge 1$, $\\mathord{(1 + x)}^n = \\sum_{k = 0}^n C(n, k)x^k$, où $C(n, k) = \\dfrac{n!}{k!(n - k)!}$. On en déduit $\\mathord{(a + b)}^n = \\Sigma C(n, k)a^{n - k}b^k$.</p></div>
<p><b>Preuve par récurrence.</b> <em>Structure :</em> (1) vérifier l’énoncé pour $n = 1$ ; (2) le supposer pour $n = m$ et le démontrer pour $m + 1$ ; (3) conclure qu’il vaut pour tout entier $n \\ge 1$.</p>
<p><em>Règle de Pascal :</em> </p>$$\\begin{aligned}&C(m, k) + C{(m, k - 1)} \\\\ &= \\dfrac{m!}{k!(m - k)!} \\\\ &\\quad + \\dfrac{m!}{(k - 1)!(m - k + 1)!} \\\\ &= \\dfrac{m!((m - k + 1) + k)}{k!(m - k + 1)!} \\\\ &= \\dfrac{(m + 1)!}{k!(m + 1 - k)!} \\\\ &= C{(m + 1, k)}.\\end{aligned}$$
<p><em>Initialisation :</em> $\\mathord{(1 + x)}^1 = 1 + x = C(1, 0) + C(1, 1)x$ ✓. <em>Hérédité :</em> supposons $\\mathord{(1 + x)}^m = \\Sigma C(m, k)x^k$. Alors $\\mathord{(1 + x)}^{m + 1} = {(1 + x)}\\Sigma C(m, k)x^k$. Le coefficient de $x^k$ est $C(m, k)$ (venant du 1) plus $C{(m, k - 1)}$ (venant du $x$), soit $C{(m + 1, k)}$ d’après la règle de Pascal. L’énoncé est donc vrai pour $m + 1$. Par récurrence, il est vrai pour tout $n \\ge 1$. ∎</p>
<p><b>Usage.</b> Pour $|x|$ petit, $\\mathord{(1 + x)}^n \\approx 1 + nx + \\dfrac{n(n - 1)x^2}{2}$, car les puissances supérieures de $x$ sont bien plus petites. Les autres preuves par récurrence suivent la même structure en trois temps (voir les exercices).</p>`,
  practice: [
  { q: `<p><b>1.</b> Développer $\\mathord{(1 + 2x)}^5$ jusqu’au terme en $x^3$ inclus.</p>`,
    a: `<p>On remplace $x$ par $2x$ dans $1 + 5x + 10x^2 + 10x^3 + \\cdots$ : $1 + 5(2x) + 10(2x)^2 + 10(2x)^3 =$ <b>$1 + 10x + 40x^2 + 80x^3 + \\cdots$</b></p>` },
  { q: `<p><b>2.</b> Utiliser les quatre premiers termes du développement de $\\mathord{(1 + 0{,}02)}^8$ pour estimer $1{,}02^8$, à 4 chiffres significatifs.</p>`,
    a: `$$\\begin{aligned}&1 + 8(0{,}02) \\\\ &\\quad + 28(0{,}02)^2 \\\\ &\\quad + 56(0{,}02)^3 \\\\ &= 1 + 0{,}16 + 0{,}0112 \\\\ &\\quad + 0{,}000448 \\\\ &= 1{,}171648 \\approx \\boldsymbol{1{,}172}.\\end{aligned}$$<p> (La valeur exacte est 1,17166 : l’estimation est très proche.)</p>` },
  { q: `<p><b>3.</b> Trouver (a) le coefficient de $x^2$ dans le développement de $\\mathord{(3 - 2x)}^5$, (b) le coefficient de $x^3$ dans $\\mathord{(2 + x)}^6$.</p>`,
    a: `<p>(a) $C(5, 2) \\times 3^3 \\times(-2)^2 = 10 \\times 27 \\times 4 =$ <b>1080</b>. (b) $C(6, 3) \\times 2^3 = 20 \\times 8 =$ <b>160</b>.</p>` },
  { q: `<p><b>4.</b> Démontrer par récurrence que $1^2 + 2^2 + \\cdots + n^2 = \\dfrac{n(n + 1)(2n + 1)}{6}$ pour tout entier $n \\ge 1$.</p>`,
    a: `<p><em>Initialisation</em> $n = 1$ : membre de gauche 1, membre de droite $1 \\times 2 \\times \\frac{3}{6} = 1$ ✓. <em>Hérédité :</em> supposons vrai pour $n = k$. Alors </p>$$\\begin{aligned}&1^2 + \\cdots + {(k + 1)}^2 \\\\ &= \\dfrac{k(k + 1)(2k + 1)}{6} \\\\ &\\quad + {(k + 1)}^2 \\\\ &= \\dfrac{(k + 1)[k(2k + 1) + 6(k + 1)]}{6} \\\\ &= \\dfrac{(k + 1)(2k^2 + 7k + 6)}{6} \\\\ &= \\dfrac{(k + 1)(k + 2)(2k + 3)}{6},\\end{aligned}$$<p> c’est la formule pour $n = k + 1$. Donc vrai pour $k + 1$ dès que vrai pour $k$ ; avec l’initialisation, vrai pour tout $n \\ge 1$. ∎</p>` },
  { q: `<p><b>5.</b> Démontrer par récurrence que $7^n - 1$ est divisible par 6 pour tout entier $n \\ge 1$.</p>`,
    a: `<p><em>Initialisation</em> $n = 1 : 7 - 1 = 6$ ✓. <em>Hérédité :</em> supposons $7^k - 1 = 6m$ avec $m$ entier. Alors </p>$$\\begin{aligned}&7^{k + 1} - 1 \\\\ &= 7{(7^k - 1)} + 6 \\\\ &= 7 \\times 6m + 6 = 6{(7m + 1)},\\end{aligned}$$<p> multiple de 6. Donc vrai pour $k + 1$ ; par récurrence, vrai pour tout $n \\ge 1$. ∎</p>` }
  ]
} }
];
