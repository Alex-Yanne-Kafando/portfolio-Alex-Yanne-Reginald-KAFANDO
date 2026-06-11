/* script.js — Logique de l'application et interactions */

// Configuration de Supabase (À configurer avec tes identifiants réels)
const SB_URL = 'https://ogncjpfwysswtgnjnfrn.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9nbmNqcGZ3eXNzd3RnbmpuZnJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExODExMzIsImV4cCI6MjA5Njc1NzEzMn0.AvOWdq9VaNhEuB706nZEQbkoeRWQcMo5fL6iNbfTfnw';
let sb = null;
try { sb = supabase.createClient(SB_URL, SB_KEY); } catch(e) { console.error("Supabase introuvable", e); }

/* --- Gestion de la Langue --- */
let lang = localStorage.getItem('lang') || 'fr';

function applyLang(){
  document.documentElement.lang = lang;
  const btn = document.getElementById('btnLang');
  if(btn) btn.textContent = lang === 'fr' ? 'EN' : 'FR';
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if(T[lang][key] !== undefined) el.innerHTML = T[lang][key];
  });
  renderProjects(); 
  renderTimeline('tlExp', EXP[lang]); 
  renderTimeline('tlEdu', EDU[lang]);
  resetTyping();
}

function toggleLang(){
  lang = lang === 'fr' ? 'en' : 'fr';
  localStorage.setItem('lang', lang);
  applyLang();
}

/* --- Rendu Dynamique --- */
function renderProjects(){
  const grid = document.getElementById('projGrid');
  if(!grid) return;
  grid.innerHTML = PROJECTS[lang].map((p, i) => {
    if (p.isComing) {
      return `
      <div class="proj-card coming-soon rv" data-d="${(i % 3) + 1}">
        <div class="proj-thumb" style="background:#D1D5DB">
          <div class="proj-ico-wrap" style="color:white; font-size: 2.5rem;">
            <i class="fas fa-hourglass-half"></i>
          </div>
        </div>
        <div class="proj-body">
          <h3 class="proj-title">COMING SOON...</h3>
          <p class="proj-desc">Projet en cours de développement...</p>
        </div>
      </div>`;
    }
    return `
    <div class="proj-card rv" data-d="${(i % 3) + 1}">
      <div class="proj-thumb" style="background:${p.col}18">
        <div class="proj-ico-wrap" style="background:${p.col}22;color:${p.col}">
          <i class="${p.ic}"></i>
        </div>
      </div>
      <div class="proj-body">
        <div class="proj-num mono">${p.n}</div>
        <h3 class="proj-title">${p.title}</h3>
        <p class="proj-desc">${p.desc}</p>
        <div class="proj-tags">${p.tags.map(t => `<span class="ptag">${t}</span>`).join('')}</div>
      </div>
    </div>`;
  }).join('');
  bindReveal();
}

function renderTimeline(id, data){
  const container = document.getElementById(id);
  if(!container) return;
  container.innerHTML = data.map(d => `
    <div class="tl-item rv">
      <div class="tl-dot"></div>
      <div class="tl-period mono">${d.p}</div>
      <h4 class="tl-title">${d.t}</h4>
      <div class="tl-org">${d.o}</div>
      <ul class="tl-desc">${d.li.map(l => `<li>${l}</li>`).join('')}</ul>
      <div class="tl-tags">${d.tags.map(t => `<span class="stag">${t}</span>`).join('')}</div>
    </div>`).join('');
  bindReveal();
}

/* --- Thème Sombre / Clair --- */
let dark = localStorage.getItem('theme') === 'dark';

function applyTheme(){
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  const btn = document.getElementById('btnTheme');
  if(!btn) return;
  const ico = btn.querySelector('i');
  if(ico){
    ico.className = dark ? 'fas fa-sun' : 'fas fa-moon';
  }
  btn.setAttribute('title', dark ? 'Passer en mode clair' : 'Passer en mode sombre');
  btn.setAttribute('aria-label', dark ? 'Passer en mode clair' : 'Passer en mode sombre');
}

function toggleTheme(){
  dark = !dark;
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  applyTheme();
}

/* --- Curseur Personnalisé --- */
const ring = document.getElementById('cRing');
const dot = document.getElementById('cDot');
let mx = 0, my = 0, rx = 0, ry = 0;

if(ring && dot) {
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    const over = document.elementsFromPoint(mx, my).some(
      el => el.matches('a,button,.proj-card,.stag,.clink,.cert-card,.tag,.stat-card')
    );
    ring.classList.toggle('hov', over);
  });
  document.addEventListener('mousedown', () => ring.classList.add('click'));
  document.addEventListener('mouseup', () => ring.classList.remove('click'));
  document.addEventListener('mouseleave', () => { ring.style.opacity = '0'; dot.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { ring.style.opacity = '1'; dot.style.opacity = '1'; });
  
  (function cursorLoop(){
    rx += (mx - rx) * .13; ry += (my - ry) * .13;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(cursorLoop);
  })();
}

/* --- Effet Parallaxe Hero --- */
const hero = document.getElementById('hero');
if(hero) {
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    const xo = (e.clientX - r.left) / r.width - .5;
    const yo = (e.clientY - r.top) / r.height - .5;
    const hg1 = document.getElementById('hg1');
    const pl = document.getElementById('pxLayer');
    if(hg1) hg1.style.transform = `translate(${xo * 25}px,${yo * 18}px)`;
    if(pl) pl.style.transform = `translate(${xo * 18}px,${yo * 14}px)`;
  });
}

