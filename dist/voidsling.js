"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/config.ts
  var config_exports = {};
  __export(config_exports, {
    BURST: () => BURST,
    COMET: () => COMET,
    FIXED_SEED: () => FIXED_SEED,
    FONTS: () => FONTS,
    HULL: () => HULL,
    ORBIT: () => ORBIT,
    PALETTE: () => PALETTE,
    SAVE_STATE: () => SAVE_STATE,
    SCORE_BREAKDOWN: () => SCORE_BREAKDOWN,
    SLING: () => SLING,
    VIEW: () => VIEW,
    WAVE_NAMES: () => WAVE_NAMES
  });
  var VIEW, SAVE_STATE, SCORE_BREAKDOWN, WAVE_NAMES, PALETTE, FONTS, COMET, SLING, BURST, ORBIT, HULL, FIXED_SEED;
  var init_config = __esm({
    "src/config.ts"() {
      "use strict";
      VIEW = {
        width: 1280,
        height: 720
      };
      SAVE_STATE = {
        wave: 7,
        waveName: "STARFALL",
        score: 14260,
        best: 14260,
        runs: 19,
        lives: 3,
        shards: 12,
        hull: 78,
        hullMax: 100,
        multiplier: 8,
        waveTimer: 47,
        waveDuration: 60,
        bossHp: 3,
        bossHpMax: 5,
        maxChain: 8
      };
      SCORE_BREAKDOWN = [
        { label: "STAR SHARDS", value: 4480 },
        { label: "SLINGSHOT CHAIN", value: 3920 },
        { label: "WAVE CLEARS", value: 2250 },
        { label: "ROCK BURSTS", value: 1610 },
        { label: "ORBIT HARVESTS", value: 1200 },
        { label: "BOSS DAMAGE", value: 800 }
      ];
      WAVE_NAMES = [
        "DRIFT",
        "SHOWER",
        "THE KING",
        "CROSSWIND",
        "ROCK STORM",
        "FLARE RUN",
        "STARFALL",
        "THE KING RETURNS",
        "DAWN"
      ];
      PALETTE = {
        void: "#09050c",
        ink: "#170a14",
        plum: "#33122e",
        wine: "#5c1a35",
        rust: "#a63a22",
        ember: "#ff7832",
        amber: "#ffb345",
        gold: "#ffd477",
        cream: "#fff2dc",
        rose: "#ff5677",
        pink: "#ff9ab8",
        magenta: "#d64dff",
        jade: "#79f0c8",
        ice: "#a8e2ff",
        coal: "#1d0f18"
      };
      FONTS = {
        display: 'Georgia, "Palatino Linotype", "Book Antiqua", serif',
        ui: '"Trebuchet MS", "Segoe UI", Tahoma, sans-serif',
        mono: '"Lucida Console", "Courier New", monospace'
      };
      COMET = {
        radius: 9,
        turnRate: 3.55,
        // rad / s
        thrust: 332,
        // px / s^2
        drag: 0.36,
        // per second
        maxSpeed: 760,
        reverseThrust: 150,
        respawnInvuln: 2.4
      };
      SLING = {
        bandStart: 1.06,
        // × planet radius — touching below the band is fatal
        bandOuter: 1.78,
        speedGain: 430,
        // extra px/s at the razor edge of the ring
        baseScore: 90,
        chainLife: 5.4,
        maxMultiplier: 16
      };
      BURST = {
        cost: 10,
        radius: 210,
        rockScore: 60,
        bossRange: 300
      };
      ORBIT = {
        cost: 5,
        duration: 2.4,
        harvest: 20,
        range: 340
      };
      HULL = {
        rockDamage: 24,
        flareDamage: 40,
        bossScrape: 18,
        shardRepair: 0.7,
        max: 100
      };
      FIXED_SEED = 1592595494;
    }
  });

  // src/input.ts
  var input_exports = {};
  __export(input_exports, {
    clearInput: () => clearInput,
    installInput: () => installInput,
    readInput: () => readInput
  });
  function token(e) {
    return e.code || e.key;
  }
  function actionFor(code) {
    switch (code) {
      case "KeyB":
        return "burst";
      case "KeyO":
        return "orbit";
      case "KeyR":
        return "restart";
      case "Digit1":
      case "Numpad1":
        return "pick1";
      case "Digit2":
      case "Numpad2":
        return "pick2";
      case "Digit3":
      case "Numpad3":
        return "pick3";
      case "Space":
      case "Enter":
        return "start";
      default:
        return null;
    }
  }
  function installInput(target = window) {
    target.addEventListener("keydown", (event) => {
      const code = token(event);
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(code)) {
        event.preventDefault();
      }
      if (!DOWN.has(code)) {
        const action = actionFor(code);
        if (action) PRESSED.push(action);
      }
      DOWN.add(code);
    });
    target.addEventListener("keyup", (event) => {
      DOWN.delete(token(event));
    });
    target.addEventListener("blur", () => DOWN.clear());
  }
  function readInput() {
    const up = DOWN.has("ArrowUp") || DOWN.has("KeyW");
    const down = DOWN.has("ArrowDown") || DOWN.has("KeyS");
    const left = DOWN.has("ArrowLeft") || DOWN.has("KeyA");
    const right = DOWN.has("ArrowRight") || DOWN.has("KeyD");
    const actions = PRESSED.splice(0, PRESSED.length);
    return {
      thrust: (up ? 1 : 0) + (down ? -1 : 0),
      turn: (right ? 1 : 0) + (left ? -1 : 0),
      actions
    };
  }
  function clearInput() {
    PRESSED.length = 0;
  }
  var DOWN, PRESSED;
  var init_input = __esm({
    "src/input.ts"() {
      "use strict";
      DOWN = /* @__PURE__ */ new Set();
      PRESSED = [];
    }
  });

  // src/rng.ts
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function next() {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hashSeed(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  var Rand;
  var init_rng = __esm({
    "src/rng.ts"() {
      "use strict";
      Rand = class {
        constructor(seed) {
          this.next = mulberry32(typeof seed === "string" ? hashSeed(seed) : seed >>> 0);
        }
        float() {
          return this.next();
        }
        range(min, max) {
          return min + (max - min) * this.next();
        }
        int(min, max) {
          return Math.floor(this.range(min, max + 1));
        }
        chance(p) {
          return this.next() < p;
        }
        sign() {
          return this.next() < 0.5 ? -1 : 1;
        }
        pick(items) {
          return items[Math.floor(this.next() * items.length) % items.length];
        }
        shuffled(items) {
          const out = items.slice();
          for (let i = out.length - 1; i > 0; i--) {
            const j = Math.floor(this.next() * (i + 1));
            [out[i], out[j]] = [out[j], out[i]];
          }
          return out;
        }
        gauss(mean = 0, sd = 1) {
          const u = Math.max(1e-6, this.next());
          const v = this.next();
          return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(Math.PI * 2 * v);
        }
      };
    }
  });

  // src/planets.ts
  function createPlanetsForWave(wave, seed) {
    const layout = LAYOUTS[(wave - 1) % LAYOUTS.length];
    const rand = new Rand(seed ^ wave * 7919);
    return layout.map((p, index) => {
      const moons = [];
      if (p.r > 60 && rand.chance(0.75)) {
        moons.push({
          dist: p.r * rand.range(1.9, 2.6),
          size: p.r * rand.range(0.1, 0.18),
          angle: rand.range(0, Math.PI * 2),
          speed: rand.range(0.04, 0.14) * rand.sign(),
          hue: p.hue + rand.range(-16, 22)
        });
      }
      if (p.r > 80 && rand.chance(0.6)) {
        moons.push({
          dist: p.r * rand.range(2.7, 3.4),
          size: p.r * rand.range(0.06, 0.1),
          angle: rand.range(0, Math.PI * 2),
          speed: rand.range(0.08, 0.2) * rand.sign(),
          hue: p.hue + rand.range(30, 70)
        });
      }
      return {
        id: index,
        name: p.name,
        x: p.x,
        y: p.y,
        r: p.r,
        mass: 0.09 * p.r * p.r,
        hue: p.hue,
        seed: Math.floor(rand.range(0, 268435455)),
        ring: p.ring,
        ringTilt: p.tilt,
        ringInner: p.r * rand.range(1.32, 1.44),
        ringOuter: p.r * rand.range(1.78, 1.95),
        ringHue: p.hue + rand.range(10, 34),
        spin: rand.range(0.02, 0.07) * rand.sign(),
        moons,
        lastSling: -99
      };
    });
  }
  function gravityAt(x, y, planets, scale = 1) {
    let ax = 0;
    let ay = 0;
    let closest = null;
    let closestDist = Infinity;
    for (const p of planets) {
      const dx = p.x - x;
      const dy = p.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist < closestDist) {
        closestDist = dist;
        closest = p;
      }
      const soft = Math.max(dist, p.r * 0.9);
      const pull = 5200 * p.mass / (soft * soft) * scale;
      ax += dx / (dist || 1) * pull;
      ay += dy / (dist || 1) * pull;
    }
    return { ax, ay, closest, closestDist };
  }
  function trySlingshot(state, comet, planets, dt) {
    let best = null;
    for (const p of planets) {
      const dx = comet.x - p.x;
      const dy = comet.y - p.y;
      const dist = Math.hypot(dx, dy);
      const inner = p.r * SLING.bandStart;
      const outer = p.r * (SLING.bandStart + (SLING.bandOuter - SLING.bandStart) * (1 + state.slingBonus * 0.9));
      if (dist < inner || dist > outer) continue;
      if (state.time - p.lastSling < 1.1) continue;
      const closeness = 1 - (dist - inner) / Math.max(1, outer - inner);
      const speed = Math.hypot(comet.vx, comet.vy);
      const heading = speed > 20 ? Math.atan2(comet.vy, comet.vx) : Math.atan2(dy, dx) + Math.PI / 2;
      const gain = SLING.speedGain * (0.35 + closeness * 0.8) * (1 + state.slingBonus * 0.35);
      comet.vx += Math.cos(heading) * gain * dt * 2.4;
      comet.vy += Math.sin(heading) * gain * dt * 2.4;
      const cap = 760 + closeness * 210;
      const newSpeed = Math.hypot(comet.vx, comet.vy);
      if (newSpeed > cap) {
        comet.vx = comet.vx / newSpeed * cap;
        comet.vy = comet.vy / newSpeed * cap;
      }
      p.lastSling = state.time;
      const result = { planet: p, closeness, gain };
      if (!best || closeness > best.closeness) best = result;
    }
    return best;
  }
  function nearestPlanet(planets, x, y) {
    let best = null;
    let bestDist = Infinity;
    for (const p of planets) {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bestDist) {
        bestDist = d;
        best = p;
      }
    }
    return best;
  }
  var LAYOUTS;
  var init_planets = __esm({
    "src/planets.ts"() {
      "use strict";
      init_config();
      init_rng();
      LAYOUTS = [
        // 1 DRIFT
        [
          { name: "ORIN-4", x: 300, y: 468, r: 92, hue: 26, ring: true, tilt: -0.34 },
          { name: "VESPER", x: 1e3, y: 322, r: 52, hue: 338, ring: true, tilt: 0.42 },
          { name: "CINDER", x: 790, y: 606, r: 30, hue: 48, ring: false, tilt: 0 }
        ],
        // 2 SHOWER
        [
          { name: "ASH-9", x: 402, y: 238, r: 62, hue: 14, ring: true, tilt: 0.5 },
          { name: "MORROW", x: 912, y: 516, r: 78, hue: 292, ring: true, tilt: -0.42 },
          { name: "PELL", x: 1040, y: 176, r: 26, hue: 42, ring: false, tilt: 0 }
        ],
        // 3 THE KING
        [
          { name: "HALCYON", x: 250, y: 536, r: 72, hue: 352, ring: true, tilt: 0.38 },
          { name: "VESPER", x: 1040, y: 512, r: 50, hue: 338, ring: true, tilt: -0.52 },
          { name: "CINDER", x: 300, y: 210, r: 28, hue: 48, ring: false, tilt: 0 }
        ],
        // 4 CROSSWIND
        [
          { name: "ORIN-4", x: 986, y: 430, r: 88, hue: 26, ring: true, tilt: -0.38 },
          { name: "CINDER", x: 300, y: 248, r: 42, hue: 48, ring: false, tilt: 0 },
          { name: "PELL", x: 610, y: 622, r: 28, hue: 20, ring: false, tilt: 0 }
        ],
        // 5 ROCK STORM
        [
          { name: "ASH-9", x: 232, y: 330, r: 58, hue: 14, ring: false, tilt: 0 },
          { name: "MORROW", x: 1040, y: 288, r: 64, hue: 292, ring: true, tilt: 0.46 },
          { name: "HALCYON", x: 786, y: 602, r: 44, hue: 352, ring: false, tilt: 0 }
        ],
        // 6 FLARE RUN
        [
          { name: "ORIN-4", x: 318, y: 300, r: 84, hue: 26, ring: true, tilt: 0.36 },
          { name: "VESPER", x: 998, y: 470, r: 58, hue: 338, ring: true, tilt: -0.44 },
          { name: "CINDER", x: 700, y: 170, r: 26, hue: 48, ring: false, tilt: 0 }
        ],
        // 7 STARFALL
        [
          { name: "ORIN-4", x: 300, y: 455, r: 96, hue: 26, ring: true, tilt: -0.34 },
          { name: "VESPER", x: 995, y: 320, r: 54, hue: 338, ring: true, tilt: 0.42 },
          { name: "CINDER", x: 800, y: 610, r: 32, hue: 48, ring: false, tilt: 0 }
        ],
        // 8 THE KING RETURNS
        [
          { name: "HALCYON", x: 262, y: 482, r: 72, hue: 352, ring: true, tilt: 0.36 },
          { name: "ASH-9", x: 1012, y: 468, r: 64, hue: 14, ring: true, tilt: -0.4 },
          { name: "PELL", x: 760, y: 620, r: 28, hue: 42, ring: false, tilt: 0 }
        ],
        // 9 DAWN
        [
          { name: "ORIN-4", x: 282, y: 324, r: 90, hue: 26, ring: true, tilt: 0.34 },
          { name: "MORROW", x: 1e3, y: 424, r: 80, hue: 292, ring: true, tilt: -0.46 },
          { name: "CINDER", x: 640, y: 612, r: 34, hue: 48, ring: false, tilt: 0 }
        ]
      ];
    }
  });

  // src/state.ts
  var state_exports = {};
  __export(state_exports, {
    COMET_RADIUS: () => COMET_RADIUS,
    addScore: () => addScore,
    chainUp: () => chainUp,
    createLiveGame: () => createLiveGame,
    floatText: () => floatText,
    formatClock: () => formatClock,
    formatNum: () => formatNum,
    freshComet: () => freshComet,
    makePlanets: () => makePlanets,
    markBossSlain: () => markBossSlain,
    newCometAt: () => newCometAt,
    sparkBurst: () => sparkBurst,
    syncSaveForScreenshot: () => syncSaveForScreenshot,
    toast: () => toast
  });
  function formatNum(value) {
    const rounded = Math.max(0, Math.round(value));
    const digits = String(rounded);
    let out = "";
    for (let i = 0; i < digits.length; i++) {
      if (i > 0 && (digits.length - i) % 3 === 0) out += ",";
      out += digits[i];
    }
    return out;
  }
  function formatClock(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }
  function addScore(state, amount) {
    state.score += Math.max(0, Math.round(amount));
    if (state.score > state.best) state.best = state.score;
  }
  function toast(state, text, tone = "gold") {
    state.toasts.unshift({ text, age: 0, life: 2.6, tone });
    if (state.toasts.length > 3) state.toasts.length = 3;
  }
  function floatText(state, x, y, text, color = "#ffd477", glow = "rgba(255,120,50,0.85)", size = 20) {
    state.floats.push({
      x,
      y,
      vy: -30,
      text,
      age: 0,
      life: 1.15,
      size,
      color,
      glow
    });
  }
  function sparkBurst(state, x, y, count, hue, power = 130) {
    const r = state.rand;
    for (let i = 0; i < count; i++) {
      const angle = r.range(0, Math.PI * 2);
      const speed = r.range(power * 0.2, power);
      state.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        age: 0,
        life: r.range(0.25, 0.8),
        size: r.range(0.8, 2.8),
        hue
      });
    }
  }
  function makePlanets(wave, seed) {
    return createPlanetsForWave(wave, seed);
  }
  function freshComet(x, y, angle = 0) {
    return {
      x,
      y,
      vx: Math.cos(angle) * 90,
      vy: Math.sin(angle) * 90,
      angle,
      alive: true,
      thrusting: false,
      trail: []
    };
  }
  function createLiveGame(seed, runs = 19, best = SAVE_STATE.best) {
    const rand = new Rand(seed);
    const state = {
      mode: "playing",
      time: 0,
      seed,
      rand,
      wave: 1,
      waveName: WAVE_NAMES[0],
      waveTimer: 40,
      waveDuration: 40,
      score: 0,
      best,
      runs,
      lives: 3,
      shards: 6,
      hull: HULL.max,
      hullMax: HULL.max,
      multiplier: 1,
      maxChain: 1,
      chainTimer: 0,
      chainLife: SLING.chainLife,
      slingBonus: 0,
      shardValue: 20,
      freeBursts: 1,
      pendingHarvest: 0,
      comet: freshComet(VIEW_CENTER_X, VIEW_CENTER_Y, -Math.PI / 2),
      planets: makePlanets(1, seed),
      shardsOnField: [],
      rocks: [],
      flares: [],
      boss: null,
      bursts: [],
      sparks: [],
      floats: [],
      toasts: [],
      orbit: null,
      invuln: 1.8,
      shake: 0,
      flash: 0,
      hitFlash: 0,
      slingFlash: null,
      deathReason: "",
      bossSlain: false,
      bossSlainName: "",
      upgrades: [],
      staged: false,
      stats: { shards: 0, sling: 0, waves: 0, bursts: 0, orbit: 0, boss: 0 },
      spawnClock: { rock: 0.6, shard: 0.2, flare: 1.2 },
      wind: 0,
      kingLoom: 0,
      pickChoices: [],
      timeOfDay: 0
    };
    return state;
  }
  function markBossSlain(state) {
    state.bossSlain = true;
    state.bossSlainName = "THE VOID KING";
  }
  function chainUp(state, amount = 1) {
    state.multiplier = Math.min(SLING.maxMultiplier, state.multiplier + amount);
    state.maxChain = Math.max(state.maxChain, state.multiplier);
    state.chainTimer = state.chainLife;
  }
  function syncSaveForScreenshot(state) {
    state.wave = SAVE_STATE.wave;
    state.waveName = SAVE_STATE.waveName;
    state.score = SAVE_STATE.score;
    state.best = SAVE_STATE.best;
    state.runs = SAVE_STATE.runs;
    state.lives = SAVE_STATE.lives;
    state.shards = SAVE_STATE.shards;
    state.hull = SAVE_STATE.hull;
    state.hullMax = SAVE_STATE.hullMax;
    state.multiplier = SAVE_STATE.multiplier;
    state.maxChain = SAVE_STATE.maxChain;
    state.waveTimer = SAVE_STATE.waveTimer;
    state.waveDuration = SAVE_STATE.waveDuration;
  }
  function newCometAt(x, y, angle) {
    const c = freshComet(x, y, angle);
    c.trail = [];
    return c;
  }
  var VIEW_CENTER_X, VIEW_CENTER_Y, COMET_RADIUS;
  var init_state = __esm({
    "src/state.ts"() {
      "use strict";
      init_config();
      init_planets();
      init_rng();
      VIEW_CENTER_X = 640;
      VIEW_CENTER_Y = 390;
      COMET_RADIUS = COMET.radius;
    }
  });

  // src/upgrades.ts
  function upgradeById(id) {
    return UPGRADES.find((u) => u.id === id) ?? UPGRADES[0];
  }
  function rollUpgrades(rand, count = 3) {
    return rand.shuffled(UPGRADES.map((u) => u.id)).slice(0, count);
  }
  function applyUpgrade(state, id) {
    const def = upgradeById(id);
    def.apply(state);
    state.upgrades.push(def.title);
  }
  var UPGRADES;
  var init_upgrades = __esm({
    "src/upgrades.ts"() {
      "use strict";
      UPGRADES = [
        {
          id: "wider",
          title: "WIDER SLINGSHOT",
          kicker: "GRAVITY RING +45%",
          detail: "The catch band grows. More room to thread the needle, same razor payoff.",
          glyph: "sling",
          tone: "#ffd477",
          apply: (state) => {
            state.slingBonus += 0.45;
          }
        },
        {
          id: "burst",
          title: "+1 BURST",
          kicker: "FREE DETONATION",
          detail: "One burst on the house. Clears void rock, cracks the event horizon.",
          glyph: "burst",
          tone: "#ff8a63",
          apply: (state) => {
            state.freeBursts += 1;
          }
        },
        {
          id: "hull",
          title: "STRONGER HULL",
          kicker: `HULL MAX +20`,
          detail: "Weld another plate to EMBER. Repairs 28 hull the moment you take it.",
          glyph: "hull",
          tone: "#79f0c8",
          apply: (state) => {
            state.hullMax += 20;
            state.hull = Math.min(state.hullMax, state.hull + 28);
          }
        },
        {
          id: "life",
          title: "+1 LIFE",
          kicker: "ANOTHER EMBER",
          detail: "The system can burn one more of you. It usually does.",
          glyph: "life",
          tone: "#ff9ab8",
          apply: (state) => {
            state.lives += 1;
          }
        },
        {
          id: "chain",
          title: "LONGER CHAIN",
          kicker: "CHAIN +1.6s",
          detail: "Your multiplier cools slower between passes. Stay hot, stay close.",
          glyph: "chain",
          tone: "#ffb345",
          apply: (state) => {
            state.chainLife += 1.6;
            state.chainTimer = state.chainLife;
          }
        },
        {
          id: "shard",
          title: "FATTER SHARDS",
          kicker: "SHARD VALUE +10",
          detail: "Every crystal you swallow is worth more. HULL repair unchanged.",
          glyph: "shard",
          tone: "#ffe6a8",
          apply: (state) => {
            state.shardValue += 10;
          }
        }
      ];
    }
  });

  // src/waves.ts
  function waveSpec(wave) {
    return WAVES[Math.min(WAVES.length - 1, Math.max(0, wave - 1))];
  }
  function edgePoint(state, minCometDist = 210) {
    const rand = state.rand;
    for (let attempt = 0; attempt < 12; attempt++) {
      const side = rand.int(0, 3);
      let x = 0;
      let y = 0;
      if (side === 0) {
        x = rand.range(40, VIEW.width - 40);
        y = -30;
      } else if (side === 1) {
        x = VIEW.width + 30;
        y = rand.range(50, VIEW.height - 50);
      } else if (side === 2) {
        x = rand.range(40, VIEW.width - 40);
        y = VIEW.height + 30;
      } else {
        x = -30;
        y = rand.range(50, VIEW.height - 50);
      }
      if (Math.hypot(x - state.comet.x, y - state.comet.y) > minCometDist) return { x, y };
    }
    return { x: 30, y: 60 };
  }
  function spawnRock(state, kind = "void", at) {
    const rand = state.rand;
    const spec = waveSpec(state.wave);
    const point = at ?? edgePoint(state);
    const sizeRoll = rand.range(spec.rockSize[0], spec.rockSize[1]);
    const aim = Math.atan2(VIEW.height * 0.5 - point.y, VIEW.width * 0.5 - point.x) + rand.range(-0.35, 0.35);
    const speed = rand.range(46, 96) + state.wave * 3;
    const rock = {
      x: point.x,
      y: point.y,
      vx: Math.cos(aim) * speed + state.wind,
      vy: Math.sin(aim) * speed,
      r: sizeRoll,
      rot: rand.range(0, Math.PI * 2),
      spin: rand.range(-1.2, 1.2),
      seed: rand.int(1, 2147483647),
      kind,
      life: 18
    };
    state.rocks.push(rock);
    return rock;
  }
  function spawnShard(state, at, value = 1) {
    const rand = state.rand;
    let x = at?.x ?? 0;
    let y = at?.y ?? 0;
    if (!at) {
      const fromSky = rand.chance(0.55);
      if (fromSky) {
        x = rand.range(70, VIEW.width - 70);
        y = -18;
      } else {
        const planet = nearestPlanet(state.planets, rand.range(0, VIEW.width), rand.range(0, VIEW.height));
        if (planet && rand.chance(0.7)) {
          const angle = rand.range(0, Math.PI * 2);
          const dist = planet.r * rand.range(2.2, 3.6);
          x = planet.x + Math.cos(angle) * dist;
          y = planet.y + Math.sin(angle) * dist * 0.8;
        } else {
          x = rand.range(60, VIEW.width - 60);
          y = rand.range(80, VIEW.height - 80);
        }
      }
    }
    const shard = {
      x,
      y,
      vx: rand.range(-14, 14),
      vy: rand.range(8, 34),
      phase: rand.range(0, Math.PI * 2),
      size: rand.range(4.2, 6.4),
      value,
      magnet: false,
      age: 0
    };
    state.shardsOnField.push(shard);
    return shard;
  }
  function spawnFlare(state, countdown = 8) {
    const rand = state.rand;
    const sideRoll = rand.pick(["left", "right", "top"]);
    let x = 0;
    let y = 0;
    let angle = 0;
    if (sideRoll === "left") {
      x = 30;
      y = rand.range(180, VIEW.height - 140);
      angle = -Math.PI / 2;
    } else if (sideRoll === "right") {
      x = VIEW.width - 30;
      y = rand.range(180, VIEW.height - 140);
      angle = Math.PI / 2;
    } else {
      x = rand.range(240, VIEW.width - 240);
      y = 26;
      angle = 0;
    }
    const flare = {
      x,
      y,
      angle,
      countdown,
      total: countdown,
      phase: "charging",
      radius: 0,
      seed: rand.int(1, 2147483647),
      side: sideRoll
    };
    state.flares.push(flare);
    return flare;
  }
  function updateWaveSpawner(state, dt) {
    const spec = waveSpec(state.wave);
    const clock = state.spawnClock;
    if (spec.rockRate > 0) {
      clock.rock -= dt;
      if (clock.rock <= 0) {
        clock.rock = spec.rockRate * state.rand.range(0.7, 1.3);
        spawnRock(state);
        if (state.wave >= 5 && state.rand.chance(0.28)) spawnRock(state);
      }
    }
    clock.shard -= dt;
    if (clock.shard <= 0) {
      clock.shard = spec.shardRate * state.rand.range(0.7, 1.3);
      spawnShard(state);
      if (state.wave === 7 && state.rand.chance(0.7)) {
        spawnShard(state);
        if (state.rand.chance(0.35)) spawnShard(state);
      }
    }
    if (spec.flareRate > 0) {
      clock.flare -= dt;
      const active = state.flares.filter((f) => f.phase === "charging").length;
      if (clock.flare <= 0 && active < 2) {
        clock.flare = spec.flareRate * state.rand.range(0.85, 1.2);
        spawnFlare(state, 8);
      }
    }
  }
  var WAVES;
  var init_waves = __esm({
    "src/waves.ts"() {
      "use strict";
      init_config();
      init_planets();
      WAVES = [
        { name: WAVE_NAMES[0], duration: 38, rockRate: 1.9, rockSize: [12, 20], shardRate: 0.55, flareRate: 0, boss: "none", wind: 0, sky: 0.25 },
        { name: WAVE_NAMES[1], duration: 42, rockRate: 1.05, rockSize: [12, 22], shardRate: 0.7, flareRate: 0, boss: "none", wind: 4, sky: 0.38 },
        { name: WAVE_NAMES[2], duration: 52, rockRate: 1.7, rockSize: [12, 20], shardRate: 0.8, flareRate: 0, boss: "fight", wind: 0, sky: 0.5 },
        { name: WAVE_NAMES[3], duration: 44, rockRate: 0.95, rockSize: [12, 24], shardRate: 0.6, flareRate: 0, boss: "none", wind: 26, sky: 0.42 },
        { name: WAVE_NAMES[4], duration: 46, rockRate: 0.52, rockSize: [10, 26], shardRate: 0.85, flareRate: 0, boss: "none", wind: 0, sky: 0.55 },
        { name: WAVE_NAMES[5], duration: 44, rockRate: 1.1, rockSize: [12, 22], shardRate: 0.7, flareRate: 9.5, boss: "none", wind: 8, sky: 0.7 },
        { name: WAVE_NAMES[6], duration: 60, rockRate: 1.4, rockSize: [12, 22], shardRate: 0.26, flareRate: 13, boss: "loom", wind: 6, sky: 0.95 },
        { name: WAVE_NAMES[7], duration: 58, rockRate: 1, rockSize: [12, 24], shardRate: 0.6, flareRate: 11, boss: "fight", wind: 10, sky: 0.82 },
        { name: WAVE_NAMES[8], duration: 60, rockRate: 1.3, rockSize: [12, 22], shardRate: 0.38, flareRate: 15, boss: "none", wind: 0, sky: 1 }
      ];
    }
  });

  // src/boss.ts
  function createBoss(state, mode) {
    const hostile = mode === "fight";
    const boss = {
      x: VIEW.width * 0.5,
      y: 128,
      r: 56,
      hp: hostile ? 5 : 3,
      maxHp: 5,
      state: hostile ? "PULL" : "LOOM",
      stateTime: 0,
      stateDuration: hostile ? DURATION.PULL : DURATION.LOOM,
      hostile,
      visible: true,
      ringAngle: 0.4,
      pulse: 0,
      devourFired: false,
      defeated: false
    };
    state.boss = boss;
    return boss;
  }
  function advanceBossState(state) {
    const boss = state.boss;
    if (!boss) return;
    if (!boss.hostile) {
      boss.stateTime = 0;
      boss.stateDuration = DURATION.LOOM;
      return;
    }
    const index = CYCLE.indexOf(boss.state);
    boss.state = CYCLE[(index + 1) % CYCLE.length];
    boss.stateTime = 0;
    boss.stateDuration = DURATION[boss.state];
    boss.devourFired = false;
    if (boss.state === "DEVOUR") {
      fireDevour(state, boss);
    }
  }
  function fireDevour(state, boss) {
    boss.devourFired = true;
    const rand = state.rand;
    const count = 12;
    for (let i = 0; i < count; i++) {
      const angle = i / count * Math.PI * 2 + rand.range(-0.12, 0.12);
      const dist = boss.r * rand.range(1.9, 2.4);
      const speed = rand.range(112, 156);
      const rock = {
        x: boss.x + Math.cos(angle) * dist * 1.8,
        y: boss.y + Math.sin(angle) * dist * 0.7,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: rand.range(10, 17),
        rot: rand.range(0, Math.PI * 2),
        spin: rand.range(-2, 2),
        seed: rand.int(1, 2147483647),
        kind: "devour",
        life: 9
      };
      state.rocks.push(rock);
    }
    state.shake = Math.max(state.shake, 7);
  }
  function updateBoss(state, dt) {
    const boss = state.boss;
    if (!boss || boss.defeated) return;
    boss.pulse += dt;
    boss.ringAngle += dt * (boss.state === "SPIN" ? 1.9 : 0.32);
    boss.stateTime += dt;
    boss.x = VIEW.width * 0.5 + Math.sin(state.time * 0.23) * 54;
    boss.y = 128 + Math.sin(state.time * 0.31 + 1.2) * 9;
    if (boss.hostile) {
      const comet = state.comet;
      if (boss.state === "PULL") {
        const dx = boss.x - comet.x;
        const dy = boss.y - comet.y;
        const dist = Math.hypot(dx, dy) || 1;
        const force = 22500 / Math.max(dist * dist, 5e3);
        comet.vx += dx / dist * force * dt;
        comet.vy += dy / dist * force * dt;
      } else if (boss.state === "SPIN") {
        for (const d of devourRingPositions(boss)) {
          if (Math.hypot(d.x - comet.x, d.y - comet.y) < d.r + 10) {
            bossTouchcomet(state);
            break;
          }
        }
      } else if (boss.state === "DEVOUR") {
        for (const rock of state.rocks) {
          if (rock.kind !== "devour" || rock.life <= 0) continue;
          const dx = comet.x - rock.x;
          const dy = comet.y - rock.y;
          const dist = Math.hypot(dx, dy) || 1;
          rock.vx += dx / dist * 52 * dt;
          rock.vy += dy / dist * 52 * dt;
        }
      }
    }
    if (boss.stateTime >= boss.stateDuration) advanceBossState(state);
  }
  function bossTouchcomet(state) {
    state.hitFlash = Math.max(state.hitFlash, 0.35);
  }
  function devourRingPositions(boss) {
    const points = [];
    const count = 14;
    for (let i = 0; i < count; i++) {
      const angle = boss.ringAngle + i / count * Math.PI * 2;
      const dist = boss.r * (2.4 + 0.24 * Math.sin(angle * 3 + boss.ringAngle));
      points.push({
        x: boss.x + Math.cos(angle) * dist * 1.25,
        y: boss.y + Math.sin(angle) * dist * 0.48,
        r: 8 + i % 3 * 2,
        angle
      });
    }
    return points;
  }
  function damageBoss(state, amount, atX, atY) {
    const boss = state.boss;
    if (!boss || boss.defeated || !boss.hostile) return false;
    boss.hp = Math.max(0, boss.hp - amount);
    state.stats.boss += 240;
    addScore(state, 240);
    sparkBurst(state, atX, atY, 34, 26, 210);
    state.shake = Math.max(state.shake, 10);
    if (boss.hp <= 0) {
      boss.defeated = true;
      boss.hostile = false;
      boss.visible = false;
      markBossSlain(state);
      addScore(state, 1600);
      state.stats.boss += 1600;
      sparkBurst(state, boss.x, boss.y, 90, 40, 320);
      state.flash = Math.max(state.flash, 0.8);
    }
    return true;
  }
  var CYCLE, DURATION;
  var init_boss = __esm({
    "src/boss.ts"() {
      "use strict";
      init_config();
      init_state();
      CYCLE = ["PULL", "SPIN", "DEVOUR"];
      DURATION = {
        PULL: 4.2,
        SPIN: 4,
        DEVOUR: 3.4,
        LOOM: 5
      };
    }
  });

  // src/update.ts
  var update_exports = {};
  __export(update_exports, {
    __updateInternals: () => __updateInternals,
    beginWave: () => beginWave,
    chooseUpgrade: () => chooseUpgrade,
    debugOrbitAround: () => debugOrbitAround,
    killComet: () => killComet,
    restartRun: () => restartRun,
    stepGame: () => stepGame
  });
  function stepGame(state, dt, input) {
    state.time += dt;
    burstCooldown = Math.max(0, burstCooldown - dt);
    orbitCooldown = Math.max(0, orbitCooldown - dt);
    state.shake = Math.max(0, state.shake - dt * 30);
    state.flash = Math.max(0, state.flash - dt * 2.4);
    state.hitFlash = Math.max(0, state.hitFlash - dt * 3.2);
    updateEffects(state, dt);
    for (const action of input.actions) {
      if (action === "restart") {
        restartRun(state);
        return;
      }
      if (state.mode === "pick") {
        if (action === "pick1") chooseUpgrade(state, 0);
        if (action === "pick2") chooseUpgrade(state, 1);
        if (action === "pick3") chooseUpgrade(state, 2);
        continue;
      }
      if (state.mode !== "playing") continue;
      if (action === "burst") doBurst(state);
      if (action === "orbit") doOrbitLock(state);
    }
    if (state.mode !== "playing") return;
    simulateComet(state, dt, input);
    if (state.mode !== "playing") return;
    updateOrbit(state, dt);
    updateShards(state, dt);
    updateRocks(state, dt);
    updateFlares(state, dt);
    updateBoss(state, dt);
    collide(state, dt);
    updateTimers(state, dt);
    updateWaveSpawner(state, dt);
    state.chainTimer = Math.max(0, state.chainTimer - dt);
    if (state.chainTimer <= 0 && state.multiplier > 1) {
      state.multiplier = 1;
    }
    if (state.waveTimer <= 0 && state.mode === "playing") clearWave(state);
  }
  function simulateComet(state, dt, input) {
    const c = state.comet;
    c.thrusting = false;
    if (state.orbit) return;
    c.angle += input.turn * COMET.turnRate * dt;
    const thrust = Math.max(0, input.thrust) + Math.min(0, input.thrust) * 0.55;
    if (input.thrust !== 0) {
      c.vx += Math.cos(c.angle) * COMET.thrust * thrust * dt;
      c.vy += Math.sin(c.angle) * COMET.thrust * thrust * dt;
      c.thrusting = input.thrust > 0;
    }
    const g = gravityAt(c.x, c.y, state.planets, 1 + state.wave * 0.015);
    c.vx += g.ax * dt;
    c.vy += g.ay * dt;
    c.vx += state.wind * dt * 0.55;
    const drag = Math.pow(1 - COMET.drag, dt);
    c.vx *= drag;
    c.vy *= drag;
    const speed = Math.hypot(c.vx, c.vy);
    const limit = COMET.maxSpeed + state.multiplier * 12;
    if (speed > limit) {
      c.vx = c.vx / speed * limit;
      c.vy = c.vy / speed * limit;
    }
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    const margin = 22;
    if (c.x < margin) {
      c.x = margin;
      c.vx = Math.abs(c.vx) * 0.55;
      sparkBurst(state, c.x, c.y, 8, 30, 90);
    } else if (c.x > VIEW.width - margin) {
      c.x = VIEW.width - margin;
      c.vx = -Math.abs(c.vx) * 0.55;
      sparkBurst(state, c.x, c.y, 8, 30, 90);
    }
    if (c.y < margin) {
      c.y = margin;
      c.vy = Math.abs(c.vy) * 0.55;
      sparkBurst(state, c.x, c.y, 8, 30, 90);
    } else if (c.y > VIEW.height - margin) {
      c.y = VIEW.height - margin;
      c.vy = -Math.abs(c.vy) * 0.55;
      sparkBurst(state, c.x, c.y, 8, 30, 90);
    }
    c.trail.unshift({ x: c.x, y: c.y, age: 0 });
    if (c.trail.length > 46) c.trail.length = 46;
    const sling = trySlingshot(state, c, state.planets, dt);
    if (sling) {
      chainUp(state, sling.closeness > 0.74 ? 2 : 1);
      const gained = (SLING.baseScore + SLING.baseScore * sling.closeness) * state.multiplier;
      addScore(state, gained);
      state.stats.sling += gained;
      state.slingFlash = { age: 0, x: c.x, y: c.y, multiplier: state.multiplier };
      sparkBurst(state, c.x, c.y, 26, 34, 190);
      state.shake = Math.max(state.shake, 3);
      floatText(
        state,
        c.x,
        c.y - 26,
        `+${formatNum(gained)}`,
        "#ffe6a8",
        "rgba(255,120,40,0.9)",
        17
      );
    }
    if (state.invuln > 0) state.invuln = Math.max(0, state.invuln - dt);
  }
  function updateOrbit(state, dt) {
    const lock = state.orbit;
    if (!lock) return;
    lock.timer -= dt;
    lock.angle += dt * 1.9;
    const c = state.comet;
    c.x = lock.planet.x + Math.cos(lock.angle) * lock.radius;
    c.y = lock.planet.y + Math.sin(lock.angle) * lock.radius * 0.92;
    c.angle = lock.angle + Math.PI / 2;
    c.vx = -Math.sin(lock.angle) * 150;
    c.vy = Math.cos(lock.angle) * 150;
    c.trail.unshift({ x: c.x, y: c.y, age: 0 });
    if (c.trail.length > 46) c.trail.length = 46;
    if (lock.timer <= 0) {
      state.pendingHarvest += ORBIT.harvest;
      state.orbit = null;
      state.invuln = Math.max(state.invuln, 0.7);
      toast(state, `ORBIT HARVEST BANKED \xB7 +${ORBIT.harvest} NEXT WAVE`, "jade");
      sparkBurst(state, c.x, c.y, 24, 160, 160);
    }
  }
  function updateShards(state, dt) {
    const c = state.comet;
    for (const shard of state.shardsOnField) {
      shard.age += dt;
      shard.phase += dt * 2.4;
      const dx = c.x - shard.x;
      const dy = c.y - shard.y;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < 110 && state.mode === "playing") {
        shard.magnet = true;
      }
      if (shard.magnet) {
        const pull = 520 / Math.max(dist, 30);
        shard.vx += dx / dist * pull * dt;
        shard.vy += dy / dist * pull * dt;
      }
      shard.x += shard.vx * dt;
      shard.y += shard.vy * dt;
      if (shard.x < -40 || shard.x > VIEW.width + 40 || shard.y > VIEW.height + 60) {
        shard.age = 999;
      }
      if (dist < 20 + shard.size * 0.6) {
        collectShard(state, shard);
      }
    }
    state.shardsOnField = state.shardsOnField.filter((s) => s.age < 900);
  }
  function collectShard(state, shard) {
    const value = state.shardValue * shard.value;
    addScore(state, value * state.multiplier);
    state.shards += 1;
    state.stats.shards += value * state.multiplier;
    state.hull = Math.min(state.hullMax, state.hull + HULL.shardRepair);
    state.shardsOnField = state.shardsOnField.filter((s) => s !== shard);
    sparkBurst(state, shard.x, shard.y, 7, 46, 90);
    floatText(
      state,
      shard.x,
      shard.y - 8,
      `+${formatNum(value * state.multiplier)}`,
      "#ffe9b5",
      "rgba(255,170,60,0.8)",
      14
    );
  }
  function updateRocks(state, dt) {
    for (const rock of state.rocks) {
      rock.x += rock.vx * dt;
      rock.y += rock.vy * dt;
      rock.rot += rock.spin * dt;
      if (rock.life !== void 0) rock.life -= dt;
      if (rock.x < -160 || rock.x > VIEW.width + 160 || rock.y < -160 || rock.y > VIEW.height + 160) {
        rock.life = Math.min(rock.life ?? 0, 0);
      }
    }
    state.rocks = state.rocks.filter((r) => (r.life ?? 1) > 0);
  }
  function updateFlares(state, dt) {
    for (const flare of state.flares) {
      if (flare.phase === "charging") {
        flare.countdown -= dt;
        if (flare.countdown <= 0) {
          flare.phase = "firing";
          flare.radius = 0;
          state.shake = Math.max(state.shake, 5);
        }
      } else if (flare.phase === "firing") {
        flare.radius += 860 * dt;
        if (flare.radius > 980) flare.phase = "spent";
      }
    }
    state.flares = state.flares.filter((f) => f.phase !== "spent");
  }
  function collide(state, dt) {
    const c = state.comet;
    const radius = COMET.radius;
    for (const planet of state.planets) {
      const dist = Math.hypot(c.x - planet.x, c.y - planet.y);
      if (dist < planet.r * SLING.bandStart - 3) {
        crashOnPlanet(state, planet);
        return;
      }
    }
    if (state.orbit) return;
    for (const rock of state.rocks) {
      if (Math.hypot(c.x - rock.x, c.y - rock.y) < rock.r + radius) {
        state.rocks = state.rocks.filter((r) => r !== rock);
        hurtComet(state, rock.kind === "devour" ? HULL.rockDamage + 10 : HULL.rockDamage, "VOID ROCK");
        return;
      }
    }
    for (const flare of state.flares) {
      if (flare.phase !== "firing") continue;
      const dist = Math.hypot(c.x - flare.x, c.y - flare.y);
      if (Math.abs(dist - flare.radius) < 26) {
        hurtComet(state, HULL.flareDamage, "SOLAR FLARE");
        return;
      }
    }
    const boss = state.boss;
    if (boss && boss.visible && !boss.defeated) {
      const dist = Math.hypot(c.x - boss.x, c.y - boss.y);
      if (boss.hostile && dist < boss.r * 0.94) {
        killComet(state, "EVENT HORIZON \u2014 THE VOID KING");
        return;
      }
      if (boss.hostile && boss.state === "SPIN") {
        for (const point of devourRingPositions(boss)) {
          if (Math.hypot(c.x - point.x, c.y - point.y) < point.r + radius) {
            hurtComet(state, HULL.bossScrape, "THE VOID KING'S DEBRIS RING");
            return;
          }
        }
      }
      if (Math.hypot(c.x - boss.x, c.y - boss.y) < boss.r + 9) {
        if (boss.hostile) {
          killComet(state, "EVENT HORIZON \u2014 THE VOID KING");
        } else {
          const dx = c.x - boss.x;
          const dy = c.y - boss.y;
          const d = Math.hypot(dx, dy) || 1;
          c.vx += dx / d * 60 * dt * 40;
          c.vy += dy / d * 60 * dt * 40;
        }
        return;
      }
    }
  }
  function crashOnPlanet(state, planet) {
    sparkBurst(state, state.comet.x, state.comet.y, 40, 26, 230);
    killComet(state, `CRUSHED ON ${planet.name}`);
  }
  function hurtComet(state, amount, reason) {
    if (state.invuln > 0) return;
    state.hull -= amount;
    state.hitFlash = 1;
    state.shake = Math.max(state.shake, 11);
    state.multiplier = 1;
    sparkBurst(state, state.comet.x, state.comet.y, 22, 8, 180);
    if (state.hull <= 0) {
      state.hull = 0;
      killComet(state, reason);
    } else {
      state.invuln = 1;
      toast(state, `${reason} \xB7 HULL ${Math.round(state.hull)}%`, "rose");
    }
  }
  function killComet(state, reason) {
    state.deathReason = reason;
    sparkBurst(state, state.comet.x, state.comet.y, 64, 24, 280);
    state.shake = Math.max(state.shake, 18);
    state.comet.alive = false;
    state.orbit = null;
    state.lives = Math.max(0, state.lives - 1);
    if (state.lives <= 0) {
      state.mode = "gameover";
      state.runs = Math.max(1, state.runs);
      state.comet.trail.length = 0;
      return;
    }
    respawn(state);
  }
  function respawn(state) {
    const rand = state.rand;
    let x = 640;
    let y = 390;
    for (let attempt = 0; attempt < 20; attempt++) {
      x = rand.range(200, VIEW.width - 200);
      y = rand.range(180, VIEW.height - 180);
      const nearest = nearestPlanet(state.planets, x, y);
      const planetClear = !nearest || Math.hypot(nearest.x - x, nearest.y - y) > nearest.r * 2.9;
      const bossClear = !state.boss || Math.hypot(state.boss.x - x, state.boss.y - y) > 240;
      const rockClear = state.rocks.every((r) => Math.hypot(r.x - x, r.y - y) > 110);
      if (planetClear && bossClear && rockClear) break;
    }
    const comet = freshComet(x, y, rand.range(0, Math.PI * 2));
    state.comet = comet;
    state.hull = Math.min(state.hullMax, Math.max(state.hull, state.hullMax * 0.6));
    state.invuln = COMET.respawnInvuln;
    state.multiplier = 1;
    state.chainTimer = 0;
    toast(state, "EMBER REFORGED \u2014 2s GRACE", "gold");
  }
  function doBurst(state) {
    if (burstCooldown > 0 || state.mode !== "playing") return;
    if (state.freeBursts <= 0 && state.shards < BURST.cost) {
      toast(state, `NEED ${BURST.cost} SHARDS FOR BURST`, "rose");
      return;
    }
    if (state.freeBursts > 0) state.freeBursts -= 1;
    else state.shards -= BURST.cost;
    burstCooldown = 0.5;
    const c = state.comet;
    let destroyed = 0;
    const survivors = [];
    for (const rock of state.rocks) {
      if (Math.hypot(rock.x - c.x, rock.y - c.y) <= BURST.radius + rock.r) {
        destroyed++;
        sparkBurst(state, rock.x, rock.y, 10, 34, 130);
        addScore(state, BURST.rockScore * state.multiplier);
        state.stats.bursts += BURST.rockScore * state.multiplier;
      } else {
        survivors.push(rock);
      }
    }
    state.rocks = survivors;
    state.bursts.push({ x: c.x, y: c.y, age: 0, life: 0.7, radius: BURST.radius, hue: 34 });
    state.shake = Math.max(state.shake, 9);
    state.flash = Math.max(state.flash, 0.25);
    sparkBurst(state, c.x, c.y, 24, 42, 210);
    const boss = state.boss;
    if (boss && boss.visible && !boss.defeated) {
      if (Math.hypot(boss.x - c.x, boss.y - c.y) < BURST.radius + BURST.bossRange) {
        damageBoss(state, 1, boss.x, boss.y);
        toast(state, `VOID KING CRACKED \xB7 HP ${boss.hp}/${boss.maxHp}`, "gold");
      }
    }
    if (destroyed > 0) {
      floatText(state, c.x, c.y - 34, `${destroyed} ROCKS CLEARED`, "#ffd477");
    }
  }
  function doOrbitLock(state) {
    if (orbitCooldown > 0 || state.mode !== "playing" || state.orbit) return;
    if (state.shards < ORBIT.cost) {
      toast(state, `NEED ${ORBIT.cost} SHARDS FOR ORBIT LOCK`, "rose");
      return;
    }
    const planet = nearestPlanet(state.planets, state.comet.x, state.comet.y);
    if (!planet) return;
    const dist = Math.hypot(planet.x - state.comet.x, planet.y - state.comet.y);
    if (dist > ORBIT.range + planet.r) {
      toast(state, "NO PLANET IN RANGE FOR ORBIT LOCK", "rose");
      return;
    }
    state.shards -= ORBIT.cost;
    orbitCooldown = 0.4;
    state.orbit = {
      planet,
      angle: Math.atan2(state.comet.y - planet.y, state.comet.x - planet.x),
      radius: planet.r * 1.42,
      timer: ORBIT.duration,
      harvested: false
    };
    state.multiplier = Math.max(1, state.multiplier);
    toast(state, `ORBIT LOCKED \xB7 ${ORBIT.harvest} SHARDS BANKED`, "jade");
    sparkBurst(state, state.comet.x, state.comet.y, 18, 160, 120);
  }
  function updateTimers(state, dt) {
    state.waveTimer = Math.max(0, state.waveTimer - dt);
    const sling = state.slingFlash;
    if (sling) {
      sling.age += dt;
      if (sling.age > 1) state.slingFlash = null;
    }
  }
  function clearWave(state) {
    const bonus = 320 + state.wave * 120;
    addScore(state, bonus);
    state.stats.waves += bonus;
    state.mode = "pick";
    state.pickChoices = rollUpgrades(state.rand, 3);
    state.shardsOnField = [];
    state.rocks = [];
    state.flares = [];
    state.orbit = null;
    state.comet.vx = 0;
    state.comet.vy = 0;
    if (state.wave >= 9) {
      state.mode = "victory";
      addScore(state, 2400);
      state.stats.waves += 2400;
    }
  }
  function chooseUpgrade(state, index) {
    if (state.mode !== "pick") return;
    const id = state.pickChoices[index];
    if (!id) return;
    applyUpgrade(state, id);
    state.mode = "playing";
    state.wave += 1;
    beginWave(state, state.wave);
  }
  function beginWave(state, wave) {
    const spec = waveSpec(wave);
    state.wave = wave;
    state.waveName = spec.name;
    state.waveTimer = spec.duration;
    state.waveDuration = spec.duration;
    state.rocks = [];
    state.flares = [];
    state.shardsOnField = [];
    state.boss = null;
    state.wind = spec.wind;
    state.spawnClock = { rock: 1.1, shard: 0.35, flare: 2.4 };
    state.kingLoom = spec.boss === "loom" ? 1 : spec.boss === "fight" ? 0.55 : 0;
    state.planets = createPlanetsForWave(wave, state.seed + state.runs * 13);
    if (spec.boss !== "none") {
      createBoss(state, spec.boss);
    }
    if (state.pendingHarvest > 0) {
      state.shards += state.pendingHarvest;
      toast(state, `ORBIT HARVEST +${state.pendingHarvest} SHARDS`, "jade");
      state.pendingHarvest = 0;
    }
    const comet = freshComet(640, 410, -Math.PI / 2);
    state.comet = comet;
    state.invuln = 1.6;
    state.multiplier = 1;
    state.chainTimer = 0;
    state.mode = "playing";
    toast(state, `WAVE ${wave} \xB7 ${spec.name}`, "gold");
    for (let i = 0; i < 7; i++) spawnShard(state);
    if (spec.flareRate > 0) spawnFlare(state, 8);
  }
  function updateEffects(state, dt) {
    for (const burst of state.bursts) burst.age += dt;
    state.bursts = state.bursts.filter((b) => b.age < b.life);
    for (const spark of state.sparks) {
      spark.age += dt;
      spark.x += spark.vx * dt;
      spark.y += spark.vy * dt;
      spark.vx *= 0.96;
      spark.vy *= 0.96;
    }
    state.sparks = state.sparks.filter((s) => s.age < s.life);
    for (const f of state.floats) {
      f.age += dt;
      f.y += f.vy * dt;
      f.vy *= 0.97;
    }
    state.floats = state.floats.filter((f) => f.age < f.life);
    for (const t of state.toasts) t.age += dt;
    state.toasts = state.toasts.filter((t) => t.age < t.life);
    if (state.comet.trail.length) {
      for (const point of state.comet.trail) {
        point.age += dt;
      }
      state.comet.trail = state.comet.trail.filter((p) => p.age < 0.9);
    }
  }
  function restartRun(state) {
    const fresh = createLiveGame(state.seed + 40503 >>> 0, state.runs, state.best);
    fresh.time = 0;
    Object.assign(state, fresh);
    burstCooldown = 0;
    orbitCooldown = 0;
    beginWave(state, 1);
  }
  function debugOrbitAround(state, planet) {
    state.orbit = {
      planet,
      angle: 0,
      radius: planet.r * 1.42,
      timer: 99,
      harvested: false
    };
  }
  var burstCooldown, orbitCooldown, __updateInternals;
  var init_update = __esm({
    "src/update.ts"() {
      "use strict";
      init_config();
      init_state();
      init_upgrades();
      init_planets();
      init_waves();
      init_boss();
      burstCooldown = 0;
      orbitCooldown = 0;
      __updateInternals = { burstCooldown, orbitCooldown };
    }
  });

  // src/staged.ts
  var staged_exports = {};
  __export(staged_exports, {
    buildStagedState: () => buildStagedState
  });
  function buildStagedState(kind, seed = FIXED_SEED) {
    const state = createLiveGame(seed, 19, 14260);
    syncSaveForScreenshot(state);
    state.staged = true;
    state.mode = "playing";
    state.wave = 7;
    state.waveName = "STARFALL";
    state.waveTimer = 47;
    state.waveDuration = 60;
    state.hull = 78;
    state.shards = 12;
    state.lives = 3;
    state.multiplier = 8;
    state.chainTimer = 3.4;
    state.maxChain = 8;
    state.planets = createPlanetsForWave(7, seed);
    state.rocks = [];
    state.shardsOnField = [];
    state.sparks = [];
    state.floats = [];
    state.toasts = [];
    state.bursts = [];
    state.invuln = 0;
    state.time = 14.2;
    const rand = new Rand(seed ^ 5158);
    state.boss = createBoss(state, "loom");
    if (state.boss) {
      state.boss.hostile = false;
      state.boss.visible = true;
      state.boss.hp = 3;
      state.boss.maxHp = 5;
      state.boss.state = "PULL";
      state.boss.stateTime = 1.7;
      state.boss.stateDuration = 4.2;
      state.boss.ringAngle = 1.3;
      state.boss.pulse = 0;
    }
    state.flares = [
      {
        x: 1144,
        y: 526,
        angle: Math.PI / 2,
        countdown: 8,
        total: 8,
        phase: "charging",
        radius: 0,
        seed: 8141,
        side: "right"
      },
      {
        x: 702,
        y: 762,
        angle: 0,
        countdown: 14,
        total: 14,
        phase: "charging",
        radius: 0,
        seed: 2210,
        side: "bottom"
      }
    ];
    if (kind === "cover") {
      configureCover(state, rand);
    } else if (kind === "starfall") {
      configureStarfall(state, rand);
    } else if (kind === "pick") {
      configureBetweenWaves(state, rand);
    } else {
      configureGameOver(state, rand);
    }
    return state;
  }
  function configureCover(state, rand) {
    state.time = 14.2;
    const angle = -0.55;
    const head = { x: 952, y: 300 };
    state.comet.x = head.x;
    state.comet.y = head.y;
    state.comet.angle = angle;
    state.comet.vx = Math.cos(angle) * 520;
    state.comet.vy = Math.sin(angle) * 520;
    state.comet.trail = makeTrail(head, angle, 34, 8.6);
    state.multiplier = 8;
    if (state.boss) {
      state.boss.x = 662;
      state.boss.y = 116;
      state.boss.r = 56;
      state.boss.state = "PULL";
      state.boss.stateTime = 1.7;
    }
    state.shardsOnField = scatterShards(rand, 56, [
      { x: 760, y: 300, radius: 210 },
      { x: 520, y: 470, radius: 190 },
      { x: 1080, y: 400, radius: 190 }
    ]);
    addShardAt(state, 800, 390, 7.4);
    addShardAt(state, 838, 418, 6.2);
    addShardAt(state, 734, 340, 6.8);
    addShardAt(state, 894, 352, 7.6);
    state.rocks = [
      makeRock(rand, 1084, 186, 24),
      makeRock(rand, 1228, 420, 19),
      makeRock(rand, 792, 640, 21),
      makeRock(rand, 446, 612, 18),
      makeRock(rand, 168, 238, 22),
      makeRock(rand, 358, 112, 16),
      makeRock(rand, 612, 556, 14)
    ];
    state.sparks = Array.from({ length: 26 }, (_, i) => {
      const a = rand.range(0, Math.PI * 2);
      const r = rand.range(20, 110);
      return {
        x: 936 + Math.cos(a) * r,
        y: 292 + Math.sin(a) * r,
        vx: Math.cos(a) * rand.range(10, 60),
        vy: Math.sin(a) * rand.range(10, 60),
        age: rand.range(0, 0.4),
        life: rand.range(0.4, 0.9),
        size: rand.range(0.8, 2.4),
        hue: rand.pick([28, 40, 340, 16])
      };
    });
  }
  function configureStarfall(state, rand) {
    state.time = 21.6;
    const angle = -0.42;
    const head = { x: 724, y: 404 };
    state.comet.x = head.x;
    state.comet.y = head.y;
    state.comet.angle = angle;
    state.comet.vx = Math.cos(angle) * 560;
    state.comet.vy = Math.sin(angle) * 560;
    state.comet.trail = makeTrail(head, angle, 30, 7.4);
    state.multiplier = 8;
    if (state.boss) {
      state.boss.visible = false;
    }
    state.shardsOnField = [];
    for (let i = 0; i < 92; i++) {
      const x = rand.range(40, VIEW.width - 40);
      const y = rand.range(-30, VIEW.height + 10);
      const near = Math.hypot(x - 700, y - 330);
      if (near < 120) continue;
      const shard = {
        x,
        y,
        vx: rand.range(-16, 12),
        vy: rand.range(60, 190),
        phase: rand.range(0, Math.PI * 2),
        size: rand.range(3.4, 8.4),
        value: 1,
        magnet: false,
        age: 0
      };
      state.shardsOnField.push(shard);
    }
    for (let i = 0; i < 22; i++) {
      const x = 690 + rand.range(-160, 160);
      const y = 330 + rand.range(-120, 120);
      state.shardsOnField.push({
        x,
        y,
        vx: rand.range(-30, 30),
        vy: rand.range(20, 120),
        phase: rand.range(0, Math.PI * 2),
        size: rand.range(5, 9),
        value: 1,
        magnet: false,
        age: 0
      });
    }
    state.rocks = [
      makeRock(rand, 1190, 620, 16),
      makeRock(rand, 180, 190, 18),
      makeRock(rand, 1150, 190, 13),
      makeRock(rand, 430, 620, 14)
    ];
    state.flares[0].countdown = 6;
    state.flares[0].total = 8;
    state.flares[0].x = 1146;
    state.flares[0].y = 566;
    state.sparks = Array.from({ length: 34 }, () => {
      const a = rand.range(0, Math.PI * 2);
      const r = rand.range(20, 160);
      return {
        x: 706 + Math.cos(a) * r,
        y: 388 + Math.sin(a) * r,
        vx: Math.cos(a) * rand.range(10, 80),
        vy: Math.sin(a) * rand.range(10, 80),
        age: rand.range(0, 0.4),
        life: rand.range(0.4, 0.9),
        size: rand.range(0.8, 2.6),
        hue: rand.pick([30, 44, 350, 20])
      };
    });
  }
  function configureBetweenWaves(state, rand) {
    state.mode = "pick";
    state.time = 9.8;
    state.pickChoices = ["wider", "burst", "hull"];
    const angle = -0.2;
    state.comet.x = 690;
    state.comet.y = 330;
    state.comet.angle = angle;
    state.comet.vx = 180;
    state.comet.vy = -60;
    state.comet.trail = makeTrail({ x: 690, y: 330 }, angle, 18, 6);
    state.shardsOnField = scatterShards(rand, 26, [
      { x: 420, y: 520, radius: 180 },
      { x: 1e3, y: 520, radius: 160 }
    ]);
    state.rocks = [
      makeRock(rand, 1100, 600, 18),
      makeRock(rand, 220, 180, 16)
    ];
    state.comet.alive = false;
    state.flares = [];
    if (state.boss) {
      state.boss.visible = false;
    }
  }
  function configureGameOver(state, rand) {
    state.mode = "gameover";
    state.time = 26.8;
    state.deathReason = "SOLAR FLARE \u2014 THE CORONA CAUGHT EMBER";
    state.bossSlain = true;
    state.bossSlainName = "THE VOID KING";
    state.maxChain = 8;
    state.comet.trail = [];
    state.comet.alive = false;
    state.boss = null;
    state.flares = [
      {
        x: 1120,
        y: 552,
        angle: Math.PI / 2,
        countdown: 3,
        total: 8,
        phase: "charging",
        radius: 0,
        seed: 514,
        side: "right"
      }
    ];
    state.shardsOnField = scatterShards(rand, 20, [
      { x: 420, y: 400, radius: 240 },
      { x: 900, y: 520, radius: 220 }
    ]);
    state.rocks = [
      makeRock(rand, 1040, 250, 17),
      makeRock(rand, 330, 590, 14)
    ];
  }
  function makeTrail(head, angle, count, spacing) {
    const trail = [];
    const nx = Math.cos(angle + Math.PI / 2);
    const ny = Math.sin(angle + Math.PI / 2);
    for (let i = 0; i < count; i++) {
      const d = i * spacing;
      const bend = Math.sin(i * 0.18) * i * 0.55;
      trail.push({
        x: head.x - Math.cos(angle) * d + nx * bend,
        y: head.y - Math.sin(angle) * d + ny * bend,
        age: i * 0.018
      });
    }
    return trail;
  }
  function scatterShards(rand, count, clusters) {
    const shards = [];
    for (let i = 0; i < count; i++) {
      const cluster = clusters[i % clusters.length];
      const a = rand.range(0, Math.PI * 2);
      const r = Math.sqrt(rand.float()) * cluster.radius;
      const x = Math.min(VIEW.width - 50, Math.max(50, cluster.x + Math.cos(a) * r));
      const y = Math.min(VIEW.height - 70, Math.max(70, cluster.y + Math.sin(a) * r * 0.8));
      shards.push({
        x,
        y,
        vx: rand.range(-10, 10),
        vy: rand.range(6, 30),
        phase: rand.range(0, Math.PI * 2),
        size: rand.range(4.6, 8.4),
        value: 1,
        magnet: false,
        age: 0
      });
    }
    return shards;
  }
  function addShardAt(state, x, y, size) {
    state.shardsOnField.push({
      x,
      y,
      vx: 0,
      vy: 10,
      phase: 1.2,
      size,
      value: 1,
      magnet: false,
      age: 0
    });
  }
  function makeRock(rand, x, y, r) {
    return {
      x,
      y,
      vx: rand.range(-6, 6),
      vy: rand.range(4, 14),
      r,
      rot: rand.range(0, Math.PI * 2),
      spin: rand.range(-0.5, 0.5),
      seed: rand.int(1, 2147483647),
      kind: "void",
      life: 99
    };
  }
  var init_staged = __esm({
    "src/staged.ts"() {
      "use strict";
      init_config();
      init_boss();
      init_planets();
      init_rng();
      init_state();
    }
  });

  // src/render/brush.ts
  function hsla(h, s, l, a = 1) {
    return `hsla(${(h % 360 + 360) % 360}, ${s}%, ${l}%, ${a})`;
  }
  function rgba(hex, alpha) {
    const h = hex.replace("#", "");
    const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    const num = parseInt(full, 16);
    const r = num >> 16 & 255;
    const g = num >> 8 & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  function setType(ctx, style) {
    const weight = style.weight ?? 400;
    const italic = style.italic ? "italic " : "";
    ctx.font = `${italic}${weight} ${style.size}px ${style.font ?? FONTS.ui}`;
    ctx.textAlign = style.align ?? "left";
    ctx.textBaseline = style.baseline ?? "alphabetic";
    const spaced = ctx;
    spaced.letterSpacing = `${style.letterSpacing ?? 0}px`;
  }
  function drawText(ctx, text, x, y, style) {
    ctx.save();
    setType(ctx, style);
    if (style.alpha !== void 0) ctx.globalAlpha = style.alpha;
    if (style.glow) {
      ctx.shadowColor = style.glow;
      ctx.shadowBlur = style.glowBlur ?? 14;
      ctx.shadowOffsetY = style.shadowY ?? 0;
    }
    ctx.fillStyle = style.color ?? PALETTE.cream;
    ctx.fillText(text, x, y);
    ctx.restore();
  }
  function gildedGradient(ctx, x, y, width, height, hot = true) {
    const g = ctx.createLinearGradient(x, y - height, x, y + 4);
    g.addColorStop(0, hot ? "#fff8e6" : "#ffe9bb");
    g.addColorStop(0.42, hot ? "#ffe1a0" : "#ffd477");
    g.addColorStop(0.78, "#ffad57");
    g.addColorStop(1, "#f0793d");
    return g;
  }
  function softPool(ctx, x, y, radius, inner, mid, outer = "rgba(0,0,0,0)", sx = 1, sy = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    g.addColorStop(0, inner);
    g.addColorStop(0.42, mid);
    g.addColorStop(0.78, mid.replace(/[\d.]+\)$/, "0.06)"));
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function grainPattern(ctx, seed) {
    if (!grainTile || grainSeed !== seed) {
      grainTile = document.createElement("canvas");
      grainTile.width = 180;
      grainTile.height = 180;
      const gctx = grainTile.getContext("2d");
      if (!gctx) return null;
      const img = gctx.createImageData(180, 180);
      const rand = new Rand(seed);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = rand.int(0, 255);
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      gctx.putImageData(img, 0, 0);
      grainSeed = seed;
    }
    return ctx.createPattern(grainTile, "repeat");
  }
  function overlayGrain(ctx, seed, alpha = 0.06, w = 1280, h = 720) {
    const pattern = grainPattern(ctx, seed);
    if (!pattern) return;
    ctx.save();
    ctx.globalCompositeOperation = "overlay";
    ctx.globalAlpha = alpha;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
  function quadStar(ctx, x, y, size, color, alpha = 1) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
    g.addColorStop(0, color);
    g.addColorStop(0.25, color);
    g.addColorStop(1, "rgba(255,180,90,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = i / 8 * Math.PI * 2;
      const r = i % 2 === 0 ? size : size * 0.16;
      ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function sparkle(ctx, x, y, size, color, alpha = 1) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(0.7, size * 0.09);
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.moveTo(x, y - size * 1.5);
    ctx.lineTo(x, y + size * 1.5);
    ctx.stroke();
    const g = ctx.createRadialGradient(x, y, 0, x, y, size * 0.7);
    g.addColorStop(0, "#fffbe9");
    g.addColorStop(1, "rgba(255,190,90,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function paintedPanel(ctx, x, y, w, h, radius, opts = {}) {
    ctx.save();
    ctx.globalAlpha = opts.alpha ?? 1;
    const g = ctx.createLinearGradient(x, y, x + w * 0.2, y + h);
    g.addColorStop(0, opts.tint ?? "rgba(42,16,34,0.84)");
    g.addColorStop(0.58, "rgba(28,11,27,0.9)");
    g.addColorStop(1, "rgba(64,20,28,0.86)");
    ctx.fillStyle = g;
    ctx.shadowColor = opts.glow ?? "rgba(255,120,50,0.32)";
    ctx.shadowBlur = 34;
    roundPath(ctx, x, y, w, h, radius);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = opts.border ?? "rgba(255,205,120,0.55)";
    ctx.lineWidth = 1.2;
    roundPath(ctx, x, y, w, h, radius);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,238,200,0.14)";
    ctx.lineWidth = 3;
    roundPath(ctx, x + 4, y + 4, w - 8, h - 8, Math.max(2, radius - 3));
    ctx.stroke();
    ctx.restore();
  }
  function roundPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }
  function hairline(ctx, x1, y, x2, color = "rgba(255,205,120,0.3)") {
    const g = ctx.createLinearGradient(x1, y, x2, y);
    g.addColorStop(0, "rgba(255,205,120,0)");
    g.addColorStop(0.2, color);
    g.addColorStop(0.8, color);
    g.addColorStop(1, "rgba(255,205,120,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x1, y, x2 - x1, 1);
  }
  function screenVignette(ctx, w, h, strength = 0.5) {
    const g = ctx.createRadialGradient(w * 0.5, h * 0.48, h * 0.25, w * 0.5, h * 0.5, w * 0.72);
    g.addColorStop(0, "rgba(20,6,16,0)");
    g.addColorStop(0.78, `rgba(30,8,20,${0.14 * strength})`);
    g.addColorStop(1, `rgba(14,4,12,${0.52 * strength})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  var grainTile, grainSeed;
  var init_brush = __esm({
    "src/render/brush.ts"() {
      "use strict";
      init_config();
      init_rng();
      grainTile = null;
      grainSeed = 0;
    }
  });

  // src/render/backdrop.ts
  function backdropFor(seed, sky) {
    const key = `${seed}:${sky.toFixed(2)}`;
    const cached = CACHE.get(key);
    if (cached) return cached;
    const canvas = document.createElement("canvas");
    canvas.width = VIEW.width;
    canvas.height = VIEW.height;
    paintBackdrop(canvas, seed, sky);
    CACHE.set(key, canvas);
    return canvas;
  }
  function paintBackdrop(canvas, seed, sky) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rand = new Rand(seed ^ 31249);
    const w = VIEW.width;
    const h = VIEW.height;
    const base = ctx.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, "#1d0a22");
    base.addColorStop(0.26, "#3d102c");
    base.addColorStop(0.52, `hsl(${339 + sky * 5}, 46%, ${28 + sky * 8}%)`);
    base.addColorStop(0.76, `hsl(${15 + sky * 4}, 58%, ${34 + sky * 9}%)`);
    base.addColorStop(1, `hsl(${24 + sky * 4}, 62%, ${38 + sky * 10}%)`);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const sunX = 770 + rand.range(-40, 40);
    const sunY = 330 + rand.range(-30, 30);
    const sun = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 520);
    sun.addColorStop(0, "rgba(255,246,214,0.78)");
    sun.addColorStop(0.08, "rgba(255,206,128,0.5)");
    sun.addColorStop(0.26, "rgba(255,142,74,0.24)");
    sun.addColorStop(0.55, "rgba(255,92,84,0.11)");
    sun.addColorStop(1, "rgba(255,60,90,0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
    const cloudHues = [18, 32, 344, 356, 8, 300, 26, 336, 42];
    for (let i = 0; i < 11; i++) {
      const hue = cloudHues[i % cloudHues.length] + rand.range(-8, 8);
      const cx = rand.range(80, w - 80);
      const cy = rand.range(60, h - 40);
      const radius = rand.range(150, 360);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(cx, cy);
      ctx.rotate(rand.range(-0.5, 0.5));
      ctx.scale(rand.range(0.8, 1.9), rand.range(0.3, 0.7));
      const g = ctx.createRadialGradient(0, 0, radius * 0.05, 0, 0, radius);
      g.addColorStop(0, hsla(hue, 92, 68, rand.range(0.15, 0.3)));
      g.addColorStop(0.35, hsla(hue + 8, 88, 55, rand.range(0.09, 0.18)));
      g.addColorStop(0.72, hsla(hue + 16, 78, 42, 0.05));
      g.addColorStop(1, hsla(hue, 70, 30, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    for (let i = 0; i < 9; i++) {
      const y = rand.range(60, h - 60);
      const len = rand.range(240, 760);
      const x = rand.range(-100, w - len);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createLinearGradient(x, y, x + len, y + rand.range(-60, 60));
      g.addColorStop(0, "rgba(255,150,110,0)");
      g.addColorStop(0.4, `rgba(255,${rand.int(120, 190)},${rand.int(90, 150)},0.05)`);
      g.addColorStop(0.7, "rgba(255,210,170,0.08)");
      g.addColorStop(1, "rgba(255,120,120,0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = rand.range(4, 26);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(
        x + len * 0.3,
        y + rand.range(-50, 50),
        x + len * 0.7,
        y + rand.range(-30, 30),
        x + len,
        y + rand.range(-20, 20)
      );
      ctx.stroke();
      ctx.restore();
    }
    const starHues = [42, 38, 28, 350, 340, 200, 48];
    for (let i = 0; i < 560; i++) {
      const x = rand.range(0, w);
      const y = rand.range(0, h);
      const close = rand.chance(0.1);
      const size = close ? rand.range(1.3, 2.8) : rand.range(0.4, 1.4);
      const hue = rand.pick(starHues);
      const alpha = close ? rand.range(0.65, 1) : rand.range(0.24, 0.8);
      ctx.save();
      if (close) {
        ctx.shadowColor = hsla(hue, 90, 75, 0.8);
        ctx.shadowBlur = rand.range(4, 10);
      }
      ctx.fillStyle = hsla(hue, close ? 72 : 40, close ? 92 : 85, alpha);
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    for (let i = 0; i < 260; i++) {
      const t = rand.range(0, 1);
      const x = t * w + rand.gauss(0, 26);
      const y = h * 0.22 + Math.sin(t * 2.4) * 110 + t * 130 + rand.gauss(0, 18);
      ctx.fillStyle = hsla(rand.pick([34, 20, 44, 350]), 60, 88, rand.range(0.18, 0.55));
      ctx.beginPath();
      ctx.arc(x, y, rand.range(0.3, 1.1), 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 20; i++) {
      const x = rand.range(30, w - 30);
      const y = rand.range(24, h - 24);
      quadStar(
        ctx,
        x,
        y,
        rand.range(5, 13),
        hsla(rand.pick([42, 36, 350, 46, 300]), 90, 84, 0.9),
        rand.range(0.35, 0.85)
      );
    }
    ctx.save();
    ctx.strokeStyle = "rgba(255,212,150,0.1)";
    ctx.lineWidth = 0.7;
    const pts = Array.from({ length: 7 }, () => ({ x: rand.range(80, w - 80), y: rand.range(60, 300) }));
    ctx.beginPath();
    pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
    ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 5; i++) {
      const x = rand.range(100, w - 100);
      const y = rand.range(80, h - 80);
      const r = rand.range(100, 260);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,${rand.int(180, 230)},${rand.int(120, 170)},0.09)`);
      g.addColorStop(1, "rgba(255,120,60,0)");
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
      ctx.restore();
    }
    overlayGrain(ctx, seed ^ 20905, 0.075, w, h);
    const horizon = ctx.createLinearGradient(0, h * 0.65, 0, h);
    horizon.addColorStop(0, "rgba(255,132,64,0)");
    horizon.addColorStop(1, rgba("#ff8d4f", 0.14));
    ctx.fillStyle = horizon;
    ctx.fillRect(0, h * 0.65, w, h * 0.35);
  }
  var CACHE;
  var init_backdrop = __esm({
    "src/render/backdrop.ts"() {
      "use strict";
      init_config();
      init_rng();
      init_brush();
      CACHE = /* @__PURE__ */ new Map();
    }
  });

  // src/render/planets.ts
  function drawPlanet(ctx, p, time, quality = 1) {
    const rand = new Rand(p.seed);
    ctx.save();
    ctx.translate(p.x, p.y);
    softPool(
      ctx,
      -p.r * 0.1,
      -p.r * 0.15,
      p.r * 2.5,
      hsla(p.hue + 12, 90, 72, 0.16),
      hsla(p.hue + 4, 85, 58, 0.07)
    );
    if (p.ring) {
      ctx.save();
      ctx.rotate(p.ringTilt);
      drawRingHalf(ctx, p, rand, time, true, quality);
      ctx.restore();
    }
    drawSphere(ctx, p, rand, time, quality);
    if (p.ring) {
      ctx.save();
      ctx.rotate(p.ringTilt);
      drawRingHalf(ctx, p, rand, time, false, quality);
      ctx.restore();
    }
    for (const moon of p.moons) {
      const angle = moon.angle + time * moon.speed;
      const mx = Math.cos(angle) * moon.dist;
      const my = Math.sin(angle) * moon.dist * 0.36;
      ctx.save();
      ctx.globalAlpha = 0.9;
      const g = ctx.createRadialGradient(mx - moon.size * 0.4, my - moon.size * 0.4, 1, mx, my, moon.size);
      g.addColorStop(0, hsla(moon.hue, 55, 82, 1));
      g.addColorStop(0.65, hsla(moon.hue, 40, 56, 1));
      g.addColorStop(1, hsla(moon.hue, 34, 26, 1));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(mx, my, moon.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  function drawSphere(ctx, p, rand, time, quality) {
    const r = p.r;
    const hue = p.hue;
    const lightX = -r * 0.38;
    const lightY = -r * 0.42;
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.clip();
    const body = ctx.createRadialGradient(lightX, lightY, r * 0.04, 0, 0, r * 1.1);
    body.addColorStop(0, hsla(hue + 18, 88, 74));
    body.addColorStop(0.3, hsla(hue + 4, 74, 54));
    body.addColorStop(0.62, hsla(hue - 6, 60, 35));
    body.addColorStop(0.86, hsla(hue - 18, 52, 19));
    body.addColorStop(1, hsla(hue - 26, 48, 12));
    ctx.fillStyle = body;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    const bands = 9;
    for (let i = 0; i < bands; i++) {
      const y = -r + i / bands * r * 2 + rand.range(-3, 3);
      const thickness = rand.range(r * 0.05, r * 0.17);
      const bandHue = hue + rand.range(-14, 26);
      ctx.save();
      ctx.globalAlpha = rand.range(0.05, 0.16);
      const g = ctx.createLinearGradient(-r, y, r, y);
      g.addColorStop(0, hsla(bandHue, 72, 62));
      g.addColorStop(0.5, hsla(bandHue + 10, 80, 74));
      g.addColorStop(1, hsla(bandHue - 12, 60, 38));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-r, y);
      ctx.bezierCurveTo(-r * 0.4, y - thickness * 0.6, r * 0.3, y + thickness * 0.8, r, y);
      ctx.lineTo(r, y + thickness);
      ctx.bezierCurveTo(r * 0.3, y + thickness * 1.8, -r * 0.4, y + thickness * 0.4, -r, y + thickness);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    const patches = Math.round(16 * quality);
    for (let i = 0; i < patches; i++) {
      const angle = rand.range(0, Math.PI * 2);
      const dist = r * Math.sqrt(rand.float()) * 0.92;
      const px = Math.cos(angle) * dist;
      const py = Math.sin(angle) * dist;
      const size = rand.range(r * 0.08, r * 0.34);
      const patchHue = hue + rand.range(-18, 30);
      const g = ctx.createRadialGradient(px, py, 0, px, py, size);
      g.addColorStop(0, hsla(patchHue, rand.range(55, 88), rand.range(40, 65), rand.range(0.12, 0.3)));
      g.addColorStop(1, hsla(patchHue, 60, 40, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(px, py, size, size * rand.range(0.4, 0.9), rand.range(0, Math.PI), 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 10; i++) {
      const y = rand.range(-r * 0.9, r * 0.9);
      ctx.strokeStyle = hsla(hue + rand.range(-6, 26), 80, rand.range(56, 82), rand.range(0.05, 0.13));
      ctx.lineWidth = rand.range(1, 4.4);
      ctx.beginPath();
      ctx.moveTo(-r, y);
      ctx.bezierCurveTo(-r * 0.3, y - rand.range(2, 16), r * 0.4, y + rand.range(2, 18), r, y + rand.range(-8, 8));
      ctx.stroke();
    }
    const term = ctx.createRadialGradient(lightX, lightY, r * 0.2, r * 0.2, r * 0.15, r * 1.42);
    term.addColorStop(0, "rgba(20,4,18,0)");
    term.addColorStop(0.6, "rgba(24,5,20,0.16)");
    term.addColorStop(0.86, "rgba(16,3,14,0.62)");
    term.addColorStop(1, "rgba(10,2,10,0.9)");
    ctx.fillStyle = term;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = hsla(hue + rand.range(-20, 20), 40, 88, rand.range(0.03, 0.1));
      ctx.fillRect(rand.range(-r, r), rand.range(-r, r), rand.range(1, 4), rand.range(0.6, 1.4));
    }
    ctx.restore();
    ctx.save();
    const rim = ctx.createLinearGradient(lightX * 1.4, lightY * 1.4, r * 0.8, r * 0.8);
    rim.addColorStop(0, hsla(hue + 30, 100, 88, 0.95));
    rim.addColorStop(0.35, hsla(hue + 14, 100, 76, 0.5));
    rim.addColorStop(0.7, hsla(hue, 90, 55, 0.08));
    rim.addColorStop(1, "rgba(0,0,0,0)");
    ctx.strokeStyle = rim;
    ctx.lineWidth = Math.max(1.6, r * 0.035);
    ctx.shadowColor = hsla(hue + 24, 100, 68, 0.8);
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(0, 0, r - ctx.lineWidth * 0.5, Math.PI * 0.68, Math.PI * 1.62);
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = hsla(hue + 16, 90, 72, 0.32);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, 0, r + 2.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  function drawRingHalf(ctx, p, rand, time, back, quality) {
    const inner = p.ringInner;
    const outer = p.ringOuter;
    const squash = 0.27;
    const start = back ? Math.PI : 0;
    const end = back ? Math.PI * 2 : Math.PI;
    const bands = Math.round(15 * quality);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < bands; i++) {
      const t = i / bands;
      const radius = inner + (outer - inner) * t;
      const bandHue = p.ringHue + Math.sin(i * 2.1 + p.seed) * 12;
      const alpha = (back ? 0.16 : 0.3) * rand.range(0.35, 1) * (0.5 + Math.sin(t * Math.PI) * 0.7);
      if (alpha < 0.03) continue;
      ctx.strokeStyle = hsla(bandHue, rand.range(55, 90), rand.range(56, 82), alpha);
      ctx.lineWidth = (outer - inner) / bands * rand.range(0.7, 1.5);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius, radius * squash, 0, start, end);
      ctx.stroke();
    }
    ctx.strokeStyle = hsla(p.ringHue + 18, 95, 80, back ? 0.22 : 0.45);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, outer - 1, (outer - 1) * squash, 0, start, end);
    ctx.stroke();
    ctx.restore();
    if (!back) {
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      const sg = ctx.createLinearGradient(-p.r, 0, p.r, 0);
      sg.addColorStop(0, "rgba(255,255,255,1)");
      sg.addColorStop(0.5, "rgba(60,20,40,1)");
      sg.addColorStop(1, "rgba(255,255,255,1)");
      ctx.fillStyle = sg;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 1.1, p.r * 1.1 * squash, 0, 0, Math.PI);
      ctx.ellipse(0, 0, outer, outer * squash, 0, Math.PI, 0, true);
      ctx.fill();
      ctx.restore();
    }
  }
  var init_planets2 = __esm({
    "src/render/planets.ts"() {
      "use strict";
      init_rng();
      init_brush();
    }
  });

  // src/render/world.ts
  function drawShards(ctx, shards, time) {
    for (const shard of shards) {
      const pulse = 0.75 + Math.sin(time * 3.2 + shard.phase) * 0.25;
      const s = shard.size;
      ctx.save();
      ctx.translate(shard.x, shard.y);
      softPool(ctx, 0, 0, s * 5, rgba("#ffdf8a", 0.26 * pulse), rgba("#ff9e44", 0.12));
      ctx.rotate(shard.phase * 0.35 + time * 0.4);
      const g = ctx.createLinearGradient(-s, -s, s, s);
      g.addColorStop(0, "#fffbe9");
      g.addColorStop(0.35, "#ffe9a8");
      g.addColorStop(0.7, "#ffb54d");
      g.addColorStop(1, "#e8732e");
      ctx.fillStyle = g;
      ctx.shadowColor = "rgba(255,190,80,0.9)";
      ctx.shadowBlur = 12 * pulse;
      ctx.beginPath();
      ctx.moveTo(0, -s * 1.5);
      ctx.lineTo(s * 0.72, 0);
      ctx.lineTo(0, s * 1.5);
      ctx.lineTo(-s * 0.72, 0);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255,250,225,0.8)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, -s * 1.5);
      ctx.lineTo(0, s * 1.5);
      ctx.stroke();
      ctx.restore();
      sparkle(ctx, shard.x, shard.y, s * 1.7, "rgba(255,230,160,0.8)", 0.35 * pulse);
    }
  }
  function drawRocks(ctx, rocks, comet, time) {
    for (const rock of rocks) {
      const seedRand = new Rand(rock.seed);
      const verts = 9;
      const points = [];
      for (let i = 0; i < verts; i++) {
        const a = i / verts * Math.PI * 2;
        const rad = rock.r * seedRand.range(0.72, 1.14);
        points.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad });
      }
      const distToComet = Math.hypot(rock.x - comet.x, rock.y - comet.y);
      const threat = distToComet < 190;
      ctx.save();
      ctx.translate(rock.x, rock.y);
      ctx.rotate(rock.rot);
      ctx.shadowColor = threat ? "rgba(255,90,60,0.85)" : "rgba(255,120,60,0.34)";
      ctx.shadowBlur = threat ? 26 : 14;
      const body = ctx.createRadialGradient(-rock.r * 0.3, -rock.r * 0.35, rock.r * 0.1, 0, 0, rock.r * 1.15);
      body.addColorStop(0, threat ? "#542031" : "#3a1a2c");
      body.addColorStop(0.55, "#25101f");
      body.addColorStop(1, "#150812");
      ctx.fillStyle = body;
      ctx.beginPath();
      points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = threat ? "rgba(255,72,64,0.7)" : "rgba(255,90,60,0.32)";
      ctx.lineWidth = threat ? 4.6 : 2.6;
      ctx.beginPath();
      points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = threat ? "rgba(255,214,120,1)" : "rgba(255,170,100,0.72)";
      ctx.lineWidth = threat ? 2 : 1.2;
      ctx.beginPath();
      points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.stroke();
      if (threat) {
        ctx.strokeStyle = "rgba(255,70,80,0.55)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(0, 0, rock.r + 6 + Math.sin(time * 8 + rock.seed) * 2, 0.3, 2.1);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, rock.r + 6 + Math.sin(time * 8 + rock.seed) * 2, 3.4, 5.3);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255,120,80,0.22)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(seedRand.range(-rock.r, rock.r), seedRand.range(-rock.r, rock.r));
        ctx.lineTo(seedRand.range(-rock.r, rock.r) * 0.4, seedRand.range(-rock.r, rock.r) * 0.4);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255,190,110,0.35)";
      ctx.beginPath();
      ctx.arc(seedRand.range(-rock.r * 0.4, rock.r * 0.4), seedRand.range(-rock.r * 0.4, rock.r * 0.4), 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  function drawComet(ctx, comet, time, style = {}) {
    const trail = comet.trail;
    const angle = Math.atan2(comet.vy, comet.vx);
    const speed = Math.hypot(comet.vx, comet.vy);
    const length = 26 + Math.min(110, speed * 0.16);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    if (trail.length > 2) {
      const n = trail.length;
      const nx = Math.cos(angle + Math.PI / 2);
      const ny = Math.sin(angle + Math.PI / 2);
      const points = trail.map((p, i) => {
        const wobble = Math.sin(i * 0.5 + time * 5.5) * Math.min(9, i * 0.65);
        return { x: p.x + nx * wobble, y: p.y + ny * wobble, t: i / (n - 1) };
      });
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < n - 1; i++) {
          const p = points[i];
          const q = points[i + 1];
          const t = p.t;
          const taper = Math.pow(1 - t, pass === 0 ? 1.5 : 2.2);
          const width = (pass === 0 ? 34 : 13) * (0.55 + Math.min(1, speed / 440)) * taper + 0.8;
          ctx.strokeStyle = `hsla(${34 - t * 22}, 100%, ${88 - t * 20}%, ${(pass === 0 ? 0.16 : 0.72) * (1 - t * 0.9)})`;
          ctx.lineWidth = width;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.moveTo(comet.x, comet.y);
      for (let i = 0; i < n; i++) {
        const p = points[i];
        const t = p.t;
        ctx.lineTo(p.x - nx * 2, p.y - ny * 2);
        if (t > 0.5) break;
      }
      ctx.strokeStyle = "rgba(255,250,225,0.72)";
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.stroke();
      for (let i = 4; i < n - 2; i += 5) {
        const p = points[i];
        const t = p.t;
        const wob = Math.sin(i * 1.7 + time * 7) * 12;
        ctx.strokeStyle = `rgba(255,${Math.round(110 + 90 * (1 - t))},90,${0.3 * (1 - t)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + nx * wob, p.y + ny * wob + Math.cos(angle) * 12);
        ctx.stroke();
      }
    } else {
      const g = ctx.createLinearGradient(comet.x, comet.y, comet.x - Math.cos(angle) * length, comet.y - Math.sin(angle) * length);
      g.addColorStop(0, "rgba(255,220,160,0.8)");
      g.addColorStop(1, "rgba(255,90,100,0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 16;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(comet.x, comet.y);
      ctx.lineTo(comet.x - Math.cos(angle) * length, comet.y - Math.sin(angle) * length);
      ctx.stroke();
    }
    ctx.restore();
    softPool(ctx, comet.x, comet.y, 88, rgba("#fff3cf", 0.7), rgba("#ff9a44", 0.3));
    ctx.save();
    ctx.translate(comet.x, comet.y);
    ctx.rotate(angle);
    const core = ctx.createRadialGradient(-2, -2, 1, 0, 0, 16);
    core.addColorStop(0, "#fffef6");
    core.addColorStop(0.34, "#ffe8ae");
    core.addColorStop(0.72, "#ff9a3e");
    core.addColorStop(1, "rgba(255,80,70,0)");
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "rgba(255,254,244,0.98)";
    ctx.beginPath();
    ctx.arc(0, 0, 4.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,246,214,0.75)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-24, 0);
    ctx.lineTo(24, 0);
    ctx.moveTo(0, -24);
    ctx.lineTo(0, 24);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,232,170,0.55)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const a = Math.PI + (i - 2) * 0.38;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
      ctx.lineTo(Math.cos(a) * (22 + i * 2), Math.sin(a) * (22 + i * 2));
      ctx.stroke();
    }
    ctx.restore();
    const invuln = style.invuln ?? 0;
    if (invuln > 0) {
      ctx.save();
      ctx.strokeStyle = `rgba(140,240,210,${0.25 + Math.sin(time * 14) * 0.15})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(comet.x, comet.y, 24 + Math.sin(time * 6) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    const mult = style.multiplier ?? 1;
    if (mult > 1) {
      const back = Math.min(120, 58 + speed * 0.08);
      const tx = comet.x - Math.cos(angle) * back + Math.cos(angle + Math.PI / 2) * 18;
      const ty = comet.y - Math.sin(angle) * back + Math.sin(angle + Math.PI / 2) * 18;
      const size = style.emphasize ? 76 : 20 + mult * 2.2;
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(angle + Math.PI / 2);
      drawText(ctx, `x${mult}`, 0, 0, {
        size,
        font: "Georgia, serif",
        weight: 700,
        italic: true,
        align: "center",
        baseline: "middle",
        color: gildedGradient(ctx, 0, 0, size * 2, size * 1.1),
        glow: "rgba(255,116,40,0.95)",
        glowBlur: style.emphasize ? 26 : 12,
        letterSpacing: -1
      });
      if (style.emphasize) {
        drawText(ctx, "CHAIN", 0, size * 0.62, {
          size: 11,
          weight: 700,
          align: "center",
          baseline: "middle",
          color: "rgba(255,232,180,0.85)",
          letterSpacing: 5,
          glow: "rgba(255,100,40,0.8)",
          glowBlur: 8
        });
      }
      ctx.restore();
    }
  }
  function drawFlares(ctx, flares, time) {
    for (const flare of flares) {
      const rand = new Rand(flare.seed);
      ctx.save();
      ctx.translate(flare.x, flare.y);
      const charging = flare.phase === "charging";
      const heat = charging ? 0.55 + (1 - Math.min(1, flare.countdown / flare.total)) * 0.45 : 1;
      softPool(ctx, 0, 0, 160, `rgba(255,244,205,${0.42 * heat})`, `rgba(255,120,50,${0.24 * heat})`);
      const core = ctx.createRadialGradient(0, 0, 2, 0, 0, 46);
      core.addColorStop(0, "#fffdf2");
      core.addColorStop(0.24, "#ffe3a0");
      core.addColorStop(0.6, "#ff9d4c");
      core.addColorStop(1, "rgba(255,70,60,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 18; i++) {
        const a = i / 18 * Math.PI * 2 + time * 0.12;
        const len = 40 + rand.range(0, 60) * heat + Math.sin(time * 2 + i) * 6;
        ctx.strokeStyle = `rgba(255,${Math.round(190 + 40 * heat)},120,${0.18 + 0.2 * heat})`;
        ctx.lineWidth = rand.range(1, 3.2);
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
        ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
        ctx.stroke();
      }
      if (charging) {
        const pulse = 0.5 + Math.sin(time * 6) * 0.5;
        ctx.strokeStyle = `rgba(255,190,90,${0.25 + pulse * 0.3})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 62 + pulse * 6, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      if (flare.phase === "firing") {
        const r = flare.radius;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const g = ctx.createRadialGradient(flare.x, flare.y, Math.max(0, r - 40), flare.x, flare.y, r + 40);
        g.addColorStop(0, "rgba(255,120,40,0)");
        g.addColorStop(0.45, "rgba(255,150,60,0.16)");
        g.addColorStop(0.5, "rgba(255,236,170,0.8)");
        g.addColorStop(0.56, "rgba(255,110,60,0.2)");
        g.addColorStop(1, "rgba(255,80,50,0)");
        ctx.fillStyle = g;
        ctx.fillRect(flare.x - r - 50, flare.y - r - 50, (r + 50) * 2, (r + 50) * 2);
        ctx.strokeStyle = "rgba(255,246,208,0.8)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(flare.x, flare.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (charging) {
        const label = `${Math.ceil(Math.max(0, flare.countdown))}s`;
        ctx.save();
        ctx.translate(flare.x, flare.y + 56);
        roundPath(ctx, -27, -13, 54, 26, 13);
        ctx.fillStyle = "rgba(24,7,18,0.8)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,206,130,0.7)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        drawText(ctx, label, 0, 1, {
          size: 16,
          weight: 700,
          align: "center",
          baseline: "middle",
          color: "#fff0c9",
          glow: "rgba(255,96,40,0.95)",
          glowBlur: 12,
          letterSpacing: 1
        });
        ctx.restore();
      }
    }
  }
  function drawBursts(ctx, bursts) {
    for (const b of bursts) {
      const t = b.age / b.life;
      const r = b.radius * (0.25 + t * 0.95);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = (1 - t) * 0.9;
      ctx.strokeStyle = `hsla(${b.hue}, 100%, 76%, 0.95)`;
      ctx.lineWidth = 4 * (1 - t) + 1;
      ctx.shadowColor = "rgba(255,160,60,0.9)";
      ctx.shadowBlur = 24;
      ctx.beginPath();
      ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,70,80,0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(b.x, b.y, r * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }
  function drawSparks(ctx, sparks) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const s of sparks) {
      const t = s.age / s.life;
      ctx.globalAlpha = (1 - t) * 0.95;
      ctx.fillStyle = hsla(s.hue, 100, 72);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size * (1 - t * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawFloats(ctx, floats) {
    for (const f of floats) {
      const t = f.age / f.life;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (1 - t) * 1.8);
      drawText(ctx, f.text, f.x, f.y, {
        size: f.size,
        weight: 700,
        align: "center",
        color: f.color,
        glow: f.glow,
        glowBlur: 14,
        baseline: "middle"
      });
      ctx.restore();
    }
  }
  function drawThreatReticle(ctx, rocks, comet, time) {
    let nearest = null;
    let best = 200;
    for (const rock of rocks) {
      const d = Math.hypot(rock.x - comet.x, rock.y - comet.y);
      if (d < best) {
        best = d;
        nearest = rock;
      }
    }
    if (!nearest) return;
    const pulse = 0.6 + Math.sin(time * 9) * 0.4;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = `rgba(255,${Math.round(90 + pulse * 60)},70,${0.35 + pulse * 0.4})`;
    ctx.lineWidth = 1.1;
    const r = nearest.r + 14 + pulse * 4;
    for (let i = 0; i < 4; i++) {
      const a = i * (Math.PI / 2) + Math.PI / 4;
      ctx.beginPath();
      ctx.arc(nearest.x, nearest.y, r, a, a + 0.5);
      ctx.stroke();
    }
    ctx.restore();
  }
  var init_world = __esm({
    "src/render/world.ts"() {
      "use strict";
      init_rng();
      init_brush();
    }
  });

  // src/render/boss.ts
  function drawBoss(ctx, boss, time) {
    if (!boss.visible) return;
    const r = boss.r;
    const rand = new Rand(14260);
    ctx.save();
    ctx.translate(boss.x, boss.y);
    softPool(ctx, 0, 0, r * 5.4, "rgba(255,180,120,0.17)", "rgba(255,86,100,0.11)");
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = `rgba(255,${140 + i * 30},${90 + i * 20},${0.16 - i * 0.035})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * (1.5 + i * 0.22), r * (1.15 + i * 0.16), 0.2 + i * 0.12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    if (boss.state === "PULL" && !boss.defeated) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * Math.PI * 2 + time * 0.16;
        const start = r * (4.4 + Math.sin(i * 2.3) * 0.9);
        const cx = Math.cos(a + 0.55) * start * 0.55;
        const cy = Math.sin(a + 0.55) * start * 0.4;
        const ex = Math.cos(a) * r * 1.15;
        const ey = Math.sin(a) * r * 1.15;
        ctx.strokeStyle = `rgba(255,${120 + i % 5 * 18},90,${0.1 + i % 4 * 0.04})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * start, Math.sin(a) * start);
        ctx.quadraticCurveTo(cx, cy, ex, ey);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (boss.state === "SPIN") {
      ctx.save();
      for (const point of devourRingPositions(boss)) {
        const px = point.x - boss.x;
        const py = point.y - boss.y;
        ctx.fillStyle = "#2a1020";
        ctx.strokeStyle = "rgba(255,170,90,0.75)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        const rr = point.r;
        for (let k = 0; k < 7; k++) {
          const aa = k / 7 * Math.PI * 2;
          const rad = rr * (0.75 + k * 37 % 10 / 22);
          ctx.lineTo(px + Math.cos(aa) * rad, py + Math.sin(aa) * rad * 0.7);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.save();
    ctx.rotate(-0.16);
    const diskR = r * (2.1 + Math.sin(time * 0.5) * 0.04);
    for (let layer = 0; layer < 5; layer++) {
      const rr = diskR * (0.78 + layer * 0.12);
      const squash = 0.21 + layer * 0.017;
      const heat = 0.5 + 0.5 * Math.sin(time * 0.9 + layer * 1.7);
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createLinearGradient(-rr, 0, rr, 0);
      g.addColorStop(0, "rgba(255,70,80,0)");
      g.addColorStop(0.16, `hsla(${8 + layer * 4}, 100%, ${52 + heat * 12}%, 0.34)`);
      g.addColorStop(0.46, `hsla(${34 + layer * 5}, 100%, ${74 + heat * 12}%, 0.6)`);
      g.addColorStop(0.62, `hsla(${46 + layer * 3}, 100%, ${86 - layer * 4}%, 0.5)`);
      g.addColorStop(0.85, `hsla(${20 + layer * 4}, 100%, ${60 + heat * 8}%, 0.32)`);
      g.addColorStop(1, "rgba(255,80,70,0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 11 - layer * 1.7;
      ctx.shadowColor = "rgba(255,130,60,0.5)";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.ellipse(0, 0, rr, rr * squash, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(255,${226 - layer * 18},${168 - layer * 22},${0.14 - layer * 0.015})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, rr + 3, (rr + 3) * squash, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 3; i++) {
      const rr = diskR * (0.94 + i * 0.08);
      ctx.strokeStyle = `hsla(${30 + i * 8}, 100%, 82%, ${0.4 - i * 0.08})`;
      ctx.lineWidth = 2.2;
      ctx.shadowColor = "rgba(255,180,90,0.8)";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.ellipse(0, 0, rr, rr * 0.23, 0, boss.ringAngle * 0.4 + i * 1.1, boss.ringAngle * 0.4 + i * 1.1 + 1.7);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    ctx.restore();
    const hole = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r);
    hole.addColorStop(0, "#050208");
    hole.addColorStop(0.72, "#0b0410");
    hole.addColorStop(0.94, "#1b0a1e");
    hole.addColorStop(1, "#3b1424");
    ctx.fillStyle = hole;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = "rgba(255,224,170,0.85)";
    ctx.lineWidth = 2.2;
    ctx.shadowColor = "rgba(255,142,60,0.9)";
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.arc(0, 0, r + 1.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    const segs = boss.maxHp;
    const hpRadius = r + 16;
    for (let i = 0; i < segs; i++) {
      const a0 = -Math.PI / 2 + i / segs * Math.PI * 2 + 0.09;
      const a1 = a0 + Math.PI * 2 / segs - 0.18;
      const alive = i < boss.hp;
      ctx.save();
      ctx.strokeStyle = alive ? "rgba(255,214,132,1)" : "rgba(255,82,74,0.45)";
      ctx.lineWidth = 5;
      if (alive) {
        ctx.shadowColor = "rgba(255,170,60,1)";
        ctx.shadowBlur = 16;
      }
      ctx.beginPath();
      ctx.arc(0, 0, hpRadius, a0, a1);
      ctx.stroke();
      ctx.restore();
    }
    drawText(ctx, `HP ${boss.hp}/${boss.maxHp}`, 0, r * 0.72, {
      size: 16,
      weight: 700,
      align: "center",
      color: "#ffe6b0",
      glow: "rgba(255,110,50,0.95)",
      glowBlur: 12,
      letterSpacing: 1.5
    });
    const stateText = boss.defeated ? "COLLAPSED" : boss.state === "LOOM" ? "PULL" : boss.state;
    drawText(ctx, stateText, 0, -r - 36, {
      size: boss.state === "LOOM" ? 26 : 32,
      weight: 700,
      align: "center",
      color: "#fff3d4",
      glow: "rgba(255,90,60,1)",
      glowBlur: 20,
      letterSpacing: boss.state === "LOOM" ? 5 : 10
    });
    const meterW = r * 2.2;
    const t = Math.min(1, boss.stateTime / boss.stateDuration);
    ctx.save();
    ctx.fillStyle = "rgba(30,8,20,0.55)";
    ctx.fillRect(-meterW / 2, -r - 26, meterW, 3);
    ctx.fillStyle = "rgba(255,214,138,0.9)";
    ctx.fillRect(-meterW / 2, -r - 26, meterW * (1 - t), 3);
    ctx.restore();
    drawText(ctx, "THE VOID KING", 1.5, r + 79.5, {
      size: 12,
      weight: 700,
      align: "center",
      color: "rgba(28,5,16,0.8)",
      letterSpacing: 5
    });
    ctx.save();
    ctx.font = '700 12px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.letterSpacing = "5px";
    ctx.textAlign = "center";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(16,4,15,0.92)";
    ctx.strokeText("THE VOID KING", 0, r + 78);
    ctx.restore();
    drawText(ctx, "THE VOID KING", 0, r + 78, {
      size: 12,
      weight: 700,
      align: "center",
      color: "rgba(255,238,206,0.92)",
      glow: "rgba(255,80,50,0.8)",
      glowBlur: 10,
      letterSpacing: 5
    });
    ctx.restore();
    if (boss.state === "DEVOUR" && boss.hostile) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = `rgba(255,70,70,${0.22 + Math.sin(time * 8) * 0.12})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y, r * 4.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }
  var init_boss2 = __esm({
    "src/render/boss.ts"() {
      "use strict";
      init_boss();
      init_rng();
      init_brush();
    }
  });

  // src/render/hud.ts
  function drawHud(ctx, state, opts = {}) {
    ctx.save();
    if (opts.dim) ctx.globalAlpha = 1 - opts.dim;
    drawWordmark(ctx);
    if (opts.cover) drawRule(ctx);
    drawScore(ctx, state);
    drawWaveClock(ctx, state);
    drawLives(ctx, state);
    drawHull(ctx, state);
    drawShards2(ctx, state);
    if (opts.flareTracker !== false && state.flares.some((f) => f.phase === "charging")) {
      drawFlareTracker(ctx, state);
    }
    if (opts.controls) {
      drawText(ctx, "ARROWS / WASD FLY  \xB7  B BURST  \xB7  O ORBIT LOCK  \xB7  R RESTART", 640, 704, {
        size: 9.5,
        align: "center",
        color: "rgba(255,238,210,0.68)",
        glow: "rgba(70,16,20,0.9)",
        glowBlur: 6,
        letterSpacing: 2.2
      });
    }
    ctx.restore();
  }
  function drawWordmark(ctx) {
    drawText(ctx, "VOID", 48, 50, {
      size: 26,
      weight: 700,
      color: "#fff1cf",
      glow: "rgba(255,112,44,0.9)",
      glowBlur: 18,
      letterSpacing: 4
    });
    drawText(ctx, "SLING", 48 + 74, 50, {
      size: 26,
      weight: 700,
      color: "#ffb45a",
      glow: "rgba(255,90,60,0.9)",
      glowBlur: 18,
      letterSpacing: 6
    });
    ctx.save();
    ctx.translate(48 + 171, 42);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = "rgba(255,206,128,0.85)";
    ctx.fillRect(-2.5, -2.5, 5, 5);
    ctx.restore();
    hairline(ctx, 48, 58, 232, "rgba(255,205,130,0.42)");
  }
  function drawRule(ctx) {
    drawText(ctx, "SLINGSHOT THE PLANETS \u2014 THE CLOSER, THE FASTER.", 48, 80, {
      size: 11,
      weight: 700,
      color: "rgba(255,236,205,0.82)",
      letterSpacing: 1.4,
      glow: "rgba(120,30,20,0.7)",
      glowBlur: 6
    });
    drawText(ctx, "EAT THE SHARDS. DON'T TOUCH THE DARK.", 48, 96, {
      size: 11,
      weight: 700,
      color: "rgba(255,184,124,0.86)",
      letterSpacing: 1.4,
      glow: "rgba(120,30,20,0.7)",
      glowBlur: 6
    });
  }
  function drawScore(ctx, state) {
    drawText(ctx, "SCORE", 48, 124, {
      size: 9,
      weight: 700,
      color: "rgba(255,214,150,0.72)",
      letterSpacing: 5
    });
    drawText(ctx, formatNum(state.score), 46, 172, {
      size: 48,
      weight: 700,
      font: 'Georgia, "Palatino Linotype", serif',
      color: gildedGradient(ctx, 48, 172, 300, 62),
      glow: "rgba(255,120,44,0.95)",
      glowBlur: 22,
      letterSpacing: -1
    });
    drawText(ctx, `BEST ${formatNum(state.best)}`, 48, 192, {
      size: 9.5,
      weight: 700,
      color: "rgba(255,226,184,0.6)",
      letterSpacing: 3.2
    });
  }
  function drawWaveClock(ctx, state) {
    const right = 1232;
    drawText(ctx, `WAVE ${state.wave} \xB7 ${state.waveName}`, right, 50, {
      size: 13,
      weight: 700,
      align: "right",
      color: "#ffe6ba",
      glow: "rgba(255,100,50,0.75)",
      glowBlur: 10,
      letterSpacing: 3.4
    });
    drawText(ctx, formatClock(state.waveTimer), right, 112, {
      size: 44,
      weight: 700,
      font: 'Georgia, "Palatino Linotype", serif',
      align: "right",
      color: gildedGradient(ctx, right - 130, 112, 130, 55),
      glow: state.waveTimer < 10 ? "rgba(255,70,60,1)" : "rgba(255,130,50,0.9)",
      glowBlur: 20,
      letterSpacing: -1
    });
    drawText(ctx, "\u2014 WAVE ENDS", right, 132, {
      size: 9,
      weight: 700,
      align: "right",
      color: "rgba(255,214,160,0.66)",
      letterSpacing: 3.4
    });
  }
  function drawLives(ctx, state) {
    const x = 48;
    const y = 654;
    drawText(ctx, "LIVES", x, y, {
      size: 9.5,
      weight: 700,
      color: "rgba(255,224,166,0.8)",
      glow: "rgba(70,16,20,0.85)",
      glowBlur: 5,
      letterSpacing: 4
    });
    drawText(ctx, String(state.lives), x + 46, y + 22, {
      size: 24,
      weight: 700,
      font: "Georgia, serif",
      color: "#ffefc9",
      glow: "rgba(255,120,50,0.8)",
      glowBlur: 10
    });
    for (let i = 0; i < 3; i++) {
      const px = x + 70 + i * 21;
      const alive = i < state.lives;
      ctx.save();
      ctx.translate(px, y + 11);
      ctx.globalAlpha = alive ? 1 : 0.22;
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 8);
      g.addColorStop(0, "#fff6dc");
      g.addColorStop(0.4, "#ffb861");
      g.addColorStop(1, "rgba(255,90,60,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = alive ? "#fff3d2" : "rgba(255,220,180,0.5)";
      ctx.beginPath();
      ctx.arc(0, 0, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  function drawHull(ctx, state) {
    const x = 468;
    const y = 654;
    const width = 268;
    const pct = Math.max(0, Math.min(1, state.hull / state.hullMax));
    drawText(ctx, "HULL", x, y, {
      size: 9.5,
      weight: 700,
      color: "rgba(255,224,166,0.8)",
      glow: "rgba(70,16,20,0.85)",
      glowBlur: 5,
      letterSpacing: 4
    });
    drawText(ctx, `${Math.round(pct * 100)}%`, x + width, y + 20, {
      size: 22,
      weight: 700,
      font: "Georgia, serif",
      align: "right",
      color: pct < 0.35 ? "#ff8f7a" : "#ffeac0",
      glow: pct < 0.35 ? "rgba(255,60,50,0.95)" : "rgba(255,130,60,0.7)",
      glowBlur: 12
    });
    const barY = y + 28;
    ctx.save();
    ctx.fillStyle = "rgba(255,206,140,0.14)";
    ctx.fillRect(x, barY, width, 3);
    const fill = ctx.createLinearGradient(x, barY, x + width, barY);
    fill.addColorStop(0, pct < 0.35 ? "#ff5a52" : "#79f0c8");
    fill.addColorStop(0.55, pct < 0.35 ? "#ff9060" : "#ffd477");
    fill.addColorStop(1, pct < 0.35 ? "#ffb27a" : "#ff9a5a");
    ctx.fillStyle = fill;
    ctx.shadowColor = pct < 0.35 ? "rgba(255,70,60,0.9)" : "rgba(255,170,90,0.8)";
    ctx.shadowBlur = 9;
    ctx.fillRect(x, barY, width * pct, 3);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(255,220,170,0.35)";
    for (let i = 0; i <= 4; i++) {
      ctx.fillRect(x + width / 4 * i, barY + 5, 1, 3);
    }
    ctx.restore();
  }
  function drawShards2(ctx, state) {
    const right = 1232;
    const y = 654;
    drawText(ctx, "SHARDS", right - 48, y, {
      size: 9.5,
      weight: 700,
      align: "right",
      color: "rgba(255,224,166,0.8)",
      glow: "rgba(70,16,20,0.85)",
      glowBlur: 5,
      letterSpacing: 4
    });
    drawText(ctx, String(state.shards), right, y + 22, {
      size: 24,
      weight: 700,
      font: "Georgia, serif",
      align: "right",
      color: "#ffe9b8",
      glow: "rgba(255,160,60,0.85)",
      glowBlur: 12
    });
    ctx.save();
    ctx.translate(right - 2, y - 7);
    const g = ctx.createLinearGradient(-5, -5, 5, 5);
    g.addColorStop(0, "#fffbe8");
    g.addColorStop(0.6, "#ffc766");
    g.addColorStop(1, "#f07630");
    ctx.fillStyle = g;
    ctx.shadowColor = "rgba(255,180,70,0.9)";
    ctx.shadowBlur = 9;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(4.6, 0);
    ctx.lineTo(0, 6);
    ctx.lineTo(-4.6, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function drawFlareTracker(ctx, state) {
    let count = 0;
    let soonest = Infinity;
    for (const f of state.flares) {
      if (f.phase !== "charging") continue;
      count += 1;
      soonest = Math.min(soonest, f.countdown);
    }
    if (count === 0) return;
    const label = `FLARES \xB7 ${count} INCOMING \xB7 ${Math.ceil(soonest)}s`;
    const right = 1232;
    const y = 176;
    const pulse = 0.7 + Math.sin(state.time * 5) * 0.3;
    drawText(ctx, label, right, y, {
      size: 11,
      weight: 700,
      align: "right",
      color: soonest < 4 ? "#ffd3a0" : "rgba(255,226,190,0.85)",
      glow: `rgba(255,${soonest < 4 ? 70 : 130},55,${pulse})`,
      glowBlur: 16,
      letterSpacing: 2.2
    });
  }
  var HUD_INK;
  var init_hud = __esm({
    "src/render/hud.ts"() {
      "use strict";
      init_state();
      init_config();
      init_brush();
      HUD_INK = {
        cream: PALETTE.cream,
        gold: PALETTE.gold,
        rule: rgba("#ffcd82", 0.3)
      };
    }
  });

  // src/render/screens.ts
  function drawVeil(ctx, strength = 0.55) {
    ctx.save();
    const g = ctx.createRadialGradient(640, 330, 120, 640, 360, 760);
    g.addColorStop(0, `rgba(26,8,22,${0.18 * strength})`);
    g.addColorStop(0.55, `rgba(22,7,20,${0.5 * strength})`);
    g.addColorStop(1, `rgba(10,3,12,${0.86 * strength})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1280, 720);
    ctx.restore();
  }
  function drawCoverOverlay(ctx, state) {
    ctx.save();
    ctx.translate(540, 322);
    ctx.rotate(-0.2);
    drawText(ctx, "SLINGSHOT!", 3, 5, {
      size: 62,
      weight: 700,
      italic: true,
      font: 'Georgia, "Palatino Linotype", serif',
      align: "center",
      color: "rgba(42,8,22,0.62)",
      letterSpacing: -1
    });
    drawText(ctx, "SLINGSHOT!", 0, 0, {
      size: 62,
      weight: 700,
      italic: true,
      font: 'Georgia, "Palatino Linotype", serif',
      align: "center",
      color: gildedGradient(ctx, 0, 0, 440, 80),
      glow: "rgba(255,92,38,1)",
      glowBlur: 32,
      letterSpacing: -1
    });
    ctx.restore();
    ctx.save();
    ctx.translate(790, 412);
    ctx.rotate(-0.2);
    drawText(ctx, "x8", 4, 6, {
      size: 96,
      weight: 700,
      italic: true,
      font: 'Georgia, "Palatino Linotype", serif',
      align: "center",
      color: "rgba(42,8,22,0.62)",
      letterSpacing: -4
    });
    drawText(ctx, "x8", 0, 0, {
      size: 100,
      weight: 700,
      italic: true,
      font: 'Georgia, "Palatino Linotype", serif',
      align: "center",
      color: gildedGradient(ctx, 0, 0, 220, 120),
      glow: "rgba(255,84,36,1)",
      glowBlur: 40,
      letterSpacing: -4
    });
    ctx.restore();
    drawText(ctx, "FLARES \xB7 2 INCOMING \xB7 8s", 1232, 606, {
      size: 11.5,
      weight: 700,
      align: "right",
      color: "#ffdcaa",
      glow: "rgba(255,86,50,0.95)",
      glowBlur: 18,
      letterSpacing: 2.4
    });
    ctx.save();
    ctx.strokeStyle = "rgba(255,150,90,0.4)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(1148, 594);
    ctx.lineTo(1168, 566);
    ctx.stroke();
    ctx.restore();
  }
  function drawStarfallSky(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(860, 180, 10, 860, 180, 520);
    g.addColorStop(0, "rgba(255,252,232,0.55)");
    g.addColorStop(0.18, "rgba(255,224,152,0.28)");
    g.addColorStop(0.55, "rgba(255,132,90,0.1)");
    g.addColorStop(1, "rgba(255,80,110,0)");
    ctx.fillStyle = g;
    ctx.fillRect(300, -100, 1100, 900);
    for (let i = 0; i < 26; i++) {
      const angle = i / 26 * Math.PI * 2;
      ctx.strokeStyle = `rgba(255,${180 + i % 4 * 15},${110 + i % 3 * 20},0.12)`;
      ctx.lineWidth = 1 + i % 3;
      ctx.beginPath();
      ctx.moveTo(860 + Math.cos(angle) * 40, 180 + Math.sin(angle) * 24);
      ctx.lineTo(860 + Math.cos(angle) * (260 + i % 5 * 60), 180 + Math.sin(angle) * (150 + i % 4 * 40));
      ctx.stroke();
    }
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 34; i++) {
      const x = (i * 137.5 + 60) % 1220;
      const y = (i * 91 + 40) % 560;
      const len = 40 + i % 7 * 22;
      const grad = ctx.createLinearGradient(x, y, x - 70, y + len);
      grad.addColorStop(0, "rgba(255,246,210,0.5)");
      grad.addColorStop(0.5, "rgba(255,190,100,0.24)");
      grad.addColorStop(1, "rgba(255,110,90,0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1 + i % 3 * 0.7;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 70, y + len);
      ctx.stroke();
    }
    ctx.restore();
  }
  function drawPickScreen(ctx, state) {
    drawVeil(ctx, 0.62);
    softPool(ctx, 640, 300, 460, "rgba(255,172,100,0.12)", "rgba(255,100,70,0.05)");
    drawText(ctx, `WAVE ${state.wave} CLEARED`, 640, 96, {
      size: 11,
      weight: 700,
      align: "center",
      color: "rgba(255,220,160,0.82)",
      letterSpacing: 7,
      glow: "rgba(255,110,50,0.8)",
      glowBlur: 12
    });
    drawText(ctx, "CHOOSE YOUR EDGE", 640, 148, {
      size: 40,
      weight: 700,
      font: 'Georgia, "Palatino Linotype", serif',
      align: "center",
      color: gildedGradient(ctx, 330, 148, 620, 52),
      glow: "rgba(255,100,40,0.9)",
      glowBlur: 26,
      letterSpacing: 1
    });
    drawText(ctx, "ONE UPGRADE. THE SYSTEM KEEPS MOVING.", 640, 172, {
      size: 9,
      weight: 700,
      align: "center",
      color: "rgba(255,226,190,0.55)",
      letterSpacing: 4
    });
    const cardW = 320;
    const cardH = 316;
    const y = 206;
    const gap = 32;
    const startX = (1280 - (cardW * 3 + gap * 2)) / 2;
    state.pickChoices.slice(0, 3).forEach((id, index) => {
      const def = upgradeById(id);
      const x = startX + index * (cardW + gap);
      const hover = false;
      paintedPanel(ctx, x, y, cardW, cardH, 14, {
        tint: index === 0 ? "rgba(58,22,34,0.9)" : "rgba(42,15,32,0.88)",
        alpha: hover ? 1 : 0.96
      });
      ctx.save();
      roundPath(ctx, x + 18, y + 18, 26, 26, 13);
      ctx.fillStyle = "rgba(255,205,120,0.1)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,210,130,0.5)";
      ctx.lineWidth = 1;
      ctx.stroke();
      drawText(ctx, String(index + 1), x + 31, y + 32, {
        size: 13,
        weight: 700,
        align: "center",
        baseline: "middle",
        color: "#ffe9bd",
        glow: "rgba(255,120,50,0.8)",
        glowBlur: 8
      });
      ctx.restore();
      drawGlyph(ctx, def.glyph, x + cardW / 2, y + 104, 54, def.tone);
      drawText(ctx, def.title, x + cardW / 2, y + 168, {
        size: 20,
        weight: 700,
        align: "center",
        color: "#ffefcf",
        glow: "rgba(255,104,44,0.85)",
        glowBlur: 14,
        letterSpacing: 1.6
      });
      drawText(ctx, def.kicker, x + cardW / 2, y + 190, {
        size: 9,
        weight: 700,
        align: "center",
        color: rgba(def.tone, 0.85),
        letterSpacing: 3
      });
      hairline(ctx, x + 34, y + 206, x + cardW - 34, "rgba(255,205,120,0.28)");
      drawWrapped(ctx, def.detail, x + cardW / 2, y + 230, cardW - 60, 16, {
        size: 12,
        align: "center",
        color: "rgba(255,236,208,0.7)",
        font: '"Trebuchet MS", sans-serif'
      });
      drawText(ctx, `PRESS ${index + 1}`, x + cardW / 2, y + cardH - 18, {
        size: 8.5,
        weight: 700,
        align: "center",
        color: "rgba(255,214,150,0.6)",
        letterSpacing: 4
      });
    });
    drawText(ctx, "1 / 2 / 3  \u2014  TAKE ONE  \xB7  B BURST SPENDS 10 SHARDS  \xB7  O ORBIT LOCK SPENDS 5", 640, 566, {
      size: 10,
      weight: 700,
      align: "center",
      color: "rgba(255,222,175,0.6)",
      letterSpacing: 2.4
    });
  }
  function drawGameOverScreen(ctx, state) {
    drawVeil(ctx, 0.78);
    softPool(ctx, 360, 280, 380, "rgba(255,148,80,0.16)", "rgba(255,80,70,0.05)");
    drawText(ctx, "GAME OVER", 640, 72, {
      size: 13,
      weight: 700,
      align: "center",
      color: "#ffb2a0",
      letterSpacing: 11,
      glow: "rgba(255,70,60,0.95)",
      glowBlur: 18
    });
    drawText(ctx, "FINAL SCORE", 100, 132, {
      size: 9,
      weight: 700,
      color: "rgba(255,214,150,0.7)",
      letterSpacing: 5
    });
    drawText(ctx, formatNum(state.score), 96, 264, {
      size: 132,
      weight: 700,
      font: 'Georgia, "Palatino Linotype", serif',
      color: gildedGradient(ctx, 96, 264, 560, 152),
      glow: "rgba(255,104,44,1)",
      glowBlur: 40,
      letterSpacing: -5
    });
    drawText(ctx, "DEATH BY", 102, 314, {
      size: 8.5,
      weight: 700,
      color: "rgba(255,170,140,0.75)",
      letterSpacing: 5
    });
    drawWrapped(ctx, state.deathReason || "THE DARK", 102, 340, 470, 20, {
      size: 16,
      color: "#ffc7a4",
      font: "Georgia, serif"
    });
    ctx.save();
    const ruleY = 392;
    hairline(ctx, 100, ruleY, 600, "rgba(255,190,130,0.3)");
    ctx.restore();
    drawText(ctx, "BOSS SLAIN: THE VOID KING", 100, 434, {
      size: 15,
      weight: 700,
      color: "#ffe2ac",
      glow: "rgba(255,120,50,0.85)",
      glowBlur: 12,
      letterSpacing: 1.4
    });
    drawText(ctx, `MAX CHAIN x${state.maxChain}`, 100, 466, {
      size: 15,
      weight: 700,
      color: "#ffe2ac",
      glow: "rgba(255,120,50,0.7)",
      glowBlur: 10,
      letterSpacing: 1.4
    });
    drawText(ctx, `BEST ${formatNum(state.best)} \xB7 RUNS ${state.runs}`, 100, 498, {
      size: 12,
      weight: 700,
      color: "rgba(255,228,188,0.72)",
      letterSpacing: 2.6
    });
    ctx.save();
    roundPath(ctx, 96, 548, 520, 50, 8);
    ctx.fillStyle = "rgba(255,190,110,0.07)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,210,130,0.4)";
    ctx.lineWidth = 1;
    ctx.stroke();
    drawText(ctx, "PRESS R \u2014 INSTANT RESTART", 356, 580, {
      size: 19,
      weight: 700,
      align: "center",
      color: gildedGradient(ctx, 180, 580, 380, 26),
      glow: "rgba(255,120,50,0.95)",
      glowBlur: 20,
      letterSpacing: 2.2
    });
    ctx.restore();
    const lx = 700;
    const lxRight = 1180;
    drawText(ctx, "RUN LEDGER", lx, 132, {
      size: 9,
      weight: 700,
      color: "rgba(255,214,150,0.7)",
      letterSpacing: 5
    });
    drawText(ctx, `WAVE ${state.wave} \xB7 ${state.waveName}`, lxRight, 132, {
      size: 9,
      weight: 700,
      align: "right",
      color: "rgba(255,214,150,0.55)",
      letterSpacing: 3.4
    });
    hairline(ctx, lx, 144, lxRight, "rgba(255,205,120,0.32)");
    const total = SCORE_BREAKDOWN.reduce((sum, line) => sum + line.value, 0);
    SCORE_BREAKDOWN.forEach((line, i) => {
      const y = 178 + i * 38;
      drawText(ctx, line.label, lx, y, {
        size: 11,
        weight: 700,
        color: "rgba(255,232,200,0.72)",
        letterSpacing: 2.6
      });
      drawText(ctx, formatNum(line.value), lxRight, y, {
        size: 16,
        weight: 700,
        align: "right",
        font: "Georgia, serif",
        color: "#ffe7b6",
        glow: "rgba(255,120,50,0.5)",
        glowBlur: 8
      });
      ctx.save();
      ctx.fillStyle = "rgba(255,210,140,0.14)";
      ctx.fillRect(lx, y + 12, lxRight - lx, 1);
      ctx.fillStyle = "rgba(255,190,100,0.5)";
      ctx.fillRect(lx, y + 12, (lxRight - lx) * (line.value / total), 1);
      ctx.restore();
    });
    hairline(ctx, lx, 410, lxRight, "rgba(255,205,120,0.4)");
    drawText(ctx, "TOTAL", lx, 440, {
      size: 10,
      weight: 700,
      color: "rgba(255,226,184,0.8)",
      letterSpacing: 4.5
    });
    drawText(ctx, formatNum(total), lxRight, 442, {
      size: 24,
      weight: 700,
      align: "right",
      font: "Georgia, serif",
      color: gildedGradient(ctx, lxRight - 120, 442, 120, 28),
      glow: "rgba(255,120,50,0.7)",
      glowBlur: 12
    });
    drawText(ctx, '"THE CLOSER, THE FASTER \u2014 AND YOU WERE CLOSE."', lx, 520, {
      size: 10,
      weight: 400,
      italic: true,
      font: "Georgia, serif",
      color: "rgba(255,224,190,0.45)",
      letterSpacing: 1
    });
    drawText(ctx, "SECTOR ORIN \xB7 THE LAST DAWN", lx, 546, {
      size: 8,
      weight: 700,
      color: "rgba(255,214,160,0.32)",
      letterSpacing: 3
    });
  }
  function drawVictoryScreen(ctx, state) {
    drawVeil(ctx, 0.66);
    softPool(ctx, 640, 300, 520, "rgba(255,220,160,0.22)", "rgba(255,150,80,0.08)");
    drawText(ctx, "WAVE 9 \xB7 DAWN", 640, 150, {
      size: 12,
      weight: 700,
      align: "center",
      color: "#ffe6b4",
      letterSpacing: 8,
      glow: "rgba(255,160,70,0.9)",
      glowBlur: 16
    });
    drawText(ctx, "THE SYSTEM BREAKS", 640, 226, {
      size: 54,
      weight: 700,
      font: "Georgia, serif",
      align: "center",
      color: gildedGradient(ctx, 300, 226, 680, 66),
      glow: "rgba(255,150,60,1)",
      glowBlur: 36,
      letterSpacing: 2
    });
    drawText(ctx, formatNum(state.score), 640, 330, {
      size: 92,
      weight: 700,
      font: "Georgia, serif",
      align: "center",
      color: "#fff1cf",
      glow: "rgba(255,120,50,0.9)",
      glowBlur: 30
    });
    drawText(ctx, "YOU SLINGSHOT THE LAST LIGHT OUT OF THE VOID", 640, 378, {
      size: 10,
      weight: 700,
      align: "center",
      color: "rgba(255,230,190,0.62)",
      letterSpacing: 4
    });
    drawText(ctx, "PRESS R \u2014 FLY AGAIN", 640, 470, {
      size: 18,
      weight: 700,
      align: "center",
      color: "#ffe3a8",
      glow: "rgba(255,120,50,0.9)",
      glowBlur: 18,
      letterSpacing: 3
    });
  }
  function drawGlyph(ctx, glyph, x, y, size, tone) {
    ctx.save();
    ctx.translate(x, y);
    softPool(ctx, 0, 0, size * 1.9, rgba(tone, 0.18), rgba(tone, 0.05));
    ctx.strokeStyle = tone;
    ctx.fillStyle = tone;
    ctx.shadowColor = rgba(tone, 0.8);
    ctx.shadowBlur = 12;
    ctx.lineWidth = 1.6;
    if (glyph === "sling") {
      ctx.beginPath();
      ctx.arc(-6, 2, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = rgba(tone, 0.45);
      ctx.beginPath();
      ctx.ellipse(-6, 2, 33, 10, -0.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#fff4d6";
      ctx.beginPath();
      ctx.arc(30, -12, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = rgba("#fff4d6", 0.6);
      ctx.beginPath();
      ctx.arc(30, -12, 20, 3.4, 5.4);
      ctx.stroke();
    } else if (glyph === "burst") {
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = rgba(tone, 0.4);
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2;
        ctx.fillStyle = tone;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 34, Math.sin(a) * 34, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (glyph === "hull") {
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.lineTo(26, -16);
      ctx.lineTo(21, 18);
      ctx.lineTo(0, 30);
      ctx.lineTo(-21, 18);
      ctx.lineTo(-26, -16);
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = rgba(tone, 0.4);
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(0, 18);
      ctx.stroke();
      ctx.fillStyle = "#fff4d6";
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (glyph === "life") {
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const a = Math.PI + (i - 2) * 0.42;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 12);
        ctx.lineTo(Math.cos(a) * 28, Math.sin(a) * 28);
        ctx.stroke();
      }
      sparkle(ctx, 0, 0, 16, rgba(tone, 0.7), 0.7);
    } else if (glyph === "chain") {
      ctx.beginPath();
      ctx.arc(-9, 0, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(9, 0, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = rgba(tone, 0.4);
      ctx.beginPath();
      ctx.moveTo(-20, 0);
      ctx.lineTo(20, 0);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.lineTo(18, 0);
      ctx.lineTo(0, 30);
      ctx.lineTo(-18, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = rgba(tone, 0.45);
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(0, 18);
      ctx.moveTo(-9, 0);
      ctx.lineTo(9, 0);
      ctx.stroke();
      quadStar(ctx, 24, -20, 9, rgba(tone, 0.8), 0.8);
    }
    ctx.restore();
  }
  function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, style) {
    ctx.save();
    ctx.font = `${style.size}px ${style.font ?? "Georgia, serif"}`;
    ctx.textAlign = style.align ?? "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = style.color;
    const words = text.split(" ");
    let line = "";
    let cursor = y;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, cursor);
        line = word;
        cursor += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, cursor);
    ctx.restore();
  }
  var init_screens = __esm({
    "src/render/screens.ts"() {
      "use strict";
      init_config();
      init_state();
      init_upgrades();
      init_brush();
    }
  });

  // src/render/scene.ts
  var scene_exports = {};
  __export(scene_exports, {
    renderScene: () => renderScene
  });
  function renderScene(ctx, state, opts = {}) {
    ctx.save();
    ctx.clearRect(0, 0, VIEW.width, VIEW.height);
    const shakeX = state.staged ? 0 : Math.sin(state.time * 91) * state.shake * 0.55;
    const shakeY = state.staged ? 0 : Math.cos(state.time * 73) * state.shake * 0.4;
    ctx.save();
    ctx.translate(shakeX, shakeY);
    const backdrop = backdropFor(state.seed, opts.starfall ? 1 : 0.92);
    ctx.drawImage(backdrop, -12, -12, VIEW.width + 24, VIEW.height + 24);
    if (opts.starfall) drawStarfallSky(ctx);
    softPool(ctx, 300, 470, 320, "rgba(255,150,80,0.12)", "rgba(255,80,70,0.04)");
    softPool(ctx, 1010, 330, 250, "rgba(255,110,120,0.1)", "rgba(255,80,90,0.03)");
    const gameOver = state.mode === "gameover";
    if (!gameOver) {
      for (const planet of state.planets) {
        drawPlanet(ctx, planet, state.time);
      }
    }
    drawFlares(ctx, state.flares, state.time);
    if (state.boss) drawBoss(ctx, state.boss, state.time);
    if (!gameOver) {
      drawShards(ctx, state.shardsOnField, state.time);
      drawRocks(ctx, state.rocks, state.comet, state.time);
      if (state.mode === "playing") drawThreatReticle(ctx, state.rocks, state.comet, state.time);
      drawBursts(ctx, state.bursts);
    }
    if (state.mode === "playing" && (state.comet.alive || state.staged)) {
      drawComet(ctx, state.comet, state.time, {
        invuln: state.invuln,
        multiplier: opts.cover ? 1 : state.multiplier,
        frozen: state.staged
      });
    }
    drawSparks(ctx, state.sparks);
    drawFloats(ctx, state.floats);
    ctx.restore();
    if (state.mode === "pick") {
      drawPickScreen(ctx, state);
      drawHud(ctx, state, { dim: 0.12 });
    } else if (state.mode === "gameover") {
      drawGameOverScreen(ctx, state);
    } else if (state.mode === "victory") {
      drawVictoryScreen(ctx, state);
    } else {
      drawHud(ctx, state, {
        cover: opts.cover,
        controls: !opts.cover,
        flareTracker: !opts.cover
      });
      drawToasts(ctx, state);
    }
    if (opts.cover) {
      drawCoverOverlay(ctx, state);
    }
    if (opts.starfall) {
      drawStarfallBanner(ctx);
    }
    overlayGrain(ctx, state.seed ^ 753, 0.035, VIEW.width, VIEW.height);
    screenVignette(ctx, VIEW.width, VIEW.height, 0.85);
    if (state.flash > 0.01) {
      ctx.fillStyle = `rgba(255,228,180,${Math.min(0.5, state.flash * 0.45)})`;
      ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    }
    if (state.hitFlash > 0.01) {
      const g = ctx.createRadialGradient(640, 360, 200, 640, 360, 760);
      g.addColorStop(0, "rgba(255,50,50,0)");
      g.addColorStop(1, `rgba(255,40,50,${Math.min(0.5, state.hitFlash * 0.4)})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    }
    ctx.restore();
  }
  function drawStarfallBanner(ctx) {
    ctx.save();
    ctx.globalAlpha = 0.84;
    drawText(ctx, "STARFALL", 640, 198, {
      size: 66,
      weight: 700,
      font: 'Georgia, "Palatino Linotype", serif',
      align: "center",
      color: gildedGradient(ctx, 260, 198, 760, 80),
      glow: "rgba(255,120,40,0.95)",
      glowBlur: 40,
      letterSpacing: 24
    });
    ctx.restore();
  }
  function drawToasts(ctx, state) {
    state.toasts.forEach((toast2, i) => {
      const t = toast2.age / toast2.life;
      const alpha = Math.min(1, t * 5) * (1 - Math.pow(Math.max(0, t - 0.7) / 0.3, 2));
      const color = toast2.tone === "rose" ? "#ffb09a" : toast2.tone === "jade" ? "#a8f4d8" : "#ffe1a8";
      const glow = toast2.tone === "rose" ? "rgba(255,70,60,0.9)" : toast2.tone === "jade" ? "rgba(60,230,180,0.8)" : "rgba(255,120,50,0.9)";
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      drawText(ctx, toast2.text, 640, 628 - i * 18, {
        size: 10.5,
        weight: 700,
        align: "center",
        color,
        glow,
        glowBlur: 12,
        letterSpacing: 3.4
      });
      ctx.restore();
    });
  }
  var init_scene = __esm({
    "src/render/scene.ts"() {
      "use strict";
      init_config();
      init_backdrop();
      init_planets2();
      init_world();
      init_boss2();
      init_hud();
      init_screens();
      init_brush();
    }
  });

  // main.ts
  var FIXED_STEP = 1 / 60;
  var MAX_FRAME = 0.1;
  function clamp(value, min, max) {
    return value < min ? min : value > max ? max : value;
  }
  var CANVAS_WIDTH = 1280;
  var CANVAS_HEIGHT = 720;
  var SHOT_KINDS = ["cover", "pick", "gameover", "starfall"];
  async function bootBrowser() {
    const [{ VIEW: VIEW2, FIXED_SEED: FIXED_SEED2 }, input, stateModule, updateModule, stagedModule, sceneModule] = await Promise.all([
      Promise.resolve().then(() => (init_config(), config_exports)),
      Promise.resolve().then(() => (init_input(), input_exports)),
      Promise.resolve().then(() => (init_state(), state_exports)),
      Promise.resolve().then(() => (init_update(), update_exports)),
      Promise.resolve().then(() => (init_staged(), staged_exports)),
      Promise.resolve().then(() => (init_scene(), scene_exports))
    ]);
    const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("VOIDSLING needs a 2D canvas");
    const params = new URLSearchParams(window.location.search);
    const shot = params.get("shot");
    const seed = Number(params.get("seed") ?? FIXED_SEED2) >>> 0;
    const fitCanvas = () => {
      const scale = clamp(
        Math.min(window.innerWidth / VIEW2.width, window.innerHeight / VIEW2.height),
        0.2,
        2
      );
      canvas.style.width = `${Math.round(VIEW2.width * scale)}px`;
      canvas.style.height = `${Math.round(VIEW2.height * scale)}px`;
    };
    fitCanvas();
    window.addEventListener("resize", fitCanvas);
    const api = {
      ready: false,
      shot,
      seed,
      render: () => void 0
    };
    window.__VOIDSLING__ = api;
    if (shot) {
      const kind = SHOT_KINDS.includes(shot) ? shot : "cover";
      const state2 = stagedModule.buildStagedState(kind, seed);
      api.state = state2;
      api.render = () => sceneModule.renderScene(ctx, state2, {
        cover: kind === "cover",
        starfall: kind === "starfall",
        frozen: true
      });
      if (document.fonts?.ready) await document.fonts.ready;
      api.render();
      requestAnimationFrame(() => {
        api.render();
        api.ready = true;
      });
      return;
    }
    input.installInput();
    const state = stateModule.createLiveGame(seed);
    updateModule.beginWave(state, 1);
    api.state = state;
    api.render = () => sceneModule.renderScene(ctx, state);
    if (document.fonts?.ready) await document.fonts.ready;
    api.ready = true;
    let last = performance.now();
    let accumulator = 0;
    const frame = (now) => {
      const delta = Math.min(MAX_FRAME, (now - last) / 1e3);
      last = now;
      accumulator += delta;
      let guard = 0;
      while (accumulator >= FIXED_STEP && guard < 8) {
        updateModule.stepGame(state, FIXED_STEP, input.readInput());
        accumulator -= FIXED_STEP;
        guard += 1;
      }
      api.render();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  async function runNodeChecks() {
    const { runChecks } = await import("./tools/verify.mjs");
    const result = await runChecks();
    console.log(result.summary);
    for (const check of result.checks) {
      console.log(`${check.pass ? "PASS" : "FAIL"}  ${check.id}. ${check.label}`);
    }
    if (!result.pass) process.exitCode = 1;
  }
  var inBrowser = typeof window !== "undefined" && typeof document !== "undefined" && !!document.getElementById("game");
  if (inBrowser) {
    void bootBrowser();
  } else {
    void runNodeChecks();
  }
})();
