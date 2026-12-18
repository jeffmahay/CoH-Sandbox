const assert=require('node:assert/strict');
const s=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const a=s.indexOf('function drawSmoke('),z=s.indexOf('function draw(){',a);
assert.ok(a>=0&&z>a);
const run=new Function('cameraRotation',`let nodes=[],g={append:n=>nodes.push(n)},el=(tag,attrs,text)=>({tag,attrs,text});${s.slice(a,z)};let cells=[{smoke:2},{smoke:1},{}];drawSmoke(g,cells[0],'points',10,20);drawSmoke(g,cells[1],'points',10,20);drawSmoke(g,cells[2],'points',10,20);dissipateSmoke(cells);return {nodes,cells}`);
for(const angle of [0,90,180,270]){const v=run(angle);assert.equal(v.nodes.length,6);assert.equal(v.nodes[2].attrs.transform,`rotate(${-angle} 10 20)`);assert.equal(v.cells[0].smoke,1);assert.equal(v.cells[1].smoke,0);assert.ok(v.nodes.every(n=>n.attrs['pointer-events']==='none'));}
console.log('20 isolated smoke assertions passed');
