// Фон: снег, сугробы, три ёлки, дата-центр и заснеженный заголовок
(() => {
  const c = document.getElementById('bg'), g = c.getContext('2d');
  let W, H;
  const flakes = Array.from({length: 48}, () => ({x: Math.random(), y: Math.random(), s: 10 + Math.random() * 18, p: Math.random() * 6}));
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    c.width = Math.max(1, Math.round(W * dpr)); c.height = Math.max(1, Math.round(H * dpr));
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const dot = (x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const poly = (color, ...p) => { g.fillStyle = color; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.fill(); };
  function tree(x, base, h, t) {
    const colors = ['#ff6b7a', '#ffcf5c', '#8fe9ff', '#d6a2ff'];
    g.fillStyle = '#7a5238'; g.fillRect(x - 5, base - h * 0.14, 10, h * 0.14);
    for (let i = 0; i < 3; i++) {
      const y = base - h * (0.1 + i * 0.24), half = h * 0.36 * (1 - i * 0.22), top = y - h * 0.42;
      poly('#1f7a5a', [x - half, y], [x, top], [x + half, y]);
      poly('#eef7ff', [x - half * 0.35, top + h * 0.15], [x, top], [x + half * 0.35, top + h * 0.15], [x, top + h * 0.11]);
      for (let j = 0; j < 5; j++) {
        const u = j / 4 - 0.5;
        g.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + i + j));
        dot(x + u * half * 1.3, y - h * 0.11 + Math.abs(u) * h * 0.08, h / 45, colors[(i + j) % 4]);
        g.globalAlpha = 1;
      }
      dot(x - half * 0.7, y, h / 28, colors[i]); dot(x + half * 0.7, y, h / 28, colors[i + 1]);
    }
    dot(x, base - h, h / 22, '#ffcf5c');
  }
  function dataCenter(x, base, w, t) {
    const h = w * 0.55;
    g.fillStyle = '#3a5291'; g.fillRect(x, base - h, w, h);
    g.fillStyle = '#eef7ff'; g.fillRect(x - 5, base - h - 8, w + 10, 10);
    for (let i = 0; i < 9; i++) poly('#bfefff', [x + i * w / 9 + 4, base - h + 2], [x + i * w / 9 + 12, base - h + 2], [x + i * w / 9 + 8, base - h + 10 + (i % 3) * 5]);
    g.fillStyle = '#0c1634'; g.fillRect(x + w * 0.08, base - h * 0.74, w * 0.84, h * 0.24);
    g.fillStyle = '#8fe9ff'; g.font = `bold ${w * 0.09}px Comfortaa, sans-serif`;
    g.fillText('ДАТА-ЦЕНТР', x + w / 2, base - h * 0.57);
    for (let i = 0; i < 21; i++) {
      g.fillStyle = Math.sin(t * 3 + i * 1.7) > 0 ? '#5dffb0' : '#ffcf5c';
      g.fillRect(x + w * 0.1 + (i % 7) * w * 0.125, base - h * 0.4 + Math.floor(i / 7) * h * 0.12, w * 0.04, h * 0.05);
    }
  }
  // Программист за ноутбуком на крыше нижнего дата-центра (только во время миссии).
  function programmer(x, roof, w, scene) {
    if (!window.ProgrammerAvatar?.drawAt) return;
    const aw = w * 1.1, s = aw / 520, ax = x + (w - aw) / 2, ay = roof - 322 * s;
    const outfit = window.GameShop?.getEquipped?.() || {};
    window.ProgrammerAvatar.drawAt(g, ax, ay, aw, 360 * s, scene.clock, outfit, true);
    codeBursts(ax + 260 * s, ay + 182 * s, scene.bursts);
  }
  // При каждом пойманном объекте код вылетает из экрана ноутбука.
  function codeBursts(startX, startY, bursts) {
    const snippets = ['const bug = fixed;', 'if (build) deploy();', 'commit("great job");', '0101  { }  </>', 'while (coding) { ♥ }'];
    for (const b of bursts) {
      const p = Math.min(1, b.age / b.duration);
      const text = snippets[Math.floor(b.seed * snippets.length) % snippets.length];
      const width = Math.min(190, Math.max(112, text.length * 6.7));
      const x = Math.min(startX + Math.sin(p * 5 + b.seed * 8) * (12 + p * 20), W - width);
      const y = startY - p * 105;
      g.save();
      g.globalAlpha = Math.sin(Math.PI * p) * .95;
      g.font = 'bold 11px ui-monospace, monospace';
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillStyle = '#07152be8'; g.strokeStyle = '#68e8c5'; g.lineWidth = 1;
      g.beginPath(); g.roundRect(x - 8, y - 12, width, 25, 6); g.fill(); g.stroke();
      g.fillStyle = '#8fffd0'; g.fillText(text, x, y + 1, width - 12);
      g.restore();
    }
  }
  let lastFrame = 0, decorRaf = null;
  function frame(ms) {
    decorRaf = null;
    if (document.visibilityState === 'hidden') return;
    const dt = lastFrame ? Math.min((ms - lastFrame) / 1000, .08) : 1 / 60;
    lastFrame = ms;
    const t = ms / 1000, k = Math.max(0.5, Math.min(1, W / 1400)), base = H - 24;
    g.clearRect(0, 0, W, H);
    g.textAlign = 'center';
    g.fillStyle = '#ffffffaa';
    for (const f of flakes) {
      f.y = (f.y + dt * f.s * 60 / 40000) % 1;
      g.font = f.s + 'px sans-serif';
      g.fillText('❄', f.x * W + Math.sin(t + f.p) * 20, f.y * H);
    }
    // сугробы и лёд
    g.fillStyle = '#dcefff';
    g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= W + 80; x += 80) g.quadraticCurveTo(x - 40, base - 14 - (x % 3) * 4, x, base);
    g.lineTo(W, H); g.fill();
    g.fillStyle = '#8fd8f599'; g.fillRect(0, H - 10, W, 10);
    tree(75 * k, base, 170 * k, t); tree(170 * k, base, 125 * k, t); tree(240 * k, base, 85 * k, t);
    const scene = window.MissionScene?.();
    // Во время миссии дата-центр подстраивается под свободное поле справа от игры.
    const side = (W - 960) / 2;
    const bw = !scene?.running ? 230 * k : side >= 150 ? Math.min(230, side - 20) : W > 680 ? 150 : 120;
    const bx = W - bw - 20;
    dataCenter(bx, base, bw, t);
    if (scene?.running) programmer(bx, base - bw * 0.55 - 8, bw, scene);
    decorRaf = requestAnimationFrame(frame);
  }
  addEventListener('resize', size); size(); decorRaf = requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && decorRaf !== null) {
      cancelAnimationFrame(decorRaf); decorRaf = null;
    } else if (document.visibilityState !== 'hidden' && decorRaf === null) {
      lastFrame = 0; decorRaf = requestAnimationFrame(frame);
    }
  });

  // заголовок: снег на верхних краях букв, сосульки под нижними
  function title() {
    const cv = document.getElementById('title'), x = cv.getContext('2d', {willReadFrequently: true});
    x.font = '700 76px Comfortaa, "Trebuchet MS", sans-serif'; x.textAlign = 'center';
    x.fillStyle = '#4fbfe8'; x.fillText('Спаси релиз', 300, 85);
    const d = x.getImageData(0, 0, 600, 130).data, on = (i, j) => d[(j * 600 + i) * 4 + 3] > 128;
    for (let i = 0; i < 600; i++) {
      let top = -1, bottom = -1;
      for (let j = 0; j < 130; j++) if (on(i, j)) { if (top < 0) top = j; bottom = j; }
      if (top < 0) continue;
      x.fillStyle = '#fff'; x.fillRect(i, top - 3, 1, 9 + Math.sin(i / 5) * 3);
      if (i % 17 === 0) poly2(x, i, bottom - 2, 10 + (i % 5) * 4);
    }
  }
  function poly2(x, i, y, len) {
    x.fillStyle = '#d4f4ff'; x.beginPath();
    x.moveTo(i - 4, y); x.lineTo(i + 4, y); x.lineTo(i, y + len); x.fill();
  }
  document.fonts.load('700 76px Comfortaa', 'Спаси релиз').then(title, title);
})();
