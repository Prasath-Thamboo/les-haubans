/* Les Haubans — script principal. Aucune requête réseau, aucun cookie, aucun stockage local. */
/* =========================================================
   DONNÉES (en dur)
   ========================================================= */
const DATA = {
  categories: [
    {id:'all', label:'Tout'},
    {id:'entrees', label:'Entrées'},
    {id:'mer', label:'Plateaux & coquillages'},
    {id:'plats', label:'Plats'},
    {id:'desserts', label:'Desserts'}
  ],
  menu: [
    {cat:'entrees', name:'Soupe de poissons de roche', desc:'Rouille maison, croûtons aillés, gruyère râpé', price:12, al:['poisson','gluten','œuf','lait'], gf:false, v:false},
    {cat:'entrees', name:'Tartare de lieu jaune', desc:'Pomme verte, sarrasin torréfié, huile de livèche', price:15, al:['poisson'], gf:true, v:false, sig:true},
    {cat:'entrees', name:'Poireaux vinaigrette', desc:'Œuf mollet, noisettes torréfiées, ciboulette', price:11, al:['œuf','fruits à coque','moutarde'], gf:true, v:true},
    {cat:'mer', name:'Huîtres creuses de la baie n°3', desc:'Par six, vinaigre d\'échalote, pain de seigle', price:16, al:['mollusques','gluten'], gf:false, v:false},
    {cat:'mer', name:'Plateau du Mousse', desc:'Pour une personne : 6 huîtres, crevettes, bulots, bigorneaux', price:34, al:['mollusques','crustacés'], gf:true, v:false},
    {cat:'mer', name:'Plateau du Corsaire', desc:'Pour deux : huîtres, tourteau, langoustines, crevettes, bulots', price:89, al:['mollusques','crustacés'], gf:true, v:false, sig:true},
    {cat:'mer', name:'Bulots mayonnaise maison', desc:'Cuits au court-bouillon, 300 g', price:13, al:['mollusques','œuf','moutarde'], gf:true, v:false},
    {cat:'plats', name:'Cotriade malouine', desc:'Poissons du jour, pommes de terre, bouillon safrané', price:26, al:['poisson'], gf:true, v:false, sig:true},
    {cat:'plats', name:'Lieu jaune de ligne', desc:'Beurre blanc, poireaux fondants, pommes grenaille', price:28, al:['poisson','lait'], gf:true, v:false},
    {cat:'plats', name:'Moules de bouchot marinière', desc:'Vin blanc, échalote, persil, frites maison', price:19, al:['mollusques','sulfites'], gf:true, v:false},
    {cat:'plats', name:'Risotto d\'épeautre aux champignons', desc:'Pleurotes, parmesan affiné, noisettes', price:21, al:['gluten','lait','fruits à coque'], gf:false, v:true},
    {cat:'desserts', name:'Far breton aux pruneaux', desc:'Recette de grand-mère, crème crue', price:8, al:['gluten','œuf','lait'], gf:false, v:true},
    {cat:'desserts', name:'Kouign-amann tiède', desc:'Glace caramel au beurre salé', price:10, al:['gluten','lait'], gf:false, v:true, sig:true},
    {cat:'desserts', name:'Crêpe Suzette flambée', desc:'Beurre d\'orange, Grand Marnier', price:11, al:['gluten','œuf','lait'], gf:false, v:true}
  ],
  products: [
    {id:'mousse', name:'Plateau du Mousse', desc:'Pour 1 · huîtres, crevettes, bulots', price:34, art:'plate', bg:'#E7DCC8'},
    {id:'corsaire', name:'Plateau du Corsaire', desc:'Pour 2 · avec tourteau et langoustines', price:89, art:'plateBig', bg:'#D7EAE3'},
    {id:'huitres', name:'Huîtres n°3 × 12', desc:'Ouvertes à la minute, sur glace', price:28, art:'oyster', bg:'#F6E1D9'},
    {id:'bulots', name:'Bulots cuits · 500 g', desc:'Court-bouillon maison', price:12, art:'whelk', bg:'#F3ECDF'},
    {id:'mayo', name:'Mayonnaise maison', desc:'Pot de 150 g', price:4, art:'jar', bg:'#F7E9C9'},
    {id:'far', name:'Far breton entier', desc:'6 à 8 parts', price:22, art:'far', bg:'#EADFCC'}
  ],
  /* 0 = dimanche … 6 = samedi ; null = fermé */
  hours: {0:['12:00-14:00','19:00-21:30'],1:null,2:null,3:['12:00-14:00','19:00-22:00'],4:['12:00-14:00','19:00-22:00'],5:['12:00-14:00','19:00-22:30'],6:['12:00-14:30','19:00-22:30']},
  slots: {midi:['12:00','12:15','12:30','12:45','13:00','13:30'], soir:['19:00','19:30','20:00','20:30','21:00','21:30']},
  pickup: ['Mer. 17 h 30','Mer. 18 h 00','Jeu. 17 h 30','Ven. 11 h 30','Ven. 18 h 00','Sam. 10 h 30','Sam. 11 h 30','Dim. 10 h 30'],
  ticker: ['Huîtres de la baie','Lieu jaune de ligne','Plateaux à emporter','Cotriade malouine','Kouign-amann tiède','Bons cadeaux']
};

