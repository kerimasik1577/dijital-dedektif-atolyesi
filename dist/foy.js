'use strict';
const sheets=document.getElementById('sheets');
function add(parent,tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;parent.append(n);return n;}
function section(heading,hint){const s=add(sheets,'article');add(s,'h2',heading);if(hint)add(s,'p',hint);return s;}
function line(s,label){add(s,'p',label);add(s,'div','','blank');}
function quiz(title,key){const s=section(title);for(const [question,options] of GAME[key]){const card=add(s,'div','','print-card');add(card,'strong',question);add(card,'p',options.map((o,i)=>'□ '+String.fromCharCode(65+i)+' · '+o).join('  /  '));}}
quiz('Isınma','before');
const cards = section('Bilgi kartları', 'Örnekleri oku ve doğru yanıtı işaretle.');
for (const {title, summary, example, question, options} of GAME.cards) {
  const card = add(cards, 'div', '', 'print-card');
  add(card, 'h3', title);
  add(card, 'p', summary);
  add(card, 'p', example);
  add(card, 'strong', question);
  for (const option of options) add(card, 'p', '□ ' + option);
}
const time=section('Tarih sırası','Dört kaydı sırala. Bu yıl için hangi belgeyi kullanırsın?');
for(const [,name,date,desc] of GAME.dates)add(time,'p','□ '+name+' / '+date+' · '+desc,'print-card');
line(time,'En eskiden en yeniye:');
const copies=section('Mesajın izi','Her kart için bilgiyi nereden aldıklarını yaz. Kim kendi gördüğünü anlatıyor?');
for(const [,name,desc] of GAME.roots)line(copies,name+' · '+desc);
const crop=section('Eksik afiş','Önce A’yı, sonra B’yi oku.');
add(crop,'p','A · Sohbette görülen parça: “İPTAL”.');
add(crop,'p','B · Okul duyurusu, 18 Mayıs 2027. “Uçan robot gösterisi iptal. Okul şenliği devam ediyor. Robot atölyesi ve sergi okul salonunda.”');
line(crop,'Ne iptal edildi? İki görünüm arasında hangi bilgi kaybolmuş?');
const news=section('Paylaşım deneyi','En az iki karar için sonucu önce tahmin et, sonra öğretmeninle kontrol et.');
for(const [,title,body] of GAME.actions)line(news,title+' · '+body);
line(news,'Yayın kararım ve nedeni:');
const transfer=section('Robot atölyesi',GAME.transfer.claim);
for(const [id,title,body] of GAME.transfer.sources)add(transfer,'p',id+' · '+title+' · '+body,'print-card');
line(transfer,'İki ayrı ipucunun harfini yaz.');
add(transfer, 'p', 'Mesaj doğru mu? □ Doğru  □ Yanlış  □ Henüz bilmiyorum');
line(transfer,'Arkadaşına doğru saati ve yeri yaz.');
line(transfer,'Neden bu iki ipucunu seçtin? İpuçlarının ne kadar yeni olduğunu ve birbirinin kopyası olup olmadığını düşün.');
quiz('Son üç soru','after');
document.getElementById('print').addEventListener('click',()=>window.print());
