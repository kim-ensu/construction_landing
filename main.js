(() => {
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
