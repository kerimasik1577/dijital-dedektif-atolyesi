'use strict';
const lessons = [...dersA, ...dersB, ...dersC];
const themes = [
  ['Bilişim Teknolojilerinin Hayatımızdaki Yeri',7],
  ['Dijital Ürün Tasarım ve Geliştirme',6],
  ['Bilgisayar Ağları ve İletişim',3],
  ['Bilişim Etiği ve Siber Güvenlik',2],
  ['Yapay Zekâ',4],
  ['Yazılım Tasarımı ve Programlama',12],
  ['Okul Temelli Planlama',2]
];
const byId = id => document.getElementById(id);
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const week = byId('week');
const drafts = new Map();
const storageKey = 'dijital-dedektif-yillik-v1';
const remember = byId('remember');
try {
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    for (const [n, draft] of JSON.parse(stored)) {
      if (Number.isInteger(n) && n>=1 && n<=lessons.length && draft && typeof draft==='object') drafts.set(n,draft);
    }
    remember.checked=true;
  }
} catch { byId('memory-status').textContent='Önceki kayıt okunamadı.'; }
function saveDrafts() {
  if (!remember.checked) return;
  try { localStorage.setItem(storageKey, JSON.stringify([...drafts])); }
  catch {
    remember.checked=false;
    byId('memory-status').textContent='Tarayıcı kayıt yapamadı. Çalışmanı yazdırarak saklayabilirsin.';
    if (active) week.querySelector('.save-info').textContent=byId('memory-status').textContent;
  }
}
remember.addEventListener('change',()=>{
  if (remember.checked) {
    byId('memory-status').textContent='Kayıt açık.';
    saveDrafts();
  } else {
    try { localStorage.removeItem(storageKey); byId('memory-status').textContent='Bu tarayıcıdaki yıllık ders kaydı silindi.'; }
    catch { byId('memory-status').textContent='Tarayıcı kaydına erişilemedi.'; }
  }
});
let active = 0;
let cursor = 0;
byId('themes').innerHTML = themes.map(([name, count], i) => {
  const start = cursor;
  cursor += count;
  const links = lessons.slice(start, cursor).map((lesson, j) => {
    const number = start + j + 1;
    return '<li><a href="#hafta-'+number+'"><small>'+number+'. hafta</small>'+escapeHtml(lesson.title)+'</a></li>';
  });
  return '<details '+(i===0?'open':'')+'><summary>'+name+' · '+(start+1)+'–'+cursor+'. haftalar</summary><ul class="week-links">'+links.join('')+'</ul></details>';
}).join('');

