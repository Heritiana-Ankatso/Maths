export const LANGS = ['fr', 'mg', 'en'];
export const LANG_NAMES = { fr: 'Français', mg: 'Malagasy', en: 'English' };

export const UI = {
  fr: {
    site: 'Isa', tagline: 'Mathématiques libres',
    home: 'Accueil', tracks: 'Parcours', collections: 'Collections', skip: 'Aller au contenu',
    intro: 'Un site gratuit pour apprendre et enseigner les mathématiques, d’abord à Madagascar : on regarde et on manipule, puis on devine, puis on démontre.',
    method: 'La méthode',
    steps: { observe: 'Observer', conjecture: 'Conjecturer', formalise: 'Formaliser' },
    stepsText: {
      observe: 'Manipuler une figure ou un calcul et regarder ce qui change.',
      conjecture: 'Formuler une idée vraisemblable avec ses propres mots, sans encore la prouver.',
      formalise: 'Énoncer proprement et démontrer, pour être certain.'
    },
    promise: 'Sans publicité, sans compte, sans suivi. Tout fonctionne hors ligne une fois la page chargée.',
    contentLang: 'Langue des leçons', lessons: 'Leçons', level: 'Niveau',
    onlyIn: 'Ce parcours n’a pas encore de leçon en français. Il existe en :',
    backTrack: 'Retour au parcours', tryLab: 'Essayer seul', used: 'Leçons qui utilisent ce laboratoire',
    labPrompt: 'Manipulez, notez ce que vous remarquez, puis essayez d’écrire une conjecture en une phrase. Testez-la avec des cas extrêmes.',
    solution: 'Voir une solution', statement: 'Énoncé', reviewNote: 'Ce texte est en cours de relecture par des enseignants.',
    footer: 'Logiciel libre (licence AGPL-3.0). Aucune donnée n’est collectée.'
  },
  mg: {
    site: 'Isa', tagline: 'Matematika maimaim-poana',
    home: 'Fandraisana', tracks: 'Lalana fianarana', collections: 'Angon-kevitra', skip: 'Mankanesa amin’ny votoaty',
    intro: 'Tranokala maimaim-poana hianarana sy hanabe matematika, voalohany indrindra ho an’i Madagasikara : mijery sy mikitika aloha, avy eo manao tombana, ary farany manaporofo.',
    method: 'Ny fomba',
    steps: { observe: 'Jereo', conjecture: 'Manaova tombana', formalise: 'Ataovy ara-dalàna' },
    stepsText: {
      observe: 'Mikitika sary na kajy ary mijery izay miova.',
      conjecture: 'Lazao amin’ny teny anao ny hevitra mety ho marina, tsy mbola manaporofo.',
      formalise: 'Lazao mazava tsara ary porofo mba ho azo antoka.'
    },
    promise: 'Tsy misy dokam-barotra, tsy misy kaonty, tsy misy fanaraha-maso. Mandeha tsy mila internet aorian’ny fampidinana ny pejy.',
    contentLang: 'Fiteny', lessons: 'Lesona', level: 'Haavo',
    onlyIn: 'Mbola tsy misy lesona amin’ny teny malagasy ity lalana ity. Misy amin’ny :',
    backTrack: 'Miverina amin’ny lalana', tryLab: 'Andramo irery', used: 'Lesona mampiasa ity laboratoara ity',
    labPrompt: 'Kitiho, soraty izay tsikaritrao, avy eo manandrata hanoratra tombana iray fehezanteny. Andramo amin’ny raha faran’izay kely sy lehibe.',
    solution: 'Jereo ny vahaolana', statement: 'Fanambarana', reviewNote: 'Mbola hojerena amin’ny mpampianatra ity lahatsoratra ity.',
    footer: 'Rindrambaiko malalaka (fahazoan-dalana AGPL-3.0). Tsy misy angona angonina.'
  },
  en: {
    site: 'Isa', tagline: 'Free mathematics',
    home: 'Home', tracks: 'Tracks', collections: 'Collections', skip: 'Skip to content',
    intro: 'A free site for learning and teaching mathematics, first of all in Madagascar: see and manipulate, then conjecture, then prove.',
    method: 'The method',
    steps: { observe: 'Observe', conjecture: 'Conjecture', formalise: 'Formalise' },
    stepsText: {
      observe: 'Play with a figure or a calculation and watch what changes.',
      conjecture: 'State a plausible idea in your own words, without proving it yet.',
      formalise: 'State it precisely and prove it, so you can be certain.'
    },
    promise: 'No ads, no accounts, no tracking. Everything works offline once the page has loaded.',
    contentLang: 'Lesson language', lessons: 'Lessons', level: 'Level',
    onlyIn: 'This track has no lessons in English yet. It exists in:',
    backTrack: 'Back to the track', tryLab: 'Try it alone', used: 'Lessons that use this lab',
    labPrompt: 'Play, write down what you notice, then try to state a conjecture in one sentence. Test it on extreme cases.',
    solution: 'Show a solution', statement: 'Problem', reviewNote: 'This text is still being reviewed by teachers.',
    footer: 'Free software (AGPL-3.0). No data is collected.'
  }
};

