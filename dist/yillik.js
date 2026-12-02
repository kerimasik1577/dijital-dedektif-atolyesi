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
const workshops = [...workA, ...workB, ...workC];
const schedule = [
  ['İlk tahmin', 5], ['Örneği birlikte çöz', 12], ['Kanıt masası', 13], ['Kararını sına', 10],
  ['Ürününü oluştur', 18], ['Yeni durumda dene', 10], ['Akran testi ve düzeltme', 7], ['Çıkış bileti', 5]
];
function writingBox(name, label) {
  return `<label for="${name}"><strong>${label}</strong></label><textarea id="${name}" name="${name}" rows="3"></textarea><p class="print-note" data-print="${name}"></p>`;
}
function workshopView(lesson, item, number) {
  const sortTask = item.sort.map(([prompt], i) => `<fieldset data-item="${i}"><legend>${escapeHtml(prompt)}</legend>
    <select required name="sort${i}" aria-label="${escapeHtml(prompt)}"><option value="">Bir kategori seç</option>
    ${item.labels.map((label,j)=>`<option value="${j}">${escapeHtml(label)}</option>`).join('')}</select>
    <p class="print-note">Kategoriler: ${item.labels.map(escapeHtml).join(' / ')}</p>
    <p class="week-status" role="status"></p></fieldset>`).join('');
  const phases = [
    `<p class="case-text">${escapeHtml(item.hook)}</p><p>${escapeHtml(item.predict)}</p>
    <button type="button" class="secondary no-print" data-step="3">Haftanın oyununa git</button>
    ${writingBox('prediction','İlk tahminim ve nedenim')}<p class="quiet">Önce tek başına düşün. Sonra eşinin hangi ayrıntıyı fark ettiğini dinle. Tek başına çalışıyorsan tahminine karşı bir ihtimal yaz.</p>`,
    `<div class="week-cards">${lesson.cards.map(([title,body])=>`<details><summary>${escapeHtml(title)}</summary><p>${escapeHtml(body)}</p></details>`).join('')}</div>
    <h3>Çözümlü örnek</h3><p>${escapeHtml(item.model)}</p>${writingBox('modelnote','Örnekteki hangi adımı başka birine nasıl anlatırsın?')}`,
    `<p>Üç kaydı incele. İlk tahminini destekleyen ya da değiştirmeni sağlayan iki ayrıntıyı seç.</p><div class="evidence-grid">
    ${item.evidence.map(([name,body],j)=>`<article><h3>${escapeHtml(name)}</h3><p>${escapeHtml(body)}</p><label><input type="checkbox" name="e${j}"> Kararımda bu kaydı kullanacağım</label></article>`).join('')}</div>
    ${writingBox('evidence','Kaydın adı, bulduğum ayrıntı ve çıkardığım sonuç')}`,
    `<details class="sample"><summary>Tahminimi ve seçtiğim kayıtları gör</summary><p data-recall></p></details><div class="game-board" data-game></div><details><summary>Ek alıştırma · Üç kararı sınıflandır</summary><form data-sort><p>Her durum için uygun kategoriyi seç. Kararını kontrol ettikten sonra gerekirse seçimini değiştir.</p>${sortTask}<button class="primary">Kararlarımı kontrol et</button></form></details>
    ${writingBox('decision','İlk tahminime şimdi ne eklerim?')}`,
    `<ol>${lesson.task.map(s=>'<li>'+escapeHtml(s)+'</li>').join('')}</ol>
    ${number===16?'<a class="secondary" href="./senlik.html" target="_blank" rel="noopener">Şenlik dosyasını yeni sekmede incele</a>':''}
    ${number>=23&&number<=34?'<details><summary>Blok deneme alanını aç</summary><div id="blocks"></div></details>':''}
    ${writingBox('notes','Çalışma defterim · Ürünüm veya çözüm adımlarım')}`,
    `<p class="case-text">${escapeHtml(item.challenge)}</p>${writingBox('transfer','Yeni durum için çözümüm')}
    <details class="sample"><summary>Çözümümü bir örnekle karşılaştır</summary><p>${escapeHtml(item.exemplar)}</p></details>`,
    `<p>${escapeHtml(item.peer)}</p><details class="sample"><summary>Önceki adımlarda yazdığım çözümleri aç</summary><p data-products></p></details><p class="quiet">Tek başına çalışıyorsan test eden kişinin rolünü üstlen. Ölçütlerden birini seçip kendi ürününde kanıtını göster.</p>${lesson.criteria.map((criterion,i)=>`<label><input type="checkbox" name="c${i}"> ${escapeHtml(criterion)}</label>`).join('')}
    ${writingBox('revision','Aldığım geri bildirim ve ürünümde yaptığım düzeltme')}`,
    `<form>${questions(lesson,number)}<button class="primary">Yanıtlarımı kontrol et</button></form></details>
    ${number>1?'<details class="sample"><summary>Ek tekrar · Önceki haftayı hatırla</summary><form>'+questions(lessons[number-2],number-1,true)+'<button class="secondary">Tekrarı kontrol et</button></form></details></details>':''}`
  ];
  const nav = schedule.map(([name, minutes],i)=>`<button type="button" data-step="${i}">${name}<small>${minutes} dk</small></button>`);
  return `<details class="week-block"><summary>Bu haftanın öğretmen notları</summary><p>${escapeHtml(item.teacher)}</p><p>Kanıt masasındaki kayıtları paylaştırın. İlk ders sonunda karar gerekçelerini, ikinci ders sonunda ilk ürün ile düzeltilmiş ürünü karşılaştırın.</p></details>
  <div class="work-layout"><aside class="work-nav"><label class="phase-picker">Ders adımı<select id="phase-picker">${schedule.map(([name,minutes],i)=>`<option value="${i}">${i<4?'1.':'2.'} ders · ${name} (${minutes} dk)</option>`).join('')}</select></label>
  <nav aria-label="Ders akışı"><strong>Birinci ders · 40 dk</strong>${nav.slice(0,4).join('')}<strong>İkinci ders · 40 dk</strong>${nav.slice(4).join('')}</nav></aside>
  <div class="phase-deck">${phases.map((body,i)=>`<section class="week-block phase" data-phase="${i}" hidden><p class="kicker">${i<4?'Birinci':'İkinci'} ders · ${schedule[i][1]} dakika</p><h2 tabindex="-1">${schedule[i][0]}</h2>${body}<div class="controls no-print">
  ${i?'<button class="secondary" data-step="'+(i-1)+'">Önceki adım</button>':''}
  ${i<7?'<button class="secondary" data-step="'+(i+1)+'">'+(i===3?'İkinci derse geç':'Sonraki adım')+'</button>':''}</div></section>`).join('')}</div></div>`;
}
function showPhase(index, focus=false) {
  const section=week.querySelector('[data-phase="'+index+'"]');
  if(!section) return;
  week.querySelectorAll('[data-phase]').forEach(el=>el.hidden=el!==section);
  week.querySelectorAll('.work-nav button').forEach(button=>{
    if(Number(button.dataset.step)===index) button.setAttribute('aria-current','step');
    else button.removeAttribute('aria-current');
  });
  byId('phase-picker').value=index;
  const draft=drafts.get(active)||{};
  const evidence=workshops[active-1].evidence.filter((_,i)=>draft['e'+i]).map(([name])=>name);
  week.querySelector('[data-recall]').textContent='İlk tahminim: '+(draft.prediction||'Henüz yazılmadı.')+' · Seçtiğim kayıtlar: '+(evidence.join(', ')||'Henüz seçilmedi.');
  week.querySelector('[data-products]').textContent='İlk ürün: '+(draft.notes||'Henüz yazılmadı.')+' · Yeni durumdaki çözümüm: '+(draft.transfer||'Henüz yazılmadı.');
  if(focus) {
    draft.phase=index;
    drafts.set(active,draft);
    saveDrafts();
  }
  if(focus) section.querySelector('h2').focus();
}
week.addEventListener('click', event=>{
  const button=event.target.closest('[data-step]');
  if(button) showPhase(Number(button.dataset.step),true);
});
week.addEventListener('change',event=>{
  if(event.target.id==='phase-picker') showPhase(Number(event.target.value),true);
  if(event.target.closest('[data-sort]')) event.target.closest('fieldset').querySelector('.week-status').textContent='';
});

