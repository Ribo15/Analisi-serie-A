/* BetWallet public demo v2: read-only, local-only, resettable sample data.
 * Must be loaded AFTER the Serie A data modules and BEFORE app.js.
 * No cloud/auth modules may be loaded by beta/index.html.
 */
(function () {
  'use strict';
  if (!location.pathname.replace(/\/+$/, '/').endsWith('/beta/')) return;
  const D = window.SERIE_A_DATA;
  if (!D || !Array.isArray(D.calendar)) throw Error('BetWallet demo: no calendar');

  // Use the fixture already in the official G14 fixture list. Only the visitor's
  // in-memory copy changes; the real Serie A calendar and Supabase never change.
  const fixture = D.calendar.find(f => f.home === 'Bologna' && f.away === 'Roma' && Number(f.round) === 14);
  if (!fixture) throw Error('BetWallet demo: Bologna–Roma G14 fixture missing');

  const startKey = 'betwallet.beta.v2.session-kickoff';
  let at;
  try {
    const saved = Number(sessionStorage.getItem(startKey));
    at = Number.isFinite(saved) && saved > Date.now() - 10 * 60000 && saved < Date.now() + 40 * 60000
      ? saved : Date.now() + 30 * 60000;
    sessionStorage.setItem(startKey, String(at));
  } catch (_) {
    at = Date.now() + 30 * 60000;
  }
  const kickoff = new Date(at);
  const two = n => String(n).padStart(2, '0');
  fixture.date = [kickoff.getFullYear(), two(kickoff.getMonth()+1), two(kickoff.getDate())].join('-');
  fixture.time = two(kickoff.getHours()) + ':' + two(kickoff.getMinutes());
  fixture.demo = true;
  fixture.status = 'UPCOMING';

  const date = [new Date().getFullYear(),two(new Date().getMonth()+1),two(new Date().getDate())].join('-');
  const simulated = Object.freeze([
    {id: 91000001,round:14,date,type:'topup',description:'Ricarica dimostrativa',amount:100,status:null,payout:0,source:'demo'},
    {id: 91000002,round:14,date,type:'bet',description:'Roma • schedina dimostrativa (quota 4,00)',amount:10,status:'open',payout:0,
     combinedOdds:4,potentialPayout:40,source:'demo',
     selections:[{id:'roma-demo',home:'Bologna',away:'Roma',market:'2',odds:4}]}
  ]);
  const wallet = JSON.stringify(simulated);
  const originalGet = Storage.prototype.getItem;
  const originalSet = Storage.prototype.setItem;
  const originalRemove = Storage.prototype.removeItem;
  const demoKeys = new Set([
    'serieADataLab.wallet.v3','serieADataLab.wallet.v2',
    'serieADataLab.slip.v1','serieADataLab.ideas.v1'
  ]);
  Storage.prototype.getItem = function(key) {
    if (this === localStorage && demoKeys.has(String(key)))
      return String(key) === 'serieADataLab.wallet.v3' ? wallet : '[]';
    return originalGet.apply(this, arguments);
  };
  Storage.prototype.setItem = function(key) {
    if (this === localStorage && demoKeys.has(String(key))) return;
    return originalSet.apply(this, arguments);
  };
  Storage.prototype.removeItem = function(key) {
    if (this === localStorage && demoKeys.has(String(key))) return;
    return originalRemove.apply(this, arguments);
  };
  // Explicit demo marker; protects cross-origin/privileged workflows from being
  // mistaken for real account operations.
  window.BETWALLET_DEMO = Object.freeze({readOnly:true,market:'2',stake:10,potential:40,fixture:'Bologna – Roma'});

  function decorate() {
    document.body.classList.add('bw-demo-readonly');
    const bar=document.querySelector('.bw-toolbar');
    if(bar && !document.getElementById('bwDemoBanner')){
      const el=document.createElement('div');
      el.id='bwDemoBanner';
      el.setAttribute('role','note');
      el.innerHTML='<strong>VERSIONE DEMO · SOLA LETTURA</strong><span>Portafoglio simulato · Roma: 10 € giocati, 40 € potenziali · calcio d’inizio simulato fra 30 minuti all’apertura</span><small>Nessun accesso al tuo archivio reale. Orario dimostrativo, non ufficiale.</small>';
      bar.after(el);
    }
    const slot=document.querySelector('.bw-account-slot');
    if(slot && !slot.querySelector('.bw-demo-guest'))
      slot.innerHTML='<div class="bw-demo-guest">VISITATORE · DEMO</div>';
    const nav=document.querySelector('.main-nav .nav-btn[data-page="wallet"]');
    if(nav)nav.click();
  }

  // Read only: block local write controls while keeping navigation, selections,
  // links to game data, card expansion and detailed statistics usable.
  const forbidden = '#walletForm, #walletClear, .delete-move, #playSlip, #addSelectedToSlip, #clearSlip, #clearIdeas, '+
    '[data-slip-result], .bw-direct-pick, .official-principal-card, [data-idea-action], '+
    '[data-official-market], [data-market][data-conf], .slip-remove, .idea-remove, '+
    '#bwTriggerLineups, #bw-auth-toggle, #bw-auth-login, #bw-auth-signup, #bw-auth-signout';
  document.addEventListener('click',e=>{
    if(e.target.closest(forbidden)){
      e.preventDefault(); e.stopImmediatePropagation();
    }
  },true);
  document.addEventListener('submit',e=>{
    if(e.target.closest('#walletForm,#bw-auth-form')){
      e.preventDefault();e.stopImmediatePropagation();
    }
  },true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',decorate,{once:true});
  else decorate();
})();