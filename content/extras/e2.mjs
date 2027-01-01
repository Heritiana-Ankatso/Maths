export default {
  'sat/sat-quadratics': {
    fr: {
      example: `<p><b>Méthode : trouver le minimum avec le sommet.</b> Quelle est la valeur minimale de $f(x)=x^{2}+10x+21$ ?</p>
<ol>
<li>Comme $a=1>0$, la parabole est ouverte vers le haut : le sommet est un minimum (c’est ce que la question demande).</li>
<li>Abscisse du sommet : $x=-\\dfrac{b}{2a}=-\\dfrac{10}{2}=-5$. Le sommet est l’unique endroit où le carré de la forme canonique s’annule.</li>
<li>Valeur du minimum : $f(-5)=25-50+21=-4$.</li>
<li>Forme canonique : $f(x)=(x+5)^{2}-4$.</li>
</ol>
<p><b>Vérification.</b> En développant, $(x+5)^{2}-4=x^{2}+10x+21$ ✓. Les zéros sont $-3$ et $-7$ (car $(-3)(-7)=21$ et $-3-7=-10$) et leur milieu est $\\dfrac{-3+(-7)}{2}=-5$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x-3)^{2}-4$ a son sommet en $x=-3$ → le signe dans la parenthèse est l’opposé de l’abscisse → ✅ le sommet est en $x=3$.</li>
<li>❌ Pour $x^{2}-8x+c$, calculer $-8^{2}-4c=-64-4c$ → sans parenthèses, le signe moins n’est pas élevé au carré → ✅ $(-8)^{2}-4c=64-4c$.</li>
<li>❌ Pour $f(x)=-2(x-1)(x+3)$, prendre $x=\\dfrac{1+3}{2}=2$ → les zéros sont $1$ et $-3$, pas $1$ et $3$ → ✅ $x=\\dfrac{1+(-3)}{2}=-1$.</li>
</ul>`,
      recap: `<ul>
<li>Discriminant $b^{2}-4ac$ : $>0$ deux solutions, $=0$ une seule, $<0$ aucune.</li>
<li>Sommet : $x=-\\dfrac{b}{2a}$, ou le milieu des zéros $\\dfrac{p+q}{2}$ ; minimum si $a>0$, maximum si $a<0$.</li>
<li>Forme factorisée → zéros ; forme canonique $a(x-h)^{2}+k$ → extremum $k$.</li>
<li>Pour vérifier : développez la forme trouvée ou remplacez $x$ par une valeur simple.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: find the minimum using the vertex.</b> What is the minimum value of $f(x)=x^{2}+10x+21$?</p>
<ol>
<li>Since $a=1>0$, the parabola opens upward, so the vertex is a minimum (which is what the question asks for).</li>
<li>Vertex $x$-coordinate: $x=-\\dfrac{b}{2a}=-\\dfrac{10}{2}=-5$. This is the only place where the squared part of vertex form is 0.</li>
<li>Minimum value: $f(-5)=25-50+21=-4$.</li>
<li>Vertex form: $f(x)=(x+5)^{2}-4$.</li>
</ol>
<p><b>Check.</b> Expanding, $(x+5)^{2}-4=x^{2}+10x+21$ ✓. The zeros are $-3$ and $-7$ (because $(-3)(-7)=21$ and $-3-7=-10$), and their midpoint is $\\dfrac{-3+(-7)}{2}=-5$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x-3)^{2}-4$ has its vertex at $x=-3$ → the sign inside the bracket is the opposite of the $x$-coordinate → ✅ the vertex is at $x=3$.</li>
<li>❌ For $x^{2}-8x+c$, computing $-8^{2}-4c=-64-4c$ → without brackets the minus sign is not squared → ✅ $(-8)^{2}-4c=64-4c$.</li>
<li>❌ For $f(x)=-2(x-1)(x+3)$, using $x=\\dfrac{1+3}{2}=2$ → the zeros are $1$ and $-3$, not $1$ and $3$ → ✅ $x=\\dfrac{1+(-3)}{2}=-1$.</li>
</ul>`,
      recap: `<ul>
<li>Discriminant $b^{2}-4ac$: $>0$ two solutions, $=0$ exactly one, $<0$ none.</li>
<li>Vertex: $x=-\\dfrac{b}{2a}$, or the midpoint of the zeros $\\dfrac{p+q}{2}$; minimum if $a>0$, maximum if $a<0$.</li>
<li>Factored form → zeros; vertex form $a(x-h)^{2}+k$ → extreme value $k$.</li>
<li>To check: expand your form, or plug in an easy value of $x$.</li>
</ul>`,
    },
  },

  'malagasy/fraction': {
    fr: {
      example: `<p><b>Méthode : additionner avec le plus petit dénominateur commun.</b> Calculons $\\tfrac{3}{8}+\\tfrac{5}{12}$.</p>
<ol>
<li>On ne peut additionner que des parts de même taille : il faut un dénominateur commun.</li>
<li>On cherche le plus petit multiple commun de 8 et 12 : $24$ (et non $8\\times 12=96$, qui donnerait des nombres plus grands).</li>
<li>On multiplie en haut et en bas par le même nombre, pour ne pas changer la valeur : $\\tfrac{3}{8}=\\tfrac{3\\times 3}{8\\times 3}=\\tfrac{9}{24}$ et $\\tfrac{5}{12}=\\tfrac{5\\times 2}{12\\times 2}=\\tfrac{10}{24}$.</li>
<li>On additionne les numérateurs et on garde le dénominateur : $\\tfrac{9}{24}+\\tfrac{10}{24}=\\tfrac{19}{24}$.</li>
</ol>
<p><b>Vérification.</b> $\\tfrac{3}{8}=0{,}375$ et $\\tfrac{5}{12}\\approx 0{,}417$ ; la somme est environ $0{,}792$, et $\\tfrac{19}{24}\\approx 0{,}792$ ✓. Et 19 est premier avec 24 : on ne peut plus simplifier.</p>`,
      mistakes: `<ul>
<li>❌ $\\tfrac{1}{2}+\\tfrac{1}{3}=\\tfrac{2}{5}$ → on n’additionne pas les dénominateurs, les parts n’ont pas la même taille → ✅ $\\tfrac{3}{6}+\\tfrac{2}{6}=\\tfrac{5}{6}$.</li>
<li>❌ $\\tfrac{2}{3}=\\tfrac{2}{6}$ (on a multiplié seulement le bas par 2) → la fraction a changé de valeur → ✅ $\\tfrac{2}{3}=\\tfrac{4}{6}$, on multiplie le haut et le bas.</li>
<li>❌ $\\tfrac{6}{9}=\\tfrac{3}{6}$ (on a retiré 3 en haut et en bas) → on simplifie en divisant, pas en soustrayant → ✅ $\\tfrac{6}{9}=\\tfrac{6\\div 3}{9\\div 3}=\\tfrac{2}{3}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\dfrac{a}{b}=\\dfrac{k\\times a}{k\\times b}$ : multiplier (ou diviser) le haut et le bas par le même nombre ne change pas la fraction.</li>
<li>Pour additionner ou soustraire : même dénominateur, puis on opère sur les numérateurs seulement.</li>
<li>Pour comparer : mettre au même dénominateur et comparer les numérateurs.</li>
<li>Finir en simplifiant le résultat si possible.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : ampiana amin’ny isa ambany iombonana kely indrindra.</b> Kajio $\\tfrac{3}{8}+\\tfrac{5}{12}$.</p>
<ol>
<li>Ny ampahany mitovy habe ihany no azo ampiana : ilaina ny isa ambany iray.</li>
<li>Tadiavo ny isa kely indrindra izay ao amin’ny tabilaon’ny 8 sy 12 : $24$ (tsy ilaina ny $8\\times 12=96$, satria lehibe kokoa).</li>
<li>Ampitomboy amin’ny isa iray ny ambony sy ny ambany, mba tsy hiova ny sanda : $\\tfrac{3}{8}=\\tfrac{3\\times 3}{8\\times 3}=\\tfrac{9}{24}$ ary $\\tfrac{5}{12}=\\tfrac{5\\times 2}{12\\times 2}=\\tfrac{10}{24}$.</li>
<li>Ampio ny isa ambony, ary tazony ny isa ambany : $\\tfrac{9}{24}+\\tfrac{10}{24}=\\tfrac{19}{24}$.</li>
</ol>
<p><b>Fanamarinana.</b> $\\tfrac{3}{8}=0{,}375$ ary $\\tfrac{5}{12}\\approx 0{,}417$ ; ny fitambarany dia eo amin’ny $0{,}792$, ary $\\tfrac{19}{24}\\approx 0{,}792$ ✓. Tsy azo atao tsotra intsony ny $\\tfrac{19}{24}$.</p>`,
      mistakes: `<ul>
<li>❌ $\\tfrac{1}{2}+\\tfrac{1}{3}=\\tfrac{2}{5}$ → tsy ampiana ny isa ambany, satria tsy mitovy habe ny ampahany → ✅ $\\tfrac{3}{6}+\\tfrac{2}{6}=\\tfrac{5}{6}$.</li>
<li>❌ $\\tfrac{2}{3}=\\tfrac{2}{6}$ (ny ambany ihany no nampitomboina 2) → niova ny sanda → ✅ $\\tfrac{2}{3}=\\tfrac{4}{6}$, ampitomboina ny ambony sy ny ambany.</li>
<li>❌ $\\tfrac{6}{9}=\\tfrac{3}{6}$ (nalana 3 ny ambony sy ny ambany) → zarana no atao rehefa manatsotra, tsy alana → ✅ $\\tfrac{6}{9}=\\tfrac{6\\div 3}{9\\div 3}=\\tfrac{2}{3}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\dfrac{a}{b}=\\dfrac{k\\times a}{k\\times b}$ : tsy miova ny fraction raha ampitomboina na zaraina amin’ny isa iray ny ambony sy ny ambany.</li>
<li>Hampiana na hanala : ataovy mitovy ny isa ambany, avy eo ny isa ambony ihany no kajiana.</li>
<li>Hampitahana : ataovy mitovy ny isa ambany, avy eo ampitahao ny isa ambony.</li>
<li>Farany, ataovy tsotra ny valiny raha azo atao.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: add using the lowest common denominator.</b> Let us compute $\\tfrac{3}{8}+\\tfrac{5}{12}$.</p>
<ol>
<li>Only parts of the same size can be added, so we need a common denominator.</li>
<li>The smallest common multiple of 8 and 12 is $24$ (not $8\\times 12=96$, which gives bigger numbers).</li>
<li>Multiply top and bottom by the same number so the value does not change: $\\tfrac{3}{8}=\\tfrac{3\\times 3}{8\\times 3}=\\tfrac{9}{24}$ and $\\tfrac{5}{12}=\\tfrac{5\\times 2}{12\\times 2}=\\tfrac{10}{24}$.</li>
<li>Add the numerators and keep the denominator: $\\tfrac{9}{24}+\\tfrac{10}{24}=\\tfrac{19}{24}$.</li>
</ol>
<p><b>Check.</b> $\\tfrac{3}{8}=0.375$ and $\\tfrac{5}{12}\\approx 0.417$; the sum is about $0.792$, and $\\tfrac{19}{24}\\approx 0.792$ ✓. Also 19 and 24 share no factor, so it cannot be simplified.</p>`,
      mistakes: `<ul>
<li>❌ $\\tfrac{1}{2}+\\tfrac{1}{3}=\\tfrac{2}{5}$ → denominators are not added, the parts are not the same size → ✅ $\\tfrac{3}{6}+\\tfrac{2}{6}=\\tfrac{5}{6}$.</li>
<li>❌ $\\tfrac{2}{3}=\\tfrac{2}{6}$ (only the bottom was multiplied by 2) → the value has changed → ✅ $\\tfrac{2}{3}=\\tfrac{4}{6}$, multiply top and bottom.</li>
<li>❌ $\\tfrac{6}{9}=\\tfrac{3}{6}$ (subtracted 3 from top and bottom) → we simplify by dividing, not subtracting → ✅ $\\tfrac{6}{9}=\\tfrac{6\\div 3}{9\\div 3}=\\tfrac{2}{3}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\dfrac{a}{b}=\\dfrac{k\\times a}{k\\times b}$: multiplying or dividing top and bottom by the same number keeps the fraction the same.</li>
<li>To add or subtract: same denominator first, then work on the numerators only.</li>
<li>To compare: give them the same denominator and compare the numerators.</li>
<li>Finish by simplifying the result if possible.</li>
</ul>`,
    },
  },

  'malagasy/fanampiana-fanalana-retenue': {
    fr: {
      example: `<p><b>Méthode : soustraction posée avec emprunts.</b> Calculons $6\\,150-2\\,378$.</p>
<ol>
<li>On aligne les chiffres par colonnes (unités sous unités, etc.) et on commence par la droite.</li>
<li>Unités : $0-8$ est impossible. On emprunte 1 dizaine (10 unités) : $10-8=2$. Il reste $4$ dizaines.</li>
<li>Dizaines : $4-7$ est impossible. On emprunte 1 centaine : $14-7=7$. Il reste $0$ centaine.</li>
<li>Centaines : $0-3$ est impossible. On emprunte 1 millier : $10-3=7$. Il reste $5$ milliers.</li>
<li>Milliers : $5-2=3$.</li>
</ol>
<p>Résultat : $3\\,772$. On emprunte parce que 1 dans une colonne vaut 10 dans la colonne de droite : la valeur de $6\\,150$ ne change pas.</p>
<p><b>Vérification.</b> $3\\,772+2\\,378=6\\,150$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $52-38$ : en unités, $2-8$ devient $8-2=6$ → on ne peut pas inverser les chiffres d’une soustraction → ✅ on emprunte : $12-8=4$, puis $4-3=1$, soit $14$.</li>
<li>❌ $478+365=833$ → on a oublié la retenue des dizaines ($7+6=13$, retenue 1 qu’il faut ajouter aux centaines) → ✅ $4+3+1=8$ et le résultat est $843$.</li>
<li>❌ $42-17=35$ → on a emprunté 1 dizaine mais on n’a pas diminué les dizaines de 4 → ✅ $12-7=5$ puis $3-1=2$, soit $25$.</li>
</ul>`,
      recap: `<ul>
<li>On pose les nombres en colonnes et on calcule de la droite vers la gauche.</li>
<li>Addition : si la colonne dépasse 9, on écrit l’unité et on retient 1 pour la colonne suivante.</li>
<li>Soustraction : si le chiffre du haut est trop petit, on emprunte 1 à la colonne de gauche (il vaut 10 ici) et on le retire là-bas.</li>
<li>Vérification : $(a-b)+b=a$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : fanalana an-tsanganana misy findrana.</b> Kajio $6\\,150-2\\,378$.</p>
<ol>
<li>Atao mitovy tsanganana ny tarehimarika (ray eo ambanin’ny ray, sns.) ary atomboka amin’ny ankavanana.</li>
<li>Ray : $0-8$ tsy azo atao. Mindrana folo iray (10 ray) : $10-8=2$. Mijanona $4$ folo.</li>
<li>Folo : $4-7$ tsy azo atao. Mindrana zato iray : $14-7=7$. Mijanona $0$ zato.</li>
<li>Zato : $0-3$ tsy azo atao. Mindrana arivo iray : $10-3=7$. Mijanona $5$ arivo.</li>
<li>Arivo : $5-2=3$.</li>
</ol>
<p>Valiny : $3\\,772$. Mindrana satria 1 ao amin’ny tsanganana iray dia 10 ao amin’ny tsanganana eo an-kavanany : tsy miova ny sanda an’ny $6\\,150$.</p>
<p><b>Fanamarinana.</b> $3\\,772+2\\,378=6\\,150$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $52-38$ : amin’ny ray, $2-8$ atao $8-2=6$ → tsy azo ovaina ny filaharan’ny tarehimarika amin’ny fanalana → ✅ mindrana : $12-8=4$, avy eo $4-3=1$, izany hoe $14$.</li>
<li>❌ $478+365=833$ → hadino ny retenue avy amin’ny folo ($7+6=13$, retenue 1 izay ampiana amin’ny zato) → ✅ $4+3+1=8$, ka $843$ ny valiny.</li>
<li>❌ $42-17=35$ → nindrana folo iray, nefa tsy nahena ny folo 4 → ✅ $12-7=5$ avy eo $3-1=2$, izany hoe $25$.</li>
</ul>`,
      recap: `<ul>
<li>Apetraka an-tsanganana ny isa ary kajiana manomboka amin’ny ankavanana.</li>
<li>Fanampiana : raha mihoatra ny 9 ny tsanganana, soratana ny ray ary tazonina 1 ho an’ny tsanganana manaraka.</li>
<li>Fanalana : raha kely loatra ny tarehimarika eny ambony, mindrana 1 avy amin’ny tsanganana ankavia (10 eto izy) ary ahena izy eo.</li>
<li>Fanamarinana : $(a-b)+b=a$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: column subtraction with borrowing.</b> Let us compute $6\\,150-2\\,378$.</p>
<ol>
<li>Line up the digits in columns (ones under ones, and so on) and start on the right.</li>
<li>Ones: $0-8$ is impossible. Borrow 1 ten (10 ones): $10-8=2$. There are $4$ tens left.</li>
<li>Tens: $4-7$ is impossible. Borrow 1 hundred: $14-7=7$. There are $0$ hundreds left.</li>
<li>Hundreds: $0-3$ is impossible. Borrow 1 thousand: $10-3=7$. There are $5$ thousands left.</li>
<li>Thousands: $5-2=3$.</li>
</ol>
<p>Result: $3\\,772$. We may borrow because 1 in one column equals 10 in the column to its right, so the value of $6\\,150$ does not change.</p>
<p><b>Check.</b> $3\\,772+2\\,378=6\\,150$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $52-38$: in the ones, $2-8$ becomes $8-2=6$ → you cannot swap the digits in a subtraction → ✅ borrow: $12-8=4$, then $4-3=1$, giving $14$.</li>
<li>❌ $478+365=833$ → the carry from the tens was forgotten ($7+6=13$, carry 1 to add to the hundreds) → ✅ $4+3+1=8$, so the result is $843$.</li>
<li>❌ $42-17=35$ → a ten was borrowed but the 4 tens were not reduced → ✅ $12-7=5$ then $3-1=2$, giving $25$.</li>
</ul>`,
      recap: `<ul>
<li>Write the numbers in columns and work from right to left.</li>
<li>Addition: if a column goes over 9, write the ones digit and carry 1 to the next column.</li>
<li>Subtraction: if the top digit is too small, borrow 1 from the column on the left (it is worth 10 here) and reduce that column.</li>
<li>Check: $(a-b)+b=a$.</li>
</ul>`,
    },
  },

  'ib/ib-quadratics': {
    fr: {
      example: `<p><b>Méthode : compléter le carré pour lire le sommet et résoudre.</b> Soit $f(x)=3x^{2}+12x+5$. (a) Écrire $f$ sous forme canonique. (b) En déduire l’ensemble image. (c) Résoudre $f(x)=0$.</p>
<ol>
<li>On met 3 en facteur pour que le carré ait pour coefficient 1 : $f(x)=3(x^{2}+4x)+5$.</li>
<li>On complète : $x^{2}+4x=(x+2)^{2}-4$, donc $f(x)=3(x+2)^{2}-12+5=3(x+2)^{2}-7$.</li>
<li>Le carré est toujours $\\ge 0$ et $a=3>0$ : le minimum vaut $-7$, en $x=-2$. L’image est donc $f(x)\\ge -7$.</li>
<li>$f(x)=0\\iff 3(x+2)^{2}=7$, soit $x=-2\\pm\\sqrt{\\tfrac{7}{3}}=-2\\pm\\dfrac{\\sqrt{21}}{3}$.</li>
</ol>
<p><b>Vérification.</b> $3(x+2)^{2}-7=3x^{2}+12x+12-7=3x^{2}+12x+5$ ✓. Discriminant : $144-60=84>0$, cohérent avec deux racines ✓.</p>`,
      mistakes: `<ul>
<li>❌ $x^{2}+6x+1=(x+3)^{2}+1$ → on a oublié de retirer le $9$ ajouté par le carré → ✅ $(x+3)^{2}-9+1=(x+3)^{2}-8$.</li>
<li>❌ Pour $x^{2}-2x-3$, $\\Delta=4-4\\times 1\\times 3=-8$, « pas de racine » → le signe de $c=-3$ a été perdu → ✅ $\\Delta=4-4(1)(-3)=16>0$, racines $3$ et $-1$.</li>
<li>❌ Pour $2x^{2}+6x-8=0$, $\\alpha+\\beta=3$ et $\\alpha\\beta=-8$ → il faut diviser par $a$ et mettre le signe moins de la somme → ✅ $\\alpha+\\beta=-\\dfrac{6}{2}=-3$ et $\\alpha\\beta=\\dfrac{-8}{2}=-4$.</li>
</ul>`,
      recap: `<ul>
<li>Trois formes : développée $ax^{2}+bx+c$, factorisée $a(x-p)(x-q)$, canonique $a(x-h)^{2}+k$.</li>
<li>Sommet $(h,k)$ avec $h=-\\dfrac{b}{2a}$ ; axe de symétrie $x=h$, au milieu des racines.</li>
<li>$\\Delta=b^{2}-4ac$ : $>0$ deux racines, $=0$ une racine double, $<0$ aucune.</li>
<li>$\\alpha+\\beta=-\\dfrac{b}{a}$ et $\\alpha\\beta=\\dfrac{c}{a}$.</li>
<li>« Show that » : chaque étape visible ; « Hence » : utiliser le résultat précédent.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: complete the square to read the vertex and solve.</b> Let $f(x)=3x^{2}+12x+5$. (a) Write $f$ in vertex form. (b) Hence write down the range. (c) Solve $f(x)=0$.</p>
<ol>
<li>Factor out 3 so the squared term has coefficient 1: $f(x)=3(x^{2}+4x)+5$.</li>
<li>Complete the square: $x^{2}+4x=(x+2)^{2}-4$, so $f(x)=3(x+2)^{2}-12+5=3(x+2)^{2}-7$.</li>
<li>The square is always $\\ge 0$ and $a=3>0$, so the minimum is $-7$, at $x=-2$. The range is $f(x)\\ge -7$.</li>
<li>$f(x)=0\\iff 3(x+2)^{2}=7$, so $x=-2\\pm\\sqrt{\\tfrac{7}{3}}=-2\\pm\\dfrac{\\sqrt{21}}{3}$.</li>
</ol>
<p><b>Check.</b> $3(x+2)^{2}-7=3x^{2}+12x+12-7=3x^{2}+12x+5$ ✓. Discriminant: $144-60=84>0$, consistent with two roots ✓.</p>`,
      mistakes: `<ul>
<li>❌ $x^{2}+6x+1=(x+3)^{2}+1$ → the $9$ created by the square was not subtracted → ✅ $(x+3)^{2}-9+1=(x+3)^{2}-8$.</li>
<li>❌ For $x^{2}-2x-3$, $\\Delta=4-4\\times 1\\times 3=-8$, “no roots” → the sign of $c=-3$ was lost → ✅ $\\Delta=4-4(1)(-3)=16>0$, roots $3$ and $-1$.</li>
<li>❌ For $2x^{2}+6x-8=0$, $\\alpha+\\beta=3$ and $\\alpha\\beta=-8$ → you must divide by $a$ and keep the minus sign in the sum → ✅ $\\alpha+\\beta=-\\dfrac{6}{2}=-3$ and $\\alpha\\beta=\\dfrac{-8}{2}=-4$.</li>
</ul>`,
      recap: `<ul>
<li>Three forms: standard $ax^{2}+bx+c$, factorised $a(x-p)(x-q)$, vertex $a(x-h)^{2}+k$.</li>
<li>Vertex $(h,k)$ with $h=-\\dfrac{b}{2a}$; axis of symmetry $x=h$, midway between the roots.</li>
<li>$\\Delta=b^{2}-4ac$: $>0$ two roots, $=0$ one repeated root, $<0$ none.</li>
<li>$\\alpha+\\beta=-\\dfrac{b}{a}$ and $\\alpha\\beta=\\dfrac{c}{a}$.</li>
<li>“Show that”: every step visible; “Hence”: use the previous result.</li>
</ul>`,
    },
  },

  'malagasy/fihodinana-zoro': {
    fr: {
      example: `<p><b>Méthode : rotation d’un quart de tour par la règle des coordonnées.</b> Trouvons l’image de $A(4\\,;\\,-2)$ par la rotation de centre O, de $90^\\circ$ dans le sens des aiguilles d’une montre.</p>
<ol>
<li>Les formules du cours sont dans le sens inverse. Un quart de tour horaire $=360^\\circ-90^\\circ=270^\\circ$ dans le sens inverse.</li>
<li>Pour $270^\\circ$ : $(x\\,;\\,y)\\to(y\\,;\\,-x)$.</li>
<li>Avec $x=4$ et $y=-2$ : $(y\\,;\\,-x)=(-2\\,;\\,-4)$. Donc $A'(-2\\,;\\,-4)$.</li>
</ol>
<p><b>Vérification 1.</b> En trois quarts de tour inverses : $(4\\,;\\,-2)\\to(2\\,;\\,4)\\to(-4\\,;\\,2)\\to(-2\\,;\\,-4)$ ✓.</p>
<p><b>Vérification 2.</b> La rotation garde la distance à O : $4^{2}+(-2)^{2}=20$ et $(-2)^{2}+(-4)^{2}=20$ ✓. De plus A est en bas à droite et A′ en bas à gauche : c’est bien un quart de tour horaire.</p>`,
      mistakes: `<ul>
<li>❌ $90^\\circ$ inverse de $(5\\,;\\,2)$ : $(2\\,;\\,-5)$ → c’est le quart de tour horaire → ✅ $(x\\,;\\,y)\\to(-y\\,;\\,x)$, donc $(-2\\,;\\,5)$.</li>
<li>❌ Un quart de tour horaire $\\times\\,3$ $=270^\\circ$ = $270^\\circ$ dans le sens inverse → le sens change le résultat → ✅ $270^\\circ$ horaire $=360^\\circ-270^\\circ=90^\\circ$ dans le sens inverse.</li>
<li>❌ Demi-tour de $(2\\,;\\,3)$ : $(-2\\,;\\,3)$ → on n’a changé que le signe de $x$ (c’est une symétrie) → ✅ $(x\\,;\\,y)\\to(-x\\,;\\,-y)$, donc $(-2\\,;\\,-3)$.</li>
</ul>`,
      recap: `<ul>
<li>Tour complet $360^\\circ$ ; demi-tour $180^\\circ$ ; quart de tour $90^\\circ$.</li>
<li>Autour de O, sens inverse : $90^\\circ:(x\\,;\\,y)\\to(-y\\,;\\,x)$ ; $180^\\circ:(-x\\,;\\,-y)$ ; $270^\\circ:(y\\,;\\,-x)$.</li>
<li>Les angles s’ajoutent ; $360^\\circ$ ne change rien.</li>
<li>Horaire $\\theta$ = sens inverse $360^\\circ-\\theta$. On vérifie avec la distance à O.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : fihodinana ampahefatra amin’ny fitsipiky ny coordonnées.</b> Tadiavo ny sarin’ny $A(4\\,;\\,-2)$ amin’ny fihodinana manodidina ny O, $90^\\circ$ araka ny fanondro ora.</p>
<ol>
<li>Mifanohitra amin’ny fanondro ora ny formulan’ny lesona. Ny ampahefatra araka ny fanondro ora $=360^\\circ-90^\\circ=270^\\circ$ mifanohitra amin’ny fanondro ora.</li>
<li>Ho an’ny $270^\\circ$ : $(x\\,;\\,y)\\to(y\\,;\\,-x)$.</li>
<li>Raha $x=4$ ary $y=-2$ : $(y\\,;\\,-x)=(-2\\,;\\,-4)$. Ka $A'(-2\\,;\\,-4)$.</li>
</ol>
<p><b>Fanamarinana 1.</b> Telo ampahefatra mifanohitra amin’ny fanondro ora : $(4\\,;\\,-2)\\to(2\\,;\\,4)\\to(-4\\,;\\,2)\\to(-2\\,;\\,-4)$ ✓.</p>
<p><b>Fanamarinana 2.</b> Tsy miova ny elanelan’ny teboka sy ny O : $4^{2}+(-2)^{2}=20$ ary $(-2)^{2}+(-4)^{2}=20$ ✓. Eo ambany ankavanana ny A, eo ambany ankavia ny A′ : ampahefatra araka ny fanondro ora tokoa.</p>`,
      mistakes: `<ul>
<li>❌ $90^\\circ$ mifanohitra amin’ny fanondro ora ho an’ny $(5\\,;\\,2)$ : $(2\\,;\\,-5)$ → izany no ampahefatra araka ny fanondro ora → ✅ $(x\\,;\\,y)\\to(-y\\,;\\,x)$, ka $(-2\\,;\\,5)$.</li>
<li>❌ Telo ampahefatra araka ny fanondro ora $=270^\\circ$ mifanohitra amin’ny fanondro ora → miova ny valiny raha miova ny lalana → ✅ $270^\\circ$ araka ny fanondro ora $=360^\\circ-270^\\circ=90^\\circ$ mifanohitra.</li>
<li>❌ Antsasany amin’ny $(2\\,;\\,3)$ : $(-2\\,;\\,3)$ → ny famantarana an’ny $x$ ihany no novana (symétrie izany) → ✅ $(x\\,;\\,y)\\to(-x\\,;\\,-y)$, ka $(-2\\,;\\,-3)$.</li>
</ul>`,
      recap: `<ul>
<li>Iray manontolo $360^\\circ$ ; antsasany $180^\\circ$ ; ampahefatra $90^\\circ$.</li>
<li>Manodidina ny O, mifanohitra amin’ny fanondro ora : $90^\\circ:(x\\,;\\,y)\\to(-y\\,;\\,x)$ ; $180^\\circ:(-x\\,;\\,-y)$ ; $270^\\circ:(y\\,;\\,-x)$.</li>
<li>Mitambatra ny zoro ; tsy mampiova ny $360^\\circ$.</li>
<li>$\\theta$ araka ny fanondro ora = $360^\\circ-\\theta$ mifanohitra. Hamarino amin’ny elanelan’ny O.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: quarter-turn using the coordinate rule.</b> Find the image of $A(4,\\,-2)$ under the rotation about O of $90^\\circ$ clockwise.</p>
<ol>
<li>The rules in the lesson are anticlockwise. A clockwise quarter turn $=360^\\circ-90^\\circ=270^\\circ$ anticlockwise.</li>
<li>For $270^\\circ$: $(x,\\,y)\\to(y,\\,-x)$.</li>
<li>With $x=4$ and $y=-2$: $(y,\\,-x)=(-2,\\,-4)$. So $A'(-2,\\,-4)$.</li>
</ol>
<p><b>Check 1.</b> Three anticlockwise quarter turns: $(4,\\,-2)\\to(2,\\,4)\\to(-4,\\,2)\\to(-2,\\,-4)$ ✓.</p>
<p><b>Check 2.</b> A rotation keeps the distance to O: $4^{2}+(-2)^{2}=20$ and $(-2)^{2}+(-4)^{2}=20$ ✓. Also A is bottom right and A′ is bottom left: that is a clockwise quarter turn.</p>`,
      mistakes: `<ul>
<li>❌ Anticlockwise $90^\\circ$ of $(5,\\,2)$ gives $(2,\\,-5)$ → that is the clockwise quarter turn → ✅ $(x,\\,y)\\to(-y,\\,x)$, so $(-2,\\,5)$.</li>
<li>❌ Three clockwise quarter turns $=270^\\circ$ anticlockwise → the direction changes the result → ✅ $270^\\circ$ clockwise $=360^\\circ-270^\\circ=90^\\circ$ anticlockwise.</li>
<li>❌ Half turn of $(2,\\,3)$ gives $(-2,\\,3)$ → only the sign of $x$ changed (that is a reflection) → ✅ $(x,\\,y)\\to(-x,\\,-y)$, so $(-2,\\,-3)$.</li>
</ul>`,
      recap: `<ul>
<li>Full turn $360^\\circ$; half turn $180^\\circ$; quarter turn $90^\\circ$.</li>
<li>About O, anticlockwise: $90^\\circ:(x,\\,y)\\to(-y,\\,x)$; $180^\\circ:(-x,\\,-y)$; $270^\\circ:(y,\\,-x)$.</li>
<li>Angles add up; $360^\\circ$ changes nothing.</li>
<li>Clockwise $\\theta$ = anticlockwise $360^\\circ-\\theta$. Check with the distance to O.</li>
</ul>`,
    },
  },

  'francais/logarithme-decimal-equations-exponentielles': {
    fr: {
      example: `<p><b>Méthode : passer au logarithme pour faire descendre l’exposant.</b> Résoudre $2^{x+1}=3^{x}$.</p>
<ol>
<li>L’inconnue est dans les deux exposants : on applique $\\ln$ aux deux membres (positifs, et $\\ln$ est injective) : $(x+1)\\ln 2=x\\ln 3$.</li>
<li>On développe et on regroupe les termes en $x$ : $x\\ln 2+\\ln 2=x\\ln 3$, soit $\\ln 2=x(\\ln 3-\\ln 2)$.</li>
<li>Comme $\\ln 3-\\ln 2\\ne 0$, on divise :</li>
</ol>
$$\\begin{aligned}x&=\\dfrac{\\ln 2}{\\ln 3-\\ln 2}\\\\&=\\dfrac{\\ln 2}{\\ln 1{,}5}\\approx 1{,}71\\,.\\end{aligned}$$
<p><b>Vérification.</b> $2^{x+1}=2^{2{,}71}\\approx 6{,}54$ et $3^{1{,}71}\\approx 6{,}54$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\log(10+100)=\\log 10+\\log 100=3$ → le logarithme transforme un produit en somme, pas une somme → ✅ $\\log(10\\times 100)=1+2=3$, alors que $\\log 110\\approx 2{,}04$.</li>
<li>❌ $2^{x}=8\\Rightarrow x=\\ln(8\\div 2)\\approx 1{,}39$ → la solution est un quotient de logarithmes, pas le logarithme d’un quotient → ✅ $x=\\dfrac{\\ln 8}{\\ln 2}=3$.</li>
<li>❌ $0{,}5^{x}<0{,}25\\Rightarrow x<2$ → on divise par $\\ln 0{,}5<0$, donc le sens change → ✅ $x>2$ (par exemple $0{,}5^{3}=0{,}125<0{,}25$).</li>
</ul>`,
      recap: `<ul>
<li>$\\log x=\\dfrac{\\ln x}{\\ln 10}$ ; $\\log(xy)=\\log x+\\log y$ ; $\\log(x^{n})=n\\log x$.</li>
<li>$a^{x}=b\\iff x=\\dfrac{\\ln b}{\\ln a}$ (avec $a>0$, $a\\ne 1$, $b>0$).</li>
<li>Inéquation $a^{x}<b$ : le sens est conservé si $a>1$, inversé si $0<a<1$.</li>
<li>Nombre de chiffres de $N$ : $\\lfloor\\log N\\rfloor+1$.</li>
<li>Équation en $a^{2x}$ et $a^{x}$ : poser $X=a^{x}>0$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: take logarithms to bring the exponent down.</b> Solve $2^{x+1}=3^{x}$.</p>
<ol>
<li>The unknown is in both exponents, so apply $\\ln$ to both sides (both positive, and $\\ln$ is one-to-one): $(x+1)\\ln 2=x\\ln 3$.</li>
<li>Expand and collect the terms in $x$: $x\\ln 2+\\ln 2=x\\ln 3$, so $\\ln 2=x(\\ln 3-\\ln 2)$.</li>
<li>Since $\\ln 3-\\ln 2\\ne 0$, divide:</li>
</ol>
$$\\begin{aligned}x&=\\dfrac{\\ln 2}{\\ln 3-\\ln 2}\\\\&=\\dfrac{\\ln 2}{\\ln 1.5}\\approx 1.71\\,.\\end{aligned}$$
<p><b>Check.</b> $2^{x+1}=2^{2.71}\\approx 6.54$ and $3^{1.71}\\approx 6.54$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\log(10+100)=\\log 10+\\log 100=3$ → a logarithm turns a product into a sum, not a sum → ✅ $\\log(10\\times 100)=1+2=3$, whereas $\\log 110\\approx 2.04$.</li>
<li>❌ $2^{x}=8\\Rightarrow x=\\ln(8\\div 2)\\approx 1.39$ → the solution is a quotient of logarithms, not the logarithm of a quotient → ✅ $x=\\dfrac{\\ln 8}{\\ln 2}=3$.</li>
<li>❌ $0.5^{x}<0.25\\Rightarrow x<2$ → we divide by $\\ln 0.5<0$, so the inequality flips → ✅ $x>2$ (for example $0.5^{3}=0.125<0.25$).</li>
</ul>`,
      recap: `<ul>
<li>$\\log x=\\dfrac{\\ln x}{\\ln 10}$; $\\log(xy)=\\log x+\\log y$; $\\log(x^{n})=n\\log x$.</li>
<li>$a^{x}=b\\iff x=\\dfrac{\\ln b}{\\ln a}$ (with $a>0$, $a\\ne 1$, $b>0$).</li>
<li>Inequality $a^{x}<b$: same direction if $a>1$, reversed if $0<a<1$.</li>
<li>Number of digits of $N$: $\\lfloor\\log N\\rfloor+1$.</li>
<li>Equation in $a^{2x}$ and $a^{x}$: set $X=a^{x}>0$.</li>
</ul>`,
    },
  },

  'malagasy/mety-hitranga': {
    fr: {
      example: `<p><b>Méthode : probabilité = cas favorables ÷ cas possibles.</b> On tire au hasard un billet numéroté de 1 à 20. Quelle est la probabilité d’obtenir un multiple de 4 ? de ne pas en obtenir ?</p>
<ol>
<li>Les 20 billets ont la même chance d’être tirés : on peut utiliser $P(A)=\\dfrac{k}{n}$ avec $n=20$.</li>
<li>On liste les cas favorables (multiples de 4) : $4,\\ 8,\\ 12,\\ 16,\\ 20$, donc $k=5$.</li>
<li>$P(A)=\\dfrac{5}{20}=\\dfrac{1}{4}$.</li>
<li>« Ne pas obtenir » est l’événement contraire, donc $P(\\text{non }A)=1-\\dfrac{1}{4}=\\dfrac{3}{4}$ (plus rapide que de compter 15 billets).</li>
</ol>
<p><b>Vérification.</b> On compte $20-5=15$ billets qui ne sont pas des multiples de 4 et $\\dfrac{15}{20}=\\dfrac{3}{4}$ ✓. De plus $\\dfrac{1}{4}+\\dfrac{3}{4}=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Sac de 2 boules rouges et 6 blanches : $P(\\text{rouge})=\\dfrac{2}{6}$ → on a comparé aux blanches au lieu du total → ✅ $P=\\dfrac{2}{2+6}=\\dfrac{2}{8}=\\dfrac{1}{4}$.</li>
<li>❌ 3 boules rouges sur 5 : $P=\\dfrac{5}{3}$ → le nombre favorable est en haut ; une probabilité ne dépasse jamais 1 → ✅ $P=\\dfrac{3}{5}$.</li>
<li>❌ Deux pièces, « 0, 1 ou 2 faces », donc $P(2\\text{ faces})=\\dfrac{1}{3}$ → ces trois cas ne sont pas équiprobables → ✅ issues PP, PF, FP, FF : $P=\\dfrac{1}{4}$.</li>
</ul>`,
      recap: `<ul>
<li>Issues équiprobables : $P(A)=\\dfrac{k}{n}$ (cas favorables sur cas possibles).</li>
<li>$0\\le P(A)\\le 1$ ; $0$ = impossible, $1$ = certain.</li>
<li>$P(\\text{non }A)=1-P(A)$.</li>
<li>Avant de calculer, listez bien toutes les issues et vérifiez qu’elles ont la même chance.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : mety hitranga = isan’ny tranga tadiavina ÷ isan’ny tranga rehetra mety.</b> Misarika tampoka karatra iray misy laharana 1 hatramin’ny 20. Ohatrinona ny mety hitranga ho isa mitombo ao amin’ny tabilaon’ny 4 ? ary tsy ho izany ?</p>
<ol>
<li>Mitovy ny fahafahan’ny karatra 20 rehetra ho voasarika : azo ampiasaina ny $P(A)=\\dfrac{k}{n}$ miaraka amin’ny $n=20$.</li>
<li>Lisitro ny tranga tadiavina (ao amin’ny tabilaon’ny 4) : $4,\\ 8,\\ 12,\\ 16,\\ 20$, ka $k=5$.</li>
<li>$P(A)=\\dfrac{5}{20}=\\dfrac{1}{4}$.</li>
<li>Ny « tsy ho izany » dia ny mifanohitra amin’ny $A$, ka $P(\\text{tsy }A)=1-\\dfrac{1}{4}=\\dfrac{3}{4}$ (haingana kokoa noho ny mamaky karatra 15).</li>
</ol>
<p><b>Fanamarinana.</b> Misy $20-5=15$ ny karatra tsy ao amin’ny tabilaon’ny 4, ary $\\dfrac{15}{20}=\\dfrac{3}{4}$ ✓. Ary $\\dfrac{1}{4}+\\dfrac{3}{4}=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Kitapo misy baolina mena 2 sy fotsy 6 : $P(\\text{mena})=\\dfrac{2}{6}$ → nampitahaina tamin’ny fotsy fa tsy tamin’ny baolina rehetra → ✅ $P=\\dfrac{2}{2+6}=\\dfrac{2}{8}=\\dfrac{1}{4}$.</li>
<li>❌ Baolina mena 3 amin’ny 5 : $P=\\dfrac{5}{3}$ → eo ambony ny isan’ny tranga tadiavina ; tsy mihoatra ny 1 mihitsy ny mety hitranga → ✅ $P=\\dfrac{3}{5}$.</li>
<li>❌ Vola roa, « 0, 1 na 2 Face », ka $P(\\text{Face roa})=\\dfrac{1}{3}$ → tsy mitovy ny fahafahan’ireo tranga telo ireo → ✅ valiny : FF, FP, PF, PP ; $P=\\dfrac{1}{4}$.</li>
</ul>`,
      recap: `<ul>
<li>Raha mitovy ny fahafahan’ny valiny rehetra : $P(A)=\\dfrac{k}{n}$.</li>
<li>$0\\le P(A)\\le 1$ ; $0$ = tsy mety, $1$ = azo antoka.</li>
<li>$P(\\text{tsy }A)=1-P(A)$.</li>
<li>Alohan’ny kajy, lisitro ny valiny rehetra ary jereo raha mitovy ny fahafahany.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: probability = favourable outcomes ÷ possible outcomes.</b> A ticket numbered 1 to 20 is drawn at random. What is the probability of a multiple of 4? of not getting one?</p>
<ol>
<li>All 20 tickets are equally likely, so we can use $P(A)=\\dfrac{k}{n}$ with $n=20$.</li>
<li>List the favourable outcomes (multiples of 4): $4,\\ 8,\\ 12,\\ 16,\\ 20$, so $k=5$.</li>
<li>$P(A)=\\dfrac{5}{20}=\\dfrac{1}{4}$.</li>
<li>“Not getting one” is the opposite event, so $P(\\text{not }A)=1-\\dfrac{1}{4}=\\dfrac{3}{4}$ (quicker than counting 15 tickets).</li>
</ol>
<p><b>Check.</b> There are $20-5=15$ tickets that are not multiples of 4, and $\\dfrac{15}{20}=\\dfrac{3}{4}$ ✓. Also $\\dfrac{1}{4}+\\dfrac{3}{4}=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Bag with 2 red and 6 white balls: $P(\\text{red})=\\dfrac{2}{6}$ → red was compared with white instead of with the total → ✅ $P=\\dfrac{2}{2+6}=\\dfrac{2}{8}=\\dfrac{1}{4}$.</li>
<li>❌ 3 red balls out of 5: $P=\\dfrac{5}{3}$ → the favourable number goes on top; a probability never exceeds 1 → ✅ $P=\\dfrac{3}{5}$.</li>
<li>❌ Two coins, “0, 1 or 2 heads”, so $P(2\\text{ heads})=\\dfrac{1}{3}$ → these three cases are not equally likely → ✅ outcomes HH, HT, TH, TT: $P=\\dfrac{1}{4}$.</li>
</ul>`,
      recap: `<ul>
<li>Equally likely outcomes: $P(A)=\\dfrac{k}{n}$ (favourable over possible).</li>
<li>$0\\le P(A)\\le 1$; $0$ = impossible, $1$ = certain.</li>
<li>$P(\\text{not }A)=1-P(A)$.</li>
<li>Before computing, list all outcomes and check they are equally likely.</li>
</ul>`,
    },
  },

  'malagasy/signe-trinome': {
    fr: {
      example: `<p><b>Méthode : signe du trinôme avec les racines et le signe de $a$.</b> Résoudre $-x^{2}+x+6>0$.</p>
<ol>
<li>On calcule $\\Delta=1^{2}-4(-1)(6)=25>0$ : il y a deux racines, donc un tableau de signes avec deux changements.</li>
<li>$x_{1,2}=\\dfrac{-1\\mp 5}{-2}$, soit $x_{1}=-2$ et $x_{2}=3$.</li>
<li>Ici $a=-1<0$ : le trinôme a le signe de $a$ (négatif) à l’extérieur des racines et le signe contraire (positif) entre elles.</li>
<li>On veut $>0$ strictement : les racines sont exclues. Solution : $]-2\\,;\\,3[$.</li>
</ol>
<p><b>Vérification.</b> En $x=0$ : $6>0$ ✓ (0 est dans l’intervalle). En $x=4$ : $-16+4+6=-6<0$ ✓ (4 est dehors).</p>`,
      mistakes: `<ul>
<li>❌ Pour $-x^{2}+x+6>0$, répondre « à l’extérieur des racines » → on a oublié que $a=-1<0$ inverse les signes → ✅ positif entre les racines : $]-2\\,;\\,3[$.</li>
<li>❌ $x^{2}+x+1>0$ : $\\Delta=-3<0$, donc « pas de solution » → $\\Delta<0$ signifie que le trinôme ne s’annule pas et garde le signe de $a=1>0$ → ✅ l’ensemble des solutions est $\\mathbb{R}$.</li>
<li>❌ $x^{2}-4x+3\\le 0$ : solution $]1\\,;\\,3[$ → l’inégalité est large, les racines comptent → ✅ $[1\\,;\\,3]$.</li>
</ul>`,
      recap: `<ul>
<li>$\\Delta>0$ : signe de $a$ à l’extérieur des racines, signe contraire entre elles.</li>
<li>$\\Delta=0$ : signe de $a$ partout, nul en $x_{0}=-\\dfrac{b}{2a}$.</li>
<li>$\\Delta<0$ : signe de $a$ partout, jamais nul.</li>
<li>Méthode : $\\Delta$, racines, signe de $a$, tableau, puis crochets ouverts pour $<,>$ et fermés pour $\\le,\\ge$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : famantarana ny trinôme amin’ny fototra sy ny famantaran’ny $a$.</b> Vahao $-x^{2}+x+6>0$.</p>
<ol>
<li>Kajio $\\Delta=1^{2}-4(-1)(6)=25>0$ : misy fototra roa, ka misy fiovana famantarana roa ao amin’ny tabilao.</li>
<li>$x_{1,2}=\\dfrac{-1\\mp 5}{-2}$, izany hoe $x_{1}=-2$ ary $x_{2}=3$.</li>
<li>Eto $a=-1<0$ : mitovy famantarana amin’ny $a$ (ratsy) ny trinôme ivelan’ny fototra ary mifanohitra (tsara) eo anelanelany.</li>
<li>Tadiavina ny $>0$ tanteraka : ivoahana ny fototra. Vahaolana : $]-2\\,;\\,3[$.</li>
</ol>
<p><b>Fanamarinana.</b> Amin’ny $x=0$ : $6>0$ ✓ (ao anatin’ny elanelana ny 0). Amin’ny $x=4$ : $-16+4+6=-6<0$ ✓ (ivelany ny 4).</p>`,
      mistakes: `<ul>
<li>❌ Ho an’ny $-x^{2}+x+6>0$, valiana hoe « ivelan’ny fototra » → hadino fa $a=-1<0$ no mamadika ny famantarana → ✅ tsara eo anelanelan’ny fototra : $]-2\\,;\\,3[$.</li>
<li>❌ $x^{2}+x+1>0$ : $\\Delta=-3<0$, ka « tsy misy vahaolana » → ny $\\Delta<0$ dia midika fa tsy 0 mihitsy ny trinôme ary mitovy famantarana amin’ny $a=1>0$ → ✅ ny vahaolana dia $\\mathbb{R}$ manontolo.</li>
<li>❌ $x^{2}-4x+3\\le 0$ : vahaolana $]1\\,;\\,3[$ → tafiditra ny fototra rehefa $\\le$ → ✅ $[1\\,;\\,3]$.</li>
</ul>`,
      recap: `<ul>
<li>$\\Delta>0$ : famantarana an’ny $a$ ivelan’ny fototra, mifanohitra eo anelanelany.</li>
<li>$\\Delta=0$ : famantarana an’ny $a$ foana, 0 amin’ny $x_{0}=-\\dfrac{b}{2a}$.</li>
<li>$\\Delta<0$ : famantarana an’ny $a$ foana, tsy 0 mihitsy.</li>
<li>Dingana : $\\Delta$, fototra, famantaran’ny $a$, tabilao, avy eo crochet misokatra ho an’ny $<,>$ ary mihidy ho an’ny $\\le,\\ge$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: sign of a quadratic from its roots and the sign of $a$.</b> Solve $-x^{2}+x+6>0$.</p>
<ol>
<li>Compute $\\Delta=1^{2}-4(-1)(6)=25>0$: there are two roots, so the sign table has two changes.</li>
<li>$x_{1,2}=\\dfrac{-1\\mp 5}{-2}$, so $x_{1}=-2$ and $x_{2}=3$.</li>
<li>Here $a=-1<0$: the quadratic has the sign of $a$ (negative) outside the roots and the opposite sign (positive) between them.</li>
<li>We want $>0$ strictly, so the roots are excluded. Solution: $]-2\\,;\\,3[$.</li>
</ol>
<p><b>Check.</b> At $x=0$: $6>0$ ✓ (0 is inside the interval). At $x=4$: $-16+4+6=-6<0$ ✓ (4 is outside).</p>`,
      mistakes: `<ul>
<li>❌ For $-x^{2}+x+6>0$, answering “outside the roots” → forgetting that $a=-1<0$ reverses the signs → ✅ positive between the roots: $]-2\\,;\\,3[$.</li>
<li>❌ $x^{2}+x+1>0$: $\\Delta=-3<0$, so “no solution” → $\\Delta<0$ means the quadratic never vanishes and keeps the sign of $a=1>0$ → ✅ the solution set is all of $\\mathbb{R}$.</li>
<li>❌ $x^{2}-4x+3\\le 0$: solution $]1\\,;\\,3[$ → the inequality is not strict, so the roots count → ✅ $[1\\,;\\,3]$.</li>
</ul>`,
      recap: `<ul>
<li>$\\Delta>0$: sign of $a$ outside the roots, opposite sign between them.</li>
<li>$\\Delta=0$: sign of $a$ everywhere, zero at $x_{0}=-\\dfrac{b}{2a}$.</li>
<li>$\\Delta<0$: sign of $a$ everywhere, never zero.</li>
<li>Method: $\\Delta$, roots, sign of $a$, table, then open brackets for $<,>$ and closed for $\\le,\\ge$.</li>
</ul>`,
    },
  },
};