function questions(lesson, number, review = false) {
  return lesson.quiz.map(([prompt,options], i) => {
    const key = (review?'r':'q') + i;
    return '<fieldset data-source="'+number+'" data-question="'+i+'"><legend>'+escapeHtml(prompt)+'</legend>'+options.map((option,j)=>'<label class="choice"><input required type="radio" name="'+key+'" value="'+j+'">'+escapeHtml(option)+'</label>').join('')+'<p class="week-status" role="status"></p></fieldset>';
  }).join('');
}
function openWeek(number) {
  const lesson = lessons[number-1];
  active = number;
  byId('home').hidden = true;
  byId('rehber').hidden = true;
  week.hidden = false;
  const theme = themes.find((item,i) => themes.slice(0,i+1).reduce((sum,t)=>sum+t[1],0)>=number)[0];
  const codes = lesson.codes.join(' · ') || 'Okul temelli çalışma';
  week.innerHTML = '<a href="#dersler">Hafta seçimine dön</a><p class="kicker">'+number+'. hafta · '+theme+'</p><h1 tabindex="-1">'+escapeHtml(lesson.title)+'</h1><p>'+escapeHtml(lesson.goal)+'</p><p class="quiet">'+codes+' · 2 ders saati</p>'+
    '<section class="week-block"><h2>Bilgi kartları</h2><div class="week-cards">'+lesson.cards.map(([term,body])=>'<details><summary>'+escapeHtml(term)+'</summary><p>'+escapeHtml(body)+'</p></details>').join('')+'</div></section>'+
    '<section class="week-block"><h2>Atölye görevin</h2><ol>'+lesson.task.map(step=>'<li>'+escapeHtml(step)+'</li>').join('')+'</ol>'+
    (number===16?'<a class="secondary" href="./senlik.html">Şenlik dosyasını incele</a>':'')+
    (number>=23&&number<=34?'<details><summary>Blok deneme alanını aç</summary><div id="blocks"></div></details>':'')+
    '<label for="notes"><strong>Çalışma defterim</strong></label><textarea id="notes" placeholder="Taslağını, gözlemini veya çözüm adımlarını yaz."></textarea><p class="print-note" id="print-note"></p><p class="quiet save-info">'+(remember.checked?'Notların ve seçimlerin bu tarayıcıya kaydedilir.':'Defter bu sayfa açıkken tutulur. Kalıcı kayıt için yıllık plandaki cihazda saklama seçeneğini açabilir veya haftayı yazdırabilirsin.')+'</p></section>'+
    '<section class="week-block"><h2>Ürünümü kontrol ediyorum</h2>'+lesson.criteria.map((criterion,i)=>'<label><input type="checkbox" name="c'+i+'"> '+escapeHtml(criterion)+'</label>').join('')+'</section>'+
    '<section class="week-block"><h2>Çıkış bileti</h2><form>'+questions(lesson,number)+'<button class="primary">Yanıtlarımı kontrol et</button></form></section>'+
    (number>1?'<details class="week-block"><summary>Önceki haftayı hatırla</summary><form>'+questions(lessons[number-2],number-1,true)+'<button class="secondary">Tekrarı kontrol et</button></form></details>':'')+
    '<nav class="controls" aria-label="Haftalar">'+(number>1?'<a class="secondary" href="#hafta-'+(number-1)+'">Önceki hafta</a>':'')+(number<36?'<a class="primary" href="#hafta-'+(number+1)+'">Sonraki hafta</a>':'<a class="primary" href="#dersler">Yıllık plana dön</a>')+'<button class="secondary" type="button" id="print-week">Haftayı yazdır</button></nav>';
  if (byId('blocks')) blockStudio(byId('blocks'));
  const saved = drafts.get(number) || {};
  byId('notes').value = saved.notes || '';
  byId('print-note').textContent = byId('notes').value;
  week.querySelectorAll('input').forEach(input => {
    input.checked = input.type==='checkbox' ? Boolean(saved[input.name]) : saved[input.name]===input.value;
  });
  byId('print-week').onclick = () => window.print();
  document.title = lesson.title + ' | Dijital Dedektif';
  week.querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function route() {
  const hash = location.hash.slice(1);
  if (['kartlar','atolye'].includes(hash)) {
    location.replace('./senlik.html#'+hash);
    return;
  }
  const match = /^hafta-(\d+)$/.exec(hash);
  if (match && Number(match[1])>=1 && Number(match[1])<=lessons.length) {
    openWeek(Number(match[1]));
    return;
  }
  active = 0;
  week.hidden = true;
  byId('home').hidden = false;
  byId('rehber').hidden = false;
  document.title = '5. Sınıf Bilişim Atölyesi | Dijital Dedektif';
  if (hash==='dersler' || hash==='rehber') byId(hash).scrollIntoView();
}
week.addEventListener('input',event=>{
  const input=event.target;
  const saved=drafts.get(active)||{};
  if(input.id==='notes') {
    saved.notes=input.value;
    byId('print-note').textContent=input.value;
  } else if(input.name) saved[input.name]=input.type==='checkbox'?input.checked:input.value;
  drafts.set(active,saved);
  saveDrafts();
  if(input.type==='radio') input.closest('fieldset').querySelector('.week-status').textContent='';
});
week.addEventListener('submit',event=>{
  event.preventDefault();
  for(const group of event.target.querySelectorAll('fieldset')) {
    const question=lessons[Number(group.dataset.source)-1].quiz[Number(group.dataset.question)];
    const selected=group.querySelector('input:checked');
    const ok=selected && Number(selected.value)===question[2];
    group.querySelector('.week-status').textContent=(ok?'Doğru. ':'Tekrar düşün. ')+question[3];
  }
});
let printOpened=[];
window.addEventListener('beforeprint',()=>{
  if(!active) return;
  printOpened=[...week.querySelectorAll('.week-cards details:not([open])')];
  printOpened.forEach(el=>el.open=true);
});
window.addEventListener('afterprint',()=>printOpened.forEach(el=>el.open=false));
window.addEventListener('hashchange',route);

function blockStudio(container) {
  const names=['Bir kare ilerle','Sağa dön','Sola dön'];
  const program=[];
  container.innerHTML='<p>Robot sol üst köşede sağa bakıyor. Dört satır ve dört sütunlu alanda sağ alt köşeye ulaşacak bir program oluştur.</p><label>Komut<select id="command">'+names.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select></label><label>Tekrar sayısı<select id="repeat">'+[1,2,3,4].map(n=>'<option>'+n+'</option>').join('')+'</select></label><div class="controls"><button type="button" class="secondary" data-add>Blok ekle</button><button type="button" class="secondary" data-undo>Son bloğu sil</button><button type="button" class="primary" data-run>Çalıştır</button></div><ol class="program"></ol><p role="status" class="result"></p>';
  const list=container.querySelector('.program'), result=container.querySelector('.result');
  function refresh() {
    list.innerHTML=program.map(([cmd,count])=>'<li>'+count+' kez · '+names[cmd]+'</li>').join('');
    result.textContent='';
    container.querySelector('[data-undo]').disabled=!program.length;
    container.querySelector('[data-run]').disabled=!program.length;
  }
  container.querySelector('[data-add]').onclick=()=>{
    program.push([Number(byId('command').value),Number(byId('repeat').value)]);refresh();
  };
  container.querySelector('[data-undo]').onclick=()=>{program.pop();refresh();};
  container.querySelector('[data-run]').onclick=()=>{
    const directions=[[1,0],[0,1],[-1,0],[0,-1]];
    let x=0,y=0,d=0;
    const path=['(1, 1)'];
    for(const [i,[cmd,count]] of program.entries()) {
      for(let k=0;k<count;k++) {
        if(cmd===0) {
          const nx=x+directions[d][0],ny=y+directions[d][1];
          if(nx<0||ny<0||nx>3||ny>3) {result.textContent=(i+1)+'. blokta sınır aşıldı. İz (sütun, satır): '+path.join(' → ');return;}
          x=nx;y=ny;path.push('('+(x+1)+', '+(y+1)+')');
        } else d=(d+(cmd===1?1:3))%4;
      }
    }
    result.textContent=(x===3&&y===3?'Hedefe ulaştın. ':'Program bitti. Hedef (4, 4). ')+'İz (sütun, satır): '+path.join(' → ');
  };
  refresh();
}
route();
