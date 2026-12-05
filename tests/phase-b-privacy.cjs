// Run: node tests/phase-b-privacy.cjs
const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const start=source.indexOf('function privateScreen('), end=source.indexOf('function secretSetup(',start);
assert.ok(start>=0 && end>start);
const run = new Function('hasDialog', 'answers', `
let calls=[],w={hidden:false},p={hidden:false},d=hasDialog?{showModal(){}}:{};
let $=id=>id==='workspace'?w:id==='battle'?p:d;
let alert=x=>calls.push(x),sides=['Germany'],map={units:[{side:'Germany',name:'Rifle',needsRevealFacing:true,facing:0}]};
let live=()=>true,coord=()=> 'A01',integer=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
let prompt=()=>{if(!w.hidden||!p.hidden)throw Error('privacy');if(!answers.length)throw Error('unexpected prompt');return answers.shift()};
${source.slice(start,end)}
resolveRevealFacing();
return {unit:map.units[0],calls,restored:!w.hidden&&!p.hidden};
`);
for(const support of [true,false]){
 const r=run(support,[null,'','6','3']);
 assert.equal(r.unit.needsRevealFacing,false);
 assert.equal(r.unit.facing,3);
 assert.equal(r.calls.length,1);
 assert.equal(r.restored,true);
}
console.log('Phase B privacy: 8 assertions passed (live functions, mocked DOM/prompts)');
