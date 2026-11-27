import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {overviewLayout,layoutMetrics} from '../src/lib/network-layout.ts';
// Anonymous geometry fixture of a dense graph; no production content lives here.
const fixture=JSON.parse(fs.readFileSync(new URL('./fixtures/network-layout.json',import.meta.url)));
let result;
test('weighted overview reduces crossings and continuity distances without label collisions',()=>{
 const before=layoutMetrics(fixture.nodes,fixture.edges,fixture.nodes);
 result=overviewLayout(fixture.nodes,fixture.edges);
 const after=layoutMetrics(fixture.nodes,fixture.edges,result);
 assert.equal(after.overlaps,0);
 assert(after.crossings<before.crossings/2,JSON.stringify({before,after}));
 assert(after.meanContinuityLength<before.meanContinuityLength);
 assert(after.obstructions<before.obstructions);
 for(const p of result){const n=fixture.nodes.find(n=>n.id===p.id);assert(p.x+n.left>=13.9&&p.x+n.right<=806.1);assert(p.y+n.top>=11.9&&p.y+n.bottom<=478.1);}
});
test('overview is repeatable independent of node and connection ordering',()=>{
 const again=overviewLayout([...fixture.nodes].reverse(),[...fixture.edges].reverse());
 assert.deepEqual(again,result);
});
test('isolated nodes stay independent and the solver does not mutate content',()=>{
 const nodes=[{id:'a',kind:'job',left:-45,right:45,top:-35,bottom:46},{id:'b',kind:'idea',left:-55,right:55,top:-24,bottom:40}],edges=[];
 const original=JSON.stringify({nodes,edges});const positions=overviewLayout(nodes,edges);
 assert.equal(positions.length,2);assert.equal(JSON.stringify({nodes,edges}),original);
 assert.equal(layoutMetrics(nodes,edges,positions).overlaps,0);
 assert.deepEqual(overviewLayout([],[]),[]);
});
test('additional isolated records remain legible without adding relationships',()=>{
 const extra=Array.from({length:6},(_,i)=>({id:`additional-${i}`,kind:i%2?'idea':'job',left:-44,right:44,top:-35,bottom:46}));
 const nodes=[...fixture.nodes,...extra],positions=overviewLayout(nodes,fixture.edges);
 assert.equal(positions.length,nodes.length);
 assert.equal(layoutMetrics(nodes,fixture.edges,positions).overlaps,0);
 assert.equal(fixture.edges.length,34);
});
