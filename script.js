// =========================================================
//  GRAMEENA FASHIONS — interactions
//  NOTE: WA_NUMBER is the single place to change the WhatsApp
//  number every CTA routes to (currently the client's number).
// =========================================================
const WA_NUMBER = '919014677859';

function waOpen(message) {
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
}

// ---- Nav scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  updateActiveTab();
});

// ---- Mobile menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
});
function closeMobile() {
  mobileMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

// ---- Bottom nav active tab ----
const tabs = ['home', 'collection', 'store', 'contact'];
function setTab(id) {
  tabs.forEach(t => {
    const el = document.getElementById('bn-' + t);
    if (el) el.classList.toggle('active', t === id);
  });
}
function updateActiveTab() {
  const mid = window.scrollY + window.innerHeight / 2;
  let current = 'home';
  tabs.forEach(t => {
    const sec = document.getElementById(t);
    if (sec && sec.offsetTop <= mid) current = t;
  });
  setTab(current);
}

// ---- Category filter ----
function filterCategory(cat) {
  // Highlight the matching filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === cat);
  });
  // Show / hide product cards
  document.querySelectorAll('.product-card').forEach(card => {
    const show = cat === 'all' || card.dataset.category === cat;
    card.classList.toggle('hidden', !show);
    if (show) {
      // ensure it's visible even if the reveal animation hasn't fired yet
      card.style.opacity = '1';
      card.style.transform = 'none';
    }
  });
}

// ---- WhatsApp product order ----
function orderProduct(name, price) {
  waOpen(`Hello Grameena Fashions! 👋\n\nI'm interested in this item:\n\n*${name}*\nPrice: ${price}\n\nPlease share available sizes and colours. 🛍️`);
}

// ---- Smooth reveal on scroll ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'none';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.cat-card, .product-card, .why-card, .step, .contact-card, .value-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(22px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ---- PWA install prompt ----
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  showInstallBanner();
});

function showInstallBanner() {
  if (document.getElementById('install-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'install-banner';
  banner.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;flex:1">
      <img src="icon-192.png" width="38" height="38" style="border-radius:9px" alt="Grameena Fashions" />
      <div>
        <strong style="font-size:14px;color:#16211B">Add Grameena to Home Screen</strong>
        <p style="font-size:12px;color:#5B6A60;margin-top:2px">Shop the latest styles, like an app</p>
      </div>
    </div>
    <button id="install-btn" style="background:#4A9B2E;color:white;border:none;padding:8px 16px;border-radius:20px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap">Install</button>
    <button id="dismiss-btn" style="background:none;border:none;color:#5B6A60;font-size:20px;cursor:pointer;padding:0 4px;line-height:1" aria-label="Dismiss">&times;</button>
  `;
  Object.assign(banner.style, {
    position: 'fixed', bottom: '80px', left: '12px', right: '12px',
    background: 'white', borderRadius: '16px', padding: '14px 16px',
    display: 'flex', alignItems: 'center', gap: '12px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.15)', zIndex: '300',
    animation: 'slideUp 0.4s ease', maxWidth: '460px', margin: '0 auto'
  });

  const style = document.createElement('style');
  style.textContent = '@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}';
  document.head.appendChild(style);
  document.body.appendChild(banner);

  document.getElementById('install-btn').addEventListener('click', async () => {
    banner.remove();
    if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; }
  });
  document.getElementById('dismiss-btn').addEventListener('click', () => banner.remove());
}
