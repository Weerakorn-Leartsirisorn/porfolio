/**
 * Daisy Meadow — 16-bit Pixel Art Wind-Swept Botanical Canvas Engine
 * Renders an integer-aligned low-res pixel buffer scaled cleanly with
 * image-rendering: pixelated for authentic, razor-sharp retro pixel art.
 */
(function () {
  'use strict';

  const canvas = document.getElementById('meadow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });

  // ---------------------------------------------------------------------------
  // Palettes (Morning, Golden Hour, Firefly Dusk)
  // ---------------------------------------------------------------------------
  const THEMES = {
    morning: {
      sky: ['#4DA6E8', '#6EC0F2', '#97D7FA', '#C7ECFC', '#E9F9E0'],
      sunCore: '#FFFBEB',
      sunMid: '#FDE047',
      sunHalo: '#FEF08A',
      cloudLight: '#FFFFFF',
      cloudMid: '#E6F4FA',
      cloudShade: '#BCDCEB',
      hillFar: '#7AC184',
      hillFarTop: '#96D499',
      hillMid: '#4E9E5D',
      hillMidTop: '#68B972',
      hillNear: '#2E7D44',
      hillNearTop: '#459B56',
      soilBase: '#1D5C32',
      grass: ['#1B5E34', '#247540', '#339450', '#4EB262', '#70CB74'],
      stemDark: '#164E2B',
      stemMid: '#247A40',
      stemLight: '#45A859',
      petalOutline: '#184A2C',
      petalShadow: '#CFE6DC',
      petalMid: '#F2FAF5',
      petalBright: '#FFFFFF',
      centerOutline: '#92400E',
      centerDark: '#D97706',
      centerMid: '#FACC15',
      centerHighlight: '#FEF9C3',
      windWisp: 'rgba(255, 255, 255, 0.45)',
      petalParticle: ['#FFFFFF', '#F2FAF5', '#FEF08A'],
      hasStars: false,
      hasFireflies: false,
    },
    golden: {
      sky: ['#5B639C', '#A46A8E', '#E28973', '#F5B576', '#FDE2A6'],
      sunCore: '#FFFBEB',
      sunMid: '#FDBA74',
      sunHalo: '#FDE68A',
      cloudLight: '#FFF5E1',
      cloudMid: '#FAD2A7',
      cloudShade: '#D4927D',
      hillFar: '#7C8B5C',
      hillFarTop: '#9CA86E',
      hillMid: '#4E6B42',
      hillMidTop: '#6B8B4E',
      hillNear: '#2F5233',
      hillNearTop: '#4A733E',
      soilBase: '#1E3A24',
      grass: ['#1F3D24', '#2F5730', '#4A783B', '#709848', '#9CB85B'],
      stemDark: '#1A3820',
      stemMid: '#2F5E30',
      stemLight: '#5C8A42',
      petalOutline: '#263822',
      petalShadow: '#E5CFA8',
      petalMid: '#FCEFD2',
      petalBright: '#FFFBF0',
      centerOutline: '#7C2D12',
      centerDark: '#C2410C',
      centerMid: '#F59E0B',
      centerHighlight: '#FEF3C7',
      windWisp: 'rgba(255, 244, 214, 0.42)',
      petalParticle: ['#FFFBF0', '#FCEFD2', '#FDE68A'],
      hasStars: false,
      hasFireflies: false,
    },
    dusk: {
      sky: ['#0F1733', '#192652', '#263973', '#394D8A', '#4E6299'],
      sunCore: '#F8FAFC',
      sunMid: '#E2E8F0',
      sunHalo: '#94A3B8',
      cloudLight: '#6A7EB5',
      cloudMid: '#4B5E94',
      cloudShade: '#304070',
      hillFar: '#264653',
      hillFarTop: '#335C6B',
      hillMid: '#1C3A3F',
      hillMidTop: '#295054',
      hillNear: '#132C2D',
      hillNearTop: '#1F413E',
      soilBase: '#0C1E1E',
      grass: ['#0E2421', '#15362E', '#1E4C3D', '#2C6650', '#3F8264'],
      stemDark: '#0C211C',
      stemMid: '#183D32',
      stemLight: '#2B5E4B',
      petalOutline: '#0D211F',
      petalShadow: '#9EB8C7',
      petalMid: '#D8E8F0',
      petalBright: '#F5FAFC',
      centerOutline: '#713F12',
      centerDark: '#A16207',
      centerMid: '#EAB308',
      centerHighlight: '#FEF08A',
      windWisp: 'rgba(203, 224, 245, 0.25)',
      petalParticle: ['#F5FAFC', '#D8E8F0', '#BAE6FD'],
      hasStars: true,
      hasFireflies: true,
    },
  };

  // ---------------------------------------------------------------------------
  // Hand-Crafted Pixel Art Daisy Head Sprites
  // Legend:
  //   '.' transparent
  //   'o' petal outline
  //   's' petal shadow
  //   'm' petal mid
  //   'b' petal bright
  //   'k' center outline
  //   'd' center dark
  //   'y' center mid gold
  //   'h' center bright highlight
  // ---------------------------------------------------------------------------
  const DAISY_LARGE_UPRIGHT = [
    '.....ooo.......',
    '....obmbo..oo..',
    '..ooobmbo.obbo.',
    '.obbombmoobmbo.',
    '.obmbmmkkmbsbo.',
    '..osmmkyydkso..',
    '.oooskyhyydksoo',
    'obbmkyyyyddkmbo',
    'obbskdyyddksmbo',
    '.oooskkddksssoo',
    '..osmmmkkmmsbo.',
    '.osbsmmbmmbsbo.',
    '.osso.obso.oo..',
    '..oo..osbo.....',
    '.......oo......',
  ];

  const DAISY_LARGE_TILT = [
    '.......ooo.....',
    '....ooobmbo....',
    '...obbobmbo.oo.',
    '..obmbmmbmoobbo',
    '..osmmkkmmbsbo.',
    '.oooskyydkssbo.',
    'obbmkyhyydksoo.',
    'obbskyyyyddkmbo',
    '.oooskdyddksmbo',
    '..osmmkkkmmssbo',
    '..osbmmbmmbsbo.',
    '...oo.osbmooo..',
    '......osbo.....',
    '.......oo......',
    '...............',
  ];

  const DAISY_LARGE_GUST = [
    '.........ooo...',
    '.....oooobmbo..',
    '....obbbmmbmo..',
    '...obmmkkmmbo..',
    '..ooskyydkssbo.',
    '.obmkyhyydkssbo',
    '.obskyyyyddkmbo',
    '..ooskdyddksmbo',
    '...osmmkkmmssbo',
    '....osbmmbsboo.',
    '.....ooosbmo...',
    '........ooo....',
    '...............',
    '...............',
    '...............',
  ];

  const DAISY_MED_UPRIGHT = [
    '....ooo....',
    '..oobmboo..',
    '.obmmkmmbo.',
    '.oskyydkso.',
    'obmkyhykmbo',
    'obskdyykmbo',
    '.ooskkksoo.',
    '.osbmmmbso.',
    '..oosbsoo..',
    '....ooo....',
  ];

  const DAISY_MED_TILT = [
    '.....ooo...',
    '...oobmboo.',
    '..obmmkmmbo',
    '..oskyydkso',
    '.obmkyhykbo',
    '.obskdyykso',
    '..ooskkksoo',
    '..osbmmbsbo',
    '...ooosboo.',
    '......ooo..',
  ];

  const DAISY_SMALL = [
    '..ooo..',
    '.obmbo.',
    'obkykbo',
    'osydyso',
    '.osbso.',
    '..ooo..',
  ];

  const DAISY_BUD = [
    '..oo..',
    '.obbo.',
    '.osmo.',
    '..oo..',
  ];

  // Pixel Cloud Sprites (1=light, 2=mid, 3=shade)
  const CLOUD_SPRITES = [
    [
      '.......11111..........',
      '.....111111111........',
      '....1111111111111.....',
      '..11111111111111111...',
      '.1111111111111111111..',
      '111221111111121111121.',
      '2222222222222222222222',
      '.33333333333333333333.',
    ],
    [
      '....11111.......',
      '..1111111111....',
      '.1111111111111..',
      '111112111111121.',
      '2222222222222222',
      '.33333333333333.',
    ],
  ];

  // Bayer 4x4 threshold matrix for crisp pixel-art sky dithering
  const BAYER4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ];

  // ---------------------------------------------------------------------------
  // State & Configuration
  // ---------------------------------------------------------------------------
  const WIND_PRESETS = {
    calm: { strength: 0.55, speed: 0.85, gustAmp: 0.35, label: 'Calm Breeze' },
    breeze: { strength: 1.0, speed: 1.35, gustAmp: 0.72, label: 'Spring Breeze' },
    gusty: { strength: 1.65, speed: 2.15, gustAmp: 1.15, label: 'Meadow Gusts' },
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    themeName: 'morning',
    windMode: 'breeze',
    paused: prefersReducedMotion,
    isVisible: true,
    isTabHidden: false,
    time: 4.2, // Start at an attractive gentle breeze posture
    w: 320,
    h: 180,
    pixelScale: 4,
    pointer: { x: -999, y: -999, vx: 0, active: false, decay: 0 },
    plantedCount: 0,
  };

  // Scene entities
  let clouds = [];
  let stars = [];
  let grassLayers = [[], [], []];
  let daisies = [];
  let petals = [];
  let windWisps = [];
  let bees = [];
  let fireflies = [];
  let skyBuffer = null;

  // Deterministic PRNG for tidy meadow layout on resize
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------------------------------------------------------------------------
  // Wind Field Physics (Traveling waves + harmonic gusts + pointer ripple)
  // ---------------------------------------------------------------------------
  function sampleWind(x, depthFactor) {
    const preset = WIND_PRESETS[state.windMode];
    const t = state.time * preset.speed;
    // Traveling wave moving left-to-right across the meadow
    const wave1 = Math.sin(x * 0.026 - t * 1.65);
    const wave2 = Math.sin(x * 0.062 - t * 2.55 + 1.4) * 0.42;
    // Broad traveling gust front
    const gustFront = 0.55 + 0.45 * Math.sin(x * 0.009 - t * 0.55);
    let wind = (0.35 + (wave1 * 0.5 + 0.5) * preset.gustAmp + wave2 * 0.28) * preset.strength * gustFront;

    // Add interactive pointer gust wake
    if (state.pointer.decay > 0.01) {
      const dx = x - state.pointer.x;
      const influence = Math.exp(-(dx * dx) / 900);
      wind += influence * state.pointer.vx * state.pointer.decay * 1.4;
    }

    return wind * depthFactor;
  }

  // ---------------------------------------------------------------------------
  // Hill height functions (deterministic across sky & meadow)
  // ---------------------------------------------------------------------------
  function hillFarY(x, w, h) {
    const base = h * 0.54;
    return Math.round(
      base +
        Math.sin(x * 0.016 + 0.4) * (h * 0.05) +
        Math.sin(x * 0.035 + 2.1) * (h * 0.022)
    );
  }

  function hillMidY(x, w, h) {
    const base = h * 0.64;
    return Math.round(
      base +
        Math.sin(x * 0.019 + 2.2) * (h * 0.048) +
        Math.cos(x * 0.041 + 0.6) * (h * 0.018)
    );
  }

  function hillNearY(x, w, h) {
    const base = h * 0.74;
    return Math.round(
      base +
        Math.sin(x * 0.014 + 4.0) * (h * 0.038) +
        Math.sin(x * 0.037 + 1.1) * (h * 0.014)
    );
  }

  // ---------------------------------------------------------------------------
  // Build Static Dithered Sky + Hills Offscreen Buffer (rebuilt on resize/theme)
  // ---------------------------------------------------------------------------
  function rebuildBackdrop() {
    const w = state.w;
    const h = state.h;
    const theme = THEMES[state.themeName];

    if (!skyBuffer) {
      skyBuffer = document.createElement('canvas');
    }
    skyBuffer.width = w;
    skyBuffer.height = h;
    const bctx = skyBuffer.getContext('2d', { alpha: false });

    // 1. Dithered multi-band pixel sky
    const bands = theme.sky;
    const horizonY = Math.floor(h * 0.68);
    const bandCount = bands.length - 1;

    for (let y = 0; y < horizonY; y++) {
      const t = (y / horizonY) * bandCount;
      const idx = Math.min(bandCount - 1, Math.floor(t));
      const frac = t - idx;

      bctx.fillStyle = bands[idx];
      bctx.fillRect(0, y, w, 1);

      // Ordered Bayer dither near band transitions (last 30% of each band)
      if (frac > 0.68) {
        const ditherAmt = (frac - 0.68) / 0.32;
        const threshold = Math.floor(ditherAmt * 16);
        bctx.fillStyle = bands[idx + 1];
        const row = BAYER4[y & 3];
        for (let x = 0; x < w; x++) {
          if (row[x & 3] < threshold) {
            bctx.fillRect(x, y, 1, 1);
          }
        }
      }
    }
    bctx.fillStyle = bands[bands.length - 1];
    bctx.fillRect(0, horizonY, w, h - horizonY);

    // 2. Pixel Sun or Crescent Moon
    const celX = Math.floor(w * 0.82);
    const celY = Math.floor(h * (state.themeName === 'golden' ? 0.34 : 0.2));
    if (state.themeName === 'dusk') {
      // Pixel crescent moon
      drawPixelCircle(bctx, celX, celY, 10, theme.sunMid);
      drawPixelCircle(bctx, celX + 4, celY - 2, 9, theme.sky[1]);
      bctx.fillStyle = theme.sunCore;
      bctx.fillRect(celX - 6, celY - 3, 2, 4);
    } else {
      // Pixel sun with dithered halo
      drawPixelCircle(bctx, celX, celY, 15, theme.sunHalo, true);
      drawPixelCircle(bctx, celX, celY, 10, theme.sunMid);
      drawPixelCircle(bctx, celX, celY, 6, theme.sunCore);
    }

    // 3. Rolling Pixel Hills (Far, Mid, Near) with sunlit crest highlight & dithered base
    drawHillLayer(bctx, w, h, hillFarY, theme.hillFar, theme.hillFarTop);
    drawHillLayer(bctx, w, h, hillMidY, theme.hillMid, theme.hillMidTop);
    drawHillLayer(bctx, w, h, hillNearY, theme.hillNear, theme.hillNearTop);

    // Rich deep meadow floor near bottom edge
    const floorY = Math.floor(h * 0.9);
    for (let y = floorY; y < h; y++) {
      const frac = (y - floorY) / (h - floorY);
      const threshold = Math.floor(frac * 16);
      const row = BAYER4[y & 3];
      bctx.fillStyle = theme.soilBase;
      for (let x = 0; x < w; x++) {
        if (row[x & 3] < threshold) {
          bctx.fillRect(x, y, 1, 1);
        }
      }
    }
  }

  function drawPixelCircle(targetCtx, cx, cy, r, color, checkered) {
    targetCtx.fillStyle = color;
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy <= r * r) {
          if (checkered && ((dx + dy) & 1) !== 0) continue;
          targetCtx.fillRect(cx + dx, cy + dy, 1, 1);
        }
      }
    }
  }

  function drawHillLayer(targetCtx, w, h, fnY, bodyColor, crestColor) {
    for (let x = 0; x < w; x++) {
      const y = fnY(x, w, h);
      targetCtx.fillStyle = crestColor;
      targetCtx.fillRect(x, y, 1, 3);
      targetCtx.fillStyle = bodyColor;
      targetCtx.fillRect(x, y + 3, 1, h - y);
      // Subtle pixel grass texture on hill crest
      if ((x * 7 + y) % 5 === 0) {
        targetCtx.fillStyle = crestColor;
        targetCtx.fillRect(x, y - 1, 1, 1);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Populate Meadow Entities (Clouds, Grass, Daisies, Petals, Bees, Fireflies)
  // ---------------------------------------------------------------------------
  function populateScene() {
    const rand = mulberry32(20261221);
    const w = state.w;
    const h = state.h;

    // Stars (visible in Dusk)
    stars = [];
    const starCount = Math.floor(w * 0.16);
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.floor(rand() * w),
        y: Math.floor(rand() * h * 0.45),
        phase: rand() * Math.PI * 2,
        bright: rand() > 0.65,
      });
    }

    // Pixel Clouds
    clouds = [];
    const cloudCount = Math.max(4, Math.floor(w / 72));
    for (let i = 0; i < cloudCount; i++) {
      clouds.push({
        x: rand() * (w + 40) - 20,
        y: Math.floor(8 + rand() * (h * 0.26)),
        sprite: CLOUD_SPRITES[i % CLOUD_SPRITES.length],
        speed: 1.6 + rand() * 2.2,
      });
    }

    // 3 Grass Layers (back -> mid -> foreground)
    grassLayers = [[], [], []];
    const layerSpecs = [
      { count: Math.floor(w * 0.85), yFn: hillMidY, minYOff: 1, maxYOff: 18, minH: 5, maxH: 9, shadeOffset: 1 },
      { count: Math.floor(w * 1.1), yFn: hillNearY, minYOff: -1, maxYOff: 22, minH: 8, maxH: 15, shadeOffset: 1 },
      { count: Math.floor(w * 1.35), yFn: () => h - 1, minYOff: -14, maxYOff: 2, minH: 12, maxH: 23, shadeOffset: 0 },
    ];

    layerSpecs.forEach((spec, layerIdx) => {
      for (let i = 0; i < spec.count; i++) {
        const x = Math.floor(rand() * w);
        const baseY = Math.min(h + 2, spec.yFn(x, w, h) + Math.floor(spec.minYOff + rand() * (spec.maxYOff - spec.minYOff)));
        grassLayers[layerIdx].push({
          x,
          baseY,
          height: Math.floor(spec.minH + rand() * (spec.maxH - spec.minH)),
          stiffness: 0.65 + rand() * 0.6,
          phase: rand() * Math.PI * 2,
          colorIdx: Math.min(4, Math.floor(rand() * 4) + spec.shadeOffset),
          thick: layerIdx === 2 && rand() > 0.62,
        });
      }
    });

    // Daisies across 3 depth layers (far small clusters, mid blooms, foreground hero daisies)
    daisies = [];

    // Layer 0: Distant small daisies dotting the rolling hills
    const farCount = Math.max(18, Math.floor(w / 14));
    for (let i = 0; i < farCount; i++) {
      const x = Math.floor(6 + rand() * (w - 12));
      const yHill = hillMidY(x, w, h);
      const baseY = Math.min(h - 14, yHill + 2 + Math.floor(rand() * (h * 0.14)));
      daisies.push({
        layer: 0,
        size: rand() > 0.25 ? 'small' : 'bud',
        x,
        baseY,
        stemH: Math.floor(6 + rand() * 6),
        flex: 0.55 + rand() * 0.35,
        phase: rand() * Math.PI * 2,
        leafDir: rand() > 0.5 ? 1 : -1,
        grow: 1,
      });
    }

    // Layer 1: Midground lush daisies
    const midCount = Math.max(16, Math.floor(w / 17));
    for (let i = 0; i < midCount; i++) {
      const x = Math.floor(8 + rand() * (w - 16));
      const yHill = hillNearY(x, w, h);
      const baseY = Math.min(h - 4, yHill + Math.floor(rand() * (h * 0.16)));
      daisies.push({
        layer: 1,
        size: rand() > 0.18 ? 'medium' : 'bud',
        x,
        baseY,
        stemH: Math.floor(13 + rand() * 11),
        flex: 0.8 + rand() * 0.45,
        phase: rand() * Math.PI * 2,
        leafDir: rand() > 0.5 ? 1 : -1,
        grow: 1,
      });
    }

    // Layer 2: Foreground hero pixel daisies framing the meadow bottom & sides
    const nearCount = Math.max(13, Math.floor(w / 22));
    for (let i = 0; i < nearCount; i++) {
      const slot = (i + 0.2 + rand() * 0.6) / nearCount;
      const x = Math.floor(10 + slot * (w - 20));
      const baseY = h + 1;
      const edgeBoost = (slot < 0.26 || slot > 0.74) ? 14 : 0;
      daisies.push({
        layer: 2,
        size: rand() > 0.12 ? 'large' : 'medium',
        x,
        baseY,
        stemH: Math.floor(24 + rand() * 18 + edgeBoost),
        flex: 1.0 + rand() * 0.45,
        phase: rand() * Math.PI * 2,
        leafDir: rand() > 0.5 ? 1 : -1,
        grow: 1,
      });
    }

    // Sort daisies by depth & Y for proper painter's overlap
    daisies.sort((a, b) => a.layer - b.layer || a.baseY - b.baseY);

    // Floating pixel petals & pollen motes
    petals = [];
    const petalCount = Math.max(16, Math.floor(w / 18));
    for (let i = 0; i < petalCount; i++) {
      petals.push(createPetal(rand() * w, rand() * h, rand));
    }

    // Subtle pixel wind ribbons
    windWisps = [];
    for (let i = 0; i < 6; i++) {
      windWisps.push({
        x: rand() * w,
        y: Math.floor(h * 0.25 + rand() * h * 0.55),
        len: 8 + Math.floor(rand() * 12),
        speed: 36 + rand() * 28,
        phase: rand() * Math.PI * 2,
        life: rand(),
      });
    }

    // Tiny pixel honeybees drifting between blossoms
    bees = [];
    for (let i = 0; i < 3; i++) {
      bees.push({
        x: rand() * w,
        y: h * (0.58 + rand() * 0.24),
        vx: 9 + rand() * 8,
        phase: rand() * Math.PI * 2,
      });
    }

    // Glowing pixel fireflies (shown in Dusk mode)
    fireflies = [];
    for (let i = 0; i < 18; i++) {
      fireflies.push({
        x: rand() * w,
        y: h * (0.42 + rand() * 0.5),
        phase: rand() * Math.PI * 2,
        drift: 3 + rand() * 5,
      });
    }
  }

  function createPetal(x, y, randFn) {
    const r = randFn || Math.random;
    return {
      x,
      y,
      vx: 10 + r() * 14,
      vy: -2 + r() * 8,
      phase: r() * Math.PI * 2,
      size: r() > 0.65 ? 2 : 1,
      colorIdx: Math.floor(r() * 3),
    };
  }

  // ---------------------------------------------------------------------------
  // Plant a new pixel daisy where the user clicks/taps!
  // ---------------------------------------------------------------------------
  function plantDaisyAt(px, py) {
    const w = state.w;
    const h = state.h;
    const clampedX = Math.max(8, Math.min(w - 8, Math.round(px)));
    const minY = hillMidY(clampedX, w, h) + 2;
    const clampedY = Math.max(minY, Math.min(h + 1, Math.round(py)));

    let layer = 1;
    let size = 'medium';
    let stemH = 18;

    if (clampedY < hillNearY(clampedX, w, h)) {
      layer = 0;
      size = 'small';
      stemH = 9 + Math.floor(Math.random() * 5);
    } else if (clampedY > h * 0.84) {
      layer = 2;
      size = 'large';
      stemH = 22 + Math.floor(Math.random() * 14);
    } else {
      layer = 1;
      size = Math.random() > 0.4 ? 'large' : 'medium';
      stemH = 15 + Math.floor(Math.random() * 11);
    }

    daisies.push({
      layer,
      size,
      x: clampedX,
      baseY: clampedY,
      stemH,
      flex: 0.9 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      leafDir: Math.random() > 0.5 ? 1 : -1,
      grow: state.paused ? 1 : 0.08,
    });
    daisies.sort((a, b) => a.layer - b.layer || a.baseY - b.baseY);

    // Burst a few joyful floating pixels
    for (let i = 0; i < 4; i++) {
      petals.push({
        x: clampedX + (Math.random() - 0.5) * 6,
        y: clampedY - stemH * 0.7,
        vx: 12 + Math.random() * 18,
        vy: -12 - Math.random() * 10,
        phase: Math.random() * Math.PI * 2,
        size: 1,
        colorIdx: i % 3,
      });
    }
    if (petals.length > 60) petals.splice(0, petals.length - 60);

    state.plantedCount += 1;
    const counterEl = document.getElementById('planted-count');
    if (counterEl) {
      counterEl.textContent = String(state.plantedCount);
    }
    if (state.paused) {
      renderFrame();
    }
  }

  // ---------------------------------------------------------------------------
  // Drawing Helpers (All integer pixel coordinates, zero smoothing)
  // ---------------------------------------------------------------------------
  function drawCloud(cloud, theme) {
    const sprite = cloud.sprite;
    const ox = Math.floor(cloud.x);
    const oy = Math.floor(cloud.y);
    for (let r = 0; r < sprite.length; r++) {
      const row = sprite[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        ctx.fillStyle = ch === '1' ? theme.cloudLight : ch === '2' ? theme.cloudMid : theme.cloudShade;
        ctx.fillRect(ox + c, oy + r, 1, 1);
      }
    }
  }

  function drawGrassLayer(layerIdx, theme) {
    const blades = grassLayers[layerIdx];
    const depthFactor = layerIdx === 0 ? 0.5 : layerIdx === 1 ? 0.82 : 1.15;

    for (let i = 0; i < blades.length; i++) {
      const b = blades[i];
      const wVal = sampleWind(b.x, depthFactor);
      const localOsc = Math.sin(state.time * 3.1 + b.phase) * 0.18;
      const tipShift = (wVal + localOsc) * b.height * 0.52 * b.stiffness;

      ctx.fillStyle = theme.grass[b.colorIdx];
      const steps = b.height;
      for (let s = 0; s < steps; s++) {
        const u = s / steps;
        const bend = u * u * tipShift;
        const px = Math.round(b.x + bend);
        const py = Math.round(b.baseY - s);
        ctx.fillRect(px, py, b.thick && u < 0.45 ? 2 : 1, 1);
      }
    }
  }

  function drawDaisy(d, theme) {
    const depthFactor = d.layer === 0 ? 0.55 : d.layer === 1 ? 0.85 : 1.15;
    const windVal = sampleWind(d.x, depthFactor);
    const localFlutter = Math.sin(state.time * 2.8 + d.phase) * 0.14;
    const totalBend = (windVal + localFlutter) * d.flex;

    const currentH = Math.max(3, Math.round(d.stemH * d.grow));
    const tipDx = totalBend * currentH * 0.48;
    // Slight arc drop when stem bends strongly
    const tipDrop = Math.min(currentH * 0.28, (tipDx * tipDx) / (currentH * 2.4));

    const steps = currentH;
    let tipX = d.x;
    let tipY = d.baseY - currentH;

    // 1. Draw curving pixel stem bottom-to-top
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const sx = Math.round(d.x + u * u * tipDx);
      const sy = Math.round(d.baseY - u * (currentH - tipDrop));
      if (s === steps) {
        tipX = sx;
        tipY = sy;
      }

      // Main stem pixel
      ctx.fillStyle = u < 0.35 ? theme.stemDark : theme.stemMid;
      ctx.fillRect(sx, sy, 1, 1);

      // Highlight edge on large foreground stems
      if (d.size === 'large') {
        ctx.fillStyle = theme.stemLight;
        ctx.fillRect(sx + 1, sy, 1, 1);
      }

      // Small pixel leaves sprouting midway up the stem
      if (d.size !== 'small' && s === Math.floor(steps * 0.44)) {
        const dir = d.leafDir;
        ctx.fillStyle = theme.stemDark;
        ctx.fillRect(sx + dir, sy, 1, 1);
        ctx.fillStyle = theme.stemLight;
        ctx.fillRect(sx + dir * 2, sy - 1, 1, 1);
        ctx.fillRect(sx + dir * 3, sy - 1, 1, 1);
        if (d.size === 'large') {
          ctx.fillStyle = theme.stemMid;
          ctx.fillRect(sx + dir * 2, sy, 1, 1);
          ctx.fillRect(sx + dir * 4, sy - 2, 1, 1);
        }
      }
      if (d.size === 'large' && s === Math.floor(steps * 0.65)) {
        const dir = -d.leafDir;
        ctx.fillStyle = theme.stemMid;
        ctx.fillRect(sx + dir, sy, 1, 1);
        ctx.fillStyle = theme.stemLight;
        ctx.fillRect(sx + dir * 2, sy - 1, 1, 1);
        ctx.fillRect(sx + dir * 3, sy - 2, 1, 1);
      }
    }

    // 2. Pick appropriate sprite frame based on wind tilt
    let sprite;
    if (d.size === 'bud') {
      sprite = DAISY_BUD;
    } else if (d.size === 'small') {
      sprite = DAISY_SMALL;
    } else if (d.size === 'medium') {
      sprite = totalBend > 0.72 ? DAISY_MED_TILT : DAISY_MED_UPRIGHT;
    } else {
      sprite =
        totalBend > 1.1
          ? DAISY_LARGE_GUST
          : totalBend > 0.55
            ? DAISY_LARGE_TILT
            : DAISY_LARGE_UPRIGHT;
    }

    const spriteH = sprite.length;
    const spriteW = sprite[0].length;
    const ox = tipX - Math.floor(spriteW / 2);
    const oy = tipY - Math.floor(spriteH / 2);

    // Draw flower sprite pixel-by-pixel using current theme palette
    for (let r = 0; r < spriteH; r++) {
      const row = sprite[r];
      for (let c = 0; c < spriteW; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        let color;
        switch (ch) {
          case 'o': color = theme.petalOutline; break;
          case 's': color = theme.petalShadow; break;
          case 'm': color = theme.petalMid; break;
          case 'b': color = theme.petalBright; break;
          case 'k': color = theme.centerOutline; break;
          case 'd': color = theme.centerDark; break;
          case 'y': color = theme.centerMid; break;
          case 'h': color = theme.centerHighlight; break;
          default: continue;
        }
        ctx.fillStyle = color;
        ctx.fillRect(ox + c, oy + r, 1, 1);
      }
    }
  }

  function drawBee(bee) {
    const bx = Math.round(bee.x);
    const by = Math.round(bee.y + Math.sin(state.time * 5 + bee.phase) * 2.5);
    const wingUp = Math.floor(state.time * 16 + bee.phase) % 2 === 0;
    // Wings
    ctx.fillStyle = '#E0F2FE';
    ctx.fillRect(bx + 1, wingUp ? by - 2 : by - 1, 2, 1);
    // Body (black/gold stripes)
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(bx, by, 1, 2);
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(bx + 1, by, 1, 2);
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(bx + 2, by, 1, 2);
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(bx + 3, by, 1, 1);
  }

  // ---------------------------------------------------------------------------
  // Update & Render Loop
  // ---------------------------------------------------------------------------
  function stepSimulation(dt) {
    const preset = WIND_PRESETS[state.windMode];
    state.time += dt;

    // Pointer wind wake decay
    if (state.pointer.decay > 0.005) {
      state.pointer.decay *= Math.pow(0.08, dt);
    } else {
      state.pointer.decay = 0;
    }

    // Grow newly planted daisies
    for (let i = 0; i < daisies.length; i++) {
      if (daisies[i].grow < 1) {
        daisies[i].grow = Math.min(1, daisies[i].grow + dt * 2.8);
      }
    }

    // Drift clouds gently
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      c.x += c.speed * (0.45 + preset.strength * 0.55) * dt;
      if (c.x > state.w + 8) {
        c.x = -26;
      }
    }

    // Floating daisy petals & pollen riding the wind
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      const wLocal = sampleWind(p.x, 1.0);
      p.x += (p.vx * preset.strength + wLocal * 12) * dt;
      p.y += (p.vy + Math.sin(state.time * 3.2 + p.phase) * 9) * dt;
      if (p.vy < 4) p.vy += dt * 14;
      if (p.x > state.w + 4 || p.y > state.h + 4 || p.y < -8) {
        p.x = -3;
        p.y = state.h * (0.3 + Math.random() * 0.62);
        p.vy = -2 + Math.random() * 7;
      }
    }

    // Wind ribbon wisps
    for (let i = 0; i < windWisps.length; i++) {
      const wisp = windWisps[i];
      wisp.x += wisp.speed * preset.strength * dt;
      wisp.life += dt * 0.45;
      if (wisp.x > state.w + 20 || wisp.life > 1.6) {
        wisp.x = -20 - Math.random() * 40;
        wisp.y = Math.floor(state.h * 0.28 + Math.random() * state.h * 0.52);
        wisp.life = 0;
      }
    }

    // Bees
    for (let i = 0; i < bees.length; i++) {
      const bee = bees[i];
      bee.x += (bee.vx + preset.strength * 4) * dt;
      if (bee.x > state.w + 10) {
        bee.x = -10;
        bee.y = state.h * (0.56 + Math.random() * 0.25);
      }
    }

    // Fireflies (Dusk)
    for (let i = 0; i < fireflies.length; i++) {
      const f = fireflies[i];
      f.x += (Math.sin(state.time * 0.8 + f.phase) * f.drift + preset.strength * 2.5) * dt;
      f.y += Math.cos(state.time * 1.1 + f.phase) * 2.5 * dt;
      if (f.x > state.w + 4) f.x = -2;
      if (f.x < -4) f.x = state.w + 2;
    }
  }

  function renderFrame() {
    const theme = THEMES[state.themeName];
    const w = state.w;
    const h = state.h;

    ctx.imageSmoothingEnabled = false;

    // 1. Blit pre-rendered sky + dithered hills
    if (skyBuffer) {
      ctx.drawImage(skyBuffer, 0, 0);
    }

    // 2. Twinkling pixel stars (Dusk only)
    if (theme.hasStars) {
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = Math.sin(state.time * 2.4 + s.phase);
        if (twinkle > -0.35) {
          ctx.fillStyle = s.bright && twinkle > 0.45 ? '#FEF9C3' : '#CBD5E1';
          ctx.fillRect(s.x, s.y, 1, 1);
        }
      }
    }

    // 3. Drifting pixel clouds
    for (let i = 0; i < clouds.length; i++) {
      drawCloud(clouds[i], theme);
    }

    // 4. Wind ribbons high in the breeze
    ctx.fillStyle = theme.windWisp;
    for (let i = 0; i < windWisps.length; i++) {
      const wisp = windWisps[i];
      const wx = Math.floor(wisp.x);
      const wy = Math.floor(wisp.y + Math.sin(state.time * 3 + wisp.phase) * 2);
      const alpha = Math.sin(Math.min(1, wisp.life) * Math.PI);
      if (alpha > 0.25) {
        const seg = Math.max(3, Math.floor(wisp.len * alpha));
        ctx.fillRect(wx, wy, seg, 1);
        if (seg > 6) {
          ctx.fillRect(wx + seg - 2, wy - 1, 2, 1);
        }
      }
    }

    // 5. Layered Meadow: Back Grass -> Far Daisies -> Mid Grass -> Mid Daisies -> Front Grass -> Hero Daisies
    drawGrassLayer(0, theme);
    for (let i = 0; i < daisies.length; i++) {
      if (daisies[i].layer === 0) drawDaisy(daisies[i], theme);
    }

    drawGrassLayer(1, theme);
    for (let i = 0; i < daisies.length; i++) {
      if (daisies[i].layer === 1) drawDaisy(daisies[i], theme);
    }

    drawGrassLayer(2, theme);
    for (let i = 0; i < daisies.length; i++) {
      if (daisies[i].layer === 2) drawDaisy(daisies[i], theme);
    }

    // 6. Bees (day/golden) or Fireflies (dusk)
    if (theme.hasFireflies) {
      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        const pulse = Math.sin(state.time * 3.2 + f.phase);
        if (pulse > -0.1) {
          const fx = Math.round(f.x);
          const fy = Math.round(f.y);
          ctx.fillStyle = 'rgba(250, 204, 21, 0.32)';
          ctx.fillRect(fx - 1, fy - 1, 3, 3);
          ctx.fillStyle = '#FEF08A';
          ctx.fillRect(fx, fy, 1, 1);
        }
      }
    } else {
      for (let i = 0; i < bees.length; i++) {
        drawBee(bees[i]);
      }
    }

    // 7. Drifting daisy petals & pollen motes
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      ctx.fillStyle = theme.petalParticle[p.colorIdx];
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, 1);
    }
  }

  // ---------------------------------------------------------------------------
  // Resize & RAF Lifecycle
  // ---------------------------------------------------------------------------
  function handleResize() {
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(320, rect.width || window.innerWidth);
    const cssH = Math.max(240, rect.height || window.innerHeight);

    // Choose crisp integer pixel scale so pixel art feels chunky and authentic on all screens
    state.pixelScale = cssW < 640 ? 3 : cssW < 1200 ? 4 : 5;
    state.w = Math.max(120, Math.ceil(cssW / state.pixelScale));
    state.h = Math.max(96, Math.ceil(cssH / state.pixelScale));

    canvas.width = state.w;
    canvas.height = state.h;
    ctx.imageSmoothingEnabled = false;

    rebuildBackdrop();
    populateScene();
    renderFrame();
  }

  let rafId = null;
  let lastTs = 0;

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (!state.paused && state.isVisible && !state.isTabHidden) {
      stepSimulation(dt);
      renderFrame();
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId !== null) return;
    lastTs = 0;
    rafId = window.requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------------------
  // Pointer Interaction (Breeze Ripple + Plant a Daisy)
  // ---------------------------------------------------------------------------
  let lastPointerX = null;

  function toPixelCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * state.w,
      y: ((clientY - rect.top) / rect.height) * state.h,
    };
  }

  window.addEventListener('pointermove', (e) => {
    const pt = toPixelCoords(e.clientX, e.clientY);
    if (lastPointerX !== null) {
      const dx = pt.x - lastPointerX;
      state.pointer.vx = Math.max(-2.5, Math.min(2.5, dx * 0.22));
      state.pointer.decay = 1;
    }
    state.pointer.x = pt.x;
    state.pointer.y = pt.y;
    lastPointerX = pt.x;
  }, { passive: true });

  canvas.addEventListener('click', (e) => {
    const pt = toPixelCoords(e.clientX, e.clientY);
    plantDaisyAt(pt.x, pt.y);
  });

  // Also allow hero-stage background clicks to plant a daisy when clicking empty meadow space
  const heroStage = document.getElementById('hero');
  if (heroStage) {
    heroStage.addEventListener('click', (e) => {
      if (e.target.closest('a, button, input, .hero-card, .meadow-hud, .site-nav')) return;
      const pt = toPixelCoords(e.clientX, e.clientY);
      plantDaisyAt(pt.x, pt.y);
    });
  }

  // Pause when browser tab hidden or hero scrolled offscreen
  document.addEventListener('visibilitychange', () => {
    state.isTabHidden = document.hidden;
    if (!state.isTabHidden) lastTs = 0;
  });

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        state.isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.02 }
    );
    obs.observe(canvas);
  }

  // ---------------------------------------------------------------------------
  // HUD Control Wiring (Exposed API for buttons in index.html)
  // ---------------------------------------------------------------------------
  function syncUI() {
    document.documentElement.setAttribute('data-sky', state.themeName);

    document.querySelectorAll('[data-wind-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-wind-btn') === state.windMode;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-active', active);
    });

    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-theme-btn') === state.themeName;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-active', active);
    });

    const toggleBtn = document.getElementById('toggle-motion-btn');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(state.paused));
      const label = toggleBtn.querySelector('.btn-label');
      if (label) label.textContent = state.paused ? 'Play Wind' : 'Pause Wind';
      const pauseIcon = toggleBtn.querySelector('.icon-pause');
      const playIcon = toggleBtn.querySelector('.icon-play');
      if (pauseIcon && playIcon) {
        pauseIcon.hidden = state.paused;
        playIcon.hidden = !state.paused;
      }
    }

    const readout = document.getElementById('wind-readout');
    if (readout) {
      readout.textContent = state.paused ? 'Still Air' : WIND_PRESETS[state.windMode].label;
    }
  }

  document.querySelectorAll('[data-wind-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-wind-btn');
      if (WIND_PRESETS[mode]) {
        state.windMode = mode;
        if (state.paused) {
          state.paused = false;
        }
        syncUI();
      }
    });
  });

  document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTheme = btn.getAttribute('data-theme-btn');
      if (THEMES[nextTheme]) {
        state.themeName = nextTheme;
        rebuildBackdrop();
        renderFrame();
        syncUI();
      }
    });
  });

  const toggleBtn = document.getElementById('toggle-motion-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      state.paused = !state.paused;
      lastTs = 0;
      syncUI();
    });
  }

  const plantBtn = document.getElementById('plant-daisy-btn');
  if (plantBtn) {
    plantBtn.addEventListener('click', () => {
      const rx = state.w * (0.12 + Math.random() * 0.76);
      const ry = state.h * (0.72 + Math.random() * 0.25);
      plantDaisyAt(rx, ry);
    });
  }

  // Wait for layout, initialize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, 120);
  });

  handleResize();
  syncUI();
  startLoop();
})();
