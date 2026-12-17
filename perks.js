// Улучшения на выбор и аварии во время раунда
const PERKS = [
  {id: 'cat', icon: '🐈', name: 'Кот-тестировщик', text: 'Бегает по серверу и ловит баги'},
  {id: 'thermo', icon: '🧣', name: 'Тёплый шарф', text: 'Пропущенный баг морозит вдвое меньше'},
  {id: 'mouse', icon: '🖱', name: 'Большой курсор', text: 'Попадать по объектам легче'},
  {id: 'review', icon: '👀', name: 'Код-ревью', text: 'Промах не сбивает комбо'},
  {id: 'ci', icon: '⚡', name: 'Быстрый CI', text: 'Способности заряжаются вдвое быстрее'},
];
const EVENTS = {
  wind: {title: '🌨 Метель! Всё сносит в сторону', time: 7},
  friday: {title: '🔥 Пятничный деплой: очки ×2, но всё быстрее', time: 8},
  rain: {title: '🐞 Прод упал! Баги лезут толпой', time: 5},
};
let perks = {}, offers = [], picking = false;
let ev = null, evLeft = 0, evWait = 0;
const cat = {x: 0, dir: 1, rest: 0};

function resetExtras() {
  perks = {}; picking = false;
  ev = null; evLeft = 0; evWait = 12;
  cat.x = 0; cat.dir = 1; cat.rest = 0;
  // в коротком раунде хватит одного выбора
  offers = LIMIT < 60 ? [LIMIT / 2] : [LIMIT * 0.66, LIMIT * 0.33];
  $('perks').hidden = true;
}

function showPerks() {
  const pool = PERKS.filter(p => !perks[p.id]).sort(() => Math.random() - 0.5).slice(0, 3);
  picking = paused = true;
  $('perkList').innerHTML = '';
  for (const p of pool) {
    const b = document.createElement('button');
    b.innerHTML = `<span>${p.icon}</span><b>${p.name}</b><small>${p.text}</small>`;
    b.onclick = () => {
      perks[p.id] = true;
      picking = paused = false;
      $('perks').hidden = true;
      bell(1047); bell(1568, 0.1);
      scheduleGameLoop();
    };
    $('perkList').appendChild(b);
  }
  $('perks').hidden = false;
}

function updateExtras(dt) {
  if (ev) {
    evLeft -= dt;
    if (evLeft <= 0) { ev = null; evWait = 10 + Math.random() * 8; }
  } else if ((evWait -= dt) <= 0 && left > 8) {
    const names = Object.keys(EVENTS);
    ev = names[Math.floor(Math.random() * names.length)];
    evLeft = EVENTS[ev].time;
    bell(523); bell(392, 0.15);
  }
  if (ev === 'wind') {
    const push = Math.sin(evLeft * 1.3) * 110 * dt;
    for (const o of items) o.x = Math.min(W - 28, Math.max(28, o.x + push));
  }
  if (perks.cat) moveCat(dt);
}

function moveCat(dt) {
  cat.rest -= dt;
  // ближайший баг, который уже низко
  const bug = cat.rest <= 0 && items.find(o => o.type === 'bug' && o.y > H * 0.6);
  if (bug) cat.dir = bug.x > cat.x ? 1 : -1;
  cat.x += cat.dir * (bug ? 260 : 70) * dt;
  if (cat.x > W - 24) cat.dir = -1;
  if (cat.x < 24) cat.dir = 1;
  if (bug && Math.abs(bug.x - cat.x) < 30 && bug.y > H - 110) {
    items.splice(items.indexOf(bug), 1);
    kills++; score += 10;
    burst(bug.x, bug.y, '#ffcf5c', 'мяу!');
    crunch();
    cat.rest = 2.5; // кот тоже устаёт
    check();
  }
}

function drawExtras() {
  if (perks.cat) {
    ctx.save();
    ctx.translate(cat.x, H - 62);
    ctx.scale(-cat.dir, 1); // эмодзи смотрит влево
    ctx.font = '32px sans-serif';
    ctx.fillText('🐈', 0, 0);
    ctx.restore();
  }
  if (ev) {
    ctx.fillStyle = '#ffcf5c';
    ctx.font = `bold ${Math.min(18, W / 24)}px sans-serif`;
    ctx.fillText(EVENTS[ev].title, W / 2, 22);
  }
}