/* =========================================================
   OUTILS
   ========================================================= */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const euro = n => n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' €';
const DAYS = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
const MONTHS = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
let toastTimer;
function toast(msg){
  $('#toastText').textContent = msg;
  $('#toast').classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>$('#toast').classList.remove('is-on'), 2600);
}

/* ---------- En-tête ---------- */
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('is-scrolled', scrollY > 8), {passive:true});
const burger = $('#burger'), links = $('#navLinks');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  links.classList.toggle('is-open', open);
});
links.addEventListener('click', e => { if (e.target.closest('a')) { burger.setAttribute('aria-expanded','false'); links.classList.remove('is-open'); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('is-open')) { burger.click(); burger.focus(); } });
$('#cartBtn').addEventListener('click', () => $('#cart').scrollIntoView({behavior:'smooth', block:'center'}));

/* ---------- Bandeau ---------- */
const tick = DATA.ticker.map(t => `<span>${t}</span>`).join('');
$('#ticker').innerHTML = tick + tick;

/* ---------- Ouvert / fermé ---------- */
function parisNow(){
  const d = new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Paris'}));
  return {day:d.getDay(), min:d.getHours()*60+d.getMinutes()};
}
const toMin = s => { const [h,m] = s.split(':').map(Number); return h*60+m; };
const fmtH = s => s.replace(':00',' h').replace(':',' h ');
function renderStatus(){
  const {day,min} = parisNow();
  const today = DATA.hours[day];
  let open = false, text = '';
  if (today) for (const r of today){ const [a,b] = r.split('-').map(toMin); if (min>=a && min<b){ open=true; text=`Ouvert · jusqu'à ${fmtH(r.split('-')[1])}`; } }
  if (!open){
    if (today){ const next = today.map(r=>r.split('-')[0]).find(s=>toMin(s)>min); if (next) text = `Fermé · ouvre à ${fmtH(next)}`; }
    if (!text){ for (let i=1;i<=7;i++){ const d=(day+i)%7; if (DATA.hours[d]){ text = `Fermé · réouverture ${DAYS[d].toLowerCase()} ${fmtH(DATA.hours[d][0].split('-')[0])}`; break; } } }
  }
  $('#status').classList.toggle('is-closed', !open);
  $('#statusText').textContent = text;
  // tableau des horaires
  const order = [3,4,5,6,0,1,2];
  $('#hours').innerHTML = order.map(d => {
    const h = DATA.hours[d];
    return `<tr class="${d===day?'is-today':''}"><th scope="row">${DAYS[d]}</th><td>${h ? h.map(r=>r.split('-').map(fmtH).join(' – ')).join(' · ') : 'Fermé'}</td></tr>`;
  }).join('');
}
renderStatus();

