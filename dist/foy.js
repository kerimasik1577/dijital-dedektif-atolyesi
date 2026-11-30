'use strict';
const root=document.querySelector('#pages');
function add(parent,tag,text){
 const item=document.createElement(tag);item.textContent=text;parent.append(item);return item;
}
function block(title){
 const card=add(root,'article','');add(card,'h2',title);return card;
}
function quiz(title,items){
 const card=block(title);
 for(const [q,opts] of items){
  add(card,'p',q);
  const list=add(card,'ul','');
  for(const [i,option] of opts.entries())add(list,'li',String.fromCharCode(65+i)+') '+option);
 }
}
function example(c,transfer=false){
 const card=block(c.title??'Yeni vaka: Kitap takası');add(card,'p','İddia: '+c.claim);
 for(const [id,title,date,text] of c.sources)add(card,'p',id+' · '+title+' / '+date+': '+text);
 for(const prompt of ['İki kaynak kodu ve ne gösterdikleri','Karar: destekleniyor / çürütülüyor / kanıt yetersiz','Kanıta ve tarihe dayalı gerekçe',...(transfer?['Paylaşma, bekleme veya düzeltme kararı ve nedeni']:[])]){add(card,'p',prompt);const line=add(card,'div','');line.className='worksheet-line';}
}
quiz('1. Ön kontrol',MODULE.pre);
quiz('2. İddia mı, görüş mü?',MODULE.sorts);
const c=block('3. Birlikte inceleyelim');
add(c,'p','“Okul bahçesindeki fidanlar yarın dikilecek.” İddiayı ayır. Kimden tarihli duyuru istersin? Malzeme teslim çizelgesi neyi kanıtlar, neyi kanıtlamaz?');
for(const item of MODULE.practice)example(item);
example(MODULE.transfer,true);
quiz('8. Son kontrol',MODULE.post);
document.querySelector('#print').addEventListener('click',()=>window.print());
