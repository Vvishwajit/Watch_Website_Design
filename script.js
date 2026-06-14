// Header scroll state
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 24) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// -------- Mega menu (desktop "Collection") --------
const collectionTrigger = document.getElementById('collectionTrigger');
const mega = document.getElementById('mega-collection');

function closeMega() {
  mega.classList.remove('show');
  collectionTrigger.setAttribute('aria-expanded', 'false');
}
function openMega() {
  mega.classList.add('show');
  collectionTrigger.setAttribute('aria-expanded', 'true');
}

// Toggle on click
collectionTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  if (mega.classList.contains('show')) closeMega();
  else {
    openMega();
  }
});

// Close on outside click / escape
document.addEventListener('click', (e) => {
  if (!mega.contains(e.target) && e.target !== collectionTrigger) {
    closeMega();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMega();
});

// -------- Mobile menu --------
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');
const mobileCollectionTrigger = document.getElementById('mobileCollectionTrigger');
const mobileMega = document.getElementById('mobileMega');

function openMobile() {
  mobileMenu.classList.add('show');
  hamburger.setAttribute('aria-expanded', 'true');
  mobileMenu.setAttribute('aria-hidden', 'false');
}
function closeMobile() {
  mobileMenu.classList.remove('show');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
}
hamburger.addEventListener('click', openMobile);
mobileClose.addEventListener('click', closeMobile);
mobileMenu.addEventListener('click', (e) => {
  if (e.target === mobileMenu) closeMobile(); // click backdrop to close
});

// Mobile "Collection" accordion
mobileCollectionTrigger.addEventListener('click', () => {
  const open = mobileMega.classList.toggle('show');
  mobileCollectionTrigger.setAttribute('aria-expanded', String(open));
});

// Close mobile when navigating via links
document.querySelectorAll('.mobile-nav a').forEach(a => {
  a.addEventListener('click', closeMobile);
});

// -------- Smooth reveal on scroll --------
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Overlay Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const menuOverlay = document.getElementById('menuOverlay');
const menuClose = document.getElementById('menuClose');

function openMenuOverlay() {
  menuOverlay.classList.add('show');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuOverlay.setAttribute('aria-hidden', 'false');
}

function closeMenuOverlay() {
  menuOverlay.classList.remove('show');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuOverlay.setAttribute('aria-hidden', 'true');
}

// Open / Close events
menuToggle.addEventListener('click', openMenuOverlay);
menuClose.addEventListener('click', closeMenuOverlay);

// Click outside to close
menuOverlay.addEventListener('click', (e) => {
  if (e.target === menuOverlay) closeMenuOverlay();
});

// Close overlay when clicking any link
document.querySelectorAll('.overlay-link').forEach(link => {
  link.addEventListener('click', closeMenuOverlay);
});

// -------- Catalog (for Quick View / Recently Viewed) --------
const catalog = {
  "Midnight Black": { name:"Midnight Black", image:"assets/midnightBlack.jpg", tagline:"Matte black architecture. Bold legibility." },
  "Royal Gold": { name:"Royal Gold", image:"assets/royalGold.jpg", tagline:"Opulent warm tones with modern proportions." },
  "White Gold": { name:"White Gold", image:"assets/whiteGold.jpg", tagline:"Icy sheen. Streamlined presence." },
  "Chronograph Elite": { name:"Chronograph Elite", image:"assets/chronoElite.jpg", tagline:"Precision chronograph engineered for performance." },
  "Vintage Leather": { name:"Vintage Leather", image:"assets/vintageLeather.jpg", tagline:"Heritage charm with contemporary reliability." },
  "Classic Silver": { name:"Classic Silver", image:"assets/classicSilver.jpg", tagline:"Timeless elegance in silvered tones." },
  "1890 Pocket Watch": { name:"1890 Pocket Watch", image:"assets/antique.jpg", tagline:"Victorian-era pocket watch, meticulously restored." },
  "Victorian Gold": { name:"Victorian Gold", image:"assets/antique1.jpg", tagline:"Late-19th-century gold-tone wristwatch." },
  "Art Deco Classic": { name:"Art Deco Classic", image:"assets/antique3.jpg", tagline:"Geometric lines capturing the Art Deco spirit." }
};

// -------- Quick View --------
const quickView = document.getElementById('quickView');
const quickClose = document.getElementById('quickClose');
const qvImage = document.getElementById('qvImage');
const qvName = document.getElementById('qvName');
const qvTagline = document.getElementById('qvTagline');
const qvView = document.getElementById('qvView');

function openQuickView(name){
  const item = catalog[name];
  if(!item) return;
  qvImage.src = item.image; qvImage.alt = item.name;
  qvName.textContent = item.name;
  qvTagline.textContent = item.tagline || '';
  qvView.href = `product.html?name=${encodeURIComponent(item.name)}`;
  quickView.classList.add('show');
  quickView.setAttribute('aria-hidden','false');
}
function closeQuickView(){
  quickView.classList.remove('show');
  quickView.setAttribute('aria-hidden','true');
}
if(quickView && quickClose){
  quickClose.addEventListener('click', closeQuickView);
  quickView.addEventListener('click', (e)=>{ if(e.target === quickView) closeQuickView(); });
}

// Add Quick View trigger to cards (click image opens modal)
document.querySelectorAll('#collection .card').forEach(card => {
  const name = card.querySelector('h3')?.textContent?.trim();
  const img = card.querySelector('img');
  if (name && img) {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openQuickView(name));
  }
});

// -------- Recently Viewed (Home) --------
const recentSection = document.getElementById('recent');
const recentGrid = document.getElementById('recentGrid');
function renderRecent(){
  if(!recentSection || !recentGrid) return;
  try{
    const items = JSON.parse(localStorage.getItem('recentProducts')||'[]');
    const uniq = Array.from(new Set(items)).filter(n=>catalog[n]).slice(0,6);
    if(uniq.length===0){ recentSection.setAttribute('aria-hidden','true'); recentSection.style.display='none'; return; }
    recentSection.removeAttribute('aria-hidden'); recentSection.style.display='';
    recentGrid.innerHTML = uniq.map(n=>{
      const p=catalog[n];
      return `<article class="card"><img src="${p.image}" alt="${p.name}" /><h3>${p.name}</h3><a class="btn btn-outline btn-block" href="product.html?name=${encodeURIComponent(p.name)}">VIEW</a></article>`;
    }).join('');
  }catch(e){/* ignore */}
}
renderRecent();

// -------- Back To Top --------
const backToTop = document.getElementById('backToTop');
if(backToTop){
  window.addEventListener('scroll', ()=>{
    if(window.scrollY>300) backToTop.classList.add('show'); else backToTop.classList.remove('show');
  });
  backToTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
}