/* =========================================================
   CARTE INTERACTIVE
   ========================================================= */
const state = {cat:'all', v:false, gf:false};
$('#tabs').innerHTML = DATA.categories.map(c => `<button class="tab" role="tab" data-cat="${c.id}" aria-selected="${c.id==='all'}" tabindex="${c.id==='all'?0:-1}">${c.label}</button>`).join('');
function renderMenu(){
  const list = DATA.menu.filter(d => (state.cat==='all'||d.cat===state.cat) && (!state.v||d.v) && (!state.gf||d.gf));
  $('#menu').innerHTML = list.length ? list.map((d,i) => `
    <article class="dish" style="animation-delay:${i*35}ms">
      <h3>${d.name}</h3>
      <span class="price">${d.price} €</span>
      <p>${d.desc}</p>
      <div class="tags">${d.sig?'<span class="tag tag--sig">Signature</span>':''}${d.v?'<span class="tag tag--v">Végétarien</span>':''}${d.gf?'<span class="tag tag--v">Sans gluten</span>':''}<span class="tag" title="Allergènes">${d.al.join(' · ')}</span></div>
    </article>`).join('') : '<p class="menu-empty">Aucun plat ne correspond à ces filtres aujourd\'hui. Essayez d\'en retirer un.</p>';
}
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b) return;
  state.cat = b.dataset.cat;
  $$('.tab').forEach(t => { const on = t===b; t.setAttribute('aria-selected', on); t.tabIndex = on?0:-1; });
  renderMenu();
});
$('#tabs').addEventListener('keydown', e => {
  if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
  const tabs = $$('.tab'), i = tabs.indexOf(document.activeElement);
  const n = tabs[(i + (e.key==='ArrowRight'?1:-1) + tabs.length) % tabs.length];
  n.focus(); n.click();
});
$$('.chip').forEach(c => c.addEventListener('click', () => {
  const on = c.getAttribute('aria-pressed') !== 'true';
  c.setAttribute('aria-pressed', on); state[c.dataset.filter] = on; renderMenu();
}));
renderMenu();

/* =========================================================
   RÉSERVATION
   ========================================================= */
