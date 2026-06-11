/* ═══════════════════════════════════════════════════════════════
   CONFIGURATION SUPABASE
   ═══════════════════════════════════════════════════════════════ */
const SB_URL     = 'https://ogncjpfwysswtgnjnfrn.supabase.co';
const SB_KEY     = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9nbmNqcGZ3eXNzd3RnbmpuZnJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExODExMzIsImV4cCI6MjA5Njc1NzEzMn0.AvOWdq9VaNhEuB706nZEQbkoeRWQcMo5fL6iNbfTfnw';
const sb = supabase.createClient(SB_URL, SB_KEY);

/* ═══════ ÉTAT GLOBAL ═══════════════════════════════════════════ */
let msgs = [];
let curFilter = 'all';
let deleteTarget = null;
let deleteAll = false;
let darkA = localStorage.getItem('adminTheme') === 'dark';

/* ═══════ LOGIN & LOGOUT (Supabase Auth) ════════════════════════ */
async function doLogin() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errEl = document.getElementById('lErr');

  const { data, error } = await sb.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (error) {
    if(errEl) {
      errEl.style.display = 'block';
      errEl.textContent = "Erreur : " + error.message;
    }
  } else {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('app').style.display = 'block';
    applyAdminTheme();
    loadMessages();
  }
}

async function logout() {
  await sb.auth.signOut();
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('app').style.display = 'none';
  document.getElementById('password').value = '';
}

/* ═══════ THÈME SOMBRE/CLAIR ════════════════════════════════════ */
function applyAdminTheme(){
  document.documentElement.setAttribute('data-theme', darkA ? 'dark' : 'light');
  document.getElementById('thIcon').className = darkA ? 'fas fa-sun' : 'fas fa-moon';
}
function toggleAdminTheme(){
  darkA = !darkA;
  localStorage.setItem('adminTheme', darkA ? 'dark' : 'light');
  applyAdminTheme();
}

/* ═══════ CHARGEMENT DES MESSAGES ═══════════════════════════════ */
async function loadMessages(){
  document.getElementById('msgList').innerHTML = '<div class="loading"><div class="spinner"></div><br>Chargement...</div>';
  try {
    const { data, error } = await sb.from('messages').select('*').order('created_at', { ascending: false });
    if(error) throw error;
    msgs = data || [];
    
    updateStats();
    renderList();
    const now = new Date();
    document.getElementById('lastRefresh').textContent = 'Dernière actualisation : ' + now.toLocaleTimeString('fr-FR');
  } catch(e){
    document.getElementById('msgList').innerHTML = '<div class="empty"><i class="fas fa-exclamation-triangle"></i><p>Erreur de chargement. Vérifiez votre configuration Supabase.</p></div>';
    showToast('Erreur : ' + e.message, 'err');
  }
}

/* ═══════ STATISTIQUES ══════════════════════════════════════════ */
function updateStats(){
  const total   = msgs.filter(m => !m.deleted_at).length;
  const unread  = msgs.filter(m => !m.deleted_at && !m.is_read).length;
  const replied = msgs.filter(m => !m.deleted_at && m.is_replied).length;
  const pending = msgs.filter(m => !m.deleted_at && m.is_read && !m.is_replied).length;
  
  document.getElementById('st_total').textContent   = total;
  document.getElementById('st_unread').textContent  = unread;
  document.getElementById('st_replied').textContent = replied;
  document.getElementById('st_pending').textContent = pending;
  
  const badge = document.getElementById('sbBadge');
  badge.textContent = unread;
  badge.style.display = unread > 0 ? 'inline' : 'none';
}

/* ═══════ FILTRES ═══════════════════════════════════════════════ */
function setFilter(f){
  curFilter = f;
  ['all','unread','pending','replied','trash'].forEach(k => {
    document.getElementById('fb_'+k)?.classList.toggle('on', k===f);
    document.getElementById('sb'+k.charAt(0).toUpperCase()+k.slice(1))?.classList.toggle('active', k===f);
  });
  document.getElementById('sbAll').classList.toggle('active', f==='all');
  renderList();
}

