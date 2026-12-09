(() => {
  const form = document.querySelector('.project-form');
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.querySelector('#company-email').textContent;
    form.reset();
    status.textContent = 'Демо-заявка принята. Условный получатель — ' + email + '.';
  });
})();
