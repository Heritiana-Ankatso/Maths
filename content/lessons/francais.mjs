/* Lessons of the French national curriculum (collège → terminale). Format: see content/AUTHORING.md */
const FR = [

/* ---------------------------------------------------------------- Cinquième */
{ id: 'proportionnalite-pourcentages', track: 'francais', lab: 'fr-pourcentage', fr: {
  title: 'Proportionnalité et pourcentages', level: 'Cinquième → Seconde',
  observe: `<p>La barre bleue représente une valeur initiale $V$ (un prix, une population…). La barre orange représente la valeur après une variation de $t$ %. Faites varier $V$ puis le taux $t$, en positif (hausse) puis en négatif (baisse).</p><p>Regardez le <b>coefficient multiplicateur</b> $k$ et, tout à droite de la ligne de résultat, le taux qu’il faudrait pour <b>revenir</b> à la valeur de départ.</p>`,
  conjecture: `<ul><li>Comment passer de $V$ à la valeur finale en une seule multiplication ? Quelle est la valeur de $k$ pour $+20$ % ? pour $-30$ % ?</li><li>Choisissez $+25$ % : quel taux faut-il pour revenir à $V$ ? Est-ce $-25$ % ? Essayez aussi $+100$ %.</li><li>Une hausse de 20 % suivie d’une baisse de 20 % ramène-t-elle à la valeur de départ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Définition.</b> Deux grandeurs sont <b>proportionnelles</b> s’il existe un nombre $k$ (le coefficient de proportionnalité) tel que $y=k\\cdot x$ pour toutes les valeurs. Le tableau est alors « multiplicatif » : on passe d’une ligne à l’autre en multipliant par $k$, et le graphique est une droite passant par l’origine.</p></div>
<div class="thm"><p><b>Théorème.</b> Augmenter une valeur $V$ de $t$ % revient à la multiplier par $k=1+\\dfrac{t}{100}$. La diminuer de $t$ % revient à la multiplier par $k=1-\\dfrac{t}{100}$. Deux évolutions successives de coefficients $k_1$ et $k_2$ équivalent à une seule, de coefficient $k_1\\times k_2$. L’évolution « réciproque » (qui ramène à $V$) a pour coefficient $\\dfrac1k$ (à condition que $k\\ne 0$, c’est-à-dire qu’il ne s’agisse pas d’une baisse de $100$ %). Lorsque la valeur initiale est non nulle, le taux d’évolution vaut</p>
$$\\frac{V_{\\text{final}}-V_{\\text{initial}}}{V_{\\text{initial}}}.$$</div>
<p><b>Preuve.</b> Prendre $t$ % de $V$, c’est calculer $\\dfrac{t}{100}V$. Après une hausse, la valeur est</p>
$$V+\\frac{t}{100}V=V\\left(1+\\frac{t}{100}\\right).$$
<p>Après une baisse, $V-\\dfrac{t}{100}V=V\\left(1-\\dfrac{t}{100}\\right)$. Si on multiplie d’abord par $k_1$ puis par $k_2$, on obtient $(Vk_1)k_2=V(k_1k_2)$. Enfin, pour revenir à $V$ depuis $Vk$, il faut multiplier par le nombre $r$ tel que $Vk\\cdot r=V$, donc $r=\\dfrac1k$. Le taux d’évolution vient de $V_{\\text{final}}=V\\left(1+\\dfrac{t}{100}\\right)$, soit $\\dfrac{t}{100}=\\dfrac{V_{\\text{final}}-V}{V}$. ∎</p>
<p><b>Conséquence.</b> $+20$ % puis $-20$ % : $1{,}2\\times 0{,}8=0{,}96$, soit une baisse globale de 4 %. Pour annuler $+25$ %, il faut $\\dfrac{1}{1{,}25}=0{,}8$ : une baisse de 20 %, pas de 25 %.</p>`,
  practice: [
    { q: `<p>3 kg de riz coûtent 7 500 Ar. Combien coûtent 5 kg ? Combien de kilos peut-on acheter avec 20 000 Ar ?</p>`,
      a: `<p>Le prix d’un kilo est $7\\,500\\div 3=2\\,500$ Ar, donc $y=2\\,500\\,x$. Pour 5 kg : $5\\times 2\\,500=12\\,500$ Ar. Avec 20 000 Ar : $20\\,000\\div 2\\,500=8$ kg.</p>` },
    { q: `<p>Un article coûte 15 000 Ar. Pendant les soldes, on applique une remise de 30 %. Quel est le nouveau prix ?</p>`,
      a: `<p>Coefficient : $1-\\dfrac{30}{100}=0{,}7$. Prix : $15\\,000\\times 0{,}7=10\\,500$ Ar (on vérifie : 30 % de $15\\,000=4\\,500$ et $15\\,000-4\\,500=10\\,500$).</p>` },
    { q: `<p>Un prix passe de 8 000 Ar à 9 200 Ar. Quel est le taux d’évolution ?</p>`,
      a: `<p>$\\dfrac{9\\,200-8\\,000}{8\\,000}=\\dfrac{1\\,200}{8\\,000}=0{,}15$, soit une <b>hausse de 15 %</b> (coefficient $1{,}15$ : $8\\,000\\times 1{,}15=9\\,200$).</p>` },
    { q: `<p>Un prix subit une hausse de 10 % puis une baisse de 10 %. Quel est l’effet global ? Quel est le prix final si le prix initial est 20 000 Ar ?</p>`,
      a: `<p>Coefficient global : $1{,}1\\times 0{,}9=0{,}99$, soit <b>une baisse de 1 %</b>. Prix final : $20\\,000\\times 0{,}99=19\\,800$ Ar.</p>` },
    { q: `<p>Après une baisse de 20 %, un objet coûte 24 000 Ar. Quel était son prix avant la baisse ? Quelle hausse permettrait de retrouver ce prix ?</p>`,
      a: `<p>Si $P$ est le prix initial, $0{,}8P=24\\,000$ donc $P=24\\,000\\div 0{,}8=30\\,000$ Ar. Pour revenir en arrière il faut multiplier par $\\dfrac{1}{0{,}8}=1{,}25$ : <b>une hausse de 25 %</b> ($24\\,000\\times 1{,}25=30\\,000$).</p>` }
  ]
} },

/* ---------------------------------------------------------------- Quatrième */
{ id: 'equations-premier-degre', track: 'francais', lab: 'fr-equation', fr: {
  title: 'Équations du premier degré', level: 'Quatrième',
  observe: `<p>Chaque membre de l’équation $ax+b=cx+d$ est représenté par une droite : la bleue pour le membre de gauche, l’orange pour celui de droite. Une valeur de $x$ est solution si les deux membres ont la même valeur, c’est-à-dire si les deux droites ont la même hauteur en ce $x$. Le point vert marque cet endroit.</p><p>Modifiez $a$, $b$, $c$, $d$ et lisez la résolution sous la figure.</p>`,
  conjecture: `<ul><li>Comment déduire l’abscisse du point vert à partir de $a$, $b$, $c$, $d$ ? Testez votre formule sur trois exemples.</li><li>Que se passe-t-il quand $a=c$ ? Trouvez une situation sans solution et une situation avec une infinité de solutions.</li><li>Quelle opération a-t-on le droit de faire des deux côtés du signe « $=$ » sans changer la solution ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Principe d’équivalence.</b> On ne change pas l’ensemble des solutions d’une équation si l’on <b>ajoute</b> (ou retranche) le même nombre aux deux membres, ou si l’on les <b>multiplie</b> (ou divise) par un même nombre <b>non nul</b>.</p></div>
<div class="thm"><p><b>Théorème.</b> Soit l’équation $ax+b=cx+d$.<br>• Si $a\\ne c$, elle a une seule solution : $x=\\dfrac{d-b}{a-c}$.<br>• Si $a=c$ et $b\\ne d$, elle n’a aucune solution.<br>• Si $a=c$ et $b=d$, tout nombre est solution.</p></div>
<p><b>Preuve.</b> En retranchant $cx+b$ aux deux membres :</p>
$$\\begin{aligned}ax+b=cx+d&\\iff\\\\(a-c)x&=d-b.\\end{aligned}$$
<p>Si $a-c\\ne 0$, on divise par ce nombre non nul : $x=\\dfrac{d-b}{a-c}$, et chaque étape est une équivalence, donc c’est l’unique solution. Si $a=c$, l’équation devient $0\\cdot x=d-b$, c’est-à-dire $0=d-b$ : fausse si $b\\ne d$ (aucune solution), vraie pour tout $x$ si $b=d$. ∎</p>
<p><b>Lien avec la figure.</b> Les droites ont pour pentes $a$ et $c$. Si les pentes sont différentes, elles se coupent en un seul point ; si elles sont égales, elles sont parallèles (sans point commun) ou confondues.</p>`,
  practice: [
    { q: `<p>Résoudre $3x+5=20$.</p>`, a: `<p>$3x=20-5=15$, donc $x=\\dfrac{15}{3}=5$. Vérification : $3\\times 5+5=20$ ✓.</p>` },
    { q: `<p>Résoudre $5x-7=2x+11$.</p>`, a: `<p>On retranche $2x$ et on ajoute $7$ : $3x=18$, donc $x=6$. Vérification : $5\\times 6-7=23$ et $2\\times 6+11=23$ ✓.</p>` },
    { q: `<p>Résoudre $2(x-3)=4x+1$.</p>`, a: `<p>On développe : $2x-6=4x+1$, donc $-7=2x$, d’où $x=-\\dfrac72$. Vérification : $2(-3{,}5-3)=-13$ et $4\\times(-3{,}5)+1=-13$ ✓.</p>` },
    { q: `<p>Deux taxis facturent : A, 2 000 Ar de prise en charge plus 500 Ar par km ; B, 1 000 Ar plus 700 Ar par km. Pour quelle distance les deux prix sont-ils égaux ?</p>`, a: `<p>Pour $x$ km : $2\\,000+500x=1\\,000+700x$, donc $1\\,000=200x$, soit $x=5$ km (prix : 4 500 Ar chacun).</p>` },
    { q: `<p>Résoudre $\\dfrac{x+1}{2}=\\dfrac{2x-1}{3}$.</p>`, a: `<p>On multiplie les deux membres par $6$ : $3(x+1)=2(2x-1)$, soit $3x+3=4x-2$, donc $x=5$. Vérification : $\\dfrac62=3$ et $\\dfrac93=3$ ✓.</p>` }
  ]
} },

{ id: 'thales', track: 'francais', lab: 'fr-thales', fr: {
  title: 'Le théorème de Thalès', level: 'Quatrième',
  observe: `<p>Le triangle $ABC$ est fixé. Le point $M$ se déplace sur $[AB]$ et le point $N$ sur $[AC]$ de façon que $(MN)$ reste parallèle à $(BC)$. Déplacez $M$, puis changez aussi la position de $A$ pour déformer le triangle. Lisez les longueurs et les trois rapports sous la figure.</p>`,
  conjecture: `<ul><li>Que remarquez-vous à propos des trois rapports $\\dfrac{AM}{AB}$, $\\dfrac{AN}{AC}$ et $\\dfrac{MN}{BC}$ ?</li><li>Cela dépend-il de la forme du triangle ? de la position de $M$ ?</li><li>Si l’on connaît $AM$, $AB$ et $BC$, comment calculer $MN$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème de Thalès.</b> Soit un triangle $ABC$ non aplati, $M$ un point de $[AB]$ et $N$ un point de $[AC]$, distincts de $A$. Si $(MN)$ est parallèle à $(BC)$, alors</p>
$$\\frac{AM}{AB}=\\frac{AN}{AC}=\\frac{MN}{BC}.$$</div>
<div class="thm"><p><b>Réciproque.</b> Si $ABC$ est un triangle non aplati, $M\\in[AB]$ et $N\\in[AC]$ sont distincts de $A$ et $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$, alors $(MN)\\parallel(BC)$.</p></div>
<p><b>Preuve (par les aires).</b> Notons $\\mathcal{A}(\\cdot)$ l’aire d’un triangle. Les triangles $MBN$ et $MCN$ ont la même base $[MN]$ et la même hauteur (la distance entre les parallèles $(MN)$ et $(BC)$), donc $\\mathcal{A}(MBN)=\\mathcal{A}(MCN)$. Or $\\mathcal{A}(ABN)=\\mathcal{A}(AMN)+\\mathcal{A}(MBN)$ et $\\mathcal{A}(ACM)=\\mathcal{A}(AMN)+\\mathcal{A}(MCN)$ : ces deux aires sont égales.</p>
<p>Les triangles $AMN$ et $ABN$ ont le même sommet $N$ et leurs bases $[AM]$ et $[AB]$ sont sur la même droite : ils ont même hauteur, donc $\\dfrac{\\mathcal{A}(AMN)}{\\mathcal{A}(ABN)}=\\dfrac{AM}{AB}$. De même $\\dfrac{\\mathcal{A}(AMN)}{\\mathcal{A}(ACM)}=\\dfrac{AN}{AC}$. Comme $\\mathcal{A}(ABN)=\\mathcal{A}(ACM)$, on obtient $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$.</p>
<p>Pour le troisième rapport, traçons par $N$ la parallèle à $(AB)$ ; elle coupe $[BC]$ en $P$. Le quadrilatère $MNPB$ a ses côtés opposés parallèles : c’est un parallélogramme, donc $MN=BP$. Le résultat précédent, appliqué au triangle $CAB$ et à la parallèle $(NP)$ à $(AB)$, donne $\\dfrac{CN}{CA}=\\dfrac{CP}{CB}$. Alors</p>
$$\\frac{BP}{BC}=1-\\frac{CP}{CB}=1-\\frac{CN}{CA}=\\frac{AN}{AC},$$
<p>et donc $\\dfrac{MN}{BC}=\\dfrac{AN}{AC}$. ∎</p>
<p><b>Preuve de la réciproque.</b> Soit $N'$ le point de $[AC]$ tel que $(MN')\\parallel(BC)$. Par Thalès, $\\dfrac{AN'}{AC}=\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$, donc $AN'=AN$ ; comme $N$ et $N'$ sont tous deux sur $[AC]$ à la même distance de $A$, ils sont confondus. ∎</p>`,
  practice: [
    { q: `<p>$(MN)\\parallel(BC)$, $AM=3$, $AB=5$, $BC=7{,}5$ et $AC=10$. Calculer $MN$ et $AN$.</p>`,
      a: `<p>Thalès : $\\dfrac35=\\dfrac{AN}{10}=\\dfrac{MN}{7{,}5}$. Donc $MN=7{,}5\\times\\dfrac35=4{,}5$ et $AN=10\\times\\dfrac35=6$.</p>` },
    { q: `<p>$M\\in[AB]$, $N\\in[AC]$, $AM=4$, $AB=6$, $AN=5$, $AC=7{,}5$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ? Et si $AN=6$ ?</p>`,
      a: `<p>$\\dfrac46=\\dfrac23$ et $\\dfrac{5}{7{,}5}=\\dfrac23$ : les rapports sont égaux, les points sont bien placés sur les côtés, donc par la réciproque $(MN)\\parallel(BC)$. Avec $AN=6$ : $\\dfrac{6}{7{,}5}=0{,}8\\ne\\dfrac23$, donc <b>$(MN)$ n’est pas parallèle à $(BC)$</b> (si elles l’étaient, Thalès imposerait l’égalité).</p>` },
    { q: `<p>Un bâton de 1,5 m planté verticalement projette une ombre de 2 m au même moment où un arbre projette une ombre de 14 m. Quelle est la hauteur de l’arbre ?</p>`,
      a: `<p>Les rayons du soleil sont parallèles : on a deux triangles rectangles emboîtés dans la configuration de Thalès. Donc $\\dfrac{1{,}5}{h}=\\dfrac{2}{14}$, d’où $h=\\dfrac{1{,}5\\times 14}{2}=10{,}5$ m.</p>` },
    { q: `<p>Les droites $(AD)$ et $(BC)$ se coupent en $O$, avec $(AB)\\parallel(CD)$. On donne $OA=4$, $OD=10$, $OB=3$ et $AB=5$. Calculer $OC$ et $CD$.</p>`,
      a: `<p>Thalès (configuration en « papillon ») : $\\dfrac{OA}{OD}=\\dfrac{OB}{OC}=\\dfrac{AB}{DC}$, soit $\\dfrac{4}{10}=\\dfrac{3}{OC}=\\dfrac{5}{DC}$. Donc $OC=\\dfrac{3\\times 10}{4}=7{,}5$ et $CD=\\dfrac{5\\times 10}{4}=12{,}5$.</p>` }
  ]
} },

{ id: 'pythagore', track: 'francais', lab: 'pythag', fr: {
  title: 'Le théorème de Pythagore', level: 'Quatrième',
  observe: `<p>Déplacez les curseurs $a$ et $b$ : ce sont les côtés de l’angle droit. Trois carrés sont construits sur les trois côtés du triangle. Lisez les aires affichées sous la figure.</p>`,
  conjecture: `<ul><li>Comparez l’aire du grand carré ($c^2$) à celles des deux petits ($a^2$ et $b^2$). Que remarquez-vous ?</li><li>Est-ce vrai pour toutes les valeurs de $a$ et $b$ ? Essayez $a=b$, puis un côté très petit.</li><li>Écrivez votre conjecture en une phrase.</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Dans un triangle rectangle dont les côtés de l’angle droit mesurent $a$ et $b$ et l’hypoténuse $c$ :</p>
$$a^2+b^2=c^2.$$</div>
<p><b>Preuve.</b> Prenons un grand carré de côté $a+b$ (aire $(a+b)^2$). On peut le découper de deux façons.</p>
<p>① On place quatre copies du triangle dans les coins, de sorte que leurs hypoténuses forment un quadrilatère au milieu. Ses quatre côtés mesurent $c$, et ses angles valent $180^\\circ-(\\alpha+\\beta)=180^\\circ-90^\\circ=90^\\circ$ (car les deux angles aigus d’un triangle rectangle ont pour somme $90^\\circ$) : c’est un carré d’aire $c^2$.</p>
<p>② On place les quatre mêmes triangles en deux rectangles $a\\times b$ ; il reste deux carrés, de côtés $a$ et $b$.</p>
<p>Dans les deux cas, on a retiré du grand carré la même aire $4\\cdot\\dfrac{ab}{2}=2ab$. Il reste donc $c^2=a^2+b^2$. On retrouve le calcul :</p>
$$\\begin{aligned}(a+b)^2&=2ab+c^2\\\\(a+b)^2&=a^2+2ab+b^2.\\quad\\blacksquare\\end{aligned}$$
<div class="thm"><p><b>Réciproque.</b> Si, dans un triangle, le carré d’un côté est égal à la somme des carrés des deux autres, alors ce triangle est rectangle (l’angle droit est opposé au plus grand côté).</p></div>
<p><b>Preuve.</b> Soit $ABC$ avec $AB^2+AC^2=BC^2$. Construisons un triangle $A'B'C'$ rectangle en $A'$ avec $A'B'=AB$ et $A'C'=AC$. Par le théorème, $B'C'^2=AB^2+AC^2=BC^2$, donc $B'C'=BC$. Les deux triangles ont leurs trois côtés égaux : ils sont superposables, donc $ABC$ est rectangle en $A$. ∎</p>`,
  practice: [
    { q: `<p>Un triangle rectangle a des côtés de l’angle droit de 6 cm et 8 cm. Calculer l’hypoténuse.</p>`, a: `<p>$c^2=36+64=100$, donc $c=10$ cm.</p>` },
    { q: `<p>Un triangle rectangle a une hypoténuse de 13 cm et un côté de 5 cm. Calculer l’autre côté.</p>`, a: `<p>$b^2=13^2-5^2=169-25=144$, donc $b=12$ cm.</p>` },
    { q: `<p>Un triangle de côtés $7$, $24$ et $25$ est-il rectangle ? Et un triangle de côtés $5$, $6$ et $8$ ?</p>`, a: `<p>$7^2+24^2=49+576=625=25^2$ : <b>oui</b>, rectangle (réciproque). $5^2+6^2=61\\ne 64=8^2$ : <b>non</b>.</p>` },
    { q: `<p>Une échelle de 5 m est posée contre un mur vertical, son pied étant à 1,4 m du mur. À quelle hauteur touche-t-elle le mur ?</p>`, a: `<p>Le mur, le sol et l’échelle forment un triangle rectangle d’hypoténuse $5$. Hauteur $h$ : $h^2=25-1{,}96=23{,}04$, donc $h=4{,}8$ m (car $4{,}8^2=23{,}04$).</p>` },
    { q: `<p>Calculer la diagonale d’un rectangle de 9 m sur 12 m.</p>`, a: `<p>La diagonale est l’hypoténuse d’un triangle rectangle de côtés $9$ et $12$ : $d^2=81+144=225$, donc $d=15$ m.</p>` }
  ]
} },

/* ---------------------------------------------------------------- Troisième */
{ id: 'fonctions-affines', track: 'francais', lab: 'fr-affine', fr: {
  title: 'Fonctions affines et droites', level: 'Troisième',
  observe: `<p>La droite est la courbe de $f(x)=mx+p$. Le point orange est le point d’abscisse $0$ ; le point vert est celui d’abscisse $\\Delta x$. Le triangle construit entre eux montre de combien $f$ change quand $x$ augmente de $\\Delta x$.</p><p>Faites varier $m$, $p$ puis $\\Delta x$ et lisez le rapport affiché.</p>`,
  conjecture: `<ul><li>Que représente $p$ sur le graphique ? Et $m$ ?</li><li>Le rapport $\\dfrac{\\text{accroissement de } f}{\\text{accroissement de } x}$ change-t-il quand vous modifiez $\\Delta x$ ? Avec quel nombre coïncide-t-il ?</li><li>Quel est le sens de variation de $f$ selon le signe de $m$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Soit $f(x)=mx+p$. Pour tous nombres $x_1\\ne x_2$, $f(x_2)-f(x_1)=m(x_2-x_1)$, donc</p>
$$m=\\frac{f(x_2)-f(x_1)}{x_2-x_1}.$$
<p>La représentation est une droite de pente $m$ qui coupe l’axe des ordonnées en $p$. Si $m>0$, $f$ est croissante ; si $m<0$, elle est décroissante ; si $m=0$, elle est constante.</p></div>
<p><b>Preuve.</b> $f(x_2)-f(x_1)=(mx_2+p)-(mx_1+p)=m(x_2-x_1)$. Le rapport ne dépend donc pas des points choisis : tous les « triangles de pente » sont semblables, ce qui signifie que les points sont alignés. En $x=0$, $f(0)=p$. Si $x_2>x_1$, le signe de $f(x_2)-f(x_1)=m(x_2-x_1)$ est celui de $m$, d’où le sens de variation. ∎</p>
<p><b>Méthode.</b> Pour trouver la fonction affine passant par $A(x_A\\,;y_A)$ et $B(x_B\\,;y_B)$ avec $x_A\\ne x_B$ : $m=\\dfrac{y_B-y_A}{x_B-x_A}$, puis $p=y_A-m\\,x_A$.</p>`,
  practice: [
    { q: `<p>Soit $f(x)=-2x+5$. Calculer $f(3)$ et l’antécédent de $9$.</p>`, a: `<p>$f(3)=-6+5=-1$. Antécédent de $9$ : $-2x+5=9\\iff -2x=4\\iff x=-2$ (on vérifie $f(-2)=4+5=9$).</p>` },
    { q: `<p>Déterminer la fonction affine dont la droite passe par $A(1\\,;3)$ et $B(4\\,;9)$.</p>`, a: `<p>$m=\\dfrac{9-3}{4-1}=2$ ; $p=3-2\\times 1=1$. Donc $f(x)=2x+1$. Contrôle : $f(4)=9$ ✓.</p>` },
    { q: `<p>Une bougie de 24 cm brûle de 2 cm par heure. Exprimer sa hauteur $h(t)$ en fonction du temps $t$ (en heures). Au bout de combien de temps est-elle consumée ? Quelle est sa hauteur après 5 h ?</p>`, a: `<p>$h(t)=24-2t$ ($m=-2$ : fonction décroissante). $h(5)=14\\ \\text{cm}$. $h(t)=0\\iff t=12\\ \\text{h}$.</p>` },
    { q: `<p>Déterminer par le calcul le point d’intersection des droites $y=2x+1$ et $y=-x+7$.</p>`, a: `<p>$2x+1=-x+7\\iff 3x=6\\iff x=2$, puis $y=2\\times 2+1=5$. Le point est $(2\\,;5)$ ; on vérifie $-2+7=5$ ✓.</p>` },
    { q: `<p>Les points $A(1\\,;2)$, $B(3\\,;8)$ et $C(6\\,;17)$ sont-ils alignés ?</p>`, a: `<p>Pente de $(AB)$ : $\\dfrac{8-2}{3-1}=3$. Pente de $(AC)$ : $\\dfrac{17-2}{6-1}=3$. Les pentes sont égales : <b>les points sont alignés</b> (ils sont sur $y=3x-1$).</p>` }
  ]
} },

{ id: 'trigonometrie-triangle-rectangle', track: 'francais', lab: 'fr-trigo', fr: {
  title: 'Trigonométrie du triangle rectangle', level: 'Troisième',
  observe: `<p>Un triangle $ABC$ est rectangle en $B$. Le côté opposé à l’angle $A$ est $[BC]$, le côté adjacent est $[AB]$. Faites varier l’angle $A$, puis la longueur de l’hypoténuse. Lisez les trois rapports sous la figure.</p>`,
  conjecture: `<ul><li>Lorsque vous changez seulement la taille du triangle (l’hypoténuse), quels rapports changent ? lesquels ne changent pas ?</li><li>Pour quel angle a-t-on opposé $=$ adjacent ? Que valent alors $\\sin$ et $\\cos$ ?</li><li>Quelle relation semble lier $\\sin^2A$ et $\\cos^2A$ (ajoutez-les avec une calculatrice) ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Définitions.</b> Dans un triangle rectangle, pour un angle aigu $A$ :</p>
$$\\begin{aligned}\\cos A&=\\frac{\\text{adjacent}}{\\text{hypoténuse}},\\\\ \\sin A&=\\frac{\\text{opposé}}{\\text{hypoténuse}},\\\\ \\tan A&=\\frac{\\text{opposé}}{\\text{adjacent}}.\\end{aligned}$$</div>
<div class="thm"><p><b>Théorème.</b> (1) Ces rapports ne dépendent que de l’angle $A$, pas de la taille du triangle. (2) $\\tan A=\\dfrac{\\sin A}{\\cos A}$. (3) $\\cos^2A+\\sin^2A=1$.</p></div>
<p><b>Preuve.</b> (1) Soit $ABC$ et $AB'C'$ deux triangles rectangles ayant le même angle $A$ ; plaçons-les avec $B'$ sur $[AB]$ et $C'$ sur $[AC]$. Les droites $(B'C')$ et $(BC)$ sont perpendiculaires à $(AB)$, donc parallèles, et Thalès donne</p>
$$\\frac{AB'}{AB}=\\frac{AC'}{AC}=\\frac{B'C'}{BC}.$$
<p>En échangeant les termes : $\\dfrac{AB'}{AC'}=\\dfrac{AB}{AC}$, $\\dfrac{B'C'}{AC'}=\\dfrac{BC}{AC}$, etc.</p>
<p>(2) Avec $o$ l’opposé, $a$ l’adjacent, $h$ l’hypoténuse : $\\dfrac{o/h}{a/h}=\\dfrac{o}{a}$. (3) $\\left(\\dfrac ah\\right)^2+\\left(\\dfrac oh\\right)^2=\\dfrac{a^2+o^2}{h^2}=\\dfrac{h^2}{h^2}=1$ par le théorème de Pythagore. ∎</p>
<p><b>Valeurs exactes.</b> Un triangle équilatéral de côté $2$ a une hauteur $\\sqrt{4-1}=\\sqrt3$ ; elle le coupe en deux triangles rectangles de côtés $1$, $\\sqrt3$, $2$ avec des angles de $30^\\circ$ et $60^\\circ$. D’où $\\sin 30^\\circ=\\cos 60^\\circ=\\dfrac12$, $\\cos 30^\\circ=\\sin 60^\\circ=\\dfrac{\\sqrt3}{2}$, $\\tan 30^\\circ=\\dfrac{1}{\\sqrt3}$. Un carré de côté $1$ coupé par sa diagonale $\\sqrt2$ donne $\\sin 45^\\circ=\\cos 45^\\circ=\\dfrac{1}{\\sqrt2}=\\dfrac{\\sqrt2}{2}$ et $\\tan 45^\\circ=1$.</p>`,
  practice: [
    { q: `<p>Dans un triangle $ABC$ rectangle en $B$, $AC=10\\ \\text{cm}$ et l’angle $A=35^\\circ$. Calculer $BC$ et $AB$ (au centième).</p>`, a: `<p>$BC=AC\\times\\sin 35^\\circ=10\\times 0{,}5736\\approx 5{,}74\\ \\text{cm}$. $AB=AC\\times\\cos 35^\\circ=10\\times 0{,}8192\\approx 8{,}19\\ \\text{cm}$. Contrôle par Pythagore : $5{,}74^2+8{,}19^2\\approx 32{,}9+67{,}1=100$ ✓.</p>` },
    { q: `<p>Un triangle rectangle a pour côtés de l’angle droit $5\\ \\text{cm}$ et $12\\ \\text{cm}$. Calculer l’angle opposé au côté de $12\\ \\text{cm}$ (à $0{,}1^\\circ$ près).</p>`, a: `<p>$\\tan x=\\dfrac{12}{5}=2{,}4$, donc $x=\\arctan 2{,}4\\approx 67{,}4^\\circ$. (L’hypoténuse vaut $13$ : $\\cos x=\\dfrac{5}{13}$ donne le même angle.)</p>` },
    { q: `<p>Un observateur se place à $20\\ \\text{m}$ du pied d’un mât et voit son sommet sous un angle de $40^\\circ$ au-dessus de l’horizontale. Quelle est la hauteur du mât ?</p>`, a: `<p>$\\tan 40^\\circ=\\dfrac{\\text{hauteur}}{20}$ donc hauteur $=20\\times\\tan 40^\\circ\\approx 20\\times 0{,}8391\\approx 16{,}8\\ \\text{m}$ (hauteur des yeux non comptée).</p>` },
    { q: `<p>L’angle aigu $x$ vérifie $\\sin x=\\dfrac35$. Calculer $\\cos x$ et $\\tan x$ sans calculatrice.</p>`, a: `<p>$\\cos^2x=1-\\dfrac{9}{25}=\\dfrac{16}{25}$, et $\\cos x>0$ car $x$ est aigu : $\\cos x=\\dfrac45$. $\\tan x=\\dfrac{3/5}{4/5}=\\dfrac34$.</p>` },
    { q: `<p>Montrer que $(\\sin A+\\cos A)^2=1+2\\sin A\\cos A$.</p>`, a: `<p>$(\\sin A+\\cos A)^2=\\sin^2A+2\\sin A\\cos A+\\cos^2A=(\\sin^2A+\\cos^2A)+2\\sin A\\cos A=1+2\\sin A\\cos A$. ∎</p>` }
  ]
} },

{ id: 'statistiques-moyenne-mediane', track: 'francais', lab: 'fr-stats', fr: {
  title: 'Statistiques : moyenne et médiane', level: 'Troisième → Seconde',
  observe: `<p>Chaque point est une valeur (par exemple une note). Le triangle orange est la <b>moyenne</b>, le trait vert en pointillés est la <b>médiane</b>. Faites glisser les points. Puis cliquez sur « Ajouter la valeur 20 » plusieurs fois, ou déplacez la plus grande valeur très loin à droite.</p>`,
  conjecture: `<ul><li>Quand on déplace la valeur la plus à droite, laquelle bouge : la moyenne, la médiane, ou les deux ?</li><li>Peut-on déplacer un point sans changer la médiane ? Et sans changer la moyenne ?</li><li>Dans quel cas la moyenne décrit-elle mal la série ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Définitions.</b> Pour $n$ valeurs $x_1\\le\\dots\\le x_n$ rangées dans l’ordre croissant : la <b>moyenne</b> est</p>
$$m=\\frac{x_1+\\dots+x_n}{n}.$$
<p>La <b>médiane</b> est la valeur du milieu si $n$ est impair, la moyenne des deux valeurs du milieu si $n$ est pair : au moins la moitié des valeurs sont $\\le$ à la médiane et au moins la moitié sont $\\ge$. L’<b>étendue</b> est $x_n-x_1$.</p></div>
<div class="thm"><p><b>Théorème.</b> (1) $\\sum_{i=1}^{n}(x_i-m)=0$ : la moyenne est le point d’équilibre de la série. (2) Pour tout nombre $c$,</p>
$$\\begin{aligned}\\sum_{i=1}^{n}(x_i-c)^2&=\\sum_{i=1}^{n}(x_i-m)^2\\\\&\\quad+n(m-c)^2\\end{aligned} :$$
<p>la moyenne est le nombre qui rend minimale la somme des carrés des écarts.</p></div>
<p><b>Preuve.</b> (1) $\\sum(x_i-m)=\\sum x_i-nm=0$ par définition de $m$. (2) Écrivons $x_i-c=(x_i-m)+(m-c)$. En élevant au carré et en sommant :</p>
$$\\begin{aligned}&\\sum(x_i-m)^2+2(m-c)\\sum(x_i-m)\\\\&\\quad+n(m-c)^2.\\end{aligned}$$
<p>Le terme du milieu est nul d’après (1). Comme $n(m-c)^2\\ge 0$ avec égalité seulement pour $c=m$, le minimum est atteint en $c=m$. ∎</p>
<p><b>Robustesse.</b> Remplacer la plus grande valeur par un nombre encore plus grand n’affecte pas la médiane (tant que l’ordre du milieu ne change pas), mais augmente la moyenne de l’écart divisé par $n$. La médiane est donc moins sensible aux valeurs extrêmes : elle est préférable pour décrire des salaires ou des prix.</p>`,
  practice: [
    { q: `<p>Notes : $8, 12, 12, 14, 15$. Calculer la moyenne, la médiane et l’étendue.</p>`, a: `<p>Moyenne : $\\dfrac{61}{5}=12{,}2$. Médiane (5 valeurs, la 3ᵉ) : $12$. Étendue : $15-8=7$.</p>` },
    { q: `<p>Série : $3, 5, 7, 9, 10, 20$. Calculer la médiane et la moyenne.</p>`, a: `<p>6 valeurs : médiane $=\\dfrac{7+9}{2}=8$. Moyenne $=\\dfrac{54}{6}=9$ (l’extrême $20$ la tire vers le haut).</p>` },
    { q: `<p>Une classe A de 20 élèves a pour moyenne 11, une classe B de 30 élèves a pour moyenne 13. Quelle est la moyenne des 50 élèves ?</p>`, a: `<p>Sommes des notes : $20\\times 11=220$ et $30\\times 13=390$. Moyenne : $\\dfrac{220+390}{50}=\\dfrac{610}{50}=12{,}2$ (et non $12$ : les classes n’ont pas le même effectif).</p>` },
    { q: `<p>On ajoute la valeur $60$ à la série $8, 12, 12, 14, 15$. Comparer l’effet sur la moyenne et sur la médiane.</p>`, a: `<p>Nouvelle moyenne : $\\dfrac{61+60}{6}=\\dfrac{121}{6}\\approx 20{,}17$ (contre $12{,}2$). Nouvelle médiane : valeurs $8, 12, 12, 14, 15, 60$, donc $\\dfrac{12+14}{2}=13$ (contre $12$). La moyenne a presque doublé, la médiane a à peine bougé.</p>` },
    { q: `<p>Quelle valeur de $x$ donne une moyenne de $13$ à la série $10, 12, x, 16$ ?</p>`, a: `<p>$\\dfrac{10+12+x+16}{4}=13\\iff 38+x=52\\iff x=14$.</p>` }
  ]
} },

{ id: 'probabilites-equiprobabilite', track: 'francais', lab: 'dice', fr: {
  title: 'Probabilités : équiprobabilité et dénombrement', level: 'Troisième → Seconde',
  observe: `<p>On lance deux dés et l’on note la somme. Lancez 100 fois, puis 1000 fois. Les barres montrent la fréquence observée de chaque somme ; les points verts, la probabilité théorique.</p>`,
  conjecture: `<ul><li>Quelle somme sort le plus souvent ? la moins souvent ?</li><li>Pourquoi $7$ est-il plus fréquent que $2$ ? Combien de façons de former chaque somme ?</li><li>Quand on augmente le nombre de lancers, comment les barres se comportent-elles par rapport aux points ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Définition (équiprobabilité).</b> Si les $N$ issues d’une expérience sont équiprobables, la probabilité d’un événement $A$ est</p>
$$P(A)=\\frac{|A|}{N}$$<p>où $|A|$ est le nombre d’issues favorables.</p></div>
<div class="thm"><p><b>Propriétés.</b> $0\\le P(A)\\le 1$ ; $P(\\overline{A})=1-P(A)$ ; $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.</p></div>
<p><b>Preuve.</b> Le complémentaire : $|\\overline{A}|=N-|A|$, on divise par $N$. Pour l’union, $|A\\cup B|=|A|+|B|-|A\\cap B|$ : les issues de $A\\cap B$ sont comptées deux fois quand on additionne $|A|$ et $|B|$. On divise par $N$. ∎</p>
<p><b>Application : somme de deux dés.</b> L’expérience a $6\\times 6=36$ issues $(a,b)$ équiprobables. Pour la somme $k$, il faut $1\\le a\\le 6$ et $1\\le k-a\\le 6$, donc $\\max(1,k-6)\\le a\\le\\min(6,k-1)$. Cela donne $k-1$ issues pour $k\\le 7$ et $13-k$ pour $k\\ge 7$, soit $6-|k-7|$ dans tous les cas. Ainsi</p>
$$P(\\text{somme}=k)=\\frac{6-|k-7|}{36} :$$
<p>maximale en $k=7$ ($\\frac{6}{36}=\\frac16$), minimale en $2$ et $12$ ($\\frac1{36}$). (Vérification : $1+2+3+4+5+6+5+4+3+2+1=36$.)</p>
<p><b>Loi des grands nombres (admise).</b> Quand le nombre d’expériences augmente, les fréquences observées se rapprochent des probabilités, comme vous l’avez constaté.</p>`,
  practice: [
    { q: `<p>On lance deux dés. Calculer la probabilité d’obtenir une somme égale à $7$, puis une somme supérieure ou égale à $10$.</p>`, a: `<p>Somme $7$ : $6$ issues sur $36$, soit $\\dfrac16$. Somme $\\ge 10$ : $10$ ($3$ issues) $+\\ 11$ ($2$) $+\\ 12$ ($1$) $=6$ issues, soit $\\dfrac{6}{36}=\\dfrac16$.</p>` },
    { q: `<p>Quelle est la probabilité d’obtenir au moins un 6 en lançant deux dés ?</p>`, a: `<p>Événement contraire : aucun $6$, soit $5\\times 5=25$ issues. Donc $P=1-\\dfrac{25}{36}=\\dfrac{11}{36}$.</p>` },
    { q: `<p>Une urne contient 5 boules rouges, 3 bleues et 2 vertes. On tire une boule au hasard. Calculer la probabilité qu’elle ne soit pas bleue.</p>`, a: `<p>$10$ boules, $3$ bleues : $P(\\text{bleue})=\\dfrac{3}{10}$, donc $P(\\text{non bleue})=1-\\dfrac{3}{10}=\\dfrac{7}{10}$ ($5+2=7$ boules favorables).</p>` },
    { q: `<p>On tire un nombre au hasard entre $1$ et $20$. Probabilité qu’il soit multiple de $2$ ou de $3$ ?</p>`, a: `<p>Multiples de $2$ : $10$ nombres. Multiples de $3$ : $3, 6, 9, 12, 15, 18$, soit $6$ nombres. Multiples de $6$ (les deux) : $6, 12, 18$, soit $3$. Donc $10+6-3=13$ nombres et $P=\\dfrac{13}{20}$.</p>` },
    { q: `<p>On lance deux dés. Quelle est la probabilité que la somme soit paire ?</p>`, a: `<p>Somme paire $\\iff$ les deux dés ont la même parité : $3\\times 3$ (deux pairs) $+\\ 3\\times 3$ (deux impairs) $=18$ issues. $P=\\dfrac{18}{36}=\\dfrac12$. (Autre lecture : les sommes $2, 4, 6, 8, 10, 12$ donnent $1+3+5+5+3+1=18$.)</p>` }
  ]
} },

/* ---------------------------------------------------------------- Première */
{ id: 'second-degre', track: 'francais', lab: 'parabola', fr: {
  title: 'Second degré : parabole, racines, discriminant', level: 'Première',
  observe: `<p>La courbe est celle de $f(x)=ax^2+bx+c$. Faites varier $a$, $b$ et $c$. Repérez le sommet (point vert) et les points où la courbe coupe l’axe horizontal (points orange). Lisez le discriminant $\\Delta$ sous la figure.</p>`,
  conjecture: `<ul><li>Quel est le rôle du signe de $a$ ?</li><li>Combien y a-t-il de racines selon le signe de $\\Delta=b^2-4ac$ ?</li><li>Où se trouve l’abscisse du sommet lorsque les racines existent : que remarquez-vous par rapport à elles ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Pour $a\\ne 0$ (forme canonique) :</p>
$$\\begin{aligned}ax^2+bx+c&=a\\left(x+\\frac{b}{2a}\\right)^2\\\\&\\quad-\\frac{\\Delta}{4a}.\\end{aligned}$$
<p>Si $\\Delta>0$ il y a deux racines $\\dfrac{-b\\pm\\sqrt\\Delta}{2a}$ ; si $\\Delta=0$ une racine double $-\\dfrac{b}{2a}$ ; si $\\Delta<0$ aucune racine réelle. Le sommet est $\\left(-\\dfrac{b}{2a}\\,;-\\dfrac{\\Delta}{4a}\\right)$.</p></div>
<p><b>Preuve.</b></p>
$$\\begin{aligned}ax^2+bx+c&=a\\Bigl(x^2+\\frac{b}{a}x\\Bigr)+c\\\\&=a\\Bigl[\\Bigl(x+\\frac{b}{2a}\\Bigr)^2-\\frac{b^2}{4a^2}\\Bigr]+c\\\\&=a\\Bigl(x+\\frac{b}{2a}\\Bigr)^2\\\\&\\quad-\\frac{b^2-4ac}{4a}.\\end{aligned}$$
<p>Un carré est toujours $\\ge 0$ : l’équation $f(x)=0$ équivaut à $\\left(x+\\dfrac{b}{2a}\\right)^2=\\dfrac{\\Delta}{4a^2}$, qui a deux, une ou zéro solution selon le signe de $\\Delta$. Enfin $\\left(x+\\dfrac{b}{2a}\\right)^2$ est minimal (égal à $0$) en $x=-\\dfrac{b}{2a}$ : c’est l’abscisse du sommet, et $f$ y vaut $-\\dfrac{\\Delta}{4a}$. ∎</p>
<p><b>Somme et produit des racines.</b> Si $\\Delta\\ge 0$, les racines $x_1$ et $x_2$ vérifient $x_1+x_2=-\\dfrac{b}{a}$ et $x_1x_2=\\dfrac{c}{a}$. En effet la somme vaut $\\dfrac{-2b}{2a}$ et le produit</p>
$$\\frac{(-b)^2-\\Delta}{4a^2}=\\frac{4ac}{4a^2}=\\frac{c}{a}.$$
<p>De plus $ax^2+bx+c=a(x-x_1)(x-x_2)$, ce qui donne le signe du trinôme : signe de $a$ à l’extérieur des racines, signe de $-a$ entre elles.</p>`,
  practice: [
    { q: `<p>Résoudre $x^2-5x+6=0$.</p>`, a: `<p>$\\Delta=25-24=1>0$. $x=\\dfrac{5\\pm 1}{2}$ : <b>$2$ et $3$</b>. (Somme $5$ et produit $6$ : cohérent avec $-\\frac ba$ et $\\frac ca$.)</p>` },
    { q: `<p>L’équation $2x^2+x+3=0$ a-t-elle des solutions réelles ?</p>`, a: `<p>$\\Delta=1-4\\times 2\\times 3=-23<0$ : <b>aucune solution réelle</b>. La parabole est tournée vers le haut ($a>0$) et au-dessus de l’axe.</p>` },
    { q: `<p>Étudier $-x^2+4x-4$ : racines, sommet, signe.</p>`, a: `<p>$\\Delta=16-16=0$ : racine double $x=\\dfrac{-4}{-2}=2$. Forme canonique : $-(x-2)^2$. Sommet $(2\\,;0)$. Le trinôme est $\\le 0$ pour tout $x$, nul seulement en $2$.</p>` },
    { q: `<p>Résoudre l’inéquation $x^2-x-6<0$.</p>`, a: `<p>$\\Delta=1+24=25$, racines $\\dfrac{1\\pm 5}{2}$ : $-2$ et $3$. Comme $a=1>0$, le trinôme est négatif entre les racines : $-2<x<3$ (on factorise : $(x-3)(x+2)$).</p>` },
    { q: `<p>Un rectangle a un périmètre de 20 m. Quelle longueur et quelle largeur donnent l’aire maximale ?</p>`, a: `<p>Si la largeur est $x$, la longueur est $10-x$ ($0<x<10$) et l’aire $A(x)=x(10-x)=-x^2+10x$. Coefficient $a=-1<0$ : maximum au sommet $x=\\dfrac{-10}{-2}=5$, $A(5)=25$. Le rectangle optimal est un <b>carré de 5 m de côté</b>, d’aire <b>25 m²</b>.</p>` }
  ]
} },

{ id: 'nombre-derive', track: 'francais', lab: 'tangent', fr: {
  title: 'Nombre dérivé et tangente', level: 'Première',
  observe: `<p>Choisissez une fonction et un point $x_0$ (point orange). La droite orange passe par ce point et par le point vert d’abscisse $x_0+h$ : c’est une sécante. La droite verte en pointillés est la tangente. Réduisez $h$ peu à peu, en positif puis en négatif.</p>`,
  conjecture: `<ul><li>Quand $h$ devient très petit (positif ou négatif), vers quoi tend la pente de la sécante ?</li><li>Pour $f(x)=x^2$, comparez la pente de la tangente et $x_0$. Quelle formule proposez-vous ?</li><li>Et pour $\\dfrac{x^3}{4}$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Définition.</b> $f$ est dérivable en $a$ si le taux d’accroissement $\\dfrac{f(a+h)-f(a)}{h}$ a une limite finie $f'(a)$ quand $h$ tend vers $0$ ($h\\ne 0$). La tangente en $a$ a pour équation</p>
$$y=f(a)+f'(a)(x-a).$$</div>
<p><b>Exemple.</b> Pour $f(x)=x^2$ :</p>
$$\\begin{aligned}\\frac{(a+h)^2-a^2}{h}&=\\frac{2ah+h^2}{h}\\\\&=2a+h,\\end{aligned}$$
<p>qui tend vers $2a$. Donc $f'(a)=2a$, ce que votre expérience suggérait.</p>
<p><b>Autre exemple.</b> Pour $f(x)=x^3$ :</p>
$$\\begin{aligned}\\frac{(a+h)^3-a^3}{h}&=\\frac{3a^2h+3ah^2+h^3}{h}\\\\&=3a^2+3ah+h^2,\\end{aligned}$$
<p>qui tend vers $3a^2$. Pour $\\dfrac{x^3}{4}$ on obtient donc $\\dfrac{3a^2}{4}$.</p>
<p><b>Sens géométrique.</b> Le taux d’accroissement est la pente de la sécante passant par les points d’abscisses $a$ et $a+h$ ; à la limite, cette sécante devient la tangente, droite qui « épouse » la courbe en $a$. La pente de la tangente mesure la rapidité de variation de $f$ en $a$.</p>`,
  practice: [
    { q: `<p>Pour $f(x)=x^2$, calculer $f'(3)$ et l’équation de la tangente en $3$.</p>`, a: `<p>$f'(3)=2\\times 3=6$, $f(3)=9$. Tangente : $y=9+6(x-3)=6x-9$.</p>` },
    { q: `<p>Calculer par le taux d’accroissement $f'(2)$ pour $f(x)=x^3$.</p>`, a: `<p>Le taux vaut $3\\times 2^2+3\\times 2h+h^2=12+6h+h^2$, qui tend vers $12$ quand $h\\to 0$.</p>` },
    { q: `<p>Équation de la tangente à la courbe de $x^2$ au point d’abscisse $-1$.</p>`, a: `<p>$f'(-1)=-2$ et $f(-1)=1$. Tangente : $y=1-2(x+1)=-2x-1$.</p>` },
    { q: `<p>Pour $f(x)=\\dfrac1x$, calculer $f'(2)$ puis la tangente en $2$.</p>`, a: `<p>$\\dfrac{\\frac{1}{2+h}-\\frac12}{h}=\\dfrac{2-(2+h)}{2(2+h)h}=\\dfrac{-1}{2(2+h)}$, qui tend vers $-\\dfrac14$. Comme $f(2)=\\dfrac12$ : $y=\\dfrac12-\\dfrac14(x-2)=-\\dfrac x4+1$.</p>` },
    { q: `<p>En quel point la tangente à la courbe de $x^2$ est-elle de pente $4$ ?</p>`, a: `<p>$2a=4$ donc $a=2$ : le point est $(2\\,;4)$.</p>` }
  ]
} },

{ id: 'derivee-variations', track: 'francais', lab: 'fr-variations', fr: {
  title: 'Dérivée et variations', level: 'Première',
  observe: `<p>Choisissez une fonction. Le point orange se déplace sur la courbe quand vous changez $x$ ; la droite verte est la tangente en ce point. Parcourez la courbe de gauche à droite en observant la tangente, et lisez le signe de $f'(x)$ sous la figure.</p>`,
  conjecture: `<ul><li>Quand la tangente monte, que dire de $f'$ et du sens de variation de $f$ ? Et quand elle descend ?</li><li>Où se trouvent les sommets de la courbe (maximum ou minimum locaux) par rapport aux points où $f'=0$ ?</li><li>Le fait que $f'(x)=0$ suffit-il à avoir un extremum ? (Comparez avec le signe de $f'$ avant et après.)</li></ul>`,
  formalise: `<div class="thm"><p><b>Dérivées usuelles.</b> $(k)'=0$, $(x)'=1$, $(x^n)'=nx^{n-1}$ ($n$ entier $\\ge 1$), $(u+v)'=u'+v'$, $(ku)'=ku'$.</p></div>
<p><b>Preuve de $(x^n)'$.</b> Par la formule du binôme, $(a+h)^n=a^n+na^{n-1}h+h^2Q(h)$ où $Q$ est un polynôme. Le taux d’accroissement vaut</p>
$$\\frac{(a+h)^n-a^n}{h}=na^{n-1}+hQ(h),$$
<p>qui tend vers $na^{n-1}$. La somme et le produit par une constante se démontrent en écrivant le taux d’accroissement terme à terme. ∎</p>
<div class="thm"><p><b>Théorème (admis).</b> Soit $f$ dérivable sur un intervalle $I$. Si $f'\\ge 0$ sur $I$ et ne s’annule qu’en des points isolés (en particulier si $f'>0$), $f$ est strictement croissante ; si $f'\\le 0$ avec la même condition, strictement décroissante ; si $f'=0$ sur $I$, $f$ est constante. Si $f'$ s’annule en changeant de signe en $a$, $f$ a un extremum local en $a$.</p></div>
<p><b>Idée (non démontrée ici).</b> Le signe de $f'(a)$ est celui de la pente de la tangente, donc celui du taux d’accroissement pour $h$ petit : $f$ monte ou descend localement. Le passage du local au global sur tout l’intervalle demande le théorème des accroissements finis, vu en Terminale.</p>
<p><b>Exemple.</b> $f(x)=x^3-3x$. Alors</p>
$$f'(x)=3x^2-3=3(x-1)(x+1),$$
<p>positive pour $x<-1$ et $x>1$, négative entre $-1$ et $1$. Donc $f$ croît sur $]-\\infty\\,;-1]$, décroît sur $[-1\\,;1]$, croît sur $[1\\,;+\\infty[$ ; maximum local $f(-1)=2$, minimum local $f(1)=-2$. Pour $x^3$ (dérivée $3x^2$, nulle en $0$ mais toujours $\\ge 0$), $f'(0)=0$ sans extremum : il faut un changement de signe.</p>`,
  practice: [
    { q: `<p>Dériver $f(x)=4x^3-2x^2+5x-7$.</p>`, a: `<p>$f'(x)=4\\times 3x^2-2\\times 2x+5=12x^2-4x+5$.</p>` },
    { q: `<p>Étudier les variations de $f(x)=x^2-4x+1$.</p>`, a: `<p>$f'(x)=2x-4$, négatif pour $x<2$, positif pour $x>2$. $f$ décroît sur $]-\\infty\\,;2]$, croît sur $[2\\,;+\\infty[$ ; minimum $f(2)=4-8+1=-3$.</p>` },
    { q: `<p>Étudier les variations de $f(x)=x^3-3x^2$ et donner ses extremums locaux.</p>`, a: `<p>$f'(x)=3x^2-6x=3x(x-2)$ : positive pour $x<0$ et $x>2$, négative sur $]0\\,;2[$. $f$ croît sur $]-\\infty\\,;0]$, décroît sur $[0\\,;2]$, croît sur $[2\\,;+\\infty[$. Maximum local $f(0)=0$, minimum local $f(2)=8-12=-4$.</p>` },
    { q: `<p>On découpe un carré de 12 cm de côté en retirant quatre petits carrés de côté $x$ aux coins pour plier une boîte sans couvercle. Pour quelle valeur de $x$ le volume est-il maximal ?</p>`, a: `<p>La base est un carré de côté $12-2x$ et la hauteur $x$ ($0<x<6$) :</p>
$$\\begin{aligned}V(x)&=x(12-2x)^2\\\\&=4x^3-48x^2+144x.\\end{aligned}$$
<p>$V'(x)=12x^2-96x+144=12(x^2-8x+12)=12(x-2)(x-6)$. Sur $]0\\,;6[$, $V'>0$ avant $2$ et $<0$ après. Le maximum est en $x=2\\ \\text{cm}$ : $V(2)=2\\times 8^2=128\\ \\text{cm}^3$.</p>` },
    { q: `<p>Où la courbe de $f(x)=x^3-3x$ a-t-elle une tangente horizontale ? Donner l’équation de ces tangentes.</p>`, a: `<p>$f'(x)=3x^2-3=0\\iff x=\\pm 1$. Tangentes horizontales : $y=f(1)=-2$ et $y=f(-1)=2$.</p>` }
  ]
} },

{ id: 'suites-arithmetiques-geometriques', track: 'francais', lab: 'fr-suites', fr: {
  title: 'Suites arithmétiques et géométriques', level: 'Première',
  observe: `<p>Chaque barre est un terme $u_n$ d’une suite. Choisissez d’abord « arithmétique » : on <b>ajoute</b> toujours la même raison $r$. Puis « géométrique » : on <b>multiplie</b> toujours par la même raison $q$. Changez $u_0$, la raison et le nombre de termes.</p>`,
  conjecture: `<ul><li>Comment se dessinent les sommets des barres : alignés (droite) ou sur une courbe qui s’emballe ? Selon le type ?</li><li>En géométrique, que se passe-t-il si $q<1$ ? si $q=1$ ?</li><li>Cherchez une formule donnant $u_n$ directement en fonction de $n$, puis la somme $u_0+\\dots+u_n$ (comparez avec l’affichage).</li></ul>`,
  formalise: `<div class="thm"><p><b>Suite arithmétique</b> de raison $r$ : $u_{n+1}=u_n+r$. Alors $u_n=u_0+nr$ et</p>
$$u_0+\\dots+u_n=\\frac{(n+1)(u_0+u_n)}{2}.$$
<p><b>Suite géométrique</b> de raison $q$ : $u_{n+1}=q\\,u_n$. Alors $u_n=u_0q^n$ et, pour $q\\ne 1$,</p>
$$u_0+\\dots+u_n=u_0\\,\\frac{1-q^{n+1}}{1-q}.$$</div>
<p><b>Preuve.</b> Les expressions de $u_n$ s’obtiennent par récurrence : elles sont vraies pour $n=0$, et si $u_n=u_0+nr$, alors $u_{n+1}=u_0+nr+r=u_0+(n+1)r$ ; de même $u_{n+1}=q\\cdot u_0q^n=u_0q^{n+1}$.</p>
<p>Somme arithmétique : soit $S=u_0+u_1+\\dots+u_n$. En l’écrivant à l’envers, $S=u_n+\\dots+u_0$. En additionnant terme à terme, $2S=\\sum_{k=0}^{n}(u_k+u_{n-k})$. Or $u_k+u_{n-k}=2u_0+nr=u_0+u_n$ pour chaque $k$, et il y a $n+1$ termes : $2S=(n+1)(u_0+u_n)$.</p>
<p>Somme géométrique : $T=1+q+\\dots+q^n$. Alors $qT=q+\\dots+q^{n+1}$, donc $T-qT=1-q^{n+1}$ (tous les termes intermédiaires se simplifient), soit</p>
$$T=\\frac{1-q^{n+1}}{1-q}\\quad\\text{si } q\\ne 1.$$
<p>On multiplie par $u_0$. ∎</p>
<p><b>Comportement.</b> Une suite arithmétique croît si $r>0$, décroît si $r<0$ (croissance « linéaire »). Une suite géométrique de premier terme positif croît si $q>1$ (croissance « exponentielle ») et décroît vers $0$ si $0<q<1$.</p>`,
  practice: [
    { q: `<p>Suite arithmétique de premier terme $u_0=3$ et de raison $4$. Calculer $u_{10}$ et $u_0+\\dots+u_{10}$.</p>`, a: `<p>$u_{10}=3+10\\times 4=43$. Somme $=11\\times\\dfrac{3+43}{2}=11\\times 23=253$.</p>` },
    { q: `<p>Suite géométrique de premier terme $u_0=2$ et de raison $3$. Calculer $u_5$ et $u_0+\\dots+u_5$.</p>`, a: `<p>$u_5=2\\times 3^5=2\\times 243=486$. Somme $=2\\times\\dfrac{3^6-1}{3-1}=3^6-1=729-1=728$ (contrôle : $2+6+18+54+162+486=728$).</p>` },
    { q: `<p>Un capital de 100 000 Ar est placé à 5 % par an, intérêts composés. Exprimer le capital $C_n$ après $n$ années, calculer $C_{10}$, puis le nombre d’années nécessaire pour doubler.</p>`, a: `<p>Chaque année on multiplie par $1{,}05$ : $C_n=100\\,000\\times 1{,}05^n$ (suite géométrique de raison $1{,}05$). $C_{10}=100\\,000\\times 1{,}6289\\approx 162\\,889$ Ar. Pour doubler : $1{,}05^n\\ge 2$ ; $1{,}05^{14}\\approx 1{,}980<2$ et $1{,}05^{15}\\approx 2{,}079\\ge 2$, donc <b>15 ans</b>.</p>` },
    { q: `<p>Parmi les suites $5,10,20,40$ ; $5,8,11,14$ ; $2,4,7,11$, lesquelles sont arithmétiques ? géométriques ?</p>`, a: `<p>$5,10,20,40$ : rapports $2,2,2$ → <b>géométrique</b> ($q=2$). $5,8,11,14$ : différences $3,3,3$ → <b>arithmétique</b> ($r=3$). $2,4,7,11$ : différences $2,3,4$ et rapports $2$ ; $1{,}75$ ; $1{,}57$ → <b>ni l’une ni l’autre</b>.</p>` },
    { q: `<p>Une suite arithmétique vérifie $u_3=11$ et $u_7=23$. Déterminer $r$, $u_0$ puis calculer $1+2+\\dots+100$.</p>`, a: `<p>$u_7-u_3=4r=12$, donc $r=3$ ; $u_0=11-3\\times 3=2$. Pour $1+2+\\dots+100$ : suite arithmétique de premier terme $1$, de raison $1$, $100$ termes ($n=99$) : somme $=\\dfrac{100\\times(1+100)}{2}=5\\,050$.</p>` }
  ]
} },

{ id: 'cercle-trigonometrique', track: 'francais', lab: 'fr-cercle', fr: {
  title: 'Cercle trigonométrique : cosinus et sinus', level: 'Première',
  observe: `<p>Le point $M$ parcourt le cercle de rayon $1$. Faites-le tourner avec le curseur ou en le déplaçant. Le trait orange est l’abscisse de $M$, le trait vert son ordonnée. Lisez l’angle en degrés et en radians, ainsi que $\\cos$ et $\\sin$.</p>`,
  conjecture: `<ul><li>Que valent $\\cos$ et $\\sin$ pour $0^\\circ$, $90^\\circ$, $180^\\circ$, $270^\\circ$ ? Et pour $30^\\circ$ ?</li><li>Que vaut toujours $\\cos^2+\\sin^2$ ? Pourquoi ?</li><li>Comparez les valeurs pour $30^\\circ$ et $150^\\circ$, puis pour $30^\\circ$ et $210^\\circ$, puis pour $30^\\circ$ et $330^\\circ$ : quelles symétries observez-vous ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Radian.</b> Un angle de $1$ radian intercepte sur le cercle de rayon $1$ un arc de longueur $1$. Le tour complet ($360^\\circ$) mesure $2\\pi$ rad, donc $180^\\circ=\\pi$ rad et $x$ degrés $=\\dfrac{x\\pi}{180}$ rad.</p></div>
<div class="thm"><p><b>Définition.</b> Si $M$ est le point du cercle trigonométrique (centre $O$, rayon $1$) repéré par l’angle $\\theta$ à partir de l’axe des abscisses, $\\cos\\theta$ est l’abscisse de $M$ et $\\sin\\theta$ son ordonnée. Pour $\\theta$ aigu, on retrouve les définitions du triangle rectangle (hypoténuse $OM=1$).</p></div>
<div class="thm"><p><b>Théorème.</b> Pour tout $\\theta$ : (1) $\\cos^2\\theta+\\sin^2\\theta=1$, $-1\\le\\cos\\theta\\le 1$, $-1\\le\\sin\\theta\\le 1$. (2) $\\cos(-\\theta)=\\cos\\theta$ et $\\sin(-\\theta)=-\\sin\\theta$. (3) $\\cos(\\pi-\\theta)=-\\cos\\theta$ et $\\sin(\\pi-\\theta)=\\sin\\theta$. (4) $\\cos(\\pi+\\theta)=-\\cos\\theta$ et $\\sin(\\pi+\\theta)=-\\sin\\theta$. (5) $\\cos(\\theta+2\\pi)=\\cos\\theta$ et $\\sin(\\theta+2\\pi)=\\sin\\theta$.</p></div>
<p><b>Preuve.</b> (1) $M(\\cos\\theta\\,;\\sin\\theta)$ est à distance $1$ de $O$ : par Pythagore (ou la formule de distance), $\\cos^2\\theta+\\sin^2\\theta=1$ ; chaque carré est $\\le 1$, d’où les encadrements. (2) Le point d’angle $-\\theta$ est le symétrique de $M$ par rapport à l’axe des abscisses : même abscisse, ordonnée opposée. (3) Le point d’angle $\\pi-\\theta$ est le symétrique de $M$ par rapport à l’axe des ordonnées : abscisse opposée, même ordonnée. (4) Le point d’angle $\\pi+\\theta$ est le symétrique de $M$ par rapport à $O$ : les deux coordonnées changent de signe. (5) Un tour complet ramène au même point. ∎</p>
<p><b>Valeurs à connaître</b> (d’après le triangle rectangle) :</p><table><tr><th>$\\theta$</th><th>$0$</th><th>$\\frac{\\pi}{6}$</th><th>$\\frac{\\pi}{4}$</th><th>$\\frac{\\pi}{3}$</th><th>$\\frac{\\pi}{2}$</th></tr><tr><th>$\\cos\\theta$</th><td>$1$</td><td>$\\frac{\\sqrt3}{2}$</td><td>$\\frac{\\sqrt2}{2}$</td><td>$\\frac12$</td><td>$0$</td></tr><tr><th>$\\sin\\theta$</th><td>$0$</td><td>$\\frac12$</td><td>$\\frac{\\sqrt2}{2}$</td><td>$\\frac{\\sqrt3}{2}$</td><td>$1$</td></tr></table>`,
  practice: [
    { q: `<p>Convertir $150^\\circ$ en radians et $\\dfrac{2\\pi}{3}$ rad en degrés.</p>`, a: `<p>$150\\times\\dfrac{\\pi}{180}=\\dfrac{5\\pi}{6}$ rad. $\\dfrac{2\\pi}{3}\\times\\dfrac{180}{\\pi}=120^\\circ$. Donc $150^\\circ=\\dfrac{5\\pi}{6}$.</p>` },
    { q: `<p>Donner $\\cos\\dfrac{5\\pi}{6}$ et $\\sin\\dfrac{5\\pi}{6}$.</p>`, a: `<p>$\\dfrac{5\\pi}{6}=\\pi-\\dfrac{\\pi}{6}$. Par (3) : $\\cos\\dfrac{5\\pi}{6}=-\\cos\\dfrac{\\pi}{6}=-\\dfrac{\\sqrt3}{2}$ et $\\sin\\dfrac{5\\pi}{6}=\\sin\\dfrac{\\pi}{6}=\\dfrac12$.</p>` },
    { q: `<p>On sait que $\\cos x=-\\dfrac35$ avec $x\\in\\left[\\dfrac{\\pi}{2}\\,;\\pi\\right]$. Calculer $\\sin x$.</p>`, a: `<p>$\\sin^2x=1-\\dfrac{9}{25}=\\dfrac{16}{25}$. Sur $\\left[\\frac{\\pi}{2}\\,;\\pi\\right]$, $M$ est au-dessus de l’axe des abscisses, donc $\\sin x\\ge 0$ : $\\sin x=\\dfrac45$.</p>` },
    { q: `<p>Résoudre $\\cos x=\\dfrac12$ dans $[0\\,;2\\pi]$.</p>`, a: `<p>$\\cos\\dfrac{\\pi}{3}=\\dfrac12$. Le symétrique par rapport à l’axe des abscisses donne $\\cos\\left(-\\dfrac{\\pi}{3}\\right)=\\dfrac12$, soit $2\\pi-\\dfrac{\\pi}{3}=\\dfrac{5\\pi}{3}$. Solutions : $\\dfrac{\\pi}{3}$ et $\\dfrac{5\\pi}{3}$.</p>` },
    { q: `<p>Simplifier $\\cos(\\pi-x)+\\cos(\\pi+x)$.</p>`, a: `<p>$\\cos(\\pi-x)=-\\cos x$ et $\\cos(\\pi+x)=-\\cos x$. Somme : $-2\\cos x$.</p>` }
  ]
} },

{ id: 'produit-scalaire', track: 'francais', lab: 'fr-scalaire', fr: {
  title: 'Produit scalaire', level: 'Première',
  observe: `<p>Deux vecteurs $\\vec u$ (orange) et $\\vec v$ (vert) partent de l’origine, dans un repère orthonormé. Déplacez leurs pointes sur les points du quadrillage. Le trait bleu pointillé est le projeté de $\\vec v$ sur la direction de $\\vec u$. Lisez les deux calculs du produit scalaire sous la figure.</p>`,
  conjecture: `<ul><li>Les deux calculs (avec les coordonnées, et avec les normes et l’angle) donnent-ils toujours le même nombre ?</li><li>Que vaut le produit scalaire quand $\\vec u$ et $\\vec v$ sont perpendiculaires ? Quand l’angle est obtus ?</li><li>Comment le signe se lit-il sur le projeté de $\\vec v$ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Définition.</b> Pour deux vecteurs non nuls $\\vec u$ et $\\vec v$ faisant un angle $\\theta$,</p>
$$\\vec u\\cdot\\vec v=\\|\\vec u\\|\\times\\|\\vec v\\|\\times\\cos\\theta.$$
<p>Si l’un des vecteurs est nul, $\\vec u\\cdot\\vec v=0$.</p></div>
<div class="thm"><p><b>Théorème.</b> Dans un repère orthonormé, si $\\vec u(x\\,;y)$ et $\\vec v(x'\\,;y')$, alors $\\vec u\\cdot\\vec v=xx'+yy'$. Conséquences : $\\vec u\\cdot\\vec v=0\\iff\\vec u$ et $\\vec v$ sont orthogonaux (ou l’un est nul) ; $\\vec u\\cdot\\vec u=\\|\\vec u\\|^2$ ; le produit est symétrique, et $(\\vec u+\\vec w)\\cdot\\vec v=\\vec u\\cdot\\vec v+\\vec w\\cdot\\vec v$ (ces deux dernières propriétés se lisent directement sur la formule en coordonnées).</p></div>
<p><b>Preuve.</b> Soit $O$ l’origine, $A(x\\,;y)$ et $B(x'\\,;y')$ les pointes de $\\vec u$ et $\\vec v$. <i>Étape 1 (Al-Kashi).</i> Prenons l’axe $(OA)$ comme axe de référence et soit $H$ le projeté orthogonal de $B$ sur cet axe : $OH=\\|\\vec v\\|\\cos\\theta$ et $HB=\\|\\vec v\\|\\sin\\theta$ (valeurs algébriques, qui couvrent aussi les angles obtus). Le triangle $AHB$ est rectangle en $H$ :</p>
$$\\begin{aligned}AB^2&=(\\|\\vec u\\|-\\|\\vec v\\|\\cos\\theta)^2\\\\&\\quad+\\|\\vec v\\|^2\\sin^2\\theta\\\\&=\\|\\vec u\\|^2-2\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta\\\\&\\quad+\\|\\vec v\\|^2\\end{aligned}$$
<p>(car $\\cos^2\\theta+\\sin^2\\theta=1$).</p>
<p><i>Étape 2 (coordonnées).</i></p>
$$\\begin{aligned}AB^2&=(x'-x)^2+(y'-y)^2\\\\&=(x^2+y^2)+(x'^2+y'^2)\\\\&\\quad-2(xx'+yy')\\\\&=\\|\\vec u\\|^2+\\|\\vec v\\|^2-2(xx'+yy').\\end{aligned}$$
<p>En comparant les deux expressions de $AB^2$ : $-2\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta=-2(xx'+yy')$, donc $\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta=xx'+yy'$. Le cas « orthogonaux » vient de $\\cos\\theta=0\\iff\\theta=90^\\circ$. ∎</p>
<p><b>Lecture géométrique.</b> Si $H$ est le projeté de $B$ sur $(OA)$, alors $\\vec u\\cdot\\vec v=OA\\times OH$ (valeur algébrique) : positif si $\\theta$ est aigu, négatif si $\\theta$ est obtus.</p>`,
  practice: [
    { q: `<p>Calculer $\\vec u\\cdot\\vec v$ pour $\\vec u(3\\,;-2)$ et $\\vec v(4\\,;5)$.</p>`, a: `<p>$3\\times 4+(-2)\\times 5=12-10=2$.</p>` },
    { q: `<p>Déterminer $k$ pour que $\\vec u(2\\,;1)$ et $\\vec v(-1\\,;k)$ soient orthogonaux.</p>`, a: `<p>$\\vec u\\cdot\\vec v=-2+k=0\\iff k=2$.</p>` },
    { q: `<p>Calculer l’angle entre $\\vec u(1\\,;1)$ et $\\vec v(2\\,;0)$.</p>`, a: `<p>$\\vec u\\cdot\\vec v=2$ ; $\\|\\vec u\\|=\\sqrt2$ ; $\\|\\vec v\\|=2$. $\\cos\\theta=\\dfrac{2}{2\\sqrt2}=\\dfrac{\\sqrt2}{2}$, donc $\\theta=45^\\circ$.</p>` },
    { q: `<p>$A(1\\,;1)$, $B(4\\,;2)$, $C(2\\,;5)$. Calculer l’angle en $A$ du triangle $ABC$ (au dixième de degré).</p>`, a: `<p>Vecteurs $\\overrightarrow{AB}(3\\,;1)$ et $\\overrightarrow{AC}(1\\,;4)$. Produit scalaire : $3+4=7$. Normes : $\\sqrt{10}$ et $\\sqrt{17}$. $\\cos A=\\dfrac{7}{\\sqrt{170}}\\approx 0{,}5369$, donc $A\\approx 57{,}5^\\circ$.</p>` },
    { q: `<p>Montrer que les diagonales d’un losange sont perpendiculaires.</p>`, a: `<p>Soit un losange construit sur les vecteurs $\\vec u$ et $\\vec v$ issus d’un même sommet, avec $\\|\\vec u\\|=\\|\\vec v\\|$. Ses diagonales sont portées par $\\vec u+\\vec v$ et $\\vec u-\\vec v$. Or</p>
$$\\begin{aligned}(\\vec u+\\vec v)\\cdot(\\vec u-\\vec v)&=\\vec u\\cdot\\vec u-\\vec v\\cdot\\vec v\\\\&=\\|\\vec u\\|^2-\\|\\vec v\\|^2\\\\&=0.\\end{aligned}$$
<p>Les diagonales sont donc orthogonales. ∎</p>` }
  ]
} },

{ id: 'probabilites-conditionnelles', track: 'francais', lab: 'fr-arbre', fr: {
  title: 'Probabilités conditionnelles', level: 'Première',
  observe: `<p>Le carré a une aire de $1$ : il représente toutes les issues. Il est coupé en deux colonnes, $A$ (largeur $P(A)$) et $\\overline{A}$. Dans chaque colonne, la partie de hauteur $P_A(B)$ (bleue) ou $P_{\\overline{A}}(B)$ (orange) représente l’événement $B$. Les aires donnent les probabilités. Modifiez les trois curseurs et observez $P(B)$ et $P_B(A)$.</p>`,
  conjecture: `<ul><li>Comment calculer l’aire bleue ($A$ et $B$) à partir de $P(A)$ et $P_A(B)$ ?</li><li>Comment obtenir $P(B)$ en ajoutant deux aires ?</li><li>La probabilité de $A$ sachant $B$ est-elle égale à celle de $B$ sachant $A$ ? Essayez $P(A)=0{,}1$ avec $P_A(B)=0{,}9$ et $P_{\\overline{A}}(B)=0{,}3$.</li></ul>`,
  formalise: `<div class="thm"><p><b>Définition.</b> Pour $P(A)>0$, la probabilité de $B$ sachant $A$ est</p>
$$P_A(B)=\\frac{P(A\\cap B)}{P(A)} :$$
<p>la proportion de $A$ qui est aussi dans $B$.</p></div>
<div class="thm"><p><b>Théorème.</b> (1) $P(A\\cap B)=P(A)\\times P_A(B)$. (2) <b>Probabilités totales</b> (si $0<P(A)<1$) : $P(B)=P(A)P_A(B)+P(\\overline{A})P_{\\overline{A}}(B)$. (3) <b>Formule de Bayes</b> : si $P(B)>0$, $P_B(A)=\\dfrac{P(A)P_A(B)}{P(B)}$.</p></div>
<p><b>Preuve.</b> (1) est la définition multipliée par $P(A)$. (2) $B$ est la réunion disjointe de $A\\cap B$ et $\\overline{A}\\cap B$ : $P(B)=P(A\\cap B)+P(\\overline{A}\\cap B)$, on applique (1) à chaque terme. (3) $P_B(A)=\\dfrac{P(A\\cap B)}{P(B)}$ et $P(A\\cap B)=P(A)P_A(B)$. ∎</p>
<p><b>Indépendance.</b> $A$ et $B$ sont indépendants si $P(A\\cap B)=P(A)P(B)$, c’est-à-dire $P_A(B)=P(B)$ : savoir que $A$ est réalisé ne change pas la probabilité de $B$ (dans la figure, les deux hauteurs sont alors égales).</p>
<p><b>Attention.</b> $P_A(B)$ et $P_B(A)$ sont différentes en général ; les confondre est une erreur fréquente (voir l’exercice 1).</p>`,
  practice: [
    { q: `<p>Une maladie touche 1 % d’une population. Un test est positif pour 95 % des malades et, à tort, pour 5 % des personnes saines. Quelle est la probabilité d’être réellement malade quand le test est positif ?</p>`, a: `<p>$M$ : malade, $T$ : test positif. $P(M\\cap T)=0{,}01\\times 0{,}95=0{,}0095$ ; $P(\\overline{M}\\cap T)=0{,}99\\times 0{,}05=0{,}0495$. Probabilités totales : $P(T)=0{,}059$. Bayes : $P_T(M)=\\dfrac{0{,}0095}{0{,}059}\\approx 0{,}161$. Seuls 16 % environ des tests positifs correspondent à un vrai malade, car la maladie est rare.</p>` },
    { q: `<p>Une urne contient 5 boules rouges et 3 vertes. On tire deux boules successivement sans remise. Probabilité d’obtenir deux rouges ?</p>`, a: `<p>Notons $R_1$ (resp. $R_2$) l’événement « la 1ʳᵉ (resp. 2ᵉ) boule est rouge ». $P(R_1)=\\dfrac58$. Sachant cela, il reste 4 rouges sur 7 boules : $P_{R_1}(R_2)=\\dfrac47$. Produit : $\\dfrac58\\times\\dfrac47=\\dfrac{20}{56}=\\dfrac{5}{14}$.</p>` },
    { q: `<p>Dans un lycée, 55 % des élèves sont des filles. 40 % des filles et 30 % des garçons pratiquent un sport. On choisit un élève au hasard. Calculer la probabilité qu’il pratique un sport, puis la probabilité que ce soit une fille sachant qu’il pratique un sport.</p>`, a: `<p>$P(\\text{fille}\\cap\\text{sport})=0{,}55\\times 0{,}4=0{,}22$ ; $P(\\text{garçon}\\cap\\text{sport})=0{,}45\\times 0{,}3=0{,}135$. Total : $P(\\text{sport})=0{,}355$. Bayes : $P_{\\text{sport}}(\\text{fille})=\\dfrac{0{,}22}{0{,}355}=\\dfrac{44}{71}\\approx 0{,}62$.</p>` },
    { q: `<p>Dans chaque cas, les événements $A$ et $B$ sont-ils indépendants ? (a) $P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\\cap B)=0{,}2$. (b) $P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\\cup B)=0{,}6$.</p>`, a: `<p>(a) $0{,}5\\times 0{,}4=0{,}2=P(A\\cap B)$ : <b>indépendants</b>. (b) $P(A\\cap B)=0{,}5+0{,}4-0{,}6=0{,}3\\ne 0{,}2$ : <b>non indépendants</b>.</p>` }
  ]
} },

/* ---------------------------------------------------------------- Terminale */
{ id: 'exponentielle', track: 'francais', lab: 'fr-exp', fr: {
  title: 'La fonction exponentielle', level: 'Terminale',
  observe: `<p>La courbe est celle de $x\\mapsto a^x$. La tangente verte est tracée en $x=0$ (point vert), la tangente orange en $x_0$ (point orange). Les pentes sont calculées numériquement. Faites varier $a$ : pour quelle valeur la pente en $0$ vaut-elle $1$ ? Déplacez aussi $x_0$ et regardez la dernière valeur affichée : pente $\\div\\ a^{x_0}$.</p>`,
  conjecture: `<ul><li>Entre quelles valeurs de $a$ la pente en $0$ passe-t-elle par $1$ ? Donnez un encadrement.</li><li>Que remarquez-vous sur le rapport $\\dfrac{\\text{pente en } x_0}{a^{x_0}}$ quand $x_0$ varie ? À quoi est-il égal ?</li><li>Pour la valeur spéciale de $a$ trouvée, que peut-on dire de la dérivée de $a^x$ ?</li></ul>`,
  formalise: `<p><b>Idée.</b> Pour $f(x)=a^x$ :</p>
$$\\frac{a^{x+h}-a^x}{h}=a^x\\cdot\\frac{a^h-1}{h}.$$
<p>Le second facteur tend vers $f'(0)$ : donc $f'(x)=f'(0)\\cdot f(x)$ (la pente est proportionnelle à la hauteur, ce que vous avez observé). Il existe un nombre $a$, noté $\\mathrm{e}\\approx 2{,}718$, pour lequel $f'(0)=1$ (admis) ; on verra que $\\mathrm{e}=\\exp(1)$.</p>
<div class="thm"><p><b>Définition.</b> La fonction <b>exponentielle</b>, notée $\\exp$ ou $x\\mapsto \\mathrm{e}^x$, est l’unique fonction dérivable sur $\\mathbb{R}$ telle que $f'=f$ et $f(0)=1$ (existence admise).</p></div>
<div class="thm"><p><b>Théorème.</b> (1) Pour tout $x$, $\\exp(x)\\cdot\\exp(-x)=1$ ; en particulier $\\exp$ ne s’annule jamais. (2) $\\exp(x+y)=\\exp(x)\\cdot\\exp(y)$. (3) $\\exp(x)>0$ pour tout $x$, et $\\exp$ est strictement croissante. (4) $\\mathrm{e}^x\\ge 1+x$ pour tout $x$.</p></div>
<p><b>Preuve.</b> (1) Posons $\\varphi(x)=\\exp(x)\\exp(-x)$. Alors</p>
$$\\begin{aligned}\\varphi'(x)&=\\exp(x)\\exp(-x)\\\\&\\quad-\\exp(x)\\exp(-x)\\\\&=0\\end{aligned}$$
<p>(dérivée de $\\exp(-x)$ : $-\\exp(-x)$). Donc $\\varphi$ est constante, égale à $\\varphi(0)=1$.</p>
<p>(2) Fixons $y$ et posons $\\psi(x)=\\dfrac{\\exp(x+y)}{\\exp(y)}$ ($\\exp(y)\\neq 0$ par (1)). Alors $\\psi'=\\psi$ et $\\psi(0)=1$. Montrons l’unicité : si $g'=g$ et $g(0)=1$, posons $k(x)=g(x)\\exp(-x)$ ; $k'=g\\exp(-x)-g\\exp(-x)=0$ donc $k=k(0)=1$, d’où $g(x)=\\dfrac{1}{\\exp(-x)}=\\exp(x)$. Ainsi $\\psi=\\exp$, c’est-à-dire $\\exp(x+y)=\\exp(x)\\exp(y)$.</p>
<p>(3) $\\exp(x)=\\exp\\!\\left(\\frac{x}{2}\\right)^2\\ge 0$ par (2), et $\\neq 0$ par (1) : strictement positive. Comme $\\exp'=\\exp>0$, elle est strictement croissante. (4) Soit $g(x)=\\mathrm{e}^x-1-x$ ; $g'(x)=\\mathrm{e}^x-1$ est négative pour $x<0$ et positive pour $x>0$ ($\\exp$ est croissante et $\\exp(0)=1$). Donc $g$ admet un minimum en $0$ : $g(0)=0$, et $g\\ge 0$. $\\blacksquare$ (La droite d’équation $y=1+x$, tangente à la courbe en $0$, reste sous la courbe.)</p>
<p><b>Notation.</b> Posons $\\mathrm{e}=\\exp(1)$. De (2) on tire $\\exp(n)=\\mathrm{e}^n$ pour tout entier $n$ : on note donc $\\mathrm{e}^x$ pour tout réel $x$, avec les règles</p>
$$\\begin{aligned}\\mathrm{e}^{x+y}&=\\mathrm{e}^x\\mathrm{e}^y,\\\\ \\mathrm{e}^{-x}&=\\frac{1}{\\mathrm{e}^x},\\\\ (\\mathrm{e}^x)^n&=\\mathrm{e}^{nx}.\\end{aligned}$$`,
  practice: [
    { q: `<p>Simplifier $\\dfrac{\\mathrm{e}^{2x}\\times\\mathrm{e}^{-x}}{\\mathrm{e}^{x+1}}$.</p>`, a: `<p>$\\mathrm{e}^{2x-x-(x+1)}=\\mathrm{e}^{-1}=\\dfrac{1}{\\mathrm{e}}$.</p>` },
    { q: `<p>Étudier les variations de $f(x)=x\\mathrm{e}^x$.</p>`, a: `<p>Produit : $f'(x)=1\\cdot\\mathrm{e}^x+x\\mathrm{e}^x=(1+x)\\mathrm{e}^x$. Comme $\\mathrm{e}^x>0$, le signe est celui de $1+x$ : $f$ décroît sur $]-\\infty\\,;-1]$, croît sur $[-1\\,;+\\infty[$, avec un minimum $f(-1)=-\\dfrac{1}{\\mathrm{e}}\\approx -0{,}37$.</p>` },
    { q: `<p>Résoudre $\\mathrm{e}^{2x}=\\mathrm{e}^{x+3}$ puis $\\mathrm{e}^x>1$.</p>`, a: `<p>$\\exp$ est strictement croissante donc injective : $2x=x+3$, soit $x=3$. De même $\\mathrm{e}^x>\\mathrm{e}^0\\iff x>0$ : l’ensemble des solutions est $]0\\,;+\\infty[$.</p>` },
    { q: `<p>Montrer que pour tout réel $x$, $\\mathrm{e}^x+\\mathrm{e}^{-x}\\ge 2$.</p>`, a: `<p>Posons $t=\\mathrm{e}^x>0$. Alors $t+\\dfrac{1}{t}-2=\\dfrac{(t-1)^2}{t}\\ge 0$ (carré sur positif). Donc $t+\\dfrac1t\\ge 2$, avec égalité si $t=1$, c’est-à-dire $x=0$. $\\blacksquare$</p>` }
  ]
} },

{ id: 'logarithme-neperien', track: 'francais', lab: 'fr-log', fr: {
  title: 'Le logarithme népérien', level: 'Terminale',
  observe: `<p>La courbe bleue est celle de $\\exp$, la courbe orange celle de $\\ln$. Déplacez le curseur $x$ : le point $P$ (orange) est sur la courbe de $\\exp$, le point $Q$ (vert) a les coordonnées échangées. Repérez la droite en pointillés $y=x$.</p>`,
  conjecture: `<ul><li>Quelle transformation du plan fait passer de $P$ à $Q$ ? Sur quelle courbe se trouve $Q$ ?</li><li>Que valent $\\ln(1)$ et $\\ln(\\mathrm{e})$ ? Pourquoi la courbe de $\\ln$ n’existe-t-elle que pour $x>0$ ?</li><li>Comment $\\ln$ transforme-t-il une multiplication ? Testez avec $2$, $3$ et $6$.</li></ul>`,
  formalise: `<div class="thm"><p><b>Définition.</b> $\\exp$ est continue et strictement croissante sur $\\mathbb{R}$, à valeurs dans $]0\\,;+\\infty[$ (admis). Donc pour tout $x>0$, l’équation $\\mathrm{e}^y=x$ a une unique solution, notée $\\ln x$. Ainsi $\\mathrm{e}^{\\ln x}=x$ pour $x>0$ et $\\ln(\\mathrm{e}^y)=y$ pour tout réel $y$. La courbe de $\\ln$ est la symétrique de celle de $\\exp$ par rapport à la droite $y=x$.</p></div>
<div class="thm"><p><b>Théorème.</b> Pour $a,b>0$ et $n$ entier : (1) $\\ln 1=0$, $\\ln\\mathrm{e}=1$ ; (2) $\\ln(ab)=\\ln a+\\ln b$ ; (3) $\\ln\\dfrac1a=-\\ln a$ et $\\ln\\dfrac ab=\\ln a-\\ln b$ ; (4) $\\ln(a^n)=n\\ln a$ ; (5) $\\ln$ est strictement croissante sur $]0\\,;+\\infty[$ et dérivable, avec $\\ln'(x)=\\dfrac1x$.</p></div>
<p><b>Preuve.</b> (1) $\\mathrm{e}^0=1$ et $\\mathrm{e}^1=\\mathrm{e}$. (2) $\\mathrm{e}^{\\ln a+\\ln b}=\\mathrm{e}^{\\ln a}\\cdot\\mathrm{e}^{\\ln b}=ab$, donc $\\ln a+\\ln b$ est le nombre dont l’exponentielle est $ab$ : c’est $\\ln(ab)$. (3) $\\ln a+\\ln\\dfrac1a=\\ln 1=0$ ; puis $\\dfrac ab=a\\times\\dfrac1b$. (4) $\\mathrm{e}^{n\\ln a}=(\\mathrm{e}^{\\ln a})^n=a^n$. (5) $\\ln$ est la réciproque de la fonction croissante $\\exp$ : elle est croissante. On admet qu’elle est dérivable ; en dérivant $\\ln(\\mathrm{e}^x)=x$ :</p>
$$\\ln'(\\mathrm{e}^x)\\times\\mathrm{e}^x=1,$$
<p>soit, pour $t=\\mathrm{e}^x>0$, $\\ln'(t)=\\dfrac1t$. $\\blacksquare$</p>
<p><b>Usage.</b> Le logarithme ramène les produits à des sommes et permet de résoudre des équations où l’inconnue est en exposant : $a^n\\ge c\\iff n\\ln a\\ge\\ln c$.</p>`,
  practice: [
    { q: `<p>Simplifier $\\ln 8-3\\ln 2$ et $\\ln(\\mathrm{e}^5)$.</p>`, a: `<p>$\\ln 8=\\ln 2^3=3\\ln 2$, donc $\\ln 8-3\\ln 2=0$. $\\ln(\\mathrm{e}^5)=5$.</p>` },
    { q: `<p>Résoudre $\\mathrm{e}^x=7$ puis $2\\mathrm{e}^x-3=5$.</p>`, a: `<p>$\\mathrm{e}^x=7\\iff x=\\ln 7\\approx 1{,}946$. $2\\mathrm{e}^x=8\\iff\\mathrm{e}^x=4\\iff x=\\ln 4=2\\ln 2\\approx 1{,}386$.</p>` },
    { q: `<p>Résoudre $\\ln(x-1)+\\ln(x+1)=\\ln 15$.</p>`, a: `<p>Domaine : $x>1$. L’équation devient $\\ln\\big((x-1)(x+1)\\big)=\\ln 15$, donc $x^2-1=15$ ($\\ln$ injective), $x^2=16$, $x=4$ ou $-4$. Seule $x=4$ est dans le domaine ($\\ln 3+\\ln 5=\\ln 15$ ✓).</p>` },
    { q: `<p>Un capital placé à 5 % par an est multiplié par $1{,}05^n$ au bout de $n$ années. À partir de combien d’années a-t-il doublé ?</p>`, a: `<p>$1{,}05^n\\ge 2\\iff n\\ln 1{,}05\\ge\\ln 2\\iff n\\ge\\dfrac{\\ln 2}{\\ln 1{,}05}\\approx\\dfrac{0{,}6931}{0{,}04879}\\approx 14{,}21$ (on divise par $\\ln 1{,}05>0$). Le plus petit entier convenable est <b>15 ans</b>.</p>` },
    { q: `<p>Dériver $f(x)=x\\ln x-x$ sur $]0\\,;+\\infty[$.</p>`, a: `<p>$f'(x)=1\\cdot\\ln x+x\\cdot\\dfrac1x-1=\\ln x+1-1=\\ln x$. Ainsi $f$ décroît sur $]0\\,;1]$ et croît sur $[1\\,;+\\infty[$, minimum $f(1)=-1$.</p>` }
  ]
} }

];

