import {test} from 'node:test';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
for(const [dir,tags] of [['orbit-index',['verdigris-index']],['specimen-label',['verdigris-label']],['provenance-tags',['verdigris-tags']],['.',['verdigris-index','verdigris-label','verdigris-tags']]]){
 test(dir+' installs offline and registers only its intended elements',()=>{
  const t=mkdtempSync(join(tmpdir(),'verdigris-consumer-'));
  try{
   const [archive]=JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--json','--pack-destination',t],{cwd:resolve(dir),encoding:'utf8'}));
   assert.ok(archive.files.some(f=>f.path==='LICENSE'));
   assert.ok(!archive.files.some(f=>f.path.startsWith('tests/')||f.path.endsWith('.html')));
   const consumer=join(t,'consumer');mkdirSync(consumer);
   const env={...process.env,PKG:archive.name};
   execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--no-save',join(t,archive.filename)],{cwd:consumer,env});
   const result=execFileSync(process.execPath,['--input-type=module','-e',`const tags=[];globalThis.HTMLElement=class{};globalThis.customElements={get:k=>tags.includes(k),define:k=>tags.push(k)};await import(process.env.PKG);console.log(JSON.stringify(tags))`],{cwd:consumer,env,encoding:'utf8'});
   assert.deepEqual(JSON.parse(result),tags);
  }finally{rmSync(t,{recursive:true,force:true})}
 })
}
test('gallery, demos and integration index have real source targets',()=>{
 for(const [path,value] of [['index.html','<verdigris-index>'],['orbit-index/index.html','./orbit-index.js'],['specimen-label/index.html','./specimen-label.js'],['provenance-tags/index.html','./provenance-tags.js'],['llms.txt','docs/API.md']])assert.ok(readFileSync(path,'utf8').includes(value));
});
