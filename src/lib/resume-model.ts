export interface Accomplishment {id:string;text:string;competencies:string[];default:boolean;priority:number;supporting?:string}
export interface EvidenceContext {id:string;employer:string;role:string;period:string;url:string}
export interface Evidence {id:string;parentId:string;parentTitle:string;parentKind:string;text:string;competencies:string[];default:boolean;priority:number;supportingUrl:string;contexts:EvidenceContext[];groupId:string;groupRank:number}
export type ResumeMode='chronological'|'relevance';
export const relevanceScore=(competencies:readonly string[],selected:readonly string[])=>new Set(selected.filter(id=>competencies.includes(id))).size;
export function presentEvidence(evidence:Evidence[],selected:string[],mode:ResumeMode){
 const active=selected.length>0;
 return evidence.map(item=>({...item,score:relevanceScore(item.competencies,selected)}))
  .filter(item=>item.default||(active&&item.score>0))
  .map(item=>({...item,dim:active&&item.score===0,additional:!item.default}))
  .sort((a,b)=>{
   if(mode==='chronological'&&a.groupRank!==b.groupRank)return a.groupRank-b.groupRank;
   return b.score-a.score||b.priority-a.priority||a.groupRank-b.groupRank||a.id.localeCompare(b.id);
  });
}
// Node matching uses its own tags plus the tags of accomplishments attached to it.
// It does not traverse graph relationships or change timeline selection.
export function matchingNodeIds(nodes:{id:string;competencies:string[];accomplishments?:{competencies:string[]}[]}[],selected:string[]){
 return new Set(nodes.filter(node=>!selected.length||relevanceScore([...node.competencies,...(node.accomplishments??[]).flatMap(a=>a.competencies)],selected)>0).map(n=>n.id));
}

// Factual employment context only; other relationships never imply résumé ownership.
export function associatedJobIds(projectId:string,edges:{source:string;target:string;type:string}[],jobs:ReadonlySet<string>){
 return [...new Set(edges.flatMap(edge=>{
  if(edge.type==='part-of'&&edge.source===projectId&&jobs.has(edge.target))return [edge.target];
  if(edge.type==='association'){
   if(edge.source===projectId&&jobs.has(edge.target))return [edge.target];
   if(edge.target===projectId&&jobs.has(edge.source))return [edge.source];
  }
  return [];
 }))];
}
export function competencyAssociations<T extends {id:string;kind:string;competencies:string[];accomplishments?:{competencies:string[]}[]}>(nodes:T[],edges:{source:string;target:string;type:string}[]){
 const jobs=new Set(nodes.filter(node=>node.kind==='job').map(node=>node.id));
 return nodes.map(node=>({...node,competencies:[...new Set([
  ...node.competencies,
  ...nodes.filter(child=>node.kind==='job'&&child.kind==='project'&&associatedJobIds(child.id,edges,jobs).includes(node.id))
   .flatMap(child=>[...child.competencies,...(child.accomplishments??[]).flatMap(item=>item.competencies)]),
 ])]}));
}
