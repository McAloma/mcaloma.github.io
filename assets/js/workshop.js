(() => {
  const shop = document.querySelector('.workshop');
  const stage = shop.querySelector('.theater');
  const projection = stage.querySelector('.projection');
  const diagram = projection.querySelector('canvas').getContext('2d');
  const caption = projection.querySelector('figcaption');
  const magic = stage.querySelector('.magic');
  const fx = magic.getContext('2d');
  const replay = shop.querySelector('.replay');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const items = [...shop.querySelectorAll('[data-item]')];
  const papers = shop.querySelectorAll('[data-paper]');
  const skins = shop.querySelectorAll('[data-skin]');
  if (!fx || !diagram || !window.drawTechnique) return;

  // The two art sets share the same paper IDs, but the equipment sits at
  // slightly different points in each illustration.
  const art = document.querySelector('#art-style');
  const sprites = shop.querySelectorAll('img[data-original]');
  for (const sprite of sprites) sprite.dataset.pixel = sprite.getAttribute('src');
  function setArt(style) {
    shop.dataset.art = style;
    for (const sprite of sprites) {
      if (sprite.getAttribute('src') !== sprite.dataset[style]) sprite.src = sprite.dataset[style];
    }
  }
  let initialArt = 'pixel';
  try { if (localStorage.getItem('mc-art') === 'original') initialArt = 'original'; } catch {}
  setArt(initialArt);
  art.hidden = false;
  art.addEventListener('click', () => {
    const style = shop.dataset.art === 'pixel' ? 'original' : 'pixel';
    setArt(style);
    try { localStorage.setItem('mc-art', style); } catch {}
    measure();
  });

  // Focal points on the displayed artwork, including the two mirrored skins.
  const origins = {
    urica: [.26, .44], scar: [.21, .2], dephn: [.09, .69], phn: [.19, .62],
    'mesic-3d': [.25, .49], mesic: [.27, .62], hires: [.08, .57], scarnet: [.3, .61],
    fafcnn: [.48, .46], dadin: [.54, .102], omcnic: [.43, .75], 'pos-clasnet': [.24, .16]
  };
  const pixelOrigins = {
    urica: [.25, .42], scar: [.19, .16], dephn: [.07, .73], phn: [.18, .65],
    'mesic-3d': [.18, .49], mesic: [.22, .61], hires: [.083, .55], scarnet: [.3, .64],
    fafcnn: [.49, .46], dadin: [.52, .068], omcnic: [.42, .77], 'pos-clasnet': [.18, .1]
  };
  let current, skin, color, start, frame, progress = 0;
  let source, target, length, radius;
  diagram.scale(2, 2);

  function measure() {
    const rect = stage.getBoundingClientRect();
    const actor = skin.getBoundingClientRect();
    const panel = projection.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    magic.width = Math.round(rect.width * dpr);
    magic.height = Math.round(rect.height * dpr);
    fx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [x, y] = (shop.dataset.art === 'pixel' ? pixelOrigins : origins)[current];
    // Match object-fit: contain, aligned to the bottom center of the slot.
    const ratio = skin.naturalWidth / skin.naturalHeight || 1;
    const width = Math.min(actor.width, actor.height * ratio);
    const height = Math.min(actor.height, actor.width / ratio);
    source = [
      actor.left - rect.left + (actor.width - width) / 2 + width * x,
      actor.bottom - rect.top - height * (1 - y)
    ];
    target = panel.bottom < actor.top + actor.height * .2
      ? [panel.left - rect.left + panel.width * .76, panel.bottom - rect.top - 2]
      : [panel.right - rect.left - 3, panel.top - rect.top + panel.height * .46];
    length = Math.hypot(target[0] - source[0], target[1] - source[1]);
    radius = Math.max(8, Math.min(26, width / 14));
    effects();
  }

  // Local details are drawn in the equipment's coordinate system. The
  // illustration stays intact while blades, light, sand and petals move.
  function enchant(t, r) {
    if (t >= 1) return;
    const tau = 2 * Math.PI;
    const phase = t * tau;
    const pulse = .5 - .5 * Math.cos(phase * 3);
    fx.save();
    fx.strokeStyle = fx.fillStyle = '#fffee5';
    fx.lineWidth = 1.6;
    fx.lineJoin = 'round';
    fx.shadowColor = color;
    fx.shadowBlur = 6;
    fx.globalAlpha = Math.min(1, Math.sin(t * Math.PI) * 3);
    const stroke = points => {
      fx.beginPath();
      points.forEach(([x, y], i) => i ? fx.lineTo(x * r, y * r) : fx.moveTo(x * r, y * r));
      fx.stroke();
    };
    const orbit = (x, y, w, h, angle, start, extent) => {
      fx.beginPath();
      fx.ellipse(x * r, y * r, w * r, h * r, angle, start, start + extent);
      fx.stroke();
    };
    switch (current) {
      case 'urica':
        for (let i = 0; i < 3; i++) orbit(0, 0, 1.35, 1.35, 0, phase + i * tau / 3, 1.32);
        break;
      case 'scar':
        for (const d of [-1, 1]) orbit(0, 0, 2.15, 1.04, d * .48, d * phase * 2, 1.25);
        break;
      case 'dephn':
        for (const d of [-1, 1]) {
          const a = phase * 1.8 + d * Math.PI / 2;
          orbit(5.7, -2.7, 7.75, 5.45, -.65, a, 1.15);
          orbit(5.7, -2.7, 7.58, 5.3, -.65, a + .43, .76);
        }
        break;
      case 'phn':
        for (let i = 0; i < 6; i++) {
          orbit(0, 0, 1.35 + pulse * 1.55, 1.35 + pulse * 1.55, 0, i * tau / 6 + .08, .87);
        }
        break;
      case 'mesic-3d': {
        const y = 1.05 - 2.35 * pulse;
        stroke([[-1.7, y], [0, y - .5], [1.7, y], [0, y + .5], [-1.7, y]]);
        break;
      }
      case 'mesic': {
        const a = -2.6 + pulse * 2.5;
        stroke([[0, 0], [2.15 * Math.cos(a), 1.25 * Math.sin(a)]]);
        orbit(0, 0, 2.15, 1.25, 0, a - .42, .82);
        break;
      }
      case 'hires':
        orbit(0, 0, .7 + .15 * pulse, 1 + .18 * pulse, 0, phase * 2, 4.8);
        stroke([[-.62, pulse - .5], [.62, pulse - .5]]);
        break;
      case 'scarnet':
        for (let i = 0; i < 18; i++) {
          const p = (t * 6 + i / 18) % 1;
          fx.fillRect(Math.sin(i * 13) * r * .09, (p * p * 1.9 - .45) * r, 1.7, 1.7);
        }
        break;
      case 'fafcnn':
        fx.fillStyle = '#fff399';
        for (let i = 0; i < 14; i++) {
          const a = i * tau / 14;
          const p = (t * 2 + (i % 3) / 3) % 1;
          const d = r * (1.15 + 5 * p);
          fx.beginPath();
          fx.ellipse(d * Math.cos(a), d * Math.sin(a) + r * 3 * p * p, r * .21, r * .085, a + phase, 0, tau);
          fx.fill();
        }
        break;
      case 'dadin':
        for (const d of [-1, 1]) orbit(-1.65, 4.97, 3.25, 5.01, .34, 1.35 + phase * d, 1.17);
        break;
      case 'omcnic': {
        const stars = [[-1.8, .1], [-.7, -.5], [.3, .3], [1, -.55], [1.7, 0], [.6, .7], [-1.8, .1]];
        const n = 2 + Math.floor(t * (stars.length - 1));
        stroke(stars.slice(0, n));
        for (const [x, y] of stars.slice(0, n)) orbit(x, y, .08, .08, 0, 0, tau);
        break;
      }
      case 'pos-clasnet':
        stroke([[-1, .14], [-.55, .05], [-.25, .45], [.3, -.25 - pulse], [.76, .27], [1.3, -.26], [2.3, -.46]]);
        break;
    }
    fx.restore();
  }

  // Emit light from the actual equipment. The claw focuses three rays, the
  // twin blades cut opposing arcs, and the spyglass projects a cone of light.
  function effects() {
    fx.clearRect(0, 0, magic.width, magic.height);
    const t = progress;
    const charge = Math.sin(Math.PI * Math.min(1, t * 1.6));
    const aura = current === 'urica' ? '#ff64da' : color;
    fx.save();
    fx.translate(...source);
    enchant(t, radius);
    fx.rotate(Math.atan2(target[1] - source[1], target[0] - source[0]));
    const glow = fx.createRadialGradient(0, 0, 0, 0, 0, radius * (1 + charge));
    glow.addColorStop(0, '#fff');
    glow.addColorStop(.22, aura);
    glow.addColorStop(1, 'transparent');
    fx.fillStyle = glow;
    fx.globalAlpha = .55 + charge * .45;
    fx.fillRect(-radius * 2, -radius * 2, radius * 4, radius * 4);
    fx.shadowColor = color;
    fx.shadowBlur = 5;
    fx.lineCap = 'round';
    const spread = Math.min(length * .22, radius * 1.2);
    for (const i of [-1, 0, 1]) {
      const arc = (current === 'dephn' ? 2.1 : .65) * spread * i;
      const offset = current === 'urica' ? i * radius * .74 : 0;
      const end = current === 'hires' ? i * radius * 1.7 : i * radius * .35;
      const cy = arc * (1 + .3 * Math.sin(t * 16));
      fx.beginPath();
      fx.moveTo(0, offset);
      fx.quadraticCurveTo(length * .5, cy, length, end);
      fx.lineWidth = i === 0 ? 2 + 2 * charge : 1.3;
      fx.strokeStyle = i === 0 ? '#ffffeb' : color;
      fx.stroke();
      for (let j = 0; j < 4; j++) {
        const p = (t * 3 + i * .36 + j * .25 + 1) % 1;
        const y = (1 - p) ** 2 * offset + 2 * p * (1 - p) * cy + p ** 2 * end;
        fx.fillStyle = j % 2 ? '#fffde4' : color;
        fx.beginPath();
        fx.arc(length * p, y + Math.sin(p * 14 + j) * spread * .45, 1 + p * 1.6, 0, 2 * Math.PI);
        fx.fill();
      }
    }
    // Expanding ripples above the shield and the lens.
    if (current === 'phn' || current === 'hires') {
      fx.strokeStyle = color;
      for (let i = 0; i < 2; i++) {
        const p = (t * 3 + i / 2) % 1;
        fx.globalAlpha = (1 - p) * .86;
        fx.beginPath();
        fx.arc(0, 0, radius * (1 + p * 2), 0, 2 * Math.PI);
        fx.stroke();
      }
    }
    fx.restore();
  }

  function draw() {
    diagram.clearRect(0, 0, 280, 160);
    const text = window.drawTechnique(current, diagram, progress, color, document.documentElement.lang === 'zh-CN');
    if (text !== caption.textContent) caption.textContent = text;
    effects();
  }
  function tick(now) {
    progress = reduced.matches ? 1 : Math.max(0, Math.min(1, (now - start) / 5000));
    draw();
    if (progress < 1) frame = requestAnimationFrame(tick);
  }
  function cast(reveal) {
    cancelAnimationFrame(frame);
    if (reveal) {
      // Keep the cast in view, with enough room to read the selected paper.
      const top = stage.getBoundingClientRect().top;
      const overflow = shop.getBoundingClientRect().bottom - window.innerHeight;
      if (top < 0 || overflow > 0) {
        window.scrollBy({top: Math.min(top, overflow > 0 ? overflow : 0), behavior: reduced.matches ? 'instant' : 'smooth'});
      }
    }
    start = performance.now();
    measure();
    tick(start);
  }
  function equip(item, reveal = true) {
    current = item.dataset.item;
    // Keep the selected paper shareable without adding a history entry per click.
    if (reveal && location.hash !== '#equip-' + current) {
      history.replaceState(history.state, '', '#equip-' + current);
    }
    shop.dataset.tier = item.dataset.tier;
    color = getComputedStyle(item).getPropertyValue('--gem').trim();
    for (const button of items) button.setAttribute('aria-pressed', button === item);
    for (const paper of papers) paper.hidden = paper.dataset.paper !== current;
    for (const actor of skins) actor.hidden = actor.dataset.skin !== current;
    skin = stage.querySelector('[data-skin]:not([hidden])');
    cast(reveal);
  }

  // With scripting disabled the same icons are ordinary bibliography links.
  for (const [index, item] of items.entries()) {
    item.setAttribute('role', 'button');
    item.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      equip(item);
    });
    item.addEventListener('keydown', event => {
      if (event.key === ' ') {
        event.preventDefault();
        equip(item);
        return;
      }
      if (!event.key.startsWith('Arrow')) return;
      const columns = getComputedStyle(item.parentElement).gridTemplateColumns.split(' ').length;
      const delta = {ArrowDown: columns, ArrowUp: -columns, ArrowLeft: -1, ArrowRight: 1}[event.key];
      if (!delta) return;
      event.preventDefault();
      items[(index + delta + items.length) % items.length].focus();
    });
  }
  replay.addEventListener('click', () => cast(true));
  document.querySelector('#language').addEventListener('click', draw);
  reduced.addEventListener('change', () => cast(false));
  shop.querySelector('.hint').hidden = replay.hidden = projection.hidden = false;
  function fromLink() {
    const selected = items.find(item => location.hash === '#equip-' + item.dataset.item);
    if (selected) equip(selected);
    else if (!current) equip(items[0], false);
  }
  fromLink();
  window.addEventListener('hashchange', fromLink);
  const observer = new ResizeObserver(measure);
  for (const element of [stage, projection, ...skins]) observer.observe(element);
  for (const actor of skins) actor.addEventListener('load', () => {
    if (actor === skin) measure();
  });
})();
