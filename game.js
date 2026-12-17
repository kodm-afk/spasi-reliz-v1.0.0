const $ = id => document.getElementById(id);
const canvas = $('c'), ctx = canvas.getContext('2d');
// mix: верхние границы вероятности для бага, фрагмента и патча (остальное — кофе)
const MISSIONS = [
  {name: 'Спаси релиз', text: (g, t) => `Соберите фрагменты коммита: ${g} за ${t} с.`, time: 120, goal: 25, type: 'files', mix: [0.55, 0.87, 0.94]},
  {name: 'Охота на баги', text: (g, t) => `Исправьте баги 🐞: ${g} за ${t} с.`, time: 100, goal: 40, type: 'kills', mix: [0.75, 0.87, 0.94]},
  {name: 'Ночное дежурство', text: (g, t) => `Продержитесь ${t} с и не дайте серверу замёрзнуть.`, time: 90, goal: 90, type: 'survive', mix: [0.8, 0.85, 0.93]},
  {name: 'Баг-снеговик', text: (g, t) => `Победите босса за ${t} с. Попаданий нужно: ${g}.`, time: 90, goal: 25, type: 'boss', mix: [0.5, 0.75, 0.9]},
  {name: 'Премия за код', text: (g, t) => `Наберите очки: ${g} за ${t} с. Берегите комбо!`, time: 90, goal: 1500, type: 'score', mix: [0.45, 0.88, 0.94]},
  {name: 'Секретный протокол', text: (g, t) => `Найдите редкие золотые артефакты: ${g} за ${t} с.`, time: 100, goal: 10, type: 'shards', mix: [0.42, 0.76, 0.9]},
  {name: 'Продержись как можно дольше', text: () => 'Бесконечная смена: собирай патчи, лови багов и не дай обледенению заполнить шкалу. С каждой минутой темп растёт.', time: 999999, goal: 0, type: 'endurance', mix: [0.62, 0.82, 0.94]},
];
let M = MISSIONS[0], LIMIT = M.time, kills = 0, shards = 0, missionIndex = 0;
// Миссия с учётом выбранной длительности: цель меняется пропорционально времени (у босса — нет).
function pickMission() {
  missionIndex = +$('mission').value || 0;
  const base = MISSIONS[missionIndex];
  const time = +$('duration').value || base.time;
  const goal = base.type === 'boss' ? base.goal : Math.max(1, Math.round(base.goal * time / base.time));
  M = {...base, time, goal};
  LIMIT = M.time;
}
// Для стандартного времени ключ рекорда прежний, старые рекорды сохраняются.
const bestKey = () => 'best' + missionIndex + (M.time === MISSIONS[missionIndex].time ? '' : '_' + M.time);
let W, H, items = [], ice = 0, got = 0, left = LIMIT, running = false, spawn = 0, last = 0;
let loopRaf = null, hudTimer = 0, missionClock = 0, petCooldown = 0;
let combo = 0, bestCombo = 0, slow = 0, boss = null, bossDone = false, score = 0, audio;
const best = () => { try { return +localStorage.getItem(bestKey()) || 0; } catch { return 0; } };
// колокольчик: чистый тон с обертоном и долгим затуханием
function bell(freq, delay = 0) {
  if (!audio || muted) return;
  const t = audio.currentTime + delay;
  for (const [mul, vol] of [[1, 0.06], [2.76, 0.02]]) {
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq * mul;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + 0.5);
  }
}
// хруст снега: короткий приглушённый шум
function crunch() {
  if (!audio || muted) return;
  const n = Math.floor(audio.sampleRate * 0.18);
  const buf = audio.createBuffer(1, n, audio.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) * (Math.random() < 0.3 ? 1 : 0.2);
  const src = audio.createBufferSource(), f = audio.createBiquadFilter();
  src.buffer = buf; f.type = 'lowpass'; f.frequency.value = 1800;
  src.connect(f).connect(audio.destination);
  src.start();
}
const snow = Array.from({length: 70}, () => ({x: Math.random(), y: Math.random(), s: Math.random() * 2 + 1}));

