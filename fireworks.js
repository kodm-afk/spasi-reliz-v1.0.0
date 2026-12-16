// Новогодний салют за выполненную миссию: рисуется поверх всей страницы и не мешает кликам.
(() => {
  const c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50;display:none';
  document.body.appendChild(c);
  const g = c.getContext('2d');
  const colors = ['#ff6b7a', '#ffcf5c', '#8fe9ff', '#d6a2ff', '#5dffb0'];
  let raf = null, sparks = [], W, H, time, next, last;

  function explode() {
    const x = W * (0.12 + Math.random() * 0.76), y = H * (0.12 + Math.random() * 0.4);
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 70; i++) {
      const a = i / 70 * Math.PI * 2, v = 90 + Math.random() * 190;
      sparks.push({x, y, color, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1 + Math.random() * 0.7});
    }
  }
  function frame(ms) {
    const dt = Math.min(Math.max(0, (ms - last) / 1000), 0.05);
    last = ms; time += dt; next -= dt;
    if (time < 4.5 && next <= 0) { explode(); next = 0.35; }
    g.clearRect(0, 0, W, H);
    g.lineCap = 'round'; g.lineWidth = 3;
    for (const p of sparks) {
      p.life -= dt;
      const drag = Math.exp(-1.6 * dt);
      p.vx *= drag; p.vy = p.vy * drag + 110 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      g.globalAlpha = Math.max(0, Math.min(1, p.life));
      g.strokeStyle = p.color;
      g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 0.06, p.y - p.vy * 0.06); g.stroke();
    }
    sparks = sparks.filter(p => p.life > 0);
    // Крупная надпись по центру с мягким появлением и исчезновением.
    g.globalAlpha = Math.max(0, Math.min(1, time * 3, (5 - time) * 1.5));
    g.font = `800 ${Math.min(56, W / 13)}px system-ui, sans-serif`;
    g.textAlign = 'center'; g.lineWidth = 8; g.lineJoin = 'round';
    g.strokeStyle = '#0c1634'; g.fillStyle = '#ffcf5c';
    g.strokeText('РЕЛИЗ СПАСЁН! 🎉', W / 2, H * 0.22);
    g.fillText('РЕЛИЗ СПАСЁН! 🎉', W / 2, H * 0.22);
    g.globalAlpha = 1;
    if (time < 5 || sparks.length) raf = requestAnimationFrame(frame);
    else stop();
  }
  function stop() {
    if (raf !== null) cancelAnimationFrame(raf);
    raf = null; sparks = []; c.style.display = 'none';
  }
  function start() {
    stop();
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    c.width = Math.round(W * d); c.height = Math.round(H * d);
    g.setTransform(d, 0, 0, d, 0, 0);
    c.style.display = 'block';
    time = next = 0; last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  window.Fireworks = {start, stop};
})();
