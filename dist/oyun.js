function mountWeeklyGame(board, game, saved, onChange) {
  const names = {group:'Gruplama', match:'Eşleştirme', order:'Sıralama', spot:'Hata avı'};
  const spot = game.type === 'spot';
  const labels = game.type === 'order' ? game.items.map((_, i) => (i+1)+'. adım') : game.targets;
  const ids = game.items.map((_, i) => i);
  const positions = ids.map(i => labels[saved?.positions?.[i]] ? saved.positions[i] : -1);
  let choice = ids.includes(saved?.choice) ? saved.choice : -1;
  let checked = saved?.checked === true;
  let selected = -1;
  const order = ids.slice();
  for (let i=order.length-1; i>0; i--) {
    const j=Math.floor(Math.random()*(i+1));
    [order[i], order[j]]=[order[j], order[i]];
  }
  if (game.type==='order' && order.every((v,i)=>v===i)) order.reverse();
  board.innerHTML = '<p class="kicker"></p><h3></h3><p class="game-prompt"></p><p class="quiet game-help"></p><div class="game-bank"></div><div class="game-zones"></div><div class="controls"><button class="primary" type="button" data-check>Yanıtımı kontrol et</button><button class="secondary" type="button" data-reset>Yeniden başla</button></div><p role="status"></p><ul class="game-review"></ul>';
  const get = selector => board.querySelector(selector);
  get('.kicker').textContent='Haftanın oyunu · '+names[game.type];
  get('h3').textContent=game.title;
  get('.game-prompt').textContent=game.prompt;
  get('.game-help').textContent=spot?'Yanlış olduğunu düşündüğün kartı seç ve yanıtını kontrol et.':'Kartı hedefine sürükle veya önce karta, sonra hedef düğmesine bas. Yerleştirdiğin kartı yeniden taşıyabilirsin.';
  const bank=get('.game-bank'), zones=get('.game-zones'), status=get('[role=status]'), review=get('.game-review');
  function button(label, key, i) {
    const el=document.createElement('button');
    el.type='button';
    el.dataset[key]=i;
    el.textContent=label;
    return el;
  }
  function card(i) {
    const el=button(game.items[i],'card',i);
    el.className='game-card';
    el.draggable=!spot;
    el.setAttribute('aria-pressed',(spot?choice:selected)===i);
    return el;
  }
  function save() { onChange({positions:positions.slice(),choice,checked}); }
  function render(message='', focus='') {
    bank.replaceChildren(...order.filter(i=>spot || positions[i]<0).map(card));
    zones.replaceChildren(...labels.map((label,t)=>{
      const zone=document.createElement('div');
      zone.className='game-zone';
      zone.dataset.zone=t;
      zone.append(button(label,'target',t), ...order.filter(i=>positions[i]===t).map(card));
      return zone;
    }));
    review.replaceChildren();
    if (checked) {
      const examined=spot?[choice]:ids;
      const correct=i=>spot?i===game.keys[0]:positions[i]===game.keys[i];
      const count=examined.filter(correct).length;
      message=count===examined.length?'Görev tamam! Tüm kararların doğru.':count+' / '+examined.length+' doğru. İpuçlarını okuyup tekrar deneyebilirsin.';
      examined.forEach(i=>{
        const li=document.createElement('li');
        li.textContent=(correct(i)?'Doğru':'Tekrar düşün')+' · '+game.items[i]+' — '+game.why[i];
        review.append(li);
      });
    }
    status.textContent=message;
    if(focus) get(focus)?.focus();
  }
  function place(i,t) {
    if(!ids.includes(i) || !labels[t]) return;
    const old=positions[i];
    if(game.type!=='group') {
      const occupant=positions.indexOf(t);
      if(occupant>=0) positions[occupant]=old;
    }
    positions[i]=t;
    selected=-1; checked=false; save();
    render(game.items[i]+' → '+labels[t], '[data-card="'+i+'"]');
  }
  let dragging=-1;
  board.addEventListener('dragstart',event=>{
    const el=event.target.closest('[data-card]');
    if(!el || spot) return;
    dragging=Number(el.dataset.card);
    event.dataTransfer.setData('text/plain',String(dragging));
    event.dataTransfer.effectAllowed='move';
  });
  board.addEventListener('dragend',()=>{dragging=-1;});
  board.addEventListener('dragover',event=>{if(dragging>=0 && event.target.closest('[data-zone]')) event.preventDefault();});
  board.addEventListener('drop',event=>{
    const zone=event.target.closest('[data-zone]');
    if(!zone || dragging<0) return;
    event.preventDefault();
    place(dragging,Number(zone.dataset.zone));
    dragging=-1;
  });
  board.addEventListener('click',event=>{
    const el=event.target.closest('button');
    if(!el) return;
    if(el.hasAttribute('data-card')) {
      const i=Number(el.dataset.card);
      if(spot) {choice=i; checked=false; save();} else selected=i;
      render(spot?'Seçimin: '+game.items[i]:game.items[i]+' seçildi. Şimdi hedefe bas.', '[data-card="'+i+'"]');
    } else if(el.hasAttribute('data-target')) {
      if(selected<0) status.textContent='Önce taşımak istediğin kartı seç.';
      else place(selected,Number(el.dataset.target));
    } else if(el.hasAttribute('data-reset')) {
      positions.fill(-1); choice=-1; selected=-1; checked=false; save(); render('Kartlar başlangıca döndü.','[data-card]');
    } else if(el.hasAttribute('data-check')) {
      if(spot ? choice<0 : positions.includes(-1)) {
        status.textContent=spot?'Önce bir kart seç.':'Henüz yerleşmeyen '+positions.filter(t=>t<0).length+' kart var.';
        return;
      }
      checked=true; save(); render();
    }
  });
  render();
}
