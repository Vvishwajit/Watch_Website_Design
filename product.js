// Simple catalog with shared theme assets
const catalog = {
  "Midnight Black": {
    name: "Midnight Black",
    image: "assets/midnightBlack.jpg",
    tagline: "Matte black architecture. Bold legibility.",
    specs: [
      "Case: 42mm DLC-coated stainless steel",
      "Movement: Automatic, 60h power reserve",
      "Water Resistance: 100m",
      "Strap: Black rubber with deployment clasp"
    ]
  },
  "Royal Gold": {
    name: "Royal Gold",
    image: "assets/royalGold.jpg",
    tagline: "Opulent warm tones with modern proportions.",
    specs: [
      "Case: 41mm PVD gold-tone steel",
      "Movement: Automatic, 48h power reserve",
      "Water Resistance: 50m",
      "Strap: Brown alligator leather"
    ]
  },
  "White Gold": {
    name: "White Gold",
    image: "assets/whiteGold.jpg",
    tagline: "Icy sheen. Streamlined presence.",
    specs: [
      "Case: 41mm polished stainless steel",
      "Movement: Automatic, 72h power reserve",
      "Water Resistance: 100m",
      "Bracelet: Integrated steel bracelet"
    ]
  },
  "Chronograph Elite": {
    name: "Chronograph Elite",
    image: "assets/chronoElite.jpg",
    tagline: "Precision chronograph engineered for performance.",
    specs: [
      "Case: 42mm brushed steel",
      "Movement: Automatic column-wheel chronograph",
      "Water Resistance: 100m",
      "Strap: Perforated leather"
    ]
  },
  "Vintage Leather": {
    name: "Vintage Leather",
    image: "assets/vintageLeather.jpg",
    tagline: "Heritage charm with contemporary reliability.",
    specs: [
      "Case: 40mm polished steel",
      "Movement: Hand-wound, 42h power reserve",
      "Water Resistance: 50m",
      "Strap: Oxblood leather"
    ]
  },
  "Classic Silver": {
    name: "Classic Silver",
    image: "assets/classicSilver.jpg",
    tagline: "Timeless elegance in silvered tones.",
    specs: [
      "Case: 40mm polished steel",
      "Movement: Automatic, 40h power reserve",
      "Water Resistance: 50m",
      "Bracelet: Five-link steel bracelet"
    ]
  },
  "1890 Pocket Watch": {
    name: "1890 Pocket Watch",
    image: "assets/antique.jpg",
    tagline: "Victorian-era pocket watch, meticulously restored.",
    specs: [
      "Case: 48mm gilded brass",
      "Movement: Hand-wound antique calibre",
      "Dial: Enamel with Roman numerals",
      "Chain: Albert T-bar"
    ]
  },
  "Victorian Gold": {
    name: "Victorian Gold",
    image: "assets/antique1.jpg",
    tagline: "Late-19th-century gold-tone wristwatch.",
    specs: [
      "Case: Gold-tone plated",
      "Movement: Hand-wound",
      "Crystal: Mineral",
      "Strap: Period-correct leather"
    ]
  },
  "Art Deco Classic": {
    name: "Art Deco Classic",
    image: "assets/antique3.jpg",
    tagline: "Geometric lines capturing the Art Deco spirit.",
    specs: [
      "Case: Rectangular steel",
      "Movement: Hand-wound",
      "Dial: Sunburst silver",
      "Strap: Black leather"
    ]
  }
};

function getParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function slugify(name) {
  return name.toLowerCase().replace(/\s+/g, '-');
}

function buildRelated(currentName) {
  const container = document.getElementById('relatedGrid');
  if (!container) return;
  const items = Object.values(catalog).filter(p => p.name !== currentName).slice(0, 3);
  container.innerHTML = items.map(p => `
    <article class="card">
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <a class="btn btn-outline btn-block" href="product.html?name=${encodeURIComponent(p.name)}">VIEW</a>
    </article>
  `).join('');
}

function render() {
  const rawName = getParam('name');
  const product = rawName && catalog[rawName];
  if (!product) {
    // fallback to first catalog item
    const first = Object.values(catalog)[0];
    window.location.replace(`product.html?name=${encodeURIComponent(first.name)}`);
    return;
  }

  document.title = `${product.name} | Greizmen Miller`;
  const img = document.getElementById('productImage');
  const nameEl = document.getElementById('productName');
  const tagEl = document.getElementById('productTagline');
  const specsEl = document.getElementById('productSpecs');

  img.src = product.image;
  img.alt = product.name;
  nameEl.textContent = product.name;
  tagEl.textContent = product.tagline;
  specsEl.innerHTML = product.specs.map(s => `<li>${s}</li>`).join('');

  buildRelated(product.name);

  // store in Recently Viewed
  try{
    const list = JSON.parse(localStorage.getItem('recentProducts')||'[]');
    list.unshift(product.name);
    const dedup = Array.from(new Set(list));
    localStorage.setItem('recentProducts', JSON.stringify(dedup.slice(0,20)));
  }catch(e){/* ignore */}

  // Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  if(lb && lbImg){
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', ()=>{
      lbImg.src = product.image; lbImg.alt = product.name; lb.classList.add('show'); lb.setAttribute('aria-hidden','false');
    });
    lb.addEventListener('click', (e)=>{ if(e.target===lb) { lb.classList.remove('show'); lb.setAttribute('aria-hidden','true'); }});
  }

  // Back To Top
  const backToTop = document.getElementById('backToTop');
  if(backToTop){
    window.addEventListener('scroll', ()=>{
      if(window.scrollY>300) backToTop.classList.add('show'); else backToTop.classList.remove('show');
    });
    backToTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
  }
}

window.addEventListener('DOMContentLoaded', render);

