/* ===== PORTFOLIO MAIN JS ===== */

// ── Page ready ──
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('page-ready');
  initTheme();
  initNavbar();
  initScrollSpy();
  initFadeUp();
  initMobileDrawer();
});

// ── Theme ──
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);

  toggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

// ── Navbar active link on scroll ──
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

// ── Navbar scroll shadow ──
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile drawer if open
        closeMobileDrawer();
      }
    });
  });
}

// ── Mobile Drawer ──
let drawerOpen = false;

function closeMobileDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const hamburger = document.getElementById('hamburger');
  drawer?.classList.remove('open');
  hamburger?.classList.remove('open');
  hamburger?.setAttribute('aria-expanded', 'false');
  drawerOpen = false;
  document.body.style.overflow = '';
}

function initMobileDrawer() {
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobileDrawer');

  hamburger?.addEventListener('click', () => {
    drawerOpen = !drawerOpen;
    drawer?.classList.toggle('open', drawerOpen);
    hamburger.classList.toggle('open', drawerOpen);
    hamburger.setAttribute('aria-expanded', String(drawerOpen));
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
  });

  // Close on backdrop click
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) closeMobileDrawer();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawerOpen) closeMobileDrawer();
  });
}

// ── Fade-up on scroll ──
function initFadeUp() {
  const elements = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
}

// ── Toast utility ──
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<div class="toast-dot"></div><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastIn 0.25s reverse forwards';
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

// ── 3D Button Ripple ──
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-3d');
  if (!btn) return;

  const rect   = btn.getBoundingClientRect();
  const size   = Math.max(rect.width, rect.height);
  const x      = e.clientX - rect.left - size / 2;
  const y      = e.clientY - rect.top  - size / 2;

  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;

  // Need overflow hidden on btn for ripple to clip
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
});
