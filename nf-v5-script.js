/* NF Concierge v5 — Canvas Frame Scrub, Full-site Integration */
'use strict';

/* ════════════════════════════════════════════
   SERVICE DATA
════════════════════════════════════════════ */
const SERVICES = {
  chauffeur:  { eyebrow:'Elite Mobility',       title:'VIP Chauffeur & Ground Logistics',      body:'From tarmac to tower suite, our vetted executive drivers and armoured vehicle fleet ensure seamless, private ground movement — coordinated to the second.',       items:['Pre-positioned executive vehicles','Armoured transport on request','Airport tarmac meet & greet','Multi-city convoy coordination','Discreet route intelligence'] },
  terminal:   { eyebrow:'Private Aviation',     title:'Private Terminal & FBO Handling',        body:'Bypass commercial terminals entirely. We manage your FBO relationships, expedite customs clearance, and ensure aircraft, crew, and ground party are in perfect sync.', items:['Dedicated FBO lounges','Expedited customs & immigration','Crew briefing & catering','Ramp-side vehicle access','Flight plan & slot management'] },
  aviation:   { eyebrow:'Private Aviation',     title:'Bespoke Aircraft Charter',               body:'Your schedule. Your aircraft. Whether a light jet to Abuja or a widebody to London, we source, negotiate, and manage the entire charter.',                          items:['Light, mid & heavy jet sourcing','Transatlantic & African routes','Cabin configuration & catering','Safety audit of operators','Empty leg opportunities'] },
  platform:   { eyebrow:'NF Digital',           title:'The NF Concierge Platform',              body:'Real-time visibility over your itinerary, requests, and team movements — all within a secure, private client environment.',                                          items:['Live itinerary dashboard','Secure document vault','Direct operations desk messaging','Travel status & ETA tracking','Multi-principal family office view'] },
  bespoke:    { eyebrow:'Bespoke Experiences',  title:'Curated Moments. Exclusive Access.',     body:'From sold-out restaurant tables to private museum closures, we orchestrate experiences that exist outside the reach of ordinary channels.',                          items:['Private dining & chef experiences','Sold-out event & venue access','Art & culture private viewings','Luxury yacht & villa sourcing','Bespoke gifting & anniversaries'] },
  global:     { eyebrow:'Global Reach',         title:'Worldwide Partner Network',              body:'Our network of on-ground partners and intelligence contacts spans six continents — enabling us to replicate the NF standard anywhere your agenda demands.',           items:['Active partners in 40+ countries','Security intelligence in key corridors','Vetted healthcare providers globally','Diplomatic liaison capabilities','Cross-border asset coordination'] },
  operations: { eyebrow:'24/7 Operations',      title:'NF Command & Coordination Hub',          body:'Our operations desk runs continuously — monitoring your movements, anticipating friction, and deploying solutions before you\'re aware a problem existed.',          items:['24/7/365 operations desk','Real-time risk monitoring','Crisis response protocols','Dedicated account lead per client','Quarterly operational debriefs'] },
  precision:  { eyebrow:'Nationwide Precision', title:'36-State Coverage. Zero Compromise.',    body:'By leveraging a centralised, tech-enabled backend, we coordinate assets and security personnel across all 36 states — ensuring "nationwide" means consistent quality.',items:['All 36 states actively covered','Pre-positioned assets in key hubs','Same SLA from Lagos to Maiduguri','State-level intelligence briefings','Cross-state convoy coordination'] },
  book:       { eyebrow:'Begin Here',           title:'Book a Private Briefing',                body:'All NF Concierge relationships begin with a private briefing — a confidential conversation to understand your world and how we become your standing infrastructure.', items:['60-minute confidential consultation','No-obligation assessment','Tailored proposal within 48hrs','Onboarding within one week','Immediate 24/7 access post-activation'] },
  lifestyle:  { eyebrow:'Lifestyle Management', title:'Total Private Lifestyle Coordination',   body:'Beyond logistics, we manage the full texture of your life — property, health, family, leisure, and the thousand daily details that consume time better spent on what matters most.', items:['Property management & household staffing','Executive healthcare coordination','Family office logistical support','Rare sourcing & global procurement','Global relocation services'] },
};

