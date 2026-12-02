const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '../dist');
const source = ['a','b','c'].map(id=>fs.readFileSync(path.join(root,'dersler-'+id+'.js'),'utf8')).join('\n');
const lessons = vm.runInNewContext(source+'\n;[...dersA,...dersB,...dersC]');
test('annual sequence covers all 24 programme outcomes in the allocated theme hours',()=>{
  assert.equal(lessons.length,36);
  let start=0;
  [[7,6],[6,7],[3,3],[2,2],[4,2],[12,4]].forEach(([weeks,outcomes],i)=>{
    const codes=lessons.slice(start,start+weeks).flatMap(l=>l.codes);
    for(let n=1;n<=outcomes;n++) assert.ok(codes.includes('BTY.5.'+(i+1)+'.'+n));
    start+=weeks;
  });
});
test('each week contains distinct teaching cards, a project, criteria and scored practice',()=>{
  assert.equal(new Set(lessons.map(l=>l.title)).size,36);
  for(const lesson of lessons){
    assert.ok(lesson.goal);
    assert.equal(lesson.cards.length,3);
    assert.ok(lesson.cards.every(([term,body])=>term && body.length>35));
    assert.equal(lesson.task.length,3);
    assert.equal(lesson.criteria.length,2);
    assert.equal(lesson.quiz.length,2);
    for(const [question, options, answer, feedback] of lesson.quiz){
      assert.ok(question && feedback && Number.isInteger(answer) && options[answer]);
      assert.equal(new Set(options).size,3);
    }
  }
});

test('all 36 extended workshops have individual evidence, decision feedback and teaching notes',()=>{
  const src=['a','b','c'].map(id=>fs.readFileSync(path.join(root,'atolye-'+id+'.js'),'utf8')).join('\n');
  const workshops=vm.runInNewContext(src+'\n;[...workA,...workB,...workC]');
  assert.equal(workshops.length,lessons.length);
  for(const key of ['hook','predict','model','challenge','peer','exemplar','teacher']){
    assert.equal(new Set(workshops.map(w=>w[key])).size,36);
    assert.ok(workshops.every(w=>typeof w[key]==='string' && w[key].length>15));
  }
  for(const item of workshops){
    assert.equal(item.evidence.length,3);
    assert.equal(item.sort.length,3);
    assert.equal(new Set(item.labels).size,3);
    for(const [s,i,why] of item.sort) assert.ok(s && Number.isInteger(i) && item.labels[i] && why);
  }
});

test('each week has a playable activity with feedback for every card',()=>{
  const games=vm.runInNewContext(fs.readFileSync(path.join(root,'oyunlar.js'),'utf8')+'\nweeklyGames');
  assert.equal(games.length, lessons.length);
  assert.equal(new Set(games.map(g=>g.title)).size, lessons.length);
  assert.equal(new Set(games.map(g=>g.type)).size,4);
  for(const g of games){
    assert.ok(g.prompt && g.items.length>=3 && g.items.every(Boolean));
    assert.equal(g.items.length,g.why.length);
    assert.ok(g.why.every(Boolean));
    if(g.type==='spot'){
      assert.equal(g.keys.length,1);
      assert.ok(g.items[g.keys[0]]);
    } else {
      const slots=g.type==='order'?g.items:g.targets;
      assert.equal(g.keys.length,g.items.length);
      assert.ok(g.keys.every(i=>Number.isInteger(i) && slots[i]));
      assert.equal(new Set(g.keys).size,slots.length);
    }
  }
});
