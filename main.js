(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      }
    }, { threshold: .16 });
    for (const element of document.querySelectorAll('[data-reveal]')) reveal.observe(element);
    root.classList.add('motion-ready');
  }

  function updateScroll() {
    frame = 0;
    if (motion.matches) return;
    const range = Math.max(1, root.scrollHeight - window.innerHeight);
    root.style.setProperty('--page-progress', Math.min(1, Math.max(0, window.scrollY / range)));
    const heroHeight = Math.max(hero.offsetHeight, 1);
    const drift = Math.min(1, Math.max(0, window.scrollY / heroHeight)) * 23;
    hero.style.setProperty('--hero-drift', drift + 'px');
  }

  function requestScrollUpdate() {
    if (!frame) frame = requestAnimationFrame(updateScroll);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  motion.addEventListener('change', requestScrollUpdate);
  requestScrollUpdate();

  const menu = document.querySelector('.mobile-nav');
  for (const link of menu.querySelectorAll('a')) {
    link.addEventListener('click', () => { menu.open = false; });
  }
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });

  const form = document.querySelector('.project-form');
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.querySelector('#company-email').textContent;
    form.reset();
    status.textContent = 'Демо-заявка принята. Условный получатель — ' + email + '.';
  });
})();