/* ════════════════════════════════════════════
   CHAPTER MAP
   Each chapter: which frames to show (out of 240),
   which hotspot IDs are active,
   whether the video overlay fades out (solid sections handle their own bg)
════════════════════════════════════════════ */
const CHAPTERS = [
  // id, el selector, frame range [start,end], hotspot IDs, nav dot index
  { id:'ch-hero',        frames:[0,  28],  hotspots:[],                              dot:0, videoActive:true  },
  { id:'ch-chauffeur',   frames:[0,  48],  hotspots:['hs-car','hs-terminal'],        dot:1, videoActive:true  },
  { id:'ch-aviation',    frames:[48, 120], hotspots:['hs-seat','hs-nfscreen'],       dot:2, videoActive:true  },
  { id:'ch-bespoke',     frames:[120,156], hotspots:['hs-champagne','hs-window'],    dot:3, videoActive:true  },
  { id:'ch-operations',  frames:[156,198], hotspots:['hs-reception','hs-cityview'],  dot:4, videoActive:true  },
  { id:'ch-concierge',   frames:[198,240], hotspots:['hs-laptop','hs-orchid'],       dot:5, videoActive:true  },
  { id:'ch-testimonials',frames:[220,240], hotspots:[],                              dot:6, videoActive:false },
  { id:'ch-about',       frames:[220,240], hotspots:[],                              dot:6, videoActive:false },
  { id:'ch-network',     frames:[220,240], hotspots:[],                              dot:6, videoActive:false },
  { id:'ch-faq',         frames:[220,240], hotspots:[],                              dot:6, videoActive:false },
  { id:'ch-cta',         frames:[220,240], hotspots:[],                              dot:6, videoActive:false },
];
const TOTAL_FRAMES = 240;

/* ════════════════════════════════════════════
   CANVAS SCRUB ENGINE
════════════════════════════════════════════ */
const canvas   = document.getElementById('scrub-canvas');
const ctx      = canvas.getContext('2d');
const overlay  = document.getElementById('video-overlay');
const loadEl   = document.getElementById('loading');
const loadFill = document.getElementById('loading-fill');
const loadPct  = document.getElementById('loading-pct');

let images     = new Array(TOTAL_FRAMES);
let loadedCount = 0;
let firstReady  = false;
let curFrame    = 0;

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  if (firstReady) drawFrame(curFrame);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas, { passive: true });

function drawFrame(idx) {
  idx = Math.max(0, Math.min(idx, TOTAL_FRAMES - 1));
  const img = images[idx];
  if (!img || !img.complete || !img.naturalWidth) return;
  const cw = canvas.width, ch = canvas.height;
  const iw = img.naturalWidth,  ih = img.naturalHeight;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale, dh = ih * scale;
  ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  curFrame = idx;
}

function preload() {
  if (!window.NF_FRAMES || !window.NF_FRAMES.length) {
    loadPct.textContent = 'Frame data missing — check nf-frames.js';
    return;
  }
  window.NF_FRAMES.forEach((src, i) => {
    const img = new Image();
    img.onload = () => {
      loadedCount++;
      const pct = Math.round(loadedCount / TOTAL_FRAMES * 100);
      if (loadFill) loadFill.style.width = pct + '%';
      if (loadPct)  loadPct.textContent  = pct + '%';
      if (!firstReady && i === 0) {
        firstReady = true;
        canvas.classList.add('ready');
        drawFrame(0);
      }
      if (loadedCount >= TOTAL_FRAMES) {
        loadEl.classList.add('done');
        setTimeout(() => loadEl.remove(), 700);
      }
    };
    img.src = src;
    images[i] = img;
  });
}
preload();

/* ════════════════════════════════════════════
   SCROLL ENGINE
════════════════════════════════════════════ */
const allHotspots = Array.from(document.querySelectorAll('.hotspot'));
const navDots     = Array.from(document.querySelectorAll('.chapter-nav-dot'));
const progressBar = document.getElementById('progress-bar');

// Build chapter boundary lookup: for each chapter, store its el's offsetTop
function getChapterBounds() {
  return CHAPTERS.map(ch => {
    const el = document.getElementById(ch.id);
    if (!el) return { ...ch, top: 0, bottom: 0 };
    const top    = el.offsetTop;
    const bottom = top + el.offsetHeight;
    return { ...ch, el, top, bottom };
  });
}

