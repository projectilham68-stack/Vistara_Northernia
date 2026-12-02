(function () {
  'use strict';

  const FLOOR_PLANS = {
    '1st': {
      title: 'Denah Lantai 1 (1st Floor)',
      subtitle: 'Carport +0.10 M · Ruang Tamu +0.25 M · Dapur +0.25 M · Kamar Mandi +0.17 M · Laundry Area',
      src: './public/images/plans/denah-1st-floor.webp',
      alt: 'Denah Lantai 1 Vistara Northernia dengan dimensi ukuran dalam milimeter'
    },
    '2nd': {
      title: 'Denah Lantai 2 (2nd Floor)',
      subtitle: 'Kamar Tidur 1 · Kamar Tidur 2 · Kamar Tidur 3 · Kamar Mandi · Balcony',
      src: './public/images/plans/denah-2nd-floor.webp',
      alt: 'Denah Lantai 2 Vistara Northernia dengan dimensi ukuran dalam milimeter'
    },
    'both': {
      title: 'Denah Lengkap — 1st Floor & 2nd Floor',
      subtitle: 'Tampilan berdampingan lengkap dengan dimensi ukuran bangunan (mm) — LT 44 m² / LB 64 m²',
      src: './public/images/plans/denah-full.webp',
      alt: 'Denah Lengkap Lantai 1 dan Lantai 2 Vistara Northernia'
    }
  };

  let activePlanKey = 'both';
  let lightboxItems = [];
  let lightboxIndex = 0;
  let lightboxZoom = 1;

  function showToast(message) {
    const toast = document.getElementById('toast-notice');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }

  function initScrollProgressAndSpy() {
    const progressBar = document.getElementById('scroll-progress');
    const header = document.getElementById('site-header');
    const sections = Array.from(document.querySelectorAll('section[data-section-id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-section-link'));
    const dotButtons = Array.from(document.querySelectorAll('.side-dot-btn'));

    function updateHeaderTheme() {
      if (!header || !sections.length) return;
      const probeY = 36;
      let theme = 'dark';
      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          theme = sections[i].dataset.headerTheme || 'dark';
          break;
        }
      }
      header.classList.toggle('header-light', theme === 'light');
    }

    function updateProgress() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      if (progressBar) progressBar.style.width = pct.toFixed(1) + '%';
      updateHeaderTheme();
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateHeaderTheme, { passive: true });
    updateProgress();

    if ('IntersectionObserver' in window) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                const isMatch = link.getAttribute('href') === '#' + id;
                link.classList.toggle('is-active', isMatch);
              });
              dotButtons.forEach((btn) => {
                btn.classList.toggle('active', btn.dataset.target === id);
              });
            }
          });
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
      );

      sections.forEach((sec) => spyObserver.observe(sec));

      const revealEls = document.querySelectorAll('.reveal');
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    }

    dotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-nav-drawer');
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener('click', () => {
      const isHidden = drawer.classList.contains('hidden');
      drawer.classList.toggle('hidden', !isHidden);
      toggleBtn.setAttribute('aria-expanded', String(isHidden));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.add('hidden');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initFloorPlanTabs() {
    const tabBtns = Array.from(document.querySelectorAll('.plan-tab-btn'));
    const planImg = document.getElementById('floorplan-main-img');
    const planTitle = document.getElementById('floorplan-active-title');
    const planSubtitle = document.getElementById('floorplan-active-subtitle');
    const floorCard1 = document.getElementById('floor-card-1');
    const floorCard2 = document.getElementById('floor-card-2');
    const planZoomTrigger = document.getElementById('floorplan-zoom-trigger');
    const planZoomBtn = document.getElementById('floorplan-zoom-btn');

    function setPlan(key) {
      const data = FLOOR_PLANS[key] || FLOOR_PLANS.both;
      activePlanKey = key;

      tabBtns.forEach((btn) => {
        const active = btn.dataset.plan === key;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (planImg) {
        planImg.src = data.src;
        planImg.alt = data.alt;
      }
      if (planTitle) planTitle.textContent = data.title;
      if (planSubtitle) planSubtitle.textContent = data.subtitle;

      if (floorCard1) {
        floorCard1.classList.toggle('ring-2', key === '1st');
        floorCard1.classList.toggle('ring-[#C5A880]', key === '1st');
      }
      if (floorCard2) {
        floorCard2.classList.toggle('ring-2', key === '2nd');
        floorCard2.classList.toggle('ring-[#C5A880]', key === '2nd');
      }
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => setPlan(btn.dataset.plan));
    });

    if (floorCard1) floorCard1.addEventListener('click', () => setPlan('1st'));
    if (floorCard2) floorCard2.addEventListener('click', () => setPlan('2nd'));

    function openCurrentPlanLightbox() {
      const allPlans = [
        { src: FLOOR_PLANS.both.src, title: FLOOR_PLANS.both.title, subtitle: FLOOR_PLANS.both.subtitle },
        { src: FLOOR_PLANS['1st'].src, title: FLOOR_PLANS['1st'].title, subtitle: FLOOR_PLANS['1st'].subtitle },
        { src: FLOOR_PLANS['2nd'].src, title: FLOOR_PLANS['2nd'].title, subtitle: FLOOR_PLANS['2nd'].subtitle }
      ];
      const startIdx = activePlanKey === '1st' ? 1 : activePlanKey === '2nd' ? 2 : 0;
      openLightbox(allPlans, startIdx);
    }

    if (planZoomTrigger) planZoomTrigger.addEventListener('click', openCurrentPlanLightbox);
    if (planZoomBtn) planZoomBtn.addEventListener('click', openCurrentPlanLightbox);

    setPlan('both');
  }

  function initInteriorFilter() {
    const pills = Array.from(document.querySelectorAll('.filter-pill'));
    const cards = Array.from(document.querySelectorAll('.interior-card'));
    const countEl = document.getElementById('interior-visible-count');

    function applyFilter(category) {
      let visibleCount = 0;
      pills.forEach((p) => {
        const isActive = p.dataset.category === category;
        p.classList.toggle('active', isActive);
        p.setAttribute('aria-pressed', String(isActive));
      });

      cards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.classList.toggle('hidden', !match);
        if (match) visibleCount++;
      });

      if (countEl) countEl.textContent = String(visibleCount);
    }

    pills.forEach((pill) => {
      pill.addEventListener('click', () => applyFilter(pill.dataset.category));
    });

    applyFilter('all');
  }

  function applyLightboxZoom() {
    const img = document.getElementById('lightbox-img');
    const zoomLabel = document.getElementById('lightbox-zoom-label');
    if (img) {
      img.style.transform = 'scale(' + lightboxZoom.toFixed(2) + ')';
      img.style.cursor = lightboxZoom > 1 ? 'zoom-out' : 'zoom-in';
    }
    if (zoomLabel) {
      zoomLabel.textContent = Math.round(lightboxZoom * 100) + '%';
    }
  }

  function renderLightboxItem() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const subtitle = document.getElementById('lightbox-subtitle');
    const counter = document.getElementById('lightbox-counter');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    lightboxZoom = 1;
    if (img) {
      img.src = item.src;
      img.alt = item.title;
    }
    if (title) title.textContent = item.title;
    if (subtitle) subtitle.textContent = item.subtitle || '';
    if (counter) counter.textContent = (lightboxIndex + 1) + ' / ' + lightboxItems.length;

    const multi = lightboxItems.length > 1;
    if (prevBtn) prevBtn.classList.toggle('hidden', !multi);
    if (nextBtn) nextBtn.classList.toggle('hidden', !multi);

    applyLightboxZoom();
  }

  function openLightbox(items, startIndex) {
    const modal = document.getElementById('lightbox-modal');
    if (!modal || !items.length) return;
    lightboxItems = items;
    lightboxIndex = Math.max(0, Math.min(startIndex || 0, items.length - 1));
    renderLightboxItem();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function initLightbox() {
    const modal = document.getElementById('lightbox-modal');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const zoomInBtn = document.getElementById('lightbox-zoom-in');
    const zoomOutBtn = document.getElementById('lightbox-zoom-out');
    const zoomResetBtn = document.getElementById('lightbox-zoom-reset');
    const img = document.getElementById('lightbox-img');
    const viewport = document.getElementById('lightbox-viewport');

    // Group-based triggers
    document.querySelectorAll('[data-lightbox-group]').forEach((el) => {
      el.addEventListener('click', () => {
        const group = el.dataset.lightboxGroup;
        const selector = '[data-lightbox-group="' + group + '"]:not(.hidden)';
        const groupEls = Array.from(document.querySelectorAll(selector));
        const items = groupEls.map((node) => {
          const imgEl = node.querySelector('img');
          return {
            src: node.dataset.lightboxSrc || (imgEl ? imgEl.src : ''),
            title: node.dataset.lightboxTitle || (imgEl ? imgEl.alt : ''),
            subtitle: node.dataset.lightboxSubtitle || ''
          };
        });
        const idx = Math.max(0, groupEls.indexOf(el));
        openLightbox(items, idx);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightboxItem();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        renderLightboxItem();
      });
    }
    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        lightboxZoom = Math.min(2.6, lightboxZoom + 0.35);
        applyLightboxZoom();
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        lightboxZoom = Math.max(0.75, lightboxZoom - 0.35);
        applyLightboxZoom();
      });
    }
    if (zoomResetBtn) {
      zoomResetBtn.addEventListener('click', () => {
        lightboxZoom = 1;
        applyLightboxZoom();
      });
    }
    if (img) {
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxZoom = lightboxZoom > 1 ? 1 : 1.75;
        applyLightboxZoom();
      });
    }
    if (viewport) {
      viewport.addEventListener('click', (e) => {
        if (e.target === viewport) closeLightbox();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!modal || !modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight' && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        renderLightboxItem();
      }
      if (e.key === 'ArrowLeft' && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightboxItem();
      }
      if (e.key === '+' || e.key === '=') {
        lightboxZoom = Math.min(2.6, lightboxZoom + 0.35);
        applyLightboxZoom();
      }
      if (e.key === '-') {
        lightboxZoom = Math.max(0.75, lightboxZoom - 0.35);
        applyLightboxZoom();
      }
    });
  }

  function initCopyContact() {
    document.querySelectorAll('[data-copy-text]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = btn.dataset.copyText;
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            () => showToast('Disalin: ' + text),
            () => fallbackCopy(text)
          );
        } else {
          fallbackCopy(text);
        }
      });
    });
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Disalin: ' + text);
    } catch (err) {
      showToast('Kontak: ' + text);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
    initScrollProgressAndSpy();
    initMobileMenu();
    initFloorPlanTabs();
    initInteriorFilter();
    initLightbox();
    initCopyContact();
  });
})();