const resa = {date:null, svc:'soir', slot:null, pax:2};
const dayList = [];
(function buildDays(){
  const base = new Date(); base.setHours(12,0,0,0);
  for (let i=0;i<8;i++){ const d = new Date(base); d.setDate(base.getDate()+i); dayList.push(d); }
  $('#days').innerHTML = dayList.map((d,i) => {
    const closed = !DATA.hours[d.getDay()];
    const label = `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}${closed?', fermé':''}`;
    return `<button type="button" class="day" data-i="${i}" aria-pressed="false" aria-label="${label}" ${closed?'disabled':''}><small>${i===0?'Auj.':DAYS[d.getDay()].slice(0,3)+'.'}</small><b>${d.getDate()}</b></button>`;
  }).join('');
})();
// disponibilité déterministe : certains créneaux sont complets
function isFull(dateIdx, svc, slot){
  const s = `${dayList[dateIdx].toDateString()}|${svc}|${slot}`;
  let h = 0; for (const ch of s) h = (h*31 + ch.charCodeAt(0)) >>> 0;
  return h % 4 === 0;
}
function renderSlots(){
  const di = resa.date;
  $('#slots').innerHTML = DATA.slots[resa.svc].map(s => {
    const past = di===0 && toMin(s) <= parisNow().min + 60; // créneaux du jour déjà passés (ou trop proches)
    const full = di===null ? false : (past || isFull(di, resa.svc, s));
    return `<button type="button" class="slot" data-slot="${s}" aria-pressed="${resa.slot===s}" ${full||di===null?'disabled':''} aria-label="${s.replace(':',' h ')}${full?', complet':''}">${s.replace(':','h')}</button>`;
  }).join('');
}
function renderRecap(){
  const d = resa.date!==null ? dayList[resa.date] : null;
  $('#pax').textContent = `${resa.pax} personne${resa.pax>1?'s':''}`;
  $('#recap').innerHTML = d && resa.slot
    ? `<b>${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}</b> à <b>${resa.slot.replace(':',' h ')}</b> · ${resa.pax} couvert${resa.pax>1?'s':''}`
    : 'Choisissez un jour et un créneau.';
}
$('#days').addEventListener('click', e => {
  const b = e.target.closest('.day'); if (!b || b.disabled) return;
  resa.date = +b.dataset.i; resa.slot = null;
  $$('.day').forEach(x => x.setAttribute('aria-pressed', x===b));
  renderSlots(); renderRecap();
});
$$('.seg button').forEach(b => b.addEventListener('click', () => {
  resa.svc = b.dataset.svc; resa.slot = null;
  $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x===b));
  renderSlots(); renderRecap();
}));
$('#slots').addEventListener('click', e => {
  const b = e.target.closest('.slot'); if (!b || b.disabled) return;
  resa.slot = b.dataset.slot;
  $$('.slot').forEach(x => x.setAttribute('aria-pressed', x===b));
  renderRecap();
});
$('#paxMinus').addEventListener('click', () => { resa.pax = Math.max(1, resa.pax-1); renderRecap(); });
$('#paxPlus').addEventListener('click', () => { if (resa.pax >= 8) { toast('Au-delà de 8, écrivez-nous pour privatiser'); return; } resa.pax++; renderRecap(); });
function validate(id, ok){ const f = $(id); ok ? f.removeAttribute('data-invalid') : f.setAttribute('data-invalid',''); return ok; }
$('#resaForm').addEventListener('submit', e => {
  e.preventDefault();
  if (resa.date===null || !resa.slot){ toast('Choisissez d\'abord un jour et un créneau'); $('#days').querySelector('.day:not([disabled])').focus(); return; }
  const okN = validate('#f-name', $('#rName').value.trim().length >= 2);
  const okT = validate('#f-tel', $('#rTel').value.replace(/\D/g,'').length === 10);
  if (!okN || !okT){ $((!okN?'#rName':'#rTel')).focus(); return; }
  const d = dayList[resa.date];
  $('#resaOkText').textContent = `${$('#rName').value.trim()}, votre table pour ${resa.pax} est réservée ${DAYS[d.getDay()].toLowerCase()} ${d.getDate()} ${MONTHS[d.getMonth()]} à ${resa.slot.replace(':',' h ')}. Aucune donnée n'a été envoyée.`;
  $('#resaRef').textContent = 'LH-' + Math.random().toString(36).slice(2,7).toUpperCase();
  $('#resaFields').hidden = true;
  $('#resaOk').classList.add('is-on'); $('#resaOk').focus();
});
['#rName','#rTel'].forEach(s => $(s).addEventListener('input', () => $(s).closest('.field').removeAttribute('data-invalid')));
$('#resaAgain').addEventListener('click', () => { $('#resaOk').classList.remove('is-on'); $('#resaFields').hidden = false; $('#rName').focus(); });
// sélection par défaut : premier jour ouvert
(function(){ const first = $('.day:not([disabled])'); if (first) first.click(); })();
renderSlots(); renderRecap();

/* =========================================================
   À EMPORTER (panier)
   ========================================================= */