function resize() {
  const r = canvas.getBoundingClientRect();
  const d = Math.min(window.devicePixelRatio || 1, 1.5);
  W = Math.max(1, r.width); H = Math.max(1, r.height);
  const pixelW = Math.max(1, Math.round(W * d));
  const pixelH = Math.max(1, Math.round(H * d));
  if (canvas.width !== pixelW || canvas.height !== pixelH) {
    canvas.width = pixelW; canvas.height = pixelH;
  }
  ctx.setTransform(d, 0, 0, d, 0, 0);
}

// Игровое пространство занимает всю ширину поля.
function playWidth() {
  return W;
}

function progress() {
  if (M.type === 'endurance') return `выживание ${Math.floor(missionClock)} с`;
  if (M.type === 'files') return `коммит ${got}/${M.goal}`;
  if (M.type === 'kills') return `баги ${kills}/${M.goal}`;
  if (M.type === 'survive') return `${Math.floor(LIMIT - left)}/${M.goal} с`;
  if (M.type === 'boss') return `удары по боссу ${boss ? M.goal - boss.hp : bossDone && score >= 500 ? M.goal : 0}/${M.goal}`;
  if (M.type === 'shards') return `артефакты ${shards}/${M.goal}`;
  return `очки ${score}/${M.goal}`;
}
function check() {
  if ((M.type === 'files' && got >= M.goal) || (M.type === 'kills' && kills >= M.goal) ||
      (M.type === 'score' && score >= M.goal) || (M.type === 'shards' && shards >= M.goal)) end(true);
}

function hud() {
  $('files').textContent = `${progress()}, очки: ${score}, комбо ×${mult()} (лучшее ${bestCombo})`;
  $('ice').textContent = `Обледенение: ${ice}%`;
  $('time').textContent = M.type === 'endurance' ? `Смена: ${Math.floor(missionClock)} с` : `До полуночи: ${Math.ceil(left)} с`;
}

const mult = () => 1 + Math.min(4, Math.floor(combo / 5));

let fx = [], codeBursts = [], paused = false, level = 1, wall = 0, pulseGlow = 0, cd = {heat: 0, wall: 0, pulse: 0};
function burst(x, y, color, text) {
  for (let i = 0; i < 10; i++) fx.push({x, y, color, vx: Math.random() * 200 - 100, vy: Math.random() * 200 - 100, t: 0.5});
  if (text) fx.push({x, y, color: '#fff', text, vx: 0, vy: -50, t: 0.8});
}
function ability(name) {
  if (!running || paused || cd[name] > 0) return;
  if (name === 'heat') { ice = Math.max(0, ice - 30); cd.heat = 25; }
  else if (name === 'wall') { wall = 6; cd.wall = 30; }
  else {
    pulseGlow = 1.1; cd.pulse = 35;
    const removed = items.filter(o => o.type === 'bug').length;
    items = items.filter(o => o.type !== 'bug');
    kills += removed;
    ice = Math.max(0, ice - 12); combo += Math.min(removed, 5);
    burst(W / 2, H * .55, '#c9b6ff', `ИМПУЛЬС −${removed} багов`);
  }
  bell(784); hud();
}
function togglePause() {
  if (!running || picking) return;
  paused = !paused;
  $('pause').textContent = paused ? '▶ Продолжить (P)' : '⏸ Пауза (P)';
  if (paused && loopRaf !== null) { cancelAnimationFrame(loopRaf); loopRaf = null; }
  if (!paused) scheduleGameLoop();
}
$('heat').onclick = () => ability('heat');
$('wall').onclick = () => ability('wall');
$('pulse').onclick = () => ability('pulse');
$('pause').onclick = togglePause;
addEventListener('keydown', e => {
  if (e.key === '1') ability('heat');
  if (e.key === '2') ability('wall');
  if (e.key === '3') ability('pulse');
  if (e.code === 'KeyP') togglePause();
});

function add() {
  const n = Math.random();
  let type = n < M.mix[0] ? 'bug' : n < M.mix[1] ? 'file' : n < M.mix[2] ? 'patch' : 'coffee';
  if (Math.random() < 0.04) type = 'gift';
  if (Math.random() < 0.075) type = 'shard';
  else if (Math.random() < 0.045) type = 'battery';
  const fieldW = playWidth();
  items.push({type, x: 28 + Math.random() * Math.max(48, fieldW - 56), y: -30,
    v: H / 6 + Math.random() * H / 12 + (LIMIT - left) * 0.7});
  if (ev === 'rain') items[items.length - 1].type = 'bug';
}