/* --- Navigation & Scroll Sync --- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if(nav) nav.classList.toggle('scrolled', window.scrollY > 55);
  let act = '';
  document.querySelectorAll('section[id]').forEach(s => {
    const r = s.getBoundingClientRect();
    if(r.top <= 110 && r.bottom > 110) act = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + act);
  });
}, {passive: true});

/* --- Scroll Reveal Animations --- */
function bindReveal(){
  const els = document.querySelectorAll('.rv:not(.on),.rvl:not(.on),.rvr:not(.on)');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.classList.add('on'); obs.unobserve(e.target); }
    });
  }, {threshold: .1});
  els.forEach(el => obs.observe(el));
}

/* --- Compteur de Stats Animé --- */
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(!e.isIntersecting) return;
    const n = e.target.querySelector('.stat-n');
    if(!n) return;
    const tgt = parseInt(n.getAttribute('data-target') || '0');
    const suf = n.getAttribute('data-suf') || '';
    if(isNaN(tgt) || !tgt){ statsObs.unobserve(e.target); return; }
    const start = performance.now();
    const dur = 1700;
    (function tick(now){
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      n.textContent = Math.floor(ease * tgt) + (p < 1 ? '' : suf);
      if(p < 1) requestAnimationFrame(tick);
    })(start);
    statsObs.unobserve(e.target);
  });
}, {threshold: .5});
document.querySelectorAll('.stat-card').forEach(c => statsObs.observe(c));

/* --- Effet d'Écriture (Typewriter) --- */
let ri = 0, di = 0, rt = '', dt = '', rTyping = true, dTyping = true, rTmr, dTmr;

function resetTyping(){
  clearTimeout(rTmr); clearTimeout(dTmr);
  ri = 0; di = 0; rt = ''; dt = ''; rTyping = true; dTyping = true;
  const re = document.getElementById('typedRole');
  const de = document.getElementById('typedDesc');
  if(re) re.textContent = ''; if(de) de.textContent = '';
  typeRole(); dTmr = setTimeout(typeDesc, 900);
}

function typeRole(){
  const el = document.getElementById('typedRole'); if(!el) return;
  const roles = ROLES[lang], target = roles[ri % roles.length];
  if(rTyping){
    if(rt.length < target.length){ rt += target[rt.length]; el.textContent = rt; rTmr = setTimeout(typeRole, 55 + Math.random() * 40); }
    else{ rTyping = false; rTmr = setTimeout(typeRole, 2400); }
  } else {
    if(rt.length > 0){ rt = rt.slice(0, -1); el.textContent = rt; rTmr = setTimeout(typeRole, 28); }
    else{ rTyping = true; ri++; rTmr = setTimeout(typeRole, 380); }
  }
}

function typeDesc(){
  const el = document.getElementById('typedDesc'); if(!el) return;
  const descs = DESCS[lang], target = descs[di % descs.length];
  if(dTyping){
    if(dt.length < target.length){ dt += target[dt.length]; el.textContent = dt; dTmr = setTimeout(typeDesc, 70 + Math.random() * 55); }
    else{ dTyping = false; dTmr = setTimeout(typeDesc, 2600); }
  } else {
    if(dt.length > 0){ dt = dt.slice(0, -1); el.textContent = dt; dTmr = setTimeout(typeDesc, 35); }
    else{ dTyping = true; di++; dTmr = setTimeout(typeDesc, 320); }
  }
}

/* --- Menu Mobile --- */
function openMob(){ 
  const mm = document.getElementById('mobileMenu');
  const mo = document.getElementById('mOverlay');
  if(mm) mm.classList.add('open'); 
  if(mo) mo.classList.add('on'); 
}
function closeMob(){ 
  const mm = document.getElementById('mobileMenu');
  const mo = document.getElementById('mOverlay');
  if(mm) mm.classList.remove('open'); 
  if(mo) mo.classList.remove('on'); 
}

/* --- Gestion du Formulaire de Contact --- */
/* ══════ CONTACT FORM (Supabase + Web3Forms) ═══════════════════════════════════════════ */
async function sendMsg(e){
  e.preventDefault();
  const btn = document.getElementById('fBtn');
  const err = document.getElementById('formErr');
  btn.disabled = true; 
  err.style.display = 'none';
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
  
  // 1. Récupération des données du formulaire
  const firstName = document.getElementById('f_fn').value;
  const lastName = document.getElementById('f_ln').value;
  const email = document.getElementById('f_em').value;
  const subject = document.getElementById('f_sb').value;
  const message = document.getElementById('f_tx').value;

  const data = {
    name: firstName + ' ' + lastName,
    email: email,
    subject: subject,
    message: message,
  };
  
  try {
    // 2. Envoi simultané à Supabase (pour la page admin)
    if (sb && SB_URL !== 'YOUR_SUPABASE_URL') {
      const { error } = await sb.from('messages').insert([data]);
      if (error) throw error;
    } else {
      await new Promise(r => setTimeout(r, 500)); // Mode démo
    }

    // 3. Envoi de la notification par e-mail via Web3Forms
    const w3fKey = 'c1caa1b6-7007-45b7-bf47-ce19090a0f82'; 
    
    // Si la clé existe, on envoie l'email
    if (w3fKey) {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: w3fKey,
          from_name: "Portfolio - " + firstName + " " + lastName,
          subject: subject || "Nouveau message du Portfolio",
          name: firstName + " " + lastName,
          email: email,
          message: message
        })
      });
    }

    // 4. Affichage du succès
    document.getElementById('cForm').style.display = 'none';
    document.getElementById('formOk').style.display = 'block';
  } catch (er) {
    err.style.display = 'block';
    btn.disabled = false;
    btn.innerHTML = `<i class="fas fa-paper-plane"></i> <span>${T[lang].f_send}</span>`;
  }
}

/* --- Initialisation Globale --- */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  applyLang();
  bindReveal();
  resetTyping();

  // Gestion propre des ancres de liens
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if(!href || href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if(target){
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      closeMob();
    });
  });
});