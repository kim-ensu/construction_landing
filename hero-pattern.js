(() => {
  const hero = document.querySelector('.hero');
  const pattern = document.createElement('div');
  pattern.className = 'hero-line-pattern';
  pattern.setAttribute('aria-hidden', 'true');
  const bays = Array.from({ length: 11 }, (_, index) => {
    const x = 90 + index * 82;
    return `<path class="blueprint-axis" d="M${x} 50V585"/><circle cx="${x}" cy="50" r="10"/><text x="${x}" y="54">${index + 1}</text><path d="M${x - 6} 114h12v12h-12z M${x - 6} 494h12v12h-12z M${x - 4} 65v19m-5-5 10-10 M${x} 80h82 M${x + 24} 155h34v115h-34z M${x + 24} 280h34v115h-34z M${x + 24} 405h34v50h-34z"/>`;
  });
  const floorLines = Array.from({ length: 9 }, (_, index) =>
    `<path class="blueprint-fine" d="M90 ${140 + index * 40}H910"/>`
  );
  const elevation = Array.from({ length: 11 }, (_, index) => {
    const x = 90 + index * 82;
    return `<path d="M${x} 850V670h8v180 M${x} 710h82v140 M${x + 18} 850V767h46v83 M${x + 18} 780h46m-46 14h46m-46 14h46m-46 14h46 M${x} 871v20m-5-5 10-10 M${x} 885h82"/>`;
  });
  const purlins = Array.from({ length: 8 }, (_, index) => {
    const x = 1085 + index * 49;
    const y = index < 4 ? 285 - index * 21 : 222 + (index - 4) * 21;
    return `<path d="M${x} ${y}v${320 - y}"/>`;
  });
  const bolts = Array.from({ length: 4 }, (_, index) =>
    `<circle cx="${1135 + index % 2 * 40}" cy="${605 + Math.floor(index / 2) * 40}" r="6"/>`
  );
  pattern.innerHTML = `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="none">
    <g class="blueprint-geometry">
      <path class="blueprint-fine" d="M30 20H1570V980H30Z M45 35H1555V965H45Z"/>
      <path d="M90 120H910V500H90Z M99 129H901V491H99Z M80 110H920V510H80Z M90 310H910 M105 550H910 M90 530v35m820-35v35m-825-10 10-10m810 10 10-10"/>
      <path class="blueprint-axis" d="M55 120H960 M55 310H960 M55 500H960"/>
      ${bays.join('')}${floorLines.join('')}
      <path d="M90 850V670L500 610L910 670V850H90Z M90 685L500 625L910 685 M90 710H910 M90 740H910 M65 610v240m-12-240h24m-24 240h24 M90 910H910"/>
      ${elevation.join('')}
      <path d="M1080 450V285L1280 195L1480 285V450 M1080 285H1480 M1080 300L1280 211L1480 300 M1080 320H1480 M1080 450h20v-150m360 0v150h20 M1060 450h60m340 0h40 M1080 480H1480m-400-16v28m400-28v28m-405-7 10-10m390 10 10-10"/>
      ${purlins.join('')}
      <circle cx="1155" cy="625" r="93"/><circle class="blueprint-fine" cx="1155" cy="625" r="99"/>
      <path d="M1120 545h70v160h-70z M1100 565h110v120h-110z M1150 545v160m10-160v160 M1100 615h110m-110 20h110 M1248 625h60l25 20h135 M1308 625v-70h160 M1090 744h130m-130-10v20m130-20v20"/>
      ${bolts.join('')}
      <path class="blueprint-axis" d="M1040 625h230 M1155 515v220"/>
      <path d="M1040 820H1510V930H1040Z M1040 850H1510 M1040 880H1510 M1140 820V930 M1350 820V930 M1450 820V930"/>
    </g>
    <g class="blueprint-notes"><text x="500" y="105">ПЛАН КАРКАСА</text><text x="500" y="590">ПРОДОЛЬНЫЙ ФАСАД</text><text x="1280" y="165">ПОПЕРЕЧНЫЙ РАЗРЕЗ</text><text x="1400" y="544">УЗЕЛ КОЛОННЫ</text><text x="1250" y="840">МЕТАЛЛОКОНСТРУКЦИИ</text><text x="1250" y="872">СХЕМА КАРКАСА</text><text x="1490" y="916">МК</text></g>
  </svg>`;
  hero.append(pattern);
  new IntersectionObserver(entries => {
    pattern.dataset.running = String(entries[0].isIntersecting);
  }).observe(hero);
})();
