(() => {
  'use strict';

  const HOUR = 60 * 60 * 1000;
  const STOCK_CAPACITY = 45;
  const RESTOCK_MS = 12 * HOUR;
  const PITY_LIMIT = 50;
  const rarityRank = { common:1, uncommon:2, rare:3, epic:4, secret:5 };
  const STORAGE_KEY = 'bites-bakery-candy-dispenser-v17';
  const SOUND_KEY = 'bites-bakery-candy-dispenser-sound';

  const sources = {
    jellyBelly: 'https://www.jellybelly.com/us/en/all-flavors',
    wavesLine: 'https://wuthering.th.gl/db/wavesline/wavesline_61',
    sunlight: 'https://wuthering.th.gl/db/stories/story_100036',
    gold: 'https://wuthering.th.gl/db/stories/story_100037',
    starlights: 'https://wuthering.th.gl/db/stories/story_100040',
    frostlands: 'https://wuthering.th.gl/db/stories/story_100033',
    voicelines: 'https://wutheringwaves.fandom.com/wiki/Luuk_Herssen/Voicelines'
  };

  // The first 16 are Jelly Belly flavour references; the last two are in-game candy references.
  // Orb colours and internal patterns are artistic interpretations, not ingredient claims.
  const sweets = [
    { id:'very-cherry', name:'Very Cherry', kind:'JELLY BELLY', rarity:'common', color:'#c93450', accent:'#ffb7bd', light:'#ffe0d7', pattern:'swirl', description:'A bright cherry flavour with a lively sweet-tart finish.', source:sources.jellyBelly },
    { id:'strawberry-cheesecake', name:'Strawberry Cheesecake', kind:'JELLY BELLY', rarity:'uncommon', color:'#db879b', accent:'#ffe0d5', light:'#fff0df', pattern:'ribbon', description:'Juicy strawberry followed by a soft, creamy cheesecake note.', source:sources.jellyBelly },
    { id:'bubble-gum', name:'Bubble Gum', kind:'JELLY BELLY', rarity:'common', color:'#e777a8', accent:'#ffd0e4', light:'#fff1f7', pattern:'bubble', description:'A familiar, sweet bubble-gum flavour in a playful pink hue.', source:sources.jellyBelly },
    { id:'sizzling-cinnamon', name:'Sizzling Cinnamon', kind:'JELLY BELLY', rarity:'rare', color:'#b94d37', accent:'#ffc28a', light:'#ffe3bd', pattern:'ribbon', description:'A bold cinnamon sweet with a warm, spicy finish.', source:sources.jellyBelly },
    { id:'orange-soda', name:'Orange Soda', kind:'JELLY BELLY', rarity:'common', color:'#ec812d', accent:'#ffd17a', light:'#fff0bd', pattern:'bubble', description:'Sunny orange-citrus sweetness with a fizzy soda feel.', source:sources.jellyBelly },
    { id:'lemon', name:'Lemon', kind:'JELLY BELLY', rarity:'common', color:'#e7c23e', accent:'#fff0a1', light:'#fff9d2', pattern:'sparkle', description:'Bright lemon flavour, balancing sweet and sharp.', source:sources.jellyBelly },
    { id:'buttered-popcorn', name:'Buttered Popcorn', kind:'JELLY BELLY', rarity:'epic', color:'#d5b46e', accent:'#fff0c7', light:'#fff9e8', pattern:'ribbon', description:'Warm buttery popcorn: creamy white with a golden-yellow accent.', source:sources.jellyBelly },
    { id:'top-banana', name:'Top Banana', kind:'JELLY BELLY', rarity:'common', color:'#e6bf4f', accent:'#fff1a8', light:'#fff9d8', pattern:'ribbon', description:'A mellow, sweet banana flavour with a sunny finish.', source:sources.jellyBelly },
    { id:'juicy-pear', name:'Juicy Pear', kind:'JELLY BELLY', rarity:'common', color:'#86b65e', accent:'#d9edaa', light:'#f4f8d8', pattern:'speckle', description:'Fresh pear; green-speckled on the outside and pale within.', source:sources.jellyBelly },
    { id:'green-apple', name:'Green Apple', kind:'JELLY BELLY', rarity:'common', color:'#65aa58', accent:'#d6f1a3', light:'#f3ffd8', pattern:'swirl', description:'Crisp orchard apple with a tart opening and sweet finish.', source:sources.jellyBelly },
    { id:'watermelon', name:'Watermelon', kind:'JELLY BELLY', rarity:'uncommon', color:'#df5d70', accent:'#98d28b', light:'#ffe4d8', pattern:'watermelon', description:'A summery watermelon pairing of red fruit and green rind.', source:sources.jellyBelly },
    { id:'berry-blue', name:'Berry Blue', kind:'JELLY BELLY', rarity:'uncommon', color:'#4e8fca', accent:'#c1eaff', light:'#e8f6ff', pattern:'bubble', description:'A bright, sweet berry flavour in a cool blue tint.', source:sources.jellyBelly },
    { id:'sour-grape', name:'Sour Grape', kind:'JELLY BELLY', rarity:'rare', color:'#7956b1', accent:'#d2b2f0', light:'#f1e4ff', pattern:'swirl', description:'Juicy grape flavour with a punchy sour edge.', source:sources.jellyBelly },
    { id:'toasted-marshmallow', name:'Toasted Marshmallow', kind:'JELLY BELLY', rarity:'uncommon', color:'#bc8e70', accent:'#f6ddc0', light:'#fff3de', pattern:'ribbon', description:'Soft vanilla-marshmallow sweetness with a toasted finish.', source:sources.jellyBelly },
    { id:'licorice', name:'Licorice', kind:'JELLY BELLY', rarity:'rare', color:'#5e4052', accent:'#c8a2b5', light:'#ead7e1', pattern:'swirl', description:'A classic dark candy with a sweet anise flavour.', source:sources.jellyBelly },
    { id:'mint-chocolate-chip', name:'Mint Chocolate Chip', kind:'JELLY BELLY', rarity:'uncommon', color:'#6caa96', accent:'#bce8d5', light:'#e7f8e9', pattern:'speckle', description:'Cool mint balanced by a rich chocolate note.', source:sources.jellyBelly },
    { id:'mint-jelly', name:'Mint Jelly', kind:'IN-GAME FLAVOUR', rarity:'epic', color:'#68ad91', accent:'#c9edc5', light:'#efffe5', pattern:'ribbon', description:'A newer flavour suggested to Luuk by Sigrika and Lynae.', source:sources.starlights },
    { id:'rainbow-bean-pop-rocks', name:'Rainbow Bean Pop Rocks', kind:'IN-GAME CANDY', rarity:'secret', color:'#e4d9bd', accent:'#fff5d9', light:'#ffffff', pattern:'rainbow', description:'Luuk’s improved, still-secret batch of fizzy candy, with an unpredictable effect.', source:sources.gold }
  ];

  // Each line is a short, verbatim in-game excerpt. Quotes are shuffled independently of candy pulls.
  const quotes = [
    { text:'Stay strong, Rover.', source:'WavesLine', url:sources.wavesLine },
    { text:'Good morning, golden boy.', source:'WavesLine', url:sources.wavesLine },
    { text:'Take some time off.', source:'WavesLine', url:sources.wavesLine },
    { text:'Penny for your thoughts?', source:'All That Sunlight Touches', url:sources.sunlight },
    { text:'Feel like talking about it?', source:'All That Sunlight Touches', url:sources.sunlight },
    { text:'All in good time.', source:'All That Sunlight Touches', url:sources.sunlight },
    { text:'How does it taste?', source:'All That Sunlight Touches', url:sources.sunlight },
    { text:"You're very welcome.", source:'All That Sunlight Touches', url:sources.sunlight },
    { text:"I'd say this calls for the special candy.", source:'Gold Suspended in Shadows', url:sources.gold },
    { text:'With an improved formula.', source:'Gold Suspended in Shadows', url:sources.gold },
    { text:'Shhh... Our little secret.', source:'Gold Suspended in Shadows', url:sources.gold },
    { text:"Candy? It's a new flavor.", source:'Starlights from Yesterdays', url:sources.starlights },
    { text:'Great for lifting spirits.', source:'Starlights from Yesterdays', url:sources.starlights },
    { text:"Come in. Let's talk over some hot drinks.", source:'Starlights from Yesterdays', url:sources.starlights },
    { text:'Candy, of course. Would you like one?', source:'Favorite Food', url:sources.voicelines },
    { text:'Take it easy. Do you want one too?', source:'Idle: III', url:sources.voicelines },
    { text:'May things go well for you.', source:'What Burns Beneath Frostlands', url:sources.frostlands },
    { text:"I'm always here.", source:'What Burns Beneath Frostlands', url:sources.frostlands },
    { text:'Go a little easier on yourself.', source:'All That Sunlight Touches', url:sources.sunlight },
    { text:"Don't push yourself too hard.", source:'All That Sunlight Touches', url:sources.sunlight },
    { text:"Here. A piece of candy? It'll help take the edge off and lighten the mood.", source:'All That Sunlight Touches', url:sources.sunlight },
    { text:'Let’s slow the tempo a little.', source:'All That Sunlight Touches', url:sources.sunlight },
    { text:'Here, have a candy.', source:'Gold Suspended in Shadows', url:sources.gold },
    { text:'Just get some rest.', source:'Gold Suspended in Shadows', url:sources.gold }
  ];

  const $ = (id) => document.getElementById(id);
  const stage = $('machineStage');
  const chamber = $('chamber');
  const canvas = $('orbField');
  const ctx = canvas.getContext('2d');
  const flightCanvas = $('dispenseField');
  const flightCtx = flightCanvas.getContext('2d');
  const button = $('turnButton');
  const tapGlassPrompt = $('tapGlassPrompt');
  const dialCaption = $('dialCaption');
  const availability = document.querySelector('.availability');
  const soundToggle = $('soundToggle');
  const soundGlyph = $('soundGlyph');
  const soundToggleLabel = $('soundToggleLabel');
  const availabilityDot = $('availabilityDot');
  const availabilityText = $('availabilityText');
  const countdown = $('countdown');
  const lifetimeCount = $('lifetimeCount');
  const journalToggle = $('journalToggle');
  const journalPanel = $('journalPanel');
  const journalGrid = $('journalGrid');
  const discoveryCount = $('discoveryCount');
  const journalPercent = $('journalPercent');
  const journalProgressBar = $('journalProgressBar');
  const journalNote = $('journalNote');
  const journalFilter = $('journalFilter');
  const journalBest = $('journalBest');
  const journalPrev = $('journalPrev');
  const journalNext = $('journalNext');
  const journalPageLabel = $('journalPageLabel');
  const journalPageDots = $('journalPageDots');
  let journalPage = 0;
  const PAGE_SIZE = 6;
  const toast = $('toast');
  const toastClose = $('toastClose');
  const toastRarity = $('toastRarity');
  const toastLabel = $('toastLabel');
  const toastTitle = $('toastTitle');
  const toastQuote = $('toastQuote');
  const toastAttribution = $('toastAttribution');
  const secretFlare = $('secretFlare');

  const defaultState = () => ({ stockRemaining:STOCK_CAPACITY, restockAt:0, lifetimePulls:0, pity:0, discovered:[], previousCandyId:null, quoteQueue:[], bestRarity:null, lastNewCandyId:null, lastNewAt:0, chamberRevealed:false });
  function loadState() {
    try {
      const storedV17 = localStorage.getItem(STORAGE_KEY);
      const storedV16 = localStorage.getItem('bites-bakery-candy-dispenser-v16');
      const storedV15 = localStorage.getItem('bites-bakery-candy-dispenser-v15');
      const storedV14 = localStorage.getItem('bites-bakery-candy-dispenser-v14');
      const storedV13 = localStorage.getItem('bites-bakery-candy-dispenser-v13');
      const storedV12 = localStorage.getItem('bites-bakery-candy-dispenser-v12');
      const storedV11 = localStorage.getItem('bites-bakery-candy-dispenser-v11');
      const storedV10 = localStorage.getItem('bites-bakery-candy-dispenser-v10');
      const storedV9 = localStorage.getItem('bites-bakery-candy-dispenser-v9');
      const storedV8 = localStorage.getItem('bites-bakery-candy-dispenser-v8');
      const storedV7 = localStorage.getItem('bites-bakery-candy-dispenser-v7');
      const storedV6 = localStorage.getItem('bites-bakery-sweet-room-v6');
      const storedV5 = localStorage.getItem('bites-bakery-sweet-room-v5');
      const raw = JSON.parse(storedV17 || storedV16 || storedV15 || storedV14 || storedV13 || storedV12 || storedV11 || storedV10 || storedV9 || storedV8 || storedV7 || storedV6 || storedV5 || 'null');
      if (!raw || typeof raw !== 'object') return defaultState();
      const sourceCapacity = storedV17 || storedV16 || storedV15 || storedV14 || storedV13 || storedV12 || storedV11 || storedV10 || storedV9 || storedV8 ? 45 : 24;
      return {
        stockRemaining:Number.isFinite(raw.stockRemaining) ? Math.round(clamp(Math.floor(raw.stockRemaining),0,sourceCapacity)/sourceCapacity*STOCK_CAPACITY) : STOCK_CAPACITY,
        restockAt:Number.isFinite(raw.restockAt) ? Math.max(0,raw.restockAt) : 0,
        lifetimePulls:Number.isFinite(raw.lifetimePulls) ? Math.max(0, Math.floor(raw.lifetimePulls)) : 0,
        pity:Number.isFinite(raw.pity) ? Math.min(PITY_LIMIT - 1, Math.max(0, Math.floor(raw.pity))) : 0,
        discovered:Array.isArray(raw.discovered) ? raw.discovered.filter(id => sweets.some(s => s.id === id)) : [],
        previousCandyId:typeof raw.previousCandyId === 'string' ? raw.previousCandyId : null,
        quoteQueue:Array.isArray(raw.quoteQueue) ? raw.quoteQueue.filter(i => Number.isInteger(i) && i >= 0 && i < quotes.length) : [],
        bestRarity:Object.prototype.hasOwnProperty.call({common:1,uncommon:1,rare:1,epic:1,secret:1}, raw.bestRarity) ? raw.bestRarity : null,
        lastNewCandyId:typeof raw.lastNewCandyId === 'string' && sweets.some(s => s.id === raw.lastNewCandyId) ? raw.lastNewCandyId : null,
        lastNewAt:Number.isFinite(raw.lastNewAt) ? Math.max(0,raw.lastNewAt) : 0,
        chamberRevealed:raw.chamberRevealed === true
      };
    } catch (_) { return defaultState(); }
  }
  let state = loadState();
  // V17 carries forward previous stock and collection progress exactly; it adds a first-visit empty-chamber reveal.
  let migratedFromEarlierVersion=false;
  try { migratedFromEarlierVersion=!localStorage.getItem(STORAGE_KEY) && !!(localStorage.getItem('bites-bakery-candy-dispenser-v16') || localStorage.getItem('bites-bakery-candy-dispenser-v15') || localStorage.getItem('bites-bakery-candy-dispenser-v14') || localStorage.getItem('bites-bakery-candy-dispenser-v13') || localStorage.getItem('bites-bakery-candy-dispenser-v12') || localStorage.getItem('bites-bakery-candy-dispenser-v11') || localStorage.getItem('bites-bakery-candy-dispenser-v10')); } catch (_) {}
  if (state.stockRemaining===0 && state.restockAt>0 && state.restockAt<=Date.now()) { state.stockRemaining=STOCK_CAPACITY; state.restockAt=0; }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (_) { /* The widget remains usable if storage is blocked; progress then lasts only for this page session. */ }
  }

  // Layered, synthesized ASMR-style effects; no downloaded audio or persistent loops.
  let soundContext=null;
  let soundEnabled=true;
  let noiseBuffer=null;
  try { soundEnabled=localStorage.getItem(SOUND_KEY)!=='off'; } catch (_) {}
  if (migratedFromEarlierVersion) saveState();

  function playSfx(kind) {
    if (!soundEnabled) return;
    try {
      const AudioCtor=window.AudioContext || window.webkitAudioContext;
      if(!AudioCtor) return;
      if(!soundContext) soundContext=new AudioCtor();
      if(soundContext.state==='suspended') soundContext.resume();
      const now=soundContext.currentTime;
      if(!noiseBuffer) {
        const length=Math.ceil(soundContext.sampleRate*1.25);
        noiseBuffer=soundContext.createBuffer(1,length,soundContext.sampleRate);
        const samples=noiseBuffer.getChannelData(0);
        for(let i=0;i<length;i++) samples[i]=Math.random()*2-1;
      }
      const tone=(frequency,start,duration,volume,wave='sine',endFrequency=frequency)=>{
        const oscillator=soundContext.createOscillator();
        const gain=soundContext.createGain();
        oscillator.type=wave;
        oscillator.frequency.setValueAtTime(frequency,now+start);
        oscillator.frequency.exponentialRampToValueAtTime(Math.max(1,endFrequency),now+start+duration);
        gain.gain.setValueAtTime(.0001,now+start);
        gain.gain.exponentialRampToValueAtTime(volume,now+start+.006);
        gain.gain.exponentialRampToValueAtTime(.0001,now+start+duration);
        oscillator.connect(gain); gain.connect(soundContext.destination);
        oscillator.start(now+start); oscillator.stop(now+start+duration+.02);
      };
      const noiseTap=(start,duration,volume,frequency,q=1.2)=>{
        const source=soundContext.createBufferSource();
        const filter=soundContext.createBiquadFilter();
        const gain=soundContext.createGain();
        source.buffer=noiseBuffer;
        filter.type='bandpass';
        filter.frequency.setValueAtTime(frequency,now+start);
        filter.Q.setValueAtTime(q,now+start);
        gain.gain.setValueAtTime(.0001,now+start);
        gain.gain.exponentialRampToValueAtTime(volume,now+start+.0025);
        gain.gain.exponentialRampToValueAtTime(.0001,now+start+duration);
        source.connect(filter); filter.connect(gain); gain.connect(soundContext.destination);
        source.start(now+start,Math.random()*.85); source.stop(now+start+duration+.012);
      };

      if(kind==='knob') {
        // A close, tactile dial turn: dry ratchet clicks, a low mechanism thock, and a small spring release.
        noiseTap(0,.022,.052,2050,1.05);
        noiseTap(.034,.022,.058,1680,1.15);
        noiseTap(.071,.024,.062,1450,1.2);
        noiseTap(.111,.026,.054,1880,1.15);
        noiseTap(.154,.031,.042,2360,1.35);
        tone(148,0,.16,.052,'triangle',104);
        tone(286,.048,.12,.036,'sine',205);
        tone(720,.151,.09,.018,'triangle',510);
        tone(1040,.205,.065,.011,'sine',780);
      } else if(kind==='clatter') {
        // A candy's soft landing followed by bright, individually audible glassy bounces and a settling roll.
        noiseTap(0,.024,.064,1540,1.35);
        tone(540,0,.14,.058,'triangle',385);
        noiseTap(.044,.019,.050,2200,1.4);
        tone(810,.042,.10,.048,'sine',625);
        noiseTap(.091,.022,.043,1840,1.45);
        tone(660,.09,.12,.038,'triangle',510);
        noiseTap(.142,.026,.036,1260,1.2);
        tone(435,.14,.15,.028,'sine',350);
        tone(1040,.06,.09,.018,'sine',870);
        tone(920,.13,.10,.014,'sine',750);
      } else if(kind==='page') {
        // A clearer but still delicate paper flick with a muted stop.
        noiseTap(0,.018,.030,2600,.9);
        tone(450,0,.045,.016,'triangle',310);
        noiseTap(.027,.020,.025,1350,1.05);
        tone(245,.024,.065,.014,'sine',175);
      } else if(kind==='notification') {
        tone(660,0,.16,.025,'sine',740);
        tone(880,.105,.22,.018,'sine',990);
      }
    } catch (_) { /* Audio is optional; dispensing must always work without it. */ }
  }

  let bounds = { x:20, y:12, w:300, h:300, cx:170, cy:162, radius:150, innerRadius:134 };
  let trayBounds = { x:170, y:454 };
  let dpr = 1;
  let orbs = [];
  let flight = null;
  let trayCandy = null;
  let previousFrame = 0;
  let animationFrame = 0;
  let motionActive = false;
  let motionQuietFrames = 0;
  let fillElapsed = 0;
  let fillingChamber = false;
  let availabilityTimer = 0;
  let toastTimer = 0;
  let busy = false;
  let destroyed = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const rarityMeta = {
    common:{ label:'COMMON', color:'#8d9a8b' },
    uncommon:{ label:'UNCOMMON', color:'#5d9c83' },
    rare:{ label:'RARE', color:'#648bb9' },
    epic:{ label:'EPIC', color:'#9c78bc' },
    secret:{ label:'SECRET', color:'#bd9850' }
  };

  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
  function hexToRgb(hex) {
    const value = Number.parseInt(hex.replace('#',''), 16);
    return { r:(value >> 16) & 255, g:(value >> 8) & 255, b:value & 255 };
  }
  function rgba(hex, alpha) {
    const {r,g,b} = hexToRgb(hex);
    return `rgba(${r},${g},${b},${alpha})`;
  }
  function randomBetween(min, max) { return min + Math.random() * (max - min); }
  function shuffle(list) {
    const result = list.slice();
    for (let i=result.length-1; i>0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i],result[j]] = [result[j],result[i]];
    }
    return result;
  }

  function resizeCanvas() {
    const stageRect = stage.getBoundingClientRect();
    const chamberRect = chamber.getBoundingClientRect();
    const trayRect = $('collectionTray').getBoundingClientRect();
    const scaleX = stageRect.width / (stage.offsetWidth || 340) || 1;
    const scaleY = stageRect.height / (stage.offsetHeight || 510) || 1;
    const unscaleX = (value) => value / scaleX;
    const unscaleY = (value) => value / scaleY;
    const stageWidth = stage.offsetWidth || 340;
    const stageHeight = stage.offsetHeight || 510;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const layer of [canvas,flightCanvas]) {
      layer.width = Math.round(stageWidth * dpr);
      layer.height = Math.round(stageHeight * dpr);
      layer.style.width = `${stageWidth}px`;
      layer.style.height = `${stageHeight}px`;
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    flightCtx.setTransform(dpr,0,0,dpr,0,0);
    bounds = {
      x:unscaleX(chamberRect.left - stageRect.left),
      y:unscaleY(chamberRect.top - stageRect.top),
      w:unscaleX(chamberRect.width),
      h:unscaleY(chamberRect.height)
    };
    bounds.cx = bounds.x + bounds.w / 2;
    bounds.cy = bounds.y + bounds.h / 2;
    bounds.radius = Math.min(bounds.w,bounds.h)/2;
    bounds.innerRadius = bounds.radius - 16;
    trayBounds = {
      x:unscaleX(trayRect.left - stageRect.left) + unscaleX(trayRect.width) / 2,
      y:unscaleY(trayRect.top - stageRect.top) + 12
    };
    if (!orbs.length && state.chamberRevealed && state.stockRemaining > 0) initialiseOrbs();
    drawScene();
    updateTapGlassPrompt();
  }

  function createOrb(sweet, x, y, radius) {
    return {
      candyId:sweet.id, color:sweet.color, accent:sweet.accent, light:sweet.light, pattern:sweet.pattern,
      x, y, r:radius, vx:0, vy:0,
      spin:randomBetween(0,Math.PI*2), spinSpeed:0,
      mass:radius*radius, seed:Math.random()*10
    };
  }

  function insideChamber(x, y, radius) {
    return Math.hypot(x-bounds.cx,y-bounds.cy) <= bounds.innerRadius-radius;
  }

  function initialiseOrbs(animateFill=false) {
    orbs = [];
    const population = [];
    for (let i=0; i<state.stockRemaining; i++) population.push(sweets[Math.floor(Math.random()*sweets.length)]);
    // Hexagonal packing keeps the sweets evenly distributed inside the circular chamber.
    const candyRadius=clamp(bounds.innerRadius*.10,12.5,13.5);
    const spacing=candyRadius*2.06;
    const slots=[];
    for(let q=-4;q<=4;q++) for(let r=-4;r<=4;r++) {
      const x=spacing*(q+r/2);
      const y=spacing*(Math.sqrt(3)/2*r);
      if(Math.hypot(x,y)<=bounds.innerRadius-candyRadius-4) slots.push({x,y});
    }
    const chosen=shuffle(slots).slice(0,population.length);
    // The reveal is a staggered, gentle appearance in the glass, not a frozen frame of falling candy.
    for(let i=0;i<population.length;i++) {
      const slot=chosen[i] || {x:randomBetween(-18,18),y:randomBetween(-18,18)};
      const radius=randomBetween(candyRadius-.35,candyRadius+.35);
      const orb=createOrb(population[i],bounds.cx+slot.x,bounds.cy+slot.y,radius);
      if(animateFill) { orb.alpha=0; orb.spawnDelay=i*15; }
      orbs.push(orb);
    }
    if(animateFill && !reducedMotion && orbs.length) {
      fillElapsed=0;
      fillingChamber=true;
      startAnimation();
    } else {
      for(const orb of orbs) orb.alpha=1;
      fillingChamber=false;
      drawScene();
    }
  }

  function updateTapGlassPrompt() {
    if(!tapGlassPrompt) return;
    tapGlassPrompt.hidden=state.chamberRevealed || state.stockRemaining<=0;
    tapGlassPrompt.setAttribute('aria-hidden',String(tapGlassPrompt.hidden));
  }

  function revealChamber() {
    if(state.chamberRevealed || state.stockRemaining<=0) return;
    state.chamberRevealed=true;
    saveState();
    updateTapGlassPrompt();
    initialiseOrbs(true);
    updateAvailability();
  }

  function keepOrbInside(orb) {
    const dx=orb.x-bounds.cx;
    const dy=orb.y-bounds.cy;
    const distance=Math.hypot(dx,dy);
    const limit=bounds.innerRadius-orb.r;
    if(distance>limit) {
      const nx=dx/(distance||1);
      const ny=dy/(distance||1);
      orb.x=bounds.cx+nx*limit;
      orb.y=bounds.cy+ny*limit;
      const outward=orb.vx*nx+orb.vy*ny;
      if(outward>0) {
        const restitution=.48;
        orb.vx-=(1+restitution)*outward*nx;
        orb.vy-=(1+restitution)*outward*ny;
        const tangentX=-ny, tangentY=nx;
        const tangent=orb.vx*tangentX+orb.vy*tangentY;
        orb.vx-=tangentX*tangent*.045;
        orb.vy-=tangentY*tangent*.045;
      }
      orb.vx*=.985;
      orb.vy*=.985;
      orb.spinSpeed*=.97;
    }
  }

  function collideOrbs() {
    for (let i=0; i<orbs.length; i++) {
      const a = orbs[i];
      for (let j=i+1; j<orbs.length; j++) {
        const b = orbs[j];
        let dx = b.x-a.x;
        let dy = b.y-a.y;
        let distanceSq = dx*dx+dy*dy;
        const minDist = a.r+b.r;
        if (distanceSq >= minDist*minDist) continue;
        if (distanceSq < .0001) { dx=.1; dy=.1; distanceSq=.02; }
        const distance = Math.sqrt(distanceSq);
        const nx = dx/distance;
        const ny = dy/distance;
        const overlap = minDist-distance;
        const massSum = a.mass+b.mass;
        a.x -= nx*overlap*(b.mass/massSum);
        a.y -= ny*overlap*(b.mass/massSum);
        b.x += nx*overlap*(a.mass/massSum);
        b.y += ny*overlap*(a.mass/massSum);
        const rvx = b.vx-a.vx;
        const rvy = b.vy-a.vy;
        const normalVelocity = rvx*nx+rvy*ny;
        if (normalVelocity < 0) {
          const restitution = .34;
          const impulse = -(1+restitution)*normalVelocity/(1/a.mass+1/b.mass);
          const ix = impulse*nx;
          const iy = impulse*ny;
          a.vx -= ix/a.mass; a.vy -= iy/a.mass;
          b.vx += ix/b.mass; b.vy += iy/b.mass;
          const tangentX = -ny;
          const tangentY = nx;
          const tangentVelocity = rvx*tangentX+rvy*tangentY;
          const frictionImpulse = clamp(-tangentVelocity*.075,-.24,.24);
          a.vx -= tangentX*frictionImpulse; a.vy -= tangentY*frictionImpulse;
          b.vx += tangentX*frictionImpulse; b.vy += tangentY*frictionImpulse;
          a.spinSpeed += tangentVelocity*.00035;
          b.spinSpeed += tangentVelocity*.00035;
          a.vx*=.96; a.vy*=.96; b.vx*=.96; b.vy*=.96;
          a.spinSpeed*=.96; b.spinSpeed*=.96;
        }
      }
    }
  }

  function traceRoundedRect(c, x, y, width, height, radius) {
    const r=Math.min(radius,width/2,height/2);
    c.beginPath();
    c.moveTo(x+r,y);
    c.lineTo(x+width-r,y);
    c.quadraticCurveTo(x+width,y,x+width,y+r);
    c.lineTo(x+width,y+height-r);
    c.quadraticCurveTo(x+width,y+height,x+width-r,y+height);
    c.lineTo(x+r,y+height);
    c.quadraticCurveTo(x,y+height,x,y+height-r);
    c.lineTo(x,y+r);
    c.quadraticCurveTo(x,y,x+r,y);
    c.closePath();
  }

  function drawCandy(orb, target=ctx) {
    const c=target;
    const r=orb.r;
    c.save();
    const revealAlpha=orb.alpha == null ? 1 : orb.alpha;
    c.globalAlpha*=revealAlpha;
    c.translate(orb.x,orb.y);
    c.rotate(orb.spin);
    if(orb.alpha != null) c.scale(.82+.18*revealAlpha,.82+.18*revealAlpha);

    // Round, jewel-bright hard candy: translucent colour, a deep glassy edge and wet highlights.
    c.save();
    c.globalAlpha=.18;
    c.filter='blur(2px)';
    c.beginPath(); c.ellipse(0,r*.83,r*.78,r*.20,0,0,Math.PI*2);
    c.fillStyle='rgba(37,27,18,.45)'; c.fill();
    c.restore();

    const shell=c.createRadialGradient(-r*.36,-r*.42,r*.05,r*.08,r*.10,r*1.12);
    shell.addColorStop(0,orb.light);
    shell.addColorStop(.16,orb.accent);
    shell.addColorStop(.40,rgba(orb.color,.98));
    shell.addColorStop(.76,orb.color);
    shell.addColorStop(1,rgba(orb.color,.90));
    c.beginPath(); c.arc(0,0,r,0,Math.PI*2);
    c.fillStyle=shell; c.fill();
    c.lineWidth=.75; c.strokeStyle=rgba(orb.color,.72); c.stroke();

    c.save(); c.beginPath(); c.arc(0,0,r-.45,0,Math.PI*2); c.clip();
    // A subtle inner glow makes the candy feel translucent without reading as a glass marble.
    const inner=c.createRadialGradient(-r*.28,-r*.25,0,r*.05,r*.05,r*.95);
    inner.addColorStop(0,'rgba(255,255,255,.40)');
    inner.addColorStop(.36,rgba(orb.light,.12));
    inner.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=inner; c.fillRect(-r,-r,r*2,r*2);

    if(orb.pattern==='swirl') {
      c.beginPath();
      c.arc(-r*.08,r*.03,r*.56,-1.0,2.05);
      c.strokeStyle=rgba(orb.accent,.86);
      c.lineWidth=Math.max(2,r*.20);
      c.lineCap='round'; c.stroke();
      c.beginPath(); c.arc(r*.12,-r*.04,r*.30,.05,2.35);
      c.strokeStyle=rgba(orb.light,.48); c.lineWidth=Math.max(1.2,r*.085); c.stroke();
    } else if(orb.pattern==='ribbon') {
      c.beginPath();
      c.moveTo(-r*.88,r*.23);
      c.bezierCurveTo(-r*.38,-r*.42,r*.02,r*.54,r*.88,-r*.20);
      c.strokeStyle=rgba(orb.accent,.88);
      c.lineWidth=Math.max(2.4,r*.22);
      c.lineCap='round'; c.stroke();
      c.beginPath(); c.moveTo(-r*.78,r*.34);
      c.bezierCurveTo(-r*.32,-r*.24,r*.1,r*.67,r*.77,-r*.09);
      c.strokeStyle=rgba(orb.light,.48); c.lineWidth=Math.max(1,r*.065); c.lineCap='round'; c.stroke();
    } else if(orb.pattern==='watermelon') {
      c.beginPath(); c.arc(0,0,r*.78,.20,2.94);
      c.strokeStyle=rgba(orb.accent,.94); c.lineWidth=Math.max(2.5,r*.23); c.lineCap='round'; c.stroke();
      for(const [sx,sy] of [[-.25,-.12],[.12,-.32],[.38,.04]]) {
        c.save(); c.translate(sx*r,sy*r); c.rotate(-.45);
        c.beginPath(); c.ellipse(0,0,r*.055,r*.13,0,0,Math.PI*2);
        c.fillStyle='rgba(104,45,52,.74)'; c.fill(); c.restore();
      }
    } else if(orb.pattern==='rainbow') {
      const sprinkles=['#ef7776','#edb94f','#77ae82','#6e9fc9','#9a80bd'];
      sprinkles.forEach((color,i)=>{
        const angle=i*1.23+.35;
        c.save(); c.translate(Math.cos(angle)*r*.43,Math.sin(angle)*r*.40); c.rotate(angle);
        c.beginPath(); c.ellipse(0,0,Math.max(1.6,r*.09),Math.max(1,r*.045),0,0,Math.PI*2);
        c.fillStyle=color; c.fill(); c.restore();
      });
      for(let i=0;i<3;i++) {
        c.beginPath(); c.arc(Math.cos(i*2.1)*r*.18,Math.sin(i*2.1)*r*.20,Math.max(.8,r*.035),0,Math.PI*2);
        c.fillStyle='rgba(255,255,255,.88)'; c.fill();
      }
    } else if(orb.pattern==='bubble') {
      for(const [bx,by,br] of [[-.30,-.10,.14],[.22,-.28,.10],[.30,.28,.13],[-.22,.34,.075]]) {
        c.beginPath(); c.arc(bx*r,by*r,br*r,0,Math.PI*2);
        c.fillStyle=rgba(orb.light,.30); c.fill();
        c.strokeStyle=rgba(orb.accent,.62); c.lineWidth=Math.max(.8,r*.035); c.stroke();
      }
    } else if(orb.pattern==='speckle') {
      for(let i=0;i<7;i++) {
        const px=Math.cos(i*1.72+orb.seed)*r*.50;
        const py=Math.sin(i*1.42+orb.seed)*r*.43;
        c.beginPath(); c.arc(px,py,Math.max(.9,r*(i%2?.055:.075)),0,Math.PI*2);
        c.fillStyle=i%2?rgba(orb.light,.68):rgba(orb.accent,.82); c.fill();
      }
    } else if(orb.pattern==='sparkle') {
      for(const [sx,sy,size] of [[-.28,-.05,.12],[.27,.20,.09],[-.03,.38,.06]]) {
        const x=sx*r,y=sy*r,arm=size*r;
        c.beginPath(); c.moveTo(x,y-arm); c.quadraticCurveTo(x+arm*.22,y-arm*.22,x+arm,y); c.quadraticCurveTo(x+arm*.22,y+arm*.22,x,y+arm); c.quadraticCurveTo(x-arm*.22,y+arm*.22,x-arm,y); c.quadraticCurveTo(x-arm*.22,y-arm*.22,x,y-arm); c.closePath();
        c.fillStyle=rgba(orb.light,.82); c.fill();
      }
    }
    // A soft wet highlight and a bright edge glint make the sweet read as glossy candy, not a glass marble.
    c.beginPath(); c.ellipse(-r*.34,-r*.42,r*.36,r*.20,-.62,0,Math.PI*2);
    c.fillStyle='rgba(255,255,255,.84)'; c.fill();
    c.beginPath(); c.ellipse(r*.38,r*.22,r*.22,r*.10,.55,0,Math.PI*2);
    c.fillStyle=rgba(orb.light,.28); c.fill();
    c.beginPath(); c.ellipse(r*.23,-r*.55,r*.12,r*.055,-.45,0,Math.PI*2);
    c.fillStyle='rgba(255,255,255,.55)'; c.fill();
    c.beginPath(); c.arc(-r*.02,-r*.76,Math.max(.9,r*.075),0,Math.PI*2);
    c.fillStyle='rgba(255,255,255,.96)'; c.fill();
    c.restore();
    c.restore();
  }

  function drawScene() {
    const width=stage.offsetWidth||340;
    const height=stage.offsetHeight||510;
    ctx.clearRect(0,0,width,height);
    const inset=3;
    ctx.beginPath();
    ctx.arc(bounds.cx,bounds.cy,bounds.innerRadius-1,0,Math.PI*2);
    ctx.save();
    ctx.clip();
    for(const orb of orbs) drawCandy(orb,ctx);
    if(flight && flight.phase==='approach') drawCandy(flight,ctx);
    ctx.restore();

    flightCtx.clearRect(0,0,width,height);
    if(flight && flight.phase==='drop') drawCandy(flight,flightCtx);
    if(trayCandy) drawCandy(trayCandy,flightCtx);
  }

  function updateFlight(step) {
    if(!flight) return;
    if(flight.phase==='approach') {
      flight.elapsed+=16.666*step;
      const t=clamp(flight.elapsed/260,0,1);
      const eased=1-Math.pow(1-t,3);
      flight.x=flight.startX+(flight.targetX-flight.startX)*eased;
      flight.y=flight.startY+(flight.targetY-flight.startY)*eased;
      flight.spin+=.045*step;
      if(t>=1) { flight.phase='release'; flight.elapsed=0; }
      return;
    }
    if(flight.phase==='release') {
      flight.elapsed+=16.666*step;
      if(flight.elapsed>=85) {
        flight.phase='drop';
        flight.x=trayBounds.x;
        flight.y=trayBounds.y-20;
        flight.vx=randomBetween(-.12,.12);
        flight.vy=1.35;
      }
      return;
    }
    flight.vy+=.48*step;
    flight.vx*=.992;
    flight.x+=flight.vx*step;
    flight.y+=flight.vy*step;
    flight.spin+=.12*step;
    const landingY=trayBounds.y-10;
    if(flight.y>=landingY) {
      flight.y=landingY;
      if(flight.bounces===0) {
        flight.bounces=1;
        flight.vy=-1.85;
        flight.vx=randomBetween(-.30,.30);
      } else {
        trayCandy={...flight,x:trayBounds.x,y:landingY,r:12.4,spin:flight.spin};
        playSfx('clatter');
        flight=null;
        stage.classList.add('candy-landed');
        window.setTimeout(()=>stage.classList.remove('candy-landed'),360);
        finishDispense();
      }
    }
  }

  function startAnimation() {
    if (reducedMotion || destroyed || document.hidden || motionActive) return;
    motionActive = true;
    motionQuietFrames = 0;
    previousFrame = 0;
    animationFrame = window.requestAnimationFrame(tick);
  }

  function tick(now) {
    if (destroyed || !motionActive || document.hidden) return;
    const delta = previousFrame ? Math.min(34,now-previousFrame) : 16.666;
    previousFrame=now;
    const step=delta/16.666;
    if(fillingChamber) {
      fillElapsed+=delta;
      for(const orb of orbs) orb.alpha=clamp((fillElapsed-(orb.spawnDelay||0))/240,0,1);
      if(orbs.every(orb=>orb.alpha>=1)) fillingChamber=false;
    }
    for (const orb of orbs) {
      orb.vy += .155*step;
      orb.vx *= Math.pow(.994,step);
      orb.vy *= Math.pow(.994,step);
      orb.x += orb.vx*step;
      orb.y += orb.vy*step;
      orb.spin += orb.spinSpeed*step;
      orb.spinSpeed *= Math.pow(.95,step);
      if (Math.hypot(orb.vx,orb.vy)<.035) { orb.vx=0; orb.vy=0; }
      if (Math.abs(orb.spinSpeed)<.0015) orb.spinSpeed=0;
      keepOrbInside(orb);
    }
    collideOrbs();
    for (const orb of orbs) keepOrbInside(orb);
    updateFlight(step);

    // Stop the canvas loop once the candies have settled. A new dispense restarts it.
    const settled = !flight && !fillingChamber && orbs.every(orb => Math.abs(orb.vx)<.085 && Math.abs(orb.vy)<.19 && Math.abs(orb.spinSpeed)<.0018);
    motionQuietFrames = settled ? motionQuietFrames + 1 : 0;
    if (motionQuietFrames >= 12) {
      for (const orb of orbs) { orb.vx=0; orb.vy=0; orb.spinSpeed=0; }
      motionActive = false;
      animationFrame = 0;
      drawScene();
      return;
    }
    drawScene();
    animationFrame=window.requestAnimationFrame(tick);
  }

  function weightedRarity(forceSecret) {
    if (forceSecret) return 'secret';
    const roll=Math.random()*100;
    if (roll < 60) return 'common';
    if (roll < 85) return 'uncommon';
    if (roll < 95) return 'rare';
    if (roll < 99) return 'epic';
    return 'secret';
  }

  function chooseCandy(rarity) {
    const candidates=sweets.filter(s=>s.rarity===rarity);
    if (!candidates.length) return sweets[sweets.length-1];
    let pool=candidates;
    if (candidates.length>1 && state.previousCandyId) {
      const withoutPrevious=candidates.filter(s=>s.id!==state.previousCandyId);
      if (withoutPrevious.length) pool=withoutPrevious;
    }
    return pool[Math.floor(Math.random()*pool.length)];
  }

  function nextQuote() {
    if (!state.quoteQueue.length) state.quoteQueue=shuffle(quotes.map((_,index)=>index));
    const nextIndex=state.quoteQueue.shift();
    return quotes[nextIndex] || quotes[0];
  }

  function updateCounters() {
    lifetimeCount.textContent=String(state.lifetimePulls).padStart(3,'0');
    const found=new Set(state.discovered);
    discoveryCount.textContent=`${found.size} / ${sweets.length}`;
    const percent=Math.round(found.size/sweets.length*100);
    journalPercent.textContent=`${percent}%`;
    journalProgressBar.style.width=`${percent}%`;
    journalNote.textContent = found.size===sweets.length
      ? 'A complete little collection. Luuk would approve.'
      : found.size===0 ? 'Your first discovery is waiting inside.'
      : `${sweets.length-found.size} more ${sweets.length-found.size===1?'sweet':'sweets'} to discover.`;
    journalBest.textContent = state.bestRarity ? `BEST FIND · ${rarityMeta[state.bestRarity].label}` : 'BEST FIND · NONE YET';
  }

  function renderJournal(animateCandyId=null) {
    const found=new Set(state.discovered);
    const filter=journalFilter.value || 'all';
    const visible=sweets.filter(sweet => {
      const isFound=found.has(sweet.id);
      if(filter==='found') return isFound;
      if(filter==='locked') return !isFound;
      if(['common','uncommon','rare','epic','secret'].includes(filter)) return sweet.rarity===filter;
      return true;
    });
    const pageCount=Math.max(1,Math.ceil(visible.length/PAGE_SIZE));
    journalPage=clamp(journalPage,0,pageCount-1);
    const pageItems=visible.slice(journalPage*PAGE_SIZE,(journalPage+1)*PAGE_SIZE);
    journalGrid.replaceChildren();
    if (!visible.length) {
      const empty=document.createElement('p');
      empty.className='journal-empty';
      empty.textContent='No sweets match this filter yet.';
      journalGrid.append(empty);
    }
    for (const sweet of pageItems) {
      const isFound=found.has(sweet.id);
      const card=document.createElement('div');
      const isNew=isFound && sweet.id===animateCandyId;
      card.className=`journal-card ${isFound?'is-found':'is-locked'}${isNew?' is-new':''}`;
      card.dataset.rarity=sweet.rarity;
      const orb=document.createElement('span');
      orb.className='journal-orb';
      orb.dataset.pattern=sweet.pattern;
      const detail=document.createElement('span');
      detail.className='journal-candy-detail';
      detail.setAttribute('aria-hidden','true');
      orb.append(detail);
      if (isFound) {
        orb.style.setProperty('--candy-color',sweet.color);
        orb.style.setProperty('--candy-accent',sweet.accent);
        orb.style.setProperty('--candy-light',sweet.light);
      }
      const name=document.createElement('strong');
      name.textContent=isFound?sweet.name:'Undiscovered sweet';
      const tier=document.createElement('small');
      tier.textContent=isFound?rarityMeta[sweet.rarity].label:'NOT FOUND';
      card.append(orb,name,tier);
      journalGrid.append(card);
    }
    journalPageLabel.textContent=`PAGE ${journalPage+1} / ${pageCount}`;
    journalPrev.disabled=journalPage===0;
    journalNext.disabled=journalPage>=pageCount-1;
    journalPageDots.replaceChildren();
    for(let i=0;i<pageCount;i++) {
      const dot=document.createElement('span');
      dot.className=i===journalPage?'is-active':'';
      journalPageDots.append(dot);
    }
    updateCounters();
  }

  function scheduleAvailabilityRefresh() {
    window.clearTimeout(availabilityTimer);
    availabilityTimer = 0;
    if (destroyed || document.hidden || busy || state.stockRemaining > 0) return;
    availabilityTimer = window.setTimeout(updateAvailability, 1000);
  }

  function updateAvailability() {
    if (busy) {
      availability.classList.add('cooldown');
      availabilityText.textContent='Your sweet is being prepared…';
      countdown.hidden=true;
      button.disabled=true;
      dialCaption.textContent='PREPARING YOUR SWEET';
      scheduleAvailabilityRefresh();
      return;
    }
    if (state.stockRemaining<=0 && state.restockAt && Date.now()>=state.restockAt) {
      state.stockRemaining=STOCK_CAPACITY;
      state.restockAt=0;
      orbs=[];
      saveState();
      if (bounds.w && state.chamberRevealed) initialiseOrbs();
      drawScene();
      updateCounters();
    }
    const empty=state.stockRemaining<=0;
    availability.classList.toggle('cooldown',empty);
    button.disabled=empty || !state.chamberRevealed;
    updateTapGlassPrompt();
    if (!empty) {
      availabilityText.textContent=`${state.stockRemaining} ${state.stockRemaining===1?'sweet':'sweets'} ${state.stockRemaining===1?'is':'are'} ready in the dispenser.`;
      countdown.hidden=true;
      dialCaption.textContent=state.chamberRevealed?'Ready to dispense':'Tap the glass to begin';
    } else {
      const remaining=Math.max(0,state.restockAt-Date.now());
      availabilityText.textContent='The dispenser is empty. Fresh sweets in';
      countdown.hidden=false;
      const hours=Math.floor(remaining/HOUR);
      const minutes=Math.floor((remaining%HOUR)/60000);
      const seconds=Math.floor((remaining%60000)/1000);
      countdown.textContent=`${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
      countdown.dateTime=new Date(state.restockAt).toISOString();
      dialCaption.textContent='RESTOCKING';
    }
    scheduleAvailabilityRefresh();
  }

  function showToast(sweet,quote,isNew) {
    const meta=rarityMeta[sweet.rarity];
    toast.className=`toast rarity-${sweet.rarity}${isNew?' new-discovery':''}`;
    const rgb=hexToRgb(sweet.color);
    const luminance=(.2126*rgb.r+.7152*rgb.g+.0722*rgb.b)/255;
    toast.style.setProperty('--sweet-color',sweet.color);
    toast.style.setProperty('--sweet-accent',sweet.accent);
    toast.style.setProperty('--sweet-light',sweet.light);
    toast.style.setProperty('--sweet-ink',luminance>.62?'#29241e':'#fffaf0');
    toastRarity.textContent=meta.label;
    toastLabel.textContent='YOU’VE ACQUIRED';
    toastTitle.textContent=sweet.name;
    toastQuote.textContent=`“${quote.text}”`;
    toastAttribution.textContent=`— Luuk Herssen · ${quote.source}`;
    toastAttribution.href=quote.url;
    toastAttribution.title=`Source: ${quote.source}`;
    window.clearTimeout(toastTimer);
    toast.hidden=false;
    toast.classList.remove('toast-in');
    void toast.offsetWidth;
    toast.classList.add('toast-in');
    toastTimer=window.setTimeout(()=>{toast.classList.remove('toast-in');toast.hidden=true;},sweet.rarity==='secret'?8200:6400);
    playSfx('notification');
    if (sweet.rarity==='secret') {
      secretFlare.classList.remove('active');
      void secretFlare.offsetWidth;
      secretFlare.classList.add('active');
      stage.classList.add('secret-hit');
      window.setTimeout(()=>stage.classList.remove('secret-hit'),1900);
    }
  }

  function jostleChamber(sourceX,sourceY) {
    for (const orb of orbs) {
      const dx=orb.x-sourceX;
      const dy=orb.y-sourceY;
      const distance=Math.hypot(dx,dy);
      if(distance<88 && distance>.001) {
        const strength=(1-distance/88)*.46;
        orb.vx+=(dx/distance)*strength+randomBetween(-.045,.045);
        orb.vy+=(dy/distance)*strength*.72-randomBetween(.025,.075);
        orb.spinSpeed+=randomBetween(-.012,.012);
      }
    }
  }

  let pendingReward=null;
  function finishDispense() {
    if (!pendingReward) return;
    const {sweet,quote,isNew}=pendingReward;
    pendingReward=null;
    busy=false;
    button.classList.remove('is-turning');
    stage.classList.remove('is-dispensing');
    showToast(sweet,quote,isNew);
    renderJournal(isNew ? sweet.id : null);
    updateAvailability();
    saveState();
  }

  function dispense() {
    if (busy || state.stockRemaining<=0) {
      updateAvailability();
      return;
    }
    playSfx('knob');
    busy=true;
    button.disabled=true;
    button.classList.add('is-turning');
    stage.classList.add('is-dispensing');
    updateAvailability();

    const forceSecret=state.pity>=PITY_LIMIT-1;
    const rarity=weightedRarity(forceSecret);
    const sweet=chooseCandy(rarity);
    const quote=nextQuote();
    const isNew=!state.discovered.includes(sweet.id);
    state.stockRemaining=Math.max(0,state.stockRemaining-1);
    if (state.stockRemaining===0) state.restockAt=Date.now()+RESTOCK_MS;
    state.lifetimePulls+=1;
    state.pity=rarity==='secret'?0:state.pity+1;
    state.previousCandyId=sweet.id;
    if (isNew) {
      state.discovered.push(sweet.id);
      state.lastNewCandyId=sweet.id;
      state.lastNewAt=Date.now();
    }
    if (!state.bestRarity || rarityRank[rarity] > rarityRank[state.bestRarity]) state.bestRarity=rarity;
    pendingReward={sweet,quote,isNew};
    saveState();
    updateCounters();

    // Remove one real chamber orb. It takes on the pulled flavour as it enters the outlet.
    let matchIndex=-1;
    let bestScore=Infinity;
    for(let i=0;i<orbs.length;i++) {
      const orb=orbs[i];
      const score=Math.hypot((orb.x-bounds.cx)*.72,(bounds.y+bounds.h-orb.y));
      if(score<bestScore){bestScore=score;matchIndex=i;}
    }
    const selected=matchIndex>=0?orbs.splice(matchIndex,1)[0]:createOrb(sweet,bounds.cx,bounds.cy,11);
    selected.candyId=sweet.id; selected.color=sweet.color; selected.accent=sweet.accent;
    selected.light=sweet.light; selected.pattern=sweet.pattern;
    // The mechanism gives nearby sweets a brief, damped mechanical nudge as one is released.
    jostleChamber(selected.x,selected.y);
    stage.classList.remove('machine-rattle');
    void stage.offsetWidth;
    stage.classList.add('machine-rattle');
    window.setTimeout(()=>stage.classList.remove('machine-rattle'),390);
    const targetY=bounds.y+bounds.h-selected.r-16;
    flight={...selected,phase:'approach',elapsed:0,startX:selected.x,startY:selected.y,targetX:bounds.cx,targetY,bounces:0};
    if(reducedMotion) {
      trayCandy={...flight,x:trayBounds.x,y:trayBounds.y-10,r:12.4};
      playSfx('clatter');
      flight=null;
      drawScene();
      finishDispense();
    } else {
      startAnimation();
    }
  }

  function toggleJournal() {
    const willOpen=journalPanel.hidden;
    journalPanel.hidden=!willOpen;
    journalToggle.setAttribute('aria-expanded',String(willOpen));
    if (willOpen) {
      const recentNew = Date.now()-state.lastNewAt < 10000 ? state.lastNewCandyId : null;
      renderJournal(recentNew);
    }
  }

  function updateSoundToggle() {
    soundToggle.setAttribute('aria-pressed',String(soundEnabled));
    soundToggle.setAttribute('aria-label',soundEnabled?'Turn sound effects off':'Turn sound effects on');
    soundToggle.title=soundEnabled?'Sound effects on':'Sound effects off';
    soundToggle.classList.toggle('is-muted',!soundEnabled);
    soundGlyph.textContent=soundEnabled?'♫':'♪';
    soundToggleLabel.textContent=soundEnabled?'Sound effects on':'Sound effects off';
  }

  soundToggle.addEventListener('click',()=>{
    soundEnabled=!soundEnabled;
    try { localStorage.setItem(SOUND_KEY,soundEnabled?'on':'off'); } catch (_) {}
    updateSoundToggle();
  });

  toastClose.addEventListener('click',()=>{ window.clearTimeout(toastTimer); toast.hidden=true; toast.classList.remove('toast-in'); });
  button.addEventListener('click',dispense);
  tapGlassPrompt.addEventListener('click',revealChamber);
  journalToggle.addEventListener('click',toggleJournal);
  journalFilter.addEventListener('change',()=>{ journalPage=0; renderJournal(); });
  journalPrev.addEventListener('click',()=>{ if(journalPage>0){ playSfx('page'); journalPage-=1; renderJournal(); } });
  journalNext.addEventListener('click',()=>{ if(!journalNext.disabled){ playSfx('page'); journalPage+=1; renderJournal(); } });
  updateSoundToggle();
  renderJournal();
  updateAvailability();
  resizeCanvas();
  if ('ResizeObserver' in window) {
    const observer=new ResizeObserver(resizeCanvas);
    observer.observe(stage);
    observer.observe(chamber);
  } else window.addEventListener('resize',resizeCanvas);
  // The chamber starts empty; visitors reveal the stocked sweets by tapping the glass.
  if(state.chamberRevealed && state.stockRemaining>0 && !orbs.length) initialiseOrbs();
  updateTapGlassPrompt();
  drawScene();
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame=0;
      window.clearTimeout(availabilityTimer);
      availabilityTimer=0;
    } else {
      if (motionActive && !reducedMotion) { previousFrame=0; animationFrame=window.requestAnimationFrame(tick); }
      scheduleAvailabilityRefresh();
    }
  });
  window.addEventListener('pagehide',()=>{
    destroyed=true;
    window.cancelAnimationFrame(animationFrame);
    window.clearTimeout(availabilityTimer);
    window.clearTimeout(toastTimer);
  },{once:true});
})();
