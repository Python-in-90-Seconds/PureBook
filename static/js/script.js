function setCookie(name, value, days=365){
  const d=new Date(); d.setTime(d.getTime()+ (days*24*60*60*1000));
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${d.toUTCString()}; path=/; SameSite=Lax`;
}
function getCookie(name){
  return document.cookie.split('; ').find(row=>row.startsWith(name+'='))?.split('=')[1] ? decodeURIComponent(document.cookie.split('; ').find(row=>row.startsWith(name+'='))?.split('=')[1]) : null;
}
const tt = {};
const t = {
  en:{
    "nav-home":"Home",
    "nav-works":"About me",
    "nav-support":"Support",
    "cta-start":"Start Reading",
    "about-title":"About the Author",
    "about-text":"Bio and philosophy of writing will be here.",
    "works-title":"Works",
    "chapter-title":"Chapters",
    "works-text":"some samples",
    "chapter-text":"A working page",
    "scroll":"Scroll",
    "nex":"Next",
    "pre":"Previous"
  },
  fa:{
    "nav-home":"خانه",
    "nav-works":"درباره من",
    "nav-support":"حمایت مالی",
    "cta-start":"شروع مطالعه",
    "about-title":"درباره نویسنده",
    "about-text":"نمونه درباره.",
    "works-title":"آثار",
    "chapter-title":"چپتر ها",
    "works-text":"نمونه ایکون ها.",
    "chapter-text":"لینکی که کار میکند",
    "scroll":"اسکرول",
    "nex":"بعدی",
    "pre":"قبلی"
  }
};
const bookk = document.getElementById("bookContent");
const donate = document.getElementById("buttonArea");
function applyLang(lang){
  if (tt && bookk) {bookk.innerHTML = tt[lang]}
  if (donate) {
    if (lang === 'fa') {
      donate.innerHTML = `
        <button class="btn"><a href="">Zarinpal</a></button>
      `;
    }
    else {
      donate.innerHTML = `
        <button class="btn"><a href="">PayPal</a></button>
        <button class="btn"><a href="">USDT</a></button>
      `;
    }
  }
  document.body.dir = (lang==='fa') ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-key]').forEach(el=>{
    const key = el.getAttribute('data-key');
    const raw = t[lang][key] ?? '';
    if(el.id === 'welcomeTitle'){ el.innerHTML = raw; }
    else { el.textContent = raw; }
  });
}
function setLang(lang){
  setCookie('lang', lang);
  applyLang(lang);
  document.getElementById('langModal')?.classList.remove('show');
}

(function initLang(){
  const saved = getCookie('lang');
  if(!saved){ document.getElementById('langModal').classList.add('show'); }
  applyLang(saved || 'en');
  document.querySelectorAll('#langModal [data-lang]').forEach(b=>{
    b.addEventListener('click', ()=> setLang(b.dataset.lang));
  });
})();

document.getElementById('langToggle').addEventListener('click', ()=>{
  const current = getCookie('lang') || 'en';
  setLang(current==='en' ? 'fa' : 'en');
});
const nav = document.getElementById('navbar');
document.getElementById('hideNav').addEventListener('click', ()=>{
  nav.classList.toggle('hidden');
});
if (window.innerWidth <= 768) {
  nav.classList.toggle('hidden');
}
document.querySelectorAll('[data-pay]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const method = btn.dataset.pay;
    setCookie('paypref', method);
    btn.classList.add('btn-accent');
    setTimeout(()=>btn.classList.remove('btn-accent'), 600);
  });
});

const audio = document.getElementById('bgm');
audio.innerHTML = `<source src="static/audio/lofi/lofi${Math.ceil(Math.random() * 3)}.mp3" type="audio/mpeg">`;
const musicToggle = document.getElementById('musicToggle');
let musicOn = false;
musicToggle.addEventListener('click', async ()=>{
  try{
    if(!musicOn){ audio.play(); musicOn=true; musicToggle.textContent='♫⏸'; }
    else{ audio.pause(); musicOn=false; musicToggle.textContent='♫'; audio.src = `static/audio/lofi/lofi${Math.ceil(Math.random() * 7)}.mp3`; audio.load(); }
  }catch(e){ console.warn('Audio play blocked until user gesture', e); }
});

const layers = document.querySelectorAll('.layer');
function parallaxPointer(e){
  const cx = window.innerWidth/2, cy = window.innerHeight/2;
  const dx = (e.clientX - cx)/cx; // -1..1
  const dy = (e.clientY - cy)/cy;
  layers.forEach(L=>{
    const d = parseFloat(L.dataset.depth || 0.2);
    L.style.transform = `translate(${dx * d * 25}px, ${dy * d * 18}px) scale(1.03)`;
  });
}
window.addEventListener('mousemove', parallaxPointer, {passive:true});
window.addEventListener('scroll', ()=>{
  const s = window.scrollY;
  layers.forEach(L=>{
    const d = parseFloat(L.dataset.depth || 0.2);
    L.style.transform = `translateY(${s * d * -0.08}px)`;
  });
},{passive:true});

const geo = document.getElementById('geo-tri');
if (geo) {
let imglist = [];
for (let i = 1; i < 23; i++) {
  const img = document.createElement('img');
  img.src = `static/img/triangles/${i}.png`;
  img.className = 'geoo';
  imglist.push(img);
}
let num = 21;
geo.innerHTML = '';
geo.appendChild(imglist[num])
geo.addEventListener('click', () => {
  if (num === 1) {
    geo.remove();
  }
  num--;
  geo.innerHTML = '';
  geo.appendChild(imglist[num])
});
}

let fontSize = 18;

function adjustFontSize(delta) {
  fontSize += delta;
  bookk.style.fontSize = fontSize + "px";
}
function switchFont(type) {
  const body = document.body;
  body.classList.remove("serif", "sans", "nazanin");
  if (type === "serif") body.style.fontFamily = "Literata, serif";
  if (type === "sans") body.style.fontFamily = "Arial, sans-serif";
  if (type === "nazanin") body.classList.add("nazanin");
}

const paper = document.getElementById('paper');

function setTheme(theme) {
  const body = document.body;
  body.classList.remove("light", "dark");
  paper.classList.remove("light", "dark");
  body.classList.add(theme);
  paper.classList.add(theme);
}

(function(){
  if(!document.body.classList.contains('reading-page')) return;

  const follower = document.getElementById('cursorFollower');
  if (follower){
    let tx = 0, ty = 0, fx = 0, fy = 0;
    const R = 180;
    document.addEventListener('mousemove', (e)=>{ tx = e.clientX; ty = e.clientY; });
    function tick(){
      fx += (tx - fx) * 0.12;
      fy += (ty - fy) * 0.12;
      follower.style.transform = `translate(${fx - R}px, ${fy - R}px)`;
      requestAnimationFrame(tick);
    }
    tick();
  }

  const content = document.getElementById('bookContent');
  if(!content) return;

  let fs = 19;
  let lh = 1.8;
  let ws = 0;
  let cols = 1;
  let justify = false;

  function apply(){
    content.style.setProperty('--fs', fs + 'px');
    content.style.setProperty('--lh', lh);
    content.style.setProperty('--ws', ws + 'px');
    content.style.setProperty('--cols', cols);
    content.style.setProperty('--align', justify ? 'justify' : 'left');
  }
  apply();

  function clamp(n, lo, hi){ return Math.max(lo, Math.min(hi, n)); }

  document.getElementById('readerControls')?.addEventListener('click', (e)=>{
    const b = e.target.closest('button'); if(!b) return;
    const act = b.dataset.action || '';

    if(act === 'fs+') { fs = clamp(fs + 2, 12, 36); apply(); }
    if(act === 'fs-') { fs = clamp(fs - 2, 12, 36); apply(); }

    if(act === 'lh+') { lh = clamp(parseFloat((lh + 0.1).toFixed(1)), 1.2, 2.4); apply(); }
    if(act === 'lh-') { lh = clamp(parseFloat((lh - 0.1).toFixed(1)), 1.2, 2.4); apply(); }

    if(act === 'ws+') { ws = clamp(ws + 1, 0, 12); apply(); }
    if(act === 'ws-') { ws = clamp(ws - 1, 0, 12); apply(); }

    if(act === 'justify'){ justify = !justify; apply(); }

    if(act === 'cols'){ cols = (cols === 1 ? 2 : 1); apply(); }

    if(act.startsWith('font:')){
      const which = act.split(':')[1];
      document.body.classList.remove('vazirmatn');
      if(which === 'vazirmatn'){ document.body.classList.add('vazirmatn'); }
    }

    if(act.startsWith('theme:')){
      const theme = act.split(':')[1];
      document.body.classList.remove('light','dark');
      document.body.classList.add(theme);
    }
  });

  const lang = (document.cookie.split('; ').find(r=>r.startsWith('lang='))||'').split('=')[1] || 'en';
  if(lang === 'fa'){
    document.body.dir = 'rtl';
    document.body.classList.add('vazirmatn');
    justify = true; apply();
  }
})();

const btn = document.querySelector('.hamburger');
const backdrop = document.querySelector('.backdrop');

function setOpen(isOpen) {
  btn.setAttribute('aria-expanded', String(isOpen));
  btn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open nav');

  if (isOpen) {
    nav.hidden = false;
    requestAnimationFrame(() => nav.classList.add('open'));
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add('show'));
    document.body.classList.add('no-scroll');

    const firstLink = nav.querySelector('a');
    if (firstLink) firstLink.focus({ preventScroll: true });
  } else {
    nav.classList.remove('open');
    backdrop.classList.remove('show');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { nav.hidden = true; backdrop.hidden = true; }, 300);
    btn.focus({ preventScroll: true });
  }
}

backdrop.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') === 'false'));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setOpen(false);
});

const mq = window.matchMedia('(min-width: 768px)');
mq.addEventListener('change', (e) => { if (e.matches) setOpen(false); });
if (document.getElementById('pagination')) {
let currentPage = 1;
const totalPages = 10;
function changePage(num) {
  currentPage = num;
  renderPagination(totalPages, currentPage);
}
function renderPagination(total, current) {
  fetch(`static/chapters/${current}.en`).then(res => res.text()).then(data => {tt['en'] = data}).then(res => applyLang(getCookie('lang') || 'en'));
  fetch(`static/chapters/${current}.fa`).then(res => res.text()).then(data => {tt['fa'] = data}).then(res => applyLang(getCookie('lang') || 'en'));
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";
  function addPage(num, text = num) {
    const li = document.createElement("li");
    li.innerHTML = `<a onclick="changePage(${text})">${text}</a>`;
    if (num === current) li.classList.add("active");
    li.addEventListener("click", () => {
      if (num !== current) {
        currentPage = num;
        renderPagination(totalPages, currentPage);
      }
    });
    pagination.appendChild(li);
  }

  if (current > 3) {
    addPage(1);
    if (current > 4) {
      const dots = document.createElement("li");
      dots.innerHTML = `<a href="#">...</a>`;
      dots.classList.add("disabled");
      pagination.appendChild(dots);
    }
  }

  for (let i = current - 2; i <= current + 2; i++) {
    if (i > 0 && i <= total) addPage(i);
  }

  if (current < total - 2) {
    if (current < total - 3) {
      const dots = document.createElement("li");
      dots.innerHTML = `<a href="#">...</a>`;
      dots.classList.add("disabled");
      pagination.appendChild(dots);
    }
    addPage(total);
  }
}

renderPagination(totalPages, currentPage);
}