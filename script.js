/* ============================================
   Video Editor Portfolio — Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initNavigation();
  initParticles();
  initScrollReveal();
  initCounters();
  initVideoModal();
  initWorkFilters();
  initContactForm();
  initSmoothScroll();
});

/* ---- Scroll lock (keeps layout stable when scrollbar hides) ---- */
function getScrollbarWidth() {
  return window.innerWidth - document.documentElement.clientWidth;
}

function lockScroll() {
  document.documentElement.style.setProperty('--scrollbar-compensation', getScrollbarWidth() + 'px');
  document.body.classList.add('scroll-locked');
}

function unlockScroll() {
  document.body.classList.remove('scroll-locked');
  document.documentElement.style.setProperty('--scrollbar-compensation', '0px');
}

/* ---- Loader ---- */
function initLoader() {
  const loader = document.getElementById('loader');
  const preventScroll = (e) => e.preventDefault();
  const preventKeys = (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
      e.preventDefault();
    }
  };

  document.addEventListener('wheel', preventScroll, { passive: false });
  document.addEventListener('touchmove', preventScroll, { passive: false });
  document.addEventListener('keydown', preventKeys);

  const holdMs = 2800;
  const curtainMs = 900;

  setTimeout(() => loader.classList.add('exit'), holdMs);

  setTimeout(() => {
    loader.classList.add('hidden');
    document.removeEventListener('wheel', preventScroll);
    document.removeEventListener('touchmove', preventScroll);
    document.removeEventListener('keydown', preventKeys);
    triggerHeroAnimations();
  }, holdMs + curtainMs + 300);
}

function triggerHeroAnimations() {
  document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 100);
  });
}

/* ---- Custom Cursor ---- */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower || window.innerWidth <= 768) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  const hoverTargets = 'a, button, .work-card, .service-card, .filter-btn, input, textarea, select';
  document.querySelectorAll(hoverTargets).forEach((el) => {
    el.addEventListener('mouseenter', () => follower.classList.add('hover'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hover'));
  });
}

/* ---- Navigation ---- */
function initNavigation() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const overlay = document.getElementById('navOverlay');
  const navLinks = document.querySelectorAll('.nav-link');

  function closeNav() {
    toggle.classList.remove('active');
    links.classList.remove('open');
    document.body.classList.remove('nav-open');
    unlockScroll();
    overlay?.setAttribute('aria-hidden', 'true');
  }

  function openNav() {
    toggle.classList.add('active');
    links.classList.add('open');
    document.body.classList.add('nav-open');
    lockScroll();
    overlay?.setAttribute('aria-hidden', 'false');
  }

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  toggle.addEventListener('click', () => {
    if (links.classList.contains('open')) closeNav();
    else openNav();
  });

  overlay?.addEventListener('click', closeNav);

  navLinks.forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeNav();
  });

  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -40% 0px' }
  );
  sections.forEach((s) => observer.observe(s));
}

/* ---- Particles ---- */
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticles() {
    particles = [];
    const density = window.innerWidth <= 768 ? 22000 : 12000;
    const count = Math.floor((canvas.width * canvas.height) / density);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 51, 102, ${p.opacity})`;
      ctx.fill();

      particles.slice(i + 1).forEach((p2) => {
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(255, 51, 102, ${0.06 * (1 - dist / 120)})`;
          ctx.stroke();
        }
      });
    });

    animationId = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const heroReveals = document.querySelectorAll('.hero .reveal-up');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  reveals.forEach((el) => {
    if (!el.closest('.hero')) {
      observer.observe(el);
    }
  });
}

/* ---- Counter Animation ---- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          counters.forEach((counter) => {
            const target = parseInt(counter.dataset.target);
            const suffix = counter.dataset.suffix ?? '+';
            const duration = 2000;
            const start = performance.now();

            function update(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              counter.textContent = Math.floor(eased * target) + suffix;
              if (progress < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  const stats = document.querySelector('.hero-stats');
  if (stats) observer.observe(stats);
}

/* ---- Work Filters ---- */
let openVideoModal = () => {};

function initWorkFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const groups = document.querySelectorAll('.work-group');
  const cards = document.querySelectorAll('.work-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      groups.forEach((group) => {
        const groupId = group.dataset.group;
        const showGroup = filter === 'all' || groupId === filter;

        group.style.transition = 'opacity 0.4s, transform 0.4s';

        if (showGroup) {
          group.classList.remove('hidden');
          group.style.opacity = '1';
          group.style.transform = 'translateY(0)';
        } else {
          group.style.opacity = '0';
          group.style.transform = 'translateY(20px)';
          setTimeout(() => group.classList.add('hidden'), 400);
        }
      });
    });
  });

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const videoId = card.dataset.video;
      if (videoId) openVideoModal(videoId);
    });
  });
}

/* ---- Video Modal ---- */
function initVideoModal() {
  const modal = document.getElementById('videoModal');
  const iframe = document.getElementById('videoIframe');
  const closeBtn = document.getElementById('videoModalClose');
  const backdrop = document.getElementById('videoModalBackdrop');

  if (!modal || !iframe) return;

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    unlockScroll();
    iframe.src = '';
  }

  openVideoModal = function (videoId) {
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    lockScroll();
  };

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });
}

/* ---- Contact Form ---- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.querySelector('span').textContent;

    btn.querySelector('span').textContent = 'تم الإرسال ✓';
    btn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
    btn.disabled = true;

    setTimeout(() => {
      btn.querySelector('span').textContent = originalText;
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}

/* ---- Smooth Scroll ---- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ---- Parallax on scroll ---- */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroGlows = document.querySelectorAll('.hero-glow');
  heroGlows.forEach((glow, i) => {
    const speed = i === 0 ? 0.15 : 0.1;
    glow.style.transform = `translateY(${scrolled * speed}px)`;
  });
});
