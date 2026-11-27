import {overviewLayout,type LayoutNode,type LayoutEdge,type Position} from '../lib/network-layout';
const worker=self as unknown as {
 onmessage:((event:MessageEvent<{nodes:LayoutNode[];edges:LayoutEdge[]}>)=>void)|null;
 postMessage:(positions:Position[])=>void;
};
worker.onmessage=event=>worker.postMessage(overviewLayout(event.data.nodes,event.data.edges));
