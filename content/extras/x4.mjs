export default {
  'francais/probabilites-equiprobabilite': {
    fr: {
      example: `<p><b>Méthode : passer par l’événement contraire.</b> On lance deux dés ; quelle est la probabilité que le produit des deux faces soit pair ?</p>
<ol>
<li>Les $36$ couples $(a,b)$ sont équiprobables : on peut compter les cas favorables sur $36$.</li>
<li>Compter « produit pair » directement est long (pair $\\times$ pair, pair $\\times$ impair, …). Il est plus simple de compter le contraire : <i>produit impair</i>.</li>
<li>Un produit est impair seulement si les deux faces sont impaires : $3\\times 3=9$ couples.</li>
<li>Donc $P(\\text{impair})=\\tfrac{9}{36}=\\tfrac14$, puis</li>
</ol>
$$\\begin{aligned}P(\\text{pair}) &= 1-P(\\text{impair}) \\\\ &= 1-\\tfrac14=\\tfrac34.\\end{aligned}$$
<p><b>Vérification :</b> produit pair $=36-9=27$ couples, et $\\tfrac{27}{36}=\\tfrac34$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « Somme de deux dés : $11$ sommes possibles, donc $P(7)=\\tfrac1{11}$ » → les sommes ne sont pas équiprobables (le $7$ a $6$ couples, le $2$ un seul) → ✅ on compte les couples : $P(7)=\\tfrac{6}{36}=\\tfrac16$.</li>
<li>❌ « Multiples de $2$ ou de $3$ entre $1$ et $20$ : $\\tfrac{10}{20}+\\tfrac{6}{20}=\\tfrac{16}{20}$ » → $6$, $12$ et $18$ sont comptés deux fois → ✅ on retranche l’intersection : $\\tfrac{10+6-3}{20}=\\tfrac{13}{20}$.</li>
<li>❌ « Au moins un $6$ avec deux dés : $\\tfrac16+\\tfrac16=\\tfrac13$ » → les événements « 6 au 1er dé » et « 6 au 2e » ne sont pas incompatibles : $(6,6)$ compte deux fois → ✅ $1-\\tfrac{25}{36}=\\tfrac{11}{36}$.</li>
</ul>`,
      recap: `<ul>
<li>Issues équiprobables : $P(A)=\\dfrac{\\text{issues favorables}}{\\text{issues possibles}}$.</li>
<li>$P(\\overline{A})=1-P(A)$ : utile pour « au moins un ».</li>
<li>$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ : on n’additionne sans rien retrancher que si $A$ et $B$ sont incompatibles.</li>
<li>Deux dés : $36$ couples ; la somme $k$ a $6-|k-7|$ couples.</li>
<li>Méthode : bien définir l’ensemble des issues, vérifier qu’elles sont équiprobables, puis compter.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: use the complementary event.</b> Two dice are rolled. What is the probability that the product of the two faces is even?</p>
<ol>
<li>The $36$ pairs $(a,b)$ are equally likely, so we count favourable pairs out of $36$.</li>
<li>Counting “product even” directly is long (even $\\times$ even, even $\\times$ odd, …). It is easier to count the opposite: <i>product odd</i>.</li>
<li>A product is odd only if both faces are odd: $3\\times 3=9$ pairs.</li>
<li>So $P(\\text{odd})=\\tfrac{9}{36}=\\tfrac14$, and</li>
</ol>
$$\\begin{aligned}P(\\text{even}) &= 1-P(\\text{odd}) \\\\ &= 1-\\tfrac14=\\tfrac34.\\end{aligned}$$
<p><b>Check:</b> even products $=36-9=27$ pairs, and $\\tfrac{27}{36}=\\tfrac34$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “Sum of two dice: $11$ possible sums, so $P(7)=\\tfrac1{11}$” → the sums are not equally likely ($7$ has $6$ pairs, $2$ has only one) → ✅ count pairs: $P(7)=\\tfrac{6}{36}=\\tfrac16$.</li>
<li>❌ “Multiples of $2$ or $3$ from $1$ to $20$: $\\tfrac{10}{20}+\\tfrac{6}{20}=\\tfrac{16}{20}$” → $6$, $12$ and $18$ are counted twice → ✅ subtract the overlap: $\\tfrac{10+6-3}{20}=\\tfrac{13}{20}$.</li>
<li>❌ “At least one $6$ with two dice: $\\tfrac16+\\tfrac16=\\tfrac13$” → “6 on the first die” and “6 on the second” can happen together, so $(6,6)$ is counted twice → ✅ $1-\\tfrac{25}{36}=\\tfrac{11}{36}$.</li>
</ul>`,
      recap: `<ul>
<li>Equally likely outcomes: $P(A)=\\dfrac{\\text{favourable outcomes}}{\\text{possible outcomes}}$.</li>
<li>$P(\\overline{A})=1-P(A)$: handy for “at least one”.</li>
<li>$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$: add with no subtraction only when $A$ and $B$ cannot both happen.</li>
<li>Two dice: $36$ pairs; the sum $k$ has $6-|k-7|$ pairs.</li>
<li>Method: list the outcomes, check they are equally likely, then count.</li>
</ul>`
    }
  },

  'francais/probabilites-conditionnelles': {
    fr: {
      example: `<p><b>Méthode : arbre pondéré, probabilités totales puis Bayes.</b> Une usine a deux machines : $A$ fabrique $60\\,\\%$ des pièces, dont $2\\,\\%$ sont défectueuses ; $B$ fabrique $40\\,\\%$, dont $5\\,\\%$ sont défectueuses. On prend une pièce au hasard. Elle est défectueuse ($D$) : quelle est la probabilité qu’elle vienne de $A$ ?</p>
<ol>
<li>Les données sont des probabilités « sachant la machine » : $P(A)=0{,}6$, $P_A(D)=0{,}02$, $P(B)=0{,}4$, $P_B(D)=0{,}05$.</li>
<li>Chaque branche se multiplie : $P(A\\cap D)=0{,}6\\times 0{,}02=0{,}012$ et $P(B\\cap D)=0{,}4\\times 0{,}05=0{,}020$.</li>
<li>Une pièce défectueuse vient de $A$ ou de $B$ (cas disjoints) : $P(D)=0{,}012+0{,}020=0{,}032$.</li>
<li>On demande l’inverse (« sachant $D$ »), donc Bayes :</li>
</ol>
$$\\begin{aligned}P_D(A) &= \\frac{P(A\\cap D)}{P(D)} \\\\ &= \\frac{0{,}012}{0{,}032}=\\frac38=0{,}375.\\end{aligned}$$
<p><b>Vérification :</b> $P_D(B)=\\tfrac{0{,}020}{0{,}032}=0{,}625$ et $0{,}375+0{,}625=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $P_D(A)=P_A(D)=0{,}02$ » → on confond « $A$ sachant $D$ » et « $D$ sachant $A$ », qui sont des proportions de populations différentes → ✅ $P_D(A)=\\tfrac{P(A\\cap D)}{P(D)}=0{,}375$.</li>
<li>❌ « $P(D)=0{,}02+0{,}05=0{,}07$ » → on additionne des probabilités conditionnelles sans les pondérer par $P(A)$ et $P(B)$ → ✅ $P(D)=0{,}6\\times 0{,}02+0{,}4\\times 0{,}05=0{,}032$.</li>
<li>❌ « Urne de $4$ rouges et $6$ bleues, deux tirages sans remise : $P(\\text{2 rouges})=\\tfrac4{10}\\times\\tfrac4{10}$ » → après un tirage rouge, il reste $3$ rouges sur $9$ boules → ✅ $\\tfrac4{10}\\times\\tfrac39=\\tfrac{2}{15}$.</li>
</ul>`,
      recap: `<ul>
<li>$P_A(B)=\\dfrac{P(A\\cap B)}{P(A)}$, donc $P(A\\cap B)=P(A)\\,P_A(B)$ : on multiplie le long d’une branche.</li>
<li>Probabilités totales : $P(B)=P(A)P_A(B)+P(\\overline{A})P_{\\overline{A}}(B)$ : on additionne les branches qui mènent à $B$.</li>
<li>Bayes : $P_B(A)=\\dfrac{P(A)P_A(B)}{P(B)}$ pour « inverser » le conditionnement.</li>
<li>En général $P_A(B)\\ne P_B(A)$ ; indépendance : $P_A(B)=P(B)$.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: weighted tree, total probability, then Bayes.</b> A factory has two machines: $A$ makes $60\\,\\%$ of the parts, of which $2\\,\\%$ are defective; $B$ makes $40\\,\\%$, of which $5\\,\\%$ are defective. A part is picked at random and it is defective ($D$). What is the probability it came from $A$?</p>
<ol>
<li>The data are probabilities “given the machine”: $P(A)=0.6$, $P_A(D)=0.02$, $P(B)=0.4$, $P_B(D)=0.05$.</li>
<li>Multiply along each branch: $P(A\\cap D)=0.6\\times 0.02=0.012$ and $P(B\\cap D)=0.4\\times 0.05=0.020$.</li>
<li>A defective part comes from $A$ or from $B$ (disjoint cases): $P(D)=0.012+0.020=0.032$.</li>
<li>We want the reverse (“given $D$”), so we use Bayes:</li>
</ol>
$$\\begin{aligned}P_D(A) &= \\frac{P(A\\cap D)}{P(D)} \\\\ &= \\frac{0.012}{0.032}=\\frac38=0.375.\\end{aligned}$$
<p><b>Check:</b> $P_D(B)=\\tfrac{0.020}{0.032}=0.625$ and $0.375+0.625=1$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$P_D(A)=P_A(D)=0.02$” → “$A$ given $D$” and “$D$ given $A$” are proportions of different groups → ✅ $P_D(A)=\\tfrac{P(A\\cap D)}{P(D)}=0.375$.</li>
<li>❌ “$P(D)=0.02+0.05=0.07$” → conditional probabilities are added without weighting by $P(A)$ and $P(B)$ → ✅ $P(D)=0.6\\times 0.02+0.4\\times 0.05=0.032$.</li>
<li>❌ “Urn with $4$ red and $6$ blue balls, two draws without replacement: $P(\\text{2 red})=\\tfrac4{10}\\times\\tfrac4{10}$” → after a red draw only $3$ red remain among $9$ balls → ✅ $\\tfrac4{10}\\times\\tfrac39=\\tfrac{2}{15}$.</li>
</ul>`,
      recap: `<ul>
<li>$P_A(B)=\\dfrac{P(A\\cap B)}{P(A)}$, so $P(A\\cap B)=P(A)\\,P_A(B)$: multiply along a branch.</li>
<li>Total probability: $P(B)=P(A)P_A(B)+P(\\overline{A})P_{\\overline{A}}(B)$: add the branches that end in $B$.</li>
<li>Bayes: $P_B(A)=\\dfrac{P(A)P_A(B)}{P(B)}$ reverses the conditioning.</li>
<li>In general $P_A(B)\\ne P_B(A)$; independence means $P_A(B)=P(B)$.</li>
</ul>`
    }
  },

  'francais/signe-inequations': {
    fr: {
      example: `<p><b>Méthode : tableau de signes pour un quotient.</b> Résoudre $\\dfrac{x-1}{x+2}\\le 0$.</p>
<ol>
<li>Valeur interdite : $x+2=0$, soit $x=-2$ (on ne divise pas par $0$).</li>
<li>Chaque facteur change de signe en son zéro : $x-1$ en $1$, $x+2$ en $-2$. On range $-2<1$ en colonnes.</li>
<li>On applique la règle des signes au quotient :</li>
</ol>
$$\\begin{aligned}x<-2 &: \\tfrac{(-)}{(-)}=+ \\\\ -2<x<1 &: \\tfrac{(-)}{(+)}=- \\\\ x>1 &: \\tfrac{(+)}{(+)}=+\\end{aligned}$$
<ol start="4">
<li>On veut « $\\le 0$ » : la zone négative, plus le zéro du numérateur ($x=1$ convient), mais pas $-2$ (interdit).</li>
</ol>
<p>$S=\\,]-2\\,;\\,1]$.</p>
<p><b>Vérification :</b> $x=0$ donne $-\\tfrac12\\le 0$ ✓ ; $x=-3$ donne $\\tfrac{-4}{-1}=4>0$, exclu ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $\\tfrac{x-1}{x+2}\\le 0\\Rightarrow x-1\\le 0$ » (on multiplie par $x+2$) → le signe de $x+2$ est inconnu : l’inégalité s’inverse quand $x+2<0$ → ✅ tableau de signes : $S=]-2\\,;\\,1]$ ($x=-3$ donne $4>0$).</li>
<li>❌ « $S=[-2\\,;\\,1]$ » → $-2$ annule le dénominateur, l’expression n’existe pas → ✅ crochet ouvert en $-2$ : $]-2\\,;\\,1]$.</li>
<li>❌ « $x^2-x-6<0$ a pour racines $-2$ et $3$, donc $x<-2$ ou $x>3$ » → avec $a=1>0$, le trinôme est négatif <i>entre</i> les racines → ✅ $S=]-2\\,;\\,3[$ (vérif. : $x=0$ donne $-6<0$).</li>
</ul>`,
      recap: `<ul>
<li>$ax+b$ s’annule en $-\\tfrac ba$ ; il a le signe de $a$ à droite de ce zéro.</li>
<li>Trinôme : si $\\Delta>0$, signe de $a$ à l’extérieur des racines, signe de $-a$ entre elles ; si $\\Delta<0$, signe de $a$ partout.</li>
<li>Produit ou quotient : tableau de signes, une ligne par facteur, puis règle des signes.</li>
<li>Quotient : valeur interdite = double barre, toujours exclue de $S$.</li>
<li>On ne multiplie pas une inéquation par une expression dont le signe est inconnu.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: sign table for a quotient.</b> Solve $\\dfrac{x-1}{x+2}\\le 0$.</p>
<ol>
<li>Forbidden value: $x+2=0$, i.e. $x=-2$ (we cannot divide by $0$).</li>
<li>Each factor changes sign at its zero: $x-1$ at $1$, $x+2$ at $-2$. Order the zeros $-2<1$ as columns.</li>
<li>Apply the sign rule to the quotient:</li>
</ol>
$$\\begin{aligned}x<-2 &: \\tfrac{(-)}{(-)}=+ \\\\ -2<x<1 &: \\tfrac{(-)}{(+)}=- \\\\ x>1 &: \\tfrac{(+)}{(+)}=+\\end{aligned}$$
<ol start="4">
<li>We want “$\\le 0$”: the negative zone, plus the zero of the numerator ($x=1$ works), but not $-2$ (forbidden).</li>
</ol>
<p>$S=\\,]-2\\,;\\,1]$.</p>
<p><b>Check:</b> $x=0$ gives $-\\tfrac12\\le 0$ ✓; $x=-3$ gives $\\tfrac{-4}{-1}=4>0$, excluded ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$\\tfrac{x-1}{x+2}\\le 0\\Rightarrow x-1\\le 0$” (multiplying by $x+2$) → the sign of $x+2$ is unknown: the inequality flips when $x+2<0$ → ✅ sign table: $S=]-2\\,;\\,1]$ ($x=-3$ gives $4>0$).</li>
<li>❌ “$S=[-2\\,;\\,1]$” → $-2$ makes the denominator $0$, so the expression does not exist → ✅ open bracket at $-2$: $]-2\\,;\\,1]$.</li>
<li>❌ “$x^2-x-6<0$ has roots $-2$ and $3$, so $x<-2$ or $x>3$” → with $a=1>0$ the quadratic is negative <i>between</i> the roots → ✅ $S=]-2\\,;\\,3[$ (check: $x=0$ gives $-6<0$).</li>
</ul>`,
      recap: `<ul>
<li>$ax+b$ is zero at $-\\tfrac ba$ and has the sign of $a$ to the right of that zero.</li>
<li>Quadratic: if $\\Delta>0$, sign of $a$ outside the roots, sign of $-a$ between them; if $\\Delta<0$, sign of $a$ everywhere.</li>
<li>Product or quotient: sign table, one row per factor, then the sign rule.</li>
<li>Quotient: a forbidden value gets a double bar and is always excluded from $S$.</li>
<li>Never multiply an inequality by an expression whose sign is unknown.</li>
</ul>`
    }
  },

  'universite/suites-epsilon': {
    fr: {
      example: `<p><b>Méthode : majorer $|u_n-\\ell|$ par une quantité simple, puis en déduire $N$.</b> Montrer que $u_n=\\dfrac{5n+2}{n+1}\\to 5$ et trouver un rang pour $\\varepsilon=0{,}001$.</p>
<ol>
<li>On calcule l’écart avec la limite candidate, pour faire disparaître le numérateur compliqué :</li>
</ol>
$$\\begin{aligned}u_n-5 &= \\frac{5n+2-5n-5}{n+1} \\\\ &= -\\frac{3}{n+1}.\\end{aligned}$$
<ol start="2">
<li>Donc $|u_n-5|=\\tfrac{3}{n+1}<\\tfrac3n$ : on remplace par une expression plus grosse mais plus simple à inverser.</li>
<li>Soit $\\varepsilon>0$. Choisissons (après $\\varepsilon$) un entier $N>\\tfrac3\\varepsilon$. Pour tout $n\\ge N$ : $\\tfrac3n\\le\\tfrac3N<\\varepsilon$, donc $|u_n-5|<\\varepsilon$. ∎</li>
<li>Pour $\\varepsilon=0{,}001$ : $\\tfrac3\\varepsilon=3000$, donc $N=3001$ convient.</li>
</ol>
<p><b>Vérification :</b> $|u_{3001}-5|=\\tfrac{3}{3002}\\approx 0{,}000999<0{,}001$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « Soit $N=1000$. Pour tout $\\varepsilon>0$, … » → $N$ est fixé avant $\\varepsilon$ alors qu’il doit en dépendre (plus $\\varepsilon$ est petit, plus $N$ grandit) → ✅ on se donne $\\varepsilon$ d’abord, puis $N>\\tfrac3\\varepsilon$.</li>
<li>❌ « $|u_{n}-5|<\\varepsilon$ pour $n=3001$, donc la limite est $5$ » → un seul indice ne prouve rien → ✅ il faut $|u_n-5|<\\varepsilon$ pour <i>tout</i> $n\\ge N$.</li>
<li>❌ « $\\tfrac1n<1$ pour tout $n\\ge 2$, donc $\\tfrac1n\\to 1$ » → une borne n’est pas une limite : les termes peuvent s’approcher de $0$ sans jamais le toucher → ✅ $\\tfrac1n\\to 0$, car pour tout $\\varepsilon$ on trouve $N>\\tfrac1\\varepsilon$.</li>
</ul>`,
      recap: `<ul>
<li>$u_n\\to\\ell$ : $\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n\\ge N,\\ |u_n-\\ell|<\\varepsilon$.</li>
<li>L’ordre des quantificateurs compte : $N$ est choisi après $\\varepsilon$ et dépend de lui.</li>
<li>Méthode : calculer $u_n-\\ell$, majorer $|u_n-\\ell|$ par une expression simple (comme $\\tfrac Cn$), puis résoudre $\\tfrac Cn<\\varepsilon$.</li>
<li>La limite, si elle existe, est unique ; $((-1)^n)$ n’en a pas.</li>
</ul>`
    },
    mg: {
      example: `<p><b>Fomba : ataovy kely kokoa amin’ny zavatra tsotra ny $|u_n-\\ell|$, avy eo tadiavo ny $N$.</b> Porofoy fa $u_n=\\dfrac{5n+2}{n+1}\\to 5$ ary tadiavo laharana ho an’ny $\\varepsilon=0{,}001$.</p>
<ol>
<li>Kajy ny elanelana amin’ny limite heverina, mba hanjavona ny numérateur sarotra :</li>
</ol>
$$\\begin{aligned}u_n-5 &= \\frac{5n+2-5n-5}{n+1} \\\\ &= -\\frac{3}{n+1}.\\end{aligned}$$
<ol start="2">
<li>Ka $|u_n-5|=\\tfrac{3}{n+1}<\\tfrac3n$ : soloina zavatra lehibe kokoa nefa mora hodinihina.</li>
<li>Atao $\\varepsilon>0$. Misafidiana (aorian’ny $\\varepsilon$) isa manontolo $N>\\tfrac3\\varepsilon$. Ho an’ny $n\\ge N$ rehetra : $\\tfrac3n\\le\\tfrac3N<\\varepsilon$, ka $|u_n-5|<\\varepsilon$. ∎</li>
<li>Ho an’ny $\\varepsilon=0{,}001$ : $\\tfrac3\\varepsilon=3000$, ka mety ny $N=3001$.</li>
</ol>
<p><b>Fanamarinana :</b> $|u_{3001}-5|=\\tfrac{3}{3002}\\approx 0{,}000999<0{,}001$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « Atao $N=1000$. Ho an’ny $\\varepsilon>0$ rehetra, … » → voafidy talohan’ny $\\varepsilon$ ny $N$ nefa tsy maintsy miankina aminy izy (arakaraka ny kely ny $\\varepsilon$ no lehibe ny $N$) → ✅ omena aloha ny $\\varepsilon$, avy eo $N>\\tfrac3\\varepsilon$.</li>
<li>❌ « $|u_{n}-5|<\\varepsilon$ ho an’ny $n=3001$, ka $5$ ny limite » → tsy ampy ny indice iray → ✅ tsy maintsy marina ho an’ny $n\\ge N$ <i>rehetra</i> ny $|u_n-5|<\\varepsilon$.</li>
<li>❌ « $\\tfrac1n<1$ ho an’ny $n\\ge 2$ rehetra, ka $\\tfrac1n\\to 1$ » → tsy limite ny sisintany : mety hanakaiky ny $0$ ny teny nefa tsy hahatratra azy → ✅ $\\tfrac1n\\to 0$, satria ho an’ny $\\varepsilon$ rehetra misy $N>\\tfrac1\\varepsilon$.</li>
</ul>`,
      recap: `<ul>
<li>$u_n\\to\\ell$ : $\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n\\ge N,\\ |u_n-\\ell|<\\varepsilon$.</li>
<li>Zava-dehibe ny filaharan’ny quantificateurs : ny $N$ dia voafidy aorian’ny $\\varepsilon$ ary miankina aminy.</li>
<li>Fomba : kajy ny $u_n-\\ell$, ataovy kely kokoa amin’ny zavatra tsotra ny $|u_n-\\ell|$ (toy ny $\\tfrac Cn$), avy eo vahao ny $\\tfrac Cn<\\varepsilon$.</li>
<li>Tokana ny limite raha misy ; ny $((-1)^n)$ tsy manana.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: bound $|u_n-\\ell|$ by a simple quantity, then deduce $N$.</b> Show that $u_n=\\dfrac{5n+2}{n+1}\\to 5$ and find a rank for $\\varepsilon=0.001$.</p>
<ol>
<li>Compute the gap to the candidate limit, so the awkward numerator disappears:</li>
</ol>
$$\\begin{aligned}u_n-5 &= \\frac{5n+2-5n-5}{n+1} \\\\ &= -\\frac{3}{n+1}.\\end{aligned}$$
<ol start="2">
<li>So $|u_n-5|=\\tfrac{3}{n+1}<\\tfrac3n$: we replace it by something larger but easier to invert.</li>
<li>Let $\\varepsilon>0$. Choose (after $\\varepsilon$) an integer $N>\\tfrac3\\varepsilon$. For every $n\\ge N$: $\\tfrac3n\\le\\tfrac3N<\\varepsilon$, so $|u_n-5|<\\varepsilon$. ∎</li>
<li>For $\\varepsilon=0.001$: $\\tfrac3\\varepsilon=3000$, so $N=3001$ works.</li>
</ol>
<p><b>Check:</b> $|u_{3001}-5|=\\tfrac{3}{3002}\\approx 0.000999<0.001$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “Let $N=1000$. For every $\\varepsilon>0$, …” → $N$ is fixed before $\\varepsilon$ although it must depend on it (the smaller $\\varepsilon$, the larger $N$) → ✅ take $\\varepsilon$ first, then $N>\\tfrac3\\varepsilon$.</li>
<li>❌ “$|u_{n}-5|<\\varepsilon$ for $n=3001$, so the limit is $5$” → a single index proves nothing → ✅ we need $|u_n-5|<\\varepsilon$ for <i>all</i> $n\\ge N$.</li>
<li>❌ “$\\tfrac1n<1$ for all $n\\ge 2$, so $\\tfrac1n\\to 1$” → a bound is not a limit: terms can get close to $0$ without reaching it → ✅ $\\tfrac1n\\to 0$, because for every $\\varepsilon$ there is $N>\\tfrac1\\varepsilon$.</li>
</ul>`,
      recap: `<ul>
<li>$u_n\\to\\ell$: $\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n\\ge N,\\ |u_n-\\ell|<\\varepsilon$.</li>
<li>The order of quantifiers matters: $N$ is chosen after $\\varepsilon$ and depends on it.</li>
<li>Method: compute $u_n-\\ell$, bound $|u_n-\\ell|$ by something simple (like $\\tfrac Cn$), then solve $\\tfrac Cn<\\varepsilon$.</li>
<li>A limit, if it exists, is unique; $((-1)^n)$ has none.</li>
</ul>`
    }
  },

  'sat/sat-linear-systems': {
    fr: {
      example: `<p><b>Méthode : élimination.</b> Résoudre $x+2y=7$ et $3x-y=7$.</p>
<ol>
<li>On veut faire disparaître une inconnue. Les coefficients de $y$ sont $2$ et $-1$ : en multipliant la 2e équation par $2$, on obtient $-2y$, l’opposé de $+2y$.</li>
<li>La 2e équation devient $6x-2y=14$ (on multiplie <i>les deux</i> membres).</li>
<li>On additionne avec la 1re : les $y$ s’annulent.</li>
</ol>
$$\\begin{aligned}(x+2y)+(6x-2y) &= 7+14 \\\\ 7x &= 21 \\\\ x &= 3.\\end{aligned}$$
<ol start="4">
<li>On remplace dans la 1re : $3+2y=7$, donc $y=2$.</li>
</ol>
<p><b>Vérification dans les deux équations :</b> $3+2\\times 2=7$ ✓ et $3\\times 3-2=7$ ✓. Solution : $(x,y)=(3,2)$.</p>`,
      mistakes: `<ul>
<li>❌ « $(3x+2y)-(x+2y)=2x+4y$ » → on oublie de changer le signe de chaque terme de la 2e équation → ✅ $=2x+0y=2x$.</li>
<li>❌ « $x+y=3$ devient $2x+2y=3$ » → on n’a multiplié que le membre de gauche → ✅ $2x+2y=6$.</li>
<li>❌ « $2x+4y=6$ et $x+2y=5$ : on obtient $0=-4$, donc $x=0$ » → $0=-4$ est faux pour tout $x$ : les droites sont parallèles → ✅ aucune solution (les pentes sont égales, les ordonnées à l’origine différentes).</li>
</ul>`,
      recap: `<ul>
<li>Deux droites : pentes différentes $\\Rightarrow$ une solution ; même pente, ordonnées différentes $\\Rightarrow$ aucune ; droites confondues $\\Rightarrow$ une infinité.</li>
<li>Élimination : multiplier une équation (les deux membres) pour avoir des coefficients opposés, puis additionner.</li>
<li>Substitution : isoler une inconnue, la remplacer dans l’autre équation.</li>
<li>Toujours vérifier dans <i>les deux</i> équations d’origine.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: elimination.</b> Solve $x+2y=7$ and $3x-y=7$.</p>
<ol>
<li>We want one unknown to vanish. The $y$ coefficients are $2$ and $-1$: multiplying the 2nd equation by $2$ gives $-2y$, the opposite of $+2y$.</li>
<li>The 2nd equation becomes $6x-2y=14$ (multiply <i>both</i> sides).</li>
<li>Add it to the 1st: the $y$ terms cancel.</li>
</ol>
$$\\begin{aligned}(x+2y)+(6x-2y) &= 7+14 \\\\ 7x &= 21 \\\\ x &= 3.\\end{aligned}$$
<ol start="4">
<li>Substitute into the 1st: $3+2y=7$, so $y=2$.</li>
</ol>
<p><b>Check in both equations:</b> $3+2\\times 2=7$ ✓ and $3\\times 3-2=7$ ✓. Solution: $(x,y)=(3,2)$.</p>`,
      mistakes: `<ul>
<li>❌ “$(3x+2y)-(x+2y)=2x+4y$” → the sign of every term of the 2nd equation must change → ✅ $=2x+0y=2x$.</li>
<li>❌ “$x+y=3$ becomes $2x+2y=3$” → only the left side was multiplied → ✅ $2x+2y=6$.</li>
<li>❌ “$2x+4y=6$ and $x+2y=5$: we get $0=-4$, so $x=0$” → $0=-4$ is false for every $x$: the lines are parallel → ✅ no solution (equal gradients, different intercepts).</li>
</ul>`,
      recap: `<ul>
<li>Two lines: different gradients $\\Rightarrow$ one solution; same gradient, different intercepts $\\Rightarrow$ none; same line $\\Rightarrow$ infinitely many.</li>
<li>Elimination: multiply an equation (both sides) to get opposite coefficients, then add.</li>
<li>Substitution: isolate one unknown and replace it in the other equation.</li>
<li>Always check in <i>both</i> original equations.</li>
</ul>`
    }
  },

  'ib/ib-complex-numbers': {
    fr: {
      example: `<p><b>Méthode : multiplier par le conjugué du dénominateur.</b> Écrire $\\dfrac{7+i}{1-i}$ sous la forme $a+bi$.</p>
<ol>
<li>On ne peut pas garder $i$ au dénominateur. Comme $(1-i)(1+i)=1^2+1^2=2$ est réel (théorème $zz^*=|z|^2$), on multiplie haut et bas par $1+i$.</li>
<li>Numérateur, avec $i^2=-1$ :</li>
</ol>
$$\\begin{aligned}(7+i)(1+i) &= 7+7i+i+i^2 \\\\ &= 6+8i.\\end{aligned}$$
<ol start="3">
<li>Dénominateur : $(1-i)(1+i)=2$.</li>
<li>Donc $\\dfrac{7+i}{1-i}=\\dfrac{6+8i}{2}=3+4i$.</li>
</ol>
<p><b>Vérification :</b> $(3+4i)(1-i)=3-3i+4i-4i^2=7+i$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ « $(2+i)^2=4+i^2=3$ » → on oublie le double produit → ✅ $(2+i)^2=4+4i+i^2=3+4i$.</li>
<li>❌ « $|3+4i|=3+4=7$ » → le module est une racine de somme de carrés → ✅ $|3+4i|=\\sqrt{9+16}=5$.</li>
<li>❌ « $\\arg(-1+i)=\\arctan\\tfrac{1}{-1}=-\\tfrac\\pi4$ » → le point est dans le 2e quadrant, la calculatrice donne un angle du 4e → ✅ $\\arg(-1+i)=\\tfrac{3\\pi}{4}$ (on place d’abord le point).</li>
</ul>`,
      recap: `<ul>
<li>$i^2=-1$ ; $z=a+bi$, $z^*=a-bi$, $zz^*=a^2+b^2=|z|^2$.</li>
<li>Division : multiplier numérateur et dénominateur par le conjugué du dénominateur.</li>
<li>$|zw|=|z||w|$ et $\\arg(zw)=\\arg z+\\arg w$ ; multiplier par $i$ = rotation de $90^\\circ$.</li>
<li>De Moivre : $z^n=r^n(\\cos n\\theta+i\\sin n\\theta)$.</li>
<li>Polynôme à coefficients réels : les racines non réelles vont par paires conjuguées.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: multiply by the conjugate of the denominator.</b> Write $\\dfrac{7+i}{1-i}$ in the form $a+bi$.</p>
<ol>
<li>We cannot leave $i$ in the denominator. Since $(1-i)(1+i)=1^2+1^2=2$ is real (the result $zz^*=|z|^2$), multiply top and bottom by $1+i$.</li>
<li>Numerator, using $i^2=-1$:</li>
</ol>
$$\\begin{aligned}(7+i)(1+i) &= 7+7i+i+i^2 \\\\ &= 6+8i.\\end{aligned}$$
<ol start="3">
<li>Denominator: $(1-i)(1+i)=2$.</li>
<li>So $\\dfrac{7+i}{1-i}=\\dfrac{6+8i}{2}=3+4i$.</li>
</ol>
<p><b>Check:</b> $(3+4i)(1-i)=3-3i+4i-4i^2=7+i$ ✓.</p>`,
      mistakes: `<ul>
<li>❌ “$(2+i)^2=4+i^2=3$” → the middle term is forgotten → ✅ $(2+i)^2=4+4i+i^2=3+4i$.</li>
<li>❌ “$|3+4i|=3+4=7$” → the modulus is a square root of a sum of squares → ✅ $|3+4i|=\\sqrt{9+16}=5$.</li>
<li>❌ “$\\arg(-1+i)=\\arctan\\tfrac{1}{-1}=-\\tfrac\\pi4$” → the point is in the 2nd quadrant, the calculator returns an angle in the 4th → ✅ $\\arg(-1+i)=\\tfrac{3\\pi}{4}$ (plot the point first).</li>
</ul>`,
      recap: `<ul>
<li>$i^2=-1$; $z=a+bi$, $z^*=a-bi$, $zz^*=a^2+b^2=|z|^2$.</li>
<li>Division: multiply numerator and denominator by the conjugate of the denominator.</li>
<li>$|zw|=|z||w|$ and $\\arg(zw)=\\arg z+\\arg w$; multiplying by $i$ is a rotation by $90^\\circ$.</li>
<li>De Moivre: $z^n=r^n(\\cos n\\theta+i\\sin n\\theta)$.</li>
<li>Real-coefficient polynomial: non-real roots come in conjugate pairs.</li>
</ul>`
    }
  },

  'francais/pythagore': {
    fr: {
      example: `<p><b>Méthode : repérer le triangle rectangle, puis appliquer $a^2+b^2=c^2$.</b> Un bateau navigue $9$ km vers l’est, puis $40$ km vers le nord. À quelle distance en ligne droite est-il du point de départ ?</p>
<ol>
<li>Est et nord font un angle droit : le départ, le point intermédiaire et l’arrivée forment un triangle rectangle. La distance cherchée est l’hypoténuse $c$ (le côté en face de l’angle droit).</li>
<li>Les côtés de l’angle droit sont $a=9$ et $b=40$.</li>
<li>On applique le théorème :</li>
</ol>
$$\\begin{aligned}c^2 &= 9^2+40^2 \\\\ &= 81+1600=1681.\\end{aligned}$$
<ol start="4">
<li>Donc $c=\\sqrt{1681}=41$ km (on prend la racine, car $c^2$ est une aire, pas une longueur).</li>
</ol>
<p><b>Vérification :</b> $41^2=1681$ ✓, et $41$ est bien le plus grand des trois nombres.</p>`,
      mistakes: `<ul>
<li>❌ « Côtés $6$ et $8$ : $c=6+8=14$ » (ou « $c^2=100$, donc $c=100$ ») → on additionne les longueurs, ou on oublie la racine → ✅ $c^2=36+64=100$, donc $c=10$.</li>
<li>❌ « Hypoténuse $13$, un côté $5$ : $b^2=13^2+5^2=194$ » → pour chercher un côté de l’angle droit, on soustrait → ✅ $b^2=169-25=144$, donc $b=12$.</li>
<li>❌ « Côtés $6$, $8$, $10$ : $6^2+10^2=136\\ne 8^2$, donc pas rectangle » → on a mis le plus grand côté dans la somme → ✅ on teste $6^2+8^2=100=10^2$ : rectangle.</li>
</ul>`,
      recap: `<ul>
<li>Triangle rectangle : $a^2+b^2=c^2$, où $c$ est l’hypoténuse (en face de l’angle droit, le plus grand côté).</li>
<li>Hypoténuse : on additionne les carrés. Côté de l’angle droit : on soustrait.</li>
<li>Toujours terminer par la racine carrée, avec l’unité.</li>
<li>Réciproque : si $a^2+b^2=c^2$ avec $c$ le plus grand côté, le triangle est rectangle.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: spot the right-angled triangle, then use $a^2+b^2=c^2$.</b> A boat sails $9$ km east, then $40$ km north. How far in a straight line is it from the start?</p>
<ol>
<li>East and north make a right angle: the start, the turning point and the end form a right-angled triangle. The distance we want is the hypotenuse $c$ (the side opposite the right angle).</li>
<li>The two shorter sides are $a=9$ and $b=40$.</li>
<li>Apply the theorem:</li>
</ol>
$$\\begin{aligned}c^2 &= 9^2+40^2 \\\\ &= 81+1600=1681.\\end{aligned}$$
<ol start="4">
<li>So $c=\\sqrt{1681}=41$ km (we take the square root because $c^2$ is an area, not a length).</li>
</ol>
<p><b>Check:</b> $41^2=1681$ ✓, and $41$ is the largest of the three numbers.</p>`,
      mistakes: `<ul>
<li>❌ “Sides $6$ and $8$: $c=6+8=14$” (or “$c^2=100$, so $c=100$”) → adding lengths, or forgetting the square root → ✅ $c^2=36+64=100$, so $c=10$.</li>
<li>❌ “Hypotenuse $13$, one side $5$: $b^2=13^2+5^2=194$” → to find a shorter side, subtract → ✅ $b^2=169-25=144$, so $b=12$.</li>
<li>❌ “Sides $6$, $8$, $10$: $6^2+10^2=136\\ne 8^2$, so not right-angled” → the longest side was put in the sum → ✅ test $6^2+8^2=100=10^2$: right-angled.</li>
</ul>`,
      recap: `<ul>
<li>Right-angled triangle: $a^2+b^2=c^2$, where $c$ is the hypotenuse (opposite the right angle, the longest side).</li>
<li>Finding the hypotenuse: add the squares. Finding a shorter side: subtract.</li>
<li>Always finish with the square root, and the unit.</li>
<li>Converse: if $a^2+b^2=c^2$ with $c$ the longest side, the triangle is right-angled.</li>
</ul>`
    }
  },

  'universite/series-numeriques': {
    fr: {
      example: `<p><b>Méthode : critère de d’Alembert (rapport).</b> Étudier la série $\\sum_{n\\ge 1}\\dfrac{n}{3^{n}}$.</p>
<ol>
<li>Les termes $a_n=\\tfrac{n}{3^n}$ sont strictement positifs, et contiennent une puissance : le rapport $\\tfrac{a_{n+1}}{a_n}$ va simplifier les $3^n$.</li>
<li>On calcule ce rapport :</li>
</ol>
$$\\begin{aligned}\\frac{a_{n+1}}{a_n} &= \\frac{n+1}{3^{n+1}}\\cdot\\frac{3^{n}}{n} \\\\ &= \\frac{n+1}{3n}.\\end{aligned}$$
<ol start="3">
<li>Quand $n\\to\\infty$, $\\tfrac{n+1}{3n}=\\tfrac13\\left(1+\\tfrac1n\\right)\\to\\tfrac13$.</li>
<li>La limite $\\ell=\\tfrac13<1$ : la série <b>converge</b>.</li>
</ol>
<p><b>Vérification numérique :</b> $S_5=\\tfrac13+\\tfrac29+\\tfrac3{27}+\\tfrac4{81}+\\tfrac5{243}\\approx 0{,}737$, et le terme général tend bien vers $0$ ✓ (la somme exacte est $\\tfrac34$).</p>`,
      mistakes: `<ul>
<li>❌ « $\\tfrac1n\\to 0$, donc $\\sum\\tfrac1n$ converge » → $a_n\\to 0$ est nécessaire, pas suffisant → ✅ la série harmonique diverge ($S_{2^k}\\ge 1+\\tfrac k2$).</li>
<li>❌ « Pour $\\sum\\tfrac1{n^2}$ le rapport tend vers $1$, donc elle diverge » → si $\\ell=1$, le critère ne conclut pas ($\\sum\\tfrac1n$ et $\\sum\\tfrac1{n^2}$ donnent toutes deux $\\ell=1$) → ✅ autre méthode (comparaison).</li>
<li>❌ « $\\sum_{n\\ge 1}\\left(\\tfrac12\\right)^n=\\tfrac{1}{1-1/2}=2$ » → la formule $\\tfrac1{1-r}$ suppose que la somme commence à $n=0$ → ✅ on retire le terme $1$ : la somme vaut $2-1=1$.</li>
</ul>`,
      recap: `<ul>
<li>Si $\\sum a_n$ converge, alors $a_n\\to 0$ ; la réciproque est fausse ($\\sum\\tfrac1n$ diverge).</li>
<li>Géométrique : $\\sum_{n\\ge 0}r^n$ converge ssi $|r|<1$, de somme $\\tfrac1{1-r}$.</li>
<li>Comparaison (termes positifs) : $0\\le a_n\\le b_n$ et $\\sum b_n$ converge $\\Rightarrow\\sum a_n$ converge.</li>
<li>D’Alembert : $\\tfrac{a_{n+1}}{a_n}\\to\\ell$ ; $\\ell<1$ converge, $\\ell>1$ diverge, $\\ell=1$ on ne conclut pas.</li>
</ul>`
    },
    en: {
      example: `<p><b>Method: the ratio test.</b> Study the series $\\sum_{n\\ge 1}\\dfrac{n}{3^{n}}$.</p>
<ol>
<li>The terms $a_n=\\tfrac{n}{3^n}$ are strictly positive and contain a power: the ratio $\\tfrac{a_{n+1}}{a_n}$ will simplify the $3^n$.</li>
<li>Compute the ratio:</li>
</ol>
$$\\begin{aligned}\\frac{a_{n+1}}{a_n} &= \\frac{n+1}{3^{n+1}}\\cdot\\frac{3^{n}}{n} \\\\ &= \\frac{n+1}{3n}.\\end{aligned}$$
<ol start="3">
<li>As $n\\to\\infty$, $\\tfrac{n+1}{3n}=\\tfrac13\\left(1+\\tfrac1n\\right)\\to\\tfrac13$.</li>
<li>The limit $\\ell=\\tfrac13<1$: the series <b>converges</b>.</li>
</ol>
<p><b>Numerical check:</b> $S_5=\\tfrac13+\\tfrac29+\\tfrac3{27}+\\tfrac4{81}+\\tfrac5{243}\\approx 0.737$, and the general term does tend to $0$ ✓ (the exact sum is $\\tfrac34$).</p>`,
      mistakes: `<ul>
<li>❌ “$\\tfrac1n\\to 0$, so $\\sum\\tfrac1n$ converges” → $a_n\\to 0$ is necessary, not sufficient → ✅ the harmonic series diverges ($S_{2^k}\\ge 1+\\tfrac k2$).</li>
<li>❌ “For $\\sum\\tfrac1{n^2}$ the ratio tends to $1$, so it diverges” → when $\\ell=1$ the test is inconclusive ($\\sum\\tfrac1n$ and $\\sum\\tfrac1{n^2}$ both give $\\ell=1$) → ✅ use another method (comparison).</li>
<li>❌ “$\\sum_{n\\ge 1}\\left(\\tfrac12\\right)^n=\\tfrac{1}{1-1/2}=2$” → the formula $\\tfrac1{1-r}$ assumes the sum starts at $n=0$ → ✅ remove the term $1$: the sum is $2-1=1$.</li>
</ul>`,
      recap: `<ul>
<li>If $\\sum a_n$ converges, then $a_n\\to 0$; the converse is false ($\\sum\\tfrac1n$ diverges).</li>
<li>Geometric: $\\sum_{n\\ge 0}r^n$ converges iff $|r|<1$, with sum $\\tfrac1{1-r}$.</li>
<li>Comparison (positive terms): $0\\le a_n\\le b_n$ and $\\sum b_n$ converges $\\Rightarrow\\sum a_n$ converges.</li>
<li>Ratio test: $\\tfrac{a_{n+1}}{a_n}\\to\\ell$; $\\ell<1$ converges, $\\ell>1$ diverges, $\\ell=1$ is inconclusive.</li>
</ul>`
    }
  }
};