let bounds = getChapterBounds();
window.addEventListener('resize', () => { bounds = getChapterBounds(); }, { passive: true });

let rafPending  = false;
let activeChIdx = 0;

function onScroll() {
  const scrollY = window.scrollY;
  const docH    = document.documentElement.scrollHeight - window.innerHeight;

  // Progress bar
  if (progressBar) progressBar.style.width = (scrollY / docH * 100) + '%';

  // Find which chapter we're in
  let chIdx = 0;
  for (let i = 0; i < bounds.length; i++) {
    if (scrollY >= bounds[i].top - window.innerHeight * 0.4) chIdx = i;
  }
  const ch = bounds[chIdx];
  if (!ch) return;

  // How far through this chapter (0→1)
  const chProgress = ch.el
    ? Math.max(0, Math.min(1, (scrollY - ch.top + window.innerHeight * 0.4) / ch.el.offsetHeight))
    : 0;

  // Frame to show: interpolate across this chapter's frame range
  const [fStart, fEnd] = ch.frames;
  const targetFrame = Math.round(fStart + chProgress * (fEnd - fStart));
  if (targetFrame !== curFrame) drawFrame(targetFrame);

  // Video overlay — fade out when entering solid sections
  if (overlay) overlay.style.opacity = ch.videoActive ? '1' : '0';
  if (canvas)  canvas.style.opacity  = ch.videoActive ? (firstReady ? '1' : '0') : '0';

  // Hotspots — only show the ones for this chapter, with a delay so they don't flash
  if (chIdx !== activeChIdx) {
    activeChIdx = chIdx;
    // Deactivate all
    allHotspots.forEach(h => h.classList.remove('visible'));
    // Activate chapter's hotspots after short delay
    if (ch.hotspots && ch.hotspots.length && ch.videoActive) {
      setTimeout(() => {
        // Only activate if we're still in the same chapter
        if (activeChIdx === chIdx) {
          ch.hotspots.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.add('visible');
          });
        }
      }, 350);
    }

    // Nav dots
    navDots.forEach((d, i) => d.classList.toggle('active', i === ch.dot));
  }
}

window.addEventListener('scroll', () => {
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(() => { onScroll(); rafPending = false; });
  }
}, { passive: true });

// Initial call
window.addEventListener('load', () => {
  bounds = getChapterBounds();
  onScroll();
});

/* ════════════════════════════════════════════
   CHAPTER NAV DOTS — click to jump
════════════════════════════════════════════ */
navDots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    const ch = bounds.find(b => b.dot === i);
    if (ch && ch.el) window.scrollTo({ top: ch.top, behavior: 'smooth' });
  });
});

/* ════════════════════════════════════════════
   SERVICE PANEL
════════════════════════════════════════════ */
const panel    = document.getElementById('service-panel');
const backdrop = document.getElementById('sp-backdrop');

function openPanel(key) {
  const d = SERVICES[key];
  if (!d) return;
  document.getElementById('sp-eyebrow').textContent = d.eyebrow;
  document.getElementById('sp-title').textContent   = d.title;
  document.getElementById('sp-body').textContent    = d.body;
  document.getElementById('sp-list').innerHTML = d.items.map(i => `<li>${i}</li>`).join('');
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('sp-close')?.focus(), 60);
}

function closePanel() {
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
}

allHotspots.forEach(h => {
  h.addEventListener('click', e => {
    e.stopPropagation();
    openPanel(h.dataset.service);
  });
});

document.getElementById('sp-close')?.addEventListener('click', closePanel);
document.getElementById('sp-close-2')?.addEventListener('click', closePanel);
backdrop?.addEventListener('click', closePanel);

let ty0 = 0;
panel?.addEventListener('touchstart', e => { ty0 = e.touches[0].clientY; }, { passive: true });
panel?.addEventListener('touchend',   e => { if (e.changedTouches[0].clientY - ty0 > 80) closePanel(); }, { passive: true });

/* ════════════════════════════════════════════
   HEADER
════════════════════════════════════════════ */
const hdr = document.querySelector('.site-header');
window.addEventListener('scroll', () => hdr?.classList.toggle('solid', window.scrollY > 60), { passive: true });

