import {analyse,fmt} from './model.js';
const TXT={
 fr:{a:'a (orientation)',b:'b',c:'c (ordonnée à l’origine)',see:'1. Observer',seeT:'Bougez les curseurs. Que fait a à la parabole ? Où coupe-t-elle l’axe des abscisses ?',
  conj:'2. Conjecturer',conjT:'Prédisez le nombre de racines avant de changer b. Le signe de Δ suffit-il ?',
  form:'3. Formaliser',formT:'Δ = b² − 4ac. Sommet : x = −b/2a. Racines : x = (−b ± √Δ) / 2a. Une expérience donne des indices, pas une preuve.',
  up:'ouverte vers le haut',down:'ouverte vers le bas',none:'aucune racine réelle',roots:'racines',vertex:'sommet'},
 en:{a:'a (orientation)',b:'b',c:'c (y-intercept)',see:'1. Observe',seeT:'Move the sliders. What does a do to the parabola? Where does it cross the x-axis?',
  conj:'2. Conjecture',conjT:'Predict the number of roots before changing b. Is the sign of Δ enough?',
  form:'3. Formalise',formT:'Δ = b² − 4ac. Vertex: x = −b/2a. Roots: x = (−b ± √Δ) / 2a. An experiment gives evidence, not proof.',
  up:'opens upward',down:'opens downward',none:'no real root',roots:'roots',vertex:'vertex'}
};
export function mount(root,lang){
  const t=TXT[lang]; const s={a:1,b:0,c:-2};
  root.innerHTML=`<div class="step"><h2>${t.see}</h2><p>${t.seeT}</p></div>
  <div class="lab"><canvas id="cv" width="640" height="640" role="img" aria-label="Graph"></canvas>
  <div class="ctl">${['a','b','c'].map(k=>`<label for="s${k}">${t[k]} = <output id="o${k}"></output></label>
  <input id="s${k}" type="range" min="-5" max="5" step="0.1" value="${s[k]}">`).join('')}
  <div class="out" id="res" aria-live="polite"></div></div></div>
  <div class="step"><h2>${t.conj}</h2><p>${t.conjT}</p></div>
  <div class="step"><h2>${t.form}</h2><p>${t.formT}</p></div>`;
  const cv=root.querySelector('#cv'),g=cv.getContext('2d');
  const css=getComputedStyle(document.documentElement);
  function draw(){
    const W=cv.width,R=6,px=x=>(x+R)/(2*R)*W,py=y=>W-(y+R)/(2*R)*W;
    g.clearRect(0,0,W,W);g.strokeStyle=css.getPropertyValue('--line');g.lineWidth=1;
    for(let i=-R;i<=R;i++){g.beginPath();g.moveTo(px(i),0);g.lineTo(px(i),W);g.moveTo(0,py(i));g.lineTo(W,py(i));g.stroke();}
    g.strokeStyle=css.getPropertyValue('--ink');g.lineWidth=2;g.beginPath();g.moveTo(px(0),0);g.lineTo(px(0),W);g.moveTo(0,py(0));g.lineTo(W,py(0));g.stroke();
    g.strokeStyle=css.getPropertyValue('--accent');g.lineWidth=3;g.beginPath();
    for(let i=0;i<=W;i+=2){const x=i/W*2*R-R,y=s.a*x*x+s.b*x+s.c;i?g.lineTo(i,py(y)):g.moveTo(i,py(y));}g.stroke();
    const r=analyse(s.a||1e-9,s.b,s.c);g.fillStyle=css.getPropertyValue('--accent2');
    for(const x of r.roots){g.beginPath();g.arc(px(x),py(0),7,0,7);g.fill();}
    g.beginPath();g.arc(px(r.vertex[0]),py(r.vertex[1]),7,0,7);g.strokeStyle=css.getPropertyValue('--accent2');g.stroke();
    root.querySelector('#res').innerHTML=`Δ = ${fmt(r.d)}<br>${t[r.opens]}<br>${t.vertex} (${fmt(r.vertex[0])} ; ${fmt(r.vertex[1])})<br>${r.roots.length?t.roots+' : '+r.roots.map(fmt).join(' ; '):t.none}`;
  }
  for(const k of ['a','b','c']){const i=root.querySelector('#s'+k),o=root.querySelector('#o'+k);
    const up=()=>{s[k]=+i.value;o.textContent=fmt(s[k]);draw();};i.addEventListener('input',up);up();}
}
