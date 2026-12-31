(function () {
  'use strict';

  /* ====================== 英雄 ====================== */
  const HEROES = [
    { id: 'wukong', name: '孙悟空', emoji: '🐵', note: '齐天大圣，翻个筋斗就上树', speed: 5, jump: 5, luck: 4 },
    { id: 'monkey', name: '普通猴子', emoji: '🐒', note: '天生的爬树选手', speed: 4, jump: 4, luck: 3 },
    { id: 'panda', name: '熊猫', emoji: '🐼', note: '国宝，摔了也不疼', speed: 2, jump: 2, luck: 5 },
    { id: 'gorilla', name: '大猩猩', emoji: '🦍', note: '力气很大，不太灵活', speed: 3, jump: 2, luck: 2 },
    { id: 'superman', name: '超人', emoji: '🦸‍♂️', note: '飞得比爬得快', speed: 5, jump: 5, luck: 3 },
    { id: 'girl', name: '美少女', emoji: '👸', note: '优雅地爬树', speed: 3, jump: 4, luck: 5 },
    { id: 'sheep', name: '喜羊羊', emoji: '🐑', note: '羊村跑得最快的', speed: 4, jump: 3, luck: 4 },
    { id: 'lazy', name: '懒羊羊', emoji: '🐏', note: '躺着也能赢？', speed: 2, jump: 1, luck: 5 },
    { id: 'wolf', name: '灰太狼', emoji: '🐺', note: '我一定会回来的', speed: 4, jump: 3, luck: 3 },
    { id: 'bajie', name: '猪八戒', emoji: '🐷', note: '吃了再爬', speed: 2, jump: 2, luck: 4 },
    { id: 'tangseng', name: '唐僧', emoji: '🧘', note: '慢，但稳', speed: 1, jump: 1, luck: 5 },
    { id: 'nezha', name: '哪吒', emoji: '🔥', note: '风火轮当滑板', speed: 5, jump: 4, luck: 3 },
    { id: 'gourd', name: '葫芦娃', emoji: '🟢', note: '一个藤上七个瓜', speed: 4, jump: 4, luck: 4 },
    { id: 'sponge', name: '海绵宝宝', emoji: '🧽', note: '住在菠萝里', speed: 3, jump: 4, luck: 3 },
    { id: 'patrick', name: '派大星', emoji: '⭐', note: '我准备好了', speed: 2, jump: 3, luck: 4 },
    { id: 'pikachu', name: '皮卡丘', emoji: '⚡', note: '十万伏特', speed: 5, jump: 5, luck: 2 },
    { id: 'ninja', name: '忍者', emoji: '🥷', note: '无声地爬', speed: 5, jump: 3, luck: 3 },
    { id: 'pirate', name: '海盗', emoji: '🏴‍☠️', note: '来抢香蕉的', speed: 3, jump: 3, luck: 3 },
    { id: 'astronaut', name: '宇航员', emoji: '👨‍🚀', note: '在树上失重', speed: 3, jump: 4, luck: 3 },
    { id: 'dino', name: '恐龙', emoji: '🦖', note: '树：你礼貌吗', speed: 2, jump: 3, luck: 2 },
    { id: 'penguin', name: '企鹅', emoji: '🐧', note: '不会爬树但很努力', speed: 2, jump: 2, luck: 2 },
    { id: 'sloth', name: '树懒', emoji: '🦥', note: '慢到一定境界', speed: 1, jump: 1, luck: 3 },
    { id: 'frog', name: '青蛙', emoji: '🐸', note: '跳得比爬得多', speed: 3, jump: 5, luck: 2 },
    { id: 'octopus', name: '章鱼', emoji: '🐙', note: '八只手一起爬', speed: 3, jump: 4, luck: 3 },
    { id: 'koala', name: '考拉', emoji: '🐨', note: '树是家', speed: 2, jump: 2, luck: 4 },
    { id: 'goose', name: '大鹅', emoji: '🦢', note: '嘎嘎乱叫', speed: 3, jump: 3, luck: 2 },
    { id: 'alien', name: '外星人', emoji: '👽', note: '来考察地球的树', speed: 4, jump: 5, luck: 3 },
    { id: 'santa', name: '圣诞老人', emoji: '🎅', note: '爬树送礼物', speed: 2, jump: 2, luck: 5 },
    { id: 'caishen', name: '财神', emoji: '🤑', note: '爬到树上撒钱', speed: 3, jump: 2, luck: 5 },
    { id: 'coder', name: '程序员', emoji: '👨‍💻', note: '这树有 bug', speed: 3, jump: 3, luck: 2 },
    { id: 'client', name: '甲方', emoji: '🕴️', note: '再改一版', speed: 2, jump: 2, luck: 1 },
    { id: 'landlady', name: '包租婆', emoji: '🧓', note: '收租收到树上', speed: 2, jump: 2, luck: 3 },
    { id: 'ultraman', name: '奥特曼', emoji: '🦸', note: '打怪兽顺便爬树', speed: 5, jump: 5, luck: 2 },
    { id: 'wifi', name: 'Wi-Fi', emoji: '📶', note: '满格，但抓不住', speed: 4, jump: 3, luck: 1 }
  ];

  /* ====================== 常量 ====================== */
  const SAVE_KEY = 'monkey-climb-v1';
  const LANES = 4;
  const METER = 20;
  const BAND_H = 320;
  const SAFE_M = 45;
  const MAX_HEARTS = 3;
  const ANCHOR_FRAC = 0.52;
  const GATE_HALF = 28;
  const PICK_HALF = 30;
  const SCROLL_BASE = 26;
  const SCROLL_MAX = 96;
  const MAX_CATERPILLARS = 3;
  const CAT_HIT_HALF = 34;
  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Android Emoji",sans-serif';

  const DEBUG = new URLSearchParams(location.search).has('debug');

  /* ====================== DOM ====================== */
  const app = document.getElementById('app');
  const menuScreen = document.getElementById('menuScreen');
  const gameLayer = document.getElementById('gameLayer');
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const heroGrid = document.getElementById('heroGrid');
  const selectedPanel = document.getElementById('selectedPanel');
  const startBtn = document.getElementById('startBtn');
  const heroCount = document.getElementById('heroCount');
  const pauseBtn = document.getElementById('pauseBtn');
  const hudHeight = document.getElementById('hudHeight');
  const hudBananas = document.getElementById('hudBananas');
  const hudHearts = document.getElementById('hudHearts');
  const gameHint = document.getElementById('gameHint');
  const controls = document.getElementById('controls');
  const overlay = document.getElementById('overlay');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');
  const modalScore = document.getElementById('modalScore');
  const modalActions = document.getElementById('modalActions');
  const soundButtons = Array.from(document.querySelectorAll('.sound-toggle'));

  /* ====================== 状态 ====================== */
  let W = 0;
  let H = 0;
  let DPR = 1;
  let laneXs = [];
  let laneSpacing = 0;
  let trunkW = 46;

  let mode = 'menu'; // menu | playing | paused | over
  let hero = HEROES[0];
  let player = null;
  let camBottom = 0;
  let obstacles = [];
  let pickups = [];
  let caterpillars = [];
  let catTimer = 0;
  let floats = [];
  let nextBand = 0;
  let input = { up: false, down: false };
  let rafId = null;
  let lastTs = 0;
  let runTime = 0;
  let shake = 0;
  let flash = 0;
  let hintShown = false;
  let hintTimer = null;
  let overlayType = null;
  let audioCtx = null;

  let bgGrad = null;
  let glowGrad = null;
  let fogGrad = null;
  let trunkGrads = [];
  let fireflies = [];
  let lastHud = { height: -1, bananas: -1, hearts: -1 };

  let save = loadSave();
  const held = { up: new Set(), down: new Set() };

  /* ====================== 工具 ====================== */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function hash01(n) {
    const s = Math.sin(n) * 43758.5453;
    return s - Math.floor(s);
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function statPips(value) {
    let html = '';
    for (let i = 0; i < 5; i++) html += '<span class="pip' + (i < value ? ' on' : '') + '"></span>';
    return html;
  }
  function altToScreen(alt) { return H - (alt - camBottom); }

  function autoScrollSpeed() {
    const heightM = player ? player.maxAlt / METER : 0;
    return SCROLL_BASE + Math.min(SCROLL_MAX - SCROLL_BASE, heightM * 0.18);
  }

  function nextCaterpillarDelay() {
    const heightM = player ? player.maxAlt / METER : 0;
    return Math.max(2.4, rand(5, 9) - Math.min(2.6, heightM * 0.01));
  }

  function spawnCaterpillar(lane, y, speed) {
    if (typeof lane !== 'number') lane = Math.floor(Math.random() * LANES);
    if (typeof y !== 'number') y = H + rand(60, 130);
    if (typeof speed !== 'number') {
      const heightM = player ? player.maxAlt / METER : 0;
      speed = rand(50, 82) + Math.min(28, heightM * 0.06);
    }
    caterpillars.push({
      lane: lane,
      y: y,
      speed: speed,
      phase: Math.random() * Math.PI * 2,
      scale: rand(0.92, 1.12)
    });
  }

  /* ====================== 存档 ====================== */
  function loadSave() {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        const validId = HEROES.some(function (h) { return h.id === raw.heroId; });
        return {
          heroId: validId ? raw.heroId : 'wukong',
          muted: raw.muted === true,
          best: (raw.best && typeof raw.best === 'object') ? raw.best : {}
        };
      }
    } catch (e) { /* 忽略损坏的存档 */ }
    return { heroId: 'wukong', muted: false, best: {} };
  }
  function persistSave() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* 无痕模式等 */ }
  }
  function getSelectedHero() {
    for (let i = 0; i < HEROES.length; i++) if (HEROES[i].id === save.heroId) return HEROES[i];
    return HEROES[0];
  }
  function getBest(id) {
    const b = save.best[id];
    return (b && typeof b.score === 'number') ? b : null;
  }

  /* ====================== 声音 ====================== */
  function initAudio() {
    if (audioCtx || save.muted) return;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return;
    try { audioCtx = new Ctor(); } catch (e) { audioCtx = null; }
  }
  function tone(freq, dur, type, vol, freqEnd, delay) {
    if (save.muted || !audioCtx) return;
    try {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t0 = audioCtx.currentTime + (delay || 0);
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol || 0.04, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (e) { /* 音频失败不影响游戏 */ }
  }
  function playSound(name) {
    if (name === 'jump') return tone(520, 0.1, 'sine', 0.04, 760);
    if (name === 'banana') { tone(980, 0.08, 'triangle', 0.05, 1320); return; }
    if (name === 'heart') {
      tone(660, 0.1, 'sine', 0.05);
      tone(880, 0.14, 'sine', 0.05, 0, 0.08);
      return;
    }
    if (name === 'hit') return tone(190, 0.22, 'sawtooth', 0.07, 70);
    if (name === 'start') {
      tone(392, 0.12, 'triangle', 0.05);
      tone(523, 0.14, 'triangle', 0.05, 0, 0.12);
      tone(784, 0.2, 'triangle', 0.05, 0, 0.26);
      return;
    }
    if (name === 'over') {
      tone(440, 0.16, 'sine', 0.05, 330);
      tone(330, 0.18, 'sine', 0.05, 220, 0.16);
      tone(220, 0.28, 'sine', 0.05, 110, 0.34);
      return;
    }
    if (name === 'record') {
      tone(523, 0.1, 'triangle', 0.05);
      tone(659, 0.1, 'triangle', 0.05, 0, 0.1);
      tone(784, 0.16, 'triangle', 0.05, 0, 0.2);
      return;
    }
    if (name === 'click') return tone(700, 0.04, 'sine', 0.025);
  }
  function updateSoundButtons() {
    soundButtons.forEach(function (btn) {
      btn.textContent = save.muted ? '🔇' : '🔊';
      btn.setAttribute('aria-label', save.muted ? '打开声音' : '关闭声音');
    });
  }
  function toggleSound() {
    save.muted = !save.muted;
    persistSave();
    if (!save.muted) {
      initAudio();
      playSound('click');
    }
    updateSoundButtons();
  }

  /* ====================== 菜单 ====================== */
  function renderHeroGrid() {
    heroGrid.innerHTML = HEROES.map(function (h) {
      return '<button type="button" class="hero-card' + (h.id === save.heroId ? ' selected' : '') + '" data-hero="' + h.id + '" aria-label="选择 ' + h.name + '">' +
        '<span class="card-emoji" aria-hidden="true">' + h.emoji + '</span>' +
        '<span class="card-name">' + h.name + '</span>' +
        '</button>';
    }).join('');
    heroCount.textContent = String(HEROES.length);
  }

  function updateSelectedPanel() {
    const h = getSelectedHero();
    const best = getBest(h.id);
    selectedPanel.innerHTML =
      '<div class="sel-emoji" aria-hidden="true">' + h.emoji + '</div>' +
      '<div class="sel-info">' +
        '<div class="sel-name-row">' +
          '<span class="sel-name">' + h.name + '</span>' +
          '<span class="sel-best">' + (best ? '最佳 ' + best.score + ' 分' : '还没爬过') + '</span>' +
        '</div>' +
        '<div class="sel-note">' + h.note + '</div>' +
        '<div class="sel-stats">' +
          '<span class="stat"><span class="stat-label">速度</span><span class="pips">' + statPips(h.speed) + '</span></span>' +
          '<span class="stat"><span class="stat-label">弹跳</span><span class="pips">' + statPips(h.jump) + '</span></span>' +
          '<span class="stat"><span class="stat-label">幸运</span><span class="pips">' + statPips(h.luck) + '</span></span>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="random-btn" data-action="random">🎲 随机</button>';
  }

  function updateSelectedCards() {
    const cards = heroGrid.querySelectorAll('.hero-card');
    Array.prototype.forEach.call(cards, function (card) {
      card.classList.toggle('selected', card.getAttribute('data-hero') === save.heroId);
    });
  }

  function selectHero(id) {
    if (!HEROES.some(function (h) { return h.id === id; })) return;
    save.heroId = id;
    persistSave();
    updateSelectedPanel();
    updateSelectedCards();
  }

  function selectRandomHero() {
    let next = save.heroId;
    let guard = 0;
    while (next === save.heroId && guard++ < 30) {
      next = HEROES[Math.floor(Math.random() * HEROES.length)].id;
    }
    selectHero(next);
  }

  /* ====================== 画布尺寸 ====================== */
  function resizeCanvas() {
    W = app.clientWidth || window.innerWidth || 390;
    H = app.clientHeight || window.innerHeight || 844;
    DPR = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);

    laneSpacing = W * 0.64 / (LANES - 1);
    laneXs = [];
    for (let i = 0; i < LANES; i++) laneXs.push(W * (0.18 + 0.64 * i / (LANES - 1)));
    trunkW = Math.min(54, laneSpacing * 0.56);

    bgGrad = null;
    glowGrad = null;
    fogGrad = null;
    trunkGrads = [];

    if (player) {
      if (player.jumping) {
        player.jumping = false;
        player.jumpT = 0;
        player.x = laneXs[player.lane];
      } else {
        player.x = laneXs[player.lane];
      }
      const target = player.alt - (1 - ANCHOR_FRAC) * H;
      if (target > camBottom) camBottom = target;
    }
  }

  /* ====================== 世界生成 ====================== */
  function generateBand(index) {
    const base = index * BAND_H;
    const heightM = base / METER;
    const luck = hero.luck;
    const blocked = [];

    if (heightM >= SAFE_M) {
      const diff = clamp((heightM - SAFE_M) / 280, 0, 1);
      if (Math.random() < 0.22 + 0.5 * diff) {
        const gateAlt = base + BAND_H * 0.55 + rand(-25, 25);
        const n = 1 + (Math.random() < 0.12 + 0.45 * diff ? 1 : 0);
        const lanes = shuffle([0, 1, 2, 3]).slice(0, n);
        lanes.forEach(function (lane) {
          obstacles.push({ lane: lane, alt: gateAlt });
          blocked.push(lane);
        });
      }
    }

    const freeLanes = [0, 1, 2, 3].filter(function (lane) { return blocked.indexOf(lane) === -1; });

    let bananaCount = 1;
    if (Math.random() < 0.35 + luck * 0.045) bananaCount++;
    if (Math.random() < 0.05 + luck * 0.02) bananaCount++;
    for (let i = 0; i < bananaCount; i++) {
      pickups.push({
        lane: freeLanes[Math.floor(Math.random() * freeLanes.length)],
        alt: base + rand(30, BAND_H - 30),
        type: 'banana',
        collected: false
      });
    }

    if (Math.random() < 0.015 + luck * 0.007) {
      pickups.push({
        lane: freeLanes[Math.floor(Math.random() * freeLanes.length)],
        alt: base + rand(30, BAND_H - 30),
        type: 'heart',
        collected: false
      });
    }
  }

  function ensureGenerated() {
    const top = camBottom + H + 600;
    while (nextBand * BAND_H < top) {
      generateBand(nextBand);
      nextBand++;
    }
    const floor = camBottom - 260;
    obstacles = obstacles.filter(function (o) { return o.alt >= floor; });
    pickups = pickups.filter(function (p) { return p.alt >= floor && !p.collected; });
  }

  /* ====================== 游戏生命周期 ====================== */
  function resetGame() {
    hero = getSelectedHero();
    obstacles = [];
    pickups = [];
    caterpillars = [];
    catTimer = rand(2.5, 5);
    floats = [];
    nextBand = 0;
    runTime = 0;
    shake = 0;
    flash = 0;
    input.up = false;
    input.down = false;
    held.up.clear();
    held.down.clear();

    const startLane = 1;
    const startX = laneXs[startLane];
    player = {
      lane: startLane,
      x: startX,
      alt: 0,
      maxAlt: 0,
      hearts: MAX_HEARTS,
      bananas: 0,
      invincible: 0,
      jumping: false,
      jumpT: 0,
      jumpDur: 0.25,
      jumpFromX: startX,
      jumpToX: startX
    };
    camBottom = -(1 - ANCHOR_FRAC) * H;
    lastHud = { height: -1, bananas: -1, hearts: -1 };
    ensureGenerated();
  }

  function startGame() {
    stopLoop();
    initAudio();
    resizeCanvas();
    resetGame();
    mode = 'playing';
    menuScreen.classList.add('hidden');
    gameLayer.classList.remove('hidden');
    overlay.classList.add('hidden');
    overlayType = null;
    clearInput();
    syncHUD(true);
    if (!hintShown) {
      hintShown = true;
      gameHint.classList.add('show');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(function () { gameHint.classList.remove('show'); }, 3400);
    } else {
      gameHint.classList.remove('show');
    }
    if (document.activeElement && document.activeElement.blur) {
      try { document.activeElement.blur(); } catch (e) { /* ignore */ }
    }
    startLoop();
    playSound('start');
  }

  function goMenu() {
    stopLoop();
    mode = 'menu';
    clearInput();
    player = null;
    overlay.classList.add('hidden');
    overlayType = null;
    gameLayer.classList.add('hidden');
    menuScreen.classList.remove('hidden');
    gameHint.classList.remove('show');
    updateSelectedPanel();
    updateSelectedCards();
  }

  function pauseGame() {
    if (mode !== 'playing') return;
    mode = 'paused';
    clearInput();
    stopLoop();
    showPauseOverlay();
  }

  function resumeGame() {
    if (mode !== 'paused') return;
    overlay.classList.add('hidden');
    overlayType = null;
    mode = 'playing';
    clearInput();
    startLoop();
  }

  function endGame(reason) {
    if (mode !== 'playing') return;
    mode = 'over';
    clearInput();
    stopLoop();

    const heightM = Math.floor(player.maxAlt / METER);
    const score = heightM + player.bananas * 10;
    const prevBest = getBest(hero.id);
    const record = prevBest ? score > prevBest.score : score > 0;
    if (record) {
      save.best[hero.id] = { score: score, height: heightM };
      persistSave();
    }
    playSound(record ? 'record' : 'over');
    renderGame();
    showOverOverlay(reason, score, heightM, record);
  }

  function clearInput() {
    input.up = false;
    input.down = false;
    held.up.clear();
    held.down.clear();
    const controlsList = document.querySelectorAll('.control-btn.held');
    Array.prototype.forEach.call(controlsList, function (btn) { btn.classList.remove('held'); });
  }

  /* ====================== 循环 ====================== */
  function startLoop() {
    if (rafId !== null || mode !== 'playing') return;
    lastTs = performance.now();
    rafId = requestAnimationFrame(loop);
  }
  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }
  function loop(ts) {
    rafId = null;
    if (mode !== 'playing') return;
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    update(dt);
    if (mode === 'playing') {
      renderGame();
      rafId = requestAnimationFrame(loop);
    }
  }

  function climbSpeed() {
    return 150 + hero.speed * 18;
  }

  function update(dt) {
    if (!player || mode !== 'playing') return;
    runTime += dt;
    if (player.invincible > 0) player.invincible = Math.max(0, player.invincible - dt);
    if (shake > 0) shake = Math.max(0, shake - dt * 36);
    if (flash > 0) flash = Math.max(0, flash - dt * 2.4);

    if (player.jumping) {
      player.jumpT += dt / player.jumpDur;
      const t = Math.min(1, player.jumpT);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      player.x = player.jumpFromX + (player.jumpToX - player.jumpFromX) * e;
      if (t >= 1) {
        player.jumping = false;
        player.jumpT = 0;
        player.x = player.jumpToX;
      }
    } else {
      let v = 0;
      if (input.up) v += climbSpeed();
      if (input.down) v -= climbSpeed();
      if (v !== 0) player.alt += v * dt;
      player.x = laneXs[player.lane];
    }

    camBottom += autoScrollSpeed() * dt;
    const targetCam = player.alt - (1 - ANCHOR_FRAC) * H;
    if (targetCam > camBottom) camBottom = targetCam;
    if (player.alt > player.maxAlt) player.maxAlt = player.alt;

    ensureGenerated();
    updateCaterpillars(dt);

    for (let i = floats.length - 1; i >= 0; i--) {
      floats[i].life -= dt;
      floats[i].y -= 34 * dt;
      if (floats[i].life <= 0) floats.splice(i, 1);
    }

    checkInteractions();
    if (mode !== 'playing') return;

    checkCaterpillarHits();
    if (mode !== 'playing') return;

    if (player.alt < camBottom - 100) {
      endGame('fall');
      return;
    }
    syncHUD(false);
  }

  function checkInteractions() {
    const px = player.x;
    const pa = player.alt;
    const hitRadius = trunkW * 0.5 + 8;

    if (player.invincible <= 0) {
      for (let i = 0; i < obstacles.length; i++) {
        const o = obstacles[i];
        if (Math.abs(pa - o.alt) < GATE_HALF && Math.abs(px - laneXs[o.lane]) < hitRadius) {
          takeHit('thorns');
          if (mode !== 'playing') return;
          break;
        }
      }
    }

    for (let i = 0; i < pickups.length; i++) {
      const p = pickups[i];
      if (p.collected) continue;
      if (Math.abs(pa - p.alt) < PICK_HALF && Math.abs(px - laneXs[p.lane]) < hitRadius) {
        collectPickup(p);
      }
    }
  }

  function updateCaterpillars(dt) {
    catTimer -= dt;
    if (catTimer <= 0) {
      if (caterpillars.length < MAX_CATERPILLARS) {
        spawnCaterpillar();
        catTimer = nextCaterpillarDelay();
      } else {
        catTimer = rand(1.5, 3);
      }
    }
    for (let i = 0; i < caterpillars.length; i++) {
      caterpillars[i].y -= caterpillars[i].speed * dt;
    }
    caterpillars = caterpillars.filter(function (c) { return c.y > -80; });
  }

  function checkCaterpillarHits() {
    if (!player || player.invincible > 0) return;
    const py = altToScreen(player.alt);
    const hitRadius = trunkW * 0.5 + 8;
    for (let i = 0; i < caterpillars.length; i++) {
      const c = caterpillars[i];
      if (Math.abs(player.x - laneXs[c.lane]) < hitRadius && Math.abs(py - c.y) < CAT_HIT_HALF) {
        caterpillars.splice(i, 1);
        takeHit('critter');
        return;
      }
    }
  }

  function takeHit(cause) {
    player.hearts -= 1;
    player.invincible = 1.6;
    player.alt -= 80;
    player.jumping = false;
    player.jumpT = 0;
    player.x = laneXs[player.lane];
    shake = 12;
    flash = 0.35;
    playSound('hit');
    addFloat(player.x, altToScreen(player.alt), '-❤️', '#ff9d8a');
    syncHUD(true);
    if (player.hearts <= 0) endGame(cause);
  }

  function collectPickup(p) {
    p.collected = true;
    if (p.type === 'banana') {
      player.bananas += 1;
      playSound('banana');
      addFloat(laneXs[p.lane], altToScreen(p.alt), '+1 🍌', '#ffe08a');
    } else {
      if (player.hearts < MAX_HEARTS) {
        player.hearts += 1;
        addFloat(laneXs[p.lane], altToScreen(p.alt), '+❤️', '#ffb3a8');
      } else {
        player.bananas += 1;
        addFloat(laneXs[p.lane], altToScreen(p.alt), '🍌 +1', '#ffe08a');
      }
      playSound('heart');
    }
    syncHUD(true);
  }

  function addFloat(x, y, text, color) {
    floats.push({ x: x, y: y, text: text, color: color, life: 0.8, maxLife: 0.8 });
  }

  function tryJump(dir) {
    if (mode !== 'playing' || !player || player.jumping) return;
    const next = player.lane + dir;
    if (next < 0 || next >= LANES) return;
    player.jumping = true;
    player.jumpT = 0;
    player.jumpDur = 0.34 - hero.jump * 0.025;
    player.jumpFromX = player.x;
    player.jumpToX = laneXs[next];
    player.lane = next;
    playSound('jump');
  }

  /* ====================== HUD ====================== */
  function syncHUD(force) {
    if (!player) return;
    const height = Math.floor(player.maxAlt / METER);
    if (force || height !== lastHud.height) {
      hudHeight.textContent = String(height);
      lastHud.height = height;
    }
    if (force || player.bananas !== lastHud.bananas) {
      hudBananas.textContent = String(player.bananas);
      lastHud.bananas = player.bananas;
    }
    if (force || player.hearts !== lastHud.hearts) {
      let html = '';
      for (let i = 0; i < MAX_HEARTS; i++) {
        html += '<span class="heart' + (i < player.hearts ? '' : ' off') + '">❤️</span>';
      }
      hudHearts.innerHTML = html;
      lastHud.hearts = player.hearts;
    }
  }

  /* ====================== 弹层 ====================== */
  function showPauseOverlay() {
    overlayType = 'pause';
    modalKicker.textContent = '已暂停';
    modalTitle.textContent = '歇一会儿';
    modalText.textContent = '别让英雄掉下去。';
    modalScore.classList.add('hidden');
    modalScore.innerHTML = '';
    modalActions.innerHTML =
      '<button type="button" class="primary-btn" data-modal="resume">继续</button>' +
      '<button type="button" class="btn-secondary" data-modal="restart">重新开始</button>' +
      '<button type="button" class="btn-secondary" data-modal="menu">换英雄</button>';
    overlay.classList.remove('hidden');
  }

  function showOverOverlay(reason, score, heightM, record) {
    overlayType = 'over';
    modalKicker.textContent = record ? 'NEW RECORD' : 'GAME OVER';
    modalTitle.textContent = reason === 'fall' ? '掉下树了' : (reason === 'critter' ? '被毛毛虫追上了' : '被刺枝扎晕了');
    modalText.textContent = record ? '新纪录！这一趟没白爬。' : '歇一下，再爬一次。';
    modalScore.classList.remove('hidden');
    modalScore.innerHTML =
      '<div class="big">' + score + ' 分</div>' +
      '<div class="sub">高度 ' + heightM + 'm · 香蕉 ' + player.bananas + ' 个' + (record ? ' · 本英雄新纪录' : '') + '</div>';
    modalActions.innerHTML =
      '<button type="button" class="primary-btn" data-modal="again">再来一次</button>' +
      '<button type="button" class="btn-secondary" data-modal="menu">换个英雄</button>';
    overlay.classList.remove('hidden');
  }

  function handleModalAction(action) {
    if (action === 'resume') { resumeGame(); return; }
    if (action === 'restart' || action === 'again') {
      overlay.classList.add('hidden');
      overlayType = null;
      startGame();
      return;
    }
    if (action === 'menu') { goMenu(); return; }
  }

  /* ====================== 渲染：辅助 ====================== */
  function ensureGradients() {
    if (bgGrad && glowGrad && fogGrad && trunkGrads.length === LANES) return;
    bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#10382b');
    bgGrad.addColorStop(0.55, '#0b251d');
    bgGrad.addColorStop(1, '#06130e');

    glowGrad = ctx.createRadialGradient(W * 0.78, H * 0.12, 0, W * 0.78, H * 0.12, W * 0.58);
    glowGrad.addColorStop(0, 'rgba(255,196,87,.18)');
    glowGrad.addColorStop(0.5, 'rgba(255,196,87,.06)');
    glowGrad.addColorStop(1, 'rgba(255,196,87,0)');

    fogGrad = ctx.createLinearGradient(0, H - 130, 0, H);
    fogGrad.addColorStop(0, 'rgba(2,10,7,0)');
    fogGrad.addColorStop(1, 'rgba(2,10,7,.8)');

    trunkGrads = [];
    for (let i = 0; i < LANES; i++) {
      const g = ctx.createLinearGradient(laneXs[i] - trunkW / 2, 0, laneXs[i] + trunkW / 2, 0);
      g.addColorStop(0, '#2d1c11');
      g.addColorStop(0.5, '#5f3d24');
      g.addColorStop(1, '#28180e');
      trunkGrads.push(g);
    }
  }

  function roundRectPath(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  /* ====================== 渲染：场景 ====================== */
  function drawFireflies() {
    for (let i = 0; i < fireflies.length; i++) {
      const f = fireflies[i];
      const x = ((f.x * W + Math.sin(runTime * f.speed + f.phase) * 15) % W + W) % W;
      const y = ((f.y * H + camBottom * 0.08 + Math.sin(runTime * f.speed * 0.7 + f.phase) * 20) % H + H) % H;
      ctx.globalAlpha = 0.22 + 0.32 * Math.abs(Math.sin(runTime * f.speed + f.phase));
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath();
      ctx.arc(x, y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawTree(lane) {
    const x = laneXs[lane];
    const half = trunkW / 2;
    const lowAlt = camBottom - 80;
    const highAlt = camBottom + H + 80;

    ctx.fillStyle = trunkGrads[lane];
    ctx.fillRect(x - half, 0, trunkW, H);

    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.fillRect(x - half, 0, 3, H);
    ctx.fillRect(x + half - 3, 0, 3, H);

    // bark
    ctx.fillStyle = 'rgba(20,10,4,.18)';
    const barkStep = 46;
    let barkStart = Math.floor(lowAlt / barkStep) * barkStep;
    for (let alt = barkStart; alt < highAlt; alt += barkStep) {
      const sy = altToScreen(alt);
      const r = hash01(lane * 97.3 + alt * 0.031 + 1.7);
      const dx = (r - 0.5) * trunkW * 0.62;
      const len = 5 + hash01(alt * 0.7 + lane * 3.1) * trunkW * 0.22;
      ctx.beginPath();
      ctx.ellipse(x + dx, sy, len, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // decorative branches and leaves
    const leafStep = 190;
    let leafStart = Math.floor((lowAlt - 120) / leafStep) * leafStep;
    for (let alt = leafStart; alt < highAlt + leafStep; alt += leafStep) {
      const sy = altToScreen(alt);
      const r1 = hash01(lane * 13.7 + alt * 0.011 + 2.2);
      const r2 = hash01(lane * 7.1 + alt * 0.019 + 5.3);
      const side = r1 < 0.5 ? -1 : 1;
      const reach = 15 + r2 * 21;
      const stemEndX = x + side * (half + reach);
      const stemEndY = sy - reach * 0.28;

      ctx.strokeStyle = 'rgba(42,27,16,.95)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + side * half * 0.8, sy + 2);
      ctx.quadraticCurveTo(x + side * (half + reach * 0.55), sy - 33, stemEndX, stemEndY);
      ctx.stroke();

      const leafColors = ['#1e5a3f', '#256b4a', '#174e35'];
      for (let i = 0; i < 3; i++) {
        const r = hash01(lane * 31 + alt * 0.017 + i * 3.7);
        const lx = stemEndX + side * (i === 0 ? 0 : (r - 0.5) * 22);
        const ly = stemEndY + (r - 0.5) * 18 + (i - 1) * 6;
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = leafColors[i % 3];
        ctx.beginPath();
        ctx.ellipse(lx, ly, 13 + r * 5, 7 + r * 2, side * (0.4 + r * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  function drawPickups() {
    for (let i = 0; i < pickups.length; i++) {
      const p = pickups[i];
      const sy = altToScreen(p.alt) + Math.sin(runTime * 3.2 + p.alt * 0.013) * 3;
      if (sy < -40 || sy > H + 40) continue;
      const x = laneXs[p.lane];
      ctx.save();
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = p.type === 'banana' ? 'rgba(255,207,92,.55)' : 'rgba(255,107,87,.5)';
      ctx.beginPath();
      ctx.arc(x, sy, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.font = '26px ' + EMOJI_FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(p.type === 'banana' ? '🍌' : '❤️', x, sy + 1);
      ctx.restore();
    }
  }

  function drawObstacles() {
    for (let i = 0; i < obstacles.length; i++) {
      const o = obstacles[i];
      const sy = altToScreen(o.alt);
      if (sy < -60 || sy > H + 60) continue;
      const x = laneXs[o.lane];
      const w = trunkW + 22;

      ctx.save();
      ctx.globalAlpha = 0.16 + 0.06 * Math.sin(runTime * 5 + o.alt);
      ctx.fillStyle = '#ff4b35';
      ctx.beginPath();
      ctx.arc(x, sy, w * 0.62, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const barH = 16;
      ctx.fillStyle = '#622015';
      roundRectPath(ctx, x - w / 2, sy - barH / 2, w, barH, 8);
      ctx.fill();
      ctx.fillStyle = '#9b2e20';
      roundRectPath(ctx, x - w / 2 + 2, sy - barH / 2 + 2, w - 4, barH - 4, 6);
      ctx.fill();

      ctx.fillStyle = '#ff9e3d';
      const spikes = 4;
      for (let s = 0; s < spikes; s++) {
        const sx = x - w / 2 + 10 + s * (w - 20) / (spikes - 1);
        ctx.beginPath();
        ctx.moveTo(sx - 4, sy - barH / 2 + 2);
        ctx.lineTo(sx, sy - barH / 2 - 7);
        ctx.lineTo(sx + 4, sy - barH / 2 + 2);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(sx - 4, sy + barH / 2 - 2);
        ctx.lineTo(sx, sy + barH / 2 + 7);
        ctx.lineTo(sx + 4, sy + barH / 2 - 2);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  function drawCaterpillars() {
    for (let i = 0; i < caterpillars.length; i++) {
      const c = caterpillars[i];
      if (c.y < -70 || c.y > H + 90) continue;
      const size = 30 * (c.scale || 1);
      const x = laneXs[c.lane] + Math.sin(runTime * 10 + c.phase) * 5;

      ctx.save();
      ctx.globalAlpha = 0.18 + 0.05 * Math.sin(runTime * 8 + c.phase);
      ctx.fillStyle = '#ff8c42';
      ctx.beginPath();
      ctx.arc(x, c.y, size * 0.82, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(x, c.y);
      ctx.rotate(Math.PI / 2);
      ctx.font = size + 'px ' + EMOJI_FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText('🐛', 0, 0);
      ctx.restore();
    }
  }

  function drawPlayer() {
    if (!player) return;
    const jumpArc = player.jumping ? Math.sin(Math.PI * Math.min(1, player.jumpT)) * 22 : 0;
    const bob = (!player.jumping && (input.up || input.down)) ? Math.sin(runTime * 18) * 1.8 : 0;
    const sy = altToScreen(player.alt) - jumpArc + bob;
    const sx = player.x;
    if (sy < -90 || sy > H + 90) return;

    ctx.save();
    if (player.invincible > 0) {
      ctx.globalAlpha = (Math.floor(runTime * 16) % 2) ? 0.35 : 1;
    }

    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.beginPath();
    ctx.ellipse(sx, altToScreen(player.alt) + 26, 26, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(sx, sy);
    if (player.jumping) {
      const t = Math.min(1, player.jumpT);
      ctx.rotate(Math.sin(Math.PI * t) * 0.28 * (player.jumpToX > player.jumpFromX ? 1 : -1));
    }

    ctx.beginPath();
    ctx.arc(0, 0, 27, 0, Math.PI * 2);
    ctx.fillStyle = '#fff6df';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,183,71,.95)';
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(40,25,12,.25)';
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = '38px ' + EMOJI_FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    ctx.fillText(hero.emoji, 0, 1);
    ctx.restore();
  }

  function drawFloats() {
    for (let i = 0; i < floats.length; i++) {
      const f = floats[i];
      const alpha = clamp(f.life / f.maxLife * 1.5, 0, 1);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = f.color;
      ctx.font = '700 15px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;
  }

  function renderGame() {
    if (!ctx || !player) return;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ensureGradients();

    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, W, H);
    drawFireflies();

    ctx.save();
    if (shake > 0) ctx.translate(rand(-shake, shake), rand(-shake, shake));
    for (let i = 0; i < LANES; i++) drawTree(i);
    drawPickups();
    drawObstacles();
    drawCaterpillars();
    drawPlayer();
    drawFloats();
    ctx.fillStyle = fogGrad;
    ctx.fillRect(0, H - 130, W, 130);
    ctx.restore();

    if (flash > 0) {
      ctx.fillStyle = 'rgba(255,70,50,' + flash.toFixed(3) + ')';
      ctx.fillRect(0, 0, W, H);
    }
  }

  /* ====================== 事件 ====================== */
  function onKeyDown(e) {
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (mode === 'playing') {
        e.preventDefault();
        pauseGame();
      } else if (mode === 'paused') {
        e.preventDefault();
        resumeGame();
      }
      return;
    }

    let dir = null;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') dir = 'up';
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') dir = 'down';
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') dir = 'left';
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') dir = 'right';
    if (!dir || mode !== 'playing') return;
    e.preventDefault();
    if (dir === 'left') {
      if (!e.repeat) tryJump(-1);
    } else if (dir === 'right') {
      if (!e.repeat) tryJump(1);
    } else {
      input[dir] = true;
    }
  }

  function onKeyUp(e) {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') input.up = false;
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') input.down = false;
  }

  function releasePointer(pointerId) {
    held.up.delete(pointerId);
    held.down.delete(pointerId);
    input.up = held.up.size > 0;
    input.down = held.down.size > 0;
    const list = document.querySelectorAll('.control-btn.held');
    Array.prototype.forEach.call(list, function (btn) {
      const dir = btn.getAttribute('data-dir');
      if (dir === 'up' || dir === 'down') {
        btn.classList.toggle('held', held[dir].size > 0);
      }
    });
  }

  document.addEventListener('click', function (e) {
    const target = e.target;
    if (!target || !target.closest) return;

    const modalBtn = target.closest('[data-modal]');
    if (modalBtn) {
      handleModalAction(modalBtn.getAttribute('data-modal'));
      return;
    }

    const card = target.closest('[data-hero]');
    if (card) {
      selectHero(card.getAttribute('data-hero'));
      return;
    }

    if (target.closest('[data-action="random"]')) {
      selectRandomHero();
      return;
    }

    const soundBtn = target.closest('.sound-toggle');
    if (soundBtn) {
      toggleSound();
      return;
    }

    if (target.closest('#startBtn')) {
      startGame();
      return;
    }

    if (target.closest('#pauseBtn')) {
      if (mode === 'playing') pauseGame();
      return;
    }
  });

  // D-pad: 上下按住，左右按一次跳一格
  Array.prototype.forEach.call(document.querySelectorAll('.control-btn'), function (btn) {
    const dir = btn.getAttribute('data-dir');

    btn.addEventListener('pointerdown', function (e) {
      if (mode !== 'playing') return;
      e.preventDefault();
      try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      if (dir === 'left') {
        tryJump(-1);
      } else if (dir === 'right') {
        tryJump(1);
      } else {
        held[dir].add(e.pointerId);
        input[dir] = true;
        btn.classList.add('held');
      }
    });

    const endHandler = function (e) {
      releasePointer(e.pointerId);
    };
    btn.addEventListener('pointerup', endHandler);
    btn.addEventListener('pointercancel', endHandler);
    btn.addEventListener('lostpointercapture', endHandler);
  });

  window.addEventListener('pointerup', function (e) { releasePointer(e.pointerId); });
  window.addEventListener('pointercancel', function (e) { releasePointer(e.pointerId); });

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', clearInput);

  window.addEventListener('resize', function () {
    resizeCanvas();
  });
  window.addEventListener('orientationchange', function () {
    setTimeout(resizeCanvas, 150);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && mode === 'playing') pauseGame();
  });

  /* ====================== 初始化 ====================== */
  function init() {
    renderHeroGrid();
    updateSelectedPanel();
    updateSoundButtons();
    resizeCanvas();
    fireflies = [];
    for (let i = 0; i < 16; i++) {
      fireflies.push({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 0.9
      });
    }
    if (DEBUG) exposeDebug();
  }

  /* ====================== 调试接口（?debug=1） ====================== */
  function exposeDebug() {
    window.__mc = {
      state: function () {
        const activeHero = player ? hero : getSelectedHero();
        return {
          mode: mode,
          heroId: activeHero.id,
          W: W,
          H: H,
          alt: player ? player.alt : null,
          maxAlt: player ? player.maxAlt : null,
          hearts: player ? player.hearts : null,
          bananas: player ? player.bananas : null,
          lane: player ? player.lane : null,
          x: player ? player.x : null,
          jumping: player ? player.jumping : null,
          camBottom: camBottom,
          obstacles: obstacles.map(function (o) { return { lane: o.lane, alt: o.alt }; }),
          pickups: pickups.map(function (p) { return { lane: p.lane, alt: p.alt, type: p.type, collected: p.collected }; }),
          caterpillars: caterpillars.map(function (c) { return { lane: c.lane, y: c.y, speed: c.speed }; }),
          caterpillarTimer: catTimer,
          autoScroll: autoScrollSpeed(),
          best: getBest(activeHero.id),
          nextBand: nextBand,
          save: JSON.parse(JSON.stringify(save))
        };
      },
      start: function () { startGame(); },
      tick: function (ms) {
        if (mode !== 'playing') return;
        let remaining = ms / 1000;
        while (remaining > 0 && mode === 'playing') {
          const dt = Math.min(remaining, 0.02);
          update(dt);
          remaining -= dt;
        }
        if (mode === 'playing') renderGame();
      },
      press: function (dir) {
        if (mode !== 'playing') return;
        if (dir === 'left') tryJump(-1);
        else if (dir === 'right') tryJump(1);
        else if (dir === 'up' || dir === 'down') input[dir] = true;
      },
      release: function (dir) {
        if (dir === 'up' || dir === 'down') input[dir] = false;
      },
      jump: function (dir) { tryJump(dir); },
      injectObstacle: function (lane, alt) {
        obstacles.push({ lane: lane, alt: alt });
      },
      injectPickup: function (lane, alt, type) {
        pickups.push({ lane: lane, alt: alt, type: type || 'banana', collected: false });
      },
      injectCaterpillar: function (lane, y, speed) {
        spawnCaterpillar(lane, y, speed);
      },
      clearEntities: function () {
        obstacles = [];
        pickups = [];
      },
      clearCaterpillars: function () {
        caterpillars = [];
        catTimer = 999;
      },
      setHearts: function (n) {
        if (player) player.hearts = n;
      },
      setAlt: function (alt) {
        if (!player) return;
        player.alt = alt;
        if (alt > player.maxAlt) player.maxAlt = alt;
      },
      pause: function () { pauseGame(); },
      resume: function () { resumeGame(); },
      menu: function () { goMenu(); },
      end: function (reason) { endGame(reason || 'thorns'); }
    };
  }

  init();

  if ('serviceWorker' in navigator) {
    const registerSW = function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    };
    if (document.readyState === 'complete') registerSW();
    else window.addEventListener('load', registerSW);
  }
})();
