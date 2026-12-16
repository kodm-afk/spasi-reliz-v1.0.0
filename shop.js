// Валюта, магазин и сохранение гардероба в браузере.
(() => {
  const STORAGE_KEY = 'spasiReleaseWardrobe_v1';
  const ITEMS = [
    // Обувь — 10 предметов.
    {id:'shoe_sneakers',category:'shoes',name:'Неоновые кроссовки',emoji:'👟',price:45,color:'#63d9ff',style:'sneakers'},
    {id:'shoe_boots',category:'shoes',name:'Зимние ботинки',emoji:'🥾',price:65,color:'#9b6947',style:'boots'},
    {id:'shoe_slippers',category:'shoes',name:'Домашние тапочки',emoji:'🥿',price:35,color:'#ffb6d2',style:'slippers'},
    {id:'shoe_snow',category:'shoes',name:'Снежные сапоги',emoji:'❄️',price:80,color:'#e8f7ff',style:'snow'},
    {id:'shoe_skates',category:'shoes',name:'Коньки',emoji:'⛸️',price:95,color:'#b9e8ff',style:'skates'},
    {id:'shoe_gold',category:'shoes',name:'Золотые кеды',emoji:'✨',price:120,color:'#ffcf5c',style:'gold'},
    {id:'shoe_purple',category:'shoes',name:'Фиолетовые хай-топы',emoji:'👟',price:90,color:'#a58bff',style:'high'},
    {id:'shoe_elf',category:'shoes',name:'Башмачки эльфа',emoji:'🧝',price:110,color:'#5dffb0',style:'elf'},
    {id:'shoe_robot',category:'shoes',name:'Робо-кроссовки',emoji:'🤖',price:150,color:'#aab9d4',style:'robot'},
    {id:'shoe_fire',category:'shoes',name:'Огненные кеды',emoji:'🔥',price:180,color:'#ff805e',style:'fire'},

    // Штаны — 10 предметов.
    {id:'pants_jeans',category:'pants',name:'Классические джинсы',emoji:'👖',price:40,color:'#386ca8',style:'jeans'},
    {id:'pants_black',category:'pants',name:'Чёрные джоггеры',emoji:'🖤',price:50,color:'#30384c',style:'joggers'},
    {id:'pants_snow',category:'pants',name:'Снежные штаны',emoji:'🏂',price:80,color:'#dcefff',style:'snow'},
    {id:'pants_red',category:'pants',name:'Красные чиносы',emoji:'❤️',price:65,color:'#b94d5a',style:'chinos'},
    {id:'pants_purple',category:'pants',name:'Кибер-леггинсы',emoji:'💜',price:95,color:'#7857bb',style:'cyber'},
    {id:'pants_camo',category:'pants',name:'Пиксельный камуфляж',emoji:'🟩',price:105,color:'#66845e',style:'camo'},
    {id:'pants_gold',category:'pants',name:'Золотые штаны',emoji:'🌟',price:140,color:'#c69b37',style:'gold'},
    {id:'pants_elf',category:'pants',name:'Эльфийские штанишки',emoji:'🎄',price:125,color:'#287b5a',style:'elf'},
    {id:'pants_suit',category:'pants',name:'Деловые брюки',emoji:'👔',price:115,color:'#263b67',style:'suit'},
    {id:'pants_rainbow',category:'pants',name:'Радужные штаны',emoji:'🌈',price:190,color:'#bd70c9',style:'rainbow'},

    // Кофты — 10 предметов.
    {id:'top_hoodie',category:'top',name:'Базовое худи',emoji:'🧥',price:45,color:'#3978bf',style:'hoodie'},
    {id:'top_red',category:'top',name:'Красная толстовка',emoji:'❤️',price:60,color:'#c64e5c',style:'hoodie'},
    {id:'top_green',category:'top',name:'Новогодний свитер',emoji:'🎄',price:90,color:'#287b5a',style:'sweater'},
    {id:'top_snow',category:'top',name:'Свитер со снежинкой',emoji:'❄️',price:105,color:'#71a7d6',style:'sweater'},
    {id:'top_black',category:'top',name:'Чёрная косуха',emoji:'🕶️',price:110,color:'#30384c',style:'jacket'},
    {id:'top_purple',category:'top',name:'Кибер-куртка',emoji:'🟣',price:135,color:'#7857bb',style:'jacket'},
    {id:'top_santa',category:'top',name:'Кофта Санты',emoji:'🎅',price:145,color:'#c83948',style:'santa'},
    {id:'top_gold',category:'top',name:'Золотой свитшот',emoji:'✨',price:160,color:'#bb9132',style:'sweater'},
    {id:'top_space',category:'top',name:'Космическая толстовка',emoji:'🚀',price:175,color:'#35518e',style:'space'},
    {id:'top_rainbow',category:'top',name:'Радужное худи',emoji:'🌈',price:210,color:'#a85caa',style:'rainbow'},

    // Головные уборы и аксессуары — 10 предметов.
    {id:'hat_cap',category:'headwear',name:'Бейсболка программиста',emoji:'🧢',price:35,color:'#344f83',style:'cap'},
    {id:'hat_beanie',category:'headwear',name:'Тёплая шапка',emoji:'🧶',price:50,color:'#d95c70',style:'beanie'},
    {id:'hat_santa',category:'headwear',name:'Шапка Санты',emoji:'🎅',price:65,color:'#d83f50',style:'santa'},
    {id:'hat_headphones',category:'headwear',name:'Игровые наушники',emoji:'🎧',price:90,color:'#7e91ff',style:'headphones'},
    {id:'hat_crown',category:'headwear',name:'Корона тимлида',emoji:'👑',price:140,color:'#ffcf5c',style:'crown'},
    {id:'hat_wizard',category:'headwear',name:'Шляпа волшебника',emoji:'🪄',price:115,color:'#6954a7',style:'wizard'},
    {id:'hat_antlers',category:'headwear',name:'Оленьи рожки',emoji:'🦌',price:85,color:'#a66e45',style:'antlers'},
    {id:'hat_party',category:'headwear',name:'Праздничный колпак',emoji:'🥳',price:70,color:'#e66e9e',style:'party'},
    {id:'hat_helmet',category:'headwear',name:'Шлем кибер-защиты',emoji:'🪖',price:155,color:'#7f9bb2',style:'helmet'},
    {id:'hat_halo',category:'headwear',name:'Нимб идеального кода',emoji:'😇',price:200,color:'#ffdf77',style:'halo'}
  ];


  const iconAccent = style => ({
    snow:'#dff6ff', santa:'#fff1df', elf:'#7dffb0', gold:'#ffe48a', rainbow:'#f2b1ff',
    cyber:'#9cecff', fire:'#ffc18f', space:'#9eafff', wizard:'#c7b5ff', halo:'#fff3ae',
    antlers:'#e4b98e', party:'#ffe2f0', robot:'#bceaff', skates:'#e5f7ff'
  }[style] || '#e9f4ff');
  function itemIcon(item) {
    const c = item.color || '#5d9bd6', a = iconAccent(item.style);
    let art = '';
    if (item.category === 'shoes') {
      art = `<path d="M13 39c7-1 12-9 14-21l10 4 5 12 9 5c4 2 5 7 2 10H13c-5 0-7-3-5-6 1-2 2-3 5-4Z" fill="${c}" stroke="#eef7ff" stroke-width="2.7" stroke-linejoin="round"/><path d="M9 46h44c2 0 3 2 2 4-1 2-3 3-6 3H13c-5 0-7-3-4-7Z" fill="#d9eaff" stroke="#233b62" stroke-width="2"/><path d="m28 25 8 4m-10 2 10 4" stroke="${a}" stroke-width="3" stroke-linecap="round"/><path d="M40 38h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
    } else if (item.category === 'pants') {
      art = `<path d="M17 10h30l-2 15-2 30H29l-2-20-3 20H11l4-30Z" fill="${c}" stroke="#eef7ff" stroke-width="2.7" stroke-linejoin="round"/><path d="M16 17h31M29 25l1 28" stroke="${a}" stroke-width="2.5" stroke-linecap="round"/><path d="M25 12v5m14-5v5" stroke="#fff" stroke-width="2"/>`;
    } else if (item.category === 'top') {
      art = `<path d="M20 13 27 9h10l7 4 12 9-7 12-7-5v26H12V29l-7 5-6-12 12-9Z" transform="translate(5 0)" fill="${c}" stroke="#eef7ff" stroke-width="2.7" stroke-linejoin="round"/><path d="M25 12q7 12 14 0M25 14l-2 12m16-12 2 12" stroke="${a}" stroke-width="2.7" fill="none" stroke-linecap="round"/><path d="M25 34h14" stroke="#fff" stroke-width="2" opacity=".8"/>`;
    } else {
      const style = item.style;
      if (style === 'santa') art = `<path d="M11 42q5-28 25-30 17 2 18 30Z" fill="${c}" stroke="#eef7ff" stroke-width="2.7"/><path d="M11 40h43v9H11z" fill="#fff"/><circle cx="49" cy="12" r="7" fill="#fff"/>`;
      else if (style === 'beanie') art = `<path d="M12 41q0-27 24-29 22 3 24 29Z" fill="${c}" stroke="#eef7ff" stroke-width="2.7"/><path d="M10 39h52v10H10z" fill="${a}" stroke="#233b62" stroke-width="2"/><circle cx="36" cy="10" r="4" fill="${a}"/>`;
      else if (style === 'headphones') art = `<path d="M9 39V30a27 27 0 0 1 54 0v9" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><rect x="6" y="31" width="13" height="20" rx="5" fill="${c}" stroke="#eef7ff" stroke-width="2"/><rect x="53" y="31" width="13" height="20" rx="5" fill="${c}" stroke="#eef7ff" stroke-width="2"/><path d="M59 49q-1 10-13 9" stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      else if (style === 'crown') art = `<path d="m10 22 15 11 11-22 11 22 15-11-5 31H15Z" fill="${c}" stroke="#fff0b5" stroke-width="2.7" stroke-linejoin="round"/><path d="M14 48h44v8H14z" fill="${a}"/>`;
      else if (style === 'wizard') art = `<path d="M10 51 35 5l27 46Z" fill="${c}" stroke="#eef7ff" stroke-width="2.7" stroke-linejoin="round"/><path d="M8 49q26-7 52 0v8H8z" fill="${a}"/><path d="m35 23 2 5 5 1-5 3-2 5-2-5-5-3 5-1z" fill="#fff1a8"/>`;
      else if (style === 'antlers') art = `<path d="M19 38Q7 24 16 11m3 17L8 21m38 17Q57 24 48 11m-3 17 11-7" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M14 39q0-21 22-21t22 21v8H14z" fill="${a}" stroke="#eef7ff" stroke-width="2.5"/>`;
      else if (style === 'party') art = `<path d="m13 49 23-42 23 42Z" fill="${c}" stroke="#eef7ff" stroke-width="2.7"/><path d="M10 47q26 8 52 0v9H10z" fill="${a}"/><circle cx="36" cy="27" r="3" fill="#fff"/><circle cx="27" cy="39" r="3" fill="#fff"/><circle cx="45" cy="40" r="3" fill="#fff"/>`;
      else if (style === 'helmet') art = `<path d="M9 41a27 27 0 0 1 54 0v8H9z" fill="${c}" stroke="#eef7ff" stroke-width="2.7"/><path d="M7 41h58v9H7z" fill="${a}" stroke="#233b62" stroke-width="2"/><path d="M31 17v12m-7-6h14" stroke="#fff" stroke-width="2.5"/>`;
      else if (style === 'halo') art = `<ellipse cx="36" cy="35" rx="25" ry="10" fill="none" stroke="${c}" stroke-width="7"/><ellipse cx="36" cy="35" rx="20" ry="6" fill="none" stroke="${a}" stroke-width="2.5"/>`;
      else art = `<path d="M13 38a23 23 0 0 1 46 0v7H13z" fill="${c}" stroke="#eef7ff" stroke-width="2.7"/><path d="M10 41q20-6 45 0l11 6q-24 8-47 0Z" fill="${a}" stroke="#233b62" stroke-width="2"/>`;
    }
    let deco = '';
    if (['snow','santa','elf','gold','rainbow','fire','space','cyber'].includes(item.style)) {
      deco = item.style === 'snow' ? `<path d="M48 13v13m-6-10 12 7m-12 0 12-7" stroke="${a}" stroke-width="2" stroke-linecap="round"/>` :
        item.style === 'elf' ? `<path d="m50 14 4 7 7 1-6 4-1 7-4-6-7-1 6-4z" fill="${a}"/>` :
        `<path d="m49 15 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${a}" opacity=".95"/>`;
    }
    return `<svg viewBox="0 0 72 64" role="img" aria-label="${item.name}" xmlns="http://www.w3.org/2000/svg">${art}${deco}</svg>`;
  }

  const byId = new Map(ITEMS.map(item => [item.id, item]));
  const freshData = () => ({coins:100, inventory:[], equipped:{}});
  let data = freshData();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      data.coins = Math.max(0, Math.floor(Number(saved.coins) || 0));
      data.inventory = Array.isArray(saved.inventory) ? [...new Set(saved.inventory.filter(id => byId.has(id)))] : [];
      data.equipped = {};
      for (const category of ['shoes','pants','top','headwear']) {
        const id = saved.equipped?.[category];
        if (id && byId.has(id) && data.inventory.includes(id) && byId.get(id).category === category) data.equipped[category] = id;
      }
    }
  } catch (error) {
    console.warn('Не удалось прочитать сохранение гардероба:', error);
  }

  const el = id => document.getElementById(id);
  let currentCategory = 'shoes';
  const money = n => `${n} 🪙`;
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch (error) { console.warn('Не удалось сохранить гардероб:', error); }
    updateBalances();
  }
  function updateBalances() {
    const value = `🪙 ${data.coins}`;
    for (const id of ['coinsHud','homeCoins','shopBalance']) if (el(id)) el(id).textContent = value;
  }
  function showView(id) {
    for (const name of ['homeView','missionView','shopView']) el(name).hidden = name !== id;
    el('screen').hidden = false;
    window.dispatchEvent(new Event('viewchange'));
  }
  function renderShop() {
    const items = ITEMS.filter(item => item.category === currentCategory);
    el('shopItems').innerHTML = items.map(item => {
      const owned = data.inventory.includes(item.id);
      const equipped = data.equipped[item.category] === item.id;
      const actions = owned
        ? `<button class="wear" data-action="wear" data-id="${item.id}" ${equipped ? 'disabled' : ''}>Одеть</button><button class="remove" data-action="remove" data-id="${item.id}" ${equipped ? '' : 'disabled'}>Снять</button>`
        : `<button data-action="buy" data-id="${item.id}" ${data.coins < item.price ? 'disabled' : ''}>Купить</button>`;
      return `<article class="item-card ${owned ? 'owned' : ''} ${equipped ? 'equipped' : ''}">
        <div class="item-art">${itemIcon(item)}</div><b>${item.name}</b>
        <span class="item-price">${owned ? (equipped ? 'Надето' : 'Уже куплено') : money(item.price)}</span>
        <div class="item-actions">${actions}</div>
      </article>`;
    }).join('');
    document.querySelectorAll('.shop-tabs button').forEach(button => button.classList.toggle('active', button.dataset.category === currentCategory));
  }
  function setMessage(message) { el('shopMessage').textContent = message; }
  el('shopItems').addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const item = byId.get(button.dataset.id);
    if (!item) return;
    const action = button.dataset.action;
    if (action === 'buy') {
      if (data.inventory.includes(item.id)) return;
      if (data.coins < item.price) { setMessage('Не хватает монет. Пройди ещё одну миссию!'); return; }
      data.coins -= item.price; data.inventory.push(item.id); save();
      setMessage(`Куплено: ${item.name}. Теперь можно надеть!`);
    } else if (action === 'wear') {
      if (!data.inventory.includes(item.id)) return;
      data.equipped[item.category] = item.id; save();
      setMessage(`Надето: ${item.name}. Персонаж обновлён!`);
    } else if (action === 'remove') {
      if (data.equipped[item.category] === item.id) delete data.equipped[item.category];
      save(); setMessage(`Снято: ${item.name}.`);
    }
    renderShop();
  });
  document.querySelectorAll('.shop-tabs button').forEach(button => {
    button.addEventListener('click', () => { currentCategory = button.dataset.category; setMessage(''); renderShop(); });
  });
  el('playBtn').addEventListener('click', () => showView('missionView'));
  el('openShop').addEventListener('click', () => { setMessage(''); currentCategory = 'shoes'; renderShop(); showView('shopView'); });
  el('shopBack').addEventListener('click', () => showView('homeView'));
  el('missionBack').addEventListener('click', () => showView('homeView'));

  window.GameShop = {
    get coins() { return data.coins; },
    award(amount) {
      const value = Math.max(0, Math.floor(Number(amount) || 0));
      data.coins += value; save(); return value;
    },
    getEquipped() {
      const result = {};
      for (const [category, id] of Object.entries(data.equipped)) if (byId.has(id)) result[category] = byId.get(id);
      return result;
    },
    showView,
    getItems() { return ITEMS.slice(); }
  };
  updateBalances();
  renderShop();
})();
