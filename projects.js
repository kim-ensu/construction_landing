(() => {
  const root = document.documentElement;
  const section = document.querySelector('#projects');
  const scene = section.querySelector('.project-scene');
  const viewport = section.querySelector('.project-viewport');
  const track = section.querySelector('.project-track');
  const cards = [...section.querySelectorAll('.project')];
  const previousProject = section.querySelector('[data-project-prev]');
  const nextProject = section.querySelector('[data-project-next]');
  const position = section.querySelector('.project-position');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const wideScreen = matchMedia('(min-width: 961px) and (min-height: 640px) and (pointer: fine)');
  let enhanced = false;
  let distance = 0;
  let activeProject = 0;
  let scrollFrame = 0;

  function updateRail() {
    scrollFrame = 0;
    const offset = enhanced
      ? Math.min(distance, Math.max(0, -section.getBoundingClientRect().top))
      : viewport.scrollLeft;
    if (enhanced) track.style.transform = `translateX(${-offset}px)`;
    const spacing = cards[1].offsetLeft - cards[0].offsetLeft;
    activeProject = Math.min(cards.length - 1, Math.max(0, Math.round(offset / spacing)));
    position.textContent = `${activeProject + 1} / ${cards.length}`;
    previousProject.disabled = activeProject === 0;
    nextProject.disabled = activeProject === cards.length - 1;
    section.style.setProperty('--project-progress', (activeProject + 1) / cards.length);
  }

  function requestRailUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateRail);
  }

  function layoutRail() {
    const wasEnhanced = enhanced;
    enhanced = wideScreen.matches && !motion.matches;
    section.classList.toggle('project-scroll-ready', enhanced);
    track.style.removeProperty('transform');
    distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
    section.style.setProperty('--project-scroll-height', `${scene.offsetHeight + distance}px`);
    if (enhanced && !wasEnhanced) viewport.scrollLeft = 0;
    updateRail();
  }

  function selectProject(index) {
    const target = Math.min(distance, cards[index].offsetLeft - cards[0].offsetLeft);
    const behavior = motion.matches ? 'instant' : 'smooth';
    if (enhanced) {
      window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top + target, behavior });
    } else {
      viewport.scrollTo({ left: target, behavior });
    }
  }

  section.querySelector('.project-rail-controls').hidden = false;
  previousProject.addEventListener('click', () => selectProject(Math.max(0, activeProject - 1)));
  nextProject.addEventListener('click', () => selectProject(Math.min(cards.length - 1, activeProject + 1)));
  track.addEventListener('focusin', event => {
    if (!enhanced || root.classList.contains('project-dialog-open')) return;
    const card = event.target.closest('.project');
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    if (bounds.left < 0 || bounds.right > viewport.clientWidth) selectProject(cards.indexOf(card));
  });
  viewport.addEventListener('scroll', requestRailUpdate, { passive: true });
  window.addEventListener('scroll', requestRailUpdate, { passive: true });
  window.addEventListener('resize', layoutRail);
  motion.addEventListener('change', layoutRail);
  wideScreen.addEventListener('change', layoutRail);
  layoutRail();

  const projects = {
    warehouse: {
      title: 'Складской комплекс', type: 'Логистика',
      description: 'Стальной каркас с рядом погрузочных ворот для работы нескольких зон приёмки и отгрузки. В состав работ входят изготовление и монтаж каркаса, устройство кровли и ограждающих конструкций.',
      specs: [['Площадь', '4 800 м²'], ['Металлоконструкции', '320 т'], ['Пролёт', '24 м'], ['Монтаж', '4 месяца']],
      photos: [
        ['assets/building.webp', 'Фасад склада с погрузочными воротами'],
        ['assets/steel.webp', 'Пример несущего стального каркаса'],
        ['assets/industrial-site.webp', 'Пример организации строительной площадки']
      ]
    },
    workshop: {
      title: 'Производственный цех', type: 'Производство',
      description: 'Цех на стальном каркасе с подкрановыми путями для перемещения грузов внутри пролёта. Конструктив позволяет разместить производственное оборудование и организовать рабочие зоны.',
      specs: [['Площадь', '3 200 м²'], ['Металлоконструкции', '280 т'], ['Высота', '12 м'], ['Монтаж', '3 месяца']],
      photos: [
        ['assets/workshop.webp', 'Производственный зал с мостовым краном'],
        ['assets/steel.webp', 'Пример колонн и ферм каркаса'],
        ['assets/building.webp', 'Пример фасада промышленного здания']
      ]
    },
    hangar: {
      title: 'Каркас ангара', type: 'Металлоконструкции',
      description: 'Колонны и фермы образуют свободный пролёт для размещения техники и оборудования. Болтовые соединения и заводская подготовка элементов позволяют собирать каркас последовательно по осям здания.',
      specs: [['Площадь', '1 800 м²'], ['Металлоконструкции', '145 т'], ['Пролёт', '30 м'], ['Монтаж', '2 месяца']],
      photos: [
        ['assets/steel.webp', 'Стальные колонны и фермы ангара'],
        ['assets/industrial-site.webp', 'Пример монтажа на строительной площадке'],
        ['assets/building.webp', 'Пример здания с завершённым фасадом']
      ]
    }
  };

  const dialog = document.querySelector('#project-dialog');
  const galleryPhoto = dialog.querySelector('.project-gallery-photo');
  const caption = dialog.querySelector('.project-gallery-caption');
  const photoPosition = dialog.querySelector('.project-photo-position');
  const thumbnails = dialog.querySelector('.project-thumbnails');
  let selectedProject;
  let selectedPhoto = 0;
  let opener;
  let pageOffset = 0;

  function showPhoto(index) {
    selectedPhoto = (index + selectedProject.photos.length) % selectedProject.photos.length;
    const [src, alt] = selectedProject.photos[selectedPhoto];
    galleryPhoto.src = src;
    galleryPhoto.alt = alt;
    caption.textContent = alt;
    photoPosition.textContent = `${selectedPhoto + 1} / ${selectedProject.photos.length}`;
    for (const [i, button] of [...thumbnails.children].entries()) {
      button.setAttribute('aria-pressed', String(i === selectedPhoto));
    }
  }

  for (const button of section.querySelectorAll('[data-project]')) {
    button.addEventListener('click', () => {
      pageOffset = window.scrollY;
      window.scrollTo({ top: pageOffset, behavior: 'instant' });
      opener = button;
      selectedProject = projects[button.dataset.project];
      dialog.querySelector('#project-dialog-title').textContent = selectedProject.title;
      dialog.querySelector('#project-dialog-type').textContent = selectedProject.type;
      dialog.querySelector('#project-dialog-description').textContent = selectedProject.description;
      const specs = dialog.querySelector('.project-specs');
      specs.replaceChildren();
      for (const [label, value] of selectedProject.specs) {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        term.textContent = label;
        description.textContent = value;
        row.append(term, description);
        specs.append(row);
      }
      thumbnails.replaceChildren();
      for (const [index, [src, alt]] of selectedProject.photos.entries()) {
        const thumbnail = document.createElement('button');
        thumbnail.type = 'button';
        thumbnail.setAttribute('aria-label', `Фото ${index + 1}. ${alt}`);
        const image = document.createElement('img');
        image.src = src;
        image.alt = '';
        thumbnail.append(image);
        thumbnail.addEventListener('click', () => showPhoto(index));
        thumbnails.append(thumbnail);
      }
      showPhoto(0);
      dialog.dispatchEvent(new CustomEvent('project-selected', { detail: { id: button.dataset.project } }));
      dialog.returnValue = '';
      root.classList.add('project-dialog-open');
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }

  // Keep scroll locking scoped to the native dialog lifecycle, including Escape.
  dialog.addEventListener('close', () => {
    root.classList.remove('project-dialog-open');
    if (dialog.returnValue === 'contacts') {
      document.querySelector('#contacts').scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth' });
      return;
    }
    window.scrollTo({ top: pageOffset, behavior: 'instant' });
    opener?.focus({ preventScroll: true });
  });
  dialog.querySelector('.project-dialog-close').addEventListener('click', () => dialog.close());
  let backdropPressed = false;
  dialog.addEventListener('pointerdown', event => { backdropPressed = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (backdropPressed && event.target === dialog) dialog.close();
    backdropPressed = false;
  });
  dialog.querySelector('[data-photo-prev]').addEventListener('click', () => showPhoto(selectedPhoto - 1));
  dialog.querySelector('[data-photo-next]').addEventListener('click', () => showPhoto(selectedPhoto + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(selectedPhoto + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(selectedPhoto - 1); }
  });
  dialog.querySelector('.project-discuss').addEventListener('click', event => {
    event.preventDefault();
    dialog.close('contacts');
  });
})();
