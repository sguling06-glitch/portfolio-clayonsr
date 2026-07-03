/* ===== PORTFOLIO PAGE JS ===== */

document.addEventListener('DOMContentLoaded', () => {
  initFilters();
  initLightbox();
});

// ── Filter ──
function initFilters() {
  const filters = document.querySelectorAll('.pf-filter');
  const items   = Array.from(document.querySelectorAll('.pf-item'));
  const countEl = document.getElementById('pfCount');
  const emptyEl = document.getElementById('pfEmpty');
  const gridEl  = document.getElementById('pfGrid');

  function applyFilter(cat) {
    // 1. Langsung sembunyikan semua yang tidak match — tanpa animasi dulu
    items.forEach(item => {
      const match = cat === 'all' || item.dataset.cat === cat;
      if (!match) {
        item.style.display = 'none';
        item.style.animation = 'none';
      }
    });

    // 2. Tampilkan yang match dengan stagger bersih
    let visible = 0;
    items.forEach(item => {
      const match = cat === 'all' || item.dataset.cat === cat;
      if (match) {
        item.style.display = '';
        // Reset animasi
        item.style.animation = 'none';
        item.style.animationDelay = '0s';
        void item.offsetWidth; // force reflow
        item.style.animation = '';
        item.style.animationDelay = `${visible * 0.06}s`;
        visible++;
      }
    });

    if (countEl) countEl.textContent = visible;
    if (emptyEl) emptyEl.classList.toggle('hidden', visible > 0);
    if (gridEl)  gridEl.classList.toggle('hidden', visible === 0);
  }

  // Init
  applyFilter('all');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('active')) return;
      filters.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      applyFilter(btn.dataset.filter);
    });
  });
}

// ── Lightbox ──
function initLightbox() {
  const lb      = document.getElementById('pfLightbox');
  const lbInner = document.getElementById('pfLbInner');
  const lbCap   = document.getElementById('pfLbCaption');
  const lbClose = document.getElementById('pfLbClose');
  if (!lb) return;

  function open(item) {
    const type  = item.dataset.type;
    const title = item.dataset.title || '';
    const cat   = item.querySelector('.category')?.textContent || '';
    const imgEl = item.querySelector('img.backdrop');

    lbInner.innerHTML = '';

    if (type === 'video' && item.dataset.src) {
      const v = document.createElement('video');
      v.src = item.dataset.src;
      v.controls = true; v.autoplay = true;
      v.style.cssText = 'width:100%;display:block;max-height:80vh;border-radius:12px;';
      lbInner.appendChild(v);
    } else if (imgEl) {
      const img = new Image();
      img.src = imgEl.src;
      img.alt = title;
      img.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;border-radius:12px;';
      lbInner.appendChild(img);
    }

    if (lbCap) lbCap.textContent = `${cat} — ${title}`;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    const v = lbInner.querySelector('video');
    if (v) { v.pause(); v.src = ''; }
    lb.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lbInner.innerHTML = ''; }, 300);
  }

  document.querySelectorAll('.pf-item').forEach(item => {
    const card = item.querySelector('.previewCard');
    if (!card) return;
    card.setAttribute('tabindex', '0');
    card.addEventListener('click', () => open(item));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(item); }
    });
  });

  lbClose?.addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lb.classList.contains('open')) close();
  });
}
