/**
 * DYNAMO APERTURE [G1255] — DISCO HYDRO-TURBINE EDITION
 * Vibrant, Funny, Colorful 2D Arcade Game (HTML5 Canvas + Web Audio)
 */

(() => {
  'use strict';

  // =========================================================================
  // 1. 10 COLORFUL & FUNNY PHASES WITH UNIQUE ARENA PALETTES
  // =========================================================================
  const PHASES = [
    {
      id: 1,
      name: 'BUBBLE INTAKE',
      spansRequired: 2,
      lightDuration: 45,
      focusTolerance: 0.15,
      blockSpeed: 48,
      blockCount: 6,
      spikeInterval: 11.5,
      spikeIntensity: 0.35,
      driftTorque: 0.03,
      bgCenter: '#3b1877',
      bgEdge: '#14062b',
      wheelColor: '#00f5d4'
    },
    {
      id: 2,
      name: 'MANGO SPLASHWAY',
      spansRequired: 3,
      lightDuration: 46,
      focusTolerance: 0.135,
      blockSpeed: 60,
      blockCount: 7,
      spikeInterval: 10.0,
      spikeIntensity: 0.45,
      driftTorque: 0.05,
      bgCenter: '#5c1a5b',
      bgEdge: '#1b0726',
      wheelColor: '#ffd60a'
    },
    {
      id: 3,
      name: 'FIZZY WICKET RING',
      spansRequired: 3,
      lightDuration: 44,
      focusTolerance: 0.125,
      blockSpeed: 72,
      blockCount: 8,
      spikeInterval: 9.0,
      spikeIntensity: 0.55,
      driftTorque: 0.07,
      bgCenter: '#0f4c5c',
      bgEdge: '#061a24',
      wheelColor: '#ff3ea5'
    },
    {
      id: 4,
      name: 'JELLY VORTEX',
      spansRequired: 4,
      lightDuration: 48,
      focusTolerance: 0.115,
      blockSpeed: 82,
      blockCount: 8,
      spikeInterval: 8.2,
      spikeIntensity: 0.62,
      driftTorque: 0.09,
      bgCenter: '#4a148c',
      bgEdge: '#12002b',
      wheelColor: '#70e000'
    },
    {
      id: 5,
      name: 'DISCO STATOR BAY',
      spansRequired: 4,
      lightDuration: 46,
      focusTolerance: 0.105,
      blockSpeed: 90,
      blockCount: 9,
      spikeInterval: 7.5,
      spikeIntensity: 0.68,
      driftTorque: 0.11,
      bgCenter: '#6a040f',
      bgEdge: '#1f0308',
      wheelColor: '#00bbf9'
    },
    {
      id: 6,
      name: 'SODA DRAFT TUBE',
      spansRequired: 5,
      lightDuration: 50,
      focusTolerance: 0.098,
      blockSpeed: 100,
      blockCount: 9,
      spikeInterval: 6.8,
      spikeIntensity: 0.74,
      driftTorque: 0.13,
      bgCenter: '#1b4332',
      bgEdge: '#061710',
      wheelColor: '#ff7b00'
    },
    {
      id: 7,
      name: 'BANANA RUNNER PIT',
      spansRequired: 5,
      lightDuration: 48,
      focusTolerance: 0.092,
      blockSpeed: 110,
      blockCount: 10,
      spikeInterval: 6.2,
      spikeIntensity: 0.80,
      driftTorque: 0.15,
      bgCenter: '#5f0f40',
      bgEdge: '#1d0314',
      wheelColor: '#ffd60a'
    },
    {
      id: 8,
      name: 'LASER BUSBAR',
      spansRequired: 6,
      lightDuration: 52,
      focusTolerance: 0.086,
      blockSpeed: 118,
      blockCount: 10,
      spikeInterval: 5.8,
      spikeIntensity: 0.86,
      driftTorque: 0.17,
      bgCenter: '#1d3557',
      bgEdge: '#081120',
      wheelColor: '#ff3ea5'
    },
    {
      id: 9,
      name: 'MEGAWATT CARNIVAL',
      spansRequired: 6,
      lightDuration: 50,
      focusTolerance: 0.080,
      blockSpeed: 128,
      blockCount: 11,
      spikeInterval: 5.3,
      spikeIntensity: 0.92,
      driftTorque: 0.20,
      bgCenter: '#3c096c',
      bgEdge: '#10002b',
      wheelColor: '#00f5d4'
    },
    {
      id: 10,
      name: 'RAINBOW OVERDRIVE!',
      spansRequired: 7,
      lightDuration: 55,
      focusTolerance: 0.075,
      blockSpeed: 138,
      blockCount: 12,
      spikeInterval: 4.8,
      spikeIntensity: 1.0,
      driftTorque: 0.22,
      bgCenter: '#7209b7',
      bgEdge: '#160329',
      wheelColor: '#70e000'
    }
  ];

  // Funny callout lines for live arcade personality
  const FUNNY_LINES = {
    miss: [
      'AIR PHOTOGRAPHED! 📸💨',
      'NOTHING THERE, CAPTAIN!',
      'JUST WATER BUBBLES! 🫧',
      'TRY AIMING AT A CRITTER!'
    ],
    blurry: [
      'MY GLASSES! SO BLURRY! 👓',
      'TOO SQUISHY! TWIST THE IRIS!',
      'NEEDS MORE FOCUS JUICE!',
      'WHOA, DOUBLE VISION! 😵‍💫'
    ],
    repel: [
      'BOING!! TWINS HATE EACH OTHER! 🧲💥',
      'SAME POLE! KABOOM!',
      'OPPOSITES ATTRACT, SILLY!',
      'ZAP! WRONG MATCH!'
    ],
    weld: [
      'RAINBOW BRIDGE WELDED! 🌈⚡',
      'BOOM! LOCKED LIKE SUPERGLUE!',
      'HIGH-FIVE BRIDGE SPAN! 🙌',
      'MEGAWATT TANGO COMPLETE! 💃'
    ],
    spike: [
      '🤪 TURBINE SPIN TANTRUM!!',
      '🌀 HOLD ONTO YOUR LENS!!',
      '⚡ WOBBLEQUAKE INCOMING!!'
    ],
    shear: [
      'OOPS! WEAK SPAN WENT FLYING! 🪁',
      'SHAKEN LOOSE! SNAP SHARPER NEXT TIME!'
    ]
  };

  function pickFunny(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  // =========================================================================
  // 2. CARTOON BOING & DISCO WEB AUDIO SYNTHESIZER
  // =========================================================================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.masterVol = 0.8;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playTone(freq, type, duration, gainVal = 0.14, slideTo = null) {
      if (!this.enabled || this.masterVol <= 0.01) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
      }
      const scaledGain = gainVal * this.masterVol;
      gain.gain.setValueAtTime(scaledGain, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    playIrisTick(aperture) {
      this.playTone(300 + aperture * 520, 'sine', 0.04, 0.05);
    }

    playShutterSnap(sharp) {
      if (sharp) {
        // Happy camera pop!
        this.playTone(580, 'triangle', 0.12, 0.16, 1040);
      } else {
        // Cartoon "wah-wah" blur sound
        this.playTone(260, 'sawtooth', 0.2, 0.12, 130);
      }
    }

    playBridgeLock() {
      // Cheerful arpeggio chime
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
        setTimeout(() => this.playTone(n, 'triangle', 0.22, 0.15), i * 55);
      });
    }

    playRepelBoing() {
      // Rubbery spring boing!
      this.playTone(160, 'sine', 0.35, 0.2, 420);
      setTimeout(() => this.playTone(380, 'sine', 0.25, 0.16, 140), 110);
    }

    playTorqueSpike() {
      this.playTone(120, 'sawtooth', 0.42, 0.18, 55);
    }

    playPhaseWin() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((note, idx) => {
        setTimeout(() => this.playTone(note, 'triangle', 0.3, 0.16), idx * 85);
      });
    }
  }

  const sfx = new SoundEngine();

  // =========================================================================
  // 3. PERSISTENT SAVE PROFILE
  // =========================================================================
  const STORAGE_KEY = 'dynamo_aperture_disco_save_v1';

  let saveState = {
    operator: '',
    division: 'NEON BUBBLE DAM',
    unlockedPhase: 1,
    stars: {},
    bestScores: {}
  };

  function normalizeSave(rawSave) {
    if (!rawSave || typeof rawSave !== 'object') return {};

    return {
      operator: typeof rawSave.operator === 'string' ? rawSave.operator.slice(0, 18) : '',
      division: typeof rawSave.division === 'string' ? rawSave.division : 'NEON BUBBLE DAM',
      unlockedPhase: Number.isInteger(rawSave.unlockedPhase)
        ? Math.max(1, Math.min(PHASES.length, rawSave.unlockedPhase))
        : 1,
      stars: rawSave.stars && typeof rawSave.stars === 'object' ? rawSave.stars : {},
      bestScores:
        rawSave.bestScores && typeof rawSave.bestScores === 'object' ? rawSave.bestScores : {}
    };
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) saveState = { ...saveState, ...normalizeSave(JSON.parse(raw)) };
    } catch (e) {
      console.warn(e);
    }
  }

  function writeSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveState));
    } catch (e) {
      console.warn(e);
    }
  }

  // =========================================================================
  // 4. DOM REFERENCES
  // =========================================================================
  const appEl = document.getElementById('app');
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const loginScreen = document.getElementById('loginScreen');
  const mapScreen = document.getElementById('mapScreen');
  const resultScreen = document.getElementById('resultScreen');
  const hud = document.getElementById('hud');

  const loginForm = document.getElementById('loginForm');
  const operatorInput = document.getElementById('operatorName');
  const divisionSelect = document.getElementById('turbineDivision');
  const btnGuestLogin = document.getElementById('btnGuestLogin');

  const displayOperator = document.getElementById('displayOperator');
  const displayDivision = document.getElementById('displayDivision');
  const phaseGrid = document.getElementById('phaseGrid');
  const statCleared = document.getElementById('statCleared');
  const statTotalScore = document.getElementById('statTotalScore');

  const hudPhase = document.getElementById('hudPhase');
  const hudPhaseName = document.getElementById('hudPhaseName');
  const hudSpans = document.getElementById('hudSpans');
  const hudBuffer = document.getElementById('hudBuffer');
  const hudLightBar = document.getElementById('hudLightBar');
  const hudTorqueBar = document.getElementById('hudTorqueBar');
  const hudTorqueStatus = document.getElementById('hudTorqueStatus');
  const hudScore = document.getElementById('hudScore');
  const hudApertureBar = document.getElementById('hudApertureBar');
  const hudFocusMarker = document.getElementById('hudFocusMarker');
  const hudFStop = document.getElementById('hudFStop');
  const hudFocusState = document.getElementById('hudFocusState');

  // =========================================================================
  // 5. GAME ENGINE STATE
  // =========================================================================
  let width = 0;
  let height = 0;

  const game = {
    mode: 'LOGIN',
    currentPhaseIndex: 0,
    phaseConfig: PHASES[0],
    timeRemaining: 45,
    score: 0,
    aperture: 0.5,
    reticle: { x: 0, y: 0 },
    blocks: [],
    bubbles: [],
    heldBlock: null,
    bridgeSpans: [],
    particles: [],
    floatingTexts: [],
    turbineAngle: 0,
    spikeTimer: 0,
    spikeActiveTimer: 0,
    torqueLevel: 0.15,
    cameraShake: 0,
    sharpnessHistory: [],
    keys: {}
  };

  function resizeCanvas() {
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    canvas.width = width;
    canvas.height = height;
    if (game.reticle.x === 0 && game.reticle.y === 0) {
      game.reticle.x = width * 0.5;
      game.reticle.y = height * 0.5;
    } else {
      game.reticle.x = Math.max(0, Math.min(width, game.reticle.x));
      game.reticle.y = Math.max(0, Math.min(height, game.reticle.y));
    }
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Ambient cheerful hydro-bubbles
  for (let i = 0; i < 28; i++) {
    game.bubbles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 4 + Math.random() * 14,
      speed: 18 + Math.random() * 35,
      wobble: Math.random() * Math.PI * 2,
      color: ['#00f5d4', '#ff3ea5', '#ffd60a', '#9b5de5'][i % 4]
    });
  }

  // =========================================================================
  // 6. PHASE INITIALIZATION & CRITTER SPAWNING
  // =========================================================================
  function startPhase(phaseIdx) {
    const cfg = PHASES[phaseIdx];
    game.currentPhaseIndex = phaseIdx;
    game.phaseConfig = cfg;
    game.mode = 'PLAYING';
    game.timeRemaining = cfg.lightDuration;
    game.score = 0;
    game.aperture = 0.5;
    game.heldBlock = null;
    game.bridgeSpans = [];
    game.particles = [];
    game.floatingTexts = [];
    game.spikeTimer = cfg.spikeInterval * 0.75;
    game.spikeActiveTimer = 0;
    game.torqueLevel = 0.15;
    game.cameraShake = 0;
    game.sharpnessHistory = [];

    game.blocks = [];
    for (let i = 0; i < cfg.blockCount; i++) {
      game.blocks.push(createPolarityCritter(i % 2 === 0 ? '+' : '-'));
    }

    loginScreen.classList.add('hidden');
    mapScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    hud.classList.remove('hidden');

    hudPhase.textContent = `${String(cfg.id).padStart(2, '0')} / 10`;
    hudPhaseName.textContent = cfg.name;
  }

  function createPolarityCritter(polarity) {
    const marginX = Math.max(145, width * 0.16);
    const marginY = Math.max(135, height * 0.18);
    const angle = Math.random() * Math.PI * 2;
    const speed = game.phaseConfig.blockSpeed * (0.78 + Math.random() * 0.5);

    // Fun vibrant body hues for + (Warm Candy) and - (Cool Electric)
    const posColors = ['#ffd60a', '#ff7b00', '#ff3ea5'];
    const negColors = ['#00f5d4', '#00bbf9', '#70e000'];
    const palette = polarity === '+' ? posColors : negColors;

    return {
      id: Math.random().toString(36).slice(2),
      polarity,
      color: palette[Math.floor(Math.random() * palette.length)],
      x: marginX + Math.random() * (width - marginX * 2),
      y: marginY + Math.random() * (height - marginY * 2),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 28,
      targetAperture: 0.18 + Math.random() * 0.67,
      focalDriftSpeed: (Math.random() < 0.5 ? -1 : 1) * (0.04 + Math.random() * 0.05),
      squishPhase: Math.random() * Math.PI * 2
    };
  }

  function ensurePolaritySupply() {
    let posCount = game.blocks.filter((b) => b.polarity === '+').length;
    let negCount = game.blocks.filter((b) => b.polarity === '-').length;
    if (game.heldBlock?.polarity === '+') posCount++;
    if (game.heldBlock?.polarity === '-') negCount++;

    while (posCount < 2) {
      game.blocks.push(createPolarityCritter('+'));
      posCount++;
    }
    while (negCount < 2) {
      game.blocks.push(createPolarityCritter('-'));
      negCount++;
    }
  }

  // =========================================================================
  // 7. IRIS OPTICS, SHUTTER CAPTURE & RAINBOW BRIDGE PAIRING
  // =========================================================================
  function clamp(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, value));
  }

  function adjustAperture(delta) {
    if (game.mode !== 'PLAYING') return;
    const prev = game.aperture;
    game.aperture = clamp(game.aperture + delta, 0.08, 0.95);
    if (Math.abs(game.aperture - prev) > 0.005) {
      sfx.playIrisTick(game.aperture);
    }
  }

  function getHoveredBlock() {
    let best = null;
    let bestDist = 82;
    for (const b of game.blocks) {
      const d = Math.hypot(b.x - game.reticle.x, b.y - game.reticle.y);
      if (d < bestDist) {
        bestDist = d;
        best = b;
      }
    }
    return best;
  }

  function computeSharpness(block) {
    if (!block) return 0;
    const diff = Math.abs(game.aperture - block.targetAperture);
    return Math.max(0, Math.min(1, 1 - diff / 0.36));
  }

  function attemptShutterCapture() {
    if (game.mode !== 'PLAYING') return;

    const target = getHoveredBlock();
    if (!target) {
      sfx.playShutterSnap(false);
      spawnFloatingText(game.reticle.x, game.reticle.y - 26, pickFunny(FUNNY_LINES.miss), '#ffd60a');
      return;
    }

    const sharpness = computeSharpness(target);
    const minSharpness = 1 - game.phaseConfig.focusTolerance * 2.4;

    if (sharpness < minSharpness) {
      sfx.playShutterSnap(false);
      game.cameraShake = 7;
      spawnFloatingText(
        target.x,
        target.y - 38,
        `${pickFunny(FUNNY_LINES.blurry)} (${Math.round(sharpness * 100)}%)`,
        '#ff7b00'
      );
      return;
    }

    // Sharp capture success!
    sfx.playShutterSnap(true);
    game.sharpnessHistory.push(sharpness);
    spawnConfettiBurst(target.x, target.y, 26);

    game.blocks = game.blocks.filter((b) => b.id !== target.id);

    if (!game.heldBlock) {
      game.heldBlock = {
        polarity: target.polarity,
        sharpness,
        color: target.color
      };
      spawnFloatingText(
        target.x,
        target.y - 38,
        `SNAPPED [${target.polarity}] 😎 (${Math.round(sharpness * 100)}%)`,
        '#70e000'
      );
    } else if (game.heldBlock.polarity === target.polarity) {
      // Funny twin repulsion bounce!
      sfx.playRepelBoing();
      game.cameraShake = 13;
      game.heldBlock = null;
      spawnConfettiBurst(target.x, target.y, 18);
      spawnFloatingText(target.x, target.y - 40, pickFunny(FUNNY_LINES.repel), '#ff3ea5');
    } else {
      // Opposite polarity pair -> WELD RAINBOW BRIDGE SPAN!
      const pairSharpness = (game.heldBlock.sharpness + sharpness) * 0.5;
      const spanPoints = Math.round(400 * pairSharpness + game.timeRemaining * 10);
      game.score += spanPoints;

      game.bridgeSpans.push({
        index: game.bridgeSpans.length,
        integrity: 0.65 + pairSharpness * 0.35,
        sharpness: pairSharpness,
        glow: 1.0
      });

      game.heldBlock = null;
      sfx.playBridgeLock();
      spawnConfettiBurst(width * 0.5, height * 0.5, 42);
      spawnFloatingText(
        width * 0.5,
        height * 0.25,
        `${pickFunny(FUNNY_LINES.weld)} +${spanPoints} MW`,
        '#00f5d4'
      );

      if (game.bridgeSpans.length >= game.phaseConfig.spansRequired) {
        completePhase(true);
        return;
      }
    }

    ensurePolaritySupply();
  }

  function purgeBuffer() {
    if (game.mode !== 'PLAYING' || !game.heldBlock) return;
    sfx.playTone(280, 'sine', 0.14, 0.12, 120);
    spawnFloatingText(game.reticle.x, game.reticle.y - 26, 'YEETED CRITTER! 🥏', '#ff3ea5');
    game.heldBlock = null;
    ensurePolaritySupply();
  }

  // =========================================================================
  // 8. SIMULATION UPDATE LOOP
  // =========================================================================
  function update(dt) {
    game.turbineAngle += dt * (0.55 + game.torqueLevel * 2.5);

    // Animate background disco bubbles
    for (const bub of game.bubbles) {
      bub.y -= bub.speed * dt;
      bub.wobble += dt * 2.4;
      bub.x += Math.sin(bub.wobble) * 14 * dt;
      if (bub.y < -30) {
        bub.y = height + 30;
        bub.x = Math.random() * width;
      }
    }

    if (game.mode !== 'PLAYING') {
      updateParticles(dt);
      return;
    }

    if (game.keys['KeyW'] || game.keys['ArrowUp']) adjustAperture(dt * 0.65);
    if (game.keys['KeyS'] || game.keys['ArrowDown']) adjustAperture(-dt * 0.65);

    game.timeRemaining -= dt;
    if (game.timeRemaining <= 0) {
      game.timeRemaining = 0;
      completePhase(false);
      return;
    }

    // Backspin Spin Tantrum Cycle
    game.spikeTimer -= dt;
    if (game.spikeTimer <= 0 && game.spikeActiveTimer <= 0) {
      game.spikeActiveTimer = 2.1;
      game.spikeTimer = game.phaseConfig.spikeInterval;
      sfx.playTorqueSpike();
      game.cameraShake = 14;
      spawnFloatingText(width * 0.5, height * 0.16, pickFunny(FUNNY_LINES.spike), '#ff3ea5');

      if (game.bridgeSpans.length > 0) {
        const lastSpan = game.bridgeSpans[game.bridgeSpans.length - 1];
        const shearForce = game.phaseConfig.spikeIntensity * (0.72 + Math.random() * 0.35);
        if (shearForce > lastSpan.integrity + 0.15) {
          game.bridgeSpans.pop();
          spawnFloatingText(width * 0.5, height * 0.3, pickFunny(FUNNY_LINES.shear), '#ffd60a');
        }
      }
    }

    if (game.spikeActiveTimer > 0) {
      game.spikeActiveTimer -= dt;
      game.torqueLevel = Math.min(1, 0.72 + game.phaseConfig.spikeIntensity * 0.28);
      game.aperture += Math.sin(performance.now() * 0.025) * dt * (0.26 * game.phaseConfig.spikeIntensity);
      game.aperture = Math.max(0.08, Math.min(0.95, game.aperture));
    } else {
      game.torqueLevel = Math.max(0.14, game.torqueLevel - dt * 0.45);
      game.aperture += Math.sin(performance.now() * 0.002) * dt * game.phaseConfig.driftTorque * 0.22;
      game.aperture = Math.max(0.08, Math.min(0.95, game.aperture));
    }

    // Update Critters
    const padX = 115;
    const padY = 120;
    for (const b of game.blocks) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.squishPhase += dt * 5.2;

      if (b.x < padX) {
        b.x = padX;
        b.vx *= -1;
      } else if (b.x > width - padX) {
        b.x = width - padX;
        b.vx *= -1;
      }
      if (b.y < padY) {
        b.y = padY;
        b.vy *= -1;
      } else if (b.y > height - padY) {
        b.y = height - padY;
        b.vy *= -1;
      }

      if (game.phaseConfig.id >= 3) {
        b.targetAperture += b.focalDriftSpeed * dt;
        if (b.targetAperture < 0.16 || b.targetAperture > 0.86) {
          b.focalDriftSpeed *= -1;
        }
      }
    }

    for (const span of game.bridgeSpans) {
      if (span.glow > 0) span.glow = Math.max(0, span.glow - dt * 1.4);
    }

    if (game.cameraShake > 0) {
      game.cameraShake = Math.max(0, game.cameraShake - dt * 28);
    }

    updateParticles(dt);
    updateHudDynamic();
  }

  function updateParticles(dt) {
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const p = game.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt; // Cheerful confetti gravity
      p.rot += p.rotSpeed * dt;
      p.life -= dt;
      if (p.life <= 0) game.particles.splice(i, 1);
    }

    for (let i = game.floatingTexts.length - 1; i >= 0; i--) {
      const ft = game.floatingTexts[i];
      ft.y -= 32 * dt;
      ft.life -= dt;
      if (ft.life <= 0) game.floatingTexts.splice(i, 1);
    }
  }

  function spawnConfettiBurst(x, y, count) {
    const colors = ['#ff3ea5', '#ffd60a', '#00f5d4', '#70e000', '#ff7b00', '#9b5de5'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 80 + Math.random() * 210;
      game.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 60,
        life: 0.6 + Math.random() * 0.45,
        maxLife: 1.05,
        color: colors[i % colors.length],
        size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 12
      });
    }
  }

  function spawnFloatingText(x, y, text, color) {
    game.floatingTexts.push({
      x,
      y,
      text,
      color,
      life: 1.55,
      maxLife: 1.55
    });
  }

  // =========================================================================
  // 9. PHASE COMPLETION & PROGRESSION
  // =========================================================================
  function completePhase(won) {
    game.mode = 'RESULT';
    hud.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    const cfg = game.phaseConfig;
    const avgSharp =
      game.sharpnessHistory.length > 0
        ? game.sharpnessHistory.reduce((a, b) => a + b, 0) / game.sharpnessHistory.length
        : 0;

    const resultBadge = document.getElementById('resultBadge');
    const resultTitle = document.getElementById('resultTitle');
    const resultDesc = document.getElementById('resultDesc');
    const resSharpness = document.getElementById('resSharpness');
    const resScore = document.getElementById('resScore');
    const resStars = document.getElementById('resStars');
    const btnNextPhase = document.getElementById('btnNextPhase');

    if (won) {
      sfx.playPhaseWin();
      spawnConfettiBurst(width * 0.5, height * 0.4, 70);
      const timeBonus = Math.round(game.timeRemaining * 30);
      const finalScore = game.score + timeBonus;
      const starsEarned = avgSharp >= 0.9 && game.timeRemaining > 10 ? 3 : avgSharp >= 0.78 ? 2 : 1;

      resultBadge.textContent = '🎉 TURBINE PARTY UNLOCKED!';
      resultTitle.textContent = `PHASE ${String(cfg.id).padStart(2, '0')}: ${cfg.name} CLEARED!`;
      resultDesc.textContent = `All ${cfg.spansRequired} rainbow spans welded (+${timeBonus} MW disco bonus)!`;
      resSharpness.textContent = `${Math.round(avgSharp * 100)}%`;
      resScore.textContent = `${finalScore.toLocaleString()} MW`;
      resStars.textContent = '★'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);

      saveState.stars[cfg.id] = Math.max(saveState.stars[cfg.id] || 0, starsEarned);
      saveState.bestScores[cfg.id] = Math.max(saveState.bestScores[cfg.id] || 0, finalScore);
      if (cfg.id < PHASES.length) {
        saveState.unlockedPhase = Math.max(saveState.unlockedPhase, cfg.id + 1);
        btnNextPhase.classList.remove('hidden');
      } else {
        btnNextPhase.classList.add('hidden');
        resultDesc.textContent = '🏆 ALL 10 DISCO SECTORS CONQUERED! You are the Supreme Hydro-Lens Champion!';
      }
      writeSave();
    } else {
      sfx.playRepelBoing();
      resultBadge.textContent = '😴 SPOTLIGHT TOOK A NAP!';
      resultTitle.textContent = `PHASE ${String(cfg.id).padStart(2, '0')} LIGHTS OUT`;
      resultDesc.textContent = `Locked ${game.bridgeSpans.length}/${cfg.spansRequired} spans before the disco lamp dimmed. Try again!`;
      resSharpness.textContent = `${Math.round(avgSharp * 100)}%`;
      resScore.textContent = `${game.score.toLocaleString()} MW`;
      resStars.textContent = '☆☆☆';
      btnNextPhase.classList.add('hidden');
    }
  }

  // =========================================================================
  // 10. HUD SYNCHRONIZATION
  // =========================================================================
  function updateHudDynamic() {
    const cfg = game.phaseConfig;
    hudSpans.textContent = `${game.bridgeSpans.length} / ${cfg.spansRequired}`;
    hudScore.textContent = `${game.score.toLocaleString()} MW`;

    if (!game.heldBlock) {
      hudBuffer.textContent = 'EMPTY';
      hudBuffer.className = 'hud-buffer-badge';
    } else if (game.heldBlock.polarity === '+') {
      hudBuffer.textContent = 'GOT [ + ] 😎';
      hudBuffer.className = 'hud-buffer-badge pos';
    } else {
      hudBuffer.textContent = 'GOT [ − ] 😎';
      hudBuffer.className = 'hud-buffer-badge neg';
    }

    const lightPct = Math.max(0, (game.timeRemaining / cfg.lightDuration) * 100);
    hudLightBar.style.width = `${lightPct}%`;

    hudTorqueBar.style.width = `${Math.round(game.torqueLevel * 100)}%`;
    if (game.spikeActiveTimer > 0) {
      hudTorqueStatus.textContent = 'TANTRUM!';
      hudTorqueStatus.className = 'torque-tag danger';
      hudTorqueBar.style.background = '#ff3ea5';
    } else {
      hudTorqueStatus.textContent = 'CHILL';
      hudTorqueStatus.className = 'torque-tag';
      hudTorqueBar.style.background = '#70e000';
    }

    hudApertureBar.style.width = `${Math.round(game.aperture * 100)}%`;
    const fStop = (1.4 + (1 - game.aperture) * 14.6).toFixed(1);
    hudFStop.textContent = `f/${fStop}`;

    const hovered = getHoveredBlock();
    if (hovered) {
      hudFocusMarker.style.display = 'block';
      const markerWidthPct = Math.max(10, cfg.focusTolerance * 185);
      hudFocusMarker.style.width = `${markerWidthPct}%`;
      hudFocusMarker.style.left = `${Math.max(
        0,
        Math.min(100 - markerWidthPct, hovered.targetAperture * 100 - markerWidthPct * 0.5)
      )}%`;

      const sharp = computeSharpness(hovered);
      const minSharp = 1 - cfg.focusTolerance * 2.4;
      if (sharp >= minSharp) {
        hudFocusState.textContent = `😎 CRISP! (${Math.round(sharp * 100)}%)`;
        hudFocusState.className = 'focus-tag locked';
      } else {
        hudFocusState.textContent = `😵‍💫 BLURRY (${Math.round(sharp * 100)}%)`;
        hudFocusState.className = 'focus-tag';
      }
    } else {
      hudFocusMarker.style.display = 'none';
      hudFocusState.textContent = 'HUNTING CRITTERS...';
      hudFocusState.className = 'focus-tag';
    }
  }

  // =========================================================================
  // 11. COLORFUL CARTOON CANVAS RENDERER
  // =========================================================================
  function render() {
    ctx.save();
    if (game.cameraShake > 0) {
      ctx.translate(
        (Math.random() - 0.5) * game.cameraShake,
        (Math.random() - 0.5) * game.cameraShake
      );
    }

    // 1. Vibrant Phase Gradient Backdrop
    const cfg = game.phaseConfig;
    const bgGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      50,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.72
    );
    bgGrad.addColorStop(0, cfg.bgCenter);
    bgGrad.addColorStop(1, cfg.bgEdge);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Floating Neon Bubbles
    for (const bub of game.bubbles) {
      ctx.save();
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = bub.color;
      ctx.beginPath();
      ctx.arc(bub.x, bub.y, bub.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3. Candy-Colored Rotating Turbine Wheel
    drawColorfulTurbineWheel(cfg.wheelColor);

    // 4. Rainbow Bridge, Googly-Eyed Critters & Disco Iris Lens
    if (game.mode === 'PLAYING' || game.mode === 'RESULT') {
      drawRainbowBridge();
      drawGooglyCritters();
      drawParticlesAndText();
      drawDiscoIrisReticle();
    }

    ctx.restore();
  }

  function drawColorfulTurbineWheel(accentColor) {
    const cx = width * 0.5;
    const cy = height * 0.5;
    const maxR = Math.min(width, height) * 0.44;

    ctx.save();
    ctx.translate(cx, cy);

    // Outer Dashed Candy Ring
    ctx.save();
    ctx.rotate(-game.turbineAngle * 0.3);
    ctx.setLineDash([18, 14]);
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, maxR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Rotating Turbine Paddles
    ctx.rotate(game.turbineAngle);
    const bladeCount = 12;
    const paddleColors = ['#ff3ea5', '#ffd60a', '#00f5d4', '#9b5de5'];
    for (let i = 0; i < bladeCount; i++) {
      ctx.rotate((Math.PI * 2) / bladeCount);
      ctx.strokeStyle =
        game.spikeActiveTimer > 0 ? '#ff3ea5' : paddleColors[i % paddleColors.length];
      ctx.globalAlpha = game.spikeActiveTimer > 0 ? 0.35 : 0.16;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(maxR * 0.24, 0);
      ctx.quadraticCurveTo(maxR * 0.6, maxR * 0.22, maxR * 0.94, 0);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawRainbowBridge() {
    const totalSpans = game.phaseConfig.spansRequired;
    const bridgeY = height * 0.5;
    const startX = width * 0.16;
    const endX = width * 0.84;
    const totalW = endX - startX;
    const gap = 10;
    const segW = (totalW - gap * (totalSpans - 1)) / totalSpans;

    // Cartoon Anchor Towers
    ctx.fillStyle = '#ff3ea5';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(startX - 28, bridgeY - 24, 26, 48, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#00f5d4';
    ctx.beginPath();
    ctx.roundRect(endX + 2, bridgeY - 24, 26, 48, 8);
    ctx.fill();
    ctx.stroke();

    for (let i = 0; i < totalSpans; i++) {
      const sx = startX + i * (segW + gap);
      const locked = game.bridgeSpans[i];

      if (locked) {
        ctx.save();
        ctx.shadowColor = '#ffd60a';
        ctx.shadowBlur = 16 + locked.glow * 20;
        const grad = ctx.createLinearGradient(sx, bridgeY, sx + segW, bridgeY);
        grad.addColorStop(0, '#ffd60a');
        grad.addColorStop(0.5, '#ff3ea5');
        grad.addColorStop(1, '#00f5d4');
        ctx.fillStyle = grad;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(sx, bridgeY - 10, segW, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#120624';
        ctx.font = '900 12px Trebuchet MS, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⚡ + ♥ − ⚡', sx + segW * 0.5, bridgeY + 1);
      } else {
        ctx.save();
        ctx.setLineDash([7, 7]);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(sx, bridgeY - 8, segW, 16, 8);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function drawGooglyCritters() {
    const lightRatio = Math.max(0.22, game.timeRemaining / game.phaseConfig.lightDuration);
    const minSharp = 1 - game.phaseConfig.focusTolerance * 2.4;

    for (const b of game.blocks) {
      const sharpness = computeSharpness(b);
      const blurFactor = 1 - sharpness;
      const isSharp = sharpness >= minSharp;

      // Squishy cartoon jelly bounce
      const squishX = 1 + Math.sin(b.squishPhase) * 0.08;
      const squishY = 1 - Math.sin(b.squishPhase) * 0.08;

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.scale(squishX, squishY);

      // Defocus double-vision ghosts when out of focus
      if (blurFactor > 0.1) {
        const off = blurFactor * 24;
        ctx.globalAlpha = 0.35 * blurFactor * lightRatio;
        ctx.fillStyle = '#ff3ea5';
        ctx.beginPath();
        ctx.arc(-off, 0, b.radius + blurFactor * 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#00f5d4';
        ctx.beginPath();
        ctx.arc(off, 0, b.radius + blurFactor * 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // Main Jelly Critter Body
      ctx.globalAlpha = (0.42 + sharpness * 0.58) * (0.45 + lightRatio * 0.55);
      ctx.fillStyle = b.color;
      ctx.strokeStyle = isSharp ? '#70e000' : '#ffffff';
      ctx.lineWidth = isSharp ? 4.5 : 3;

      if (isSharp) {
        ctx.shadowColor = '#70e000';
        ctx.shadowBlur = 20;
      }

      ctx.beginPath();
      ctx.arc(0, 0, b.radius + blurFactor * 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Googly Eyes looking toward the player's reticle!
      const lookAngle = Math.atan2(game.reticle.y - b.y, game.reticle.x - b.x);
      const pupilOffX = Math.cos(lookAngle) * 2.5;
      const pupilOffY = Math.sin(lookAngle) * 2.5;

      [-9, 9].forEach((eyeX) => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(eyeX, -8, 6.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#120624';
        ctx.beginPath();
        ctx.arc(eyeX + pupilOffX, -8 + pupilOffY, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Cool pixel sunglasses when sharp-locked!
      if (isSharp) {
        ctx.fillStyle = '#120624';
        ctx.fillRect(-16, -12, 13, 7);
        ctx.fillRect(3, -12, 13, 7);
        ctx.fillRect(-3, -10, 6, 3);
      }

      // Polarity Badge Mouth (+ or −)
      ctx.fillStyle = '#120624';
      ctx.font = '900 22px Trebuchet MS, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.polarity === '+' ? '+' : '−', 0, 10);

      // Focal target arc ring around critter
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, b.radius + 9, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * b.targetAperture);
      ctx.stroke();

      ctx.restore();
    }
  }

  function drawDiscoIrisReticle() {
    const { x, y } = game.reticle;
    const outerR = 68;
    const innerR = 14 + game.aperture * 45;
    const hovered = getHoveredBlock();
    const sharpness = computeSharpness(hovered);
    const minSharp = 1 - game.phaseConfig.focusTolerance * 2.4;
    const isLocked = hovered && sharpness >= minSharp;

    ctx.save();
    ctx.translate(x, y);

    // Outer Candy Lens Ring
    ctx.strokeStyle = isLocked ? '#70e000' : '#ffd60a';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(0, 0, outerR, 0, Math.PI * 2);
    ctx.stroke();

    // Rainbow Coil Studs around outer flywheel
    const coils = 12;
    const studColors = ['#ff3ea5', '#ffd60a', '#00f5d4', '#70e000'];
    for (let i = 0; i < coils; i++) {
      const a = (Math.PI * 2 * i) / coils + game.turbineAngle * 0.6;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = isLocked ? '#70e000' : studColors[i % studColors.length];
      ctx.beginPath();
      ctx.arc(outerR, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Clip inside aperture housing for 12 colorful shutter blades
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, outerR - 3, 0, Math.PI * 2);
    ctx.clip();

    const blades = 12;
    for (let i = 0; i < blades; i++) {
      const ang = (Math.PI * 2 * i) / blades + game.aperture * 0.75;
      ctx.save();
      ctx.rotate(ang);

      ctx.fillStyle = i % 2 === 0 ? 'rgba(43, 16, 85, 0.72)' : 'rgba(24, 8, 54, 0.78)';
      ctx.strokeStyle = isLocked ? '#70e000' : '#00f5d4';
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.moveTo(innerR, 0);
      ctx.lineTo(outerR, -26);
      ctx.lineTo(outerR, 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Inner Iris Aperture Ring
    ctx.strokeStyle = isLocked ? '#70e000' : '#ff3ea5';
    ctx.lineWidth = isLocked ? 4 : 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, innerR, 0, Math.PI * 2);
    ctx.stroke();

    // Held Critter Backpack Bubble on top of reticle
    if (game.heldBlock) {
      ctx.fillStyle = game.heldBlock.polarity === '+' ? '#ffd60a' : '#00f5d4';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -outerR - 16, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#120624';
      ctx.font = '900 17px Trebuchet MS, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(game.heldBlock.polarity === '+' ? '+' : '−', 0, -outerR - 15);
    }

    ctx.restore();
  }

  function drawParticlesAndText() {
    for (const p of game.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size * 0.65);
      ctx.restore();
    }

    for (const ft of game.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.font = '900 15px Trebuchet MS, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#120624';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  // =========================================================================
  // 12. 10-PHASE SECTOR MAP RENDERER
  // =========================================================================
  function openSectorMap() {
    game.mode = 'MAP';
    loginScreen.classList.add('hidden');
    hud.classList.add('hidden');
    resultScreen.classList.add('hidden');
    mapScreen.classList.remove('hidden');

    displayOperator.textContent = saveState.operator || 'CAPTAIN SPARKY';
    displayDivision.textContent = saveState.division;

    let clearedCount = 0;
    let totalMW = 0;
    phaseGrid.innerHTML = '';

    PHASES.forEach((p, idx) => {
      const unlocked = p.id <= saveState.unlockedPhase;
      const stars = saveState.stars[p.id] || 0;
      const best = saveState.bestScores[p.id] || 0;
      if (stars > 0) clearedCount++;
      totalMW += best;

      const card = document.createElement('div');
      card.className = `phase-card ${unlocked ? '' : 'locked'} ${stars > 0 ? 'cleared' : ''}`;
      card.innerHTML = `
        <div>
          <div class="phase-num" style="color:${p.wheelColor}">STAGE ${String(p.id).padStart(2, '0')}</div>
          <div class="phase-title">${p.name}</div>
          <div class="phase-meta">BRIDGES: ${p.spansRequired} // ${p.lightDuration}s</div>
        </div>
        <div>
          <div class="phase-stars">${
            unlocked ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '🔒 LOCKED'
          }</div>
          <div class="phase-meta">${best > 0 ? `${best.toLocaleString()} MW` : 'READY!'}</div>
        </div>
      `;

      if (unlocked) {
        card.addEventListener('click', () => {
          sfx.init();
          startPhase(idx);
        });
      }
      phaseGrid.appendChild(card);
    });

    statCleared.textContent = `${clearedCount}/10`;
    statTotalScore.textContent = `${totalMW.toLocaleString()} MW`;
  }

  // =========================================================================
  // 13. EVENT LISTENERS & CONTROLS
  // =========================================================================
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = operatorInput.value.trim().toUpperCase();
    if (!name) return;
    saveState.operator = name;
    saveState.division = divisionSelect.value;
    writeSave();
    sfx.init();
    openSectorMap();
  });

  btnGuestLogin.addEventListener('click', () => {
    saveState.operator = 'CAPTAIN GIGGLES';
    saveState.division = divisionSelect.value;
    writeSave();
    sfx.init();
    openSectorMap();
  });

  document.getElementById('btnLogout').addEventListener('click', () => {
    mapScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');
  });

  document.getElementById('btnUnlockAll').addEventListener('click', () => {
    saveState.unlockedPhase = 10;
    writeSave();
    openSectorMap();
  });

  // Real-time Brightness & Volume Sliders
  document.getElementById('brightnessSlider').addEventListener('input', (e) => {
    appEl.style.filter = `brightness(${e.target.value}%)`;
  });

  document.getElementById('volumeSlider').addEventListener('input', (e) => {
    sfx.masterVol = Number(e.target.value) / 100;
  });

  canvas.addEventListener('mousemove', (e) => {
    game.reticle.x = e.clientX;
    game.reticle.y = e.clientY;
  });

  canvas.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches.length > 0) {
        game.reticle.x = e.touches[0].clientX;
        game.reticle.y = e.touches[0].clientY;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'wheel',
    (e) => {
      if (game.mode === 'PLAYING') {
        e.preventDefault();
        adjustAperture(e.deltaY < 0 ? 0.045 : -0.045);
      }
    },
    { passive: false }
  );

  canvas.addEventListener('mousedown', (e) => {
    if (game.mode === 'PLAYING' && e.button === 0) {
      attemptShutterCapture();
    }
  });

  window.addEventListener('keydown', (e) => {
    game.keys[e.code] = true;
    if (game.mode === 'PLAYING' && !e.repeat) {
      if (e.code === 'Space') {
        e.preventDefault();
        attemptShutterCapture();
      } else if (e.code === 'KeyR') {
        purgeBuffer();
      }
    }
    if (game.mode === 'PLAYING' && ['KeyW', 'KeyS', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
      e.preventDefault();
    }
  });

  window.addEventListener('keyup', (e) => {
    game.keys[e.code] = false;
  });

  window.addEventListener('blur', () => {
    game.keys = {};
  });

  document.getElementById('btnIrisClose').addEventListener('click', () => adjustAperture(-0.06));
  document.getElementById('btnIrisOpen').addEventListener('click', () => adjustAperture(0.06));
  document.getElementById('btnCapture').addEventListener('click', attemptShutterCapture);
  document.getElementById('btnPurge').addEventListener('click', purgeBuffer);

  document.getElementById('btnRestart').addEventListener('click', () =>
    startPhase(game.currentPhaseIndex)
  );
  document.getElementById('btnMap').addEventListener('click', openSectorMap);

  document.getElementById('btnAudio').addEventListener('click', (e) => {
    sfx.enabled = !sfx.enabled;
    e.target.textContent = sfx.enabled ? 'SFX: ON' : 'SFX: OFF';
  });

  document.getElementById('btnNextPhase').addEventListener('click', () => {
    const next = Math.min(PHASES.length - 1, game.currentPhaseIndex + 1);
    startPhase(next);
  });

  document.getElementById('btnRetryResult').addEventListener('click', () =>
    startPhase(game.currentPhaseIndex)
  );

  document.getElementById('btnBackToMap').addEventListener('click', openSectorMap);

  // =========================================================================
  // 14. MAIN ANIMATION LOOP & BOOT
  // =========================================================================
  let lastTimestamp = performance.now();
  document.addEventListener('visibilitychange', () => {
    lastTimestamp = performance.now();
  });

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
    lastTimestamp = now;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  loadSave();
  if (saveState.operator) {
    operatorInput.value = saveState.operator;
    divisionSelect.value = saveState.division;
  }
  requestAnimationFrame(loop);
})();