/* Tracks are kept distinct. `id` is the URL slug. */
export const TRACKS = [
  { id: 'francais', title: { fr: 'Programme français', mg: 'Fandaharam-pianarana frantsay', en: 'French curriculum' },
    desc: { fr: 'Collège et lycée, dans l’esprit des programmes français. Leçons en français.', mg: 'Sekoly ambaratonga faharoa, araka ny fandaharam-pianarana frantsay. Lesona amin’ny teny frantsay.', en: 'Lower and upper secondary, following the spirit of the French programmes. Lessons in French.' } },
  { id: 'malagasy', title: { fr: 'Programme malgache', mg: 'Fandaharam-pianarana malagasy', en: 'Malagasy curriculum' },
    desc: { fr: 'Leçons pour l’enseignement secondaire à Madagascar, en malagasy et en français.', mg: 'Lesona ho an’ny sekoly ambaratonga faharoa eto Madagasikara, amin’ny teny malagasy sy frantsay.', en: 'Lessons for secondary school in Madagascar, in Malagasy and French.' } },
  { id: 'ib', title: { fr: 'Baccalauréat International (IB)', mg: 'Baccalauréat International (IB)', en: 'International Baccalaureate (IB)' },
    desc: { fr: 'Mathématiques du Diplôme IB. Leçons en anglais.', mg: 'Matematikan’ny Diplaoma IB. Lesona amin’ny teny anglisy.', en: 'IB Diploma mathematics. Lessons in English.' } },
  { id: 'sat', title: { fr: 'SAT', mg: 'SAT', en: 'SAT' },
    desc: { fr: 'Préparation à la partie mathématiques du SAT. Leçons en anglais.', mg: 'Fiomanana amin’ny ampahan’ny matematika ao amin’ny SAT. Lesona amin’ny teny anglisy.', en: 'Preparation for the SAT maths sections.' } },
  { id: 'olympiade', title: { fr: 'Olympiades', mg: 'Olympiada', en: 'Olympiad' },
    desc: { fr: 'Raisonner librement : géométrie, arithmétique, combinatoire.', mg: 'Mieritreritra malalaka : geometrika, aritmetika, fanisana.', en: 'Free reasoning: geometry, number theory, combinatorics.' } },
  { id: 'universite', title: { fr: 'Bases universitaires', mg: 'Fototry ny oniversite', en: 'University basics' },
    desc: { fr: 'Rigueur du début du supérieur : limites, récurrence, logique.', mg: 'Hentitra amin’ny fiandohan’ny oniversite : fetra, famerimberenana, lojika.', en: 'The rigour of a first university year: limits, induction, logic.' } }
];

