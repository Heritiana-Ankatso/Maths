export const LANGS = ['fr', 'mg', 'en'];
export const LANG_NAMES = { fr: 'Français', mg: 'Malagasy', en: 'English' };

export const UI = {
  fr: {
    site: 'Isa', tagline: 'Mathématiques libres',
    home: 'Accueil', tracks: 'Parcours', method: 'La méthode', skip: 'Aller au contenu',
    intro: 'Un site gratuit pour apprendre et enseigner les mathématiques, d’abord à Madagascar : on regarde et on manipule, puis on devine, puis on démontre.',
    methodTitle: 'La méthode',
    steps: { observe: 'Observer', conjecture: 'Conjecturer', formalise: 'Formaliser' },
    stepsText: {
      observe: 'Manipuler une figure ou un calcul et regarder ce qui change.',
      conjecture: 'Formuler une idée vraisemblable avec ses propres mots, sans encore la prouver.',
      formalise: 'Énoncer proprement et démontrer, pour être certain.'
    },
    promise: 'Sans publicité, sans suivi. Tout fonctionne hors ligne une fois la page chargée.',
    contentLang: 'Langue des leçons', lessons: 'Leçons', level: 'Niveau',
    onlyIn: 'Ce parcours n’a pas encore de leçon en français. Il existe en :',
    backTrack: 'Retour au parcours',
    practice: 'S’exercer', solution: 'Voir la solution',
    noteMg: 'Ce texte malagasy n’a pas encore été relu par un locuteur natif ni par des enseignants : des erreurs de langue ou de vocabulaire sont possibles.',
    noteSyl: 'Les leçons suivent l’esprit du parcours mais n’ont pas encore été comparées point par point au programme officiel.',
    footer: 'Logiciel libre (licence AGPL-3.0). Aucune donnée n’est collectée.'
  },
  mg: {
    site: 'Isa', tagline: 'Matematika maimaim-poana',
    home: 'Fandraisana', tracks: 'Lalana fianarana', method: 'Ny fomba', skip: 'Mankanesa amin’ny votoaty',
    intro: 'Tranokala maimaim-poana hianarana sy hanabe matematika, voalohany indrindra ho an’i Madagasikara : mijery sy mikitika aloha, avy eo manao tombana, ary farany manaporofo.',
    methodTitle: 'Ny fomba',
    steps: { observe: 'Jereo', conjecture: 'Manaova tombana', formalise: 'Ataovy ara-dalàna' },
    stepsText: {
      observe: 'Mikitika sary na kajy ary mijery izay miova.',
      conjecture: 'Lazao amin’ny teny anao ny hevitra mety ho marina, tsy mbola manaporofo.',
      formalise: 'Lazao mazava tsara ary porofo mba ho azo antoka.'
    },
    promise: 'Tsy misy dokam-barotra, tsy misy fanaraha-maso. Mandeha tsy mila internet aorian’ny fampidinana ny pejy.',
    contentLang: 'Fiteny', lessons: 'Lesona', level: 'Haavo',
    onlyIn: 'Mbola tsy misy lesona amin’ny teny malagasy ity lalana ity. Misy amin’ny :',
    backTrack: 'Miverina amin’ny lalana',
    practice: 'Fanazaran-tena', solution: 'Jereo ny vahaolana',
    noteMg: 'Mbola tsy novakian’ny olona malagasy ary mpampianatra ity lahatsoratra malagasy ity : mety hisy diso teny na voambolana.',
    noteSyl: 'Manaraka ny fomba fanaovan’ny lalana ireo lesona fa mbola tsy nampitahaina tsirairay amin’ny fandaharam-pianarana ofisialy.',
    footer: 'Rindrambaiko malalaka (fahazoan-dalana AGPL-3.0). Tsy misy angona angonina.'
  },
  en: {
    site: 'Isa', tagline: 'Free mathematics',
    home: 'Home', tracks: 'Tracks', method: 'The method', skip: 'Skip to content',
    intro: 'A free site for learning and teaching mathematics, first of all in Madagascar: see and manipulate, then conjecture, then prove.',
    methodTitle: 'The method',
    steps: { observe: 'Observe', conjecture: 'Conjecture', formalise: 'Formalise' },
    stepsText: {
      observe: 'Play with a figure or a calculation and watch what changes.',
      conjecture: 'State a plausible idea in your own words, without proving it yet.',
      formalise: 'State it precisely and prove it, so you can be certain.'
    },
    promise: 'No ads, no tracking. Everything works offline once the page has loaded.',
    contentLang: 'Lesson language', lessons: 'Lessons', level: 'Level',
    onlyIn: 'This track has no lessons in English yet. It exists in:',
    backTrack: 'Back to the track',
    practice: 'Practise', solution: 'Show the solution',
    noteMg: 'This Malagasy text has not yet been reviewed by a native speaker or by teachers: language or vocabulary mistakes are possible.',
    noteSyl: 'The lessons follow the spirit of the track but have not yet been compared point by point with the official syllabus.',
    footer: 'Free software (AGPL-3.0). No data is collected.'
  }
};

