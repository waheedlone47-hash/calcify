/* ============================================
   CALCIFY - Navigation Enhancement
   ============================================ */

(function() {
  'use strict';

  // ============================================
  // HEADER SCROLL EFFECT
  // ============================================

  const header = document.querySelector('.header');
  let lastScroll = 0;

  if (header) {
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;

      if (currentScroll > 100) {
        header.style.boxShadow = 'var(--shadow)';
      } else {
        header.style.boxShadow = 'none';
      }

      lastScroll = currentScroll;
    }, { passive: true });
  }

  // ============================================
  // DROPDOWN MENUS (if needed in future)
  // ============================================

  document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const dropdown = toggle.nextElementSibling;
      if (dropdown) {
        dropdown.classList.toggle('active');
      }
    });
  });

  // ============================================
  // CURRENT YEAR IN FOOTER
  // ============================================

  const yearElements = document.querySelectorAll('.current-year');
  yearElements.forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // ============================================
  // LAZY LOADING IMAGES
  // ============================================

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '50px' });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  // ============================================
  // PREFETCH LINKS ON HOVER
  // ============================================

  const prefetched = new Set();

  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && !href.startsWith('#') && !href.startsWith('http') && !prefetched.has(href)) {
      link.addEventListener('mouseenter', () => {
        if (!prefetched.has(href)) {
          const prefetch = document.createElement('link');
          prefetch.rel = 'prefetch';
          prefetch.href = href;
          document.head.appendChild(prefetch);
          prefetched.add(href);
        }
      });
    }
  });

})();