function end(win) {
  if (!running) return;
  running = false;
  paused = false;
  ev = null;
  if (loopRaf !== null) cancelAnimationFrame(loopRaf);
  loopRaf = null;
  document.body.classList.remove('in-game');
  if (win) {
    score += Math.ceil(left) * 10;
    [1047, 1319, 1568, 2093].forEach((f, i) => bell(f, i * 0.18));
    window.Fireworks?.start();
  }
  // В коротких раундах награда меньше, чтобы монеты нельзя было быстро накрутить.
  const share = Math.min(1, M.time / MISSIONS[missionIndex].time);
  const earned = (win || M.type === 'endurance') ? Math.round(share * Math.max(15, 25 + Math.floor(score / 30) + Math.floor((M.type === 'endurance' ? missionClock : Math.max(0, left)) * 0.5))) : 0;
  if (earned && window.GameShop) window.GameShop.award(earned);
  $('msg').textContent = win
    ? `Миссия «${M.name}» выполнена! Отличная работа!`
    : ice >= 100 ? `Сервер превратился в сугроб. Прогресс: ${progress()}.`
    : `Время вышло. Прогресс: ${progress()}.`;
  const resultValue = M.type === 'endurance' ? Math.floor(missionClock) : score;
  const record = Math.max(resultValue, best());
  try { localStorage.setItem(bestKey(), record); } catch {}
  window.renderRecords?.();
  $('msg').textContent += M.type === 'endurance' ? ` Время выживания: ${Math.floor(missionClock)} с. Рекорд: ${record} с.` : ` Очки: ${score}. Рекорд: ${record}.`;
  if (earned) $('msg').textContent += ` Награда: +${earned} монет.`;
  hud();
  $('pause').textContent = '⏸ Пауза (P)';
  $('start').textContent = 'Сыграть ещё раз';
  $('screen').hidden = false;
}

canvas.addEventListener('pointerdown', e => {
  if (!running || paused) return;
  const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const i = items.findIndex(o => Math.hypot(o.x - x, o.y - y) < (perks.mouse ? 48 : 34));
  if (boss && Math.hypot(boss.x - x, boss.y - y) < 65) {
    codeBursts.push({age: 0, duration: 1.15, seed: Math.random()});
    burst(x, y, '#c9b6ff', '-1'); boss.hp--; crunch(); bell(392);
    if (!boss.hp) { boss = null; score += 500; ice = Math.max(0, ice - 30); if (M.type === 'boss') { hud(); end(true); return; } }
  } else if (i < 0) { if (!perks.review) combo = 0; hud(); return; }
  else {
  const [o] = items.splice(i, 1);
  combo++; bestCombo = Math.max(bestCombo, combo);
  if (combo > 0 && combo % 10 === 0) { ice = Math.max(0, ice - 5); score += 50; burst(o.x, o.y, '#ffcf5c', 'СЕРИЯ ×10! +50'); }
  const pts = 10 * mult() * (ev === 'friday' ? 2 : 1);
  score += pts; burst(o.x, o.y, '#8fe9ff', '+' + pts);
  // При каждом пойманном объекте код визуально вылетает из ноутбука.
  codeBursts.push({age: 0, duration: 1.15, seed: Math.random()});
  if (codeBursts.length > 4) codeBursts.shift(); if (o.type === 'bug') crunch(); else { bell(1047); bell(1319, 0.09); }
  if (o.type === 'coffee') slow = 5;
  if (o.type === 'gift') gift();
  if (o.type === 'shard') { shards++; score += 60; ice = Math.max(0, ice - 4); burst(o.x, o.y, '#ffe27a', 'АРТЕФАКТ +60'); }
  if (o.type === 'battery') { cd.heat = Math.max(0, cd.heat - 12); cd.wall = Math.max(0, cd.wall - 12); cd.pulse = Math.max(0, cd.pulse - 12); burst(o.x, o.y, '#8fffd0', 'ЗАРЯД +12с'); }
  if (o.type === 'file') got++;
  if (o.type === 'bug') kills++;
  if (o.type === 'patch') ice = Math.max(0, ice - 25);
  }
  hud();
  check();
});