export const COLLECTIONS = [
  { id: 'laboratoire', title: { fr: 'Laboratoire', mg: 'Laboratoara', en: 'Laboratory' },
    desc: { fr: 'Toutes les expériences interactives, seules.', mg: 'Ireo fanandramana mifandray rehetra, irery.', en: 'Every interactive experiment, on its own.' } },
  { id: 'curiosites', title: { fr: 'Curiosités', mg: 'Zavatra mahaliana', en: 'Curiosities' },
    desc: { fr: 'Petits faits étonnants à vérifier soi-même.', mg: 'Zavatra kely mahagaga azonao hamarinina.', en: 'Small surprising facts to check for yourself.' } },
  { id: 'fondations', title: { fr: 'Fondations', mg: 'Fototra', en: 'Foundations' },
    desc: { fr: 'Nombres, logique, vocabulaire de la preuve.', mg: 'Isa, lojika, voambolana momba ny porofo.', en: 'Numbers, logic, the vocabulary of proof.' } },
  { id: 'defis', title: { fr: 'Défis', mg: 'Fanamby', en: 'Challenges' },
    desc: { fr: 'Problèmes à chercher avant d’ouvrir la solution.', mg: 'Olana hotadiavina alohan’ny hijerena ny vahaolana.', en: 'Problems to try before opening the solution.' } },
  { id: 'histoire', title: { fr: 'Histoire', mg: 'Tantara', en: 'History' },
    desc: { fr: 'D’où viennent les idées.', mg: 'Niaviana ny hevitra.', en: 'Where the ideas come from.' } },
  { id: 'lectures', title: { fr: 'Lectures', mg: 'Bokin’ny vakiana', en: 'Reading' },
    desc: { fr: 'Livres pour aller plus loin.', mg: 'Boky hanohizana lavitra kokoa.', en: 'Books to go further.' } }
];

export const LABS = [
  { id: 'parabola', title: { fr: 'Parabole ax² + bx + c', mg: 'Parabola ax² + bx + c', en: 'Parabola ax² + bx + c' },
    desc: { fr: 'Faites varier a, b, c : sommet, racines, discriminant.', mg: 'Ovay a, b, c : tampon-doha, fototra, discriminant.', en: 'Vary a, b, c: vertex, roots, discriminant.' } },
  { id: 'pythag', title: { fr: 'Carrés de Pythagore', mg: 'Efamira Pitagora', en: 'Pythagorean squares' },
    desc: { fr: 'Trois carrés autour d’un triangle rectangle.', mg: 'Efamira telo manodidina telozoro mahitsizoro.', en: 'Three squares around a right triangle.' } },
  { id: 'inscribed', title: { fr: 'Angle inscrit', mg: 'Zoro voasoratra', en: 'Inscribed angle' },
    desc: { fr: 'Déplacez un point sur le cercle.', mg: 'Afindrao teboka eo amin’ny boribory.', en: 'Move a point around the circle.' } },
  { id: 'angles', title: { fr: 'Angles d’un triangle', mg: 'Zoron’ny telozoro', en: 'Angles of a triangle' },
    desc: { fr: 'Tirez les sommets et regardez la somme.', mg: 'Tariho ny tampon-doha ary jereo ny fitambarana.', en: 'Drag the vertices and watch the sum.' } },
  { id: 'tangent', title: { fr: 'Sécante et tangente', mg: 'Tsipika manapaka sy tangente', en: 'Secant and tangent' },
    desc: { fr: 'Faites tendre h vers 0.', mg: 'Ataovy manakaiky ny 0 ny h.', en: 'Let h shrink towards 0.' } },
  { id: 'collatz', title: { fr: 'Suite de Collatz', mg: 'Andiany Collatz', en: 'Collatz sequence' },
    desc: { fr: 'Pair : divisez par 2. Impair : ×3 + 1. Jusqu’où ?', mg: 'Mifamadika : zarao roa. Tsy mifamadika : ×3 + 1. Hatraiza ?', en: 'Even: halve. Odd: ×3 + 1. How far does it go?' } },
  { id: 'dice', title: { fr: 'Somme de deux dés', mg: 'Fitambaran’ny kasa roa', en: 'Sum of two dice' },
    desc: { fr: 'Fréquences observées et probabilités théoriques.', mg: 'Isa hita sy mety hitranga araka ny teoria.', en: 'Observed frequencies versus theory.' } },
  { id: 'oddsquare', title: { fr: 'Somme des impairs', mg: 'Fitambaran’ny isa tsy mifamadika', en: 'Sum of odd numbers' },
    desc: { fr: '1 + 3 + 5 + … forme un carré.', mg: '1 + 3 + 5 + … dia mamorona efamira.', en: '1 + 3 + 5 + … builds a square.' } }
];
