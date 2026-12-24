/* 字兽 as a Home Screen app: offline copy, updates, install help and backups */
(function(){
'use strict';
const H=window.HB; if(!H) return;
const {esc}=H, DAY=864e5, WEEK=7*DAY;
const standalone=()=>!!(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches));
let framed=false; try{framed=window.top!==window}catch(e){framed=true}
const hosted=!framed&&/^https?:$/.test(location.protocol)&&!/claude/i.test(location.hostname);
const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let reg=null, waiting=null, prompt=null, offline=false;

/* ---------- offline copy and updates ---------- */
if(hosted&&'serviceWorker' in navigator){
  const had=!!navigator.serviceWorker.controller; let reloading=false;
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{ reg=r;
    const ready=w=>{ waiting=w; redraw(); };
    if(r.waiting&&navigator.serviceWorker.controller) ready(r.waiting);
    r.addEventListener('updatefound',()=>{ const w=r.installing; if(w) w.addEventListener('statechange',()=>{ if(w.state==='installed'&&navigator.serviceWorker.controller) ready(w); }); });
  }).catch(()=>{});
  navigator.serviceWorker.ready.then(()=>{ offline=true; redraw('more'); });
  navigator.serviceWorker.addEventListener('controllerchange',()=>{ if(had&&waiting&&!reloading){ reloading=true; location.reload(); } });
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&reg) reg.update().catch(()=>{}); });
}
/* ask the browser not to clear our saved data */
try{ if(hosted&&navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{}); }catch(e){}
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); prompt=e; redraw('more'); });
window.addEventListener('appinstalled',()=>{ prompt=null; H.toast('字兽 is on your Home Screen!'); redraw('more'); });
function redraw(only){ const s=H.screen; if(document.querySelector('#modal .box')) return; if(only?s===only:(s==='camp'||s==='more')) H.render(); }
function appUpdate(){ if(waiting) waiting.postMessage('update'); else location.reload(); }
async function appInstall(){ if(!prompt) return; const p=prompt; prompt=null; p.prompt(); try{await p.userChoice}catch(e){} redraw('more'); }

/* ---------- backups ---------- */
const beasts=()=>Object.keys(H.S.team).length;
function last(){ return H.S.backup&&H.S.backup.t||0; }
function due(){ const S=H.S, b=S.backup||{}; if(beasts()<5||(b.later||0)>Date.now()) return false; return Date.now()-(b.t||S.created||0)>(b.t?WEEK:2*DAY); }
function when(){ const t=last(); if(!t) return 'never'; const d=Math.floor((H.dayStart()-t)/DAY)+1; return d<=0?'today':d===1?'yesterday':d+' days ago'; }
function mark(how){ H.S.backup={t:Date.now(),n:beasts(),how}; H.save(); }
const stamp=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let codeNow='';
async function backup(){ codeNow=await H.encode(H.S);
  H.modal(`<h2>Back up progress</h2><p>This saves <b>${beasts()} beasts</b> and everything else in one small file. If this ${ios?'iPad':'device'} loses the game, load the file to bring it all back.</p>
   <button class="btn gold big" onclick="G.backupFile()">Save the backup file ›</button>
   <p class="small muted" style="margin:8px 0 14px">${ios?'Choose “Save to Files”, or send it to yourself by email or message.':'Keep it somewhere safe, such as your email or cloud drive.'}</p>
   <div class="row"><button class="btn light" onclick="G.backupCopy()">Copy as a code instead</button><button class="btn light" onclick="G.close()">Close</button></div><p class="small muted" style="margin:12px 0 0">Last backup: ${when()}</p>`); }
async function backupFile(){ const name=`hanzi-beasts-backup-${stamp()}.txt`, f=new File([codeNow],name,{type:'text/plain'});
  if((ios||standalone())&&navigator.canShare&&navigator.canShare({files:[f]})){ try{ await navigator.share({files:[f],title:'字兽 backup'}); done(); }catch(e){ if(e&&e.name!=='AbortError') H.toast('Sharing did not work. Use the code instead.'); } return; }
  try{ const a=document.createElement('a'); a.href=URL.createObjectURL(f); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000); done(); }catch(e){ H.toast('Use the code instead.'); } }
