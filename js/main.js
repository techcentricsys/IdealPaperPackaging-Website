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
  const dots = [...slider.querySelectorAll('[data-slide-to]')];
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
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-current', String(i === current));
      dot.setAttribute('aria-label', `Show slide ${i + 1} of ${slides.length}`);
    });
  };
  const stop = () => { clearInterval(timer); timer = undefined; };
  const start = () => {
    stop();
    if (!reducedMotion.matches && !document.hidden) timer = setInterval(() => showSlide(current + 1), 6000);
  };
  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    const target = Number(dot.dataset.slideTo ?? i);
    showSlide(Number.isFinite(target) ? target : i);
    start();
  }));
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

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.head,.card,.step,.more,.split>div,.gal figure,.cta .wrap>*,.phero .wrap>*')
    .forEach((element, index) => {
      element.style.animationDelay = `${Math.min(index, 5) * 90}ms`;
      element.classList.add('rv');
      observer.observe(element);
    });
}