function drawBoss() {
  const {x, y} = boss;
  const ball = (dx, dy, r, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, 7); ctx.fill(); };
  const line = (color, width, ...p) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); p.forEach(([a, b]) => ctx.lineTo(x + a, y + b)); ctx.stroke(); };
  if (M.type === 'boss') { // снеговик
    line('#9b6b45', 4, [-58, -18], [-22, 2]); line('#9b6b45', 4, [58, -18], [22, 2]);
    ball(0, 28, 32, '#eef7ff'); ball(0, -8, 23, '#fff'); ball(0, -37, 17, '#fff');
    ctx.fillStyle = '#e5484d'; ctx.fillRect(x - 19, y - 25, 38, 7); ctx.fillRect(x + 8, y - 22, 8, 22);
    ctx.fillStyle = '#14214a'; ctx.fillRect(x - 18, y - 53, 36, 5); ctx.fillRect(x - 11, y - 70, 22, 18);
    ball(-6, -41, 3, '#14214a'); ball(6, -41, 3, '#14214a');
    line('#ff9d3d', 5, [0, -35], [18, -32]);
    for (const dy of [-10, 2, 20]) ball(0, dy, 3, '#14214a');
  } else { // ледяной жук-вирус
    for (const s of [-1, 1]) {
      for (const dy of [-12, 8, 28]) line('#8fe9ff', 4, [s * 26, dy], [s * 52, dy + 12]);
      line('#8fe9ff', 3, [s * 8, -38], [s * 26, -58]);
    }
    ball(0, 8, 36, '#7c5cd6'); ball(0, -28, 20, '#4a3796');
    line('#c9f4ff', 3, [0, -12], [0, 44]);
    ball(-8, -32, 5, '#ff6b7a'); ball(8, -32, 5, '#ff6b7a');
    ball(-16, 4, 6, '#c9f4ff'); ball(16, 18, 6, '#c9f4ff');
  }
  ctx.fillStyle = '#fff'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText('HP ' + boss.hp, x, y + 70);
}
function gift() {
  const n = Math.floor(Math.random() * 3);
  if (n === 0) ice = Math.max(0, ice - 20);
  else if (n === 1) cd = {heat: 0, wall: 0, pulse: 0};
  else { kills += items.filter(o => o.type === 'bug').length; items = items.filter(o => o.type !== 'bug'); }
  burst(playWidth() / 2, H / 2, '#ffcf5c', ['Лёд −20%', 'Способности готовы!', 'Все баги уничтожены!'][n]);
}
$('quit').onclick = () => {
  if (!running) return;
  running = paused = picking = false; items = []; boss = null; ev = null;
  $('perks').hidden = true;
  if (loopRaf !== null) cancelAnimationFrame(loopRaf);
  loopRaf = null;
  document.body.classList.remove('in-game');
  $('pause').textContent = '⏸ Пауза (P)';
  $('msg').textContent = `Миссия «${M.name}» завершена досрочно. Прогресс: ${progress()}. Монеты за незавершённую миссию не начисляются.`;
  $('start').textContent = 'Начать деплой';
  if (window.GameShop) window.GameShop.showView('missionView');
  else $('screen').hidden = false;
};
let muted = false;
$('mute').onclick = () => { muted = !muted; $('mute').textContent = muted ? '🔇 Без звука' : '🔊 Звук'; };