function done(){ mark('file'); H.close(); H.render(); H.toast('Backed up! Keep that file safe.'); }
function backupCopy(){ H.modal(`<h2>Your save code</h2><p class="muted small">Copy all of it and paste it into a note or an email to yourself.</p><textarea id="sc" readonly class="codebox">${esc(codeNow)}</textarea><div class="row" style="margin-top:8px"><button class="btn gold" onclick="G.backupCopied()">Copy</button><button class="btn light" onclick="G.close();G.render()">Close</button></div>`); }
async function backupCopied(){ const t=H.$('#sc'); let ok=false; try{ await navigator.clipboard.writeText(t.value); ok=true; }catch(e){ t.focus(); t.select(); try{ok=document.execCommand('copy')}catch(x){} } if(ok){ mark('code'); H.toast('Copied! Now paste it somewhere safe.'); } else H.toast('Hold the code, then choose Select All and Copy'); }
function backupLater(){ H.S.backup=Object.assign({},H.S.backup,{later:Date.now()+2*DAY}); H.save(); H.render(); }
/* loading */
function restore(){ H.modal(`<h2>Bring back my progress</h2>${beasts()?`<p>This replaces the <b>${beasts()} beasts</b> on this device.</p>`:''}
   <label class="btn gold big filebtn">Choose the backup file ›<input type="file" accept=".txt,text/plain" onchange="G.restoreFile(this)"></label>
   <p class="small muted" style="margin:14px 0 6px">Or paste a save code:</p><textarea id="sci" class="codebox"></textarea>
   <div class="row" style="margin-top:8px"><button class="btn" onclick="G.doImport()">Load the code</button><button class="btn light" onclick="G.close()">Cancel</button></div>`); }
async function restoreFile(i){ const f=i.files&&i.files[0]; if(!f) return; try{ H.$('#sci').value=(await f.text()).trim(); window.G.doImport(); }catch(e){ H.toast('That file could not be read.'); } }

/* ---------- cards ---------- */
window.HB_APPCAMP=()=>{ if(waiting) return `<div class="appcard"><div><b>A new version is ready</b><span>It takes a second. Your progress stays.</span></div><button class="btn small gold" onclick="G.appUpdate()">Update</button></div>`;
  if(due()) return `<div class="appcard"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 14q0-4 4-4h9l4 5h15q4 0 4 4v17q0 4-4 4H10q-4 0-4-4z" fill="#ffd23f" stroke="#2d3142" stroke-width="3" stroke-linejoin="round"/><path d="M24 21v11m-5-5 5 5 5-5" fill="none" stroke="#2d3142" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>Keep your ${beasts()} beasts safe</b><span>Ask a grown-up to help you back up.</span></div><div class="row"><button class="btn small gold" onclick="G.backup()">Back up</button><button class="btn small light" onclick="G.backupLater()">Later</button></div></div>`; return ''; };
const shareIcon='<svg viewBox="0 0 24 24" width="22" height="22" style="vertical-align:-5px" aria-label="Share"><path d="M12 3v12M8 6.500 12 2.800l4 3.700M7 10H5v11h14V10h-2" fill="none" stroke="#2f6fe0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
window.HB_APPSETTINGS=()=>{ const inApp=standalone();
  const inst=inApp?`<p><b class="okline">✓ Running as an app</b></p><p>${offline?'<b class="okline">✓ Ready to play without internet</b>':'<span class="muted">Saving a copy for offline play… keep the internet on for a moment.</span>'}</p>`
   :!hosted?`<p class="muted">To install 字兽 or play without internet, open it from your own GitHub Pages link.</p>`
   :prompt?`<p>Give 字兽 its own icon, full screen, no internet needed.</p><button class="btn gold" onclick="G.appInstall()">Install 字兽 ›</button>`
   :ios?`<ol class="steps"><li><b>Back up first.</b> The app starts with its own empty save.<br><button class="btn small light" onclick="G.backup()">Back up progress</button></li><li>In <b>Safari</b>, tap Share ${shareIcon}, then <b>Add to Home Screen</b>.</li><li>Open the new 字兽 icon and tap <b>I have a backup</b>.</li></ol>${offline?'':'<p class="small muted">Keep the internet on the first time you open it.</p>'}`
   :`<p class="muted">In Chrome or Edge, use the install button at the right of the address bar.</p>${offline?'<p><b class="okline">✓ Ready to play without internet</b></p>':''}`;
  return `<div class="card"><h2>Home Screen app</h2>${waiting?`<p><b>A new version is ready.</b></p><button class="btn gold" onclick="G.appUpdate()">Update now</button>`:''}${inst}</div>
  <div class="card"><h2>Back up progress</h2><p class="muted">Last backup: <b>${when()}</b>. Once a week is enough. Camp will remind you.</p><div class="row"><button class="btn ${due()?'gold':'light'}" onclick="G.backup()">Back up now</button><button class="btn light" onclick="G.restore()">Load a backup</button></div></div>`; };
Object.assign(window.G,{appUpdate,appInstall,backup,backupFile,backupCopy,backupCopied,backupLater,restore,restoreFile,exportSave:backup,importSave:restore});
H.render();
})();
