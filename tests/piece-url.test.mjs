import test from 'node:test';
import assert from 'node:assert/strict';
import {hasArticle,pieceUrl} from '../src/lib/piece-url.ts';
test('existing records retain their article routes',()=>{const piece={id:'banjo-job',data:{}};assert(hasArticle(piece));assert.equal(pieceUrl(piece),'/pieces/banjo-job/');});
test('unwritten jobs link to their map detail instead of empty article routes',()=>{const piece={id:'smashit',data:{article:false}};assert(!hasArticle(piece));assert.equal(pieceUrl(piece),'/?subject=smashit#connections');});