/* ---------------------------------------------------------------- English versions */
const EN = {

'proportionnalite-pourcentages': {
  title: 'Proportionality and percentages', level: 'Year 8 → Year 11 (Cinquième → Seconde)',
  observe: `<p>The blue bar shows an initial value $V$ (a price, a population…). The orange bar shows the value after a change of $t$ %. Vary $V$, then the rate $t$, first positive (increase) then negative (decrease).</p><p>Look at the <b>multiplier</b> $k$ and, at the far right of the result line, the rate that would be needed to <b>get back</b> to the starting value.</p>`,
  conjecture: `<ul><li>How can you go from $V$ to the final value with a single multiplication? What is $k$ for $+20$ %? for $-30$ %?</li><li>Choose $+25$ %: what rate takes you back to $V$? Is it $-25$ %? Also try $+100$ %.</li><li>Does a 20 % increase followed by a 20 % decrease bring you back to the starting value?</li></ul>`,
  formalise: `<div class="thm"><p><b>Definition.</b> Two quantities are <b>proportional</b> if there is a number $k$ (the constant of proportionality) such that $y=k\\cdot x$ for all values. The table is then “multiplicative”: you go from one row to the next by multiplying by $k$, and the graph is a straight line through the origin.</p></div>
<div class="thm"><p><b>Theorem.</b> Increasing a value $V$ by $t$ % means multiplying it by $k=1+\\dfrac{t}{100}$. Decreasing it by $t$ % means multiplying it by $k=1-\\dfrac{t}{100}$. Two successive changes with multipliers $k_1$ and $k_2$ are equivalent to a single one with multiplier $k_1\\times k_2$. The “reverse” change (which returns to $V$) has multiplier $\\dfrac1k$ (provided $k\\ne 0$, i.e. the change is not a $100$ % decrease). When the initial value is non-zero, the rate of change is</p>
$$\\frac{V_{\\text{final}}-V_{\\text{initial}}}{V_{\\text{initial}}}.$$</div>
<p><b>Proof.</b> Taking $t$ % of $V$ means computing $\\dfrac{t}{100}V$. After an increase the value is</p>
$$V+\\frac{t}{100}V=V\\left(1+\\frac{t}{100}\\right).$$
<p>After a decrease it is $V-\\dfrac{t}{100}V=V\\left(1-\\dfrac{t}{100}\\right)$. If we first multiply by $k_1$ and then by $k_2$, we get $(Vk_1)k_2=V(k_1k_2)$. Finally, to return to $V$ from $Vk$ we must multiply by the number $r$ such that $Vk\\cdot r=V$, so $r=\\dfrac1k$. The rate of change comes from $V_{\\text{final}}=V\\left(1+\\dfrac{t}{100}\\right)$, that is $\\dfrac{t}{100}=\\dfrac{V_{\\text{final}}-V}{V}$. ∎</p>
<p><b>Consequence.</b> $+20$ % then $-20$ %: $1.2\\times 0.8=0.96$, an overall decrease of 4 %. To cancel $+25$ % we need $\\dfrac{1}{1.25}=0.8$: a decrease of 20 %, not 25 %.</p>`,
  practice: [
    { q: `<p>3 kg of rice cost 7,500 Ar. How much do 5 kg cost? How many kilograms can be bought with 20,000 Ar?</p>`,
      a: `<p>One kilogram costs $7{,}500\\div 3=2{,}500$ Ar, so $y=2{,}500\\,x$. For 5 kg: $5\\times 2{,}500=12{,}500$ Ar. With 20,000 Ar: $20{,}000\\div 2{,}500=8$ kg.</p>` },
    { q: `<p>An item costs 15,000 Ar. In a sale, a 30 % discount is applied. What is the new price?</p>`,
      a: `<p>Multiplier: $1-\\dfrac{30}{100}=0.7$. Price: $15{,}000\\times 0.7=10{,}500$ Ar (check: 30 % of $15{,}000=4{,}500$ and $15{,}000-4{,}500=10{,}500$).</p>` },
    { q: `<p>A price goes from 8,000 Ar to 9,200 Ar. What is the rate of change?</p>`,
      a: `<p>$\\dfrac{9{,}200-8{,}000}{8{,}000}=\\dfrac{1{,}200}{8{,}000}=0.15$, that is an <b>increase of 15 %</b> (multiplier $1.15$: $8{,}000\\times 1.15=9{,}200$).</p>` },
    { q: `<p>A price rises by 10 % and then falls by 10 %. What is the overall effect? What is the final price if the initial price is 20,000 Ar?</p>`,
      a: `<p>Overall multiplier: $1.1\\times 0.9=0.99$, that is <b>a decrease of 1 %</b>. Final price: $20{,}000\\times 0.99=19{,}800$ Ar.</p>` },
    { q: `<p>After a 20 % decrease, an object costs 24,000 Ar. What was its price before the decrease? What increase would restore that price?</p>`,
      a: `<p>If $P$ is the initial price, $0.8P=24{,}000$ so $P=24{,}000\\div 0.8=30{,}000$ Ar. To go back we multiply by $\\dfrac{1}{0.8}=1.25$: <b>an increase of 25 %</b> ($24{,}000\\times 1.25=30{,}000$).</p>` }
  ]
},

'equations-premier-degre': {
  title: 'First-degree equations', level: 'Year 9 (Quatrième)',
  observe: `<p>Each side of the equation $ax+b=cx+d$ is drawn as a line: blue for the left side, orange for the right side. A value of $x$ is a solution if both sides have the same value, that is, if the two lines are at the same height at that $x$. The green point marks that place.</p><p>Change $a$, $b$, $c$, $d$ and read the solution steps under the figure.</p>`,
  conjecture: `<ul><li>How can you work out the $x$-coordinate of the green point from $a$, $b$, $c$, $d$? Test your formula on three examples.</li><li>What happens when $a=c$? Find a situation with no solution and a situation with infinitely many solutions.</li><li>Which operation may you perform on both sides of the “$=$” sign without changing the solution?</li></ul>`,
  formalise: `<div class="thm"><p><b>Equivalence principle.</b> The set of solutions of an equation does not change if you <b>add</b> (or subtract) the same number on both sides, or if you <b>multiply</b> (or divide) both sides by the same <b>non-zero</b> number.</p></div>
<div class="thm"><p><b>Theorem.</b> Consider the equation $ax+b=cx+d$.<br>• If $a\\ne c$, it has exactly one solution: $x=\\dfrac{d-b}{a-c}$.<br>• If $a=c$ and $b\\ne d$, it has no solution.<br>• If $a=c$ and $b=d$, every number is a solution.</p></div>
<p><b>Proof.</b> Subtracting $cx+b$ from both sides:</p>
$$\\begin{aligned}ax+b=cx+d&\\iff\\\\(a-c)x&=d-b.\\end{aligned}$$
<p>If $a-c\\ne 0$, we divide by this non-zero number: $x=\\dfrac{d-b}{a-c}$, and every step is an equivalence, so this is the only solution. If $a=c$, the equation becomes $0\\cdot x=d-b$, that is $0=d-b$: false if $b\\ne d$ (no solution), true for every $x$ if $b=d$. ∎</p>
<p><b>Link with the figure.</b> The lines have slopes $a$ and $c$. If the slopes differ, they meet in a single point; if they are equal, the lines are parallel (no common point) or identical.</p>`,
  practice: [
    { q: `<p>Solve $3x+5=20$.</p>`, a: `<p>$3x=20-5=15$, so $x=\\dfrac{15}{3}=5$. Check: $3\\times 5+5=20$ ✓.</p>` },
    { q: `<p>Solve $5x-7=2x+11$.</p>`, a: `<p>Subtract $2x$ and add $7$: $3x=18$, so $x=6$. Check: $5\\times 6-7=23$ and $2\\times 6+11=23$ ✓.</p>` },
    { q: `<p>Solve $2(x-3)=4x+1$.</p>`, a: `<p>Expand: $2x-6=4x+1$, so $-7=2x$, hence $x=-\\dfrac72$. Check: $2(-3.5-3)=-13$ and $4\\times(-3.5)+1=-13$ ✓.</p>` },
    { q: `<p>Two taxis charge: A, 2,000 Ar base fare plus 500 Ar per km; B, 1,000 Ar plus 700 Ar per km. For what distance are the two prices equal?</p>`, a: `<p>For $x$ km: $2{,}000+500x=1{,}000+700x$, so $1{,}000=200x$, that is $x=5$ km (price: 4,500 Ar each).</p>` },
    { q: `<p>Solve $\\dfrac{x+1}{2}=\\dfrac{2x-1}{3}$.</p>`, a: `<p>Multiply both sides by $6$: $3(x+1)=2(2x-1)$, that is $3x+3=4x-2$, so $x=5$. Check: $\\dfrac62=3$ and $\\dfrac93=3$ ✓.</p>` }
  ]
},

'thales': {
  title: 'Thales’ theorem', level: 'Year 9 (Quatrième)',
  observe: `<p>Triangle $ABC$ is fixed. Point $M$ moves on $[AB]$ and point $N$ on $[AC]$ so that $(MN)$ stays parallel to $(BC)$. Move $M$, then also change the position of $A$ to deform the triangle. Read the lengths and the three ratios under the figure.</p>`,
  conjecture: `<ul><li>What do you notice about the three ratios $\\dfrac{AM}{AB}$, $\\dfrac{AN}{AC}$ and $\\dfrac{MN}{BC}$?</li><li>Does this depend on the shape of the triangle? on the position of $M$?</li><li>If you know $AM$, $AB$ and $BC$, how can you compute $MN$?</li></ul>`,
  formalise: `<div class="thm"><p><b>Thales’ theorem.</b> Let $ABC$ be a non-degenerate triangle, $M$ a point of $[AB]$ and $N$ a point of $[AC]$, both different from $A$. If $(MN)$ is parallel to $(BC)$, then</p>
$$\\frac{AM}{AB}=\\frac{AN}{AC}=\\frac{MN}{BC}.$$</div>
<div class="thm"><p><b>Converse.</b> If $ABC$ is a non-degenerate triangle, $M\\in[AB]$ and $N\\in[AC]$ are different from $A$ and $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$, then $(MN)\\parallel(BC)$.</p></div>
<p><b>Proof (by areas).</b> Write $\\mathcal{A}(\\cdot)$ for the area of a triangle. Triangles $MBN$ and $MCN$ have the same base $[MN]$ and the same height (the distance between the parallels $(MN)$ and $(BC)$), so $\\mathcal{A}(MBN)=\\mathcal{A}(MCN)$. Now $\\mathcal{A}(ABN)=\\mathcal{A}(AMN)+\\mathcal{A}(MBN)$ and $\\mathcal{A}(ACM)=\\mathcal{A}(AMN)+\\mathcal{A}(MCN)$: these two areas are equal.</p>
<p>Triangles $AMN$ and $ABN$ share the vertex $N$ and their bases $[AM]$ and $[AB]$ lie on the same line: they have the same height, so $\\dfrac{\\mathcal{A}(AMN)}{\\mathcal{A}(ABN)}=\\dfrac{AM}{AB}$. Similarly $\\dfrac{\\mathcal{A}(AMN)}{\\mathcal{A}(ACM)}=\\dfrac{AN}{AC}$. Since $\\mathcal{A}(ABN)=\\mathcal{A}(ACM)$, we get $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$.</p>
<p>For the third ratio, draw through $N$ the parallel to $(AB)$; it meets $[BC]$ at $P$. Quadrilateral $MNPB$ has its opposite sides parallel: it is a parallelogram, so $MN=BP$. The previous result, applied to triangle $CAB$ and the parallel $(NP)$ to $(AB)$, gives $\\dfrac{CN}{CA}=\\dfrac{CP}{CB}$. Then</p>
$$\\frac{BP}{BC}=1-\\frac{CP}{CB}=1-\\frac{CN}{CA}=\\frac{AN}{AC},$$
<p>and therefore $\\dfrac{MN}{BC}=\\dfrac{AN}{AC}$. ∎</p>
<p><b>Proof of the converse.</b> Let $N'$ be the point of $[AC]$ such that $(MN')\\parallel(BC)$. By Thales, $\\dfrac{AN'}{AC}=\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$, so $AN'=AN$; since $N$ and $N'$ are both on $[AC]$ at the same distance from $A$, they coincide. ∎</p>`,
  practice: [
    { q: `<p>$(MN)\\parallel(BC)$, $AM=3$, $AB=5$, $BC=7.5$ and $AC=10$. Find $MN$ and $AN$.</p>`,
      a: `<p>Thales: $\\dfrac35=\\dfrac{AN}{10}=\\dfrac{MN}{7.5}$. So $MN=7.5\\times\\dfrac35=4.5$ and $AN=10\\times\\dfrac35=6$.</p>` },
    { q: `<p>$M\\in[AB]$, $N\\in[AC]$, $AM=4$, $AB=6$, $AN=5$, $AC=7.5$. Are the lines $(MN)$ and $(BC)$ parallel? What if $AN=6$?</p>`,
      a: `<p>$\\dfrac46=\\dfrac23$ and $\\dfrac{5}{7.5}=\\dfrac23$: the ratios are equal and the points are on the sides, so by the converse $(MN)\\parallel(BC)$. With $AN=6$: $\\dfrac{6}{7.5}=0.8\\ne\\dfrac23$, so <b>$(MN)$ is not parallel to $(BC)$</b> (if it were, Thales would force equality).</p>` },
    { q: `<p>A 1.5 m stick planted vertically casts a 2 m shadow at the same moment as a tree casts a 14 m shadow. How tall is the tree?</p>`,
      a: `<p>The sun’s rays are parallel: we have two nested right triangles in Thales’ configuration. So $\\dfrac{1.5}{h}=\\dfrac{2}{14}$, hence $h=\\dfrac{1.5\\times 14}{2}=10.5$ m.</p>` },
    { q: `<p>Lines $(AD)$ and $(BC)$ meet at $O$, with $(AB)\\parallel(CD)$. We are given $OA=4$, $OD=10$, $OB=3$ and $AB=5$. Find $OC$ and $CD$.</p>`,
      a: `<p>Thales (“butterfly” configuration): $\\dfrac{OA}{OD}=\\dfrac{OB}{OC}=\\dfrac{AB}{DC}$, that is $\\dfrac{4}{10}=\\dfrac{3}{OC}=\\dfrac{5}{DC}$. So $OC=\\dfrac{3\\times 10}{4}=7.5$ and $CD=\\dfrac{5\\times 10}{4}=12.5$.</p>` }
  ]
},

'pythagore': {
  title: 'Pythagoras’ theorem', level: 'Year 9 (Quatrième)',
  observe: `<p>Move the sliders $a$ and $b$: these are the sides around the right angle. Three squares are built on the three sides of the triangle. Read the areas displayed under the figure.</p>`,
  conjecture: `<ul><li>Compare the area of the big square ($c^2$) with those of the two small ones ($a^2$ and $b^2$). What do you notice?</li><li>Is it true for all values of $a$ and $b$? Try $a=b$, then a very small side.</li><li>Write your conjecture in one sentence.</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> In a right triangle whose sides around the right angle measure $a$ and $b$ and whose hypotenuse is $c$:</p>
$$a^2+b^2=c^2.$$</div>
<p><b>Proof.</b> Take a big square of side $a+b$ (area $(a+b)^2$). It can be cut up in two ways.</p>
<p>① Place four copies of the triangle in the corners so that their hypotenuses form a quadrilateral in the middle. Its four sides measure $c$, and its angles equal $180^\\circ-(\\alpha+\\beta)=180^\\circ-90^\\circ=90^\\circ$ (because the two acute angles of a right triangle add up to $90^\\circ$): it is a square of area $c^2$.</p>
<p>② Place the same four triangles as two $a\\times b$ rectangles; what remains is two squares, of sides $a$ and $b$.</p>
<p>In both cases, the same area $4\\cdot\\dfrac{ab}{2}=2ab$ has been removed from the big square. So what is left is equal: $c^2=a^2+b^2$. In calculation form:</p>
$$\\begin{aligned}(a+b)^2&=2ab+c^2\\\\(a+b)^2&=a^2+2ab+b^2.\\quad\\blacksquare\\end{aligned}$$
<div class="thm"><p><b>Converse.</b> If, in a triangle, the square of one side equals the sum of the squares of the other two, then the triangle is right-angled (the right angle is opposite the longest side).</p></div>
<p><b>Proof.</b> Let $ABC$ satisfy $AB^2+AC^2=BC^2$. Construct a triangle $A'B'C'$ with a right angle at $A'$, $A'B'=AB$ and $A'C'=AC$. By the theorem, $B'C'^2=AB^2+AC^2=BC^2$, so $B'C'=BC$. The two triangles have all three sides equal: they are congruent, so $ABC$ has a right angle at $A$. ∎</p>`,
  practice: [
    { q: `<p>A right triangle has sides of 6 cm and 8 cm around the right angle. Find the hypotenuse.</p>`, a: `<p>$c^2=36+64=100$, so $c=10$ cm.</p>` },
    { q: `<p>A right triangle has a hypotenuse of 13 cm and one side of 5 cm. Find the other side.</p>`, a: `<p>$b^2=13^2-5^2=169-25=144$, so $b=12$ cm.</p>` },
    { q: `<p>Is a triangle with sides $7$, $24$ and $25$ right-angled? And a triangle with sides $5$, $6$ and $8$?</p>`, a: `<p>$7^2+24^2=49+576=625=25^2$: <b>yes</b>, it is right-angled (converse). $5^2+6^2=61\\ne 64=8^2$: <b>no</b>.</p>` },
    { q: `<p>A 5 m ladder leans against a vertical wall, its foot 1.4 m from the wall. How high up the wall does it reach?</p>`, a: `<p>The wall, the ground and the ladder form a right triangle with hypotenuse $5$. Height $h$: $h^2=25-1.96=23.04$, so $h=4.8$ m (since $4.8^2=23.04$).</p>` },
    { q: `<p>Find the diagonal of a rectangle measuring 9 m by 12 m.</p>`, a: `<p>The diagonal is the hypotenuse of a right triangle with sides $9$ and $12$: $d^2=81+144=225$, so $d=15$ m.</p>` }
  ]
},

'fonctions-affines': {
  title: 'Linear functions and straight lines', level: 'Year 10 (Troisième)',
  observe: `<p>The line is the graph of $f(x)=mx+p$. The orange point is the point with $x=0$; the green point is the one with $x=\\Delta x$. The triangle drawn between them shows by how much $f$ changes when $x$ increases by $\\Delta x$.</p><p>Vary $m$, $p$, then $\\Delta x$ and read the ratio displayed.</p>`,
  conjecture: `<ul><li>What does $p$ represent on the graph? And $m$?</li><li>Does the ratio $\\dfrac{\\text{increase of } f}{\\text{increase of } x}$ change when you modify $\\Delta x$? Which number does it coincide with?</li><li>What is the direction of variation of $f$ according to the sign of $m$?</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> Let $f(x)=mx+p$. For all numbers $x_1\\ne x_2$, $f(x_2)-f(x_1)=m(x_2-x_1)$, so</p>
$$m=\\frac{f(x_2)-f(x_1)}{x_2-x_1}.$$
<p>The graph is a line of slope $m$ that crosses the $y$-axis at $p$. If $m>0$, $f$ is increasing; if $m<0$, it is decreasing; if $m=0$, it is constant.</p></div>
<p><b>Proof.</b> $f(x_2)-f(x_1)=(mx_2+p)-(mx_1+p)=m(x_2-x_1)$. The ratio therefore does not depend on the chosen points: all the “slope triangles” are similar, which means the points are aligned. At $x=0$, $f(0)=p$. If $x_2>x_1$, the sign of $f(x_2)-f(x_1)=m(x_2-x_1)$ is that of $m$, which gives the direction of variation. ∎</p>
<p><b>Method.</b> To find the linear function whose graph passes through $A(x_A\\,;y_A)$ and $B(x_B\\,;y_B)$ with $x_A\\ne x_B$: $m=\\dfrac{y_B-y_A}{x_B-x_A}$, then $p=y_A-m\\,x_A$.</p>`,
  practice: [
    { q: `<p>Let $f(x)=-2x+5$. Find $f(3)$ and the preimage of $9$.</p>`, a: `<p>$f(3)=-6+5=-1$. Preimage of $9$: $-2x+5=9\\iff -2x=4\\iff x=-2$ (check: $f(-2)=4+5=9$).</p>` },
    { q: `<p>Find the linear function whose graph passes through $A(1\\,;3)$ and $B(4\\,;9)$.</p>`, a: `<p>$m=\\dfrac{9-3}{4-1}=2$; $p=3-2\\times 1=1$. So $f(x)=2x+1$. Check: $f(4)=9$ ✓.</p>` },
    { q: `<p>A 24 cm candle burns down by 2 cm per hour. Express its height $h(t)$ as a function of time $t$ (in hours). After how long is it used up? What is its height after 5 h?</p>`, a: `<p>$h(t)=24-2t$ ($m=-2$: decreasing function). $h(5)=14\\ \\text{cm}$. $h(t)=0\\iff t=12\\ \\text{h}$.</p>` },
    { q: `<p>Find by calculation the intersection point of the lines $y=2x+1$ and $y=-x+7$.</p>`, a: `<p>$2x+1=-x+7\\iff 3x=6\\iff x=2$, then $y=2\\times 2+1=5$. The point is $(2\\,;5)$; check: $-2+7=5$ ✓.</p>` },
    { q: `<p>Are the points $A(1\\,;2)$, $B(3\\,;8)$ and $C(6\\,;17)$ collinear?</p>`, a: `<p>Slope of $(AB)$: $\\dfrac{8-2}{3-1}=3$. Slope of $(AC)$: $\\dfrac{17-2}{6-1}=3$. The slopes are equal: <b>the points are collinear</b> (they lie on $y=3x-1$).</p>` }
  ]
},

'trigonometrie-triangle-rectangle': {
  title: 'Right-triangle trigonometry', level: 'Year 10 (Troisième)',
  observe: `<p>Triangle $ABC$ has a right angle at $B$. The side opposite angle $A$ is $[BC]$, the adjacent side is $[AB]$. Vary angle $A$, then the length of the hypotenuse. Read the three ratios under the figure.</p>`,
  conjecture: `<ul><li>When you change only the size of the triangle (the hypotenuse), which ratios change? which do not?</li><li>For which angle is opposite $=$ adjacent? What are $\\sin$ and $\\cos$ then?</li><li>What relation seems to link $\\sin^2A$ and $\\cos^2A$ (add them with a calculator)?</li></ul>`,
  formalise: `<div class="thm"><p><b>Definitions.</b> In a right triangle, for an acute angle $A$:</p>
$$\\begin{aligned}\\cos A&=\\frac{\\text{adjacent}}{\\text{hypotenuse}},\\\\ \\sin A&=\\frac{\\text{opposite}}{\\text{hypotenuse}},\\\\ \\tan A&=\\frac{\\text{opposite}}{\\text{adjacent}}.\\end{aligned}$$</div>
<div class="thm"><p><b>Theorem.</b> (1) These ratios depend only on the angle $A$, not on the size of the triangle. (2) $\\tan A=\\dfrac{\\sin A}{\\cos A}$. (3) $\\cos^2A+\\sin^2A=1$.</p></div>
<p><b>Proof.</b> (1) Let $ABC$ and $AB'C'$ be two right triangles with the same angle $A$; place them with $B'$ on $[AB]$ and $C'$ on $[AC]$. Lines $(B'C')$ and $(BC)$ are both perpendicular to $(AB)$, hence parallel, and Thales gives</p>
$$\\frac{AB'}{AB}=\\frac{AC'}{AC}=\\frac{B'C'}{BC}.$$
<p>Swapping terms: $\\dfrac{AB'}{AC'}=\\dfrac{AB}{AC}$, $\\dfrac{B'C'}{AC'}=\\dfrac{BC}{AC}$, etc.</p>
<p>(2) With $o$ the opposite, $a$ the adjacent, $h$ the hypotenuse: $\\dfrac{o/h}{a/h}=\\dfrac{o}{a}$. (3) $\\left(\\dfrac ah\\right)^2+\\left(\\dfrac oh\\right)^2=\\dfrac{a^2+o^2}{h^2}=\\dfrac{h^2}{h^2}=1$ by Pythagoras’ theorem. ∎</p>
<p><b>Exact values.</b> An equilateral triangle of side $2$ has height $\\sqrt{4-1}=\\sqrt3$; it splits into two right triangles with sides $1$, $\\sqrt3$, $2$ and angles of $30^\\circ$ and $60^\\circ$. Hence $\\sin 30^\\circ=\\cos 60^\\circ=\\dfrac12$, $\\cos 30^\\circ=\\sin 60^\\circ=\\dfrac{\\sqrt3}{2}$, $\\tan 30^\\circ=\\dfrac{1}{\\sqrt3}$. A square of side $1$ cut along its diagonal $\\sqrt2$ gives $\\sin 45^\\circ=\\cos 45^\\circ=\\dfrac{1}{\\sqrt2}=\\dfrac{\\sqrt2}{2}$ and $\\tan 45^\\circ=1$.</p>`,
  practice: [
    { q: `<p>In triangle $ABC$, right-angled at $B$, $AC=10\\ \\text{cm}$ and angle $A=35^\\circ$. Find $BC$ and $AB$ (to the nearest hundredth).</p>`, a: `<p>$BC=AC\\times\\sin 35^\\circ=10\\times 0.5736\\approx 5.74\\ \\text{cm}$. $AB=AC\\times\\cos 35^\\circ=10\\times 0.8192\\approx 8.19\\ \\text{cm}$. Check with Pythagoras: $5.74^2+8.19^2\\approx 32.9+67.1=100$ ✓.</p>` },
    { q: `<p>A right triangle has sides of $5\\ \\text{cm}$ and $12\\ \\text{cm}$ around the right angle. Find the angle opposite the $12\\ \\text{cm}$ side (to the nearest $0.1^\\circ$).</p>`, a: `<p>$\\tan x=\\dfrac{12}{5}=2.4$, so $x=\\arctan 2.4\\approx 67.4^\\circ$. (The hypotenuse is $13$: $\\cos x=\\dfrac{5}{13}$ gives the same angle.)</p>` },
    { q: `<p>An observer stands $20\\ \\text{m}$ from the foot of a mast and sees its top at an angle of $40^\\circ$ above the horizontal. How tall is the mast?</p>`, a: `<p>$\\tan 40^\\circ=\\dfrac{\\text{height}}{20}$ so height $=20\\times\\tan 40^\\circ\\approx 20\\times 0.8391\\approx 16.8\\ \\text{m}$ (eye height not counted).</p>` },
    { q: `<p>The acute angle $x$ satisfies $\\sin x=\\dfrac35$. Find $\\cos x$ and $\\tan x$ without a calculator.</p>`, a: `<p>$\\cos^2x=1-\\dfrac{9}{25}=\\dfrac{16}{25}$, and $\\cos x>0$ because $x$ is acute: $\\cos x=\\dfrac45$. $\\tan x=\\dfrac{3/5}{4/5}=\\dfrac34$.</p>` },
    { q: `<p>Show that $(\\sin A+\\cos A)^2=1+2\\sin A\\cos A$.</p>`, a: `<p>$(\\sin A+\\cos A)^2=\\sin^2A+2\\sin A\\cos A+\\cos^2A=(\\sin^2A+\\cos^2A)+2\\sin A\\cos A=1+2\\sin A\\cos A$. ∎</p>` }
  ]
},

'statistiques-moyenne-mediane': {
  title: 'Statistics: mean and median', level: 'Year 10 → Year 11 (Troisième → Seconde)',
  observe: `<p>Each dot is a value (for example a mark). The orange triangle is the <b>mean</b>, the green dashed line is the <b>median</b>. Drag the dots. Then click “Add the value 20” several times, or drag the largest value far to the right.</p>`,
  conjecture: `<ul><li>When you move the rightmost value, which one moves: the mean, the median, or both?</li><li>Can you move a dot without changing the median? And without changing the mean?</li><li>In which case does the mean describe the data set badly?</li></ul>`,
  formalise: `<div class="thm"><p><b>Definitions.</b> For $n$ values $x_1\\le\\dots\\le x_n$ in increasing order: the <b>mean</b> is</p>
$$m=\\frac{x_1+\\dots+x_n}{n}.$$
<p>The <b>median</b> is the middle value if $n$ is odd, and the mean of the two middle values if $n$ is even: at least half of the values are $\\le$ the median and at least half are $\\ge$ it. The <b>range</b> is $x_n-x_1$.</p></div>
<div class="thm"><p><b>Theorem.</b> (1) $\\sum_{i=1}^{n}(x_i-m)=0$: the mean is the balance point of the data. (2) For every number $c$,</p>
$$\\begin{aligned}\\sum_{i=1}^{n}(x_i-c)^2&=\\sum_{i=1}^{n}(x_i-m)^2\\\\&\\quad+n(m-c)^2\\end{aligned}:$$
<p>the mean is the number that minimises the sum of the squared deviations.</p></div>
<p><b>Proof.</b> (1) $\\sum(x_i-m)=\\sum x_i-nm=0$ by definition of $m$. (2) Write $x_i-c=(x_i-m)+(m-c)$. Squaring and summing:</p>
$$\\begin{aligned}&\\sum(x_i-m)^2+2(m-c)\\sum(x_i-m)\\\\&\\quad+n(m-c)^2.\\end{aligned}$$
<p>The middle term vanishes by (1). Since $n(m-c)^2\\ge 0$ with equality only for $c=m$, the minimum is reached at $c=m$. ∎</p>
<p><b>Robustness.</b> Replacing the largest value by an even larger number does not affect the median (as long as the middle rank does not change), but increases the mean by the difference divided by $n$. The median is therefore less sensitive to extreme values: it is preferable for describing salaries or prices.</p>`,
  practice: [
    { q: `<p>Marks: $8, 12, 12, 14, 15$. Find the mean, the median and the range.</p>`, a: `<p>Mean: $\\dfrac{61}{5}=12.2$. Median (5 values, the 3rd): $12$. Range: $15-8=7$.</p>` },
    { q: `<p>Data set: $3, 5, 7, 9, 10, 20$. Find the median and the mean.</p>`, a: `<p>6 values: median $=\\dfrac{7+9}{2}=8$. Mean $=\\dfrac{54}{6}=9$ (the extreme value $20$ pulls it upwards).</p>` },
    { q: `<p>Class A of 20 students has a mean of 11, class B of 30 students has a mean of 13. What is the mean of all 50 students?</p>`, a: `<p>Total marks: $20\\times 11=220$ and $30\\times 13=390$. Mean: $\\dfrac{220+390}{50}=\\dfrac{610}{50}=12.2$ (and not $12$: the classes do not have the same size).</p>` },
    { q: `<p>The value $60$ is added to the data set $8, 12, 12, 14, 15$. Compare the effect on the mean and on the median.</p>`, a: `<p>New mean: $\\dfrac{61+60}{6}=\\dfrac{121}{6}\\approx 20.17$ (against $12.2$). New median: the values are $8, 12, 12, 14, 15, 60$, so $\\dfrac{12+14}{2}=13$ (against $12$). The mean has almost doubled, the median has barely moved.</p>` },
    { q: `<p>What value of $x$ gives a mean of $13$ for the data set $10, 12, x, 16$?</p>`, a: `<p>$\\dfrac{10+12+x+16}{4}=13\\iff 38+x=52\\iff x=14$.</p>` }
  ]
},

'probabilites-equiprobabilite': {
  title: 'Probability: equally likely outcomes and counting', level: 'Year 10 → Year 11 (Troisième → Seconde)',
  observe: `<p>Two dice are rolled and the sum is recorded. Roll 100 times, then 1000 times. The bars show the observed frequency of each sum; the green dots show the theoretical probability.</p>`,
  conjecture: `<ul><li>Which sum comes up most often? least often?</li><li>Why is $7$ more frequent than $2$? In how many ways can each sum be made?</li><li>As the number of rolls increases, how do the bars behave relative to the dots?</li></ul>`,
  formalise: `<div class="thm"><p><b>Definition (equally likely outcomes).</b> If the $N$ outcomes of an experiment are equally likely, the probability of an event $A$ is</p>
$$P(A)=\\frac{|A|}{N}$$<p>where $|A|$ is the number of favourable outcomes.</p></div>
<div class="thm"><p><b>Properties.</b> $0\\le P(A)\\le 1$; $P(\\overline{A})=1-P(A)$; $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.</p></div>
<p><b>Proof.</b> Complement: $|\\overline{A}|=N-|A|$; divide by $N$. For the union, $|A\\cup B|=|A|+|B|-|A\\cap B|$: the outcomes of $A\\cap B$ are counted twice when adding $|A|$ and $|B|$. Divide by $N$. ∎</p>
<p><b>Application: the sum of two dice.</b> The experiment has $6\\times 6=36$ equally likely outcomes $(a,b)$. For the sum $k$, we need $1\\le a\\le 6$ and $1\\le k-a\\le 6$, so $\\max(1,k-6)\\le a\\le\\min(6,k-1)$. This gives $k-1$ outcomes for $k\\le 7$ and $13-k$ for $k\\ge 7$, that is $6-|k-7|$ in all cases. Thus</p>
$$P(\\text{sum}=k)=\\frac{6-|k-7|}{36}:$$
<p>greatest at $k=7$ ($\\frac{6}{36}=\\frac16$), least at $2$ and $12$ ($\\frac1{36}$). (Check: $1+2+3+4+5+6+5+4+3+2+1=36$.)</p>
<p><b>Law of large numbers (admitted).</b> As the number of trials increases, observed frequencies get closer to the probabilities, as you saw.</p>`,
  practice: [
    { q: `<p>Two dice are rolled. Find the probability of a sum equal to $7$, then of a sum greater than or equal to $10$.</p>`, a: `<p>Sum $7$: $6$ outcomes out of $36$, that is $\\dfrac16$. Sum $\\ge 10$: $10$ ($3$ outcomes) $+\\ 11$ ($2$) $+\\ 12$ ($1$) $=6$ outcomes, that is $\\dfrac{6}{36}=\\dfrac16$.</p>` },
    { q: `<p>What is the probability of getting at least one 6 when rolling two dice?</p>`, a: `<p>Opposite event: no $6$ at all, that is $5\\times 5=25$ outcomes. So $P=1-\\dfrac{25}{36}=\\dfrac{11}{36}$.</p>` },
    { q: `<p>An urn contains 5 red balls, 3 blue and 2 green. A ball is drawn at random. Find the probability that it is not blue.</p>`, a: `<p>$10$ balls, $3$ blue: $P(\\text{blue})=\\dfrac{3}{10}$, so $P(\\text{not blue})=1-\\dfrac{3}{10}=\\dfrac{7}{10}$ ($5+2=7$ favourable balls).</p>` },
    { q: `<p>A number is chosen at random from $1$ to $20$. What is the probability that it is a multiple of $2$ or of $3$?</p>`, a: `<p>Multiples of $2$: $10$ numbers. Multiples of $3$: $3, 6, 9, 12, 15, 18$, that is $6$ numbers. Multiples of $6$ (both): $6, 12, 18$, that is $3$. So $10+6-3=13$ numbers and $P=\\dfrac{13}{20}$.</p>` },
    { q: `<p>Two dice are rolled. What is the probability that the sum is even?</p>`, a: `<p>The sum is even $\\iff$ both dice have the same parity: $3\\times 3$ (two even) $+\\ 3\\times 3$ (two odd) $=18$ outcomes. $P=\\dfrac{18}{36}=\\dfrac12$. (Another way: the sums $2, 4, 6, 8, 10, 12$ give $1+3+5+5+3+1=18$.)</p>` }
  ]
},

'second-degre': {
  title: 'Quadratics: parabola, roots, discriminant', level: 'Year 12 (Première)',
  observe: `<p>The curve is the graph of $f(x)=ax^2+bx+c$. Vary $a$, $b$ and $c$. Find the vertex (green point) and the points where the curve crosses the horizontal axis (orange points). Read the discriminant $\\Delta$ under the figure.</p>`,
  conjecture: `<ul><li>What is the role of the sign of $a$?</li><li>How many roots are there according to the sign of $\\Delta=b^2-4ac$?</li><li>Where is the $x$-coordinate of the vertex when the roots exist: what do you notice compared with the roots?</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> For $a\\ne 0$ (canonical form):</p>
$$\\begin{aligned}ax^2+bx+c&=a\\left(x+\\frac{b}{2a}\\right)^2\\\\&\\quad-\\frac{\\Delta}{4a}.\\end{aligned}$$
<p>If $\\Delta>0$ there are two roots $\\dfrac{-b\\pm\\sqrt\\Delta}{2a}$; if $\\Delta=0$ there is one double root $-\\dfrac{b}{2a}$; if $\\Delta<0$ there is no real root. The vertex is $\\left(-\\dfrac{b}{2a}\\,;-\\dfrac{\\Delta}{4a}\\right)$.</p></div>
<p><b>Proof.</b></p>
$$\\begin{aligned}ax^2+bx+c&=a\\Bigl(x^2+\\frac{b}{a}x\\Bigr)+c\\\\&=a\\Bigl[\\Bigl(x+\\frac{b}{2a}\\Bigr)^2-\\frac{b^2}{4a^2}\\Bigr]+c\\\\&=a\\Bigl(x+\\frac{b}{2a}\\Bigr)^2\\\\&\\quad-\\frac{b^2-4ac}{4a}.\\end{aligned}$$
<p>A square is always $\\ge 0$: the equation $f(x)=0$ is equivalent to $\\left(x+\\dfrac{b}{2a}\\right)^2=\\dfrac{\\Delta}{4a^2}$, which has two, one or no solution according to the sign of $\\Delta$. Finally $\\left(x+\\dfrac{b}{2a}\\right)^2$ is minimal (equal to $0$) at $x=-\\dfrac{b}{2a}$: this is the $x$-coordinate of the vertex, and $f$ equals $-\\dfrac{\\Delta}{4a}$ there. ∎</p>
<p><b>Sum and product of the roots.</b> If $\\Delta\\ge 0$, the roots $x_1$ and $x_2$ satisfy $x_1+x_2=-\\dfrac{b}{a}$ and $x_1x_2=\\dfrac{c}{a}$. Indeed the sum is $\\dfrac{-2b}{2a}$ and the product is</p>
$$\\frac{(-b)^2-\\Delta}{4a^2}=\\frac{4ac}{4a^2}=\\frac{c}{a}.$$
<p>Moreover $ax^2+bx+c=a(x-x_1)(x-x_2)$, which gives the sign of the quadratic: the sign of $a$ outside the roots, the sign of $-a$ between them.</p>`,
  practice: [
    { q: `<p>Solve $x^2-5x+6=0$.</p>`, a: `<p>$\\Delta=25-24=1>0$. $x=\\dfrac{5\\pm 1}{2}$: <b>$2$ and $3$</b>. (Sum $5$ and product $6$: consistent with $-\\frac ba$ and $\\frac ca$.)</p>` },
    { q: `<p>Does the equation $2x^2+x+3=0$ have real solutions?</p>`, a: `<p>$\\Delta=1-4\\times 2\\times 3=-23<0$: <b>no real solution</b>. The parabola opens upwards ($a>0$) and lies above the axis.</p>` },
    { q: `<p>Study $-x^2+4x-4$: roots, vertex, sign.</p>`, a: `<p>$\\Delta=16-16=0$: double root $x=\\dfrac{-4}{-2}=2$. Canonical form: $-(x-2)^2$. Vertex $(2\\,;0)$. The quadratic is $\\le 0$ for every $x$, and zero only at $2$.</p>` },
    { q: `<p>Solve the inequality $x^2-x-6<0$.</p>`, a: `<p>$\\Delta=1+24=25$, roots $\\dfrac{1\\pm 5}{2}$: $-2$ and $3$. Since $a=1>0$, the quadratic is negative between the roots: $-2<x<3$ (factorising: $(x-3)(x+2)$).</p>` },
    { q: `<p>A rectangle has a perimeter of 20 m. Which length and width give the maximum area?</p>`, a: `<p>If the width is $x$, the length is $10-x$ ($0<x<10$) and the area is $A(x)=x(10-x)=-x^2+10x$. Coefficient $a=-1<0$: maximum at the vertex $x=\\dfrac{-10}{-2}=5$, $A(5)=25$. The best rectangle is a <b>square of side 5 m</b>, with area <b>25 m²</b>.</p>` }
  ]
},

'nombre-derive': {
  title: 'Derivative at a point and tangent', level: 'Year 12 (Première)',
  observe: `<p>Choose a function and a point $x_0$ (orange point). The orange line passes through this point and through the green point with $x$-coordinate $x_0+h$: it is a secant. The dashed green line is the tangent. Reduce $h$ gradually, first positive then negative.</p>`,
  conjecture: `<ul><li>When $h$ becomes very small (positive or negative), what does the slope of the secant approach?</li><li>For $f(x)=x^2$, compare the slope of the tangent with $x_0$. What formula do you suggest?</li><li>And for $\\dfrac{x^3}{4}$?</li></ul>`,
  formalise: `<div class="thm"><p><b>Definition.</b> $f$ is differentiable at $a$ if the rate of change $\\dfrac{f(a+h)-f(a)}{h}$ has a finite limit $f'(a)$ as $h$ tends to $0$ ($h\\ne 0$). The tangent at $a$ has equation</p>
$$y=f(a)+f'(a)(x-a).$$</div>
<p><b>Example.</b> For $f(x)=x^2$:</p>
$$\\begin{aligned}\\frac{(a+h)^2-a^2}{h}&=\\frac{2ah+h^2}{h}\\\\&=2a+h,\\end{aligned}$$
<p>which tends to $2a$. So $f'(a)=2a$, as your experiment suggested.</p>
<p><b>Another example.</b> For $f(x)=x^3$:</p>
$$\\begin{aligned}\\frac{(a+h)^3-a^3}{h}&=\\frac{3a^2h+3ah^2+h^3}{h}\\\\&=3a^2+3ah+h^2,\\end{aligned}$$
<p>which tends to $3a^2$. For $\\dfrac{x^3}{4}$ we therefore get $\\dfrac{3a^2}{4}$.</p>
<p><b>Geometric meaning.</b> The rate of change is the slope of the secant through the points with $x$-coordinates $a$ and $a+h$; in the limit, this secant becomes the tangent, the line that “hugs” the curve at $a$. The slope of the tangent measures how fast $f$ changes at $a$.</p>`,
  practice: [
    { q: `<p>For $f(x)=x^2$, find $f'(3)$ and the equation of the tangent at $3$.</p>`, a: `<p>$f'(3)=2\\times 3=6$, $f(3)=9$. Tangent: $y=9+6(x-3)=6x-9$.</p>` },
    { q: `<p>Using the rate of change, find $f'(2)$ for $f(x)=x^3$.</p>`, a: `<p>The rate equals $3\\times 2^2+3\\times 2h+h^2=12+6h+h^2$, which tends to $12$ as $h\\to 0$.</p>` },
    { q: `<p>Find the equation of the tangent to the curve of $x^2$ at the point with $x$-coordinate $-1$.</p>`, a: `<p>$f'(-1)=-2$ and $f(-1)=1$. Tangent: $y=1-2(x+1)=-2x-1$.</p>` },
    { q: `<p>For $f(x)=\\dfrac1x$, find $f'(2)$ and then the tangent at $2$.</p>`, a: `<p>$\\dfrac{\\frac{1}{2+h}-\\frac12}{h}=\\dfrac{2-(2+h)}{2(2+h)h}=\\dfrac{-1}{2(2+h)}$, which tends to $-\\dfrac14$. Since $f(2)=\\dfrac12$: $y=\\dfrac12-\\dfrac14(x-2)=-\\dfrac x4+1$.</p>` },
    { q: `<p>At which point does the tangent to the curve of $x^2$ have slope $4$?</p>`, a: `<p>$2a=4$ so $a=2$: the point is $(2\\,;4)$.</p>` }
  ]
},

'derivee-variations': {
  title: 'Derivative and variations', level: 'Year 12 (Première)',
  observe: `<p>Choose a function. The orange point moves along the curve when you change $x$; the green line is the tangent at that point. Travel along the curve from left to right while watching the tangent, and read the sign of $f'(x)$ under the figure.</p>`,
  conjecture: `<ul><li>When the tangent rises, what can you say about $f'$ and the direction of variation of $f$? And when it falls?</li><li>Where are the peaks of the curve (local maximum or minimum) relative to the points where $f'=0$?</li><li>Is $f'(x)=0$ enough to have an extremum? (Compare with the sign of $f'$ before and after.)</li></ul>`,
  formalise: `<div class="thm"><p><b>Standard derivatives.</b> $(k)'=0$, $(x)'=1$, $(x^n)'=nx^{n-1}$ ($n$ an integer $\\ge 1$), $(u+v)'=u'+v'$, $(ku)'=ku'$.</p></div>
<p><b>Proof of $(x^n)'$.</b> By the binomial formula, $(a+h)^n=a^n+na^{n-1}h+h^2Q(h)$ where $Q$ is a polynomial. The rate of change is</p>
$$\\frac{(a+h)^n-a^n}{h}=na^{n-1}+hQ(h),$$
<p>which tends to $na^{n-1}$. The sum and constant-multiple rules are proved by writing the rate of change term by term. ∎</p>
<div class="thm"><p><b>Theorem (admitted).</b> Let $f$ be differentiable on an interval $I$. If $f'\\ge 0$ on $I$ and vanishes only at isolated points (in particular if $f'>0$), $f$ is strictly increasing; if $f'\\le 0$ with the same condition, strictly decreasing; if $f'=0$ on $I$, $f$ is constant. If $f'$ vanishes and changes sign at $a$, $f$ has a local extremum at $a$.</p></div>
<p><b>Idea (not proved here).</b> The sign of $f'(a)$ is that of the slope of the tangent, hence that of the rate of change for small $h$: $f$ locally goes up or down. Passing from local to global on a whole interval requires the mean value theorem, seen in Terminale.</p>
<p><b>Example.</b> $f(x)=x^3-3x$. Then</p>
$$f'(x)=3x^2-3=3(x-1)(x+1),$$
<p>positive for $x<-1$ and $x>1$, negative between $-1$ and $1$. So $f$ increases on $]-\\infty\\,;-1]$, decreases on $[-1\\,;1]$, increases on $[1\\,;+\\infty[$; local maximum $f(-1)=2$, local minimum $f(1)=-2$. For $x^3$ (derivative $3x^2$, zero at $0$ but always $\\ge 0$), $f'(0)=0$ without an extremum: a change of sign is needed.</p>`,
  practice: [
    { q: `<p>Differentiate $f(x)=4x^3-2x^2+5x-7$.</p>`, a: `<p>$f'(x)=4\\times 3x^2-2\\times 2x+5=12x^2-4x+5$.</p>` },
    { q: `<p>Study the variations of $f(x)=x^2-4x+1$.</p>`, a: `<p>$f'(x)=2x-4$, negative for $x<2$, positive for $x>2$. $f$ decreases on $]-\\infty\\,;2]$, increases on $[2\\,;+\\infty[$; minimum $f(2)=4-8+1=-3$.</p>` },
    { q: `<p>Study the variations of $f(x)=x^3-3x^2$ and give its local extrema.</p>`, a: `<p>$f'(x)=3x^2-6x=3x(x-2)$: positive for $x<0$ and $x>2$, negative on $]0\\,;2[$. $f$ increases on $]-\\infty\\,;0]$, decreases on $[0\\,;2]$, increases on $[2\\,;+\\infty[$. Local maximum $f(0)=0$, local minimum $f(2)=8-12=-4$.</p>` },
    { q: `<p>From a 12 cm square of card, four small squares of side $x$ are cut from the corners and the sides folded up to make an open box. For which value of $x$ is the volume greatest?</p>`, a: `<p>The base is a square of side $12-2x$ and the height is $x$ ($0<x<6$):</p>
$$\\begin{aligned}V(x)&=x(12-2x)^2\\\\&=4x^3-48x^2+144x.\\end{aligned}$$
<p>$V'(x)=12x^2-96x+144=12(x^2-8x+12)=12(x-2)(x-6)$. On $]0\\,;6[$, $V'>0$ before $2$ and $<0$ after. The maximum is at $x=2\\ \\text{cm}$: $V(2)=2\\times 8^2=128\\ \\text{cm}^3$.</p>` },
    { q: `<p>Where does the curve of $f(x)=x^3-3x$ have a horizontal tangent? Give the equations of these tangents.</p>`, a: `<p>$f'(x)=3x^2-3=0\\iff x=\\pm 1$. Horizontal tangents: $y=f(1)=-2$ and $y=f(-1)=2$.</p>` }
  ]
},

'suites-arithmetiques-geometriques': {
  title: 'Arithmetic and geometric sequences', level: 'Year 12 (Première)',
  observe: `<p>Each bar is a term $u_n$ of a sequence. First choose “arithmetic”: we always <b>add</b> the same common difference $r$. Then “geometric”: we always <b>multiply</b> by the same common ratio $q$. Change $u_0$, the difference or ratio, and the number of terms.</p>`,
  conjecture: `<ul><li>How do the tops of the bars line up: on a straight line, or on a curve that takes off? Depending on the type?</li><li>In the geometric case, what happens if $q<1$? if $q=1$?</li><li>Look for a formula giving $u_n$ directly in terms of $n$, then for the sum $u_0+\\dots+u_n$ (compare with the display).</li></ul>`,
  formalise: `<div class="thm"><p><b>Arithmetic sequence</b> with common difference $r$: $u_{n+1}=u_n+r$. Then $u_n=u_0+nr$ and</p>
$$u_0+\\dots+u_n=\\frac{(n+1)(u_0+u_n)}{2}.$$
<p><b>Geometric sequence</b> with common ratio $q$: $u_{n+1}=q\\,u_n$. Then $u_n=u_0q^n$ and, for $q\\ne 1$,</p>
$$u_0+\\dots+u_n=u_0\\,\\frac{1-q^{n+1}}{1-q}.$$</div>
<p><b>Proof.</b> The expressions for $u_n$ are obtained by induction: they hold for $n=0$, and if $u_n=u_0+nr$, then $u_{n+1}=u_0+nr+r=u_0+(n+1)r$; likewise $u_{n+1}=q\\cdot u_0q^n=u_0q^{n+1}$.</p>
<p>Arithmetic sum: let $S=u_0+u_1+\\dots+u_n$. Written backwards, $S=u_n+\\dots+u_0$. Adding term by term, $2S=\\sum_{k=0}^{n}(u_k+u_{n-k})$. Now $u_k+u_{n-k}=2u_0+nr=u_0+u_n$ for each $k$, and there are $n+1$ terms: $2S=(n+1)(u_0+u_n)$.</p>
<p>Geometric sum: $T=1+q+\\dots+q^n$. Then $qT=q+\\dots+q^{n+1}$, so $T-qT=1-q^{n+1}$ (all the intermediate terms cancel), that is</p>
$$T=\\frac{1-q^{n+1}}{1-q}\\quad\\text{if } q\\ne 1.$$
<p>Multiply by $u_0$. ∎</p>
<p><b>Behaviour.</b> An arithmetic sequence increases if $r>0$ and decreases if $r<0$ (“linear” growth). A geometric sequence with positive first term increases if $q>1$ (“exponential” growth) and decreases towards $0$ if $0<q<1$.</p>`,
  practice: [
    { q: `<p>Arithmetic sequence with first term $u_0=3$ and common difference $4$. Find $u_{10}$ and $u_0+\\dots+u_{10}$.</p>`, a: `<p>$u_{10}=3+10\\times 4=43$. Sum $=11\\times\\dfrac{3+43}{2}=11\\times 23=253$.</p>` },
    { q: `<p>Geometric sequence with first term $u_0=2$ and common ratio $3$. Find $u_5$ and $u_0+\\dots+u_5$.</p>`, a: `<p>$u_5=2\\times 3^5=2\\times 243=486$. Sum $=2\\times\\dfrac{3^6-1}{3-1}=3^6-1=729-1=728$ (check: $2+6+18+54+162+486=728$).</p>` },
    { q: `<p>A capital of 100,000 Ar is invested at 5 % per year, compound interest. Express the capital $C_n$ after $n$ years, compute $C_{10}$, then find the number of years needed to double it.</p>`, a: `<p>Each year we multiply by $1.05$: $C_n=100{,}000\\times 1.05^n$ (geometric sequence with ratio $1.05$). $C_{10}=100{,}000\\times 1.6289\\approx 162{,}889$ Ar. To double: $1.05^n\\ge 2$; $1.05^{14}\\approx 1.980<2$ and $1.05^{15}\\approx 2.079\\ge 2$, so <b>15 years</b>.</p>` },
    { q: `<p>Among the sequences $5,10,20,40$; $5,8,11,14$; $2,4,7,11$, which are arithmetic? geometric?</p>`, a: `<p>$5,10,20,40$: ratios $2,2,2$ → <b>geometric</b> ($q=2$). $5,8,11,14$: differences $3,3,3$ → <b>arithmetic</b> ($r=3$). $2,4,7,11$: differences $2,3,4$ and ratios $2$; $1.75$; $1.57$ → <b>neither</b>.</p>` },
    { q: `<p>An arithmetic sequence satisfies $u_3=11$ and $u_7=23$. Find $r$, $u_0$, then compute $1+2+\\dots+100$.</p>`, a: `<p>$u_7-u_3=4r=12$, so $r=3$; $u_0=11-3\\times 3=2$. For $1+2+\\dots+100$: arithmetic sequence with first term $1$, common difference $1$, $100$ terms ($n=99$): sum $=\\dfrac{100\\times(1+100)}{2}=5{,}050$.</p>` }
  ]
},

'cercle-trigonometrique': {
  title: 'The unit circle: cosine and sine', level: 'Year 12 (Première)',
  observe: `<p>Point $M$ travels around the circle of radius $1$. Rotate it with the slider or by dragging it. The orange segment is the $x$-coordinate of $M$, the green segment its $y$-coordinate. Read the angle in degrees and in radians, as well as $\\cos$ and $\\sin$.</p>`,
  conjecture: `<ul><li>What are $\\cos$ and $\\sin$ for $0^\\circ$, $90^\\circ$, $180^\\circ$, $270^\\circ$? And for $30^\\circ$?</li><li>What is $\\cos^2+\\sin^2$ always equal to? Why?</li><li>Compare the values for $30^\\circ$ and $150^\\circ$, then for $30^\\circ$ and $210^\\circ$, then for $30^\\circ$ and $330^\\circ$: what symmetries do you observe?</li></ul>`,
  formalise: `<div class="thm"><p><b>Radian.</b> An angle of $1$ radian cuts off an arc of length $1$ on the circle of radius $1$. The full turn ($360^\\circ$) measures $2\\pi$ rad, so $180^\\circ=\\pi$ rad and $x$ degrees $=\\dfrac{x\\pi}{180}$ rad.</p></div>
<div class="thm"><p><b>Definition.</b> If $M$ is the point of the unit circle (centre $O$, radius $1$) located by the angle $\\theta$ measured from the $x$-axis, $\\cos\\theta$ is the $x$-coordinate of $M$ and $\\sin\\theta$ its $y$-coordinate. For acute $\\theta$ we recover the right-triangle definitions (hypotenuse $OM=1$).</p></div>
<div class="thm"><p><b>Theorem.</b> For every $\\theta$: (1) $\\cos^2\\theta+\\sin^2\\theta=1$, $-1\\le\\cos\\theta\\le 1$, $-1\\le\\sin\\theta\\le 1$. (2) $\\cos(-\\theta)=\\cos\\theta$ and $\\sin(-\\theta)=-\\sin\\theta$. (3) $\\cos(\\pi-\\theta)=-\\cos\\theta$ and $\\sin(\\pi-\\theta)=\\sin\\theta$. (4) $\\cos(\\pi+\\theta)=-\\cos\\theta$ and $\\sin(\\pi+\\theta)=-\\sin\\theta$. (5) $\\cos(\\theta+2\\pi)=\\cos\\theta$ and $\\sin(\\theta+2\\pi)=\\sin\\theta$.</p></div>
<p><b>Proof.</b> (1) $M(\\cos\\theta\\,;\\sin\\theta)$ is at distance $1$ from $O$: by Pythagoras (or the distance formula), $\\cos^2\\theta+\\sin^2\\theta=1$; each square is $\\le 1$, which gives the bounds. (2) The point with angle $-\\theta$ is the reflection of $M$ in the $x$-axis: same $x$-coordinate, opposite $y$-coordinate. (3) The point with angle $\\pi-\\theta$ is the reflection of $M$ in the $y$-axis: opposite $x$-coordinate, same $y$-coordinate. (4) The point with angle $\\pi+\\theta$ is the reflection of $M$ in $O$: both coordinates change sign. (5) A full turn brings us back to the same point. ∎</p>
<p><b>Values to know</b> (from the right triangle):</p><table><tr><th>$\\theta$</th><th>$0$</th><th>$\\frac{\\pi}{6}$</th><th>$\\frac{\\pi}{4}$</th><th>$\\frac{\\pi}{3}$</th><th>$\\frac{\\pi}{2}$</th></tr><tr><th>$\\cos\\theta$</th><td>$1$</td><td>$\\frac{\\sqrt3}{2}$</td><td>$\\frac{\\sqrt2}{2}$</td><td>$\\frac12$</td><td>$0$</td></tr><tr><th>$\\sin\\theta$</th><td>$0$</td><td>$\\frac12$</td><td>$\\frac{\\sqrt2}{2}$</td><td>$\\frac{\\sqrt3}{2}$</td><td>$1$</td></tr></table>`,
  practice: [
    { q: `<p>Convert $150^\\circ$ to radians and $\\dfrac{2\\pi}{3}$ rad to degrees.</p>`, a: `<p>$150\\times\\dfrac{\\pi}{180}=\\dfrac{5\\pi}{6}$ rad. $\\dfrac{2\\pi}{3}\\times\\dfrac{180}{\\pi}=120^\\circ$. So $150^\\circ=\\dfrac{5\\pi}{6}$.</p>` },
    { q: `<p>Find $\\cos\\dfrac{5\\pi}{6}$ and $\\sin\\dfrac{5\\pi}{6}$.</p>`, a: `<p>$\\dfrac{5\\pi}{6}=\\pi-\\dfrac{\\pi}{6}$. By (3): $\\cos\\dfrac{5\\pi}{6}=-\\cos\\dfrac{\\pi}{6}=-\\dfrac{\\sqrt3}{2}$ and $\\sin\\dfrac{5\\pi}{6}=\\sin\\dfrac{\\pi}{6}=\\dfrac12$.</p>` },
    { q: `<p>We know $\\cos x=-\\dfrac35$ with $x\\in\\left[\\dfrac{\\pi}{2}\\,;\\pi\\right]$. Find $\\sin x$.</p>`, a: `<p>$\\sin^2x=1-\\dfrac{9}{25}=\\dfrac{16}{25}$. On $\\left[\\frac{\\pi}{2}\\,;\\pi\\right]$, $M$ is above the $x$-axis, so $\\sin x\\ge 0$: $\\sin x=\\dfrac45$.</p>` },
    { q: `<p>Solve $\\cos x=\\dfrac12$ in $[0\\,;2\\pi]$.</p>`, a: `<p>$\\cos\\dfrac{\\pi}{3}=\\dfrac12$. The reflection in the $x$-axis gives $\\cos\\left(-\\dfrac{\\pi}{3}\\right)=\\dfrac12$, that is $2\\pi-\\dfrac{\\pi}{3}=\\dfrac{5\\pi}{3}$. Solutions: $\\dfrac{\\pi}{3}$ and $\\dfrac{5\\pi}{3}$.</p>` },
    { q: `<p>Simplify $\\cos(\\pi-x)+\\cos(\\pi+x)$.</p>`, a: `<p>$\\cos(\\pi-x)=-\\cos x$ and $\\cos(\\pi+x)=-\\cos x$. Sum: $-2\\cos x$.</p>` }
  ]
},

'produit-scalaire': {
  title: 'The dot product', level: 'Year 12 (Première)',
  observe: `<p>Two vectors $\\vec u$ (orange) and $\\vec v$ (green) start at the origin, in an orthonormal frame. Move their tips onto grid points. The dashed blue segment is the projection of $\\vec v$ onto the direction of $\\vec u$. Read the two calculations of the dot product under the figure.</p>`,
  conjecture: `<ul><li>Do the two calculations (with coordinates, and with norms and angle) always give the same number?</li><li>What is the dot product when $\\vec u$ and $\\vec v$ are perpendicular? When the angle is obtuse?</li><li>How can the sign be read from the projection of $\\vec v$?</li></ul>`,
  formalise: `<div class="thm"><p><b>Definition.</b> For two non-zero vectors $\\vec u$ and $\\vec v$ making an angle $\\theta$,</p>
$$\\vec u\\cdot\\vec v=\\|\\vec u\\|\\times\\|\\vec v\\|\\times\\cos\\theta.$$
<p>If one of the vectors is zero, $\\vec u\\cdot\\vec v=0$.</p></div>
<div class="thm"><p><b>Theorem.</b> In an orthonormal frame, if $\\vec u(x\\,;y)$ and $\\vec v(x'\\,;y')$, then $\\vec u\\cdot\\vec v=xx'+yy'$. Consequences: $\\vec u\\cdot\\vec v=0\\iff\\vec u$ and $\\vec v$ are orthogonal (or one is zero); $\\vec u\\cdot\\vec u=\\|\\vec u\\|^2$; the product is symmetric, and $(\\vec u+\\vec w)\\cdot\\vec v=\\vec u\\cdot\\vec v+\\vec w\\cdot\\vec v$ (these last two properties can be read directly from the coordinate formula).</p></div>
<p><b>Proof.</b> Let $O$ be the origin, $A(x\\,;y)$ and $B(x'\\,;y')$ the tips of $\\vec u$ and $\\vec v$. <i>Step 1 (law of cosines).</i> Take the axis $(OA)$ as reference and let $H$ be the orthogonal projection of $B$ onto this axis: $OH=\\|\\vec v\\|\\cos\\theta$ and $HB=\\|\\vec v\\|\\sin\\theta$ (signed values, which also cover obtuse angles). Triangle $AHB$ is right-angled at $H$:</p>
$$\\begin{aligned}AB^2&=(\\|\\vec u\\|-\\|\\vec v\\|\\cos\\theta)^2\\\\&\\quad+\\|\\vec v\\|^2\\sin^2\\theta\\\\&=\\|\\vec u\\|^2-2\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta\\\\&\\quad+\\|\\vec v\\|^2\\end{aligned}$$
<p>(since $\\cos^2\\theta+\\sin^2\\theta=1$).</p>
<p><i>Step 2 (coordinates).</i></p>
$$\\begin{aligned}AB^2&=(x'-x)^2+(y'-y)^2\\\\&=(x^2+y^2)+(x'^2+y'^2)\\\\&\\quad-2(xx'+yy')\\\\&=\\|\\vec u\\|^2+\\|\\vec v\\|^2-2(xx'+yy').\\end{aligned}$$
<p>Comparing the two expressions for $AB^2$: $-2\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta=-2(xx'+yy')$, so $\\|\\vec u\\|\\|\\vec v\\|\\cos\\theta=xx'+yy'$. The “orthogonal” case comes from $\\cos\\theta=0\\iff\\theta=90^\\circ$. ∎</p>
<p><b>Geometric reading.</b> If $H$ is the projection of $B$ onto $(OA)$, then $\\vec u\\cdot\\vec v=OA\\times OH$ (signed value): positive if $\\theta$ is acute, negative if $\\theta$ is obtuse.</p>`,
  practice: [
    { q: `<p>Compute $\\vec u\\cdot\\vec v$ for $\\vec u(3\\,;-2)$ and $\\vec v(4\\,;5)$.</p>`, a: `<p>$3\\times 4+(-2)\\times 5=12-10=2$.</p>` },
    { q: `<p>Find $k$ so that $\\vec u(2\\,;1)$ and $\\vec v(-1\\,;k)$ are orthogonal.</p>`, a: `<p>$\\vec u\\cdot\\vec v=-2+k=0\\iff k=2$.</p>` },
    { q: `<p>Find the angle between $\\vec u(1\\,;1)$ and $\\vec v(2\\,;0)$.</p>`, a: `<p>$\\vec u\\cdot\\vec v=2$; $\\|\\vec u\\|=\\sqrt2$; $\\|\\vec v\\|=2$. $\\cos\\theta=\\dfrac{2}{2\\sqrt2}=\\dfrac{\\sqrt2}{2}$, so $\\theta=45^\\circ$.</p>` },
    { q: `<p>$A(1\\,;1)$, $B(4\\,;2)$, $C(2\\,;5)$. Find the angle at $A$ of triangle $ABC$ (to the nearest tenth of a degree).</p>`, a: `<p>Vectors $\\overrightarrow{AB}(3\\,;1)$ and $\\overrightarrow{AC}(1\\,;4)$. Dot product: $3+4=7$. Norms: $\\sqrt{10}$ and $\\sqrt{17}$. $\\cos A=\\dfrac{7}{\\sqrt{170}}\\approx 0.5369$, so $A\\approx 57.5^\\circ$.</p>` },
    { q: `<p>Show that the diagonals of a rhombus are perpendicular.</p>`, a: `<p>Take a rhombus built on vectors $\\vec u$ and $\\vec v$ from the same vertex, with $\\|\\vec u\\|=\\|\\vec v\\|$. Its diagonals are carried by $\\vec u+\\vec v$ and $\\vec u-\\vec v$. Now</p>
$$\\begin{aligned}(\\vec u+\\vec v)\\cdot(\\vec u-\\vec v)&=\\vec u\\cdot\\vec u-\\vec v\\cdot\\vec v\\\\&=\\|\\vec u\\|^2-\\|\\vec v\\|^2\\\\&=0.\\end{aligned}$$
<p>So the diagonals are orthogonal. ∎</p>` }
  ]
},

'probabilites-conditionnelles': {
  title: 'Conditional probability', level: 'Year 12 (Première)',
  observe: `<p>The square has area $1$: it represents all the outcomes. It is cut into two columns, $A$ (width $P(A)$) and $\\overline{A}$. In each column, the part of height $P_A(B)$ (blue) or $P_{\\overline{A}}(B)$ (orange) represents the event $B$. Areas give probabilities. Change the three sliders and watch $P(B)$ and $P_B(A)$.</p>`,
  conjecture: `<ul><li>How do you compute the blue area ($A$ and $B$) from $P(A)$ and $P_A(B)$?</li><li>How do you get $P(B)$ by adding two areas?</li><li>Is the probability of $A$ given $B$ equal to that of $B$ given $A$? Try $P(A)=0.1$ with $P_A(B)=0.9$ and $P_{\\overline{A}}(B)=0.3$.</li></ul>`,
  formalise: `<div class="thm"><p><b>Definition.</b> For $P(A)>0$, the probability of $B$ given $A$ is</p>
$$P_A(B)=\\frac{P(A\\cap B)}{P(A)}:$$
<p>the proportion of $A$ that is also in $B$.</p></div>
<div class="thm"><p><b>Theorem.</b> (1) $P(A\\cap B)=P(A)\\times P_A(B)$. (2) <b>Total probability</b> (if $0<P(A)<1$): $P(B)=P(A)P_A(B)+P(\\overline{A})P_{\\overline{A}}(B)$. (3) <b>Bayes’ formula</b>: if $P(B)>0$, $P_B(A)=\\dfrac{P(A)P_A(B)}{P(B)}$.</p></div>
<p><b>Proof.</b> (1) is the definition multiplied by $P(A)$. (2) $B$ is the disjoint union of $A\\cap B$ and $\\overline{A}\\cap B$: $P(B)=P(A\\cap B)+P(\\overline{A}\\cap B)$, and we apply (1) to each term. (3) $P_B(A)=\\dfrac{P(A\\cap B)}{P(B)}$ and $P(A\\cap B)=P(A)P_A(B)$. ∎</p>
<p><b>Independence.</b> $A$ and $B$ are independent if $P(A\\cap B)=P(A)P(B)$, that is $P_A(B)=P(B)$: knowing that $A$ has occurred does not change the probability of $B$ (in the figure, the two heights are then equal).</p>
<p><b>Warning.</b> $P_A(B)$ and $P_B(A)$ are generally different; mixing them up is a common mistake (see exercise 1).</p>`,
  practice: [
    { q: `<p>A disease affects 1 % of a population. A test is positive for 95 % of the sick and, wrongly, for 5 % of healthy people. What is the probability of really being sick when the test is positive?</p>`, a: `<p>$M$: sick, $T$: positive test. $P(M\\cap T)=0.01\\times 0.95=0.0095$; $P(\\overline{M}\\cap T)=0.99\\times 0.05=0.0495$. Total probability: $P(T)=0.059$. Bayes: $P_T(M)=\\dfrac{0.0095}{0.059}\\approx 0.161$. Only about 16 % of positive tests correspond to a truly sick person, because the disease is rare.</p>` },
    { q: `<p>An urn contains 5 red balls and 3 green ones. Two balls are drawn in succession without replacement. What is the probability of getting two red balls?</p>`, a: `<p>$P(\\text{1st red})=\\dfrac58$. Given that, 4 red balls remain out of 7: $P(\\text{2nd red}\\mid\\text{1st red})=\\dfrac47$. Product: $\\dfrac58\\times\\dfrac47=\\dfrac{20}{56}=\\dfrac{5}{14}$.</p>` },
    { q: `<p>In a school, 55 % of the students are girls. 40 % of the girls and 30 % of the boys play a sport. A student is chosen at random. Find the probability that they play a sport, then the probability that the student is a girl given that they play a sport.</p>`, a: `<p>$P(\\text{girl}\\cap\\text{sport})=0.55\\times 0.4=0.22$; $P(\\text{boy}\\cap\\text{sport})=0.45\\times 0.3=0.135$. Total: $P(\\text{sport})=0.355$. Bayes: $P_{\\text{sport}}(\\text{girl})=\\dfrac{0.22}{0.355}=\\dfrac{44}{71}\\approx 0.62$.</p>` },
    { q: `<p>In each case, are the events $A$ and $B$ independent? (a) $P(A)=0.5$, $P(B)=0.4$, $P(A\\cap B)=0.2$. (b) $P(A)=0.5$, $P(B)=0.4$, $P(A\\cup B)=0.6$.</p>`, a: `<p>(a) $0.5\\times 0.4=0.2=P(A\\cap B)$: <b>independent</b>. (b) $P(A\\cap B)=0.5+0.4-0.6=0.3\\neq 0.2$: <b>not independent</b>.</p>` }
  ]
},

'exponentielle': {
  title: 'The exponential function', level: 'Year 13-equivalent (Terminale)',
  observe: `<p>The curve is the graph of $x\\mapsto a^x$. The green tangent is drawn at $x=0$ (green point), the orange tangent at $x_0$ (orange point). The slopes are computed numerically. Vary $a$: for which value is the slope at $0$ equal to $1$? Also move $x_0$ and look at the last value displayed: slope $\\div\\ a^{x_0}$.</p>`,
  conjecture: `<ul><li>Between which values of $a$ does the slope at $0$ pass through $1$? Give a bracket.</li><li>What do you notice about the ratio $\\dfrac{\\text{slope at } x_0}{a^{x_0}}$ as $x_0$ varies? What is it equal to?</li><li>For the special value of $a$ you found, what can you say about the derivative of $a^x$?</li></ul>`,
  formalise: `<p><b>Idea.</b> For $f(x)=a^x$:</p>
$$\\frac{a^{x+h}-a^x}{h}=a^x\\cdot\\frac{a^h-1}{h}.$$
<p>The second factor tends to $f'(0)$: so $f'(x)=f'(0)\\cdot f(x)$ (the slope is proportional to the height, which you observed). There is a number $a$, written $\\mathrm{e}\\approx 2.718$, for which $f'(0)=1$ (admitted); we will see that $\\mathrm{e}=\\exp(1)$.</p>
<div class="thm"><p><b>Definition.</b> The <b>exponential function</b>, written $\\exp$ or $x\\mapsto \\mathrm{e}^x$, is the unique differentiable function on $\\mathbb{R}$ such that $f'=f$ and $f(0)=1$ (existence admitted).</p></div>
<div class="thm"><p><b>Theorem.</b> (1) For all $x$, $\\exp(x)\\cdot\\exp(-x)=1$; in particular $\\exp$ never vanishes. (2) $\\exp(x+y)=\\exp(x)\\cdot\\exp(y)$. (3) $\\exp(x)>0$ for all $x$, and $\\exp$ is strictly increasing. (4) $\\mathrm{e}^x\\ge 1+x$ for all $x$.</p></div>
<p><b>Proof.</b> (1) Let $\\varphi(x)=\\exp(x)\\exp(-x)$. Then</p>
$$\\begin{aligned}\\varphi'(x)&=\\exp(x)\\exp(-x)\\\\&\\quad-\\exp(x)\\exp(-x)\\\\&=0\\end{aligned}$$
<p>(the derivative of $\\exp(-x)$ is $-\\exp(-x)$). So $\\varphi$ is constant, equal to $\\varphi(0)=1$.</p>
<p>(2) Fix $y$ and let $\\psi(x)=\\dfrac{\\exp(x+y)}{\\exp(y)}$ ($\\exp(y)\\neq 0$ by (1)). Then $\\psi'=\\psi$ and $\\psi(0)=1$. Let us prove uniqueness: if $g'=g$ and $g(0)=1$, let $k(x)=g(x)\\exp(-x)$; $k'=g\\exp(-x)-g\\exp(-x)=0$ so $k=k(0)=1$, hence $g(x)=\\dfrac{1}{\\exp(-x)}=\\exp(x)$. Thus $\\psi=\\exp$, that is $\\exp(x+y)=\\exp(x)\\exp(y)$.</p>
<p>(3) $\\exp(x)=\\exp\\!\\left(\\frac{x}{2}\\right)^2\\ge 0$ by (2), and $\\neq 0$ by (1): strictly positive. Since $\\exp'=\\exp>0$, it is strictly increasing. (4) Let $g(x)=\\mathrm{e}^x-1-x$; $g'(x)=\\mathrm{e}^x-1$ is negative for $x<0$ and positive for $x>0$ ($\\exp$ is increasing and $\\exp(0)=1$). So $g$ has a minimum at $0$: $g(0)=0$, and $g\\ge 0$. $\\blacksquare$ (The line $y=1+x$, tangent to the curve at $0$, stays below the curve.)</p>
<p><b>Notation.</b> Let $\\mathrm{e}=\\exp(1)$. From (2) we get $\\exp(n)=\\mathrm{e}^n$ for every integer $n$: so we write $\\mathrm{e}^x$ for every real $x$, with the rules</p>
$$\\begin{aligned}\\mathrm{e}^{x+y}&=\\mathrm{e}^x\\mathrm{e}^y,\\\\ \\mathrm{e}^{-x}&=\\frac{1}{\\mathrm{e}^x},\\\\ (\\mathrm{e}^x)^n&=\\mathrm{e}^{nx}.\\end{aligned}$$`,
  practice: [
    { q: `<p>Simplify $\\dfrac{\\mathrm{e}^{2x}\\times\\mathrm{e}^{-x}}{\\mathrm{e}^{x+1}}$.</p>`, a: `<p>$\\mathrm{e}^{2x-x-(x+1)}=\\mathrm{e}^{-1}=\\dfrac{1}{\\mathrm{e}}$.</p>` },
    { q: `<p>Study the variations of $f(x)=x\\mathrm{e}^x$.</p>`, a: `<p>Product rule: $f'(x)=1\\cdot\\mathrm{e}^x+x\\mathrm{e}^x=(1+x)\\mathrm{e}^x$. Since $\\mathrm{e}^x>0$, the sign is that of $1+x$: $f$ decreases on $]-\\infty\\,;-1]$, increases on $[-1\\,;+\\infty[$, with a minimum $f(-1)=-\\dfrac{1}{\\mathrm{e}}\\approx -0.37$.</p>` },
    { q: `<p>Solve $\\mathrm{e}^{2x}=\\mathrm{e}^{x+3}$ then $\\mathrm{e}^x>1$.</p>`, a: `<p>$\\exp$ is strictly increasing hence injective: $2x=x+3$, so $x=3$. Likewise $\\mathrm{e}^x>\\mathrm{e}^0\\iff x>0$: the solution set is $]0\\,;+\\infty[$.</p>` },
    { q: `<p>Show that for every real $x$, $\\mathrm{e}^x+\\mathrm{e}^{-x}\\ge 2$.</p>`, a: `<p>Let $t=\\mathrm{e}^x>0$. Then $t+\\dfrac{1}{t}-2=\\dfrac{(t-1)^2}{t}\\ge 0$ (a square over a positive number). So $t+\\dfrac1t\\ge 2$, with equality if $t=1$, that is $x=0$. $\\blacksquare$</p>` }
  ]
},

'logarithme-neperien': {
  title: 'The natural logarithm', level: 'Year 13-equivalent (Terminale)',
  observe: `<p>The blue curve is that of $\\exp$, the orange curve that of $\\ln$. Move the slider $x$: point $P$ (orange) is on the curve of $\\exp$, point $Q$ (green) has the swapped coordinates. Find the dashed line $y=x$.</p>`,
  conjecture: `<ul><li>Which transformation of the plane takes $P$ to $Q$? On which curve does $Q$ lie?</li><li>What are $\\ln(1)$ and $\\ln(\\mathrm{e})$? Why does the curve of $\\ln$ exist only for $x>0$?</li><li>How does $\\ln$ transform a multiplication? Test with $2$, $3$ and $6$.</li></ul>`,
  formalise: `<div class="thm"><p><b>Definition.</b> $\\exp$ is continuous and strictly increasing on $\\mathbb{R}$, with values in $]0\\,;+\\infty[$ (admitted). So for every $x>0$, the equation $\\mathrm{e}^y=x$ has a unique solution, written $\\ln x$. Thus $\\mathrm{e}^{\\ln x}=x$ for $x>0$ and $\\ln(\\mathrm{e}^y)=y$ for every real $y$. The curve of $\\ln$ is the reflection of the curve of $\\exp$ in the line $y=x$.</p></div>
<div class="thm"><p><b>Theorem.</b> For $a,b>0$ and $n$ an integer: (1) $\\ln 1=0$, $\\ln\\mathrm{e}=1$; (2) $\\ln(ab)=\\ln a+\\ln b$; (3) $\\ln\\dfrac1a=-\\ln a$ and $\\ln\\dfrac ab=\\ln a-\\ln b$; (4) $\\ln(a^n)=n\\ln a$; (5) $\\ln$ is strictly increasing on $]0\\,;+\\infty[$ and differentiable, with $\\ln'(x)=\\dfrac1x$.</p></div>
<p><b>Proof.</b> (1) $\\mathrm{e}^0=1$ and $\\mathrm{e}^1=\\mathrm{e}$. (2) $\\mathrm{e}^{\\ln a+\\ln b}=\\mathrm{e}^{\\ln a}\\cdot\\mathrm{e}^{\\ln b}=ab$, so $\\ln a+\\ln b$ is the number whose exponential is $ab$: it is $\\ln(ab)$. (3) $\\ln a+\\ln\\dfrac1a=\\ln 1=0$; then $\\dfrac ab=a\\times\\dfrac1b$. (4) $\\mathrm{e}^{n\\ln a}=(\\mathrm{e}^{\\ln a})^n=a^n$. (5) $\\ln$ is the inverse of the increasing function $\\exp$: it is increasing. We admit that it is differentiable; differentiating $\\ln(\\mathrm{e}^x)=x$:</p>
$$\\ln'(\\mathrm{e}^x)\\times\\mathrm{e}^x=1,$$
<p>that is, for $t=\\mathrm{e}^x>0$, $\\ln'(t)=\\dfrac1t$. $\\blacksquare$</p>
<p><b>Use.</b> The logarithm turns products into sums and lets us solve equations where the unknown is in an exponent: $a^n\\ge c\\iff n\\ln a\\ge\\ln c$.</p>`,
  practice: [
    { q: `<p>Simplify $\\ln 8-3\\ln 2$ and $\\ln(\\mathrm{e}^5)$.</p>`, a: `<p>$\\ln 8=\\ln 2^3=3\\ln 2$, so $\\ln 8-3\\ln 2=0$. $\\ln(\\mathrm{e}^5)=5$.</p>` },
    { q: `<p>Solve $\\mathrm{e}^x=7$ then $2\\mathrm{e}^x-3=5$.</p>`, a: `<p>$\\mathrm{e}^x=7\\iff x=\\ln 7\\approx 1.946$. $2\\mathrm{e}^x=8\\iff\\mathrm{e}^x=4\\iff x=\\ln 4=2\\ln 2\\approx 1.386$.</p>` },
    { q: `<p>Solve $\\ln(x-1)+\\ln(x+1)=\\ln 15$.</p>`, a: `<p>Domain: $x>1$. The equation becomes $\\ln\\big((x-1)(x+1)\\big)=\\ln 15$, so $x^2-1=15$ ($\\ln$ is injective), $x^2=16$, $x=4$ or $-4$. Only $x=4$ is in the domain ($\\ln 3+\\ln 5=\\ln 15$ ✓).</p>` },
    { q: `<p>A capital invested at 5 % per year is multiplied by $1.05^n$ after $n$ years. After how many years has it doubled?</p>`, a: `<p>$1.05^n\\ge 2\\iff n\\ln 1.05\\ge\\ln 2\\iff n\\ge\\dfrac{\\ln 2}{\\ln 1.05}\\approx\\dfrac{0.6931}{0.04879}\\approx 14.21$ (we divide by $\\ln 1.05>0$). The smallest suitable integer is <b>15 years</b>.</p>` },
    { q: `<p>Differentiate $f(x)=x\\ln x-x$ on $]0\\,;+\\infty[$.</p>`, a: `<p>$f'(x)=1\\cdot\\ln x+x\\cdot\\dfrac1x-1=\\ln x+1-1=\\ln x$. So $f$ decreases on $]0\\,;1]$ and increases on $[1\\,;+\\infty[$, minimum $f(1)=-1$.</p>` }
  ]
}

};

export default FR.map((l) => {
  if (!EN[l.id]) throw new Error('missing English block: ' + l.id);
  return { ...l, en: EN[l.id] };
});
