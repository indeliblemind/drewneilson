export type ContentSet = 'examples' | 'portfolio';

// Local development keeps the design fixtures; normal builds publish real records only.
export function resolveContentSet(value:string|undefined,development=false):ContentSet{
 const selected=value ?? (development?'examples':'portfolio');
 if(selected!=='examples'&&selected!=='portfolio')throw new Error('CONTENT_SET must be "examples" or "portfolio".');
 return selected;
}
export function selectContentSet<T extends {id:string;data:{sample?:boolean;draft?:boolean}},E extends {source:string;target:string}>(records:T[],edges:E[],set:ContentSet){
 const pieces=records.filter(record=>!record.data.draft&&Boolean(record.data.sample)===(set==='examples'));
 const visible=new Set(pieces.map(piece=>piece.id));
 return {pieces,edges:edges.filter(edge=>visible.has(edge.source)&&visible.has(edge.target))};
}