function openWeek(number) {
  const lesson = lessons[number-1];
  active = number;
  byId('home').hidden = true;
  byId('rehber').hidden = true;
  week.hidden = false;
  const theme = themes.find((item,i) => themes.slice(0,i+1).reduce((sum,t)=>sum+t[1],0)>=number)[0];
  const codes = lesson.codes.join(' · ') || 'Okul temelli çalışma';
  week.innerHTML = '<a href="#dersler">Hafta seçimine dön</a><p class="kicker">'+number+'. hafta · '+theme+'</p><h1 tabindex="-1">'+escapeHtml(lesson.title)+'</h1><p>'+escapeHtml(lesson.goal)+'</p><p class="quiet">'+codes+' · 2 × 40 dakika</p>'+
    workshopView(lesson,workshops[number-1],number)+
    '<p class="quiet save-info">'+(remember.checked?'Notların ve seçimlerin bu tarayıcıya kaydedilir.':'Notlarını saklamak için haftayı yazdırabilir veya yıllık planda cihazda saklama seçeneğini açabilirsin.')+'</p>'+
    '<nav class="controls" aria-label="Haftalar">'+(number>1?'<a class="secondary" href="#hafta-'+(number-1)+'">Önceki hafta</a>':'')+(number<36?'<a class="primary" href="#hafta-'+(number+1)+'">Sonraki hafta</a>':'<a class="primary" href="#dersler">Yıllık plana dön</a>')+'<button class="secondary" type="button" id="download-week">Ders dosyamı indir</button><button class="secondary" type="button" id="print-week">Haftayı yazdır</button></nav>';
  if (byId('blocks')) blockStudio(byId('blocks'));
  const saved = drafts.get(number) || {};
  mountWeeklyGame(week.querySelector('[data-game]'), weeklyGames[number-1], saved.game, state=>{
    const draft=drafts.get(number)||{};
    draft.game=state;
    drafts.set(number,draft);
    saveDrafts();
  });
  showPhase(Number.isInteger(saved.phase) && saved.phase>=0 && saved.phase<8 ? saved.phase : 0);
  week.querySelectorAll('textarea[name], select[name]').forEach(field=>{
    if (saved[field.name] !== undefined) field.value=saved[field.name];
    const print=week.querySelector('[data-print="'+field.name+'"]');
    if(print) print.textContent=field.value;
  });
  week.querySelectorAll('input').forEach(input => {
    input.checked = input.type==='checkbox' ? Boolean(saved[input.name]) : saved[input.name]===input.value;
  });
  byId('download-week').onclick=()=>downloadWork(number);
  byId('print-week').onclick = () => window.print();
  document.title = lesson.title + ' | Dijital Dedektif';
  week.querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function downloadWork(number) {
  const lesson=lessons[number-1], item=workshops[number-1], draft=drafts.get(number)||{};
  const lines=[number+'. hafta · '+lesson.title, lesson.goal];
  for(const [key,title] of [['prediction','İlk tahmin'],['modelnote','Örnekten öğrendiğim'],['evidence','Kanıtlarım'],['decision','Son kararım'],['notes','Ürünüm'],['transfer','Yeni duruma çözümüm'],['revision','Düzeltmem']]) {
    lines.push('',title,draft[key]||'Henüz yazılmadı.');
  }
  const game=weeklyGames[number-1];
  lines.push('','Haftanın oyunu · '+game.title);
  if(game.type==='spot') lines.push(game.items[draft.game?.choice]||'Henüz bir kart seçilmedi.');
  else game.items.forEach((card,i)=>{
    const target=draft.game?.positions?.[i];
    const label=game.type==='order' && target>=0 ? (target+1)+'. adım' : game.targets[target];
    lines.push(card+' — '+(label||'Henüz yerleştirilmedi.'));
  });
  lines.push('','Seçtiğim kanıtlar',...item.evidence.filter((_,i)=>draft['e'+i]).map(([name])=>name),'','Sınıflandırmalarım');
  item.sort.forEach(([prompt],i)=>lines.push(prompt+' — '+(item.labels[draft['sort'+i]]||'Henüz seçilmedi.')));
  lines.push('','Ürün ölçütleri',...lesson.criteria.map((text,i)=>(draft['c'+i]?'✓ ':'□ ')+text),'','Çıkış biletim');
  lesson.quiz.forEach(([prompt,options],i)=>lines.push(prompt+' — '+(options[draft['q'+i]]||'Henüz seçilmedi.')));
  const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='dedektif-hafta-'+number+'.txt';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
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
  if(input.matches('textarea[name]')) {
    saved[input.name]=input.value;
    week.querySelector('[data-print="'+input.name+'"]').textContent=input.value;
  } else if(input.name) saved[input.name]=input.type==='checkbox'?input.checked:input.value;
  drafts.set(active,saved);
  saveDrafts();
  if(input.type==='radio') input.closest('fieldset').querySelector('.week-status').textContent='';
});
week.addEventListener('submit',event=>{
  event.preventDefault();
  if(event.target.hasAttribute('data-sort')) {
    const item=workshops[active-1];
    for(const group of event.target.querySelectorAll('fieldset')) {
      const [,answer,reason]=item.sort[Number(group.dataset.item)];
      const selected=group.querySelector('select');
      group.querySelector('.week-status').textContent=(Number(selected.value)===answer?'Doğru. ':'Yeniden incele. ')+reason;
    }
    return;
  }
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
  const target = active===24 ? [2,1] : [3,3];
  const targetText='('+(target[0]+1)+', '+(target[1]+1)+')';
  const existing=drafts.get(active)?.program;
  const program=Array.isArray(existing)?existing.filter(block=>Array.isArray(block)&&[0,1,2].includes(block[0])&&[1,2,3,4].includes(block[1])):[];
  function storeProgram(){
    const saved=drafts.get(active)||{};
    saved.program=program;
    drafts.set(active,saved);
    saveDrafts();
  }
  container.innerHTML='<p>Robot sol üst köşeden başlar. Hedef (sütun, satır): '+targetText+'.</p><label>Başlangıç yönü<select name="heading"><option value="0">Sağa</option><option value="1">Aşağı</option></select></label><div class="robot-grid" aria-hidden="true"></div><label>Komut<select id="command">'+names.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select></label><label>Tekrar sayısı<select id="repeat">'+[1,2,3,4].map(n=>'<option>'+n+'</option>').join('')+'</select></label><div class="controls"><button type="button" class="secondary" data-add>Blok ekle</button><button type="button" class="secondary" data-undo>Son bloğu sil</button><button type="button" class="primary" data-run>Çalıştır</button></div><ol class="program"></ol><p role="status" class="result"></p>';
  const list=container.querySelector('.program'), result=container.querySelector('.result');
  function draw(x,y,visited) {
    const cells=[];
    for(let row=0;row<4;row++) for(let col=0;col<4;col++) {
      const marker=x===col&&y===row?'●':col===target[0]&&row===target[1]?'◎':visited.includes(row*4+col)?'·':'';
      cells.push('<span>'+marker+'</span>');
    }
    container.querySelector('.robot-grid').innerHTML=cells.join('');
  }
  function refresh() {
    draw(0,0,[]);
    list.innerHTML=program.map(([cmd,count])=>'<li>'+count+' kez · '+names[cmd]+'</li>').join('');
    result.textContent='';
    container.querySelector('[data-undo]').disabled=!program.length;
    container.querySelector('[data-run]').disabled=!program.length;
  }
  container.querySelector('[data-add]').onclick=()=>{
    program.push([Number(byId('command').value),Number(byId('repeat').value)]);storeProgram();refresh();
  };
  container.querySelector('[data-undo]').onclick=()=>{program.pop();storeProgram();refresh();};
  container.querySelector('[data-run]').onclick=()=>{
    const directions=[[1,0],[0,1],[-1,0],[0,-1]];
    let x=0,y=0,d=Number(container.querySelector('[name="heading"]').value);
    const visited=[0];
    const path=['(1, 1)'];
    for(const [i,[cmd,count]] of program.entries()) {
      for(let k=0;k<count;k++) {
        if(cmd===0) {
          const nx=x+directions[d][0],ny=y+directions[d][1];
          if(nx<0||ny<0||nx>3||ny>3) {draw(x,y,visited);result.textContent=(i+1)+'. blokta sınır aşıldı. İz (sütun, satır): '+path.join(' → ');return;}
          x=nx;y=ny;visited.push(y*4+x);path.push('('+(x+1)+', '+(y+1)+')');
        } else d=(d+(cmd===1?1:3))%4;
      }
    }
    draw(x,y,visited);
    result.textContent=(x===target[0]&&y===target[1]?'Hedefe ulaştın. ':'Program bitti. Hedef '+targetText+'. ')+'İz (sütun, satır): '+path.join(' → ');
  };
  refresh();
}
route();