function draw(dt) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff66';
  for (const f of snow) {
    f.y = (f.y + dt * f.s * 0.02) % 1;
    ctx.fillRect(f.x * W, f.y * H, f.s, f.s);
  }
  // сервер и лёд
  ctx.fillStyle = '#31477f';
  ctx.fillRect(W * 0.1, H - 44, playWidth() * 0.8, 44);
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 3 ? '#5dffb0' : '#ffcf5c';
    ctx.fillRect(W * 0.13 + i * playWidth() * 0.064, H - 26, 8, 8);
  }
  ctx.fillStyle = '#a8e8ff99';
  ctx.fillRect(0, H - ice * 0.9, playWidth(), ice * 0.9);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const look = {bug: ['#ff6b7a', '🐞'], file: ['#ffcf5c', '{ }'], patch: ['#8fe9ff', '❄'], coffee: ['#d9a57b', '☕'], gift: ['#d6a2ff', '🎁'], shard: ['#ffe27a', '◆'], battery: ['#75f0b5', '⚡']};
  if (boss) drawBoss();
  drawExtras();
  const pet = window.GameShop?.getPet();
  if (pet) {
    ctx.save(); ctx.textAlign = 'center'; ctx.font = '30px sans-serif';
    ctx.fillStyle = '#07152d88'; ctx.beginPath(); ctx.ellipse(W - 48, H - 77, 29, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(pet.emoji, W - 48, H - 88); ctx.restore();
  }
  for (const o of items) {
    const [color, icon] = look[o.type];
    ctx.beginPath(); ctx.arc(o.x, o.y, o.type === 'shard' ? 26 : 24, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.fillStyle = '#14214a'; ctx.font = 'bold 22px monospace';
    ctx.fillText(icon, o.x, o.y);
  }
}

function effects(dt) {
  for (const p of fx) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt;
    ctx.fillStyle = p.color; ctx.font = 'bold 20px sans-serif';
    if (p.text) ctx.fillText(p.text, p.x, p.y); else ctx.fillRect(p.x, p.y, 4, 4);
  }
  fx = fx.filter(p => p.t > 0);
  if (wall > 0) { ctx.fillStyle = '#5dffb0'; ctx.fillRect(0, H - 56, playWidth(), 6); }
  if (pulseGlow > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, pulseGlow); ctx.strokeStyle = '#c9b6ff'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(W/2,H*.55,(1.1-pulseGlow)*Math.max(W,H)*.8,0,Math.PI*2); ctx.stroke(); ctx.restore(); }
}

function updateAbilityButtons() {
  for (const [name, label] of [['heat', '🔥 Обогрев (1)'], ['wall', '🛡 Файрвол (2)'], ['pulse', '⚡ Импульс (3)']]) {
    $(name).disabled = !running || cd[name] > 0;
    $(name).textContent = cd[name] > 0 ? `${label}: ${Math.ceil(cd[name])} с` : label;
  }
}

function loop(t) {
  loopRaf = null;
  if (!running || paused || document.visibilityState === 'hidden') return;
  const dt = Math.min(Math.max(0, (t - last) / 1000), 0.05);
  last = t;
  missionClock += dt;
  for (const b of codeBursts) b.age += dt;
  codeBursts = codeBursts.filter(b => b.age < b.duration);
  wall = Math.max(0, wall - dt);
  for (const n in cd) cd[n] = Math.max(0, cd[n] - dt * (perks.ci ? 2 : 1));
  pulseGlow = Math.max(0, pulseGlow - dt);
  if (M.type !== 'endurance') left -= dt;
  spawn -= dt; slow = Math.max(0, slow - dt);
  const ramp = M.type === 'endurance' ? 1 + Math.min(1.8, missionClock / 95) : 1;
  const k = (slow ? 0.45 : 1) * (ev === 'friday' ? 1.35 : 1) * ramp;
  if (!bossDone && (M.type === 'boss' || left < LIMIT / 2)) { bossDone = true; boss = {x: playWidth() / 2, y: -50, hp: M.type === 'boss' ? M.goal : 8}; }
  if (boss) {
    boss.y += H / 14 * k * dt;
    boss.x = playWidth() / 2 + Math.sin(left * 1.5) * playWidth() * 0.3;
    if (boss.y > H - 60) { boss = null; ice = Math.min(100, ice + 50); if (M.type === 'boss') bossDone = false; }
  }
  if (spawn <= 0) { add(); spawn = (ev === 'rain' ? 0.3 : 0.55) / level / (M.type === 'endurance' ? ramp : 1); }
  updateExtras(dt);
  if (window.GameShop?.getPet()) {
    petCooldown -= dt;
    if (petCooldown <= 0) {
      const pet = window.GameShop.getPet();
      const target = items.find(o => o.type === 'bug' && o.y > H * 0.35);
      if (target) {
        items.splice(items.indexOf(target), 1); kills++;
        if (pet.id === 'pet_penguin') ice = Math.max(0, ice - 3);
        if (pet.id === 'pet_fox') score += 20;
        burst(target.x, target.y, '#ffcf5c', `${pet.emoji} помог!`);
        check();
      }
      petCooldown = pet.id === 'pet_drone' ? 3.8 : pet.id === 'pet_cat' ? 5.2 : 6.5;
    }
  }
  if (!running) return; // кот мог добить последнего бага
  let leakingBugs = 0;
  const keptItems = [];
  for (const o of items) {
    o.y += o.v * k * level * dt;
    if (wall && o.type === 'bug' && o.y >= H - 56) continue;
    if (o.type === 'bug' && o.y > H - 44) { leakingBugs++; continue; }
    if (o.y <= H - 44) keptItems.push(o);
  }
  items = keptItems;
  if (leakingBugs) { ice = Math.min(100, ice + (perks.thermo ? 6 : 12) * leakingBugs); combo = 0; }

  hudTimer += dt;
  if (hudTimer >= .15) { hud(); updateAbilityButtons(); hudTimer = 0; }
  if (ice >= 100 || (M.type !== 'endurance' && left <= 0)) { left = Math.max(0, left); end(M.type === 'survive' && ice < 100); }
  draw(dt);
  effects(dt);
  if (running && offers.length && left <= offers[0]) { offers.shift(); showPerks(); }
  if (running && !paused && document.visibilityState !== 'hidden') loopRaf = requestAnimationFrame(loop);
}

