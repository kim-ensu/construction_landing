(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const header = document.querySelector('.topbar');
  const sections = [...document.querySelectorAll('main > section')];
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

    const metrics = document.querySelector('.metrics-grid');
    const formatter = new Intl.NumberFormat('ru-RU');
    const values = [...metrics.querySelectorAll('[data-count]')].map(node => ({ node, end: Number(node.dataset.count) }));
    function showCounts(progress) {
      for (const { node, end } of values) node.textContent = formatter.format(Math.floor(end * progress));
    }
    if (!motion.matches) showCounts(0);
    const startCounting = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.intersectionRatio >= .3)) return;
      startCounting.disconnect();
      if (motion.matches) {
        showCounts(1);
        return;
      }

      const start = performance.now();
      function tick(now) {
        const progress = motion.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 2200));
        showCounts(1 - Math.pow(1 - progress, 2.2));
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: .3 });
    startCounting.observe(metrics);
    motion.addEventListener('change', () => {
      if (!motion.matches) return;
      startCounting.disconnect();
      showCounts(1);
    });
  }

  function updateScroll() {
    frame = 0;
    const navMidpoint = header.offsetHeight / 2;
    const backdrop = sections.find(section => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= navMidpoint && bounds.bottom > navMidpoint;
    });
    const tone = backdrop?.dataset.navTone ?? 'light';
    if (header.dataset.tone !== tone) header.dataset.tone = tone;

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
