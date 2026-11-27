import test from 'node:test';
import assert from 'node:assert/strict';
import {competencyAssociations,matchingNodeIds} from '../src/lib/resume-model.ts';
const nodes=[
 {id:'job',kind:'job',competencies:[]},
 {id:'project',kind:'project',competencies:['operations'],accomplishments:[{competencies:['communication']}]},
 {id:'other',kind:'job',competencies:[]},
 {id:'idea',kind:'idea',competencies:['strategic-planning']},
];
const edges=[{source:'project',target:'job',type:'part-of'},{source:'idea',target:'other',type:'related'}];
test('supporting project tags and evidence emphasize their parent job',()=>{
 const associated=competencyAssociations(nodes,edges);
 assert.deepEqual([...matchingNodeIds(associated,['operations'])],['job','project']);
 assert.deepEqual([...matchingNodeIds(associated,['communication'])],['job','project']);
 assert.deepEqual(nodes[0].competencies,[]);
});
test('related ideas never imply an employer competency',()=>{
 assert.deepEqual([...matchingNodeIds(competencyAssociations(nodes,edges),['strategic-planning'])],['idea']);
});
test('All Work restores even jobs with no competency metadata',()=>{
 assert.equal(matchingNodeIds(competencyAssociations(nodes,edges),[]).size,4);
});
