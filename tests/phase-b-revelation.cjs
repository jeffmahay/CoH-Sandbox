// Run with node tests/phase-b-revelation.cjs
const assert=require('node:assert/strict');
const s=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const a=s.indexOf('function movementReveal('),z=s.indexOf('function* hiddenGroupSteps',a);
assert.ok(a>=0&&z>a);
const run=new Function('distance','terrain',`let b={side:'Germany'},calls=[],u={side:'Soviet Union',hidden:true},v={side:'Germany',hidden:false},map={units:[u,v],cells:[{}]},live=()=>true,dist=(a,b)=>a===v||b===v?distance:0,enemySight=()=>[v],concealedTerrain=()=>terrain,stats=()=>({vehicle:false}),log=()=>{},coord=()=> 'A01',resolveRevealFacing=()=>{calls.push('owner');u.needsRevealFacing=false},privateScreen=s=>calls.push(s);${s.slice(a,z)};movementReveal();return [u.hidden,calls.join(',')]`);
for(const [d,t,h,c] of [[1,false,false,'owner,Germany'],[3,false,true,''],[1,true,true,''],[0,true,false,'owner,Germany']])assert.deepEqual(run(d,t),[h,c]);
console.log('Four revelation cases passed (mocked battlefield and handover)');
