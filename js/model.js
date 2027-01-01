// Pure maths for y = a x^2 + b x + c (no DOM, testable).
export function analyse(a,b,c){
  const d=b*b-4*a*c;
  const sx=-b/(2*a), sy=a*sx*sx+b*sx+c;
  const roots=d<0?[]:d===0?[sx]:[(-b-Math.sqrt(d))/(2*a),(-b+Math.sqrt(d))/(2*a)].sort((p,q)=>p-q);
  return {d,vertex:[sx,sy],roots,opens:a>0?'up':'down'};
}
export const fmt=(x)=>(Math.round(x*100)/100).toString().replace('.',',').replace('-','−');