function scheduleGameLoop() {
  if (running && !paused && loopRaf === null && document.visibilityState !== 'hidden') {
    last = performance.now();
    loopRaf = requestAnimationFrame(loop);
  }
}

$('start').onclick = () => {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!audio && AudioContextClass) { try { audio = new AudioContextClass(); } catch (error) { console.warn('Звук недоступен:', error); } }
  window.Fireworks?.stop();
  pickMission();
  combo = bestCombo = slow = score = shards = 0; pulseGlow = 0; boss = null; bossDone = false;
  items = []; ice = got = spawn = 0; left = LIMIT; running = true; kills = 0;
  level = +$('level').value; fx = []; wall = 0; cd = {heat: 0, wall: 0, pulse: 0};
  hudTimer = 0; missionClock = 0; last = performance.now();
  resetExtras(); petCooldown = 3;
  paused = false; $('pause').textContent = '⏸ Пауза (P)';
  document.body.classList.add('in-game');
  $('screen').hidden = true;
  $('start').blur();
  resize(); // высота поля в миссии может отличаться от меню
  hud(); updateAbilityButtons();
  scheduleGameLoop();
};
MISSIONS.forEach((m, i) => $('mission').add(new Option(`${i + 1}. ${m.name}`, i)));
window.renderRecords = () => {
  const rows = MISSIONS.map((m, i) => {
    let value = 0;
    try {
      for (let n = 0; n < localStorage.length; n++) {
        const key = localStorage.key(n);
        if (key === `best${i}` || key?.startsWith(`best${i}_`)) value = Math.max(value, Number(localStorage.getItem(key)) || 0);
      }
    } catch {}
    const unit = m.type === 'endurance' ? 'с' : 'очков';
    return `<div style="display:flex;justify-content:space-between;gap:12px;padding:9px 4px;border-bottom:1px solid #ffffff20"><span>${i + 1}. ${m.name}</span><b style="color:#ffcf5c;white-space:nowrap">${value ? `${value} ${unit}` : '—'}</b></div>`;
  }).join('');
  const node = $('recordsList'); if (node) node.innerHTML = rows;
};
$('mission').onchange = $('duration').onchange = () => {
  pickMission();
  $('duration').disabled = M.type === 'endurance';
  left = LIMIT;
  got = kills = score = shards = ice = 0; boss = null; bossDone = false;
  $('msg').textContent = M.text(M.goal, M.time) + (M.type === 'endurance' ? '' : ' Баги 🐞 не должны долететь до сервера.');
  hud();
};
addEventListener('resize', () => { resize(); if (running) { draw(0); } });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    if (loopRaf !== null) cancelAnimationFrame(loopRaf);
    loopRaf = null;
  } else scheduleGameLoop();
});
// Состояние миссии для программиста на крыше нижнего дата-центра (его рисует decor.js).
window.MissionScene = () => ({running, clock: missionClock, bursts: codeBursts});
resize(); hud(); updateAbilityButtons();
