const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const server=http.createServer((req,res)=>{
  const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
  if(!['index.html','manifest.json','icon.svg','sw.js'].includes(name)){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',name.endsWith('.js')?'text/javascript':name.endsWith('.html')?'text/html':name.endsWith('.svg')?'image/svg+xml':'application/json');
  res.end(fs.readFileSync(path.join(process.cwd(),name)));
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
 browser=await chromium.launch();
 for(const viewport of [{width:390,height:844},{width:844,height:390}]){
 const page=await browser.newPage({viewport});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.getByRole('button',{name:'Start',exact:true}).click();
 await page.getByRole('button',{name:/Mission 1/}).click();
 await page.getByRole('button',{name:'Hot-seat',exact:true}).click();
 await page.locator('#fieldRound').waitFor({state:'visible'});
 assert.ok(await page.locator('#world polygon[data-q]').count()>0);
 for(const id of ['viewport','battle','fieldNav']){
 const box=await page.locator('#'+id).boundingBox();
 assert.ok(box&&box.width>0&&box.height>0,id+' visible');
 assert.ok(box.y>=-1&&box.y+box.height<=viewport.height+2,id+' within viewport');
 }
 const before=await page.locator('#world polygon[data-q]').first().getAttribute('points');
 await page.getByRole('button',{name:'Rotate battlefield'}).click();
 assert.notEqual(await page.locator('#world polygon[data-q]').first().getAttribute('points'),before);
 assert.deepEqual(errors,[]);
 await page.close();
 console.log('PASS',viewport);
 }
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
