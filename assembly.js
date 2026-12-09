(() => {
  const story = document.querySelector('.story');
  const canvas = document.querySelector('.assembly-canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  const photo = document.querySelector('.assembly-photo');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const positions = {
    near: { left: [78, 469], peak: [317, 306], right: [625, 505], leftBase: [81, 710], rightBase: [625, 859] },
    far: { left: [1018, 382], peak: [1217, 326], right: [1429, 414], leftBase: [1018, 543], rightBase: [1425, 580] },
  };
  const frameCount = 8;
  const building = Array.from({ length: frameCount }, (_, index) => {
    const depth = index / (frameCount - 1);
    return Object.fromEntries(Object.keys(positions.near).map(point => [point, pointBetween(positions.near[point], positions.far[point], depth)]));
  });
  const imageWidth = 1536;
  const imageHeight = 1024;
  let backdrop;
  let frame = 0;
  let previousProgress = -1;
  let previousWidth = 0;
  let previousHeight = 0;

  function clamp(value) {
    return Math.max(0, Math.min(1, value));
  }

  function range(progress, start, end) {
    return clamp((progress - start) / (end - start));
  }

  function ease(value) {
    return value * value * (3 - 2 * value);
  }

  function pointBetween(a, b, amount) {
    return [a[0] + (b[0] - a[0]) * amount, a[1] + (b[1] - a[1]) * amount];
  }

  function path(points, close = false) {
    context.beginPath();
    context.moveTo(...points[0]);
    for (const point of points.slice(1)) context.lineTo(...point);
    if (close) context.closePath();
  }

  function line(points, color, size) {
    path(points);
    context.strokeStyle = color;
    context.lineWidth = size;
    context.stroke();
  }

  function surface(points, color) {
    path(points, true);
    context.fillStyle = color;
    context.fill();
  }

  function drawBackdrop() {
    backdrop = document.createElement('canvas');
    backdrop.width = imageWidth;
    backdrop.height = imageHeight;
    const layer = backdrop.getContext('2d');
    layer.drawImage(photo, 0, 0, imageWidth, imageHeight);
    const fade = layer.createLinearGradient(0, 0, 0, imageHeight);
    fade.addColorStop(0, 'transparent');
    fade.addColorStop(.24, '#000');
    fade.addColorStop(.86, '#000');
    fade.addColorStop(1, 'transparent');
    layer.globalCompositeOperation = 'destination-in';
    layer.fillStyle = fade;
    layer.fillRect(0, 0, imageWidth, imageHeight);
    previousProgress = -1;
    requestRender();
  }

  function dimensions(a, b, offset, label) {
    const from = [a[0], a[1] + offset];
    const to = [b[0], b[1] + offset];
    const ink = '#426c7f8a';
    line([a, [from[0], from[1] + 30]], ink, 2);
    line([b, [to[0], to[1] + 30]], ink, 2);
    line([from, to], ink, 2);
    for (const [x, y] of [from, to]) line([[x - 11, y + 11], [x + 11, y - 11]], '#527989', 2.3);
    const center = pointBetween(from, to, .49);
    context.font = '24px Consolas, monospace';
    context.fillStyle = '#355970';
    context.fillText(label, center[0] - 25, center[1] - 13);
  }

  function drawBlueprint(opacity) {
    const { near, far } = positions;
    context.save();
    context.globalAlpha = opacity;
    surface([near.left, near.peak, near.right, near.rightBase, near.leftBase], '#7299ad22');
    surface([near.right, far.right, far.rightBase, near.rightBase], '#688fa333');
    surface([near.peak, far.peak, far.right, near.right], '#89afc03a');

    context.setLineDash([14, 11]);
    for (const section of building) {
      line([section.leftBase, section.left, section.peak, section.right, section.rightBase], '#547e947c', 2.2);
    }
    line([near.leftBase, far.leftBase, far.rightBase], '#547e9471', 2);
    line([near.left, far.left, far.peak], '#547e9471', 2);
    line([[32, 765], near.rightBase, [1480, 565]], '#527b9263', 1.8);
    context.setLineDash([]);

    const cyan = '#3c657c';
    line([near.leftBase, near.left, near.peak, near.right, near.rightBase, near.leftBase], cyan, 3.7);
    line([near.peak, far.peak, far.right, near.right], cyan, 3.7);
    line([far.right, far.rightBase, near.rightBase], cyan, 3.4);
    for (const depth of [.15, .31, .46, .61, .76, .9]) {
      line([pointBetween(near.peak, near.right, depth), pointBetween(far.peak, far.right, depth)], '#4b748971', 1.8);
    }
    for (const [left, right] of [[.33, .5], [.64, .75], [.86, .94]]) {
      const doorTop = (depth) => pointBetween(pointBetween(near.right, far.right, depth), pointBetween(near.rightBase, far.rightBase, depth), .26);
      line([pointBetween(near.rightBase, far.rightBase, left), doorTop(left), doorTop(right), pointBetween(near.rightBase, far.rightBase, right)], '#537d90', 2.4);
    }

    dimensions(near.leftBase, near.rightBase, 65, 'А–Б');
    dimensions(near.rightBase, far.rightBase, 65, '1–8');
    context.restore();
  }

  function beam(points, thickness) {
    line(points, '#355361', thickness + 4);
    line(points, '#7896a3', thickness);
    context.save();
    context.translate(-2.2, -2.6);
    line(points, '#dbebed', Math.max(2, thickness * .22));
    context.restore();
  }

  function drawStructure(progress, opacity) {
    const { near, far } = positions;
    context.save();
    context.globalAlpha = opacity;
    const pad = range(progress, .06, .23);
    if (pad > 0) {
      context.save();
      context.globalAlpha *= pad;
      const shape = [near.leftBase, near.rightBase, far.rightBase, far.leftBase];
      surface(shape, '#a4bdc8');
      surface([near.leftBase, near.rightBase, [near.rightBase[0], near.rightBase[1] + 15], [near.leftBase[0], near.leftBase[1] + 15]], '#7999a7');
      line([...shape, near.leftBase], '#6c8d9d', 3);
      context.restore();
    }

    // Raise the portal frames from back to front so nearer beams cover the farther ones.
    for (let index = building.length - 1; index >= 0; index -= 1) {
      const portal = building[index];
      const start = .12 + (building.length - 1 - index) * .037;
      const post = ease(range(progress, start, start + .11));
      const rafter = ease(range(progress, start + .052, start + .20));
      const thickness = 14 - index * .85;
      if (post > 0) {
        beam([portal.leftBase, pointBetween(portal.leftBase, portal.left, post)], thickness);
        beam([portal.rightBase, pointBetween(portal.rightBase, portal.right, post)], thickness);
      }
      if (rafter > 0) {
        context.save();
        context.globalAlpha *= Math.min(rafter * 2.4, 1);
        context.translate(0, -117 * (1 - rafter));
        beam([portal.left, portal.peak, portal.right], thickness);
        beam([portal.left, portal.right], thickness * .52);
        for (const segment of [.24, .52, .78]) {
          const base = pointBetween(portal.left, portal.right, segment);
          const roof = segment < .5
            ? pointBetween(portal.left, portal.peak, segment * 2)
            : pointBetween(portal.peak, portal.right, segment * 2 - 1);
          beam([base, roof], thickness * .36);
        }
        context.restore();
      }
    }

    const secondary = ease(range(progress, .36, .58));
    if (secondary > 0) {
      for (const step of [0, .24, .49, .74, 1]) {
        const back = pointBetween(far.peak, far.right, step);
        const front = pointBetween(near.peak, near.right, step);
        beam([back, pointBetween(back, front, secondary)], 5);
      }
      for (const step of [.32, .67]) {
        const back = pointBetween(far.right, far.rightBase, step);
        const front = pointBetween(near.right, near.rightBase, step);
        beam([back, pointBetween(back, front, secondary)], 5);
      }
    }
    context.restore();
  }

  function photoPanel(points, progress, start, end, lift) {
    const arrival = ease(range(progress, start, end));
    if (!arrival) return;

    context.save();
    context.translate(0, -lift * (1 - arrival));
    context.globalAlpha = Math.min(1, arrival * 1.35);
    path(points, true);
    if (photo.naturalWidth) {
      context.clip();
      context.drawImage(photo, 0, 0, imageWidth, imageHeight);
    } else {
      context.fillStyle = '#657983';
      context.fill();
    }
    context.restore();

    if (arrival < 1) {
      context.save();
      context.translate(0, -lift * (1 - arrival));
      context.globalAlpha = arrival * (1 - arrival);
      line([...points, points[0]], '#ffe1a0', 9);
      context.restore();
    }
  }

  function drawCladding(progress) {
    const { near, far } = positions;
    const sidingBays = 8;
    for (let index = sidingBays - 1; index >= 0; index -= 1) {
      const from = index / sidingBays;
      const to = (index + 1.015) / sidingBays;
      const siding = [
        pointBetween(near.right, far.right, from), pointBetween(near.right, far.right, to),
        pointBetween(near.rightBase, far.rightBase, to), pointBetween(near.rightBase, far.rightBase, from),
      ];
      const first = .51 + (sidingBays - 1 - index) * .025;
      photoPanel(siding, progress, first, first + .14, 170);
    }
    photoPanel([near.left, near.peak, near.right, near.rightBase, near.leftBase], progress, .61, .8, 145);

    const roofBays = 7;
    for (let index = roofBays - 1; index >= 0; index -= 1) {
      const from = index / roofBays;
      const to = (index + 1.018) / roofBays;
      const roof = [
        pointBetween(near.peak, far.peak, from), pointBetween(near.peak, far.peak, to),
        pointBetween(near.right, far.right, to), pointBetween(near.right, far.right, from),
      ];
      const first = .63 + (roofBays - 1 - index) * .026;
      photoPanel(roof, progress, first, first + .15, 195);
    }
  }

  function render() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const runway = Math.max(1, story.offsetHeight - height - Math.min(height * .28, 245));
    const progress = motion.matches ? 1 : clamp(-story.getBoundingClientRect().top / runway);
    if (progress === previousProgress && width === previousWidth && height === previousHeight) return;
    previousProgress = progress;
    previousWidth = width;
    previousHeight = height;

    const ratio = Math.min(devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.lineCap = 'round';
    context.lineJoin = 'round';

    const compact = width <= 760;
    const finish = ease(range(progress, .81, 1));
    const blueprintScale = Math.min(width * (compact ? .96 : .88) / 1495, height * .82 / 760);
    const photoScale = compact ? width / imageWidth : Math.min(Math.max(width / imageWidth, height / imageHeight), width * 1.1 / imageWidth);
    const scale = blueprintScale + (photoScale - blueprintScale) * finish;
    const blueprintCenter = [width * (compact ? .5 : .59), height * (compact ? .63 : .58)];
    const photoCenter = [width * .53, height * (compact ? .37 : .39)];
    context.translate(...pointBetween(blueprintCenter, photoCenter, finish));
    context.scale(scale, scale);
    context.translate(...pointBetween([-751, -595], [-768, -512], finish));

    const schematic = 1 - range(progress, .12, .48);
    const photograph = ease(range(progress, .82, 1));
    if (schematic > 0) drawBlueprint(schematic);
    if (progress > .06 && photograph < 1) drawStructure(progress, 1 - photograph);
    if (progress > .51 && photograph < 1) drawCladding(progress);
    if (backdrop && photograph > 0) {
      context.globalAlpha = photograph;
      context.drawImage(backdrop, 0, 0);
      context.globalAlpha = 1;
    } else if (photograph === 1) {
      drawCladding(1);
    }
  }

  function requestRender() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      render();
    });
  }

  window.addEventListener('scroll', requestRender, { passive: true });
  window.addEventListener('resize', requestRender);
  motion.addEventListener('change', requestRender);
  const observer = new ResizeObserver(requestRender);
  observer.observe(story);
  observer.observe(canvas);
  if (photo.complete && photo.naturalWidth) drawBackdrop();
  else photo.addEventListener('load', drawBackdrop, { once: true });
  requestRender();
})();