const ART = {
  plate:`<svg viewBox="0 0 200 150"><ellipse cx="100" cy="90" rx="86" ry="46" fill="#0E2429" opacity=".12"/><ellipse cx="100" cy="82" rx="84" ry="44" fill="#FBF8F2"/><ellipse cx="100" cy="80" rx="70" ry="34" fill="#DCEBE7"/><g fill="#C9D3CF"><ellipse cx="70" cy="74" rx="20" ry="11"/><ellipse cx="104" cy="66" rx="20" ry="11"/><ellipse cx="134" cy="80" rx="20" ry="11"/></g><g fill="#F3ECDF"><ellipse cx="70" cy="74" rx="12" ry="6"/><ellipse cx="104" cy="66" rx="12" ry="6"/><ellipse cx="134" cy="80" rx="12" ry="6"/></g><path d="M78 96c10-10 26-10 32 0M112 98c8-8 22-8 26 2" stroke="#E58A5E" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="62" cy="96" r="7" fill="#2A454B"/><circle cx="150" cy="96" r="6" fill="#2A454B"/><path d="M92 52l6-10 6 10" fill="#F4D35E"/></svg>`,
  plateBig:`<svg viewBox="0 0 200 150"><ellipse cx="100" cy="94" rx="92" ry="46" fill="#0E2429" opacity=".12"/><ellipse cx="100" cy="84" rx="90" ry="46" fill="#B88E45"/><ellipse cx="100" cy="80" rx="80" ry="38" fill="#EAF3F0"/><path d="M54 70c10-22 44-22 54 0-6 14-48 14-54 0Z" fill="#D9734E"/><g stroke="#D9734E" stroke-width="3" stroke-linecap="round"><path d="M58 62 46 52M62 58l-6-14M100 62l12-10M96 58l6-14"/></g><g fill="#C9D3CF"><ellipse cx="128" cy="70" rx="16" ry="9"/><ellipse cx="146" cy="88" rx="16" ry="9"/><ellipse cx="116" cy="94" rx="16" ry="9"/></g><g fill="#F3ECDF"><ellipse cx="128" cy="70" rx="9" ry="5"/><ellipse cx="146" cy="88" rx="9" ry="5"/><ellipse cx="116" cy="94" rx="9" ry="5"/></g><path d="M50 96c14-6 30-6 44 2" stroke="#F0A57C" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M60 104c10-4 20-4 30 2" stroke="#F0A57C" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M150 54l5-9 5 9" fill="#F4D35E"/></svg>`,
  oyster:`<svg viewBox="0 0 200 150"><g transform="rotate(-8 100 75)"><path d="M36 82c0-30 40-50 76-46 34 4 56 26 52 48-4 24-44 34-80 30S36 104 36 82Z" fill="#8FA29E"/><path d="M50 82c2-20 32-34 60-32 26 2 42 16 40 32-2 16-32 24-58 22S48 98 50 82Z" fill="#E8EFEC"/><path d="M70 80c8-10 30-12 44-4 10 6 8 16-6 18-14 2-34 0-38-14Z" fill="#CFDAD5"/><path d="M40 70c20-8 30 6 50-4M120 40c10 10 30 12 40 26" stroke="#6E817D" stroke-width="2" fill="none"/></g><path d="M150 112l10-22 8 18" fill="#F4D35E"/><circle cx="160" cy="112" r="6" fill="#F4D35E"/></svg>`,
  whelk:`<svg viewBox="0 0 200 150"><g transform="translate(100 78) rotate(-20)"><path d="M-46 10C-46-24-8-42 22-30c22 10 26 34 12 48-16 16-48 16-62 8" fill="#D9C7A6"/><path d="M-30 6c0-16 16-26 32-20 12 4 14 18 6 26" fill="none" stroke="#9C845C" stroke-width="5"/><path d="M-14 4c0-6 8-10 14-6" fill="none" stroke="#9C845C" stroke-width="4"/><path d="M30 14c14 4 26 14 30 26-14-2-26-8-34-18Z" fill="#C2AD86"/></g></svg>`,
  jar:`<svg viewBox="0 0 200 150"><rect x="66" y="40" width="68" height="16" rx="5" fill="#B88E45"/><path d="M70 56h60v54a12 12 0 0 1-12 12H82a12 12 0 0 1-12-12Z" fill="#FFF6D6"/><path d="M70 74h60" stroke="#F1E2A6" stroke-width="2"/><rect x="80" y="82" width="40" height="22" rx="4" fill="#0E2429"/><text x="100" y="97" text-anchor="middle" font-family="Instrument Serif,serif" font-size="12" fill="#FBF8F2" font-style="italic">maison</text></svg>`,
  far:`<svg viewBox="0 0 200 150"><ellipse cx="100" cy="98" rx="74" ry="24" fill="#0E2429" opacity=".1"/><path d="M30 76h140v16c0 10-30 18-70 18s-70-8-70-18Z" fill="#9C6A3C"/><ellipse cx="100" cy="76" rx="70" ry="22" fill="#D9A15F"/><ellipse cx="100" cy="74" rx="62" ry="17" fill="#E9BB78"/><g fill="#4A2A26"><ellipse cx="78" cy="72" rx="6" ry="4"/><ellipse cx="108" cy="66" rx="6" ry="4"/><ellipse cx="124" cy="80" rx="6" ry="4"/><ellipse cx="92" cy="84" rx="6" ry="4"/></g><path d="M100 76 170 76" stroke="#9C6A3C" stroke-width="2"/></svg>`
};
const cart = new Map();
$('#products').innerHTML = DATA.products.map((p,i) => `
  <article class="product reveal" style="--d:${(i%3)*.06}s">
    <div class="product__art" style="background:${p.bg}" aria-hidden="true">${ART[p.art]}</div>
    <div class="product__body">
      <h3>${p.name}</h3><p>${p.desc}</p>
      <div class="product__row"><span class="price">${p.price} €</span>
      <button class="add" data-id="${p.id}" aria-label="Ajouter ${p.name} au panier"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Ajouter</button></div>
    </div>
  </article>`).join('');
