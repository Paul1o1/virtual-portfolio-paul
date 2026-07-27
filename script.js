/* ═══════════════════════════════════════════════════════
   PAULOS NIGUSSIE — PORTFOLIO JAVASCRIPT
   GSAP + Typed.js + AOS + Custom Animations
═══════════════════════════════════════════════════════ */

'use strict';

// ════════════════════════════════
// 1. AOS — Animate on Scroll
// ════════════════════════════════
AOS.init({
  duration: 750,
  easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  once: true,
  offset: 80,
});

// ════════════════════════════════
// 2. Custom Cursor
// ════════════════════════════════
(function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mx = -100, my = -100;
  let fx = -100, fy = -100;
  let raf;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  function animateFollower() {
    fx += (mx - fx) * 0.14;
    fy += (my - fy) * 0.14;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    raf = requestAnimationFrame(animateFollower);
  }

  animateFollower();

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity   = '0';
    follower.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity   = '1';
    follower.style.opacity = '1';
  });
})();

// ════════════════════════════════
// 3. Particle Canvas
// ════════════════════════════════
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];
  const COUNT = 55;
  const COLORS = ['rgba(2,132,199,', 'rgba(124,58,237,', 'rgba(14,165,233,'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.reset();
  }

  Particle.prototype.reset = function() {
    this.x      = Math.random() * W;
    this.y      = Math.random() * H;
    this.r      = Math.random() * 1.5 + 0.4;
    this.alpha  = Math.random() * 0.3 + 0.05;
    this.dx     = (Math.random() - 0.5) * 0.3;
    this.dy     = (Math.random() - 0.5) * 0.3;
    this.color  = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.pulse  = Math.random() * Math.PI * 2;
    this.pulseSpeed = 0.012 + Math.random() * 0.01;
  };

  Particle.prototype.update = function() {
    this.x     += this.dx;
    this.y     += this.dy;
    this.pulse += this.pulseSpeed;
    if (this.x < -5 || this.x > W + 5) this.dx *= -1;
    if (this.y < -5 || this.y > H + 5) this.dy *= -1;
  };

  Particle.prototype.draw = function() {
    const a = this.alpha * (0.6 + 0.4 * Math.sin(this.pulse));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color + a + ')';
    ctx.fill();
  };

  function init() {
    particles = [];
    for (let i = 0; i < COUNT; i++) particles.push(new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          const alpha = (1 - dist / 110) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(2,132,199,${alpha})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  resize();
  init();
  animate();
  window.addEventListener('resize', () => { resize(); init(); });
})();

// ════════════════════════════════
// 4. Typed.js — Hero Typewriter
// ════════════════════════════════
(function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  new Typed('#typed-text', {
    strings: [
      'Virtual Assistant',
      'Administrative Support Specialist',
      'CRM & Lead Generation Expert',
      'Customer Support Professional',
      'Your Remote Operations Partner',
    ],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 2200,
    loop: true,
    cursorChar: '|',
  });
})();

// ════════════════════════════════
// 5. Navigation — Scroll & Mobile
// ════════════════════════════════
(function initNav() {
  const nav        = document.getElementById('nav');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Hamburger toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.classList.toggle('menu-open', isOpen);
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
      });
    });
  }
})();

// ════════════════════════════════
// 6. Counter Animation
// ════════════════════════════════
(function initCounters() {
  const nums = document.querySelectorAll('.stat__num[data-count]');
  if (!nums.length) return;

  let started = false;

  function animateCounters() {
    nums.forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1800;
      const start = performance.now();

      function tick(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }

  // Trigger when hero stats are visible
  const statsEl = document.querySelector('.hero__stats');
  if (!statsEl) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      animateCounters();
    }
  }, { threshold: 0.5 });

  observer.observe(statsEl);
})();

// ════════════════════════════════
// 7. Skill Bars Animation
// ════════════════════════════════
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const w   = bar.dataset.width;
        // Delay slightly per bar for stagger
        setTimeout(() => {
          bar.style.width = w + '%';
        }, 150);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
})();

// ════════════════════════════════
// 8. GSAP Scroll Animations
// ════════════════════════════════
(function initGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero content entrance
  gsap.from('.hero__content', {
    opacity: 0,
    y: 30,
    duration: 1.2,
    ease: 'power3.out',
    delay: 0.2,
  });

  // Service cards stagger on scroll
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 40,
      duration: 0.7,
      delay: i * 0.07,
      ease: 'power2.out',
    });
  });

  // Timeline items
  gsap.utils.toArray('.timeline__item').forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      x: -30,
      duration: 0.8,
      delay: i * 0.1,
      ease: 'power2.out',
    });
  });

  // Orb parallax
  gsap.to('.orb--1', {
    scrollTrigger: { trigger: '.hero', scrub: 1.5 },
    y: -120,
    x: -50,
  });

  gsap.to('.orb--2', {
    scrollTrigger: { trigger: '.hero', scrub: 2 },
    y: -80,
    x: 60,
  });
})();

// ════════════════════════════════
// 9. Contact Form
// ════════════════════════════════
(function initForm() {
  const form    = document.getElementById('contactForm');
  const status  = document.getElementById('formStatus');
  const btnText = document.getElementById('btnText');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = '⚠ Please fill in all required fields.';
      status.className   = 'form-status error';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = '⚠ Please enter a valid email address.';
      status.className   = 'form-status error';
      return;
    }

    btnText.textContent = 'Sending…';
    status.textContent  = '';
    status.className    = 'form-status';

    // Simulate async send (replace with actual API / EmailJS / Formspree)
    await new Promise(r => setTimeout(r, 1400));

    btnText.textContent = 'Send Message';
    status.textContent  = '✓ Message sent! I\'ll be in touch soon.';
    status.className    = 'form-status success';
    form.reset();

    setTimeout(() => {
      status.textContent = '';
      status.className   = 'form-status';
    }, 5000);
  });
})();

// ════════════════════════════════
// 10. Back to Top
// ════════════════════════════════
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ════════════════════════════════
// 11. Magnetic Button Effect
// ════════════════════════════════
(function initMagnetic() {
  const btns = document.querySelectorAll('.btn--primary');

  btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx   = e.clientX - (rect.left + rect.width / 2);
      const dy   = e.clientY - (rect.top + rect.height / 2);
      btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

// ════════════════════════════════
// 12. Nav Link Active Highlight
// ════════════════════════════════
(function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const href = link.getAttribute('href').replace('#', '');
          if (href === entry.target.id) {
            link.style.color = 'var(--cyan)';
          } else {
            link.style.color = '';
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();
