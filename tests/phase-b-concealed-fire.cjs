const assert=require('node:assert/strict');
const s=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const a=s.indexOf('function concealedFire('),z=s.indexOf('function* actSteps',a);
assert.ok(a>=0&&z>a);
const f=new Function('u','dice',`let stats=u=>u;${s.slice(a,z)};return concealedFire(u)&&!concealedFireReveals(dice)`);
for(const sniper of [true,false])for(const hidden of [true,false])for(let x=1;x<=6;x++)for(let y=1;y<=6;y++)assert.equal(f({sniper,hidden},[x,y]),sniper&&hidden&&x!==1&&y!==1);
console.log('144 isolated Concealed Fire cases passed');
