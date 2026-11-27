import test from 'node:test';
import assert from 'node:assert/strict';
import {connectionStyle,relations} from '../src/lib/relations.ts';
import {associatedJobIds,competencyAssociations} from '../src/lib/resume-model.ts';
test('new semantic types retain direction and use exactly three visual treatments',()=>{
 for(const type of ['continuity','association','influence']){assert.equal(connectionStyle(type),type);assert(relations[type].directed);}
 assert.equal(connectionStyle('part-of'),'association');assert.equal(connectionStyle('informed'),'influence');
});
test('Job to Project associations retain employment attribution in either semantic direction',()=>{
 const jobs=new Set(['job']);
 assert.deepEqual(associatedJobIds('project',[{source:'job',target:'project',type:'association'}],jobs),['job']);
 assert.deepEqual(associatedJobIds('project',[{source:'project',target:'job',type:'association'}],jobs),['job']);
 assert.deepEqual(associatedJobIds('project',[{source:'job',target:'project',type:'influence'}],jobs),[]);
});
test('continuity and idea associations never create inherited competencies',()=>{
 const nodes=[{id:'job',kind:'job',competencies:[]},{id:'project',kind:'project',competencies:['operations']},{id:'other',kind:'job',competencies:['communication']},{id:'idea',kind:'idea',competencies:['strategic-planning']}];
 const edges=[{source:'job',target:'project',type:'association'},{source:'other',target:'job',type:'continuity'},{source:'job',target:'idea',type:'association'}];
 assert.deepEqual(competencyAssociations(nodes,edges)[0].competencies,['operations']);
});
