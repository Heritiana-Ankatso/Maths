export default {
  'pearson/pearson-histogram-cumulative': {
    fr: {
      example: `<p><b>Méthode : densité de fréquence, puis interpolation sur le graphique cumulé.</b> Temps d’attente de 100 clients : $0<t\\le 5 : 10$ ; $5<t\\le 15 : 30$ ; $15<t\\le 35 : 40$ ; $35<t\\le 75 : 20$.</p>
<ol>
<li>Largeurs : 5, 10, 20, 40. On divise chaque effectif par la largeur, pour que l’aire (et non la hauteur) représente l’effectif :</li>
</ol>
$$\\begin{aligned}&\\tfrac{10}{5}=2,\\ \\tfrac{30}{10}=3,\\\\&\\tfrac{40}{20}=2,\\ \\tfrac{20}{40}=0{,}5\\end{aligned}$$
<ol start="2">
<li>Effectifs cumulés aux bornes supérieures 5, 15, 35, 75 : $10$, $40$, $80$, $100$.</li>
<li>La médiane est la $50^e$ valeur ; elle est dans la classe 15–35 (cumul de 40 à 80). On suppose les valeurs réparties uniformément dans la classe :</li>
</ol>
$$\\begin{aligned}m&=15+\\tfrac{50-40}{80-40}\\times 20\\\\&=15+5=20\\end{aligned}$$
<p><b>Contrôle :</b> aires $2\\times5+3\\times10+2\\times20+0{,}5\\times40=100$ ✓ ; la médiane est 20 min.</p>`,
      mistakes: `<ul>
<li>❌ Prendre comme hauteur l’effectif 20 de la classe 35–75 → la barre paraît aussi grande que celle de 5–15 alors qu’elle est 4 fois plus large → ✅ hauteur $\\tfrac{20}{40}=0{,}5$.</li>
<li>❌ Placer l’effectif cumulé 40 au milieu de la classe 5–15 (en 10) → il s’est accumulé jusqu’à la fin de la classe → ✅ point $(15\\,;\\,40)$, borne supérieure.</li>
<li>❌ Chercher la médiane de 100 valeurs à la hauteur 100 → c’est le maximum, pas le milieu → ✅ lire à $\\tfrac{N}{2}=50$.</li>
</ul>`,
      recap: `<ul>
<li>Densité de fréquence $=\\dfrac{\\text{effectif}}{\\text{largeur}}$ ; l’aire d’une barre est l’effectif de sa classe.</li>
<li>Cumulés : effectif cumulé en fonction de la borne <b>supérieure</b> de chaque classe.</li>
<li>Médiane à $\\tfrac{N}{2}$, $Q_1$ à $\\tfrac{N}{4}$, $Q_3$ à $\\tfrac{3N}{4}$ ; écart interquartile $Q_3-Q_1$.</li>
<li>Dans une classe, on interpole linéairement : c’est une estimation.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: frequency density, then interpolation on the cumulative graph.</b> Waiting times of 100 customers: $0<t\\le 5 : 10$; $5<t\\le 15 : 30$; $15<t\\le 35 : 40$; $35<t\\le 75 : 20$.</p>
<ol>
<li>Class widths: 5, 10, 20, 40. Divide each frequency by its width, so that the <em>area</em> (not the height) shows the frequency:</li>
</ol>
$$\\begin{aligned}&\\tfrac{10}{5}=2,\\ \\tfrac{30}{10}=3,\\\\&\\tfrac{40}{20}=2,\\ \\tfrac{20}{40}=0.5\\end{aligned}$$
<ol start="2">
<li>Cumulative frequencies at the upper bounds 5, 15, 35, 75: $10$, $40$, $80$, $100$.</li>
<li>The median is the $50$th value; it lies in the class 15–35 (cumulative 40 to 80). Assume the values are spread evenly in the class:</li>
</ol>
$$\\begin{aligned}m&=15+\\tfrac{50-40}{80-40}\\times 20\\\\&=15+5=20\\end{aligned}$$
<p><b>Check:</b> areas $2\\times5+3\\times10+2\\times20+0.5\\times40=100$ ✓; the median is 20 minutes.</p>`,
      mistakes: `<ul>
<li>❌ Using the frequency 20 of the class 35–75 as the bar height → the bar looks as tall as the 5–15 one although it is 4 times wider → ✅ height $\\tfrac{20}{40}=0.5$.</li>
<li>❌ Plotting the cumulative frequency 40 at the middle of the class 5–15 (at 10) → the 40 values have built up by the <em>end</em> of the class → ✅ plot $(15,\\,40)$, the upper bound.</li>
<li>❌ Reading the median of 100 values at height 100 → that is the total, not the middle → ✅ read at $\\tfrac{N}{2}=50$.</li>
</ul>`,
      recap: `<ul>
<li>Frequency density $=\\dfrac{\\text{frequency}}{\\text{class width}}$; the area of a bar is the frequency of its class.</li>
<li>Cumulative graph: plot cumulative frequency against the <b>upper</b> bound of each class.</li>
<li>Median at $\\tfrac{N}{2}$, $Q_1$ at $\\tfrac{N}{4}$, $Q_3$ at $\\tfrac{3N}{4}$; interquartile range $Q_3-Q_1$.</li>
<li>Inside a class we interpolate linearly, so the result is an estimate.</li>
</ul>`,
    },
  },

  'ib/ib-transformations': {
    fr: {
      example: `<p><b>Méthode : factoriser $b$, puis suivre l’image d’un point.</b> Le point $(3,5)$ est sur $y=f(x)$. Où va-t-il sur $y=-f(2x+4)+1$ ?</p>
<ol>
<li>On met la forme $a\\,f(b(x-h))+k$ : comme $2x+4=2(x+2)$, on a $b=2$, $h=-2$, $a=-1$, $k=1$. (On factorise $b$ d’abord, sinon on lit mal la translation.)</li>
<li>Abscisse : on divise par $b$ puis on ajoute $h$ : $-2+\\tfrac{3}{2}=-0{,}5$.</li>
<li>Ordonnée : on multiplie par $a$ puis on ajoute $k$ : $-1\\times 5+1=-4$.</li>
</ol>
<p>L’image est $(-0{,}5\\,;\\,-4)$.</p>
<p><b>Contrôle :</b></p>
$$\\begin{aligned}g(-0{,}5)&=-f(-1+4)+1\\\\&=-f(3)+1\\\\&=-5+1=-4\\end{aligned}$$
<p>✓</p>`,
      mistakes: `<ul>
<li>❌ « $f(2x+4)$ : translation de 4 vers la gauche » → $2x+4=2(x+2)$, la translation est de 2 → ✅ vecteur $(-2,0)$ après l’étirement.</li>
<li>❌ « $f(2x)$ : la courbe est deux fois plus large » → $x$ est divisé par 2 pour une même ordonnée → ✅ étirement horizontal de rapport $\\tfrac12$ (plus étroite).</li>
<li>❌ « $y=f(x)-3$ translate vers la gauche de 3 » → $k$ s’ajoute à $y$ → ✅ translation de vecteur $(0,-3)$, vers le bas.</li>
</ul>`,
      recap: `<ul>
<li>$g(x)=a\\,f(b(x-h))+k$ : $(p,q)\\mapsto\\left(h+\\tfrac{p}{b},\\,aq+k\\right)$.</li>
<li>$a$ : étirement vertical (réflexion si $a<0$) ; $b$ : étirement horizontal de rapport $\\tfrac{1}{|b|}$.</li>
<li>$h$ et $k$ : translation de vecteur $(h,k)$.</li>
<li>Méthode : factoriser $b$ dans la parenthèse, puis suivre un point.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: factor out $b$, then follow the image of a point.</b> The point $(3,5)$ lies on $y=f(x)$. Where does it go on $y=-f(2x+4)+1$?</p>
<ol>
<li>Write the form $a\\,f(b(x-h))+k$: since $2x+4=2(x+2)$, we get $b=2$, $h=-2$, $a=-1$, $k=1$. (Factor out $b$ first, otherwise the translation is misread.)</li>
<li>x-coordinate: divide by $b$, then add $h$: $-2+\\tfrac{3}{2}=-0.5$.</li>
<li>y-coordinate: multiply by $a$, then add $k$: $-1\\times 5+1=-4$.</li>
</ol>
<p>The image is $(-0.5,\\,-4)$.</p>
<p><b>Check:</b></p>
$$\\begin{aligned}g(-0.5)&=-f(-1+4)+1\\\\&=-f(3)+1\\\\&=-5+1=-4\\end{aligned}$$
<p>✓</p>`,
      mistakes: `<ul>
<li>❌ “$f(2x+4)$ is a translation 4 units left” → $2x+4=2(x+2)$, so the translation is 2 → ✅ vector $(-2,0)$, applied after the stretch.</li>
<li>❌ “$f(2x)$ makes the graph twice as wide” → $x$ is halved for the same height → ✅ horizontal stretch of scale factor $\\tfrac12$ (narrower).</li>
<li>❌ “$y=f(x)-3$ moves the graph 3 to the left” → $k$ is added to $y$ → ✅ translation by vector $(0,-3)$, downwards.</li>
</ul>`,
      recap: `<ul>
<li>$g(x)=a\\,f(b(x-h))+k$: $(p,q)\\mapsto\\left(h+\\tfrac{p}{b},\\,aq+k\\right)$.</li>
<li>$a$: vertical stretch (reflection if $a<0$); $b$: horizontal stretch of scale factor $\\tfrac{1}{|b|}$.</li>
<li>$h$ and $k$: translation by vector $(h,k)$.</li>
<li>Method: factor $b$ out of the bracket, then follow one point.</li>
</ul>`,
    },
  },

  'pearson/pearson-standard-ratio': {
    fr: {
      example: `<p><b>Méthode : trouver la constante $k$, puis remplacer.</b> $y$ est inversement proportionnel à $x^2$ ; pour $x=4$, $y=5$. Trouver $y$ quand $x=10$.</p>
<ol>
<li>« Inversement proportionnel à $x^2$ » signifie $y=\\dfrac{k}{x^2}$ avec $k$ constant. On écrit d’abord cette forme, car elle fixe la relation.</li>
<li>On utilise le couple connu pour isoler $k$ :</li>
</ol>
$$\\begin{aligned}5&=\\tfrac{k}{4^2}\\\\k&=5\\times 16=80\\end{aligned}$$
<ol start="3">
<li>On remplace $x$ par la nouvelle valeur, avec le même $k$ :</li>
</ol>
$$\\begin{aligned}y&=\\tfrac{80}{10^2}\\\\&=\\tfrac{80}{100}=0{,}8\\end{aligned}$$
<p><b>Contrôle :</b> $x^2y$ doit rester constant : $16\\times 5=80$ et $100\\times 0{,}8=80$ ✓. De plus $x$ a augmenté, donc $y$ a diminué ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $y$ inversement proportionnel à $x^2$, donc $y=\\tfrac{k}{x}$ » → on oublie le carré → ✅ $y=\\tfrac{k}{x^2}$.</li>
<li>❌ $12{,}8\\times10^{-3}$ laissé tel quel en écriture scientifique → $12{,}8$ n’est pas entre 1 et 10 → ✅ $1{,}28\\times10^{-2}$.</li>
<li>❌ Vitesse moyenne de 60 km/h et 100 km/h : $\\tfrac{60+100}{2}=80$ → les durées sont différentes → ✅ distance totale ÷ durée totale.</li>
</ul>`,
      recap: `<ul>
<li>Directe : $y=kx$ ($\\tfrac{y}{x}$ constant). Inverse : $y=\\tfrac{k}{x}$ ($xy$ constant).</li>
<li>Méthode : écrire la forme, trouver $k$ avec le couple donné, remplacer.</li>
<li>Écriture scientifique : $a\\times10^n$ avec $1\\le a<10$.</li>
<li>Rapport $a:b:c$ : une part vaut $\\tfrac{Q}{a+b+c}$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: find the constant $k$, then substitute.</b> $y$ is inversely proportional to $x^2$; when $x=4$, $y=5$. Find $y$ when $x=10$.</p>
<ol>
<li>“Inversely proportional to $x^2$” means $y=\\dfrac{k}{x^2}$ with $k$ constant. Write this form first, since it fixes the relationship.</li>
<li>Use the known pair to find $k$:</li>
</ol>
$$\\begin{aligned}5&=\\tfrac{k}{4^2}\\\\k&=5\\times 16=80\\end{aligned}$$
<ol start="3">
<li>Substitute the new value of $x$, with the same $k$:</li>
</ol>
$$\\begin{aligned}y&=\\tfrac{80}{10^2}\\\\&=\\tfrac{80}{100}=0.8\\end{aligned}$$
<p><b>Check:</b> $x^2y$ should stay constant: $16\\times 5=80$ and $100\\times 0.8=80$ ✓. Also $x$ increased, so $y$ decreased ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$y$ is inversely proportional to $x^2$, so $y=\\tfrac{k}{x}$” → the square is forgotten → ✅ $y=\\tfrac{k}{x^2}$.</li>
<li>❌ Leaving $12.8\\times10^{-3}$ as standard form → $12.8$ is not between 1 and 10 → ✅ $1.28\\times10^{-2}$.</li>
<li>❌ Average speed for 60 km/h and 100 km/h: $\\tfrac{60+100}{2}=80$ → the times spent are different → ✅ total distance ÷ total time.</li>
</ul>`,
      recap: `<ul>
<li>Direct: $y=kx$ ($\\tfrac{y}{x}$ constant). Inverse: $y=\\tfrac{k}{x}$ ($xy$ constant).</li>
<li>Method: write the form, find $k$ from the given pair, substitute.</li>
<li>Standard form: $a\\times10^n$ with $1\\le a<10$.</li>
<li>Ratio $a:b:c$: one part is $\\tfrac{Q}{a+b+c}$.</li>
</ul>`,
    },
  },

  'francais/logarithme-neperien': {
    fr: {
      example: `<p><b>Méthode : résoudre une inéquation avec exposant grâce à $\\ln$.</b> Une substance perd 20 % de sa masse chaque heure : après $n$ heures il reste $0{,}8^n$ de la masse. À partir de quand reste-t-il au plus 10 % ?</p>
<ol>
<li>On pose $0{,}8^n\\le 0{,}1$. L’inconnue est en exposant, on passe donc au logarithme ; $\\ln$ est croissante, le sens est conservé :</li>
</ol>
$$\\begin{aligned}n\\ln 0{,}8&\\le\\ln 0{,}1\\end{aligned}$$
<ol start="2">
<li>$\\ln 0{,}8<0$ (car $0{,}8<1$). En divisant par ce nombre négatif, <b>on change le sens</b> :</li>
</ol>
$$\\begin{aligned}n&\\ge\\tfrac{\\ln 0{,}1}{\\ln 0{,}8}\\\\&\\approx\\tfrac{-2{,}303}{-0{,}2231}\\approx 10{,}32\\end{aligned}$$
<ol start="3">
<li>$n$ est entier : $n=11$ heures.</li>
</ol>
<p><b>Contrôle :</b> $0{,}8^{10}\\approx0{,}107>0{,}1$ et $0{,}8^{11}\\approx0{,}086\\le0{,}1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\ln(2+3)=\\ln 2+\\ln 3$ → c’est le produit qui devient somme : $\\ln 5\\approx1{,}609$ alors que $\\ln2+\\ln3\\approx1{,}792$ → ✅ $\\ln(2\\times3)=\\ln2+\\ln3$.</li>
<li>❌ $n\\ln 0{,}8\\le\\ln 0{,}1\\ \\Rightarrow\\ n\\le\\tfrac{\\ln0{,}1}{\\ln0{,}8}$ → on divise par un nombre négatif → ✅ le sens change : $n\\ge10{,}32$.</li>
<li>❌ Résoudre $\\ln(x-1)+\\ln(x-3)=\\ln3$ et garder $x=0$ → $\\ln(-1)$ n’existe pas → ✅ $x^2-4x=0$ donne $x=0$ ou $4$, mais le domaine est $x>3$ : seul $x=4$ convient.</li>
</ul>`,
      recap: `<ul>
<li>$\\ln x$ est l’unique solution de $\\mathrm{e}^y=x$, pour $x>0$ seulement.</li>
<li>$\\ln(ab)=\\ln a+\\ln b$, $\\ln\\tfrac ab=\\ln a-\\ln b$, $\\ln(a^n)=n\\ln a$.</li>
<li>$\\ln$ est strictement croissante, et $\\ln'(x)=\\tfrac1x$.</li>
<li>Inconnue en exposant : passer au $\\ln$ ; attention au signe de $\\ln a$ en divisant.</li>
<li>Avec des $\\ln(\\dots)$ : écrire d’abord le domaine.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: solve an exponent inequality using $\\ln$.</b> A substance loses 20% of its mass every hour, so after $n$ hours a fraction $0.8^n$ remains. When does at most 10% remain?</p>
<ol>
<li>Write $0.8^n\\le 0.1$. The unknown is in an exponent, so take logarithms; $\\ln$ is increasing, so the inequality keeps its direction:</li>
</ol>
$$\\begin{aligned}n\\ln 0.8&\\le\\ln 0.1\\end{aligned}$$
<ol start="2">
<li>$\\ln 0.8<0$ (because $0.8<1$). Dividing by this negative number <b>reverses the inequality</b>:</li>
</ol>
$$\\begin{aligned}n&\\ge\\tfrac{\\ln 0.1}{\\ln 0.8}\\\\&\\approx\\tfrac{-2.303}{-0.2231}\\approx 10.32\\end{aligned}$$
<ol start="3">
<li>$n$ is a whole number: $n=11$ hours.</li>
</ol>
<p><b>Check:</b> $0.8^{10}\\approx0.107>0.1$ and $0.8^{11}\\approx0.086\\le0.1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\ln(2+3)=\\ln 2+\\ln 3$ → it is a product that becomes a sum: $\\ln 5\\approx1.609$ but $\\ln2+\\ln3\\approx1.792$ → ✅ $\\ln(2\\times3)=\\ln2+\\ln3$.</li>
<li>❌ $n\\ln 0.8\\le\\ln 0.1\\ \\Rightarrow\\ n\\le\\tfrac{\\ln0.1}{\\ln0.8}$ → we divided by a negative number → ✅ the direction flips: $n\\ge10.32$.</li>
<li>❌ Solving $\\ln(x-1)+\\ln(x-3)=\\ln3$ and keeping $x=0$ → $\\ln(-1)$ does not exist → ✅ $x^2-4x=0$ gives $x=0$ or $4$, but the domain is $x>3$: only $x=4$ works.</li>
</ul>`,
      recap: `<ul>
<li>$\\ln x$ is the unique solution of $\\mathrm{e}^y=x$, defined only for $x>0$.</li>
<li>$\\ln(ab)=\\ln a+\\ln b$, $\\ln\\tfrac ab=\\ln a-\\ln b$, $\\ln(a^n)=n\\ln a$.</li>
<li>$\\ln$ is strictly increasing, and $\\ln'(x)=\\tfrac1x$.</li>
<li>Unknown in an exponent: take $\\ln$; watch the sign of $\\ln a$ when dividing.</li>
<li>With $\\ln(\\dots)$ terms: state the domain first.</li>
</ul>`,
    },
  },

  'ib/ib-log-equations': {
    fr: {
      example: `<p><b>Méthode : isoler la puissance, puis prendre le logarithme.</b> Résoudre $5\\times 3^x=200$ (3 chiffres significatifs).</p>
<ol>
<li>On divise par 5 pour isoler la puissance $3^x$ (le coefficient n’est pas dans l’exposant) :</li>
</ol>
$$\\begin{aligned}3^x&=\\tfrac{200}{5}=40\\end{aligned}$$
<ol start="2">
<li>On prend le $\\ln$ des deux membres (réversible, car $40>0$) : $x\\ln 3=\\ln 40$. La loi $\\ln(m^k)=k\\ln m$ fait descendre l’exposant.</li>
<li>On divise par $\\ln 3\\ne0$ :</li>
</ol>
$$\\begin{aligned}x&=\\tfrac{\\ln 40}{\\ln 3}\\\\&=\\tfrac{3{,}6889}{1{,}0986}\\approx 3{,}36\\end{aligned}$$
<p><b>Contrôle :</b> $3^3=27<40<81=3^4$, donc $x$ est entre 3 et 4 ✓.</p>`,
      mistakes: `<ul>
<li>❌ $5\\times3^x=200\\ \\Rightarrow\\ 15^x=200$ → le 5 multiplie la puissance, il ne se combine pas avec la base → ✅ $3^x=40$.</li>
<li>❌ $\\dfrac{\\ln 8}{\\ln 2}=\\ln\\dfrac{8}{2}=\\ln 4$ → un quotient de logarithmes n’est pas le logarithme d’un quotient → ✅ $\\dfrac{\\ln 8}{\\ln 2}=\\dfrac{3\\ln2}{\\ln2}=3$.</li>
<li>❌ $\\log_2x+\\log_2(x-2)=3$ : garder $x=-2$ après $x^2-2x-8=0$ → $\\log_2(-2)$ n’existe pas → ✅ il faut $x>2$, donc seul $x=4$ convient.</li>
</ul>`,
      recap: `<ul>
<li>$\\log_b(mn)=\\log_bm+\\log_bn$ ; $\\log_b\\tfrac mn=\\log_bm-\\log_bn$ ; $\\log_b(m^k)=k\\log_bm$.</li>
<li>$ab^x=c\\iff x=\\dfrac{\\ln(c/a)}{\\ln b}$ (avec $a,c>0$).</li>
<li>Méthode : isoler la puissance, passer au $\\ln$, diviser.</li>
<li>Équation en $\\log$ : regrouper, passer à la forme exponentielle, <b>rejeter</b> les arguments $\\le0$.</li>
<li>Second degré en $b^x$ : poser $u=b^x>0$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: isolate the power, then take logarithms.</b> Solve $5\\times 3^x=200$ (3 significant figures).</p>
<ol>
<li>Divide by 5 to isolate the power $3^x$ (the coefficient is not part of the exponent):</li>
</ol>
$$\\begin{aligned}3^x&=\\tfrac{200}{5}=40\\end{aligned}$$
<ol start="2">
<li>Take $\\ln$ of both sides (reversible, since $40>0$): $x\\ln 3=\\ln 40$. The law $\\ln(m^k)=k\\ln m$ brings the exponent down.</li>
<li>Divide by $\\ln 3\\ne0$:</li>
</ol>
$$\\begin{aligned}x&=\\tfrac{\\ln 40}{\\ln 3}\\\\&=\\tfrac{3.6889}{1.0986}\\approx 3.36\\end{aligned}$$
<p><b>Check:</b> $3^3=27<40<81=3^4$, so $x$ lies between 3 and 4 ✓.</p>`,
      mistakes: `<ul>
<li>❌ $5\\times3^x=200\\ \\Rightarrow\\ 15^x=200$ → the 5 multiplies the power, it does not combine with the base → ✅ $3^x=40$.</li>
<li>❌ $\\dfrac{\\ln 8}{\\ln 2}=\\ln\\dfrac{8}{2}=\\ln 4$ → a quotient of logarithms is not the logarithm of a quotient → ✅ $\\dfrac{\\ln 8}{\\ln 2}=\\dfrac{3\\ln2}{\\ln2}=3$.</li>
<li>❌ $\\log_2x+\\log_2(x-2)=3$: keeping $x=-2$ after $x^2-2x-8=0$ → $\\log_2(-2)$ does not exist → ✅ we need $x>2$, so only $x=4$ works.</li>
</ul>`,
      recap: `<ul>
<li>$\\log_b(mn)=\\log_bm+\\log_bn$; $\\log_b\\tfrac mn=\\log_bm-\\log_bn$; $\\log_b(m^k)=k\\log_bm$.</li>
<li>$ab^x=c\\iff x=\\dfrac{\\ln(c/a)}{\\ln b}$ (with $a,c>0$).</li>
<li>Method: isolate the power, take $\\ln$, divide.</li>
<li>Log equation: combine, convert to exponential form, <b>reject</b> arguments $\\le0$.</li>
<li>Quadratic in $b^x$: let $u=b^x>0$.</li>
</ul>`,
    },
  },

  'malagasy/fampitomboana-tabilao-velarana': {
    fr: {
      example: `<p><b>Méthode : découper le rectangle en dizaines et unités</b> pour calculer $36\\times27$ avec de petites tables.</p>
<ol>
<li>On décompose : $36=30+6$ et $27=20+7$. Les petites tables ($3\\times2$, $3\\times7$…) sont faciles à retenir.</li>
<li>Le rectangle se coupe en quatre morceaux (distributivité) :</li>
</ol>
$$\\begin{aligned}30\\times20&=600\\\\30\\times7&=210\\\\6\\times20&=120\\\\6\\times7&=42\\end{aligned}$$
<ol start="3">
<li>On additionne les aires des quatre morceaux, car l’aire du rectangle est la somme des aires :</li>
</ol>
$$\\begin{aligned}&600+210+120+42\\\\&=972\\end{aligned}$$
<p><b>Contrôle :</b> on change l’ordre, $27\\times36=27\\times30+27\\times6=810+162=972$ ✓. Estimation : $30\\times30=900$, proche de 972 ✓.</p>`,
      mistakes: `<ul>
<li>❌ $40\\times30=120$ → on a oublié les zéros des dizaines → ✅ $4\\times3=12$, puis on ajoute deux zéros : $1\\,200$.</li>
<li>❌ $23\\times14$ posée : $92+23=115$ → la deuxième ligne vaut $23\\times10=230$, pas $23$ → ✅ décaler d’un rang : $92+230=322$.</li>
<li>❌ $308\\times205$ : oublier le zéro de $205$ et écrire $308\\times25$ → le résultat est faux ($7\\,700$ au lieu de $63\\,140$) → ✅ $308\\times200+308\\times5=63\\,140$.</li>
</ul>`,
      recap: `<ul>
<li>$a\\times b=b\\times a$ et $a(b+c)=ab+ac$.</li>
<li>$(10p+u)(10q+v)=100pq+10(pv+uq)+uv$ : quatre morceaux.</li>
<li>Méthode : décomposer en dizaines et unités, multiplier, additionner.</li>
<li>Multiplier par 10 décale d’un rang ; on estime avant de calculer.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : zarao ho folo sy ray ny efatra-zoro mahitsizoro</b> hikajiana ny $36\\times27$ amin’ny tabilao kely.</p>
<ol>
<li>Zarao : $36=30+6$ ary $27=20+7$. Mora tadidina ny tabilao kely ($3\\times2$, $3\\times7$…).</li>
<li>Ny efatra-zoro mahitsizoro dia mizara ho ampahany efatra (distributivité) :</li>
</ol>
$$\\begin{aligned}30\\times20&=600\\\\30\\times7&=210\\\\6\\times20&=120\\\\6\\times7&=42\\end{aligned}$$
<ol start="3">
<li>Ampitomboy ny velaran’ny ampahany efatra, satria ny velaran’ny efatra-zoro dia ny fitambaran’izy ireo :</li>
</ol>
$$\\begin{aligned}&600+210+120+42\\\\&=972\\end{aligned}$$
<p><b>Fanamarinana :</b> ovay ny filaharana, $27\\times36=27\\times30+27\\times6=810+162=972$ ✓. Fanombanana : $30\\times30=900$, akaiky ny 972 ✓.</p>`,
      mistakes: `<ul>
<li>❌ $40\\times30=120$ → hadinoina ny aotra → ✅ $4\\times3=12$, ary asiana aotra roa : $1\\,200$.</li>
<li>❌ $23\\times14$ an-tsanganana : $92+23=115$ → ny andalana faharoa dia $23\\times10=230$, tsy $23$ → ✅ afindra iray rango : $92+230=322$.</li>
<li>❌ $308\\times205$ : hadinoina ny aotra ao amin’ny $205$ ka soratana $308\\times25$ → diso ny valiny → ✅ $308\\times200+308\\times5=63\\,140$.</li>
</ul>`,
      recap: `<ul>
<li>$a\\times b=b\\times a$ ary $a(b+c)=ab+ac$.</li>
<li>$(10p+u)(10q+v)=100pq+10(pv+uq)+uv$ : ampahany efatra.</li>
<li>Fomba : zarao ho folo sy ray, ampitomboy, ampitambaro.</li>
<li>Rehefa ampitomboina 10, mifindra iray rango ; tombano aloha ny valiny.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: split the rectangle into tens and ones</b> to work out $36\\times27$ with small tables.</p>
<ol>
<li>Break the numbers up: $36=30+6$ and $27=20+7$. Small facts like $3\\times2$ and $3\\times7$ are easy to remember.</li>
<li>The rectangle is cut into four pieces (distributive law):</li>
</ol>
$$\\begin{aligned}30\\times20&=600\\\\30\\times7&=210\\\\6\\times20&=120\\\\6\\times7&=42\\end{aligned}$$
<ol start="3">
<li>Add the four areas, because the area of the whole rectangle is the sum of its pieces:</li>
</ol>
$$\\begin{aligned}&600+210+120+42\\\\&=972\\end{aligned}$$
<p><b>Check:</b> swap the order, $27\\times36=27\\times30+27\\times6=810+162=972$ ✓. Estimate: $30\\times30=900$, close to 972 ✓.</p>`,
      mistakes: `<ul>
<li>❌ $40\\times30=120$ → the zeros were forgotten → ✅ $4\\times3=12$, then add two zeros: $1{,}200$.</li>
<li>❌ Long multiplication of $23\\times14$: $92+23=115$ → the second line is $23\\times10=230$, not $23$ → ✅ shift one place: $92+230=322$.</li>
<li>❌ $308\\times205$: ignoring the zero in $205$ and writing $308\\times25$ → the answer is wrong → ✅ $308\\times200+308\\times5=63{,}140$.</li>
</ul>`,
      recap: `<ul>
<li>$a\\times b=b\\times a$ and $a(b+c)=ab+ac$.</li>
<li>$(10p+u)(10q+v)=100pq+10(pv+uq)+uv$: four pieces.</li>
<li>Method: split into tens and ones, multiply, add.</li>
<li>Multiplying by 10 shifts one place; estimate before you calculate.</li>
</ul>`,
    },
  },

  'malagasy/talesa': {
    fr: {
      example: `<p><b>Méthode : écrire les rapports de Thalès</b> (partie sur tout) quand $(MN)\\parallel(BC)$. Données : $AM=4$, $AB=10$, $AN=6$, $BC=20$. Trouver $AC$ et $MN$.</p>
<ol>
<li>On calcule le rapport connu, partie sur tout, sur la droite $(AB)$ : $\\dfrac{AM}{AB}=\\dfrac{4}{10}=0{,}4$.</li>
<li>Le théorème dit que ce même rapport vaut $\\dfrac{AN}{AC}$ : $\\dfrac{6}{AC}=0{,}4$, donc $AC=\\dfrac{6}{0{,}4}=15$.</li>
<li>Il vaut aussi $\\dfrac{MN}{BC}$ :</li>
</ol>
$$\\begin{aligned}MN&=BC\\times0{,}4\\\\&=20\\times0{,}4=8\\end{aligned}$$
<p><b>Contrôle :</b> $\\dfrac{AN}{AC}=\\dfrac{6}{15}=0{,}4$ ✓ ; $\\dfrac{MN}{BC}=\\dfrac{8}{20}=0{,}4$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\dfrac{AM}{AB}=\\dfrac{AN}{NC}$ → on compare une partie sur le tout à une partie sur une autre partie → ✅ $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$.</li>
<li>❌ $\\dfrac{4}{10}=\\dfrac{6}{AC}\\Rightarrow AC=\\dfrac{6\\times4}{10}=2{,}4$ → on a mal fait le produit en croix ; $AC$ doit être plus grand que $AN$ → ✅ $AC=\\dfrac{6\\times10}{4}=15$.</li>
<li>❌ Pour prouver que $(MN)\\parallel(BC)$, écrire « Thalès donne $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$ » → on a supposé le parallélisme qu’on veut prouver → ✅ calculer les deux rapports, constater qu’ils sont égaux, conclure avec la réciproque.</li>
</ul>`,
      recap: `<ul>
<li>Si $(MN)\\parallel(BC)$ : $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}=\\dfrac{MN}{BC}$.</li>
<li>Réciproque : si $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$ (points alignés dans le même ordre), alors $(MN)\\parallel(BC)$.</li>
<li>Rapports égaux à vérifier ; s’ils diffèrent, les droites ne sont pas parallèles.</li>
<li>Méthode : partie sur tout, côté par côté, puis produit en croix.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : soraty ny tahana Talesa</b> (ampahany amin’ny manontolo) rehefa mifanitsy ny $(MN)$ sy $(BC)$. Angona : $AM=4$, $AB=10$, $AN=6$, $BC=20$. Tadiavo ny $AC$ sy ny $MN$.</p>
<ol>
<li>Kajio aloha ny tahana fantatra, ampahany amin’ny manontolo, eo amin’ny $(AB)$ : $\\dfrac{AM}{AB}=\\dfrac{4}{10}=0{,}4$.</li>
<li>Araka ny teorema, io tahana io ihany no $\\dfrac{AN}{AC}$ : $\\dfrac{6}{AC}=0{,}4$, ka $AC=\\dfrac{6}{0{,}4}=15$.</li>
<li>Io ihany koa no $\\dfrac{MN}{BC}$ :</li>
</ol>
$$\\begin{aligned}MN&=BC\\times0{,}4\\\\&=20\\times0{,}4=8\\end{aligned}$$
<p><b>Fanamarinana :</b> $\\dfrac{AN}{AC}=\\dfrac{6}{15}=0{,}4$ ✓ ; $\\dfrac{MN}{BC}=\\dfrac{8}{20}=0{,}4$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\dfrac{AM}{AB}=\\dfrac{AN}{NC}$ → ampahany amin’ny manontolo no ampitahaina amin’ny ampahany amin’ny ampahany hafa → ✅ $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$.</li>
<li>❌ $\\dfrac{4}{10}=\\dfrac{6}{AC}\\Rightarrow AC=\\dfrac{6\\times4}{10}=2{,}4$ → diso ny famerenana ny tahana ; tokony ho lehibe noho ny $AN$ ny $AC$ → ✅ $AC=\\dfrac{6\\times10}{4}=15$.</li>
<li>❌ Hanaporofoana fa mifanitsy ny $(MN)$ sy $(BC)$, manoratra hoe « Talesa dia $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$ » → noheverina mifanitsy ny zavatra tian’ny porofoina → ✅ kajio ny tahana roa, jereo raha mitovy, ary ampiasao ny teorema mifanohitra.</li>
</ul>`,
      recap: `<ul>
<li>Raha mifanitsy ny $(MN)$ sy $(BC)$ : $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}=\\dfrac{MN}{BC}$.</li>
<li>Teorema mifanohitra : raha mitovy ny $\\dfrac{AM}{AB}$ sy $\\dfrac{AN}{AC}$, dia mifanitsy ny $(MN)$ sy $(BC)$.</li>
<li>Raha tsy mitovy ny tahana, tsy mifanitsy ny tsipika.</li>
<li>Fomba : ampahany amin’ny manontolo, lafiny isaky ny lafiny, avy eo fampitomboana mifanalavitra.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: write the Thales ratios</b> (part over whole) when $(MN)\\parallel(BC)$. Given: $AM=4$, $AB=10$, $AN=6$, $BC=20$. Find $AC$ and $MN$.</p>
<ol>
<li>Compute the known ratio, part over whole, on the line $(AB)$: $\\dfrac{AM}{AB}=\\dfrac{4}{10}=0.4$.</li>
<li>The theorem says this same ratio equals $\\dfrac{AN}{AC}$: $\\dfrac{6}{AC}=0.4$, so $AC=\\dfrac{6}{0.4}=15$.</li>
<li>It also equals $\\dfrac{MN}{BC}$:</li>
</ol>
$$\\begin{aligned}MN&=BC\\times0.4\\\\&=20\\times0.4=8\\end{aligned}$$
<p><b>Check:</b> $\\dfrac{AN}{AC}=\\dfrac{6}{15}=0.4$ ✓; $\\dfrac{MN}{BC}=\\dfrac{8}{20}=0.4$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\dfrac{AM}{AB}=\\dfrac{AN}{NC}$ → a part over a whole is compared with a part over another part → ✅ $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$.</li>
<li>❌ $\\dfrac{4}{10}=\\dfrac{6}{AC}\\Rightarrow AC=\\dfrac{6\\times4}{10}=2.4$ → the cross-multiplication is upside down; $AC$ must be longer than $AN$ → ✅ $AC=\\dfrac{6\\times10}{4}=15$.</li>
<li>❌ To prove $(MN)\\parallel(BC)$, writing “by Thales, $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$” → this assumes the parallelism we want to prove → ✅ compute both ratios, see that they are equal, conclude with the converse.</li>
</ul>`,
      recap: `<ul>
<li>If $(MN)\\parallel(BC)$: $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}=\\dfrac{MN}{BC}$.</li>
<li>Converse: if $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$ (points on the sides, same order), then $(MN)\\parallel(BC)$.</li>
<li>If the ratios differ, the lines are not parallel.</li>
<li>Method: part over whole, side by side, then cross-multiply.</li>
</ul>`,
    },
  },

  'francais/racines-carrees': {
    fr: {
      example: `<p><b>Méthode : extraire les carrés parfaits</b> pour regrouper des racines semblables. Simplifier $A=\\sqrt{48}-\\sqrt{27}+\\sqrt{75}$.</p>
<ol>
<li>On cherche pour chaque nombre le plus grand carré parfait qui le divise, car $\\sqrt{ab}=\\sqrt a\\times\\sqrt b$ :</li>
</ol>
$$\\begin{aligned}\\sqrt{48}&=\\sqrt{16\\times3}=4\\sqrt3\\\\\\sqrt{27}&=\\sqrt{9\\times3}=3\\sqrt3\\\\\\sqrt{75}&=\\sqrt{25\\times3}=5\\sqrt3\\end{aligned}$$
<ol start="2">
<li>Tous les termes contiennent $\\sqrt3$ : on factorise, comme $4x-3x+5x$ :</li>
</ol>
$$\\begin{aligned}A&=(4-3+5)\\sqrt3\\\\&=6\\sqrt3\\end{aligned}$$
<p><b>Contrôle :</b> $6{,}928-5{,}196+8{,}660=10{,}392$ et $6\\sqrt3\\approx10{,}392$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\sqrt{9+16}=\\sqrt9+\\sqrt{16}=7$ → la racine ne se distribue pas sur une somme → ✅ $\\sqrt{25}=5$.</li>
<li>❌ $\\sqrt{(-3)^2}=-3$ → une racine carrée est positive ou nulle → ✅ $\\sqrt{9}=3$.</li>
<li>❌ $\\sqrt8+\\sqrt2=\\sqrt{10}$ → on ne peut pas additionner sous la racine → ✅ $2\\sqrt2+\\sqrt2=3\\sqrt2\\approx4{,}243$ (alors que $\\sqrt{10}\\approx3{,}162$).</li>
</ul>`,
      recap: `<ul>
<li>$\\sqrt a\\ge0$ et $(\\sqrt a)^2=a$ ; $\\sqrt{a^2}=|a|$.</li>
<li>$\\sqrt{ab}=\\sqrt a\\sqrt b$ et $\\sqrt{\\tfrac ab}=\\tfrac{\\sqrt a}{\\sqrt b}$, mais $\\sqrt{a+b}\\ne\\sqrt a+\\sqrt b$.</li>
<li>Simplifier : extraire le plus grand carré parfait ($\\sqrt{72}=6\\sqrt2$).</li>
<li>Dénominateur : multiplier par $\\sqrt a$ ou par la quantité conjuguée.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: take out perfect squares</b> to collect like roots. Simplify $A=\\sqrt{48}-\\sqrt{27}+\\sqrt{75}$.</p>
<ol>
<li>For each number, find the largest perfect square that divides it, since $\\sqrt{ab}=\\sqrt a\\times\\sqrt b$:</li>
</ol>
$$\\begin{aligned}\\sqrt{48}&=\\sqrt{16\\times3}=4\\sqrt3\\\\\\sqrt{27}&=\\sqrt{9\\times3}=3\\sqrt3\\\\\\sqrt{75}&=\\sqrt{25\\times3}=5\\sqrt3\\end{aligned}$$
<ol start="2">
<li>Every term contains $\\sqrt3$, so factor it out, just like $4x-3x+5x$:</li>
</ol>
$$\\begin{aligned}A&=(4-3+5)\\sqrt3\\\\&=6\\sqrt3\\end{aligned}$$
<p><b>Check:</b> $6.928-5.196+8.660=10.392$ and $6\\sqrt3\\approx10.392$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\sqrt{9+16}=\\sqrt9+\\sqrt{16}=7$ → a root does not split over a sum → ✅ $\\sqrt{25}=5$.</li>
<li>❌ $\\sqrt{(-3)^2}=-3$ → a square root is never negative → ✅ $\\sqrt{9}=3$.</li>
<li>❌ $\\sqrt8+\\sqrt2=\\sqrt{10}$ → numbers under roots cannot be added → ✅ $2\\sqrt2+\\sqrt2=3\\sqrt2\\approx4.243$ (whereas $\\sqrt{10}\\approx3.162$).</li>
</ul>`,
      recap: `<ul>
<li>$\\sqrt a\\ge0$ and $(\\sqrt a)^2=a$; $\\sqrt{a^2}=|a|$.</li>
<li>$\\sqrt{ab}=\\sqrt a\\sqrt b$ and $\\sqrt{\\tfrac ab}=\\tfrac{\\sqrt a}{\\sqrt b}$, but $\\sqrt{a+b}\\ne\\sqrt a+\\sqrt b$.</li>
<li>Simplify: take out the largest perfect square ($\\sqrt{72}=6\\sqrt2$).</li>
<li>Denominators: multiply by $\\sqrt a$ or by the conjugate.</li>
</ul>`,
    },
  },

  'francais/continuite-tvi': {
    fr: {
      example: `<p><b>Méthode : TVI + stricte monotonie</b> pour prouver qu’une équation a une unique solution. Montrer que $x^3+2x-4=0$ a une unique solution $\\alpha$ dans $[1\\,;\\,2]$ et l’encadrer.</p>
<ol>
<li>$f(x)=x^3+2x-4$ est un polynôme, donc continue sur $[1\\,;\\,2]$.</li>
<li>$f(1)=-1<0<8=f(2)$ : le TVI donne au moins une solution.</li>
<li>$f'(x)=3x^2+2>0$ : $f$ est strictement croissante, donc la solution est unique (la monotonie empêche de repasser par 0).</li>
<li>Encadrement par dichotomie, en cherchant le changement de signe :</li>
</ol>
$$\\begin{aligned}f(1{,}1)&=-0{,}469<0\\\\f(1{,}2)&=0{,}128>0\\end{aligned}$$
<p>Donc $\\alpha\\in\\,]1{,}1\\,;\\,1{,}2[$.</p>
<p><b>Contrôle :</b> $f(1{,}2)=1{,}728+2{,}4-4=0{,}128$ ✓ ; $f(1{,}1)=1{,}331+2{,}2-4=-0{,}469$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $x^2-1$ vaut $3>0$ en $-2$ et en $2$, donc n’a pas de solution sur $[-2\\,;\\,2]$ → le TVI ne dit rien si les signes sont égaux → ✅ il y a deux solutions, $-1$ et $1$.</li>
<li>❌ « $f$ est continue, donc la solution est unique » → le TVI donne seulement « au moins une » → ✅ pour l’unicité, ajouter la stricte monotonie (par exemple $f'>0$).</li>
<li>❌ « $|x|$ n’est pas dérivable en 0, donc pas continue » → dérivable entraîne continue, pas l’inverse → ✅ $|x|$ est continue en 0, car $\\lim_{x\\to0}|x|=0=|0|$.</li>
</ul>`,
      recap: `<ul>
<li>Continue en $a$ : $\\lim_{x\\to a}f(x)=f(a)$. Dérivable $\\Rightarrow$ continue (pas la réciproque).</li>
<li>TVI : $f$ continue sur $[a\\,;\\,b]$ et $k$ entre $f(a)$ et $f(b)$ $\\Rightarrow$ $f(x)=k$ a au moins une solution.</li>
<li>Avec $f$ strictement monotone : solution unique.</li>
<li>Méthode : continuité, signes aux bornes, monotonie, puis dichotomie pour l’encadrement.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: IVT + strict monotonicity</b> to prove an equation has exactly one solution. Show that $x^3+2x-4=0$ has a unique solution $\\alpha$ in $[1\\,;\\,2]$ and bracket it.</p>
<ol>
<li>$f(x)=x^3+2x-4$ is a polynomial, hence continuous on $[1\\,;\\,2]$.</li>
<li>$f(1)=-1<0<8=f(2)$: the intermediate value theorem gives at least one solution.</li>
<li>$f'(x)=3x^2+2>0$: $f$ is strictly increasing, so the solution is unique (it cannot return to 0).</li>
<li>Bracket it by bisection, looking for the sign change:</li>
</ol>
$$\\begin{aligned}f(1.1)&=-0.469<0\\\\f(1.2)&=0.128>0\\end{aligned}$$
<p>So $\\alpha\\in\\,]1.1\\,;\\,1.2[$.</p>
<p><b>Check:</b> $f(1.2)=1.728+2.4-4=0.128$ ✓; $f(1.1)=1.331+2.2-4=-0.469$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $x^2-1$ equals $3>0$ at $-2$ and at $2$, so it has no solution on $[-2\\,;\\,2]$ → the theorem says nothing when the signs are equal → ✅ there are two solutions, $-1$ and $1$.</li>
<li>❌ “$f$ is continuous, so the solution is unique” → the theorem only gives “at least one” → ✅ for uniqueness add strict monotonicity (e.g. $f'>0$).</li>
<li>❌ “$|x|$ is not differentiable at 0, so it is not continuous” → differentiable implies continuous, not the reverse → ✅ $|x|$ is continuous at 0, since $\\lim_{x\\to0}|x|=0=|0|$.</li>
</ul>`,
      recap: `<ul>
<li>Continuous at $a$: $\\lim_{x\\to a}f(x)=f(a)$. Differentiable $\\Rightarrow$ continuous (not the reverse).</li>
<li>IVT: $f$ continuous on $[a\\,;\\,b]$ and $k$ between $f(a)$ and $f(b)$ $\\Rightarrow$ $f(x)=k$ has at least one solution.</li>
<li>If $f$ is strictly monotone: the solution is unique.</li>
<li>Method: continuity, signs at the ends, monotonicity, then bisection to bracket.</li>
</ul>`,
    },
  },

  'sat/sat-right-triangles': {
    fr: {
      example: `<p><b>Méthode : un triangle rectangle « modèle » semblable.</b> Un triangle rectangle a $\\tan\\theta=\\dfrac{5}{12}$ et une hypoténuse de 39. Trouver $\\sin\\theta$, $\\cos\\theta$ et les côtés de l’angle droit.</p>
<ol>
<li>$\\tan\\theta=\\tfrac{\\text{opposé}}{\\text{adjacent}}$ : un triangle modèle a pour côtés 5 et 12. Son hypoténuse (Pythagore) :</li>
</ol>
$$\\begin{aligned}\\sqrt{5^2+12^2}&=\\sqrt{169}=13\\end{aligned}$$
<ol start="2">
<li>Donc $\\sin\\theta=\\tfrac{5}{13}$ et $\\cos\\theta=\\tfrac{12}{13}$. Ces rapports ne dépendent que de l’angle, pas de la taille.</li>
<li>Le vrai triangle est semblable, de facteur $\\tfrac{39}{13}=3$ : les côtés valent $15$ et $36$.</li>
</ol>
<p><b>Contrôle :</b> $15^2+36^2=225+1\\,296=1\\,521=39^2$ ✓ et $\\sin^2\\theta+\\cos^2\\theta=\\tfrac{25+144}{169}=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Côtés 5, 12, 13 : $\\sin\\theta=\\tfrac{12}{13}$ alors que 12 est le côté adjacent à $\\theta$ → ✅ $\\sin\\theta=\\tfrac{\\text{opposé}}{\\text{hypoténuse}}=\\tfrac{5}{13}$.</li>
<li>❌ $\\sin20^\\circ=\\cos20^\\circ$ → c’est avec le complémentaire que les rapports s’échangent → ✅ $\\sin20^\\circ=\\cos70^\\circ$.</li>
<li>❌ Triangle $30^\\circ$-$60^\\circ$-$90^\\circ$ de petit côté 5 : hypoténuse $5\\sqrt3$ → l’hypoténuse est le double du petit côté → ✅ hypoténuse $10$ et autre côté $5\\sqrt3$.</li>
</ul>`,
      recap: `<ul>
<li>$\\sin\\theta=\\tfrac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta=\\tfrac{\\text{adj}}{\\text{hyp}}$, $\\tan\\theta=\\tfrac{\\text{opp}}{\\text{adj}}$.</li>
<li>$\\sin\\theta=\\cos(90^\\circ-\\theta)$ et $\\sin^2\\theta+\\cos^2\\theta=1$.</li>
<li>$45^\\circ$-$45^\\circ$-$90^\\circ$ : $1:1:\\sqrt2$ ; $30^\\circ$-$60^\\circ$-$90^\\circ$ : $1:\\sqrt3:2$.</li>
<li>Méthode : prendre un triangle modèle semblable, puis multiplier par le facteur d’échelle.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: a similar “model” right triangle.</b> A right triangle has $\\tan\\theta=\\dfrac{5}{12}$ and hypotenuse 39. Find $\\sin\\theta$, $\\cos\\theta$ and the two legs.</p>
<ol>
<li>$\\tan\\theta=\\tfrac{\\text{opposite}}{\\text{adjacent}}$: a model triangle has legs 5 and 12. Its hypotenuse (Pythagoras):</li>
</ol>
$$\\begin{aligned}\\sqrt{5^2+12^2}&=\\sqrt{169}=13\\end{aligned}$$
<ol start="2">
<li>So $\\sin\\theta=\\tfrac{5}{13}$ and $\\cos\\theta=\\tfrac{12}{13}$. These ratios depend only on the angle, not on the size.</li>
<li>The real triangle is similar, with scale factor $\\tfrac{39}{13}=3$: the legs are $15$ and $36$.</li>
</ol>
<p><b>Check:</b> $15^2+36^2=225+1{,}296=1{,}521=39^2$ ✓ and $\\sin^2\\theta+\\cos^2\\theta=\\tfrac{25+144}{169}=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Sides 5, 12, 13: $\\sin\\theta=\\tfrac{12}{13}$ although 12 is the side adjacent to $\\theta$ → ✅ $\\sin\\theta=\\tfrac{\\text{opposite}}{\\text{hypotenuse}}=\\tfrac{5}{13}$.</li>
<li>❌ $\\sin20^\\circ=\\cos20^\\circ$ → the ratios swap for the complementary angle → ✅ $\\sin20^\\circ=\\cos70^\\circ$.</li>
<li>❌ $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle with shortest side 5: hypotenuse $5\\sqrt3$ → the hypotenuse is twice the short side → ✅ hypotenuse $10$ and other leg $5\\sqrt3$.</li>
</ul>`,
      recap: `<ul>
<li>$\\sin\\theta=\\tfrac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta=\\tfrac{\\text{adj}}{\\text{hyp}}$, $\\tan\\theta=\\tfrac{\\text{opp}}{\\text{adj}}$.</li>
<li>$\\sin\\theta=\\cos(90^\\circ-\\theta)$ and $\\sin^2\\theta+\\cos^2\\theta=1$.</li>
<li>$45^\\circ$-$45^\\circ$-$90^\\circ$: $1:1:\\sqrt2$; $30^\\circ$-$60^\\circ$-$90^\\circ$: $1:\\sqrt3:2$.</li>
<li>Method: take a similar model triangle, then multiply by the scale factor.</li>
</ul>`,
    },
  },
};
