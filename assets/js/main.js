/* ============================================
   Oral Estética — Refined JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Header Scroll --- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --- Mobile Navigation --- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileOverlay = document.querySelector('.mobile-nav-overlay');

  if (hamburger && mobileNav && mobileOverlay) {
    const toggleMobile = () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
      mobileOverlay.classList.toggle('visible');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    };
    hamburger.addEventListener('click', toggleMobile);
    mobileOverlay.addEventListener('click', toggleMobile);
    document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', toggleMobile));
  }

  /* --- Parallax (Home) --- */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          heroBg.style.transform = `translateY(${window.scrollY * 0.35}px) scale(1.05)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* --- Reveal on Scroll (with stagger) --- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* --- Counter Animation --- */
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const end = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || '';
          const duration = 2200;
          const start = performance.now();

          const animate = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.floor(eased * end).toLocaleString('pt-BR') + suffix;
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));
  }

  /* --- Contact Form --- */
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Enviando...';
      btn.disabled = true;
      btn.style.opacity = '0.6';

      setTimeout(() => {
        form.style.opacity = '0';
        form.style.transform = 'translateY(-10px)';
        form.style.transition = 'all 0.5s ease';

        setTimeout(() => {
          form.style.display = 'none';
          const success = document.querySelector('.form-success');
          if (success) {
            success.classList.add('visible');
            success.style.animation = 'heroReveal 0.6s var(--ease-out-expo) forwards';
          }
        }, 500);
      }, 1500);
    });
  }

  /* --- Active Nav Highlight --- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* --- Magnetic Buttons (desktop) --- */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.btn-primary, .btn-gold').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15 - 2}px, ${y * 0.15 - 2}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
      });
    });
  }

  /* --- Image Lazy Reveal --- */
  const images = document.querySelectorAll('.service-card-image img, .blog-card-image img, .about-preview-image img, .team-card-photo img');
  if (images.length) {
    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'scale(1)';
          imgObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    images.forEach(img => {
      img.style.opacity = '0';
      img.style.transform = 'scale(1.08)';
      img.style.transition = 'opacity 0.8s ease, transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)';
      imgObserver.observe(img);
    });
  }

});
