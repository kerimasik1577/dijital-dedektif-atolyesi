const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {steps,times,pre,post,sorts,practice,transfer}=require('../dist/content.js');
test('eight steps, two 40-minute sessions',()=>{
 assert.equal(steps.length,8); assert.equal(times.length,8);
 assert.equal(times.slice(0,4).reduce((a,b)=>a+b,0),40);
 assert.equal(times.slice(4).reduce((a,b)=>a+b,0),40);
});
test('all quiz questions have a valid answer and helpful rationale',()=>{
 for(const [q,options,key,feedback] of [...pre,...post,...sorts]){
  assert.ok(q.length>10&&feedback.length>10);assert.ok(options[key]);assert.equal(options.length,new Set(options).size);
 }
});
test('three evidence cases cover supported, refuted and uncertain',()=>{
 assert.deepEqual(practice.map(x=>x.right).sort(),[0,1,2]);
 for(const c of practice){
  const IDs=c.sources.map(row=>row[0]);
  assert.equal(c.required.length,2);assert.ok(c.required.every(x=>IDs.includes(x)));assert.ok(c.extra.every(x=>IDs.includes(x)&&!c.required.includes(x)));
 }
 assert.equal(transfer.sources.length,4);
});
test('student and teacher pages have local references',()=>{
 for(const file of ['index.html','ogretmen.html','foy.html']){
  const src=fs.readFileSync('dist/'+file,'utf8');assert.match(src,/<html lang="tr">/);
  for(const match of src.matchAll(/(?:href|src)="\.\/([^"#]+)"/g)) assert.ok(fs.existsSync('dist/'+match[1]),match[1]);
 }
});