/* ════════════════════════════════════════════
   MOBILE MENU
════════════════════════════════════════════ */
const toggle = document.querySelector('.menu-toggle');
const drawer = document.getElementById('nav-drawer');
const closeDrawer = () => {
  toggle?.setAttribute('aria-expanded','false');
  toggle?.classList.remove('open');
  drawer?.classList.remove('open');
  document.body.style.overflow = '';
};
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.classList.toggle('open');
  drawer?.classList.toggle('open');
  document.body.style.overflow = open ? '' : 'hidden';
});
document.querySelectorAll('.js-drawer-link').forEach(l => l.addEventListener('click', closeDrawer));

/* ════════════════════════════════════════════
   ACTIVE NAV
════════════════════════════════════════════ */
document.querySelectorAll('main section[id]').forEach(s =>
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting)
        document.querySelectorAll('.nav-link').forEach(l =>
          l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id)
        );
    });
  }, { rootMargin:'-30% 0px -65% 0px' }).observe(s)
);

/* ════════════════════════════════════════════
   CONTACT MODAL
════════════════════════════════════════════ */
const modal = document.getElementById('contact-modal');
let lastFocus;
const openModal  = () => {
  lastFocus = document.activeElement;
  modal?.classList.add('is-open');
  modal?.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
  closeDrawer(); closePanel();
  setTimeout(() => modal?.querySelector('input')?.focus(), 50);
};
const closeModal = () => {
  modal?.classList.remove('is-open');
  modal?.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
  lastFocus?.focus();
};
document.querySelectorAll('.js-open-contact').forEach(b => b.addEventListener('click', openModal));
document.querySelectorAll('.js-close-contact').forEach(b => b.addEventListener('click', closeModal));
modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeDrawer(); closePanel(); }
});

/* Form */
document.getElementById('contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const sub = encodeURIComponent(`Private Briefing Request — ${f.name.value.trim()}`);
  const bdy = encodeURIComponent([`Name: ${f.name.value.trim()}`,`Email: ${f.email.value.trim()}`,f.org?.value.trim()?`Org: ${f.org.value.trim()}`:null,'',f.message.value.trim()].filter(Boolean).join('\n'));
  window.location.href = `mailto:consult@nfconcierge.com?subject=${sub}&body=${bdy}`;
});

/* ════════════════════════════════════════════
   ACCORDION
════════════════════════════════════════════ */
document.querySelectorAll('.accordion-trigger').forEach(btn => {
  btn.addEventListener('click', () => {
    const p = btn.nextElementSibling;
    const open = btn.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.accordion-trigger').forEach(b => {
      b.setAttribute('aria-expanded','false');
      if (b.nextElementSibling) b.nextElementSibling.style.maxHeight = null;
    });
    if (!open) { btn.setAttribute('aria-expanded','true'); p.style.maxHeight = p.scrollHeight + 'px'; }
  });
});

/* ════════════════════════════════════════════
   COUNTERS
════════════════════════════════════════════ */
document.querySelectorAll('[data-counter]').forEach(el => {
  const target = parseInt(el.getAttribute('data-target'), 10);
  new IntersectionObserver(([entry], obs) => {
    if (!entry.isIntersecting) return;
    obs.disconnect();
    let t0 = null;
    (function step(t) {
      if (!t0) t0 = t;
      const p = Math.min((t - t0) / 1800, 1);
      el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }, { threshold: .3 }).observe(el);
});

/* ════════════════════════════════════════════
   CUSTOM CURSOR
════════════════════════════════════════════ */
const curDot  = document.getElementById('cursor-dot');
const curRing = document.getElementById('cursor-ring');
let cx = -100, cy = -100, rx = -100, ry = -100;
window.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; }, { passive: true });
document.addEventListener('mouseover', e => { if (e.target.closest('a,button,.hotspot,input,textarea')) curRing?.classList.add('expand'); });
document.addEventListener('mouseout',  e => { if (e.target.closest('a,button,.hotspot,input,textarea')) curRing?.classList.remove('expand'); });
(function animCursor() {
  requestAnimationFrame(animCursor);
  if (curDot)  curDot.style.transform  = `translate(${cx-4}px,${cy-4}px)`;
  rx += (cx - rx) * .12; ry += (cy - ry) * .12;
  if (curRing) curRing.style.transform = `translate(${rx-18}px,${ry-18}px)`;
})();
