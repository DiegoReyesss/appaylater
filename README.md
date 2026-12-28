[appaylater-modernizado (2).html](https://github.com/user-attachments/files/36911584/appaylater-modernizado.2.html)
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#27234a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>appaylater — Gastos compartidos</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap">
<style>
:root{--bg:#e4e5f4;--card:#eff0fa;--ink:#242142;--muted:#5f5c7d;--navy:#27234a;--accent:#5b4fd6;--soft:6px 8px 18px #a9abcf66,-5px -5px 14px #ffffffcc}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.45 'Plus Jakarta Sans',system-ui,sans-serif}
.app{max-width:520px;margin:auto;padding:0 16px calc(110px + env(safe-area-inset-bottom))}
.top{background:var(--navy);color:#fff;margin:0 -16px;padding:18px 22px 0}.brand{display:flex;gap:12px;align-items:center}.brand h1{margin:0;font-size:21px}.brand p{margin:0;font-size:12px;color:#c6c3e6}.logo{width:42px;height:42px;border-radius:14px;background:var(--accent);display:grid;place-items:center;font-size:20px}
.hero{background:var(--navy);color:#fff;margin:0 -16px 20px;padding:22px 22px 26px;border-radius:0 0 40px 40px;box-shadow:0 14px 26px #27234a40}.hero h2{margin:0;font-size:27px}.hero p{margin:0;color:#c6c3e6;font-size:13px}.stats{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.stat{background:#ffffff14;border:1px solid #ffffff26;border-radius:20px;padding:13px 16px}.stat span{font-size:12px;color:#c6c3e6}.stat strong{display:block;font-size:24px}
.card{background:var(--card);border:1px solid #fff;border-radius:28px;padding:20px;margin-bottom:18px;box-shadow:var(--soft)}h3{margin:0 0 14px;font-size:17px}
input,select,button{font:inherit}input,select{width:100%;min-height:48px;padding:12px 14px;border:1px solid transparent;border-radius:16px;background:#e2e3f3;color:var(--ink);box-shadow:inset 3px 3px 8px #a9abcf55;outline:0}input:focus,select:focus{border-color:var(--accent)}
label{display:block;font-size:13px;font-weight:700;color:var(--muted);margin-bottom:7px}.field{margin-bottom:17px}
button{border:0;border-radius:16px;padding:12px 16px;font-weight:700;background:var(--accent);color:#fff;cursor:pointer}button:focus-visible{outline:3px solid var(--navy);outline-offset:2px}
button.secondary,.chips button,.quick button{background:var(--card);color:var(--ink);box-shadow:var(--soft)}button.danger{background:#f8dce4;color:#9b1c3d}button.small{padding:7px 11px;font-size:13px}
.quick{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.quick button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:14px 2px;border-radius:22px;font-size:12px;min-width:0}.quick span{font-size:30px}
.chips{display:flex;flex-wrap:wrap;gap:10px}.chips button{min-width:64px}.quick button[aria-pressed=true],.chips button[aria-pressed=true]{background:var(--accent);color:#fff}
.row{display:flex;gap:10px;align-items:center}.row>:first-child{flex:1;min-width:0}
.person-list,.expense-list,#settlements{display:flex;flex-direction:column;gap:10px}.person-list{margin-top:12px}
.person,.expense,.settle{display:flex;align-items:center;justify-content:space-between;gap:11px;padding:13px;border-radius:20px;background:#f8f8fe;box-shadow:0 5px 14px #a9abcf40}.person-left{display:flex;align-items:center;gap:10px;min-width:0}.avatar{width:38px;height:38px;flex:0 0 38px;border-radius:14px;display:grid;place-items:center;background:#dcd8fb;font-weight:800}
.person-name,.expense-title{font-weight:700}.person-sub,.expense-meta,.hint,.muted{font-size:12px;color:var(--muted)}.expense-info{min-width:0}.expense-actions{display:flex;align-items:center;gap:8px}.amount{font-weight:800}.positive{color:#08714d}.negative{color:#b3233f}.receipt-thumb{width:42px;height:42px;border-radius:10px;object-fit:cover}
.pill{font-size:11px;background:#dcd8fb;border-radius:99px;padding:4px 9px}.empty{padding:22px;text-align:center;color:var(--muted);border:2px dashed #b9badb;border-radius:20px}
.checkgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.check{display:flex;align-items:center;gap:8px;margin:0;padding:11px;background:#f8f8fe;border-radius:14px;color:var(--ink)}.check input{width:17px;min-height:0;box-shadow:none}
.summary-line{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid #d3d4ea}.settlement-summary{margin-top:14px}
.hidden{display:none!important}
.nav{position:fixed;z-index:5;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:520px;display:grid;grid-template-columns:repeat(5,1fr);align-items:end;padding:10px 8px calc(10px + env(safe-area-inset-bottom));background:#f6f6fdf2;border-radius:30px 30px 0 0;box-shadow:0 -8px 26px #27234a26}
.tab{display:flex;flex-direction:column;align-items:center;background:none;color:var(--muted);font-size:11px;padding:5px 0}.tab span{font-size:21px}.tab.active{color:var(--accent);background:#e4e1fb}
.tab.add,.tab.add.active{width:64px;height:64px;justify-self:center;justify-content:center;margin-top:-34px;border-radius:50%;background:var(--navy);color:#fff;border:5px solid var(--bg)}.tab.add span{font-size:30px;line-height:1}
#toast{display:none;position:fixed;z-index:10;bottom:105px;left:50%;transform:translateX(-50%);width:max-content;max-width:90%;background:var(--navy);color:#fff;padding:11px 16px;border-radius:14px}
@media print{.nav,.top,button{display:none!important}.tab-panel:not(#settlement){display:none!important}#settlement{display:block!important}.hero{color:#000;background:#fff;box-shadow:none}.hero p,.stat span{color:#333}}
</style>
</head>
<body>
<div class="app">
  <header class="top">
    <div class="brand"><div class="logo">↗</div><div><h1>appaylater</h1><p>Salgan, disfruten. Las cuentas claras.</p></div></div>
  </header>

  <section class="hero">
    <div class="hero-grid">
      <div><p>TRIP ACTUAL</p><h2 id="heroTrip">Mi salida con amigos</h2><p id="heroDate">Fecha por definir</p></div>
      <div class="stats">
        <div class="stat"><span>Gasto total</span><strong id="totalStat">$0.00</strong></div>
        <div class="stat"><span>Participantes</span><strong id="peopleStat">1</strong></div>
      </div>
    </div>
  </section>

  <main>
    <section id="dashboard" class="tab-panel">
      <div class="card"><h3>Agregar un gasto</h3><div class="quick"><button type="button" class="go" data-cat="gas"><span>⛽</span>Gasolina</button><button type="button" class="go" data-cat="food"><span>🍽️</span>Comida</button><button type="button" class="go" data-cat="market"><span>🛒</span>Súper</button><button type="button" class="go" data-cat="other"><span>✏️</span>Otro</button></div></div>
      <div class="card trip-editor" id="tripDashboard">
        <h3>Tu salida</h3>
        <div class="split">
          <div class="field"><label>Nombre del Trip</label><input id="tripName" autocomplete="off" placeholder="¿A dónde van?"></div>
          
        </div>
        <button id="saveTrip">Guardar Trip</button>
        <p class="hint">Puedes cambiar el nombre cuando quieras.</p>
      </div>

      <div class="card"><h3>Actividad reciente</h3><div id="recent" class="expense-list"></div></div>
    </section>

    <section id="expenses" class="tab-panel hidden">
      <div class="layout">
        <div class="card">
          <h3>✦ &nbsp;Registrar un gasto</h3>
          <div class="field"><label>Tipo de gasto</label><select id="expenseType"><option value="shared">Compartido</option><option value="individual">Individual</option></select></div>
          <div class="field"><label>¿Dónde gastaron?</label><div class="quick" id="categories">
            <button type="button" data-cat="gas" aria-pressed="false"><span>⛽</span>Gasolinera</button>
            <button type="button" data-cat="food" aria-pressed="false"><span>🍽️</span>Restaurante</button>
            <button type="button" data-cat="market" aria-pressed="false"><span>🛒</span>Súper</button>
            <button type="button" data-cat="other" aria-pressed="false"><span>✏️</span>Otro</button>
          </div></div>
          <div class="field hidden" id="placeField"><label for="place">Nombre del lugar</label><input id="place" autocomplete="off" placeholder="Ej. Parqueo, entradas, hotel"></div>
          <div class="field hidden" id="gasAmounts"><label>¿Cuánto fue?</label><div class="chips">
            <button type="button" data-amount="10">$10</button><button type="button" data-amount="20">$20</button><button type="button" data-amount="30">$30</button><button type="button" data-amount="50">$50</button><button type="button" data-amount="">Otro monto</button>
          </div></div>
          <div class="field" id="amountField"><label for="amount">Importe total ($)</label><input id="amount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0.00"></div>
          <div class="field"><label>¿Quién pagó?</label><div class="chips" id="payerChips"></div><select id="payer" class="hidden"></select></div>
          <div class="field"><label for="description">Detalle (opcional)</label><input id="description" autocomplete="off" placeholder="Ej. golosinas para el camino"></div>
          <div id="sharedOptions">
            <div class="field"><label>¿Entre quiénes se divide?</label><div id="participantsChecks" class="checkgrid"></div><p class="hint">Selecciona solo a quienes corresponde pagar este gasto.</p></div>
            <div class="field"><label>Forma de dividir</label><select id="splitMode"><option value="equal">Partes iguales</option><option value="custom">Cantidades personalizadas</option></select></div>
            <div id="customFields" class="field hidden"><label>Importe que corresponde a cada persona ($)</label><div id="customInputs"></div><p class="hint" id="customHint"></p></div>
          </div>
          <div id="individualOptions" class="hidden">
            <div class="field"><label>¿Quién consumió?</label><select id="consumer"></select></div>
          </div>
          <div class="field"><label>Foto del ticket (opcional)</label><input id="receipt" type="file" accept="image/*"><p class="hint">La imagen se guarda junto al gasto en este navegador.</p></div>
          <button id="addExpense" style="width:100%">＋ Agregar gasto</button>
        </div>
        <div class="card"><h3>Gastos registrados <span class="pill" id="expenseCount">0</span></h3><div id="expenseList" class="expense-list"></div></div>
      </div>
    </section>

    <section id="people" class="tab-panel hidden">
<div class="card" id="peopleDashboard">
        <h3>♙ &nbsp;Participantes</h3>
        <div class="row participant-entry"><input id="newPerson" autocomplete="off" placeholder="Nombre del participante"><button id="addPerson" class="fit">＋ Agregar</button></div>
        <p class="hint">El administrador registra los gastos y pagos de todos.</p>
        <div id="peopleList" class="person-list"></div>
      </div>

      </section>

    <section id="settlement" class="tab-panel hidden">
<div class="card" id="settlementDashboard">
        <h3>⇄ &nbsp;¿Quién debe pagar a quién?</h3>
        <p class="muted" style="font-size:13px">La liquidación compensa los saldos y propone el menor número práctico de transferencias.</p>
        <div id="settlements"></div>
        <div class="settlement-summary" id="settlementSummary"></div>
        <button class="no-print" id="shareWhatsApp" style="width:100%;margin-top:15px">🧾 Enviar ticket PDF por WhatsApp</button>
      </div>

      <div class="card" id="balancesDashboard"><h3>Balance por persona</h3><div id="balances" class="person-list"></div></div>
      </section>

    <section id="settings" class="tab-panel hidden">
      <div class="card" style="max-width:620px"><h3>Respaldo de información</h3><p class="muted" style="font-size:13px">Descarga un respaldo JSON para conservar o trasladar tus datos.</p><button class="secondary" id="exportData">Descargar respaldo</button> <button class="danger small" id="resetData">Borrar este Trip</button></div>
    </section>
  </main>
  <div class="footer">appaylater · Tus gastos, bajo control.</div>
</div>
<nav class="nav"><button class="tab active" data-tab="dashboard" aria-label="Inicio"><span>🏠</span>Inicio</button><button class="tab" data-tab="people" aria-label="Personas"><span>👥</span>Personas</button><button class="tab add" data-tab="expenses" aria-label="Gastos"><span>＋</span></button><button class="tab" data-tab="settlement" aria-label="Cuentas"><span>💸</span>Cuentas</button><button class="tab" data-tab="settings" aria-label="Ajustes"><span>⚙️</span>Ajustes</button></nav>
<div id="toast"></div>
<script>
const KEY='appaylater-v1';
const defaultState={trip:'',date:'',people:['Yo'],expenses:[],payments:[]};
let state=load();
function load(){try{return {...defaultState,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaultState}}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function money(n){return '$'+Number(n||0).toFixed(2)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(msg){let t=document.getElementById('toast');t.textContent=msg;t.style.display='block';setTimeout(()=>t.style.display='none',2500)}
function balances(){
 const b=Object.fromEntries(state.people.map(p=>[p,{paid:0,owed:0,net:0}]));
 state.expenses.forEach(e=>{if(b[e.payer])b[e.payer].paid+=e.amount;e.shares.forEach(s=>{if(b[s.person])b[s.person].owed+=s.amount})});
 Object.values(b).forEach(x=>x.net=x.paid-x.owed);
 (state.payments||[]).forEach(t=>{if(b[t.from])b[t.from].net+=t.amount;if(b[t.to])b[t.to].net-=t.amount});return b;
}
function populateSelect(id,selected){let el=document.getElementById(id);el.innerHTML=state.people.map(p=>`<option ${p===selected?'selected':''} value="${esc(p)}">${esc(p)}</option>`).join('')}
const CATS={gas:{icon:'⛽',place:'Gasolinera',desc:'Gasolina'},food:{icon:'🍽️',place:'Restaurante',desc:'Comida'},market:{icon:'🛒',place:'Súper',desc:'Compras'},other:{icon:'✏️'}};
let category='',lastTransfers=[];
function pressed(selector,test){document.querySelectorAll(selector).forEach(x=>x.setAttribute('aria-pressed',test(x)))}
function renderPayerChips(){const sel=document.getElementById('payer');document.getElementById('payerChips').innerHTML=state.people.map(p=>`<button type="button" data-payer="${esc(p)}" aria-pressed="${p===sel.value}">${esc(p)}</button>`).join('')}
function setCategory(c){
 category=c;document.getElementById('amount').value='';
 pressed('#categories button',x=>x.dataset.cat===c);pressed('#gasAmounts button',()=>false);
 document.getElementById('placeField').classList.toggle('hidden',c!=='other');
 document.getElementById('gasAmounts').classList.toggle('hidden',c!=='gas');
 document.getElementById('amountField').classList.toggle('hidden',c==='gas');
}
function selectedPeople(){return [...document.querySelectorAll('#participantsChecks input:checked')].map(x=>x.value)}
function renderChecks(){let old=selectedPeople();let selected=old.length?old:state.people;document.getElementById('participantsChecks').innerHTML=state.people.map(p=>`<label class="check"><input type="checkbox" value="${esc(p)}" ${selected.includes(p)?'checked':''}> ${esc(p)}</label>`).join('');renderCustom()}
function renderCustom(){let chosen=selectedPeople();let wrap=document.getElementById('customInputs');wrap.innerHTML=chosen.map(p=>`<div class="row" style="margin:7px 0"><span>${esc(p)}</span><input type="number" min="0" step=".01" data-person="${esc(p)}" placeholder="0.00" style="max-width:140px"></div>`).join('');document.getElementById('customHint').textContent='La suma de estas cantidades debe coincidir con el importe total.'}
function render(){
 document.getElementById('heroTrip').textContent=state.trip||'Tu próxima salida';showToday();
 let total=state.expenses.reduce((s,e)=>s+e.amount,0);document.getElementById('totalStat').textContent=money(total);document.getElementById('peopleStat').textContent=state.people.length;
 populateSelect('payer',document.getElementById('payer').value||state.people[0]);populateSelect('consumer',state.people[0]);
 renderPayerChips();
 renderChecks();
 const b=balances();
 document.getElementById('balances').innerHTML=state.people.map(p=>{let x=b[p];return `<div class="person"><div class="person-left"><div class="avatar">${esc(p[0].toUpperCase())}</div><div><div class="person-name">${esc(p)}</div><div class="person-sub">Consumió ${money(x.owed)} · Pagó ${money(x.paid)}</div></div></div><div class="amount ${x.net>0.005?'positive':x.net<-.005?'negative':''}">${x.net>0.005?'+':''}${money(x.net)}</div></div>`}).join('')||'<div class="empty">Agrega participantes para comenzar.</div>';
 let recent=[...state.expenses].reverse().slice(0,5);document.getElementById('recent').innerHTML=recent.map(e=>expenseHTML(e,false)).join('')||'<div class="empty">Todavía no hay gastos.</div>';
 document.getElementById('expenseCount').textContent=state.expenses.length;
 document.getElementById('expenseList').innerHTML=[...state.expenses].reverse().map(e=>expenseHTML(e,true)).join('')||'<div class="empty">Registra el primer gasto para verlo aquí.</div>';
 document.getElementById('peopleList').innerHTML=state.people.map((p,i)=>`<div class="person"><div class="person-left"><div class="avatar">${esc(p[0].toUpperCase())}</div><div><div class="person-name">${esc(p)}</div><div class="person-sub">${i===0?'Administrador':'Participante'}</div></div></div>${i?`<button class="danger small" onclick="removePerson('${encodeURIComponent(p)}')">Quitar</button>`:'<span class="pill">Admin</span>'}</div>`).join('');
 renderSettlement(b,total);
 document.getElementById('tripName').value=state.trip;
}
function expenseHTML(e,actions){let share=e.shares.map(s=>`${esc(s.person)} ${money(s.amount)}`).join(' · ');return `<div class="expense">${e.receipt?`<img class="receipt-thumb" src="${e.receipt}" alt="Ticket">`:''}<div class="expense-info" style="flex:1"><div class="expense-title">${CATS[e.category]?.icon||'🧾'} ${esc(e.description)}</div><div class="expense-meta">${esc(e.place)} · ${e.type==='shared'?'Compartido':'Individual'} · Pagó ${esc(e.payer)}</div><div class="expense-meta">${share}</div></div><div class="expense-actions"><span class="amount">${money(e.amount)}</span>${actions?`<button class="danger small" onclick="removeExpense(${e.id},this)" aria-label="Eliminar gasto">×</button>`:''}</div></div>`}
function renderSettlement(b,total){
 let creditors=state.people.map(p=>({p,v:b[p].net})).filter(x=>x.v>.005).sort((a,c)=>c.v-a.v);
 let debtors=state.people.map(p=>({p,v:-b[p].net})).filter(x=>x.v>.005).sort((a,c)=>c.v-a.v);
 let transfers=[];let i=0,j=0;while(i<debtors.length&&j<creditors.length){let v=Math.min(debtors[i].v,creditors[j].v);if(v>.005)transfers.push({from:debtors[i].p,to:creditors[j].p,amount:v});debtors[i].v-=v;creditors[j].v-=v;if(debtors[i].v<.005)i++;if(creditors[j].v<.005)j++}
 lastTransfers=transfers;
 const done=(state.payments||[]).map((t,i)=>`<div class="settle"><s>${esc(t.from)} a ${esc(t.to)} · ${money(t.amount)}</s><button class="secondary small" onclick="unpay(${i})">Deshacer</button></div>`).join('');
 document.getElementById('settlements').innerHTML=transfers.length?transfers.map(t=>`<div class="settle"><div><b>${esc(t.from)}</b><div class="person-sub">paga a <b>${esc(t.to)}</b></div></div><strong class="amount">${money(t.amount)}</strong><button class="small" onclick="pay(${transfers.indexOf(t)})">Ya pagó</button></div>`).join(''):'<div class="empty">No hay deudas pendientes. ¡Todo está saldado!</div>';
 document.getElementById('settlements').innerHTML+=done;
 let paid=Object.values(b).reduce((s,x)=>s+x.paid,0),owed=Object.values(b).reduce((s,x)=>s+x.owed,0);
 document.getElementById('settlementSummary').innerHTML=`<div class="summary-line"><span class="muted">Total de gastos</span><b>${money(total)}</b></div><div class="summary-line"><span class="muted">Total adelantado</span><b>${money(paid)}</b></div><div class="summary-line"><span class="muted">Total asignado</span><b>${money(owed)}</b></div><p class="hint">Un saldo positivo significa que esa persona debe recibir dinero; uno negativo significa que debe pagar.</p>`;
}
async function compressImage(file){return new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>{let img=new Image();img.onload=()=>{let scale=Math.min(1,1200/Math.max(img.width,img.height));let c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);resolve(c.toDataURL('image/jpeg',.72))};img.onerror=reject;img.src=r.result};r.onerror=reject;r.readAsDataURL(file)})}
function showTab(id){document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.tab===id));document.querySelectorAll('.tab-panel').forEach(x=>x.classList.toggle('hidden',x.id!==id));window.scrollTo(0,0)}
document.querySelectorAll('.tab').forEach(x=>x.addEventListener('click',()=>showTab(x.dataset.tab)));
document.querySelectorAll('.go').forEach(x=>x.addEventListener('click',()=>{showTab('expenses');setCategory(x.dataset.cat)}));
document.getElementById('expenseType').addEventListener('change',e=>{let shared=e.target.value==='shared';document.getElementById('sharedOptions').classList.toggle('hidden',!shared);document.getElementById('individualOptions').classList.toggle('hidden',shared)});
document.getElementById('splitMode').addEventListener('change',e=>{document.getElementById('customFields').classList.toggle('hidden',e.target.value!=='custom');renderCustom()});
document.getElementById('participantsChecks').addEventListener('change',renderCustom);
document.getElementById('addPerson').addEventListener('click',()=>{let input=document.getElementById('newPerson'),p=input.value.trim();if(!p)return;if(state.people.some(x=>x.toLowerCase()===p.toLowerCase()))return toast('Ese participante ya existe.');state.people.push(p);input.value='';save();toast('Participante agregado.')});
window.removePerson=raw=>{let p=decodeURIComponent(raw);if(state.people.length<=1)return toast('Debe quedar al menos una persona.');if((state.payments||[]).some(t=>t.from===p||t.to===p)||state.expenses.some(e=>e.payer===p||e.shares.some(s=>s.person===p)))return toast('No puedes quitar a alguien que ya tiene gastos registrados.');state.people=state.people.filter(x=>x!==p);save()};
function confirmTap(btn,label){if(btn.dataset.armed)return true;const old=btn.textContent;btn.dataset.armed='1';btn.textContent=label;setTimeout(()=>{delete btn.dataset.armed;btn.textContent=old},3000);return false}
window.removeExpense=(id,btn)=>{if(!confirmTap(btn,'¿Borrar?'))return;state.expenses=state.expenses.filter(e=>e.id!==id);save();toast('Gasto eliminado.')};
function clearExpenseForm(){
 ['place','description','amount'].forEach(id=>document.getElementById(id).value='');
 document.getElementById('receipt').value='';
 document.getElementById('expenseType').value='shared';
 document.getElementById('splitMode').value='equal';
 document.getElementById('sharedOptions').classList.remove('hidden');
 document.getElementById('individualOptions').classList.add('hidden');
 document.getElementById('customFields').classList.add('hidden');
 populateSelect('payer',state.people[0]);populateSelect('consumer',state.people[0]);
 setCategory('');renderPayerChips();
 document.querySelectorAll('#participantsChecks input').forEach((x,i)=>x.checked=true);
 renderCustom();
}
document.getElementById('addExpense').addEventListener('click',async()=>{
 let type=document.getElementById('expenseType').value,place=category==='other'?document.getElementById('place').value.trim():(CATS[category]?.place||''),description=document.getElementById('description').value.trim()||(category==='other'?place:CATS[category]?.desc),amount=Math.round(Number(document.getElementById('amount').value)*100)/100,payer=document.getElementById('payer').value;
 if(!category)return toast('Elige dónde gastaron.');
 if(!place)return toast('Escribe el nombre del lugar.');
 if(!Number.isFinite(amount)||amount<=0)return toast('Elige o escribe cuánto fue.');
 let shares=[];
 if(type==='shared'){
  let chosen=selectedPeople();if(!chosen.length)return toast('Selecciona quiénes comparten el gasto.');
  if(document.getElementById('splitMode').value==='equal'){let cents=Math.round(amount*100),base=Math.floor(cents/chosen.length),remainder=cents-base*chosen.length;shares=chosen.map((p,i)=>({person:p,amount:(base+(i<remainder?1:0))/100}))}
  else{shares=chosen.map(p=>({person:p,amount:Math.round(Number(document.querySelector(`[data-person="${CSS.escape(p)}"]`)?.value||0)*100)/100}));let sum=shares.reduce((s,x)=>s+x.amount,0);if(Math.round(sum*100)!==Math.round(amount*100))return toast('Las cantidades personalizadas deben sumar el total exacto.')}
 }else{shares=[{person:document.getElementById('consumer').value,amount}]}
 let receipt=null,file=document.getElementById('receipt').files[0];if(file){try{receipt=await compressImage(file)}catch{return toast('No se pudo leer la foto del ticket.')}}
 state.expenses.push({id:Date.now(),type,category,place,description,amount,payer,shares,receipt,created:new Date().toISOString()});save();
 clearExpenseForm();toast('Gasto agregado. Formulario listo para el siguiente.');
});
document.getElementById('saveTrip').addEventListener('click',()=>{state.trip=document.getElementById('tripName').value.trim()||'Trip sin nombre';save();toast('Datos del Trip guardados.')});
document.getElementById('exportData').addEventListener('click',()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='appaylater-respaldo.json';a.click();URL.revokeObjectURL(a.href)});
document.getElementById('resetData').addEventListener('click',e=>{if(!confirmTap(e.currentTarget,'Toca otra vez para borrar todo'))return;state={...defaultState,people:['Yo'],expenses:[],payments:[]};save();toast('Trip reiniciado.')});
document.getElementById('categories').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setCategory(b.dataset.cat)});
document.getElementById('gasAmounts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const custom=!b.dataset.amount,input=document.getElementById('amount');input.value=b.dataset.amount;pressed('#gasAmounts button',x=>x===b);document.getElementById('amountField').classList.toggle('hidden',!custom);if(custom)input.focus()});
document.getElementById('payerChips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.getElementById('payer').value=b.dataset.payer;renderPayerChips()});
function showToday(){document.getElementById('heroDate').textContent=new Date().toLocaleDateString('es-SV',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}
document.addEventListener('visibilitychange',showToday);setInterval(showToday,60000);
function buildTicket(state,transfers,date){
 const W=260,rows=[];
 const clean=t=>String(t).replace(/[^\x20-\x7e\xa0-\xff]/g,'').trim();
 const add=(left,right='',o={})=>rows.push({left:clean(left),right,...o});
 const mid=(t,size=9,bold=false)=>add(t,'',{center:true,size,bold});
 const line=()=>mid('-'.repeat(40));
 mid('TICKET TRIP',17,true);mid('****',11);mid((state.trip||'Nuestra salida').toUpperCase().slice(0,28),12,true);mid(date);mid('*'.repeat(30));
 add('Participantes: '+state.people.length);line();
 state.expenses.forEach(e=>{add(e.description.slice(0,28),money(e.amount));add('  pagó '+e.payer.slice(0,28))});
 line();add('TOTAL',money(state.expenses.reduce((s,e)=>s+e.amount,0)),{bold:true,size:12});line();
 mid('CUENTAS',11,true);
 const item=(t,paid)=>{add((t.from+' a '+t.to).slice(0,30),money(t.amount),{strike:paid});add(paid?'  PAGADO':'  PENDIENTE','',{bold:true})};
 (state.payments||[]).forEach(t=>item(t,true));transfers.forEach(t=>item(t,false));
 if(!transfers.length)mid('TODO SALDADO',11,true);
 line();mid('GRACIAS POR VENIR');
 const H=rows.reduce((h,r)=>h+(r.size||9)+6,0)+110;
 const esc=t=>t.replace(/[\\()]/g,'\\$&');
 let c=`0.55 g 0 0 ${W} ${H} re f 1 g 10 14 m `;
 for(let x=10;x<250;x+=12)c+=`${x+6} 8 l ${x+12} 14 l `;
 c+=`250 ${H-14} l `;
 for(let x=250;x>10;x-=12)c+=`${x-6} ${H-8} l ${x-12} ${H-14} l `;
 c+='h f 0 g 0 G\n';
 const text=(t,x,y,size,bold)=>c+=`BT /F${bold?2:1} ${size} Tf ${x.toFixed(1)} ${y} Td (${esc(t)}) Tj ET\n`;
 let y=H-28;
 rows.forEach(r=>{const size=r.size||9,w=r.left.length*size*.6;y-=size+6;
  text(r.left,r.center?(W-w)/2:22,y,size,r.bold);
  if(r.right)text(r.right,238-r.right.length*size*.6,y,size,r.bold);
  if(r.strike)c+=`22 ${y+3} m 238 ${y+3} l S\n`});
 for(let x=40,i=0;x<220;i++){const w=1+(i*7)%3;c+=`${x} 30 ${w} 34 re f\n`;x+=w+2}
 const font=n=>`<< /Type /Font /Subtype /Type1 /BaseFont /${n} /Encoding /WinAnsiEncoding >>`;
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>`,`<< /Length ${c.length} >>\nstream\n${c}endstream`,font('Courier'),font('Courier-Bold')];
 let pdf='%PDF-1.4\n';const off=objs.map((o,i)=>{const at=pdf.length;pdf+=`${i+1} 0 obj\n${o}\nendobj\n`;return at});
 const xref=pdf.length;
 pdf+=`xref\n0 7\n0000000000 65535 f \n${off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
 return Uint8Array.from(pdf,ch=>ch.charCodeAt(0));
}
window.pay=i=>{const t=lastTransfers[i];state.payments=[...(state.payments||[]),{from:t.from,to:t.to,amount:Math.round(t.amount*100)/100}];save();toast('Pago marcado.')};
window.unpay=i=>{state.payments=state.payments.filter((_,n)=>n!==i);save()};
document.getElementById('shareWhatsApp').addEventListener('click',async()=>{
 if(!state.expenses.length)return toast('Todavía no hay gastos para enviar.');
 const name=`ticket trip ${state.trip||'salida'}`.replace(/[\\/:*?"<>|]/g,'')+'.pdf';
 const file=new File([buildTicket(state,lastTransfers,new Date().toLocaleDateString('es-SV'))],name,{type:'application/pdf'});
 if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:name});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 toast('PDF descargado. Adjúntalo en WhatsApp.');
});
render();
</script>
</body>
</html>
