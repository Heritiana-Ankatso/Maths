// Curricula stay distinct: never merge or relabel one as another.
export const CURRICULA = [
  {id:'fr', fr:'Programme français (lycée)', en:'French curriculum (lycée)', lang:'fr',
   levels:['Seconde','Première spécialité','Terminale spécialité']},
  {id:'mg', fr:'Programme malgache', en:'Malagasy curriculum', lang:'fr',
   levels:['Seconde','Première','Terminale S']},
  {id:'int', fr:'International (IB, SAT)', en:'International (IB, SAT)', lang:'en',
   levels:['IB AA','IB AI','SAT Math']},
  {id:'oly', fr:'Olympiades', en:'Olympiad', lang:'both', levels:['Initiation','Progression']},
  {id:'uni', fr:'Université (bases)', en:'University (basics)', lang:'both', levels:['Analyse','Algèbre']}
];
export const LESSONS = [
  {id:'quadratic', curriculum:'fr', level:'Seconde',
   fr:'Le trinôme du second degré', en:'The quadratic function'}
];
export const T = {
  tagline:{fr:'Voir, manipuler, conjecturer, puis formaliser.', en:'See, manipulate, conjecture, then formalise.'},
  home:{fr:'Accueil',en:'Home'}, courses:{fr:'Cours',en:'Courses'},
  lesson:{fr:'Leçon',en:'Lesson'}, free:{fr:'Gratuit, sans compte, sans publicité.',en:'Free, no account, no ads.'}
};
