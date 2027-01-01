import {CURRICULA,LESSONS,T} from './data.js';
import {mount} from './quadratic.js';
let lang=localStorage.getItem('lang')||'fr';
const $=s=>document.querySelector(s), tr=o=>o[lang];
const routes={
 home:()=>`<h1>${tr(T.tagline)}</h1><p>${tr(T.free)}</p><div class="grid">${CURRICULA.map(c=>
  `<a class="card" href="#courses/${c.id}"><strong>${tr(c)}</strong><div class="tag">${c.levels.join(' · ')}</div></a>`).join('')}</div>`,
 courses:(id)=>{const cs=id?CURRICULA.filter(c=>c.id===id):CURRICULA;
  return `<h1>${tr(T.courses)}</h1>`+cs.map(c=>`<h2>${tr(c)}</h2><div class="grid">${
   LESSONS.filter(l=>l.curriculum===c.id).map(l=>`<a class="card" href="#lesson/${l.id}"><strong>${tr(l)}</strong><div class="tag">${l.level}</div></a>`).join('')||
   `<p class="tag">${lang==='fr'?'Bientôt.':'Coming soon.'}</p>`}</div>`).join('');},
 lesson:(id)=>{const l=LESSONS.find(x=>x.id===id);return l?`<h1>${tr(l)}</h1><div id="lesson"></div>`:'<p>404</p>';}
};
function render(){
  document.documentElement.lang=lang;$('#lang').textContent=lang.toUpperCase();
  const [name='home',arg]=location.hash.slice(1).split('/');const f=routes[name]||routes.home;
  $('#main').innerHTML=f(arg);
  $('#nav').innerHTML=[['home',T.home],['courses',T.courses]].map(([h,l])=>`<a href="#${h}"${name===h?' aria-current="page"':''}>${tr(l)}</a>`).join('');
  $('#foot').textContent=tr(T.free);
  if(name==='lesson'&&$('#lesson'))mount($('#lesson'),lang);
  $('#main').focus({preventScroll:true});
}
$('#lang').onclick=()=>{lang=lang==='fr'?'en':'fr';localStorage.setItem('lang',lang);render();};
addEventListener('hashchange',render);render();
