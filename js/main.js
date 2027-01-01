const reducedMotionMQ = matchMedia('(prefers-reduced-motion: reduce)');
const button = document.querySelector('.menu');
const nav = document.getElementById('nav');
const header = document.querySelector('header');

// Shared sticky-header scroll progress on every static page.
const progress = document.querySelector('.scroll-progress > span');
const updateProgress = () => {
  if (!progress) return;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress, { passive: true });
updateProgress();

// Respect the system on first visit and persist explicit user choice.
const themeToggle = document.querySelector('.theme-toggle');
const themeStoreKey = 'idealpaper-theme';
const storedTheme = localStorage.getItem(themeStoreKey);
const preferredTheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
const setTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  if (themeToggle) {
    const next = theme === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-label', `Switch to ${next} mode`);
    themeToggle.setAttribute('title', `Switch to ${next} mode`);
  }
};
setTheme(storedTheme || preferredTheme);
themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(themeStoreKey, next);
  setTheme(next);
});

if (button && nav) {
  const setMenuOpen = (open) => {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };

  button.addEventListener('click', () => {
    setMenuOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) setMenuOpen(false);
  });
}

if (header) {
  addEventListener('scroll', () => header.classList.toggle('stuck', scrollY > 8), { passive: true });
}

document.querySelectorAll('.back-top').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
});

// Accessible home-page image carousel. Autoplay is disabled for reduced motion.
const slider = document.querySelector('[data-hero-slider]');
if (slider) {
  const slides = [...slider.querySelectorAll('.hero-slide')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer;
  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
    });
  };
  const stop = () => { clearInterval(timer); timer = undefined; };
  const start = () => {
    stop();
    if (!reducedMotion.matches && !document.hidden) timer = setInterval(() => showSlide(current + 1), 6000);
  };
  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { showSlide(current + 1); start(); }
    if (event.key === 'ArrowLeft') { showSlide(current - 1); start(); }
  });
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);
  slider.addEventListener('focusin', stop);
  slider.addEventListener('focusout', (event) => { if (!slider.contains(event.relatedTarget)) start(); });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  reducedMotion.addEventListener?.('change', start);
  let touchStart = null;
  slider.addEventListener('touchstart', (event) => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', (event) => {
    if (touchStart === null) return;
    const delta = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 45) { showSlide(current + (delta < 0 ? 1 : -1)); start(); }
    touchStart = null;
  }, { passive: true });
  showSlide(0);
  start();
}

// Progressive-enhancement motion: content stays visible if JS fails or reduced motion is preferred.
if (!reducedMotionMQ.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-anim');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

  // Stagger reveals locally inside each section so every band animates cleanly.
  const revealSelector = '.head,.strength-card,.card,.mv-card,.service-card,.industry-card,.value-card,.timeline-item,.step,.workflow-card,.more,.split>div,.split>figure,.gal figure,.gallery-item,.leader-card,.cta .wrap>*,.phero .wrap>*';
  const groups = new Map();
  document.querySelectorAll(revealSelector).forEach((el) => {
    const group = el.closest('section, .phero, main') || document.body;
    const idx = groups.get(group) || 0;
    groups.set(group, idx + 1);
    el.style.setProperty('--rv-delay', `${Math.min(idx, 8) * 65}ms`);
    el.classList.add('rv');
    revealObserver.observe(el);
  });

  // Animated progressive vertical line for timelines (About / Careers).
  const timelines = [...document.querySelectorAll('.timeline')];
  const updateTimelines = () => {
    timelines.forEach((tl) => {
      const rect = tl.getBoundingClientRect();
      const vh = innerHeight;
      const pct = Math.max(0, Math.min(1, (vh * 0.78 - rect.top) / Math.max(1, rect.height)));
      tl.style.setProperty('--tl-progress', pct.toFixed(3));
    });
  };
  if (timelines.length) {
    addEventListener('scroll', updateTimelines, { passive: true });
    addEventListener('resize', updateTimelines, { passive: true });
    updateTimelines();
  }

  // Animated counters for client-supplied verified figures only ([data-count]).
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      const suffix = el.dataset.suffix || '';
      const duration = 1200;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased).toLocaleString()}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));
}

// Accessible FAQ accordion toggle (used on product pages).
document.querySelectorAll('.faq-item button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    item?.classList.toggle('open', !open);
  });
});

// Lightweight category filter (used on News page).
document.querySelectorAll('[data-filter-group]').forEach((bar) => {
  const buttons = [...bar.querySelectorAll('[data-filter]')];
  const targetSel = bar.dataset.filterGroup;
  const items = [...document.querySelectorAll(`${targetSel} [data-category]`)];
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      items.forEach((item) => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.hidden = !show;
      });
    });
  });
});
