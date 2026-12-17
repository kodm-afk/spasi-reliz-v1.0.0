// Рисованный персонаж программиста. Один и тот же аватар используется в меню и во время миссии.
(() => {
  const fallback = {top: '#3978bf', pants: '#263b67', shoes: '#e9f4ff', headwear: null};
  const rounded = (ctx, x, y, w, h, r, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  };
  const drawHat = (ctx, style, color, t) => {
    ctx.save();
    ctx.fillStyle = color || '#34445f';
    ctx.strokeStyle = '#14214a';
    ctx.lineWidth = 3;
    switch (style) {
      case 'beanie':
        ctx.beginPath(); ctx.arc(260, 56, 42, Math.PI, 0); ctx.lineTo(302, 65); ctx.quadraticCurveTo(260, 78, 218, 65); ctx.closePath(); ctx.fill();
        rounded(ctx, 220, 59, 80, 12, 6, '#eef7ff'); break;
      case 'santa':
        ctx.beginPath(); ctx.moveTo(218, 56); ctx.quadraticCurveTo(240, -4, 292, 38); ctx.lineTo(302, 57); ctx.closePath(); ctx.fill();
        rounded(ctx, 218, 52, 83, 13, 7, '#fff'); ctx.beginPath(); ctx.arc(295, 35, 10, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); break;
      case 'headphones':
        ctx.beginPath(); ctx.arc(260, 82, 47, Math.PI, 0); ctx.strokeStyle = color || '#6f8ba8'; ctx.lineWidth = 12; ctx.stroke();
        rounded(ctx, 208, 75, 15, 34, 7, color || '#6f8ba8'); rounded(ctx, 297, 75, 15, 34, 7, color || '#6f8ba8'); break;
      case 'crown':
        ctx.beginPath(); ctx.moveTo(220, 61); ctx.lineTo(220, 25); ctx.lineTo(240, 42); ctx.lineTo(260, 16); ctx.lineTo(280, 42); ctx.lineTo(300, 25); ctx.lineTo(300, 62); ctx.closePath(); ctx.fill();
        rounded(ctx, 220, 55, 80, 10, 3, '#ffcf5c'); break;
      case 'wizard':
        ctx.beginPath(); ctx.moveTo(213, 70); ctx.lineTo(260, -7); ctx.lineTo(307, 70); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffcf5c'; ctx.font = 'bold 22px sans-serif'; ctx.fillText('✦', 251, 46); break;
      case 'antlers':
        ctx.strokeStyle = color || '#b98253'; ctx.lineWidth = 8; ctx.lineCap = 'round';
        for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(260 + s * 27, 55); ctx.lineTo(260 + s * 43, 23); ctx.lineTo(260 + s * 51, 8); ctx.moveTo(260 + s * 43, 23); ctx.lineTo(260 + s * 29, 10); ctx.stroke(); }
        break;
      case 'party':
        ctx.beginPath(); ctx.moveTo(220, 64); ctx.lineTo(260, 5); ctx.lineTo(300, 64); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff'; for (let i=0;i<5;i++) { ctx.beginPath(); ctx.arc(236+i*12, 48-(i%2)*16, 3, 0, 7); ctx.fill(); }
        rounded(ctx, 218, 60, 84, 9, 4, '#ffcf5c'); break;
      case 'helmet':
        ctx.beginPath(); ctx.arc(260, 61, 43, Math.PI, 0); ctx.lineTo(303, 67); ctx.lineTo(217, 67); ctx.closePath(); ctx.fill();
        rounded(ctx, 214, 62, 92, 10, 4, '#ffcf5c'); break;
      case 'halo':
        ctx.strokeStyle = color || '#ffcf5c'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(260, 15 + Math.sin(t*2)*2, 43, 10, 0, 0, Math.PI*2); ctx.stroke(); break;
      default: // бейсболка
        ctx.beginPath(); ctx.arc(260, 60, 41, Math.PI, 0); ctx.lineTo(302, 65); ctx.quadraticCurveTo(274, 76, 254, 67); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.ellipse(274, 67, 38, 6, 0, 0, Math.PI*2); ctx.fill(); break;
    }
    ctx.restore();
  };

  function drawProgrammer(ctx, w, h, t, equipped = {}, compact = false) {
    ctx.save();
    const scale = Math.min(w / 520, h / 360);
    ctx.translate((w - 520 * scale) / 2, (h - 360 * scale) / 2);
    ctx.scale(scale, scale);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    const clothes = {
      top: equipped.top?.color || fallback.top,
      pants: equipped.pants?.color || fallback.pants,
      shoes: equipped.shoes?.color || fallback.shoes
    };
    const topStyle = equipped.top?.style || 'hoodie';
    const pantsStyle = equipped.pants?.style || 'jeans';
    const shoeStyle = equipped.shoes?.style || 'sneakers';
    const typing = Math.sin(t * 11) * 5;
    const bob = Math.sin(t * 2.2) * 2;

    // Мягкое свечение и несколько декоративных символов кода.
    if (!compact) {
      const glow = ctx.createRadialGradient(260, 160, 20, 260, 160, 245);
      glow.addColorStop(0, '#325b91aa'); glow.addColorStop(1, '#13234900');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, 520, 360);
      ctx.font = 'bold 17px monospace'; ctx.fillStyle = '#8fe9ff66';
      ctx.fillText('{ }', 96, 116); ctx.fillText('</>', 402, 92); ctx.fillText('01', 117, 204); ctx.fillText('JS', 397, 190);
    }
    // Стул и ноги.
    rounded(ctx, 207, 204, 106, 105, 28, '#334c78');
    rounded(ctx, 230, 265, 22, 57, 8, '#253b62'); rounded(ctx, 270, 265, 22, 57, 8, '#253b62');
    rounded(ctx, 206, 315, 110, 10, 5, '#526b92');
    // Штаны и обувь видны под столом.
    rounded(ctx, 213, 229, 42, 75, pantsStyle === 'snow' ? 16 : 9, clothes.pants);
    rounded(ctx, 266, 229, 42, 75, pantsStyle === 'snow' ? 16 : 9, clothes.pants);
    ctx.save(); ctx.strokeStyle = '#ffffff77'; ctx.lineWidth = pantsStyle === 'camo' ? 5 : 2;
    if (pantsStyle === 'camo') { ctx.beginPath(); ctx.moveTo(218,245); ctx.lineTo(247,260); ctx.moveTo(271,270); ctx.lineTo(300,282); ctx.stroke(); }
    else if (pantsStyle === 'rainbow') { ['#ff6b7a','#ffcf5c','#5dffb0','#8fe9ff'].forEach((col,i)=>{ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(215,244+i*9);ctx.lineTo(251,244+i*9);ctx.moveTo(268,244+i*9);ctx.lineTo(304,244+i*9);ctx.stroke();}); }
    else { ctx.beginPath(); ctx.moveTo(234,236); ctx.lineTo(234,294); ctx.moveTo(287,236); ctx.lineTo(287,294); ctx.stroke(); }
    ctx.restore();
    const shoeRound = shoeStyle === 'boots' || shoeStyle === 'snow' ? 5 : shoeStyle === 'slippers' ? 14 : 9;
    rounded(ctx, 205, 292, 55, 24, shoeRound, clothes.shoes);
    rounded(ctx, 260, 292, 55, 24, shoeRound, clothes.shoes);
    ctx.fillStyle = '#ffffffaa';
    if (shoeStyle === 'skates') { ctx.fillRect(207,315,51,3); ctx.fillRect(262,315,51,3); ctx.fillStyle='#dcecff'; ctx.fillRect(213,318,3,5); ctx.fillRect(247,318,3,5); ctx.fillRect(268,318,3,5); ctx.fillRect(302,318,3,5); }
    else if (shoeStyle === 'boots' || shoeStyle === 'snow') { ctx.fillRect(212,300,38,4); ctx.fillRect(267,300,38,4); }
    else { ctx.fillRect(214,300,25,3); ctx.fillRect(269,300,25,3); }

    // Корпус худи/кофты.
    ctx.save(); ctx.translate(0, bob);
    ctx.fillStyle = clothes.top; ctx.beginPath();
    ctx.moveTo(211, 132); ctx.quadraticCurveTo(260, 112, 309, 132); ctx.lineTo(328, 238); ctx.quadraticCurveTo(260, 258, 192, 238); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff22'; ctx.beginPath(); ctx.moveTo(224, 137); ctx.lineTo(260, 147); ctx.lineTo(296, 137); ctx.lineTo(288, 170); ctx.lineTo(232, 170); ctx.closePath(); ctx.fill();
    // У каждой кофты собственная отделка: молния, вязка, эмблема или праздничный узор.
    if (topStyle === 'jacket') {
      ctx.strokeStyle = '#dcecff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(260, 143); ctx.lineTo(260, 239); ctx.stroke();
      ctx.fillStyle = '#ffcf5c'; ctx.fillRect(256, 178, 8, 3); ctx.fillRect(256, 194, 8, 3);
      ctx.strokeStyle = '#ffffff99'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(216, 177); ctx.lineTo(235, 190); ctx.moveTo(304, 177); ctx.lineTo(285, 190); ctx.stroke();
    } else if (topStyle === 'sweater' || topStyle === 'santa') {
      ctx.strokeStyle = topStyle === 'santa' ? '#fff1df' : '#ffffff99'; ctx.lineWidth = 4;
      for (let yy = 202; yy <= 226; yy += 9) { ctx.beginPath(); ctx.moveTo(211, yy); ctx.lineTo(309, yy); ctx.stroke(); }
      if (topStyle === 'santa') { ctx.fillStyle = '#fff1df'; ctx.fillRect(244, 157, 32, 7); ctx.fillRect(244, 167, 32, 7); }
    } else if (topStyle === 'space') {
      ctx.strokeStyle = '#c9d4ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(260, 208, 15, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ffcf5c'; ctx.beginPath(); ctx.arc(260, 208, 5, 0, Math.PI * 2); ctx.fill();
    } else if (topStyle === 'rainbow') {
      const bands = ['#ff6b7a','#ffcf5c','#5dffb0','#8fe9ff','#a58bff'];
      bands.forEach((color, i) => { ctx.fillStyle = color; ctx.fillRect(218, 198 + i * 6, 84, 4); });
    } else {
      ctx.strokeStyle = '#ffffffaa'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(221, 226); ctx.lineTo(299, 226); ctx.stroke();
      ctx.fillStyle = '#ffcf5c'; ctx.beginPath(); ctx.arc(260, 211, 7, 0, Math.PI * 2); ctx.fill();
    }
    // Капюшон и шнурки.
    ctx.strokeStyle = '#eaf7ffbb'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(248, 157); ctx.lineTo(244, 194); ctx.moveTo(272, 157); ctx.lineTo(276, 194); ctx.stroke();
    ctx.fillStyle = '#ffcf5c'; ctx.beginPath(); ctx.arc(260, 183, 5, 0, 7); ctx.fill();
    // Руки, двигающиеся при печати.
    ctx.strokeStyle = clothes.top; ctx.lineWidth = 22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(211, 153); ctx.quadraticCurveTo(190, 188, 206, 218 + typing); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(309, 153); ctx.quadraticCurveTo(330, 188, 314, 218 - typing); ctx.stroke();
    ctx.fillStyle = '#e4ad85'; ctx.beginPath(); ctx.arc(207, 222 + typing, 10, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(313, 222 - typing, 10, 0, 7); ctx.fill();
    // Голова: более аккуратная форма лица, уши и мягкие тени.
    ctx.fillStyle = '#d99572';
    ctx.beginPath(); ctx.ellipse(220, 94, 8, 12, -.18, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(300, 94, 8, 12, .18, 0, Math.PI * 2); ctx.fill();
    const skin = ctx.createLinearGradient(0, 53, 0, 137);
    skin.addColorStop(0, '#f7d0ac'); skin.addColorStop(.58, '#eab58e'); skin.addColorStop(1, '#d99a78');
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.moveTo(225, 75); ctx.quadraticCurveTo(226, 49, 260, 49);
    ctx.quadraticCurveTo(294, 49, 295, 78); ctx.lineTo(291, 111);
    ctx.quadraticCurveTo(285, 134, 260, 138); ctx.quadraticCurveTo(235, 134, 229, 111); ctx.closePath(); ctx.fill();
    // Тень под подбородком и лёгкий румянец.
    ctx.fillStyle = '#bc7c68'; ctx.globalAlpha = .18;
    ctx.beginPath(); ctx.ellipse(260, 130, 19, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = .22; ctx.fillStyle = '#d97770';
    ctx.beginPath(); ctx.ellipse(238, 108, 8, 4, -.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(282, 108, 8, 4, .1, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    // Современная короткая причёска с объёмным боковым пробором.
    const hair = ctx.createLinearGradient(0, 40, 0, 108);
    hair.addColorStop(0, '#29344b'); hair.addColorStop(1, '#111d35');
    ctx.fillStyle = hair;
    ctx.beginPath();
    ctx.moveTo(218, 91); ctx.quadraticCurveTo(207, 72, 218, 55);
    ctx.quadraticCurveTo(226, 35, 254, 35); ctx.quadraticCurveTo(281, 31, 296, 50);
    ctx.quadraticCurveTo(308, 66, 300, 91); ctx.lineTo(291, 101);
    ctx.quadraticCurveTo(291, 83, 282, 76); ctx.quadraticCurveTo(270, 87, 255, 87);
    ctx.quadraticCurveTo(268, 74, 264, 61); ctx.quadraticCurveTo(250, 80, 229, 84);
    ctx.lineTo(227, 105); ctx.closePath(); ctx.fill();
    // Прядь, блик и аккуратные виски.
    ctx.fillStyle = '#3e4c67';
    ctx.beginPath(); ctx.moveTo(224, 67); ctx.quadraticCurveTo(236, 40, 264, 43);
    ctx.quadraticCurveTo(244, 51, 238, 70); ctx.quadraticCurveTo(232, 79, 224, 78); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#64738e'; ctx.globalAlpha = .65; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(235, 51); ctx.quadraticCurveTo(253, 39, 273, 47); ctx.stroke();
    ctx.globalAlpha = 1;

    // Брови, выразительные глаза и естественная улыбка.
    ctx.strokeStyle = '#354057'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(237, 82); ctx.quadraticCurveTo(245, 77, 252, 81);
    ctx.moveTo(269, 81); ctx.quadraticCurveTo(278, 77, 285, 82); ctx.stroke();
    for (const ex of [245, 276]) {
      ctx.fillStyle = '#fff7ed'; ctx.beginPath(); ctx.ellipse(ex, 94, 7, 4.7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#536b77'; ctx.beginPath(); ctx.arc(ex + 1, 94, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#18243a'; ctx.beginPath(); ctx.arc(ex + 1, 94, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 2, 92.5, 1.1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#c1876e'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(260, 96); ctx.quadraticCurveTo(256, 105, 261, 105); ctx.stroke();
    ctx.strokeStyle = '#975b53'; ctx.lineWidth = 2.4; ctx.beginPath();
    ctx.moveTo(250, 115); ctx.quadraticCurveTo(260, 123, 271, 115); ctx.stroke();
    // Тонкие очки программиста, не закрывающие глаза.
    ctx.strokeStyle = '#526681'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(232, 87, 25, 16, 5); ctx.roundRect(264, 87, 25, 16, 5);
    ctx.moveTo(257, 94); ctx.lineTo(264, 94); ctx.moveTo(232, 92); ctx.lineTo(227, 90);
    ctx.moveTo(289, 92); ctx.lineTo(294, 90); ctx.stroke();
    // Гарнитура с микрофоном.
    if (equipped.headwear?.style === 'headphones') {
      ctx.strokeStyle = equipped.headwear.color; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(260, 83, 48, Math.PI, 0); ctx.stroke();
      rounded(ctx, 208, 83, 13, 27, 6, equipped.headwear.color); rounded(ctx, 299, 83, 13, 27, 6, equipped.headwear.color);
      ctx.strokeStyle = '#d7eaff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(303, 104); ctx.quadraticCurveTo(325, 128, 292, 128); ctx.stroke();
    } else if (equipped.headwear) {
      drawHat(ctx, equipped.headwear.style, equipped.headwear.color, t);
    }
    ctx.restore();

    // Детализированный ноутбук: тонкая рамка, веб-камера, блики, шарнир и клавиатура.
    rounded(ctx, 60, 244, 400, 22, 8, '#865f49');
    ctx.fillStyle = '#644330'; ctx.fillRect(85, 264, 12, 55); ctx.fillRect(423, 264, 12, 55);
    // Крышка ноутбука с металлическим корпусом и скруглёнными углами.
    const laptop = ctx.createLinearGradient(204, 165, 316, 246);
    const laptopColor = equipped.laptop?.color;
    laptop.addColorStop(0, laptopColor || '#9bb5d1'); laptop.addColorStop(.35, laptopColor || '#526d91'); laptop.addColorStop(1, '#263d61');
    ctx.fillStyle = laptop; ctx.beginPath(); ctx.moveTo(204, 244); ctx.lineTo(211, 174);
    ctx.quadraticCurveTo(260, 157, 309, 174); ctx.lineTo(316, 244); ctx.closePath(); ctx.fill();
    rounded(ctx, 211, 178, 98, 63, 7, '#101d34');
    const screenGlow = ctx.createLinearGradient(218, 185, 302, 233);
    screenGlow.addColorStop(0, '#164c68'); screenGlow.addColorStop(1, '#102943');
    rounded(ctx, 218, 185, 84, 48, 3, screenGlow);
    ctx.fillStyle = '#b7eaff'; ctx.beginPath(); ctx.arc(260, 181, 1.6, 0, Math.PI*2); ctx.fill();
    // Код обрезается по границам экрана и сжимается по ширине, если шрифт системы шире.
    ctx.save(); ctx.beginPath(); ctx.rect(218, 185, 84, 48); ctx.clip();
    ctx.fillStyle = '#69e6b2'; ctx.font = 'bold 6px monospace';
    ['const build = () => {','  deploy();','  fixBugs();','};'].forEach((line, i) => ctx.fillText(line, 222, 196 + i*9, 76));
    ctx.restore();
    ctx.fillStyle = '#ffcf5c'; ctx.fillRect(289 + (Math.floor(t*2)%2)*3, 222, 4, 7);
    ctx.strokeStyle = '#9cebd9'; ctx.globalAlpha = .35; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(224, 187); ctx.lineTo(294, 187); ctx.stroke(); ctx.globalAlpha = 1;
    // Основание ноутбука с тонким шарниром, клавишами и тачпадом.
    ctx.fillStyle = '#a9bfd8'; ctx.beginPath(); ctx.moveTo(211, 241); ctx.lineTo(309, 241); ctx.lineTo(328, 252); ctx.quadraticCurveTo(330, 255, 322, 256); ctx.lineTo(198, 256); ctx.quadraticCurveTo(192, 254, 197, 251); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#263d5e'; ctx.fillRect(218, 243, 84, 2);
    const keyColor = equipped.keyboard?.color || '#314b70'; ctx.fillStyle = keyColor; for (let r=0;r<2;r++) for(let c=0;c<10;c++) rounded(ctx, 218+c*8, 246+r*3, 6, 2, 1, keyColor);
    ctx.strokeStyle = '#d7e8f7'; ctx.lineWidth = 1; ctx.strokeRect(249, 252, 25, 2);

    // Экипированная техника — отдельные предметы на рабочем месте героя.
    // Они рисуются тем же аватаром и поэтому видны и в меню, и во время миссии.
    if (equipped.monitor) {
      const mc = equipped.monitor.color || '#5d9bd6';
      rounded(ctx, 347, 157, 103, 66, 7, mc);
      rounded(ctx, 353, 163, 91, 52, 3, '#101d34');
      ctx.fillStyle = '#69e6b2'; ctx.font = 'bold 7px monospace';
      ctx.fillText('BUILD: SUCCESS', 359, 176); ctx.fillText('> deploy --prod', 359, 188);
      ctx.fillStyle = '#8fe9ff'; ctx.fillRect(359, 195, 55, 2);
      rounded(ctx, 393, 222, 10, 15, 3, '#a9bfd8'); rounded(ctx, 377, 236, 42, 4, 2, '#c6d6e8');
    }
    if (equipped.desktop) {
      const pc = equipped.desktop.color || '#536b91';
      rounded(ctx, 92, 178, 48, 69, 7, pc);
      rounded(ctx, 98, 185, 36, 54, 4, '#14243e');
      ctx.strokeStyle = equipped.desktop.style === 'desktop_rgb' ? '#bd8cff' : '#8fe9ff';
      ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(116, 208, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#5dffb0'; ctx.beginPath(); ctx.arc(128, 191, 2, 0, Math.PI * 2); ctx.fill();
    }
    if (equipped.phone) {
      const pc = equipped.phone.color || '#5b9bd5';
      ctx.save(); ctx.translate(0, 0); ctx.rotate(-.08);
      rounded(ctx, 424, 230, 22, 38, 5, pc); rounded(ctx, 427, 234, 16, 29, 2, '#10243f');
      ctx.fillStyle = '#8fe9ff'; ctx.fillRect(430, 239, 10, 2); ctx.restore();
    }
    if (equipped.mic) {
      const mic = equipped.mic.color || '#b7c5d8';
      ctx.strokeStyle = '#cbd9e9'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(172, 245); ctx.lineTo(172, 214); ctx.stroke();
      rounded(ctx, 164, 194, 16, 25, 7, mic);
      ctx.strokeStyle = equipped.mic.style === 'mic_rgb' ? '#bd8cff' : '#e5eef8'; ctx.lineWidth = 2;
      for (let y=200;y<214;y+=5) { ctx.beginPath(); ctx.moveTo(167,y); ctx.lineTo(177,y); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(160,245); ctx.lineTo(184,245); ctx.stroke();
    }
    if (equipped.camera) {
      rounded(ctx, 249, 31, 22, 10, 4, equipped.camera.color || '#526b88');
      ctx.fillStyle = '#101d34'; ctx.beginPath(); ctx.arc(260, 36, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#8fe9ff'; ctx.beginPath(); ctx.arc(266, 34, 1.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#e3edf8'; ctx.beginPath(); ctx.ellipse(342, 249, 7, 5, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#b6d2ed'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(342, 247, 3, Math.PI, 0); ctx.stroke();
    // Парящая кружка кофе.
    rounded(ctx, 365, 215, 25, 26, 5, '#c58a60'); ctx.strokeStyle = '#e5c4a4'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(391, 227, 8, -1.2, 1.2); ctx.stroke();
    ctx.fillStyle = '#593d36'; ctx.beginPath(); ctx.ellipse(377, 216, 12, 4, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#fff5d6aa'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(371, 207); ctx.quadraticCurveTo(364, 199, 373, 192); ctx.moveTo(382, 207); ctx.quadraticCurveTo(390, 198, 383, 190); ctx.stroke();
    // Короткое обозначение того, что герой работает.
    if (!compact) {
      ctx.fillStyle = '#8fe9ff'; ctx.font = 'bold 12px Comfortaa, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('ПРОГРАММИСТ НА СМЕНЕ', 260, 340);
    }
    ctx.restore();
  }

  const fitCanvas = canvas => {
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(1, rect.width || 520), cssH = Math.max(1, rect.height || 360);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.round(cssW * dpr));
    const height = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width; canvas.height = height;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return {ctx, width: cssW, height: cssH};
  };

  function drawAt(ctx, x, y, w, h, t, equipped = {}, compact = true) {
    ctx.save(); ctx.translate(x, y);
    drawProgrammer(ctx, w, h, t, equipped, compact);
    ctx.restore();
  }

  // В меню персонаж анимируется отдельно и только пока меню действительно видно.
  // Во время миссии он рисуется в игровом кадре, поэтому второго игрового цикла нет.
  let homeRaf = null;
  const isHomeVisible = () => {
    const screen = document.getElementById('screen');
    const homeView = document.getElementById('homeView');
    return !!(screen && homeView && !screen.hidden && !homeView.hidden);
  };
  function frame(ms) {
    homeRaf = null;
    if (document.visibilityState === 'hidden' || !isHomeVisible()) return;
    {
      const home = document.getElementById('homeAvatar');
      if (home) {
        const a = fitCanvas(home);
        drawProgrammer(a.ctx, a.width, a.height, ms / 1000, window.GameShop?.getEquipped?.() || {}, false);
      }
    }
    homeRaf = requestAnimationFrame(frame);
  }
  function startHomeAnimation() {
    if (homeRaf === null && document.visibilityState !== 'hidden' && isHomeVisible()) {
      homeRaf = requestAnimationFrame(frame);
    }
  }
  function stopHomeAnimation() {
    if (homeRaf !== null) cancelAnimationFrame(homeRaf);
    homeRaf = null;
  }
  window.addEventListener('resize', () => {
    const home = document.getElementById('homeAvatar');
    if (home) home.dataset.resized = '1';
  });
  window.addEventListener('viewchange', startHomeAnimation);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stopHomeAnimation();
    else startHomeAnimation();
  });
  window.ProgrammerAvatar = {draw: drawProgrammer, drawAt};
  startHomeAnimation();
})();
