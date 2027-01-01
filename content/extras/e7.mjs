export default {
  'universite/limite-derivee': {
    fr: {
      example: `<p><b>Méthode : borner le facteur gênant</b> pour trouver $\\delta$ en fonction de $\\varepsilon$.</p>
<p>Montrons que $\\lim_{h\\to 0}(h^{2}+4h)=0$.</p>
<ol>
<li>On calcule l’écart : $|h^{2}+4h-0|=|h|\\,|h+4|$. Le facteur $|h+4|$ dépend de $h$, or $\\delta$ ne doit dépendre que de $\\varepsilon$.</li>
<li>On impose d’abord $|h|\\lt 1$ : alors $|h+4|\\le 5$, donc l’écart est $\\le 5|h|$.</li>
<li>Pour que $5|h|\\lt \\varepsilon$, il suffit $|h|\\lt \\frac{\\varepsilon}{5}$. On garde les deux conditions : $\\delta=\\min\\left(1,\\frac{\\varepsilon}{5}\\right)$.</li>
</ol>
<p>Si $0\\lt |h|\\lt \\delta$, alors $|h^{2}+4h|\\le 5|h|\\lt \\varepsilon$. ∎</p>
<p><b>Contrôle :</b> pour $\\varepsilon=0{,}5$, $\\delta=0{,}1$ ; avec $h=0{,}1$ on trouve $0{,}01+0{,}4=0{,}41\\lt 0{,}5$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Prendre $\\delta=\\frac{\\varepsilon}{|h+4|}$ → $\\delta$ dépend de $h$, ce n’est plus un choix fait avant $h$ → ✅ borner $|h+4|\\le 5$ avec $|h|\\lt 1$ et prendre $\\delta=\\min\\left(1,\\frac{\\varepsilon}{5}\\right)$.</li>
<li>❌ Garder seulement $\\delta=\\frac{\\varepsilon}{5}$ pour $\\varepsilon=10$ → $\\delta=2$ et $h=1{,}9$ donne $3{,}61+7{,}6=11{,}21\\gt 10$, la borne $|h+4|\\le 5$ n’est plus valable → ✅ ajouter la condition $\\delta\\le 1$.</li>
<li>❌ « $f$ est continue en 0, donc dérivable » → $|x|$ est continue en 0 mais $\\frac{|h|}{h}$ vaut $1$ ou $-1$ et n’a pas de limite → ✅ dérivable ⇒ continue, jamais l’inverse.</li>
</ul>`,
      recap: `<ul>
<li>$\\lim_{h\\to 0}g(h)=L$ : pour tout $\\varepsilon\\gt 0$ il existe $\\delta\\gt 0$ tel que $0\\lt |h|\\lt\\delta\\Rightarrow |g(h)-L|\\lt\\varepsilon$.</li>
<li>$f^{\\prime}(a)$ est la limite de $\\frac{f(a+h)-f(a)}{h}$ quand $h\\to 0$.</li>
<li>Méthode : calculer $|g(h)-L|$, le factoriser par $|h|$, borner l’autre facteur avec $|h|\\lt 1$, puis $\\delta=\\min(1,\\dots)$.</li>
<li>Dérivable en $a$ ⇒ continue en $a$ ; la réciproque est fausse ($|x|$ en 0).</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : ataovy voafetra ny singa manelingelina</b> mba hahitana ny $\\delta$ arakaraka ny $\\varepsilon$.</p>
<p>Asehoy fa $\\lim_{h\\to 0}(h^{2}+4h)=0$.</p>
<ol>
<li>Kajy ny elanelana : $|h^{2}+4h-0|=|h|\\,|h+4|$. Miankina amin’ny $h$ ny $|h+4|$, nefa ny $\\delta$ dia tsy tokony miankina afa-tsy amin’ny $\\varepsilon$.</li>
<li>Asio fepetra aloha $|h|\\lt 1$ : dia $|h+4|\\le 5$, ka ny elanelana dia $\\le 5|h|$.</li>
<li>Mba ho $5|h|\\lt \\varepsilon$, ampy ny $|h|\\lt \\frac{\\varepsilon}{5}$. Tazonina ny fepetra roa : $\\delta=\\min\\left(1,\\frac{\\varepsilon}{5}\\right)$.</li>
</ol>
<p>Raha $0\\lt |h|\\lt \\delta$, dia $|h^{2}+4h|\\le 5|h|\\lt \\varepsilon$. ∎</p>
<p><b>Fanamarinana :</b> ho an’ny $\\varepsilon=0{,}5$, $\\delta=0{,}1$ ; amin’ny $h=0{,}1$ dia $0{,}01+0{,}4=0{,}41\\lt 0{,}5$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Maka $\\delta=\\frac{\\varepsilon}{|h+4|}$ → miankina amin’ny $h$ ny $\\delta$, tsy azo atao izany → ✅ ataovy voafetra ny $|h+4|\\le 5$ amin’ny $|h|\\lt 1$, ary alao $\\delta=\\min\\left(1,\\frac{\\varepsilon}{5}\\right)$.</li>
<li>❌ Mitazona $\\delta=\\frac{\\varepsilon}{5}$ ihany ho an’ny $\\varepsilon=10$ → $\\delta=2$ ary $h=1{,}9$ dia manome $3{,}61+7{,}6=11{,}21\\gt 10$ → ✅ ampio ny fepetra $\\delta\\le 1$.</li>
<li>❌ « Continue ao amin’ny 0 ny $f$, ka derivable » → $|x|$ dia continue ao amin’ny 0, nefa $\\frac{|h|}{h}$ dia 1 na $-1$ ka tsy manana limite → ✅ derivable ⇒ continue, fa tsy ny mifamadika.</li>
</ul>`,
      recap: `<ul>
<li>$\\lim_{h\\to 0}g(h)=L$ : ho an’ny $\\varepsilon\\gt 0$ rehetra misy $\\delta\\gt 0$ ka $0\\lt |h|\\lt\\delta\\Rightarrow |g(h)-L|\\lt\\varepsilon$.</li>
<li>$f^{\\prime}(a)$ dia ny limite an’ny $\\frac{f(a+h)-f(a)}{h}$ rehefa $h\\to 0$.</li>
<li>Fomba : kajy ny $|g(h)-L|$, ataovy $|h|$ ny singa iray, ampifetrano ny singa faharoa amin’ny $|h|\\lt 1$, dia $\\delta=\\min(1,\\dots)$.</li>
<li>Derivable ao amin’ny $a$ ⇒ continue ao amin’ny $a$ ; diso ny mifamadika ($|x|$ ao amin’ny 0).</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: bound the awkward factor</b> to find $\\delta$ in terms of $\\varepsilon$.</p>
<p>Let us show that $\\lim_{h\\to 0}(h^{2}+4h)=0$.</p>
<ol>
<li>Compute the gap: $|h^{2}+4h-0|=|h|\\,|h+4|$. The factor $|h+4|$ depends on $h$, but $\\delta$ may only depend on $\\varepsilon$.</li>
<li>First require $|h|\\lt 1$: then $|h+4|\\le 5$, so the gap is $\\le 5|h|$.</li>
<li>To get $5|h|\\lt \\varepsilon$ it is enough that $|h|\\lt \\frac{\\varepsilon}{5}$. Keep both conditions: $\\delta=\\min\\left(1,\\frac{\\varepsilon}{5}\\right)$.</li>
</ol>
<p>If $0\\lt |h|\\lt \\delta$, then $|h^{2}+4h|\\le 5|h|\\lt \\varepsilon$. ∎</p>
<p><b>Check:</b> for $\\varepsilon=0.5$, $\\delta=0.1$; with $h=0.1$ we get $0.01+0.4=0.41\\lt 0.5$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Taking $\\delta=\\frac{\\varepsilon}{|h+4|}$ → $\\delta$ depends on $h$, but it must be chosen before $h$ → ✅ bound $|h+4|\\le 5$ using $|h|\\lt 1$ and take $\\delta=\\min\\left(1,\\frac{\\varepsilon}{5}\\right)$.</li>
<li>❌ Keeping only $\\delta=\\frac{\\varepsilon}{5}$ when $\\varepsilon=10$ → $\\delta=2$ and $h=1.9$ gives $3.61+7.6=11.21\\gt 10$, the bound $|h+4|\\le 5$ no longer holds → ✅ add the condition $\\delta\\le 1$.</li>
<li>❌ "$f$ is continuous at 0, so it is differentiable" → $|x|$ is continuous at 0 but $\\frac{|h|}{h}$ is $1$ or $-1$ and has no limit → ✅ differentiable ⇒ continuous, never the converse.</li>
</ul>`,
      recap: `<ul>
<li>$\\lim_{h\\to 0}g(h)=L$: for every $\\varepsilon\\gt 0$ there is $\\delta\\gt 0$ such that $0\\lt |h|\\lt\\delta\\Rightarrow |g(h)-L|\\lt\\varepsilon$.</li>
<li>$f^{\\prime}(a)$ is the limit of $\\frac{f(a+h)-f(a)}{h}$ as $h\\to 0$.</li>
<li>Method: compute $|g(h)-L|$, factor out $|h|$, bound the other factor using $|h|\\lt 1$, then $\\delta=\\min(1,\\dots)$.</li>
<li>Differentiable at $a$ ⇒ continuous at $a$; the converse is false ($|x|$ at 0).</li>
</ul>`,
    },
  },

  'francais/equations-differentielles-ay-b': {
    fr: {
      example: `<p><b>Méthode : équilibre, puis $C\\mathrm{e}^{ax}$ et condition initiale.</b></p>
<p>Résoudre $y'=-4y+12$ avec $y(0)=7$.</p>
<ol>
<li>Ici $a=-4$ et $b=12$. Les solutions sont $y=C\\mathrm{e}^{ax}-\\frac{b}{a}$ : on cherche d’abord la solution constante (l’équilibre), qui annule $y'$ : $-\\frac{12}{-4}=3$.</li>
<li>Donc $y=C\\mathrm{e}^{-4x}+3$.</li>
<li>On utilise la condition initiale <b>dans cette formule complète</b> : $y(0)=C+3=7$, d’où $C=4$.</li>
</ol>
$$y(x)=4\\mathrm{e}^{-4x}+3.$$
<p><b>Contrôle :</b> $y'=-16\\mathrm{e}^{-4x}$ et $-4y+12=-16\\mathrm{e}^{-4x}-12+12$ ✓ ; $y(0)=4+3=7$ ✓. Comme $a\\lt 0$, $y\\to 3$ en $+\\infty$.</p>`,
      mistakes: `<ul>
<li>❌ « Les solutions de $y'=-4y+12$ sont $C\\mathrm{e}^{-4x}+12$ » → on a recopié $b$ au lieu de l’équilibre ; avec $C=0$, $y=12$ donnerait $y'=0\\neq -48+12$ → ✅ l’équilibre est $-\\frac{b}{a}=3$.</li>
<li>❌ « L’équilibre de $y'=2y+6$ est $\\frac{b}{a}=3$ » → pour $y=3$, $2y+6=12\\neq 0$ → ✅ $-\\frac{b}{a}=-3$ (vérifier : $2\\times(-3)+6=0$).</li>
<li>❌ Écrire $C=y(0)=7$ dans $y=C\\mathrm{e}^{-4x}+3$ → on oublie le $+3$ au moment $x=0$ → ✅ $C+3=7$, donc $C=4$.</li>
</ul>`,
      recap: `<ul>
<li>$y'=ay$ : $y=C\\mathrm{e}^{ax}$ ; $y'=ay+b$ ($a\\neq 0$) : $y=C\\mathrm{e}^{ax}-\\frac{b}{a}$.</li>
<li>La constante $-\\frac{b}{a}$ est l’équilibre : elle annule $ay+b$.</li>
<li>Une condition $y(x_0)=y_0$ détermine $C$ de façon unique : la remplacer dans la formule complète.</li>
<li>Si $a\\lt 0$, les solutions tendent vers l’équilibre ; si $a\\gt 0$, elles s’en éloignent.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: find the equilibrium, then $C\\mathrm{e}^{ax}$, then the initial condition.</b></p>
<p>Solve $y'=-4y+12$ with $y(0)=7$.</p>
<ol>
<li>Here $a=-4$ and $b=12$. The solutions are $y=C\\mathrm{e}^{ax}-\\frac{b}{a}$: first find the constant solution (the equilibrium), which makes $y'=0$: $-\\frac{12}{-4}=3$.</li>
<li>So $y=C\\mathrm{e}^{-4x}+3$.</li>
<li>Use the initial condition <b>in this full formula</b>: $y(0)=C+3=7$, so $C=4$.</li>
</ol>
$$y(x)=4\\mathrm{e}^{-4x}+3.$$
<p><b>Check:</b> $y'=-16\\mathrm{e}^{-4x}$ and $-4y+12=-16\\mathrm{e}^{-4x}-12+12$ ✓; $y(0)=4+3=7$ ✓. Since $a\\lt 0$, $y\\to 3$ as $x\\to+\\infty$.</p>`,
      mistakes: `<ul>
<li>❌ "The solutions of $y'=-4y+12$ are $C\\mathrm{e}^{-4x}+12$" → $b$ was copied instead of the equilibrium; with $C=0$, $y=12$ would give $y'=0\\neq -48+12$ → ✅ the equilibrium is $-\\frac{b}{a}=3$.</li>
<li>❌ "The equilibrium of $y'=2y+6$ is $\\frac{b}{a}=3$" → for $y=3$, $2y+6=12\\neq 0$ → ✅ $-\\frac{b}{a}=-3$ (check: $2\\times(-3)+6=0$).</li>
<li>❌ Writing $C=y(0)=7$ in $y=C\\mathrm{e}^{-4x}+3$ → the $+3$ is forgotten at $x=0$ → ✅ $C+3=7$, so $C=4$.</li>
</ul>`,
      recap: `<ul>
<li>$y'=ay$: $y=C\\mathrm{e}^{ax}$; $y'=ay+b$ ($a\\neq 0$): $y=C\\mathrm{e}^{ax}-\\frac{b}{a}$.</li>
<li>The constant $-\\frac{b}{a}$ is the equilibrium: it makes $ay+b$ zero.</li>
<li>A condition $y(x_0)=y_0$ fixes $C$ uniquely: substitute it in the full formula.</li>
<li>If $a\\lt 0$ solutions approach the equilibrium; if $a\\gt 0$ they move away from it.</li>
</ul>`,
    },
  },

  'ib/ib-sequences': {
    fr: {
      example: `<p><b>Méthode : somme d’une suite géométrique, puis équation en $2^{n}$.</b></p>
<p>On considère $3+6+12+\\dots$ Combien de termes faut-il pour obtenir une somme égale à $765$ ?</p>
<ol>
<li>Le rapport entre deux termes consécutifs est constant : $r=\\frac{6}{3}=2$, et $u_{1}=3$. La suite est géométrique.</li>
<li>On utilise $S_{n}=\\frac{u_{1}(1-r^{n})}{1-r}$ (car $r\\neq 1$) : $S_{n}=\\frac{3(1-2^{n})}{1-2}=3(2^{n}-1)$.</li>
<li>On écrit $3(2^{n}-1)=765$, donc $2^{n}-1=255$ et $2^{n}=256$.</li>
<li>Comme $256=2^{8}$, $n=8$ (sinon, avec les logarithmes : $n=\\frac{\\ln 256}{\\ln 2}$).</li>
</ol>
<p><b>Contrôle :</b> $3+6+12+24+48+96+192+384=765$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $u_{n}=3\\times 2^{n}$ → avec $n=1$ cela donne $6$, or $u_{1}=3$ → ✅ $u_{n}=u_{1}r^{n-1}=3\\times 2^{n-1}$.</li>
<li>❌ $S_{\\infty}=\\frac{3}{1-2}=-3$ pour $3+6+12+\\dots$ → la somme est infinie, la formule ne vaut que si $\\lvert r\\rvert\\lt 1$ → ✅ utiliser $S_{\\infty}=\\frac{u_{1}}{1-r}$ seulement avec $\\lvert r\\rvert\\lt 1$ (par exemple $12+6+3+\\dots$).</li>
<li>❌ Pour $5, 8, 11,\\dots, 50$ : $n=\\frac{50-5}{3}=15$ → on a compté les pas, pas les termes → ✅ $n=\\frac{50-5}{3}+1=16$.</li>
</ul>`,
      recap: `<ul>
<li>Arithmétique : $u_{n}=u_{1}+(n-1)d$ et $S_{n}=\\frac{n}{2}(u_{1}+u_{n})$.</li>
<li>Géométrique : $u_{n}=u_{1}r^{n-1}$ et $S_{n}=\\frac{u_{1}(1-r^{n})}{1-r}$ pour $r\\neq 1$.</li>
<li>Si $\\lvert r\\rvert\\lt 1$ : $S_{\\infty}=\\frac{u_{1}}{1-r}$ ; sinon la somme infinie n’existe pas.</li>
<li>Pour trouver $n$ dans $r^{n}=c$, utiliser les logarithmes ; compter les termes avec « $+1$ ».</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: sum of a geometric sequence, then an equation in $2^{n}$.</b></p>
<p>Consider $3+6+12+\\dots$ How many terms are needed for the sum to equal $765$?</p>
<ol>
<li>Consecutive terms have a constant ratio: $r=\\frac{6}{3}=2$, and $u_{1}=3$. The sequence is geometric.</li>
<li>Use $S_{n}=\\frac{u_{1}(1-r^{n})}{1-r}$ (since $r\\neq 1$): $S_{n}=\\frac{3(1-2^{n})}{1-2}=3(2^{n}-1)$.</li>
<li>Set $3(2^{n}-1)=765$, so $2^{n}-1=255$ and $2^{n}=256$.</li>
<li>Since $256=2^{8}$, $n=8$ (otherwise, with logarithms: $n=\\frac{\\ln 256}{\\ln 2}$).</li>
</ol>
<p><b>Check:</b> $3+6+12+24+48+96+192+384=765$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $u_{n}=3\\times 2^{n}$ → for $n=1$ this gives $6$, but $u_{1}=3$ → ✅ $u_{n}=u_{1}r^{n-1}=3\\times 2^{n-1}$.</li>
<li>❌ $S_{\\infty}=\\frac{3}{1-2}=-3$ for $3+6+12+\\dots$ → the sum grows without bound; the formula only works when $\\lvert r\\rvert\\lt 1$ → ✅ use $S_{\\infty}=\\frac{u_{1}}{1-r}$ only if $\\lvert r\\rvert\\lt 1$ (for example $12+6+3+\\dots$).</li>
<li>❌ For $5, 8, 11,\\dots, 50$: $n=\\frac{50-5}{3}=15$ → this counts the steps, not the terms → ✅ $n=\\frac{50-5}{3}+1=16$.</li>
</ul>`,
      recap: `<ul>
<li>Arithmetic: $u_{n}=u_{1}+(n-1)d$ and $S_{n}=\\frac{n}{2}(u_{1}+u_{n})$.</li>
<li>Geometric: $u_{n}=u_{1}r^{n-1}$ and $S_{n}=\\frac{u_{1}(1-r^{n})}{1-r}$ for $r\\neq 1$.</li>
<li>If $\\lvert r\\rvert\\lt 1$: $S_{\\infty}=\\frac{u_{1}}{1-r}$; otherwise the infinite sum does not exist.</li>
<li>To find $n$ in $r^{n}=c$, use logarithms; count terms with a "$+1$".</li>
</ul>`,
    },
  },

  'olympiade/cauchy-schwarz-rearrangement': {
    fr: {
      example: `<p><b>Méthode : Cauchy–Schwarz avec les coefficients de la contrainte.</b></p>
<p>Minimiser $x^{2}+y^{2}$ sous la contrainte $2x+y=10$.</p>
<ol>
<li>La contrainte contient $2x+y$, produit scalaire de $(x,y)$ et $(2,1)$. On applique Cauchy–Schwarz à ces deux suites, pour faire apparaître $x^{2}+y^{2}$ :</li>
</ol>
$$\\begin{aligned}(2x+y)^{2}&\\le (x^{2}+y^{2})(2^{2}+1^{2})\\\\100&\\le 5\\,(x^{2}+y^{2}).\\end{aligned}$$
<ol start="2">
<li>Donc $x^{2}+y^{2}\\ge 20$.</li>
<li>Égalité si et seulement si $(x,y)$ est proportionnel à $(2,1)$ : $(x,y)=t(2,1)$. Alors $2x+y=5t=10$, donc $t=2$ et $(x,y)=(4,2)$.</li>
</ol>
<p><b>Contrôle :</b> $2\\times 4+2=10$ ✓ et $16+4=20$ : le minimum $20$ est bien atteint.</p>`,
      mistakes: `<ul>
<li>❌ $(2x+y)^{2}\\le (x^{2}+y^{2})+(4+1)$ → on a additionné au lieu de multiplier les deux sommes de carrés ; avec $x=y=1$ : $9\\le 7$ est faux → ✅ $(2x+y)^{2}\\le (x^{2}+y^{2})(4+1)$.</li>
<li>❌ « L’égalité a lieu pour $x=y$ » → l’égalité demande des suites proportionnelles, ici à $(2,1)$ ; $x=y=\\frac{10}{3}$ donne $\\frac{200}{9}\\approx 22{,}2\\gt 20$ → ✅ $(x,y)=(4,2)$.</li>
<li>❌ Réarrangement : le maximum de $a_{1}b_{\\sigma(1)}+\\dots$ avec $(1,2,3)$ et $(4,5,6)$ est $1\\times 6+2\\times 5+3\\times 4=28$ → c’est le minimum (ordres opposés) → ✅ maximum $1\\times 4+2\\times 5+3\\times 6=32$ (même ordre).</li>
</ul>`,
      recap: `<ul>
<li>$\\left(\\sum a_{i}b_{i}\\right)^{2}\\le\\left(\\sum a_{i}^{2}\\right)\\left(\\sum b_{i}^{2}\\right)$ : un <b>produit</b> de deux sommes de carrés.</li>
<li>Égalité si et seulement si les suites sont proportionnelles.</li>
<li>Méthode : repérer le produit scalaire dans la contrainte, choisir l’autre suite, puis vérifier que l’égalité est atteignable.</li>
<li>Réarrangement : même ordre ⇒ somme maximale ; ordres opposés ⇒ somme minimale.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: Cauchy–Schwarz with the coefficients of the constraint.</b></p>
<p>Minimise $x^{2}+y^{2}$ subject to $2x+y=10$.</p>
<ol>
<li>The constraint contains $2x+y$, the dot product of $(x,y)$ and $(2,1)$. Apply Cauchy–Schwarz to these two sequences so that $x^{2}+y^{2}$ appears:</li>
</ol>
$$\\begin{aligned}(2x+y)^{2}&\\le (x^{2}+y^{2})(2^{2}+1^{2})\\\\100&\\le 5\\,(x^{2}+y^{2}).\\end{aligned}$$
<ol start="2">
<li>Hence $x^{2}+y^{2}\\ge 20$.</li>
<li>Equality holds if and only if $(x,y)$ is proportional to $(2,1)$: $(x,y)=t(2,1)$. Then $2x+y=5t=10$, so $t=2$ and $(x,y)=(4,2)$.</li>
</ol>
<p><b>Check:</b> $2\\times 4+2=10$ ✓ and $16+4=20$: the minimum $20$ is attained.</p>`,
      mistakes: `<ul>
<li>❌ $(2x+y)^{2}\\le (x^{2}+y^{2})+(4+1)$ → the two sums of squares were added instead of multiplied; with $x=y=1$: $9\\le 7$ is false → ✅ $(2x+y)^{2}\\le (x^{2}+y^{2})(4+1)$.</li>
<li>❌ "Equality holds when $x=y$" → equality needs proportional sequences, here proportional to $(2,1)$; $x=y=\\frac{10}{3}$ gives $\\frac{200}{9}\\approx 22.2\\gt 20$ → ✅ $(x,y)=(4,2)$.</li>
<li>❌ Rearrangement: the maximum of $a_{1}b_{\\sigma(1)}+\\dots$ with $(1,2,3)$ and $(4,5,6)$ is $1\\times 6+2\\times 5+3\\times 4=28$ → that is the minimum (opposite orders) → ✅ maximum $1\\times 4+2\\times 5+3\\times 6=32$ (same order).</li>
</ul>`,
      recap: `<ul>
<li>$\\left(\\sum a_{i}b_{i}\\right)^{2}\\le\\left(\\sum a_{i}^{2}\\right)\\left(\\sum b_{i}^{2}\\right)$: a <b>product</b> of two sums of squares.</li>
<li>Equality if and only if the sequences are proportional.</li>
<li>Method: spot the dot product in the constraint, choose the other sequence, then check that equality can be reached.</li>
<li>Rearrangement: same order ⇒ largest sum; opposite orders ⇒ smallest sum.</li>
</ul>`,
    },
  },

  'pearson/pearson-indices-surds-logs': {
    fr: {
      example: `<p><b>Méthode : prendre un logarithme des deux côtés</b> pour faire descendre l’inconnue de l’exposant.</p>
<p>Résoudre $5^{2x-1}=7$ (3 chiffres significatifs).</p>
<ol>
<li>On ne peut pas écrire $7$ comme une puissance simple de $5$, donc on passe à la définition du logarithme : $2x-1=\\log_{5}7$.</li>
<li>Calculatrice, avec le changement de base : $\\log_{5}7=\\dfrac{\\ln 7}{\\ln 5}=\\dfrac{1{,}9459}{1{,}6094}=1{,}2091\\ldots$</li>
<li>On isole $x$ : $2x=2{,}2091\\ldots$, donc $x=1{,}1045\\ldots\\approx$ <b>1,10</b>.</li>
</ol>
<p><b>Contrôle :</b> $5^{2\\times 1{,}1045-1}=5^{1{,}2090}\\approx 7{,}00$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\sqrt{9+16}=\\sqrt{9}+\\sqrt{16}=7$ → la racine ne se distribue pas sur une somme ; $\\sqrt{25}=5$ → ✅ $\\sqrt{ab}=\\sqrt{a}\\sqrt{b}$ pour un produit seulement.</li>
<li>❌ $\\log_{2}(8+8)=\\log_{2}8+\\log_{2}8=6$ → la règle concerne le produit ; $\\log_{2}16=4$ → ✅ $\\log_{a}(xy)=\\log_{a}x+\\log_{a}y$, et $\\log_{2}(8\\times 8)=6$.</li>
<li>❌ $2^{-3}=-8$ → l’exposant négatif donne l’inverse, pas l’opposé → ✅ $2^{-3}=\\dfrac{1}{2^{3}}=\\dfrac{1}{8}$.</li>
</ul>`,
      recap: `<ul>
<li>$a^{m}a^{n}=a^{m+n}$, $(a^{m})^{n}=a^{mn}$, $a^{0}=1$, $a^{-n}=\\frac{1}{a^{n}}$.</li>
<li>$\\sqrt{ab}=\\sqrt{a}\\sqrt{b}$ ; simplifier en extrayant le plus grand carré ; rationaliser avec $(p+\\sqrt{q})(p-\\sqrt{q})=p^{2}-q$.</li>
<li>$\\log_{a}x=y\\iff a^{y}=x$ ; $\\log_{a}(xy)=\\log_{a}x+\\log_{a}y$ ; $\\log_{a}(x^{k})=k\\log_{a}x$.</li>
<li>Équation $a^{f(x)}=c$ : même base si possible, sinon logarithme des deux côtés.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: take a logarithm</b> to bring the unknown down from the exponent.</p>
<p>Solve $5^{2x-1}=7$ (3 significant figures).</p>
<ol>
<li>We cannot write $7$ as a simple power of $5$, so we use the definition of a logarithm: $2x-1=\\log_{5}7$.</li>
<li>Use the change of base on a calculator: $\\log_{5}7=\\dfrac{\\ln 7}{\\ln 5}=\\dfrac{1.9459}{1.6094}=1.2091\\ldots$</li>
<li>Isolate $x$: $2x=2.2091\\ldots$, so $x=1.1045\\ldots\\approx$ <b>1.10</b>.</li>
</ol>
<p><b>Check:</b> $5^{2\\times 1.1045-1}=5^{1.2090}\\approx 7.00$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\sqrt{9+16}=\\sqrt{9}+\\sqrt{16}=7$ → a root does not split over a sum; $\\sqrt{25}=5$ → ✅ $\\sqrt{ab}=\\sqrt{a}\\sqrt{b}$ for a product only.</li>
<li>❌ $\\log_{2}(8+8)=\\log_{2}8+\\log_{2}8=6$ → the rule is for a product; $\\log_{2}16=4$ → ✅ $\\log_{a}(xy)=\\log_{a}x+\\log_{a}y$, and $\\log_{2}(8\\times 8)=6$.</li>
<li>❌ $2^{-3}=-8$ → a negative exponent gives the reciprocal, not the negative → ✅ $2^{-3}=\\dfrac{1}{2^{3}}=\\dfrac{1}{8}$.</li>
</ul>`,
      recap: `<ul>
<li>$a^{m}a^{n}=a^{m+n}$, $(a^{m})^{n}=a^{mn}$, $a^{0}=1$, $a^{-n}=\\frac{1}{a^{n}}$.</li>
<li>$\\sqrt{ab}=\\sqrt{a}\\sqrt{b}$; simplify by taking out the largest square; rationalise with $(p+\\sqrt{q})(p-\\sqrt{q})=p^{2}-q$.</li>
<li>$\\log_{a}x=y\\iff a^{y}=x$; $\\log_{a}(xy)=\\log_{a}x+\\log_{a}y$; $\\log_{a}(x^{k})=k\\log_{a}x$.</li>
<li>Equation $a^{f(x)}=c$: same base if possible, otherwise take logarithms of both sides.</li>
</ul>`,
    },
  },

  'ib/ib-differential-equations': {
    fr: {
      example: `<p><b>Méthode : séparer les variables</b>, intégrer, puis utiliser la condition initiale.</p>
<p>Résoudre $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{2x}{y}$ avec $y(0)=3$, $y\\gt 0$.</p>
<ol>
<li>On met tout ce qui contient $y$ à gauche et tout ce qui contient $x$ à droite, pour pouvoir intégrer chaque côté : $y\\,\\mathrm{d}y=2x\\,\\mathrm{d}x$.</li>
<li>On intègre, avec <b>une seule</b> constante : $\\dfrac{y^{2}}{2}=x^{2}+C$.</li>
<li>Condition initiale : $\\dfrac{9}{2}=0+C$, donc $C=\\dfrac{9}{2}$ et $y^{2}=2x^{2}+9$.</li>
<li>Comme $y\\gt 0$ : $y=\\sqrt{2x^{2}+9}$.</li>
</ol>
<p><b>Contrôle :</b> $y'=\\dfrac{4x}{2\\sqrt{2x^{2}+9}}=\\dfrac{2x}{y}$ ✓ et $y(0)=\\sqrt{9}=3$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\int y\\,\\mathrm{d}y=\\int 2x\\,\\mathrm{d}x$ donne $\\frac{y^{2}}{2}=x^{2}$ → sans constante on ne peut pas avoir $y(0)=3$ → ✅ $\\frac{y^{2}}{2}=x^{2}+C$, puis $C=\\frac{9}{2}$.</li>
<li>❌ $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{2x}{y}\\Rightarrow\\int\\mathrm{d}y=\\int\\dfrac{2x}{y}\\,\\mathrm{d}x$ → on intègre en $x$ une expression qui contient encore $y$ → ✅ d’abord multiplier par $y$ : $y\\,\\mathrm{d}y=2x\\,\\mathrm{d}x$.</li>
<li>❌ $y=\\sqrt{2x^{2}+9}=\\sqrt{2}\\,x+3$ → la racine d’une somme n’est pas la somme des racines ; en $x=1$ : $\\sqrt{11}\\approx 3{,}32$, pas $4{,}41$ → ✅ laisser $y=\\sqrt{2x^{2}+9}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\frac{\\mathrm{d}y}{\\mathrm{d}t}=ky$ a pour solution $y=y_{0}\\mathrm{e}^{kt}$ ; temps de doublement $\\frac{\\ln 2}{k}$.</li>
<li>Variables séparables : $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=f(x)g(y)$ ⇒ $\\int\\frac{\\mathrm{d}y}{g(y)}=\\int f(x)\\,\\mathrm{d}x$.</li>
<li>Une seule constante $C$, déterminée par la condition initiale.</li>
<li>Toujours vérifier en dérivant la solution trouvée.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: separate the variables</b>, integrate, then use the initial condition.</p>
<p>Solve $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{2x}{y}$ with $y(0)=3$, $y\\gt 0$.</p>
<ol>
<li>Put everything with $y$ on the left and everything with $x$ on the right, so each side can be integrated: $y\\,\\mathrm{d}y=2x\\,\\mathrm{d}x$.</li>
<li>Integrate, with <b>one</b> constant only: $\\dfrac{y^{2}}{2}=x^{2}+C$.</li>
<li>Initial condition: $\\dfrac{9}{2}=0+C$, so $C=\\dfrac{9}{2}$ and $y^{2}=2x^{2}+9$.</li>
<li>Since $y\\gt 0$: $y=\\sqrt{2x^{2}+9}$.</li>
</ol>
<p><b>Check:</b> $y'=\\dfrac{4x}{2\\sqrt{2x^{2}+9}}=\\dfrac{2x}{y}$ ✓ and $y(0)=\\sqrt{9}=3$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ $\\int y\\,\\mathrm{d}y=\\int 2x\\,\\mathrm{d}x$ gives $\\frac{y^{2}}{2}=x^{2}$ → with no constant, $y(0)=3$ is impossible → ✅ $\\frac{y^{2}}{2}=x^{2}+C$, then $C=\\frac{9}{2}$.</li>
<li>❌ $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{2x}{y}\\Rightarrow\\int\\mathrm{d}y=\\int\\dfrac{2x}{y}\\,\\mathrm{d}x$ → this integrates in $x$ an expression that still contains $y$ → ✅ first multiply by $y$: $y\\,\\mathrm{d}y=2x\\,\\mathrm{d}x$.</li>
<li>❌ $y=\\sqrt{2x^{2}+9}=\\sqrt{2}\\,x+3$ → the root of a sum is not the sum of the roots; at $x=1$: $\\sqrt{11}\\approx 3.32$, not $4.41$ → ✅ keep $y=\\sqrt{2x^{2}+9}$.</li>
</ul>`,
      recap: `<ul>
<li>$\\frac{\\mathrm{d}y}{\\mathrm{d}t}=ky$ has solution $y=y_{0}\\mathrm{e}^{kt}$; doubling time $\\frac{\\ln 2}{k}$.</li>
<li>Separable: $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=f(x)g(y)$ ⇒ $\\int\\frac{\\mathrm{d}y}{g(y)}=\\int f(x)\\,\\mathrm{d}x$.</li>
<li>One constant $C$ only, fixed by the initial condition.</li>
<li>Always check by differentiating your solution.</li>
</ul>`,
    },
  },

  'malagasy/volume': {
    fr: {
      example: `<p><b>Méthode : aire de la base × hauteur</b>, puis conversion en litres.</p>
<p>Une cuve cylindrique a un diamètre de $1{,}2$ m et une hauteur de $1{,}5$ m. Combien de litres contient-elle, et combien de seaux de $15$ litres pour la remplir ?</p>
<ol>
<li>Le diamètre vaut deux fois le rayon : $r=1{,}2\\div 2=0{,}6$ m. La formule demande le rayon.</li>
<li>Base : $B=\\pi r^{2}=\\pi\\times 0{,}6^{2}=0{,}36\\pi\\ \\text{m}^2$.</li>
<li>Le solide est droit, donc $V=B\\times h=0{,}36\\pi\\times 1{,}5=0{,}54\\pi\\approx 1{,}696\\ \\text{m}^3$.</li>
<li>Comme $1\\ \\text{m}^3=1\\,000$ litres : environ $1\\,696$ litres.</li>
<li>Seaux : $1\\,696\\div 15\\approx 113{,}1$, donc $114$ seaux.</li>
</ol>
<p><b>Contrôle :</b> avec $\\pi\\approx 3$ : $0{,}54\\times 3=1{,}62\\ \\text{m}^3$, proche de $1{,}7$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Utiliser $1{,}2$ comme rayon : $\\pi\\times 1{,}2^{2}\\times 1{,}5$ → le diamètre a été pris pour le rayon, le volume est 4 fois trop grand → ✅ $r=0{,}6$.</li>
<li>❌ « $1\\ \\text{m}^3=100$ litres » → on a confondu avec $1\\ \\text{m}=100$ cm ; $1\\ \\text{m}^3=10\\times 10\\times 10\\ \\text{dm}^3$ → ✅ $1\\ \\text{m}^3=1\\,000$ litres.</li>
<li>❌ Boîte de $2$ m, $50$ cm et $1$ m : $V=2\\times 50\\times 1=100\\ \\text{m}^3$ → les unités sont mélangées → ✅ convertir : $2\\times 0{,}5\\times 1=1\\ \\text{m}^3$.</li>
</ul>`,
      recap: `<ul>
<li>Pavé droit : $V=L\\times l\\times h$ ; prisme ou cylindre droit : $V=B\\times h$.</li>
<li>Cylindre : $B=\\pi r^{2}$, avec $r$ le rayon (moitié du diamètre).</li>
<li>$1\\ \\text{dm}^3=1$ litre et $1\\ \\text{m}^3=1\\,000$ litres.</li>
<li>Toujours écrire toutes les longueurs dans la même unité avant de calculer.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : velaran’ny fototra × haavo</b>, avy eo ovaina ho litatra.</p>
<p>Tanky silindra iray manana savaivony $1{,}2$ m ary haavo $1{,}5$ m. Firy litatra no mahazo ao anatiny, ary firy siny $15$ litatra no ilaina raha henoina ?</p>
<ol>
<li>Ny savaivony dia avo roa heny ny taratra : $r=1{,}2\\div 2=0{,}6$ m. Ny taratra no ilain’ny formula.</li>
<li>Fototra : $B=\\pi r^{2}=\\pi\\times 0{,}6^{2}=0{,}36\\pi\\ \\text{m}^2$.</li>
<li>Silindra mahitsy io, ka $V=B\\times h=0{,}36\\pi\\times 1{,}5=0{,}54\\pi\\approx 1{,}696\\ \\text{m}^3$.</li>
<li>Satria $1\\ \\text{m}^3=1\\,000$ litatra : manodidina ny $1\\,696$ litatra.</li>
<li>Siny : $1\\,696\\div 15\\approx 113{,}1$, ka ilaina ny siny $114$.</li>
</ol>
<p><b>Fanamarinana :</b> raha $\\pi\\approx 3$ : $0{,}54\\times 3=1{,}62\\ \\text{m}^3$, akaikin’ny $1{,}7$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Mampiasa $1{,}2$ ho taratra : $\\pi\\times 1{,}2^{2}\\times 1{,}5$ → ny savaivony no noraisina ho taratra, ka avo 4 heny loatra ny volume → ✅ $r=0{,}6$.</li>
<li>❌ « $1\\ \\text{m}^3=100$ litatra » → nampifangaroina tamin’ny $1\\ \\text{m}=100$ cm ; $1\\ \\text{m}^3=10\\times 10\\times 10\\ \\text{dm}^3$ → ✅ $1\\ \\text{m}^3=1\\,000$ litatra.</li>
<li>❌ Boaty lava $2$ m, malalaka $50$ cm, avo $1$ m : $V=2\\times 50\\times 1=100\\ \\text{m}^3$ → nifangaro ny singa refy → ✅ ovay aloha : $2\\times 0{,}5\\times 1=1\\ \\text{m}^3$.</li>
</ul>`,
      recap: `<ul>
<li>Prisma mahitsy fototra efatra-zoro mahitsizoro : $V=L\\times l\\times h$ ; prisma na silindra mahitsy : $V=B\\times h$.</li>
<li>Silindra : $B=\\pi r^{2}$, izay $r$ no taratra (antsasaky ny savaivony).</li>
<li>$1\\ \\text{dm}^3=1$ litatra ary $1\\ \\text{m}^3=1\\,000$ litatra.</li>
<li>Ataovy mitovy foana ny singa refy rehetra alohan’ny hanaovana kajy.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: area of the base × height</b>, then convert to litres.</p>
<p>A cylindrical tank has a diameter of $1.2$ m and a height of $1.5$ m. How many litres does it hold, and how many $15$-litre buckets are needed to fill it?</p>
<ol>
<li>The diameter is twice the radius: $r=1.2\\div 2=0.6$ m. The formula needs the radius.</li>
<li>Base: $B=\\pi r^{2}=\\pi\\times 0.6^{2}=0.36\\pi\\ \\text{m}^2$.</li>
<li>The solid is a right cylinder, so $V=B\\times h=0.36\\pi\\times 1.5=0.54\\pi\\approx 1.696\\ \\text{m}^3$.</li>
<li>Since $1\\ \\text{m}^3=1000$ litres: about $1696$ litres.</li>
<li>Buckets: $1696\\div 15\\approx 113.1$, so $114$ buckets.</li>
</ol>
<p><b>Check:</b> with $\\pi\\approx 3$: $0.54\\times 3=1.62\\ \\text{m}^3$, close to $1.7$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Using $1.2$ as the radius: $\\pi\\times 1.2^{2}\\times 1.5$ → the diameter was taken for the radius, so the volume is 4 times too big → ✅ $r=0.6$.</li>
<li>❌ "$1\\ \\text{m}^3=100$ litres" → mixed up with $1\\ \\text{m}=100$ cm; $1\\ \\text{m}^3=10\\times 10\\times 10\\ \\text{dm}^3$ → ✅ $1\\ \\text{m}^3=1000$ litres.</li>
<li>❌ A box of $2$ m, $50$ cm and $1$ m: $V=2\\times 50\\times 1=100\\ \\text{m}^3$ → the units are mixed → ✅ convert first: $2\\times 0.5\\times 1=1\\ \\text{m}^3$.</li>
</ul>`,
      recap: `<ul>
<li>Cuboid: $V=L\\times w\\times h$; right prism or cylinder: $V=B\\times h$.</li>
<li>Cylinder: $B=\\pi r^{2}$, where $r$ is the radius (half the diameter).</li>
<li>$1\\ \\text{dm}^3=1$ litre and $1\\ \\text{m}^3=1000$ litres.</li>
<li>Always write all lengths in the same unit before calculating.</li>
</ul>`,
    },
  },

  'universite/recurrence': {
    fr: {
      example: `<p><b>Méthode : récurrence simple</b> (initialisation, hérédité, conclusion).</p>
<p>Montrer que pour tout $n\\ge 1$ : $P(n)$ : $1\\cdot 2+2\\cdot 3+\\dots+n(n+1)=\\dfrac{n(n+1)(n+2)}{3}$.</p>
<ol>
<li><b>Initialisation</b> ($n=1$) : le membre de gauche vaut $1\\cdot 2=2$, celui de droite $\\frac{1\\cdot 2\\cdot 3}{3}=2$ ✓.</li>
<li><b>Hérédité</b> : on suppose $P(n)$ pour un $n\\ge 1$ fixé. On ajoute le terme suivant aux deux membres, pour utiliser l’hypothèse :</li>
</ol>
$$\\begin{aligned}&\\tfrac{n(n+1)(n+2)}{3}+(n+1)(n+2)\\\\&=(n+1)(n+2)\\left(\\tfrac{n}{3}+1\\right)\\\\&=\\tfrac{(n+1)(n+2)(n+3)}{3}.\\end{aligned}$$
<ol start="3">
<li>C’est $P(n+1)$. Par récurrence, $P(n)$ est vraie pour tout $n\\ge 1$. ∎</li>
</ol>
<p><b>Contrôle :</b> $n=3$ : $2+6+12=20$ et $\\frac{3\\cdot 4\\cdot 5}{3}=20$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Dans l’hérédité, partir de « $P(n+1)$ est vraie » → c’est ce qu’il faut démontrer, le raisonnement est circulaire → ✅ supposer $P(n)$ et en déduire $P(n+1)$.</li>
<li>❌ « $n^{2}+n+41$ est premier pour $n=0,\\dots,39$, donc pour tout $n$ » → vérifier des cas ne prouve rien : pour $n=40$, $1681=41^{2}$ → ✅ une hérédité est indispensable.</li>
<li>❌ Vérifier $2^{n}\\gt n^{2}$ pour $n=1$ seulement → la propriété est fausse pour $n=3$ ($8\\lt 9$) → ✅ initialiser au bon rang ($n=5$ : $32\\gt 25$) et prouver l’hérédité pour $n\\ge 5$.</li>
</ul>`,
      recap: `<ul>
<li>Si $P(1)$ est vraie et $P(n)\\Rightarrow P(n+1)$ pour tout $n\\ge 1$, alors $P(n)$ est vraie pour tout $n\\ge 1$.</li>
<li>Les deux étapes sont nécessaires : initialisation et hérédité.</li>
<li>Hérédité : supposer $P(n)$, transformer le membre de $P(n+1)$ pour utiliser l’hypothèse.</li>
<li>Récurrence forte : on suppose $P(1),\\dots,P(n-1)$ pour prouver $P(n)$.</li>
</ul>`,
    },
    mg: {
      example: `<p><b>Fomba : famerimberenana tsotra</b> (fanombohana, fandehanana, famaranana).</p>
<p>Asehoy fa ho an’ny $n\\ge 1$ rehetra : $P(n)$ : $1\\cdot 2+2\\cdot 3+\\dots+n(n+1)=\\dfrac{n(n+1)(n+2)}{3}$.</p>
<ol>
<li><b>Fanombohana</b> ($n=1$) : ny ilany havia dia $1\\cdot 2=2$, ny havanana dia $\\frac{1\\cdot 2\\cdot 3}{3}=2$ ✓.</li>
<li><b>Fandehanana</b> : raisina fa marina ny $P(n)$ ho an’ny $n\\ge 1$ iray. Ampiana ny teny manaraka amin’ny ilany roa, mba hampiasana ny hypothèse :</li>
</ol>
$$\\begin{aligned}&\\tfrac{n(n+1)(n+2)}{3}+(n+1)(n+2)\\\\&=(n+1)(n+2)\\left(\\tfrac{n}{3}+1\\right)\\\\&=\\tfrac{(n+1)(n+2)(n+3)}{3}.\\end{aligned}$$
<ol start="3">
<li>Io ny $P(n+1)$. Amin’ny famerimberenana, marina ny $P(n)$ ho an’ny $n\\ge 1$ rehetra. ∎</li>
</ol>
<p><b>Fanamarinana :</b> $n=3$ : $2+6+12=20$ ary $\\frac{3\\cdot 4\\cdot 5}{3}=20$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Ao amin’ny fandehanana, manomboka amin’ny hoe « marina ny $P(n+1)$ » → izany no tokony hoporofoina, ka miverina amin’ny tenany ny fisainana → ✅ raisina ho marina ny $P(n)$ dia alaina ny $P(n+1)$.</li>
<li>❌ « $n^{2}+n+41$ dia isa voalohany ho an’ny $n=0,\\dots,39$, ka ho an’ny $n$ rehetra » → tsy manaporofo ny fanamarinana tranga maromaro : ho an’ny $n=40$, $1681=41^{2}$ → ✅ ilaina ny fandehanana.</li>
<li>❌ Manamarina ny $2^{n}\\gt n^{2}$ amin’ny $n=1$ ihany → diso ho an’ny $n=3$ ($8\\lt 9$) → ✅ manomboka amin’ny laharana mety ($n=5$ : $32\\gt 25$) ary aporofo ny fandehanana ho an’ny $n\\ge 5$.</li>
</ul>`,
      recap: `<ul>
<li>Raha marina ny $P(1)$ ary ny $P(n)\\Rightarrow P(n+1)$ ho an’ny $n\\ge 1$ rehetra, dia marina ny $P(n)$ ho an’ny $n\\ge 1$ rehetra.</li>
<li>Ilaina ny dingana roa : fanombohana sy fandehanana.</li>
<li>Fandehanana : raisina ho marina ny $P(n)$, ovaina ny ilanan’ny $P(n+1)$ mba hampiasana ny hypothèse.</li>
<li>Famerimberenana matanjaka : raisina ny $P(1),\\dots,P(n-1)$ mba hanaporofoana ny $P(n)$.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: simple induction</b> (base case, inductive step, conclusion).</p>
<p>Show that for all $n\\ge 1$: $P(n)$: $1\\cdot 2+2\\cdot 3+\\dots+n(n+1)=\\dfrac{n(n+1)(n+2)}{3}$.</p>
<ol>
<li><b>Base case</b> ($n=1$): the left side is $1\\cdot 2=2$, the right side is $\\frac{1\\cdot 2\\cdot 3}{3}=2$ ✓.</li>
<li><b>Inductive step</b>: assume $P(n)$ for some fixed $n\\ge 1$. Add the next term to both sides, so that the hypothesis can be used:</li>
</ol>
$$\\begin{aligned}&\\tfrac{n(n+1)(n+2)}{3}+(n+1)(n+2)\\\\&=(n+1)(n+2)\\left(\\tfrac{n}{3}+1\\right)\\\\&=\\tfrac{(n+1)(n+2)(n+3)}{3}.\\end{aligned}$$
<ol start="3">
<li>This is $P(n+1)$. By induction, $P(n)$ holds for all $n\\ge 1$. ∎</li>
</ol>
<p><b>Check:</b> $n=3$: $2+6+12=20$ and $\\frac{3\\cdot 4\\cdot 5}{3}=20$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ Starting the inductive step from "$P(n+1)$ is true" → that is what must be proved, so the argument is circular → ✅ assume $P(n)$ and deduce $P(n+1)$.</li>
<li>❌ "$n^{2}+n+41$ is prime for $n=0,\\dots,39$, so for all $n$" → checking cases proves nothing: for $n=40$, $1681=41^{2}$ → ✅ an inductive step is essential.</li>
<li>❌ Checking $2^{n}\\gt n^{2}$ for $n=1$ only → it is false for $n=3$ ($8\\lt 9$) → ✅ start at the right rank ($n=5$: $32\\gt 25$) and prove the step for $n\\ge 5$.</li>
</ul>`,
      recap: `<ul>
<li>If $P(1)$ is true and $P(n)\\Rightarrow P(n+1)$ for all $n\\ge 1$, then $P(n)$ is true for all $n\\ge 1$.</li>
<li>Both steps are needed: base case and inductive step.</li>
<li>Inductive step: assume $P(n)$, rewrite the side of $P(n+1)$ so as to use the hypothesis.</li>
<li>Strong induction: assume $P(1),\\dots,P(n-1)$ to prove $P(n)$.</li>
</ul>`,
    },
  },

  'sat/sat-scatter': {
    fr: {
      example: `<p><b>Méthode : lire la droite de régression</b> (pente, prévision, résidu).</p>
<p>La hauteur $y$ (en cm) d’une plante selon le nombre de semaines $x$ est modélisée par $y=2{,}4x+6{,}5$. À la semaine 9, on mesure $25$ cm.</p>
<ol>
<li><b>Pente</b> : $2{,}4$ est la variation prévue de $y$ pour une semaine de plus : la plante gagne environ $2{,}4$ cm par semaine.</li>
<li><b>Prévision</b> pour $x=9$ : on remplace $x$ dans le modèle, $2{,}4\\times 9+6{,}5=21{,}6+6{,}5=28{,}1$ cm.</li>
<li><b>Résidu</b> : $\\text{réel}-\\text{prévu}=25-28{,}1=-3{,}1$ cm. Le signe dit dans quel sens le point s’écarte de la droite.</li>
</ol>
<p><b>Contrôle :</b> le point réel ($25$) est sous la droite ($28{,}1$), donc un résidu négatif est cohérent ✓.</p>`,
      mistakes: `<ul>
<li>❌ Résidu $=28{,}1-25=3{,}1$ → on a calculé prévu $-$ réel, le signe est inversé → ✅ résidu $=\\text{réel}-\\text{prévu}=-3{,}1$.</li>
<li>❌ « $2{,}4$ signifie que la plante mesure $2{,}4$ cm » → c’est la pente, pas une hauteur ; la hauteur à $x=0$ est l’ordonnée à l’origine $6{,}5$ → ✅ $+2{,}4$ cm par semaine.</li>
<li>❌ Prévoir la hauteur à la semaine 40 avec des données jusqu’à la semaine 10 : $2{,}4\\times 40+6{,}5=102{,}5$ cm → l’extrapolation est peu fiable → ✅ ne prévoir que dans l’étendue des données.</li>
</ul>`,
      recap: `<ul>
<li>Droite $y=mx+c$ : $m$ est la variation de $y$ pour $+1$ en $x$ ; $c$ est la prévision en $x=0$.</li>
<li>Résidu $=$ valeur réelle $-$ valeur prévue.</li>
<li>La droite des moindres carrés passe par le point moyen $(\\bar{x},\\bar{y})$.</li>
<li>Extrapoler hors des données est risqué ; corrélation ne veut pas dire causalité.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: read the regression line</b> (slope, prediction, residual).</p>
<p>The height $y$ (in cm) of a plant after $x$ weeks is modelled by $y=2.4x+6.5$. At week 9 the plant measures $25$ cm.</p>
<ol>
<li><b>Slope</b>: $2.4$ is the predicted change in $y$ for one more week: the plant grows about $2.4$ cm per week.</li>
<li><b>Prediction</b> for $x=9$: substitute into the model, $2.4\\times 9+6.5=21.6+6.5=28.1$ cm.</li>
<li><b>Residual</b>: $\\text{actual}-\\text{predicted}=25-28.1=-3.1$ cm. The sign tells which way the point lies from the line.</li>
</ol>
<p><b>Check:</b> the actual point ($25$) is below the line ($28.1$), so a negative residual is consistent ✓.</p>`,
      mistakes: `<ul>
<li>❌ Residual $=28.1-25=3.1$ → this is predicted $-$ actual, so the sign is reversed → ✅ residual $=\\text{actual}-\\text{predicted}=-3.1$.</li>
<li>❌ "$2.4$ means the plant is $2.4$ cm tall" → that is the slope, not a height; the height at $x=0$ is the intercept $6.5$ → ✅ $+2.4$ cm per week.</li>
<li>❌ Predicting the height at week 40 from data up to week 10: $2.4\\times 40+6.5=102.5$ cm → extrapolation is unreliable → ✅ only predict within the range of the data.</li>
</ul>`,
      recap: `<ul>
<li>Line $y=mx+c$: $m$ is the change in $y$ for $+1$ in $x$; $c$ is the prediction at $x=0$.</li>
<li>Residual $=$ actual value $-$ predicted value.</li>
<li>The least-squares line passes through the mean point $(\\bar{x},\\bar{y})$.</li>
<li>Extrapolating beyond the data is risky; correlation does not mean causation.</li>
</ul>`,
    },
  },

  'francais/statistiques-moyenne-mediane': {
    fr: {
      example: `<p><b>Méthode : ranger, puis moyenne et médiane.</b></p>
<p>Temps de trajet (en minutes) de 8 élèves : $25,\\ 12,\\ 18,\\ 40,\\ 15,\\ 20,\\ 18,\\ 22$.</p>
<ol>
<li>On range d’abord dans l’ordre croissant, car la médiane se lit sur une série ordonnée : $12,\\ 15,\\ 18,\\ 18,\\ 20,\\ 22,\\ 25,\\ 40$.</li>
<li>Moyenne : somme $=170$, effectif $=8$, donc $m=\\dfrac{170}{8}=21{,}25$ min.</li>
<li>Médiane : l’effectif est pair, on fait la moyenne de la 4ᵉ et de la 5ᵉ valeur : $\\dfrac{18+20}{2}=19$ min.</li>
<li>Étendue : $40-12=28$ min.</li>
</ol>
<p><b>Contrôle :</b> $8\\times 21{,}25=170$ ✓ ; 4 valeurs sont $\\le 19$ et 4 sont $\\ge 19$ ✓. La moyenne dépasse la médiane à cause de la valeur $40$.</p>`,
      mistakes: `<ul>
<li>❌ Prendre les deux valeurs du milieu de la liste non rangée ($40$ et $15$, donc $27{,}5$) → la médiane exige une série ordonnée → ✅ ranger d’abord : médiane $19$.</li>
<li>❌ Pour 8 valeurs, dire « médiane $=18$ » (la 4ᵉ valeur) → avec un effectif pair il n’y a pas de valeur centrale → ✅ moyenne de la 4ᵉ et de la 5ᵉ : $\\frac{18+20}{2}=19$.</li>
<li>❌ Moyenne de $2, 4, 4, 10$ : $\\frac{2+4+10}{3}\\approx 5{,}33$ → on a compté la valeur $4$ une seule fois → ✅ $\\frac{2+4+4+10}{4}=5$.</li>
</ul>`,
      recap: `<ul>
<li>Moyenne $=\\dfrac{\\text{somme des valeurs}}{\\text{effectif}}$ ; étendue $=$ plus grande $-$ plus petite.</li>
<li>Médiane : ranger d’abord ; valeur du milieu si l’effectif est impair, moyenne des deux valeurs du milieu s’il est pair.</li>
<li>Une valeur extrême tire la moyenne, beaucoup moins la médiane.</li>
<li>Toute valeur répétée compte autant de fois qu’elle apparaît.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: sort first, then mean and median.</b></p>
<p>Travel times (in minutes) of 8 students: $25,\\ 12,\\ 18,\\ 40,\\ 15,\\ 20,\\ 18,\\ 22$.</p>
<ol>
<li>First sort in increasing order, since the median is read from an ordered list: $12,\\ 15,\\ 18,\\ 18,\\ 20,\\ 22,\\ 25,\\ 40$.</li>
<li>Mean: sum $=170$, count $=8$, so $m=\\dfrac{170}{8}=21.25$ min.</li>
<li>Median: the count is even, so average the 4th and 5th values: $\\dfrac{18+20}{2}=19$ min.</li>
<li>Range: $40-12=28$ min.</li>
</ol>
<p><b>Check:</b> $8\\times 21.25=170$ ✓; 4 values are $\\le 19$ and 4 are $\\ge 19$ ✓. The mean is above the median because of the value $40$.</p>`,
      mistakes: `<ul>
<li>❌ Taking the two middle values of the unsorted list ($40$ and $15$, giving $27.5$) → the median needs an ordered list → ✅ sort first: median $19$.</li>
<li>❌ For 8 values, saying "median $=18$" (the 4th value) → with an even count there is no single middle value → ✅ average the 4th and 5th: $\\frac{18+20}{2}=19$.</li>
<li>❌ Mean of $2, 4, 4, 10$: $\\frac{2+4+10}{3}\\approx 5.33$ → the value $4$ was counted only once → ✅ $\\frac{2+4+4+10}{4}=5$.</li>
</ul>`,
      recap: `<ul>
<li>Mean $=\\dfrac{\\text{sum of values}}{\\text{count}}$; range $=$ largest $-$ smallest.</li>
<li>Median: sort first; middle value if the count is odd, average of the two middle values if it is even.</li>
<li>An extreme value pulls the mean, but hardly moves the median.</li>
<li>A repeated value counts as many times as it appears.</li>
</ul>`,
    },
  },
};
