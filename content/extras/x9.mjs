export default {
  'universite/matrices-transformations': {
    fr: {
      example: `<p><b>Méthode :</b> construire la matrice à partir des images de $e_{1}$ et $e_{2}$, puis l'appliquer.</p>
<p>Une transformation envoie $e_{1}$ sur $(3, 1)$ et $e_{2}$ sur $(-1, 2)$. Quelle est l'image de $v=(2, -1)$ ?</p>
<ol>
<li>Les colonnes de la matrice sont les images de $e_{1}$ et $e_{2}$ (proposition 1) :
$$M=\\begin{pmatrix}3 & -1 \\\\ 1 & 2\\end{pmatrix}.$$</li>
<li>On applique la formule $Mv=(ax+by, cx+dy)$ :
$$\\begin{aligned}Mv &=(3\\cdot 2+(-1)(-1),\\ 1\\cdot 2+2\\cdot(-1)) \\\\ &=(7, 0).\\end{aligned}$$</li>
<li>Vérification par linéarité, sans la matrice : $v=2e_{1}-e_{2}$, donc l'image est $2(3,1)-(-1,2)=(6+1,\\ 2-2)=(7,0)$. ✓</li>
</ol>
<p>Les deux calculs donnent le même résultat : la matrice est bien la bonne.</p>`,
      mistakes: `<ul>
<li>❌ Écrire l'image de $e_{1}=(3,1)$ en <i>ligne</i> : $\\begin{pmatrix}3 & 1\\end{pmatrix}$ en haut → les images sont les <b>colonnes</b>, pas les lignes → ✅ première colonne $\\begin{pmatrix}3\\\\1\\end{pmatrix}$.</li>
<li>❌ Penser que $AB=BA$ : avec $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ et $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$ → le produit n'est pas commutatif → ✅ $AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ mais $BA=\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$.</li>
<li>❌ Multiplier « case par case » : $\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ → ce n'est pas la composition → ✅ ligne par colonne : le résultat est $\\begin{pmatrix}7&2\\\\3&1\\end{pmatrix}$.</li>
</ul>`,
      recap: `<ul>
<li>Les colonnes de $A$ sont les images de $e_{1}$ et $e_{2}$ ; $A(x,y)=x\\cdot Ae_{1}+y\\cdot Ae_{2}$.</li>
<li>Une matrice $2\\times 2$ envoie droites sur droites et parallélogrammes sur parallélogrammes (linéarité).</li>
<li>$BA$ = faire d'abord $A$, puis $B$ ; produit ligne par colonne, <b>non commutatif</b>.</li>
<li>$R_{\\theta}R_{\\varphi}=R_{\\theta+\\varphi}$ ; $A^{2}=0$ n'impose pas $A=0$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> manamboatra ny matrice avy amin'ny sarin'ny $e_{1}$ sy $e_{2}$, avy eo ampiharo izany.</p>
<p>Fiovana iray mampandeha ny $e_{1}$ ho $(3, 1)$ ary ny $e_{2}$ ho $(-1, 2)$. Inona ny sarin'ny $v=(2, -1)$ ?</p>
<ol>
<li>Ny tsanganan'ny matrice dia ny sarin'ny $e_{1}$ sy $e_{2}$ (propozisiona 1) :
$$M=\\begin{pmatrix}3 & -1 \\\\ 1 & 2\\end{pmatrix}.$$</li>
<li>Ampiharo ny $Mv=(ax+by, cx+dy)$ :
$$\\begin{aligned}Mv &=(3\\cdot 2+(-1)(-1),\\ 1\\cdot 2+2\\cdot(-1)) \\\\ &=(7, 0).\\end{aligned}$$</li>
<li>Fanamarinana amin'ny linéarité : $v=2e_{1}-e_{2}$, ka ny sary dia $2(3,1)-(-1,2)=(6+1,\\ 2-2)=(7,0)$. ✓</li>
</ol>
<p>Mitovy ny valiny roa : marina ny matrice.</p>`,
      mistakes: `<ul>
<li>❌ Manoratra ny sarin'ny $e_{1}=(3,1)$ ho <i>andalana</i> → ny sary dia <b>tsanganana</b>, tsy andalana → ✅ tsanganana voalohany $\\begin{pmatrix}3\\\\1\\end{pmatrix}$.</li>
<li>❌ Mihevitra fa $AB=BA$ : raha $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ ary $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$ → tsy commutatif ny vokatra → ✅ $AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ nefa $BA=\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$.</li>
<li>❌ Mampitombo « efa-tokana » : $\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ → tsy izany ny composition → ✅ andalana amin'ny tsanganana : $\\begin{pmatrix}7&2\\\\3&1\\end{pmatrix}$.</li>
</ul>`,
      recap: `<ul>
<li>Ny tsanganan'ny $A$ dia ny sarin'ny $e_{1}$ sy $e_{2}$ ; $A(x,y)=x\\cdot Ae_{1}+y\\cdot Ae_{2}$.</li>
<li>Ny matrice $2\\times 2$ dia mamadika tsipika ho tsipika ary parallélogramme ho parallélogramme.</li>
<li>$BA$ = $A$ aloha, avy eo $B$ ; andalana amin'ny tsanganana ; <b>tsy commutatif</b>.</li>
<li>$R_{\\theta}R_{\\varphi}=R_{\\theta+\\varphi}$ ; $A^{2}=0$ tsy midika fa $A=0$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> build the matrix from the images of $e_{1}$ and $e_{2}$, then apply it.</p>
<p>A transformation sends $e_{1}$ to $(3, 1)$ and $e_{2}$ to $(-1, 2)$. What is the image of $v=(2, -1)$?</p>
<ol>
<li>The columns of the matrix are the images of $e_{1}$ and $e_{2}$ (proposition 1):
$$M=\\begin{pmatrix}3 & -1 \\\\ 1 & 2\\end{pmatrix}.$$</li>
<li>Apply $Mv=(ax+by, cx+dy)$:
$$\\begin{aligned}Mv &=(3\\cdot 2+(-1)(-1),\\ 1\\cdot 2+2\\cdot(-1)) \\\\ &=(7, 0).\\end{aligned}$$</li>
<li>Check by linearity, without the matrix: $v=2e_{1}-e_{2}$, so the image is $2(3,1)-(-1,2)=(6+1,\\ 2-2)=(7,0)$. ✓</li>
</ol>
<p>Both routes agree, so the matrix is right.</p>`,
      mistakes: `<ul>
<li>❌ Writing the image of $e_{1}=(3,1)$ as a <i>row</i> → the images are the <b>columns</b>, not the rows → ✅ first column $\\begin{pmatrix}3\\\\1\\end{pmatrix}$.</li>
<li>❌ Assuming $AB=BA$: take $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$, $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$ → the product is not commutative → ✅ $AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ but $BA=\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$.</li>
<li>❌ Multiplying entry by entry: $\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ → that is not composition → ✅ row times column gives $\\begin{pmatrix}7&2\\\\3&1\\end{pmatrix}$.</li>
</ul>`,
      recap: `<ul>
<li>The columns of $A$ are the images of $e_{1}$ and $e_{2}$; $A(x,y)=x\\cdot Ae_{1}+y\\cdot Ae_{2}$.</li>
<li>A $2\\times 2$ matrix sends lines to lines and parallelograms to parallelograms (linearity).</li>
<li>$BA$ means do $A$ first, then $B$; row-by-column product, <b>not commutative</b>.</li>
<li>$R_{\\theta}R_{\\varphi}=R_{\\theta+\\varphi}$; $A^{2}=0$ does not force $A=0$.</li>
</ul>`,
    },
  },

  'pearson/pearson-simultaneous': {
    fr: {
      example: `<p><b>Méthode : élimination</b> (on fait apparaître des coefficients opposés ou égaux).</p>
<p>Résoudre $3x+4y=11$ et $2x+3y=7$.</p>
<ol>
<li>On veut supprimer $y$ : les coefficients sont 4 et 3, leur plus petit multiple commun est 12. Multiplions la première équation par 3 et la seconde par 4 :
$$\\begin{aligned}9x+12y &=33 \\\\ 8x+12y &=28\\end{aligned}$$</li>
<li>Les termes en $y$ sont identiques : on soustrait, ce qui élimine $y$ : $x=5$.</li>
<li>On remplace dans la première équation : $15+4y=11$, donc $4y=-4$ et $y=-1$.</li>
<li>Vérification dans la seconde équation (non utilisée pour trouver $y$) : $2\\times 5+3\\times(-1)=10-3=7$ ✓.</li>
</ol>
<p><b>Solution : $x=5$, $y=-1$.</b></p>`,
      mistakes: `<ul>
<li>❌ Additionner $5x+2y=9$ et $3x-2y=7$ en soustrayant : $2x+4y=2$ → les termes en $y$ sont opposés, il faut <i>additionner</i> pour les éliminer → ✅ $8x=16$, $x=2$, puis $y=-\\tfrac12$.</li>
<li>❌ Multiplier $2x+3y=12$ par 2 et écrire $4x+6y=12$ → on a oublié le membre de droite → ✅ $4x+6y=24$.</li>
<li>❌ Substituer $y=x+2$ dans $3x-2y=4$ : $3x-2x+2=4$ → le signe « $-$ » s'applique à toute la parenthèse → ✅ $3x-2(x+2)=3x-2x-4=4$, donc $x=8$, $y=10$.</li>
</ul>`,
      recap: `<ul>
<li>Deux droites non parallèles se coupent en un seul point : une solution unique $(x, y)$.</li>
<li>Élimination : multiplier pour égaliser les coefficients d'une inconnue, puis additionner ou soustraire.</li>
<li>Substitution : isoler une inconnue, la remplacer (avec des parenthèses) dans l'autre équation.</li>
<li>Toujours calculer la deuxième inconnue, puis vérifier dans les <b>deux</b> équations.</li>
<li>Droite et courbe : substituer, résoudre le second degré, le discriminant donne le nombre de points communs.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: elimination</b> (make the coefficients of one unknown equal or opposite).</p>
<p>Solve $3x+4y=11$ and $2x+3y=7$.</p>
<ol>
<li>To remove $y$: the coefficients are 4 and 3, and their lowest common multiple is 12. Multiply the first equation by 3 and the second by 4:
$$\\begin{aligned}9x+12y &=33 \\\\ 8x+12y &=28\\end{aligned}$$</li>
<li>The $y$ terms are identical, so subtract. This eliminates $y$: $x=5$.</li>
<li>Substitute into the first equation: $15+4y=11$, so $4y=-4$ and $y=-1$.</li>
<li>Check in the second equation (not used to find $y$): $2\\times 5+3\\times(-1)=10-3=7$ ✓.</li>
</ol>
<p><b>Solution: $x=5$, $y=-1$.</b></p>`,
      mistakes: `<ul>
<li>❌ Subtracting $5x+2y=9$ and $3x-2y=7$ to get $2x+4y=2$ → the $y$ terms are opposite, so you must <i>add</i> to eliminate them → ✅ $8x=16$, $x=2$, then $y=-\\tfrac12$.</li>
<li>❌ Multiplying $2x+3y=12$ by 2 and writing $4x+6y=12$ → the right-hand side was forgotten → ✅ $4x+6y=24$.</li>
<li>❌ Substituting $y=x+2$ into $3x-2y=4$ as $3x-2x+2=4$ → the minus sign applies to the whole bracket → ✅ $3x-2(x+2)=3x-2x-4=4$, so $x=8$, $y=10$.</li>
</ul>`,
      recap: `<ul>
<li>Two non-parallel lines meet at exactly one point: a unique solution $(x, y)$.</li>
<li>Elimination: multiply to match the coefficients of one unknown, then add or subtract.</li>
<li>Substitution: make one unknown the subject, put it (in brackets) into the other equation.</li>
<li>Always find the second unknown, then check in <b>both</b> equations.</li>
<li>Line and curve: substitute, solve the quadratic; the discriminant gives the number of common points.</li>
</ul>`,
    },
  },

  'francais/loi-binomiale': {
    fr: {
      example: `<p><b>Méthode :</b> reconnaître $B(n\\,;\\,p)$, puis appliquer $P(X=k)=C(n,k)p^{k}(1-p)^{n-k}$.</p>
<p>Un joueur réussit un lancer franc avec la probabilité $0{,}6$. Il tente 5 lancers indépendants. Calculer $P(X=3)$ et $P(X\\ge 1)$, où $X$ est le nombre de réussites.</p>
<ol>
<li>Répétition de 5 épreuves identiques et indépendantes à deux issues : $X\\sim B(5\\,;\\,0{,}6)$.</li>
<li>Choisir les 3 lancers réussis parmi 5 : $C(5,3)=10$ façons, chacune de probabilité $0{,}6^{3}\\times 0{,}4^{2}$ :
$$\\begin{aligned}P(X=3) &=10\\times 0{,}216\\times 0{,}16 \\\\ &=0{,}3456.\\end{aligned}$$</li>
<li>« Au moins un » : on passe par le contraire, plus court que de sommer 5 termes :
$$\\begin{aligned}P(X\\ge 1) &=1-P(X=0) \\\\ &=1-0{,}4^{5}=1-0{,}01024 \\\\ &=0{,}98976.\\end{aligned}$$</li>
<li>Contrôle : $E(X)=5\\times 0{,}6=3$, et $P(X=3)$ est bien la valeur centrale, la plus probable.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Oublier le coefficient : pour $B(4\\,;\\,0{,}5)$, $P(X=2)=0{,}5^{4}=0{,}0625$ → on a compté une seule issue, alors qu'il y a plusieurs places possibles pour les succès → ✅ $C(4,2)\\times 0{,}5^{4}=6\\times 0{,}0625=0{,}375$.</li>
<li>❌ Écrire $P(X\\ge 1)=1-P(X=1)$ : pour $B(3\\,;\\,0{,}5)$, cela donne $1-0{,}375=0{,}625$ → le contraire de « au moins 1 » est « aucun » → ✅ $1-P(X=0)=1-0{,}125=0{,}875$.</li>
<li>❌ Mauvais exposant : $P(X=2)=C(5,2)\\,0{,}3^{2}\\,0{,}7^{2}$ pour $B(5\\,;\\,0{,}3)$ → les exposants doivent totaliser $n=5$ → ✅ $10\\times 0{,}3^{2}\\times 0{,}7^{3}=0{,}3087$.</li>
</ul>`,
      recap: `<ul>
<li>$X\\sim B(n\\,;\\,p)$ : nombre de succès dans $n$ épreuves identiques et indépendantes.</li>
<li>$P(X=k)=C(n,k)\\,p^{k}(1-p)^{n-k}$ : les exposants s'additionnent en $n$.</li>
<li>$E(X)=np$ ; $V(X)=np(1-p)$ ; $\\sigma=\\sqrt{np(1-p)}$.</li>
<li>« Au moins un » : $P(X\\ge 1)=1-(1-p)^{n}$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> recognise $B(n\\,;\\,p)$, then use $P(X=k)=C(n,k)p^{k}(1-p)^{n-k}$.</p>
<p>A player scores a free throw with probability $0.6$. They take 5 independent throws. Find $P(X=3)$ and $P(X\\ge 1)$, where $X$ is the number of successes.</p>
<ol>
<li>Five identical, independent trials with two outcomes: $X\\sim B(5\\,;\\,0.6)$.</li>
<li>Choose which 3 throws succeed among 5: $C(5,3)=10$ ways, each with probability $0.6^{3}\\times 0.4^{2}$:
$$\\begin{aligned}P(X=3) &=10\\times 0.216\\times 0.16 \\\\ &=0.3456.\\end{aligned}$$</li>
<li>"At least one": use the opposite event, which is quicker than adding 5 terms:
$$\\begin{aligned}P(X\\ge 1) &=1-P(X=0) \\\\ &=1-0.4^{5}=1-0.01024 \\\\ &=0.98976.\\end{aligned}$$</li>
<li>Check: $E(X)=5\\times 0.6=3$, and $P(X=3)$ is indeed the central, most likely value.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Forgetting the coefficient: for $B(4\\,;\\,0.5)$, $P(X=2)=0.5^{4}=0.0625$ → this counts one arrangement only, but the successes can be placed in several ways → ✅ $C(4,2)\\times 0.5^{4}=6\\times 0.0625=0.375$.</li>
<li>❌ Writing $P(X\\ge 1)=1-P(X=1)$: for $B(3\\,;\\,0.5)$ this gives $1-0.375=0.625$ → the opposite of "at least 1" is "none" → ✅ $1-P(X=0)=1-0.125=0.875$.</li>
<li>❌ Wrong exponent: $P(X=2)=C(5,2)\\,0.3^{2}\\,0.7^{2}$ for $B(5\\,;\\,0.3)$ → the exponents must add up to $n=5$ → ✅ $10\\times 0.3^{2}\\times 0.7^{3}=0.3087$.</li>
</ul>`,
      recap: `<ul>
<li>$X\\sim B(n\\,;\\,p)$: number of successes in $n$ identical, independent trials.</li>
<li>$P(X=k)=C(n,k)\\,p^{k}(1-p)^{n-k}$: the exponents add up to $n$.</li>
<li>$E(X)=np$; $V(X)=np(1-p)$; $\\sigma=\\sqrt{np(1-p)}$.</li>
<li>"At least one": $P(X\\ge 1)=1-(1-p)^{n}$.</li>
</ul>`,
    },
  },

  'sat/sat-geometry-basics': {
    fr: {
      example: `<p><b>Méthode :</b> triangles semblables, puis rapport $k$ pour les longueurs et $k^{2}$ pour les aires.</p>
<p>Deux triangles sont semblables. Deux côtés correspondants mesurent 4 et 10. Le petit triangle a une aire de 24. Quelle est l'aire du grand ?</p>
<ol>
<li>Rapport de similitude (grand sur petit) : $k=\\dfrac{10}{4}=2{,}5$, car c'est le rapport de deux côtés correspondants.</li>
<li>Les aires sont dans le rapport $k^{2}$ (longueur $\\times$ longueur) : $k^{2}=6{,}25$.</li>
<li>Aire du grand triangle :
$$\\begin{aligned}A &=24\\times 6{,}25 \\\\ &=150.\\end{aligned}$$</li>
<li>Vérification avec un exemple concret : si le petit triangle a pour base 8 et pour hauteur 6, son aire est $\\tfrac12\\cdot 8\\cdot 6=24$ ✓. Le grand a pour base 20 et hauteur 15, donc $\\tfrac12\\cdot 20\\cdot 15=150$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Multiplier l'aire par $k$ : $24\\times 2{,}5=60$ → l'aire dépend de deux longueurs, donc de $k^{2}$ → ✅ $24\\times 2{,}5^{2}=150$.</li>
<li>❌ Doubler l'arête d'un cube de 3 et penser que le volume double : $27\\to 54$ → le volume dépend de $k^{3}$ → ✅ arête 6, volume $216=27\\times 2^{3}$.</li>
<li>❌ Raisonner par différence : côtés 4 et 10, donc 6 de plus ; un côté de 6 devient $6+6=12$ → la similitude multiplie, elle n'ajoute pas → ✅ $6\\times 2{,}5=15$.</li>
</ul>`,
      recap: `<ul>
<li>Figures semblables de rapport $k$ : longueurs $\\times k$, aires $\\times k^{2}$, volumes $\\times k^{3}$.</li>
<li>Angles correspondants égaux ; deux angles égaux suffisent (critère AA).</li>
<li>Somme des angles d'un triangle : $180^\\circ$ ; triangle rectangle : $a^{2}+b^{2}=c^{2}$.</li>
<li>Proportion : écrire les côtés dans le même ordre de correspondance, puis résoudre.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> similar triangles, then ratio $k$ for lengths and $k^{2}$ for areas.</p>
<p>Two triangles are similar. Two corresponding sides measure 4 and 10. The small triangle has area 24. What is the area of the large one?</p>
<ol>
<li>Scale factor (large to small): $k=\\dfrac{10}{4}=2.5$, because it is the ratio of two corresponding sides.</li>
<li>Areas scale by $k^{2}$ (length $\\times$ length): $k^{2}=6.25$.</li>
<li>Area of the large triangle:
$$\\begin{aligned}A &=24\\times 6.25 \\\\ &=150.\\end{aligned}$$</li>
<li>Check with concrete numbers: if the small triangle has base 8 and height 6, its area is $\\tfrac12\\cdot 8\\cdot 6=24$ ✓. The large one has base 20 and height 15, so $\\tfrac12\\cdot 20\\cdot 15=150$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Multiplying the area by $k$: $24\\times 2.5=60$ → area depends on two lengths, so on $k^{2}$ → ✅ $24\\times 2.5^{2}=150$.</li>
<li>❌ Doubling the edge of a cube of side 3 and expecting the volume to double: $27\\to 54$ → volume depends on $k^{3}$ → ✅ edge 6, volume $216=27\\times 2^{3}$.</li>
<li>❌ Reasoning by difference: sides 4 and 10 differ by 6, so a side of 6 becomes $6+6=12$ → similarity multiplies, it does not add → ✅ $6\\times 2.5=15$.</li>
</ul>`,
      recap: `<ul>
<li>Similar figures with scale factor $k$: lengths $\\times k$, areas $\\times k^{2}$, volumes $\\times k^{3}$.</li>
<li>Corresponding angles are equal; two equal angles are enough (AA).</li>
<li>Angles of a triangle add to $180^\\circ$; right triangle: $a^{2}+b^{2}=c^{2}$.</li>
<li>Proportions: list the sides in the same order of correspondence, then solve.</li>
</ul>`,
    },
  },

  'ib/ib-probability-distributions': {
    fr: {
      example: `<p><b>Méthode :</b> probabilités totales, puis formule de Bayes (on inverse un conditionnement).</p>
<p>Une usine a deux machines. $A$ produit 30 % des pièces, dont 2 % sont défectueuses ; $B$ produit 70 %, dont 5 % sont défectueuses. Une pièce est défectueuse ($D$). Quelle est la probabilité qu'elle vienne de $A$ ?</p>
<ol>
<li>On calcule d'abord $P(D)$ en séparant selon la machine (probabilités totales) :
$$\\begin{aligned}P(D) &=0{,}3\\times 0{,}02+0{,}7\\times 0{,}05 \\\\ &=0{,}006+0{,}035=0{,}041.\\end{aligned}$$</li>
<li>On cherche $P(A\\mid D)$, alors que l'on connaît $P(D\\mid A)$ : on utilise Bayes :
$$\\begin{aligned}P(A\\mid D) &=\\frac{P(D\\mid A)P(A)}{P(D)} \\\\ &=\\frac{0{,}006}{0{,}041}\\approx 0{,}146.\\end{aligned}$$</li>
<li>Contrôle : $P(B\\mid D)=\\dfrac{0{,}035}{0{,}041}$, et la somme des deux probabilités vaut $\\dfrac{0{,}041}{0{,}041}=1$ ✓.</li>
</ol>
<p>Environ 14,6 % : $B$ produit beaucoup plus et est plus défectueuse.</p>`,
      mistakes: `<ul>
<li>❌ Calculer $\\operatorname{Var}(X)$ avec $E(X)^{2}$ au lieu de $E(X^{2})$ : pour $P=\\tfrac14,\\tfrac12,\\tfrac14$ sur $0,1,2$, on obtient $1-1=0$ → $E(X^{2})\\neq E(X)^{2}$ → ✅ $E(X^{2})=1{,}5$, donc $\\operatorname{Var}(X)=1{,}5-1=0{,}5$.</li>
<li>❌ Confondre $P(A\\mid B)$ et $P(B\\mid A)$ : avec $P(A\\cap B)=0{,}2$, $P(A)=0{,}4$, $P(B)=0{,}5$, écrire $P(A\\mid B)=\\dfrac{0{,}2}{0{,}4}$ → on divise par la probabilité de l'événement <i>conditionnant</i> → ✅ $P(A\\mid B)=\\dfrac{0{,}2}{0{,}5}=0{,}4$.</li>
<li>❌ Dire « $A$ et $B$ incompatibles, donc indépendants » avec $P(A)=0{,}3$, $P(B)=0{,}2$ → incompatibles signifie $P(A\\cap B)=0\\neq 0{,}06$ → ✅ ils ne sont pas indépendants.</li>
</ul>`,
      recap: `<ul>
<li>$E(X)=\\sum xp_x$ ; $E(aX+b)=aE(X)+b$ ; $\\operatorname{Var}(X)=E(X^{2})-\\mu^{2}$.</li>
<li>$P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}$ : on divise par l'événement connu.</li>
<li>Indépendance : $P(A\\cap B)=P(A)P(B)$ ; incompatible n'est pas indépendant.</li>
<li>Bayes : $P(B\\mid A)=\\dfrac{P(A\\mid B)P(B)}{P(A)}$, avec $P(A)$ par les probabilités totales.</li>
<li>Binomiale : $E(X)=np$, $\\operatorname{Var}(X)=np(1-p)$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> total probability, then Bayes' formula (reversing a conditional).</p>
<p>A factory has two machines. $A$ makes 30% of the parts, of which 2% are defective; $B$ makes 70%, of which 5% are defective. A part is defective ($D$). What is the probability it came from $A$?</p>
<ol>
<li>First find $P(D)$ by splitting by machine (total probability):
$$\\begin{aligned}P(D) &=0.3\\times 0.02+0.7\\times 0.05 \\\\ &=0.006+0.035=0.041.\\end{aligned}$$</li>
<li>We want $P(A\\mid D)$ but we know $P(D\\mid A)$, so we use Bayes:
$$\\begin{aligned}P(A\\mid D) &=\\frac{P(D\\mid A)P(A)}{P(D)} \\\\ &=\\frac{0.006}{0.041}\\approx 0.146.\\end{aligned}$$</li>
<li>Check: $P(B\\mid D)=\\dfrac{0.035}{0.041}$, and the two probabilities add to $\\dfrac{0.041}{0.041}=1$ ✓.</li>
</ol>
<p>About 14.6%: $B$ makes far more parts and has the higher defect rate.</p>`,
      mistakes: `<ul>
<li>❌ Computing $\\operatorname{Var}(X)$ with $E(X)^{2}$ instead of $E(X^{2})$: for $P=\\tfrac14,\\tfrac12,\\tfrac14$ on $0,1,2$ this gives $1-1=0$ → $E(X^{2})\\neq E(X)^{2}$ → ✅ $E(X^{2})=1.5$, so $\\operatorname{Var}(X)=1.5-1=0.5$.</li>
<li>❌ Mixing up $P(A\\mid B)$ and $P(B\\mid A)$: with $P(A\\cap B)=0.2$, $P(A)=0.4$, $P(B)=0.5$, writing $P(A\\mid B)=\\dfrac{0.2}{0.4}$ → divide by the probability of the <i>given</i> event → ✅ $P(A\\mid B)=\\dfrac{0.2}{0.5}=0.4$.</li>
<li>❌ Saying "$A$ and $B$ are mutually exclusive, so independent" with $P(A)=0.3$, $P(B)=0.2$ → exclusive means $P(A\\cap B)=0\\neq 0.06$ → ✅ they are not independent.</li>
</ul>`,
      recap: `<ul>
<li>$E(X)=\\sum xp_x$; $E(aX+b)=aE(X)+b$; $\\operatorname{Var}(X)=E(X^{2})-\\mu^{2}$.</li>
<li>$P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}$: divide by the given event.</li>
<li>Independence: $P(A\\cap B)=P(A)P(B)$; mutually exclusive is not independent.</li>
<li>Bayes: $P(B\\mid A)=\\dfrac{P(A\\mid B)P(B)}{P(A)}$, with $P(A)$ from total probability.</li>
<li>Binomial: $E(X)=np$, $\\operatorname{Var}(X)=np(1-p)$.</li>
</ul>`,
    },
  },

  'universite/logique-ensembles': {
    fr: {
      example: `<p><b>Méthode :</b> nier une phrase quantifiée en changeant chaque quantificateur, puis en niant la propriété.</p>
<p>Écrire la négation de $\\exists x\\in\\mathbb{R},\\ \\forall y\\in\\mathbb{R},\\ x\\le y$, puis dire laquelle des deux phrases est vraie.</p>
<ol>
<li>On lit de gauche à droite. $\\exists x$ devient $\\forall x$ (négation de « il existe »).</li>
<li>$\\forall y$ devient $\\exists y$ (négation de « pour tout »).</li>
<li>Enfin on nie la propriété $x\\le y$, ce qui donne $y<x$ :
$$\\forall x\\in\\mathbb{R},\\ \\exists y\\in\\mathbb{R},\\ y<x.$$</li>
<li>Laquelle est vraie ? L'originale dirait qu'il y a un plus petit réel : faux. La négation est vraie : pour tout $x$, on prend $y=x-1$, et $x-1<x$ ✓.</li>
</ol>
<p>Une phrase et sa négation ont toujours des valeurs de vérité opposées : ici, cela confirme le résultat.</p>`,
      mistakes: `<ul>
<li>❌ Nier « tous les nombres de $\\{1,2,3\\}$ sont pairs » par « tous sont impairs » → la négation d'un « pour tout » est un « il existe » → ✅ « il existe un nombre impair » (par exemple 1).</li>
<li>❌ Écrire $(A\\cup B)^{c}=A^{c}\\cup B^{c}$ : dans $E=\\{1,\\dots,6\\}$ avec $A=\\{1,2\\}$, $B=\\{2,3\\}$, on trouve $\\{1,3,4,5,6\\}$ → De Morgan échange $\\cup$ et $\\cap$ → ✅ $A^{c}\\cap B^{c}=\\{4,5,6\\}$, le complémentaire de $\\{1,2,3\\}$.</li>
<li>❌ Compter $|A\\cup B|=40+25=65$ pour 40 élèves en maths, 25 en physique, 10 dans les deux → les 10 sont comptés deux fois → ✅ $40+25-10=55$.</li>
</ul>`,
      recap: `<ul>
<li>$\\neg(\\forall x\\,P)\\iff\\exists x\\,\\neg P$ et $\\neg(\\exists x\\,P)\\iff\\forall x\\,\\neg P$ : on change chaque quantificateur et on nie $P$.</li>
<li>$P\\Rightarrow Q$ équivaut à sa contraposée $\\neg Q\\Rightarrow\\neg P$ ; elle n'est fausse que si $P$ est vraie et $Q$ fausse.</li>
<li>De Morgan : le complémentaire échange $\\cup$ et $\\cap$.</li>
<li>Crible : $|A\\cup B|=|A|+|B|-|A\\cap B|$.</li>
<li>L'ordre des quantificateurs compte : $\\forall x\\,\\exists y\\neq\\exists y\\,\\forall x$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba :</b> andavana ny fehezanteny misy quantificateur amin'ny fanovana ny quantificateur tsirairay, avy eo andavana ny petrak'izy ireo.</p>
<p>Soraty ny fandavana ny $\\exists x\\in\\mathbb{R},\\ \\forall y\\in\\mathbb{R},\\ x\\le y$, ary lazao hoe iza no marina.</p>
<ol>
<li>Vakiana avy amin'ny ankavia. $\\exists x$ dia lasa $\\forall x$.</li>
<li>$\\forall y$ dia lasa $\\exists y$.</li>
<li>Farany, andavana ny $x\\le y$, izay mahatonga ny $y<x$ :
$$\\forall x\\in\\mathbb{R},\\ \\exists y\\in\\mathbb{R},\\ y<x.$$</li>
<li>Iza no marina ? Ny voalohany milaza fa misy réel kely indrindra : diso. Marina ny fandavana : ho an'ny $x$ rehetra, raisina $y=x-1$, ary $x-1<x$ ✓.</li>
</ol>
<p>Ny fehezanteny iray sy ny fandavana azy dia tsy mitovy marina/diso mihitsy. Manamarina izany ny valiny.</p>`,
      mistakes: `<ul>
<li>❌ Mandà ny hoe « ny isa rehetra ao amin'ny $\\{1,2,3\\}$ dia pair » amin'ny hoe « impair daholo » → ny fandavana ny « rehetra » dia « misy » → ✅ « misy isa impair » (ohatra 1).</li>
<li>❌ Mansoratra $(A\\cup B)^{c}=A^{c}\\cup B^{c}$ : ao amin'ny $E=\\{1,\\dots,6\\}$, $A=\\{1,2\\}$, $B=\\{2,3\\}$, azo $\\{1,3,4,5,6\\}$ → mifanakalo ny $\\cup$ sy $\\cap$ amin'i De Morgan → ✅ $A^{c}\\cap B^{c}=\\{4,5,6\\}$.</li>
<li>❌ Mandrefy $|A\\cup B|=40+25=65$ raha 40 no mianatra maths, 25 physique, 10 ny roa → indroa no voaisa ny 10 → ✅ $40+25-10=55$.</li>
</ul>`,
      recap: `<ul>
<li>$\\neg(\\forall x\\,P)\\iff\\exists x\\,\\neg P$ ary $\\neg(\\exists x\\,P)\\iff\\forall x\\,\\neg P$ : ovaina ny quantificateur tsirairay, andavana ny $P$.</li>
<li>$P\\Rightarrow Q$ dia mitovy amin'ny contraposée $\\neg Q\\Rightarrow\\neg P$.</li>
<li>De Morgan : ny complémentaire dia manakalo ny $\\cup$ sy $\\cap$.</li>
<li>Formula du crible : $|A\\cup B|=|A|+|B|-|A\\cap B|$.</li>
<li>Misy fiantraikany ny filaharan'ny quantificateur : $\\forall x\\,\\exists y\\neq\\exists y\\,\\forall x$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> negate a quantified statement by switching each quantifier, then negating the property.</p>
<p>Write the negation of $\\exists x\\in\\mathbb{R},\\ \\forall y\\in\\mathbb{R},\\ x\\le y$, then say which of the two statements is true.</p>
<ol>
<li>Read left to right. $\\exists x$ becomes $\\forall x$.</li>
<li>$\\forall y$ becomes $\\exists y$.</li>
<li>Finally negate the property $x\\le y$, which gives $y<x$:
$$\\forall x\\in\\mathbb{R},\\ \\exists y\\in\\mathbb{R},\\ y<x.$$</li>
<li>Which is true? The original says there is a smallest real number: false. The negation is true: for every $x$ take $y=x-1$, and $x-1<x$ ✓.</li>
</ol>
<p>A statement and its negation always have opposite truth values, which confirms the result.</p>`,
      mistakes: `<ul>
<li>❌ Negating "every number in $\\{1,2,3\\}$ is even" as "every number is odd" → the negation of "for all" is "there exists" → ✅ "some number is odd" (for example 1).</li>
<li>❌ Writing $(A\\cup B)^{c}=A^{c}\\cup B^{c}$: in $E=\\{1,\\dots,6\\}$ with $A=\\{1,2\\}$, $B=\\{2,3\\}$ this gives $\\{1,3,4,5,6\\}$ → De Morgan swaps $\\cup$ and $\\cap$ → ✅ $A^{c}\\cap B^{c}=\\{4,5,6\\}$.</li>
<li>❌ Counting $|A\\cup B|=40+25=65$ for 40 students in maths, 25 in physics, 10 in both → the 10 are counted twice → ✅ $40+25-10=55$.</li>
</ul>`,
      recap: `<ul>
<li>$\\neg(\\forall x\\,P)\\iff\\exists x\\,\\neg P$ and $\\neg(\\exists x\\,P)\\iff\\forall x\\,\\neg P$: switch every quantifier and negate $P$.</li>
<li>$P\\Rightarrow Q$ is equivalent to its contrapositive $\\neg Q\\Rightarrow\\neg P$.</li>
<li>De Morgan: taking the complement swaps $\\cup$ and $\\cap$.</li>
<li>Inclusion–exclusion: $|A\\cup B|=|A|+|B|-|A\\cap B|$.</li>
<li>Quantifier order matters: $\\forall x\\,\\exists y\\neq\\exists y\\,\\forall x$.</li>
</ul>`,
    },
  },

  'sat/sat-inequalities': {
    fr: {
      example: `<p><b>Méthode :</b> une valeur absolue « plus petite que » se traduit par un encadrement résolu en une seule fois.</p>
<p>Résoudre $\\lvert 5-2x\\rvert\\le 9$.</p>
<ol>
<li>$\\lvert u\\rvert\\le 9$ signifie $-9\\le u\\le 9$, avec $u=5-2x$ :
$$-9\\le 5-2x\\le 9.$$</li>
<li>On soustrait 5 aux trois membres (le sens ne change pas) :
$$-14\\le -2x\\le 4.$$</li>
<li>On divise par $-2$ : le nombre est négatif, donc <b>les sens s'inversent</b> :
$$7\\ge x\\ge -2,\\ \\text{soit}\\ -2\\le x\\le 7.$$</li>
<li>Test : $x=0$ donne $\\lvert 5\\rvert=5\\le 9$ ✓ (dedans) ; $x=8$ donne $\\lvert -11\\rvert=11>9$ (dehors) ✓. Les bornes : $x=-2$ donne 9 ✓, $x=7$ donne $\\lvert -9\\rvert=9$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Passer de $-2x<6$ à $x<-3$ → diviser par un nombre négatif inverse le sens → ✅ $x>-3$.</li>
<li>❌ Écrire $\\lvert x-3\\rvert>2$ comme $-2<x-3<2$ → c'est la traduction de « $<$ », pas de « $>$ » → ✅ $x-3<-2$ ou $x-3>2$, soit $x<1$ ou $x>5$.</li>
<li>❌ Traduire « à moins de 3 de 20 » par $\\lvert x-3\\rvert\\le 20$ → on a échangé le centre et la distance → ✅ $\\lvert x-20\\rvert\\le 3$, soit $17\\le x\\le 23$.</li>
</ul>`,
      recap: `<ul>
<li>$\\lvert u\\rvert<k\\iff -k<u<k$ ; $\\lvert u\\rvert>k\\iff u<-k$ ou $u>k$ (pour $k>0$).</li>
<li>$\\lvert x-c\\rvert\\le r$ : distance à $c$ au plus $r$, donc $c-r\\le x\\le c+r$.</li>
<li>Multiplier ou diviser par un nombre <b>négatif</b> inverse le sens.</li>
<li>Vérifier avec une valeur dans l'ensemble solution et une en dehors.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> an absolute value "less than" becomes a double inequality that you solve in one go.</p>
<p>Solve $\\lvert 5-2x\\rvert\\le 9$.</p>
<ol>
<li>$\\lvert u\\rvert\\le 9$ means $-9\\le u\\le 9$, with $u=5-2x$:
$$-9\\le 5-2x\\le 9.$$</li>
<li>Subtract 5 from all three parts (the direction does not change):
$$-14\\le -2x\\le 4.$$</li>
<li>Divide by $-2$: the number is negative, so <b>the inequality signs flip</b>:
$$7\\ge x\\ge -2,\\ \\text{that is}\\ -2\\le x\\le 7.$$</li>
<li>Test: $x=0$ gives $\\lvert 5\\rvert=5\\le 9$ ✓ (inside); $x=8$ gives $\\lvert -11\\rvert=11>9$ (outside) ✓. The endpoints: $x=-2$ gives 9 ✓, $x=7$ gives $\\lvert -9\\rvert=9$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Going from $-2x<6$ to $x<-3$ → dividing by a negative number reverses the inequality → ✅ $x>-3$.</li>
<li>❌ Writing $\\lvert x-3\\rvert>2$ as $-2<x-3<2$ → that is the translation of "$<$", not "$>$" → ✅ $x-3<-2$ or $x-3>2$, so $x<1$ or $x>5$.</li>
<li>❌ Translating "within 3 of 20" as $\\lvert x-3\\rvert\\le 20$ → the centre and the distance were swapped → ✅ $\\lvert x-20\\rvert\\le 3$, so $17\\le x\\le 23$.</li>
</ul>`,
      recap: `<ul>
<li>$\\lvert u\\rvert<k\\iff -k<u<k$; $\\lvert u\\rvert>k\\iff u<-k$ or $u>k$ (for $k>0$).</li>
<li>$\\lvert x-c\\rvert\\le r$: distance from $c$ at most $r$, so $c-r\\le x\\le c+r$.</li>
<li>Multiplying or dividing by a <b>negative</b> number reverses the inequality.</li>
<li>Check with one value inside the solution set and one outside.</li>
</ul>`,
    },
  },

  'francais/nombres-complexes': {
    fr: {
      example: `<p><b>Méthode :</b> quotient de complexes avec le conjugué du dénominateur.</p>
<p>Écrire $\\dfrac{5+\\mathrm{i}}{2-\\mathrm{i}}$ sous forme algébrique.</p>
<ol>
<li>On multiplie numérateur et dénominateur par le conjugué $2+\\mathrm{i}$ : le dénominateur devient réel, car $z\\overline{z}=|z|^{2}$.</li>
<li>Dénominateur : $(2-\\mathrm{i})(2+\\mathrm{i})=4+1=5$.</li>
<li>Numérateur, avec $\\mathrm{i}^{2}=-1$ :
$$\\begin{aligned}(5+\\mathrm{i})(2+\\mathrm{i}) &=10+5\\mathrm{i}+2\\mathrm{i}+\\mathrm{i}^{2} \\\\ &=9+7\\mathrm{i}.\\end{aligned}$$</li>
<li>Donc $\\dfrac{5+\\mathrm{i}}{2-\\mathrm{i}}=\\dfrac{9+7\\mathrm{i}}{5}=\\dfrac{9}{5}+\\dfrac{7}{5}\\mathrm{i}$.</li>
<li>Vérification : $\\dfrac{9+7\\mathrm{i}}{5}(2-\\mathrm{i})=\\dfrac{18-9\\mathrm{i}+14\\mathrm{i}-7\\mathrm{i}^{2}}{5}=\\dfrac{25+5\\mathrm{i}}{5}=5+\\mathrm{i}$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Poser $\\mathrm{i}^{2}=1$ : $(1+\\mathrm{i})^{2}=1+2\\mathrm{i}+1=2+2\\mathrm{i}$ → on a $\\mathrm{i}^{2}=-1$ → ✅ $(1+\\mathrm{i})^{2}=1+2\\mathrm{i}-1=2\\mathrm{i}$.</li>
<li>❌ Calculer $\\lvert 3+4\\mathrm{i}\\rvert=3+4=7$ → le module est $\\sqrt{a^{2}+b^{2}}$, avec un carré et une racine → ✅ $\\sqrt{9+16}=5$.</li>
<li>❌ Prendre $\\arctan(-1)=-\\dfrac{\\pi}{4}$ comme argument de $-1+\\mathrm{i}$ → ce point est dans le deuxième quadrant, la tangente ne suffit pas → ✅ $\\cos\\theta=-\\tfrac{1}{\\sqrt2}$ et $\\sin\\theta=\\tfrac{1}{\\sqrt2}$, donc $\\theta=\\dfrac{3\\pi}{4}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\mathrm{i}^{2}=-1$ ; $z=a+b\\mathrm{i}$, $\\overline{z}=a-b\\mathrm{i}$, $z\\overline{z}=a^{2}+b^{2}=|z|^{2}$.</li>
<li>Quotient : multiplier en haut et en bas par le conjugué du dénominateur.</li>
<li>Module $|z|=\\sqrt{a^{2}+b^{2}}$ ; argument $\\theta$ tel que $a=|z|\\cos\\theta$, $b=|z|\\sin\\theta$ (regarder le quadrant).</li>
<li>Produit : modules multipliés, arguments additionnés ; Moivre : $z^{n}=r^{n}(\\cos n\\theta+\\mathrm{i}\\sin n\\theta)$.</li>
<li>Si $\\Delta<0$, les racines sont $\\dfrac{-b\\pm\\mathrm{i}\\sqrt{-\\Delta}}{2a}$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method:</b> dividing complex numbers using the conjugate of the denominator.</p>
<p>Write $\\dfrac{5+\\mathrm{i}}{2-\\mathrm{i}}$ in algebraic form.</p>
<ol>
<li>Multiply top and bottom by the conjugate $2+\\mathrm{i}$: the denominator becomes real, because $z\\overline{z}=|z|^{2}$.</li>
<li>Denominator: $(2-\\mathrm{i})(2+\\mathrm{i})=4+1=5$.</li>
<li>Numerator, using $\\mathrm{i}^{2}=-1$:
$$\\begin{aligned}(5+\\mathrm{i})(2+\\mathrm{i}) &=10+5\\mathrm{i}+2\\mathrm{i}+\\mathrm{i}^{2} \\\\ &=9+7\\mathrm{i}.\\end{aligned}$$</li>
<li>So $\\dfrac{5+\\mathrm{i}}{2-\\mathrm{i}}=\\dfrac{9+7\\mathrm{i}}{5}=\\dfrac{9}{5}+\\dfrac{7}{5}\\mathrm{i}$.</li>
<li>Check: $\\dfrac{9+7\\mathrm{i}}{5}(2-\\mathrm{i})=\\dfrac{18-9\\mathrm{i}+14\\mathrm{i}-7\\mathrm{i}^{2}}{5}=\\dfrac{25+5\\mathrm{i}}{5}=5+\\mathrm{i}$ ✓.</li>
</ol>`,
      mistakes: `<ul>
<li>❌ Using $\\mathrm{i}^{2}=1$: $(1+\\mathrm{i})^{2}=1+2\\mathrm{i}+1=2+2\\mathrm{i}$ → in fact $\\mathrm{i}^{2}=-1$ → ✅ $(1+\\mathrm{i})^{2}=1+2\\mathrm{i}-1=2\\mathrm{i}$.</li>
<li>❌ Computing $\\lvert 3+4\\mathrm{i}\\rvert=3+4=7$ → the modulus is $\\sqrt{a^{2}+b^{2}}$, with squares and a root → ✅ $\\sqrt{9+16}=5$.</li>
<li>❌ Taking $\\arctan(-1)=-\\dfrac{\\pi}{4}$ as the argument of $-1+\\mathrm{i}$ → this point is in the second quadrant, so the tangent alone is not enough → ✅ $\\cos\\theta=-\\tfrac{1}{\\sqrt2}$ and $\\sin\\theta=\\tfrac{1}{\\sqrt2}$, so $\\theta=\\dfrac{3\\pi}{4}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\mathrm{i}^{2}=-1$; $z=a+b\\mathrm{i}$, $\\overline{z}=a-b\\mathrm{i}$, $z\\overline{z}=a^{2}+b^{2}=|z|^{2}$.</li>
<li>Division: multiply top and bottom by the conjugate of the denominator.</li>
<li>Modulus $|z|=\\sqrt{a^{2}+b^{2}}$; argument $\\theta$ with $a=|z|\\cos\\theta$, $b=|z|\\sin\\theta$ (check the quadrant).</li>
<li>Products: moduli multiply, arguments add; de Moivre: $z^{n}=r^{n}(\\cos n\\theta+\\mathrm{i}\\sin n\\theta)$.</li>
<li>If $\\Delta<0$, the roots are $\\dfrac{-b\\pm\\mathrm{i}\\sqrt{-\\Delta}}{2a}$.</li>
</ul>`,
    },
  },
};
