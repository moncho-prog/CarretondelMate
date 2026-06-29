/* ============================================================
   CARRETÓN DEL MATE — script.js
   Navbar | Reveal | Hamburger | Partículas | Contador |
   Testimonios | FAQ | Formulario | WhatsApp
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR SCROLL ─────────────────────────────────── */
  const header = document.getElementById('header');

  const handleScroll = () => {
    header.classList.toggle('header--scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  /* ── 2. HAMBURGER MENU ────────────────────────────────── */
  const hamburger = document.getElementById('navHamburger');
  const navMenu   = document.getElementById('navMenu');
  const overlay   = document.getElementById('navOverlay');

  const closeMenu = () => {
    hamburger.classList.remove('nav__hamburger--active');
    navMenu.classList.remove('nav__menu--open');
    overlay.classList.remove('nav__overlay--active');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-label', 'Abrir menú');
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('nav__menu--open');
    hamburger.classList.toggle('nav__hamburger--active', isOpen);
    overlay.classList.toggle('nav__overlay--active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    hamburger.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  overlay.addEventListener('click', closeMenu);

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });


  /* ── 3. SCROLL REVEAL ─────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));


  /* ── 4. ACTIVE NAV LINK ON SCROLL ────────────────────── */
  const sections   = document.querySelectorAll('section[id]');
  const navLinks   = document.querySelectorAll('.nav__link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle(
              'nav__link--active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => sectionObserver.observe(s));


  /* ── 5. PARTÍCULAS EN EL HERO ─────────────────────────── */
  const particlesContainer = document.getElementById('heroParticles');

  if (particlesContainer) {
    const count = 18;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'hero__particle';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        width: ${2 + Math.random() * 4}px;
        height: ${2 + Math.random() * 4}px;
        animation-duration: ${6 + Math.random() * 10}s;
        animation-delay: ${Math.random() * 8}s;
        opacity: ${0.2 + Math.random() * 0.4};
      `;
      particlesContainer.appendChild(p);
    }
  }


  /* ── 6. CONTADOR ANIMADO (ESTADÍSTICAS) ───────────────── */
  const counters = document.querySelectorAll('.about__stat-number[data-count]');

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;

    const update = () => {
      current += increment;
      if (current < target) {
        el.textContent = Math.floor(current) + '+';
        requestAnimationFrame(update);
      } else {
        el.textContent = target + '+';
      }
    };

    update();
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => counterObserver.observe(el));


  /* ── 7. SLIDER DE TESTIMONIOS ─────────────────────────── */
  const track     = document.getElementById('testimonialsTrack');
  const dots      = document.querySelectorAll('.testimonials__dot');
  const btnPrev   = document.getElementById('testimonialPrev');
  const btnNext   = document.getElementById('testimonialNext');

  if (track) {
    const cards     = track.querySelectorAll('.testimonial-card');
    const total     = cards.length;
    let current     = 0;
    let autoplayTimer;

    const goTo = (index) => {
      current = (index + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('testimonials__dot--active', i === current));
    };

    const startAutoplay = () => {
      autoplayTimer = setInterval(() => goTo(current + 1), 5000);
    };

    const resetAutoplay = () => {
      clearInterval(autoplayTimer);
      startAutoplay();
    };

    btnNext?.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });
    btnPrev?.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { goTo(i); resetAutoplay(); });
    });

    // Swipe en mobile
    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        goTo(diff > 0 ? current + 1 : current - 1);
        resetAutoplay();
      }
    });

    startAutoplay();
  }


  /* ── 8. FAQ ACORDEÓN ─────────────────────────────────── */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-item__question');

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('faq-item--active');

      // Cerrar todos
      faqItems.forEach(f => {
        f.classList.remove('faq-item--active');
        f.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
      });

      // Abrir el clickeado si estaba cerrado
      if (!isActive) {
        item.classList.add('faq-item--active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });


  /* ── 9. FORMULARIO DE CONTACTO ───────────────────────── */
  const form        = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('contactSubmit');
  const successMsg  = document.getElementById('contactSuccess');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name    = document.getElementById('contactName').value.trim();
      const email   = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !message) return;

      // Estado de carga
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando…';

      await new Promise(r => setTimeout(r, 1000));

      // Construir mensaje para WhatsApp
      const waText = encodeURIComponent(
        `Hola! Me contacto desde el sitio web.\n` +
        `Nombre: ${name}\n` +
        `Email: ${email}\n` +
        `Mensaje: ${message}`
      );

      // Mostrar éxito
      form.style.display = 'none';
      successMsg.classList.add('active');

      // Abrir WhatsApp
      setTimeout(() => {
        window.open(`https://wa.me/5491112345678?text=${waText}`, '_blank');
      }, 800);
    });
  }


  /* ── 10. BOTÓN WHATSAPP FLOTANTE (mostrar al bajar) ───── */
  const waFloat = document.getElementById('whatsappFloat');

  if (waFloat) {
    waFloat.style.opacity = '0';
    waFloat.style.transform = 'translateY(20px)';
    waFloat.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

    const showWa = () => {
      const show = window.scrollY > 400;
      waFloat.style.opacity = show ? '1' : '0';
      waFloat.style.transform = show ? 'translateY(0)' : 'translateY(20px)';
      waFloat.style.pointerEvents = show ? 'auto' : 'none';
    };

    window.addEventListener('scroll', showWa, { passive: true });
    showWa();
  }


  /* ── 11. SMOOTH SCROLL EN ANCLAS ──────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});