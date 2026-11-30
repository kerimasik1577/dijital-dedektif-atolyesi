'use strict';
const moduleData=MODULE, finished=new Set(), scores={}, inputs={};
let current=0;
const stage=document.querySelector('#stage'), nav=document.querySelector('#steps'), progress=document.querySelector('#progress');
const button=(text,action,primary=false)=>{const el=document.createElement('button');el.type='button';el.textContent=text;if(primary)el.className='primary';el.addEventListener('click',action);return el;};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function sources(rows){return rows.map(([id,title,date,text])=>'<details><summary class="source">'+esc(id)+' · '+esc(title)+' <em>('+esc(date)+')</em></summary><p>'+esc(text)+'</p></details>').join('');}
function updateNav(){
  Array.from(nav.children).forEach((el,i)=>{if(i===current)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current'); el.setAttribute('aria-label',(i+1)+'. '+moduleData.steps[i]+(finished.has(i)?', tamamlandı':''));});
  progress.textContent=finished.size+' / 8 adım tamamlandı';
}
function setResult(html){const target=stage.querySelector('#result'); target.innerHTML=html; return target;}
function complete(){finished.add(current);updateNav();}
function questions(key,items){
  return '<form id="quiz">'+items.map(([q,opts],i)=>'<fieldset><legend>'+(i+1)+'. '+esc(q)+'</legend>'+opts.map((o,n)=>'<label class="option"><input type="radio" name="q'+i+'" value="'+n+'" required'+(inputs[key]?.[i]===n?' checked':'')+'> '+esc(o)+'</label>').join('')+'</fieldset>').join('')+'<button class="primary" type="submit">Yanıtları bitir</button></form>';
}
function attachQuiz(key,items){
  const form=stage.querySelector('#quiz');
  const show=()=>{
    if(!(key in scores))return;
    const selected=inputs[key];
    setResult('<p><strong>'+scores[key]+' / '+items.length+' doğru.</strong></p><ol>'+items.map((q,i)=>'<li>'+(selected[i]===q[2]?'Doğru. ':'Tekrar düşün. ')+esc(q[3])+'</li>').join('')+'</ol>');
    if(key!=='sorts')Array.from(form.elements).forEach(el=>el.disabled=true);
  };
  form.addEventListener('change',()=>{inputs[key]=items.map((_,i)=>Number(new FormData(form).get('q'+i)??-1));});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    inputs[key]=items.map((_,i)=>Number(data.get('q'+i)??-1));
    scores[key]=items.filter((q,i)=>q[2]===inputs[key][i]).length; complete(); show();
  });
  show();
}
function caseView(c,k){
 const saved=inputs[k]??{ids:[],verdict:''};
 return '<div class="callout"><strong>İddia</strong><p>'+esc(c.claim)+'</p></div><h3>Kaynak kartları</h3>'+sources(c.sources)+
 '<form id="case"><fieldset><legend>Kararın için hangi kaynaklar gerekli?</legend>'+c.sources.map(([id,title])=>'<label class="option"><input type="checkbox" name="evidence" value="'+id+'"'+(saved.ids.includes(id)?' checked':'')+'> '+esc(id+' · '+title)+'</label>').join('')+'</fieldset><label for="verdict" class="field">Kararın</label><select id="verdict" name="verdict" required><option value="">Bir karar seç</option>'+moduleData.verdicts.map((v,i)=>'<option value="'+i+'"'+(saved.verdict===String(i)?' selected':'')+'>'+esc(v)+'</option>').join('')+'</select><p><button class="primary" type="submit">Kanıtı kontrol et</button></p></form>';
}
function attachCase(c,k){
 const form=stage.querySelector('#case');
 const remember=()=>{const data=new FormData(form);return inputs[k]={ids:data.getAll('evidence'),verdict:String(data.get('verdict')??'')};};
 const show=()=>{const x=inputs[k];const evidence=x.ids.length===c.required.length&&c.required.every(id=>x.ids.includes(id));const verdict=Number(x.verdict)===c.right;
 setResult('<p><strong>'+(evidence&&verdict?'Kanıt ve karar birbiriyle uyumlu.':'Tekrar incele: '+(!evidence?'kanıt seçimini ':'')+(!verdict?'kararını':'')+'.')+'</strong></p><p>'+esc(c.why)+'</p>');};
 form.addEventListener('change',remember);
 form.addEventListener('submit',e=>{e.preventDefault();const x=remember();if(!x.ids.length){setResult('<p>Bir kaynak seç ve kararını kontrol et.</p>');return;}complete();inputs[k].reviewed=true;show();});
}
function report(){
 const t=inputs.transfer;
 const lines=['Dijital Dedektif · Öğrenme raporu','Bu rapor öğrenci adı içermez. Puanlar sınıf uygulaması sonucu değildir.',
   'Tamamlanan adım: '+finished.size+'/8',
   'Ön kontrol: '+(scores.pre===undefined?'tamamlanmadı':scores.pre+'/4'),
   'Son kontrol: '+(scores.post===undefined?'tamamlanmadı':scores.post+'/4')];
 if(t)lines.push('İddia: '+moduleData.transfer.claim,'Karar: '+(moduleData.verdicts[t.verdict]??'seçilmedi'),'Kaynaklar: '+t.evidence,'Gerekçe: '+t.reason,'Paylaşım kararı: '+t.action);
 const url=URL.createObjectURL(new Blob([lines.join('\n')+'\n'],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='dijital-dedektif-raporu.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
function transferView(c){const t=inputs.transfer??{};return '<div class="callout"><strong>Yeni iddia</strong><p>'+esc(c.claim)+'</p></div>'+sources(c.sources)+
 '<form id="transfer"><label for="decision" class="field">Kararın</label><select id="decision" name="verdict" required><option value="">Seç</option>'+moduleData.verdicts.map((v,i)=>'<option value="'+i+'"'+(String(t.verdict??'')===String(i)?' selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'+
 [['evidence','İki kaynak kodu yaz ve her bir kaynağın ne gösterdiğini belirt.'],['reason','Kaynakların güncelliğini veya birbirinden bağımsızlığını açıklayarak kararını gerekçelendir.'],['action','Paylaşır mısın, bekler misin, yoksa düzeltme mi yaparsın? Neden?']].map(([k,v])=>'<label for="'+k+'" class="field">'+v+'</label><textarea id="'+k+'" name="'+k+'" rows="3" minlength="10" maxlength="350" required>'+esc(t[k]??'')+'</textarea>').join('')+'<p class="quiet">Ad, okul adı, kullanıcı adı veya başka kişisel bilgi yazma.</p><button class="primary" type="submit">Dosyaya ekle</button></form>';}
function render(focus=false){
 const i=current;
 let html='<p class="eyebrow">ADIM '+(i+1)+' · '+moduleData.times[i]+' DAKİKA</p><h2 tabindex="-1">'+esc(moduleData.steps[i])+'</h2>';
 if(i===0)html+='<p>Dört kısa soruyla başla. İlk yanıtların son kontrolle karşılaştırılmak üzere bir kez puanlanır.</p>'+questions('pre',moduleData.pre);
 if(i===1)html+='<p><strong>İddia</strong> kanıtla sınanabilir; <strong>görüş</strong> kişisel değerlendirme içerir. İddia gerçek çıkmak zorunda değildir.</p>'+questions('sorts',moduleData.sorts);
 if(i===2)html+='<p>“Okul bahçesindeki fidanlar yarın dikilecek” gönderisini birlikte inceleyelim.</p><ol><li><strong>İddiayı ayır.</strong> Hangi yer, iş ve zaman kontrol edilebilir?</li><li><strong>İlk kaynağa git.</strong> Paylaşanın ne dediği ile bahçe ekibinin güncel duyurusunu karşılaştır.</li><li><strong>Bağımsız kanıt ara.</strong> Başka biri aynı duyuruyu kopyalamışsa bu ikinci kanıt değildir. Malzeme teslim çizelgesi ayrı bir kayıt olabilir.</li><li><strong>Karar ver.</strong> Kanıt eksikse “bilmiyorum” diyebilir ve paylaşmayı erteleyebilirsin.</li></ol><details><summary>Öğretmenin örnek düşünmesi</summary><p>“Teslim çizelgesi malzemelerin geldiğini gösteriyor ama tek başına dikimin yarın yapılacağını göstermez. Tarihli duyuruyu ve ayrı işlem kaydını birlikte ararım.”</p></details>';
 if(i>=3&&i<=5)html+='<p>Kartları aç. Kanıtın hangi iddiayı, hangi tarihte desteklediğini düşün.</p>'+caseView(moduleData.practice[i-3],'case'+i);
 if(i===6)html+='<p>Bu kez yalnızca karar seçme: kanıt ve gerekçenle savun. Yanıtını yazdıktan sonra eşinle rubriğe göre karşılaştır.</p>'+transferView(moduleData.transfer);
 if(i===7)html+='<p>Yeni örneklerle dört beceriyi yeniden kontrol et. Sonunda raporunu indirebilirsin.</p>'+questions('post',moduleData.post);
 stage.innerHTML=html+'<div id="result" class="feedback" role="status" aria-live="polite"></div><div class="actions" id="actions"></div>';
 const actions=stage.querySelector('#actions');
 if(i===0)attachQuiz('pre',moduleData.pre);
 if(i===1)attachQuiz('sorts',moduleData.sorts);
 if(i===2)actions.append(button('Örneği inceledim',()=>{complete();setResult('<p>Şimdi yöntemi kendi vakanda dene.</p>');},true));
 if(i>=3&&i<=5)attachCase(moduleData.practice[i-3],'case'+i);
 if(i===6){
  const form=stage.querySelector('#transfer');
  const read=()=>Object.fromEntries(new FormData(form));
  form.addEventListener('input',()=>{inputs.transfer=read();});
  form.addEventListener('submit',e=>{e.preventDefault(); const x=read(); if(['evidence','reason','action'].some(k=>x[k].trim().length<10)){setResult('<p>Her açıklama en az 10 boşluk dışı karakter içermeli.</p>');return;}inputs.transfer=x;complete();setResult('<p>Dosyan kaydedildi. Eşine şu soruyu sor: “Hangi iki kayıt kararıma doğrudan dayanak oldu?” Açık uçlu yanıtlarına öğretmenin rubrikle dönüt verecek.</p>');});
 }
 if(i===7){attachQuiz('post',moduleData.post);actions.append(button('Raporu indir (.txt)',report,true));}
 if(i>0)actions.append(button('Önceki adım',()=>go(i-1)));
 if(i<7)actions.append(button('Sonraki adım',()=>go(i+1)));
 if(focus){const h=stage.querySelector('h2');h.focus({preventScroll:true});stage.scrollIntoView({block:'nearest'});}
}
function go(i){current=i;updateNav();render(true);}
moduleData.steps.forEach((label,i)=>{const el=button('',()=>go(i));el.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span><span>'+esc(label)+'</span>';nav.append(el);});
updateNav();render();
