/* ==========================================================================
   Pak Uda Kitchen & Grill — Navigation, Scroll Spy & Analytics
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Analytics & Outbound Click Tracking
     ------------------------------------------------------------------------ */
  const analyticsLog = [];

  function trackEvent(eventName, details = {}) {
    const payload = {
      event: eventName,
      timestamp: new Date().toISOString(),
      ...details
    };
    analyticsLog.push(payload);

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, details);
    }
  }

  window.PakUdaAnalytics = {
    getEvents: () => [...analyticsLog],
    track: trackEvent
  };

  /* ------------------------------------------------------------------------
     2. Event Bindings
     ------------------------------------------------------------------------ */
  function initEventListeners() {
    // Outbound & CTA click tracking
    document.addEventListener('click', event => {
      const tracked = event.target.closest('[data-track]');
      if (tracked) {
        trackEvent(tracked.getAttribute('data-track'), {
          href: tracked.getAttribute('href') || '',
          text: (tracked.textContent || '').trim().slice(0, 60)
        });
      }
    });

    // Mobile Navigation Drawer
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const iconHam = document.getElementById('icon-hamburger');
    const iconClose = document.getElementById('icon-close');

    function setDrawerOpen(open) {
      if (!drawer || !menuToggle) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (iconHam) iconHam.toggleAttribute('hidden', open);
      if (iconClose) iconClose.toggleAttribute('hidden', !open);
    }

    menuToggle?.addEventListener('click', () => {
      const isOpen = drawer?.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });

    drawer?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    });

    // Sticky Header Elevation & Scroll Spy
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      }
    }, { passive: true });

    const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
    const sectionIds = ['must-try', 'reviews', 'location'];
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const activeHref = `#${entry.target.id}`;
            navLinks.forEach(link => {
              link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
            });
          }
        });
      }, { rootMargin: '-28% 0px -60% 0px' });

      sections.forEach(sec => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     3. Initialize
     ------------------------------------------------------------------------ */
  function init() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initEventListeners();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
