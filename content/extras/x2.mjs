export default {
  'malagasy/velaran-endrika': {
    fr: {
      example: `<p><b>Méthode : formule du trapèze</b> $A=(B+b)\\times h\\div 2$.</p>
<p>Un terrain en forme de trapèze a deux côtés parallèles de $14\\ \\text{m}$ et $6\\ \\text{m}$, distants de $9\\ \\text{m}$.</p>
<ol>
<li>On repère les <b>bases</b> (les côtés parallèles) $B=14$ et $b=6$, et la <b>hauteur</b> $h=9$ (perpendiculaire aux bases, pas le côté penché).</li>
<li>Deux trapèzes identiques forment un parallélogramme de base $B+b$ : on additionne donc les bases, puis on prend la moitié.</li>
</ol>
$$\\begin{aligned}A&=(14+6)\\times 9\\div 2\\\\&=20\\times 9\\div 2\\\\&=90\\ \\text{m}^2\\end{aligned}$$
<p><b>Contrôle :</b> rectangle $6\\times 9=54$ plus triangle de base $14-6=8$ : $8\\times 9\\div 2=36$, et $54+36=90$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Trapèze de bases $14$ et $6$, hauteur $9$ : $14+6\\times 9\\div 2=68$ → on oublie les parenthèses, seul $6$ est multiplié → ✅ $(14+6)\\times 9\\div 2=90$.</li>
<li>❌ Triangle de base $10$, hauteur $6$ : $A=10\\times 6=60$ → on a oublié la moitié, le triangle est la moitié d’un parallélogramme → ✅ $10\\times 6\\div 2=30$.</li>
<li>❌ Utiliser le côté penché ($7$) comme hauteur dans un parallélogramme de base $9$ → la hauteur est perpendiculaire à la base → ✅ prendre la hauteur tracée à angle droit (par exemple $5$) : $9\\times 5=45$.</li>
</ul>`,
      recap: `<ul>
<li>Parallélogramme : $A=B\\times h$ ; triangle : $A=B\\times h\\div 2$.</li>
<li>Trapèze : $A=(B+b)\\times h\\div 2$.</li>
<li>La hauteur est toujours perpendiculaire à la base choisie.</li>
<li>Méthode : reconnaître la figure, relever base(s) et hauteur, calculer, donner l’unité en $\\text{m}^2$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : ny formula an’ny trapèze</b> $A=(B+b)\\times h\\div 2$.</p>
<p>Saha miendrika trapèze : ny lafiny mifanitsy dia $14\\ \\text{m}$ sy $6\\ \\text{m}$, ary $9\\ \\text{m}$ ny elanelan’izy roa.</p>
<ol>
<li>Tadiavo ny <b>fototra</b> roa (ny lafiny mifanitsy) $B=14$ sy $b=6$, ary ny <b>haavo</b> $h=9$ (mahitsizoro amin’ny fototra, tsy ny lafiny miolaola).</li>
<li>Trapèze roa mitovy dia mameno parallélogramme manana fototra $B+b$. Ka ampiana ny fototra roa, dia raisina ny antsasany.</li>
</ol>
$$\\begin{aligned}A&=(14+6)\\times 9\\div 2\\\\&=20\\times 9\\div 2\\\\&=90\\ \\text{m}^2\\end{aligned}$$
<p><b>Fanamarinana :</b> efatra-zoro mahitsizoro $6\\times 9=54$ ary telozoro fototra $14-6=8$ : $8\\times 9\\div 2=36$. $54+36=90$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Trapèze fototra $14$ sy $6$, haavo $9$ : $14+6\\times 9\\div 2=68$ → hadino ny parenthèse, ny $6$ ihany no nampitomboina → ✅ $(14+6)\\times 9\\div 2=90$.</li>
<li>❌ Telozoro fototra $10$, haavo $6$ : $A=10\\times 6=60$ → hadino ny antsasany, ny telozoro dia antsasan’ny parallélogramme → ✅ $10\\times 6\\div 2=30$.</li>
<li>❌ Ataon’ny haavo ny lafiny miolaola ($7$) ao amin’ny parallélogramme fototra $9$ → mahitsizoro amin’ny fototra ny haavo → ✅ raiso ny haavo mahitsizoro (ohatra $5$) : $9\\times 5=45$.</li>
</ul>`,
      recap: `<ul>
<li>Parallélogramme : $A=B\\times h$ ; telozoro : $A=B\\times h\\div 2$.</li>
<li>Trapèze : $A=(B+b)\\times h\\div 2$.</li>
<li>Mahitsizoro amin’ny fototra voafidy foana ny haavo.</li>
<li>Fomba : fantaro ny endrika, alao ny fototra sy ny haavo, kajio, ary soraty ny isa amin’ny $\\text{m}^2$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: the trapezium formula</b> $A=(B+b)\\times h\\div 2$.</p>
<p>A plot shaped like a trapezium has two parallel sides of $14\\ \\text{m}$ and $6\\ \\text{m}$, $9\\ \\text{m}$ apart.</p>
<ol>
<li>Pick out the <b>bases</b> (the parallel sides) $B=14$ and $b=6$, and the <b>height</b> $h=9$ (at right angles to the bases, not the slanted side).</li>
<li>Two identical trapeziums make a parallelogram with base $B+b$, so we add the bases and then take half.</li>
</ol>
$$\\begin{aligned}A&=(14+6)\\times 9\\div 2\\\\&=20\\times 9\\div 2\\\\&=90\\ \\text{m}^2\\end{aligned}$$
<p><b>Check:</b> a rectangle $6\\times 9=54$ plus a triangle with base $14-6=8$: $8\\times 9\\div 2=36$, and $54+36=90$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Trapezium with bases $14$ and $6$, height $9$: $14+6\\times 9\\div 2=68$ → without brackets only $6$ is multiplied → ✅ $(14+6)\\times 9\\div 2=90$.</li>
<li>❌ Triangle with base $10$, height $6$: $A=10\\times 6=60$ → forgetting the half; a triangle is half a parallelogram → ✅ $10\\times 6\\div 2=30$.</li>
<li>❌ Using the slanted side ($7$) as the height of a parallelogram with base $9$ → the height is perpendicular to the base → ✅ use the perpendicular height (say $5$): $9\\times 5=45$.</li>
</ul>`,
      recap: `<ul>
<li>Parallelogram: $A=B\\times h$; triangle: $A=B\\times h\\div 2$.</li>
<li>Trapezium: $A=(B+b)\\times h\\div 2$.</li>
<li>The height is always perpendicular to the chosen base.</li>
<li>Method: name the shape, read off base(s) and height, compute, give the unit in $\\text{m}^2$.</li>
</ul>`,
    },
  },

  'malagasy/rafitra-fitoviana': {
    fr: {
      example: `<p><b>Méthode : substitution</b> (on exprime une inconnue puis on la remplace).</p>
<p>Résoudre $2x+3y=12$ et $3x-y=7$.</p>
<ol>
<li>Dans la 2<sup>e</sup> équation, $y$ n’a pas de coefficient à part $-1$ : on l’isole facilement, $y=3x-7$.</li>
<li>On remplace $y$ dans la 1<sup>re</sup> : on obtient une équation à une seule inconnue.</li>
</ol>
$$\\begin{aligned}2x+3(3x-7)&=12\\\\2x+9x-21&=12\\\\11x&=33\\\\x&=3\\end{aligned}$$
<ol start="3">
<li>On revient à $y=3x-7=3\\times 3-7=2$.</li>
</ol>
<p><b>Contrôle :</b> $2\\times 3+3\\times 2=12$ ✓ et $3\\times 3-2=7$ ✓. Solution : $(3\\,;\\,2)$.</p>`,
      mistakes: `<ul>
<li>❌ $2x+3(3x-7)=12$ devient $2x+9x-7=12$ → on n’a multiplié que $3x$ par $3$ → ✅ $2x+9x-21=12$.</li>
<li>❌ Trouver $x=3$ et s’arrêter → un système demande le couple $(x\\,;\\,y)$ → ✅ calculer aussi $y=2$ et donner $(3\\,;\\,2)$.</li>
<li>❌ Soustraire $x+y=10$ et $x-y=2$ en gardant $y$ : $2y=12$ parce qu’on a fait $10+2$ → en soustrayant, $(x+y)-(x-y)=2y$ et $10-2=8$ → ✅ $2y=8$, $y=4$.</li>
</ul>`,
      recap: `<ul>
<li>Une solution est un couple $(x\\,;\\,y)$ qui vérifie les <b>deux</b> équations.</li>
<li>Substitution : isoler une inconnue, la remplacer dans l’autre équation.</li>
<li>Élimination : multiplier pour égaliser un coefficient, puis additionner ou soustraire.</li>
<li>Si $D=ab'-a'b\\ne 0$ : une seule solution ; sinon aucune ou une infinité.</li>
<li>Toujours vérifier dans les deux équations.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : fanoloana</b> (alaina ny tsy fantatra iray, dia soloina).</p>
<p>Vahaolano : $2x+3y=12$ ary $3x-y=7$.</p>
<ol>
<li>Ao amin’ny fitoviana faharoa, ny $y$ dia manana coefficient $-1$ ihany : mora alaina, $y=3x-7$.</li>
<li>Soloy ny $y$ ao amin’ny fitoviana voalohany : hisy fitoviana iray misy tsy fantatra iray ihany.</li>
</ol>
$$\\begin{aligned}2x+3(3x-7)&=12\\\\2x+9x-21&=12\\\\11x&=33\\\\x&=3\\end{aligned}$$
<ol start="3">
<li>Miverina amin’ny $y=3x-7=3\\times 3-7=2$.</li>
</ol>
<p><b>Fanamarinana :</b> $2\\times 3+3\\times 2=12$ ✓ ary $3\\times 3-2=7$ ✓. Vahaolana : $(3\\,;\\,2)$.</p>`,
      mistakes: `<ul>
<li>❌ $2x+3(3x-7)=12$ lasa $2x+9x-7=12$ → ny $3x$ ihany no nampitomboina $3$ → ✅ $2x+9x-21=12$.</li>
<li>❌ Mahita $x=3$ dia mijanona → ny rafitra dia mitady ny tsiroaroa $(x\\,;\\,y)$ → ✅ kajio koa $y=2$ ary soraty $(3\\,;\\,2)$.</li>
<li>❌ Esorina $x+y=10$ sy $x-y=2$ ka lasa $2y=12$ satria $10+2$ no nataona → rehefa esorina, $(x+y)-(x-y)=2y$ ary $10-2=8$ → ✅ $2y=8$, $y=4$.</li>
</ul>`,
      recap: `<ul>
<li>Vahaolana dia tsiroaroa $(x\\,;\\,y)$ mahafeno ny fitoviana <b>roa</b>.</li>
<li>Fanoloana : alaina ny tsy fantatra iray, dia soloina ao amin’ny fitoviana iray hafa.</li>
<li>Fanalana : ampitomboina mba hitovy ny coefficient, dia ampiana na esorina.</li>
<li>Raha $D=ab'-a'b\\ne 0$ : vahaolana tokana ; raha tsy izany, tsy misy na tsy manam-petra.</li>
<li>Hamarino foana ao amin’ny fitoviana roa.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: substitution</b> (solve for one unknown, then substitute it).</p>
<p>Solve $2x+3y=12$ and $3x-y=7$.</p>
<ol>
<li>In the 2nd equation $y$ has coefficient $-1$, so it is easy to isolate: $y=3x-7$.</li>
<li>Substitute for $y$ in the 1st equation: this leaves one equation in one unknown.</li>
</ol>
$$\\begin{aligned}2x+3(3x-7)&=12\\\\2x+9x-21&=12\\\\11x&=33\\\\x&=3\\end{aligned}$$
<ol start="3">
<li>Go back to $y=3x-7=3\\times 3-7=2$.</li>
</ol>
<p><b>Check:</b> $2\\times 3+3\\times 2=12$ ✓ and $3\\times 3-2=7$ ✓. Solution: $(3\\,;\\,2)$.</p>`,
      mistakes: `<ul>
<li>❌ $2x+3(3x-7)=12$ becomes $2x+9x-7=12$ → only $3x$ was multiplied by $3$ → ✅ $2x+9x-21=12$.</li>
<li>❌ Finding $x=3$ and stopping → a system asks for the pair $(x\\,;\\,y)$ → ✅ also compute $y=2$ and write $(3\\,;\\,2)$.</li>
<li>❌ Subtracting $x+y=10$ and $x-y=2$ and getting $2y=12$ because of $10+2$ → subtracting gives $(x+y)-(x-y)=2y$ and $10-2=8$ → ✅ $2y=8$, $y=4$.</li>
</ul>`,
      recap: `<ul>
<li>A solution is a pair $(x\\,;\\,y)$ satisfying <b>both</b> equations.</li>
<li>Substitution: isolate one unknown, substitute it into the other equation.</li>
<li>Elimination: multiply to match a coefficient, then add or subtract.</li>
<li>If $D=ab'-a'b\\ne 0$ there is exactly one solution; otherwise none or infinitely many.</li>
<li>Always check in both equations.</li>
</ul>`,
    },
  },

  'malagasy/tsipika-equation': {
    fr: {
      example: `<p><b>Méthode : pente puis ordonnée à l’origine</b> pour la droite $(AB)$.</p>
<p>Trouver l’équation de la droite passant par $A(2\\,;\\,-1)$ et $B(5\\,;\\,8)$.</p>
<ol>
<li>Les abscisses sont différentes : la droite n’est pas verticale, elle a une équation $y=mx+p$.</li>
<li>On calcule la pente, rapport des variations :</li>
</ol>
$$m=\\dfrac{y_B-y_A}{x_B-x_A}=\\dfrac{8-(-1)}{5-2}=\\dfrac{9}{3}=3\\,.$$
<ol start="3">
<li>On utilise un point connu pour trouver $p$ : $-1=3\\times 2+p$, donc $p=-7$.</li>
</ol>
<p>Équation : $y=3x-7$.</p>
<p><b>Contrôle :</b> pour $B$, $3\\times 5-7=8$ ✓. Le point $(4\\,;\\,5)$ est aussi sur la droite : $12-7=5$.</p>`,
      mistakes: `<ul>
<li>❌ $m=\\dfrac{x_B-x_A}{y_B-y_A}=\\dfrac{3}{9}$ → la pente est la variation de $y$ sur la variation de $x$ → ✅ $m=\\dfrac{9}{3}=3$.</li>
<li>❌ $m=\\dfrac{8-1}{5-2}$ avec $y_A=-1$ → on a perdu le signe : $8-(-1)=9$ → ✅ $m=\\dfrac{9}{3}=3$.</li>
<li>❌ Deux droites de pentes $2$ et $\\tfrac12$ sont perpendiculaires → la condition est $mm'=-1$, ici $2\\times\\tfrac12=1$ → ✅ pentes $2$ et $-\\tfrac12$.</li>
</ul>`,
      recap: `<ul>
<li>Droite non verticale : $y=mx+p$ avec $m=\\dfrac{y_B-y_A}{x_B-x_A}$ et $p=y_A-mx_A$.</li>
<li>Si $x_A=x_B$, la droite est verticale : $x=x_A$.</li>
<li>Parallèles : $m=m'$ ; perpendiculaires (repère orthonormé) : $mm'=-1$.</li>
<li>Un point est sur la droite si ses coordonnées vérifient l’équation.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : fiolahana, avy eo $p$</b> ho an’ny tsipika $(AB)$.</p>
<p>Tadiavo ny fampitoviana ny tsipika mandalo ny $A(2\\,;\\,-1)$ sy $B(5\\,;\\,8)$.</p>
<ol>
<li>Tsy mitovy ny $x$ roa : tsy mitsangana ny tsipika, ka manana fampitoviana $y=mx+p$.</li>
<li>Kajio ny fiolahana, izany hoe ny fiovan’ny $y$ zaraina amin’ny fiovan’ny $x$ :</li>
</ol>
$$m=\\dfrac{y_B-y_A}{x_B-x_A}=\\dfrac{8-(-1)}{5-2}=\\dfrac{9}{3}=3\\,.$$
<ol start="3">
<li>Raiso ny teboka iray mba hahitana ny $p$ : $-1=3\\times 2+p$, ka $p=-7$.</li>
</ol>
<p>Fampitoviana : $y=3x-7$.</p>
<p><b>Fanamarinana :</b> ho an’ny $B$, $3\\times 5-7=8$ ✓. Eo amin’ny tsipika koa ny $(4\\,;\\,5)$ : $12-7=5$.</p>`,
      mistakes: `<ul>
<li>❌ $m=\\dfrac{x_B-x_A}{y_B-y_A}=\\dfrac{3}{9}$ → ny fiolahana dia fiovan’ny $y$ zaraina amin’ny fiovan’ny $x$ → ✅ $m=\\dfrac{9}{3}=3$.</li>
<li>❌ $m=\\dfrac{8-1}{5-2}$ rehefa $y_A=-1$ → very ny famantarana : $8-(-1)=9$ → ✅ $m=\\dfrac{9}{3}=3$.</li>
<li>❌ Mifameno mahitsizoro ny tsipika roa manana fiolahana $2$ sy $\\tfrac12$ → ny fepetra dia $mm'=-1$, fa eto $2\\times\\tfrac12=1$ → ✅ fiolahana $2$ sy $-\\tfrac12$.</li>
</ul>`,
      recap: `<ul>
<li>Tsipika tsy mitsangana : $y=mx+p$ miaraka amin’ny $m=\\dfrac{y_B-y_A}{x_B-x_A}$ ary $p=y_A-mx_A$.</li>
<li>Raha $x_A=x_B$, mitsangana ny tsipika : $x=x_A$.</li>
<li>Mifanitsy : $m=m'$ ; mifameno mahitsizoro (repère orthonormé) : $mm'=-1$.</li>
<li>Eo amin’ny tsipika ny teboka iray raha mahafeno ny fampitoviana ny coordonnées.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: slope first, then the intercept</b> for the line $(AB)$.</p>
<p>Find the equation of the line through $A(2\\,;\\,-1)$ and $B(5\\,;\\,8)$.</p>
<ol>
<li>The $x$-coordinates differ, so the line is not vertical and has an equation $y=mx+p$.</li>
<li>Compute the slope, change in $y$ over change in $x$:</li>
</ol>
$$m=\\dfrac{y_B-y_A}{x_B-x_A}=\\dfrac{8-(-1)}{5-2}=\\dfrac{9}{3}=3\\,.$$
<ol start="3">
<li>Use a known point to find $p$: $-1=3\\times 2+p$, so $p=-7$.</li>
</ol>
<p>Equation: $y=3x-7$.</p>
<p><b>Check:</b> for $B$, $3\\times 5-7=8$ ✓. The point $(4\\,;\\,5)$ is also on the line: $12-7=5$.</p>`,
      mistakes: `<ul>
<li>❌ $m=\\dfrac{x_B-x_A}{y_B-y_A}=\\dfrac{3}{9}$ → slope is change in $y$ over change in $x$ → ✅ $m=\\dfrac{9}{3}=3$.</li>
<li>❌ $m=\\dfrac{8-1}{5-2}$ when $y_A=-1$ → the sign was lost: $8-(-1)=9$ → ✅ $m=\\dfrac{9}{3}=3$.</li>
<li>❌ Lines with slopes $2$ and $\\tfrac12$ are perpendicular → the condition is $mm'=-1$, but $2\\times\\tfrac12=1$ → ✅ slopes $2$ and $-\\tfrac12$.</li>
</ul>`,
      recap: `<ul>
<li>Non-vertical line: $y=mx+p$ with $m=\\dfrac{y_B-y_A}{x_B-x_A}$ and $p=y_A-mx_A$.</li>
<li>If $x_A=x_B$ the line is vertical: $x=x_A$.</li>
<li>Parallel: $m=m'$; perpendicular (orthonormal frame): $mm'=-1$.</li>
<li>A point is on the line if its coordinates satisfy the equation.</li>
</ul>`,
    },
  },

  'malagasy/symetrie-axiale': {
    fr: {
      example: `<p><b>Méthode : symétrique par rapport à une droite horizontale</b> $y=k$.</p>
<p>Trouver le symétrique de $P(3\\,;\\,4)$ par rapport à la droite $(d)$ : $y=-1$.</p>
<ol>
<li>La droite est horizontale : l’abscisse ne change pas, $x'=3$.</li>
<li>La droite $(d)$ doit être la médiatrice de $[PP']$ : le milieu a pour ordonnée $-1$, donc $\\dfrac{4+y'}{2}=-1$.</li>
</ol>
$$\\begin{aligned}4+y'&=-2\\\\y'&=-6\\end{aligned}$$
<p>Donc $P'(3\\,;\\,-6)$ (formule : $y'=2k-y=-2-4$).</p>
<p><b>Contrôle :</b> le milieu de $[PP']$ est $(3\\,;\\,-1)$, sur $(d)$ ✓ ; $(PP')$ est verticale, donc perpendiculaire à $(d)$ ✓ ; $PP'=10$, soit $5$ de chaque côté ✓.</p>`,
      mistakes: `<ul>
<li>❌ Symétrique de $(3\\,;\\,4)$ par rapport à $y=-1$ : $(3\\,;\\,-4)$ → c’est le symétrique par rapport à l’axe des $x$, non à $y=-1$ → ✅ $(3\\,;\\,-6)$.</li>
<li>❌ $y'=k-y=-1-4=-5$ → on a oublié que le milieu est sur la droite, donc il faut $2k$ → ✅ $y'=2k-y=-2-4=-6$.</li>
<li>❌ « Le milieu de $[AB]$ est sur la médiatrice, donc tout point de $(AB)$ l’est aussi » → seul le milieu est sur les deux droites → ✅ la médiatrice est l’ensemble des points $M$ tels que $MA=MB$.</li>
</ul>`,
      recap: `<ul>
<li>$P'$ est le symétrique de $P$ par rapport à $(d)$ si $(d)$ est la médiatrice de $[PP']$.</li>
<li>La symétrie axiale conserve les longueurs, les angles, les aires et l’alignement.</li>
<li>Médiatrice de $[AB]$ : les points $M$ tels que $MA=MB$.</li>
<li>Par rapport à $y=k$ : $(x\\,;\\,y)\\mapsto(x\\,;\\,2k-y)$ ; par rapport à $x=h$ : $(2h-x\\,;\\,y)$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : symétrique mifanaraka amin’ny tsipika marindrano</b> $y=k$.</p>
<p>Tadiavo ny symétrique an’ny $P(3\\,;\\,4)$ mifanaraka amin’ny tsipika $(d)$ : $y=-1$.</p>
<ol>
<li>Marindrano ny tsipika : tsy miova ny $x$, ka $x'=3$.</li>
<li>Tsy maintsy médiatrice an’ny $[PP']$ ny $(d)$ : ny afovoan’ny $[PP']$ dia manana $y=-1$, ka $\\dfrac{4+y'}{2}=-1$.</li>
</ol>
$$\\begin{aligned}4+y'&=-2\\\\y'&=-6\\end{aligned}$$
<p>Ka $P'(3\\,;\\,-6)$ (formula : $y'=2k-y=-2-4$).</p>
<p><b>Fanamarinana :</b> ny afovoan’ny $[PP']$ dia $(3\\,;\\,-1)$, eo amin’ny $(d)$ ✓ ; mitsangana ny $(PP')$, ka mahitsizoro amin’ny $(d)$ ✓ ; $PP'=10$, izany hoe $5$ isaky ny lafiny ✓.</p>`,
      mistakes: `<ul>
<li>❌ Symétrique an’ny $(3\\,;\\,4)$ mifanaraka amin’ny $y=-1$ : $(3\\,;\\,-4)$ → izany no symétrique mifanaraka amin’ny fanalahidin’ny $x$, fa tsy ny $y=-1$ → ✅ $(3\\,;\\,-6)$.</li>
<li>❌ $y'=k-y=-1-4=-5$ → hadino fa eo amin’ny tsipika ny afovoana, ka ilaina ny $2k$ → ✅ $y'=2k-y=-2-4=-6$.</li>
<li>❌ « Eo amin’ny médiatrice ny afovoan’ny $[AB]$, ka eo koa ny teboka rehetra eo amin’ny $(AB)$ » → ny afovoana ihany no eo amin’ny tsipika roa → ✅ ny médiatrice dia ny teboka $M$ rehetra izay $MA=MB$.</li>
</ul>`,
      recap: `<ul>
<li>$P'$ no symétrique an’ny $P$ mifanaraka amin’ny $(d)$ raha médiatrice an’ny $[PP']$ ny $(d)$.</li>
<li>Ny symétrie axiale dia mitahiry ny halavirana, ny zoro, ny velarana ary ny tsipika mahitsy.</li>
<li>Médiatrice an’ny $[AB]$ : ny teboka $M$ izay $MA=MB$.</li>
<li>Mifanaraka amin’ny $y=k$ : $(x\\,;\\,y)\\mapsto(x\\,;\\,2k-y)$ ; amin’ny $x=h$ : $(2h-x\\,;\\,y)$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: reflect in a horizontal line</b> $y=k$.</p>
<p>Find the reflection of $P(3\\,;\\,4)$ in the line $(d)$: $y=-1$.</p>
<ol>
<li>The line is horizontal, so the $x$-coordinate stays the same: $x'=3$.</li>
<li>$(d)$ must be the perpendicular bisector of $[PP']$, so the midpoint has $y$-coordinate $-1$: $\\dfrac{4+y'}{2}=-1$.</li>
</ol>
$$\\begin{aligned}4+y'&=-2\\\\y'&=-6\\end{aligned}$$
<p>So $P'(3\\,;\\,-6)$ (formula: $y'=2k-y=-2-4$).</p>
<p><b>Check:</b> the midpoint of $[PP']$ is $(3\\,;\\,-1)$, on $(d)$ ✓; $(PP')$ is vertical, so perpendicular to $(d)$ ✓; $PP'=10$, which is $5$ on each side ✓.</p>`,
      mistakes: `<ul>
<li>❌ Reflection of $(3\\,;\\,4)$ in $y=-1$ is $(3\\,;\\,-4)$ → that is the reflection in the $x$-axis, not in $y=-1$ → ✅ $(3\\,;\\,-6)$.</li>
<li>❌ $y'=k-y=-1-4=-5$ → the midpoint lies on the line, so we need $2k$ → ✅ $y'=2k-y=-2-4=-6$.</li>
<li>❌ "The midpoint of $[AB]$ is on the perpendicular bisector, so every point of $(AB)$ is" → only the midpoint is on both lines → ✅ the perpendicular bisector is the set of points $M$ with $MA=MB$.</li>
</ul>`,
      recap: `<ul>
<li>$P'$ is the reflection of $P$ in $(d)$ if $(d)$ is the perpendicular bisector of $[PP']$.</li>
<li>A reflection preserves lengths, angles, areas and straight lines.</li>
<li>Perpendicular bisector of $[AB]$: the points $M$ with $MA=MB$.</li>
<li>In $y=k$: $(x\\,;\\,y)\\mapsto(x\\,;\\,2k-y)$; in $x=h$: $(2h-x\\,;\\,y)$.</li>
</ul>`,
    },
  },

  'malagasy/derivee-variations-mg': {
    fr: {
      example: `<p><b>Méthode : tableau de variations par le signe de $f'$.</b></p>
<p>Étudier les variations de $f(x)=x^3-12x+5$.</p>
<ol>
<li>On dérive, car le signe de $f'$ donne le sens de variation, puis on factorise pour étudier son signe :</li>
</ol>
$$\\begin{aligned}f'(x)&=3x^2-12\\\\&=3(x-2)(x+2)\\end{aligned}$$
<ol start="2">
<li>$f'$ s’annule en $-2$ et $2$. C’est un trinôme de coefficient $3>0$ : positif à l’extérieur des racines, négatif entre elles.</li>
<li>On en déduit : $f$ croît sur $]-\\infty\\,;\\,-2]$, décroît sur $[-2\\,;\\,2]$, croît sur $[2\\,;\\,+\\infty[$.</li>
<li>Extremums : $f(-2)=-8+24+5=21$ (maximum local) et $f(2)=8-24+5=-11$ (minimum local).</li>
</ol>
<p><b>Contrôle :</b> $f'(0)=-12<0$, cohérent avec la décroissance sur $[-2\\,;\\,2]$ ; $f'(3)=15>0$, cohérent avec la croissance après $2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x^3-12x+5)'=3x^2-12x$ → la dérivée de $-12x$ est $-12$, pas $-12x$ → ✅ $3x^2-12$.</li>
<li>❌ « $f'(x)=0$ pour $x=\\pm 2$, donc $f$ est nulle en ces points » → $f'=0$ veut dire tangente horizontale, pas $f=0$ → ✅ $f(-2)=21$ et $f(2)=-11$.</li>
<li>❌ « $f'(x)>0$ donc $f(x)>0$ » → $f'$ donne le sens de variation, pas le signe de $f$ → ✅ $f'(3)>0$ : $f$ croît ; c’est $f(3)=-4$ qu’on calcule pour sa valeur.</li>
</ul>`,
      recap: `<ul>
<li>$f'(a)$ est la pente de la tangente en $a$ : $y=f(a)+f'(a)(x-a)$.</li>
<li>$(x^2)'=2x$, $(x^3)'=3x^2$, $\\left(\\tfrac1x\\right)'=-\\tfrac1{x^2}$ ; $(kf+g)'=kf'+g'$.</li>
<li>$f'\\ge 0$ sur $I$ : $f$ croissante ; $f'\\le 0$ : décroissante.</li>
<li>Méthode : dériver, factoriser, signe de $f'$, tableau, valeurs aux extremums.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : tableau de variations avy amin’ny famantaran’ny $f'$.</b></p>
<p>Anaro ny fiovan’ny $f(x)=x^3-12x+5$.</p>
<ol>
<li>Ataovy dérivée, satria ny famantaran’ny $f'$ no mampiseho ny mitombo na mihena. Avy eo ataovy factorisation mba hijerena ny famantarana :</li>
</ol>
$$\\begin{aligned}f'(x)&=3x^2-12\\\\&=3(x-2)(x+2)\\end{aligned}$$
<ol start="2">
<li>$f'$ dia 0 amin’ny $-2$ sy $2$. Ny coefficient dia $3>0$ : tsara ivelan’ny fakany roa ary ratsy eo anelanelany.</li>
<li>Vokatra : mitombo ny $f$ eo amin’ny $]-\\infty\\,;\\,-2]$, mihena eo amin’ny $[-2\\,;\\,2]$, mitombo eo amin’ny $[2\\,;\\,+\\infty[$.</li>
<li>Extremum : $f(-2)=-8+24+5=21$ (maximum lokaly) ary $f(2)=8-24+5=-11$ (minimum lokaly).</li>
</ol>
<p><b>Fanamarinana :</b> $f'(0)=-12<0$, mifanaraka amin’ny fihenana eo amin’ny $[-2\\,;\\,2]$ ; $f'(3)=15>0$, mifanaraka amin’ny fitomboana aorian’ny $2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x^3-12x+5)'=3x^2-12x$ → ny dérivée an’ny $-12x$ dia $-12$, fa tsy $-12x$ → ✅ $3x^2-12$.</li>
<li>❌ « $f'(x)=0$ amin’ny $x=\\pm 2$, ka $f$ dia zero any » → $f'=0$ dia midika fa marindrano ny tangente, fa tsy $f=0$ → ✅ $f(-2)=21$ ary $f(2)=-11$.</li>
<li>❌ « $f'(x)>0$ ka $f(x)>0$ » → $f'$ milaza ny mitombo na mihena, fa tsy ny famantaran’ny $f$ → ✅ $f'(3)>0$ : mitombo ny $f$ ; $f(3)=-4$ no kajiana raha mila ny sanda.</li>
</ul>`,
      recap: `<ul>
<li>$f'(a)$ dia fiolahan’ny tangente amin’ny $a$ : $y=f(a)+f'(a)(x-a)$.</li>
<li>$(x^2)'=2x$, $(x^3)'=3x^2$, $\\left(\\tfrac1x\\right)'=-\\tfrac1{x^2}$ ; $(kf+g)'=kf'+g'$.</li>
<li>$f'\\ge 0$ eo amin’ny $I$ : mitombo ny $f$ ; $f'\\le 0$ : mihena.</li>
<li>Fomba : dérivée, factorisation, famantaran’ny $f'$, tableau, sanda amin’ny extremum.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: variation table from the sign of $f'$.</b></p>
<p>Study the variations of $f(x)=x^3-12x+5$.</p>
<ol>
<li>Differentiate, since the sign of $f'$ gives the direction of variation, then factorise to read its sign:</li>
</ol>
$$\\begin{aligned}f'(x)&=3x^2-12\\\\&=3(x-2)(x+2)\\end{aligned}$$
<ol start="2">
<li>$f'$ vanishes at $-2$ and $2$. The leading coefficient is $3>0$, so $f'$ is positive outside the roots and negative between them.</li>
<li>Hence $f$ increases on $]-\\infty\\,;\\,-2]$, decreases on $[-2\\,;\\,2]$, increases on $[2\\,;\\,+\\infty[$.</li>
<li>Extrema: $f(-2)=-8+24+5=21$ (local maximum) and $f(2)=8-24+5=-11$ (local minimum).</li>
</ol>
<p><b>Check:</b> $f'(0)=-12<0$, consistent with decreasing on $[-2\\,;\\,2]$; $f'(3)=15>0$, consistent with increasing after $2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $(x^3-12x+5)'=3x^2-12x$ → the derivative of $-12x$ is $-12$, not $-12x$ → ✅ $3x^2-12$.</li>
<li>❌ "$f'(x)=0$ at $x=\\pm 2$, so $f$ is zero there" → $f'=0$ means a horizontal tangent, not $f=0$ → ✅ $f(-2)=21$ and $f(2)=-11$.</li>
<li>❌ "$f'(x)>0$ so $f(x)>0$" → $f'$ gives the direction of variation, not the sign of $f$ → ✅ $f'(3)>0$: $f$ is increasing; compute $f(3)=-4$ if you want its value.</li>
</ul>`,
      recap: `<ul>
<li>$f'(a)$ is the slope of the tangent at $a$: $y=f(a)+f'(a)(x-a)$.</li>
<li>$(x^2)'=2x$, $(x^3)'=3x^2$, $\\left(\\tfrac1x\\right)'=-\\tfrac1{x^2}$; $(kf+g)'=kf'+g'$.</li>
<li>$f'\\ge 0$ on $I$: $f$ increasing; $f'\\le 0$: decreasing.</li>
<li>Method: differentiate, factorise, sign of $f'$, table, values at extrema.</li>
</ul>`,
    },
  },

  'malagasy/pgcd-ppcm': {
    fr: {
      example: `<p><b>Méthode : algorithme d’Euclide</b> pour le PGCD, puis le PPCM.</p>
<p>Calculer $\\operatorname{PGCD}(252\\,;\\,198)$ et $\\operatorname{PPCM}(252\\,;\\,198)$.</p>
<ol>
<li>On divise le grand par le petit ; le PGCD ne change pas si on remplace $(a\\,;\\,b)$ par $(b\\,;\\,r)$, et les restes diminuent jusqu’à $0$.</li>
</ol>
$$\\begin{aligned}252&=1\\times 198+54\\\\198&=3\\times 54+36\\\\54&=1\\times 36+18\\\\36&=2\\times 18+0\\end{aligned}$$
<ol start="2">
<li>Le dernier reste non nul est $18$ : $\\operatorname{PGCD}=18$.</li>
<li>Comme $\\text{PGCD}\\times\\text{PPCM}=a\\times b$, on a $\\operatorname{PPCM}=\\dfrac{252\\times 198}{18}=252\\times 11=2\\,772$.</li>
</ol>
<p><b>Contrôle :</b> $252=18\\times 14$ et $198=18\\times 11$, avec $14$ et $11$ sans diviseur commun ; $18\\times 14\\times 11=2\\,772$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\operatorname{PGCD}(252\\,;\\,198)=0$ ou $36$ en s’arrêtant au reste $36$ → le reste nul n’est pas le PGCD, c’est le reste d’avant ; et $36$ n’est pas le dernier → ✅ continuer jusqu’à $0$ : PGCD $=18$.</li>
<li>❌ $\\operatorname{PPCM}(12\\,;\\,18)=12\\times 18=216$ → ce produit est un multiple commun, pas le plus petit → ✅ $\\dfrac{216}{\\text{PGCD}}=\\dfrac{216}{6}=36$.</li>
<li>❌ Simplifier $\\dfrac{198}{252}$ par $9$ et donner $\\dfrac{22}{28}$ → la fraction n’est pas irréductible → ✅ diviser par le PGCD $18$ : $\\dfrac{11}{14}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\operatorname{PGCD}(a\\,;\\,b)$ est le plus grand diviseur commun ; $\\operatorname{PPCM}(a\\,;\\,b)$ le plus petit multiple commun non nul.</li>
<li>Euclide : $\\operatorname{PGCD}(a\\,;\\,b)=\\operatorname{PGCD}(b\\,;\\,r)$ ; le dernier reste non nul est le PGCD.</li>
<li>$\\text{PGCD}\\times\\text{PPCM}=a\\times b$.</li>
<li>Usages : simplifier une fraction (PGCD), faire coïncider des périodes (PPCM).</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : algorithm Euclide</b> ho an’ny PGCD, avy eo ny PPCM.</p>
<p>Kajio ny $\\operatorname{PGCD}(252\\,;\\,198)$ sy ny $\\operatorname{PPCM}(252\\,;\\,198)$.</p>
<ol>
<li>Zarao ny lehibe amin’ny kely. Tsy miova ny PGCD rehefa soloina $(b\\,;\\,r)$ ny $(a\\,;\\,b)$, ary mihena ny sisa mandra-pahatonga ny $0$.</li>
</ol>
$$\\begin{aligned}252&=1\\times 198+54\\\\198&=3\\times 54+36\\\\54&=1\\times 36+18\\\\36&=2\\times 18+0\\end{aligned}$$
<ol start="2">
<li>Ny sisa farany tsy zero dia $18$ : $\\operatorname{PGCD}=18$.</li>
<li>Satria $\\text{PGCD}\\times\\text{PPCM}=a\\times b$, dia $\\operatorname{PPCM}=\\dfrac{252\\times 198}{18}=252\\times 11=2\\,772$.</li>
</ol>
<p><b>Fanamarinana :</b> $252=18\\times 14$ ary $198=18\\times 11$, ary tsy manana mpzara iraisana ny $14$ sy $11$ ; $18\\times 14\\times 11=2\\,772$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\operatorname{PGCD}(252\\,;\\,198)=0$ na $36$ satria nijanona tamin’ny sisa $36$ → tsy ny sisa $0$ no PGCD, fa ny sisa talohan’izany ; ary tsy ny $36$ no farany → ✅ tohizo hatramin’ny $0$ : PGCD $=18$.</li>
<li>❌ $\\operatorname{PPCM}(12\\,;\\,18)=12\\times 18=216$ → maromaro iraisana io vokatra io, fa tsy ny kely indrindra → ✅ $\\dfrac{216}{\\text{PGCD}}=\\dfrac{216}{6}=36$.</li>
<li>❌ Ataovy tsotra ny $\\dfrac{198}{252}$ amin’ny $9$ ka lasa $\\dfrac{22}{28}$ → mbola azo atao tsotra → ✅ zarao amin’ny PGCD $18$ : $\\dfrac{11}{14}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\operatorname{PGCD}(a\\,;\\,b)$ dia mpzara iraisana lehibe indrindra ; $\\operatorname{PPCM}(a\\,;\\,b)$ dia maromaro iraisana kely indrindra tsy zero.</li>
<li>Euclide : $\\operatorname{PGCD}(a\\,;\\,b)=\\operatorname{PGCD}(b\\,;\\,r)$ ; ny sisa farany tsy zero no PGCD.</li>
<li>$\\text{PGCD}\\times\\text{PPCM}=a\\times b$.</li>
<li>Fampiasana : fraction tsotra (PGCD), fihaonan’ny fotoana miverimberina (PPCM).</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: Euclid’s algorithm</b> for the GCD, then the LCM.</p>
<p>Compute $\\operatorname{GCD}(252\\,;\\,198)$ and $\\operatorname{LCM}(252\\,;\\,198)$.</p>
<ol>
<li>Divide the larger by the smaller. The GCD is unchanged when $(a\\,;\\,b)$ is replaced by $(b\\,;\\,r)$, and the remainders shrink until they reach $0$.</li>
</ol>
$$\\begin{aligned}252&=1\\times 198+54\\\\198&=3\\times 54+36\\\\54&=1\\times 36+18\\\\36&=2\\times 18+0\\end{aligned}$$
<ol start="2">
<li>The last non-zero remainder is $18$: $\\operatorname{GCD}=18$.</li>
<li>Since $\\text{GCD}\\times\\text{LCM}=a\\times b$, we get $\\operatorname{LCM}=\\dfrac{252\\times 198}{18}=252\\times 11=2{,}772$.</li>
</ol>
<p><b>Check:</b> $252=18\\times 14$ and $198=18\\times 11$, with $14$ and $11$ having no common factor; $18\\times 14\\times 11=2{,}772$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Answering $\\operatorname{GCD}(252\\,;\\,198)=0$, or $36$ by stopping at the remainder $36$ → the zero remainder is not the GCD, the one before it is; and $36$ is not the last one → ✅ continue down to $0$: GCD $=18$.</li>
<li>❌ $\\operatorname{LCM}(12\\,;\\,18)=12\\times 18=216$ → that product is a common multiple, not the smallest → ✅ $\\dfrac{216}{\\text{GCD}}=\\dfrac{216}{6}=36$.</li>
<li>❌ Simplifying $\\dfrac{198}{252}$ by $9$ to get $\\dfrac{22}{28}$ → it is not in lowest terms → ✅ divide by the GCD $18$: $\\dfrac{11}{14}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\operatorname{GCD}(a\\,;\\,b)$ is the greatest common divisor; $\\operatorname{LCM}(a\\,;\\,b)$ the least non-zero common multiple.</li>
<li>Euclid: $\\operatorname{GCD}(a\\,;\\,b)=\\operatorname{GCD}(b\\,;\\,r)$; the last non-zero remainder is the GCD.</li>
<li>$\\text{GCD}\\times\\text{LCM}=a\\times b$.</li>
<li>Uses: simplifying fractions (GCD), making repeating cycles coincide (LCM).</li>
</ul>`,
    },
  },

  'malagasy/symetrie-centrale': {
    fr: {
      example: `<p><b>Méthode : le centre est le milieu</b>, donc $P'=(2a-x\\,;\\,2b-y)$.</p>
<p>Trouver le symétrique de $P(-3\\,;\\,4)$ par rapport à $O(2\\,;\\,-1)$.</p>
<ol>
<li>Par définition, $O$ est le milieu de $[PP']$ : $\\dfrac{x_P+x'}{2}=x_O$ et $\\dfrac{y_P+y'}{2}=y_O$.</li>
<li>On isole $x'$ et $y'$ :</li>
</ol>
$$\\begin{aligned}x'&=2x_O-x_P=4-(-3)=7\\\\y'&=2y_O-y_P=-2-4=-6\\end{aligned}$$
<p>Donc $P'(7\\,;\\,-6)$.</p>
<p><b>Contrôle :</b> milieu de $[PP']$ : $\\left(\\dfrac{-3+7}{2}\\,;\\,\\dfrac{4-6}{2}\\right)=(2\\,;\\,-1)=O$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $x'=x_O-x_P=2-(-3)=5$ → c’est le vecteur $\\overrightarrow{PO}$, pas le point symétrique (on s’arrête au milieu) → ✅ $x'=2x_O-x_P=7$.</li>
<li>❌ Le symétrique de $(-3\\,;\\,4)$ par rapport à $(0\\,;\\,0)$ est $(-3\\,;\\,-4)$ → on n’a changé que le signe de $y$ → ✅ changer les deux signes : $(3\\,;\\,-4)$.</li>
<li>❌ $ABCD$ est un parallélogramme car $AB=CD$ → des côtés opposés de même longueur ne suffisent pas → ✅ vérifier que les milieux de $[AC]$ et $[BD]$ coïncident.</li>
</ul>`,
      recap: `<ul>
<li>$P'$ est le symétrique de $P$ par rapport à $O$ si $O$ est le milieu de $[PP']$.</li>
<li>$O(a\\,;\\,b)$ : $P(x\\,;\\,y)\\mapsto P'(2a-x\\,;\\,2b-y)$ ; pour $O(0\\,;\\,0)$ : $(-x\\,;\\,-y)$.</li>
<li>Conserve longueurs, angles, aires ; l’image d’une droite lui est parallèle.</li>
<li>$ABCD$ parallélogramme $\\Leftrightarrow$ $[AC]$ et $[BD]$ ont le même milieu.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : ny afovoana no afovoan’ny $[PP']$</b>, ka $P'=(2a-x\\,;\\,2b-y)$.</p>
<p>Tadiavo ny symétrique an’ny $P(-3\\,;\\,4)$ mifanaraka amin’ny $O(2\\,;\\,-1)$.</p>
<ol>
<li>Araka ny famaritana, $O$ no afovoan’ny $[PP']$ : $\\dfrac{x_P+x'}{2}=x_O$ ary $\\dfrac{y_P+y'}{2}=y_O$.</li>
<li>Alaina ny $x'$ sy $y'$ :</li>
</ol>
$$\\begin{aligned}x'&=2x_O-x_P=4-(-3)=7\\\\y'&=2y_O-y_P=-2-4=-6\\end{aligned}$$
<p>Ka $P'(7\\,;\\,-6)$.</p>
<p><b>Fanamarinana :</b> afovoan’ny $[PP']$ : $\\left(\\dfrac{-3+7}{2}\\,;\\,\\dfrac{4-6}{2}\\right)=(2\\,;\\,-1)=O$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $x'=x_O-x_P=2-(-3)=5$ → izany no vektera $\\overrightarrow{PO}$, fa tsy ny teboka symétrique (niato tamin’ny afovoana) → ✅ $x'=2x_O-x_P=7$.</li>
<li>❌ Ny symétrique an’ny $(-3\\,;\\,4)$ mifanaraka amin’ny $(0\\,;\\,0)$ dia $(-3\\,;\\,-4)$ → ny famantaran’ny $y$ ihany no novana → ✅ ovay ny famantarana roa : $(3\\,;\\,-4)$.</li>
<li>❌ $ABCD$ dia parallélogramme satria $AB=CD$ → tsy ampy ny lafiny mifanohitra mitovy halavana → ✅ hamarino fa iray ny afovoan’ny $[AC]$ sy ny $[BD]$.</li>
</ul>`,
      recap: `<ul>
<li>$P'$ no symétrique an’ny $P$ mifanaraka amin’ny $O$ raha $O$ no afovoan’ny $[PP']$.</li>
<li>$O(a\\,;\\,b)$ : $P(x\\,;\\,y)\\mapsto P'(2a-x\\,;\\,2b-y)$ ; ho an’ny $O(0\\,;\\,0)$ : $(-x\\,;\\,-y)$.</li>
<li>Mitahiry ny halavirana, ny zoro, ny velarana ; ny sarin’ny tsipika dia tsipika mifanitsy aminy.</li>
<li>$ABCD$ parallélogramme $\\Leftrightarrow$ iray ny afovoan’ny $[AC]$ sy ny $[BD]$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: the centre is the midpoint</b>, so $P'=(2a-x\\,;\\,2b-y)$.</p>
<p>Find the image of $P(-3\\,;\\,4)$ under the point reflection in $O(2\\,;\\,-1)$.</p>
<ol>
<li>By definition $O$ is the midpoint of $[PP']$: $\\dfrac{x_P+x'}{2}=x_O$ and $\\dfrac{y_P+y'}{2}=y_O$.</li>
<li>Solve for $x'$ and $y'$:</li>
</ol>
$$\\begin{aligned}x'&=2x_O-x_P=4-(-3)=7\\\\y'&=2y_O-y_P=-2-4=-6\\end{aligned}$$
<p>So $P'(7\\,;\\,-6)$.</p>
<p><b>Check:</b> midpoint of $[PP']$: $\\left(\\dfrac{-3+7}{2}\\,;\\,\\dfrac{4-6}{2}\\right)=(2\\,;\\,-1)=O$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $x'=x_O-x_P=2-(-3)=5$ → that is the vector $\\overrightarrow{PO}$, stopping at the midpoint rather than reaching $P'$ → ✅ $x'=2x_O-x_P=7$.</li>
<li>❌ The image of $(-3\\,;\\,4)$ through the origin is $(-3\\,;\\,-4)$ → only the sign of $y$ was changed → ✅ change both signs: $(3\\,;\\,-4)$.</li>
<li>❌ $ABCD$ is a parallelogram because $AB=CD$ → one pair of equal opposite sides is not enough → ✅ check that $[AC]$ and $[BD]$ have the same midpoint.</li>
</ul>`,
      recap: `<ul>
<li>$P'$ is the image of $P$ under the point reflection in $O$ if $O$ is the midpoint of $[PP']$.</li>
<li>$O(a\\,;\\,b)$: $P(x\\,;\\,y)\\mapsto P'(2a-x\\,;\\,2b-y)$; for $O(0\\,;\\,0)$: $(-x\\,;\\,-y)$.</li>
<li>It preserves lengths, angles and areas; the image of a line is parallel to it.</li>
<li>$ABCD$ is a parallelogram $\\Leftrightarrow$ $[AC]$ and $[BD]$ share a midpoint.</li>
</ul>`,
    },
  },

  'malagasy/tambiny-tsy-tambiny-sisa': {
    fr: {
      example: `<p><b>Méthode : réduire une puissance modulo $m$</b> en cherchant une puissance congrue à $1$.</p>
<p>Quel est le reste de $3^{50}$ dans la division par $7$ ?</p>
<ol>
<li>On calcule les premières puissances, en gardant seulement les restes :</li>
</ol>
$$\\begin{aligned}3^1&\\equiv 3\\\\3^2&\\equiv 2\\\\3^3&\\equiv 6\\\\3^6&=729\\equiv 1\\pmod 7\\end{aligned}$$
<ol start="2">
<li>Comme $3^6\\equiv 1$, les puissances se répètent tous les $6$ : on écrit $50=6\\times 8+2$.</li>
<li>Les congruences passent aux puissances et aux produits :</li>
</ol>
$$\\begin{aligned}3^{50}&=(3^6)^8\\times 3^2\\\\&\\equiv 1^8\\times 9\\\\&\\equiv 2\\pmod 7\\end{aligned}$$
<p>Le reste est $2$.</p>
<p><b>Contrôle :</b> $729=7\\times 104+1$ ✓ et $9=7+2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $3^{50}\\equiv 3^{50\\,\\bmod\\,7}=3^1$ → l’exposant se réduit selon la période $6$ des puissances, non selon $7$ → ✅ $50=6\\times 8+2$, donc $3^2\\equiv 2$.</li>
<li>❌ « $n$ est divisible par $3$ car son dernier chiffre est $3$ » (ex. $1\\,013$) → c’est la somme des chiffres qui compte : $1+0+1+3=5$ → ✅ $1\\,013$ n’est pas divisible par $3$.</li>
<li>❌ $n^2+n$ est impair quand $n$ est impair, car $n^2$ et $n$ sont impairs → impair $+$ impair est pair ($3^2+3=12$) → ✅ $n(n+1)$ est toujours pair.</li>
</ul>`,
      recap: `<ul>
<li>$a\\equiv b\\pmod m$ : même reste dans la division par $m$, soit $m\\mid a-b$.</li>
<li>Somme et produit : on peut remplacer chaque nombre par un congru.</li>
<li>Divisibilité par $3$ : somme des chiffres ; la semaine se lit modulo $7$.</li>
<li>Puissances : trouver $a^k\\equiv 1$, puis réduire l’exposant modulo $k$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : ahena ny hery amin’ny modulo $m$</b> amin’ny fitadiavana hery $\\equiv 1$.</p>
<p>Inona ny sisa amin’ny $3^{50}$ rehefa zaraina amin’ny $7$ ?</p>
<ol>
<li>Kajio ny hery voalohany, sisa ihany no tehirizina :</li>
</ol>
$$\\begin{aligned}3^1&\\equiv 3\\\\3^2&\\equiv 2\\\\3^3&\\equiv 6\\\\3^6&=729\\equiv 1\\pmod 7\\end{aligned}$$
<ol start="2">
<li>Satria $3^6\\equiv 1$, miverimberina isaky ny $6$ ny hery : soraty $50=6\\times 8+2$.</li>
<li>Mety amin’ny hery sy ny vokatra ny congruence :</li>
</ol>
$$\\begin{aligned}3^{50}&=(3^6)^8\\times 3^2\\\\&\\equiv 1^8\\times 9\\\\&\\equiv 2\\pmod 7\\end{aligned}$$
<p>Ny sisa dia $2$.</p>
<p><b>Fanamarinana :</b> $729=7\\times 104+1$ ✓ ary $9=7+2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $3^{50}\\equiv 3^{50\\,\\bmod\\,7}=3^1$ → ny exposant dia ahena araka ny fiverimberin’ny hery, izany hoe $6$, fa tsy $7$ → ✅ $50=6\\times 8+2$, ka $3^2\\equiv 2$.</li>
<li>❌ « Azo zaraina amin’ny $3$ ny $n$ satria $3$ ny tarehimarika farany » (ohatra $1\\,013$) → ny fitambaran’ny tarehimarika no jerena : $1+0+1+3=5$ → ✅ tsy azo zaraina amin’ny $3$ ny $1\\,013$.</li>
<li>❌ $n^2+n$ dia tsy tambiny rehefa tsy tambiny ny $n$, satria tsy tambiny ny $n^2$ sy $n$ → tsy tambiny $+$ tsy tambiny dia tambiny ($3^2+3=12$) → ✅ $n(n+1)$ dia tambiny foana.</li>
</ul>`,
      recap: `<ul>
<li>$a\\equiv b\\pmod m$ : mitovy ny sisa amin’ny fizarana amin’ny $m$, izany hoe $m$ mizara ny $a-b$.</li>
<li>Fitambarana sy vokatra : azo soloina congru aminy ny isa tsirairay.</li>
<li>Azo zaraina amin’ny $3$ : fitambaran’ny tarehimarika ; ny herinandro dia modulo $7$.</li>
<li>Hery : tadiavo ny $a^k\\equiv 1$, dia ahena ny exposant modulo $k$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: reduce a power modulo $m$</b> by finding a power congruent to $1$.</p>
<p>What is the remainder of $3^{50}$ when divided by $7$?</p>
<ol>
<li>Compute the first powers, keeping only the remainders:</li>
</ol>
$$\\begin{aligned}3^1&\\equiv 3\\\\3^2&\\equiv 2\\\\3^3&\\equiv 6\\\\3^6&=729\\equiv 1\\pmod 7\\end{aligned}$$
<ol start="2">
<li>Since $3^6\\equiv 1$, the powers repeat every $6$ steps: write $50=6\\times 8+2$.</li>
<li>Congruences respect powers and products:</li>
</ol>
$$\\begin{aligned}3^{50}&=(3^6)^8\\times 3^2\\\\&\\equiv 1^8\\times 9\\\\&\\equiv 2\\pmod 7\\end{aligned}$$
<p>The remainder is $2$.</p>
<p><b>Check:</b> $729=7\\times 104+1$ ✓ and $9=7+2$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $3^{50}\\equiv 3^{50\\,\\bmod\\,7}=3^1$ → the exponent is reduced by the period of the powers, here $6$, not by $7$ → ✅ $50=6\\times 8+2$, so $3^2\\equiv 2$.</li>
<li>❌ "$n$ is divisible by $3$ because its last digit is $3$" (e.g. $1{,}013$) → the digit sum is what counts: $1+0+1+3=5$ → ✅ $1{,}013$ is not divisible by $3$.</li>
<li>❌ $n^2+n$ is odd when $n$ is odd, because $n^2$ and $n$ are odd → odd $+$ odd is even ($3^2+3=12$) → ✅ $n(n+1)$ is always even.</li>
</ul>`,
      recap: `<ul>
<li>$a\\equiv b\\pmod m$: same remainder on division by $m$, i.e. $m$ divides $a-b$.</li>
<li>Sums and products: each number can be replaced by a congruent one.</li>
<li>Divisibility by $3$: digit sum; the week works modulo $7$.</li>
<li>Powers: find $a^k\\equiv 1$, then reduce the exponent modulo $k$.</li>
</ul>`,
    },
  },
};
