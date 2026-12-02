'use strict';
const $=(id)=>document.getElementById(id);
const stage=$('stage');
const nav = $('missions');
const missionPicker = $('mission-picker');
missionPicker.innerHTML = GAME.missions.map(([, title], index) =>
  '<option value="' + index + '">' + (index + 1) + '. ' + title + '</option>'
).join('');
missionPicker.addEventListener('change', () => go(Number(missionPicker.value)));
const state={mission:0,done:new Set(),answers:{before:[],after:[]},results:{},line:[],links:{},crop:false,seenFull:false,actions:[],action:null,report:null,transfer:{}};
const esc=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const pick=(list,id)=>list.find(item=>item[0]===id);
const btn=(label,cls='primary',data='')=>'<button type="button" class="'+cls+'" '+data+'>'+label+'</button>';
const panel=(s)=>'<div class="feedback" id="message" role="status" tabindex="-1">'+(s??'')+'</div>';
function say(message, moveFocus = true) {
  const node = $('message');
  node.textContent = message;
  if (moveFocus) node.focus();
}
function complete(index){state.done.add(index);board();}
function board(){
  $('count').textContent=state.done.size+' / '+GAME.missions.length;
  $('meter').value=state.done.size;
  missionPicker.value = state.mission;
  nav.innerHTML=GAME.missions.map(([icon,title,sub],i)=>'<button type="button" class="task'+(state.mission===i?' current':'')+'" data-go="'+i+'" '+(state.mission===i?'aria-current="step"':'')+'><span class="task-icon" aria-hidden="true">'+(state.done.has(i)?'✓':icon)+'</span><span><strong>'+title+'</strong><small>'+sub+'</small></span>'+(state.done.has(i)?'<span class="sr">Tamamlandı</span>':'')+'</button>').join('');
}
const titles = ['Önce bir düşün', 'En eski duyuru hangisi?', 'Mesaj nereden geldi?', 'Ne iptal oldu?', 'Paylaşırsan ne olur?', 'Robot atölyesi nerede?', 'Neler öğrendin?'];
const intros = [
  'Üç kısa soruyu cevapla. Yanıtlarını kontrol et ve açıklamaları oku.',
  'Dört karta eskiden yeniye doğru dokun. Önce yıla, sonra güne ve saate bak.',
  'Her kartın altından, bilgiyi aldığı yeri seç.',
  'Fotoğrafta afişin yalnız bir parçası var. Tam afişi aç ve neyin iptal olduğunu bul.',
  'En az iki seçeneği dene. Sonuçlarını oku ve kararını kaydet.',
  'Dört ipucunu aç. Haberi kontrol etmene yardım eden iki ayrı ipucu seç.',
  'Üç yeni örneği çöz. İstersen görev raporunu indir.'
];
const choices = ['Doğru', 'Yanlış', 'Henüz bilmiyorum'];
const solvedCards = new Set();
const cards = $('info-cards');
const cardPanels = $('card-panels');

cards.innerHTML = GAME.cards.map(({title, icon, summary}, index) => `
  <button type="button" id="card-button-${index}" class="info-card ${icon}"
    aria-expanded="false" aria-controls="card-panel-${index}">
    <span class="card-icon" aria-hidden="true"><i></i></span>
    <strong>${title}</strong>
    <span class="card-description">${summary}</span>
    <span class="card-check" aria-hidden="true">✓</span>
    <span class="sr card-completion" hidden>Tamamlandı</span>
  </button>
`).join('');

cardPanels.innerHTML = GAME.cards.map(({title, icon, example, question, options}, index) => `
  <section id="card-panel-${index}" class="card-content ${icon}" aria-labelledby="card-title-${index}" hidden>
    <div>
      <h3 id="card-title-${index}" tabindex="-1">${title}</h3>
      <p>${example}</p>
    </div>
    <form data-card="${index}">
      <fieldset><legend>${question}</legend>
        ${options.map((option, i) => `<label class="choice"><input type="radio" name="answer" value="${i}" required>${option}</label>`).join('')}
      </fieldset>
      <button class="primary">Yanıtı kontrol et</button>
      <p class="card-answer" role="status"></p>
    </form>
  </section>
`).join('');

cards.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;
  const open = selected.getAttribute('aria-expanded') === 'false';
  for (const button of cards.querySelectorAll('button')) {
    const expanded = open && button === selected;
    button.setAttribute('aria-expanded', String(expanded));
    const panel = $(button.getAttribute('aria-controls'));
    panel.hidden = !expanded;
    if (expanded) panel.querySelector('h3').focus();
  }
});

