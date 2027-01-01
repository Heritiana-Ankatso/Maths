export default {
  'francais/fonctions-lineaires-proportionnalite': {
    fr: {
      example: `<p><b>Méthode :</b> trouver le coefficient avec un point, puis s’en servir pour tester un point et chercher un antécédent.</p>
<p>Une droite passe par l’origine et par $(6\\,;\\,9)$. Le point $(10\\,;\\,15)$ est-il sur cette droite ? Quel est l’antécédent de 21 ?</p>
<ol><li>La droite passe par l’origine : c’est la courbe de $f(x)=ax$. On calcule $a=\\tfrac{9}{6}=1{,}5$ car $y=ax$ donne $a=\\tfrac{y}{x}$. Donc $f(x)=1{,}5x$.</li><li>Pour tester $(10\\,;\\,15)$, on calcule $f(10)=1{,}5\\times 10=15$ : c’est bien l’ordonnée du point, il est sur la droite.</li><li>Pour l’antécédent de 21, on résout $1{,}5x=21$, soit $x=\\tfrac{21}{1{,}5}=14$.</li></ol>
<p><b>Vérification :</b> $f(14)=1{,}5\\times 14=21$ ✓. Et $\\tfrac{15}{10}=\\tfrac{9}{6}=1{,}5$ : les quotients sont égaux.</p>`,
      mistakes: `<ul>
<li>❌ « Le tableau $(1\\,;\\,3),(2\\,;\\,5),(3\\,;\\,7)$ est de proportionnalité, car $y$ augmente toujours de 2 » → l’écart constant ne suffit pas : les quotients $3;\\ 2{,}5;\\ \\tfrac{7}{3}$ sont différents ✅ ici $y=2x+1$, ce n’est pas proportionnel.</li>
<li>❌ « Avec $f(x)=2x+1$, $f(4)=2f(2)$ » → cette propriété n’est vraie que si $b=0$ : $f(4)=9$ mais $2f(2)=10$ ✅ pour $f(x)=2x$ seulement.</li>
<li>❌ « Une remise de 20 % sur 50 € : $0{,}2\\times 50=10$ € » → c’est le montant de la remise, pas le nouveau prix ✅ prix remisé $=0{,}8\\times 50=40$ €.</li></ul>`,
      recap: `<ul>
<li>$f(x)=ax$ : courbe = droite passant par l’origine et $(1\\,;\\,a)$ ; $a=\\tfrac{y}{x}$ est la pente.</li>
<li>Proportionnalité $\\iff$ tous les quotients $\\tfrac{y}{x}$ sont égaux $\\iff$ points alignés avec l’origine.</li>
<li>Si $f(x)=ax$ : $f(kx)=kf(x)$ et $f(x+x')=f(x)+f(x')$ ; faux si $b\\ne 0$.</li>
<li>Baisse de $t$ % : multiplier par $1-\\tfrac{t}{100}$.</li></ul>`
    },
    en: {
      example: `<p><b>Method:</b> find the coefficient from one point, then use it to test a point and find an input.</p>
<p>A line passes through the origin and through $(6,\\,9)$. Is the point $(10,\\,15)$ on it? What input gives 21?</p>
<ol><li>The line goes through the origin, so it is the graph of $f(x)=ax$. Since $y=ax$, we get $a=\\tfrac{y}{x}=\\tfrac{9}{6}=1.5$. So $f(x)=1.5x$.</li><li>To test $(10,\\,15)$, compute $f(10)=1.5\\times 10=15$. This is the point's $y$-value, so it is on the line.</li><li>For the input giving 21, solve $1.5x=21$, so $x=\\tfrac{21}{1.5}=14$.</li></ol>
<p><b>Check:</b> $f(14)=1.5\\times 14=21$ ✓. Also $\\tfrac{15}{10}=\\tfrac{9}{6}=1.5$: the ratios are equal.</p>`,
      mistakes: `<ul>
<li>❌ "The table $(1,\\,3),(2,\\,5),(3,\\,7)$ is proportional because $y$ always goes up by 2" → a constant step is not enough: the ratios $3,\\ 2.5,\\ \\tfrac{7}{3}$ differ ✅ here $y=2x+1$, which is not proportional.</li>
<li>❌ "For $f(x)=2x+1$, $f(4)=2f(2)$" → this only works when $b=0$: $f(4)=9$ but $2f(2)=10$ ✅ it holds for $f(x)=2x$ only.</li>
<li>❌ "20% off &#36;50: $0.2\\times 50=10$" → that is the discount, not the new price ✅ new price $=0.8\\times 50=40$.</li></ul>`,
      recap: `<ul>
<li>$f(x)=ax$: the graph is a line through the origin and $(1,\\,a)$; $a=\\tfrac{y}{x}$ is the slope.</li>
<li>Proportional $\\iff$ all ratios $\\tfrac{y}{x}$ are equal $\\iff$ points are in line with the origin.</li>
<li>If $f(x)=ax$: $f(kx)=kf(x)$ and $f(x+x')=f(x)+f(x')$; false when $b\\ne 0$.</li>
<li>A decrease of $t$%: multiply by $1-\\tfrac{t}{100}$.</li></ul>`
    }
  },

  'ib/ib-cosine-rule': {
    fr: {
      example: `<p><b>Méthode :</b> trois côtés connus (SSS) → loi des cosinus pour un angle, puis aire avec $\\tfrac12ab\\sin C$.</p>
<p>Un triangle a pour côtés 4, 6 et 8. Trouver son plus grand angle et son aire.</p>
<ol><li>Le plus grand angle $\\theta$ est opposé au plus grand côté, 8. Avec trois côtés et aucun angle, on utilise la loi des cosinus : $8^{2}=4^{2}+6^{2}-2\\cdot 4\\cdot 6\\cos\\theta$.</li><li>On isole le cosinus :</li></ol>
$$\\begin{aligned}\\cos\\theta &=\\dfrac{16+36-64}{48} \\\\ &=-\\dfrac{12}{48} \\\\ &=-0{,}25\\,,\\end{aligned}$$
<p>donc $\\theta\\approx 104{,}5^\\circ$ (obtus, cohérent avec un cosinus négatif).</p>
<ol start="3"><li>Les côtés 4 et 6 encadrent $\\theta$ : aire $=\\tfrac12\\cdot 4\\cdot 6\\sin\\theta=12\\sin\\theta$. Comme $\\sin\\theta=\\sqrt{1-\\tfrac{1}{16}}=\\tfrac{\\sqrt{15}}{4}$, l’aire vaut $3\\sqrt{15}\\approx 11{,}6$.</li></ol>
<p><b>Vérification (Héron) :</b> $s=9$, aire $=\\sqrt{9\\cdot 5\\cdot 3\\cdot 1}=\\sqrt{135}=3\\sqrt{15}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $c^{2}=33{,}5$ donc $c=33{,}5$ → on a oublié la racine carrée ✅ $c=\\sqrt{33{,}5}\\approx 5{,}79$.</li>
<li>❌ $\\cos 40^\\circ=-0{,}667$ à la calculatrice → elle était en radians ✅ passer en degrés : $\\cos 40^\\circ=0{,}766$.</li>
<li>❌ $\\sin C=\\tfrac57$, donc seulement $C=45{,}6^\\circ$ → $\\sin\\theta=\\sin(180^\\circ-\\theta)$, on perd une solution ✅ aussi $C=134{,}4^\\circ$ ; on vérifie que la somme des angles reste inférieure à $180^\\circ$.</li></ul>`,
      recap: `<ul>
<li>$c^{2}=a^{2}+b^{2}-2ab\\cos C$ : SAS (trouver $c$) ou SSS (trouver un angle).</li>
<li>Aire $=\\tfrac12ab\\sin C$, l’angle étant compris entre les deux côtés.</li>
<li>$\\tfrac{a}{\\sin A}=\\tfrac{b}{\\sin B}=\\tfrac{c}{\\sin C}$ : AAS, ou SSA (attention, deux triangles possibles).</li>
<li>Calculatrice en degrés ; le plus grand angle est en face du plus grand côté.</li></ul>`
    },
    en: {
      example: `<p><b>Method:</b> three sides known (SSS) → cosine rule for an angle, then area with $\\tfrac12ab\\sin C$.</p>
<p>A triangle has sides 4, 6 and 8. Find its largest angle and its area.</p>
<ol><li>The largest angle $\\theta$ is opposite the longest side, 8. With three sides and no angle, use the cosine rule: $8^{2}=4^{2}+6^{2}-2\\cdot 4\\cdot 6\\cos\\theta$.</li><li>Make the cosine the subject:</li></ol>
$$\\begin{aligned}\\cos\\theta &=\\dfrac{16+36-64}{48} \\\\ &=-\\dfrac{12}{48} \\\\ &=-0.25\\,,\\end{aligned}$$
<p>so $\\theta\\approx 104.5^\\circ$ (obtuse, consistent with a negative cosine).</p>
<ol start="3"><li>Sides 4 and 6 enclose $\\theta$: area $=\\tfrac12\\cdot 4\\cdot 6\\sin\\theta=12\\sin\\theta$. Since $\\sin\\theta=\\sqrt{1-\\tfrac{1}{16}}=\\tfrac{\\sqrt{15}}{4}$, the area is $3\\sqrt{15}\\approx 11.6$.</li></ol>
<p><b>Check (Heron):</b> $s=9$, area $=\\sqrt{9\\cdot 5\\cdot 3\\cdot 1}=\\sqrt{135}=3\\sqrt{15}$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $c^{2}=33.5$ so $c=33.5$ → the square root was forgotten ✅ $c=\\sqrt{33.5}\\approx 5.79$.</li>
<li>❌ $\\cos 40^\\circ=-0.667$ on the calculator → it was in radian mode ✅ switch to degrees: $\\cos 40^\\circ=0.766$.</li>
<li>❌ $\\sin C=\\tfrac57$, so only $C=45.6^\\circ$ → $\\sin\\theta=\\sin(180^\\circ-\\theta)$, so a solution is lost ✅ also $C=134.4^\\circ$; check that the angles still sum to less than $180^\\circ$.</li></ul>`,
      recap: `<ul>
<li>$c^{2}=a^{2}+b^{2}-2ab\\cos C$: SAS (find $c$) or SSS (find an angle).</li>
<li>Area $=\\tfrac12ab\\sin C$, with the angle between the two sides.</li>
<li>$\\tfrac{a}{\\sin A}=\\tfrac{b}{\\sin B}=\\tfrac{c}{\\sin C}$: AAS, or SSA (beware: two triangles possible).</li>
<li>Calculator in degrees; the largest angle faces the longest side.</li></ul>`
    }
  },

  'pearson/pearson-binomial-induction': {
    fr: {
      example: `<p><b>Méthode :</b> remplacer $x$ par une expression dans $1+nx+C(n,2)x^2+\\cdots$, puis s’en servir pour approcher une valeur.</p>
<p>Développer $\\mathord{(1+3x)}^6$ jusqu’au terme en $x^2$, puis estimer $1{,}003^6$.</p>
<ol><li>Les coefficients de $\\mathord{(1+x)}^6$ sont $1,\\ 6,\\ C(6,2)=15$ (ligne du triangle de Pascal). On remplace $x$ par $3x$.</li><li>$$\\begin{aligned}\\mathord{(1+3x)}^6 &\\approx 1+6(3x)+15(3x)^2 \\\\ &=1+18x+135x^2.\\end{aligned}$$</li><li>$1{,}003=1+3x$ avec $x=0{,}001$ : on garde peu de termes car $x$ est très petit.</li></ol>
$$\\begin{aligned}1{,}003^6 &\\approx 1+0{,}018+0{,}000135 \\\\ &=1{,}018135.\\end{aligned}$$
<p><b>Vérification :</b> la calculatrice donne $1{,}003^6=1{,}0181355\\ldots$ ✓ (l’écart est de l’ordre de $x^3$).</p>`,
      mistakes: `<ul>
<li>❌ Coefficient de $x^3$ dans $\\mathord{(1+2x)}^5$ : $C(5,3)=10$ → on oublie de mettre $2$ à la puissance 3 ✅ $10\\times 2^3=80$.</li>
<li>❌ Coefficient de $x^3$ dans $\\mathord{(1-2x)}^5$ : $10\\times 8=+80$ → le signe de $(-2)^3$ est perdu ✅ $10\\times(-2)^3=-80$.</li>
<li>❌ « La formule marche pour $n=1,2,3$, donc pour tout $n$ » → quelques cas ne prouvent rien ✅ il faut l’initialisation <em>et</em> l’hérédité : vrai pour $m$ $\\Rightarrow$ vrai pour $m+1$.</li></ul>`,
      recap: `<ul>
<li>$\\mathord{(1+x)}^n=\\sum_{k=0}^{n}C(n,k)x^k$, avec $C(n,k)=\\tfrac{n!}{k!(n-k)!}$.</li>
<li>Pascal : $C(m,k)+C(m,k-1)=C(m+1,k)$.</li>
<li>Pour $x$ petit : $\\mathord{(1+x)}^n\\approx 1+nx+\\tfrac{n(n-1)}{2}x^2$.</li>
<li>Récurrence : initialisation, hérédité (on suppose $P(m)$, on montre $P(m+1)$), conclusion.</li></ul>`
    },
    en: {
      example: `<p><b>Method:</b> substitute an expression for $x$ in $1+nx+C(n,2)x^2+\\cdots$, then use it to approximate a value.</p>
<p>Expand $\\mathord{(1+3x)}^6$ up to the $x^2$ term, then estimate $1.003^6$.</p>
<ol><li>The coefficients of $\\mathord{(1+x)}^6$ are $1,\\ 6,\\ C(6,2)=15$ (a row of Pascal's triangle). Replace $x$ by $3x$.</li><li>$$\\begin{aligned}\\mathord{(1+3x)}^6 &\\approx 1+6(3x)+15(3x)^2 \\\\ &=1+18x+135x^2.\\end{aligned}$$</li><li>$1.003=1+3x$ with $x=0.001$: few terms are enough because $x$ is tiny.</li></ol>
$$\\begin{aligned}1.003^6 &\\approx 1+0.018+0.000135 \\\\ &=1.018135.\\end{aligned}$$
<p><b>Check:</b> a calculator gives $1.003^6=1.0181355\\ldots$ ✓ (the gap is of order $x^3$).</p>`,
      mistakes: `<ul>
<li>❌ Coefficient of $x^3$ in $\\mathord{(1+2x)}^5$: $C(5,3)=10$ → the $2$ was not raised to the power 3 ✅ $10\\times 2^3=80$.</li>
<li>❌ Coefficient of $x^3$ in $\\mathord{(1-2x)}^5$: $10\\times 8=+80$ → the sign of $(-2)^3$ is lost ✅ $10\\times(-2)^3=-80$.</li>
<li>❌ "It works for $n=1,2,3$, so it works for all $n$" → a few cases prove nothing ✅ you need the base case <em>and</em> the inductive step: true for $m$ $\\Rightarrow$ true for $m+1$.</li></ul>`,
      recap: `<ul>
<li>$\\mathord{(1+x)}^n=\\sum_{k=0}^{n}C(n,k)x^k$, with $C(n,k)=\\tfrac{n!}{k!(n-k)!}$.</li>
<li>Pascal: $C(m,k)+C(m,k-1)=C(m+1,k)$.</li>
<li>For small $x$: $\\mathord{(1+x)}^n\\approx 1+nx+\\tfrac{n(n-1)}{2}x^2$.</li>
<li>Induction: base case, inductive step (assume $P(m)$, show $P(m+1)$), conclusion.</li></ul>`
    }
  },

  'francais/equations-droites': {
    fr: {
      example: `<p><b>Méthode :</b> pente avec deux points, ordonnée à l’origine avec un point, puis équation générale.</p>
<p>Déterminer l’équation de la droite $(AB)$ avec $A(-1\\,;\\,4)$ et $B(3\\,;\\,-2)$.</p>
<ol><li>Les abscisses sont différentes : la droite n’est pas verticale, elle a une équation $y=mx+p$.</li><li>Pente, en gardant le même ordre au numérateur et au dénominateur : $m=\\tfrac{-2-4}{3-(-1)}=\\tfrac{-6}{4}=-1{,}5$.</li><li>$A$ est sur la droite : $4=-1{,}5\\times(-1)+p$, donc $p=4-1{,}5=2{,}5$.</li></ol>
<p>Équation réduite : $y=-1{,}5x+2{,}5$. En multipliant par 2 : $3x+2y-5=0$, de vecteur directeur $(-2\\,;\\,3)$.</p>
<p><b>Vérification :</b> pour $B$ : $-1{,}5\\times 3+2{,}5=-2$ ✓ ; et $3\\times(-1)+2\\times 4-5=0$ pour $A$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Pour $A(1\\,;\\,3)$, $B(3\\,;\\,7)$ : $m=\\tfrac{3-1}{7-3}=\\tfrac12$ → on a inversé le quotient ✅ $m=\\tfrac{\\Delta y}{\\Delta x}=\\tfrac{7-3}{3-1}=2$.</li>
<li>❌ $m=\\tfrac{7-3}{1-3}=-2$ → les points sont pris dans un ordre différent en haut et en bas ✅ même ordre : $\\tfrac{7-3}{3-1}=2$.</li>
<li>❌ $3x-2y+4=0\\Rightarrow y=3x+2$ → on n’a pas divisé tout par $-2$ ✅ $2y=3x+4$, donc $y=1{,}5x+2$.</li></ul>`,
      recap: `<ul>
<li>Toute droite a une équation $ax+by+c=0$ ; vecteur directeur $(-b\\,;\\,a)$.</li>
<li>Si $b\\ne 0$ : $y=mx+p$ avec $m=-\\tfrac{a}{b}=\\tfrac{y_B-y_A}{x_B-x_A}$.</li>
<li>Même abscisse pour $A$ et $B$ : droite verticale $x=x_A$.</li>
<li>Parallèles $\\iff$ même coefficient directeur ; on vérifie toujours avec un second point.</li></ul>`
    },
    en: {
      example: `<p><b>Method:</b> slope from two points, intercept from one point, then the general equation.</p>
<p>Find the equation of line $(AB)$ with $A(-1,\\,4)$ and $B(3,\\,-2)$.</p>
<ol><li>The $x$-coordinates differ, so the line is not vertical and has an equation $y=mx+p$.</li><li>Slope, keeping the same order on top and bottom: $m=\\tfrac{-2-4}{3-(-1)}=\\tfrac{-6}{4}=-1.5$.</li><li>$A$ is on the line: $4=-1.5\\times(-1)+p$, so $p=4-1.5=2.5$.</li></ol>
<p>Slope-intercept form: $y=-1.5x+2.5$. Multiplying by 2: $3x+2y-5=0$, with direction vector $(-2,\\,3)$.</p>
<p><b>Check:</b> for $B$: $-1.5\\times 3+2.5=-2$ ✓; and $3\\times(-1)+2\\times 4-5=0$ for $A$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ For $A(1,\\,3)$, $B(3,\\,7)$: $m=\\tfrac{3-1}{7-3}=\\tfrac12$ → the quotient is upside down ✅ $m=\\tfrac{\\Delta y}{\\Delta x}=\\tfrac{7-3}{3-1}=2$.</li>
<li>❌ $m=\\tfrac{7-3}{1-3}=-2$ → the points are taken in different orders on top and bottom ✅ same order: $\\tfrac{7-3}{3-1}=2$.</li>
<li>❌ $3x-2y+4=0\\Rightarrow y=3x+2$ → not everything was divided by $-2$ ✅ $2y=3x+4$, so $y=1.5x+2$.</li></ul>`,
      recap: `<ul>
<li>Every line has an equation $ax+by+c=0$; direction vector $(-b,\\,a)$.</li>
<li>If $b\\ne 0$: $y=mx+p$ with $m=-\\tfrac{a}{b}=\\tfrac{y_B-y_A}{x_B-x_A}$.</li>
<li>Same $x$ for $A$ and $B$: vertical line $x=x_A$.</li>
<li>Parallel $\\iff$ same slope; always check with a second point.</li></ul>`
    }
  },

  'francais/denombrement-pascal': {
    fr: {
      example: `<p><b>Méthode :</b> l’ordre n’a pas d’importance (comité) → combinaisons ; « exactement » → on multiplie les choix indépendants.</p>
<p>Un club compte 5 femmes et 4 hommes. Combien de comités de 4 personnes comptent exactement 2 femmes ?</p>
<ol><li>Un comité est une partie, sans ordre : on utilise $C(n,k)$.</li><li>On choisit d’abord les 2 femmes parmi 5 : $C(5,2)=\\tfrac{5\\cdot 4}{2}=10$.</li><li>Puis les 2 hommes parmi 4 : $C(4,2)=6$.</li><li>Les deux choix sont indépendants : principe multiplicatif, $10\\times 6=60$ comités.</li></ol>
<p><b>Vérification :</b> par nombre de femmes (0 à 4), on trouve $1+20+60+40+5=126$, et $C(9,4)=\\tfrac{9\\cdot 8\\cdot 7\\cdot 6}{24}=126$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Choisir 3 délégués parmi 12 : $12\\times 11\\times 10=1\\,320$ → on a compté des listes ordonnées ✅ l’ordre ne compte pas : $\\tfrac{1\\,320}{3!}=220$.</li>
<li>❌ $C(5,2)=\\tfrac{5!}{2!}=60$ → on a oublié $(n-k)!$ au dénominateur ✅ $\\tfrac{5!}{2!\\,3!}=10$.</li>
<li>❌ « Au moins une femme » (4 personnes sur 9) : $C(5,1)\\times C(8,3)=280>126$ → les comités avec plusieurs femmes sont comptés plusieurs fois ✅ passer par le contraire : $126-C(4,4)=125$.</li></ul>`,
      recap: `<ul>
<li>Arrangement (ordre) : $A(n,k)=\\tfrac{n!}{(n-k)!}$ ; combinaison (sans ordre) : $C(n,k)=\\tfrac{n!}{k!(n-k)!}$.</li>
<li>$C(n,k)=C(n,n-k)$ et $C(n,k)=C(n-1,k-1)+C(n-1,k)$.</li>
<li>Somme de la ligne $n$ du triangle de Pascal : $2^n$.</li>
<li>Choix successifs indépendants : on multiplie ; « au moins un » : compter le contraire.</li></ul>`
    },
    en: {
      example: `<p><b>Method:</b> order does not matter (committee) → combinations; "exactly" → multiply independent choices.</p>
<p>A club has 5 women and 4 men. How many committees of 4 people have exactly 2 women?</p>
<ol><li>A committee is an unordered subset, so we use $C(n,k)$.</li><li>First choose the 2 women from 5: $C(5,2)=\\tfrac{5\\cdot 4}{2}=10$.</li><li>Then the 2 men from 4: $C(4,2)=6$.</li><li>The two choices are independent: multiplication principle, $10\\times 6=60$ committees.</li></ol>
<p><b>Check:</b> by number of women (0 to 4) we get $1+20+60+40+5=126$, and $C(9,4)=\\tfrac{9\\cdot 8\\cdot 7\\cdot 6}{24}=126$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Choosing 3 delegates from 12: $12\\times 11\\times 10=1{,}320$ → ordered lists were counted ✅ order does not matter: $\\tfrac{1{,}320}{3!}=220$.</li>
<li>❌ $C(5,2)=\\tfrac{5!}{2!}=60$ → $(n-k)!$ was left out of the denominator ✅ $\\tfrac{5!}{2!\\,3!}=10$.</li>
<li>❌ "At least one woman" (4 people out of 9): $C(5,1)\\times C(8,3)=280>126$ → committees with several women are counted several times ✅ use the opposite: $126-C(4,4)=125$.</li></ul>`,
      recap: `<ul>
<li>Arrangement (order matters): $A(n,k)=\\tfrac{n!}{(n-k)!}$; combination (no order): $C(n,k)=\\tfrac{n!}{k!(n-k)!}$.</li>
<li>$C(n,k)=C(n,n-k)$ and $C(n,k)=C(n-1,k-1)+C(n-1,k)$.</li>
<li>Row $n$ of Pascal's triangle sums to $2^n$.</li>
<li>Independent successive choices: multiply; "at least one": count the opposite.</li></ul>`
    }
  },

  'francais/limites-fonctions-asymptotes': {
    fr: {
      example: `<p><b>Méthode :</b> écrire $f(x)=a+\\tfrac{k}{x-c}$ pour lire les asymptotes et la position de la courbe.</p>
<p>Étudier $f(x)=\\tfrac{4x-2}{x+1}$ : asymptotes et position.</p>
<ol><li>Le dénominateur s’annule en $-1$ : $f$ est définie sur $\\mathbb{R}\\setminus\\{-1\\}$.</li><li>On écrit $4x-2=4(x+1)-6$, donc $f(x)=4-\\tfrac{6}{x+1}$.</li><li>Quand $x\\to\\pm\\infty$, $\\tfrac{6}{x+1}\\to 0$ : $f(x)\\to 4$, asymptote horizontale $y=4$.</li><li>Quand $x\\to-1^{+}$, $x+1\\to 0^{+}$ donc $-\\tfrac{6}{x+1}\\to-\\infty$ ; quand $x\\to-1^{-}$, la limite est $+\\infty$ : asymptote verticale $x=-1$.</li><li>Position : $f(x)-4=-\\tfrac{6}{x+1}$ est positif pour $x<-1$ (courbe au-dessus de $y=4$) et négatif pour $x>-1$ (en dessous).</li></ol>
<p><b>Vérification :</b> $f(0)=-2$ et $4-\\tfrac61=-2$ ✓ ; $f(2)=2$, en dessous de 4 ✓.</p>`,
      mistakes: `<ul>
<li>❌ En $+\\infty$, $x^2-x\\to+\\infty-\\infty=0$ → c’est une forme indéterminée, pas 0 ✅ on factorise : $x^2\\left(1-\\tfrac1x\\right)\\to+\\infty$.</li>
<li>❌ $\\tfrac{3x+1}{x^2+2}\\to\\tfrac31=3$ → on n’a pas comparé les degrés ✅ termes de plus haut degré : $\\tfrac{3x}{x^2}=\\tfrac3x\\to 0$.</li>
<li>❌ « $\\tfrac{x^2-1}{x-1}$ a une asymptote verticale en 1, car le dénominateur s’annule » → le numérateur s’annule aussi ✅ $\\tfrac{x^2-1}{x-1}=x+1\\to 2$ : pas d’asymptote.</li></ul>`,
      recap: `<ul>
<li>$\\tfrac1x\\to 0$ en $\\pm\\infty$ ; $\\tfrac1x\\to\\pm\\infty$ en $0^{\\pm}$.</li>
<li>En $\\pm\\infty$ : polynôme ou fraction rationnelle = terme(s) de plus haut degré.</li>
<li>$f(x)=a+\\tfrac{k}{x-c}$ : asymptotes $y=a$ et $x=c$.</li>
<li>Position : signe de $f(x)-(\\text{asymptote})$.</li></ul>`
    },
    en: {
      example: `<p><b>Method:</b> write $f(x)=a+\\tfrac{k}{x-c}$ to read the asymptotes and the position of the curve.</p>
<p>Study $f(x)=\\tfrac{4x-2}{x+1}$: asymptotes and position.</p>
<ol><li>The denominator vanishes at $-1$: $f$ is defined for $x\\ne-1$.</li><li>Write $4x-2=4(x+1)-6$, so $f(x)=4-\\tfrac{6}{x+1}$.</li><li>As $x\\to\\pm\\infty$, $\\tfrac{6}{x+1}\\to 0$: $f(x)\\to 4$, horizontal asymptote $y=4$.</li><li>As $x\\to-1^{+}$, $x+1\\to 0^{+}$ so $-\\tfrac{6}{x+1}\\to-\\infty$; as $x\\to-1^{-}$ the limit is $+\\infty$: vertical asymptote $x=-1$.</li><li>Position: $f(x)-4=-\\tfrac{6}{x+1}$ is positive for $x<-1$ (curve above $y=4$) and negative for $x>-1$ (below).</li></ol>
<p><b>Check:</b> $f(0)=-2$ and $4-\\tfrac61=-2$ ✓; $f(2)=2$, below 4 ✓.</p>`,
      mistakes: `<ul>
<li>❌ As $x\\to+\\infty$, $x^2-x\\to+\\infty-\\infty=0$ → this is an indeterminate form, not 0 ✅ factorise: $x^2\\left(1-\\tfrac1x\\right)\\to+\\infty$.</li>
<li>❌ $\\tfrac{3x+1}{x^2+2}\\to\\tfrac31=3$ → the degrees were not compared ✅ highest-degree terms: $\\tfrac{3x}{x^2}=\\tfrac3x\\to 0$.</li>
<li>❌ "$\\tfrac{x^2-1}{x-1}$ has a vertical asymptote at 1 because the denominator is 0" → the numerator is 0 too ✅ $\\tfrac{x^2-1}{x-1}=x+1\\to 2$: no asymptote.</li></ul>`,
      recap: `<ul>
<li>$\\tfrac1x\\to 0$ as $x\\to\\pm\\infty$; $\\tfrac1x\\to\\pm\\infty$ as $x\\to 0^{\\pm}$.</li>
<li>At $\\pm\\infty$: a polynomial or rational function behaves like its highest-degree term(s).</li>
<li>$f(x)=a+\\tfrac{k}{x-c}$: asymptotes $y=a$ and $x=c$.</li>
<li>Position: sign of $f(x)-(\\text{asymptote})$.</li></ul>`
    }
  },

  'sat/sat-linear-context': {
    fr: {
      example: `<p><b>Méthode :</b> taux de variation entre deux points = $m$, puis $b$ avec un point, puis calcul.</p>
<p>Un plombier facture des frais de déplacement fixes plus un tarif horaire constant. 2 h coûtent 130 &#36; et 5 h coûtent 265 &#36;. Combien coûtent 8 h ?</p>
<ol><li>Le coût est linéaire en $x$ (heures) : $y=mx+b$, $m$ est le tarif par heure.</li><li>$m=\\tfrac{265-130}{5-2}=\\tfrac{135}{3}=45$ &#36; par heure.</li><li>$b$ = frais fixes (valeur en $x=0$) : $130=45\\times 2+b$, donc $b=40$ &#36;.</li><li>Modèle : $y=45x+40$. Pour $x=8$ : $45\\times 8+40=400$ &#36;.</li></ol>
<p><b>Vérification :</b> pour 5 h, $45\\times 5+40=265$ ✓. Réponse : <b>400 &#36;</b>.</p>`,
      mistakes: `<ul>
<li>❌ Dans $y=45x+40$, « 40 est le prix par heure » → c’est la valeur en $x=0$ ✅ 40 = frais fixes, 45 = prix par heure (coefficient de $x$).</li>
<li>❌ $\\tfrac{130-265}{5-2}=-45$ → ordre différent en haut et en bas ✅ même ordre : $\\tfrac{265-130}{5-2}=45$ (un tarif négatif ici n’aurait pas de sens).</li>
<li>❌ 15 km en 40 min, donc en 1,5 h : $\\tfrac{15}{40}\\times 1{,}5=0{,}56$ km → unités mélangées ✅ $1{,}5$ h $=90$ min : $\\tfrac{15}{40}\\times 90=33{,}75$ km.</li></ul>`,
      recap: `<ul>
<li>$y=mx+b$ : $m$ = variation de $y$ pour 1 unité de $x$ (avec son unité), $b$ = valeur pour $x=0$.</li>
<li>Deux points : $m=\\tfrac{y_2-y_1}{x_2-x_1}$, puis $b$ avec un point.</li>
<li>Toujours vérifier avec l’autre point.</li>
<li>Convertir les unités avant de calculer.</li></ul>`
    },
    en: {
      example: `<p><b>Method:</b> rate of change between two points = $m$, then $b$ from one point, then compute.</p>
<p>A plumber charges a fixed call-out fee plus a constant hourly rate. 2 hours cost &#36;130 and 5 hours cost &#36;265. How much do 8 hours cost?</p>
<ol><li>Cost is linear in $x$ (hours): $y=mx+b$, where $m$ is the rate per hour.</li><li>$m=\\tfrac{265-130}{5-2}=\\tfrac{135}{3}=45$ dollars per hour.</li><li>$b$ is the fixed fee (the value at $x=0$): $130=45\\times 2+b$, so $b=40$.</li><li>Model: $y=45x+40$. For $x=8$: $45\\times 8+40=400$.</li></ol>
<p><b>Check:</b> for 5 hours, $45\\times 5+40=265$ ✓. Answer: <b>&#36;400</b>.</p>`,
      mistakes: `<ul>
<li>❌ In $y=45x+40$, "40 is the price per hour" → it is the value at $x=0$ ✅ 40 = fixed fee, 45 = price per hour (the coefficient of $x$).</li>
<li>❌ $\\tfrac{130-265}{5-2}=-45$ → different order on top and bottom ✅ same order: $\\tfrac{265-130}{5-2}=45$ (a negative rate makes no sense here).</li>
<li>❌ 15 km in 40 min, so in 1.5 h: $\\tfrac{15}{40}\\times 1.5=0.56$ km → units mixed ✅ $1.5$ h $=90$ min: $\\tfrac{15}{40}\\times 90=33.75$ km.</li></ul>`,
      recap: `<ul>
<li>$y=mx+b$: $m$ = change in $y$ per 1 unit of $x$ (with its unit), $b$ = value at $x=0$.</li>
<li>Two points: $m=\\tfrac{y_2-y_1}{x_2-x_1}$, then $b$ from one point.</li>
<li>Always check with the other point.</li>
<li>Convert units before computing.</li></ul>`
    }
  },

  'francais/systemes-deux-equations': {
    fr: {
      example: `<p><b>Méthode :</b> combinaison — on rend les coefficients d’une inconnue opposés, puis on additionne pour l’éliminer.</p>
<p>Résoudre $3x+4y=10$ et $5x-2y=8$.</p>
<ol><li>Dans la seconde équation, $-2y$ devient $-4y$ si on multiplie par 2 : $-4y$ est l’opposé de $+4y$.</li><li>On multiplie <em>les deux côtés</em> : $10x-4y=16$.</li><li>On additionne avec la première : $13x=26$, donc $x=2$ ($y$ a disparu).</li><li>On remplace dans la première : $6+4y=10$, donc $y=1$.</li></ol>
<p><b>Vérification dans les deux équations :</b> $3\\times 2+4\\times 1=10$ ✓ et $5\\times 2-2\\times 1=8$ ✓. Solution : $(2\\,;\\,1)$. (Ici $D=3\\times(-2)-5\\times 4=-26\\ne 0$ : solution unique.)</p>`,
      mistakes: `<ul>
<li>❌ Multiplier $5x-2y=8$ par 2 : $10x-4y=8$ → le second membre n’a pas été multiplié ✅ $10x-4y=16$.</li>
<li>❌ $(5x-2y=4)-(3x-2y=2)$ donne $2x-4y=2$ → le signe de $-2y$ n’a pas été changé ✅ $-2y-(-2y)=0$, donc $2x=2$.</li>
<li>❌ $x+2y=3$ et $2x+4y=6$ : on trouve $0=0$, donc « $x=y=0$ » → $0=0$ signifie que les équations sont proportionnelles ✅ infinité de solutions (et $(0\\,;\\,0)$ n’en est pas une).</li></ul>`,
      recap: `<ul>
<li>Un système $2\\times 2$ : deux droites sécantes (1 solution), parallèles (aucune) ou confondues (infinité).</li>
<li>$D=a_1b_2-a_2b_1\\ne 0$ $\\iff$ solution unique.</li>
<li>Combinaison : multiplier <em>toute</em> l’équation, puis additionner ou soustraire.</li>
<li>Substitution : isoler une inconnue, la remplacer dans l’autre équation.</li>
<li>Toujours vérifier dans les deux équations.</li></ul>`
    },
    en: {
      example: `<p><b>Method:</b> elimination — make the coefficients of one unknown opposite, then add to remove it.</p>
<p>Solve $3x+4y=10$ and $5x-2y=8$.</p>
<ol><li>In the second equation, $-2y$ becomes $-4y$ if we multiply by 2, and $-4y$ is the opposite of $+4y$.</li><li>Multiply <em>both sides</em>: $10x-4y=16$.</li><li>Add to the first equation: $13x=26$, so $x=2$ ($y$ has disappeared).</li><li>Substitute into the first: $6+4y=10$, so $y=1$.</li></ol>
<p><b>Check in both equations:</b> $3\\times 2+4\\times 1=10$ ✓ and $5\\times 2-2\\times 1=8$ ✓. Solution: $(2,\\,1)$. (Here $D=3\\times(-2)-5\\times 4=-26\\ne 0$: unique solution.)</p>`,
      mistakes: `<ul>
<li>❌ Multiplying $5x-2y=8$ by 2: $10x-4y=8$ → the right-hand side was not multiplied ✅ $10x-4y=16$.</li>
<li>❌ $(5x-2y=4)-(3x-2y=2)$ gives $2x-4y=2$ → the sign of $-2y$ was not changed ✅ $-2y-(-2y)=0$, so $2x=2$.</li>
<li>❌ $x+2y=3$ and $2x+4y=6$: we get $0=0$, so "$x=y=0$" → $0=0$ means the equations are proportional ✅ infinitely many solutions (and $(0,\\,0)$ is not one of them).</li></ul>`,
      recap: `<ul>
<li>A $2\\times 2$ system: two lines that cross (1 solution), are parallel (none) or coincide (infinitely many).</li>
<li>$D=a_1b_2-a_2b_1\\ne 0$ $\\iff$ a unique solution.</li>
<li>Elimination: multiply the <em>whole</em> equation, then add or subtract.</li>
<li>Substitution: isolate one unknown, replace it in the other equation.</li>
<li>Always check in both equations.</li></ul>`
    }
  }
};
