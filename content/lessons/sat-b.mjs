/* SAT track, second batch. Each lesson has an English and a French block. Format: see content/AUTHORING.md */
export default [
{ id: 'sat-linear-equations', track: 'sat', lab: 'ibs-lineq',
en: {
  title: 'Linear equations in one variable and equivalent expressions', level: 'Algebra',
  observe: `<p>Two lines, $y=ax+b$ and $y=cx+d$. The $x$-coordinate of their meeting point solves $ax+b=cx+d$.</p><p>Start from $3x-2=x+4$. Then set $c=3$: what happens to the lines? Keep $a=c=3$ and change $d$ until the lines coincide.</p>`,
  conjecture: `<ul><li>When does the equation have exactly one solution?</li><li>When does it have no solution? When does every $x$ work?</li><li>What happens to the variable when you collect terms in the “no solution” case?</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> Consider $ax+b=cx+d$. If $a\\ne c$ there is exactly one solution, $x=\\dfrac{d-b}{a-c}$. If $a=c$ and $b\\ne d$ there is no solution. If $a=c$ and $b=d$ every real number is a solution.</p></div>
<p><b>Proof.</b> Subtracting $cx$ and $b$ from both sides (which keeps the equation equivalent) gives $(a-c)x=d-b$. If $a-c\\ne 0$, divide. If $a-c=0$ the left side is 0 for every $x$, so the equation reads $0=d-b$: false for all $x$ when $b\\ne d$, true for all $x$ when $b=d$. ∎</p>
<p><b>Test strategy.</b> Expand brackets, collect $x$-terms on one side, constants on the other, then divide. Two expressions are <em>equivalent</em> if they are equal for every $x$ — expand both and compare coefficients. Always substitute the answer back. Multiple-choice: you may also test each option. Student-produced response: enter a number (a fraction or decimal is fine).</p>`,
  practice: [
  { q: `<p><b>1. (Student-produced response)</b> If $3(x-2)+4=2x+9$, what is the value of $x$?</p>`,
    a: `$$\\begin{aligned}
3x-6+4=2x+9 &\\Rightarrow 3x-2=2x+9 \\\\
&\\Rightarrow x=\\boldsymbol{11}
\\,.
\\end{aligned}$$<p>Check: $3(9)+4=31$ and $2(11)+9=31$ ✓.</p>` },
  { q: `<p><b>2. (Multiple choice)</b> For what value of $k$ does $2(3x+1)=6x+k$ have infinitely many solutions?<br>A) 1 &nbsp; B) 2 &nbsp; C) 3 &nbsp; D) 6</p>`,
    a: `<p>The left side expands to $6x+2$. The two sides are identical for every $x$ exactly when $k=2$. <b>Answer B.</b></p>` },
  { q: `<p><b>3. (Multiple choice)</b> Which expression is equivalent to $2(x+3)-(x-4)$?<br>A) $x+2$ &nbsp; B) $x+10$ &nbsp; C) $3x+2$ &nbsp; D) $3x+10$</p>`,
    a: `<p>$2x+6-x+4$ (the minus sign changes both terms in the second bracket) $=x+10$. <b>Answer B.</b> A quick test with $x=1$: the original is $8-(-3)=11$; B gives 11, A gives 3, C gives 5, D gives 13.</p>` },
  { q: `<p><b>4. (Student-produced response)</b> If $\\dfrac{x-1}{3}+\\dfrac{x+2}{2}=5$, what is the value of $x$?</p>`,
    a: `<p>Multiply by 6:</p>$$\\begin{aligned}
2(x-1)+3(x+2)=30 &\\Rightarrow 2x-2+3x+6=30 \\\\
&\\Rightarrow 5x=26 \\\\
&\\Rightarrow x= \\boldsymbol{\\dfrac{26}{5}=5.2}
\\,.
\\end{aligned}$$<p>Check: $\\dfrac{4.2}{3}+\\dfrac{7.2}{2}=1.4+3.6=5$ ✓.</p>` },
  { q: `<p><b>5. (Student-produced response)</b> In the equation $(a-2)x+5=3x-1$, $a$ is a constant. If the equation has no solution, what is the value of $a$?</p>`,
    a: `<p>Collect: $(a-2-3)x=-6$. For no solution the coefficient of $x$ must be 0 while the right side is not: $a-5=0$, so $a=\\boldsymbol{5}$ (and $-6\\ne 0$ ✓).</p>` }
  ]
},
fr: {
  title: 'Équations linéaires à une inconnue et expressions équivalentes', level: 'Algèbre (Algebra)',
  observe: `<p>Deux droites, $y=ax+b$ et $y=cx+d$. L’abscisse de leur point commun résout $ax+b=cx+d$.</p><p>Partez de $3x-2=x+4$. Puis prenez $c=3$ : que deviennent les droites ? Gardez $a=c=3$ et changez $d$ jusqu’à ce que les droites soient confondues.</p>`,
  conjecture: `<ul><li>Quand l’équation a-t-elle exactement une solution ?</li><li>Quand n’a-t-elle aucune solution ? Quand tout $x$ convient-il ?</li><li>Que devient la variable quand on regroupe les termes dans le cas « aucune solution » ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Considérons $ax+b=cx+d$. Si $a\\ne c$, il y a une seule solution, $x=\\dfrac{d-b}{a-c}$. Si $a=c$ et $b\\ne d$, il n’y a aucune solution. Si $a=c$ et $b=d$, tout réel est solution.</p></div>
<p><b>Preuve.</b> Soustraire $cx$ et $b$ aux deux membres (ce qui donne une équation équivalente) conduit à $(a-c)x=d-b$. Si $a-c\\ne 0$, on divise. Si $a-c=0$, le membre de gauche vaut 0 pour tout $x$ et l’équation devient $0=d-b$ : fausse pour tout $x$ si $b\\ne d$, vraie pour tout $x$ si $b=d$. ∎</p>
<p><b>Stratégie pour le test.</b> Développer les parenthèses, regrouper les termes en $x$ d’un côté et les constantes de l’autre, puis diviser. Deux expressions sont <em>équivalentes</em> si elles sont égales pour tout $x$ : on développe les deux et on compare les coefficients. Toujours vérifier en remplaçant. Questions à choix multiple (multiple choice) : on peut aussi tester chaque option. Réponse à produire (student-produced response) : on écrit un nombre (fraction ou décimal accepté).</p>`,
  practice: [
  { q: `<p><b>1. (Réponse à produire)</b> Si $3(x-2)+4=2x+9$, quelle est la valeur de $x$ ?</p>`,
    a: `$$\\begin{aligned}
3x-6+4=2x+9 &\\Rightarrow 3x-2=2x+9 \\\\
&\\Rightarrow x=\\boldsymbol{11}
\\,.
\\end{aligned}$$<p>Vérification : $3(9)+4=31$ et $2(11)+9=31$ ✓.</p>` },
  { q: `<p><b>2. (Choix multiple)</b> Pour quelle valeur de $k$ l’équation $2(3x+1)=6x+k$ a-t-elle une infinité de solutions ?<br>A) 1 &nbsp; B) 2 &nbsp; C) 3 &nbsp; D) 6</p>`,
    a: `<p>Le membre de gauche se développe en $6x+2$. Les deux membres sont identiques pour tout $x$ exactement quand $k=2$. <b>Réponse B.</b></p>` },
  { q: `<p><b>3. (Choix multiple)</b> Quelle expression est équivalente à $2(x+3)-(x-4)$ ?<br>A) $x+2$ &nbsp; B) $x+10$ &nbsp; C) $3x+2$ &nbsp; D) $3x+10$</p>`,
    a: `<p>$2x+6-x+4$ (le signe moins change les deux termes de la seconde parenthèse) $=x+10$. <b>Réponse B.</b> Test rapide avec $x=1$ : l’original vaut $8-(-3)=11$ ; B donne 11, A donne 3, C donne 5, D donne 13.</p>` },
  { q: `<p><b>4. (Réponse à produire)</b> Si $\\dfrac{x-1}{3}+\\dfrac{x+2}{2}=5$, quelle est la valeur de $x$ ?</p>`,
    a: `<p>On multiplie par 6 :</p>$$\\begin{aligned}
2(x-1)+3(x+2)=30 &\\Rightarrow 2x-2+3x+6=30 \\\\
&\\Rightarrow 5x=26 \\\\
&\\Rightarrow x= \\boldsymbol{\\dfrac{26}{5}=5{,}2}
\\,.
\\end{aligned}$$<p>Vérification : $\\dfrac{4{,}2}{3}+\\dfrac{7{,}2}{2}=1{,}4+3{,}6=5$ ✓.</p>` },
  { q: `<p><b>5. (Réponse à produire)</b> Dans l’équation $(a-2)x+5=3x-1$, $a$ est une constante. Si l’équation n’a aucune solution, quelle est la valeur de $a$ ?</p>`,
    a: `<p>On regroupe : $(a-2-3)x=-6$. Pour qu’il n’y ait aucune solution, le coefficient de $x$ doit être 0 alors que le second membre ne l’est pas : $a-5=0$, donc $a=\\boldsymbol{5}$ (et $-6\\ne 0$ ✓).</p>` }
  ]
} },

{ id: 'sat-linear-context', track: 'sat', lab: 'ibs-linfun',
en: {
  title: 'Linear functions in context, rates and tables', level: 'Algebra',
  observe: `<p>The cost is $y=mx+b$. The table lists $y$ for $x=0$ to 5. Use “from $x$” and “to $x$” to choose two columns and read the rate of change.</p><p>Set $m=2.5$ and $b=10$. Choose several different pairs of columns. What do you notice about the rate? Then change $m$ and check again.</p>`,
  conjecture: `<ul><li>Does the rate of change between two columns depend on which columns you pick?</li><li>What is the meaning of $b$ in a story (cost, height, distance…)? What is the meaning of $m$?</li><li>How can you tell from a table alone that the relationship is linear?</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> If $y=mx+b$, then for any two values $x_{1}\\ne x_{2}$ the rate of change $\\dfrac{y_{2}-y_{1}}{x_{2}-x_{1}}$ equals $m$. Conversely, if this ratio is the same for every pair of points of a table, the data lie on one line. Two points $(x_{1},y_{1})$, $(x_{2},y_{2})$ with $x_{1}\\ne x_{2}$ determine exactly one line.</p></div>
<p><b>Proof.</b></p>$$\\begin{aligned}
\\dfrac{mx_{2}+b-mx_{1}-b}{x_{2}-x_{1}} \\\\
&=\\dfrac{m(x_{2}-x_{1})}{x_{2}-x_{1}} \\\\
&=m
\\end{aligned}\\,.$$<p>For the converse, fix a point $(x_{1},y_{1})$ and call the common ratio $m$; any other point satisfies $(y-y_{1})=m(x-x_{1})$, which is a line. ∎</p>
<p><b>Reading a model.</b> $m$ is “change in $y$ per 1 unit of $x$” (include units: dollars per kilometre); $b$ is the value when $x=0$ (fixed fee, starting amount). Rates can be scaled: 60 km in 2.5 h is 24 km per hour; to change units multiply by a conversion fraction equal to 1 (for example 60 min/1 h).</p>`,
  practice: [
  { q: `<p><b>1. (Student-produced response)</b> A taxi company charges a fixed fee plus a constant amount per kilometre. A 5 km trip costs &#36;14.50 and a 12 km trip costs &#36;31.30. How much, in dollars, does a 20 km trip cost?</p>`,
    a: `<p>Rate</p>$$\\begin{aligned}
 &=\\dfrac{31.30-14.50}{12-5} \\\\
&=\\dfrac{16.80}{7} \\\\
&=2.40
\\end{aligned}$$<p>dollars per km. Fixed fee $=14.50-5(2.40)=2.50$. Cost(20) $=2.50+20(2.40)=\\boldsymbol{50.5}$ (that is, &#36;50.50).</p>` },
  { q: `<p><b>2. (Multiple choice)</b> The function $f(x)=-3x+40$ models the litres of fuel left in a tank $x$ hours after a trip begins. What does $-3$ mean?<br>A) The tank holds 3 litres. &nbsp; B) The fuel decreases by 3 litres each hour. &nbsp; C) The trip lasts 3 hours. &nbsp; D) There are 40 litres after 3 hours.</p>`,
    a: `<p>The slope is the change in fuel per hour, and it is negative: the amount of fuel falls by 3 litres each hour. <b>Answer B.</b> (40 is the starting amount, the value at $x=0$.)</p>` },
  { q: `<p><b>3. (Multiple choice)</b> The table shows a linear relationship: $(x,y)=(0,15)$, (2, 21), (4, 27), (6, 33). Which equation represents it?<br>A) $y=2x+15$ &nbsp; B) $y=3x+15$ &nbsp; C) $y=6x+15$ &nbsp; D) $y=15x+3$</p>`,
    a: `<p>Rate $=\\dfrac{21-15}{2-0}=3$; the value at $x=0$ is 15: $y=3x+15$. <b>Answer B.</b> Check (6, 33): $18+15=33$ ✓. The value at $x=10$ would be 45.</p>` },
  { q: `<p><b>4. (Student-produced response)</b> Plan A costs &#36;20 per month plus &#36;0.05 per minute; Plan B costs &#36;5 per month plus &#36;0.10 per minute. For how many minutes of use in a month do the two plans cost the same?</p>`,
    a: `$$\\begin{aligned}
20+0.05m=5+0.10m &\\Rightarrow 15=0.05m \\\\
&\\Rightarrow m= \\boldsymbol{300}
\\,.
\\end{aligned}$$<p>Check: $20+15=35$ and $5+30=35$ ✓.</p>` },
  { q: `<p><b>5. (Student-produced response)</b> A cyclist rides 24 km in 90 minutes at a constant speed. At this rate, how many kilometres does the cyclist ride in 2 hours 15 minutes?</p>`,
    a: `<p>Speed $=24$ km / 1.5 h $=16$ km per hour. 2 h 15 min $=2.25$ h, so distance $=16\\times 2.25=\\boldsymbol{36}$ km. (Alternatively, 135 min $=1.5\\times 90$ min, and $1.5\\times 24=36$ ✓.)</p>` }
  ]
},
fr: {
  title: 'Fonctions linéaires en contexte, taux de variation et tableaux', level: 'Algèbre (Algebra)',
  observe: `<p>Le coût est $y=mx+b$. Le tableau donne $y$ pour $x$ de 0 à 5. Avec « de $x$ » et « à $x$ », choisissez deux colonnes et lisez le taux de variation.</p><p>Prenez $m=2{,}5$ et $b=10$. Choisissez plusieurs couples de colonnes. Que remarquez-vous sur le taux ? Changez ensuite $m$ et recommencez.</p>`,
  conjecture: `<ul><li>Le taux de variation entre deux colonnes dépend-il des colonnes choisies ?</li><li>Que signifie $b$ dans une histoire (coût, hauteur, distance…) ? Et $m$ ?</li><li>Comment reconnaître, à partir du seul tableau, que la relation est linéaire (affine) ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Si $y=mx+b$, alors pour deux valeurs $x_{1}\\ne x_{2}$ le taux de variation $\\dfrac{y_{2}-y_{1}}{x_{2}-x_{1}}$ vaut $m$. Réciproquement, si ce quotient est le même pour tout couple de points d’un tableau, les données sont alignées. Deux points $(x_{1};y_{1})$ et $(x_{2};y_{2})$ avec $x_{1}\\ne x_{2}$ déterminent une unique droite.</p></div>
<p><b>Preuve.</b></p>$$\\begin{aligned}
\\dfrac{mx_{2}+b-mx_{1}-b}{x_{2}-x_{1}} \\\\
&=\\dfrac{m(x_{2}-x_{1})}{x_{2}-x_{1}} \\\\
&=m
\\end{aligned}\\,.$$<p>Pour la réciproque, on fixe un point $(x_{1};y_{1})$ et on note $m$ le quotient commun ; tout autre point vérifie $y-y_{1}=m(x-x_{1})$, équation d’une droite. ∎</p>
<p><b>Lire un modèle.</b> $m$ est « la variation de $y$ pour 1 unité de $x$ » (avec l’unité : dollars par kilomètre) ; $b$ est la valeur en $x=0$ (frais fixes, montant de départ). Un taux se met à l’échelle : 60 km en 2,5 h font 24 km par heure ; pour changer d’unité on multiplie par une fraction de conversion égale à 1 (par exemple 60 min/1 h).</p>`,
  practice: [
  { q: `<p><b>1. (Réponse à produire)</b> Une société de taxis facture des frais fixes plus un montant constant par kilomètre. Une course de 5 km coûte 14,50 &#36; et une course de 12 km coûte 31,30 &#36;. Combien coûte, en dollars, une course de 20 km ?</p>`,
    a: `<p>Taux</p>$$\\begin{aligned}
 &=\\dfrac{31{,}30-14{,}50}{12-5} \\\\
&=\\dfrac{16{,}80}{7} \\\\
&=2{,}40
\\end{aligned}$$<p>dollars par km. Frais fixes $=14{,}50-5(2{,}40)=2{,}50$. Coût(20) $=2{,}50+20(2{,}40)=\\boldsymbol{50{,}5}$ (soit 50,50 &#36;).</p>` },
  { q: `<p><b>2. (Choix multiple)</b> La fonction $f(x)=-3x+40$ modélise les litres de carburant restant dans un réservoir $x$ heures après le départ. Que signifie $-3$ ?<br>A) Le réservoir contient 3 litres. &nbsp; B) Le carburant diminue de 3 litres par heure. &nbsp; C) Le trajet dure 3 heures. &nbsp; D) Il reste 40 litres après 3 heures.</p>`,
    a: `<p>La pente est la variation de carburant par heure ; elle est négative : le carburant baisse de 3 litres chaque heure. <b>Réponse B.</b> (40 est la quantité de départ, valeur en $x=0$.)</p>` },
  { q: `<p><b>3. (Choix multiple)</b> Le tableau décrit une relation linéaire : $(x;y)=(0;15)$, (2 ; 21), (4 ; 27), (6 ; 33). Quelle équation la représente ?<br>A) $y=2x+15$ &nbsp; B) $y=3x+15$ &nbsp; C) $y=6x+15$ &nbsp; D) $y=15x+3$</p>`,
    a: `<p>Taux $=\\dfrac{21-15}{2-0}=3$ ; la valeur en $x=0$ est 15 : $y=3x+15$. <b>Réponse B.</b> Vérification en (6 ; 33) : $18+15=33$ ✓. En $x=10$ on aurait 45.</p>` },
  { q: `<p><b>4. (Réponse à produire)</b> Le forfait A coûte 20 &#36; par mois plus 0,05 &#36; par minute ; le forfait B coûte 5 &#36; par mois plus 0,10 &#36; par minute. Pour combien de minutes d’utilisation par mois les deux forfaits coûtent-ils autant ?</p>`,
    a: `$$\\begin{aligned}
20+0{,}05m=5+0{,}10m &\\Rightarrow 15=0{,}05m \\\\
&\\Rightarrow m= \\boldsymbol{300}
\\,.
\\end{aligned}$$<p>Vérification : $20+15=35$ et $5+30=35$ ✓.</p>` },
  { q: `<p><b>5. (Réponse à produire)</b> Un cycliste parcourt 24 km en 90 minutes à vitesse constante. À ce rythme, combien de kilomètres parcourt-il en 2 heures 15 minutes ?</p>`,
    a: `<p>Vitesse $=24$ km / 1,5 h $=16$ km par heure. 2 h 15 min $=2{,}25$ h, donc distance $=16\\times 2{,}25=\\boldsymbol{36}$ km. (Autrement : 135 min $=1{,}5\\times 90$ min et $1{,}5\\times 24=36$ ✓.)</p>` }
  ]
} },

{ id: 'sat-geometry-basics', track: 'sat', lab: 'ibs-geom',
en: {
  title: 'Basic geometry: area, volume, angles and similar triangles', level: 'Geometry',
  observe: `<p>The small right triangle and the enlarged (dashed) triangle have the same shape. Change the scale factor $k$, the base and the height, and compare the areas in the text.</p><p>Set $k=2$, then 3. By what number is the area multiplied? By what number is the volume of a similar prism multiplied?</p>`,
  conjecture: `<ul><li>If all lengths are multiplied by $k$, by what factor is the area multiplied? The volume?</li><li>Are corresponding angles of similar triangles equal?</li><li>Can you find a missing side using ratios of corresponding sides?</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> If two figures are similar with scale factor $k$, corresponding lengths are in ratio $k$, corresponding angles are equal, areas are in ratio $k^{2}$, and volumes of similar solids are in ratio $k^{3}$. The angles of a triangle add up to $180^\\circ$. In a right triangle with legs $a$, $b$ and hypotenuse $c$: $a^{2}+b^{2}=c^{2}$.</p></div>
<p><b>Proof (areas).</b> A triangle with base $w$ and height $h$ has area $\\dfrac{wh}{2}$. The similar triangle has base $kw$ and height $kh$, so its area is $kw\\cdot\\dfrac{kh}{2}=k^{2}\\cdot\\dfrac{wh}{2}$. For a prism or cylinder,</p>$$\\text{volume}=(\\text{base area})\\times\\text{depth}$$<p>: the base area is multiplied by $k^{2}$ and the depth by $k$, giving $k^{3}$. ∎ (Angles: a similarity keeps the shape, and the AA criterion says two triangles with two equal angles are similar.)</p>
<p><b>Formulas worth knowing</b> (many are given on the SAT reference sheet, but know how to use them): rectangle $lw$; triangle $\\tfrac12bh$; circle $\\pi r^{2}$ and circumference $2\\pi r$; rectangular box $lwh$; cylinder $\\pi r^{2}h$. Use proportions for similar triangles: corresponding side ÷ corresponding side is constant.</p>`,
  practice: [
  { q: `<p><b>1. (Student-produced response)</b> Two angles of a triangle measure $40^\\circ$ and $65^\\circ$. What is the measure, in degrees, of the third angle?</p>`,
    a: `<p>$180-40-65=\\boldsymbol{75}$.</p>` },
  { q: `<p><b>2. (Multiple choice)</b> Triangle $ABC$ is similar to triangle $DEF$, with $A\\leftrightarrow D$, $B\\leftrightarrow E$, $C\\leftrightarrow F$. $AB=6$, $DE=9$ and $BC=8$. What is $EF$?<br>A) 10 &nbsp; B) 12 &nbsp; C) 13.5 &nbsp; D) 18</p>`,
    a: `<p>Scale factor from $ABC$ to $DEF$ is $\\dfrac{9}{6}=1.5$.</p>$$\\begin{aligned}
EF &=1.5\\times BC \\\\
&=1.5\\times 8 \\\\
&=12
\\,.
\\end{aligned}$$<p><b>Answer B.</b></p>` },
  { q: `<p><b>3. (Student-produced response)</b> A right circular cylinder has radius 3 and height 10. The radius is doubled and the height is kept the same. By what factor is the volume multiplied?</p>`,
    a: `<p>$V=\\pi r^{2}h$. Original: $\\pi\\cdot 9\\cdot 10=90\\pi$. New: $\\pi\\cdot 36\\cdot 10=360\\pi$. The factor is $\\dfrac{360\\pi}{90\\pi}=\\boldsymbol{4}$ (volume depends on $r^{2}$, so doubling $r$ multiplies it by $2^{2}=4$).</p>` },
  { q: `<p><b>4. (Student-produced response)</b> A rectangle has perimeter 36 and length twice its width. What is its area?</p>`,
    a: `<p>Width $w$, length $2w$: $2(w+2w)=6w=36$, so $w=6$ and length 12. Area $=6\\times 12=\\boldsymbol{72}$.</p>` },
  { q: `<p><b>5. (Multiple choice)</b> At the same moment a vertical pole 2 m tall casts a shadow 3 m long, and a tree casts a shadow 12 m long. How tall is the tree?<br>A) 6 m &nbsp; B) 8 m &nbsp; C) 9 m &nbsp; D) 18 m</p>`,
    a: `<p>The sun’s rays make equal angles with the ground, so the two right triangles are similar: $\\dfrac{\\text{height}}{\\text{shadow}}$ is constant. $\\dfrac{2}{3}=\\dfrac{h}{12}\\Rightarrow h=\\dfrac{24}{3}=8$. <b>Answer B.</b></p>` }
  ]
},
fr: {
  title: 'Géométrie de base : aire, volume, angles et triangles semblables', level: 'Géométrie (Geometry)',
  observe: `<p>Le petit triangle rectangle et le triangle agrandi (en pointillés) ont la même forme. Changez le facteur d’échelle $k$, la base et la hauteur, et comparez les aires dans le texte.</p><p>Prenez $k=2$, puis 3. Par quel nombre l’aire est-elle multipliée ? Et le volume d’un prisme semblable ?</p>`,
  conjecture: `<ul><li>Si toutes les longueurs sont multipliées par $k$, par quel facteur l’aire est-elle multipliée ? Le volume ?</li><li>Les angles correspondants de triangles semblables sont-ils égaux ?</li><li>Peut-on trouver un côté manquant avec des rapports de côtés correspondants ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> Si deux figures sont semblables de rapport $k$, les longueurs correspondantes sont dans le rapport $k$, les angles correspondants sont égaux, les aires sont dans le rapport $k^{2}$ et les volumes de solides semblables dans le rapport $k^{3}$. La somme des angles d’un triangle vaut $180^\\circ$. Dans un triangle rectangle de côtés $a$, $b$ et d’hypoténuse $c$ : $a^{2}+b^{2}=c^{2}$.</p></div>
<p><b>Preuve (aires).</b> Un triangle de base $w$ et de hauteur $h$ a pour aire $\\dfrac{wh}{2}$. Le triangle semblable a pour base $kw$ et pour hauteur $kh$, donc pour aire $kw\\cdot\\dfrac{kh}{2}=k^{2}\\cdot\\dfrac{wh}{2}$. Pour un prisme ou un cylindre,</p>$$\\text{volume}=(\\text{aire de la base})\\times\\text{profondeur}$$<p>: l’aire de la base est multipliée par $k^{2}$ et la profondeur par $k$, soit $k^{3}$. ∎ (Angles : une similitude conserve la forme, et le critère AA dit que deux triangles ayant deux angles égaux sont semblables.)</p>
<p><b>Formules utiles</b> (beaucoup figurent sur l’aide-mémoire du SAT, mais il faut savoir les utiliser) : rectangle $lw$ ; triangle $\\tfrac12bh$ ; disque $\\pi r^{2}$ et circonférence $2\\pi r$ ; pavé $lwh$ ; cylindre $\\pi r^{2}h$. Pour des triangles semblables, on utilise des proportions : le quotient de côtés correspondants est constant.</p>`,
  practice: [
  { q: `<p><b>1. (Réponse à produire)</b> Deux angles d’un triangle mesurent $40^\\circ$ et $65^\\circ$. Quelle est la mesure, en degrés, du troisième angle ?</p>`,
    a: `<p>$180-40-65=\\boldsymbol{75}$.</p>` },
  { q: `<p><b>2. (Choix multiple)</b> Le triangle $ABC$ est semblable au triangle $DEF$, avec $A\\leftrightarrow D$, $B\\leftrightarrow E$, $C\\leftrightarrow F$. $AB=6$, $DE=9$ et $BC=8$. Que vaut $EF$ ?<br>A) 10 &nbsp; B) 12 &nbsp; C) 13,5 &nbsp; D) 18</p>`,
    a: `<p>Le rapport de $ABC$ à $DEF$ est $\\dfrac{9}{6}=1{,}5$.</p>$$\\begin{aligned}
EF &=1{,}5\\times BC \\\\
&=1{,}5\\times 8 \\\\
&=12
\\,.
\\end{aligned}$$<p><b>Réponse B.</b></p>` },
  { q: `<p><b>3. (Réponse à produire)</b> Un cylindre droit a pour rayon 3 et pour hauteur 10. On double le rayon et on garde la même hauteur. Par quel facteur le volume est-il multiplié ?</p>`,
    a: `<p>$V=\\pi r^{2}h$. Avant : $\\pi\\cdot 9\\cdot 10=90\\pi$. Après : $\\pi\\cdot 36\\cdot 10=360\\pi$. Le facteur est $\\dfrac{360\\pi}{90\\pi}=\\boldsymbol{4}$ (le volume dépend de $r^{2}$, donc doubler $r$ le multiplie par $2^{2}=4$).</p>` },
  { q: `<p><b>4. (Réponse à produire)</b> Un rectangle a un périmètre de 36 et une longueur double de sa largeur. Quelle est son aire ?</p>`,
    a: `<p>Largeur $w$, longueur $2w$ : $2(w+2w)=6w=36$, donc $w=6$ et la longueur est 12. Aire $=6\\times 12=\\boldsymbol{72}$.</p>` },
  { q: `<p><b>5. (Choix multiple)</b> Au même instant, un poteau vertical de 2 m projette une ombre de 3 m et un arbre projette une ombre de 12 m. Quelle est la hauteur de l’arbre ?<br>A) 6 m &nbsp; B) 8 m &nbsp; C) 9 m &nbsp; D) 18 m</p>`,
    a: `<p>Les rayons du soleil font des angles égaux avec le sol : les deux triangles rectangles sont semblables, donc $\\dfrac{\\text{hauteur}}{\\text{ombre}}$ est constant. $\\dfrac{2}{3}=\\dfrac{h}{12}\\Rightarrow h=\\dfrac{24}{3}=8$. <b>Réponse B.</b></p>` }
  ]
} },

{ id: 'sat-inference-basics', track: 'sat', lab: 'ibs-margin',
en: {
  title: 'Statistical inference: margin of error, sampling and studies', level: 'Problem-Solving and Data Analysis',
  observe: `<p>A poll finds a sample proportion $\\hat{p}$ from $n$ people. The blue bar is the interval “estimate $\\pm$ margin of error”. Move $n$ from 100 to 400 to 1600 and watch the bar.</p><p>Press “Draw 20 random samples”: each row is the interval from one simulated sample, where the true proportion is the current $\\hat{p}$. Count how many rows contain the dashed line.</p>`,
  conjecture: `<ul><li>When $n$ is multiplied by 4, by what factor does the margin change?</li><li>For a fixed $n$, is the margin larger for $\\hat{p}$ near 0.5 or near 0.1?</li><li>Roughly how many of 20 intervals should contain the true proportion?</li></ul>`,
  formalise: `<div class="thm"><p><b>Result.</b> For a random sample of size $n$ with sample proportion $\\hat{p}$, the margin of error at about 95 % confidence is $\\approx 1.96\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$, and the plausible values for the population proportion form the interval $\\hat{p}\\pm$ margin. The margin is proportional to $\\dfrac{1}{\\sqrt{n}}$: quadrupling $n$ halves it. It is largest at $\\hat{p}=0.5$.</p></div>
<p><b>Why.</b> The spread of $\\hat{p}$ over repeated samples is $\\sqrt{\\frac{p(1-p)}{n}}$; about 95 % of samples fall within 1.96 such units of $p$, so about 95 % of intervals $\\hat{p}\\pm 1.96\\times$ (spread) contain $p$ (the simulation shows this). The product $p(1-p)=\\tfrac14-(p-\\tfrac12)^{2}$ is largest at $p=\\tfrac12$. Replacing $n$ by $4n$ replaces $\\sqrt{n}$ by $2\\sqrt{n}$, halving the margin. ∎</p>
<p><b>Reading a study.</b> (1) A <em>random sample</em> from a population lets you generalise to <em>that population</em> (and only that one); a self-selected or volunteer sample does not. (2) <em>Random assignment</em> of participants to treatments lets you conclude that the treatment caused a difference; an observational study shows association only. (3) A larger margin of error means less precision; it does not correct a biased sample. (4) A statement is “supported” only if it holds for the whole interval of plausible values.</p>`,
  practice: [
  { q: `<p><b>1. (Multiple choice)</b> In a random sample of 400 voters, 55 % favour a proposal, with a margin of error of about 4.9 percentage points. Which value is a plausible value for the percentage of all voters who favour the proposal?<br>A) 40 % &nbsp; B) 48 % &nbsp; C) 52 % &nbsp; D) 65 %</p>`,
    a: `<p>The interval is $55\\pm 4.9$, i.e. 50.1 % to 59.9 %. Only <b>C) 52 %</b> lies inside. (Check:</p>$$\\begin{aligned}
1.96\\sqrt{0.55\\times\\frac{0.45}{400}} &=0.0488 \\\\
&\\approx 4.9
\\end{aligned}$$<p>points.)</p>` },
  { q: `<p><b>2. (Student-produced response)</b> A survey of 200 people has a margin of error of 6 %. About how many people must be surveyed, with the same method, to reduce the margin to 3 %?</p>`,
    a: `<p>Margin $\\propto\\dfrac{1}{\\sqrt{n}}$. Halving the margin requires multiplying $n$ by 4: $4\\times 200=\\boldsymbol{800}$.</p>` },
  { q: `<p><b>3. (Student-produced response)</b> A random sample of 150 students from a school of 1200 finds that 90 favour a later start time. Based on this sample, about how many students in the school favour a later start?</p>`,
    a: `<p>Sample proportion $\\dfrac{90}{150}=0.6$. Estimate for the school: $0.6\\times 1200=\\boldsymbol{720}$ students.</p>` },
  { q: `<p><b>4. (Multiple choice)</b> Researchers randomly select 500 adults from a city, and record their hours of sleep and their coffee use. They find that heavy coffee drinkers sleep less on average. Which conclusion is best supported?<br>A) The result can be generalised to adults in that city, but it shows association, not cause. &nbsp; B) Coffee causes shorter sleep in all adults. &nbsp; C) Coffee causes shorter sleep in the city. &nbsp; D) Nothing can be concluded.</p>`,
    a: `<p>Random selection from the city allows generalising to the city’s adults. But the participants were not randomly assigned to drink coffee, so the study cannot show a cause. <b>Answer A.</b></p>` },
  { q: `<p><b>5. (Multiple choice)</b> A poll reports that 48 % of voters support a candidate, with a margin of error of 3 percentage points. Which statement is best supported?<br>A) A majority of all voters support the candidate. &nbsp; B) It is plausible that a majority support the candidate, but the poll does not show it. &nbsp; C) Exactly 48 % of all voters support the candidate. &nbsp; D) Fewer than 45 % support the candidate.</p>`,
    a: `<p>The plausible interval is 45 % to 51 %, which includes values above 50 % and values below 50 %. So a majority is possible but not established. <b>Answer B.</b> (A and D contradict the interval; C treats the sample value as exact.)</p>` }
  ]
},
fr: {
  title: 'Inférence statistique : marge d’erreur, échantillonnage et études', level: 'Résolution de problèmes et analyse de données',
  observe: `<p>Un sondage donne une proportion d’échantillon $\\hat{p}$ sur $n$ personnes. La barre bleue est l’intervalle « estimation $\\pm$ marge d’erreur ». Faites passer $n$ de 100 à 400 puis 1600 et observez la barre.</p><p>Appuyez sur « Tirer 20 échantillons au hasard » : chaque ligne est l’intervalle d’un échantillon simulé, la vraie proportion étant le $\\hat{p}$ actuel. Comptez combien de lignes contiennent la droite en pointillés.</p>`,
  conjecture: `<ul><li>Quand $n$ est multiplié par 4, par quel facteur la marge est-elle multipliée ?</li><li>Pour $n$ fixé, la marge est-elle plus grande pour $\\hat{p}$ proche de 0,5 ou de 0,1 ?</li><li>Combien d’intervalles sur 20 devraient environ contenir la vraie proportion ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Résultat.</b> Pour un échantillon aléatoire de taille $n$ et de proportion observée $\\hat{p}$, la marge d’erreur à environ 95 % de confiance vaut $\\approx 1{,}96\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$, et les valeurs plausibles de la proportion dans la population forment l’intervalle $\\hat{p}\\pm$ marge. La marge est proportionnelle à $\\dfrac{1}{\\sqrt{n}}$ : multiplier $n$ par 4 la divise par 2. Elle est maximale pour $\\hat{p}=0{,}5$.</p></div>
<p><b>Pourquoi.</b> La dispersion de $\\hat{p}$ sur des échantillons répétés est $\\sqrt{\\frac{p(1-p)}{n}}$ ; environ 95 % des échantillons tombent à moins de 1,96 de ces unités de $p$, donc environ 95 % des intervalles $\\hat{p}\\pm 1{,}96\\times$ (dispersion) contiennent $p$ (la simulation le montre). Le produit $p(1-p)=\\tfrac14-(p-\\tfrac12)^{2}$ est maximal pour $p=\\tfrac12$. Remplacer $n$ par $4n$ remplace $\\sqrt{n}$ par $2\\sqrt{n}$ et divise la marge par 2. ∎</p>
<p><b>Lire une étude.</b> (1) Un <em>échantillon aléatoire</em> d’une population permet de généraliser à <em>cette population</em> (et à elle seule) ; un échantillon de volontaires ne le permet pas. (2) L’<em>affectation aléatoire</em> des participants aux traitements permet de conclure que le traitement a causé une différence ; une étude observationnelle ne montre qu’une association. (3) Une grande marge d’erreur signifie moins de précision ; elle ne corrige pas un échantillon biaisé. (4) Une affirmation n’est « soutenue » que si elle vaut pour tout l’intervalle de valeurs plausibles.</p>`,
  practice: [
  { q: `<p><b>1. (Choix multiple)</b> Dans un échantillon aléatoire de 400 électeurs, 55 % sont favorables à une proposition, avec une marge d’erreur d’environ 4,9 points de pourcentage. Quelle valeur est plausible pour le pourcentage de tous les électeurs favorables ?<br>A) 40 % &nbsp; B) 48 % &nbsp; C) 52 % &nbsp; D) 65 %</p>`,
    a: `<p>L’intervalle est $55\\pm 4{,}9$, soit de 50,1 % à 59,9 %. Seule <b>C) 52 %</b> y appartient. (Vérification :</p>$$\\begin{aligned}
1{,}96\\sqrt{0{,}55\\times\\frac{0{,}45}{400}} &=0{,}0488 \\\\
&\\approx 4{,}9
\\end{aligned}$$<p>points.)</p>` },
  { q: `<p><b>2. (Réponse à produire)</b> Un sondage auprès de 200 personnes a une marge d’erreur de 6 %. Combien de personnes faut-il interroger, avec la même méthode, pour réduire la marge à 3 % ?</p>`,
    a: `<p>Marge $\\propto\\dfrac{1}{\\sqrt{n}}$. Diviser la marge par 2 exige de multiplier $n$ par 4 : $4\\times 200=\\boldsymbol{800}$.</p>` },
  { q: `<p><b>3. (Réponse à produire)</b> Un échantillon aléatoire de 150 élèves d’un lycée de 1200 élèves montre que 90 sont favorables à un début de cours plus tardif. D’après cet échantillon, environ combien d’élèves du lycée y sont favorables ?</p>`,
    a: `<p>Proportion de l’échantillon $\\dfrac{90}{150}=0{,}6$. Estimation pour le lycée : $0{,}6\\times 1200=\\boldsymbol{720}$ élèves.</p>` },
  { q: `<p><b>4. (Choix multiple)</b> Des chercheurs choisissent au hasard 500 adultes d’une ville et relèvent leurs heures de sommeil et leur consommation de café. Ils constatent que les gros buveurs de café dorment moins en moyenne. Quelle conclusion est la mieux soutenue ?<br>A) Le résultat peut être généralisé aux adultes de cette ville, mais il montre une association, pas une cause. &nbsp; B) Le café cause un sommeil plus court chez tous les adultes. &nbsp; C) Le café cause un sommeil plus court dans la ville. &nbsp; D) On ne peut rien conclure.</p>`,
    a: `<p>La sélection aléatoire dans la ville permet de généraliser aux adultes de la ville. Mais les participants n’ont pas été affectés au hasard à la consommation de café : l’étude ne peut pas montrer une cause. <b>Réponse A.</b></p>` },
  { q: `<p><b>5. (Choix multiple)</b> Un sondage indique que 48 % des électeurs soutiennent un candidat, avec une marge d’erreur de 3 points de pourcentage. Quelle affirmation est la mieux soutenue ?<br>A) Une majorité de tous les électeurs soutient le candidat. &nbsp; B) Il est plausible qu’une majorité soutienne le candidat, mais le sondage ne le montre pas. &nbsp; C) Exactement 48 % de tous les électeurs soutiennent le candidat. &nbsp; D) Moins de 45 % le soutiennent.</p>`,
    a: `<p>L’intervalle plausible va de 45 % à 51 % ; il contient des valeurs supérieures et inférieures à 50 %. Une majorité est donc possible mais non établie. <b>Réponse B.</b> (A et D contredisent l’intervalle ; C traite la valeur de l’échantillon comme exacte.)</p>` }
  ]
} },

{ id: 'sat-line-parabola', track: 'sat', lab: 'ibs-linpar',
en: {
  title: 'Nonlinear functions in context: a line and a parabola', level: 'Advanced Math',
  observe: `<p>The blue curve is the parabola $y=ax^{2}+bx+c$; the orange line is $y=mx+k$. Orange dots mark the intersections. Start with $a=1$, $b=-2$, $c=-3$, $m=1$ and change $k$ from $-8$ to 8.</p><p>Find values of $k$ giving 2, 1 and 0 intersection points and read the discriminant each time.</p>`,
  conjecture: `<ul><li>How is the number of intersection points related to the sign of the discriminant $\\Delta$ of the combined equation?</li><li>What does $\\Delta=0$ mean geometrically?</li><li>For a ball thrown upwards, what do the roots of the height equation represent?</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> The line $y=mx+k$ and the parabola $y=ax^{2}+bx+c$ $(a\\ne 0)$ meet at the points whose $x$-coordinates solve $ax^{2}+(b-m)x+(c-k)=0$. With $\\Delta=(b-m)^{2}-4a(c-k)$: two intersection points if $\\Delta>0$, one (the line is tangent) if $\\Delta=0$, none if $\\Delta<0$.</p></div>
<p><b>Proof.</b> A point lies on both graphs iff its coordinates satisfy both equations; substituting $y=mx+k$ into the parabola gives $mx+k=ax^{2}+bx+c$, which rearranges to the stated quadratic. Each real root $x$ gives exactly one point $(x,mx+k)$, and a quadratic has two, one or no real roots according to the sign of its discriminant. ∎</p>
<p><b>In context.</b> A quadratic model $h(t)=-5t^{2}+vt+h_{0}$ has its maximum at $t=\\dfrac{v}{10}$; the positive root of $h(t)=0$ is the landing time. An exponential model $V=V_{0}r^{t}$ multiplies by $r$ every unit of time ($r<1$ is decay: “loses 10 % per year” means $r=0.9$).</p>`,
  practice: [
  { q: `<p><b>1. (Multiple choice)</b> The graphs of $y=x^{2}-2x-3$ and $y=x-3$ intersect at which point?<br>A) $(1,-2)$ &nbsp; B) $(2,-1)$ &nbsp; C) (3, 0) &nbsp; D) (4, 1)</p>`,
    a: `$$\\begin{aligned}
x^{2}-2x-3=x-3 &\\Rightarrow x^{2}-3x=0 \\\\
&\\Rightarrow x=0
\\end{aligned}$$<p>or 3. At $x=3$, $y=0$. <b>Answer C.</b> (The other intersection is $(0,-3)$. The other options lie on the line but not on the parabola: at $x=1$ the parabola gives $-4$.)</p>` },
  { q: `<p><b>2. (Student-produced response)</b> For what value of $k$ does the line $y=2x+k$ intersect the parabola $y=x^{2}$ at exactly one point?</p>`,
    a: `$$\\begin{aligned}
x^{2}=2x+k &\\Rightarrow x^{2}-2x-k=0
\\,.
\\end{aligned}$$<p>One solution means $\\Delta=4+4k=0$, so $k=\\boldsymbol{-1}$. Check: $x^{2}-2x+1=(x-1)^{2}$, double root $x=1$.</p>` },
  { q: `<p><b>3. (Student-produced response)</b> A ball’s height in metres is $h(t)=-5t^{2}+20t+25$, where $t$ is in seconds after launch. After how many seconds does the ball hit the ground $(h=0)$?</p>`,
    a: `$$\\begin{aligned}
-5(t^{2}-4t-5)=-5(t-5)(t+1)=0 \\\\
&\\Rightarrow t=5
\\end{aligned}$$<p>or $t=-1$. Time cannot be negative: <b>5</b> seconds. (The maximum height is at $t=2$: $h=-20+40+25=45$ m.)</p>` },
  { q: `<p><b>4. (Multiple choice)</b> How many points of intersection do the graphs of $y=-x^{2}+4x+1$ and $y=2x+3$ have?<br>A) 0 &nbsp; B) 1 &nbsp; C) 2 &nbsp; D) Infinitely many</p>`,
    a: `$$\\begin{aligned}
-x^{2}+4x+1=2x+3 &\\Rightarrow-x^{2}+2x-2=0
\\,.
\\end{aligned}$$$$\\begin{aligned}
\\Delta &=2^{2}-4(-1)(-2) \\\\
&=4-8 \\\\
&=-4 \\\\
&<0
\\end{aligned}$$<p>: no real solutions. <b>Answer A.</b> (The parabola’s maximum is 5 at $x=2$, where the line is at 7: the line stays above.)</p>` },
  { q: `<p><b>5. (Student-produced response)</b> The value of a machine, in dollars, is $V=20$ $000(0.9)^{t}$, where $t$ is the number of years since purchase. What is the value, in dollars, after 3 years?</p>`,
    a: `<p>$0.9^{3}=0.729$, so $V=20$ $000\\times 0.729=$ <b>14 580</b> dollars (it loses 10 % of its value each year).</p>` }
  ]
},
fr: {
  title: 'Fonctions non linéaires en contexte : une droite et une parabole', level: 'Mathématiques avancées (Advanced Math)',
  observe: `<p>La courbe bleue est la parabole $y=ax^{2}+bx+c$ ; la droite orange est $y=mx+k$. Les points orange marquent les intersections. Partez de $a=1$, $b=-2$, $c=-3$, $m=1$ et faites varier $k$ de $-8$ à 8.</p><p>Trouvez des valeurs de $k$ donnant 2, 1 et 0 point d’intersection et lisez chaque fois le discriminant.</p>`,
  conjecture: `<ul><li>Quel lien y a-t-il entre le nombre de points d’intersection et le signe du discriminant $\\Delta$ de l’équation obtenue ?</li><li>Que signifie géométriquement $\\Delta=0$ ?</li><li>Pour une balle lancée vers le haut, que représentent les racines de l’équation de la hauteur ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Théorème.</b> La droite $y=mx+k$ et la parabole $y=ax^{2}+bx+c$ $(a\\ne 0)$ se coupent aux points dont l’abscisse vérifie $ax^{2}+(b-m)x+(c-k)=0$. Avec $\\Delta=(b-m)^{2}-4a(c-k)$ : deux points si $\\Delta>0$, un seul (la droite est tangente) si $\\Delta=0$, aucun si $\\Delta<0$.</p></div>
<p><b>Preuve.</b> Un point est sur les deux graphiques si et seulement si ses coordonnées vérifient les deux équations ; en remplaçant $y=mx+k$ dans la parabole on obtient $mx+k=ax^{2}+bx+c$, qui se réécrit comme l’équation du second degré ci-dessus. Chaque racine réelle $x$ donne exactement un point $(x;mx+k)$, et une équation du second degré a deux, une ou aucune racine réelle selon le signe de son discriminant. ∎</p>
<p><b>En contexte.</b> Un modèle quadratique $h(t)=-5t^{2}+vt+h_{0}$ a son maximum en $t=\\dfrac{v}{10}$ ; la racine positive de $h(t)=0$ est l’instant d’atterrissage. Un modèle exponentiel $V=V_{0}r^{t}$ est multiplié par $r$ à chaque unité de temps ($r<1$ : décroissance ; « perd 10 % par an » signifie $r=0{,}9$).</p>`,
  practice: [
  { q: `<p><b>1. (Choix multiple)</b> Les graphiques de $y=x^{2}-2x-3$ et de $y=x-3$ se coupent en quel point ?<br>A) $(1;-2)$ &nbsp; B) $(2;-1)$ &nbsp; C) (3 ; 0) &nbsp; D) (4 ; 1)</p>`,
    a: `$$\\begin{aligned}
x^{2}-2x-3=x-3 &\\Rightarrow x^{2}-3x=0 \\\\
&\\Rightarrow x=0
\\end{aligned}$$<p>ou 3. En $x=3$, $y=0$. <b>Réponse C.</b> (L’autre intersection est $(0;-3)$. Les autres options sont sur la droite mais pas sur la parabole : en $x=1$ la parabole donne $-4$.)</p>` },
  { q: `<p><b>2. (Réponse à produire)</b> Pour quelle valeur de $k$ la droite $y=2x+k$ coupe-t-elle la parabole $y=x^{2}$ en un seul point ?</p>`,
    a: `$$\\begin{aligned}
x^{2}=2x+k &\\Rightarrow x^{2}-2x-k=0
\\,.
\\end{aligned}$$<p>Une seule solution signifie $\\Delta=4+4k=0$, donc $k=\\boldsymbol{-1}$. Vérification : $x^{2}-2x+1=(x-1)^{2}$, racine double $x=1$.</p>` },
  { q: `<p><b>3. (Réponse à produire)</b> La hauteur d’une balle, en mètres, est $h(t)=-5t^{2}+20t+25$, où $t$ est en secondes après le lancer. Au bout de combien de secondes la balle touche-t-elle le sol $(h=0)$ ?</p>`,
    a: `$$\\begin{aligned}
-5(t^{2}-4t-5)=-5(t-5)(t+1)=0 \\\\
&\\Rightarrow t=5
\\end{aligned}$$<p>ou $t=-1$. Le temps ne peut pas être négatif : <b>5</b> secondes. (La hauteur maximale est atteinte en $t=2$ : $h=-20+40+25=45$ m.)</p>` },
  { q: `<p><b>4. (Choix multiple)</b> Combien de points d’intersection ont les graphiques de $y=-x^{2}+4x+1$ et de $y=2x+3$ ?<br>A) 0 &nbsp; B) 1 &nbsp; C) 2 &nbsp; D) Une infinité</p>`,
    a: `$$\\begin{aligned}
-x^{2}+4x+1=2x+3 &\\Rightarrow-x^{2}+2x-2=0
\\,.
\\end{aligned}$$$$\\begin{aligned}
\\Delta &=2^{2}-4(-1)(-2) \\\\
&=4-8 \\\\
&=-4 \\\\
&<0
\\end{aligned}$$<p>: aucune solution réelle. <b>Réponse A.</b> (Le maximum de la parabole est 5 en $x=2$, où la droite est à 7 : la droite reste au-dessus.)</p>` },
  { q: `<p><b>5. (Réponse à produire)</b> La valeur d’une machine, en dollars, est $V=20$ $000(0{,}9)^{t}$, où $t$ est le nombre d’années depuis l’achat. Quelle est sa valeur, en dollars, après 3 ans ?</p>`,
    a: `<p>$0{,}9^{3}=0{,}729$, donc $V=20$ $000\\times 0{,}729=$ <b>14 580</b> dollars (elle perd 10 % de sa valeur chaque année).</p>` }
  ]
} }
];