/* ═══════ AFFICHAGE DE LA LISTE ═════════════════════════════════ */
function renderList(){
  const search = document.getElementById('fSearch')?.value.toLowerCase() || '';
  
  let filtered = msgs.filter(m => {
    if (curFilter === 'trash') {
      return !!m.deleted_at; 
    } else {
      if (m.deleted_at) return false; 
      if (curFilter === 'unread')  return !m.is_read;
      if (curFilter === 'replied') return m.is_replied;
      if (curFilter === 'pending') return m.is_read && !m.is_replied;
      return true;
    }
  });

  if(search){
    filtered = filtered.filter(m =>
      m.name.toLowerCase().includes(search) ||
      m.email.toLowerCase().includes(search) ||
      (m.subject||'').toLowerCase().includes(search) ||
      m.message.toLowerCase().includes(search)
    );
  }

  const list = document.getElementById('msgList');
  if(!filtered.length){
    list.innerHTML = '<div class="empty"><i class="fas fa-inbox"></i><p>Aucun message trouvé.</p></div>';
    return;
  }

  list.innerHTML = filtered.map(m => {
    const initials = m.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    const date     = formatDate(m.created_at);
    const badgeTxt = m.deleted_at ? 'CORBEILLE' : !m.is_read ? 'NOUVEAU' : m.is_replied ? 'RÉPONDU' : 'LU';
    const badgeCls = m.deleted_at ? 'badge-read' : !m.is_read ? 'badge-new' : m.is_replied ? 'badge-rep' : 'badge-read';
    const cardCls  = m.deleted_at ? '' : !m.is_read ? 'unread' : m.is_replied ? 'replied-c' : '';
    const preview  = m.message.replace(/\n/g,' ').slice(0,70) + (m.message.length>70?'…':'');
    
    return `
    <div class="msg-card ${cardCls}" id="mc_${m.id}">
      <div class="msg-head" onclick="toggleMsg('${m.id}')">
        <div class="msg-avatar">${initials}</div>
        <div class="msg-info">
          <div class="msg-name">${esc(m.name)}</div>
          <div class="msg-email">${esc(m.email)}</div>
          <div class="msg-subj">${esc(m.subject||preview)}</div>
        </div>
        <div class="msg-meta">
          <span class="msg-date mono">${date}</span>
          <span class="badge ${badgeCls}">${badgeTxt}</span>
        </div>
      </div>
      <div class="msg-body" id="mb_${m.id}">
        <div style="padding-top:1rem">
          <div style="font-size:.78rem;color:var(--t3);margin-bottom:.4rem"><strong>Objet :</strong> ${esc(m.subject||'—')}</div>
          <div class="msg-content">${esc(m.message)}</div>
          
          <div class="msg-actions">
            ${m.deleted_at ? `
              <button class="act-btn read" onclick="restoreMsg('${m.id}')"><i class="fas fa-undo"></i>Restaurer</button>
              <button class="act-btn del" onclick="askDelete('${m.id}')"><i class="fas fa-trash"></i>Supprimer définitivement</button>
            ` : `
              <button class="act-btn reply" onclick="openReply('${m.id}')"><i class="fas fa-reply"></i>Répondre</button>
              ${m.is_read ? '' : `<button class="act-btn read" onclick="markRead('${m.id}')"><i class="fas fa-check"></i>Marquer lu</button>`}
              <a class="act-btn" style="border-color:var(--bdr2)" href="mailto:${esc(m.email)}?subject=Re: ${encodeURIComponent(m.subject||'Votre message')}">
                <i class="fas fa-external-link-alt"></i>Ouvrir email
              </a>
              <button class="act-btn del" onclick="askDelete('${m.id}')"><i class="fas fa-trash"></i>Supprimer</button>
            `}
          </div>
          <div class="reply-box" id="rb_${m.id}">
            <textarea class="reply-ta" id="rt_${m.id}" placeholder="Votre réponse…"></textarea>
            <div style="display:flex;gap:.6rem;margin-top:.5rem">
              <button class="reply-send-btn" onclick="sendReply('${m.id}')"><i class="fas fa-paper-plane"></i> Envoyer la réponse</button>
              <button class="reply-send-btn" style="background:var(--bg2);color:var(--t2)" onclick="document.getElementById('rb_${m.id}').classList.remove('open')">Annuler</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}

/* ═══════ GESTION MESSAGES (Lu, Répondre, Toggle) ═══════════════ */
async function toggleMsg(id){
  const body = document.getElementById('mb_'+id);
  const isOpen = body.classList.contains('open');
  document.querySelectorAll('.msg-body.open').forEach(b => b.classList.remove('open'));
  if(!isOpen){
    body.classList.add('open');
    const m = msgs.find(x=>String(x.id)===String(id));
    if(m && !m.is_read && !m.deleted_at) await markRead(id, true);
  }
}

async function markRead(id, silent=false){
  const m = msgs.find(x=>String(x.id)===String(id));
  if(!m || m.is_read) return;
  m.is_read = true;
  try { await sb.from('messages').update({is_read:true}).eq('id',id); } catch(e){}
  updateStats();
  const card = document.getElementById('mc_'+id);
  if(card) card.classList.remove('unread');
  if(!silent) showToast('Message marqué comme lu', 'ok');
  renderList();
}

async function markAllRead(){
  const unread = msgs.filter(m => !m.is_read && !m.deleted_at);
  if(!unread.length){ showToast('Aucun message non lu', ''); return; }
  unread.forEach(m => m.is_read = true);
  try { await sb.from('messages').update({is_read:true}).eq('is_read',false).is('deleted_at', null); } catch(e){}
  updateStats();
  renderList();
  showToast(`${unread.length} message(s) marqué(s) comme lu(s)`, 'ok');
}

function openReply(id){
  document.querySelectorAll('.reply-box.open').forEach(b=>b.classList.remove('open'));
  document.getElementById('rb_'+id).classList.add('open');
  document.getElementById('rt_'+id).focus();
}

async function sendReply(id){
  const txt = document.getElementById('rt_'+id).value.trim();
  if(!txt){ showToast('Réponse vide', 'err'); return; }
  const m = msgs.find(x=>String(x.id)===String(id));
  if(!m) return;
  m.is_replied = true;
  m.reply = txt;
  try { await sb.from('messages').update({is_replied:true, reply:txt}).eq('id',id); } catch(e){}
  const mailto = `mailto:${m.email}?subject=Re%3A%20${encodeURIComponent(m.subject||'Votre message')}&body=${encodeURIComponent(txt+'\n\n\n> ---- Message original ----\n'+m.message)}`;
  window.open(mailto, '_blank');
  document.getElementById('rb_'+id).classList.remove('open');
  updateStats();
  renderList();
  showToast('Réponse sauvegardée — email client ouvert', 'ok');
}

/* ═══════ SUPPRESSION & RESTAURATION ════════════════════════════ */
function askDelete(id){
  deleteTarget = id;
  deleteAll = false;
  document.getElementById('confirmModal').classList.add('on');
  document.getElementById('confYes').onclick = function() { doDelete(id); };
}

function confirmDeleteAll(){
  deleteAll = true;
  deleteTarget = null;
  document.getElementById('confirmModal').classList.add('on');
  document.getElementById('confYes').onclick = function() { doDelete(null); };
}

function closeConfirm(){
  document.getElementById('confirmModal').classList.remove('on');
  deleteTarget = null; 
  deleteAll = false;
}

async function doDelete(idToProcess){
  closeConfirm();
  try {
    if(deleteAll){
      if(curFilter === 'trash') {
        await sb.from('messages').delete().not('deleted_at', 'is', null);
        msgs = msgs.filter(m => !m.deleted_at);
        showToast('Corbeille vidée', 'ok');
      } else {
        const nowIso = new Date().toISOString();
        await sb.from('messages').update({ deleted_at: nowIso }).is('deleted_at', null);
        msgs.forEach(m => { if(!m.deleted_at) m.deleted_at = nowIso; });
        showToast('Tous les messages à la corbeille', 'ok');
      }
    } else {
      const m = msgs.find(x => String(x.id) === String(idToProcess));
      if(!m) return;

      if(m.deleted_at) {
        await sb.from('messages').delete().eq('id', idToProcess);
        msgs = msgs.filter(x => String(x.id) !== String(idToProcess));
        showToast('Supprimé définitivement', 'ok');
      } else {
        const nowIso = new Date().toISOString();
        await sb.from('messages').update({ deleted_at: nowIso }).eq('id', idToProcess);
        m.deleted_at = nowIso;
        showToast('Message déplacé à la corbeille', 'ok');
      }
    }
  } catch(e){ 
    showToast('Erreur lors de l\'action', 'err'); 
  }
  updateStats();
  renderList();
}

async function restoreMsg(id) {
  const m = msgs.find(x => String(x.id) === String(id));
  if(!m) return;
  try {
    await sb.from('messages').update({ deleted_at: null }).eq('id', id);
    m.deleted_at = null;
    showToast('Message restauré avec succès', 'ok');
  } catch(e) {
    showToast('Erreur lors de la restauration', 'err');
  }
  updateStats();
  renderList();
}

/* ═══════ UTILITAIRES ═══════════════════════════════════════════ */
function formatDate(str){
  const d = new Date(str);
  const today = new Date();
  const diffH = (today - d) / 3600000;
  if(diffH < 1) return 'À l\'instant';
  if(diffH < 24) return Math.floor(diffH) + 'h';
  if(diffH < 48) return 'Hier';
  return d.toLocaleDateString('fr-FR',{day:'2-digit',month:'short'});
}
function esc(s){ const d=document.createElement('div');d.textContent=s||'';return d.innerHTML; }

function showToast(msg, type){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'show ' + (type||'');
  setTimeout(()=>t.className='', 3200);
}