/* Tracks are kept distinct. `id` is the URL slug. */
export const GROUPS = {
  national: { fr: 'Programmes nationaux', mg: 'Fandaharam-pianarana nasionaly', en: 'National curricula' },
  international: { fr: 'Programmes internationaux', mg: 'Fandaharam-pianarana iraisam-pirenena', en: 'International curricula' },
  competition: { fr: 'Compétitions', mg: 'Fifaninanana', en: 'Competitions' },
  higher: { fr: 'Enseignement supérieur', mg: 'Fianarana ambony', en: 'Higher education' }
};

export const TRACKS = [
  { id: 'francais', group: 'national', title: { fr: 'Programme français', mg: 'Fandaharam-pianarana frantsay', en: 'French curriculum' },
    desc: { fr: 'Collège et lycée, dans l’esprit des programmes français. Leçons en français.', mg: 'Sekoly ambaratonga faharoa, araka ny fandaharam-pianarana frantsay. Lesona amin’ny teny frantsay.', en: 'Lower and upper secondary, following the spirit of the French programmes. Lessons in French.' } },
  { id: 'malagasy', group: 'national', title: { fr: 'Programme malgache', mg: 'Fandaharam-pianarana malagasy', en: 'Malagasy curriculum' },
    desc: { fr: 'Leçons pour l’enseignement secondaire à Madagascar, en malagasy et en français.', mg: 'Lesona ho an’ny sekoly ambaratonga faharoa eto Madagasikara, amin’ny teny malagasy sy frantsay.', en: 'Lessons for secondary school in Madagascar, in Malagasy and French.' } },
  { id: 'ib', group: 'international', title: { fr: 'Baccalauréat International (IB)', mg: 'Baccalauréat International (IB)', en: 'International Baccalaureate (IB)' },
    desc: { fr: 'Mathématiques du Diplôme IB. Leçons en anglais.', mg: 'Matematikan’ny Diplaoma IB. Lesona amin’ny teny anglisy.', en: 'IB Diploma mathematics. Lessons in English.' } },
  { id: 'pearson', group: 'international', title: { fr: 'Pearson Edexcel', mg: 'Pearson Edexcel', en: 'Pearson Edexcel' },
    desc: { fr: 'Mathématiques des qualifications Pearson Edexcel (International GCSE, A level). Leçons en anglais.', mg: 'Matematikan’ny mari-pahaizana Pearson Edexcel (International GCSE, A level). Lesona amin’ny teny anglisy.', en: 'Mathematics for Pearson Edexcel qualifications (International GCSE, A level).' } },
  { id: 'sat', group: 'international', title: { fr: 'SAT', mg: 'SAT', en: 'SAT' },
    desc: { fr: 'Préparation à la partie mathématiques du SAT. Leçons en anglais.', mg: 'Fiomanana amin’ny ampahan’ny matematika ao amin’ny SAT. Lesona amin’ny teny anglisy.', en: 'Preparation for the SAT maths sections.' } },
  { id: 'olympiade', group: 'competition', title: { fr: 'Olympiades', mg: 'Olympiada', en: 'Olympiad' },
    desc: { fr: 'Raisonner librement : géométrie, arithmétique, combinatoire.', mg: 'Mieritreritra malalaka : geometrika, aritmetika, fanisana.', en: 'Free reasoning: geometry, number theory, combinatorics.' } },
  { id: 'universite', group: 'higher', title: { fr: 'Bases universitaires', mg: 'Fototry ny oniversite', en: 'University basics' },
    desc: { fr: 'Rigueur du début du supérieur : limites, récurrence, logique.', mg: 'Hentitra amin’ny fiandohan’ny oniversite : fetra, famerimberenana, lojika.', en: 'The rigour of a first university year: limits, induction, logic.' } }
];

