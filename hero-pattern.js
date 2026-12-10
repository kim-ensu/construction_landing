(() => {
  const hero = document.querySelector('.hero');
  const pattern = document.createElement('div');
  pattern.className = 'hero-line-pattern';
  pattern.setAttribute('aria-hidden', 'true');
  const bays = Array.from({ length: 10 }, (_, index) => {
    const x = 90 + index * 82;
    return `<path class="blueprint-axis" d="M${x} 50V585"/><circle cx="${x}" cy="50" r="10"/><text x="${x}" y="54">${index + 1}</text><text x="${x + 41}" y="75">6 000</text><path d="M${x - 6} 114h12v12h-12z M${x - 6} 494h12v12h-12z M${x - 4} 65v19m-5-5 10-10 M${x} 80h82 M${x + 24} 155h34v115h-34z M${x + 24} 280h34v115h-34z M${x + 24} 405h34v50h-34z"/>`;
  });
  const floorLines = Array.from({ length: 9 }, (_, index) =>
    `<path class="blueprint-fine" d="M90 ${140 + index * 40}H910"/>`
  );
  const elevation = Array.from({ length: 10 }, (_, index) => {
    const x = 90 + index * 82;
    return `<path d="M${x} 850V670h8v180 M${x} 710h82v140 M${x + 18} 850V767h46v83 M${x + 18} 780h46m-46 14h46m-46 14h46m-46 14h46 M${x} 871v20m-5-5 10-10 M${x} 885h82"/><text x="${x + 41}" y="880">6 000</text>`;
  });
  const purlins = Array.from({ length: 8 }, (_, index) => {
    const x = 1085 + index * 49;
    const y = index < 4 ? 285 - index * 21 : 222 + (index - 4) * 21;
    return `<path d="M${x} ${y}v${320 - y}"/>`;
  });
  const bolts = Array.from({ length: 4 }, (_, index) =>
    `<circle cx="${1135 + index % 2 * 40}" cy="${605 + Math.floor(index / 2) * 40}" r="6"/>`
  );
  const connections = [
    '<path d="M50 20h110v160H50z M30 50h150v100H30z M95 20v160m20-160v160 M30 92h150m-150 16h150"/><circle cx="65" cy="70" r="6"/><circle cx="145" cy="70" r="6"/><circle cx="65" cy="130" r="6"/><circle cx="145" cy="130" r="6"/>',
    '<path d="M30 35h160v18H30z M102 53h16v120h-16z M30 173h160v18H30z M80 53v120m60-120v120 M30 35l72 138m16 0 72-138"/>',
    '<circle cx="110" cy="110" r="86"/><circle cx="110" cy="110" r="60"/><circle cx="110" cy="110" r="22"/><path d="M10 110h200 M110 10v200 M65 65l90 90m-90 0 90-90"/>',
    '<path d="M25 180V50h25v110h145v20z M50 50l145 110 M62 145l12-12m0 12 12-12m0 12 12-12m0 12 12-12 M25 50h170v130"/><circle cx="38" cy="84" r="5"/><circle cx="38" cy="130" r="5"/><circle cx="95" cy="172" r="5"/><circle cx="155" cy="172" r="5"/>',
    '<path d="M20 170l90-130 90 130H20Z M20 170h180v20H20z M65 170V105h90v65 M85 105V75h50v30 M105 40h10v150"/>'
  ];
  const detailRow = connections.map((drawing, index) => {
    const x = 85 + index * 370;
    return `<g transform="translate(${x} 1070)">${drawing}<path d="M20 220h180m-180-8v16m180-16v16 M225 35v155m-8-155h16m-16 155h16"/><text x="110" y="214">${[420, 600, 280, 360, 540][index]}</text><text x="247" y="120">${[320, 450, 280, 240, 380][index]}</text></g>`;
  });
  const sideDetails = connections.slice(0, 3).map((drawing, index) =>
    `<g transform="translate(1670 ${100 + index * 305})">${drawing}<path d="M20 220h180m-180-8v16m180-16v16"/><text x="110" y="214">${[420, 600, 280][index]}</text></g>`
  );
  pattern.innerHTML = `<svg viewBox="0 0 2000 1400" preserveAspectRatio="xMidYMid slice" fill="none">
    <g class="blueprint-geometry">
      <path class="blueprint-fine" d="M30 20H1970V1380H30Z M45 35H1955V1365H45Z"/>
      <path d="M90 120H910V500H90Z M99 129H901V491H99Z M80 110H920V510H80Z M90 310H910 M105 550H910 M90 530v35m820-35v35m-825-10 10-10m810 10 10-10"/>
      <path class="blueprint-axis" d="M55 120H960 M55 310H960 M55 500H960"/>
      ${bays.join('')}${floorLines.join('')}
      <path class="blueprint-axis" d="M910 50V585"/><circle cx="910" cy="50" r="10"/><text x="910" y="54">11</text>
      <path d="M90 850V670L500 610L910 670V850H90Z M90 685L500 625L910 685 M90 710H910 M90 740H910 M65 610v240m-12-240h24m-24 240h24 M90 910H910"/>
      ${elevation.join('')}
      <path d="M1080 450V285L1280 195L1480 285V450 M1080 285H1480 M1080 300L1280 211L1480 300 M1080 320H1480 M1080 450h20v-150m360 0v150h20 M1060 450h60m340 0h40 M1080 480H1480m-400-16v28m400-28v28m-405-7 10-10m390 10 10-10"/>
      ${purlins.join('')}
      <circle cx="1155" cy="625" r="93"/><circle class="blueprint-fine" cx="1155" cy="625" r="99"/>
      <path d="M1120 545h70v160h-70z M1100 565h110v120h-110z M1150 545v160m10-160v160 M1100 615h110m-110 20h110 M1248 625h60l25 20h135 M1308 625v-70h160 M1090 744h130m-130-10v20m130-20v20"/>
      ${bolts.join('')}
      <path class="blueprint-axis" d="M1040 625h230 M1155 515v220"/>
      <path d="M1060 920V830l80-45 80 45v90z M1060 830h160 M1060 920l80-135 80 135 M1080 920v-70h120v70 M1240 800h250v120h-250z M1240 800l250 120m-250 0 250-120 M1240 860h250m-125-60v120 M1040 950h450m-450-10v20m450-20v20"/>
      ${detailRow.join('')}${sideDetails.join('')}
    </g>
    <g class="blueprint-dimensions"><text x="500" y="542">60 000</text><text x="500" y="904">60 000</text><text x="1280" y="472">24 000</text><text x="1155" y="738">420</text><text x="1400" y="548">12</text><text x="1400" y="638">24</text><text x="1265" y="944">1 200</text><text x="65" y="735" transform="rotate(-90 65 735)">9 000</text></g>
  </svg>`;
  hero.append(pattern);
  new IntersectionObserver(entries => {
    pattern.dataset.running = String(entries[0].isIntersecting);
  }).observe(hero);
})();
