import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {mkdir,readFile} from 'node:fs/promises';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('.');
const server=createServer(async(req,res)=>{
 try{
  const route=new URL(req.url,'http://127.0.0.1').pathname;
  const file=resolve(root,'.'+route+(route.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+sep))return res.writeHead(404).end();
  const ext=file.split('.').at(-1);
  res.setHeader('Content-Type',({html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml'})[ext]||'text/plain');
  res.end(await readFile(file));
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const proof=process.env.VERDIGRIS_EVIDENCE;
if(proof)await mkdir(proof,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_BIN,args:['--no-sandbox']});
const errors=[];
try{
 const p=await browser.newPage({viewport:{width:1240,height:960}});
 p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(base+'/');
 const orbit=p.locator('verdigris-index'),track=orbit.locator('.stage');
 await orbit.locator('input').first().waitFor();
 assert.equal(await orbit.evaluate(e=>e.value),'fern');
 await orbit.evaluate(e=>{window.changes=[];e.addEventListener('verdigris-change',v=>window.changes.push(v.detail.value))});
 await orbit.locator('input').first().focus();
 await p.keyboard.press('ArrowRight');
 assert.equal(await orbit.evaluate(e=>e.value),'ginkgo');
 assert.deepEqual(await p.evaluate(()=>window.changes),['ginkgo']);
 await p.waitForFunction(()=>document.querySelector('verdigris-index').shadowRoot.querySelector('.cards').lastElementChild.dataset.card==='1');
 const bounds=await track.boundingBox(),x=bounds.x+bounds.width*.61,y=bounds.y+bounds.height*.52;
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-90,y,{steps:8});
 assert.equal(await orbit.evaluate(e=>e.value),'ginkgo','preview alone must not commit');
 if(proof)await orbit.screenshot({path:join(proof,'orbit-desktop-drag.png'),animations:'disabled'});
 await p.keyboard.press('Escape');await p.mouse.up();
 assert.equal(await orbit.evaluate(e=>e.value),'ginkgo');
 assert.deepEqual(await p.evaluate(()=>window.changes),['ginkgo']);
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-105,y,{steps:9});await p.mouse.up();
 assert.equal(await orbit.evaluate(e=>e.value),'sprig');
 assert.deepEqual(await p.evaluate(()=>window.changes),['ginkgo','sprig']);
 await p.waitForFunction(()=>document.querySelector('verdigris-index').shadowRoot.querySelector('[data-card="2"]').getAttribute('transform').startsWith('translate(360 191)'));
 if(proof)await orbit.screenshot({path:join(proof,'orbit-desktop-settled.png'),animations:'disabled'});
 await p.goto(base+'/specimen-label/');
 const drawer=p.locator('verdigris-label');
 assert.equal(await p.evaluate(()=>!!customElements.get('verdigris-index')),false);
 await drawer.locator('summary').focus();await p.keyboard.press('Enter');
 assert.equal(await drawer.locator('details').evaluate(e=>e.open),true);
 if(proof)await drawer.screenshot({path:join(proof,'drawer-desktop.png')});

 await p.goto(base+'/provenance-tags/');
 const tags=p.locator('verdigris-tags'),entry=tags.getByRole('textbox',{name:'Provenance label'});
 assert.deepEqual(await p.evaluate(()=>['verdigris-index','verdigris-label','verdigris-tags'].filter(k=>customElements.get(k))),['verdigris-tags']);
 await tags.evaluate(e=>{window.changes=[];e.addEventListener('verdigris-tags-change',v=>window.changes.push(v.detail))});
 await entry.fill(' River survey ');await entry.press('Enter');
 assert.deepEqual(await tags.evaluate(e=>e.value),['Field notebook','Cabinet A','River survey']);
 assert.equal(await tags.locator('.engraved-label').textContent(),'River survey');
 assert.equal(await tags.locator('.stamp').evaluate(e=>getComputedStyle(e).animationName),'impress');
 if(proof)await tags.screenshot({path:join(proof,'provenance-desktop-press.png')});
 await entry.fill('RIVER SURVEY');await entry.press('Enter');
 assert.equal(await tags.getByRole('status').textContent(),'That label already exists.');
 await tags.getByRole('button',{name:'Edit River survey'}).click();
 await entry.fill('Unused draft');await entry.press('Escape');
 assert.equal(await tags.getByRole('button',{name:'Edit River survey'}).evaluate(e=>e.getRootNode().activeElement===e),true);
 assert.equal(await tags.getByRole('status').textContent(),'Edit cancelled.');
 await tags.getByRole('button',{name:'Edit River survey'}).click();
 await entry.fill('River register');await entry.press('Enter');
 assert.deepEqual(await tags.evaluate(e=>e.value),['Field notebook','Cabinet A','River register']);
 await tags.getByRole('button',{name:'Remove River register'}).click();
 assert.equal(await tags.getByRole('button',{name:'Remove Cabinet A'}).evaluate(e=>e.getRootNode().activeElement===e),true);
 assert.deepEqual(await p.evaluate(()=>window.changes),[
  {operation:'add',tags:['Field notebook','Cabinet A','River survey']},
  {operation:'edit',tags:['Field notebook','Cabinet A','River register']},
  {operation:'remove',tags:['Field notebook','Cabinet A']}
 ]);
 await tags.evaluate(e=>{e.value=[' <B> ', '<b>', 'Ž', ' Z '];e.value.push('external');});
 assert.deepEqual(await tags.evaluate(e=>e.value),['<B>','Ž','Z']);
 assert.equal(await tags.locator('li').first().locator('span').textContent(),'<B>');
 assert.equal(await p.evaluate(()=>window.changes.length),3);
 const m=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 m.on('pageerror',e=>errors.push(String(e)));
 await m.goto(base+'/orbit-index/');
 const reduced=m.locator('verdigris-index');await reduced.locator('input').first().waitFor();
 assert.equal(await m.evaluate(()=>window.innerWidth===390&&document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await m.evaluate(()=>!!customElements.get('verdigris-label')),false);
 const mb=await reduced.locator('.stage').boundingBox(),mx=mb.x+mb.width*.64,my=mb.y+mb.height*.48;
 const client=await m.context().newCDPSession(m);
 const touch=(type,x)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:x===undefined?[]:[{x,y:my}]});
 await touch('touchStart',mx);await touch('touchMove',mx-72);await touch('touchCancel');
 assert.equal(await reduced.evaluate(e=>e.value),'fern');
 await touch('touchStart',mx);await touch('touchMove',mx-82);await touch('touchEnd');
 assert.equal(await reduced.evaluate(e=>e.value),'ginkgo');
 assert.equal(await reduced.evaluate(e=>e.shadowRoot.querySelector('.cards').lastElementChild.dataset.card),'1');
 assert.equal(await reduced.locator('input').nth(1).isChecked(),true);
 if(proof)await reduced.screenshot({path:join(proof,'orbit-mobile-reduced.png')});

 await m.goto(base+'/provenance-tags/');
 const mobile=m.locator('verdigris-tags');
 await mobile.getByRole('textbox',{name:'Provenance label'}).fill('Snow ledger');
 await mobile.getByRole('button',{name:'Add label'}).tap();
 assert.equal(await mobile.evaluate(e=>e.value.at(-1)),'Snow ledger');
 assert.equal(await mobile.locator('.stamp').evaluate(e=>getComputedStyle(e).animationName),'none');
 assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 if(proof)await mobile.screenshot({path:join(proof,'provenance-mobile-reduced.png')});
 for(const path of ['/','/orbit-index/','/specimen-label/','/provenance-tags/'])assert.equal((await fetch(base+path)).status,200);
 assert.deepEqual(errors,[]);
 console.log('Chromium passed: four routes, drag preview/commit, Escape and touch cancellation, native radio keys/disclosure, tag add/edit/cancel/remove/dedupe and events, reduced mobile touch.');
}finally{await browser.close();server.close();}