export const METHOD = {
  fr: '<p>Chaque leçon suit le même chemin, celui des mathématiciens : on ne commence pas par la règle, on y arrive.</p><h2>Pour l’élève</h2><ul><li><b>Observer</b> : touchez à tout. Mettez la figure dans des situations extrêmes.</li><li><b>Conjecturer</b> : écrivez une phrase, même fausse. Une idée fausse testée vaut mieux qu’aucune idée.</li><li><b>Formaliser</b> : lisez la preuve une ligne à la fois et demandez-vous pourquoi chaque ligne est permise.</li></ul><h2>Pour l’enseignant</h2><ul><li>Projetez la figure et demandez à la classe de deviner avant de bouger les curseurs.</li><li>Laissez chacun écrire sa conjecture avant de voir l’énoncé.</li><li>Cherchez un contre-exemple à deux conjectures fausses : c’est là que l’on apprend la rigueur.</li></ul><p>Les figures fonctionnent au doigt, à la souris ou au clavier, et hors connexion une fois la page chargée.</p>',
  mg: '<p>Ny lesona rehetra dia manaraka lalana iray ihany, izay ilay lalan’ny matematisiana : tsy manomboka amin’ny fitsipika isika fa tonga aminy.</p><h2>Ho an’ny mpianatra</h2><ul><li><b>Jereo</b> : kitiho daholo. Apetraho amin’ny toe-javatra faran’izay mafy ny sary.</li><li><b>Manaova tombana</b> : soraty fehezanteny iray, na dia diso aza. Tsara kokoa ny hevitra diso voasedra toy izay tsy misy hevitra.</li><li><b>Ataovy ara-dalàna</b> : vakio ny porofo andalana tsirairay ary anontanio ny tenanao hoe nahoana no azo atao ilay andalana.</li></ul><h2>Ho an’ny mpampianatra</h2><ul><li>Aseho amin’ny efijery lehibe ny sary ary asaivo mandinika ny mpianatra alohan’ny hamindrana ny kitro.</li><li>Avelao samy hanoratra ny tombany alohan’ny hijerena ny fanambarana.</li><li>Tadiavo ny ohatra mifanohitra amin’ny tombana diso roa : amin’izany no ianarana ny hentitra.</li></ul><p>Azo ampiasaina amin’ny rantsan-tànana, totozy na klavie, ary tsy mila internet aorian’ny fampidinana ny pejy.</p>',
  en: '<p>Every lesson follows the same path mathematicians take: we do not start with the rule, we arrive at it.</p><h2>For students</h2><ul><li><b>Observe</b>: touch everything. Push the figure to extreme cases.</li><li><b>Conjecture</b>: write one sentence, even a wrong one. A wrong idea that you test beats no idea.</li><li><b>Formalise</b>: read the proof one line at a time and ask why each line is allowed.</li></ul><h2>For teachers</h2><ul><li>Project the figure and ask the class to guess before you move the sliders.</li><li>Let everyone write a conjecture before showing the statement.</li><li>Hunt for a counterexample to two false conjectures: that is where rigour is learnt.</li></ul><p>The figures work by finger, mouse or keyboard, and offline once the page has loaded.</p>'
};
