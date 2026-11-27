export interface LayoutNode {id:string;kind:string;left:number;right:number;top:number;bottom:number}
export interface LayoutEdge {source:string;target:string;type:string}
export interface Position {id:string;x:number;y:number}
type Placed=LayoutNode&Position;
const style=(type:string)=>type==='continuity'||type==='led-to'?'continuity':type==='influence'||type==='informed'?'influence':'association';
const priority=(type:string)=>style(type)==='continuity'?4:style(type)==='association'?2:.45;
const ideal=(type:string)=>style(type)==='continuity'?145:style(type)==='association'?110:220;
const clamp=(n:Placed)=>{n.x=Math.max(14-n.left,Math.min(806-n.right,n.x));n.y=Math.max(12-n.top,Math.min(478-n.bottom,n.y));};
const cross=(a:Position,b:Position,c:Position)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
function crossing(a:Position,b:Position,c:Position,d:Position){return cross(a,b,c)*cross(a,b,d)<-1e-6&&cross(c,d,a)*cross(c,d,b)<-1e-6;}
function obstructs(a:Position,b:Position,n:Placed){
 let low=0,high=1;
 for(const [p,delta,min,max] of [[a.x,b.x-a.x,n.x+n.left,n.x+n.right],[a.y,b.y-a.y,n.y+n.top,n.y+n.bottom]]){
  if(Math.abs(delta)<1e-8){if(p<=min||p>=max)return false;continue;}
  const x=(min-p)/delta,y=(max-p)/delta;low=Math.max(low,Math.min(x,y));high=Math.min(high,Math.max(x,y));if(high<=low)return false;
 }
 return high>0&&low<1;
}
function evaluate(nodes:Placed[],edges:LayoutEdge[],clearancePenalty=18000){
 const byId=new Map(nodes.map(n=>[n.id,n]));
 const ties=edges.filter(e=>byId.has(e.source)&&byId.has(e.target)).map(e=>({...e,a:byId.get(e.source)!,b:byId.get(e.target)!}));
 let score=0,crossings=0,obstructions=0,overlaps=0,continuityLength=0,continuityCount=0;
 for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
  const a=nodes[i],b=nodes[j],x=Math.min(a.x+a.right,b.x+b.right)-Math.max(a.x+a.left,b.x+b.left),y=Math.min(a.y+a.bottom,b.y+b.bottom)-Math.max(a.y+a.top,b.y+b.top);
  if(x>0&&y>0){overlaps++;score+=100000+x*y*120;}
 }
 for(let i=0;i<ties.length;i++){
  const e=ties[i],length=Math.hypot(e.a.x-e.b.x,e.a.y-e.b.y);score+=priority(e.type)*Math.pow(length-ideal(e.type),2)*.02;
  if(style(e.type)==='association'&&(e.a.kind==='job')!==(e.b.kind==='job')){
   const job=e.a.kind==='job'?e.a:e.b,work=e.a.kind==='job'?e.b:e.a,dx=job.x-410,dy=job.y-240,d=Math.hypot(dx,dy)||1;
   const outward=((work.x-job.x)*dx+(work.y-job.y)*dy)/d;
   score+=Math.pow(Math.max(0,45-outward),2)*.2;
  }
  if(style(e.type)==='continuity'){continuityLength+=length;continuityCount++;}
  for(const n of nodes)if(n.id!==e.source&&n.id!==e.target&&obstructs(e.a,e.b,n)){obstructions++;score+=clearancePenalty*Math.sqrt(priority(e.type));}
  for(let j=i+1;j<ties.length;j++){
   const f=ties[j];if(e.source===f.source||e.source===f.target||e.target===f.source||e.target===f.target)continue;
   if(crossing(e.a,e.b,f.a,f.b)){crossings++;score+=700*Math.sqrt(priority(e.type)*priority(f.type));}
  }
 }
 return {score,crossings,obstructions,overlaps,meanContinuityLength:continuityLength/Math.max(1,continuityCount)};
}
export function layoutMetrics(nodes:LayoutNode[],edges:LayoutEdge[],positions:Position[]){
 const points=new Map(positions.map(p=>[p.id,p]));return evaluate(nodes.map(n=>({...n,...points.get(n.id)!})),edges);
}
function hash(text:string){let n=2166136261;for(const c of text)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0;}
// Deterministic weighted placement. No dates, competencies, hardcoded per-record
// positions, runtime randomness, or inferred edges. Labels are measured by the caller.
export function overviewLayout(input:LayoutNode[],inputEdges:LayoutEdge[]):Position[]{
 const ordered=[...input].sort((a,b)=>a.id.localeCompare(b.id));
 if(!ordered.length)return [];
 const ids=new Set(ordered.map(n=>n.id));
 const edges=inputEdges.filter(e=>ids.has(e.source)&&ids.has(e.target)).sort((a,b)=>`${a.source}:${a.target}:${a.type}`.localeCompare(`${b.source}:${b.target}:${b.type}`));
 const candidates:Placed[][]=[];
 for(let seed=0;seed<5;seed++){
  const order=[...ordered].sort((a,b)=>hash(`${seed}:${a.id}`)-hash(`${seed}:${b.id}`));
  const nodes=order.map((n,i)=>{const angle=i*2.399963+seed*.7,r=65+Math.sqrt((i+.5)/order.length)*230;return {...n,x:410+Math.cos(angle)*r,y:235+Math.sin(angle)*r*.7};});
  const byId=new Map(nodes.map(n=>[n.id,n]));
  const ties=edges.map(e=>({...e,a:byId.get(e.source)!,b:byId.get(e.target)!}));
  const associated=(n:Placed)=>ties.filter(e=>style(e.type)==='association'&&(e.a===n||e.b===n)).map(e=>e.a===n?e.b:e.a).filter(n=>n.kind==='job');
  for(let step=0;step<650;step++){
   const force=new Map(nodes.map(n=>[n.id,{x:(410-n.x)*.002,y:(240-n.y)*.002}]));
   for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
    const a=nodes[i],b=nodes[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=Math.min(6,2200/(d*d));
    const af=force.get(a.id)!,bf=force.get(b.id)!;af.x-=dx/d*f;af.y-=dy/d*f;bf.x+=dx/d*f;bf.y+=dy/d*f;
    const ox=Math.min(a.x+a.right,b.x+b.right)-Math.max(a.x+a.left,b.x+b.left),oy=Math.min(a.y+a.bottom,b.y+b.bottom)-Math.max(a.y+a.top,b.y+b.top);
    if(ox>0&&oy>0){if(ox<oy*1.3){const push=(ox+2)*.22*(dx>=0?1:-1);af.x-=push;bf.x+=push;}else{const push=(oy+2)*.22*(dy>=0?1:-1);af.y-=push;bf.y+=push;}}
   }
   for(const e of ties){const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,d=Math.hypot(dx,dy)||1,f=(d-ideal(e.type))*priority(e.type)*.008;const a=force.get(e.a.id)!,b=force.get(e.b.id)!;a.x+=dx/d*f;a.y+=dy/d*f;b.x-=dx/d*f;b.y-=dy/d*f;}
   // Associated work is encouraged outward from its Job, preserving a clear Job backbone.
   for(const n of nodes.filter(n=>n.kind!=='job')){
    const jobs=associated(n);if(!jobs.length)continue;
    const x=jobs.reduce((s,n)=>s+n.x,0)/jobs.length,y=jobs.reduce((s,n)=>s+n.y,0)/jobs.length,dx=x-410,dy=y-240,d=Math.hypot(dx,dy)||1,f=force.get(n.id)!;
    f.x+=(x+dx/d*115-n.x)*.012;f.y+=(y+dy/d*105-n.y)*.012;
   }
   // Repel unrelated subjects from straight connection corridors; never bend lines.
   if(step>100)for(const e of ties)for(const n of nodes){
    if(n===e.a||n===e.b||!obstructs(e.a,e.b,n))continue;
    const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,cx=n.x+(n.left+n.right)/2,cy=n.y+(n.top+n.bottom)/2,dist=(cx-e.a.x)*nx+(cy-e.a.y)*ny,clearance=Math.abs(nx)*(n.right-n.left)/2+Math.abs(ny)*(n.bottom-n.top)/2+7,sign=dist>=0?1:-1,f=force.get(n.id)!;
    f.x+=nx*sign*Math.max(0,clearance-Math.abs(dist))*.13;f.y+=ny*sign*Math.max(0,clearance-Math.abs(dist))*.13;
   }
   const cooling=step<450?.8:.35;
   for(const n of nodes){const f=force.get(n.id)!;n.x+=Math.max(-8,Math.min(8,f.x))*cooling;n.y+=Math.max(-8,Math.min(8,f.y))*cooling;clamp(n);}
  }
  candidates.push(nodes.sort((a,b)=>a.id.localeCompare(b.id)));
 }
 candidates.sort((a,b)=>evaluate(a,edges).score-evaluate(b,edges).score);
 // Discrete refinement explicitly trades off crossings, label clearance, and
 // weighted edge length. Multiple deterministic starts avoid a single poor minimum.
 for(const nodes of candidates.slice(0,2)){
  let best=evaluate(nodes,edges).score;
  for(const step of [30,16,8,4])for(let round=0;round<3;round++){
   let improved=false;
   for(const n of nodes){const original={x:n.x,y:n.y};let chosen={...original};
    for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]]){
     n.x=original.x+dx*step;n.y=original.y+dy*step;clamp(n);const score=evaluate(nodes,edges).score;
     if(score<best){best=score;chosen={x:n.x,y:n.y};improved=true;}
    }
    n.x=chosen.x;n.y=chosen.y;
   }
   if(!improved)break;
  }
 }
 // Fixed-sequence annealing can move past local crossing/clearance minima while
 // remaining identical across visits and input ordering.
 for(const [index,candidate] of candidates.slice(0,2).entries()){
  const nodes=candidate.map(n=>({...n}));let score=evaluate(nodes,edges).score,best=score,bestNodes=nodes.map(n=>({...n})),state=7919+index;
  const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
  for(let iteration=0;iteration<12000;iteration++){
   const progress=iteration/12000,temperature=18000*Math.pow(1-progress,3)+50;
   const a=nodes[Math.floor(random()*nodes.length)],oldA={x:a.x,y:a.y};let b:Placed|undefined,oldB:{x:number;y:number}|undefined;
   if(random()<.12){b=nodes[Math.floor(random()*nodes.length)];oldB={x:b.x,y:b.y};a.x=b.x;a.y=b.y;b.x=oldA.x;b.y=oldA.y;clamp(b);}
   else{const distance=(1-progress)*85+8,angle=random()*Math.PI*2;a.x+=Math.cos(angle)*distance*random();a.y+=Math.sin(angle)*distance*random();}
   clamp(a);const next=evaluate(nodes,edges).score;
   if(next<score||random()<Math.exp((score-next)/temperature)){
    score=next;if(score<best){best=score;bestNodes=nodes.map(n=>({...n}));}
   }else{a.x=oldA.x;a.y=oldA.y;if(b&&oldB){b.x=oldB.x;b.y=oldB.y;}}
  }
  candidates.push(bestNodes);
 }
 candidates.sort((a,b)=>evaluate(a,edges).score-evaluate(b,edges).score);
 const polished=candidates[0].map(n=>({...n}));let best=evaluate(polished,edges,100000).score;
 for(const step of [64,32,16,8,4,2])for(let round=0;round<3;round++){
  let improved=false;
  for(const n of polished){const origin={x:n.x,y:n.y};let chosen={...origin};
   for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]]){
    n.x=origin.x+dx*step;n.y=origin.y+dy*step;clamp(n);const score=evaluate(polished,edges,100000).score;
    if(score<best){best=score;chosen={x:n.x,y:n.y};improved=true;}
   }
   n.x=chosen.x;n.y=chosen.y;
  }
  if(!improved)break;
 }
 let clearBest=polished.map(n=>({...n})),current=best,state=104729;
 const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 for(let i=0;i<30000;i++){
  const n=polished[Math.floor(random()*polished.length)],old={x:n.x,y:n.y},angle=random()*Math.PI*2,step=5+random()*55;
  n.x+=Math.cos(angle)*step;n.y+=Math.sin(angle)*step;clamp(n);
  const next=evaluate(polished,edges,100000).score,temperature=12000*Math.pow(1-i/30000,2)+50;
  if(next<current||random()<Math.exp((current-next)/temperature)){current=next;if(next<best){best=next;clearBest=polished.map(n=>({...n}));}}
  else{n.x=old.x;n.y=old.y;}
 }
 return clearBest.map(({id,x,y})=>({id,x,y}));
}
