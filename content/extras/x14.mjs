export default {
  'olympiade/graphes-bases': {
    fr: {
      example: `<p><b>Méthode : compter les degrés impairs (Euler).</b> Le graphe a 5 sommets $A,B,C,D,E$ et 7 arêtes : $AB, AC, BC, BD, CD, CE, DE$. Peut-on le tracer d’un seul trait sans repasser sur une arête ?</p>
<ol>
<li>On calcule les degrés, car le théorème d’Euler ne dépend que d’eux : $d(A)=2$, $d(B)=3$, $d(C)=4$, $d(D)=3$, $d(E)=2$.</li>
<li>Vérification par les poignées de mains : $2+3+4+3+2=14=2\\times 7$ ✓.</li>
<li>Le graphe est connexe et exactement deux sommets ($B$ et $D$) sont de degré impair : il existe un chemin eulérien non fermé, qui commence en $B$ et finit en $D$ (pas de circuit, car il y a des degrés impairs).</li>
<li>On le construit en partant de $B$ : $B\\to A\\to C\\to B\\to D\\to C\\to E\\to D$.</li>
</ol>
<p><b>Contrôle :</b> ce chemin utilise 7 arêtes, toutes différentes, donc toutes les arêtes une seule fois ✓.</p>`,
      mistakes: `<ul>
<li>❌ « Les degrés sont $3,3,3,2$, la somme est $11$, donc $5$ arêtes et demie » → la somme des degrés est toujours paire (le double du nombre d’arêtes), donc ce graphe n’existe pas ✅ il faut un nombre pair de sommets de degré impair.</li>
<li>❌ « Il y a 4 sommets de degré impair, mais 2 suffisent presque : on y arrive » → avec 4 sommets impairs, aucun chemin eulérien n’existe ✅ il faut 0 (circuit) ou exactement 2 (chemin) sommets impairs, <em>et</em> le graphe connexe.</li>
<li>❌ « Un arbre à 8 sommets a 8 arêtes » → ce serait un graphe avec un cycle ✅ un arbre à $n$ sommets a $n-1$ arêtes : ici $7$.</li>
</ul>`,
      recap: `<ul>
<li>Somme des degrés $=2\\times$ (nombre d’arêtes) ; le nombre de sommets impairs est pair.</li>
<li>Graphe connexe : circuit eulérien $\\iff$ tous les degrés pairs ; chemin eulérien non fermé $\\iff$ exactement 2 degrés impairs (ses extrémités).</li>
<li>Arbre à $n$ sommets : $n-1$ arêtes et au moins 2 feuilles si $n\\ge 2$.</li>
<li>Méthode : calculer les degrés, vérifier avec la somme, puis compter les sommets impairs.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: count the odd degrees (Euler).</b> The graph has 5 vertices $A,B,C,D,E$ and 7 edges: $AB, AC, BC, BD, CD, CE, DE$. Can it be drawn in one stroke without going over an edge twice?</p>
<ol>
<li>Compute the degrees, because Euler’s theorem depends only on them: $d(A)=2$, $d(B)=3$, $d(C)=4$, $d(D)=3$, $d(E)=2$.</li>
<li>Check with the handshake lemma: $2+3+4+3+2=14=2\\times 7$ ✓.</li>
<li>The graph is connected and exactly two vertices ($B$ and $D$) have odd degree: there is a non-closed Eulerian path, starting at $B$ and ending at $D$ (no circuit, since some degrees are odd).</li>
<li>Build it from $B$: $B\\to A\\to C\\to B\\to D\\to C\\to E\\to D$.</li>
</ol>
<p><b>Check:</b> this path uses 7 different edges, so every edge exactly once ✓.</p>`,
      mistakes: `<ul>
<li>❌ “The degrees are $3,3,3,2$, the sum is $11$, so there are $5.5$ edges” → the degree sum is always even (twice the number of edges), so such a graph does not exist ✅ the number of odd-degree vertices must be even.</li>
<li>❌ “There are 4 odd vertices, which is close to 2, so a path should work” → with 4 odd vertices no Eulerian path exists ✅ you need 0 (circuit) or exactly 2 (path) odd vertices, <em>and</em> a connected graph.</li>
<li>❌ “A tree with 8 vertices has 8 edges” → that would contain a cycle ✅ a tree with $n$ vertices has $n-1$ edges: here $7$.</li>
</ul>`,
      recap: `<ul>
<li>Sum of degrees $=2\\times$ (number of edges); the number of odd vertices is even.</li>
<li>Connected graph: Eulerian circuit $\\iff$ all degrees even; non-closed Eulerian path $\\iff$ exactly 2 odd degrees (its endpoints).</li>
<li>A tree with $n$ vertices has $n-1$ edges and at least 2 leaves if $n\\ge 2$.</li>
<li>Method: compute the degrees, check with their sum, then count the odd vertices.</li>
</ul>`,
    },
  },
  'pearson/pearson-transformations': {
    fr: {
      example: `<p><b>Méthode : comparer les images des sommets pour « décrire complètement ».</b> Le triangle $PQR$ a pour sommets $P(2,1)$, $Q(4,1)$, $R(2,5)$. Son image est $P'(-1,2)$, $Q'(-1,4)$, $R'(-5,2)$.</p>
<ol>
<li>Les longueurs sont conservées ($PQ=2$ et $P'Q'=2$), donc ce n’est pas un agrandissement : c’est une translation, une réflexion ou une rotation.</li>
<li>On cherche la règle sur les coordonnées : $(2,1)\\to(-1,2)$, $(4,1)\\to(-1,4)$, $(2,5)\\to(-5,2)$. À chaque fois $(x,y)\\to(-y,x)$.</li>
<li>Cette règle est celle de la rotation de $90^\\circ$ dans le sens inverse des aiguilles d’une montre autour de $O$.</li>
<li>On vérifie l’orientation : $P\\to Q\\to R$ tourne dans le sens inverse des aiguilles d’une montre, et $P'\\to Q'\\to R'$ aussi. Une réflexion inverserait le sens, donc c’est bien une rotation.</li>
</ol>
<p><b>Réponse :</b> rotation de centre $O$, d’angle $90^\\circ$, dans le sens inverse des aiguilles d’une montre. <b>Contrôle :</b> l’aire vaut $\\tfrac12\\times 2\\times 4=4$ avant et après ✓.</p>`,
      mistakes: `<ul>
<li>❌ Rotation de $90^\\circ$ dans le sens inverse des aiguilles d’une montre de $(3,2)$ : « $(2,-3)$ » → c’est la rotation dans l’autre sens ✅ $(x,y)\\to(-y,x)$ donne $(-2,3)$.</li>
<li>❌ Agrandissement de rapport 3 d’un triangle d’aire $5\\ \\text{cm}^{2}$ : « aire $15\\ \\text{cm}^{2}$ » → on a multiplié l’aire par $k$ au lieu de $k^{2}$ ✅ $5\\times 3^{2}=45\\ \\text{cm}^{2}$.</li>
<li>❌ « La réflexion d’un point par rapport à $y=x$ est $(-x,-y)$ » → c’est une rotation de $180^\\circ$ ✅ $(x,y)\\to(y,x)$, donc $(4,1)\\to(1,4)$.</li>
</ul>`,
      recap: `<ul>
<li>Translation $(p,q)$ : $(x,y)\\to(x+p,y+q)$ ; réflexions : axe des $x$ $(x,-y)$, axe des $y$ $(-x,y)$, $y=x$ $(y,x)$, $y=-x$ $(-y,-x)$.</li>
<li>Rotation de $90^\\circ$ inverse des aiguilles d’une montre : $(-y,x)$ ; de $180^\\circ$ : $(-x,-y)$ ; sens des aiguilles d’une montre : $(y,-x)$.</li>
<li>Agrandissement de rapport $k$ : $(kx,ky)$, longueurs $\\times\\lvert k\\rvert$, aires $\\times k^{2}$.</li>
<li>Décrire complètement : type + vecteur (translation), axe (réflexion), centre, angle, sens (rotation), centre, rapport (agrandissement).</li>
<li>Vecteur $\\mathbf{AB}=(x_2-x_1,y_2-y_1)$ : on soustrait départ à arrivée.</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: compare the images of the vertices to “describe fully”.</b> Triangle $PQR$ has vertices $P(2,1)$, $Q(4,1)$, $R(2,5)$. Its image is $P'(-1,2)$, $Q'(-1,4)$, $R'(-5,2)$.</p>
<ol>
<li>Lengths are unchanged ($PQ=2$ and $P'Q'=2$), so it is not an enlargement: it is a translation, a reflection or a rotation.</li>
<li>Look for the rule on the coordinates: $(2,1)\\to(-1,2)$, $(4,1)\\to(-1,4)$, $(2,5)\\to(-5,2)$. Every time $(x,y)\\to(-y,x)$.</li>
<li>That rule is the rotation of $90^\\circ$ anticlockwise about $O$.</li>
<li>Check the orientation: $P\\to Q\\to R$ goes anticlockwise, and so does $P'\\to Q'\\to R'$. A reflection would reverse the order, so it really is a rotation.</li>
</ol>
<p><b>Answer:</b> rotation, centre $O$, angle $90^\\circ$, anticlockwise. <b>Check:</b> the area is $\\tfrac12\\times 2\\times 4=4$ before and after ✓.</p>`,
      mistakes: `<ul>
<li>❌ Rotating $(3,2)$ by $90^\\circ$ anticlockwise: “$(2,-3)$” → that is the rotation the other way ✅ $(x,y)\\to(-y,x)$ gives $(-2,3)$.</li>
<li>❌ Enlarging a triangle of area $5\\ \\text{cm}^{2}$ with scale factor 3: “area $15\\ \\text{cm}^{2}$” → the area was multiplied by $k$ instead of $k^{2}$ ✅ $5\\times 3^{2}=45\\ \\text{cm}^{2}$.</li>
<li>❌ “Reflecting a point in $y=x$ gives $(-x,-y)$” → that is a rotation of $180^\\circ$ ✅ $(x,y)\\to(y,x)$, so $(4,1)\\to(1,4)$.</li>
</ul>`,
      recap: `<ul>
<li>Translation $(p,q)$: $(x,y)\\to(x+p,y+q)$; reflections: $x$-axis $(x,-y)$, $y$-axis $(-x,y)$, $y=x$ $(y,x)$, $y=-x$ $(-y,-x)$.</li>
<li>Rotation $90^\\circ$ anticlockwise: $(-y,x)$; $180^\\circ$: $(-x,-y)$; $90^\\circ$ clockwise: $(y,-x)$.</li>
<li>Enlargement with scale factor $k$: $(kx,ky)$, lengths $\\times\\lvert k\\rvert$, areas $\\times k^{2}$.</li>
<li>Describe fully: type + vector (translation), mirror line (reflection), centre, angle, direction (rotation), centre, scale factor (enlargement).</li>
<li>Vector $\\mathbf{AB}=(x_2-x_1,y_2-y_1)$: end point minus start point.</li>
</ul>`,
    },
  },
  'francais/espace-droites-plans': {
    fr: {
      example: `<p><b>Méthode : tester la coplanarité par un déterminant.</b> Dans le cube $ABCDEFGH$ avec $A(0\\,;0\\,;0)$, $B(1\\,;0\\,;0)$, $D(0\\,;1\\,;0)$, $E(0\\,;0\\,;1)$, étudions $(AF)$ et $(CH)$, où $F(1\\,;0\\,;1)$, $C(1\\,;1\\,;0)$, $H(0\\,;1\\,;1)$.</p>
<ol>
<li>Vecteurs directeurs : $\\vec u=\\overrightarrow{AF}=(1\\,;0\\,;1)$ et $\\vec v=\\overrightarrow{CH}=(-1\\,;0\\,;1)$.</li>
<li>Ils ne sont pas colinéaires : les droites ne sont pas parallèles.</li>
<li>Reste à savoir si elles se coupent. Avec $\\overrightarrow{AC}=(1\\,;1\\,;0)$, on calcule le déterminant de $\\vec u,\\vec v,\\overrightarrow{AC}$ (développé selon la 2<sup>e</sup> colonne, où il n’y a qu’un terme non nul) :</li>
</ol>
$$\\begin{aligned}\\begin{vmatrix}1&0&1\\\\-1&0&1\\\\1&1&0\\end{vmatrix}&=-1\\times\\begin{vmatrix}1&1\\\\-1&1\\end{vmatrix}\\\\&=-2\\,.\\end{aligned}$$
<p>Il est non nul : les trois vecteurs ne sont pas coplanaires, donc les droites sont <b>non coplanaires</b>.</p>
<p><b>Contrôle :</b> $\\vec u\\cdot\\vec v=-1+0+1=0$, elles sont même orthogonales, ce qui est cohérent avec deux diagonales de faces opposées.</p>`,
      mistakes: `<ul>
<li>❌ « $(AF)$ et $(CH)$ ne se coupent pas, donc elles sont parallèles » → c’est vrai dans le plan seulement ✅ dans l’espace, il faut aussi $\\vec u,\\vec v$ colinéaires ; ici $(1\\,;0\\,;1)$ et $(-1\\,;0\\,;1)$ ne le sont pas, elles sont non coplanaires.</li>
<li>❌ « $\\vec w\\cdot\\vec u=0$ donc $\\vec w$ est orthogonal au plan » → une seule orthogonalité ne suffit pas ✅ il faut deux directions <em>non colinéaires</em> du plan : $\\overrightarrow{AE}\\perp\\overrightarrow{AB}$ seul ne donne pas $(AE)\\perp(ABC)$, il faut aussi $\\overrightarrow{AE}\\perp\\overrightarrow{AD}$.</li>
<li>❌ « Deux droites orthogonales sont sécantes » → elles peuvent ne pas se couper ✅ $(AB)$ et $(EH)$ sont orthogonales (produit scalaire nul) mais non coplanaires.</li>
</ul>`,
      recap: `<ul>
<li>Deux droites de l’espace sont parallèles, sécantes ou non coplanaires (sans point commun et non parallèles).</li>
<li>Vecteurs directeurs colinéaires $\\Rightarrow$ parallèles ; sinon, coplanaires $\\iff$ $\\vec u$, $\\vec v$, $\\overrightarrow{AA'}$ de déterminant nul (alors sécantes).</li>
<li>Toit : deux plans sécants contenant chacun une de deux droites parallèles se coupent suivant une parallèle à ces droites.</li>
<li>Droite orthogonale à un plan $\\iff$ orthogonale à deux droites sécantes du plan (deux produits scalaires nuls).</li>
</ul>`,
    },
    en: {
      example: `<p><b>Method: test coplanarity with a determinant.</b> In the cube $ABCDEFGH$ with $A(0\\,;0\\,;0)$, $B(1\\,;0\\,;0)$, $D(0\\,;1\\,;0)$, $E(0\\,;0\\,;1)$, study $(AF)$ and $(CH)$, where $F(1\\,;0\\,;1)$, $C(1\\,;1\\,;0)$, $H(0\\,;1\\,;1)$.</p>
<ol>
<li>Direction vectors: $\\vec u=\\overrightarrow{AF}=(1\\,;0\\,;1)$ and $\\vec v=\\overrightarrow{CH}=(-1\\,;0\\,;1)$.</li>
<li>They are not collinear: the lines are not parallel.</li>
<li>It remains to decide whether they meet. With $\\overrightarrow{AC}=(1\\,;1\\,;0)$, compute the determinant of $\\vec u,\\vec v,\\overrightarrow{AC}$ (expanding along column 2, which has a single non-zero entry):</li>
</ol>
$$\\begin{aligned}\\begin{vmatrix}1&0&1\\\\-1&0&1\\\\1&1&0\\end{vmatrix}&=-1\\times\\begin{vmatrix}1&1\\\\-1&1\\end{vmatrix}\\\\&=-2\\,.\\end{aligned}$$
<p>It is non-zero: the three vectors are not coplanar, so the lines are <b>skew</b> (non-coplanar).</p>
<p><b>Check:</b> $\\vec u\\cdot\\vec v=-1+0+1=0$, so they are even orthogonal, which fits two diagonals of opposite faces.</p>`,
      mistakes: `<ul>
<li>❌ “$(AF)$ and $(CH)$ do not meet, so they are parallel” → that only holds in a plane ✅ in space you also need collinear direction vectors; here $(1\\,;0\\,;1)$ and $(-1\\,;0\\,;1)$ are not, so the lines are skew.</li>
<li>❌ “$\\vec w\\cdot\\vec u=0$, so $\\vec w$ is orthogonal to the plane” → one orthogonality is not enough ✅ you need two <em>non-collinear</em> directions of the plane: $\\overrightarrow{AE}\\perp\\overrightarrow{AB}$ alone does not give $(AE)\\perp(ABC)$; you also need $\\overrightarrow{AE}\\perp\\overrightarrow{AD}$.</li>
<li>❌ “Two orthogonal lines intersect” → they may never meet ✅ $(AB)$ and $(EH)$ are orthogonal (zero dot product) but skew.</li>
</ul>`,
      recap: `<ul>
<li>Two lines in space are parallel, intersecting, or skew (no common point and not parallel).</li>
<li>Collinear direction vectors $\\Rightarrow$ parallel; otherwise coplanar $\\iff$ the determinant of $\\vec u$, $\\vec v$, $\\overrightarrow{AA'}$ is zero (then they intersect).</li>
<li>Roof theorem: two intersecting planes, each containing one of two parallel lines, meet along a line parallel to them.</li>
<li>A line is orthogonal to a plane $\\iff$ it is orthogonal to two intersecting lines of the plane (two zero dot products).</li>
</ul>`,
    },
  },
};
