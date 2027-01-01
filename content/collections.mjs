/* Items: { t: title, h: html, a?: html solution (shown in a <details>) } */
export const ITEMS = {
curiosites: {
  fr: [
    { t: '0,999… = 1', h: '<p>Posons <i>x</i> = 0,999… Alors 10<i>x</i> = 9,999…, donc 10<i>x</i> − <i>x</i> = 9, soit 9<i>x</i> = 9 et <i>x</i> = 1. Deux écritures différentes, un seul nombre.</p>' },
    { t: 'Le nombre 6174', h: '<p>Prenez un nombre de quatre chiffres non tous égaux. Rangez ses chiffres dans l’ordre décroissant, puis croissant, et soustrayez. Recommencez. En sept étapes au plus, vous arrivez toujours à 6174 (Kaprekar). Essayez avec 3524 : 5432 − 2345 = 3087, puis 8730 − 0378 = 8352, puis 8532 − 2358 = 6174.</p>' },
    { t: '1/7 et ses permutations', h: '<p>1/7 = 0,142857 142857… Multipliez 142857 par 2, 3, 4, 5, 6 : vous retrouvez les mêmes chiffres dans le même ordre circulaire. Pourquoi ? Cherchez du côté des restes de la division par 7.</p>' },
    { t: 'La suite de Collatz', h: '<p>Si le nombre est pair, divisez par 2 ; s’il est impair, multipliez par 3 et ajoutez 1. Tous les départs testés finissent à 1, mais personne ne sait prouver que c’est toujours vrai. <a href="../laboratoire/collatz.html">Essayez dans le laboratoire</a>.</p>' }
  ],
  mg: [
    { t: '0,999… = 1', h: '<p>Lazao fa <i>x</i> = 0,999… Dia 10<i>x</i> = 9,999…, ka 10<i>x</i> − <i>x</i> = 9, izany hoe 9<i>x</i> = 9 ary <i>x</i> = 1. Fomba fanoratana roa, isa iray ihany.</p>' },
    { t: 'Ny isa 6174', h: '<p>Alao ny isa misy tarehimarika efatra tsy mitovy rehetra. Alahatra mihena ny tarehimarika, avy eo mitombo, dia esory ny faharoa amin’ny voalohany. Averina. Ao anatin’ny dingana fito farafahabetsany dia 6174 foana no tonga (Kaprekar). Andramo 3524 : 5432 − 2345 = 3087, avy eo 8730 − 0378 = 8352, avy eo 8532 − 2358 = 6174.</p>' },
    { t: 'Andiany Collatz', h: '<p>Raha mifamadika ny isa, zarao roa ; raha tsy mifamadika, ampitomboy telo dia ampio 1. Tonga amin’ny 1 foana ny fanombohana rehetra nazavaina, nefa tsy misy olona mahaporofo fa izany foana. <a href="../laboratoire/collatz.html">Andramo ao amin’ny laboratoara</a>.</p>' }
  ],
  en: [
    { t: '0.999… = 1', h: '<p>Let <i>x</i> = 0.999… Then 10<i>x</i> = 9.999…, so 10<i>x</i> − <i>x</i> = 9, hence 9<i>x</i> = 9 and <i>x</i> = 1. Two different writings, one number.</p>' },
    { t: 'The number 6174', h: '<p>Take a four-digit number whose digits are not all equal. Arrange its digits in descending then ascending order and subtract. Repeat. In at most seven steps you always reach 6174 (Kaprekar). Try 3524: 5432 − 2345 = 3087, then 8730 − 0378 = 8352, then 8532 − 2358 = 6174.</p>' },
    { t: '1/7 and its cycle', h: '<p>1/7 = 0.142857 142857… Multiply 142857 by 2, 3, 4, 5, 6: the same digits appear in the same circular order. Why? Look at the remainders when dividing by 7.</p>' },
    { t: 'The Collatz sequence', h: '<p>If the number is even, halve it; if odd, triple it and add 1. Every start tried so far reaches 1, yet nobody can prove it always happens. <a href="../laboratoire/collatz.html">Try it in the laboratory</a>.</p>' }
  ]
},
fondations: {
  fr: [
    { t: 'Les nombres', h: '<p>ℕ = {0, 1, 2, …} (entiers naturels), ℤ (entiers relatifs), ℚ (fractions <i>p</i>/<i>q</i> avec <i>q</i> ≠ 0), ℝ (tous les points de la droite numérique). Chaque ensemble contient le précédent. √2 est dans ℝ mais pas dans ℚ.</p>' },
    { t: 'Si… alors…', h: '<p>« Si <i>P</i> alors <i>Q</i> » n’est pas la même chose que « si <i>Q</i> alors <i>P</i> » (la réciproque). Exemple : « s’il pleut, le sol est mouillé » est vrai, mais « si le sol est mouillé, il pleut » ne l’est pas. Pour montrer qu’une affirmation est fausse, un seul contre-exemple suffit.</p>' },
    { t: 'Vocabulaire de la preuve', h: '<p><b>Définition</b> : on fixe le sens d’un mot. <b>Axiome</b> : point de départ admis. <b>Théorème</b> : énoncé démontré. <b>Lemme</b> : petit théorème utile pour un plus grand. <b>Conjecture</b> : énoncé plausible, non démontré. <b>Contre-exemple</b> : cas qui réfute un énoncé général.</p>' },
    { t: 'Ensembles', h: '<p>Un ensemble est déterminé par ses éléments. <i>A</i> ⊂ <i>B</i> signifie que tout élément de <i>A</i> est dans <i>B</i>. <i>A</i> ∩ <i>B</i> : éléments communs. <i>A</i> ∪ <i>B</i> : éléments de l’un ou de l’autre.</p>' }
  ],
  mg: [
    { t: 'Ny isa', h: '<p>ℕ = {0, 1, 2, …} (isa voajanahary), ℤ (isa manontolo), ℚ (ampahany <i>p</i>/<i>q</i> ka <i>q</i> ≠ 0), ℝ (teboka rehetra eo amin’ny tsipika isa). Ny tsirairay dia ahitana ny teo aloha. √2 dia ao amin’ny ℝ fa tsy ao amin’ny ℚ.</p>' },
    { t: 'Raha… dia…', h: '<p>« Raha <i>P</i> dia <i>Q</i> » tsy mitovy amin’ny « raha <i>Q</i> dia <i>P</i> » (ny fiverenana). Ohatra : « raha avy ny orana dia lena ny tany » marina, fa « raha lena ny tany dia avy ny orana » tsy marina foana. Hanamarina fa diso ny fanambarana iray, ampy ny ohatra iray mifanohitra aminy.</p>' },
    { t: 'Voambolana momba ny porofo', h: '<p><b>Famaritana</b> : mametraka ny dikan’ny teny. <b>Aksioma</b> : fiaingana ekena. <b>Teorema</b> : fanambarana voaporofo. <b>Tombana</b> : fanambarana azo inoana tsy mbola voaporofo. <b>Ohatra mifanohitra</b> : raharaha mandà ny fanambarana ankapobeny.</p>' }
  ],
  en: [
    { t: 'Numbers', h: '<p>ℕ = {0, 1, 2, …} (natural numbers), ℤ (integers), ℚ (fractions <i>p</i>/<i>q</i> with <i>q</i> ≠ 0), ℝ (every point of the number line). Each contains the previous one. √2 is in ℝ but not in ℚ.</p>' },
    { t: 'If… then…', h: '<p>“If <i>P</i> then <i>Q</i>” is not the same as “if <i>Q</i> then <i>P</i>” (the converse). Example: “if it rains, the ground is wet” is true, but “if the ground is wet, it rains” is not. To show a statement is false, one counterexample is enough.</p>' },
    { t: 'The vocabulary of proof', h: '<p><b>Definition</b>: fixes the meaning of a word. <b>Axiom</b>: an accepted starting point. <b>Theorem</b>: a proved statement. <b>Lemma</b>: a small theorem used to prove a bigger one. <b>Conjecture</b>: a plausible unproved statement. <b>Counterexample</b>: a case that refutes a general statement.</p>' },
    { t: 'Sets', h: '<p>A set is determined by its elements. <i>A</i> ⊂ <i>B</i> means every element of <i>A</i> is in <i>B</i>. <i>A</i> ∩ <i>B</i>: common elements. <i>A</i> ∪ <i>B</i>: elements in either.</p>' }
  ]
},
defis: {
  fr: [
    { t: 'Le damier amputé', h: '<p>On retire deux cases opposées (coins) d’un échiquier 8 × 8. Peut-on le recouvrir exactement avec 31 dominos (chacun couvre deux cases voisines) ?</p>', a: '<p>Non. Deux coins opposés ont la même couleur : il reste 32 cases d’une couleur et 30 de l’autre. Or chaque domino couvre une case de chaque couleur, donc 31 dominos couvrent 31 + 31.</p>' },
    { t: 'Poignées de main', h: '<p>Dans un groupe, chacun serre la main de certains autres. Montrez que le nombre de personnes ayant serré un nombre impair de mains est pair.</p>', a: '<p>Comptons toutes les mains serrées par chaque personne, puis additionnons : chaque poignée est comptée deux fois, donc le total est pair. Une somme d’entiers est paire seulement si elle contient un nombre pair de termes impairs.</p>' },
    { t: 'Les mois de naissance', h: '<p>Dans un groupe de 13 personnes, montrez que deux au moins sont nées le même mois.</p>', a: '<p>Principe des tiroirs : 13 personnes, 12 mois. Si tous les mois étaient différents, on aurait au plus 12 personnes.</p>' },
    { t: 'Divisibilité par 9', h: '<p>Montrez qu’un entier est divisible par 9 si et seulement si la somme de ses chiffres l’est.</p>', a: '<p>10 ≡ 1 (mod 9), donc 10<sup><i>k</i></sup> ≡ 1. Un nombre <i>a</i><sub>n</sub>…<i>a</i><sub>0</sub> = Σ <i>a</i><sub>k</sub>10<sup>k</sup> est congru modulo 9 à Σ <i>a</i><sub>k</sub>, la somme de ses chiffres.</p>' }
  ],
  mg: [
    { t: 'Ny tabilao tapaka', h: '<p>Esorina ny efamira roa eo amin’ny sandry mifanohitra amin’ny tabilao 8 × 8. Azo saronana marina ve amin’ny domino 31 (misarona efamira roa mifanila) ?</p>', a: '<p>Tsia. Mitovy loko ny sandry roa mifanohitra : sisa 32 efamira loko iray ary 30 loko hafa. Ny domino tsirairay kosa dia manarona iray amin’ny loko tsirairay, ka 31 domino dia manarona 31 + 31.</p>' },
    { t: 'Fihaonan-tanana', h: '<p>Ao amin’ny vondrona iray, samy mifandray tanana amin’ny sasany. Porofo fa tsy mifamadika ny isan’ny olona izay nifandray tanana in-tsy mifamadika.</p>', a: '<p>Ataovy ny isan’ny tanana nikitihan’ny olona tsirairay, avy eo ampitambaro. Ny fifandraisan-tanana tsirairay dia voaisa indroa, ka mifamadika ny fitambarana. Ny fitambaran’isa dia mifamadika ihany raha mifamadika ny isan’ny teny tsy mifamadika ao aminy.</p>' },
    { t: 'Volana nahaterahana', h: '<p>Ao amin’ny vondrona 13 olona, porofo fa roa farafahakeliny no teraka tamin’ny volana iray.</p>', a: '<p>Fitsipikan’ny vatasarihana : olona 13, volana 12. Raha samy hafa daholo ny volana dia tsy mihoatra ny 12 ny olona.</p>' }
  ],
  en: [
    { t: 'The clipped chessboard', h: '<p>Remove two opposite corner squares from an 8 × 8 board. Can the rest be covered exactly by 31 dominoes (each covering two adjacent squares)?</p>', a: '<p>No. Opposite corners have the same colour, leaving 32 squares of one colour and 30 of the other. Each domino covers one of each colour, so 31 dominoes cover 31 + 31.</p>' },
    { t: 'Handshakes', h: '<p>In a group, each person shakes hands with some others. Show that the number of people who shook an odd number of hands is even.</p>', a: '<p>Add up the handshakes counted per person. Each handshake is counted twice, so the total is even. A sum of integers is even only if it contains an even number of odd terms.</p>' },
    { t: 'Birth months', h: '<p>In a group of 13 people, show that at least two were born in the same month.</p>', a: '<p>Pigeonhole principle: 13 people, 12 months. If all months were different there would be at most 12 people.</p>' },
    { t: 'Divisibility by 9', h: '<p>Show that an integer is divisible by 9 if and only if its digit sum is.</p>', a: '<p>10 ≡ 1 (mod 9), so 10<sup><i>k</i></sup> ≡ 1. A number Σ <i>a</i><sub>k</sub>10<sup>k</sup> is congruent mod 9 to Σ <i>a</i><sub>k</sub>, its digit sum.</p>' }
  ]
},
histoire: {
  fr: [
    { t: 'Euclide et les Éléments (vers 300 av. J.-C.)', h: '<p>Les <i>Éléments</i> partent de quelques définitions et axiomes pour démontrer la géométrie par étapes. Ce livre a fixé pendant plus de deux mille ans la manière de présenter une preuve.</p>' },
    { t: 'Al-Khwarizmi (IXᵉ siècle)', h: '<p>Mathématicien de Bagdad. Son traité sur le calcul par « al-jabr » (restauration) a donné le mot <i>algèbre</i> ; son nom a donné <i>algorithme</i>. Il a aussi diffusé le système décimal de position venu de l’Inde.</p>' },
    { t: 'Le sikidy à Madagascar', h: '<p>Le sikidy est un système divinatoire malgache qui manipule des graines disposées selon seize figures, chacune formée de quatre choix binaires (une ou deux graines). Les tableaux obtenus suivent des règles d’addition modulo 2. On y retrouve, sous une forme culturelle, des idées proches de la combinatoire et de l’arithmétique binaire. Les chercheurs en ethnomathématique l’ont étudié.</p>' },
    { t: 'Pythagore, ou déjà les Babyloniens', h: '<p>Des tablettes babyloniennes d’environ 1800 av. J.-C. (Plimpton 322) listent des triplets comme (3, 4, 5). La relation était donc connue bien avant que la preuve générale ne soit écrite.</p>' }
  ],
  mg: [
    { t: 'Euclide sy ny Éléments (manodidina ny 300 T.K.)', h: '<p>Ny <i>Éléments</i> dia manomboka amin’ny famaritana sy aksioma vitsivitsy dia maporofo ny geometrika dingana amin’ny dingana. Io boky io no namaritra nandritra ny taonjato maro ny fomba fanoratana porofo.</p>' },
    { t: 'Al-Khwarizmi (taonjato faha-9)', h: '<p>Matematisiana tany Bagdad. Ny anarany no niavian’ny teny <i>algorithme</i>, ary ny lahatsoratra nosoratany momba ny « al-jabr » no niavian’ny teny <i>algèbre</i>. Izy koa no nampiely ny rafitra fanisana fantina avy any India.</p>' },
    { t: 'Ny sikidy eto Madagasikara', h: '<p>Ny sikidy dia fomba fanandroana malagasy mampiasa voa alahatra amin’ny endrika enina ambin’ny folo. Ny endrika tsirairay dia misy safidy efatra izay samy roa no azo atao (voa iray na roa). Ny tabilao azo dia manaraka fitsipika fanampiana modulo 2. Hita ao ny hevitra akaiky ny fanisana sy ny aritmetika roa-roa, ary nodinihin’ny mpikaroka momba ny ethnomatematika izany.</p>' }
  ],
  en: [
    { t: 'Euclid and the Elements (c. 300 BCE)', h: '<p>The <i>Elements</i> starts from a few definitions and axioms and builds geometry step by step. For over two thousand years it set the standard for how to write a proof.</p>' },
    { t: 'Al-Khwarizmi (9th century)', h: '<p>A mathematician in Baghdad. His treatise on “al-jabr” (restoration) gave us the word <i>algebra</i>; his name gave us <i>algorithm</i>. He also spread the decimal place-value system from India.</p>' },
    { t: 'Sikidy in Madagascar', h: '<p>Sikidy is a Malagasy divination system using seeds laid out in sixteen figures, each built from four binary choices (one seed or two). The resulting tables follow rules of addition modulo 2. It shows, in a cultural form, ideas close to combinatorics and binary arithmetic, and researchers in ethnomathematics have studied it.</p>' },
    { t: 'Pythagoras, or already the Babylonians', h: '<p>Babylonian tablets from about 1800 BCE (Plimpton 322) list triples such as (3, 4, 5). The relation was known long before a general proof was written down.</p>' }
  ]
},
lectures: {
  fr: [
    { t: 'Euclide, Les Éléments', h: '<p>Pour lire de vrais raisonnements à l’état pur. Commencez par le livre I.</p>' },
    { t: 'George Pólya, Comment poser et résoudre un problème', h: '<p>Un classique sur la méthode : comprendre, planifier, exécuter, vérifier.</p>' },
    { t: 'Richard Courant et Herbert Robbins, Qu’est-ce que les mathématiques ?', h: '<p>Une introduction élémentaire mais profonde, de l’arithmétique à l’analyse.</p>' },
    { t: 'Imre Lakatos, Preuves et réfutations', h: '<p>Un dialogue qui montre comment une conjecture et ses contre-exemples font avancer une preuve. Très proche de la démarche de ce site.</p>' }
  ],
  mg: [
    { t: 'Euclide, Les Éléments', h: '<p>Hamakiana fisainana madio. Atombohy amin’ny boky I.</p>' },
    { t: 'George Pólya, How to Solve It', h: '<p>Boky klasika momba ny fomba : mahatakatra, mandrindra, manatanteraka, manamarina.</p>' },
    { t: 'Imre Lakatos, Proofs and Refutations', h: '<p>Resaka mampiseho ny fomba ahafahan’ny tombana sy ny ohatra mifanohitra mampandroso ny porofo.</p>' }
  ],
  en: [
    { t: 'Euclid, The Elements', h: '<p>To read real reasoning in its purest form. Start with Book I.</p>' },
    { t: 'George Pólya, How to Solve It', h: '<p>A classic on method: understand, plan, carry out, look back.</p>' },
    { t: 'Richard Courant and Herbert Robbins, What Is Mathematics?', h: '<p>An elementary yet deep introduction, from arithmetic to analysis.</p>' },
    { t: 'Imre Lakatos, Proofs and Refutations', h: '<p>A dialogue showing how conjectures and counterexamples drive a proof forward. Very close to the spirit of this site.</p>' },
    { t: 'G. H. Hardy, A Mathematician’s Apology', h: '<p>A short, personal essay on why mathematics is worth doing.</p>' }
  ]
}
};