$('#pickup').innerHTML = DATA.pickup.map(s => `<option>${s}</option>`).join('');
function cartCount(){ let n=0; cart.forEach(q=>n+=q); return n; }
function cartTotal(){ let t=0; cart.forEach((q,id)=>t+=q*DATA.products.find(p=>p.id===id).price); return t; }
function renderCart(){
  const n = cartCount(), t = cartTotal();
  $('#cartList').innerHTML = n ? [...cart].map(([id,q]) => { const p = DATA.products.find(x=>x.id===id); return `
    <li class="cart__item"><div><b>${p.name}</b><small>${p.price} € l'unité</small></div>
      <div class="qty" role="group" aria-label="Quantité ${p.name}"><button data-dec="${id}" aria-label="Retirer un ${p.name}">−</button><span>${q}</span><button data-inc="${id}" aria-label="Ajouter un ${p.name}">+</button></div>
      <span class="sum">${euro(p.price*q)}</span></li>`; }).join('') : '<li class="cart__empty">Votre panier est vide. Un plateau, peut-être ?</li>';
  $('#cartCount').textContent = `${n} article${n>1?'s':''}`;
  $('#cartTotal').textContent = euro(t);
  $('#checkout').disabled = !n;
  const badge = $('#cartBadge'); badge.textContent = n; badge.classList.toggle('is-on', n>0);
  $('#cartBtn').setAttribute('aria-label', `Voir le panier à emporter, ${n} article${n>1?'s':''}`);
  $('#mcCount').textContent = `Panier · ${n} article${n>1?'s':''}`;
  $('#mcTotal').textContent = euro(t);
  updateMobileCart();
}
function addToCart(id, q=1){ cart.set(id, (cart.get(id)||0)+q); renderCart(); }
$('#products').addEventListener('click', e => {
  const b = e.target.closest('.add'); if (!b) return;
  addToCart(b.dataset.id);
  const p = DATA.products.find(x=>x.id===b.dataset.id);
  b.classList.add('is-added'); b.lastChild.textContent = 'Ajouté';
  setTimeout(()=>{ b.classList.remove('is-added'); b.lastChild.textContent = 'Ajouter'; }, 1200);
  const cb = $('#cartBtn'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
  toast(`${p.name} ajouté au panier`);
  $('#cartMsg').textContent = ''; $('#cartMsg').classList.remove('is-ok');
});
$('#cartList').addEventListener('click', e => {
  const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
  if (inc) addToCart(inc.dataset.inc);
  if (dec){ const id = dec.dataset.dec, q = cart.get(id)-1; q>0 ? cart.set(id,q) : cart.delete(id); renderCart(); }
});
$('#checkout').addEventListener('click', () => {
  const ref = 'CC-' + Math.random().toString(36).slice(2,6).toUpperCase();
  $('#cartMsg').textContent = `Commande ${ref} confirmée · retrait ${$('#pickup').value}. Paiement sur place. Rien n'est transmis.`;
  $('#cartMsg').classList.add('is-ok');
  toast('Commande confirmée, à tout à l\'heure !');
  cart.clear(); renderCart();
  $('#cartMsg').textContent = `Commande ${ref} confirmée · retrait ${$('#pickup').value}. Paiement sur place. Rien n'est transmis.`;
});
// barre panier mobile : visible si panier non vide et panier hors écran
let cartVisible = false;
function updateMobileCart(){ $('#mobileCart').classList.toggle('is-on', cartCount()>0 && !cartVisible); }
new IntersectionObserver(([e]) => { cartVisible = e.isIntersecting; updateMobileCart(); }).observe($('#cart'));
renderCart();

/* =========================================================
   BON CADEAU
   ========================================================= */
const gift = {amt:80};
function renderGift(){
  $('#vAmt').innerHTML = `${gift.amt}<span>€</span>`;
  $('#giftBtnAmt').textContent = `${gift.amt} €`;
  $('#vTo').textContent = $('#gTo').value.trim() ? `Pour ${$('#gTo').value.trim()}` : 'Pour quelqu\'un de bien';
  $('#vMsg').textContent = $('#gMsg').value.trim() || 'Un dîner face à la mer, quand vous voulez.';
}
$$('.amount').forEach(b => b.addEventListener('click', () => {
  gift.amt = +b.dataset.amt; $$('.amount').forEach(x => x.setAttribute('aria-pressed', x===b)); renderGift();
}));
['#gTo','#gMsg'].forEach(s => $(s).addEventListener('input', renderGift));
$('#giftForm').addEventListener('submit', e => {
  e.preventDefault();
  const code = 'LH-' + Math.random().toString(36).slice(2,6).toUpperCase();
  $('#vCode').textContent = `N° ${code} · valable 12 mois`;
  toast(`Aperçu du bon de ${gift.amt} € prêt. Rien n'est payé ni envoyé`);
});

/* ---------- Divers ---------- */
$('#routeBtn').addEventListener('click', e => { e.preventDefault(); toast('Itinéraire : 5 min à pied depuis le parking du quai'); });
$('#newsForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#newsMail').value.trim();
  $('#newsMsg').textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Merci ! (aucune adresse n\'est enregistrée.)' : 'Cette adresse e-mail semble incomplète.';
});

/* =========================================================
   APPARITIONS AU SCROLL
   ========================================================= */
if ('IntersectionObserver' in window){
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px', threshold:.08});
  $$('.reveal').forEach(el => io.observe(el));
} else {
  $$('.reveal').forEach(el => el.classList.add('is-in'));
}

/* ---------- bouton pause des animations (WCAG 2.2.2) ---------- */
(() => {
  const b = document.getElementById('pauseBtn');
  if (!b) return;
  const lbl = b.querySelector('.sr-only');
  const set = v => {
    document.documentElement.classList.toggle('is-paused', v);
    b.setAttribute('aria-pressed', String(v));
    lbl.textContent = v ? 'Relancer les animations' : 'Mettre en pause les animations';
    b.title = lbl.textContent;
  };
  b.addEventListener('click', () => set(b.getAttribute('aria-pressed') !== 'true'));
  set(false);
})();