cardPanels.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  const index = Number(form.dataset.card);
  const card = GAME.cards[index];
  const answer = new FormData(form).get('answer');
  const feedback = form.querySelector('.card-answer');
  if (answer !== String(card.correct)) {
    feedback.textContent = 'Bir daha dene. Yukarıdaki örneği tekrar oku.';
    return;
  }
  solvedCards.add(index);
  const button = $('card-button-' + index);
  button.classList.add('solved');
  button.querySelector('.card-completion').hidden = false;
  feedback.textContent = 'Doğru! ' + card.feedback;
  $('card-count').textContent = solvedCards.size + ' / ' + GAME.cards.length + ' kart çözüldü';
  for (const input of form.querySelectorAll('input')) input.disabled = true;
  form.querySelector('button').disabled = true;
  feedback.tabIndex = -1;
  feedback.focus();
});

function render(focus=false){
  board();
  const i=state.mission;
  const views=[()=>quiz('before'),timeline,origins,crop,newsroom,transfer,()=>quiz('after')+report()];
  stage.innerHTML='<div class="stage-head"><p class="kicker">Görev '+(i+1)+' / '+GAME.missions.length+'</p><h2 tabindex="-1">'+titles[i]+'</h2><p>'+intros[i]+'</p></div>'+views[i]()+panel()+ '<div class="controls task-navigation">'+(i>0?btn('Önceki görev','secondary','data-go="'+(i-1)+'"'):'')+(i<6?btn('Sonraki görev','secondary next-task','data-go="'+(i+1)+'"'):'')+'</div>';
  if (focus) stage.querySelector('h2').focus({preventScroll: true});
}
function go(i){
  state.mission=i;render(true);
  const position = window.matchMedia('(max-width: 760px)').matches ? $('task-board') : stage;
  position.scrollIntoView({block: 'start'});
}
function quiz(key){
  const vals=state.answers[key], result=state.results[key];
  return '<form data-quiz="'+key+'">'+GAME[key].map(([q,opts,correct,why],i)=>'<fieldset><legend>'+q+'</legend>'+opts.map((opt,j)=>'<label class="choice"><input type="radio" name="q'+i+'" value="'+j+'" required '+(vals[i]===j?'checked ':'')+(result!==undefined?'disabled':'')+'>'+opt+'</label>').join('')+(result!==undefined?'<p class="explain"><strong>'+(vals[i]===correct?'Doğru. ':'Bir daha düşün. ')+'</strong>'+why+'</p>':'')+'</fieldset>').join('')+(result===undefined?'<button class="primary">Yanıtları kontrol et</button>':'<p class="score">Sonuç <strong>'+result+' / 3</strong></p>')+'</form>';
}
function timeline(){
  const cards=GAME.dates.map(([id,name,date,desc])=>'<button type="button" class="record" data-date="'+id+'" '+(state.line.includes(id)?'disabled':'')+'><small>'+date+'</small><strong>'+name+'</strong><span>'+desc+'</span></button>').join('');
  const slots=Array.from({length:4},(_,i)=>'<li>'+(state.line[i]?esc(pick(GAME.dates,state.line[i])[1]):'Henüz seçilmedi')+'</li>').join('');
  return '<div class="records">'+cards+'</div><ol class="timeline" aria-label="Seçtiğin sıralama">'+slots+'</ol><div class="controls">'+btn('Son seçimi geri al','secondary','data-undo '+(!state.line.length?'disabled':''))+btn('Sıralamayı kontrol et','primary','data-line '+(state.line.length<4?'disabled':''))+'</div>';
}
function origins(){
  return '<form id="links">'+GAME.roots.map(([id,name,desc])=>'<div class="source-row"><div><strong>'+name+'</strong><p>'+desc+'</p></div><label>Bilgiyi nereden aldı?<select name="'+id+'" required><option value="">Kaynak seç</option>'+GAME.origins.map(([value,label])=>'<option value="'+value+'" '+(state.links[id]===value?'selected':'')+'>'+label+'</option>').join('')+'</select></label></div>').join('')+'<button class="primary">Bağlantıları kontrol et</button></form>';
}
function crop(){
  return '<div class="controls segmented" aria-label="Afiş görünümü">'+btn('Afişin bir parçası','secondary','data-crop="0" aria-pressed="'+!state.crop+'"')+btn('Afişin tamamı','secondary','data-crop="1" aria-pressed="'+state.crop+'"')+'</div><div class="poster"><span>'+ (state.crop?'OKUL DUYURUSU · 18 MAYIS 2027':'SINIF GRUBUNDAKİ FOTOĞRAF')+'</span><strong>'+(state.crop?'Uçan robot gösterisi iptal.':'İPTAL')+'</strong><p>'+(state.crop?'Okul şenliği devam ediyor. Robot atölyesi ve sergi okul salonunda.':'Görselin üst ve alt kısmı paylaşımda görünmüyor.')+'</p></div><form id="crop-form"><fieldset><legend>Duyurunun tamamında ne iptal edilmiş?</legend>'+['Bütün şenlik','Yalnız uçan robot gösterisi','Robot atölyesi'].map((label,i)=>'<label class="choice"><input type="radio" name="read" value="'+i+'" required '+(state.cropAnswer===i?'checked':'')+'>'+label+'</label>').join('')+'</fieldset><button class="primary" '+(!state.seenFull?'disabled':'')+'>Kararımı kontrol et</button>'+(!state.seenFull?'<p class="quiet">Karar vermeden önce tam duyuruyu aç.</p>':'')+'</form>';
}
function newsroom(){
  const selected=pick(GAME.actions,state.action);
  return '<div class="records branches">'+GAME.actions.map(([id,label,desc])=>'<button type="button" class="record" data-action="'+id+'" aria-pressed="'+(state.action===id)+'"><small>'+(state.actions.includes(id)?'Denenmiş karar':'Karar seçeneği')+'</small><strong>'+label+'</strong><span>'+desc+'</span></button>').join('')+'</div>'+(selected?'<div class="outcome"><span>DENEDİĞİN KARARIN SONUCU</span><h3>'+selected[1]+'</h3><p>'+selected[3]+'</p></div>':'<p class="quiet">Bir seçeneğe dokun ve ne olduğunu gör.</p>')+'<p class="quiet">İncelenen sonuç: '+state.actions.length+' / '+GAME.actions.length+'</p>'+btn('Bu kararı dosyaya kaydet','primary','data-confirm '+(state.actions.length<2?'disabled':''));
}
function transfer(){
  const t=state.transfer;
  return '<div class="claim">'+GAME.transfer.claim+'</div><div class="records">'+GAME.transfer.sources.map(([id,title,body])=>'<details class="record"><summary><strong>'+id+' · '+title+'</strong></summary><p>'+body+'</p></details>').join('')+'</div><form id="transfer"><fieldset><legend>Hangi iki kişi bilgiyi kendi duyurusundan ya da kendi gördüğünden aktarıyor?</legend>'+GAME.transfer.sources.map(([id,title])=>'<label class="choice"><input type="checkbox" name="evidence" value="'+id+'" '+(t.evidence?.includes(id)?'checked':'')+'>'+id+' · '+title+'</label>').join('')+'</fieldset><label class="field">Kararın<select name="verdict" required><option value="">Karar seç</option>'+choices.map((v,i)=>'<option value="'+i+'" '+(t.verdict===String(i)?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label class="field">Arkadaşına doğru saati ve yeri yaz.<textarea name="records" maxlength="180" rows="2" required placeholder="Robot atölyesi saat …, …">'+esc(t.records)+'</textarea></label><label class="field">Neden bu iki ipucunu seçtin?<textarea name="reason" maxlength="250" rows="3" required placeholder="Birinci ipucu … İkinci ipucu …">'+esc(t.reason)+'</textarea></label><p class="quiet">İpuçlarının ne kadar yeni olduğunu ve birbirinin kopyası olup olmadığını düşün.</p><button class="primary">Kararımı kontrol et</button></form>';
}
function report(){
  return '<div class="report"><h3>Dedektif raporum</h3><p>Isınma: '+(state.results.before??'—')+' / 3 · Son üç soru: '+(state.results.after??'—')+' / 3</p><p>'+state.done.size+' / 7 görev tamamlandı.</p>'+btn('Raporu indir (.txt)','secondary','data-download '+(!state.done.size?'disabled':''))+'</div>';
}
function download(){
  const b=state.report;
  const body=['DİJİTAL DEDEKTİF RAPORU','Tamamlanan görevler: '+state.done.size+' / 7','Isınma: '+(state.results.before??'tamamlanmadı'),'Son üç soru: '+(state.results.after??'tamamlanmadı'),'Paylaşım kararın: '+(pick(GAME.actions,state.editorial)?.[1]??'kaydedilmedi'),...(b?['','Robot atölyesi',GAME.transfer.claim,'Kaynaklar: '+b.evidence.join(', '),'Karar: '+choices[Number(b.verdict)],b.records,b.reason]:[]),'','Yazılı gerekçeyi öğretmen değerlendirir.'].join('\n');
  const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='dedektif-raporum.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button');if(!el)return;
  const d=el.dataset;
  if(d.go!==undefined)go(Number(d.go));
  if (d.date) {
    state.line.push(d.date);
    render();
    const next = stage.querySelector('[data-date]:not(:disabled), [data-line]:not(:disabled)');
    next?.focus({preventScroll: true});
    say('Eklendi: ' + pick(GAME.dates, d.date)[1] + '. ' + state.line.length + ' / 4 kayıt.', false);
  }
  if ('undo' in d) {
    const removed = state.line.pop();
    render();
    stage.querySelector('[data-date="' + removed + '"]').focus({preventScroll: true});
    say('Son seçim kaldırıldı.', false);
  }
  if('line' in d){const ok=same(state.line,GAME.order);if(ok)complete(1);say(ok?'Doğru sıra. 2026 belgesi yalnızca geçen yılı anlatıyor. Bu yıl için son güncellemeyi kullan.':'Henüz doğru sıra değil. Önce yıla, sonra gün ve saate bak. Son seçimi geri alarak yeniden dene.');}
  if('crop' in d){state.crop=d.crop==='1';state.seenFull ||= state.crop;render();stage.querySelector('[data-crop="'+d.crop+'"]').focus();}
  if(d.action){state.action=d.action;if(!state.actions.includes(d.action))state.actions.push(d.action);render();stage.querySelector('[data-action="'+d.action+'"]').focus();say('Bu kararı denedin: '+pick(GAME.actions,d.action)[3]);}
  if('confirm' in d){if(state.action==='share'){say('Bu kararı yeniden düşün: Okulun son duyurusuna bir kez daha bak. Şenliğin hangi bölümü iptal?');return;}state.editorial=state.action;complete(4);say('Paylaşım kararın kaydedildi: '+pick(GAME.actions,state.action)[1]+'.');}
  if('download' in d)download();
});
document.addEventListener('change',e=>{
  const key = e.target.form?.dataset.quiz;
  if (key) state.answers[key][Number(e.target.name.slice(1))] = Number(e.target.value);
  if(e.target.form?.id==='crop-form')state.cropAnswer=Number(e.target.value);
  if(e.target.form?.id==='links')state.links[e.target.name]=e.target.value;
});
document.addEventListener('input',e=>{
  if(e.target.form?.id!=='transfer')return;
  const data=new FormData(e.target.form);state.transfer={...Object.fromEntries(data),evidence:data.getAll('evidence')};
});
stage.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;const d=new FormData(f);
  if(f.dataset.quiz){const key=f.dataset.quiz;const answers=GAME[key].map((_,i)=>Number(d.get('q'+i)));state.answers[key]=answers;state.results[key]=answers.filter((v,i)=>GAME[key][i][2]===v).length;complete(key==='before'?0:6);render();say('Sonuç: '+state.results[key]+' / 3. Açıklamalar yanıtların altında.');}
  if(f.id==='links'){state.links=Object.fromEntries(d);const misses=GAME.roots.filter(([id,,,root])=>state.links[id]!==root);if(misses.length){say('Tekrar bak: '+misses.map(s=>s[1]).join(', ')+'. Kartların içinde, herkesin bilgiyi nereden aldığı yazıyor.');}else{complete(2);say('Doğru! Deniz sınıf mesajını okudu. Ece, Okul Radar’ı paylaştı. Görevli ise kendi yaptığı hazırlığı yazdı.');}}
  if(f.id==='crop-form'){if(d.get('read')==='1'&&state.seenFull){complete(3);say('Doğru. “İptal” sözü tek başına şenliğin tamamının iptal edildiğini göstermiyor.');}else say('Afişin tamamını aç ve başlıkla altındaki cümleleri birlikte oku.');}
  if(f.id==='transfer'){state.transfer={...Object.fromEntries(d),evidence:d.getAll('evidence')};if(!['records','reason'].every(key=>state.transfer[key].trim())){say('İki kutuya da kısa bir yanıt yaz.');return;}if(!same([...state.transfer.evidence].sort(),GAME.transfer.pairs)||state.transfer.verdict!=='1'){say('İpucu: Dünkü programı ve kopyalanan mesajı bir kenara koy. Yeni saati birbirinden ayrı anlatan iki kartı ara.');return;}state.report={...state.transfer};complete(5);say('Doğru! Öğretmenin duyurusunda ve görevlinin kendi notunda saat 13.30 ve okul salonu yazıyor. Yazdığın yanıtlar rapora eklendi.');}
});
$('start').addEventListener('click',e=>{e.preventDefault();go(state.mission);});
render();
