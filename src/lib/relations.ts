export const relations = {
 continuity: {forward:'Continuity', reverse:'Continuity', directed:true},
 association: {forward:'Association', reverse:'Association', directed:true},
 influence: {forward:'Influenced', reverse:'Influenced by', directed:true},
 // Retained for existing examples and editorial connections awaiting review.
 'part-of': {forward:'Part of', reverse:'Includes', directed:true},
 'led-to': {forward:'Led to', reverse:'Emerged from', directed:true},
 'informed': {forward:'Informed', reverse:'Informed by', directed:true},
 'related': {forward:'Related to', reverse:'Related to', directed:false},
} as const;
export type Edge = {source:string;target:string;type:keyof typeof relations;label:string;directed:boolean};

export type ConnectionStyle = 'continuity'|'association'|'influence';
export function connectionStyle(type:Edge['type']):ConnectionStyle{
 if(type==='continuity'||type==='led-to')return 'continuity';
 if(type==='influence'||type==='informed')return 'influence';
 return 'association';
}
