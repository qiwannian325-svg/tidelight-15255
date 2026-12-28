function puzzle(level){
 const map=maps[level],n=map.length,cell=[];
 map.forEach((row,y)=>[...row].forEach((t,x)=>{if(t!=='.')cell.push({x,y,t})}));
 const mask=(1<<cell.length)-1;
 const base=cell.map(a=>cell.reduce((v,b,j)=>{
  let x=Math.abs(a.x-b.x),y=Math.abs(a.y-b.y);
  return v|((x+y===0||(a.t==='x'?x*y===1:x+y===1))?1<<j:0)
 },0));
 const effect=cell.map((a,i)=>a.t==='p'?base[i]^base[cell.findIndex((b,j)=>b.t==='p'&&i!==j)]:base[i]);
 const piv=[],nulls=[];
 effect.forEach((e,i)=>{let x=1<<i;while(e){let k=31-Math.clz32(e);if(!piv[k]){piv[k]=[e,x];return}e^=piv[k][0];x^=piv[k][1]}nulls.push(x)});
 function solve(v){let x=0;while(v){let k=31-Math.clz32(v);if(!piv[k])throw Error('unreachable');v^=piv[k][0];x^=piv[k][1]}
 let best=x;for(let i=1;i<1<<nulls.length;i++){let t=x;nulls.forEach((m,j)=>{if(i>>j&1)t^=m});if(count(t)<count(best))best=t}return best}
 let seed=842+level,initial=0;
 for(let k=0;k<180;k++){let v=0;for(let e of effect){seed=seed*16807%2147483647;if(seed%2)v^=e}
 if(count(solve(v))>count(solve(initial)))initial=v;
 if(count(solve(initial))>=3+2*level)break}
 return {n,cell,mask,effect,solve,initial,par:count(solve(initial))}
}
function count(x){let n=0;while(x){x&=x-1;n++}return n}
