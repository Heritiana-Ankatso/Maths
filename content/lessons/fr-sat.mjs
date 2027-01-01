/* French blocks for the SAT lessons, keyed by lesson id. Merged by content/lessons.mjs */
export default {
'sat-quadratics': {
  title: 'Équations du second degré : solutions, sommet et discriminant', level: 'Advanced Math (mathématiques avancées)',
  observe: `<p>Faites varier $a$, $b$ et $c$. Comptez combien de fois la courbe coupe l’axe horizontal et observez le discriminant. Prenez $a=1$, $b=-6$ et faites passer $c$ de $-6$ à 6.</p>`,
  conjecture: `<ul><li>Quand la courbe ne touche-t-elle jamais l’axe des $x$ ?</li><li>Quand le touche-t-elle en un seul point ?</li><li>Si $a>0$, le sommet est-il le point le plus haut ou le plus bas ?</li></ul>`,
  formalise: `<div class="thm"><p>Pour $ax^{2}+bx+c=0$ avec $a\\ne 0$ : si $b^{2}-4ac>0$ il y a 2 solutions réelles, si $=0$ il y en a 1, si $<0$ il n’y en a aucune. Le sommet est en $x=-\\dfrac{b}{2a}$ ; c’est le minimum si $a>0$ et le maximum si $a<0$. Si les racines sont $p$ et $q$, le sommet est en $x=\\dfrac{p+q}{2}$.</p></div>
<p><b>Pourquoi ça marche.</b> On complète le carré :</p>$$ax^{2}+bx+c=a(x+\\frac{b}{2a})^{2}+(c-\\frac{b^{2}}{4a})\\,.$$<p>La partie au carré n’est jamais négative et ne s’annule qu’en $x=-\\dfrac{b}{2a}$, qui est donc le sommet. L’équation vaut 0 lorsque $(x+\\frac{b}{2a})^{2}=\\dfrac{b^{2}-4ac}{4a^{2}}$ : un carré ne peut être égal à un nombre négatif pour aucun $x$ réel, il vaut zéro pour un seul $x$, et un nombre positif pour deux.</p>
<p><b>Stratégie pour le test.</b> La forme factorisée $a(x-p)(x-q)$ montre les zéros ; la forme canonique (vertex form) $a(x-h)^{2}+k$ montre la valeur extrême $k$. Choisissez la forme qui montre ce que la question demande, et remplacez par une valeur pour vérifier.</p>`,
  practice: [
  { q: `<p><b>1.</b> L’équation $x^{2}-8x+c=0$, où $c$ est une constante, a exactement une solution. Quelle est la valeur de $c$ ?</p>`,
    a: `<p>Exactement une solution signifie que le discriminant est nul : $(-8)^{2}-4(1)c=64-4c=0$, donc <b>$c=16$</b>. Vérification : $x^{2}-8x+16=(x-4)^{2}$.</p>` },
  { q: `<p><b>2.</b> Quelle expression est équivalente à $x^{2}-6x+5$ et montre la valeur minimale de la fonction ?<br>A) $(x-3)^{2}+5$ &nbsp; B) $(x-3)^{2}-4$ &nbsp; C) $(x+3)^{2}-4$ &nbsp; D) $(x-6)^{2}+5$</p>`,
    a: `<p>On complète le carré :</p>$$\\begin{aligned}
x^{2}-6x+5 &=(x-3)^{2}-9+5 \\\\
&=(x-3)^{2}-4
\\end{aligned}\\,.$$<p><b>Réponse B.</b> Le minimum vaut $-4$, atteint en $x=3$. (Vérification : développer B donne $x^{2}-6x+9-4$ ✓ ; A donnerait $x^{2}-6x+14$.)</p>` },
  { q: `<p><b>3.</b> La fonction $f(x)=-2(x-1)(x+3)$ admet un maximum. Quelle est sa valeur ?</p>`,
    a: `<p>Les zéros sont 1 et $-3$, donc le sommet est en $x=\\dfrac{1+(-3)}{2}=-1$. $f(-1)=-2(-2)(2)=\\boldsymbol{8}$.</p>` },
  { q: `<p><b>4.</b> Le système $y=x^{2}-4x+7$ et $y=2x+k$ n’a aucune solution réelle. Quelle pourrait être la valeur de $k$ ?<br>A) $-5$ &nbsp; B) $-2$ &nbsp; C) 0 &nbsp; D) 3</p>`,
    a: `<p>On égale les expressions : $x^{2}-6x+7-k=0$. Aucune solution réelle signifie un discriminant négatif : $36-4(7-k)=8+4k<0$, donc $k<-2$. Seule <b>A) $-5$</b> convient. ($k=-2$ donne un discriminant nul, donc une solution : B est fausse.)</p>` }
  ]
},
'sat-linear-systems': {
  title: 'Systèmes d’équations linéaires', level: 'Algebra (algèbre)',
  observe: `<p>Deux droites, deux équations. Le point vert est la solution du système. Modifiez les pentes (gradients) et les ordonnées à l’origine. Trouvez des réglages sans solution, et des réglages avec une infinité de solutions.</p>`,
  conjecture: `<ul><li>Que doit-on avoir pour les pentes afin que les droites se coupent exactement une fois ?</li><li>Que doit-on avoir pour les pentes et les ordonnées à l’origine quand les droites ne se rencontrent jamais ? Quand elles sont confondues ?</li><li>Lors du test, comment reconnaître « aucune solution » ou « une infinité de solutions » simplement en comparant les équations ?</li></ul>`,
  formalise: `<div class="thm"><p>Pour le système $y=m_{1}x+c_{1}$ et $y=m_{2}x+c_{2}$ : si $m_{1}\\ne m_{2}$ il y a exactement une solution, $x=\\dfrac{c_{2}-c_{1}}{m_{1}-m_{2}}$. Si $m_{1}=m_{2}$ et $c_{1}\\ne c_{2}$ il n’y a aucune solution. Si $m_{1}=m_{2}$ et $c_{1}=c_{2}$ il y en a une infinité.</p></div>
<p><b>Preuve.</b> Une solution exige $m_{1}x+c_{1}=m_{2}x+c_{2}$, c’est-à-dire $(m_{1}-m_{2})x=c_{2}-c_{1}$. Si $m_{1}\\ne m_{2}$ on divise et on obtient un seul $x$ (puis $y$ s’en déduit). Si $m_{1}=m_{2}$ le membre de gauche vaut 0 pour tout $x$ : l’équation devient $0=c_{2}-c_{1}$, ce qui est faux quand $c_{1}\\ne c_{2}$ (aucun $x$ ne convient) et vrai pour tout $x$ quand $c_{1}=c_{2}$. ∎</p>
<p><b>Règle rapide pour les formes $ax+by=e$.</b> Si une équation est un multiple de l’autre (les trois nombres multipliés par le même facteur), il y a une infinité de solutions. Si les membres de gauche sont multiples mais pas ceux de droite, il n’y a aucune solution.</p>
<p><b>Stratégies.</b> L’élimination (additionner ou soustraire pour supprimer une variable) et la substitution conviennent toutes deux ; utilisez l’intersection de courbes de la calculatrice pour vérifier.</p>`,
  practice: [
  { q: `<p><b>1.</b> Pour le système $x+y=10$ et $2x-y=5$, quelle est la valeur de $x$ ?</p>`,
    a: `<p>On additionne les équations : $3x=15$, donc <b>$x=5$</b> (et $y=5$).</p>` },
  { q: `<p><b>2.</b> Le système $3x+ky=7$ et $6x+8y=14$ a une infinité de solutions. Que vaut $k$ ?</p>`,
    a: `<p>La deuxième équation doit être le double de la première :</p>$$\\begin{aligned}
2(3x+ky)=6x+2ky=6x+8y \\\\
&\\Rightarrow 2k=8 \\\\
&\\Rightarrow\\boldsymbol{k=4}
\\,.
\\end{aligned}$$<p>Membres de droite : $2\\times 7=14$ ✓.</p>` },
  { q: `<p><b>3.</b> Le système $y=-2x+5$ et $4x+2y=c$ a une infinité de solutions. Que vaut $c$ ?</p>`,
    a: `<p>On réécrit la seconde : $2y=-4x+c$, donc $y=-2x+\\dfrac{c}{2}$. Les pentes sont déjà égales ; les droites sont confondues lorsque $\\dfrac{c}{2}=5$, donc <b>$c=10$</b>. (Pour toute autre valeur de $c$ les droites sont parallèles : aucune solution.)</p>` },
  { q: `<p><b>4.</b> Une salle de sport demande des frais d’inscription uniques plus un abonnement mensuel fixe. Après 3 mois le total payé est de 190 &#36;, et après 7 mois de 330 &#36;. Quels sont les frais d’inscription, en dollars ?</p>`,
    a: `<p>$\\text{Total}=f+m\\cdot\\text{mois}$. On soustrait : $4m=330-190=140$, donc $m=35$. Alors</p>$$\\begin{aligned}
f &=190-3(35) \\\\
&=190-105 \\\\
&=\\boldsymbol{85}
\\,.
\\end{aligned}$$<p>Vérification : $85+7(35)=330$ ✓.</p>` },
  { q: `<p><b>5.</b> Un magasin a vendu 60 cahiers. Les cahiers ordinaires coûtent 3 &#36; pièce et les cahiers premium 5 &#36; pièce, et les ventes totales sont de 230 &#36;. Combien de cahiers premium ont été vendus ?</p>`,
    a: `<p>Soit $r$ ordinaires et $p$ premium : $r+p=60$, $3r+5p=230$. En substituant $r=60-p$ :</p>$$\\begin{aligned}
180-3p+5p=230 &\\Rightarrow 2p=50 \\\\
&\\Rightarrow\\boldsymbol{p=25}
\\,.
\\end{aligned}$$<p>Vérification :</p>$$\\begin{aligned}
35(3)+25(5) &=105+125 \\\\
&=230
\\end{aligned}$$<p>✓.</p>` }
  ]
},
'sat-exponential': {
  title: 'Croissance et décroissance exponentielles', level: 'Advanced Math (mathématiques avancées)',
  observe: `<p>La courbe est $y=a\\cdot b^{x}$. Prenez $a=1$ et $b=1{,}5$, puis lisez dans l’affichage le pourcentage de variation à chaque pas. Essayez $b=0{,}5$ et $b=2$. Utilisez $a$ pour changer la valeur de départ.</p>`,
  conjecture: `<ul><li>Quel est le lien entre le facteur de croissance $b$ et une augmentation en pourcentage ? Une diminution en pourcentage ?</li><li>Que représente $a$ dans une situation concrète ?</li><li>Si $b=2$, que se passe-t-il après 3 pas ? Après 10 ?</li></ul>`,
  formalise: `<div class="thm"><p>Une quantité qui part de $a$ et varie d’un pourcentage fixe $r$ (en décimal) par période vérifie $f(t)=a(1+r)^{t}$ (croissance si $r>0$, décroissance si $r<0$), où $t$ compte les périodes. Si une quantité est multipliée par $b$ toutes les $p$ périodes, $f(t)=ab^{\\frac{t}{p}}$.</p></div>
<p><b>Pourquoi.</b> Une période multiplie la quantité par $1+r$ :</p>$$\\begin{aligned}
\\text{nouveau} &=\\text{ancien}+r\\times\\text{ancien} \\\\
&=(1+r)\\times\\text{ancien}
\\,.
\\end{aligned}$$<p>Après $t$ périodes, on a multiplié $t$ fois :</p>$$a(1+r)(1+r)\\cdots(1+r)=a(1+r)^{t}\\,.$$<p>Pour « toutes les $p$ périodes », le nombre de blocs accomplis est $\\dfrac{t}{p}$.</p>
<p><b>Lire la forme.</b> Dans $a\\cdot b^{\\frac{t}{p}}$, $a$ est la quantité initiale, $b$ le facteur par bloc et $p$ la longueur du bloc (pour une demi-vie, $b=\\tfrac12$ et $p=$ la demi-vie). Réécriture : $a\\cdot b^{t}=a\\cdot(b^{2})^{\\frac{t}{2}}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Une ville compte 50 000 habitants et sa population croît de 4 % par an. Quelle fonction donne la population après $t$ années, et quelle est la population après 3 ans, à la personne près ?<br>A) 50 $000(0{,}04)^{t}$ &nbsp; B) 50 $000+1{,}04^{t}$ &nbsp; C) 50 $000(1{,}04)^{t}$ &nbsp; D) 50 $000(1{,}4)^{t}$</p>`,
    a: `<p>Une augmentation de 4 % multiplie par 1,04 chaque année, donc la fonction est <b>C) 50 $000(1{,}04)^{t}$</b>. Après 3 ans : 50 $000\\times 1{,}04^{3}=50$ $000\\times 1{,}124864=56$ $243{,}2\\approx$ <b>56 243</b>.</p>` },
  { q: `<p><b>2.</b> Une voiture achetée 24 000 &#36; perd 15 % de sa valeur chaque année. Quelle est sa valeur après 2 ans, en dollars ?</p>`,
    a: `<p>Chaque année multiplie par 0,85 : 24 $000\\times 0{,}85^{2}=24$ $000\\times 0{,}7225=$ <b>17 340</b>. (Remarque : deux pertes de 15 % ne font pas une perte de 30 %.)</p>` },
  { q: `<p><b>3.</b> Une culture de bactéries est décrite par $P(t)=800\\cdot 2^{\\frac{t}{3}}$, où $t$ est en heures. (a) Combien de temps faut-il pour que $P$ double ? (b) Par quel facteur $P$ augmente-t-elle toutes les 9 heures ?</p>`,
    a: `<p>(a) L’exposant $\\dfrac{t}{3}$ augmente de 1 toutes les 3 heures, et chaque $+1$ multiplie par 2 : elle double toutes les <b>3 heures</b>.</p><p>(b) 9 heures font 3 blocs de 3 heures : $2^{3}=\\boldsymbol{8}$. (Vérification : $\\dfrac{P(9)}{P(0)}=2^{3}=8$.)</p>` },
  { q: `<p><b>4.</b> Quelle fonction est équivalente à $f(t)=100(1{,}2)^{t}$, où $t$ est en années, et montre le facteur de croissance pour chaque période de 2 ans ?<br>A) $100(2{,}4)^{\\frac{t}{2}}$ &nbsp; B) $100(1{,}44)^{\\frac{t}{2}}$ &nbsp; C) $100(1{,}44)^{2t}$ &nbsp; D) $100(1{,}1)^{\\frac{t}{2}}$</p>`,
    a: `$$\\begin{aligned}
(1{,}2)^{t} &=((1{,}2)^{2})^{\\frac{t}{2}} \\\\
&=(1{,}44)^{\\frac{t}{2}}
\\end{aligned}\\,.$$<p><b>Réponse B.</b> Cela signifie que la quantité augmente de 44 % tous les 2 ans.</p>` },
  { q: `<p><b>5.</b> Une culture débute avec 500 cellules et double toutes les 20 minutes. Combien y a-t-il de cellules après 2 heures ?</p>`,
    a: `<p>2 heures $=120$ minutes $=6$ blocs de 20 minutes, donc 6 doublements : $500\\times 2^{6}=500\\times 64=$ <b>32 000</b>.</p>` }
  ]
},
'sat-scatter': {
  title: 'Nuages de points et droites de régression', level: 'Problem-Solving and Data Analysis (résolution de problèmes et analyse de données)',
  observe: `<p>Chaque point est un élève : heures de révision (horizontal) et note au test (vertical). Déplacez les curseurs de pente (gradient) et d’ordonnée à l’origine pour que la droite suive les points. Les segments orange sont les résidus. Observez la somme des carrés des résidus : rendez-la aussi petite que possible, puis appuyez sur « Best fit ».</p>`,
  conjecture: `<ul><li>Que signifie la pente pour un élève ? Que signifie l’ordonnée à l’origine ?</li><li>La meilleure droite passe-t-elle par tous les points ? Par quel point particulier passe-t-elle (pensez à la moyenne des heures et à la moyenne des notes) ?</li><li>En partant de la droite de meilleur ajustement, si vous la montez de 1, la somme des carrés des résidus augmente-t-elle ou diminue-t-elle ? Pourquoi ?</li></ul>`,
  formalise: `<div class="thm"><p>La droite des moindres carrés (least-squares line) $y=mx+c$ pour les données $(x_{i},y_{i})$, pourvu que les $x_{i}$ ne soient pas tous égaux, a pour pente $m=\\dfrac{\\sum(x_{i}-\\bar{x})(y_{i}-\\bar{y})}{\\sum(x_{i}-\\bar{x})^{2}}$ et pour ordonnée à l’origine $c=\\bar{y}-m\\bar{x}$. Ainsi la droite passe par le point moyen $(\\bar{x},\\bar{y})$.</p></div>
<p><b>Preuve.</b> On minimise $S=\\sum(y_{i}-mx_{i}-c)^{2}$. On écrit le résidu $(y_{i}-\\bar{y})-m(x_{i}-\\bar{x})-d$, où $d=c-(\\bar{y}-m\\bar{x})$. En développant, les termes croisés en $d$ disparaissent car $\\sum(y_{i}-\\bar{y})=0=\\sum(x_{i}-\\bar{x})$, et il reste</p>$$S=\\sum((y_{i}-\\bar{y})-m(x_{i}-\\bar{x}))^{2}+nd^{2}\\,.$$<p>Le dernier terme est minimal (nul) quand $d=0$, c’est-à-dire $c=\\bar{y}-m\\bar{x}$. Le premier terme est un trinôme en $m$, $S_{yy}-2mS_{xy}+m^{2}S_{xx}$, minimal en $m=\\dfrac{S_{xy}}{S_{xx}}$ (sommet d’une parabole). ∎</p>
<p><b>Lire les modèles.</b> La pente est la variation prévue de $y$ pour 1 unité de $x$ ; l’ordonnée à l’origine est la prévision en $x=0$ (elle peut n’avoir aucun sens). Un résidu</p>$$=\\text{valeur réelle}-\\text{valeur prévue}\\,.$$<p>Prévoir en dehors de l’étendue des données (extrapolation) n’est pas fiable. Une corrélation ne prouve pas une causalité.</p>`,
  practice: [
  { q: `<p><b>1.</b> Une droite de régression de la note $y$ selon les heures $x$ est $y=4{,}2x+35$. (a) Interprétez le nombre 4,2. (b) Quelle note le modèle prévoit-il pour 8 heures ?</p>`,
    a: `<p>(a) Pour chaque heure de révision supplémentaire, le modèle prévoit une note <b>supérieure de 4,2 points</b>. (b)</p>$$\\begin{aligned}
4{,}2(8)+35 &=33{,}6+35 \\\\
&=\\boldsymbol{68{,}6}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>2.</b> Pour le modèle $y=4{,}2x+35$, un élève qui a révisé 7 heures a obtenu 64. Quel est le résidu de cet élève ?</p>`,
    a: `<p>$\\text{Prévu}=4{,}2(7)+35=64{,}4$.</p>$$\\begin{aligned}
\\text{Résidu} &=\\text{réel}-\\text{prévu} \\\\
&=64-64{,}4 \\\\
&=\\boldsymbol{-0{,}4}
\\,.
\\end{aligned}$$<p>Le signe négatif signifie que l’élève a obtenu un peu moins que la prévision.</p>` },
  { q: `<p><b>3.</b> Une droite de régression passe par (2, 50) et (6, 70). Quelle note prévoit-elle en $x=10$ ?</p>`,
    a: `<p>Pente $=\\dfrac{70-50}{6-2}=5$. Ordonnée à l’origine : $50=5(2)+c\\Rightarrow c=40$. Donc $y=5x+40$ et en $x=10$ : <b>90</b>. (Plus rapide : de $x=6$ à 10 il y a 4 de plus, $4\\times 5=20$ de plus : $70+20=90$.)</p>` },
  { q: `<p><b>4.</b> Une droite des moindres carrés est $y=2x+5$ et la moyenne des valeurs de $x$ est 10. Quelle est la moyenne des valeurs de $y$ ?</p>`,
    a: `<p>La droite des moindres carrés passe par $(\\bar{x},\\bar{y})$, donc $\\bar{y}=2(10)+5=\\boldsymbol{25}$.</p>` }
  ]
},
'sat-statistics': {
  title: 'Moyenne, médiane et dispersion', level: 'Problem-Solving and Data Analysis (résolution de problèmes et analyse de données)',
  observe: `<p>Dix valeurs sont représentées par des points sur une droite graduée. Déplacez un point (ou utilisez les flèches du clavier). Observez la moyenne (ligne verte en tirets), la médiane (ligne orange en pointillés), l’étendue et l’écart type. Faites glisser la plus grande valeur loin vers la droite, puis ramenez-la. Ensuite, déplacez les points pour que toutes les valeurs soient proches les unes des autres.</p>`,
  conjecture: `<ul><li>Laquelle de la moyenne et de la médiane bouge le plus quand une valeur devient très grande ?</li><li>Que devient l’écart type quand les valeurs sont regroupées ? Quand elles sont dispersées ?</li><li>Si l’on ajoute 5 à chaque valeur, que deviennent la moyenne et l’écart type ? Et si l’on double chaque valeur ?</li></ul>`,
  formalise: `<div class="thm"><p>Soit des données de moyenne $\\bar{x}$ et d’écart type de population $s$. Alors pour les données $kx+b$ : la moyenne est $k\\bar{x}+b$, l’écart type est $\\lvert k\\rvert s$. La moyenne est la valeur $c$ qui minimise $\\sum(x_{i}-c)^{2}$ ; la médiane n’est pas modifiée par une seule valeur extrême, mais la moyenne l’est.</p></div>
<p><b>Preuve.</b> La moyenne de $kx_{i}+b$ est $\\dfrac{\\sum(kx_{i}+b)}{n}=k\\bar{x}+b$. Chaque écart devient</p>$$(kx_{i}+b)-(k\\bar{x}+b)=k(x_{i}-\\bar{x})\\,,$$<p>donc les écarts au carré sont multipliés par $k^{2}$ et l’écart type par $\\lvert k\\rvert $. Pour la propriété de minimum :</p>$$\\sum(x_{i}-c)^{2}=\\sum(x_{i}-\\bar{x})^{2}+n(\\bar{x}-c)^{2}$$<p>(le terme croisé disparaît car $\\sum(x_{i}-\\bar{x})=0$), qui est minimal quand $c=\\bar{x}$. ∎</p>
<p><b>Au test.</b> Les questions sur l’écart type (standard deviation) portent sur la comparaison : l’ensemble dont les valeurs sont plus éloignées de la moyenne a le plus grand écart type. Problèmes de sommes : $\\text{total}=\\text{moyenne}\\times\\text{effectif}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Un jeu de données est 3, 5, 5, 6, 7, 7, 8, 9, 10, 10. (a) Trouvez la moyenne et la médiane. (b) L’un des 10 est remplacé par 40. Trouvez la nouvelle moyenne et la nouvelle médiane.</p>`,
    a: `<p>(a) Somme $=70$, donc la moyenne est $\\dfrac{70}{10}=\\boldsymbol{7}$. Les $5^{e}$ et $6^{e}$ valeurs sont 7 et 7 : médiane <b>7</b>.</p><p>(b) La somme devient 100, moyenne <b>10</b>. Rangées : 3, 5, 5, 6, 7, 7, 8, 9, 10, 40 ; la médiane reste <b>7</b>. La moyenne a changé de 3, la médiane pas du tout.</p>` },
  { q: `<p><b>2.</b> Le jeu de données A est 10, 20, 30, 40, 50. Le jeu B est 28, 29, 30, 31, 32. Quelle affirmation est vraie ?<br>A) A a le plus grand écart type. &nbsp; B) B a le plus grand écart type. &nbsp; C) Ils sont égaux car les moyennes sont égales. &nbsp; D) On ne peut pas le déterminer.</p>`,
    a: `<p>Les deux ont pour moyenne 30, mais les valeurs de A sont plus éloignées de 30 (écarts $\\pm 10$, $\\pm 20$ contre $\\pm 1$, $\\pm 2$). <b>A</b> a le plus grand écart type. (Écarts types de population : A $=\\sqrt{200}\\approx 14{,}1$, B $=\\sqrt{2}\\approx 1{,}4$.)</p>` },
  { q: `<p><b>3.</b> La moyenne de 5 nombres est 12. Un sixième nombre, 24, est ajouté. Quelle est la moyenne des six nombres ?</p>`,
    a: `<p>Le total des cinq premiers est $5\\times 12=60$. Nouveau total 84 pour 6 nombres : $\\dfrac{84}{6}=\\boldsymbol{14}$.</p>` },
  { q: `<p><b>4.</b> La moyenne de quatre nombres est 15. Trois d’entre eux sont 10, 12 et 20. Quel est le quatrième ?</p>`,
    a: `<p>$\\text{Total}=4\\times 15=60$. Les trois connus font 42. Le quatrième est $60-42=\\boldsymbol{18}$.</p>` },
  { q: `<p><b>5.</b> Un jeu de données a pour moyenne 6 et pour écart type 2. Chaque valeur est multipliée par 3 puis on ajoute 2. Quels sont la nouvelle moyenne et le nouvel écart type ?</p>`,
    a: `<p>Moyenne : $3(6)+2=\\boldsymbol{20}$. Écart type : $\\lvert 3\\rvert \\times 2=\\boldsymbol{6}$ (ajouter 2 décale toutes les valeurs et ne change pas la dispersion).</p>` }
  ]
},
'sat-circles': {
  title: 'Cercles dans le plan cartésien', level: 'Geometry and Trigonometry (géométrie et trigonométrie)',
  observe: `<p>Modifiez le centre $(h,k)$ et le rayon $r$. L’affichage donne l’équation du cercle. Utilisez ensuite les curseurs de la droite et regardez quand la droite touche le cercle.</p>`,
  conjecture: `<ul><li>Comment $h$, $k$ et $r$ apparaissent-ils dans l’équation ? Attention aux signes !</li><li>Quel est le rayon si l’équation indique $=25$ ?</li><li>Pour une tangente, quel est le lien entre la distance au centre et $r$ ?</li></ul>`,
  formalise: `<div class="thm"><p>Le cercle de centre $(h,k)$ et de rayon $r$ est $(x-h)^{2}+(y-k)^{2}=r^{2}$. Un point est à l’intérieur du cercle si $(x-h)^{2}+(y-k)^{2}<r^{2}$, sur le cercle s’il y a égalité, à l’extérieur si c’est supérieur.</p></div>
<p><b>Pourquoi.</b> D’après le théorème de Pythagore (formule de distance), la distance de $(x,y)$ au centre est $\\sqrt{(x-h)^{2}+(y-k)^{2}}$. Le point est sur le cercle exactement quand cette distance vaut $r$ ; en élevant au carré, on obtient l’équation. <b>Compléter le carré</b> transforme $x^{2}+y^{2}+Dx+Ey+F=0$ en cette forme : on ajoute $(\\frac{D}{2})^{2}$ et $(\\frac{E}{2})^{2}$ aux deux membres.</p>
<p><b>Tangente.</b> Une droite est tangente lorsqu’elle rencontre le cercle en exactement un point ; le rayon qui aboutit à ce point est perpendiculaire à la droite. En substituant la droite dans l’équation du cercle on obtient une équation du second degré ; le cas tangent correspond à un discriminant nul.</p>`,
  practice: [
  { q: `<p><b>1.</b> L’équation $x^{2}+y^{2}-4x+6y-12=0$ définit un cercle dans le plan $xy$. Quels sont son centre et son rayon ?</p>`,
    a: `<p>On regroupe et on complète les carrés :</p>$$\\begin{aligned}
(x^{2}-4x+4)+(y^{2}+6y+9) \\\\
&=12+4+9 \\\\
&=25
\\end{aligned}\\,.$$<p>Donc $(x-2)^{2}+(y+3)^{2}=25$ : centre <b>$(2,-3)$</b>, rayon <b>5</b>.</p>` },
  { q: `<p><b>2.</b> Un cercle a pour centre $(-2,5)$ et passe par le point (1, 9). Quelle équation représente ce cercle ?<br>A) $(x+2)^{2}+(y-5)^{2}=5$ &nbsp; B) $(x-2)^{2}+(y+5)^{2}=25$ &nbsp; C) $(x+2)^{2}+(y-5)^{2}=25$ &nbsp; D) $(x-1)^{2}+(y-9)^{2}=25$</p>`,
    a: `<p>Le rayon est la distance du centre à (1, 9) :</p>$$\\begin{aligned}
\\sqrt{(1+2)^{2}+(9-5)^{2}} &=\\sqrt{9+16} \\\\
&=5
\\,,
\\end{aligned}$$<p>donc $r^{2}=25$. Avec le centre $(-2,5)$ : $(x+2)^{2}+(y-5)^{2}=25$. <b>Réponse C.</b></p>` },
  { q: `<p><b>3.</b> La droite $y=x+k$, avec $k>0$, est tangente au cercle $x^{2}+y^{2}=18$. Que vaut $k$ ?</p>`,
    a: `<p>On substitue :</p>$$\\begin{aligned}
x^{2}+(x+k)^{2}=18 &\\Rightarrow 2x^{2}+2kx+k^{2}-18=0
\\,.
\\end{aligned}$$<p>Tangente signifie discriminant nul :</p>$$\\begin{aligned}
4k^{2}-8(k^{2}-18)=144-4k^{2}=0 \\\\
&\\Rightarrow k^{2}=36 \\\\
&\\Rightarrow \\boldsymbol{k=6}
\\,.
\\end{aligned}$$<p>(Vérification avec la distance : $\\dfrac{\\lvert k\\rvert }{\\sqrt{2}}=\\sqrt{18}=3\\sqrt{2}\\Rightarrow k=6$ ✓.)</p>` },
  { q: `<p><b>4.</b> Le point $(4,-1)$ est-il à l’intérieur, sur, ou à l’extérieur du cercle $(x-1)^{2}+(y+5)^{2}=30$ ?</p>`,
    a: `$$\\begin{aligned}
(4-1)^{2}+(-1+5)^{2} &=9+16 \\\\
&=25
\\,,
\\end{aligned}$$<p>ce qui est inférieur à 30. Le point est donc <b>à l’intérieur</b> du cercle.</p>` },
  { q: `<p><b>5.</b> Un cercle a pour équation $x^{2}+y^{2}+10x-2y+10=0$. Quelle est son aire, en fonction de $\\pi$ ?</p>`,
    a: `<p>On complète les carrés :</p>$$\\begin{aligned}
(x^{2}+10x+25)+(y^{2}-2y+1) \\\\
&=-10+25+1 \\\\
&=16
\\end{aligned}\\,.$$<p>Donc $r^{2}=16$ et $r=4$. Aire $=\\pi r^{2}=\\boldsymbol{16\\pi}$.</p>` }
  ]
},
'sat-right-triangles': {
  title: 'Triangles rectangles et trigonométrie', level: 'Geometry and Trigonometry (géométrie et trigonométrie)',
  observe: `<p>L’hypoténuse vaut 1. Faites glisser $\\theta$ et lisez $\\sin\\theta$, $\\cos\\theta$ et $\\tan\\theta$. Comparez les valeurs pour $\\theta$ et pour $90^\\circ-\\theta$, par exemple $30^\\circ$ et $60^\\circ$, ou $20^\\circ$ et $70^\\circ$.</p>`,
  conjecture: `<ul><li>Quelles deux valeurs s’échangent quand on remplace $\\theta$ par $90^\\circ-\\theta$ ?</li><li>Que vaut $\\sin^{2}+\\cos^{2}$ pour tout angle ?</li><li>Quel est le lien entre $\\tan\\theta$, $\\sin\\theta$ et $\\cos\\theta$ ?</li></ul>`,
  formalise: `<div class="thm"><p>Dans un triangle rectangle d’angle aigu $\\theta$ : $\\sin\\theta=\\dfrac{\\text{côté opposé}}{\\text{hypoténuse}}$, $\\cos\\theta=\\dfrac{\\text{côté adjacent}}{\\text{hypoténuse}}$, $\\tan\\theta=\\dfrac{\\text{opposé}}{\\text{adjacent}}=\\dfrac{\\sin\\theta}{\\cos\\theta}$. Alors (1) $\\sin\\theta=\\cos(90^\\circ-\\theta)$ ; (2) $\\sin^{2}\\theta+\\cos^{2}\\theta=1$. Triangles particuliers : le triangle $45^\\circ$-$45^\\circ$-$90^\\circ$ a des côtés dans le rapport 1 : 1 : $\\sqrt{2}$ ; le triangle $30^\\circ$-$60^\\circ$-$90^\\circ$ a des côtés dans le rapport 1 : $\\sqrt{3}$ : 2.</p></div>
<p><b>Preuve.</b> (1) L’autre angle aigu est $90^\\circ-\\theta$. Le côté opposé à $\\theta$ est adjacent à $90^\\circ-\\theta$, donc $\\sin\\theta=\\dfrac{\\text{opp}}{\\text{hyp}}=\\cos(90^\\circ-\\theta)$. (2) Soit les côtés de l’angle droit $a$ (opposé) et $b$ (adjacent), l’hypoténuse $c$ : $\\sin^{2}\\theta+\\cos^{2}\\theta=\\dfrac{a^{2}+b^{2}}{c^{2}}=1$ d’après le théorème de Pythagore. Les triangles particuliers viennent de la diagonale d’un carré de côté 1 $(\\sqrt{2})$ et de la moitié d’un triangle équilatéral de côté 2 (hauteur $\\sqrt{4-1}=\\sqrt{3}$). ∎</p>
<p><b>Triangles semblables.</b> Des triangles ayant les mêmes angles ont des côtés proportionnels, donc les rapports trigonométriques ne dépendent que de l’angle, pas de la taille. <b>Radians.</b> $180^\\circ=\\pi$ radians, donc on multiplie les degrés par $\\dfrac{\\pi}{180}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> Dans le triangle rectangle $ABC$, l’angle droit est en $C$ et $\\sin A=\\dfrac{5}{13}$. Que vaut $\\cos B$ ?</p>`,
    a: `<p>$A$ et $B$ sont complémentaires, donc</p>$$\\begin{aligned}
\\cos B &=\\cos(90^\\circ-A) \\\\
&=\\sin A \\\\
&=\\boldsymbol{\\dfrac{5}{13}}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>2.</b> Dans un triangle rectangle, $\\tan A=\\dfrac{3}{4}$ et l’hypoténuse vaut 20. Quelle est la longueur du plus petit côté de l’angle droit ?</p>`,
    a: `<p>Les côtés de l’angle droit sont dans le rapport 3 : 4, donc le triangle est semblable au triangle 3-4-5 (hypoténuse 5). Le facteur d’échelle est $\\dfrac{20}{5}=4$ ; les côtés sont 12 et 16. Le plus petit est <b>12</b>.</p>` },
  { q: `<p><b>3.</b> Pour les angles aigus d’un triangle rectangle, $\\sin(3k)^\\circ=\\cos(2k+5)^\\circ$. Que vaut $k$ ?</p>`,
    a: `<p>$\\sin x=\\cos(90^\\circ-x)$, donc les angles $3k$ et $2k+5$ sont complémentaires :</p>$$\\begin{aligned}
3k+2k+5=90 &\\Rightarrow 5k=85 \\\\
&\\Rightarrow\\boldsymbol{k=17}
\\,.
\\end{aligned}$$<p>Vérification : $\\sin 51^\\circ=\\cos 39^\\circ$ ✓.</p>` },
  { q: `<p><b>4.</b> Le plus petit côté d’un triangle $30^\\circ$-$60^\\circ$-$90^\\circ$ mesure 7. Quelles sont les longueurs de l’hypoténuse et de l’autre côté de l’angle droit ?</p>`,
    a: `<p>Les côtés sont dans le rapport 1 : $\\sqrt{3}$ : 2. Le plus petit côté (opposé à $30^\\circ$) mesure 7, donc l’hypoténuse mesure <b>14</b> et l’autre côté <b>$7\\sqrt{3}$</b> $\\approx 12{,}12$.</p>` },
  { q: `<p><b>5.</b> Le triangle $DEF$ est semblable au triangle $ABC$, avec $D\\leftrightarrow A$, $E\\leftrightarrow B$, $F\\leftrightarrow C$. Si $AB=6$, $DE=9$ et $BC=8$, que vaut $EF$ ?</p>`,
    a: `<p>Le facteur d’échelle est $\\dfrac{DE}{AB}=\\dfrac{9}{6}=1{,}5$. $EF$ correspond à $BC$ : $1{,}5\\times 8=\\boldsymbol{12}$.</p>` }
  ]
},
'sat-probability': {
  title: 'Probabilités avec deux dés', level: 'Problem-Solving and Data Analysis (résolution de problèmes et analyse de données)',
  observe: `<p>Lancez deux dés un grand nombre de fois. Les barres montrent la fréquence de chaque somme ; les points montrent la probabilité théorique.</p>`,
  conjecture: `<ul><li>Quelle somme est la plus fréquente ? Pourquoi ?</li><li>Les barres correspondent-elles mieux aux points après 10 lancers ou après 1 000 ?</li><li>Devinez la probabilité d’obtenir un 7.</li></ul>`,
  formalise: `<div class="thm"><p>Avec des dés équilibrés, il y a 36 issues équiprobables.</p>$$P(\\text{événement})=\\dfrac{\\text{issues favorables}}{36}\\,.$$<p>Pour la somme $s$ avec $2\\le s\\le 12$, le nombre d’issues favorables est $6-\\lvert s-7\\rvert $. Règle du complémentaire : $P(\\text{non }A)=1-P(A)$. Probabilité conditionnelle : $P(A\\mid B)=\\dfrac{P(A\\text{ et }B)}{P(B)}$, ce qui, avec des issues équiprobables, vaut $\\dfrac{\\text{issues communes aux deux}}{\\text{issues dans }B}$.</p></div>
<p><b>Preuve du dénombrement.</b> Fixons la somme $s$. Le premier dé montre $i$ et le second doit montrer $s-i$, qui doit être compris entre 1 et 6. Donc $i$ varie de max$(1,s-6)$ à min$(6,s-1)$. Pour $s\\le 7$ cela fait $s-1=6-(7-s)$ valeurs ; pour $s\\ge 7$ cela fait $13-s=6-(s-7)$ valeurs. Les deux valent $6-\\lvert s-7\\rvert $. Le nombre est maximal (6) en $s=7$, donc $P(7)=\\dfrac{6}{36}=\\dfrac{1}{6}$. ∎</p>
<p><b>Conseils pour le test.</b> Pour « au moins un », utilisez le complémentaire. Pour les tableaux à double entrée, restreignez-vous à la ligne ou à la colonne indiquée avant de diviser. Événements indépendants : $P(A\\text{ et }B)=P(A)\\,P(B)$.</p>`,
  practice: [
  { q: `<p><b>1.</b> On lance deux fois un dé équilibré. Quelle est la probabilité que la somme soit au moins égale à 10 ?</p>`,
    a: `<p>Somme 10 : 3 façons, 11 : 2 façons, 12 : 1 façon. Au total 6 sur $36=\\boldsymbol{\\dfrac{1}{6}}$.</p>` },
  { q: `<p><b>2.</b> On lance deux dés équilibrés. Quelle est la probabilité qu’au moins un dé montre un 6 ?</p>`,
    a: `<p>Complémentaire : aucun dé ne montre 6, soit $5\\times 5=25$ issues. Donc P $=1-\\dfrac{25}{36}=\\boldsymbol{\\dfrac{11}{36}}$.</p>` },
  { q: `<p><b>3.</b> On lance deux dés équilibrés et la somme est 8. Sachant cela, quelle est la probabilité qu’au moins un dé montre un 3 ?</p>`,
    a: `<p>Somme 8 : (2,6), (3,5), (4,4), (5,3), (6,2) : 5 issues. Celles avec un 3 : (3,5) et (5,3) : 2. Probabilité <b>$\\dfrac{2}{5}$</b>.</p>` },
  { q: `<p><b>4.</b> Parmi 80 élèves qui pratiquent un sport, 30 sont en classe de $11^{e}$ année (Grade 11). Parmi 120 élèves qui ne pratiquent pas de sport, 45 sont en Grade 11. On choisit au hasard un élève de Grade 11. Quelle est la probabilité que cet élève pratique un sport ?</p>`,
    a: `<p>Élèves de Grade 11 : $30+45=75$. Parmi eux, 30 pratiquent un sport : $\\dfrac{30}{75}=\\boldsymbol{\\dfrac{2}{5}}$.</p>` },
  { q: `<p><b>5.</b> Dans un jeu, vous lancez un dé équilibré. Vous gagnez 6 &#36; s’il montre 6, vous gagnez 2 &#36; s’il montre 5, et sinon vous perdez 1 &#36;. Quel est le gain espéré par lancer ?</p>`,
    a: `$$\\begin{aligned}E&=\\dfrac{1}{6}(6)+\\dfrac{1}{6}(2)+\\dfrac{4}{6}(-1)\\\\&=\\dfrac{6+2-4}{6}=\\dfrac{4}{6}=\\dfrac{2}{3}\\end{aligned}$$<p>soit $\\dfrac{2}{3}\\approx 0{,}67$ dollar par lancer.</p>` }
  ]
},
'sat-percent-rates': {
  title: 'Pourcentages de variation et taux', level: 'Problem-Solving and Data Analysis (résolution de problèmes et analyse de données)',
  observe: `<p>La première barre est la valeur de départ. Réglez-la à 200, mettez la variation 1 à $+20\\%$ et la variation 2 à $-20\\%$. Lisez dans l’affichage les trois valeurs et la variation globale. Essayez ensuite $+50\\%$ suivi de $-50\\%$, puis $+25\\%$ suivi de $-20\\%$.</p>`,
  conjecture: `<ul><li>Une hausse de 20 % suivie d’une baisse de 20 % ramène-t-elle au départ ? Par quel nombre unique multiplie-t-on pour chaque variation ?</li><li>Comment trouver le multiplicateur global de deux variations successives ?</li><li>Après une variation de $+25\\%$, quelle variation en pourcentage ramène au départ ? Est-ce $-25\\%$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Une variation de $p$ % multiplie une quantité par $1+\\dfrac{p}{100}$ (une baisse correspond à un $p$ négatif). Des variations successives de $p_{1}$ % et $p_{2}$ % multiplient par $(1+\\frac{p_{1}}{100})(1+\\frac{p_{2}}{100})$, et non par $1+\\dfrac{p_{1}+p_{2}}{100}$. Pour annuler une variation, on divise par son multiplicateur : $\\text{ancien}=\\dfrac{\\text{nouveau}}{1+\\frac{p}{100}}$. La variation en pourcentage de $a$ à $b$ est $\\dfrac{b-a}{a}\\times 100$ : on divise toujours par la valeur de <em>départ</em>.</p></div>
<p><b>Pourquoi.</b> $p$ % de $x$ vaut $(\\frac{p}{100})x$, donc $x+(\\frac{p}{100})x=(1+\\frac{p}{100})x$. Une seconde variation multiplie à nouveau ce résultat, donc les deux multiplicateurs se multiplient. Exemple : $1{,}2\\times 0{,}8=0{,}96$, soit une <em>baisse</em> globale de 4 %. Pour annuler $\\times 1{,}2$ il faut $\\times(\\frac{1}{1{,}2})=\\times 0{,}8333\\ldots$, soit une baisse de 16,67 %, et non de 20 %, car le second pourcentage est pris sur la valeur la plus grande. ∎</p>
<p><b>Taux et unités.</b> Un taux (rate) compare deux grandeurs d’unités différentes (miles par gallon, dollars par heure). On convertit les unités en multipliant par des fractions égales à 1 :</p>$$18\\ \\text{km/h}=18\\times\\dfrac{1000\\ \\text{m}}{1\\ \\text{km}}\\times\\dfrac{1\\ \\text{h}}{3600\\ \\text{s}}=5\\ \\text{m/s}\\,.$$<p>Gardez les unités à chaque étape et vérifiez qu’elles se simplifient. <b>Relations proportionnelles</b> : si un taux est constant, $\\text{quantité}=\\text{taux}\\times\\text{montant}$, donc doubler le montant double la quantité.</p>`,
  practice: [
  { q: `<p><b>1.</b> Une veste coûte 80 &#36;. Son prix est réduit de 25 %, puis un coupon retire 10 % du prix réduit. (a) Quel est le prix final, en dollars ? (b) Quelle remise unique en pourcentage sur 80 &#36; est équivalente ?</p>`,
    a: `<p>(a)</p>$$\\begin{aligned}
80\\times 0{,}75\\times 0{,}90 &=80\\times 0{,}675 \\\\
&=
\\end{aligned}$$<p><b>54 &#36;</b>.</p><p>(b) Le multiplicateur global est 0,675, donc la remise globale est $1-0{,}675=0{,}325$, soit <b>32,5 %</b> (et non 35 %).</p>` },
  { q: `<p><b>2.</b> Le prix d’une chemise est augmenté de 25 %, puis le nouveau prix est diminué de 20 %. Le prix final représente quel pourcentage du prix initial ?<br>A) 95 % &nbsp; B) 100 % &nbsp; C) 105 % &nbsp; D) 120 %</p>`,
    a: `<p>Le multiplicateur global est $1{,}25\\times 0{,}80=1{,}00$, donc le prix final est <b>100 %</b> du prix initial : <b>réponse B</b>. (La réponse C vient de l’addition des pourcentages, $+25-20=+5$ ; la baisse est prise sur le prix plus grand, déjà augmenté, donc les deux variations s’annulent exactement.)</p>` },
  { q: `<p><b>3.</b> Après une hausse de 20 %, un abonnement mensuel coûte 36 &#36;. Quel était le prix avant la hausse, en dollars ?</p>`,
    a: `<p>$36=1{,}20\\times\\text{ancien}$, donc $\\text{ancien}=\\dfrac{36}{1{,}2}=\\boldsymbol{30}$. Vérification : $30\\times 1{,}2=36$ ✓. (Retirer 20 % de 36 &#36; donnerait 28,80 &#36;, ce qui est faux.)</p>` },
  { q: `<p><b>4.</b> La population d’une ville est passée de 12 500 à 14 000. Environ de quel pourcentage a-t-elle augmenté ?<br>A) 1,2 % &nbsp; B) 10,7 % &nbsp; C) 12 % &nbsp; D) 89,3 %</p>`,
    a: `<p>L’augmentation est 14 $000-12$ $500=1$ 500. Variation en pourcentage $=1$ $\\dfrac{500}{12}$ $500\\times 100=$ <b>12 %</b> : <b>réponse C</b>. (B vient d’une division par la nouvelle valeur, 1 $\\dfrac{500}{14}$ $000\\approx 10{,}7\\%$, erreur fréquente.)</p>` },
  { q: `<p><b>5.</b> (a) Une voiture consomme 6 gallons de carburant pour parcourir 150 miles. Au même rythme, combien de gallons faut-il pour parcourir 400 miles ? (b) Un cycliste roule à 18 kilomètres par heure. De combien de minutes a-t-il besoin pour parcourir 2 kilomètres, au dixième de minute près ?</p>`,
    a: `<p>(a) Le taux est $\\dfrac{6}{150}=0{,}04$ gallon par mile, donc 400 miles demandent $400\\times 0{,}04=$ <b>16 gallons</b>. (De façon équivalente, $\\dfrac{400}{150}=\\dfrac{8}{3}$ fois plus loin, et $6\\times\\dfrac{8}{3}=16$.)</p><p>(b)</p>$$\\begin{aligned}\\text{Temps}&=\\dfrac{\\text{distance}}{\\text{vitesse}}=\\dfrac{2}{18}\\ \\text{heure}=\\dfrac{1}{9}\\ \\text{heure}\\\\&=\\dfrac{60}{9}\\ \\text{minutes}\\approx\\boldsymbol{6{,}7}\\ \\text{minutes}\\end{aligned}$$<p>(En m/s la vitesse est 5, et $\\dfrac{2000}{5}=400$ s $=6{,}67$ min ✓.)</p>` }
  ]
},
'sat-inequalities': {
  title: 'Inéquations linéaires et valeur absolue', level: 'Algebra (algèbre)',
  observe: `<p>La courbe bleue est $y=\\lvert ax+b\\rvert $ et la droite orange est $y=k$. La partie verte de l’axe des $x$ montre les valeurs de $x$ qui satisfont l’inégalité choisie dans le menu. Réglez $a=1$, $b=0$ et $k=3$ avec « &lt; », puis avec « &gt; ».</p><p>Ensuite réglez $a=2$, $b=-3$, $k=7$ avec « $\\le$ ». Enfin mettez $k=0$, puis $k=-1$, et observez l’affichage.</p>`,
  conjecture: `<ul><li>Pour $\\lvert x\\rvert <3$, quel intervalle est marqué ? Pour $\\lvert x\\rvert >3$ ? Lequel est d’un seul morceau et lequel est en deux morceaux ?</li><li>Pour $\\lvert ax+b\\rvert <k$, où est le centre de l’intervalle solution, et quelle est sa largeur ? Comment $a$ change-t-il la largeur ?</li><li>Que se passe-t-il quand $k$ est négatif ? Expliquez pourquoi à l’aide du graphique.</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Soit $k$ un nombre. Pour $k>0$ : $\\lvert u\\rvert <k\\Leftrightarrow-k<u<k$, et $\\lvert u\\rvert >k\\Leftrightarrow u<-k$ ou $u>k$ (et de même avec $\\le$, $\\ge$). Pour $k<0$ : $\\lvert u\\rvert <k$ n’a aucune solution et $\\lvert u\\rvert >k$ est vraie pour tout $u$. En particulier les solutions de $\\lvert x-c\\rvert <r$ $(r>0)$ sont les nombres à une distance de $c$ inférieure à $r$ : $c-r<x<c+r$.</p><p><b>Inéquations linéaires.</b> Ajouter ou soustraire le même nombre conserve le sens de l’inégalité ; multiplier ou diviser par un nombre <em>négatif</em> l’inverse.</p></div>
<p><b>Preuve.</b> $\\lvert u\\rvert $ est la distance de $u$ à 0 sur la droite graduée. Les nombres à une distance inférieure à $k$ de 0 sont exactement ceux compris entre $-k$ et $k$ ; les nombres à une distance supérieure à $k$ sont au-delà de $-k$ ou au-delà de $k$. Une distance n’est jamais négative, donc elle n’est jamais inférieure à un $k$ négatif et lui est toujours supérieure. Pour $u=x-c$, c’est la distance de $x$ à $c$. Pour la règle des signes : si $p<q$ alors $q-p>0$, et multiplier par un $m$ négatif donne $m(q-p)<0$, c’est-à-dire $mq<mp$. ∎</p>
<p><b>Stratégie pour le test.</b> Résolvez $\\lvert ax+b\\rvert <k$ en écrivant $-k<ax+b<k$ et en résolvant les trois parties à la fois. Pour un problème en mots comme « à moins de 12 g de 500 g », écrivez $\\lvert m-500\\rvert \\le 12$. Vérifiez la réponse en testant une valeur dans l’ensemble solution et une en dehors.</p>`,
  practice: [
  { q: `<p><b>1.</b> Lequel des ensembles suivants est l’ensemble solution de $3-2x\\ge 11$ ?<br>A) $x\\ge-4$ &nbsp; B) $x\\le-4$ &nbsp; C) $x\\ge 4$ &nbsp; D) $x\\le 4$</p>`,
    a: `<p>On soustrait 3 : $-2x\\ge 8$. On divise par $-2$ en inversant le sens : $x\\le-4$. <b>Réponse B.</b> Vérification : $x=-5$ donne $3+10=13\\ge 11$ ✓ ; $x=0$ donne 3, ce qui ne convient pas. (A résulte de l’oubli d’inverser le sens.)</p>` },
  { q: `<p><b>2.</b> Combien d’entiers $x$ vérifient $\\lvert 2x-3\\rvert \\le 7$ ?</p>`,
    a: `$$\\begin{aligned}
-7\\le 2x-3\\le 7 &\\Rightarrow-4\\le 2x\\le 10 \\\\
&\\Rightarrow-2\\le x\\le 5
\\end{aligned}\\,.$$<p>Les entiers sont $-2$, $-1$, 0, 1, 2, 3, 4, 5 : <b>8</b> entiers. (La figure avec $a=2$, $b=-3$, $k=7$ et « $\\le$ » montre le même intervalle.)</p>` },
  { q: `<p><b>3.</b> L’ensemble solution de $\\lvert x-c\\rvert \\le r$, où $c$ et $r$ sont des constantes avec $r>0$, est $-2\\le x\\le 10$. Que valent $c$ et $r$ ?</p>`,
    a: `<p>L’ensemble solution est l’intervalle centré en $c$ et de demi-largeur $r$. Le centre est le milieu $\\dfrac{-2+10}{2}=\\boldsymbol{4}$, et la demi-largeur est $\\dfrac{10-(-2)}{2}=\\boldsymbol{6}$. Donc $c=4$ et $r=6$. Vérification : $\\lvert x-4\\rvert \\le 6\\Leftrightarrow-2\\le x\\le 10$ ✓.</p>` },
  { q: `<p><b>4.</b> Une machine remplit des sacs de sucre de sorte que la masse $m$ de chaque sac, en grammes, soit à moins de 12 g de 500 g. Écrivez une inégalité avec valeur absolue pour $m$, et trouvez les masses acceptables maximale et minimale.</p>`,
    a: `<p>« À moins de 12 g de 500 g » signifie que la distance de $m$ à 500 est au plus 12 : <b>$\\lvert m-500\\rvert \\le 12$</b>. Alors $-12\\le m-500\\le 12$, donc $488\\le m\\le 512$. La masse acceptable minimale est <b>488 g</b> et la maximale est <b>512 g</b>.</p>` },
  { q: `<p><b>5.</b> (a) Lena dispose de 60 &#36;. Elle doit acheter un sac à dos à 12 &#36; puis autant de cahiers à 4 &#36; qu’elle le peut. Quel est le plus grand nombre de cahiers qu’elle peut acheter ? (b) Pour quelles valeurs de la constante $k$ l’inégalité $\\lvert x-2\\rvert <k$ n’a-t-elle aucune solution ?</p>`,
    a: `<p>(a) L’inégalité est $12+4n\\le 60$, donc $4n\\le 48$ et $n\\le 12$. Le plus grand nombre est <b>12</b> cahiers.</p><p>(b) Une valeur absolue n’est jamais négative, donc elle ne peut être inférieure à $k$ que si $k>0$. Il n’y a aucune solution pour <b>$k\\le 0$</b> (pour $k=0$ il faudrait $\\lvert x-2\\rvert <0$, ce qui est impossible ; avec « $\\le$ » à la place, $k=0$ donnerait l’unique solution $x=2$).</p>` }
  ]
}
};
