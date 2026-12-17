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
    {id:'hat_halo',category:'headwear',name:'Нимб идеального кода',emoji:'😇',price:200,color:'#ffdf77',style:'halo'},

    // Техника — отдельные слоты: можно носить несколько гаджетов одновременно.
    {id:'tech_laptop',category:'tech',slot:'laptop',name:'Ноутбук разработчика',emoji:'💻',price:180,color:'#8fb4d8',style:'laptop'},
    {id:'tech_laptop_neon',category:'tech',slot:'laptop',name:'Ноутбук Neon Pro',emoji:'💻',price:320,color:'#65e6ef',style:'laptop_neon'},
    {id:'tech_desktop',category:'tech',slot:'desktop',name:'Игровой ПК',emoji:'🖥️',price:420,color:'#536b91',style:'desktop'},
    {id:'tech_desktop_rgb',category:'tech',slot:'desktop',name:'ПК RGB Reactor',emoji:'🖥️',price:650,color:'#9b7cff',style:'desktop_rgb'},
    {id:'tech_phone',category:'tech',slot:'phone',name:'Смартфон',emoji:'📱',price:150,color:'#5b9bd5',style:'phone'},
    {id:'tech_phone_fold',category:'tech',slot:'phone',name:'Складной смартфон',emoji:'📱',price:280,color:'#bb8cff',style:'phone_fold'},
    {id:'tech_monitor',category:'tech',slot:'monitor',name:'Широкий монитор',emoji:'🖥️',price:240,color:'#5d9bd6',style:'monitor'},
    {id:'tech_monitor_ultra',category:'tech',slot:'monitor',name:'UltraWide 4K',emoji:'🖥️',price:390,color:'#65d9c0',style:'monitor_ultra'},
    {id:'tech_mic',category:'tech',slot:'mic',name:'Студийный микрофон',emoji:'🎙️',price:190,color:'#b7c5d8',style:'mic'},
    {id:'tech_mic_rgb',category:'tech',slot:'mic',name:'Микрофон RGB',emoji:'🎙️',price:310,color:'#b28aff',style:'mic_rgb'},
    {id:'tech_keyboard',category:'tech',slot:'keyboard',name:'Механическая клавиатура',emoji:'⌨️',price:130,color:'#6e83a6',style:'keyboard'},
    {id:'tech_camera',category:'tech',slot:'camera',name:'Веб-камера HD',emoji:'📷',price:110,color:'#526b88',style:'camera'},
    {id:'pet_cat',category:'pets',slot:'pet',name:'Кот-тестировщик',emoji:'🐈',price:180,color:'#d8a56e',style:'pet'},
    {id:'pet_drone',category:'pets',slot:'pet',name:'Дрон-помощник',emoji:'🤖',price:260,color:'#70d9ef',style:'pet'},
    {id:'pet_fox',category:'pets',slot:'pet',name:'Лисёнок-компаньон',emoji:'🦊',price:340,color:'#ed9851',style:'pet'},
    {id:'pet_penguin',category:'pets',slot:'pet',name:'Пингвин-саппорт',emoji:'🐧',price:420,color:'#a8d9ef',style:'pet'}
  ];


  // Чистые предметные SVG-иллюстрации: одинаковая перспектива, толщина линий
  // и аккуратные детали вместо эмодзи и грубых силуэтов.
  function itemIcon(item) {
    const c = item.color || '#5d9bd6', style = item.style;
    const accent = ({snow:'#eaf8ff',santa:'#fff1df',elf:'#8dffc0',gold:'#ffe18a',rainbow:'#f4b5ff',
      cyber:'#9cecff',fire:'#ffc18f',space:'#b6c4ff',wizard:'#d1c3ff',halo:'#fff3ae',
      antlers:'#e4b98e',party:'#ffe2f0',robot:'#c5eaff',skates:'#e5f7ff'}[style] || '#d9edff');
    const ink = '#172846', line = '#f1f7ff';
    let art = '';
    if (item.category === 'pets') {
      const face = item.emoji || '🐾';
      art = `<circle cx="48" cy="48" r="31" fill="${c}" stroke="${ink}" stroke-width="3"/><text x="48" y="59" text-anchor="middle" font-size="38">${face}</text>`;
    } else if (item.category === 'tech') {
      const stroke = '#172846';
      if (item.slot === 'laptop') art = `<path d="M25 20 Q25 16 30 16 H66 Q71 16 71 21 V58 H25Z" fill="${c}" stroke="${stroke}" stroke-width="3"/><rect x="30" y="22" width="36" height="30" rx="3" fill="#10243f"/><path d="M20 61 H76 L83 72 Q84 76 77 76 H19 Q12 76 15 71Z" fill="#c6d6e8" stroke="${stroke}" stroke-width="3"/><path d="M42 67 H55" stroke="#6b829d" stroke-width="2"/>`;
      else if (item.slot === 'desktop') art = `<rect x="24" y="13" width="48" height="70" rx="7" fill="${c}" stroke="${stroke}" stroke-width="3"/><path d="M32 22 H64 V73 H32Z" fill="#142641"/><circle cx="48" cy="49" r="13" fill="none" stroke="${accent}" stroke-width="4"/><circle cx="48" cy="49" r="4" fill="${accent}"/><circle cx="62" cy="19" r="2" fill="#5dffb0"/>`;
      else if (item.slot === 'phone') art = `<rect x="30" y="9" width="36" height="78" rx="8" fill="${c}" stroke="${stroke}" stroke-width="3"/><rect x="34" y="18" width="28" height="58" rx="3" fill="#10243f"/><path d="M40 28 H56 M40 35 H52 M40 42 H56" stroke="${accent}" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="81" r="2" fill="#dcecff"/>`;
      else if (item.slot === 'monitor') art = `<rect x="10" y="18" width="76" height="49" rx="5" fill="${c}" stroke="${stroke}" stroke-width="3"/><rect x="16" y="24" width="64" height="37" rx="2" fill="#10243f"/><path d="M48 67 V78 M34 80 H62" stroke="#c8d8e9" stroke-width="5" stroke-linecap="round"/><path d="M23 33 H51 M23 40 H42" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`;
      else if (item.slot === 'mic') art = `<path d="M39 18 Q39 9 48 9 Q57 9 57 18 V47 Q57 57 48 57 Q39 57 39 47Z" fill="${c}" stroke="${stroke}" stroke-width="3"/><path d="M30 40 V45 Q30 65 48 65 Q66 65 66 45 V40 M48 65 V79 M37 80 H59" fill="none" stroke="#cbd9e9" stroke-width="5" stroke-linecap="round"/><path d="M43 23 H53 M43 30 H53 M43 37 H53" stroke="${accent}" stroke-width="2"/>`;
      else if (item.slot === 'keyboard') art = `<path d="M15 27 Q15 23 20 23 H76 Q81 23 81 28 L75 69 Q74 73 69 73 H27 Q22 73 21 69Z" fill="${c}" stroke="${stroke}" stroke-width="3"/><g fill="${accent}">${Array.from({length:3},(_,r)=>Array.from({length:8},(_,i)=>`<rect x="${24+i*6.4}" y="${32+r*10}" width="4.5" height="5" rx="1"/>`).join('')).join('')}</g><path d="M36 64 H60" stroke="#eaf3ff" stroke-width="3" stroke-linecap="round"/>`;
      else art = `<rect x="20" y="28" width="56" height="40" rx="9" fill="${c}" stroke="${stroke}" stroke-width="3"/><circle cx="48" cy="48" r="12" fill="#142641" stroke="${accent}" stroke-width="4"/><circle cx="48" cy="48" r="4" fill="${accent}"/><path d="M31 28 L27 19 H69 L65 28" fill="none" stroke="#cbd9e9" stroke-width="3"/>`;
    } else if (item.category === 'shoes') {
      let upper = 'M18 57 Q27 54 34 39 L42 27 Q47 23 53 28 L59 48 L76 57 Q82 61 78 70 Q76 75 67 75 H22 Q13 74 14 67 Q14 61 18 57Z';
      if (style === 'boots' || style === 'snow' || style === 'robot') upper = 'M27 19 H55 L58 49 L75 59 Q82 64 78 72 Q76 76 67 76 H21 Q13 75 14 67 Q14 62 22 57 L25 48Z';
      if (style === 'slippers') upper = 'M16 57 Q22 40 42 39 Q65 39 77 57 L78 68 Q77 75 68 75 H23 Q14 74 14 67Z';
      if (style === 'skates') upper = 'M18 57 Q28 52 35 35 L45 27 L57 34 L61 51 L77 59 Q82 64 77 70 H18 Q12 67 18 57Z';
      if (style === 'elf') upper = 'M18 57 Q30 52 37 37 L48 29 L57 49 L72 57 Q83 62 85 54 Q88 50 91 53 Q92 62 79 70 Q75 75 66 75 H22 Q13 74 14 67Z';
      art = `<path d="${upper}" fill="${c}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M17 65 Q42 69 78 64 L78 70 Q76 76 67 76 H22 Q14 75 14 69Z" fill="#e9f2fb" stroke="${ink}" stroke-width="2.5"/><path d="M27 54 L48 57 L58 52" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>`;
      if (style === 'skates') art += `<path d="M17 79 H79 M26 76 V81 M69 76 V81" stroke="#d7eaff" stroke-width="3" stroke-linecap="round"/><path d="M31 38 L46 44 M29 45 L45 51" stroke="${line}" stroke-width="2.5" stroke-linecap="round"/>`;
      else if (['boots','snow','robot'].includes(style)) art += `<path d="M27 27 H53 M27 34 H54" stroke="${accent}" stroke-width="3" stroke-linecap="round"/><path d="M61 58 L70 63" stroke="${line}" stroke-width="2.5" stroke-linecap="round"/>`;
      else art += `<path d="M34 43 L49 51 M31 49 L45 56" stroke="${line}" stroke-width="2.5" stroke-linecap="round"/>`;
      if (style === 'fire') art += `<path d="M20 58 Q24 49 29 46 M24 61 Q31 53 35 52" stroke="#ffb15e" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    } else if (item.category === 'pants') {
      let waist = 'M25 19 H71 L68 39 L64 78 H48 L46 47 L42 78 H25 L27 39Z';
      if (style === 'snow') waist = 'M22 17 H74 L71 40 L68 79 H47 L45 47 L40 79 H21 L24 40Z';
      art = `<path d="${waist}" fill="${c}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M25 29 H71 M47 30 V43" stroke="${accent}" stroke-width="3" stroke-linecap="round"/><path d="M28 42 L27 72 M65 42 L62 72" stroke="#ffffff88" stroke-width="2"/><path d="M31 34 H40 L39 42 H30Z M56 34 H66 L65 42 H55Z" fill="none" stroke="${line}" stroke-width="2"/>`;
      if (style === 'joggers') art += `<path d="M24 72 H43 V79 H24Z M48 72 H66 V79 H48Z" fill="${accent}" opacity=".9"/>`;
      if (style === 'camo') art += `<path d="M30 49 l7 -5 5 5 -5 5z M53 57 l7 -5 4 5 -6 5z M31 64 l6 -4 4 5 -7 4z" fill="${accent}" opacity=".85"/>`;
      if (style === 'rainbow') art += `<path d="M27 48 H42 M27 54 H42 M27 60 H41 M52 48 H66 M51 54 H65 M50 60 H64" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
      if (style === 'gold') art += `<path d="M31 35 H65" stroke="#fff0ad" stroke-width="3"/><circle cx="48" cy="37" r="3" fill="#fff0ad"/>`;
      if (style === 'elf') art += `<path d="M29 49 l7 5 -7 5 M62 49 l-7 5 7 5" stroke="${accent}" stroke-width="3" fill="none"/>`;
      if (style === 'cyber') art += `<path d="M29 48 H39 M57 57 H65 M30 64 H39" stroke="${accent}" stroke-width="3"/><circle cx="61" cy="37" r="3" fill="${accent}"/>`;
    } else if (item.category === 'top') {
      const body = 'M31 19 L40 14 H56 L65 19 L80 31 L72 47 L65 42 V77 H31 V42 L24 47 L16 31Z';
      art = `<path d="${body}" fill="${c}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M40 15 Q48 30 56 15" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><path d="M34 42 V73 M62 42 V73" stroke="#ffffff44" stroke-width="2"/>`;
      if (style === 'jacket') art += `<path d="M48 27 V76" stroke="#e9f2fb" stroke-width="3"/><path d="M51 46 L60 50 L60 59 L51 55Z" fill="${accent}" stroke="${ink}" stroke-width="1.5"/><circle cx="46" cy="53" r="2" fill="#ffe18a"/>`;
      else if (style === 'sweater' || style === 'santa') art += `<path d="M33 53 H63 M33 60 H63 M33 67 H63" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`;
      else if (style === 'space') art += `<circle cx="48" cy="52" r="10" fill="none" stroke="${accent}" stroke-width="2.5"/><path d="M44 48 L52 56 M52 48 L44 56" stroke="#fff" stroke-width="2.5"/>`;
      else if (style === 'rainbow') art += `<path d="M33 54 H63 M33 60 H63 M33 66 H63" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
      else if (style === 'santa') art += `<path d="M40 34 H56" stroke="#fff" stroke-width="5"/><circle cx="48" cy="45" r="4" fill="#fff"/>`;
      else if (style === 'hoodie') art += `<path d="M39 27 Q48 38 57 27" fill="none" stroke="${line}" stroke-width="2.5"/><path d="M40 63 H56" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`;
      else art += `<path d="M40 54 H56" stroke="${accent}" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="63" r="3" fill="#ffe18a"/>`;
    } else {
      if (style === 'santa') art = `<path d="M21 57 Q25 23 48 18 Q68 20 75 57Z" fill="${c}" stroke="${ink}" stroke-width="3"/><path d="M20 54 H76 V65 H20Z" fill="#fff" stroke="${ink}" stroke-width="2.5"/><circle cx="70" cy="18" r="8" fill="#fff" stroke="${ink}" stroke-width="2"/>`;
      else if (style === 'beanie') art = `<path d="M22 57 Q22 22 48 20 Q73 22 74 57Z" fill="${c}" stroke="${ink}" stroke-width="3"/><path d="M20 53 H76 V65 H20Z" fill="${accent}" stroke="${ink}" stroke-width="2.5"/><path d="M28 39 Q48 32 68 39" stroke="#ffffff77" stroke-width="3" fill="none"/><circle cx="48" cy="19" r="5" fill="${accent}"/>`;
      else if (style === 'headphones') art = `<path d="M18 54 V43 A30 30 0 0 1 78 43 V54" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><rect x="13" y="46" width="15" height="25" rx="6" fill="${c}" stroke="${ink}" stroke-width="2.5"/><rect x="68" y="46" width="15" height="25" rx="6" fill="${c}" stroke="${ink}" stroke-width="2.5"/><path d="M72 69 Q69 80 57 78" fill="none" stroke="${accent}" stroke-width="3"/>`;
      else if (style === 'crown') art = `<path d="M17 34 L33 45 L48 18 L63 45 L79 34 L73 64 H23Z" fill="${c}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M22 58 H74 V68 H22Z" fill="${accent}" stroke="${ink}" stroke-width="2"/><circle cx="48" cy="43" r="4" fill="#fff0a8"/>`;
      else if (style === 'wizard') art = `<path d="M20 62 L47 10 L76 62Z" fill="${c}" stroke="${ink}" stroke-width="3"/><path d="M15 59 Q48 52 81 59 L81 69 H15Z" fill="${accent}" stroke="${ink}" stroke-width="3"/><path d="M48 32 l3 7 7 2 -7 3 -3 7 -3-7 -7-3 7-2Z" fill="#fff0a8"/>`;
      else if (style === 'antlers') art = `<path d="M30 49 L22 29 L13 22 M22 29 L28 17 M66 49 L74 29 L83 22 M74 29 L68 17" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M24 48 Q25 31 48 31 Q71 31 72 48 V65 H24Z" fill="${accent}" stroke="${ink}" stroke-width="3"/>`;
      else if (style === 'party') art = `<path d="M22 63 L48 12 L74 63Z" fill="${c}" stroke="${ink}" stroke-width="3"/><path d="M18 60 Q48 69 78 60 V69 H18Z" fill="${accent}" stroke="${ink}" stroke-width="2.5"/><circle cx="48" cy="37" r="4" fill="#fff"/><circle cx="37" cy="51" r="3" fill="#fff"/><circle cx="59" cy="52" r="3" fill="#fff"/>`;
      else if (style === 'helmet') art = `<path d="M17 58 A31 31 0 0 1 79 58 V65 H17Z" fill="${c}" stroke="${ink}" stroke-width="3"/><path d="M13 57 H83 V67 H13Z" fill="${accent}" stroke="${ink}" stroke-width="2.5"/><path d="M48 29 V48 M39 38 H57" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
      else if (style === 'halo') art = `<ellipse cx="48" cy="48" rx="32" ry="12" fill="none" stroke="${c}" stroke-width="8"/><ellipse cx="48" cy="48" rx="25" ry="7" fill="none" stroke="${accent}" stroke-width="2.5"/><path d="M27 30 L31 23 M65 23 L69 30" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
      else art = `<path d="M20 57 A28 28 0 0 1 76 57 V63 H20Z" fill="${c}" stroke="${ink}" stroke-width="3"/><path d="M18 58 Q48 52 82 62 L75 70 Q46 65 21 67Z" fill="${accent}" stroke="${ink}" stroke-width="2.5"/><path d="M40 38 H56" stroke="#fff" stroke-width="2.5"/>`;
    }
    return `<svg viewBox="0 0 96 96" role="img" aria-label="${item.name}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-${item.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".22"/><stop offset="1" stop-color="#07152d" stop-opacity=".12"/></linearGradient></defs><circle cx="48" cy="48" r="43" fill="#102447"/><circle cx="48" cy="48" r="42" fill="url(#g-${item.id})"/>${art}</svg>`;
  }

  const byId = new Map(ITEMS.map(item => [item.id, item]));
  const ITEMS_BY_CATEGORY = Object.fromEntries(['shoes','pants','top','headwear','tech','pets'].map(category => [category, ITEMS.filter(item => item.category === category)]));
  const equipKey = item => item.slot || item.category;
  const EQUIP_SLOTS = ['pet','shoes','pants','top','headwear','laptop','desktop','phone','monitor','mic','keyboard','camera'];
  const freshData = () => ({coins:100, inventory:[], equipped:{}});
  let data = freshData();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      data.coins = Math.max(0, Math.floor(Number(saved.coins) || 0));
      data.inventory = Array.isArray(saved.inventory) ? [...new Set(saved.inventory.filter(id => byId.has(id)))] : [];
      data.equipped = {};
      for (const slot of EQUIP_SLOTS) {
        const id = saved.equipped?.[slot];
        if (id && byId.has(id) && data.inventory.includes(id) && equipKey(byId.get(id)) === slot) data.equipped[slot] = id;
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
    for (const name of ['homeView','missionView','shopView','recordsView']) el(name).hidden = name !== id;
    el('screen').hidden = false;
    window.dispatchEvent(new Event('viewchange'));
  }
  function renderShop() {
    const items = ITEMS_BY_CATEGORY[currentCategory] || [];
    el('shopItems').innerHTML = items.map(item => {
      const owned = data.inventory.includes(item.id);
      const equipped = data.equipped[equipKey(item)] === item.id;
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
      data.equipped[equipKey(item)] = item.id; save();
      setMessage(`Надето: ${item.name}. Персонаж обновлён!`);
    } else if (action === 'remove') {
      if (data.equipped[equipKey(item)] === item.id) delete data.equipped[equipKey(item)];
      save(); setMessage(`Снято: ${item.name}.`);
    }
    renderShop();
  });
  document.querySelectorAll('.shop-tabs button').forEach(button => {
    button.addEventListener('click', () => { currentCategory = button.dataset.category; setMessage(''); renderShop(); });
  });
  el('recordsBtn').addEventListener('click', () => { window.renderRecords?.(); showView('recordsView'); });
  el('recordsBack').addEventListener('click', () => showView('homeView'));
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
    getPet() { const id = data.equipped.pet; return id && byId.has(id) ? byId.get(id) : null; },
    getEquipped() {
      const result = {};
      for (const [slot, id] of Object.entries(data.equipped)) if (byId.has(id)) result[slot] = byId.get(id);
      return result;
    },
    showView,
    getItems() { return ITEMS.slice(); }
  };
  updateBalances();
  renderShop();
})();
