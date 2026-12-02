const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const game=require('../dist/missions.js');

test('7 distinct missions and two parallel three-item checks',()=>{
  assert.equal(new Set(game.missions.map(x=>x[1])).size,7);
  for(const quiz of [game.before,game.after]){
    assert.equal(quiz.length,3);
    for(const [,options,key,feedback] of quiz){
      assert.equal(new Set(options).size,3);
      assert.ok(options[key]&&feedback.length>12);
    }
  }
});
test('timeline preserves all dates and orders year/day/time',()=>{
  assert.deepEqual([...game.order].sort(),game.dates.map(x=>x[0]).sort());
  const numeric=s=>s.match(/\d+/g).map(Number);
  const sequence=[...game.dates].sort((a,b)=>{
    const x=numeric(a[2]),y=numeric(b[2]);return x.find((n,i)=>n!==y[i])-y[x.findIndex((n,i)=>n!==y[i])];
  }).map(x=>x[0]);
  assert.deepEqual(game.order,sequence);
});
test('provenance, distinct outcomes, and independent transfer pair',()=>{
  assert.deepEqual(game.roots.map(x=>x[3]),['radar','sohbet','gozlem']);
  assert.ok(game.roots.every(x=>game.origins.some(o=>o[0]===x[3])));
  assert.equal(new Set(game.actions.map(x=>x[3])).size,3);
  assert.deepEqual(game.transfer.pairs,['B','C']);
  assert.match(game.transfer.sources[3][2],/öğretmeninin duyurusunu olduğu gibi/);
});
test('all HTML assets resolve and scripts parse',()=>{
  const root=path.join(__dirname,'../dist');
  for(const name of fs.readdirSync(root)){
    if (!/\.(html|js)$/.test(name)) continue;
    const data=fs.readFileSync(path.join(root,name),'utf8');
    if(name.endsWith('.js'))assert.doesNotThrow(()=>new vm.Script(data));
    if(name.endsWith('.html'))for(const [,ref] of data.matchAll(/(?:src|href)="\.\/([^"]+)"/g))assert.ok(fs.existsSync(path.join(root,ref.split('#')[0])),ref);
  }
});
test('online, worksheet and rubric all require both tests of the sources',()=>{
  const root=path.join(__dirname,'../dist');
  for(const filename of ['app.js','foy.js'])assert.match(fs.readFileSync(path.join(root,filename),'utf8'),/ne kadar yeni olduğunu ve birbirinin kopyası olup olmadığını/);
  assert.match(fs.readFileSync(path.join(root,'ogretmen.html'),'utf8'),/neden güncel ve birbirinden bağımsız olduğunu açıklar/);
});

test('each information card has a retryable question and an explanation', () => {
  assert.deepEqual(game.cards.map(card => card.icon), ['calendar', 'source', 'frame']);
  for (const card of game.cards) {
    assert.equal(new Set(card.options).size, 2);
    assert.ok(card.options[card.correct] && card.example && card.feedback);
  }
});
