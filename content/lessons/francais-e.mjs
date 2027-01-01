/* Lessons of the French lycée, part E (Première / Terminale gaps). Figures: assets/labs/francais-e.js (prefix fre-). Format: see content/AUTHORING.md */
export default [

/* ---------------------------------------------------------------- 1. dérivées de sin, cos, composées */
{ id: 'derivees-trigo-composees', track: 'francais', lab: 'fre-derivee',
fr: {
  title: 'Dérivées de sin, cos et des fonctions composées', level: 'Terminale',
 observe: `<p>Choisissez $f(x)=\\sin x$, déplacez $x_{0}$ et regardez la tangente. Lisez la pente numérique (calculée avec un tout petit $h$) et comparez-la à la valeur de la formule. Essayez ensuite $\\cos x$.</p><p>Passez à $\\sin(ax+b)$ : faites varier $a$ puis $b$. Que devient la pente en $x_{0}$ ? Regardez aussi $(ax+b)^3$.</p>`,
 conjecture: `<ul><li>Quelle fonction donne la pente de $\\sin$ ? celle de $\\cos$ ? (Regardez où la tangente est horizontale.)</li><li>Quand on remplace $x$ par $ax+b$, par quel facteur la pente est-elle multipliée ? Le décalage $b$ joue-t-il un rôle ?</li><li>Peut-on deviner la dérivée de $(ax+b)^3$ ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Théorème.</b> Les fonctions $\\sin$ et $\\cos$ sont dérivables sur $\\mathbb{R}$ et $\\sin'=\\cos,\\cos'=-\\sin$.</p></div>
<p><b>Preuve.</b> On admet $\\lim_{h\\to 0}\\frac{\\sin h}{h}=1$ (elle découle de $\\sin h<h<\\tan h$ pour $0<h<\\frac{\\pi}{2}$, inégalité d’aires sur le cercle trigonométrique). Alors $$\\begin{aligned}\\frac{\\cos h-1}{h} &=-\\frac{\\sin^2h}{h(1+\\cos h)} \\\\ &=-\\frac{\\sin h}{h}\\times\\frac{\\sin h}{1+\\cos h} \\\\ &\\to-1\\times 0 =0.\\end{aligned}$$ Avec les formules d’addition : $$\\begin{aligned}\\frac{\\sin(x+h)-\\sin x}{h} &=\\sin x\\cdot\\frac{\\cos h-1}{h}+\\cos x\\cdot\\frac{\\sin h}{h} \\\\ &\\to\\cos x.\\end{aligned}$$ De même $$\\begin{aligned}\\frac{\\cos(x+h)-\\cos x}{h} &=\\cos x\\cdot\\frac{\\cos h-1}{h}-\\sin x\\cdot\\frac{\\sin h}{h} \\\\ &\\to-\\sin x.\\end{aligned}\\quad\\blacksquare$$</p>
<div class="thm"><p><b>Théorème (composée).</b> Si $u$ est dérivable en $x$ et $g$ dérivable en $u(x)$, alors $g\\circ u$ est dérivable en $x$ et $(g\\circ u)'(x)=u'(x)\\times g'(u(x))$. En particulier :</p><ul><li>$(g(ax+b))'=ag'(ax+b)$ ;</li><li>$$\\begin{aligned}&(\\sin u)'=u'\\cos u, \\\\ &(\\cos u)'=-u'\\sin u, \\\\ &(u^{n})'=nu'u^{n-1}, \\\\ &(\\mathrm{e}^{u})'=u'\\mathrm{e}^{u}, \\\\ &(\\sqrt{u})'=\\frac{u'}{2\\sqrt{u}}\\end{aligned}$$ (où $u>0$ pour la dernière ; pour $n<0$, $(u^{n})'$ s’applique là où $u\\ne 0$).</li></ul></div>
<p><b>Esquisse de preuve</b> (non rigoureuse : on suppose $u(x+h)\\ne u(x)$ pour $h$ petit non nul ; le cas général demande une écriture avec un développement limité du premier ordre). Posons $k=u(x+h)-u(x)$ ; alors $k\\to 0$ avec $h$ et <br>$$\\begin{aligned}\\frac{g(u(x+h))-g(u(x))}{h} &=\\left[\\frac{g(u(x)+k)-g(u(x))}{k}\\right]\\times\\left[\\frac{k}{h}\\right] \\\\ &\\to g'(u(x))\\times u'(x).\\end{aligned}$$ Les formules particulières s’en déduisent en prenant $g=\\sin,\\cos,t\\mapsto t^{n},\\exp,\\surd$.</p>`,
 practice: [
 { q: `<p>Dériver $f(x)=\\sin(3x-1)$ et calculer $f'\\left(\\frac{1}{3}\\right)$.</p>`,
 a: `<p>$u(x)=3x-1,u'=3$ : $f'(x)=3\\cos(3x-1)$. En $x=\\frac{1}{3}$ : $3\\cos 0=$ <b>3</b>.</p>` },
 { q: `<p>Dériver $f(x)=\\cos^2x$ puis $g(x)=\\mathrm{e}^{\\sin x}$. Donner l’équation de la tangente à la courbe de $g$ en 0.</p>`,
 a: `<p>$f=u^2$ avec $u=\\cos$ : $f'=2\\cos x\\times(-\\sin x)=$ <b>$-\\sin 2x$</b>. $g=\\mathrm{e}^{u}$ avec $u=\\sin$ : $g'(x)=\\cos x\\cdot\\mathrm{e}^{\\sin x}$. $g(0)=\\mathrm{e}^0=1$ et $g'(0)=1\\times 1=1$ : tangente <b>$y=x+1$</b>.</p>` },
 { q: `<p>Étudier les variations de $f(x)=\\sin x+\\cos x$ sur $[0\\,;\\,2\\pi]$ et donner ses extremums.</p>`,
 a: `<p>$f'(x)=\\cos x-\\sin x=0\\iff\\tan x=1$ (ou $\\cos x=\\sin x$) $\\iff x=\\frac{\\pi}{4}$ ou $\\frac{5\\pi}{4}$ sur $[0\\,;\\,2\\pi]$. On a $$\\begin{aligned}&f'(0)=1>0, \\\\ &f'(\\pi)=-1<0, \\\\ &f'\\left(\\frac{3\\pi}{2}\\right) \\\\ &\\quad =0-(-1) \\\\ &\\quad =1 \\\\ &\\quad >0\\end{aligned}$$ : $f$ croît sur $\\left[0\\,;\\,\\frac{\\pi}{4}\\right]$, décroît sur $\\left[\\frac{\\pi}{4}\\,;\\,\\frac{5\\pi}{4}\\right]$, croît sur $\\left[\\frac{5\\pi}{4}\\,;\\,2\\pi\\right]$. $f\\left(\\frac{\\pi}{4}\\right)=\\frac{\\sqrt{2}}{2}+\\frac{\\sqrt{2}}{2}=$ <b>$\\sqrt{2}$</b> (maximum) et $f\\left(\\frac{5\\pi}{4}\\right)=$ <b>$-\\sqrt{2}$</b> (minimum).</p>` },
 { q: `<p>Soit $f(x)=x-\\sin x$. Montrer que $\\sin x\\le x$ pour tout $x\\ge 0$.</p>`,
 a: `<p>$f'(x)=1-\\cos x\\ge 0$ car $\\cos x\\le 1$ : $f$ est croissante sur [$0;\\ +\\infty$[. Comme $f(0)=0$, on a $f(x)\\ge 0$, c’est-à-dire <b>$\\sin x\\le x$</b> pour $x\\ge 0$.</p>` },
 { q: `<p>Dériver $f(x)=\\sqrt{1+\\sin^2x}$ et $g(x)=(2x+1)^4\\cos(x^2)$.</p>`,
 a: `<p>Pour $f$ : $u=1+\\sin^2x>0,u'=2\\sin x\\cos x=\\sin 2x$, donc $f'(x)=\\frac{\\sin 2x}{2\\sqrt{1+\\sin^2x}}$. Pour $g$, produit $pq$ avec $p=(2x+1)^4(p'=8(2x+1)^3)$ et $q=\\cos(x^2)(q'=-2x\\sin(x^2))$ : <b>$g'(x)=8(2x+1)^3\\cos(x^2)-2x(2x+1)^4\\sin(x^2)$</b>.</p>` }
 ]
},
en: {
  title: 'Derivatives of sin, cos and composite functions', level: 'Year 12 (Terminale)',
 observe: `<p>Choose $f(x)=\\sin x$, move $x_{0}$ and watch the tangent. Read the numerical slope (computed with a tiny $h$) and compare it with the value given by the formula. Then try $\\cos x$.</p><p>Switch to $\\sin(ax+b)$: vary $a$, then $b$. What happens to the slope at $x_{0}$? Also look at $(ax+b)^3$.</p>`,
 conjecture: `<ul><li>Which function gives the slope of $\\sin$? of $\\cos$? (Look at where the tangent is horizontal.)</li><li>When $x$ is replaced by $ax+b$, by what factor is the slope multiplied? Does the shift $b$ matter?</li><li>Can you guess the derivative of $(ax+b)^3$?</li></ul>`,
 formalise: `<div class="thm"><p><b>Theorem.</b> $\\sin$ and $\\cos$ are differentiable on $\\mathbb{R}$, with $\\sin'=\\cos$ and $\\cos'=-\\sin$.</p></div>
<p><b>Proof.</b> We accept $\\lim_{h\\to 0}\\frac{\\sin h}{h}=1$ (it follows from $\\sin h<h<\\tan h$ for $0<h<\\frac{\\pi}{2}$, an area comparison on the unit circle). Then $$\\begin{aligned}\\frac{\\cos h-1}{h} &=-\\frac{\\sin^2h}{h(1+\\cos h)} \\\\ &=-\\frac{\\sin h}{h}\\times\\frac{\\sin h}{1+\\cos h} \\\\ &\\to-1\\times 0 =0.\\end{aligned}$$ By the addition formulas: $$\\begin{aligned}\\frac{\\sin(x+h)-\\sin x}{h} &=\\sin x\\cdot\\frac{\\cos h-1}{h}+\\cos x\\cdot\\frac{\\sin h}{h} \\\\ &\\to\\cos x.\\end{aligned}$$ Likewise $$\\begin{aligned}\\frac{\\cos(x+h)-\\cos x}{h} &=\\cos x\\cdot\\frac{\\cos h-1}{h}-\\sin x\\cdot\\frac{\\sin h}{h} \\\\ &\\to-\\sin x.\\end{aligned}\\quad\\blacksquare$$</p>
<div class="thm"><p><b>Theorem (chain rule).</b> If $u$ is differentiable at $x$ and $g$ is differentiable at $u(x)$, then $g\\circ u$ is differentiable at $x$ and $(g\\circ u)'(x)=u'(x)\\times g'(u(x))$. In particular:</p><ul><li>$(g(ax+b))'=ag'(ax+b)$;</li><li>$$\\begin{aligned}&(\\sin u)'=u'\\cos u, \\\\ &(\\cos u)'=-u'\\sin u, \\\\ &(u^{n})'=nu'u^{n-1}, \\\\ &(\\mathrm{e}^{u})'=u'\\mathrm{e}^{u}, \\\\ &(\\sqrt{u})'=\\frac{u'}{2\\sqrt{u}}\\end{aligned}$$ (where $u>0$ for the last one; for $n<0$, $(u^{n})'$ holds where $u\\ne 0$).</li></ul></div>
<p><b>Proof sketch</b> (not rigorous: we assume $u(x+h)\\ne u(x)$ for small non-zero $h$; the general case needs a first-order expansion). Put $k=u(x+h)-u(x)$; then $k\\to 0$ with $h$ and <br>$$\\begin{aligned}\\frac{g(u(x+h))-g(u(x))}{h} &=\\left[\\frac{g(u(x)+k)-g(u(x))}{k}\\right]\\times\\left[\\frac{k}{h}\\right] \\\\ &\\to g'(u(x))\\times u'(x).\\end{aligned}$$ The special cases follow by taking $g=\\sin,\\cos,t\\mapsto t^{n},\\exp,\\surd$.</p>`,
 practice: [
 { q: `<p>Differentiate $f(x)=\\sin(3x-1)$ and compute $f'\\left(\\frac{1}{3}\\right)$.</p>`,
 a: `<p>$u(x)=3x-1,u'=3$: $f'(x)=3\\cos(3x-1)$. At $x=\\frac{1}{3}$: $3\\cos 0=$ <b>3</b>.</p>` },
 { q: `<p>Differentiate $f(x)=\\cos^2x$ and $g(x)=\\mathrm{e}^{\\sin x}$. Give the equation of the tangent to the graph of $g$ at 0.</p>`,
 a: `<p>$f=u^2$ with $u=\\cos$: $f'=2\\cos x\\times(-\\sin x)=$ <b>$-\\sin 2x$</b>. $g=\\mathrm{e}^{u}$ with $u=\\sin$: $g'(x)=\\cos x\\cdot\\mathrm{e}^{\\sin x}$. $g(0)=\\mathrm{e}^0=1$ and $g'(0)=1\\times 1=1$: tangent <b>$y=x+1$</b>.</p>` },
 { q: `<p>Study the variations of $f(x)=\\sin x+\\cos x$ on $[0,2\\pi]$ and give its extrema.</p>`,
 a: `<p>$$\\begin{aligned}&f'(x)=\\cos x-\\sin x=0 \\\\ &\\iff\\cos x=\\sin x \\\\ &\\iff x=\\frac{\\pi}{4}\\end{aligned}$$ or $\\frac{5\\pi}{4}$ on $[0,2\\pi]$. We have $$\\begin{aligned}&f'(0)=1>0, \\\\ &f'(\\pi)=-1<0, \\\\ &f'\\left(\\frac{3\\pi}{2}\\right) \\\\ &\\quad =0-(-1) \\\\ &\\quad =1 \\\\ &\\quad >0\\end{aligned}$$: $f$ increases on $\\left[0,\\frac{\\pi}{4}\\right]$, decreases on $\\left[\\frac{\\pi}{4},\\frac{5\\pi}{4}\\right]$, increases on $\\left[\\frac{5\\pi}{4},2\\pi\\right]$. $f\\left(\\frac{\\pi}{4}\\right)=\\frac{\\sqrt{2}}{2}+\\frac{\\sqrt{2}}{2}=$ <b>$\\sqrt{2}$</b> (maximum) and $f\\left(\\frac{5\\pi}{4}\\right)=$ <b>$-\\sqrt{2}$</b> (minimum).</p>` },
 { q: `<p>Let $f(x)=x-\\sin x$. Show that $\\sin x\\le x$ for all $x\\ge 0$.</p>`,
 a: `<p>$f'(x)=1-\\cos x\\ge 0$ since $\\cos x\\le 1$: $f$ is increasing on [$0,+\\infty$[. As $f(0)=0$, we get $f(x)\\ge 0$, i.$\\mathrm{e}$. <b>$\\sin x\\le x$</b> for $x\\ge 0$.</p>` },
 { q: `<p>Differentiate $f(x)=\\sqrt{1+\\sin^2x}$ and $g(x)=(2x+1)^4\\cos(x^2)$.</p>`,
 a: `<p>For $f$: $u=1+\\sin^2x>0,u'=2\\sin x\\cos x=\\sin 2x$, so $f'(x)=\\frac{\\sin 2x}{2\\sqrt{1+\\sin^2x}}$. For $g$, a product $pq$ with $p=(2x+1)^4(p'=8(2x+1)^3)$ and $q=\\cos(x^2)(q'=-2x\\sin(x^2))$: <b>$g'(x)=8(2x+1)^3\\cos(x^2)-2x(2x+1)^4\\sin(x^2)$</b>.</p>` }
 ]
}
},

/* ---------------------------------------------------------------- 2. convexité */
{ id: 'convexite-inflexion', track: 'francais', lab: 'fre-convexite',
fr: {
  title: 'Convexité et points d’inflexion', level: 'Terminale',
 observe: `<p>Choisissez $f(x)=x^3-3x$ et déplacez $x_{0}$ de gauche à droite. Suivez la tangente, le signe de $f''(x_{0})$ et la position locale de la courbe par rapport à la tangente.</p><p>Repérez les cercles creux (points d’inflexion) : que se passe-t-il pour la tangente lorsque $x_{0}$ les traverse ? Refaites l’expérience avec les autres fonctions.</p>`,
 conjecture: `<ul><li>Quand la courbe est-elle au-dessus de ses tangentes ? Quel est alors le signe de $f''$ ?</li><li>Que se passe-t-il exactement en un point d’inflexion ?</li><li>$f''(x_{0})=0$ suffit-il pour avoir un point d’inflexion ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définition.</b> Une fonction $f$ est <b>convexe</b> sur un intervalle $I$ si, pour tous $a,b$ de $I$ et tout $t\\in[0\\,;\\,1],f((1-t)a+tb)\\le(1-t)f(a)+tf(b)$ (la courbe est sous ses cordes). Elle est <b>concave</b> si $-f$ est convexe. Un <b>point d’inflexion</b> est un point où la courbe passe de convexe à concave (ou inversement).</p></div>
<div class="thm"><p><b>Théorème.</b> Soit $f$ deux fois dérivable sur $I$. Si $f''\\ge 0$ sur $I$, alors $f$ est au-dessus de chacune de ses tangentes sur $I$, et $f$ est convexe. Si $f''$ s’annule en changeant de signe en $c$, alors le point d’abscisse $c$ est un point d’inflexion.</p></div>
<p><b>Preuve.</b> Soit $a\\in I$ et $g(x)=f(x)-f(a)-f'(a)(x-a)$ (écart à la tangente en $a$). Alors $g'(x)=f'(x)-f'(a)$. Comme $f''\\ge 0,f'$ est croissante : $g'\\le 0$ pour $x\\le a$ et $g'\\ge 0$ pour $x\\ge a$. Donc $g$ a un minimum en $a$, où $g(a)=0$ : $g\\ge 0$, c’est-à-dire $f(x)\\ge T_{a}(x)$ où $T_{a}$ est la tangente en $a$.</p>
<p>Convexité : soient $a<b,t\\in[0\\,;\\,1],c=(1-t)a+tb$ et $T=T_{c}$. Alors $f(a)\\ge T(a)$ et $f(b)\\ge T(b)$, donc $$\\begin{aligned}(1-t)f(a)+tf(b) &\\ge(1-t)T(a)+tT(b) \\\\ &=T(c)\\end{aligned}$$ car $T$ est affine, et $T(c)=f(c)$. ∎</p>
<p>Pour l’inflexion : si $f''$ change de signe en $c$, la courbe passe de convexe à concave (ou inversement) en $c$ par ce qui précède appliqué à $f$ et $-f$ ; la tangente en $c$ est alors au-dessous de la courbe d’un côté et au-dessus de l’autre : <b>elle traverse la courbe</b>. ∎</p>
<p><b>Attention.</b> $f''(c)=0$ ne suffit pas : $f(x)=x^4$ a $f''(0)=0$ mais $f''=12x^2\\ge 0$ ne change pas de signe ; pas d’inflexion.</p>`,
 practice: [
 { q: `<p>Étudier la convexité de $f(x)=x^3-6x^2+5$ et trouver son point d’inflexion.</p>`,
 a: `<p>$$\\begin{aligned}&f'(x)=3x^2-12x, \\\\ &f''(x) \\\\ &\\quad =6x-12 \\\\ &\\quad =6(x-2).\\end{aligned}$$ $f''<0$ sur ]$-\\infty;\\ 2$[ : $f$ concave ; $f''>0$ sur ]$2;\\ +\\infty$[ : $f$ convexe. $f''$ change de signe en 2 : point d’inflexion <b>$(2\\,;\\,-11)$</b> car $f(2)=8-24+5=-11$.</p>` },
 { q: `<p>Montrer que $f(x)=\\mathrm{e}^{-x^2}$ a deux points d’inflexion et les déterminer.</p>`,
 a: `<p>$$\\begin{aligned}&f'(x)=-2x\\mathrm{e}^{-x^2}, \\\\ &f''(x)=(-2+4x^2)\\mathrm{e}^{-x^2}.\\end{aligned}$$ Comme $\\mathrm{e}^{-x^2}>0$, le signe de $f''$ est celui de $4x^2-2$, qui s’annule en changeant de signe en <b>$\\pm\\frac{1}{\\sqrt{2}}$</b> $(\\approx\\pm 0{,}707)$ : $f$ est convexe pour $|x|>\\frac{1}{\\sqrt{2}}$ et concave entre. Les points d’inflexion sont $\\left(\\pm\\frac{1}{\\sqrt{2}}\\,;\\,\\mathrm{e}^{-\\frac{1}{2}}\\right)$.</p>` },
 { q: `<p>Montrer que $\\ln$ est concave sur ]$0;\\ +\\infty$[, puis que pour $a,b>0$ : $\\sqrt{ab}\\le\\frac{a+b}{2}$.</p>`,
 a: `<p>$$\\begin{aligned}&\\ln'(x)=\\frac{1}{x}, \\\\ &\\ln''(x)=-\\frac{1}{x^2}<0\\end{aligned}$$ : $\\ln$ est concave. Avec $t=\\frac{1}{2}$ dans la définition (sens inversé pour une fonction concave) : $$\\begin{aligned}\\ln\\left(\\frac{a+b}{2}\\right) &\\ge\\frac{\\ln a+\\ln b}{2} \\\\ &=\\ln\\sqrt{ab}.\\end{aligned}$$ Comme $\\ln$ est croissante, <b>$\\frac{a+b}{2}\\ge\\sqrt{ab}$</b>.</p>` },
 { q: `<p>Montrer que $f(x)=x^4$ n’a aucun point d’inflexion bien que $f''(0)=0$.</p>`,
 a: `<p>$f''(x)=12x^2\\ge 0$ pour tout $x$ : $f''$ s’annule en 0 sans changer de signe. $f$ est convexe sur $\\mathbb{R}$, la tangente en 0 (l’axe des abscisses) reste sous la courbe : <b>pas d’inflexion</b>.</p>` },
 { q: `<p>En utilisant la convexité de $\\exp$, montrer que $\\mathrm{e}^{x}\\ge x+1$ pour tout réel $x$.</p>`,
 a: `<p>$\\exp''=\\exp>0$ : $\\exp$ est convexe sur $\\mathbb{R}$, donc au-dessus de sa tangente en 0. Cette tangente a pour équation $y=\\exp(0)+\\exp'(0)(x-0)=1+x$. D’où <b>$\\mathrm{e}^{x}\\ge 1+x$</b>, avec égalité seulement en 0.</p>` }
 ]
},
en: {
  title: 'Convexity and inflection points', level: 'Year 12 (Terminale)',
 observe: `<p>Choose $f(x)=x^3-3x$ and move $x_{0}$ from left to right. Follow the tangent, the sign of $f''(x_{0})$ and the local position of the curve relative to the tangent.</p><p>Spot the hollow circles (inflection points): what happens to the tangent as $x_{0}$ crosses them? Repeat with the other functions.</p>`,
 conjecture: `<ul><li>When is the curve above its tangents? What is the sign of $f''$ then?</li><li>What exactly happens at an inflection point?</li><li>Is $f''(x_{0})=0$ enough for an inflection point?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definition.</b> A function $f$ is <b>convex</b> on an interval $I$ if for all $a,b$ in $I$ and all $t\\in[0,1],f((1-t)a+tb)\\le(1-t)f(a)+tf(b)$ (the graph lies below its chords). It is <b>concave</b> if $-f$ is convex. An <b>inflection point</b> is a point where the graph changes from convex to concave (or the reverse).</p></div>
<div class="thm"><p><b>Theorem.</b> Let $f$ be twice differentiable on $I$. If $f''\\ge 0$ on $I$, then $f$ lies above each of its tangents on $I$, and $f$ is convex. If $f''$ vanishes and changes sign at $c$, then the point with abscissa $c$ is an inflection point.</p></div>
<p><b>Proof.</b> Let $a\\in I$ and $g(x)=f(x)-f(a)-f'(a)(x-a)$ (gap to the tangent at $a$). Then $g'(x)=f'(x)-f'(a)$. Since $f''\\ge 0,f'$ is increasing: $g'\\le 0$ for $x\\le a$ and $g'\\ge 0$ for $x\\ge a$. So $g$ has a minimum at $a$, where $g(a)=0$: $g\\ge 0$, i.$\\mathrm{e}$. $f(x)\\ge T_{a}(x)$ where $T_{a}$ is the tangent at $a$.</p>
<p>Convexity: let $a<b,t\\in[0,1],c=(1-t)a+tb$ and $T=T_{c}$. Then $f(a)\\ge T(a)$ and $f(b)\\ge T(b)$, so $$\\begin{aligned}(1-t)f(a)+tf(b) &\\ge(1-t)T(a)+tT(b) \\\\ &=T(c)\\end{aligned}$$ because $T$ is affine, and $T(c)=f(c)$. ∎</p>
<p>For the inflection: if $f''$ changes sign at $c$, the graph switches between convex and concave at $c$ by the above applied to $f$ and $-f$; the tangent at $c$ is then below the curve on one side and above it on the other: <b>it crosses the curve</b>. ∎</p>
<p><b>Warning.</b> $f''(c)=0$ is not enough: $f(x)=x^4$ has $f''(0)=0$ but $f''=12x^2\\ge 0$ does not change sign; no inflection.</p>`,
 practice: [
 { q: `<p>Study the convexity of $f(x)=x^3-6x^2+5$ and find its inflection point.</p>`,
 a: `<p>$$\\begin{aligned}&f'(x)=3x^2-12x, \\\\ &f''(x) \\\\ &\\quad =6x-12 \\\\ &\\quad =6(x-2).\\end{aligned}$$ $f''<0$ on ]$-\\infty,2$[: concave; $f''>0$ on ]$2,+\\infty$[: convex. $f''$ changes sign at 2: inflection point <b>$(2,-11)$</b> since $f(2)=8-24+5=-11$.</p>` },
 { q: `<p>Show that $f(x)=\\mathrm{e}^{-x^2}$ has two inflection points and find them.</p>`,
 a: `<p>$$\\begin{aligned}&f'(x)=-2x\\mathrm{e}^{-x^2}, \\\\ &f''(x)=(-2+4x^2)\\mathrm{e}^{-x^2}.\\end{aligned}$$ Since $\\mathrm{e}^{-x^2}>0,f''$ has the sign of $4x^2-2$, which vanishes and changes sign at <b>$\\pm\\frac{1}{\\sqrt{2}}$</b> $(\\approx\\pm 0.707)$: $f$ is convex for $|x|>\\frac{1}{\\sqrt{2}}$ and concave in between. The inflection points are $\\left(\\pm\\frac{1}{\\sqrt{2}},\\mathrm{e}^{-\\frac{1}{2}}\\right)$.</p>` },
 { q: `<p>Show that $\\ln$ is concave on ]$0,+\\infty$[, then that for $a,b>0$: $\\sqrt{ab}\\le\\frac{a+b}{2}$.</p>`,
 a: `<p>$$\\begin{aligned}&\\ln'(x)=\\frac{1}{x}, \\\\ &\\ln''(x)=-\\frac{1}{x^2}<0\\end{aligned}$$: $\\ln$ is concave. Taking $t=\\frac{1}{2}$ in the definition (inequality reversed for a concave function): $$\\begin{aligned}\\ln\\left(\\frac{a+b}{2}\\right) &\\ge\\frac{\\ln a+\\ln b}{2} \\\\ &=\\ln\\sqrt{ab}.\\end{aligned}$$ Since $\\ln$ is increasing, <b>$\\frac{a+b}{2}\\ge\\sqrt{ab}$</b>.</p>` },
 { q: `<p>Show that $f(x)=x^4$ has no inflection point although $f''(0)=0$.</p>`,
 a: `<p>$f''(x)=12x^2\\ge 0$ for all $x$: $f''$ vanishes at 0 without changing sign. $f$ is convex on $\\mathbb{R}$ and the tangent at 0 (the $x$-axis) stays below the curve: <b>no inflection</b>.</p>` },
 { q: `<p>Using the convexity of $\\exp$, show that $\\mathrm{e}^{x}\\ge x+1$ for every real $x$.</p>`,
 a: `<p>$\\exp''=\\exp>0$: $\\exp$ is convex on $\\mathbb{R}$, hence above its tangent at 0. That tangent is $y=\\exp(0)+\\exp'(0)(x-0)=1+x$. Therefore <b>$\\mathrm{e}^{x}\\ge 1+x$</b>, with equality only at 0.</p>` }
 ]
}
},

/* ---------------------------------------------------------------- 3. équations différentielles */
{ id: 'equations-differentielles-ay-b', track: 'francais', lab: 'fre-equadiff',
fr: {
  title: 'Équations différentielles y′ = ay et y′ = ay + b', level: 'Terminale',
 observe: `<p>Les petits traits forment le <b>champ de pentes</b> : en chaque point $(x\\,;\\,y)$, le trait a pour pente $ay+b$. La courbe épaisse suit ces traits depuis le point de départ $y(0)$. Commencez avec $b=0$.</p><p>Faites varier $a$ (positif puis négatif), $y(0)$, puis $b$. Repérez la droite en pointillés (l’équilibre) et ce que devient la courbe loin de l’origine.</p>`,
 conjecture: `<ul><li>Pour $b=0$, quelle forme ont les solutions ? Que vaut $y(0)$ dans la formule ?</li><li>Où se situe la droite d’équilibre en fonction de $a$ et $b$ ? Que devient la solution si on part exactement dessus ?</li><li>Selon le signe de $a$, les solutions se rapprochent-elles ou s’éloignent-elles de l’équilibre ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Théorème.</b> (1) Les solutions de $y'=ay$ ($a$ réel) sur $\\mathbb{R}$ sont les fonctions $x\\mapsto C\\mathrm{e}^{ax},C$ réel.<br>(2) Si $a\\ne 0$, les solutions de $y'=ay+b$ sont $x\\mapsto C\\mathrm{e}^{ax}-\\frac{b}{a}$.<br>(3) Pour tous $x_{0},y_{0}$, il existe une unique solution telle que $y(x_{0})=y_{0}$.</p></div>
<p><b>Preuve.</b> (1) Les fonctions $C\\mathrm{e}^{ax}$ conviennent : $(C\\mathrm{e}^{ax})'=aC\\mathrm{e}^{ax}$. Réciproquement, soit $y$ une solution et $h(x)=y(x)\\mathrm{e}^{-ax}$. Alors $h'=(y'-ay)\\mathrm{e}^{-ax}=0$, donc $h$ est constante égale à un réel $C$ et $y=C\\mathrm{e}^{ax}$.</p>
<p>(2) $y$ est solution de $y'=ay+b\\iff z=y+\\frac{b}{a}$ vérifie $z'=y'=ay+b=a\\left(y+\\frac{b}{a}\\right)=az\\iff$ (d’après (1)) $z=C\\mathrm{e}^{ax}\\iff y=C\\mathrm{e}^{ax}-\\frac{b}{a}$. La constante $y=-\\frac{b}{a}$ (pour $C=0$) est la solution d’<b>équilibre</b>.</p>
<p>(3) Pour (2) : $$\\begin{aligned}&y(x_{0})=y_{0} \\\\ &\\iff C\\mathrm{e}^{ax_{0}}=y_{0}+\\frac{b}{a} \\\\ &\\iff C=\\left(y_{0}+\\frac{b}{a}\\right)\\mathrm{e}^{-ax_{0}}\\end{aligned}$$ : une seule valeur de $C$. Le cas (1) est identique avec $b=0$. ∎</p>
<p><b>Comportement.</b> Si $a<0,\\mathrm{e}^{ax}\\to 0$ en $+\\infty$ : toute solution tend vers l’équilibre $-\\frac{b}{a}$. Si $a>0,|y+\\frac{b}{a}|=|C|\\mathrm{e}^{ax}$ croît : l’équilibre est instable. Si $a=0$ et $b\\ne 0,y=bx+C$ (droites).</p>`,
 practice: [
 { q: `<p>Résoudre $y'=3y$ avec $y(0)=2$.</p>`,
 a: `<p>$y=C\\mathrm{e}^{3x}$ et $y(0)=C=2$ : <b>$y=2\\mathrm{e}^{3x}$</b>.</p>` },
 { q: `<p>Résoudre $y'=-2y+4$ avec $y(0)=-1$.</p>`,
 a: `<p>Ici $a=-2,b=4$, équilibre $-\\frac{b}{a}=2$. $y=C\\mathrm{e}^{-2x}+2$, et $y(0)=C+2=-1$ donne $C=-3$ : <b>$y=-3\\mathrm{e}^{-2x}+2$</b>. Elle tend vers 2 en $+\\infty(a<0)$.</p>` },
 { q: `<p>Un objet à $90^\\circ\\text{C}$ est placé dans une pièce à $20^\\circ\\text{C}$. Sa température $T(t)$ (en minutes) vérifie $T'=-0{,}1(T-20)$. Déterminer $T(t)$, puis l’instant où $T=40^\\circ\\text{C}$.</p>`,
 a: `<p>$T'=-0{,}1T+2$ : $a=-0{,}1$, équilibre $\\frac{2}{0{,}1}=20$. $T=C\\mathrm{e}^{-0{,}1t}+20$ avec $T(0)=90$ donc $C=70$ : <b>$T(t)=70\\mathrm{e}^{-0{,}1t}+20$</b>. $T=40\\iff\\mathrm{e}^{-0{,}1t}=\\frac{20}{70}=\\frac{2}{7}\\iff t=10\\ln\\left(\\frac{7}{2}\\right)\\approx$ <b>12,5 minutes</b>.</p>` },
 { q: `<p>Soit $y$ la solution de $y'=2y+1$ telle que $y(0)=0$. Trouver $y(x)$ puis résoudre $y(x)=1$.</p>`,
 a: `<p>Équilibre $-\\frac{1}{2}$ : $$\\begin{aligned}&y=C\\mathrm{e}^{2x}-\\frac{1}{2}, \\\\ &y(0)=0\\Rightarrow C=\\frac{1}{2}.\\end{aligned}$$ Donc <b>$y(x)=\\frac{\\mathrm{e}^{2x}-1}{2}$</b>. $y(x)=1\\iff\\mathrm{e}^{2x}=3\\iff x=\\frac{\\ln 3}{2}\\approx$ <b>0,549</b>.</p>` },
 { q: `<p>Soit $y$ une solution de $y'=ay$. Montrer que $x\\mapsto y(x)y(-x)$ est constante. En déduire que si $y(0)\\ne 0$, alors $y$ ne s’annule jamais (sans utiliser la forme $C\\mathrm{e}^{ax}$).</p>`,
 a: `<p>Posons $p(x)=y(x)y(-x)$. Alors $$\\begin{aligned}p'(x) &=y'(x)y(-x)-y(x)y'(-x) \\\\ &=ay(x)y(-x)-y(x)\\times ay(-x) \\\\ &=0.\\end{aligned}$$ Donc $p$ est constante, égale à $p(0)=y(0)^2$. Si $y(x_{1})=0$ pour un $x_{1}$, alors $p(x_{1})=0=y(0)^2$, d’où $y(0)=0$. Par contraposée, <b>$y(0)\\ne 0\\Rightarrow y$ ne s’annule jamais</b>.</p>` }
 ]
},
en: {
  title: 'Differential equations y′ = ay and y′ = ay + b', level: 'Year 12 (Terminale)',
 observe: `<p>The small dashes form the <b>slope field</b>: at each point $(x,y)$ the dash has slope $ay+b$. The thick curve follows these dashes from the starting point $y(0)$. Begin with $b=0$.</p><p>Vary $a$ (positive, then negative), $y(0)$, then $b$. Find the dashed line (the equilibrium) and see what the curve does far from the origin.</p>`,
 conjecture: `<ul><li>For $b=0$, what shape do the solutions have? What is $y(0)$ in the formula?</li><li>Where is the equilibrium line in terms of $a$ and $b$? What happens if you start exactly on it?</li><li>Depending on the sign of $a$, do solutions approach or leave the equilibrium?</li></ul>`,
 formalise: `<div class="thm"><p><b>Theorem.</b> (1) The solutions of $y'=ay$ ($a$ real) on $\\mathbb{R}$ are the functions $x\\mapsto C\\mathrm{e}^{ax},C$ real.<br>(2) If $a\\ne 0$, the solutions of $y'=ay+b$ are $x\\mapsto C\\mathrm{e}^{ax}-\\frac{b}{a}$.<br>(3) For all $x_{0},y_{0}$ there is exactly one solution with $y(x_{0})=y_{0}$.</p></div>
<p><b>Proof.</b> (1) The functions $C\\mathrm{e}^{ax}$ work: $(C\\mathrm{e}^{ax})'=aC\\mathrm{e}^{ax}$. Conversely let $y$ be a solution and $h(x)=y(x)\\mathrm{e}^{-ax}$. Then $h'=(y'-ay)\\mathrm{e}^{-ax}=0$, so $h$ is a constant $C$ and $y=C\\mathrm{e}^{ax}$.</p>
<p>(2) $y$ solves $y'=ay+b\\iff z=y+\\frac{b}{a}$ satisfies $z'=y'=ay+b=a\\left(y+\\frac{b}{a}\\right)=az\\iff$ (by (1)) $z=C\\mathrm{e}^{ax}\\iff y=C\\mathrm{e}^{ax}-\\frac{b}{a}$. The constant $y=-\\frac{b}{a}$ $(C=0)$ is the <b>equilibrium</b> solution.</p>
<p>(3) For (2): $$\\begin{aligned}&y(x_{0})=y_{0} \\\\ &\\iff C\\mathrm{e}^{ax_{0}}=y_{0}+\\frac{b}{a} \\\\ &\\iff C=\\left(y_{0}+\\frac{b}{a}\\right)\\mathrm{e}^{-ax_{0}}\\end{aligned}$$: a single value of $C$. Case (1) is the same with $b=0$. ∎</p>
<p><b>Behaviour.</b> If $a<0,\\mathrm{e}^{ax}\\to 0$ at $+\\infty$: every solution tends to the equilibrium $-\\frac{b}{a}$. If $a>0,|y+\\frac{b}{a}|=|C|\\mathrm{e}^{ax}$ grows: the equilibrium is unstable. If $a=0$ and $b\\ne 0,y=bx+C$ (straight lines).</p>`,
 practice: [
 { q: `<p>Solve $y'=3y$ with $y(0)=2$.</p>`,
 a: `<p>$y=C\\mathrm{e}^{3x}$ and $y(0)=C=2$: <b>$y=2\\mathrm{e}^{3x}$</b>.</p>` },
 { q: `<p>Solve $y'=-2y+4$ with $y(0)=-1$.</p>`,
 a: `<p>Here $a=-2,b=4$, equilibrium $-\\frac{b}{a}=2$. $y=C\\mathrm{e}^{-2x}+2$, and $y(0)=C+2=-1$ gives $C=-3$: <b>$y=-3\\mathrm{e}^{-2x}+2$</b>. It tends to 2 at $+\\infty(a<0)$.</p>` },
 { q: `<p>An object at $90^\\circ\\text{C}$ is placed in a room at $20^\\circ\\text{C}$. Its temperature $T(t)$ ($t$ in minutes) satisfies $T'=-0.1(T-20)$. Find $T(t)$, then the time when $T=40^\\circ\\text{C}$.</p>`,
 a: `<p>$T'=-0.1T+2$: $a=-0.1$, equilibrium $\\frac{2}{0.1}=20$. $T=C\\mathrm{e}^{-0.1t}+20$ with $T(0)=90$ so $C=70$: <b>$T(t)=70\\mathrm{e}^{-0.1t}+20$</b>. $T=40\\iff\\mathrm{e}^{-0.1t}=\\frac{20}{70}=\\frac{2}{7}\\iff t=10\\ln\\left(\\frac{7}{2}\\right)\\approx$ <b>12.5 minutes</b>.</p>` },
 { q: `<p>Let $y$ be the solution of $y'=2y+1$ with $y(0)=0$. Find $y(x)$, then solve $y(x)=1$.</p>`,
 a: `<p>Equilibrium $-\\frac{1}{2}$: $$\\begin{aligned}&y=C\\mathrm{e}^{2x}-\\frac{1}{2}, \\\\ &y(0)=0\\Rightarrow C=\\frac{1}{2}.\\end{aligned}$$ So <b>$y(x)=\\frac{\\mathrm{e}^{2x}-1}{2}$</b>. $y(x)=1\\iff\\mathrm{e}^{2x}=3\\iff x=\\frac{\\ln 3}{2}\\approx$ <b>0.549</b>.</p>` },
 { q: `<p>Let $y$ be a solution of $y'=ay$. Show that $x\\mapsto y(x)y(-x)$ is constant. Deduce that if $y(0)\\ne 0$ then $y$ never vanishes (without using the form $C\\mathrm{e}^{ax}$).</p>`,
 a: `<p>Let $p(x)=y(x)y(-x)$. Then $$\\begin{aligned}p'(x) &=y'(x)y(-x)-y(x)y'(-x) \\\\ &=ay(x)y(-x)-y(x)\\times ay(-x) \\\\ &=0.\\end{aligned}$$ So $p$ is constant, equal to $p(0)=y(0)^2$. If $y(x_{1})=0$ for some $x_{1}$, then $p(x_{1})=0=y(0)^2$, so $y(0)=0$. By contraposition, <b>$y(0)\\ne 0\\Rightarrow y$ never vanishes</b>.</p>` }
 ]
}
},

/* ---------------------------------------------------------------- 4. IPP et aire */
{ id: 'ipp-aire-entre-courbes', track: 'francais', lab: 'fre-aire',
fr: {
  title: 'Intégration par parties et aire entre deux courbes', level: 'Terminale',
 observe: `<p>Les courbes de $f(x)=x\\mathrm{e}^{x}$ (orange) et $g(x)=\\mathrm{e}^{x}$ (bleu) se croisent en $x=1$. Déplacez les bornes $a$ et $b$ : la zone bleue est l’aire où $g>f$, la zone orange celle où $f>g$.</p><p>Comparez la valeur numérique de l’aire totale avec la valeur exacte de la ligne de résultat. Quelle est l’aire quand $[a\\,;\\,b]$ contient 1 ? n’est-elle pas simplement $|\\int(g-f)|$ ?</p>`,
 conjecture: `<ul><li>Si $g\\ge f$ sur $[a\\,;\\,b]$, comment l’aire entre les courbes s’écrit-elle avec une intégrale ?</li><li>Et si les courbes se croisent dans l’intervalle ?</li><li>Comment trouver une primitive de $x\\mathrm{e}^{x}$ ? (Essayez $(x-1)\\mathrm{e}^{x}$ et dérivez.)</li></ul>`,
 formalise: `<div class="thm"><p><b>Théorème (intégration par parties).</b> Si $u$ et $v$ sont dérivables à dérivées continues sur $[a\\,;\\,b]$, alors $$\\int_{a}^{b}u(x)v'(x)\\mathrm{d}x=[u(x)v(x)]_{a}^{b}-\\int_{a}^{b}u'(x)v(x)\\mathrm{d}x\\,.$$</p></div>
<p><b>Preuve.</b> $(uv)'=u'v+uv'$. En intégrant sur $[a\\,;\\,b]$ : $[uv]_{a}^{b}=\\int u'v+\\int uv'$. ∎</p>
<div class="thm"><p><b>Théorème (aire entre deux courbes).</b> Si $a\\le b$ et si $f$ et $g$ sont continues sur $[a\\,;\\,b]$, l’aire du domaine compris entre leurs courbes et les droites $x=a,x=b$ (en unités d’aire) est $\\int_{a}^{b}|g(x)-f(x)|\\mathrm{d}x$. Si $g\\ge f$ sur $[a\\,;\\,b]$, c’est $\\int(g-f)$. Sinon, on découpe aux abscisses où les courbes se croisent.</p></div>
<p><b>Application à la figure.</b> $g-f=(1-x)\\mathrm{e}^{x}$, positive pour $x<1$ et négative pour $x>1$. Par parties avec $u=1-x$ et $v'=\\mathrm{e}^{x}$ : $$\\begin{aligned}\\int(1-x)\\mathrm{e}^{x}\\mathrm{d}x &=(1-x)\\mathrm{e}^{x}+\\int\\mathrm{e}^{x}\\mathrm{d}x \\\\ &=(2-x)\\mathrm{e}^{x} =H(x).\\end{aligned}$$ Vérification : $H'=-\\mathrm{e}^{x}+(2-x)\\mathrm{e}^{x}=(1-x)\\mathrm{e}^{x}$ ✓. Pour $a<1<b$ l’aire vaut $(H(1)-H(a))+(H(1)-H(b))$.</p>`,
 practice: [
 { q: `<p>Calculer $\\int_{0}^{1}x\\mathrm{e}^{x}\\mathrm{d}x$.</p>`,
 a: `<p>$u=x,v'=\\mathrm{e}^{x},u'=1,v=\\mathrm{e}^{x}$ : $[x\\mathrm{e}^{x}]_{0}^{1}-\\int_{0}^{1}\\mathrm{e}^{x}\\mathrm{d}x=\\mathrm{e}-(\\mathrm{e}-1)=$ <b>1</b>.</p>` },
 { q: `<p>Calculer $\\int_{1}^{\\mathrm{e}}\\ln x\\mathrm{d}x$ en écrivant $\\ln x=\\ln x\\times 1$.</p>`,
 a: `<p>$u=\\ln x,v'=1;\\ u'=\\frac{1}{x},v=x$ : $[x\\ln x]_{1}^{\\mathrm{e}}-\\int_{1}^{\\mathrm{e}}1\\mathrm{d}x=(\\mathrm{e}-0)-(\\mathrm{e}-1)=$ <b>1</b>.</p>` },
 { q: `<p>Calculer $\\int_{0}^{\\pi}x\\sin x\\mathrm{d}x$.</p>`,
 a: `<p>$u=x,v'=\\sin x,v=-\\cos x$ : $[-x\\cos x]_{0}^{\\pi}+\\int_{0}^{\\pi}\\cos x\\mathrm{d}x=(\\pi-0)+[\\sin x]_{0}^{\\pi}=$ <b>$\\pi$</b>.</p>` },
 { q: `<p>Calculer $\\int_{0}^{1}x^2\\mathrm{e}^{x}\\mathrm{d}x$ (deux intégrations par parties).</p>`,
 a: `<p>Avec $u=x^2$ : $[x^2\\mathrm{e}^{x}]_{0}^{1}-2\\int_{0}^{1}x\\mathrm{e}^{x}\\mathrm{d}x=\\mathrm{e}-2\\times 1$ (intégrale de l’exercice 1) $=$ <b>$\\mathrm{e}-2$</b> $\\approx 0{,}718$.</p>` },
 { q: `<p>Calculer l’aire du domaine compris entre les courbes de $f(x)=x\\mathrm{e}^{x}$ et $g(x)=\\mathrm{e}^{x}$ pour $0\\le x\\le 2$. (Vérifiez avec la figure : $a=0,b=2$.)</p>`,
 a: `<p>$g-f=(1-x)\\mathrm{e}^{x}$, positive sur [0 ; 1], négative sur [1 ; 2]. Avec $H(x)=(2-x)\\mathrm{e}^{x}$ : $H(0)=2,H(1)=\\mathrm{e},H(2)=0$. Aire $=(H(1)-H(0))+(H(1)-H(2))=(\\mathrm{e}-2)+\\mathrm{e}=$ <b>$2\\mathrm{e}-2$</b> $\\approx 3{,}437$ unités d’aire. (Le calcul sans découper donnerait $H(2)-H(0)=-2$ : faux pour une aire.)</p>` }
 ]
},
en: {
  title: 'Integration by parts and area between two curves', level: 'Year 12 (Terminale)',
 observe: `<p>The graphs of $f(x)=x\\mathrm{e}^{x}$ (orange) and $g(x)=\\mathrm{e}^{x}$ (blue) cross at $x=1$. Move the bounds $a$ and $b$: the blue zone is the area where $g>f$, the orange zone where $f>g$.</p><p>Compare the numerical value of the total area with the exact value in the readout. What is the area when $[a,b]$ contains 1? Is it just $|\\int(g-f)|$?</p>`,
 conjecture: `<ul><li>If $g\\ge f$ on $[a,b]$, how is the area between the curves written with an integral?</li><li>And if the curves cross inside the interval?</li><li>How can we find an antiderivative of $x\\mathrm{e}^{x}$? (Try $(x-1)\\mathrm{e}^{x}$ and differentiate.)</li></ul>`,
 formalise: `<div class="thm"><p><b>Theorem (integration by parts).</b> If $u$ and $v$ are differentiable with continuous derivatives on $[a,b]$, then $$\\int_{a}^{b}u(x)v'(x)\\mathrm{d}x=[u(x)v(x)]_{a}^{b}-\\int_{a}^{b}u'(x)v(x)\\mathrm{d}x\\,.$$</p></div>
<p><b>Proof.</b> $(uv)'=u'v+uv'$. Integrating over $[a,b]$: $[uv]_{a}^{b}=\\int u'v+\\int uv'$. ∎</p>
<div class="thm"><p><b>Theorem (area between two curves).</b> If $a\\le b$ and $f$ and $g$ are continuous on $[a,b]$, the area of the region between their graphs and the lines $x=a,x=b$ (in area units) is $\\int_{a}^{b}|g(x)-f(x)|\\mathrm{d}x$. If $g\\ge f$ on $[a,b]$, it is $\\int(g-f)$. Otherwise split at the abscissas where the curves cross.</p></div>
<p><b>Application to the figure.</b> $g-f=(1-x)\\mathrm{e}^{x}$, positive for $x<1$ and negative for $x>1$. By parts with $u=1-x$ and $v'=\\mathrm{e}^{x}$: $$\\begin{aligned}\\int(1-x)\\mathrm{e}^{x}\\mathrm{d}x &=(1-x)\\mathrm{e}^{x}+\\int\\mathrm{e}^{x}\\mathrm{d}x \\\\ &=(2-x)\\mathrm{e}^{x} =H(x).\\end{aligned}$$ Check: $H'=-\\mathrm{e}^{x}+(2-x)\\mathrm{e}^{x}=(1-x)\\mathrm{e}^{x}$ ✓. For $a<1<b$ the area is $(H(1)-H(a))+(H(1)-H(b))$.</p>`,
 practice: [
 { q: `<p>Compute $\\int_{0}^{1}x\\mathrm{e}^{x}\\mathrm{d}x$.</p>`,
 a: `<p>$u=x,v'=\\mathrm{e}^{x},u'=1,v=\\mathrm{e}^{x}$: $[x\\mathrm{e}^{x}]_{0}^{1}-\\int_{0}^{1}\\mathrm{e}^{x}\\mathrm{d}x=\\mathrm{e}-(\\mathrm{e}-1)=$ <b>1</b>.</p>` },
 { q: `<p>Compute $\\int_{1}^{\\mathrm{e}}\\ln x\\mathrm{d}x$ by writing $\\ln x=\\ln x\\times 1$.</p>`,
 a: `<p>$u=\\ln x,v'=1;\\ u'=\\frac{1}{x},v=x$: $[x\\ln x]_{1}^{\\mathrm{e}}-\\int_{1}^{\\mathrm{e}}1\\mathrm{d}x=(\\mathrm{e}-0)-(\\mathrm{e}-1)=$ <b>1</b>.</p>` },
 { q: `<p>Compute $\\int_{0}^{\\pi}x\\sin x\\mathrm{d}x$.</p>`,
 a: `<p>$u=x,v'=\\sin x,v=-\\cos x$: $[-x\\cos x]_{0}^{\\pi}+\\int_{0}^{\\pi}\\cos x\\mathrm{d}x=(\\pi-0)+[\\sin x]_{0}^{\\pi}=$ <b>$\\pi$</b>.</p>` },
 { q: `<p>Compute $\\int_{0}^{1}x^2\\mathrm{e}^{x}\\mathrm{d}x$ (two integrations by parts).</p>`,
 a: `<p>With $u=x^2$: $[x^2\\mathrm{e}^{x}]_{0}^{1}-2\\int_{0}^{1}x\\mathrm{e}^{x}\\mathrm{d}x=\\mathrm{e}-2\\times 1$ (integral of exercise 1) $=$ <b>$\\mathrm{e}-2$</b> $\\approx 0.718$.</p>` },
 { q: `<p>Find the area of the region between the graphs of $f(x)=x\\mathrm{e}^{x}$ and $g(x)=\\mathrm{e}^{x}$ for $0\\le x\\le 2$. (Check with the figure: $a=0,b=2$.)</p>`,
 a: `<p>$g-f=(1-x)\\mathrm{e}^{x}$, positive on [0, 1], negative on [1, 2]. With $H(x)=(2-x)\\mathrm{e}^{x}$: $H(0)=2,H(1)=\\mathrm{e},H(2)=0$. Area $=(H(1)-H(0))+(H(1)-H(2))=(\\mathrm{e}-2)+\\mathrm{e}=$ <b>$2\\mathrm{e}-2$</b> $\\approx 3.437$ area units. (Without splitting we would get $H(2)-H(0)=-2$: wrong for an area.)</p>` }
 ]
}
},

/* ---------------------------------------------------------------- 5. variable aléatoire */
{ id: 'variable-aleatoire-esperance-variance', track: 'francais', lab: 'fre-variable',
fr: {
  title: 'Variables aléatoires : espérance et variance', level: 'Première',
 observe: `<p>Une variable aléatoire $X$ prend les valeurs 0, 1, 2, 3 avec des probabilités proportionnelles aux poids choisis. Le triangle orange marque l’espérance, la bande verte va de $E(X)-\\sigma$ à $E(X)+\\sigma$.</p><p>Modifiez les poids : où se place le triangle ? Quand la bande est-elle étroite ? Puis modifiez $a$ et $b$ : le second graphique montre $Y=aX+b$. Comparez $E(Y),V(Y)$ avec $E(X),V(X)$.</p>`,
 conjecture: `<ul><li>Comment l’espérance se calcule-t-elle à partir des probabilités ? Est-ce une « moyenne pondérée » ?</li><li>Que devient $E(Y)$ quand on passe de $X$ à $aX+b$ ? Et $V(Y)$ ?</li><li>Pourquoi $b$ ne change-t-il pas la variance ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définitions.</b> Pour $X$ de loi $(x_{i},p_{i})$ : $E(X)=\\sum p_{i}x_{i},V(X)=\\sum p_{i}(x_{i}-E(X))^2$ et $\\sigma(X)=\\sqrt{V(X)}$.</p></div>
<div class="thm"><p><b>Théorème.</b> (1) $V(X)=E(X^2)-E(X)^2$. (2) Pour $a,b$ réels : $$\\begin{aligned}&E(aX+b)=aE(X)+b, \\\\ &V(aX+b)=a^2V(X), \\\\ &\\sigma(aX+b)=|a|\\sigma(X).\\end{aligned}$$</p></div>
<p><b>Preuve.</b> Notons $m=E(X);\\ \\sum p_{i}=1$. (1) $$\\begin{aligned}\\sum p_{i}(x_{i}-m)^2 &=\\sum p_{i}x_{i}^2-2m\\sum p_{i}x_{i}+m^2\\sum p_{i} \\\\ &=E(X^2)-2m^2+m^2 \\\\ &=E(X^2)-m^2.\\end{aligned}$$</p>
<p>(2) $$\\begin{aligned}E(aX+b) &=\\sum p_{i}(ax_{i}+b) \\\\ &=a\\sum p_{i}x_{i}+b\\sum p_{i} \\\\ &=am+b.\\end{aligned}$$ Alors $(ax_{i}+b)-(am+b)=a(x_{i}-m)$, d’où $V(aX+b)=\\sum p_{i}a^2(x_{i}-m)^2=a^2V(X)$. ∎</p>
<p><b>Lecture.</b> L’espérance est la valeur moyenne obtenue sur un très grand nombre de répétitions (voir la leçon sur la loi des grands nombres) ; l’écart-type mesure la dispersion autour d’elle. Décaler toutes les valeurs de $b$ déplace la moyenne mais pas la dispersion.</p>`,
 practice: [
 { q: `<p>La loi de $X$ est : $$\\begin{aligned}&P(0)=0{,}1; \\\\ &\\ P(1)=0{,}2; \\\\ &\\ P(2)=0{,}4; \\\\ &\\ P(3)=0{,}3.\\end{aligned}$$ Calculer $E(X),V(X)$ et $\\sigma(X)$.</p>`,
 a: `<p>$E(X)=0+0{,}2+0{,}8+0{,}9=$ <b>1,9</b>. $E(X^2)=0+0{,}2+1{,}6+2{,}7=4{,}5$. $V(X)=4{,}5-1{,}9^2=4{,}5-3{,}61=$ <b>0,89</b>, $\\sigma=\\sqrt{0{,}89}\\approx$ <b>0,943</b>. (Réglez les poids 1, 2, 4, 3 dans la figure.)</p>` },
 { q: `<p>On mise 1 € et on lance un dé équilibré : on gagne 6 € (net) si le 6 sort, sinon on perd la mise. Soit $G$ le gain algébrique. Calculer $E(G)$ et $V(G)$. Le jeu est-il favorable au joueur ?</p>`,
 a: `<p>$G=6$ avec probabilité $\\frac{1}{6},G=-1$ avec probabilité $\\frac{5}{6}$. $E(G)=\\frac{6}{6}-\\frac{5}{6}=$ <b>$\\frac{1}{6}$</b> $\\approx 0{,}17$ € $>0$ : le jeu est (légèrement) favorable. $E(G^2)=\\frac{36+5}{6}=\\frac{41}{6},V(G)=\\frac{41}{6}-\\frac{1}{36}=\\frac{245}{36}\\approx$ <b>6,81</b> (fort risque pour un gain moyen faible).</p>` },
 { q: `<p>Avec la loi de l’exercice 1, soit $Y=3X-2$. Calculer $E(Y),V(Y)$ et $\\sigma(Y)$.</p>`,
 a: `<p>$E(Y)=3\\times 1{,}9-2=$ <b>3,7</b>. $V(Y)=3^2\\times 0{,}89=$ <b>8,01</b>. $\\sigma(Y)=3\\times 0{,}943\\approx$ <b>2,83</b>.</p>` },
 { q: `<p>$X$ suit une loi de Bernoulli de paramètre $p$ ($X=1$ avec probabilité $p,0$ sinon). Calculer $E(X)$ et $V(X)$, puis trouver la valeur de $p$ qui rend $V(X)$ maximale.</p>`,
 a: `<p>$E(X)=$ <b>$p$</b>. Comme $X^2=X,E(X^2)=p$ et $V(X)=p-p^2=$ <b>$p(1-p)$</b>. Or $$\\begin{aligned}p(1-p) &=\\frac{1}{4}-\\left(p-\\frac{1}{2}\\right)^2 \\\\ &\\le\\frac{1}{4},\\end{aligned}$$ avec égalité pour <b>$p=\\frac{1}{2}$</b> : l’incertitude est maximale pour une pièce équilibrée.</p>` },
 { q: `<p>On lance deux dés équilibrés indépendants ; soit $S$ la somme. Sachant que pour un dé E $=\\frac{7}{2}$ et V $=\\frac{35}{12}$, donner $E(S)$ et $V(S)$ (on admet que l’espérance d’une somme est la somme des espérances, et que pour deux variables indépendantes la variance de la somme est la somme des variances). Vérifier par un calcul direct les valeurs données pour un dé.</p>`,
 a: `<p>$E(S)=\\frac{7}{2}+\\frac{7}{2}=$ <b>7</b> ; $V(S)=\\frac{35}{12}+\\frac{35}{12}=$ <b>$\\frac{35}{6}$</b> $\\approx 5{,}83,\\sigma\\approx 2{,}42$. Vérification du dé : E $$\\begin{aligned}&=\\frac{1+\\ldots+6}{6}=\\frac{21}{6}=\\frac{7}{2}; \\\\ &\\ E(X^2)=\\frac{91}{6}\\end{aligned}$$ ; V $$\\begin{aligned} &=\\frac{91}{6}-\\frac{49}{4} =\\frac{182-147}{12} \\\\ &=\\frac{35}{12}\\end{aligned}$$ ✓.</p>` }
 ]
},
en: {
  title: 'Random variables: expected value and variance', level: 'Year 12 (Première)',
 observe: `<p>A random variable $X$ takes the values 0, 1, 2, 3 with probabilities proportional to the chosen weights. The orange triangle marks the expected value, the green band goes from $E(X)-\\sigma$ to $E(X)+\\sigma$.</p><p>Change the weights: where does the triangle go? When is the band narrow? Then change $a$ and $b$: the second chart shows $Y=aX+b$. Compare $E(Y),V(Y)$ with $E(X),V(X)$.</p>`,
 conjecture: `<ul><li>How is the expected value computed from the probabilities? Is it a “weighted average”?</li><li>What happens to $E(Y)$ when passing from $X$ to $aX+b$? And to $V(Y)$?</li><li>Why does $b$ not change the variance?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definitions.</b> For $X$ with distribution $(x_{i},p_{i})$: $E(X)=\\sum p_{i}x_{i},V(X)=\\sum p_{i}(x_{i}-E(X))^2$ and $\\sigma(X)=\\sqrt{V(X)}$.</p></div>
<div class="thm"><p><b>Theorem.</b> (1) $V(X)=E(X^2)-E(X)^2$. (2) For real $a,b$: $$\\begin{aligned}&E(aX+b)=aE(X)+b, \\\\ &V(aX+b)=a^2V(X), \\\\ &\\sigma(aX+b)=|a|\\sigma(X).\\end{aligned}$$</p></div>
<p><b>Proof.</b> Write $m=E(X);\\ \\sum p_{i}=1$. (1) $$\\begin{aligned}\\sum p_{i}(x_{i}-m)^2 &=\\sum p_{i}x_{i}^2-2m\\sum p_{i}x_{i}+m^2\\sum p_{i} \\\\ &=E(X^2)-2m^2+m^2 \\\\ &=E(X^2)-m^2.\\end{aligned}$$</p>
<p>(2) $$\\begin{aligned}E(aX+b) &=\\sum p_{i}(ax_{i}+b) \\\\ &=a\\sum p_{i}x_{i}+b\\sum p_{i} \\\\ &=am+b.\\end{aligned}$$ Then $(ax_{i}+b)-(am+b)=a(x_{i}-m)$, so $V(aX+b)=\\sum p_{i}a^2(x_{i}-m)^2=a^2V(X)$. ∎</p>
<p><b>Reading.</b> The expected value is the average obtained over a very large number of repetitions (see the lesson on the law of large numbers); the standard deviation measures the spread around it. Shifting all values by $b$ moves the mean but not the spread.</p>`,
 practice: [
 { q: `<p>The distribution of $X$ is: $$\\begin{aligned}&P(0)=0.1; \\\\ &\\ P(1)=0.2; \\\\ &\\ P(2)=0.4; \\\\ &\\ P(3)=0.3.\\end{aligned}$$ Compute $E(X),V(X)$ and $\\sigma(X)$.</p>`,
 a: `<p>$E(X)=0+0.2+0.8+0.9=$ <b>1.9</b>. $E(X^2)=0+0.2+1.6+2.7=4.5$. $V(X)=4.5-1.9^2=4.5-3.61=$ <b>0.89</b>, $\\sigma=\\sqrt{0.89}\\approx$ <b>0.943</b>. (Set the weights 1, 2, 4, 3 in the figure.)</p>` },
 { q: `<p>You stake €1 and roll a fair die: you win €6 (net) if a 6 comes up, otherwise you lose the stake. Let $G$ be the net gain. Compute $E(G)$ and $V(G)$. Is the game favourable to the player?</p>`,
 a: `<p>$G=6$ with probability $\\frac{1}{6},G=-1$ with probability $\\frac{5}{6}$. $E(G)=\\frac{6}{6}-\\frac{5}{6}=$ <b>$\\frac{1}{6}$</b> $\\approx 0.17$ € $>0$: the game is (slightly) favourable. $E(G^2)=\\frac{36+5}{6}=\\frac{41}{6},V(G)=\\frac{41}{6}-\\frac{1}{36}=\\frac{245}{36}\\approx$ <b>6.81</b> (large risk for a small mean gain).</p>` },
 { q: `<p>With the distribution of exercise 1, let $Y=3X-2$. Compute $E(Y),V(Y)$ and $\\sigma(Y)$.</p>`,
 a: `<p>$E(Y)=3\\times 1.9-2=$ <b>3.7</b>. $V(Y)=3^2\\times 0.89=$ <b>8.01</b>. $\\sigma(Y)=3\\times 0.943\\approx$ <b>2.83</b>.</p>` },
 { q: `<p>$X$ follows a Bernoulli law with parameter $p$ ($X=1$ with probability $p,0$ otherwise). Compute $E(X)$ and $V(X)$, then find the value of $p$ maximising $V(X)$.</p>`,
 a: `<p>$E(X)=$ <b>$p$</b>. Since $X^2=X,E(X^2)=p$ and $V(X)=p-p^2=$ <b>$p(1-p)$</b>. Now $$\\begin{aligned}p(1-p) &=\\frac{1}{4}-\\left(p-\\frac{1}{2}\\right)^2 \\\\ &\\le\\frac{1}{4},\\end{aligned}$$ with equality for <b>$p=\\frac{1}{2}$</b>: uncertainty is greatest for a fair coin.</p>` },
 { q: `<p>Two independent fair dice are rolled; let $S$ be the sum. Knowing that for one die E $=\\frac{7}{2}$ and V $=\\frac{35}{12}$, give $E(S)$ and $V(S)$ (accept that the mean of a sum is the sum of the means, and that for independent variables the variance of a sum is the sum of the variances). Check the die values by direct computation.</p>`,
 a: `<p>$E(S)=\\frac{7}{2}+\\frac{7}{2}=$ <b>7</b>; $V(S)=\\frac{35}{12}+\\frac{35}{12}=$ <b>$\\frac{35}{6}$</b> $\\approx 5.83,\\sigma\\approx 2.42$. Die check: E $$\\begin{aligned}&=\\frac{1+\\ldots+6}{6}=\\frac{21}{6}=\\frac{7}{2}; \\\\ &\\ E(X^2)=\\frac{91}{6};\\end{aligned}$$ V $$\\begin{aligned} &=\\frac{91}{6}-\\frac{49}{4} =\\frac{182-147}{12} \\\\ &=\\frac{35}{12}\\end{aligned}$$ ✓.</p>` }
 ]
}
},

/* ---------------------------------------------------------------- 6. échantillonnage */
{ id: 'echantillonnage-fluctuation-grands-nombres', track: 'francais', lab: 'fre-fluctuation',
fr: {
  title: 'Échantillonnage, intervalle de fluctuation et loi des grands nombres', level: 'Première → Terminale',
 observe: `<p>Une urne contient une proportion $p$ de boules rouges. Chaque « échantillon » est un tirage avec remise de $n$ boules, simulé par l’ordinateur ; on note la fréquence de rouge. Cliquez sur « Tirer 100 échantillons » : chaque point est une fréquence observée. La bande verte est l’intervalle de fluctuation à 95 %.</p><p>Lisez le pourcentage d’échantillons dans la bande. Puis augmentez $n$ (10, 100, 1000…) et observez la largeur de la bande et la dispersion des points. Changez $p$.</p>`,
 conjecture: `<ul><li>Quel pourcentage des fréquences tombe dans la bande ? Est-ce toujours à peu près le même ?</li><li>Comment la largeur de la bande dépend-elle de $n$ ? Quelle taille d’échantillon faut-il pour la diviser par 2 ?</li><li>Que devient la fréquence observée quand $n$ est très grand ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définition.</b> Soit $X\\sim B(n\\,;\\,p)$ et $F=\\frac{X}{n}$ la fréquence. On a $E(F)=p$ et $V(F)=\\frac{p(1-p)}{n}$. L’<b>intervalle de fluctuation</b> à 95 % (asymptotique) est $$\\left[p-1{,}96\\sqrt{\\frac{p(1-p)}{n}}\\,;\\,p+1{,}96\\sqrt{\\frac{p(1-p)}{n}}\\right]$$ : pour $n$ grand, $P$($F$ appartient à cet intervalle) $\\approx 0{,}95$. <em>(Résultat admis : approximation de la loi binomiale par la loi normale ; en pratique on l’utilise pour $n\\ge 30,np\\ge 5,n(1-p)\\ge 5$.)</em></p></div>
<div class="thm"><p><b>Théorème (inégalité de Bienaymé–Tchebychev et loi des grands nombres).</b> Pour toute variable $Y$ d’espérance $m$ et de variance $V$ et tout $\\delta>0$ : $P(|Y-m|\\ge\\delta)\\le\\frac{V}{\\delta^2}$. Par conséquent, pour la fréquence $F$ d’un échantillon de taille $n$ : $$\\begin{aligned}P(|F-p|\\ge\\delta) &\\le\\frac{p(1-p)}{n\\delta^2} \\\\ &\\le\\frac{1}{4n\\delta^2} \\to 0\\end{aligned}$$ quand $n\\to+\\infty$.</p></div>
<p><b>Preuve.</b> V $$\\begin{aligned} &=\\sum p_{i}(y_{i}-m)^2 \\\\ &\\ge\\sum_{|y_{i}-m|\\ge\\delta}p_{i}(y_{i}-m)^2 \\\\ &\\ge\\delta^2\\sum_{|y_{i}-m|\\ge\\delta}p_{i} \\\\ &=\\delta^2P(|Y-m|\\ge\\delta).\\end{aligned}$$ Pour $F$ on applique l’inégalité avec $V(F)=\\frac{p(1-p)}{n}$ (variance de $X=np(1-p)$, puis $V\\left(\\frac{X}{n}\\right)=\\frac{V(X)}{n^2}$) et $p(1-p)\\le\\frac{1}{4}$. ∎</p>
<p><b>Interprétation.</b> La largeur de l’intervalle est proportionnelle à $\\frac{1}{\\sqrt{n}}$ : quadrupler $n$ divise la largeur par 2. Et quelle que soit la précision $\\delta$ demandée, la probabilité que la fréquence s’en écarte tend vers 0 : c’est la <b>loi (faible) des grands nombres</b>.</p>`,
 practice: [
 { q: `<p>Pour $p=0{,}5$ et $n=100$, donner l’intervalle de fluctuation à 95 %.</p>`,
 a: `<p>$$\\begin{aligned}&\\sqrt{0{,}5\\times\\frac{0{,}5}{100}}=0{,}05; \\\\ &\\ 1{,}96\\times 0{,}05=0{,}098.\\end{aligned}$$ Intervalle : <b>[0,402 ; 0,598]</b>.</p>` },
 { q: `<p>Une pièce est lancée 1000 fois et donne 540 « pile ». Au seuil de 95 %, peut-on rejeter l’hypothèse que la pièce est équilibrée ?</p>`,
 a: `<p>Sous l’hypothèse $p=0{,}5$ : $1{,}96\\sqrt{\\frac{0{,}25}{1000}}\\approx 0{,}031$, intervalle <b>[0,469 ; 0,531]</b>. La fréquence observée 0,54 est à l’extérieur : on <b>rejette</b> l’hypothèse avec un risque d’environ 5 % de se tromper (si la pièce est équilibrée, on a quand même environ 5 % de chances de sortir de l’intervalle).</p>` },
 { q: `<p>D’après Bienaymé–Tchebychev, quelle taille $n$ garantit que la fréquence d’un échantillon s’écarte de $p$ de moins de 0,05 avec une probabilité d’au moins 0,95 ?</p>`,
 a: `<p>On veut $P(|F-p|\\ge 0{,}05)\\le 0{,}05$. Il suffit que $\\frac{1}{4n\\times 0{,}05^2}\\le 0{,}05$, soit $n\\ge\\frac{1}{4\\times 0{,}0025\\times 0{,}05}=$ <b>2000</b>. (L’intervalle de fluctuation donnerait $n\\approx 385$ pour $p=0{,}5$ : Tchebychev est sûr mais pessimiste.)</p>` },
 { q: `<p>Lors d’un sondage de 1000 personnes, 620 soutiennent une proposition. Le résultat est-il compatible avec une proportion réelle $p=0{,}6$ dans la population ?</p>`,
 a: `<p>$1{,}96\\sqrt{0{,}6\\times\\frac{0{,}4}{1000}}\\approx 0{,}0304$, intervalle <b>[0,570 ; 0,630]</b>. La fréquence 0,62 est à l’intérieur : le résultat est <b>compatible</b> avec $p=0{,}6$.</p>` },
 { q: `<p>De quel facteur faut-il multiplier la taille de l’échantillon pour que la largeur de l’intervalle de fluctuation soit divisée par 3 ?</p>`,
 a: `<p>La largeur est $2\\times 1{,}96\\sqrt{\\frac{p(1-p)}{n}}$, proportionnelle à $\\frac{1}{\\sqrt{n}}$. Pour la diviser par 3 il faut $\\sqrt{n}$ multiplié par 3, donc $n$ multiplié par <b>9</b>. (Vérifiez sur la figure : $n=100$ puis $n=900$.)</p>` }
 ]
},
en: {
  title: 'Sampling, fluctuation interval and the law of large numbers', level: 'Year 12 (Première → Terminale)',
 observe: `<p>An urn contains a proportion $p$ of red balls. Each “sample” is $n$ draws with replacement, simulated by the computer; we record the frequency of red. Click “Draw 100 samples”: each dot is an observed frequency. The green band is the 95 % fluctuation interval.</p><p>Read the percentage of samples inside the band. Then increase $n$ (10, 100, 1000…) and watch the width of the band and the spread of the dots. Change $p$.</p>`,
 conjecture: `<ul><li>What percentage of the frequencies fall in the band? Is it always about the same?</li><li>How does the width of the band depend on $n$? What sample size halves it?</li><li>What happens to the observed frequency when $n$ is very large?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definition.</b> Let $X\\sim B(n,p)$ and $F=\\frac{X}{n}$ the frequency. Then $E(F)=p$ and $V(F)=\\frac{p(1-p)}{n}$. The (asymptotic) 95 % <b>fluctuation interval</b> is $\\left[p-1.96\\sqrt{\\frac{p(1-p)}{n}},p+1.96\\sqrt{\\frac{p(1-p)}{n}}\\right]$: for large $n,P$($F$ lies in this interval) $\\approx 0.95$. <em>(Accepted result: normal approximation of the binomial law; in practice used for $n\\ge 30,np\\ge 5,n(1-p)\\ge 5$.)</em></p></div>
<div class="thm"><p><b>Theorem (Chebyshev inequality and law of large numbers).</b> For any variable $Y$ with mean $m$ and variance $V$ and any $\\delta>0$: $P(|Y-m|\\ge\\delta)\\le\\frac{V}{\\delta^2}$. Hence for the frequency $F$ of a sample of size $n$: $$\\begin{aligned}P(|F-p|\\ge\\delta) &\\le\\frac{p(1-p)}{n\\delta^2} \\\\ &\\le\\frac{1}{4n\\delta^2} \\to 0\\end{aligned}$$ as $n\\to+\\infty$.</p></div>
<p><b>Proof.</b> V $$\\begin{aligned} &=\\sum p_{i}(y_{i}-m)^2 \\\\ &\\ge\\sum_{|y_{i}-m|\\ge\\delta}p_{i}(y_{i}-m)^2 \\\\ &\\ge\\delta^2\\sum_{|y_{i}-m|\\ge\\delta}p_{i} \\\\ &=\\delta^2P(|Y-m|\\ge\\delta).\\end{aligned}$$ For $F$ apply the inequality with $V(F)=\\frac{p(1-p)}{n}$ (variance of $X$ is $np(1-p)$, then $V\\left(\\frac{X}{n}\\right)=\\frac{V(X)}{n^2}$) and $p(1-p)\\le\\frac{1}{4}$. ∎</p>
<p><b>Interpretation.</b> The width of the interval is proportional to $\\frac{1}{\\sqrt{n}}$: quadrupling $n$ halves the width. And whatever precision $\\delta$ is asked, the probability that the frequency strays further tends to 0: this is the <b>(weak) law of large numbers</b>.</p>`,
 practice: [
 { q: `<p>For $p=0.5$ and $n=100$, give the 95 % fluctuation interval.</p>`,
 a: `<p>$$\\begin{aligned}&\\sqrt{0.5\\times\\frac{0.5}{100}}=0.05; \\\\ &\\ 1.96\\times 0.05=0.098.\\end{aligned}$$ Interval: <b>[0.402, 0.598]</b>.</p>` },
 { q: `<p>A coin is tossed 1000 times and gives 540 heads. At the 95 % level, can we reject the hypothesis that the coin is fair?</p>`,
 a: `<p>Under $p=0.5$: $1.96\\sqrt{\\frac{0.25}{1000}}\\approx 0.031$, interval <b>[0.469, 0.531]</b>. The observed frequency 0.54 is outside: we <b>reject</b> the hypothesis, with about a 5 % risk of being wrong (even a fair coin leaves the interval about 5 % of the time).</p>` },
 { q: `<p>By Chebyshev’s inequality, what size $n$ guarantees that the frequency of a sample differs from $p$ by less than 0.05 with probability at least 0.95?</p>`,
 a: `<p>We want $P(|F-p|\\ge 0.05)\\le 0.05$. It suffices that $\\frac{1}{4n\\times 0.05^2}\\le 0.05$, i.$\\mathrm{e}$. $n\\ge\\frac{1}{4\\times 0.0025\\times 0.05}=$ <b>2000</b>. (The fluctuation interval would give $n\\approx 385$ for $p=0.5$: Chebyshev is safe but pessimistic.)</p>` },
 { q: `<p>In a poll of 1000 people, 620 support a proposal. Is this consistent with a true proportion $p=0.6$ in the population?</p>`,
 a: `<p>$1.96\\sqrt{0.6\\times\\frac{0.4}{1000}}\\approx 0.0304$, interval <b>[0.570, 0.630]</b>. The frequency 0.62 is inside: the result is <b>consistent</b> with $p=0.6$.</p>` },
 { q: `<p>By what factor must the sample size be multiplied for the width of the fluctuation interval to be divided by 3?</p>`,
 a: `<p>The width is $2\\times 1.96\\sqrt{\\frac{p(1-p)}{n}}$, proportional to $\\frac{1}{\\sqrt{n}}$. To divide it by 3 we need $\\sqrt{n}$ multiplied by 3, so $n$ multiplied by <b>9</b>. (Check on the figure: $n=100$, then $n=900$.)</p>` }
 ]
}
},

/* ---------------------------------------------------------------- 7. logarithme décimal */
{ id: 'logarithme-decimal-equations-exponentielles', track: 'francais', lab: 'fre-logexp',
fr: {
  title: 'Logarithme décimal et équations exponentielles', level: 'Terminale',
 observe: `<p>La courbe est celle de $y=a^{x}$, la droite horizontale est $y=b$. Leur intersection donne la solution de $a^{x}=b$. Choisissez $a=2$ et $b=8$, puis $b=16,10,20$.</p><p>Comparez la solution $x$ avec $\\log_{10}(b)$ et avec le quotient de la ligne de résultat. Changez la base : $a=10$ donne quelle solution ?</p>`,
 conjecture: `<ul><li>Quelle opération transforme $b$ en l’exposant $x$ tel que $a^{x}=b$ ?</li><li>Pourquoi le quotient $\\frac{\\log b}{\\log a}$ ne dépend-il pas de la base du logarithme utilisée ?</li><li>Comment le logarithme décimal de $b$ renseigne-t-il sur le nombre de chiffres de $b$ ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définition.</b> Le <b>logarithme décimal</b> est $\\log x=\\frac{\\ln x}{\\ln 10}$ pour $x>0$. Il vérifie $$\\begin{aligned}&\\log 10^{n}=n, \\\\ &10^{\\log x}=x, \\\\ &\\log(xy)=\\log x+\\log y, \\\\ &\\log(x^{n})=n\\log x,\\end{aligned}$$ et il est strictement croissant.</p></div>
<div class="thm"><p><b>Théorème.</b> Soient $a>0,a\\ne 1$ et $b>0$. L’équation $a^{x}=b$ a pour unique solution $x=\\frac{\\ln b}{\\ln a}=\\frac{\\log b}{\\log a}$. Pour l’inéquation $a^{x}<b$ : $x<\\frac{\\ln b}{\\ln a}$ si $a>1$, et $x>\\frac{\\ln b}{\\ln a}$ si $0<a<1$. Enfin un entier $N\\ge 1\\,\\text{s}$’écrit avec $\\lfloor\\log N\\rfloor+1$ chiffres.</p></div>
<p><b>Preuve.</b> $a^{x}=\\mathrm{e}^{x\\ln a}$, donc $a^{x}=b\\iff x\\ln a=\\ln b$ ($\\ln$ est injective) $\\iff x=\\frac{\\ln b}{\\ln a}$, avec $\\ln a\\ne 0$. En divisant numérateur et dénominateur par $\\ln 10$ : $\\frac{\\ln b}{\\ln a}=\\frac{\\log b}{\\log a}$. Pour l’inéquation, $\\ln$ est croissante : $a^{x}<b\\iff x\\ln a<\\ln b$ ; on divise par $\\ln a$, positif si $a>1$ et négatif si $a<1$ (le sens s’inverse). Pour les chiffres : $N$ a $k$ chiffres $\\iff 10^{k-1}\\le N<10^{k}\\iff k-1\\le\\log N<k$ ($\\log$ est croissant) $\\iff k=\\lfloor\\log N\\rfloor+1$. ∎</p>
<p><b>Méthode.</b> Pour une équation du type $2(4^{x})-9\\times 2^{x}+4=0$, on pose $X=2^{x}>0$ (et $4^{x}=X^2$) pour se ramener à une équation du second degré.</p>`,
 practice: [
 { q: `<p>Résoudre $3^{x}=50$ (valeur exacte puis arrondi au centième).</p>`,
 a: `<p>$x=\\frac{\\ln 50}{\\ln 3}=\\frac{\\log 50}{\\log 3}\\approx\\frac{3{,}912}{1{,}099}\\approx$ <b>3,56</b>. Contrôle : $3^{3{,}56}\\approx 50$.</p>` },
 { q: `<p>Trouver le plus petit entier $n$ tel que $0{,}8^{n}<0{,}01$.</p>`,
 a: `<p>$$\\begin{aligned}&0{,}8^{n}<0{,}01 \\\\ &\\iff n\\ln 0{,}8<\\ln 0{,}01 \\\\ &\\iff n>\\frac{\\ln 0{,}01}{\\ln 0{,}8}\\end{aligned}$$ (on divise par $\\ln 0{,}8<0$ : le sens s’inverse) $\\approx 20{,}64$. Donc <b>$n=21$</b>.</p>` },
 { q: `<p>Combien de chiffres compte $2^{100}$ ?</p>`,
 a: `<p>$$\\begin{aligned}\\log 2^{100} &=100\\log 2 \\\\ &\\approx 100\\times 0{,}30103 \\\\ &=30{,}103.\\end{aligned}$$ Nombre de chiffres $=\\lfloor 30{,}103\\rfloor+1=$ <b>31</b>. (En effet $2^{100}\\approx 1{,}27\\times 10^{30}$.)</p>` },
 { q: `<p>Un capital placé à 3 % par an est multiplié chaque année par 1,03. Au bout de combien d’années a-t-il au moins doublé ?</p>`,
 a: `<p>$$\\begin{aligned}&1{,}03^{n}\\ge 2 \\\\ &\\iff n\\ge\\frac{\\ln 2}{\\ln 1{,}03}\\approx\\frac{0{,}6931}{0{,}02956}\\approx 23{,}45\\end{aligned}$$ ($\\ln 1{,}03>0$, le sens est conservé). Donc <b>24 ans</b>.</p>` },
 { q: `<p>Résoudre $2\\times 4^{x}-9\\times 2^{x}+4=0$.</p>`,
 a: `<p>Avec $X=2^{x}>0,4^{x}=X^2$ : $2X^2-9X+4=0$. $\\Delta=81-32=49,X=\\frac{9\\pm 7}{4}$ : $X=4$ ou $X=\\frac{1}{2}$, tous deux $>0$. Donc $2^{x}=4\\Rightarrow x=2$, et $2^{x}=\\frac{1}{2}\\Rightarrow x=-1$. Solutions : <b>$\\{-1\\,;\\,2\\}$</b>.</p>` }
 ]
},
en: {
  title: 'Common logarithm and exponential equations', level: 'Year 12 (Terminale)',
 observe: `<p>The curve is $y=a^{x}$, the horizontal line is $y=b$. Their intersection gives the solution of $a^{x}=b$. Choose $a=2$ and $b=8$, then $b=16,10,20$.</p><p>Compare the solution $x$ with $\\log_{10}(b)$ and with the quotient in the readout. Change the base: what solution does $a=10$ give?</p>`,
 conjecture: `<ul><li>Which operation turns $b$ into the exponent $x$ such that $a^{x}=b$?</li><li>Why does the quotient $\\frac{\\log b}{\\log a}$ not depend on which logarithm base is used?</li><li>How does the common logarithm of $b$ tell you the number of digits of $b$?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definition.</b> The <b>common logarithm</b> is $\\log x=\\frac{\\ln x}{\\ln 10}$ for $x>0$. It satisfies $$\\begin{aligned}&\\log 10^{n}=n, \\\\ &10^{\\log x}=x, \\\\ &\\log(xy)=\\log x+\\log y, \\\\ &\\log(x^{n})=n\\log x,\\end{aligned}$$ and it is strictly increasing.</p></div>
<div class="thm"><p><b>Theorem.</b> Let $a>0,a\\ne 1$ and $b>0$. The equation $a^{x}=b$ has the unique solution $x=\\frac{\\ln b}{\\ln a}=\\frac{\\log b}{\\log a}$. For the inequality $a^{x}<b$: $x<\\frac{\\ln b}{\\ln a}$ if $a>1$, and $x>\\frac{\\ln b}{\\ln a}$ if $0<a<1$. Finally an integer $N\\ge 1$ has $\\lfloor\\log N\\rfloor+1$ digits.</p></div>
<p><b>Proof.</b> $a^{x}=\\mathrm{e}^{x\\ln a}$, so $a^{x}=b\\iff x\\ln a=\\ln b$ ($\\ln$ is injective) $\\iff x=\\frac{\\ln b}{\\ln a}$, with $\\ln a\\ne 0$. Dividing numerator and denominator by $\\ln 10$: $\\frac{\\ln b}{\\ln a}=\\frac{\\log b}{\\log a}$. For the inequality, $\\ln$ is increasing: $a^{x}<b\\iff x\\ln a<\\ln b$; divide by $\\ln a$, positive if $a>1$ and negative if $a<1$ (the inequality flips). For digits: $N$ has $k$ digits $\\iff 10^{k-1}\\le N<10^{k}\\iff k-1\\le\\log N<k$ ($\\log$ is increasing) $\\iff k=\\lfloor\\log N\\rfloor+1$. ∎</p>
<p><b>Method.</b> For an equation such as $2(4^{x})-9\\times 2^{x}+4=0$, put $X=2^{x}>0$ (so $4^{x}=X^2$) to reduce to a quadratic equation.</p>`,
 practice: [
 { q: `<p>Solve $3^{x}=50$ (exact value, then rounded to two decimals).</p>`,
 a: `<p>$x=\\frac{\\ln 50}{\\ln 3}=\\frac{\\log 50}{\\log 3}\\approx\\frac{3.912}{1.099}\\approx$ <b>3.56</b>. Check: $3^{3.56}\\approx 50$.</p>` },
 { q: `<p>Find the smallest integer $n$ such that $0.8^{n}<0.01$.</p>`,
 a: `<p>$$\\begin{aligned}&0.8^{n}<0.01 \\\\ &\\iff n\\ln 0.8<\\ln 0.01 \\\\ &\\iff n>\\frac{\\ln 0.01}{\\ln 0.8}\\end{aligned}$$ (dividing by $\\ln 0.8<0$ flips the inequality) $\\approx 20.64$. So <b>$n=21$</b>.</p>` },
 { q: `<p>How many digits does $2^{100}$ have?</p>`,
 a: `<p>$$\\begin{aligned}\\log 2^{100} &=100\\log 2 \\\\ &\\approx 100\\times 0.30103 \\\\ &=30.103.\\end{aligned}$$ Number of digits $=\\lfloor 30.103\\rfloor+1=$ <b>31</b>. (Indeed $2^{100}\\approx 1.27\\times 10^{30}$.)</p>` },
 { q: `<p>A capital invested at 3 % a year is multiplied by 1.03 each year. After how many years has it at least doubled?</p>`,
 a: `<p>$$\\begin{aligned}&1.03^{n}\\ge 2 \\\\ &\\iff n\\ge\\frac{\\ln 2}{\\ln 1.03}\\approx\\frac{0.6931}{0.02956}\\approx 23.45\\end{aligned}$$ ($\\ln 1.03>0$, the inequality is kept). So <b>24 years</b>.</p>` },
 { q: `<p>Solve $2\\times 4^{x}-9\\times 2^{x}+4=0$.</p>`,
 a: `<p>With $X=2^{x}>0,4^{x}=X^2$: $2X^2-9X+4=0$. $\\Delta=81-32=49,X=\\frac{9\\pm 7}{4}$: $X=4$ or $X=\\frac{1}{2}$, both $>0$. So $2^{x}=4\\Rightarrow x=2$, and $2^{x}=\\frac{1}{2}\\Rightarrow x=-1$. Solutions: <b>$\\{-1,2\\}$</b>.</p>` }
 ]
}
},

/* ---------------------------------------------------------------- 8. récurrence */
{ id: 'recurrence-suites-monotones', track: 'francais', lab: 'fre-recurrence',
fr: {
  title: 'Raisonnement par récurrence et suites définies par récurrence', level: 'Terminale',
 observe: `<p>La suite est définie par $u_{n+1}=f(u_{n})$. Sur le graphe de $f$, on part de $u_{0}$ sur l’axe horizontal, on monte à la courbe, on va à la droite $y=x$ (pointillés) : cela reporte $u_{1}$ sur l’axe. Faites varier $n$ pour dérouler l’escalier.</p><p>Avec $f(x)=\\sqrt{x+k}$, prenez $k=2$ puis $u_{0}=0{,}5$ puis 3,5. Vers quelle valeur la suite va-t-elle ? Passez ensuite à $f(x)=\\frac{2k}{1+x}$.</p>`,
 conjecture: `<ul><li>Le point vert est l’intersection de la courbe et de la droite $y=x$. Quel est son lien avec la limite de la suite ?</li><li>Pour $f=\\sqrt{x+k}$ la suite est-elle monotone ? Selon quelle condition sur $u_{0}$ est-elle croissante ou décroissante ?</li><li>Comment prouver une propriété « pour tout $n$ » comme $0\\le u_{n}\\le 2$ ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Principe de récurrence.</b> Soit $P(n)$ une propriété. Si (initialisation) $P(n_{0})$ est vraie et si (hérédité) pour tout $n\\ge n_{0},P(n)\\Rightarrow P(n+1)$, alors $P(n)$ est vraie pour tout $n\\ge n_{0}$. <em>(Axiome sur les entiers naturels, admis.)</em></p></div>
<div class="thm"><p><b>Théorème de convergence monotone</b> <em>(admis)</em>. Toute suite croissante et majorée converge ; toute suite décroissante et minorée converge.</p></div>
<div class="thm"><p><b>Théorème de la limite.</b> Si $u_{n+1}=f(u_{n})$ avec $f$ continue et si $(u_{n})$ converge vers $L$, alors $L=f(L)$.</p></div>
<p><b>Exemple complet.</b> $u_{0}=0$ et $u_{n+1}=\\sqrt{2+u_{n}}$. Montrons par récurrence $P(n)$ : $0\\le u_{n}\\le u_{n+1}\\le 2$.</p>
<p><em>Initialisation.</em> $u_{0}=0,u_{1}=\\sqrt{2}\\approx 1{,}41$ : $0\\le 0\\le\\sqrt{2}\\le 2$ ✓.<br><em>Hérédité.</em> Supposons $0\\le u_{n}\\le u_{n+1}\\le 2$. En ajoutant 2 : $2\\le 2+u_{n}\\le 2+u_{n+1}\\le 4$, et la fonction racine carrée est croissante : $\\sqrt{2}\\le u_{n+1}\\le u_{n+2}\\le 2$. Comme $0\\le\\sqrt{2}$, on a bien $0\\le u_{n+1}\\le u_{n+2}\\le 2$ : $P(n+1)$ ✓.<br><em>Conclusion.</em> La suite est croissante et majorée par 2 : elle converge vers un réel $L\\in[0\\,;\\,2]$. Par continuité de la racine, $L=\\sqrt{2+L}$, soit $L^2-L-2=0,(L-2)(L+1)=0$. Comme $L\\ge 0$, <b>$L=2$</b>. ∎</p>
<p><b>Preuve du théorème de la limite.</b> $u_{n+1}\\to L$ aussi ; par continuité $f(u_{n})\\to f(L)$ ; par unicité de la limite, $L=f(L)$. ∎ Attention : cela donne les limites <em>possibles</em> ; il faut d’abord prouver que la suite converge.</p>`,
 practice: [
 { q: `<p>Montrer par récurrence que pour tout entier $n\\ge 1$ : $1+2+\\ldots+n=\\frac{n(n+1)}{2}$.</p>`,
 a: `<p><em>Initialisation</em> : $n=1,1=1\\times\\frac{2}{2}$ ✓. <em>Hérédité</em> : si $1+\\ldots+n=\\frac{n(n+1)}{2}$, alors $$\\begin{aligned}1+\\ldots+n+(n+1) &=\\frac{n(n+1)}{2}+(n+1) \\\\ &=\\frac{(n+1)(n+2)}{2},\\end{aligned}$$ c’est la formule au rang $n+1$ ✓. Conclusion : vraie pour tout $n\\ge 1$.</p>` },
 { q: `<p>Montrer par récurrence que $3^{n}\\ge 2n+1$ pour tout entier $n\\ge 0$.</p>`,
 a: `<p><em>Initialisation</em> : $3^0=1\\ge 1$ ✓. <em>Hérédité</em> : si $3^{n}\\ge 2n+1$, alors $3^{n+1}=3\\times 3^{n}\\ge 6n+3\\ge 2n+3=2(n+1)+1$ (car $4n\\ge 0$) ✓.</p>` },
 { q: `<p>$u_{0}=1$ et $u_{n+1}=\\frac{u_{n}}{2}+1$. Montrer que $u_{n}<2$ pour tout $n$, que $(u_{n})$ est croissante, et trouver sa limite.</p>`,
 a: `<p>$u_{n}<2$ : vrai pour $n=0$ ; si $u_{n}<2$ alors $u_{n+1}=\\frac{u_{n}}{2}+1<1+1=2$ ✓. Croissance : $$\\begin{aligned}u_{n+1}-u_{n} &=1-\\frac{u_{n}}{2} \\\\ &=\\frac{2-u_{n}}{2} >0.\\end{aligned}$$ Croissante et majorée : elle converge vers $L$ avec $L=\\frac{L}{2}+1$, donc <b>$L=2$</b>. (Vérification : $v_{n}=2-u_{n}$ vérifie $$\\begin{aligned}&v_{n+1}=\\frac{v_{n}}{2}, \\\\ &v_{n}=\\left(\\frac{1}{2}\\right)^{n}\\to 0.\\end{aligned}$$)</p>` },
 { q: `<p>Montrer que pour tout entier $n\\ge 0,4^{n}-1$ est divisible par 3.</p>`,
 a: `<p><em>Initialisation</em> : $4^0-1=0=3\\times 0$ ✓. <em>Hérédité</em> : si $4^{n}-1=3k$, alors $4^{n+1}-1=4(3k+1)-1=12k+3=3(4k+1)$ ✓.</p>` },
 { q: `<p>$u_{0}=1$ et $u_{n+1}=2u_{n}+1$. Conjecturer une formule pour $u_{n}$, la démontrer, et donner la limite de la suite.</p>`,
 a: `<p>Calcul : 1, 3, 7, 15, … On conjecture $u_{n}=2^{n+1}-1$. <em>Initialisation</em> : $2^1-1=1$ ✓. <em>Hérédité</em> : si $u_{n}=2^{n+1}-1$ alors $u_{n+1}=2(2^{n+1}-1)+1=2^{n+2}-1$ ✓. Donc $u_{n}\\to$ <b>$+\\infty$</b> (ici l’équation $L=2L+1$ donne $L=-1$, mais la suite ne converge pas : la limite éventuelle ne suffit pas).</p>` }
 ]
},
en: {
  title: 'Proof by induction and sequences defined by recurrence', level: 'Year 12 (Terminale)',
 observe: `<p>The sequence is defined by $u_{n+1}=f(u_{n})$. On the graph of $f$, start from $u_{0}$ on the horizontal axis, go up to the curve, then across to the line $y=x$ (dashed): this carries $u_{1}$ back to the axis. Vary $n$ to unroll the staircase.</p><p>With $f(x)=\\sqrt{x+k}$, take $k=2$ then $u_{0}=0.5$ then 3.5. Which value does the sequence approach? Then switch to $f(x)=\\frac{2k}{1+x}$.</p>`,
 conjecture: `<ul><li>The green point is the intersection of the curve and the line $y=x$. How is it related to the limit of the sequence?</li><li>For $f=\\sqrt{x+k}$, is the sequence monotone? Under which condition on $u_{0}$ is it increasing or decreasing?</li><li>How do we prove a property “for all $n$” such as $0\\le u_{n}\\le 2$?</li></ul>`,
 formalise: `<div class="thm"><p><b>Principle of induction.</b> Let $P(n)$ be a statement. If (base case) $P(n_{0})$ is true and if (inductive step) for all $n\\ge n_{0},P(n)\\Rightarrow P(n+1)$, then $P(n)$ is true for all $n\\ge n_{0}$. <em>(Axiom of the natural numbers, accepted.)</em></p></div>
<div class="thm"><p><b>Monotone convergence theorem</b> <em>(accepted)</em>. Every increasing sequence bounded above converges; every decreasing sequence bounded below converges.</p></div>
<div class="thm"><p><b>Limit theorem.</b> If $u_{n+1}=f(u_{n})$ with $f$ continuous and $(u_{n})$ converges to $L$, then $L=f(L)$.</p></div>
<p><b>Complete example.</b> $u_{0}=0$ and $u_{n+1}=\\sqrt{2+u_{n}}$. We prove by induction $P(n)$: $0\\le u_{n}\\le u_{n+1}\\le 2$.</p>
<p><em>Base case.</em> $u_{0}=0,u_{1}=\\sqrt{2}\\approx 1.41$: $0\\le 0\\le\\sqrt{2}\\le 2$ ✓.<br><em>Inductive step.</em> Assume $0\\le u_{n}\\le u_{n+1}\\le 2$. Adding 2: $2\\le 2+u_{n}\\le 2+u_{n+1}\\le 4$, and the square root is increasing: $\\sqrt{2}\\le u_{n+1}\\le u_{n+2}\\le 2$. Since $0\\le\\sqrt{2}$, we get $0\\le u_{n+1}\\le u_{n+2}\\le 2$: $P(n+1)$ ✓.<br><em>Conclusion.</em> The sequence is increasing and bounded by 2: it converges to some $L\\in[0,2]$. By continuity of the square root, $L=\\sqrt{2+L}$, i.$\\mathrm{e}$. $L^2-L-2=0,(L-2)(L+1)=0$. Since $L\\ge 0$, <b>$L=2$</b>. ∎</p>
<p><b>Proof of the limit theorem.</b> $u_{n+1}\\to L$ too; by continuity $f(u_{n})\\to f(L)$; by uniqueness of limits, $L=f(L)$. ∎ Warning: this only gives the <em>possible</em> limits; you must first prove that the sequence converges.</p>`,
 practice: [
 { q: `<p>Prove by induction that for every integer $n\\ge 1$: $1+2+\\ldots+n=\\frac{n(n+1)}{2}$.</p>`,
 a: `<p><em>Base</em>: $n=1,1=1\\times\\frac{2}{2}$ ✓. <em>Step</em>: if $1+\\ldots+n=\\frac{n(n+1)}{2}$, then $$\\begin{aligned}1+\\ldots+n+(n+1) &=\\frac{n(n+1)}{2}+(n+1) \\\\ &=\\frac{(n+1)(n+2)}{2},\\end{aligned}$$ the formula at rank $n+1$ ✓. Conclusion: true for all $n\\ge 1$.</p>` },
 { q: `<p>Prove by induction that $3^{n}\\ge 2n+1$ for every integer $n\\ge 0$.</p>`,
 a: `<p><em>Base</em>: $3^0=1\\ge 1$ ✓. <em>Step</em>: if $3^{n}\\ge 2n+1$, then $3^{n+1}=3\\times 3^{n}\\ge 6n+3\\ge 2n+3=2(n+1)+1$ (since $4n\\ge 0$) ✓.</p>` },
 { q: `<p>$u_{0}=1$ and $u_{n+1}=\\frac{u_{n}}{2}+1$. Show that $u_{n}<2$ for all $n$, that $(u_{n})$ is increasing, and find its limit.</p>`,
 a: `<p>$u_{n}<2$: true for $n=0$; if $u_{n}<2$ then $u_{n+1}=\\frac{u_{n}}{2}+1<1+1=2$ ✓. Monotonic: $$\\begin{aligned}u_{n+1}-u_{n} &=1-\\frac{u_{n}}{2} \\\\ &=\\frac{2-u_{n}}{2} >0.\\end{aligned}$$ Increasing and bounded above: it converges to $L$ with $L=\\frac{L}{2}+1$, so <b>$L=2$</b>. (Check: $v_{n}=2-u_{n}$ satisfies $$\\begin{aligned}&v_{n+1}=\\frac{v_{n}}{2}, \\\\ &v_{n}=\\left(\\frac{1}{2}\\right)^{n}\\to 0.\\end{aligned}$$)</p>` },
 { q: `<p>Show that for every integer $n\\ge 0,4^{n}-1$ is divisible by 3.</p>`,
 a: `<p><em>Base</em>: $4^0-1=0=3\\times 0$ ✓. <em>Step</em>: if $4^{n}-1=3k$, then $4^{n+1}-1=4(3k+1)-1=12k+3=3(4k+1)$ ✓.</p>` },
 { q: `<p>$u_{0}=1$ and $u_{n+1}=2u_{n}+1$. Conjecture a formula for $u_{n}$, prove it, and give the limit of the sequence.</p>`,
 a: `<p>Computing: 1, 3, 7, 15, … Conjecture $u_{n}=2^{n+1}-1$. <em>Base</em>: $2^1-1=1$ ✓. <em>Step</em>: if $u_{n}=2^{n+1}-1$ then $u_{n+1}=2(2^{n+1}-1)+1=2^{n+2}-1$ ✓. So $u_{n}\\to$ <b>$+\\infty$</b> (the equation $L=2L+1$ gives $L=-1$, but the sequence does not converge: a candidate limit is not enough).</p>` }
 ]
}
},

/* ---------------------------------------------------------------- 9. plans de l'espace */
{ id: 'plans-vecteurs-espace', track: 'francais', lab: 'fre-plan',
fr: {
  title: 'Équations de plans et produit scalaire dans l’espace', level: 'Terminale',
 observe: `<p>Le parallélogramme bleu représente le plan $ax+by+cz=d$. La flèche verte part du point du plan le plus proche de l’origine : c’est le vecteur normal $\\overrightarrow{n}(a\\,;\\,b\\,;\\,c)$ (normalisé). Le point $M$ est relié à son projeté orthogonal $H$ sur le plan.</p><p>Modifiez $a,b,c$ : comment le plan s’oriente-t-il ? Modifiez $d$ puis la position de $M$ et lisez la distance de $M$ au plan et la valeur de $ax+by+cz-d$ en $M$. Tournez la vue avec le curseur.</p>`,
 conjecture: `<ul><li>Quand $M$ est dans le plan, que vaut $ax+by+cz-d$ ? Quel est le rôle du vecteur $(a\\,;\\,b\\,;\\,c)$ ?</li><li>Comment la distance de $M$ au plan se calcule-t-elle à partir de cette valeur et de la norme de $\\overrightarrow{n}$ ?</li><li>Quel angle fait $MH$ avec le plan ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Produit scalaire.</b> Pour $\\overrightarrow{u}(x\\,;\\,y\\,;\\,z)$ et $\\overrightarrow{v}(x'\\,;\\,y'\\,;\\,z')$ dans un repère orthonormé : $$\\begin{aligned}&\\overrightarrow{u}\\cdot \\overrightarrow{v} \\\\ &\\quad =xx'+yy'+zz' \\\\ &\\quad =\\Vert \\overrightarrow{u}\\Vert\\Vert \\overrightarrow{v}\\Vert\\cos\\theta; \\\\ &\\ \\overrightarrow{u}\\perp \\overrightarrow{v}\\iff \\overrightarrow{u}\\cdot \\overrightarrow{v}=0; \\\\ &\\ \\Vert \\overrightarrow{u}\\Vert=\\sqrt{x^2+y^2+z^2}.\\end{aligned}$$</p></div>
<div class="thm"><p><b>Théorème.</b> (1) Le plan passant par $A$ et de vecteur normal $\\overrightarrow{n}(a\\,;\\,b\\,;\\,c)\\ne 0$ a pour équation $ax+by+cz=d$, avec $d=\\overrightarrow{n}\\cdot \\overrightarrow{OA}$ ; réciproquement toute équation $ax+by+cz=d$ $((a\\,;\\,b\\,;\\,c)\\ne 0)$ est celle d’un plan de vecteur normal $(a\\,;\\,b\\,;\\,c)$.<br>(2) Le projeté orthogonal de $M$ sur ce plan est $H=M-\\frac{\\overrightarrow{n}\\cdot \\overrightarrow{OM}-d}{\\Vert \\overrightarrow{n}\\Vert^2}\\times \\overrightarrow{n}$, et la distance de $M$ au plan est $\\frac{|ax_{M}+by_{M}+cz_{M}-d|}{\\sqrt{a^2+b^2+c^2}}$.</p></div>
<p><b>Preuve.</b> (1) $M$ appartient au plan $$\\begin{aligned}&\\iff \\overrightarrow{AM}\\perp \\overrightarrow{n} \\\\ &\\iff \\overrightarrow{n}\\cdot \\overrightarrow{AM}=0 \\\\ &\\iff \\overrightarrow{n}\\cdot \\overrightarrow{OM}=\\overrightarrow{n}\\cdot \\overrightarrow{OA} \\\\ &\\iff ax+by+cz=d.\\end{aligned}$$ Réciproquement, une solution $A$ de l’équation existe (par exemple en annulant deux coordonnées et en résolvant la troisième, coefficient non nul) et on reprend l’équivalence.</p>
<p>(2) Posons $t=\\frac{\\overrightarrow{n}\\cdot \\overrightarrow{OM}-d}{\\Vert \\overrightarrow{n}\\Vert^2}$ et $H=M-t\\overrightarrow{n}$. Alors $\\overrightarrow{n}\\cdot \\overrightarrow{OH}=\\overrightarrow{n}\\cdot \\overrightarrow{OM}-t\\Vert \\overrightarrow{n}\\Vert^2=d$ : $H$ est dans le plan. $\\overrightarrow{HM}=t\\overrightarrow{n}$ est colinéaire à $\\overrightarrow{n}$, donc orthogonal au plan : $H$ est le projeté orthogonal. Pour tout point $P$ du plan, $MP^2=MH^2+HP^2$ (Pythagore, $\\overrightarrow{HM}\\perp \\overrightarrow{HP}$) $\\ge MH^2$ : $H$ est le point le plus proche. La distance est $MH=|t|\\Vert \\overrightarrow{n}\\Vert=\\frac{|\\overrightarrow{n}\\cdot \\overrightarrow{OM}-d|}{\\Vert \\overrightarrow{n}\\Vert}$. ∎</p>
<p><b>Angle entre deux plans.</b> C’est l’angle (aigu) entre leurs vecteurs normaux : $\\cos\\theta=\\frac{|\\overrightarrow{n}_{1}\\cdot \\overrightarrow{n}_{2}|}{\\Vert \\overrightarrow{n}_{1}\\Vert\\Vert \\overrightarrow{n}_{2}\\Vert}$. Deux plans sont parallèles si leurs vecteurs normaux sont colinéaires, perpendiculaires si $\\overrightarrow{n}_{1}\\cdot \\overrightarrow{n}_{2}=0$.</p>`,
 practice: [
 { q: `<p>Donner une équation du plan passant par $A(1\\,;\\,0\\,;\\,2)$ de vecteur normal $\\overrightarrow{n}(2\\,;\\,-1\\,;\\,3)$.</p>`,
 a: `<p>$2x-y+3z=d$ avec $d=2\\times 1-0+3\\times 2=8$ : <b>$2x-y+3z=8$</b>.</p>` },
 { q: `<p>Trouver l’équation du plan $(ABC)$ avec $A(1\\,;\\,0\\,;\\,0),B(0\\,;\\,2\\,;\\,0),C(0\\,;\\,0\\,;\\,3)$.</p>`,
 a: `<p>$\\overrightarrow{AB}(-1\\,;\\,2\\,;\\,0),\\overrightarrow{AC}(-1\\,;\\,0\\,;\\,3)$. Cherchons $\\overrightarrow{n}(a\\,;\\,b\\,;\\,c)$ orthogonal aux deux : $-a+2b=0$ et $-a+3c=0$. Avec $a=6$ : $b=3,c=2$. Plan : $6x+3y+2z=d,d=6$ (en $A$). Vérification : $B$ : 6 ✓, $C$ : 6 ✓. <b>$6x+3y+2z=6$</b>.</p>` },
 { q: `<p>Calculer la distance du point $M(2\\,;\\,2\\,;\\,2)$ au plan $x+2y+2z=3$ et les coordonnées du projeté $H$. (Vérifiez avec la figure réglée sur $a=1,b=c=2,d=3$.)</p>`,
 a: `<p>$\\Vert \\overrightarrow{n}\\Vert=\\sqrt{1+4+4}=3$. $\\overrightarrow{n}\\cdot \\overrightarrow{OM}-d=2+4+4-3=7$. Distance $=$ <b>$\\frac{7}{3}$</b> $\\approx 2{,}33$. $H=M-\\frac{7}{9}\\overrightarrow{n}=\\left(2-\\frac{7}{9}\\,;\\,2-\\frac{14}{9}\\,;\\,2-\\frac{14}{9}\\right)=$ <b>$\\left(\\frac{11}{9}\\,;\\,\\frac{4}{9}\\,;\\,\\frac{4}{9}\\right)$</b>. Vérification : $$\\begin{aligned}\\frac{11}{9}+\\frac{8}{9}+\\frac{8}{9} &=\\frac{27}{9} =3\\end{aligned}$$ ✓.</p>` },
 { q: `<p>Quel est l’angle entre les plans $x+y=0$ et $y+z=0$ ?</p>`,
 a: `<p>$\\overrightarrow{n}_{1}(1\\,;\\,1\\,;\\,0),\\overrightarrow{n}_{2}(0\\,;\\,1\\,;\\,1)$ : $\\overrightarrow{n}_{1}\\cdot \\overrightarrow{n}_{2}=1$ et $\\Vert \\overrightarrow{n}_{1}\\Vert=\\Vert \\overrightarrow{n}_{2}\\Vert=\\sqrt{2}$. $\\cos\\theta=\\frac{1}{2}$, donc $\\theta=$ <b>$60^\\circ$</b>.</p>` },
 { q: `<p>Trouver l’intersection du plan $x+y+z=6$ avec la droite passant par $A(1\\,;\\,1\\,;\\,1)$ et de vecteur directeur $\\overrightarrow{u}(1\\,;\\,2\\,;\\,-1)$. Cette droite est-elle orthogonale au plan ?</p>`,
 a: `<p>Point de la droite : $(1+t\\,;\\,1+2t\\,;\\,1-t)$. Somme des coordonnées : $3+2t=6\\iff t=\\frac{3}{2}$. Intersection : <b>$\\left(\\frac{5}{2}\\,;\\,4\\,;\\,-\\frac{1}{2}\\right)$</b>. Vérification : $2{,}5+4-0{,}5=6$ ✓. La droite est orthogonale au plan si $\\overrightarrow{u}$ est colinéaire à $\\overrightarrow{n}(1\\,;\\,1\\,;\\,1)$ : ce n’est pas le cas, donc <b>non</b>.</p>` }
 ]
},
en: {
  title: 'Equations of planes and the dot product in space', level: 'Year 12 (Terminale)',
 observe: `<p>The blue parallelogram represents the plane $ax+by+cz=d$. The green arrow starts at the point of the plane closest to the origin: it is the normal vector $\\overrightarrow{n}(a,b,c)$ (normalised). The point $M$ is joined to its orthogonal projection $H$ on the plane.</p><p>Change $a,b,c$: how does the plane turn? Change $d$, then the position of $M$, and read the distance from $M$ to the plane and the value of $ax+by+cz-d$ at $M$. Rotate the view with the slider.</p>`,
 conjecture: `<ul><li>When $M$ is in the plane, what is $ax+by+cz-d$? What is the role of the vector $(a,b,c)$?</li><li>How is the distance from $M$ to the plane computed from this value and the norm of $\\overrightarrow{n}$?</li><li>What angle does $MH$ make with the plane?</li></ul>`,
 formalise: `<div class="thm"><p><b>Dot product.</b> For $\\overrightarrow{u}(x,y,z)$ and $\\overrightarrow{v}(x',y',z')$ in an orthonormal frame: $$\\begin{aligned}&\\overrightarrow{u}\\cdot \\overrightarrow{v} \\\\ &\\quad =xx'+yy'+zz' \\\\ &\\quad =\\Vert \\overrightarrow{u}\\Vert\\Vert \\overrightarrow{v}\\Vert\\cos\\theta; \\\\ &\\ \\overrightarrow{u}\\perp \\overrightarrow{v}\\iff \\overrightarrow{u}\\cdot \\overrightarrow{v}=0; \\\\ &\\ \\Vert \\overrightarrow{u}\\Vert=\\sqrt{x^2+y^2+z^2}.\\end{aligned}$$</p></div>
<div class="thm"><p><b>Theorem.</b> (1) The plane through $A$ with normal vector $\\overrightarrow{n}(a,b,c)\\ne 0$ has equation $ax+by+cz=d$, with $d=\\overrightarrow{n}\\cdot \\overrightarrow{OA}$; conversely any equation $ax+by+cz=d$ $((a,b,c)\\ne 0)$ is that of a plane with normal vector $(a,b,c)$.<br>(2) The orthogonal projection of $M$ on this plane is $H=M-\\frac{\\overrightarrow{n}\\cdot \\overrightarrow{OM}-d}{\\Vert \\overrightarrow{n}\\Vert^2}\\times \\overrightarrow{n}$, and the distance from $M$ to the plane is $\\frac{|ax_{M}+by_{M}+cz_{M}-d|}{\\sqrt{a^2+b^2+c^2}}$.</p></div>
<p><b>Proof.</b> (1) $M$ is in the plane $$\\begin{aligned}&\\iff \\overrightarrow{AM}\\perp \\overrightarrow{n} \\\\ &\\iff \\overrightarrow{n}\\cdot \\overrightarrow{AM}=0 \\\\ &\\iff \\overrightarrow{n}\\cdot \\overrightarrow{OM}=\\overrightarrow{n}\\cdot \\overrightarrow{OA} \\\\ &\\iff ax+by+cz=d.\\end{aligned}$$ Conversely, the equation has a solution $A$ (for instance set two coordinates to 0 and solve for the third, whose coefficient is non-zero), and we reuse the equivalence.</p>
<p>(2) Put $t=\\frac{\\overrightarrow{n}\\cdot \\overrightarrow{OM}-d}{\\Vert \\overrightarrow{n}\\Vert^2}$ and $H=M-t\\overrightarrow{n}$. Then $\\overrightarrow{n}\\cdot \\overrightarrow{OH}=\\overrightarrow{n}\\cdot \\overrightarrow{OM}-t\\Vert \\overrightarrow{n}\\Vert^2=d$: $H$ is in the plane. $\\overrightarrow{HM}=t\\overrightarrow{n}$ is collinear with $\\overrightarrow{n}$, hence orthogonal to the plane: $H$ is the orthogonal projection. For any point $P$ of the plane, $MP^2=MH^2+HP^2$ (Pythagoras, $\\overrightarrow{HM}\\perp \\overrightarrow{HP}$) $\\ge MH^2$: $H$ is the closest point. The distance is $MH=|t|\\Vert \\overrightarrow{n}\\Vert=\\frac{|\\overrightarrow{n}\\cdot \\overrightarrow{OM}-d|}{\\Vert \\overrightarrow{n}\\Vert}$. ∎</p>
<p><b>Angle between two planes.</b> It is the acute angle between their normal vectors: $\\cos\\theta=\\frac{|\\overrightarrow{n}_{1}\\cdot \\overrightarrow{n}_{2}|}{\\Vert \\overrightarrow{n}_{1}\\Vert\\Vert \\overrightarrow{n}_{2}\\Vert}$. Two planes are parallel if their normals are collinear, perpendicular if $\\overrightarrow{n}_{1}\\cdot \\overrightarrow{n}_{2}=0$.</p>`,
 practice: [
 { q: `<p>Give an equation of the plane through $A(1,0,2)$ with normal vector $\\overrightarrow{n}(2,-1,3)$.</p>`,
 a: `<p>$2x-y+3z=d$ with $d=2\\times 1-0+3\\times 2=8$: <b>$2x-y+3z=8$</b>.</p>` },
 { q: `<p>Find the equation of the plane $(ABC)$ with $A(1,0,0),B(0,2,0),C(0,0,3)$.</p>`,
 a: `<p>$\\overrightarrow{AB}(-1,2,0),\\overrightarrow{AC}(-1,0,3)$. Look for $\\overrightarrow{n}(a,b,c)$ orthogonal to both: $-a+2b=0$ and $-a+3c=0$. With $a=6$: $b=3,c=2$. Plane: $6x+3y+2z=d,d=6$ (at $A$). Check: $B$: 6 ✓, $C$: 6 ✓. <b>$6x+3y+2z=6$</b>.</p>` },
 { q: `<p>Compute the distance from $M(2,2,2)$ to the plane $x+2y+2z=3$ and the coordinates of the projection $H$. (Check with the figure set to $a=1,b=c=2,d=3$.)</p>`,
 a: `<p>$\\Vert \\overrightarrow{n}\\Vert=\\sqrt{1+4+4}=3$. $\\overrightarrow{n}\\cdot \\overrightarrow{OM}-d=2+4+4-3=7$. Distance $=$ <b>$\\frac{7}{3}$</b> $\\approx 2.33$. $H=M-\\frac{7}{9}\\overrightarrow{n}=\\left(2-\\frac{7}{9},2-\\frac{14}{9},2-\\frac{14}{9}\\right)=$ <b>$\\left(\\frac{11}{9},\\frac{4}{9},\\frac{4}{9}\\right)$</b>. Check: $$\\begin{aligned}\\frac{11}{9}+\\frac{8}{9}+\\frac{8}{9} &=\\frac{27}{9} =3\\end{aligned}$$ ✓.</p>` },
 { q: `<p>What is the angle between the planes $x+y=0$ and $y+z=0$?</p>`,
 a: `<p>$\\overrightarrow{n}_{1}(1,1,0),\\overrightarrow{n}_{2}(0,1,1)$: $\\overrightarrow{n}_{1}\\cdot \\overrightarrow{n}_{2}=1$ and $\\Vert \\overrightarrow{n}_{1}\\Vert=\\Vert \\overrightarrow{n}_{2}\\Vert=\\sqrt{2}$. $\\cos\\theta=\\frac{1}{2}$, so $\\theta=$ <b>$60^\\circ$</b>.</p>` },
 { q: `<p>Find the intersection of the plane $x+y+z=6$ with the line through $A(1,1,1)$ with direction vector $\\overrightarrow{u}(1,2,-1)$. Is the line orthogonal to the plane?</p>`,
 a: `<p>Point of the line: $(1+t,1+2t,1-t)$. Sum of coordinates: $3+2t=6\\iff t=\\frac{3}{2}$. Intersection: <b>$\\left(\\frac{5}{2},4,-\\frac{1}{2}\\right)$</b>. Check: $2.5+4-0.5=6$ ✓. The line is orthogonal to the plane if $\\overrightarrow{u}$ is collinear with $\\overrightarrow{n}(1,1,1)$: it is not, so <b>no</b>.</p>` }
 ]
}
},

/* ---------------------------------------------------------------- 10. arithmétique */
{ id: 'arithmetique-congruences-bezout', track: 'francais', lab: 'fre-bezout',
fr: {
  title: 'Arithmétique : congruences et théorème de Bézout', level: 'Terminale',
 observe: `<p>Les points sont les restes $0,1,\\ldots,m-1$ placés sur un cercle. Le polygone relie les multiples $0,a,2a,3a\\ldots$ <b>modulo $m$</b>. Commencez avec $a=7$ et $m=12$ : tous les restes sont atteints. Essayez $a=8,m=12$, puis $a=5,m=12;\\ a=6,m=15$.</p><p>Lisez $\\operatorname{pgcd}(a,m)$, le nombre de restes atteints, la relation de Bézout et l’éventuel inverse.</p>`,
 conjecture: `<ul><li>Combien de restes les multiples de $a$ atteignent-ils, en fonction de $\\operatorname{pgcd}(a,m)$ ?</li><li>Quand tous les restes sont-ils atteints ? Que signifie alors « 1 est atteint » pour $a$ ?</li><li>Quel lien entre la relation $a\\cdot u+m\\cdot v=$ pgcd et l’inverse de $a$ modulo $m$ ?</li></ul>`,
 formalise: `<div class="thm"><p><b>Définition.</b> $a\\equiv b$ $(\\operatorname{mod}m)$ si $m$ divise $a-b$, c’est-à-dire si $a$ et $b$ ont le même reste dans la division par $m$. Les congruences sont compatibles avec l’addition et la multiplication : si $a\\equiv a'$ et $b\\equiv b'$ $(\\operatorname{mod}m)$, alors $a+b\\equiv a'+b',ab\\equiv a'b'$ et $a^{k}\\equiv a'^{k}$.</p></div>
<div class="thm"><p><b>Théorème de Bézout.</b> Soient $a,b$ des entiers non tous deux nuls et $g=\\operatorname{pgcd}(a,b)$. Il existe des entiers $u,v$ tels que $au+bv=g$. En particulier $a$ et $b$ sont premiers entre eux si et seulement si il existe $u,v$ avec $au+bv=1$.</p></div>
<p><b>Preuve.</b> L’ensemble $E=\\{ax+by\\mid x,y\\in\\mathbb{Z}\\}$ contient des entiers strictement positifs $(a^2+b^2>0)$ ; soit $d$ son plus petit élément strictement positif, $d=au+bv$. Division euclidienne de $a$ par $d$ : $a=qd+r,0\\le r<d$. Alors $r=a-q(au+bv)\\in E$ et $r<d$ : par minimalité, $r=0$, donc $d$ divise $a$ ; de même $d$ divise $b$. Ainsi $d\\le g$ (diviseur commun) ; et $g$ divise $au+bv=d$, donc $g\\le d$. D’où $d=g$. Enfin, si $au+bv=1$ tout diviseur commun divise 1, donc pgcd $=1$. ∎</p>
<div class="thm"><p><b>Corollaires.</b> (<em>Gauss</em>) Si $a$ divise $bc$ et $\\operatorname{pgcd}(a,b)=1$, alors $a$ divise $c$. (<em>Inverse</em>) $a$ est inversible modulo $m$ (il existe $u$ avec $au\\equiv 1(\\operatorname{mod}m)$) si et seulement si $\\operatorname{pgcd}(a,m)=1$ ; on l’obtient par l’algorithme d’Euclide étendu. (<em>Équation</em>) $ax\\equiv c$ $(\\operatorname{mod}m)$ a des solutions si et seulement si $\\operatorname{pgcd}(a,m)$ divise $c$.</p></div>
<p><b>Preuve.</b> Gauss : $1=au+bv$ donne $c=acu+bcv$, somme de deux multiples de $a$. Inverse : si $au+mv=1$ alors $au\\equiv 1(\\operatorname{mod}m)$ ; réciproquement $au\\equiv 1$ signifie $au-1=mk$, donc $au-mk=1$ et pgcd $=1$. Équation : $ax\\equiv c\\iff ax-my=c$ pour un entier $y$, et $ax+m(-y)$ parcourt exactement les multiples de $g$ (Bézout). ∎ <em>Sur la figure :</em> les multiples de $a$ modulo $m$ atteignent $\\frac{m}{\\operatorname{pgcd}(a,m)}$ restes (ce nombre est l’ordre additif de $a$ ; sa justification complète n’est pas donnée ici).</p>`,
 practice: [
 { q: `<p>Trouver les deux derniers chiffres de $7^{100}$.</p>`,
 a: `<p>$7^2=49,7^4=2401\\equiv 1\\pmod{100}$. Donc $7^{100}=(7^4)^{25}\\equiv 1^{25}=1\\pmod{100}$ : les deux derniers chiffres sont <b>01</b>.</p>` },
 { q: `<p>Par l’algorithme d’Euclide, trouver $u,v$ tels que $35u+12v=1$, puis l’inverse de 35 modulo 12.</p>`,
 a: `<p>$35=2\\times 12+11;\\ 12=1\\times 11+1$. Donc $1=12-11=12-(35-2\\times 12)=3\\times 12-35$, soit <b>$35\\times(-1)+12\\times 3=1$</b>. Ainsi $35\\times(-1)\\equiv 1\\pmod{12}$ : l’inverse est $-1\\equiv$ <b>11</b> $\\pmod{12}$. Contrôle : $35\\times 11=385=32\\times 12+1$ ✓.</p>` },
 { q: `<p>Résoudre $7x\\equiv 3\\pmod{12}$.</p>`,
 a: `<p>$\\operatorname{pgcd}(7,12)=1$ : 7 est inversible. $7\\times 7=49=4\\times 12+1$, donc l’inverse de 7 est 7. En multipliant par 7 : $x\\equiv 21\\equiv 9\\pmod{12}$. Solution : <b>$x\\equiv 9\\pmod{12}$</b>. Contrôle : $7\\times 9=63=5\\times 12+3$ ✓.</p>` },
 { q: `<p>Montrer que le carré d’un entier est congru à 0 ou 1 modulo 4. En déduire que 2027 n’est pas la somme de deux carrés d’entiers.</p>`,
 a: `<p>Modulo $4,n\\equiv 0,1,2$ ou $3;\\ n^2\\equiv 0,1,4\\equiv 0,9\\equiv 1$. Donc $x^2+y^2\\equiv 0,1$ ou 2 $\\pmod{4}$, jamais 3. Or $2027=4\\times 506+3\\equiv 3\\pmod{4}$ : <b>2027 n’est pas une somme de deux carrés</b>.</p>` },
 { q: `<p>Résoudre dans $\\mathbb{Z}^2$ l’équation $15x+21y=9$.</p>`,
 a: `<p>$\\operatorname{pgcd}(15,21)=3$ divise 9 : on divise par 3 : $5x+7y=3$. Bézout : $5\\times 3+7\\times(-2)=1$, donc $(x_{0},y_{0})=(9\\,;\\,-6)$ vérifie $5\\times 9+7\\times(-6)=45-42=3$. Si $(x,y)$ est une autre solution : $5(x-9)=-7(y+6);\\ 7$ divise $5(x-9)$ avec $\\operatorname{pgcd}(7,5)=1$, donc (Gauss) $x-9=7k$, puis $y+6=-5k$. Solutions : <b>$(9+7k\\,;\\,-6-5k),k\\in\\mathbb{Z}$</b>.</p>` }
 ]
},
en: {
  title: 'Arithmetic: congruences and Bézout’s theorem', level: 'Year 12 (Terminale)',
 observe: `<p>The dots are the residues $0,1,\\ldots,m-1$ placed on a circle. The polygon joins the multiples $0,a,2a,3a\\ldots$ <b>modulo $m$</b>. Start with $a=7$ and $m=12$: every residue is reached. Try $a=8,m=12$, then $a=5,m=12;\\ a=6,m=15$.</p><p>Read gcd$(a,m)$, the number of residues reached, the Bézout relation and the inverse if there is one.</p>`,
 conjecture: `<ul><li>How many residues do the multiples of $a$ reach, in terms of gcd$(a,m)$?</li><li>When are all residues reached? What does “1 is reached” mean for $a$?</li><li>How is the relation $a\\cdot u+m\\cdot v=$ gcd linked to the inverse of $a$ modulo $m$?</li></ul>`,
 formalise: `<div class="thm"><p><b>Definition.</b> $a\\equiv b$ $(\\operatorname{mod}m)$ if $m$ divides $a-b$, i.$\\mathrm{e}$. if $a$ and $b$ leave the same remainder on division by $m$. Congruences are compatible with addition and multiplication: if $a\\equiv a'$ and $b\\equiv b'$ $(\\operatorname{mod}m)$, then $a+b\\equiv a'+b',ab\\equiv a'b'$ and $a^{k}\\equiv a'^{k}$.</p></div>
<div class="thm"><p><b>Bézout’s theorem.</b> Let $a,b$ be integers, not both zero, and $g=$ gcd$(a,b)$. There exist integers $u,v$ with $au+bv=g$. In particular $a$ and $b$ are coprime if and only if there exist $u,v$ with $au+bv=1$.</p></div>
<p><b>Proof.</b> The set $E=\\{ax+by\\mid x,y\\in\\mathbb{Z}\\}$ contains positive integers $(a^2+b^2>0)$; let $d$ be its smallest positive element, $d=au+bv$. Euclidean division of $a$ by $d$: $a=qd+r,0\\le r<d$. Then $r=a-q(au+bv)\\in E$ and $r<d$: by minimality $r=0$, so $d$ divides $a$; likewise $d$ divides $b$. So $d\\le g$ (a common divisor); and $g$ divides $au+bv=d$, so $g\\le d$. Hence $d=g$. Finally, if $au+bv=1$ every common divisor divides 1, so gcd $=1$. ∎</p>
<div class="thm"><p><b>Corollaries.</b> (<em>Gauss</em>) If $a$ divides $bc$ and gcd$(a,b)=1$, then $a$ divides $c$. (<em>Inverse</em>) $a$ is invertible modulo $m$ (there is $u$ with $au\\equiv 1(\\operatorname{mod}m)$) if and only if gcd$(a,m)=1$; it is found with the extended Euclidean algorithm. (<em>Equation</em>) $ax\\equiv c$ $(\\operatorname{mod}m)$ has solutions if and only if gcd$(a,m)$ divides $c$.</p></div>
<p><b>Proof.</b> Gauss: $1=au+bv$ gives $c=acu+bcv$, a sum of two multiples of $a$. Inverse: if $au+mv=1$ then $au\\equiv 1(\\operatorname{mod}m)$; conversely $au\\equiv 1$ means $au-1=mk$, so $au-mk=1$ and gcd $=1$. Equation: $ax\\equiv c\\iff ax-my=c$ for some integer $y$, and $ax+m(-y)$ runs through exactly the multiples of $g$ (Bézout). ∎ <em>On the figure:</em> the multiples of $a$ modulo $m$ reach $m$/gcd$(a,m)$ residues (this is the additive order of $a$; its full justification is not given here).</p>`,
 practice: [
 { q: `<p>Find the last two digits of $7^{100}$.</p>`,
 a: `<p>$7^2=49,7^4=2401\\equiv 1\\pmod{100}$. So $7^{100}=(7^4)^{25}\\equiv 1^{25}=1\\pmod{100}$: the last two digits are <b>01</b>.</p>` },
 { q: `<p>Using Euclid’s algorithm, find $u,v$ with $35u+12v=1$, then the inverse of 35 modulo 12.</p>`,
 a: `<p>$35=2\\times 12+11;\\ 12=1\\times 11+1$. So $1=12-11=12-(35-2\\times 12)=3\\times 12-35$, i.$\\mathrm{e}$. <b>$35\\times(-1)+12\\times 3=1$</b>. Thus $35\\times(-1)\\equiv 1\\pmod{12}$: the inverse is $-1\\equiv$ <b>11</b> $\\pmod{12}$. Check: $35\\times 11=385=32\\times 12+1$ ✓.</p>` },
 { q: `<p>Solve $7x\\equiv 3\\pmod{12}$.</p>`,
 a: `<p>gcd$(7,12)=1$: 7 is invertible. $7\\times 7=49=4\\times 12+1$, so the inverse of 7 is 7. Multiplying by 7: $x\\equiv 21\\equiv 9\\pmod{12}$. Solution: <b>$x\\equiv 9\\pmod{12}$</b>. Check: $7\\times 9=63=5\\times 12+3$ ✓.</p>` },
 { q: `<p>Show that the square of an integer is congruent to 0 or 1 modulo 4. Deduce that 2027 is not a sum of two integer squares.</p>`,
 a: `<p>Modulo $4,n\\equiv 0,1,2$ or $3;\\ n^2\\equiv 0,1,4\\equiv 0,9\\equiv 1$. So $x^2+y^2\\equiv 0,1$ or 2 $\\pmod{4}$, never 3. But $2027=4\\times 506+3\\equiv 3\\pmod{4}$: <b>2027 is not a sum of two squares</b>.</p>` },
 { q: `<p>Solve in $\\mathbb{Z}^2$ the equation $15x+21y=9$.</p>`,
 a: `<p>gcd$(15,21)=3$ divides 9: divide by 3: $5x+7y=3$. Bézout: $5\\times 3+7\\times(-2)=1$, so $(x_{0},y_{0})=(9,-6)$ satisfies $5\\times 9+7\\times(-6)=45-42=3$. If $(x,y)$ is another solution: $5(x-9)=-7(y+6);\\ 7$ divides $5(x-9)$ with gcd$(7,5)=1$, so (Gauss) $x-9=7k$, then $y+6=-5k$. Solutions: <b>$(9+7k,-6-5k),k\\in\\mathbb{Z}$</b>.</p>` }
 ]
}
}

];
