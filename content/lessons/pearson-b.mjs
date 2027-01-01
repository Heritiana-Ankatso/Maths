/* Pearson Edexcel-style lessons, second set. Format: see content/AUTHORING.md */
export default [
{ id: 'pearson-indices-surds-logs', track: 'pearson', lab: 'prb-indices',
en: {
  title: 'Indices, surds and logarithms', level: 'International GCSE / A level · Number and algebra',
  observe: `<p>Choose a base <i>b</i> and move <i>u</i> and <i>v</i>. The line shows the exponents <i>u</i>, <i>v</i> and <i>u</i> + <i>v</i>; the readout gives <i>x</i> = <i>b</i><sup><i>u</i></sup>, <i>y</i> = <i>b</i><sup><i>v</i></sup>, their product and their logarithms. Then move <i>n</i> and watch √<i>n</i> being simplified (try 72, 50, 18, 97).</p>`,
  conjecture: `<ul><li>What happens to the exponent when you multiply <i>x</i> by <i>y</i>? When you divide?</li><li>How does log<sub><i>b</i></sub>(<i>xy</i>) compare with log<sub><i>b</i></sub><i>x</i> and log<sub><i>b</i></sub><i>y</i>?</li><li>For which values of <i>n</i> does √<i>n</i> simplify? What do they have in common?</li></ul>`,
  formalise: `<div class="thm"><p><b>Indices.</b> For <i>a</i> &gt; 0: <i>a</i><sup><i>m</i></sup><i>a</i><sup><i>n</i></sup> = <i>a</i><sup><i>m</i>+<i>n</i></sup>, <i>a</i><sup><i>m</i></sup> ÷ <i>a</i><sup><i>n</i></sup> = <i>a</i><sup><i>m</i>−<i>n</i></sup>, (<i>a</i><sup><i>m</i></sup>)<sup><i>n</i></sup> = <i>a</i><sup><i>mn</i></sup>, <i>a</i><sup>0</sup> = 1, <i>a</i><sup>−<i>n</i></sup> = 1/<i>a</i><sup><i>n</i></sup>, <i>a</i><sup>1/<i>n</i></sup> = <sup><i>n</i></sup>√<i>a</i>.</p><p><b>Surds.</b> √(<i>ab</i>) = √<i>a</i> √<i>b</i> and √(<i>a</i>/<i>b</i>) = √<i>a</i>/√<i>b</i> for <i>a</i>, <i>b</i> &gt; 0.</p><p><b>Logarithms.</b> log<sub><i>a</i></sub><i>x</i> = <i>y</i> means <i>a</i><sup><i>y</i></sup> = <i>x</i> (<i>a</i> &gt; 0, <i>a</i> ≠ 1, <i>x</i> &gt; 0). Then log<sub><i>a</i></sub>(<i>xy</i>) = log<sub><i>a</i></sub><i>x</i> + log<sub><i>a</i></sub><i>y</i>; log<sub><i>a</i></sub>(<i>x</i>/<i>y</i>) = log<sub><i>a</i></sub><i>x</i> − log<sub><i>a</i></sub><i>y</i>; log<sub><i>a</i></sub>(<i>x</i><sup><i>k</i></sup>) = <i>k</i> log<sub><i>a</i></sub><i>x</i>; log<sub><i>a</i></sub><i>x</i> = log<sub><i>c</i></sub><i>x</i> ÷ log<sub><i>c</i></sub><i>a</i>.</p></div>
<p><b>Proofs.</b> <i>a</i><sup><i>m</i></sup> × <i>a</i><sup>0</sup> must equal <i>a</i><sup><i>m</i>+0</sup> = <i>a</i><sup><i>m</i></sup>, so <i>a</i><sup>0</sup> = 1; likewise <i>a</i><sup><i>n</i></sup> × <i>a</i><sup>−<i>n</i></sup> = <i>a</i><sup>0</sup> = 1 gives <i>a</i><sup>−<i>n</i></sup> = 1/<i>a</i><sup><i>n</i></sup>. For surds, (√<i>a</i> √<i>b</i>)² = <i>ab</i> and √<i>a</i> √<i>b</i> &gt; 0, so √<i>a</i> √<i>b</i> is the positive square root of <i>ab</i>.</p>
<p>For logarithms write <i>x</i> = <i>a</i><sup><i>p</i></sup> and <i>y</i> = <i>a</i><sup><i>q</i></sup>, so log<sub><i>a</i></sub><i>x</i> = <i>p</i> and log<sub><i>a</i></sub><i>y</i> = <i>q</i>. Then <i>xy</i> = <i>a</i><sup><i>p</i>+<i>q</i></sup>, hence log<sub><i>a</i></sub>(<i>xy</i>) = <i>p</i> + <i>q</i>. Similarly <i>x</i>/<i>y</i> = <i>a</i><sup><i>p</i>−<i>q</i></sup> and <i>x</i><sup><i>k</i></sup> = <i>a</i><sup><i>kp</i></sup>. For change of base let <i>y</i> = log<sub><i>a</i></sub><i>x</i>, so <i>x</i> = <i>a</i><sup><i>y</i></sup>; take log<sub><i>c</i></sub> of both sides: log<sub><i>c</i></sub><i>x</i> = <i>y</i> log<sub><i>c</i></sub><i>a</i>. ∎</p>
<p><b>Rationalising.</b> (<i>p</i> + √<i>q</i>)(<i>p</i> − √<i>q</i>) = <i>p</i>² − <i>q</i>, which is rational. So 1/(<i>p</i> + √<i>q</i>) = (<i>p</i> − √<i>q</i>)/(<i>p</i>² − <i>q</i>). To simplify √<i>n</i>, pull out the largest square factor: √72 = √(36 × 2) = 6√2.</p>`,
  practice: [
  { q: `<p><b>1.</b> Write √72 − √18 + √50 in the form <i>k</i>√2.</p>`,
    a: `<p>√72 = 6√2, √18 = 3√2, √50 = 5√2. So 6√2 − 3√2 + 5√2 = <b>8√2</b>.</p>` },
  { q: `<p><b>2.</b> Rationalise the denominator of 6/(3 − √3), and expand and simplify (2 + √3)².</p>`,
    a: `<p>6/(3 − √3) = 6(3 + √3)/((3 − √3)(3 + √3)) = 6(3 + √3)/(9 − 3) = <b>3 + √3</b>. Also (2 + √3)² = 4 + 4√3 + 3 = <b>7 + 4√3</b>.</p>` },
  { q: `<p><b>3.</b> Solve 2<sup><i>x</i>+1</sup> = 8<sup><i>x</i>−2</sup>.</p>`,
    a: `<p>Write 8 = 2³, so 8<sup><i>x</i>−2</sup> = 2<sup>3(<i>x</i>−2)</sup>. Equal powers of 2: <i>x</i> + 1 = 3<i>x</i> − 6, so 2<i>x</i> = 7 and <i>x</i> = <b>3.5</b>. Check: 2<sup>4.5</sup> and 8<sup>1.5</sup> = 2<sup>4.5</sup> ✓.</p>` },
  { q: `<p><b>4.</b> Given log<sub><i>a</i></sub>2 = <i>p</i> and log<sub><i>a</i></sub>3 = <i>q</i>, express (a) log<sub><i>a</i></sub>24, (b) log<sub><i>a</i></sub>√12 in terms of <i>p</i> and <i>q</i>.</p>`,
    a: `<p>(a) 24 = 2³ × 3, so log<sub><i>a</i></sub>24 = 3<i>p</i> + <i>q</i>. (b) √12 = (2² × 3)<sup>1/2</sup>, so log<sub><i>a</i></sub>√12 = ½(2<i>p</i> + <i>q</i>) = <b><i>p</i> + ½<i>q</i></b>.</p>` },
  { q: `<p><b>5.</b> (a) Solve log<sub>2</sub>(<i>x</i> + 3) + log<sub>2</sub>(<i>x</i> − 3) = 4. (b) Solve 3<sup><i>x</i></sup> = 20, giving <i>x</i> to 3 significant figures.</p>`,
    a: `<p>(a) Combine: log<sub>2</sub>((<i>x</i> + 3)(<i>x</i> − 3)) = 4, so <i>x</i>² − 9 = 2⁴ = 16, <i>x</i>² = 25. Both logarithms need a positive argument, so <i>x</i> &gt; 3; reject <i>x</i> = −5. <b><i>x</i> = 5</b>. Check: log<sub>2</sub>8 + log<sub>2</sub>2 = 3 + 1 = 4 ✓. (b) <i>x</i> = log 20 ÷ log 3 = 2.9957 ÷ 1.0986 (natural logs) = <b>2.73</b>. Check: 3<sup>2.73</sup> ≈ 20.0 ✓.</p>` }
  ]
},
fr: {
  title: 'Puissances, radicaux et logarithmes', level: 'International GCSE / A level · Nombres et algèbre',
  observe: `<p>Choisissez une base <i>b</i> et déplacez <i>u</i> et <i>v</i>. La droite montre les exposants <i>u</i>, <i>v</i> et <i>u</i> + <i>v</i> ; le bandeau donne <i>x</i> = <i>b</i><sup><i>u</i></sup>, <i>y</i> = <i>b</i><sup><i>v</i></sup>, leur produit et leurs logarithmes. Déplacez ensuite <i>n</i> et observez la simplification de √<i>n</i> (essayez 72, 50, 18, 97).</p>`,
  conjecture: `<ul><li>Que devient l’exposant quand on multiplie <i>x</i> par <i>y</i> ? Quand on divise ?</li><li>Comment log<sub><i>b</i></sub>(<i>xy</i>) se compare-t-il à log<sub><i>b</i></sub><i>x</i> et log<sub><i>b</i></sub><i>y</i> ?</li><li>Pour quelles valeurs de <i>n</i> le radical √<i>n</i> se simplifie-t-il ? Qu’ont-elles en commun ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Puissances.</b> Pour <i>a</i> &gt; 0 : <i>a</i><sup><i>m</i></sup><i>a</i><sup><i>n</i></sup> = <i>a</i><sup><i>m</i>+<i>n</i></sup>, <i>a</i><sup><i>m</i></sup> ÷ <i>a</i><sup><i>n</i></sup> = <i>a</i><sup><i>m</i>−<i>n</i></sup>, (<i>a</i><sup><i>m</i></sup>)<sup><i>n</i></sup> = <i>a</i><sup><i>mn</i></sup>, <i>a</i><sup>0</sup> = 1, <i>a</i><sup>−<i>n</i></sup> = 1/<i>a</i><sup><i>n</i></sup>, <i>a</i><sup>1/<i>n</i></sup> = <sup><i>n</i></sup>√<i>a</i>.</p><p><b>Radicaux.</b> √(<i>ab</i>) = √<i>a</i> √<i>b</i> et √(<i>a</i>/<i>b</i>) = √<i>a</i>/√<i>b</i> pour <i>a</i>, <i>b</i> &gt; 0.</p><p><b>Logarithmes.</b> log<sub><i>a</i></sub><i>x</i> = <i>y</i> signifie <i>a</i><sup><i>y</i></sup> = <i>x</i> (<i>a</i> &gt; 0, <i>a</i> ≠ 1, <i>x</i> &gt; 0). Alors log<sub><i>a</i></sub>(<i>xy</i>) = log<sub><i>a</i></sub><i>x</i> + log<sub><i>a</i></sub><i>y</i> ; log<sub><i>a</i></sub>(<i>x</i>/<i>y</i>) = log<sub><i>a</i></sub><i>x</i> − log<sub><i>a</i></sub><i>y</i> ; log<sub><i>a</i></sub>(<i>x</i><sup><i>k</i></sup>) = <i>k</i> log<sub><i>a</i></sub><i>x</i> ; log<sub><i>a</i></sub><i>x</i> = log<sub><i>c</i></sub><i>x</i> ÷ log<sub><i>c</i></sub><i>a</i>.</p></div>
<p><b>Preuves.</b> <i>a</i><sup><i>m</i></sup> × <i>a</i><sup>0</sup> doit valoir <i>a</i><sup><i>m</i>+0</sup> = <i>a</i><sup><i>m</i></sup>, donc <i>a</i><sup>0</sup> = 1 ; de même <i>a</i><sup><i>n</i></sup> × <i>a</i><sup>−<i>n</i></sup> = <i>a</i><sup>0</sup> = 1 donne <i>a</i><sup>−<i>n</i></sup> = 1/<i>a</i><sup><i>n</i></sup>. Pour les radicaux, (√<i>a</i> √<i>b</i>)² = <i>ab</i> et √<i>a</i> √<i>b</i> &gt; 0, donc √<i>a</i> √<i>b</i> est la racine carrée positive de <i>ab</i>.</p>
<p>Pour les logarithmes, écrivons <i>x</i> = <i>a</i><sup><i>p</i></sup> et <i>y</i> = <i>a</i><sup><i>q</i></sup>, donc log<sub><i>a</i></sub><i>x</i> = <i>p</i> et log<sub><i>a</i></sub><i>y</i> = <i>q</i>. Alors <i>xy</i> = <i>a</i><sup><i>p</i>+<i>q</i></sup>, d’où log<sub><i>a</i></sub>(<i>xy</i>) = <i>p</i> + <i>q</i>. De même <i>x</i>/<i>y</i> = <i>a</i><sup><i>p</i>−<i>q</i></sup> et <i>x</i><sup><i>k</i></sup> = <i>a</i><sup><i>kp</i></sup>. Pour le changement de base, posons <i>y</i> = log<sub><i>a</i></sub><i>x</i>, donc <i>x</i> = <i>a</i><sup><i>y</i></sup> ; en prenant log<sub><i>c</i></sub> des deux côtés : log<sub><i>c</i></sub><i>x</i> = <i>y</i> log<sub><i>c</i></sub><i>a</i>. ∎</p>
<p><b>Rationaliser.</b> (<i>p</i> + √<i>q</i>)(<i>p</i> − √<i>q</i>) = <i>p</i>² − <i>q</i>, qui est rationnel. Donc 1/(<i>p</i> + √<i>q</i>) = (<i>p</i> − √<i>q</i>)/(<i>p</i>² − <i>q</i>). Pour simplifier √<i>n</i>, on extrait le plus grand carré qui divise <i>n</i> : √72 = √(36 × 2) = 6√2.</p>`,
  practice: [
  { q: `<p><b>1.</b> Écrire √72 − √18 + √50 sous la forme <i>k</i>√2.</p>`,
    a: `<p>√72 = 6√2, √18 = 3√2, √50 = 5√2. Donc 6√2 − 3√2 + 5√2 = <b>8√2</b>.</p>` },
  { q: `<p><b>2.</b> Rendre rationnel le dénominateur de 6/(3 − √3), puis développer et simplifier (2 + √3)².</p>`,
    a: `<p>6/(3 − √3) = 6(3 + √3)/((3 − √3)(3 + √3)) = 6(3 + √3)/(9 − 3) = <b>3 + √3</b>. Et (2 + √3)² = 4 + 4√3 + 3 = <b>7 + 4√3</b>.</p>` },
  { q: `<p><b>3.</b> Résoudre 2<sup><i>x</i>+1</sup> = 8<sup><i>x</i>−2</sup>.</p>`,
    a: `<p>On écrit 8 = 2³, donc 8<sup><i>x</i>−2</sup> = 2<sup>3(<i>x</i>−2)</sup>. Les puissances de 2 étant égales : <i>x</i> + 1 = 3<i>x</i> − 6, donc 2<i>x</i> = 7 et <i>x</i> = <b>3,5</b>. Vérification : 2<sup>4,5</sup> et 8<sup>1,5</sup> = 2<sup>4,5</sup> ✓.</p>` },
  { q: `<p><b>4.</b> Sachant que log<sub><i>a</i></sub>2 = <i>p</i> et log<sub><i>a</i></sub>3 = <i>q</i>, exprimer (a) log<sub><i>a</i></sub>24, (b) log<sub><i>a</i></sub>√12 en fonction de <i>p</i> et <i>q</i>.</p>`,
    a: `<p>(a) 24 = 2³ × 3, donc log<sub><i>a</i></sub>24 = 3<i>p</i> + <i>q</i>. (b) √12 = (2² × 3)<sup>1/2</sup>, donc log<sub><i>a</i></sub>√12 = ½(2<i>p</i> + <i>q</i>) = <b><i>p</i> + ½<i>q</i></b>.</p>` },
  { q: `<p><b>5.</b> (a) Résoudre log<sub>2</sub>(<i>x</i> + 3) + log<sub>2</sub>(<i>x</i> − 3) = 4. (b) Résoudre 3<sup><i>x</i></sup> = 20 ; donner <i>x</i> avec 3 chiffres significatifs.</p>`,
    a: `<p>(a) On regroupe : log<sub>2</sub>((<i>x</i> + 3)(<i>x</i> − 3)) = 4, donc <i>x</i>² − 9 = 2⁴ = 16, <i>x</i>² = 25. Les deux arguments doivent être positifs, donc <i>x</i> &gt; 3 ; on rejette <i>x</i> = −5. <b><i>x</i> = 5</b>. Vérification : log<sub>2</sub>8 + log<sub>2</sub>2 = 3 + 1 = 4 ✓. (b) <i>x</i> = log 20 ÷ log 3 = 2,9957 ÷ 1,0986 (logarithmes népériens) = <b>2,73</b>. Vérification : 3<sup>2,73</sup> ≈ 20,0 ✓.</p>` }
  ]
} },
{ id: 'pearson-standard-ratio', track: 'pearson', lab: 'prb-proportion',
en: {
  title: 'Standard form, ratio and proportion', level: 'International GCSE · Number',
  observe: `<p>Switch between direct and inverse proportion. Move <i>k</i> and <i>x</i>. The green ring marks 2<i>x</i>. Compare <i>y</i> at <i>x</i> and at 2<i>x</i>, and read the constant product or quotient in the readout. The “power of ten” slider shows <i>y</i> × 10<sup><i>e</i></sup> in standard form.</p>`,
  conjecture: `<ul><li>In direct proportion, what happens to <i>y</i> when <i>x</i> is doubled? What stays constant?</li><li>In inverse proportion, what happens to <i>y</i>? What stays constant?</li><li>How can you decide whether a number is in standard form <i>a</i> × 10<sup><i>n</i></sup>?</li></ul>`,
  formalise: `<div class="thm"><p><b>Standard form.</b> A number is in standard form if it is written <i>a</i> × 10<sup><i>n</i></sup> with 1 ≤ <i>a</i> &lt; 10 and <i>n</i> an integer. <b>Ratio.</b> To share a quantity <i>Q</i> in the ratio <i>a</i> : <i>b</i> : <i>c</i>, one part is <i>Q</i>/(<i>a</i> + <i>b</i> + <i>c</i>). <b>Proportion.</b> <i>y</i> ∝ <i>f</i>(<i>x</i>) means <i>y</i> = <i>k f</i>(<i>x</i>) for a constant <i>k</i>. Direct: <i>y</i> = <i>kx</i>; inverse: <i>y</i> = <i>k</i>/<i>x</i>.</p></div>
<p><b>Why it works.</b> If <i>y</i> = <i>kx</i> then <i>y</i>/<i>x</i> = <i>k</i> is constant, and replacing <i>x</i> by 2<i>x</i> gives <i>k</i>(2<i>x</i>) = 2<i>y</i>. If <i>y</i> = <i>k</i>/<i>x</i> then <i>xy</i> = <i>k</i> is constant, and <i>k</i>/(2<i>x</i>) = <i>y</i>/2. For standard form multiply the mantissas and add the exponents: (<i>a</i> × 10<sup><i>m</i></sup>)(<i>b</i> × 10<sup><i>n</i></sup>) = <i>ab</i> × 10<sup><i>m</i>+<i>n</i></sup>, then adjust if <i>ab</i> ≥ 10.</p>
<p><b>Method.</b> (1) Use the given pair of values to find <i>k</i>. (2) Write the equation with <i>k</i> in it. (3) Substitute the new value. For ratio problems that change, call the parts <i>a</i>k, <i>b</i>k and write an equation.</p>`,
  practice: [
  { q: `<p><b>1.</b> Calculate (3.2 × 10<sup>5</sup>) × (4 × 10<sup>−8</sup>), giving the answer in standard form.</p>`,
    a: `<p>3.2 × 4 = 12.8 and 10<sup>5</sup> × 10<sup>−8</sup> = 10<sup>−3</sup>, so the product is 12.8 × 10<sup>−3</sup>. Since 12.8 ≥ 10, rewrite: <b>1.28 × 10<sup>−2</sup></b>.</p>` },
  { q: `<p><b>2.</b> The ratio of boys to girls in a club is 3 : 5. After 12 girls leave, the ratio is 3 : 2. How many boys and girls were there at first?</p>`,
    a: `<p>Boys 3<i>k</i>, girls 5<i>k</i>. After 12 girls leave: 3<i>k</i> / (5<i>k</i> − 12) = 3/2, so 6<i>k</i> = 15<i>k</i> − 36 and <i>k</i> = 4. There were <b>12 boys and 20 girls</b>. Check: 12 : 8 = 3 : 2 ✓.</p>` },
  { q: `<p><b>3.</b> <i>y</i> is directly proportional to <i>x</i>². When <i>x</i> = 5, <i>y</i> = 50. Find <i>y</i> when <i>x</i> = 8.</p>`,
    a: `<p><i>y</i> = <i>kx</i>²; 50 = <i>k</i> × 25, so <i>k</i> = 2. Then <i>y</i> = 2 × 64 = <b>128</b>.</p>` },
  { q: `<p><b>4.</b> <i>y</i> is inversely proportional to <i>x</i>². When <i>x</i> = 3, <i>y</i> = 4. Find the positive value of <i>x</i> for which <i>y</i> = 9.</p>`,
    a: `<p><i>y</i> = <i>k</i>/<i>x</i>²; 4 = <i>k</i>/9, so <i>k</i> = 36. Then 9 = 36/<i>x</i>², <i>x</i>² = 4 and <i>x</i> = <b>2</b>.</p>` },
  { q: `<p><b>5.</b> A car drives 150 km at 60 km/h and a further 150 km at 100 km/h. Find the average speed for the whole journey. Then a block of density 7.8 × 10<sup>3</sup> kg/m³ has volume 1.2 × 10<sup>−4</sup> m³: find its mass in standard form.</p>`,
    a: `<p>Times: 150/60 = 2.5 h and 150/100 = 1.5 h. Average speed = total distance ÷ total time = 300/4 = <b>75 km/h</b> (not the mean of 60 and 100). Mass = density × volume = 7.8 × 1.2 × 10<sup>3−4</sup> = 9.36 × 10<sup>−1</sup> kg = <b>9.36 × 10<sup>−1</sup> kg</b>.</p>` }
  ]
},
fr: {
  title: 'Écriture scientifique, rapports et proportionnalité', level: 'International GCSE · Nombres',
  observe: `<p>Passez de la proportionnalité directe à la proportionnalité inverse. Déplacez <i>k</i> et <i>x</i>. L’anneau vert marque 2<i>x</i>. Comparez <i>y</i> en <i>x</i> et en 2<i>x</i>, et lisez le produit ou le quotient constant dans le bandeau. Le curseur « puissance de dix » affiche <i>y</i> × 10<sup><i>e</i></sup> en écriture scientifique.</p>`,
  conjecture: `<ul><li>En proportionnalité directe, que devient <i>y</i> quand on double <i>x</i> ? Qu’est-ce qui reste constant ?</li><li>En proportionnalité inverse, que devient <i>y</i> ? Qu’est-ce qui reste constant ?</li><li>Comment savoir si un nombre est en écriture scientifique <i>a</i> × 10<sup><i>n</i></sup> ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Écriture scientifique.</b> Un nombre est en écriture scientifique s’il s’écrit <i>a</i> × 10<sup><i>n</i></sup> avec 1 ≤ <i>a</i> &lt; 10 et <i>n</i> entier. <b>Rapport.</b> Pour partager une quantité <i>Q</i> dans le rapport <i>a</i> : <i>b</i> : <i>c</i>, une part vaut <i>Q</i>/(<i>a</i> + <i>b</i> + <i>c</i>). <b>Proportionnalité.</b> <i>y</i> ∝ <i>f</i>(<i>x</i>) signifie <i>y</i> = <i>k f</i>(<i>x</i>) avec <i>k</i> constant. Directe : <i>y</i> = <i>kx</i> ; inverse : <i>y</i> = <i>k</i>/<i>x</i>.</p></div>
<p><b>Pourquoi ça marche.</b> Si <i>y</i> = <i>kx</i>, alors <i>y</i>/<i>x</i> = <i>k</i> est constant, et en remplaçant <i>x</i> par 2<i>x</i> on obtient <i>k</i>(2<i>x</i>) = 2<i>y</i>. Si <i>y</i> = <i>k</i>/<i>x</i>, alors <i>xy</i> = <i>k</i> est constant, et <i>k</i>/(2<i>x</i>) = <i>y</i>/2. En écriture scientifique, on multiplie les mantisses et on additionne les exposants : (<i>a</i> × 10<sup><i>m</i></sup>)(<i>b</i> × 10<sup><i>n</i></sup>) = <i>ab</i> × 10<sup><i>m</i>+<i>n</i></sup>, puis on corrige si <i>ab</i> ≥ 10.</p>
<p><b>Méthode.</b> (1) Utiliser le couple de valeurs donné pour trouver <i>k</i>. (2) Écrire l’équation avec <i>k</i>. (3) Remplacer par la nouvelle valeur. Pour les problèmes de rapports qui changent, on note les parts <i>a</i>k, <i>b</i>k et on écrit une équation.</p>`,
  practice: [
  { q: `<p><b>1.</b> Calculer (3,2 × 10<sup>5</sup>) × (4 × 10<sup>−8</sup>) ; donner le résultat en écriture scientifique.</p>`,
    a: `<p>3,2 × 4 = 12,8 et 10<sup>5</sup> × 10<sup>−8</sup> = 10<sup>−3</sup>, donc le produit est 12,8 × 10<sup>−3</sup>. Comme 12,8 ≥ 10, on réécrit : <b>1,28 × 10<sup>−2</sup></b>.</p>` },
  { q: `<p><b>2.</b> Dans un club, le rapport garçons : filles est 3 : 5. Après le départ de 12 filles, le rapport est 3 : 2. Combien y avait-il de garçons et de filles au départ ?</p>`,
    a: `<p>Garçons 3<i>k</i>, filles 5<i>k</i>. Après le départ de 12 filles : 3<i>k</i> / (5<i>k</i> − 12) = 3/2, donc 6<i>k</i> = 15<i>k</i> − 36 et <i>k</i> = 4. Il y avait <b>12 garçons et 20 filles</b>. Vérification : 12 : 8 = 3 : 2 ✓.</p>` },
  { q: `<p><b>3.</b> <i>y</i> est directement proportionnel à <i>x</i>². Pour <i>x</i> = 5, <i>y</i> = 50. Trouver <i>y</i> pour <i>x</i> = 8.</p>`,
    a: `<p><i>y</i> = <i>kx</i>² ; 50 = <i>k</i> × 25, donc <i>k</i> = 2. Alors <i>y</i> = 2 × 64 = <b>128</b>.</p>` },
  { q: `<p><b>4.</b> <i>y</i> est inversement proportionnel à <i>x</i>². Pour <i>x</i> = 3, <i>y</i> = 4. Trouver la valeur positive de <i>x</i> pour laquelle <i>y</i> = 9.</p>`,
    a: `<p><i>y</i> = <i>k</i>/<i>x</i>² ; 4 = <i>k</i>/9, donc <i>k</i> = 36. Alors 9 = 36/<i>x</i>², <i>x</i>² = 4 et <i>x</i> = <b>2</b>.</p>` },
  { q: `<p><b>5.</b> Une voiture roule 150 km à 60 km/h puis 150 km à 100 km/h. Trouver la vitesse moyenne sur tout le trajet. Ensuite, un bloc de masse volumique 7,8 × 10<sup>3</sup> kg/m³ a un volume de 1,2 × 10<sup>−4</sup> m³ : trouver sa masse en écriture scientifique.</p>`,
    a: `<p>Durées : 150/60 = 2,5 h et 150/100 = 1,5 h. Vitesse moyenne = distance totale ÷ durée totale = 300/4 = <b>75 km/h</b> (et non la moyenne de 60 et 100). Masse = masse volumique × volume = 7,8 × 1,2 × 10<sup>3−4</sup> = 9,36 × 10<sup>−1</sup> kg = <b>9,36 × 10<sup>−1</sup> kg</b>.</p>` }
  ]
} },
{ id: 'pearson-sets-venn', track: 'pearson', lab: 'prb-venn',
en: {
  title: 'Sets and Venn diagrams', level: 'International GCSE · Number and probability',
  observe: `<p>Move <i>n</i>(ξ), <i>n</i>(A), <i>n</i>(B) and <i>n</i>(A ∩ B). The diagram shows how many elements are in each region. Try to make the overlap as large as possible, then 0. Note what happens to the number outside both circles.</p>`,
  conjecture: `<ul><li>How do you find the number in A ∪ B from <i>n</i>(A), <i>n</i>(B) and <i>n</i>(A ∩ B)? Why is subtracting needed?</li><li>How do you find the number of elements in neither set?</li><li>What is the relation between (A ∪ B)′ and A′ ∩ B′?</li></ul>`,
  formalise: `<div class="thm"><p><b>Notation.</b> ξ universal set; A ∪ B (union: in A or B or both); A ∩ B (intersection: in both); A′ (complement: in ξ but not in A); ∅ empty set; <i>x</i> ∈ A; A ⊂ B (subset). <b>Counting.</b> <i>n</i>(A ∪ B) = <i>n</i>(A) + <i>n</i>(B) − <i>n</i>(A ∩ B). <b>De Morgan.</b> (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.</p></div>
<p><b>Proof of the counting formula.</b> Counting <i>n</i>(A) + <i>n</i>(B) counts every element of A ∩ B twice and every other element of A ∪ B once. Subtracting <i>n</i>(A ∩ B) once leaves each element counted exactly once.</p>
<p><b>Proof of (A ∪ B)′ = A′ ∩ B′.</b> An element is in (A ∪ B)′ ⟺ it is not in A ∪ B ⟺ it is not in A <em>and</em> not in B ⟺ it is in A′ ∩ B′. ∎ The second law is proved the same way with “or” and “and” swapped.</p>
<p><b>Method.</b> Fill in the intersection first, then the “only” regions by subtraction, then the outside from the total.</p>`,
  practice: [
  { q: `<p><b>1.</b> ξ = {1, 2, …, 12}, A = {even numbers}, B = {multiples of 3}. List A ∩ B, A ∪ B and (A ∪ B)′.</p>`,
    a: `<p>A = {2, 4, 6, 8, 10, 12}, B = {3, 6, 9, 12}. A ∩ B = <b>{6, 12}</b>. A ∪ B = <b>{2, 3, 4, 6, 8, 9, 10, 12}</b> (8 elements = 6 + 4 − 2). (A ∪ B)′ = <b>{1, 5, 7, 11}</b>.</p>` },
  { q: `<p><b>2.</b> In a class of 40 students, 25 study French, 18 study Spanish and 6 study neither. How many study both? A student is chosen at random: find the probability that they study French but not Spanish.</p>`,
    a: `<p>34 students study at least one language: 34 = 25 + 18 − <i>x</i>, so <i>x</i> = <b>9</b>. Only French: 25 − 9 = 16. Probability = 16/40 = <b>2/5</b>.</p>` },
  { q: `<p><b>3.</b> In a Venn diagram with ξ = 57 people, 2<i>x</i> are in A only, <i>x</i> in both, <i>x</i> + 6 in B only and 2<i>x</i> − 3 in neither. Find <i>x</i> and the probability that a person is in exactly one set.</p>`,
    a: `<p>Total: 2<i>x</i> + <i>x</i> + (<i>x</i> + 6) + (2<i>x</i> − 3) = 6<i>x</i> + 3 = 57, so <i>x</i> = <b>9</b>. Regions: A only 18, both 9, B only 15, neither 15 (18 + 9 + 15 + 15 = 57 ✓). Exactly one set: 18 + 15 = 33, so probability = 33/57 = <b>11/19</b>.</p>` },
  { q: `<p><b>4.</b> <i>n</i>(A) = 20, <i>n</i>(B) = 15 and <i>n</i>(A ∪ B) = 27. Find <i>n</i>(A ∩ B), <i>n</i>(A′ ∩ B) and the proportion of A that is also in B.</p>`,
    a: `<p>27 = 20 + 15 − <i>n</i>(A ∩ B), so <i>n</i>(A ∩ B) = <b>8</b>. B only: 15 − 8 = <b>7</b> = <i>n</i>(A′ ∩ B). Proportion: 8/20 = <b>2/5</b>.</p>` },
  { q: `<p><b>5.</b> Use a Venn diagram or a proof to show that (A ∩ B)′ = A′ ∪ B′.</p>`,
    a: `<p>An element is in (A ∩ B)′ ⟺ it is not in both A and B ⟺ it is not in A <em>or</em> it is not in B ⟺ it is in A′ ∪ B′. ∎ On a diagram, the shaded region outside the overlap is the union of “outside A” and “outside B”.</p>` }
  ]
},
fr: {
  title: 'Ensembles et diagrammes de Venn', level: 'International GCSE · Nombres et probabilités',
  observe: `<p>Déplacez <i>n</i>(ξ), <i>n</i>(A), <i>n</i>(B) et <i>n</i>(A ∩ B). Le diagramme indique le nombre d’éléments de chaque région. Essayez de rendre l’intersection la plus grande possible, puis nulle. Notez ce que devient le nombre d’éléments hors des deux cercles.</p>`,
  conjecture: `<ul><li>Comment trouver le nombre d’éléments de A ∪ B à partir de <i>n</i>(A), <i>n</i>(B) et <i>n</i>(A ∩ B) ? Pourquoi faut-il soustraire ?</li><li>Comment trouver le nombre d’éléments dans aucun des deux ensembles ?</li><li>Quel lien y a-t-il entre (A ∪ B)′ et A′ ∩ B′ ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Notation.</b> ξ ensemble de référence ; A ∪ B (réunion : dans A ou B ou les deux) ; A ∩ B (intersection : dans les deux) ; A′ (complémentaire : dans ξ mais pas dans A) ; ∅ ensemble vide ; <i>x</i> ∈ A ; A ⊂ B (inclusion). <b>Dénombrement.</b> <i>n</i>(A ∪ B) = <i>n</i>(A) + <i>n</i>(B) − <i>n</i>(A ∩ B). <b>Lois de De Morgan.</b> (A ∪ B)′ = A′ ∩ B′ et (A ∩ B)′ = A′ ∪ B′.</p></div>
<p><b>Preuve de la formule de dénombrement.</b> En comptant <i>n</i>(A) + <i>n</i>(B), on compte deux fois chaque élément de A ∩ B et une fois chaque autre élément de A ∪ B. En retirant une fois <i>n</i>(A ∩ B), chaque élément est compté exactement une fois.</p>
<p><b>Preuve de (A ∪ B)′ = A′ ∩ B′.</b> Un élément est dans (A ∪ B)′ ⟺ il n’est pas dans A ∪ B ⟺ il n’est ni dans A <em>ni</em> dans B ⟺ il est dans A′ ∩ B′. ∎ La seconde loi se prouve de même en échangeant « ou » et « et ».</p>
<p><b>Méthode.</b> On remplit d’abord l’intersection, puis les régions « seulement » par soustraction, puis l’extérieur à partir du total.</p>`,
  practice: [
  { q: `<p><b>1.</b> ξ = {1, 2, …, 12}, A = {nombres pairs}, B = {multiples de 3}. Lister A ∩ B, A ∪ B et (A ∪ B)′.</p>`,
    a: `<p>A = {2, 4, 6, 8, 10, 12}, B = {3, 6, 9, 12}. A ∩ B = <b>{6, 12}</b>. A ∪ B = <b>{2, 3, 4, 6, 8, 9, 10, 12}</b> (8 éléments = 6 + 4 − 2). (A ∪ B)′ = <b>{1, 5, 7, 11}</b>.</p>` },
  { q: `<p><b>2.</b> Dans une classe de 40 élèves, 25 étudient le français, 18 l’espagnol et 6 aucune des deux langues. Combien étudient les deux ? On choisit un élève au hasard : trouver la probabilité qu’il étudie le français mais pas l’espagnol.</p>`,
    a: `<p>34 élèves étudient au moins une langue : 34 = 25 + 18 − <i>x</i>, donc <i>x</i> = <b>9</b>. Français seulement : 25 − 9 = 16. Probabilité = 16/40 = <b>2/5</b>.</p>` },
  { q: `<p><b>3.</b> Dans un diagramme de Venn avec ξ = 57 personnes, 2<i>x</i> sont dans A seulement, <i>x</i> dans les deux, <i>x</i> + 6 dans B seulement et 2<i>x</i> − 3 dans aucun. Trouver <i>x</i> et la probabilité qu’une personne soit dans exactement un ensemble.</p>`,
    a: `<p>Total : 2<i>x</i> + <i>x</i> + (<i>x</i> + 6) + (2<i>x</i> − 3) = 6<i>x</i> + 3 = 57, donc <i>x</i> = <b>9</b>. Régions : A seulement 18, les deux 9, B seulement 15, aucun 15 (18 + 9 + 15 + 15 = 57 ✓). Exactement un ensemble : 18 + 15 = 33, donc probabilité = 33/57 = <b>11/19</b>.</p>` },
  { q: `<p><b>4.</b> <i>n</i>(A) = 20, <i>n</i>(B) = 15 et <i>n</i>(A ∪ B) = 27. Trouver <i>n</i>(A ∩ B), <i>n</i>(A′ ∩ B) et la proportion de A qui est aussi dans B.</p>`,
    a: `<p>27 = 20 + 15 − <i>n</i>(A ∩ B), donc <i>n</i>(A ∩ B) = <b>8</b>. B seulement : 15 − 8 = <b>7</b> = <i>n</i>(A′ ∩ B). Proportion : 8/20 = <b>2/5</b>.</p>` },
  { q: `<p><b>5.</b> Montrer, avec un diagramme de Venn ou une preuve, que (A ∩ B)′ = A′ ∪ B′.</p>`,
    a: `<p>Un élément est dans (A ∩ B)′ ⟺ il n’est pas dans A et B à la fois ⟺ il n’est pas dans A <em>ou</em> il n’est pas dans B ⟺ il est dans A′ ∪ B′. ∎ Sur un diagramme, la région grisée hors de l’intersection est la réunion de « hors de A » et « hors de B ».</p>` }
  ]
} },
{ id: 'pearson-tree-probability', track: 'pearson', lab: 'prb-tree',
en: {
  title: 'Probability with tree diagrams', level: 'International GCSE · Probability',
  observe: `<p>The bag holds red and blue counters and two are drawn. Change the numbers and switch between “with replacement” and “without replacement”. Read the probability on each branch and the product at the end of each path. Watch how the second-stage fractions change when the first counter is not put back.</p>`,
  conjecture: `<ul><li>Why do the four end-probabilities always add up to 1?</li><li>With replacement, why are the second-stage branches the same whatever the first draw? Why not without replacement?</li><li>How do you get P(same colour) and P(different colours) from the tree?</li></ul>`,
  formalise: `<div class="thm"><p><b>Rules.</b> (1) The probabilities on the branches leaving any point add to 1. (2) Multiply along a path to get the probability of that outcome: P(A then B) = P(A) × P(B | A). (3) Add the probabilities of all paths that give the event. For independent events P(A ∩ B) = P(A) × P(B). <b>Conditional probability.</b> P(B | A) = P(A ∩ B) / P(A).</p></div>
<p><b>Why multiplying works.</b> Out of <i>N</i> equally likely repetitions, about <i>N</i> P(A) give A first; among those, a fraction P(B | A) also give B. So the fraction of all repetitions giving “A then B” is P(A) P(B | A). Adding is allowed because different paths are mutually exclusive. For the bag with <i>r</i> red and <i>b</i> blue counters (<i>T</i> = <i>r</i> + <i>b</i>), without replacement: P(RR) = <i>r</i>(<i>r</i> − 1)/(<i>T</i>(<i>T</i> − 1)); with replacement: P(RR) = <i>r</i>²/<i>T</i>².</p>
<p><b>Complement shortcut.</b> “At least one” = 1 − P(none). It is usually much faster than adding every path.</p>`,
  practice: [
  { q: `<p><b>1.</b> A bag has 4 red and 6 blue counters. Two are drawn <em>with</em> replacement. Find P(both red) and P(the same colour).</p>`,
    a: `<p>P(R) = 4/10, P(B) = 6/10. P(RR) = 16/100 = <b>4/25</b>. P(BB) = 36/100. P(same) = 16/100 + 36/100 = 52/100 = <b>13/25</b>.</p>` },
  { q: `<p><b>2.</b> The same bag, but the two counters are drawn <em>without</em> replacement. Find P(different colours).</p>`,
    a: `<p>P(RB) = 4/10 × 6/9 = 24/90, P(BR) = 6/10 × 4/9 = 24/90. P(different) = 48/90 = <b>8/15</b>.</p>` },
  { q: `<p><b>3.</b> A bag contains 5 red, 3 green and 2 yellow counters. Two are taken without replacement. Find P(at least one red).</p>`,
    a: `<p>Not red: 5 counters of 10. P(no red) = 5/10 × 4/9 = 20/90 = 2/9. So P(at least one red) = 1 − 2/9 = <b>7/9</b>.</p>` },
  { q: `<p><b>4.</b> For the bag of question 1 drawn without replacement, find P(both red | the two counters have the same colour).</p>`,
    a: `<p>P(RR) = 4/10 × 3/9 = 12/90 = 2/15. P(BB) = 6/10 × 5/9 = 30/90 = 1/3. P(same) = 2/15 + 5/15 = 7/15. P(RR | same) = (2/15)/(7/15) = <b>2/7</b>.</p>` },
  { q: `<p><b>5.</b> A biased coin lands heads with probability 0.6. It is tossed three times. Find the probability of exactly two heads.</p>`,
    a: `<p>There are 3 orders (HHT, HTH, THH), each with probability 0.6 × 0.6 × 0.4 = 0.144. Total = 3 × 0.144 = <b>0.432</b>.</p>` }
  ]
},
fr: {
  title: 'Probabilités et arbres', level: 'International GCSE · Probabilités',
  observe: `<p>Le sac contient des jetons rouges et bleus et on en tire deux. Changez les nombres et alternez entre « avec remise » et « sans remise ». Lisez la probabilité de chaque branche et le produit au bout de chaque chemin. Observez comment les fractions du second tirage changent quand le premier jeton n’est pas remis.</p>`,
  conjecture: `<ul><li>Pourquoi les quatre probabilités finales ont-elles toujours pour somme 1 ?</li><li>Avec remise, pourquoi les branches du second tirage sont-elles les mêmes quel que soit le premier tirage ? Et pourquoi pas sans remise ?</li><li>Comment obtenir P(même couleur) et P(couleurs différentes) à partir de l’arbre ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Règles.</b> (1) Les probabilités des branches qui partent d’un même point ont pour somme 1. (2) On multiplie le long d’un chemin pour obtenir la probabilité de l’issue : P(A puis B) = P(A) × P(B | A). (3) On additionne les probabilités de tous les chemins qui réalisent l’événement. Pour des événements indépendants, P(A ∩ B) = P(A) × P(B). <b>Probabilité conditionnelle.</b> P(B | A) = P(A ∩ B) / P(A).</p></div>
<p><b>Pourquoi on multiplie.</b> Sur <i>N</i> répétitions équiprobables, environ <i>N</i> P(A) donnent A au premier tirage ; parmi elles, une proportion P(B | A) donne aussi B. La proportion de toutes les répétitions donnant « A puis B » est donc P(A) P(B | A). On peut additionner car les chemins différents sont incompatibles. Pour un sac de <i>r</i> jetons rouges et <i>b</i> bleus (<i>T</i> = <i>r</i> + <i>b</i>), sans remise : P(RR) = <i>r</i>(<i>r</i> − 1)/(<i>T</i>(<i>T</i> − 1)) ; avec remise : P(RR) = <i>r</i>²/<i>T</i>².</p>
<p><b>Raccourci par le complémentaire.</b> « Au moins un » = 1 − P(aucun). C’est en général bien plus rapide que d’additionner tous les chemins.</p>`,
  practice: [
  { q: `<p><b>1.</b> Un sac contient 4 jetons rouges et 6 bleus. On en tire deux <em>avec</em> remise. Trouver P(deux rouges) et P(même couleur).</p>`,
    a: `<p>P(R) = 4/10, P(B) = 6/10. P(RR) = 16/100 = <b>4/25</b>. P(BB) = 36/100. P(même couleur) = 16/100 + 36/100 = 52/100 = <b>13/25</b>.</p>` },
  { q: `<p><b>2.</b> Même sac, mais les deux jetons sont tirés <em>sans</em> remise. Trouver P(couleurs différentes).</p>`,
    a: `<p>P(RB) = 4/10 × 6/9 = 24/90, P(BR) = 6/10 × 4/9 = 24/90. P(différentes) = 48/90 = <b>8/15</b>.</p>` },
  { q: `<p><b>3.</b> Un sac contient 5 jetons rouges, 3 verts et 2 jaunes. On en prend deux sans remise. Trouver P(au moins un rouge).</p>`,
    a: `<p>Non rouges : 5 jetons sur 10. P(aucun rouge) = 5/10 × 4/9 = 20/90 = 2/9. Donc P(au moins un rouge) = 1 − 2/9 = <b>7/9</b>.</p>` },
  { q: `<p><b>4.</b> Pour le sac de la question 1, tiré sans remise, trouver P(deux rouges | les deux jetons ont la même couleur).</p>`,
    a: `<p>P(RR) = 4/10 × 3/9 = 12/90 = 2/15. P(BB) = 6/10 × 5/9 = 30/90 = 1/3. P(même couleur) = 2/15 + 5/15 = 7/15. P(RR | même couleur) = (2/15)/(7/15) = <b>2/7</b>.</p>` },
  { q: `<p><b>5.</b> Une pièce truquée donne pile avec la probabilité 0,6. On la lance trois fois. Trouver la probabilité d’obtenir exactement deux piles.</p>`,
    a: `<p>Il y a 3 ordres (PPF, PFP, FPP), chacun de probabilité 0,6 × 0,6 × 0,4 = 0,144. Total = 3 × 0,144 = <b>0,432</b>.</p>` }
  ]
} },
{ id: 'pearson-histogram-cumulative', track: 'pearson', lab: 'prb-histo',
en: {
  title: 'Histograms with unequal widths and cumulative frequency', level: 'International GCSE · Statistics',
  observe: `<p>The four classes have widths 10, 10, 20 and 40. Change the frequencies and watch the bars (frequency density) and the cumulative frequency graph. The orange points on the cumulative graph are the lower quartile, median and upper quartile. Make one class much larger and see which bar and which quartile move.</p>`,
  conjecture: `<ul><li>Why is the height of a bar the frequency divided by the class width, not the frequency itself?</li><li>What does the area of a bar represent?</li><li>How can you read the median and quartiles from the cumulative frequency graph?</li></ul>`,
  formalise: `<div class="thm"><p><b>Histogram.</b> frequency density = frequency ÷ class width, and the area of a bar = the frequency of its class. <b>Cumulative frequency.</b> Plot the running total against the <em>upper</em> class boundary and join the points. The median is at <i>N</i>/2, the lower quartile Q<sub>1</sub> at <i>N</i>/4 and the upper quartile Q<sub>3</sub> at 3<i>N</i>/4; the interquartile range is Q<sub>3</sub> − Q<sub>1</sub>.</p></div>
<p><b>Why.</b> If we gave the bars the frequency as height, a wide class would look bigger only because it is wide. Equal areas must mean equal frequencies, so height × width = frequency, giving height = frequency ÷ width. Reading a quartile by straight lines between points assumes the values are spread evenly inside each class: in a class from <i>L</i> to <i>U</i> with cumulative frequencies <i>c</i><sub>0</sub> and <i>c</i><sub>1</sub>, the value at cumulative frequency <i>t</i> is <i>L</i> + (<i>t</i> − <i>c</i><sub>0</sub>)/(<i>c</i><sub>1</sub> − <i>c</i><sub>0</sub>) × (<i>U</i> − <i>L</i>).</p>
<p><b>Estimated mean</b> = Σ(midpoint × frequency) ÷ Σ frequency. It is an estimate because the true values inside classes are unknown.</p>`,
  practice: [
  { q: `<p><b>1.</b> A survey of 60 journey times <i>t</i> (minutes) gave these frequencies: 0 &lt; <i>t</i> ≤ 10: 12; 10 &lt; <i>t</i> ≤ 20: 18; 20 &lt; <i>t</i> ≤ 40: 20; 40 &lt; <i>t</i> ≤ 80: 10. Find the frequency density of each class.</p>`,
    a: `<p>Widths 10, 10, 20, 40. Frequency densities: 12/10 = <b>1.2</b>, 18/10 = <b>1.8</b>, 20/20 = <b>1</b>, 10/40 = <b>0.25</b>.</p>` },
  { q: `<p><b>2.</b> In another histogram, the bar for 20–30 is 2.4 units high and the bar for 30–50 is 1.6 units high. How many observations are in each class?</p>`,
    a: `<p>Frequency = density × width. 20–30: 2.4 × 10 = <b>24</b>. 30–50: 1.6 × 20 = <b>32</b>.</p>` },
  { q: `<p><b>3.</b> For the data of question 1, estimate the median, the lower and upper quartiles and the interquartile range.</p>`,
    a: `<p>Cumulative frequencies at 10, 20, 40, 80: 12, 30, 50, 60. <i>N</i> = 60. Median: 30th value, exactly at <b>20</b>. Q<sub>1</sub>: 15th value, in the class 10–20: 10 + (15 − 12)/18 × 10 ≈ <b>11.7</b>. Q<sub>3</sub>: 45th value, in 20–40: 20 + (45 − 30)/20 × 20 = <b>35</b>. IQR ≈ 35 − 11.7 = <b>23.3</b>.</p>` },
  { q: `<p><b>4.</b> For the same data, estimate (a) how many journeys took more than 30 minutes, (b) the mean journey time.</p>`,
    a: `<p>(a) The class 20–40 has density 1 per minute, so 30–40 holds 10 journeys; add the 10 journeys in 40–80: <b>20</b>. (b) Midpoints 5, 15, 30, 60: (12×5 + 18×15 + 20×30 + 10×60)/60 = (60 + 270 + 600 + 600)/60 = 1530/60 = <b>25.5</b> minutes.</p>` },
  { q: `<p><b>5.</b> Estimate the 90th percentile of the data of question 1, and explain why the answer is only an estimate.</p>`,
    a: `<p>90% of 60 = 54, in the class 40–80 (cumulative 50 to 60): 40 + (54 − 50)/10 × 40 = <b>56</b> minutes. It is an estimate because we assume the 10 observations of that class are evenly spread over 40–80, but we only know how many lie in the class, not where.</p>` }
  ]
},
fr: {
  title: 'Histogrammes à classes inégales et fréquences cumulées', level: 'International GCSE · Statistiques',
  observe: `<p>Les quatre classes ont pour largeurs 10, 10, 20 et 40. Modifiez les effectifs et observez les barres (densité de fréquence) et le graphique des fréquences cumulées. Les points orange du graphique cumulé sont le premier quartile, la médiane et le troisième quartile. Agrandissez fortement une classe et voyez quelle barre et quel quartile bougent.</p>`,
  conjecture: `<ul><li>Pourquoi la hauteur d’une barre est-elle l’effectif divisé par la largeur de la classe, et non l’effectif lui-même ?</li><li>Que représente l’aire d’une barre ?</li><li>Comment lire la médiane et les quartiles sur le graphique des fréquences cumulées ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Histogramme.</b> densité de fréquence = effectif ÷ largeur de la classe, et l’aire d’une barre = l’effectif de sa classe. <b>Fréquences cumulées.</b> On place l’effectif cumulé en fonction de la borne <em>supérieure</em> de chaque classe et on relie les points. La médiane correspond à <i>N</i>/2, le premier quartile Q<sub>1</sub> à <i>N</i>/4 et le troisième quartile Q<sub>3</sub> à 3<i>N</i>/4 ; l’écart interquartile est Q<sub>3</sub> − Q<sub>1</sub>.</p></div>
<p><b>Pourquoi.</b> Si la hauteur était l’effectif, une classe large paraîtrait plus grande simplement parce qu’elle est large. Des aires égales doivent représenter des effectifs égaux : hauteur × largeur = effectif, donc hauteur = effectif ÷ largeur. Lire un quartile sur des segments suppose que les valeurs sont réparties uniformément dans chaque classe : dans une classe de <i>L</i> à <i>U</i> d’effectifs cumulés <i>c</i><sub>0</sub> et <i>c</i><sub>1</sub>, la valeur d’effectif cumulé <i>t</i> est <i>L</i> + (<i>t</i> − <i>c</i><sub>0</sub>)/(<i>c</i><sub>1</sub> − <i>c</i><sub>0</sub>) × (<i>U</i> − <i>L</i>).</p>
<p><b>Moyenne estimée</b> = Σ(centre × effectif) ÷ Σ effectifs. C’est une estimation car les vraies valeurs à l’intérieur des classes sont inconnues.</p>`,
  practice: [
  { q: `<p><b>1.</b> Une enquête sur 60 durées de trajet <i>t</i> (minutes) donne les effectifs : 0 &lt; <i>t</i> ≤ 10 : 12 ; 10 &lt; <i>t</i> ≤ 20 : 18 ; 20 &lt; <i>t</i> ≤ 40 : 20 ; 40 &lt; <i>t</i> ≤ 80 : 10. Trouver la densité de fréquence de chaque classe.</p>`,
    a: `<p>Largeurs 10, 10, 20, 40. Densités : 12/10 = <b>1,2</b>, 18/10 = <b>1,8</b>, 20/20 = <b>1</b>, 10/40 = <b>0,25</b>.</p>` },
  { q: `<p><b>2.</b> Dans un autre histogramme, la barre de 20–30 mesure 2,4 unités de haut et celle de 30–50 mesure 1,6. Combien y a-t-il d’observations dans chaque classe ?</p>`,
    a: `<p>Effectif = densité × largeur. 20–30 : 2,4 × 10 = <b>24</b>. 30–50 : 1,6 × 20 = <b>32</b>.</p>` },
  { q: `<p><b>3.</b> Pour les données de la question 1, estimer la médiane, les quartiles et l’écart interquartile.</p>`,
    a: `<p>Effectifs cumulés en 10, 20, 40, 80 : 12, 30, 50, 60. <i>N</i> = 60. Médiane : 30<sup>e</sup> valeur, exactement en <b>20</b>. Q<sub>1</sub> : 15<sup>e</sup> valeur, dans la classe 10–20 : 10 + (15 − 12)/18 × 10 ≈ <b>11,7</b>. Q<sub>3</sub> : 45<sup>e</sup> valeur, dans 20–40 : 20 + (45 − 30)/20 × 20 = <b>35</b>. Écart interquartile ≈ 35 − 11,7 = <b>23,3</b>.</p>` },
  { q: `<p><b>4.</b> Pour les mêmes données, estimer (a) combien de trajets ont duré plus de 30 minutes, (b) la durée moyenne.</p>`,
    a: `<p>(a) La classe 20–40 a une densité de 1 par minute, donc 30–40 contient 10 trajets ; on ajoute les 10 trajets de 40–80 : <b>20</b>. (b) Centres 5, 15, 30, 60 : (12×5 + 18×15 + 20×30 + 10×60)/60 = (60 + 270 + 600 + 600)/60 = 1530/60 = <b>25,5</b> minutes.</p>` },
  { q: `<p><b>5.</b> Estimer le 90<sup>e</sup> centile des données de la question 1 et expliquer pourquoi ce n’est qu’une estimation.</p>`,
    a: `<p>90 % de 60 = 54, dans la classe 40–80 (cumul de 50 à 60) : 40 + (54 − 50)/10 × 40 = <b>56</b> minutes. C’est une estimation car on suppose les 10 observations de cette classe réparties uniformément sur 40–80, alors qu’on sait seulement combien il y en a dans la classe, pas où elles sont.</p>` }
  ]
} },
{ id: 'pearson-arc-sector-solids', track: 'pearson', lab: 'prb-solids',
en: {
  title: 'Arc length, sector area, volume and surface area', level: 'International GCSE · Mensuration',
  observe: `<p>Choose a shape and move <i>r</i>, <i>h</i> and θ. For the sector, read arc length and area; for the solids read the volume and surface area. Double <i>r</i> and see what happens to the area and to the volume.</p>`,
  conjecture: `<ul><li>What fraction of the full circle is a sector of angle θ? How does that give its arc length and area?</li><li>If you double every length of a solid, by what factor do the surface area and the volume change?</li><li>Can you link the volume of the cone to that of the cylinder with the same <i>r</i> and <i>h</i>?</li></ul>`,
  formalise: `<div class="thm"><p><b>Sector of angle θ° and radius <i>r</i>.</b> arc = (θ/360) × 2π<i>r</i>; area = (θ/360) × π<i>r</i>². <b>Solids.</b> Cylinder: <i>V</i> = π<i>r</i>²<i>h</i>, curved area 2π<i>rh</i>. Cone: <i>V</i> = ⅓π<i>r</i>²<i>h</i>, curved area π<i>rl</i> with slant height <i>l</i> = √(<i>r</i>² + <i>h</i>²). Sphere: <i>V</i> = (4/3)π<i>r</i>³, surface area 4π<i>r</i>². Total surface area includes the flat faces.</p></div>
<p><b>Derivation (sector and cone).</b> A sector of angle θ is the fraction θ/360 of a full circle, so its arc and area are that fraction of 2π<i>r</i> and π<i>r</i>². A cone’s curved surface unrolls into a sector of radius <i>l</i> whose arc is the base circumference 2π<i>r</i>; its fraction of the full circle of radius <i>l</i> is 2π<i>r</i>/(2π<i>l</i>) = <i>r</i>/<i>l</i>, so its area is (<i>r</i>/<i>l</i>) × π<i>l</i>² = π<i>rl</i>. ∎ A cylinder’s curved surface unrolls into a rectangle 2π<i>r</i> by <i>h</i>. The cone volume ⅓π<i>r</i>²<i>h</i> is one third of the cylinder’s, a result whose proof needs integration (A level): ∫<sub>0</sub><sup><i>h</i></sup> π(<i>rx</i>/<i>h</i>)² d<i>x</i> = π<i>r</i>²<i>h</i>/3.</p>
<p><b>Scaling.</b> A length scale factor <i>k</i> gives area scale factor <i>k</i>² and volume scale factor <i>k</i>³. Leave answers in terms of π if asked for an exact value.</p>`,
  practice: [
  { q: `<p><b>1.</b> A sector has radius 9 cm and angle 80°. Find its arc length and its area, in terms of π and to 3 s.f.</p>`,
    a: `<p>Fraction 80/360 = 2/9. Arc = 2/9 × 2π × 9 = <b>4π ≈ 12.6 cm</b>. Area = 2/9 × π × 81 = <b>18π ≈ 56.5 cm²</b>.</p>` },
  { q: `<p><b>2.</b> A cone has base radius 6 cm and height 8 cm. Find its slant height, its volume and its total surface area.</p>`,
    a: `<p><i>l</i> = √(36 + 64) = <b>10 cm</b>. <i>V</i> = ⅓π × 36 × 8 = <b>96π ≈ 302 cm³</b>. Curved area = π × 6 × 10 = 60π; base = 36π. Total = <b>96π ≈ 302 cm²</b>.</p>` },
  { q: `<p><b>3.</b> A solid metal sphere of radius 3 cm is melted and recast as a solid cylinder of radius 2 cm. Find the height of the cylinder.</p>`,
    a: `<p>Volumes are equal: (4/3)π × 27 = 36π = π × 2² × <i>h</i> = 4π<i>h</i>. So <i>h</i> = <b>9 cm</b>.</p>` },
  { q: `<p><b>4.</b> A solid is a cylinder of radius 5 cm and height 12 cm with a hemisphere of radius 5 cm on top. Find its exact volume and total surface area.</p>`,
    a: `<p>Volume = π × 25 × 12 + ½ × (4/3)π × 125 = 300π + 250π/3 = <b>1150π/3 cm³</b> (≈ 1204 cm³). Surface: curved cylinder 2π × 5 × 12 = 120π; base circle 25π; curved hemisphere 2π × 25 = 50π. Total = <b>195π cm²</b> (≈ 613 cm²). The circle where they join is inside, so it is not counted.</p>` },
  { q: `<p><b>5.</b> A sector of radius 12 cm and angle 150° is bent to make the curved surface of a cone. Find the base radius and the height of the cone.</p>`,
    a: `<p>Arc = 150/360 × 2π × 12 = 10π, which becomes the base circumference: 2π<i>r</i> = 10π, so <i>r</i> = <b>5 cm</b>. The slant height is the sector radius, <i>l</i> = 12. Height = √(144 − 25) = √119 ≈ <b>10.9 cm</b>.</p>` }
  ]
},
fr: {
  title: 'Longueur d’arc, aire d’un secteur, volumes et aires des solides', level: 'International GCSE · Mesures',
  observe: `<p>Choisissez une figure et déplacez <i>r</i>, <i>h</i> et θ. Pour le secteur, lisez la longueur de l’arc et l’aire ; pour les solides, lisez le volume et l’aire. Doublez <i>r</i> et voyez ce que deviennent l’aire et le volume.</p>`,
  conjecture: `<ul><li>Quelle fraction du disque est un secteur d’angle θ ? Comment en déduire la longueur de l’arc et l’aire ?</li><li>Si l’on double toutes les longueurs d’un solide, par quel facteur l’aire et le volume sont-ils multipliés ?</li><li>Pouvez-vous relier le volume du cône à celui du cylindre de mêmes <i>r</i> et <i>h</i> ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Secteur d’angle θ° et de rayon <i>r</i>.</b> arc = (θ/360) × 2π<i>r</i> ; aire = (θ/360) × π<i>r</i>². <b>Solides.</b> Cylindre : <i>V</i> = π<i>r</i>²<i>h</i>, aire latérale 2π<i>rh</i>. Cône : <i>V</i> = ⅓π<i>r</i>²<i>h</i>, aire latérale π<i>rl</i> avec la génératrice <i>l</i> = √(<i>r</i>² + <i>h</i>²). Sphère : <i>V</i> = (4/3)π<i>r</i>³, aire 4π<i>r</i>². L’aire totale comprend les faces planes.</p></div>
<p><b>Démonstration (secteur et cône).</b> Un secteur d’angle θ est la fraction θ/360 du disque, donc son arc et son aire sont cette fraction de 2π<i>r</i> et de π<i>r</i>². La surface latérale d’un cône se déroule en un secteur de rayon <i>l</i> dont l’arc est le périmètre de la base 2π<i>r</i> ; sa fraction du disque de rayon <i>l</i> est 2π<i>r</i>/(2π<i>l</i>) = <i>r</i>/<i>l</i>, donc son aire est (<i>r</i>/<i>l</i>) × π<i>l</i>² = π<i>rl</i>. ∎ La surface latérale d’un cylindre se déroule en un rectangle de 2π<i>r</i> sur <i>h</i>. Le volume du cône ⅓π<i>r</i>²<i>h</i> est le tiers de celui du cylindre ; la preuve demande l’intégration (niveau A level) : ∫<sub>0</sub><sup><i>h</i></sup> π(<i>rx</i>/<i>h</i>)² d<i>x</i> = π<i>r</i>²<i>h</i>/3.</p>
<p><b>Agrandissement.</b> Un rapport <i>k</i> sur les longueurs donne un rapport <i>k</i>² sur les aires et <i>k</i>³ sur les volumes. Laissez les réponses en fonction de π si l’on demande une valeur exacte.</p>`,
  practice: [
  { q: `<p><b>1.</b> Un secteur a pour rayon 9 cm et pour angle 80°. Trouver la longueur de son arc et son aire, en fonction de π puis à 3 chiffres significatifs.</p>`,
    a: `<p>Fraction 80/360 = 2/9. Arc = 2/9 × 2π × 9 = <b>4π ≈ 12,6 cm</b>. Aire = 2/9 × π × 81 = <b>18π ≈ 56,5 cm²</b>.</p>` },
  { q: `<p><b>2.</b> Un cône a pour rayon de base 6 cm et pour hauteur 8 cm. Trouver sa génératrice, son volume et son aire totale.</p>`,
    a: `<p><i>l</i> = √(36 + 64) = <b>10 cm</b>. <i>V</i> = ⅓π × 36 × 8 = <b>96π ≈ 302 cm³</b>. Aire latérale = π × 6 × 10 = 60π ; base = 36π. Total = <b>96π ≈ 302 cm²</b>.</p>` },
  { q: `<p><b>3.</b> Une sphère métallique pleine de rayon 3 cm est fondue et recoulée en un cylindre plein de rayon 2 cm. Trouver la hauteur du cylindre.</p>`,
    a: `<p>Les volumes sont égaux : (4/3)π × 27 = 36π = π × 2² × <i>h</i> = 4π<i>h</i>. Donc <i>h</i> = <b>9 cm</b>.</p>` },
  { q: `<p><b>4.</b> Un solide est formé d’un cylindre de rayon 5 cm et de hauteur 12 cm surmonté d’une demi-sphère de rayon 5 cm. Trouver son volume exact et son aire totale.</p>`,
    a: `<p>Volume = π × 25 × 12 + ½ × (4/3)π × 125 = 300π + 250π/3 = <b>1150π/3 cm³</b> (≈ 1204 cm³). Surface : cylindre latéral 2π × 5 × 12 = 120π ; disque de base 25π ; demi-sphère 2π × 25 = 50π. Total = <b>195π cm²</b> (≈ 613 cm²). Le disque de jonction est à l’intérieur, il n’est pas compté.</p>` },
  { q: `<p><b>5.</b> Un secteur de rayon 12 cm et d’angle 150° est enroulé pour former la surface latérale d’un cône. Trouver le rayon de base et la hauteur du cône.</p>`,
    a: `<p>Arc = 150/360 × 2π × 12 = 10π, qui devient le périmètre de la base : 2π<i>r</i> = 10π, donc <i>r</i> = <b>5 cm</b>. La génératrice est le rayon du secteur, <i>l</i> = 12. Hauteur = √(144 − 25) = √119 ≈ <b>10,9 cm</b>.</p>` }
  ]
} },
{ id: 'pearson-completing-square-fractions', track: 'pearson', lab: 'prb-complsq',
en: {
  title: 'Completing the square and algebraic fractions', level: 'International GCSE / A level · Algebra',
  observe: `<p>Move <i>b</i> and <i>c</i> for <i>y</i> = <i>x</i>² + <i>bx</i> + <i>c</i>. The orange point is the vertex; the green points are the roots when they exist. Compare the vertex coordinates with −<i>b</i>/2 and <i>c</i> − <i>b</i>²/4 in the readout. Find <i>b</i>, <i>c</i> so that the curve just touches the <i>x</i>-axis.</p>`,
  conjecture: `<ul><li>What is the <i>x</i>-coordinate of the vertex in terms of <i>b</i>? What is the minimum value?</li><li>When are there two, one or no roots?</li><li>How can the same idea help you solve <i>x</i>² + <i>bx</i> + <i>c</i> = 0 exactly?</li></ul>`,
  formalise: `<div class="thm"><p><b>Completing the square.</b> <i>x</i>² + <i>bx</i> + <i>c</i> = (<i>x</i> + <i>b</i>/2)² + (<i>c</i> − <i>b</i>²/4). More generally <i>ax</i>² + <i>bx</i> + <i>c</i> = <i>a</i>(<i>x</i> + <i>b</i>/(2<i>a</i>))² + <i>c</i> − <i>b</i>²/(4<i>a</i>). The graph has vertex (−<i>b</i>/(2<i>a</i>), <i>c</i> − <i>b</i>²/(4<i>a</i>)). <b>Algebraic fractions.</b> Factorise, then cancel common <em>factors</em> (never common terms); add or subtract over a common denominator; when solving, multiply by the common denominator and reject values that make a denominator 0.</p></div>
<p><b>Proof.</b> Expand (<i>x</i> + <i>b</i>/2)² = <i>x</i>² + <i>bx</i> + <i>b</i>²/4, so <i>x</i>² + <i>bx</i> + <i>c</i> = (<i>x</i> + <i>b</i>/2)² − <i>b</i>²/4 + <i>c</i>. A square is never negative, so the expression is smallest when <i>x</i> = −<i>b</i>/2. Solving (<i>x</i> + <i>b</i>/2)² = <i>b</i>²/4 − <i>c</i> gives <i>x</i> = −<i>b</i>/2 ± √(<i>b</i>²/4 − <i>c</i>), which is real exactly when <i>b</i>² − 4<i>c</i> ≥ 0. ∎</p>
<p><b>Fractions.</b> <i>a</i>/<i>p</i> + <i>b</i>/<i>q</i> = (<i>aq</i> + <i>bp</i>)/(<i>pq</i>). For instance (<i>x</i>² − 9)/(<i>x</i>² + 5<i>x</i> + 6) = (<i>x</i> − 3)(<i>x</i> + 3)/((<i>x</i> + 2)(<i>x</i> + 3)) = (<i>x</i> − 3)/(<i>x</i> + 2), valid for <i>x</i> ≠ −2, −3.</p>`,
  practice: [
  { q: `<p><b>1.</b> Simplify (<i>x</i>² − 9)/(<i>x</i>² + 5<i>x</i> + 6).</p>`,
    a: `<p>Numerator (<i>x</i> − 3)(<i>x</i> + 3); denominator (<i>x</i> + 2)(<i>x</i> + 3). Cancel the common factor <i>x</i> + 3: <b>(<i>x</i> − 3)/(<i>x</i> + 2)</b>.</p>` },
  { q: `<p><b>2.</b> Write 3/(<i>x</i> + 1) + 2/(<i>x</i> − 2) as a single fraction.</p>`,
    a: `<p>Common denominator (<i>x</i> + 1)(<i>x</i> − 2): numerator 3(<i>x</i> − 2) + 2(<i>x</i> + 1) = 5<i>x</i> − 4. Answer: <b>(5<i>x</i> − 4)/((<i>x</i> + 1)(<i>x</i> − 2))</b>.</p>` },
  { q: `<p><b>3.</b> Write <i>x</i>² − 8<i>x</i> + 3 in the form (<i>x</i> − <i>p</i>)² + <i>q</i>. State the minimum value and where it occurs, and solve <i>x</i>² − 8<i>x</i> + 3 = 0 exactly.</p>`,
    a: `<p><i>x</i>² − 8<i>x</i> + 3 = (<i>x</i> − 4)² − 16 + 3 = <b>(<i>x</i> − 4)² − 13</b>. Minimum −13 at <i>x</i> = 4. Solving (<i>x</i> − 4)² = 13: <i>x</i> = <b>4 ± √13</b>.</p>` },
  { q: `<p><b>4.</b> Write 2<i>x</i>² + 12<i>x</i> + 5 in the form <i>a</i>(<i>x</i> + <i>p</i>)² + <i>q</i>, and solve 2<i>x</i>² + 12<i>x</i> + 5 = 0.</p>`,
    a: `<p>2(<i>x</i>² + 6<i>x</i>) + 5 = 2((<i>x</i> + 3)² − 9) + 5 = <b>2(<i>x</i> + 3)² − 13</b>. Setting it to 0: (<i>x</i> + 3)² = 13/2, so <i>x</i> = <b>−3 ± √26/2</b> (≈ −0.45 and −5.55).</p>` },
  { q: `<p><b>5.</b> Solve 3/(<i>x</i> + 1) + 2/(<i>x</i> − 2) = 1, giving exact answers.</p>`,
    a: `<p>Using question 2: (5<i>x</i> − 4) = (<i>x</i> + 1)(<i>x</i> − 2) = <i>x</i>² − <i>x</i> − 2, so <i>x</i>² − 6<i>x</i> + 2 = 0. Complete the square: (<i>x</i> − 3)² = 7, so <i>x</i> = <b>3 ± √7</b> (≈ 5.65 or 0.35; neither makes a denominator zero).</p>` }
  ]
},
fr: {
  title: 'Forme canonique et fractions algébriques', level: 'International GCSE / A level · Algèbre',
  observe: `<p>Déplacez <i>b</i> et <i>c</i> pour <i>y</i> = <i>x</i>² + <i>bx</i> + <i>c</i>. Le point orange est le sommet ; les points verts sont les racines quand elles existent. Comparez les coordonnées du sommet avec −<i>b</i>/2 et <i>c</i> − <i>b</i>²/4 dans le bandeau. Trouvez <i>b</i> et <i>c</i> pour que la courbe touche juste l’axe des <i>x</i>.</p>`,
  conjecture: `<ul><li>Quelle est l’abscisse du sommet en fonction de <i>b</i> ? Quel est le minimum ?</li><li>Quand y a-t-il deux, une ou zéro racine ?</li><li>Comment la même idée aide-t-elle à résoudre exactement <i>x</i>² + <i>bx</i> + <i>c</i> = 0 ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Forme canonique.</b> <i>x</i>² + <i>bx</i> + <i>c</i> = (<i>x</i> + <i>b</i>/2)² + (<i>c</i> − <i>b</i>²/4). Plus généralement <i>ax</i>² + <i>bx</i> + <i>c</i> = <i>a</i>(<i>x</i> + <i>b</i>/(2<i>a</i>))² + <i>c</i> − <i>b</i>²/(4<i>a</i>). Le graphique a pour sommet (−<i>b</i>/(2<i>a</i>), <i>c</i> − <i>b</i>²/(4<i>a</i>)). <b>Fractions algébriques.</b> On factorise, puis on simplifie les <em>facteurs</em> communs (jamais les termes) ; on additionne ou soustrait sur un dénominateur commun ; pour résoudre, on multiplie par le dénominateur commun et on rejette les valeurs qui annulent un dénominateur.</p></div>
<p><b>Preuve.</b> On développe (<i>x</i> + <i>b</i>/2)² = <i>x</i>² + <i>bx</i> + <i>b</i>²/4, donc <i>x</i>² + <i>bx</i> + <i>c</i> = (<i>x</i> + <i>b</i>/2)² − <i>b</i>²/4 + <i>c</i>. Un carré n’est jamais négatif : l’expression est minimale pour <i>x</i> = −<i>b</i>/2. Résoudre (<i>x</i> + <i>b</i>/2)² = <i>b</i>²/4 − <i>c</i> donne <i>x</i> = −<i>b</i>/2 ± √(<i>b</i>²/4 − <i>c</i>), réel exactement quand <i>b</i>² − 4<i>c</i> ≥ 0. ∎</p>
<p><b>Fractions.</b> <i>a</i>/<i>p</i> + <i>b</i>/<i>q</i> = (<i>aq</i> + <i>bp</i>)/(<i>pq</i>). Par exemple (<i>x</i>² − 9)/(<i>x</i>² + 5<i>x</i> + 6) = (<i>x</i> − 3)(<i>x</i> + 3)/((<i>x</i> + 2)(<i>x</i> + 3)) = (<i>x</i> − 3)/(<i>x</i> + 2), valable pour <i>x</i> ≠ −2, −3.</p>`,
  practice: [
  { q: `<p><b>1.</b> Simplifier (<i>x</i>² − 9)/(<i>x</i>² + 5<i>x</i> + 6).</p>`,
    a: `<p>Numérateur (<i>x</i> − 3)(<i>x</i> + 3) ; dénominateur (<i>x</i> + 2)(<i>x</i> + 3). On simplifie le facteur commun <i>x</i> + 3 : <b>(<i>x</i> − 3)/(<i>x</i> + 2)</b>.</p>` },
  { q: `<p><b>2.</b> Écrire 3/(<i>x</i> + 1) + 2/(<i>x</i> − 2) sous la forme d’une seule fraction.</p>`,
    a: `<p>Dénominateur commun (<i>x</i> + 1)(<i>x</i> − 2) : numérateur 3(<i>x</i> − 2) + 2(<i>x</i> + 1) = 5<i>x</i> − 4. Réponse : <b>(5<i>x</i> − 4)/((<i>x</i> + 1)(<i>x</i> − 2))</b>.</p>` },
  { q: `<p><b>3.</b> Écrire <i>x</i>² − 8<i>x</i> + 3 sous la forme (<i>x</i> − <i>p</i>)² + <i>q</i>. Donner le minimum et où il est atteint, puis résoudre exactement <i>x</i>² − 8<i>x</i> + 3 = 0.</p>`,
    a: `<p><i>x</i>² − 8<i>x</i> + 3 = (<i>x</i> − 4)² − 16 + 3 = <b>(<i>x</i> − 4)² − 13</b>. Minimum −13 atteint en <i>x</i> = 4. En résolvant (<i>x</i> − 4)² = 13 : <i>x</i> = <b>4 ± √13</b>.</p>` },
  { q: `<p><b>4.</b> Écrire 2<i>x</i>² + 12<i>x</i> + 5 sous la forme <i>a</i>(<i>x</i> + <i>p</i>)² + <i>q</i> puis résoudre 2<i>x</i>² + 12<i>x</i> + 5 = 0.</p>`,
    a: `<p>2(<i>x</i>² + 6<i>x</i>) + 5 = 2((<i>x</i> + 3)² − 9) + 5 = <b>2(<i>x</i> + 3)² − 13</b>. En posant = 0 : (<i>x</i> + 3)² = 13/2, donc <i>x</i> = <b>−3 ± √26/2</b> (≈ −0,45 et −5,55).</p>` },
  { q: `<p><b>5.</b> Résoudre 3/(<i>x</i> + 1) + 2/(<i>x</i> − 2) = 1 ; donner des valeurs exactes.</p>`,
    a: `<p>D’après la question 2 : 5<i>x</i> − 4 = (<i>x</i> + 1)(<i>x</i> − 2) = <i>x</i>² − <i>x</i> − 2, donc <i>x</i>² − 6<i>x</i> + 2 = 0. On complète le carré : (<i>x</i> − 3)² = 7, donc <i>x</i> = <b>3 ± √7</b> (≈ 5,65 ou 0,35 ; aucune n’annule un dénominateur).</p>` }
  ]
} },
{ id: 'pearson-coordinate-geometry', track: 'pearson', lab: 'prb-coord',
en: {
  title: 'Coordinate geometry: gradient, midpoint and perpendicular lines', level: 'International GCSE / A level · Coordinate geometry',
  observe: `<p>Move the coordinates of A and B. Read the gradient of AB, the midpoint M, the length and the equation of the perpendicular bisector (green dashes). Make AB horizontal, then vertical, and see what happens to the gradients.</p>`,
  conjecture: `<ul><li>How do the gradient of AB and the gradient of its perpendicular bisector relate?</li><li>Where does the perpendicular bisector cross AB?</li><li>How is the length AB related to the differences in the coordinates?</li></ul>`,
  formalise: `<div class="thm"><p><b>Formulas.</b> For A(<i>x</i><sub>1</sub>, <i>y</i><sub>1</sub>) and B(<i>x</i><sub>2</sub>, <i>y</i><sub>2</sub>): gradient <i>m</i> = (<i>y</i><sub>2</sub> − <i>y</i><sub>1</sub>)/(<i>x</i><sub>2</sub> − <i>x</i><sub>1</sub>); midpoint ((<i>x</i><sub>1</sub> + <i>x</i><sub>2</sub>)/2, (<i>y</i><sub>1</sub> + <i>y</i><sub>2</sub>)/2); length AB = √((<i>x</i><sub>2</sub> − <i>x</i><sub>1</sub>)² + (<i>y</i><sub>2</sub> − <i>y</i><sub>1</sub>)²). Line through (<i>x</i><sub>1</sub>, <i>y</i><sub>1</sub>) with gradient <i>m</i>: <i>y</i> − <i>y</i><sub>1</sub> = <i>m</i>(<i>x</i> − <i>x</i><sub>1</sub>). Parallel lines have equal gradients; perpendicular lines have <i>m</i><sub>1</sub><i>m</i><sub>2</sub> = −1.</p></div>
<p><b>Proof of <i>m</i><sub>1</sub><i>m</i><sub>2</sub> = −1.</b> Take a line with direction (1, <i>m</i>). Rotating it by 90° gives the direction (−<i>m</i>, 1), whose gradient is 1/(−<i>m</i>) = −1/<i>m</i>. The product is <i>m</i> × (−1/<i>m</i>) = −1. (Check: the dot product (1)(−<i>m</i>) + (<i>m</i>)(1) = 0.) ∎</p>
<p><b>Perpendicular bisector of AB.</b> It is the set of points equidistant from A and B: (<i>x</i> − <i>x</i><sub>1</sub>)² + (<i>y</i> − <i>y</i><sub>1</sub>)² = (<i>x</i> − <i>x</i><sub>2</sub>)² + (<i>y</i> − <i>y</i><sub>2</sub>)². Expanding and simplifying gives a straight line, which passes through the midpoint and has gradient −1/<i>m</i>.</p>`,
  practice: [
  { q: `<p><b>1.</b> A(−2, 1) and B(4, 9). Find the gradient of AB, its midpoint and its length.</p>`,
    a: `<p>Gradient = (9 − 1)/(4 − (−2)) = 8/6 = <b>4/3</b>. Midpoint = (1, 5). Length = √(6² + 8²) = √100 = <b>10</b>.</p>` },
  { q: `<p><b>2.</b> Find the equation of the line through (3, −1) parallel to 2<i>x</i> + 3<i>y</i> = 6.</p>`,
    a: `<p>2<i>x</i> + 3<i>y</i> = 6 ⇒ <i>y</i> = −(2/3)<i>x</i> + 2, gradient −2/3. Then <i>y</i> + 1 = −(2/3)(<i>x</i> − 3), so 3<i>y</i> + 3 = −2<i>x</i> + 6, giving <b>2<i>x</i> + 3<i>y</i> = 3</b>. Check (3, −1): 6 − 3 = 3 ✓.</p>` },
  { q: `<p><b>3.</b> A(1, 2), B(5, 8). Find the equation of the perpendicular bisector of AB.</p>`,
    a: `<p>Midpoint M(3, 5). Gradient AB = 6/4 = 3/2, so the perpendicular gradient is −2/3. <i>y</i> − 5 = −(2/3)(<i>x</i> − 3) ⇒ 3<i>y</i> − 15 = −2<i>x</i> + 6 ⇒ <b>2<i>x</i> + 3<i>y</i> = 21</b>.</p>` },
  { q: `<p><b>4.</b> A(0, 0), B(4, 2), C(−1, 2). Show that angle BAC is a right angle and find the area of triangle ABC.</p>`,
    a: `<p>Gradient AB = 2/4 = 1/2; gradient AC = 2/(−1) = −2. Product = −1, so AB ⊥ AC ✓. AB = √20, AC = √5. Area = ½ × √20 × √5 = ½ × √100 = <b>5</b>.</p>` },
  { q: `<p><b>5.</b> Find the point P on the <i>y</i>-axis that is equidistant from A(2, 3) and B(6, −1).</p>`,
    a: `<p>P = (0, <i>t</i>). PA² = 4 + (<i>t</i> − 3)², PB² = 36 + (<i>t</i> + 1)². Equal: 4 + <i>t</i>² − 6<i>t</i> + 9 = 36 + <i>t</i>² + 2<i>t</i> + 1, so 13 − 6<i>t</i> = 37 + 2<i>t</i>, <i>t</i> = −3. <b>P(0, −3)</b>. Check: PA² = 4 + 36 = 40 and PB² = 36 + 4 = 40 ✓.</p>` }
  ]
},
fr: {
  title: 'Géométrie analytique : pente, milieu et droites perpendiculaires', level: 'International GCSE / A level · Géométrie analytique',
  observe: `<p>Déplacez les coordonnées de A et B. Lisez la pente de (AB), le milieu M, la longueur et l’équation de la médiatrice (pointillés verts). Rendez (AB) horizontale, puis verticale, et observez ce que deviennent les pentes.</p>`,
  conjecture: `<ul><li>Quel lien y a-t-il entre la pente de (AB) et celle de sa médiatrice ?</li><li>Où la médiatrice coupe-t-elle (AB) ?</li><li>Comment la longueur AB dépend-elle des différences de coordonnées ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Formules.</b> Pour A(<i>x</i><sub>1</sub> ; <i>y</i><sub>1</sub>) et B(<i>x</i><sub>2</sub> ; <i>y</i><sub>2</sub>) : pente <i>m</i> = (<i>y</i><sub>2</sub> − <i>y</i><sub>1</sub>)/(<i>x</i><sub>2</sub> − <i>x</i><sub>1</sub>) ; milieu ((<i>x</i><sub>1</sub> + <i>x</i><sub>2</sub>)/2 ; (<i>y</i><sub>1</sub> + <i>y</i><sub>2</sub>)/2) ; longueur AB = √((<i>x</i><sub>2</sub> − <i>x</i><sub>1</sub>)² + (<i>y</i><sub>2</sub> − <i>y</i><sub>1</sub>)²). Droite passant par (<i>x</i><sub>1</sub> ; <i>y</i><sub>1</sub>) de pente <i>m</i> : <i>y</i> − <i>y</i><sub>1</sub> = <i>m</i>(<i>x</i> − <i>x</i><sub>1</sub>). Des droites parallèles ont la même pente ; des droites perpendiculaires vérifient <i>m</i><sub>1</sub><i>m</i><sub>2</sub> = −1.</p></div>
<p><b>Preuve de <i>m</i><sub>1</sub><i>m</i><sub>2</sub> = −1.</b> Une droite de direction (1 ; <i>m</i>) tournée de 90° a pour direction (−<i>m</i> ; 1), de pente 1/(−<i>m</i>) = −1/<i>m</i>. Le produit est <i>m</i> × (−1/<i>m</i>) = −1. (Vérification : le produit scalaire (1)(−<i>m</i>) + (<i>m</i>)(1) = 0.) ∎</p>
<p><b>Médiatrice de [AB].</b> C’est l’ensemble des points équidistants de A et B : (<i>x</i> − <i>x</i><sub>1</sub>)² + (<i>y</i> − <i>y</i><sub>1</sub>)² = (<i>x</i> − <i>x</i><sub>2</sub>)² + (<i>y</i> − <i>y</i><sub>2</sub>)². En développant et en simplifiant, on obtient une droite, qui passe par le milieu et a pour pente −1/<i>m</i>.</p>`,
  practice: [
  { q: `<p><b>1.</b> A(−2 ; 1) et B(4 ; 9). Trouver la pente de (AB), son milieu et sa longueur.</p>`,
    a: `<p>Pente = (9 − 1)/(4 − (−2)) = 8/6 = <b>4/3</b>. Milieu = (1 ; 5). Longueur = √(6² + 8²) = √100 = <b>10</b>.</p>` },
  { q: `<p><b>2.</b> Trouver l’équation de la droite passant par (3 ; −1) et parallèle à 2<i>x</i> + 3<i>y</i> = 6.</p>`,
    a: `<p>2<i>x</i> + 3<i>y</i> = 6 ⇒ <i>y</i> = −(2/3)<i>x</i> + 2, de pente −2/3. Alors <i>y</i> + 1 = −(2/3)(<i>x</i> − 3), donc 3<i>y</i> + 3 = −2<i>x</i> + 6, soit <b>2<i>x</i> + 3<i>y</i> = 3</b>. Vérification en (3 ; −1) : 6 − 3 = 3 ✓.</p>` },
  { q: `<p><b>3.</b> A(1 ; 2), B(5 ; 8). Trouver l’équation de la médiatrice de [AB].</p>`,
    a: `<p>Milieu M(3 ; 5). Pente de (AB) = 6/4 = 3/2, donc la pente perpendiculaire est −2/3. <i>y</i> − 5 = −(2/3)(<i>x</i> − 3) ⇒ 3<i>y</i> − 15 = −2<i>x</i> + 6 ⇒ <b>2<i>x</i> + 3<i>y</i> = 21</b>.</p>` },
  { q: `<p><b>4.</b> A(0 ; 0), B(4 ; 2), C(−1 ; 2). Montrer que l’angle BAC est droit et trouver l’aire du triangle ABC.</p>`,
    a: `<p>Pente de (AB) = 2/4 = 1/2 ; pente de (AC) = 2/(−1) = −2. Produit = −1, donc (AB) ⊥ (AC) ✓. AB = √20, AC = √5. Aire = ½ × √20 × √5 = ½ × √100 = <b>5</b>.</p>` },
  { q: `<p><b>5.</b> Trouver le point P de l’axe des <i>y</i> équidistant de A(2 ; 3) et B(6 ; −1).</p>`,
    a: `<p>P = (0 ; <i>t</i>). PA² = 4 + (<i>t</i> − 3)², PB² = 36 + (<i>t</i> + 1)². Égalité : 4 + <i>t</i>² − 6<i>t</i> + 9 = 36 + <i>t</i>² + 2<i>t</i> + 1, donc 13 − 6<i>t</i> = 37 + 2<i>t</i>, <i>t</i> = −3. <b>P(0 ; −3)</b>. Vérification : PA² = 4 + 36 = 40 et PB² = 36 + 4 = 40 ✓.</p>` }
  ]
} },
{ id: 'pearson-binomial-induction', track: 'pearson', lab: 'prb-binom',
en: {
  title: 'Binomial expansion of (1 + x)ⁿ and proof by induction', level: 'A level · Pure mathematics',
  observe: `<p>Choose <i>n</i> and <i>x</i>. The bars are the terms C(<i>n</i>, <i>k</i>)<i>x</i><sup><i>k</i></sup>, the numbers below are the coefficients. Reduce “terms kept” and compare the partial sum with the exact value of (1 + <i>x</i>)<sup><i>n</i></sup>. Try small <i>x</i> such as 0.05, then larger.</p>`,
  conjecture: `<ul><li>Look at the coefficient rows for <i>n</i> = 1, 2, 3, 4, 5. How is each row built from the previous one?</li><li>Why does keeping only a few terms work so well when <i>x</i> is small?</li><li>Can you be sure the pattern holds for <i>every</i> <i>n</i>? What kind of proof would do that?</li></ul>`,
  formalise: `<div class="thm"><p><b>Binomial theorem.</b> For every positive integer <i>n</i>, (1 + <i>x</i>)<sup><i>n</i></sup> = Σ<sub><i>k</i>=0</sub><sup><i>n</i></sup> C(<i>n</i>, <i>k</i>) <i>x</i><sup><i>k</i></sup>, where C(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!). Consequently (<i>a</i> + <i>b</i>)<sup><i>n</i></sup> = Σ C(<i>n</i>, <i>k</i>) <i>a</i><sup><i>n</i>−<i>k</i></sup><i>b</i><sup><i>k</i></sup>.</p></div>
<p><b>Proof by induction.</b> <em>Structure:</em> (1) show the statement for <i>n</i> = 1; (2) assume it for <i>n</i> = <i>m</i>, and prove it for <i>m</i> + 1; (3) conclude it holds for all positive integers <i>n</i>.</p>
<p><em>Pascal’s rule:</em> C(<i>m</i>, <i>k</i>) + C(<i>m</i>, <i>k</i> − 1) = <i>m</i>!/(<i>k</i>!(<i>m</i> − <i>k</i>)!) + <i>m</i>!/((<i>k</i> − 1)!(<i>m</i> − <i>k</i> + 1)!) = <i>m</i>!((<i>m</i> − <i>k</i> + 1) + <i>k</i>)/(<i>k</i>!(<i>m</i> − <i>k</i> + 1)!) = (<i>m</i> + 1)!/(<i>k</i>!(<i>m</i> + 1 − <i>k</i>)!) = C(<i>m</i> + 1, <i>k</i>).</p>
<p><em>Base:</em> (1 + <i>x</i>)¹ = 1 + <i>x</i> = C(1,0) + C(1,1)<i>x</i> ✓. <em>Step:</em> assume (1 + <i>x</i>)<sup><i>m</i></sup> = Σ C(<i>m</i>, <i>k</i>)<i>x</i><sup><i>k</i></sup>. Then (1 + <i>x</i>)<sup><i>m</i>+1</sup> = (1 + <i>x</i>) Σ C(<i>m</i>, <i>k</i>)<i>x</i><sup><i>k</i></sup>. The coefficient of <i>x</i><sup><i>k</i></sup> is C(<i>m</i>, <i>k</i>) (from the 1) plus C(<i>m</i>, <i>k</i> − 1) (from the <i>x</i>), which equals C(<i>m</i> + 1, <i>k</i>) by Pascal’s rule. So the statement holds for <i>m</i> + 1. By induction it holds for all <i>n</i> ≥ 1. ∎</p>
<p><b>Use.</b> For small |<i>x</i>|, (1 + <i>x</i>)<sup><i>n</i></sup> ≈ 1 + <i>nx</i> + <i>n</i>(<i>n</i> − 1)<i>x</i>²/2, because higher powers of <i>x</i> are much smaller. Other induction proofs use the same three-part structure (see the exercises).</p>`,
  practice: [
  { q: `<p><b>1.</b> Expand (1 + 2<i>x</i>)⁵ up to and including the term in <i>x</i>³.</p>`,
    a: `<p>Replace <i>x</i> by 2<i>x</i> in 1 + 5<i>x</i> + 10<i>x</i>² + 10<i>x</i>³ + …: 1 + 5(2<i>x</i>) + 10(2<i>x</i>)² + 10(2<i>x</i>)³ = <b>1 + 10<i>x</i> + 40<i>x</i>² + 80<i>x</i>³ + …</b></p>` },
  { q: `<p><b>2.</b> Use the first four terms of the expansion of (1 + 0.02)⁸ to estimate 1.02⁸, and give the answer to 4 significant figures.</p>`,
    a: `<p>1 + 8(0.02) + 28(0.02)² + 56(0.02)³ = 1 + 0.16 + 0.0112 + 0.000448 = 1.171648 ≈ <b>1.172</b>. (The exact value is 1.17166, so the estimate is very close.)</p>` },
  { q: `<p><b>3.</b> Find (a) the coefficient of <i>x</i>² in the expansion of (3 − 2<i>x</i>)⁵, (b) the coefficient of <i>x</i>³ in (2 + <i>x</i>)⁶.</p>`,
    a: `<p>(a) C(5,2) × 3³ × (−2)² = 10 × 27 × 4 = <b>1080</b>. (b) C(6,3) × 2³ = 20 × 8 = <b>160</b>.</p>` },
  { q: `<p><b>4.</b> Prove by induction that 1² + 2² + … + <i>n</i>² = <i>n</i>(<i>n</i> + 1)(2<i>n</i> + 1)/6 for all positive integers <i>n</i>.</p>`,
    a: `<p><em>Base</em> <i>n</i> = 1: left side 1, right side 1 × 2 × 3/6 = 1 ✓. <em>Assume</em> true for <i>n</i> = <i>k</i>. Then 1² + … + (<i>k</i> + 1)² = <i>k</i>(<i>k</i> + 1)(2<i>k</i> + 1)/6 + (<i>k</i> + 1)² = (<i>k</i> + 1)[<i>k</i>(2<i>k</i> + 1) + 6(<i>k</i> + 1)]/6 = (<i>k</i> + 1)(2<i>k</i>² + 7<i>k</i> + 6)/6 = (<i>k</i> + 1)(<i>k</i> + 2)(2<i>k</i> + 3)/6, which is the formula with <i>n</i> = <i>k</i> + 1. So true for <i>k</i> + 1 whenever true for <i>k</i>; with the base case, true for all <i>n</i> ≥ 1. ∎</p>` },
  { q: `<p><b>5.</b> Prove by induction that 7<sup><i>n</i></sup> − 1 is divisible by 6 for every positive integer <i>n</i>.</p>`,
    a: `<p><em>Base</em> <i>n</i> = 1: 7 − 1 = 6 ✓. <em>Assume</em> 7<sup><i>k</i></sup> − 1 = 6<i>m</i> for some integer <i>m</i>. Then 7<sup><i>k</i>+1</sup> − 1 = 7(7<sup><i>k</i></sup> − 1) + 6 = 7 × 6<i>m</i> + 6 = 6(7<i>m</i> + 1), a multiple of 6. So true for <i>k</i> + 1; by induction true for all <i>n</i> ≥ 1. ∎</p>` }
  ]
},
fr: {
  title: 'Développement binomial de (1 + x)ⁿ et raisonnement par récurrence', level: 'A level · Mathématiques pures',
  observe: `<p>Choisissez <i>n</i> et <i>x</i>. Les barres sont les termes C(<i>n</i>, <i>k</i>)<i>x</i><sup><i>k</i></sup>, les nombres en dessous sont les coefficients. Diminuez « termes conservés » et comparez la somme partielle à la valeur exacte de (1 + <i>x</i>)<sup><i>n</i></sup>. Essayez un petit <i>x</i> comme 0,05, puis des valeurs plus grandes.</p>`,
  conjecture: `<ul><li>Observez les lignes de coefficients pour <i>n</i> = 1, 2, 3, 4, 5. Comment chaque ligne se construit-elle à partir de la précédente ?</li><li>Pourquoi garder peu de termes suffit-il quand <i>x</i> est petit ?</li><li>Peut-on être sûr que la régularité vaut pour <i>tout</i> <i>n</i> ? Quel type de preuve permet de l’affirmer ?</li></ul>`,
  formalise: `<div class="thm"><p><b>Formule du binôme.</b> Pour tout entier <i>n</i> ≥ 1, (1 + <i>x</i>)<sup><i>n</i></sup> = Σ<sub><i>k</i>=0</sub><sup><i>n</i></sup> C(<i>n</i>, <i>k</i>) <i>x</i><sup><i>k</i></sup>, où C(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!). On en déduit (<i>a</i> + <i>b</i>)<sup><i>n</i></sup> = Σ C(<i>n</i>, <i>k</i>) <i>a</i><sup><i>n</i>−<i>k</i></sup><i>b</i><sup><i>k</i></sup>.</p></div>
<p><b>Preuve par récurrence.</b> <em>Structure :</em> (1) vérifier l’énoncé pour <i>n</i> = 1 ; (2) le supposer pour <i>n</i> = <i>m</i> et le démontrer pour <i>m</i> + 1 ; (3) conclure qu’il vaut pour tout entier <i>n</i> ≥ 1.</p>
<p><em>Règle de Pascal :</em> C(<i>m</i>, <i>k</i>) + C(<i>m</i>, <i>k</i> − 1) = <i>m</i>!/(<i>k</i>!(<i>m</i> − <i>k</i>)!) + <i>m</i>!/((<i>k</i> − 1)!(<i>m</i> − <i>k</i> + 1)!) = <i>m</i>!((<i>m</i> − <i>k</i> + 1) + <i>k</i>)/(<i>k</i>!(<i>m</i> − <i>k</i> + 1)!) = (<i>m</i> + 1)!/(<i>k</i>!(<i>m</i> + 1 − <i>k</i>)!) = C(<i>m</i> + 1, <i>k</i>).</p>
<p><em>Initialisation :</em> (1 + <i>x</i>)¹ = 1 + <i>x</i> = C(1,0) + C(1,1)<i>x</i> ✓. <em>Hérédité :</em> supposons (1 + <i>x</i>)<sup><i>m</i></sup> = Σ C(<i>m</i>, <i>k</i>)<i>x</i><sup><i>k</i></sup>. Alors (1 + <i>x</i>)<sup><i>m</i>+1</sup> = (1 + <i>x</i>) Σ C(<i>m</i>, <i>k</i>)<i>x</i><sup><i>k</i></sup>. Le coefficient de <i>x</i><sup><i>k</i></sup> est C(<i>m</i>, <i>k</i>) (venant du 1) plus C(<i>m</i>, <i>k</i> − 1) (venant du <i>x</i>), soit C(<i>m</i> + 1, <i>k</i>) d’après la règle de Pascal. L’énoncé est donc vrai pour <i>m</i> + 1. Par récurrence, il est vrai pour tout <i>n</i> ≥ 1. ∎</p>
<p><b>Usage.</b> Pour |<i>x</i>| petit, (1 + <i>x</i>)<sup><i>n</i></sup> ≈ 1 + <i>nx</i> + <i>n</i>(<i>n</i> − 1)<i>x</i>²/2, car les puissances supérieures de <i>x</i> sont bien plus petites. Les autres preuves par récurrence suivent la même structure en trois temps (voir les exercices).</p>`,
  practice: [
  { q: `<p><b>1.</b> Développer (1 + 2<i>x</i>)⁵ jusqu’au terme en <i>x</i>³ inclus.</p>`,
    a: `<p>On remplace <i>x</i> par 2<i>x</i> dans 1 + 5<i>x</i> + 10<i>x</i>² + 10<i>x</i>³ + … : 1 + 5(2<i>x</i>) + 10(2<i>x</i>)² + 10(2<i>x</i>)³ = <b>1 + 10<i>x</i> + 40<i>x</i>² + 80<i>x</i>³ + …</b></p>` },
  { q: `<p><b>2.</b> Utiliser les quatre premiers termes du développement de (1 + 0,02)⁸ pour estimer 1,02⁸, à 4 chiffres significatifs.</p>`,
    a: `<p>1 + 8(0,02) + 28(0,02)² + 56(0,02)³ = 1 + 0,16 + 0,0112 + 0,000448 = 1,171648 ≈ <b>1,172</b>. (La valeur exacte est 1,17166 : l’estimation est très proche.)</p>` },
  { q: `<p><b>3.</b> Trouver (a) le coefficient de <i>x</i>² dans le développement de (3 − 2<i>x</i>)⁵, (b) le coefficient de <i>x</i>³ dans (2 + <i>x</i>)⁶.</p>`,
    a: `<p>(a) C(5,2) × 3³ × (−2)² = 10 × 27 × 4 = <b>1080</b>. (b) C(6,3) × 2³ = 20 × 8 = <b>160</b>.</p>` },
  { q: `<p><b>4.</b> Démontrer par récurrence que 1² + 2² + … + <i>n</i>² = <i>n</i>(<i>n</i> + 1)(2<i>n</i> + 1)/6 pour tout entier <i>n</i> ≥ 1.</p>`,
    a: `<p><em>Initialisation</em> <i>n</i> = 1 : membre de gauche 1, membre de droite 1 × 2 × 3/6 = 1 ✓. <em>Hérédité :</em> supposons vrai pour <i>n</i> = <i>k</i>. Alors 1² + … + (<i>k</i> + 1)² = <i>k</i>(<i>k</i> + 1)(2<i>k</i> + 1)/6 + (<i>k</i> + 1)² = (<i>k</i> + 1)[<i>k</i>(2<i>k</i> + 1) + 6(<i>k</i> + 1)]/6 = (<i>k</i> + 1)(2<i>k</i>² + 7<i>k</i> + 6)/6 = (<i>k</i> + 1)(<i>k</i> + 2)(2<i>k</i> + 3)/6, c’est la formule pour <i>n</i> = <i>k</i> + 1. Donc vrai pour <i>k</i> + 1 dès que vrai pour <i>k</i> ; avec l’initialisation, vrai pour tout <i>n</i> ≥ 1. ∎</p>` },
  { q: `<p><b>5.</b> Démontrer par récurrence que 7<sup><i>n</i></sup> − 1 est divisible par 6 pour tout entier <i>n</i> ≥ 1.</p>`,
    a: `<p><em>Initialisation</em> <i>n</i> = 1 : 7 − 1 = 6 ✓. <em>Hérédité :</em> supposons 7<sup><i>k</i></sup> − 1 = 6<i>m</i> avec <i>m</i> entier. Alors 7<sup><i>k</i>+1</sup> − 1 = 7(7<sup><i>k</i></sup> − 1) + 6 = 7 × 6<i>m</i> + 6 = 6(7<i>m</i> + 1), multiple de 6. Donc vrai pour <i>k</i> + 1 ; par récurrence, vrai pour tout <i>n</i> ≥ 1. ∎</p>` }
  ]
} }
];
