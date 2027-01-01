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
import malagasyE from './lessons/malagasy-e.mjs';
import pearsonB from './lessons/pearson-b.mjs';
import ibB from './lessons/ib-b.mjs';
import satB from './lessons/sat-b.mjs';
import olympiadeD from './lessons/olympiade-d.mjs';
import universiteD from './lessons/universite-d.mjs';

const FR_BLOCKS = { ...frIbPearson, ...frSat };
const BASE = [...francais, ...francaisB, ...francaisC, ...francaisE, ...francaisD, ...malagasy, ...malagasyB, ...malagasyC, ...malagasyD, ...malagasyE, ...ib, ...ibB, ...pearson, ...pearsonB, ...sat, ...satB, ...olympiade, ...olympiadeD, ...universite, ...universiteD].map((l) => (FR_BLOCKS[l.id] && !l.fr ? { ...l, fr: FR_BLOCKS[l.id] } : l));


/* optional extras written by content/extras/*.mjs: { 'track/id': { fr|mg|en: { example, mistakes, recap } } } */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const EX_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'extras');
const EXTRAS = {};
if (fs.existsSync(EX_DIR)) for (const f of fs.readdirSync(EX_DIR).filter((x) => x.endsWith('.mjs')).sort()) Object.assign(EXTRAS, (await import(pathToFileURL(path.join(EX_DIR, f)).href)).default);
export const LESSONS = BASE.map((l) => {
  const x = EXTRAS[`${l.track}/${l.id}`];
  if (!x) return l;
  const o = { ...l };
  for (const k of ['fr', 'mg', 'en']) if (l[k] && x[k]) o[k] = { ...l[k], ...x[k] };
  return o;
});
