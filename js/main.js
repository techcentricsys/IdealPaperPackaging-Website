const button = document.querySelector('.menu');
const nav = document.getElementById('nav');
const header = document.querySelector('header');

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

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.head,.card,.step,.more,.split>div,.gal figure,.cta .wrap>*,.strip span,.phero .wrap>*')
    .forEach((element, index) => {
      element.style.animationDelay = `${Math.min(index, 5) * 90}ms`;
      element.classList.add('rv');
      observer.observe(element);
    });
}
