import {analyse} from './js/model.js';import assert from 'node:assert';
let r=analyse(1,0,-4);assert.deepEqual(r.roots,[-2,2]);assert.deepEqual(r.vertex,[-0,-4].map(x=>x+0).map((x,i)=>i?x:0));
r=analyse(-1,2,-1);assert.deepEqual(r.roots,[1]);assert.equal(analyse(1,0,1).roots.length,0);
console.log('ok');
