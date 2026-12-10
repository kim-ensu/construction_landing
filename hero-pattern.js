(() => {
  const hero = document.querySelector('.hero');
  const pattern = document.createElement('div');
  pattern.className = 'hero-line-pattern';
  pattern.setAttribute('aria-hidden', 'true');
  pattern.innerHTML = '<svg viewBox="0 0 800 800" preserveAspectRatio="none" fill="none"><path d="M0 90H180V190H450V100H800 M0 125H145V225H485V135H800 M0 340H300V270H610V385H800 M0 375H335V305H575V420H800 M0 590H210V480H460V630H800 M0 625H245V515H425V665H800"/></svg>';
  hero.append(pattern);
  new IntersectionObserver(entries => {
    pattern.dataset.running = String(entries[0].isIntersecting);
  }).observe(hero);
})();
