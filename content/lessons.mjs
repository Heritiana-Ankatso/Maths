import francais from './lessons/francais.mjs';
import malagasy from './lessons/malagasy.mjs';
import francaisB from './lessons/francais-b.mjs';
import francaisC from './lessons/francais-c.mjs';
import francaisE from './lessons/francais-e.mjs';
import francaisD from './lessons/francais-d.mjs';
import malagasyB from './lessons/malagasy-b.mjs';
import malagasyC from './lessons/malagasy-c.mjs';
import malagasyD from './lessons/malagasy-d.mjs';
import frIbPearson from './lessons/fr-ib-pearson.mjs';
import frSat from './lessons/fr-sat.mjs';
import ib from './lessons/ib.mjs';
import pearson from './lessons/pearson.mjs';
import sat from './lessons/sat.mjs';
import olympiade from './lessons/olympiade.mjs';
import universite from './lessons/universite.mjs';

const FR_BLOCKS = { ...frIbPearson, ...frSat };
export const LESSONS = [...francais, ...francaisB, ...francaisC, ...francaisE, ...francaisD, ...malagasy, ...malagasyB, ...malagasyC, ...malagasyD, ...ib, ...pearson, ...sat, ...olympiade, ...universite].map((l) => (FR_BLOCKS[l.id] && !l.fr ? { ...l, fr: FR_BLOCKS[l.id] } : l));
