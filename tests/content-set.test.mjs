import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveContentSet,selectContentSet} from '../src/lib/content-set.ts';
const records=[
 {id:'real-job',data:{kind:'job',title:'Actual job',startDate:'2020',endDate:'2021',accomplishments:[{id:'evidence',text:'Approved evidence',default:true,supporting:'sample-job'}]}},
 {id:'real-project',data:{kind:'project',title:'Actual project'}},
 {id:'sample-job',data:{kind:'job',title:'Example job',sample:true}},
 {id:'sample-project',data:{kind:'project',title:'Example project',sample:true}},
 {id:'draft-real',data:{draft:true}},
 {id:'draft-sample',data:{sample:true,draft:true}},
];
const edges=[{source:'real-project',target:'real-job',type:'part-of'}, {source:'sample-project',target:'sample-job',type:'part-of'}, {source:'real-job',target:'sample-job',type:'related'}];
test('normal builds choose portfolio while local development keeps examples',()=>{
 assert.equal(resolveContentSet(undefined),'portfolio');assert.equal(resolveContentSet(undefined,true),'examples');
 assert.equal(resolveContentSet('portfolio',true),'portfolio');assert.equal(resolveContentSet('examples'),'examples');
 assert.throws(()=>resolveContentSet('portoflio'),/CONTENT_SET/);
});
test('portfolio excludes samples, drafts and cross-set connections',()=>{
 const selected=selectContentSet(records,edges,'portfolio');
 assert.deepEqual(selected.pieces.map(p=>p.id),['real-job','real-project']);
 assert.deepEqual(selected.edges,[edges[0]]);
});
test('examples excludes real records and drafts while keeping its own connections',()=>{
 const selected=selectContentSet(records,edges,'examples');
 assert.deepEqual(selected.pieces.map(p=>p.id),['sample-job','sample-project']);assert.deepEqual(selected.edges,[edges[1]]);
});
test('an empty portfolio never falls back to examples',()=>{
 assert.deepEqual(selectContentSet(records.filter(p=>p.data.sample),edges,'portfolio'),{pieces:[],edges:[]});
});
