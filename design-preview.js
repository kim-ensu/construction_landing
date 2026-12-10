(() => {
  const root = document.documentElement;
  const stage = document.querySelector('.assembly-stage');
  const parts = [
    ['frame', 'Каркас', 'Колонны и фермы формируют свободное пространство для хранения, оборудования и техники'],
    ['roof', 'Кровля', 'Прогоны и кровельные панели закрывают здание сверху и передают нагрузку на каркас'],
    ['facade', 'Фасад', 'Ограждающие панели формируют внешний контур здания с воротами и проёмами']
  ];
  const inspector = document.createElement('div');
  inspector.className = 'assembly-inspector feature-assembly';
  inspector.innerHTML = '<div class="assembly-part-buttons" role="group" aria-label="Рассмотреть элементы здания"></div><p class="assembly-part-note" role="status">Выберите элемент, чтобы рассмотреть устройство здания</p>';
  const partButtons = inspector.querySelector('.assembly-part-buttons');
  const partNote = inspector.querySelector('.assembly-part-note');
  for (const [id, label, note] of parts) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      for (const sibling of partButtons.children) sibling.setAttribute('aria-pressed', String(sibling === button));
      partNote.textContent = note;
      stage.dispatchEvent(new CustomEvent('assembly-inspect', { detail: id }));
    });
    partButtons.append(button);
  }
  stage.append(inspector);
  stage.addEventListener('assembly-replay', () => {
    for (const button of partButtons.children) button.setAttribute('aria-pressed', 'false');
    partNote.textContent = 'Выберите элемент, чтобы рассмотреть устройство здания';
  });

  const drawing = document.createElement('div');
  drawing.className = 'hero-drawing feature-blueprint';
  drawing.setAttribute('aria-hidden', 'true');
  drawing.innerHTML = '<svg viewBox="0 0 600 320" fill="none"><path class="drawing-frame" d="M85 245V125L290 55L500 125V245M85 125H500M190 125L290 55L395 125"/><path class="drawing-measure" d="M85 259V294M500 259V294M85 280H500M76 289L94 271M491 289L509 271"/><text x="292" y="267" text-anchor="middle">ПРОЛЁТ</text></svg>';
  document.querySelector('.hero').append(drawing);

  const diagram = '<svg viewBox="0 0 440 180" role="img" aria-label="Иллюстративная схема каркаса с обозначением пролёта и высоты"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M65 135V65L210 20L355 65V135M65 65H355M135 65L210 20L285 65M65 135H355"/><path stroke-dasharray="4 5" d="M65 65L95 45L240 4L385 45V115L355 135M355 65L385 45"/><path stroke-width="1" d="M65 145V165M355 145V165M65 155H355M60 160L70 150M350 160L360 150M33 65H48M33 135H48M40 65V135"/></g><g fill="currentColor" font-size="11" font-family="Arial,sans-serif"><text x="190" y="150">Пролёт</text><text x="20" y="114" transform="rotate(-90 20 114)">Высота</text></g></svg>';
  const outcomes = [
    ['Что согласуем', 'Назначение здания, размеры и ограничения площадки', 'Результат — исходные данные для разработки решения. Уточняем габариты техники, зоны хранения и расположение въездов.'],
    ['Что получите', 'Понятную схему будущего здания', 'Результат — согласованная схема каркаса. На ней можно обсудить пролёты, расположение колонн и высоту под оборудование.'],
    ['Что подготовим', 'Комплект конструкций и последовательность монтажа', 'Результат — комплектовочная ведомость и план сборки. Определяем, в каком порядке элементы поступят на площадку и будут установлены.']
  ];
  for (const [index, step] of [...document.querySelectorAll('.steps > li')].entries()) {
    const [label, title, text] = outcomes[index];
    const detail = document.createElement('details');
    detail.className = 'process-outcome feature-process';
    detail.innerHTML = `<summary>${label}<span aria-hidden="true">+</span></summary><div class="outcome-content"><h4>${title}</h4>${diagram}<p>${text}</p><small>Иллюстративная схема · пример состава работ</small></div>`;
    step.append(detail);
  }

  const stories = {
    warehouse: ['Организовать склад с несколькими зонами отгрузки', 'Стальной каркас, ряд ворот и ограждающие панели', 'Здание с открытым пространством для складской логистики', 'assets/building.webp'],
    workshop: ['Предусмотреть пространство для оборудования и перемещения грузов', 'Каркас с подкрановыми путями и свободными рабочими зонами', 'Производственное пространство с мостовым краном', 'assets/workshop.webp'],
    hangar: ['Создать крытое пространство для размещения техники', 'Фермы большого пролёта и лёгкие ограждающие конструкции', 'Закрытый контур с пространством для хранения и обслуживания', 'assets/building.webp']
  };
  const dialog = document.querySelector('#project-dialog');
  const story = document.createElement('section');
  story.className = 'project-story feature-story';
  story.setAttribute('aria-labelledby', 'story-title');
  dialog.querySelector('.project-dialog-inner').append(story);
  dialog.addEventListener('project-selected', event => {
    const [task, solution, result, finished] = stories[event.detail.id];
    story.innerHTML = `<div class="story-heading"><p class="eyebrow">История строительства</p><h3 id="story-title">От первого монтажа до готового пространства</h3><p>Концепция кейса · кадры показывают разные демонстрационные объекты</p></div><ol class="story-stages"><li><figure><img src="assets/industrial-site.webp" width="1536" height="1024" alt="Пример строительной площадки" loading="lazy"><figcaption>Подготовка площадки</figcaption></figure></li><li><figure><img src="assets/steel.webp" width="1536" height="1024" alt="Пример смонтированного стального каркаса" loading="lazy"><figcaption>Монтаж каркаса</figcaption></figure></li><li><figure><img src="${finished}" width="1536" height="1024" alt="Пример завершённого здания" loading="lazy"><figcaption>Готовое пространство</figcaption></figure></li></ol><dl class="story-results"><div><dt>Задача</dt><dd>${task}</dd></div><div><dt>Решение</dt><dd>${solution}</dd></div><div><dt>Результат</dt><dd>${result}</dd></div></dl>`;
  });

  // The comparison panel is available only via ?preview=1.
  if (new URLSearchParams(location.search).get('preview') !== '1') return;
  const panel = document.createElement('details');
  panel.className = 'design-switcher';
  panel.innerHTML = '<summary>Сравнить изменения</summary><div><p>Включайте по отдельности</p></div>';
  const labels = { assembly: 'Разбор здания', story: 'История проекта', blueprint: 'Чертёж на первом экране', process: 'Результаты этапов' };
  for (const [name, label] of Object.entries(labels)) {
    const row = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = window.designFeatures[name];
    input.addEventListener('change', () => {
      window.designFeatures[name] = input.checked;
      root.dataset[`feature${name[0].toUpperCase()}${name.slice(1)}`] = String(input.checked);
      const url = new URL(location.href);
      url.searchParams.set(name, input.checked ? '1' : '0');
      history.replaceState(null, '', url);
      if (name === 'assembly' && !input.checked) stage.dispatchEvent(new CustomEvent('assembly-inspect', { detail: null }));
    });
    row.append(input, document.createTextNode(label));
    panel.lastElementChild.append(row);
  }
  document.body.append(panel);
})();
