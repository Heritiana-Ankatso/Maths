/* Lessons of one track. Format: see content/AUTHORING.md */
export default [
{ id: 'pitagora', track: 'malagasy', lab: 'pythag',
  mg: {
  title: 'Teorema Pitagora', level: 'Fototra',
  observe: '<p>Ovay ny <i>a</i> sy ny <i>b</i>, izay lafin’ny zoro mahitsy amin’ny telozoro mahitsizoro. Misy efamira telo apetraka eo amin’ny lafiny telo. Jereo ny velarany eo ambanin’ny sary.</p>',
  conjecture: '<ul><li>Fintino ny velaran’ny efamira lehibe (c²) amin’ny an’ny roa kely (a² sy b²). Inona no hitanao ?</li><li>Mitovy foana ve izany na inona na inona ny <i>a</i> sy <i>b</i> ? Andramo <i>a</i> = <i>b</i>, ary lafiny kely dia kely.</li><li>Soraty amin’ny fehezanteny iray ny tombanao.</li></ul>',
  formalise: '<div class="thm"><p><b>Teorema.</b> Raha <i>a</i> sy <i>b</i> no lafin’ny zoro mahitsy ary <i>c</i> ny lafiny mifanohitra amin’ny zoro mahitsy, dia <i>a</i>² + <i>b</i>² = <i>c</i>².</p></div><p><b>Porofo.</b> Alao ny efamira lehibe manana lafiny <i>a</i> + <i>b</i>. Azo zaraina amin’ny fomba roa izy : telozoro efatra mitovy sy efamira lafiny <i>c</i>, na telozoro efatra mitovy sy efamira roa lafiny <i>a</i> sy <i>b</i>. Mitovy ny velarana : 4·(<i>ab</i>/2) + <i>c</i>² = 4·(<i>ab</i>/2) + <i>a</i>² + <i>b</i>². Noho izany <i>c</i>² = <i>a</i>² + <i>b</i>².</p><p><b>Ohatra amin’ny fiainana.</b> Tohatra 5 m mitanila amin’ny rindrina, 3 m ny elanelana eo amin’ny tongony sy ny rindrina : ny haavon’ny rindrina tratra dia √(5² − 3²) = 4 m. Ny tady misy fatotra 3, 4 ary 5 dia mahatonga zoro mahitsy (3² + 4² = 5²) ; fomba fampiasan’ny mpanamboatra trano izany.</p>'
  },
  fr: {
  title: 'Le théorème de Pythagore (exemples de chez nous)', level: 'Fondamentaux',
  observe: '<p>Déplacez <i>a</i> et <i>b</i>, les côtés de l’angle droit, et lisez les aires des trois carrés sous la figure.</p>',
  conjecture: '<ul><li>Comparez l’aire du grand carré à la somme des deux autres.</li><li>Est-ce toujours vrai ? Testez des cas extrêmes.</li></ul>',
  formalise: '<div class="thm"><p><b>Théorème.</b> <i>a</i>² + <i>b</i>² = <i>c</i>² dans tout triangle rectangle d’hypoténuse <i>c</i>.</p></div><p><b>Preuve.</b> Un carré de côté <i>a</i> + <i>b</i> se découpe de deux manières (voir la leçon du parcours français) : 4·(<i>ab</i>/2) + <i>c</i>² = 4·(<i>ab</i>/2) + <i>a</i>² + <i>b</i>².</p><p><b>Deux applications concrètes.</b> Une échelle de 5 m posée à 3 m d’un mur atteint √(5² − 3²) = 4 m de hauteur. Une corde à nœuds de longueurs 3, 4 et 5 donne un angle droit (3² + 4² = 5²) : méthode utilisée pour tracer les angles droits d’une maison.</p>'
  } },
{ id: 'zoro-telozoro', track: 'malagasy', lab: 'angles',
  mg: {
  title: 'Fitambaran’ny zoro telozoro', level: 'Fototra',
  observe: '<p>Tariho ny tampon-doha telo (A, B, C) ary jereo ny zoro tsirairay sy ny fitambarany eo ambanin’ny sary.</p>',
  conjecture: '<ul><li>Inona ny fitambaran’ny zoro telo rehefa manova ny telozoro ianao ?</li><li>Misy fotoana tsy mitovy ve ny valiny ? Andramo telozoro lava sy tery dia tery.</li></ul>',
  formalise: '<div class="thm"><p><b>Teorema.</b> Ny fitambaran’ny zoron’ny telozoro rehetra dia 180°.</p></div><p><b>Porofo.</b> Ataovy mifanitsy amin’ny AB ny tsipika mitsangana amin’ny C. Mitovy ny zoro alterne-interne : ny zoro ao A dia mitovy amin’ny zoro iray eo amin’ny C, ary ny zoro ao B dia mitovy amin’ny zoro iray hafa eo amin’ny C. Miaraka amin’ny zoro ao C dia zoro telo no mameno tsipika mahitsy, izany hoe 180°.</p>'
  },
  fr: {
  title: 'Somme des angles d’un triangle', level: 'Fondamentaux',
  observe: '<p>Tirez les trois sommets et lisez la somme des angles sous la figure.</p>',
  conjecture: '<ul><li>Que vaut la somme des trois angles quand vous déformez le triangle ?</li><li>Essayez des triangles très allongés ou presque plats.</li></ul>',
  formalise: '<div class="thm"><p><b>Théorème.</b> La somme des angles d’un triangle vaut 180°.</p></div><p><b>Preuve.</b> Menons par C la parallèle à (AB). Les angles alternes-internes sont égaux : l’angle en A se retrouve en C d’un côté, l’angle en B de l’autre. Avec l’angle en C, on obtient trois angles qui forment un angle plat : 180°.</p>'
  } }
];
