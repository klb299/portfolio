(function() {
  var modules = {
"./game.js": function(require, module, exports) {
/**
 * 织弦·青冥 (SILK & SHARD)
 * 微信小游戏主入口
 */
const { startGame } = require('./src/main');

startGame();

},
"./src/config/palette.js": function(require, module, exports) {
/**
 * 宋韵宣纸 · 水墨朱砂烫金版画色板 (Zero Light-Pollution Gallery Palette)
 * 严格 65-25-10 东方古画克制用色：
 * - 65% 温润古宣纸米白与茶染卷边 (#F5EFE2 -> #E2D3B8)
 * - 25% 徽墨炭黑、石绿孔雀青与石青花青 (#1A242B / #256B63 / #204970)
 * - 10% 朱砂印泥红 (#C73B2B) 与哑光泥金 (#B88732)
 * 全程禁用刺眼荧光与加色光污染！
 */
const PALETTE = {
  // 宣纸基底
  bgDeep: '#F2EAD9',
  bgMid: '#EAE0CA',
  bgPond: '#E6DBC2',
  paperLight: '#F8F3E8',
  paperCard: 'rgba(248, 243, 232, 0.94)',
  paperCardSoft: 'rgba(245, 239, 225, 0.86)',
  paperMuted: '#E4D8BF',

  // 徽墨文字与结构线
  ink: '#1A242B',
  inkDark: '#141C22',
  inkMid: '#374852',
  inkSoft: '#607078',
  hairline: 'rgba(26, 36, 43, 0.16)',
  shadowTint: 'rgba(26, 36, 43, 0.18)',

  // 矿物石绿 / 石青
  celadonDark: '#1B524C',
  celadon: '#256B63',
  celadonBright: '#2F8278',
  cobalt: '#204970',

  // 泥金（哑光古金，拒绝荧光黄）
  goldDeep: '#875D18',
  gold: '#B6842D',
  goldBright: '#D4A548',
  goldSoft: 'rgba(182, 132, 45, 0.24)',

  // 朱砂印泥
  vermilionDeep: '#96281C',
  vermilion: '#C73B2B',
  vermilionBright: '#D94F3D',
  vermilionSeal: 'rgba(199, 59, 43, 0.93)',

  // 浅底文字对比辅助
  ivory: '#FAF5E9',
  ivoryMuted: '#5A6970',
  porcelain: '#F6F1E4',
  panelBg: 'rgba(247, 241, 229, 0.96)',
  panelBgLight: 'rgba(251, 247, 238, 0.96)',
  panelBorder: 'rgba(182, 132, 45, 0.62)',
};

const FONTS = {
  serif: '"Songti SC", "STSong", "Noto Serif SC", "SimSun", Georgia, serif',
  sans: '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif',
  num: '"DIN Alternate", "Bahnschrift", "PingFang SC", "Helvetica Neue", sans-serif',
};

module.exports = {
  PALETTE,
  FONTS,
};

},
"./src/config/upgrades.js": function(require, module, exports) {
/**
 * 「天工秘纹」Roguelite 构筑祝福、双纹合鸣羁绊与三系终极奥义配置
 * （严格适配宋韵宣纸矿彩高对比色系，零荧光）
 */
const UPGRADES = [
  {
    id: 'long_silk',
    name: '长丝绵延',
    en: 'ENDLESS LOOM',
    icon: 'loom',
    accent: '#9E6E1E',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '金丝存续 +30%，可织上限 +2 段，阵法威力 +12%'
        : '金丝存续再 +25%，可织上限 +1 段，阵法威力 +16%',
    apply: (stats) => {
      const first = stats.maxSilkSegments <= 5;
      stats.silkLifeMul += first ? 0.30 : 0.25;
      stats.maxSilkSegments += first ? 2 : 1;
      stats.sealDamageMul += first ? 0.12 : 0.16;
    },
  },
  {
    id: 'thunder_seal',
    name: '惊蛰雷弦',
    en: 'TEMPEST SEAL',
    icon: 'lightning',
    accent: '#205B55',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '每次合阵引落 2 道青雷，链击阵外残敌并微滞'
        : '合阵落雷数 +1 道，青雷伤害提升并附短暂定身',
    apply: (stats) => {
      stats.thunderLevel = (stats.thunderLevel || 0) + 1;
      stats.sealLightningCount = 1 + stats.thunderLevel;
    },
  },
  {
    id: 'ricochet_blade',
    name: '回风折翼',
    en: 'CRESCENT RICOCHET',
    icon: 'crescent',
    accent: '#204970',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '撞壁折返提速并挥出飞驰月牙墨刃波，破空斩伤 +1'
        : '月牙剑气波幅与威力提升，折返提速与斩径扩大',
    apply: (stats) => {
      if (stats.ricochetWaveLevel === 0) {
        stats.slashDamage += 1;
      }
      stats.ricochetBoost += 0.15;
      stats.slashRadiusMul += 0.12;
      stats.ricochetWaveLevel += 1;
    },
  },
  {
    id: 'paper_cranes',
    name: '碎瓷分影',
    en: 'ORIGAMI SWARM',
    icon: 'crane',
    accent: '#B83628',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '每次合阵放飞 2 只折纸鹤，自动追斩强敌'
        : '合阵放飞纸鹤 +1 只，纸鹤斩伤同步提升',
    apply: (stats) => {
      stats.craneLevel = (stats.craneLevel || 0) + 1;
      stats.sealCranes = 1 + stats.craneLevel;
    },
  },
  {
    id: 'vermilion_thread',
    name: '焚心朱砂',
    en: 'CINNABAR EMBER',
    icon: 'ember',
    accent: '#C73B2B',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '敌魅触碰丝弦将遭朱砂灼伤并被迟缓，得分 +20%'
        : '丝弦灼伤大幅强化，且连斩得分再 +20%',
    apply: (stats) => {
      stats.silkBurnLevel += 1;
      stats.scoreMul += 0.20;
    },
  },
  {
    id: 'chrono_stillness',
    name: '太虚缓时',
    en: 'CHRONO STILL',
    icon: 'hourglass',
    accent: '#2E5668',
    maxLevel: 2,
    desc: (lvl) =>
      lvl === 0
        ? '蓄力缓时更深、持续更久，并预演两段折返弹道'
        : '缓时期间敌弹大减其速，击杀回复部分缓时灵力',
    apply: (stats) => {
      const prev = stats.chronoLevel || 0;
      stats.chronoLevel = prev + 1;
      stats.bulletTimeScale = prev === 0 ? 0.18 : 0.12;
      stats.maxFocusTime += 0.75;
      stats.previewBounces = Math.min(3, stats.previewBounces + 1);
      if (stats.chronoLevel >= 2) {
        stats.chronoFreezeBullets = true;
        stats.chronoRefillOnKill = true;
      }
    },
  },
  {
    id: 'jade_lotus',
    name: '琉璃护心',
    en: 'JADE LOTUS',
    icon: 'lotus',
    accent: '#256B63',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '立即恢复 1 瓣护心莲，上限 +1，受击释放护身墨波'
        : '恢复 1 瓣护心莲，上限 +1，护身墨波与无敌延长',
    apply: (stats, player) => {
      stats.maxHp += 1;
      player.maxHp = stats.maxHp;
      player.hp = Math.min(player.maxHp, player.hp + 1);
      stats.lotusTaken = (stats.lotusTaken || 0) + 1;
    },
  },
  {
    id: 'kintsugi_echo',
    name: '金缮共振',
    en: 'KINTSUGI ECHO',
    icon: 'bell',
    accent: '#8E621B',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '丝弦弹反敌弹时分裂为 2 枚追敌玉珠，连击更久'
        : '弹反玉珠再 +1 枚，连击维系再度延长',
    apply: (stats) => {
      stats.reflectSplit += 1;
      stats.comboDurationMul += 0.25;
    },
  },
  {
    id: 'geyao_crackle',
    name: '哥窑开片',
    en: 'GEYAO CRACKLE',
    icon: 'crackle',
    accent: '#246674',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '合阵蔓生宋瓷金丝冰裂，冻结阵缘敌魅并碎裂引爆'
        : '冰裂冻结范围与碎裂威力提升，破敌亦会连锁开片',
    apply: (stats) => {
      stats.frostCrackLevel += 1;
    },
  },
  {
    id: 'ink_pool',
    name: '墨池留韵',
    en: 'INK SANCTUARY',
    icon: 'inkpool',
    accent: '#2E4350',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '合阵后残留水墨残阵，迟缓墨蚀并定期消解敌弹'
        : '水墨残阵存续更久、墨蚀增强，并微弱牵引周遭敌魅',
    apply: (stats) => {
      stats.inkPoolLevel += 1;
    },
  },
  {
    id: 'shadow_crane',
    name: '双鹤映月',
    en: 'TWIN INK CRANE',
    icon: 'mirror_crane',
    accent: '#3F4F64',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '破空冲刺时唤出淡墨影鹤对称掠击，额外斩伤沿途敌魅'
        : '影鹤斩径更宽、伤害提升，撞壁时亦同步折返斩敌',
    apply: (stats) => {
      stats.shadowCraneLevel += 1;
    },
  },
  {
    id: 'sonic_string',
    name: '五音震弦',
    en: 'PENTATONIC WAVE',
    icon: 'soundwave',
    accent: '#9C5D24',
    maxLevel: 3,
    desc: (lvl) =>
      lvl === 0
        ? '丝弦被拨动时激荡五声墨波，震退并伤害周遭敌魅'
        : '五声墨波范围扩大、伤害提升，撞壁折返亦触发共鸣',
    apply: (stats) => {
      stats.sonicStringLevel += 1;
    },
  },
];

/**
 * 「天工合鸣」双秘纹共鸣羁绊（两项秘纹皆 ≥1 阶即刻觉醒）
 */
const SYNERGIES = [
  {
    id: 'thunder_web',
    name: '天罗雷网',
    en: 'TEMPEST LOOM',
    requires: ['long_silk', 'thunder_seal'],
    accent: '#1F6962',
    desc: '绷紧丝弦自带青雷引电，敌魅触丝即遭落雷劈斩',
  },
  {
    id: 'ember_cranes',
    name: '火鹤燎原',
    en: 'CINNABAR FLOCK',
    requires: ['vermilion_thread', 'paper_cranes'],
    accent: '#C73B2B',
    desc: '折纸灵鹤化作朱砂火鹤，命中敌魅爆裂灼热墨火环',
  },
  {
    id: 'crescent_mirror',
    name: '流光破镜',
    en: 'CRESCENT REFLECT',
    requires: ['ricochet_blade', 'kintsugi_echo'],
    accent: '#204970',
    desc: '折返月牙波沿途斩净敌方墨珠，并反手化作追敌青玉',
  },
  {
    id: 'glacier_scroll',
    name: '冰川墨卷',
    en: 'FROSTED SCROLL',
    requires: ['geyao_crackle', 'ink_pool'],
    accent: '#246674',
    desc: '水墨残阵凝为哥窑寒池，持续冻结池内敌魅并连锁碎裂',
  },
];

/**
 * 三系终极奥义（标题画卷可自由择一携阵出战）
 */
const ULTIMATES = [
  {
    id: 'lotus_overdrive',
    name: '万弦归宗',
    short: '万弦',
    en: 'LOTUS OVERDRIVE',
    accent: '#C73B2B',
    desc: '金莲清弹 · 纸鹤齐飞 · 极境连织',
  },
  {
    id: 'qiankun_vortex',
    name: '乾坤收卷',
    short: '收卷',
    en: 'QIANKUN VORTEX',
    accent: '#256B63',
    desc: '聚拢全场敌魅 · 瞬结八卦绝杀巨阵',
  },
  {
    id: 'taixu_stop',
    name: '太虚墨停',
    short: '墨停',
    en: 'INK STILLNESS',
    accent: '#204970',
    desc: '全场凝滞 3.0 秒 · 任意织网解冻齐爆',
  },
];

function getActiveSynergies(upgradeLevels) {
  const active = [];
  for (let i = 0; i < SYNERGIES.length; i++) {
    const syn = SYNERGIES[i];
    if (syn.requires.every((id) => (upgradeLevels[id] || 0) >= 1)) {
      active.push(syn);
    }
  }
  return active;
}

function getPotentialSynergy(upgradeId, upgradeLevels) {
  if ((upgradeLevels[upgradeId] || 0) >= 1) return null;
  for (let i = 0; i < SYNERGIES.length; i++) {
    const syn = SYNERGIES[i];
    if (!syn.requires.includes(upgradeId)) continue;
    const otherId = syn.requires[0] === upgradeId ? syn.requires[1] : syn.requires[0];
    if ((upgradeLevels[otherId] || 0) >= 1) {
      return syn;
    }
  }
  return null;
}

function getUltimateById(id) {
  for (let i = 0; i < ULTIMATES.length; i++) {
    if (ULTIMATES[i].id === id) return ULTIMATES[i];
  }
  return ULTIMATES[0];
}

function createInitialStats() {
  return {
    silkLifeMul: 1.0,
    maxSilkSegments: 5,
    sealDamageMul: 1.0,
    thunderLevel: 0,
    sealLightningCount: 0,
    ricochetBoost: 0.10,
    ricochetWaveLevel: 0,
    slashRadiusMul: 1.0,
    slashDamage: 2,
    craneLevel: 0,
    sealCranes: 0,
    silkBurnLevel: 0,
    chronoLevel: 0,
    chronoFreezeBullets: false,
    chronoRefillOnKill: false,
    bulletTimeScale: 0.28,
    maxFocusTime: 1.85,
    previewBounces: 1,
    maxHp: 3,
    lotusTaken: 0,
    reflectSplit: 1,
    comboDurationMul: 1.0,
    scoreMul: 1.0,
    frostCrackLevel: 0,
    inkPoolLevel: 0,
    shadowCraneLevel: 0,
    sonicStringLevel: 0,
    synergies: {},
  };
}

module.exports = {
  UPGRADES,
  SYNERGIES,
  ULTIMATES,
  getActiveSynergies,
  getPotentialSynergy,
  getUltimateById,
  createInitialStats,
};

},
"./src/engine/assets.js": function(require, module, exports) {
/**
 * 微信小游戏 & 浏览器统一高清美术素材加载器
 * 兼容 wx.createImage() 与标准 HTML Image()，支持非阻塞预加载与安全降级
 */
const { hasWx } = require('./platform');

const ASSET_MANIFEST = {
  bgPond: 'assets/bg_pond.jpg',
  mandalaSeal: 'assets/mandala_seal.png',
  fxLotusBurst: 'assets/fx_lotus_burst.png',
  fxFlare: 'assets/fx_flare.png',
  heroCrane: 'assets/hero_crane.png',
  enemyMoth: 'assets/enemy_moth.png',
  enemyPorcelain: 'assets/enemy_porcelain.png',
  enemyLantern: 'assets/enemy_lantern.png',
  enemyKiteHead: 'assets/enemy_kite_head.png',
  enemyKiteBody: 'assets/enemy_kite_body.png',
  enemyBonus: 'assets/enemy_bonus.png',
  bossBell: 'assets/boss_bell.png',
  bossMirror: 'assets/boss_mirror.png',
};

class AssetManager {
  constructor() {
    this.images = {};
    this.ready = {};
    this.totalCount = Object.keys(ASSET_MANIFEST).length;
    this.loadedCount = 0;
  }

  preloadAll() {
    const keys = Object.keys(ASSET_MANIFEST);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const src = ASSET_MANIFEST[key];
      this.loadOne(key, src);
    }
  }

  loadOne(key, src) {
    let img = null;
    try {
      if (hasWx && typeof wx.createImage === 'function') {
        img = wx.createImage();
      } else if (typeof Image !== 'undefined') {
        img = new Image();
      }
    } catch (e) {
      img = null;
    }
    if (!img) return;

    this.images[key] = img;
    this.ready[key] = false;

    img.onload = () => {
      this.ready[key] = true;
      this.loadedCount += 1;
    };
    img.onerror = () => {
      this.ready[key] = false;
    };
    img.src = src;
  }

  get(key) {
    if (this.ready[key] && this.images[key]) {
      return this.images[key];
    }
    return null;
  }

  get progress() {
    return this.totalCount > 0 ? this.loadedCount / this.totalCount : 1;
  }
}

const assets = new AssetManager();

module.exports = { assets, ASSET_MANIFEST };

},
"./src/engine/audio.js": function(require, module, exports) {
/**
 * 东方五声音阶程序化 WebAudio 音频合成器（Iteration 1 深度升级版）
 * 零外部音频文件，支持微信小游戏 wx.createWebAudioContext() 与浏览器 AudioContext
 * 升级特性：
 * - 带通滤波风声噪声缓冲（灵梭破空丝绸风声）
 * - 瞄准锁阵清脆玉扣提示音（当弹道锁定「可合阵」时触发！）
 * - 灵萃磁吸清脆风铃爬音
 * - 「万弦归宗」大招青铜古钟+五声大琶音齐鸣
 */

const PENTATONIC = [
  293.66, // D4
  329.63, // E4
  369.99, // F#4
  440.00, // A4
  493.88, // B4
  587.33, // D5
  659.25, // E5
  739.99, // F#5
  880.00, // A5
  987.77, // B5
  1174.66, // D6
  1318.51, // E6
];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.unlocked = false;
    this.lastPluckAt = 0;
    this.lastOrbAt = 0;
    this.orbPitchStep = 0;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      try {
        if (typeof wx !== 'undefined' && typeof wx.createWebAudioContext === 'function') {
          this.ctx = wx.createWebAudioContext();
        } else if (typeof window !== 'undefined') {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) this.ctx = new AC();
        }
        if (this.ctx && typeof this.ctx.createBuffer === 'function') {
          this.buildNoiseBuffer(this.ctx);
        }
      } catch (e) {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
      try {
        this.ctx.resume();
      } catch (e) {
        // ignore
      }
    }
    return this.ctx;
  }

  buildNoiseBuffer(ctx) {
    try {
      const sampleRate = ctx.sampleRate || 44100;
      const length = Math.floor(sampleRate * 0.25);
      const buf = ctx.createBuffer(1, length, sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;
    } catch (e) {
      this.noiseBuffer = null;
    }
  }

  unlock() {
    if (this.unlocked) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.unlocked = true;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.02);
    } catch (e) {
      // ignore
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  /**
   * 模拟古筝/琵琶拨弦（基频三角波 + 泛音正弦 + 细腻颤指滑音）
   */
  playGuzheng(freq, volume = 0.16, duration = 0.55, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + delay;
      const osc1 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, t0);
      osc1.frequency.exponentialRampToValueAtTime(freq * 0.996, t0 + duration);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2.0, t0);

      const gain1 = ctx.createGain();
      gain1.gain.setValueAtTime(0.0001, t0);
      gain1.gain.linearRampToValueAtTime(volume, t0 + 0.007);
      gain1.gain.exponentialRampToValueAtTime(0.0007, t0 + duration);

      const gain2 = ctx.createGain();
      gain2.gain.setValueAtTime(0.0001, t0);
      gain2.gain.linearRampToValueAtTime(volume * 0.4, t0 + 0.004);
      gain2.gain.exponentialRampToValueAtTime(0.0006, t0 + duration * 0.42);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc1.start(t0);
      osc2.start(t0);
      osc1.stop(t0 + duration + 0.02);
      osc2.stop(t0 + duration * 0.48 + 0.02);
    } catch (e) {
      // ignore
    }
  }

  /**
   * 柔和丝绸破风声（带通滤波白噪扫频）
   */
  playWhoosh(power = 1) {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    try {
      const t0 = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter ? ctx.createBiquadFilter() : null;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.09 * power, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.21);

      if (filter) {
        filter.type = 'bandpass';
        filter.Q.setValueAtTime(2.6, t0);
        filter.frequency.setValueAtTime(600, t0);
        filter.frequency.exponentialRampToValueAtTime(2200 + power * 800, t0 + 0.08);
        filter.frequency.exponentialRampToValueAtTime(480, t0 + 0.21);
        src.connect(filter);
        filter.connect(gain);
      } else {
        src.connect(gain);
      }
      gain.connect(ctx.destination);
      src.start(t0);
      src.stop(t0 + 0.22);
    } catch (e) {
      // ignore
    }
  }

  playAimStart() {
    this.playGuzheng(220, 0.06, 0.25);
  }

  /**
   * 瞄准首次锁定「可合阵」交点时的清脆玉磬微音（极佳手感反馈！）
   */
  playLoopLockTick(enemyCount = 0) {
    const freq = enemyCount > 0 ? 1174.66 : 880;
    this.playGuzheng(freq, 0.085, 0.18);
  }

  playDash(power = 1) {
    this.playWhoosh(power);
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const base = 245 + power * 115;
      osc.frequency.setValueAtTime(base, t0);
      osc.frequency.exponentialRampToValueAtTime(base * 2.05, t0 + 0.08);
      osc.frequency.exponentialRampToValueAtTime(base * 0.85, t0 + 0.20);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.12, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.24);
    } catch (e) {
      // ignore
    }
  }

  playSlash(combo = 1) {
    const idx = Math.min(PENTATONIC.length - 1, Math.max(0, (combo - 1) % PENTATONIC.length));
    this.playGuzheng(PENTATONIC[idx], 0.16, 0.45);
  }

  playStringPluck(lengthPx) {
    const now = Date.now();
    if (now - this.lastPluckAt < 50) return;
    this.lastPluckAt = now;
    const norm = Math.max(0, Math.min(1, 1 - (lengthPx - 60) / 360));
    const idx = Math.min(PENTATONIC.length - 1, Math.floor(norm * (PENTATONIC.length - 3)) + 1);
    this.playGuzheng(PENTATONIC[idx], 0.14, 0.55);
  }

  /**
   * 磁吸拾取灵萃时的晶莹风铃声（连拾音高递增）
   */
  playOrbPickup() {
    const now = Date.now();
    if (now - this.lastOrbAt < 45) return;
    if (now - this.lastOrbAt > 650) this.orbPitchStep = 0;
    this.lastOrbAt = now;
    const idx = Math.min(PENTATONIC.length - 1, 5 + (this.orbPitchStep % 6));
    this.orbPitchStep++;
    this.playGuzheng(PENTATONIC[idx], 0.075, 0.24);
  }

  playRicochet() {
    this.playGuzheng(880, 0.085, 0.22);
    this.playGuzheng(1318.5, 0.045, 0.18, 0.02);
  }

  playArmorClang() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      [1046, 1590, 2320].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t0);
        gain.gain.setValueAtTime(0.08 / (i + 1), t0);
        gain.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.2);
      });
    } catch (e) {
      // ignore
    }
  }

  playSealDetonate(killCount = 1) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const gong = ctx.createOscillator();
      const gongGain = ctx.createGain();
      gong.type = 'sine';
      gong.frequency.setValueAtTime(146.83, t0);
      gong.frequency.exponentialRampToValueAtTime(143.5, t0 + 1.15);
      gongGain.gain.setValueAtTime(0.001, t0);
      gongGain.gain.linearRampToValueAtTime(killCount > 0 ? 0.24 : 0.11, t0 + 0.015);
      gongGain.gain.exponentialRampToValueAtTime(0.0008, t0 + 1.2);
      gong.connect(gongGain);
      gongGain.connect(ctx.destination);
      gong.start(t0);
      gong.stop(t0 + 1.25);

      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = 'triangle';
      chime.frequency.setValueAtTime(293.66 * 1.498, t0);
      chimeGain.gain.setValueAtTime(0.11, t0);
      chimeGain.gain.exponentialRampToValueAtTime(0.0006, t0 + 0.65);
      chime.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chime.start(t0);
      chime.stop(t0 + 0.7);
    } catch (e) {
      // ignore
    }

    const notes = killCount >= 3 ? [0, 2, 3, 5, 7, 10, 11] : killCount > 0 ? [0, 3, 5, 8] : [3, 5];
    notes.forEach((nIdx, i) => {
      this.playGuzheng(PENTATONIC[nIdx], 0.12, 0.62, i * 0.042);
    });
  }

  /**
   * 「万弦归宗」终极奥义：宏大编钟 + 上行五声清音大潮
   */
  playUltimateBurst() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      [146.83, 220.0, 293.66].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, t0);
        osc.frequency.exponentialRampToValueAtTime(f * 0.985, t0 + 1.5);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(0.15 / (idx + 1), t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0006, t0 + 1.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 1.6);
      });
    } catch (e) {
      // ignore
    }
    [0, 1, 2, 3, 4, 5, 7, 8, 10, 11].forEach((nIdx, i) => {
      this.playGuzheng(PENTATONIC[nIdx], 0.11, 0.75, i * 0.036);
    });
  }

  playDamage() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(195, t0);
      osc.frequency.exponentialRampToValueAtTime(75, t0 + 0.34);
      gain.gain.setValueAtTime(0.16, t0);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.38);
    } catch (e) {
      // ignore
    }
  }

  playUiTap() {
    this.playGuzheng(587.33, 0.10, 0.22);
  }

  playUpgradeSelect() {
    [3, 5, 7, 10].forEach((nIdx, i) => {
      this.playGuzheng(PENTATONIC[nIdx], 0.13, 0.55, i * 0.055);
    });
  }

  playBossArrival() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      [110, 164.81, 220].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t0);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.94, t0 + 1.35);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(0.15 / (idx + 0.8), t0 + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 1.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 1.45);
      });
    } catch (e) {
      // ignore
    }
  }

  /**
   * 哥窑开片 · 清脆瓷裂碎冰声
   */
  playCrackleShatter() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      [1480, 2093, 2793, 3520].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t0 + idx * 0.018);
        osc.frequency.exponentialRampToValueAtTime(f * 0.92, t0 + idx * 0.018 + 0.16);
        gain.gain.setValueAtTime(0.001, t0 + idx * 0.018);
        gain.gain.linearRampToValueAtTime(0.075 / (idx * 0.4 + 1), t0 + idx * 0.018 + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0005, t0 + idx * 0.018 + 0.17);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0 + idx * 0.018);
        osc.stop(t0 + idx * 0.018 + 0.19);
      });
    } catch (e) {
      // ignore
    }
  }

  /**
   * 五音震弦 · 古筝低音和弦共鸣波
   */
  playSonicWave(lengthPx = 150) {
    const norm = Math.max(0, Math.min(1, 1 - (lengthPx - 60) / 360));
    const idx = Math.min(PENTATONIC.length - 4, Math.floor(norm * 6));
    this.playGuzheng(PENTATONIC[idx], 0.13, 0.58, 0);
    this.playGuzheng(PENTATONIC[idx + 2], 0.09, 0.46, 0.025);
  }

  /**
   * 天工合鸣 · 羁绊觉醒清越雅乐
   */
  playSynergyAwaken() {
    [0, 3, 5, 7, 10, 11].forEach((nIdx, i) => {
      this.playGuzheng(PENTATONIC[nIdx], 0.14, 0.72, i * 0.05);
    });
  }

  /**
   * 太虚墨停 · 凝滞低钟 / 解冻清磬
   */
  playTimeStop(isResume = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      if (isResume) {
        osc.frequency.setValueAtTime(293.66, t0);
        osc.frequency.exponentialRampToValueAtTime(880, t0 + 0.28);
      } else {
        osc.frequency.setValueAtTime(440, t0);
        osc.frequency.exponentialRampToValueAtTime(110, t0 + 0.52);
      }
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.16, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0006, t0 + (isResume ? 0.34 : 0.58));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.62);
    } catch (e) {
      // ignore
    }
    if (isResume) {
      [5, 7, 10].forEach((n, i) => this.playGuzheng(PENTATONIC[n], 0.11, 0.45, i * 0.04));
    }
  }
}

module.exports = { SoundEngine };

},
"./src/engine/input.js": function(require, module, exports) {
/**
 * 统一触控输入管理器：同时支持微信小游戏 wx.onTouch* 与桌面鼠标预览
 */
const { hasWx } = require('./platform');

class InputManager {
  constructor(canvas, metrics, handlers) {
    this.canvas = canvas;
    this.metrics = metrics;
    this.handlers = handlers; // { onPointerDown, onPointerMove, onPointerUp }
    this.activeId = null;
    this.isDown = false;
    this.startX = 0;
    this.startY = 0;
    this.currX = 0;
    this.currY = 0;
    this.bind();
  }

  bind() {
    if (hasWx && typeof wx.onTouchStart === 'function') {
      wx.onTouchStart((e) => {
        const t = (e.changedTouches && e.changedTouches[0]) || (e.touches && e.touches[0]);
        if (!t) return;
        this.handleDown(t.identifier != null ? t.identifier : 0, t.clientX, t.clientY);
      });
      wx.onTouchMove((e) => {
        const list = e.touches || e.changedTouches || [];
        for (let i = 0; i < list.length; i++) {
          const t = list[i];
          const id = t.identifier != null ? t.identifier : 0;
          if (id === this.activeId) {
            this.handleMove(t.clientX, t.clientY);
            break;
          }
        }
      });
      wx.onTouchEnd((e) => {
        const list = e.changedTouches || [];
        for (let i = 0; i < list.length; i++) {
          const t = list[i];
          const id = t.identifier != null ? t.identifier : 0;
          if (id === this.activeId) {
            this.handleUp(t.clientX, t.clientY);
            break;
          }
        }
      });
      if (typeof wx.onTouchCancel === 'function') {
        wx.onTouchCancel((e) => {
          if (this.isDown) {
            this.handleUp(this.currX, this.currY, true);
          }
        });
      }
      return;
    }

    // Fallback: DOM mouse & touch events (for direct HTML5 preview)
    const getPos = (clientX, clientY) => {
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * this.metrics.width,
        y: ((clientY - rect.top) / rect.height) * this.metrics.height,
      };
    };

    this.canvas.addEventListener('mousedown', (e) => {
      const p = getPos(e.clientX, e.clientY);
      this.handleDown('mouse', p.x, p.y);
    });
    window.addEventListener('mousemove', (e) => {
      if (!this.isDown || this.activeId !== 'mouse') return;
      const p = getPos(e.clientX, e.clientY);
      this.handleMove(p.x, p.y);
    });
    window.addEventListener('mouseup', (e) => {
      if (!this.isDown || this.activeId !== 'mouse') return;
      const p = getPos(e.clientX, e.clientY);
      this.handleUp(p.x, p.y);
    });
  }

  handleDown(id, x, y) {
    if (this.isDown) return;
    this.activeId = id;
    this.isDown = true;
    this.startX = x;
    this.startY = y;
    this.currX = x;
    this.currY = y;
    if (this.handlers.onPointerDown) {
      this.handlers.onPointerDown(x, y);
    }
  }

  handleMove(x, y) {
    if (!this.isDown) return;
    this.currX = x;
    this.currY = y;
    if (this.handlers.onPointerMove) {
      this.handlers.onPointerMove(x, y, x - this.startX, y - this.startY);
    }
  }

  handleUp(x, y, cancelled = false) {
    if (!this.isDown) return;
    this.isDown = false;
    this.activeId = null;
    this.currX = x;
    this.currY = y;
    if (this.handlers.onPointerUp) {
      this.handlers.onPointerUp(x, y, x - this.startX, y - this.startY, cancelled);
    }
  }
}

module.exports = { InputManager };

},
"./src/engine/math.js": function(require, module, exports) {
/**
 * 几何计算核心：线段求交、多边形面积/质心、点在多边形内判定、圆形/圆角矩形弹道折返预测
 */

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function distSq(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return dx * dx + dy * dy;
}

function dist(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

function normalize(x, y) {
  const len = Math.hypot(x, y);
  if (len < 1e-6) return { x: 0, y: -1, len: 0 };
  return { x: x / len, y: y / len, len };
}

/**
 * 线段 AB 与线段 CD 求交，返回 { x, y, t, u } 或 null
 * t in (eps, 1-eps), u in (eps, 1-eps)
 */
function segmentIntersection(ax, ay, bx, by, cx, cy, dx, dy, eps = 1e-4) {
  const rX = bx - ax;
  const rY = by - ay;
  const sX = dx - cx;
  const sY = dy - cy;
  const denom = rX * sY - rY * sX;
  if (Math.abs(denom) < 1e-7) return null;

  const qpx = cx - ax;
  const qpy = cy - ay;
  const t = (qpx * sY - qpy * sX) / denom;
  const u = (qpx * rY - qpy * rX) / denom;

  if (t >= eps && t <= 1 - eps && u >= eps && u <= 1 - eps) {
    return {
      x: ax + t * rX,
      y: ay + t * rY,
      t,
      u,
    };
  }
  return null;
}

/**
 * 点 P 到线段 AB 的最短距离平方与投影点
 */
function pointToSegment(px, py, ax, ay, bx, by) {
  const abx = bx - ax;
  const aby = by - ay;
  const lenSq = abx * abx + aby * aby;
  let t = 0;
  if (lenSq > 1e-6) {
    t = clamp(((px - ax) * abx + (py - ay) * aby) / lenSq, 0, 1);
  }
  const cx = ax + abx * t;
  const cy = ay + aby * t;
  const dx = px - cx;
  const dy = py - cy;
  return {
    distSq: dx * dx + dy * dy,
    dist: Math.hypot(dx, dy),
    cx,
    cy,
    t,
  };
}

/**
 * 鞋带公式计算多边形面积（绝对值）
 */
function polygonArea(pts) {
  const n = pts.length;
  if (n < 3) return 0;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    sum += p.x * q.y - q.x * p.y;
  }
  return Math.abs(sum) * 0.5;
}

/**
 * 多边形几何质心（用于印章与特效中心）
 */
function polygonCentroid(pts) {
  const n = pts.length;
  if (n === 0) return { x: 0, y: 0 };
  let areaSum = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    const cross = p.x * q.y - q.x * p.y;
    areaSum += cross;
    cx += (p.x + q.x) * cross;
    cy += (p.y + q.y) * cross;
  }
  if (Math.abs(areaSum) < 1e-4) {
    let sx = 0;
    let sy = 0;
    for (let i = 0; i < n; i++) {
      sx += pts[i].x;
      sy += pts[i].y;
    }
    return { x: sx / n, y: sy / n };
  }
  const inv = 1 / (3 * areaSum);
  return { x: cx * inv, y: cy * inv };
}

/**
 * 射线法判定点是否在多边形内部，带边缘容错半径（手感向玩家倾斜）
 */
function pointInPolygon(px, py, pts, margin = 0) {
  const n = pts.length;
  if (n < 3) return false;
  let inside = false;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = pts[i].x;
    const yi = pts[i].y;
    const xj = pts[j].x;
    const yj = pts[j].y;
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  if (inside) return true;
  if (margin > 0) {
    const mSq = margin * margin;
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      if (pointToSegment(px, py, a.x, a.y, b.x, b.y).distSq <= mSq) {
        return true;
      }
    }
  }
  return false;
}

/**
 * 预测射线在矩形竞技场边界内的多次折返轨迹（用于拉弦瞄准预览）
 */
function traceArenaTrajectory(startX, startY, dirX, dirY, bounds, maxLength, maxBounces) {
  const points = [{ x: startX, y: startY }];
  let x = startX;
  let y = startY;
  let vx = dirX;
  let vy = dirY;
  let remaining = maxLength;
  let bounces = 0;

  while (remaining > 2 && bounces <= maxBounces) {
    let tMin = remaining;
    let hitVertical = false;
    let hitHorizontal = false;

    if (vx > 1e-5) {
      const t = (bounds.right - x) / vx;
      if (t >= 0 && t < tMin) {
        tMin = t;
        hitVertical = true;
        hitHorizontal = false;
      }
    } else if (vx < -1e-5) {
      const t = (bounds.left - x) / vx;
      if (t >= 0 && t < tMin) {
        tMin = t;
        hitVertical = true;
        hitHorizontal = false;
      }
    }

    if (vy > 1e-5) {
      const t = (bounds.bottom - y) / vy;
      if (t >= 0 && t < tMin) {
        tMin = t;
        hitVertical = false;
        hitHorizontal = true;
      }
    } else if (vy < -1e-5) {
      const t = (bounds.top - y) / vy;
      if (t >= 0 && t < tMin) {
        tMin = t;
        hitVertical = false;
        hitHorizontal = true;
      }
    }

    x += vx * tMin;
    y += vy * tMin;
    points.push({ x, y, isBounce: hitVertical || hitHorizontal });
    remaining -= tMin;

    if (hitVertical) {
      vx = -vx;
      bounces++;
    } else if (hitHorizontal) {
      vy = -vy;
      bounces++;
    } else {
      break;
    }
  }

  return points;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - clamp(t, 0, 1), 3);
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const x = clamp(t, 0, 1);
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/**
 * 确定性伪随机数生成器 (Mulberry32) — 用于「每日破阵试炼」同日同局种子
 */
function createSeededRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getTodaySeed() {
  const d = new Date();
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return {
    seed: y * 10000 + m * 100 + day,
    label: `${y}.${String(m).padStart(2, '0')}.${String(day).padStart(2, '0')}`,
  };
}

module.exports = {
  clamp,
  lerp,
  distSq,
  dist,
  normalize,
  segmentIntersection,
  pointToSegment,
  polygonArea,
  polygonCentroid,
  pointInPolygon,
  traceArenaTrajectory,
  easeOutCubic,
  easeOutBack,
  createSeededRandom,
  getTodaySeed,
};

},
"./src/engine/platform.js": function(require, module, exports) {
/**
 * 微信小游戏平台统一抽象层 (兼容真机、开发者工具及浏览器预览)
 * 遵循最新规范：优先使用 wx.getWindowInfo() / wx.createWebAudioContext()
 */

const hasWx = typeof wx !== 'undefined' && wx !== null;

function getWindowMetrics() {
  let info = null;
  if (hasWx) {
    try {
      info = typeof wx.getWindowInfo === 'function' ? wx.getWindowInfo() : wx.getSystemInfoSync();
    } catch (e) {
      info = { windowWidth: 390, windowHeight: 844, pixelRatio: 2, statusBarHeight: 44 };
    }
  } else if (typeof window !== 'undefined') {
    info = {
      windowWidth: window.innerWidth,
      windowHeight: window.innerHeight,
      pixelRatio: window.devicePixelRatio || 2,
      statusBarHeight: 24,
    };
  } else {
    info = { windowWidth: 390, windowHeight: 844, pixelRatio: 2, statusBarHeight: 44 };
  }

  const width = info.windowWidth || 390;
  const height = info.windowHeight || 844;
  // Cap DPR at 2.5 for crisp visuals without burning mobile fillrate
  const dpr = Math.min(info.pixelRatio || 2, 2.5);
  const statusBarHeight = info.statusBarHeight || 24;

  // 获取微信右上角胶囊安全区，确保 HUD 绝不与胶囊重叠
  let menuRect = { top: statusBarHeight + 6, bottom: statusBarHeight + 38, left: width - 96, right: width - 10, width: 86, height: 32 };
  if (hasWx && typeof wx.getMenuButtonBoundingClientRect === 'function') {
    try {
      const rect = wx.getMenuButtonBoundingClientRect();
      if (rect && rect.height > 0) {
        menuRect = rect;
      }
    } catch (e) {
      // keep fallback
    }
  }

  const safeTop = Math.max(statusBarHeight + 8, menuRect.top);
  const safeBottom = info.safeArea ? Math.max(12, height - info.safeArea.bottom) : 20;

  return {
    width,
    height,
    dpr,
    statusBarHeight,
    menuRect,
    safeTop,
    safeBottom,
  };
}

function createMainCanvas(metrics) {
  let canvas;
  if (hasWx && typeof wx.createCanvas === 'function') {
    canvas = wx.createCanvas();
  } else {
    canvas = document.getElementById('game-canvas') || document.createElement('canvas');
  }
  canvas.width = Math.round(metrics.width * metrics.dpr);
  canvas.height = Math.round(metrics.height * metrics.dpr);
  return canvas;
}

function createOffscreenCanvas(width, height) {
  let canvas;
  if (hasWx && typeof wx.createCanvas === 'function') {
    canvas = wx.createCanvas();
  } else if (typeof document !== 'undefined') {
    canvas = document.createElement('canvas');
  } else {
    return null;
  }
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
}

function vibrate(type) {
  if (!hasWx || typeof wx.vibrateShort !== 'function') return;
  try {
    wx.vibrateShort({ type: type || 'light' });
  } catch (e) {
    // ignore unsupported platform
  }
}

function getStorage(key, fallback) {
  try {
    if (hasWx && typeof wx.getStorageSync === 'function') {
      const val = wx.getStorageSync(key);
      return val === '' || val === undefined || val === null ? fallback : val;
    }
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    }
  } catch (e) {
    // ignore storage errors
  }
  return fallback;
}

function setStorage(key, value) {
  try {
    if (hasWx && typeof wx.setStorageSync === 'function') {
      wx.setStorageSync(key, value);
    } else if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (e) {
    // ignore
  }
}

function setupShare(getShareInfo) {
  if (!hasWx) return;
  try {
    if (typeof wx.showShareMenu === 'function') {
      wx.showShareMenu({
        withShareTicket: false,
        menus: ['shareAppMessage', 'shareTimeline'],
      });
    }
    if (typeof wx.onShareAppMessage === 'function') {
      wx.onShareAppMessage(() => {
        const info = getShareInfo ? getShareInfo() : {};
        return {
          title: info.title || '织弦·青冥 — 拉弦织阵，一笔破千军！',
          query: '',
        };
      });
    }
  } catch (e) {
    // ignore in non-share environments
  }
}

function triggerShare(score, wave, customTitle = '') {
  if (!hasWx || typeof wx.shareAppMessage !== 'function') return false;
  try {
    wx.shareAppMessage({
      title: customTitle || `我在《织弦·青冥》撑过第 ${wave} 重天，斩获 ${score} 分！来破我的阵！`,
    });
    return true;
  } catch (e) {
    return false;
  }
}

function requestFrame(cb) {
  if (typeof requestAnimationFrame === 'function') {
    return requestAnimationFrame(cb);
  }
  return setTimeout(() => cb(Date.now()), 16);
}

function nowMs() {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now();
  }
  return Date.now();
}

module.exports = {
  hasWx,
  getWindowMetrics,
  createMainCanvas,
  createOffscreenCanvas,
  vibrate,
  getStorage,
  setStorage,
  setupShare,
  triggerShare,
  requestFrame,
  nowMs,
};

},
"./src/game/background.js": function(require, module, exports) {
/**
 * 宋韵宣纸青绿水墨画卷背景渲染器（零光污染典藏升级版）
 * 特性：
 * 1. 古韵宣纸千里江山淡墨底图（bg_pond.jpg）
 * 2. 池心极克制木刻泥金星仪暗纹（无加色泛光，如古卷水印！）
 * 3. 7 节脊柱淡墨与朱砂水墨锦鲤 — 支持惊扰甩尾避让物理互动！
 * 4. 细腻青墨水波涟漪 + 飘落红梅花瓣与哑光金箔
 * 5. 传统宋画双线墨金装裱画框、极境泥金祥云角饰与头目狂澜金缮暗裂
 */
const { PALETTE } = require('../config/palette');
const { assets } = require('../engine/assets');

class PondBackground {
  constructor(metrics, arena) {
    this.metrics = metrics;
    this.arena = arena;
    this.time = 0;
    this.ripples = [];
    this.petals = [];
    this.koiList = [];
    this.initEntities();
  }

  initEntities() {
    const { width, height } = this.metrics;
    const { left, right, top, bottom } = this.arena;

    const koiPalettes = [
      { body: '#27353D', spot: '#161F24', spot2: '#C73B2B', fin: 'rgba(39, 53, 61, 0.35)' },
      { body: '#B84231', spot: '#E6D8BF', spot2: '#233038', fin: 'rgba(184, 66, 49, 0.30)' },
      { body: '#2F6E67', spot: '#85AFA7', spot2: '#B6842D', fin: 'rgba(47, 110, 103, 0.28)' },
      { body: '#B58432', spot: '#C73B2B', spot2: '#27353D', fin: 'rgba(181, 132, 50, 0.28)' },
    ];
    for (let i = 0; i < 4; i++) {
      const sx = left + (right - left) * (0.22 + i * 0.19);
      const sy = top + (bottom - top) * (0.24 + ((i * 0.29) % 0.56));
      const ang = (i * Math.PI) / 2 + 0.5;
      const spine = [];
      for (let s = 0; s < 7; s++) {
        spine.push({ x: sx - Math.cos(ang) * s * 6, y: sy - Math.sin(ang) * s * 6 });
      }
      this.koiList.push({
        x: sx,
        y: sy,
        angle: ang,
        targetAngle: ang,
        speed: 19 + i * 3,
        dartTimer: 0,
        size: 13 + (i % 2) * 3,
        phase: i * 1.9,
        turnTimer: 1.5 + i * 0.9,
        wakeTimer: 0.6 + i * 0.4,
        spine,
        palette: koiPalettes[i],
      });
    }

    for (let i = 0; i < 14; i++) {
      this.petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 8 + Math.random() * 12,
        vy: 12 + Math.random() * 16,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.6,
        flip: Math.random() * Math.PI * 2,
        vFlip: 1.4 + Math.random() * 1.8,
        size: 3.2 + Math.random() * 2.8,
        kind: i % 3 === 0 ? 'gold' : i % 3 === 1 ? 'plum' : 'ink',
      });
    }
  }

  /**
   * 惊扰池底锦鲤：当灵鹤掠过或合阵爆裂时，附近锦鲤甩尾疾游散开！
   */
  disturbKoi(x, y, radius = 125, strength = 1.0) {
    for (let i = 0; i < this.koiList.length; i++) {
      const k = this.koiList[i];
      const dx = k.x - x;
      const dy = k.y - y;
      const d = Math.hypot(dx, dy);
      if (d < radius && d > 1) {
        k.targetAngle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.45;
        k.dartTimer = Math.max(k.dartTimer, 0.85 * strength);
        k.turnTimer = 1.2 + Math.random() * 1.4;
        this.spawnRipple(k.x, k.y, 34, 'rgba(37, 107, 99, 0.22)', 1.0);
      }
    }
  }

  spawnRipple(x, y, maxR = 72, color = 'rgba(37, 107, 99, 0.32)', lineWidth = 1.4) {
    if (this.ripples.length > 30) {
      this.ripples.shift();
    }
    this.ripples.push({
      x,
      y,
      r: 7,
      maxR,
      life: 0,
      duration: 0.72 + (maxR / 220) * 0.45,
      color,
      lineWidth,
    });
  }

  update(dt, flowIntensity = 0) {
    this.time += dt;
    const { width, height } = this.metrics;
    const { left, right, top, bottom } = this.arena;

    for (let i = 0; i < this.koiList.length; i++) {
      const k = this.koiList[i];
      if (k.dartTimer > 0) k.dartTimer = Math.max(0, k.dartTimer - dt);
      const dartMul = k.dartTimer > 0 ? 1 + k.dartTimer * 2.2 : 1;

      k.phase += dt * (4.4 + flowIntensity * 1.4) * (k.dartTimer > 0 ? 2.1 : 1);
      k.turnTimer -= dt;
      if (k.turnTimer <= 0) {
        k.turnTimer = 2.0 + Math.random() * 2.5;
        k.targetAngle = k.angle + (Math.random() - 0.5) * 1.4;
      }

      const pad = 44;
      if (k.x < left + pad || k.x > right - pad || k.y < top + pad || k.y > bottom - pad) {
        const cx = (left + right) * 0.5;
        const cy = (top + bottom) * 0.5;
        k.targetAngle = Math.atan2(cy - k.y, cx - k.x);
      }
      let diff = k.targetAngle - k.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      k.angle += diff * Math.min(1, dt * (k.dartTimer > 0 ? 4.8 : 1.4));

      const spd = k.speed * (1 + flowIntensity * 0.35) * dartMul;
      const sway = Math.sin(k.phase) * (k.dartTimer > 0 ? 0.22 : 0.13);
      k.x += Math.cos(k.angle + sway) * spd * dt;
      k.y += Math.sin(k.angle + sway) * spd * dt;

      k.spine[0].x = k.x;
      k.spine[0].y = k.y;
      const segGap = k.size * 0.42;
      for (let s = 1; s < k.spine.length; s++) {
        const prev = k.spine[s - 1];
        const curr = k.spine[s];
        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        const d = Math.hypot(dx, dy) || 1;
        const tailWag = Math.sin(k.phase - s * 0.72) * (s * (k.dartTimer > 0 ? 0.30 : 0.20)) * dt * 12;
        const nx = -dy / d;
        const ny = dx / d;
        curr.x = prev.x + (dx / d) * segGap + nx * tailWag;
        curr.y = prev.y + (dy / d) * segGap + ny * tailWag;
      }

      k.wakeTimer -= dt * (k.dartTimer > 0 ? 3.0 : 1);
      if (k.wakeTimer <= 0) {
        k.wakeTimer = 2.8 + Math.random() * 2.2;
        this.spawnRipple(k.x, k.y, k.dartTimer > 0 ? 36 : 26, 'rgba(37, 107, 99, 0.15)', 0.85);
      }
    }

    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      rp.life += dt;
      if (rp.life >= rp.duration) {
        this.ripples.splice(i, 1);
      } else {
        const t = rp.life / rp.duration;
        rp.r = 7 + (rp.maxR - 7) * (1 - Math.pow(1 - t, 3));
      }
    }

    for (let i = 0; i < this.petals.length; i++) {
      const pt = this.petals[i];
      pt.rot += pt.vRot * dt;
      pt.flip += pt.vFlip * dt;
      pt.x += (pt.vx + Math.sin(pt.flip * 0.5) * 9) * dt * (1 + flowIntensity * 0.45);
      pt.y += pt.vy * dt * (1 + flowIntensity * 0.45);
      if (pt.x > width + 16 || pt.y > height + 16) {
        if (Math.random() > 0.5) {
          pt.x = Math.random() * width * 0.85;
          pt.y = -12;
        } else {
          pt.x = -12;
          pt.y = Math.random() * height * 0.65;
        }
      }
    }
  }

  render(ctx, flowIntensity = 0, bulletTimeAlpha = 0, overdriveIntensity = 0, extra = null) {
    const { width, height } = this.metrics;
    const { left, right, top, bottom, width: aw, height: ah } = this.arena;
    const cx = (left + right) * 0.5;
    const cy = (top + bottom) * 0.5;
    const timeStopAlpha = extra ? extra.timeStopAlpha || 0 : 0;
    const bossEnraged = extra ? !!extra.bossEnraged : false;

    // 1. 古韵宣纸千里江山底图
    const bgImg = assets.get('bgPond');
    if (bgImg) {
      const imgAspect = bgImg.width / bgImg.height;
      const viewAspect = width / height;
      let dw = width;
      let dh = height;
      let dx = 0;
      let dy = 0;
      if (viewAspect > imgAspect) {
        dh = width / imgAspect;
        dy = (height - dh) * 0.5;
      } else {
        dw = height * imgAspect;
        dx = (width - dw) * 0.5;
      }
      ctx.drawImage(bgImg, dx, dy, dw, dh);
    } else {
      ctx.fillStyle = PALETTE.bgDeep;
      ctx.fillRect(0, 0, width, height);
    }

    // 2. 入神 / 极境的极克制温润泥金晕染
    const aura = Math.min(1, flowIntensity * 0.65 + overdriveIntensity * 0.85);
    if (aura > 0.02) {
      const wash = ctx.createRadialGradient(cx, cy, 24, cx, cy, Math.max(aw, ah) * 0.65);
      wash.addColorStop(0, `rgba(216, 173, 84, ${0.14 * aura})`);
      wash.addColorStop(0.65, `rgba(37, 107, 99, ${0.07 * aura})`);
      wash.addColorStop(1, 'rgba(242, 234, 217, 0)');
      ctx.fillStyle = wash;
      ctx.fillRect(left, top, aw, ah);
    }

    // 3. 卷轴画心裁切层
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, aw, ah);
    ctx.clip();

    // 3a. 水下 7 节淡墨工笔锦鲤
    for (let i = 0; i < this.koiList.length; i++) {
      this.drawArticulatedKoi(ctx, this.koiList[i]);
    }

    // 3b. 池心极雅致的木刻星仪八卦水印
    this.drawWoodblockAstrolabe(ctx, cx, cy, Math.min(aw, ah) * 0.43, aura);

    // 3c. 细腻水墨涟漪
    for (let i = 0; i < this.ripples.length; i++) {
      const rp = this.ripples[i];
      const t = rp.life / rp.duration;
      const alpha = (1 - t) * (1 - t);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = rp.color;
      ctx.lineWidth = rp.lineWidth * (1 - t * 0.45);
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();

      if (rp.r > 22) {
        ctx.globalAlpha = alpha * 0.42;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();

    // 4. 宋画双线墨金装裱画框、极境角纹与头目狂澜金缮暗裂
    this.drawScrollFrame(ctx, aura, bulletTimeAlpha, overdriveIntensity, bossEnraged);

    // 5. 飘落红梅花瓣与细小哑光金箔
    ctx.save();
    for (let i = 0; i < this.petals.length; i++) {
      const pt = this.petals[i];
      const scaleY = 0.30 + 0.70 * Math.abs(Math.cos(pt.flip));
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.scale(1, scaleY);
      if (pt.kind === 'plum') {
        ctx.fillStyle = 'rgba(199, 59, 43, 0.42)';
      } else if (pt.kind === 'gold') {
        ctx.fillStyle = 'rgba(182, 132, 45, 0.45)';
      } else {
        ctx.fillStyle = 'rgba(42, 62, 68, 0.24)';
      }
      ctx.beginPath();
      ctx.moveTo(0, -pt.size);
      ctx.quadraticCurveTo(pt.size * 0.85, 0, 0, pt.size);
      ctx.quadraticCurveTo(-pt.size * 0.85, 0, 0, -pt.size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // 6. 太虚缓时 / 太虚墨停：古画青墨四隅微晕（清爽护眼）
    const stasis = Math.max(bulletTimeAlpha * 0.65, timeStopAlpha);
    if (stasis > 0.01) {
      const vig = ctx.createRadialGradient(
        cx,
        cy,
        Math.min(aw, ah) * (timeStopAlpha > 0.1 ? 0.28 : 0.36),
        cx,
        cy,
        Math.max(width, height) * 0.7
      );
      vig.addColorStop(0, timeStopAlpha > 0.1 ? `rgba(32, 73, 112, ${0.06 * timeStopAlpha})` : 'rgba(26, 36, 43, 0)');
      vig.addColorStop(
        1,
        timeStopAlpha > 0.1
          ? `rgba(20, 40, 58, ${0.38 * timeStopAlpha})`
          : `rgba(26, 36, 43, ${0.26 * bulletTimeAlpha})`
      );
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);
    }
  }

  drawArticulatedKoi(ctx, k) {
    const sp = k.spine;
    const radii = [0.34, 0.44, 0.40, 0.32, 0.22, 0.14, 0.08];
    const headAng = Math.atan2(sp[0].y - sp[1].y, sp[0].x - sp[1].x);

    ctx.save();
    ctx.globalAlpha = k.dartTimer > 0 ? 0.31 : 0.24;

    ctx.save();
    ctx.translate(sp[1].x, sp[1].y);
    ctx.rotate(headAng);
    const finBeat = Math.sin(k.phase) * 0.18;
    ctx.fillStyle = k.palette.fin;
    ctx.beginPath();
    ctx.ellipse(-1, -k.size * 0.56, k.size * 0.46, k.size * 0.19, -0.58 + finBeat, 0, Math.PI * 2);
    ctx.ellipse(-1, k.size * 0.56, k.size * 0.46, k.size * 0.19, 0.58 - finBeat, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const tail = sp[sp.length - 1];
    const preTail = sp[sp.length - 2];
    const tailAng = Math.atan2(tail.y - preTail.y, tail.x - preTail.x);
    ctx.save();
    ctx.translate(tail.x, tail.y);
    ctx.rotate(tailAng);
    ctx.fillStyle = k.palette.fin;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(k.size * 0.55, -k.size * 0.48, k.size * 0.92, -k.size * 0.26);
    ctx.quadraticCurveTo(k.size * 0.42, 0, k.size * 0.92, k.size * 0.26);
    ctx.quadraticCurveTo(k.size * 0.55, k.size * 0.48, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = k.palette.body;
    for (let i = sp.length - 1; i >= 0; i--) {
      ctx.beginPath();
      ctx.arc(sp[i].x, sp[i].y, k.size * radii[i], 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = k.palette.spot;
    ctx.beginPath();
    ctx.arc(sp[1].x, sp[1].y, k.size * 0.26, 0, Math.PI * 2);
    ctx.arc(sp[3].x, sp[3].y, k.size * 0.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = k.palette.spot2;
    ctx.beginPath();
    ctx.arc(sp[2].x, sp[2].y, k.size * 0.16, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  drawWoodblockAstrolabe(ctx, cx, cy, r, aura) {
    const mandala = assets.get('mandalaSeal');
    const lotus = assets.get('fxLotusBurst');
    if (!mandala) return;

    ctx.save();
    ctx.translate(cx, cy);

    ctx.save();
    ctx.rotate(this.time * 0.045);
    ctx.globalAlpha = 0.18 + aura * 0.14;
    const d = r * 2.08;
    ctx.drawImage(mandala, -d * 0.5, -d * 0.5, d, d);
    ctx.restore();

    if (lotus && aura > 0.1) {
      ctx.save();
      ctx.rotate(-this.time * 0.10);
      ctx.globalAlpha = aura * 0.22;
      const ld = r * 1.45;
      ctx.drawImage(lotus, -ld * 0.5, -ld * 0.5, ld, ld);
      ctx.restore();
    }

    ctx.restore();
  }

  drawScrollFrame(ctx, aura, bulletTimeAlpha, overdriveIntensity = 0, bossEnraged = false) {
    const { left, right, top, bottom, width: aw, height: ah } = this.arena;
    ctx.save();

    // 外层徽墨装裱线
    ctx.strokeStyle = bossEnraged
      ? 'rgba(199, 59, 43, 0.65)'
      : `rgba(26, 36, 43, ${0.42 + bulletTimeAlpha * 0.18})`;
    ctx.lineWidth = bossEnraged ? 1.9 : 1.4;
    ctx.strokeRect(left, top, aw, ah);

    // 内层泥金细界线（极境时加厚流金感）
    ctx.strokeStyle =
      overdriveIntensity > 0.1
        ? `rgba(182, 132, 45, ${0.82})`
        : `rgba(182, 132, 45, ${0.52 + aura * 0.28})`;
    ctx.lineWidth = overdriveIntensity > 0.1 ? 1.8 : 0.9;
    ctx.strokeRect(left + 4.5, top + 4.5, aw - 9, ah - 9);

    // 四角古建墨金折角回纹
    const cornerLen = overdriveIntensity > 0.1 ? 24 : 16;
    ctx.strokeStyle = bossEnraged || aura > 0.4 ? PALETTE.vermilion : PALETTE.ink;
    ctx.lineWidth = 2.0;

    const corners = [
      [left, top, 1, 1],
      [right, top, -1, 1],
      [left, bottom, 1, -1],
      [right, bottom, -1, -1],
    ];
    for (let i = 0; i < corners.length; i++) {
      const [x, y, sx, sy] = corners[i];
      ctx.beginPath();
      ctx.moveTo(x + sx * cornerLen, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + sy * cornerLen);
      ctx.stroke();

      // 极境双叠折角金纹
      if (overdriveIntensity > 0.1) {
        ctx.strokeStyle = PALETTE.goldBright;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x + sx * 12, y + sy * 8);
        ctx.lineTo(x + sx * 8, y + sy * 8);
        ctx.lineTo(x + sx * 8, y + sy * 12);
        ctx.stroke();
        ctx.strokeStyle = bossEnraged || aura > 0.4 ? PALETTE.vermilion : PALETTE.ink;
        ctx.lineWidth = 2.0;
      }

      // 头目二阶段「狂澜」：四角蔓延克制金缮裂纹
      if (bossEnraged) {
        ctx.save();
        ctx.strokeStyle = 'rgba(199, 59, 43, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x + sx * 4, y + sy * 4);
        ctx.lineTo(x + sx * 19, y + sy * 14);
        ctx.lineTo(x + sx * 28, y + sy * 27);
        ctx.moveTo(x + sx * 19, y + sy * 14);
        ctx.lineTo(x + sx * 34, y + sy * 11);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = PALETTE.vermilion;
      const kx = x + sx * 7;
      const ky = y + sy * 7;
      ctx.beginPath();
      ctx.moveTo(kx, ky - 2.3);
      ctx.lineTo(kx + 2.3, ky);
      ctx.lineTo(kx, ky + 2.3);
      ctx.lineTo(kx - 2.3, ky);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }
}

module.exports = { PondBackground };

},
"./src/game/effects.js": function(require, module, exports) {
/**
 * 宋韵水墨宣纸特效引擎（零光污染典藏升级版）
 * 包含：
 * - 纸面底层：宣纸洇墨晕染、朱砂印泥残痕、哥窑金丝铁线冰裂纹、墨池留韵残阵
 * - 战斗实体：飞驰月牙墨刃波、双鹤映月淡墨影鹤、五音震弦声波环、朱砂火鹤/折纸鹤
 * - 笔墨打击：枯笔飞白斩痕、飘落工笔鹤羽、青花碎瓷片、上浮灯纸余烬、贝塞尔流光灵萃、雕版斑驳朱砂方印
 */
const { PALETTE, FONTS } = require('../config/palette');
const { easeOutBack, easeOutCubic, clamp } = require('../engine/math');
const { assets } = require('../engine/assets');

class EffectsSystem {
  constructor() {
    this.reset();
  }

  reset() {
    // 纸面底层（绘制在背景之上、实体之下）
    this.inkStains = [];
    this.stampImprints = [];
    this.crackleNets = [];
    this.inkPools = [];

    // 战斗特效实体
    this.particles = [];
    this.feathers = [];
    this.stamps = [];
    this.floatingTexts = [];
    this.slashArcs = [];
    this.slashCuts = [];
    this.crescentWaves = [];
    this.shadowCranes = [];
    this.sonicRings = [];
    this.essenceOrbs = [];
    this.lightnings = [];
    this.homingCranes = [];
    this.shockwaves = [];
    this.lotusBursts = [];
    this.synergyBanners = [];

    // 镜头与节奏反馈
    this.shakeMag = 0;
    this.shakeX = 0;
    this.shakeY = 0;
    this.hitstopTimer = 0;
    this.screenFlash = 0;
    this.screenFlashColor = PALETTE.gold;
    this.sumiePulse = 0; // 「水墨留白一瞬」短促版画高对比定格
  }

  addHitstop(durationSec) {
    this.hitstopTimer = Math.max(this.hitstopTimer, durationSec);
  }

  addShake(amount) {
    this.shakeMag = Math.min(16, Math.max(this.shakeMag, amount));
  }

  addScreenFlash(alpha = 0.14, color = PALETTE.goldBright) {
    this.screenFlash = Math.min(0.18, Math.max(this.screenFlash, alpha * 0.55));
    this.screenFlashColor = color;
  }

  addSumiePulse(duration = 0.085) {
    this.sumiePulse = Math.max(this.sumiePulse, duration);
  }

  /* ==================== 纸面底层：洇墨 / 残印 / 哥窑开片 / 墨池 ==================== */

  spawnInkStain(x, y, radius = 26, color = PALETTE.ink, duration = 4.4) {
    if (this.inkStains.length > 26) this.inkStains.shift();
    const lobes = [];
    const count = 4 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + Math.random() * 0.6;
      const distMul = 0.18 + Math.random() * 0.42;
      const radMul = 0.48 + Math.random() * 0.48;
      lobes.push({
        ox: Math.cos(a) * radius * distMul,
        oy: Math.sin(a) * radius * distMul,
        r: radius * radMul,
      });
    }
    this.inkStains.push({
      x,
      y,
      radius,
      color,
      lobes,
      life: 0,
      duration,
    });
  }

  spawnStampImprint(x, y, text, rot, color) {
    if (this.stampImprints.length > 8) this.stampImprints.shift();
    this.stampImprints.push({
      x,
      y,
      text,
      rot,
      color: color || PALETTE.vermilion,
      life: 0,
      duration: 3.8,
    });
  }

  spawnCrackleNet(x, y, radius = 78, goldThreaded = true, duration = 2.6) {
    if (this.crackleNets.length > 14) this.crackleNets.shift();
    const branches = [];
    const spokes = 6 + Math.floor(Math.random() * 3);
    for (let i = 0; i < spokes; i++) {
      const baseA = (i / spokes) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const segs = [{ x: 0, y: 0 }];
      let cx = 0;
      let cy = 0;
      let a = baseA;
      const steps = 3 + Math.floor(Math.random() * 2);
      const stepLen = radius / steps;
      for (let s = 0; s < steps; s++) {
        a += (Math.random() - 0.5) * 0.65;
        cx += Math.cos(a) * stepLen * (0.75 + Math.random() * 0.45);
        cy += Math.sin(a) * stepLen * (0.75 + Math.random() * 0.45);
        segs.push({ x: cx, y: cy });
        if (s === 1 && Math.random() > 0.35) {
          const forkA = a + (Math.random() > 0.5 ? 0.65 : -0.65);
          branches.push([
            { x: cx, y: cy },
            {
              x: cx + Math.cos(forkA) * stepLen * 0.85,
              y: cy + Math.sin(forkA) * stepLen * 0.85,
            },
          ]);
        }
      }
      branches.push(segs);
    }
    this.crackleNets.push({
      x,
      y,
      radius,
      branches,
      goldThreaded,
      life: 0,
      duration,
    });
  }

  spawnInkPool(polygon, centroid, radius, duration, level, isGlacier = false) {
    if (this.inkPools.length >= 2) this.inkPools.shift();
    this.inkPools.push({
      polygon: polygon.map((p) => ({ x: p.x, y: p.y })),
      centroid: { x: centroid.x, y: centroid.y },
      radius: clamp(radius, 52, 160),
      level,
      isGlacier,
      life: 0,
      duration,
      tickTimer: 0.25,
      pulseTimer: 0.4,
      rot: Math.random() * Math.PI * 2,
    });
  }

  /* ==================== 粒子、鹤羽、斩痕与技能实体 ==================== */

  spawnBurst(x, y, count, options = {}) {
    const {
      colors = [PALETTE.ink, PALETTE.vermilion, PALETTE.gold],
      speedMin = 60,
      speedMax = 240,
      sizeMin = 2.5,
      sizeMax = 6.5,
      lifeMin = 0.34,
      lifeMax = 0.78,
      shape = 'diamond',
      dirAngle = null,
      spread = Math.PI * 2,
      gravityY = 0,
    } = options;

    for (let i = 0; i < count; i++) {
      if (this.particles.length > 300) this.particles.shift();
      const angle =
        dirAngle !== null
          ? dirAngle + (Math.random() - 0.5) * spread
          : Math.random() * Math.PI * 2;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 11,
        size: sizeMin + Math.random() * (sizeMax - sizeMin),
        life: 0,
        maxLife: lifeMin + Math.random() * (lifeMax - lifeMin),
        color: colors[i % colors.length],
        shape,
        drag: shape === 'ink' ? 4.4 : shape === 'ember' ? 2.1 : 2.9,
        gravityY: shape === 'ember' ? -55 : gravityY,
      });
    }
  }

  spawnFeather(x, y, moveAngle, count = 1) {
    for (let i = 0; i < count; i++) {
      if (this.feathers.length > 26) this.feathers.shift();
      const spread = (Math.random() - 0.5) * 1.4;
      const spd = 25 + Math.random() * 55;
      this.feathers.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(moveAngle + Math.PI + spread) * spd,
        vy: Math.sin(moveAngle + Math.PI + spread) * spd,
        rot: moveAngle + (Math.random() - 0.5) * 0.8,
        vRot: (Math.random() - 0.5) * 3.2,
        swayPhase: Math.random() * Math.PI * 2,
        size: 6.5 + Math.random() * 4.0,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.55,
      });
    }
  }

  spawnSlashCut(x, y, angle, length = 58, color = PALETTE.ink) {
    this.slashCuts.push({ x, y, angle, length, color, life: 0, duration: 0.34 });
  }

  spawnCrossCut(x, y, length = 54) {
    const a = -Math.PI * 0.25 + (Math.random() - 0.5) * 0.3;
    this.spawnSlashCut(x, y, a, length, PALETTE.ink);
    this.spawnSlashCut(x, y, a + Math.PI * 0.52, length * 0.9, PALETTE.vermilion);
  }

  spawnCrescentWave(x, y, angle, damage = 2, radius = 44, canDeflect = false) {
    if (this.crescentWaves.length > 10) this.crescentWaves.shift();
    const speed = canDeflect ? 540 : 470;
    this.crescentWaves.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      angle,
      radius,
      damage,
      canDeflect,
      life: 0,
      maxLife: canDeflect ? 0.62 : 0.48,
      hitIds: {},
    });
  }

  spawnShadowCrane(x, y, vx, vy, duration, damage, radius, canBounce = false) {
    if (this.shadowCranes.length > 5) this.shadowCranes.shift();
    this.shadowCranes.push({
      x,
      y,
      vx,
      vy,
      angle: Math.atan2(vy, vx),
      radius,
      damage,
      canBounce,
      life: 0,
      maxLife: duration,
      wingPhase: Math.random() * Math.PI * 2,
      trail: [],
      hitIds: {},
    });
  }

  spawnSonicRing(x, y, maxR = 115, color = PALETTE.gold) {
    if (this.sonicRings.length > 12) this.sonicRings.shift();
    this.sonicRings.push({
      x,
      y,
      r: 12,
      maxR,
      color,
      life: 0,
      duration: 0.46,
    });
  }

  spawnEssenceOrbs(x, y, count = 2, value = 4) {
    for (let i = 0; i < count; i++) {
      if (this.essenceOrbs.length > 52) this.essenceOrbs.shift();
      const a = Math.random() * Math.PI * 2;
      const spd = 85 + Math.random() * 115;
      this.essenceOrbs.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        value,
        age: 0,
        warm: i % 2 === 0,
        curveSign: i % 2 === 0 ? 1 : -1,
        trail: [],
      });
    }
  }

  spawnSealStamp(x, y, text, subText = '', color = PALETTE.vermilionSeal) {
    if (this.stamps.length > 5) this.stamps.shift();
    const rot = (Math.random() - 0.5) * 0.14;
    this.stamps.push({
      x,
      y,
      text,
      subText,
      color,
      rot,
      life: 0,
      duration: 1.24,
      speckles: [
        { dx: -19, dy: -11, r: 1.1 },
        { dx: 18, dy: 9, r: 1.3 },
        { dx: -8, dy: 14, r: 0.9 },
        { dx: 11, dy: -13, r: 1.0 },
      ],
    });
    // 印落宣纸：同时在宣纸底层留下淡雅残印
    this.spawnStampImprint(x, y, text, rot, color);
  }

  spawnSynergyBanner(name, desc, accent = PALETTE.vermilion) {
    this.synergyBanners.push({
      name,
      desc,
      accent,
      life: 0,
      duration: 2.5,
    });
    this.addSumiePulse(0.09);
  }

  spawnFloatingText(x, y, text, color = PALETTE.ink, size = 16) {
    if (this.floatingTexts.length > 28) this.floatingTexts.shift();
    this.floatingTexts.push({
      x,
      y,
      vy: -44,
      text,
      color,
      size,
      life: 0,
      duration: 0.88,
    });
  }

  spawnSlashArc(x, y, angle, radius = 48, color = PALETTE.ink) {
    this.slashArcs.push({ x, y, angle, radius, color, life: 0, duration: 0.26 });
  }

  spawnShockwave(x, y, maxR = 110, color = PALETTE.ink, lineWidth = 2.6) {
    this.shockwaves.push({ x, y, r: 10, maxR, color, lineWidth, life: 0, duration: 0.48 });
  }

  spawnPrismWave(x, y, maxR = 180) {
    this.shockwaves.push({ x, y, r: 12, maxR: maxR * 1.06, color: PALETTE.ink, lineWidth: 3.4, life: 0, duration: 0.58 });
    this.shockwaves.push({ x, y, r: 6, maxR: maxR * 0.92, color: PALETTE.vermilion, lineWidth: 2.4, life: 0, duration: 0.52 });
    this.shockwaves.push({ x, y, r: 2, maxR: maxR * 0.78, color: PALETTE.gold, lineWidth: 2.0, life: 0, duration: 0.46 });
  }

  spawnLotusBurst(x, y, maxSize = 240, duration = 0.88, withMandala = true) {
    if (this.lotusBursts.length > 6) this.lotusBursts.shift();
    this.lotusBursts.push({ x, y, maxSize, duration, withMandala, life: 0 });
  }

  spawnLightning(x1, y1, x2, y2, color = PALETTE.celadon) {
    const pts = [{ x: x1, y: y1 }];
    const steps = 6;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const jitter = (Math.random() - 0.5) * Math.min(34, len * 0.18);
      pts.push({ x: x1 + dx * t + nx * jitter, y: y1 + dy * t + ny * jitter });
    }
    pts.push({ x: x2, y: y2 });
    this.lightnings.push({ pts, color, life: 0, duration: 0.30 });
  }

  spawnHomingCrane(x, y, angle, damage = 3, isEmber = false) {
    this.homingCranes.push({
      x,
      y,
      vx: Math.cos(angle) * 260,
      vy: Math.sin(angle) * 260,
      angle,
      speed: isEmber ? 420 : 385,
      damage,
      isEmber,
      life: 0,
      maxLife: 2.7,
      wingPhase: Math.random() * Math.PI * 2,
      trail: [],
    });
  }

  update(dt, enemies, callbacks = {}, player = null, arena = null) {
    const {
      onCraneHit,
      onOrbPickup,
      onWaveHit,
      onWaveDeflect,
      onShadowHit,
    } = typeof callbacks === 'function'
      ? { onCraneHit: callbacks }
      : callbacks || {};

    if (this.shakeMag > 0.1) {
      this.shakeMag *= Math.exp(-16 * dt);
      const a = Math.random() * Math.PI * 2;
      this.shakeX = Math.cos(a) * this.shakeMag;
      this.shakeY = Math.sin(a) * this.shakeMag;
    } else {
      this.shakeMag = 0;
      this.shakeX = 0;
      this.shakeY = 0;
    }

    if (this.screenFlash > 0) {
      this.screenFlash = Math.max(0, this.screenFlash - dt * 1.8);
    }
    if (this.sumiePulse > 0) {
      this.sumiePulse = Math.max(0, this.sumiePulse - dt);
    }

    // 纸面底层生命周期
    for (let i = this.inkStains.length - 1; i >= 0; i--) {
      this.inkStains[i].life += dt;
      if (this.inkStains[i].life >= this.inkStains[i].duration) this.inkStains.splice(i, 1);
    }
    for (let i = this.stampImprints.length - 1; i >= 0; i--) {
      this.stampImprints[i].life += dt;
      if (this.stampImprints[i].life >= this.stampImprints[i].duration) this.stampImprints.splice(i, 1);
    }
    for (let i = this.crackleNets.length - 1; i >= 0; i--) {
      this.crackleNets[i].life += dt;
      if (this.crackleNets[i].life >= this.crackleNets[i].duration) this.crackleNets.splice(i, 1);
    }
    for (let i = this.synergyBanners.length - 1; i >= 0; i--) {
      this.synergyBanners[i].life += dt;
      if (this.synergyBanners[i].life >= this.synergyBanners[i].duration) this.synergyBanners.splice(i, 1);
    }

    // 磁吸灵萃宝珠（带优雅弧线尾迹）
    for (let i = this.essenceOrbs.length - 1; i >= 0; i--) {
      const o = this.essenceOrbs[i];
      o.age += dt;
      if (o.age > 7) {
        this.essenceOrbs.splice(i, 1);
        continue;
      }
      o.trail.push({ x: o.x, y: o.y });
      if (o.trail.length > 6) o.trail.shift();

      if (player && o.age > 0.20) {
        const dx = player.x - o.x;
        const dy = player.y - o.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d <= player.radius + 15) {
          if (onOrbPickup) onOrbPickup(o.value);
          this.essenceOrbs.splice(i, 1);
          continue;
        }
        const pull = 380 + o.age * 480;
        // 微微切向弧度，让收萃轨迹如流萤归巢
        const curve = Math.max(0, 1 - o.age * 1.4) * 140 * o.curveSign;
        const tx = (dx / d) * pull + (-dy / d) * curve;
        const ty = (dy / d) * pull + (dx / d) * curve;
        o.vx += (tx - o.vx) * Math.min(1, dt * 8.0);
        o.vy += (ty - o.vy) * Math.min(1, dt * 8.0);
      } else {
        o.vx *= Math.exp(-4.2 * dt);
        o.vy *= Math.exp(-4.2 * dt);
      }
      o.x += o.vx * dt;
      o.y += o.vy * dt;
    }

    // 飞驰月牙墨刃波（「回风折翼」与「流光破镜」）
    for (let i = this.crescentWaves.length - 1; i >= 0; i--) {
      const w = this.crescentWaves[i];
      w.life += dt;
      if (w.life >= w.maxLife) {
        this.crescentWaves.splice(i, 1);
        continue;
      }
      w.x += w.vx * dt;
      w.y += w.vy * dt;
      if (enemies) {
        for (let j = 0; j < enemies.length; j++) {
          const e = enemies[j];
          if (e.dead || e.spawnTimer > 0 || w.hitIds[e.id]) continue;
          if (Math.hypot(e.x - w.x, e.y - w.y) <= w.radius * 0.78 + e.radius) {
            w.hitIds[e.id] = true;
            if (onWaveHit) onWaveHit(e, w);
          }
        }
      }
      if (w.canDeflect && onWaveDeflect) {
        onWaveDeflect(w);
      }
    }

    // 「双鹤映月」淡墨影鹤
    for (let i = this.shadowCranes.length - 1; i >= 0; i--) {
      const sc = this.shadowCranes[i];
      sc.life += dt;
      sc.wingPhase += dt * 19;
      if (sc.life >= sc.maxLife) {
        this.shadowCranes.splice(i, 1);
        continue;
      }
      sc.x += sc.vx * dt;
      sc.y += sc.vy * dt;
      const drag = Math.exp(-1.55 * dt);
      sc.vx *= drag;
      sc.vy *= drag;

      if (arena) {
        const m = 16;
        let bounced = false;
        if (sc.x < arena.left + m) {
          sc.x = arena.left + m;
          sc.vx = Math.abs(sc.vx);
          bounced = true;
        } else if (sc.x > arena.right - m) {
          sc.x = arena.right - m;
          sc.vx = -Math.abs(sc.vx);
          bounced = true;
        }
        if (sc.y < arena.top + m) {
          sc.y = arena.top + m;
          sc.vy = Math.abs(sc.vy);
          bounced = true;
        } else if (sc.y > arena.bottom - m) {
          sc.y = arena.bottom - m;
          sc.vy = -Math.abs(sc.vy);
          bounced = true;
        }
        if (bounced) {
          if (sc.canBounce) {
            sc.angle = Math.atan2(sc.vy, sc.vx);
            sc.hitIds = {};
          } else {
            sc.life = sc.maxLife;
            continue;
          }
        }
      }

      sc.trail.push({ x: sc.x, y: sc.y });
      if (sc.trail.length > 10) sc.trail.shift();

      if (enemies) {
        for (let j = 0; j < enemies.length; j++) {
          const e = enemies[j];
          if (e.dead || e.spawnTimer > 0 || sc.hitIds[e.id]) continue;
          if (Math.hypot(e.x - sc.x, e.y - sc.y) <= sc.radius + e.radius) {
            sc.hitIds[e.id] = true;
            if (onShadowHit) onShadowHit(e, sc);
          }
        }
      }
    }

    // 五音震弦环
    for (let i = this.sonicRings.length - 1; i >= 0; i--) {
      const sr = this.sonicRings[i];
      sr.life += dt;
      if (sr.life >= sr.duration) {
        this.sonicRings.splice(i, 1);
      } else {
        sr.r = 12 + (sr.maxR - 12) * easeOutCubic(sr.life / sr.duration);
      }
    }

    // 飘落工笔鹤羽
    for (let i = this.feathers.length - 1; i >= 0; i--) {
      const f = this.feathers[i];
      f.life += dt;
      if (f.life >= f.maxLife) {
        this.feathers.splice(i, 1);
        continue;
      }
      f.swayPhase += dt * 7.5;
      f.vx *= Math.exp(-3.2 * dt);
      f.vy *= Math.exp(-3.2 * dt);
      f.x += (f.vx + Math.sin(f.swayPhase) * 18) * dt;
      f.y += (f.vy + 14) * dt;
      f.rot += f.vRot * dt;
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      const damp = Math.exp(-p.drag * dt);
      p.vx *= damp;
      p.vy = p.vy * damp + (p.gravityY || 0) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vRot * dt;
    }

    for (let i = this.stamps.length - 1; i >= 0; i--) {
      this.stamps[i].life += dt;
      if (this.stamps[i].life >= this.stamps[i].duration) this.stamps.splice(i, 1);
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life += dt;
      if (ft.life >= ft.duration) {
        this.floatingTexts.splice(i, 1);
        continue;
      }
      ft.y += ft.vy * dt;
      ft.vy *= Math.exp(-3.2 * dt);
    }

    for (let i = this.slashArcs.length - 1; i >= 0; i--) {
      this.slashArcs[i].life += dt;
      if (this.slashArcs[i].life >= this.slashArcs[i].duration) this.slashArcs.splice(i, 1);
    }

    for (let i = this.slashCuts.length - 1; i >= 0; i--) {
      this.slashCuts[i].life += dt;
      if (this.slashCuts[i].life >= this.slashCuts[i].duration) this.slashCuts.splice(i, 1);
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life += dt;
      if (sw.life >= sw.duration) {
        this.shockwaves.splice(i, 1);
      } else {
        sw.r = 10 + (sw.maxR - 10) * easeOutCubic(sw.life / sw.duration);
      }
    }

    for (let i = this.lotusBursts.length - 1; i >= 0; i--) {
      this.lotusBursts[i].life += dt;
      if (this.lotusBursts[i].life >= this.lotusBursts[i].duration) this.lotusBursts.splice(i, 1);
    }

    for (let i = this.lightnings.length - 1; i >= 0; i--) {
      this.lightnings[i].life += dt;
      if (this.lightnings[i].life >= this.lightnings[i].duration) this.lightnings.splice(i, 1);
    }

    for (let i = this.homingCranes.length - 1; i >= 0; i--) {
      const c = this.homingCranes[i];
      c.life += dt;
      c.wingPhase += dt * 18;
      if (c.life >= c.maxLife) {
        this.homingCranes.splice(i, 1);
        continue;
      }
      c.trail.push({ x: c.x, y: c.y });
      if (c.trail.length > 9) c.trail.shift();

      let target = null;
      let bestDist = Infinity;
      if (enemies) {
        for (let j = 0; j < enemies.length; j++) {
          const e = enemies[j];
          if (e.dead || e.spawnTimer > 0) continue;
          const d = Math.hypot(e.x - c.x, e.y - c.y);
          if (d < bestDist) {
            bestDist = d;
            target = e;
          }
        }
      }
      if (target) {
        const desired = Math.atan2(target.y - c.y, target.x - c.x);
        let diff = desired - c.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        c.angle += diff * Math.min(1, dt * 8.8);
      }
      c.vx = Math.cos(c.angle) * c.speed;
      c.vy = Math.sin(c.angle) * c.speed;
      c.x += c.vx * dt;
      c.y += c.vy * dt;

      if (target && bestDist <= target.radius + 15) {
        if (onCraneHit) onCraneHit(target, c);
        this.spawnBurst(c.x, c.y, c.isEmber ? 14 : 8, {
          colors: c.isEmber
            ? [PALETTE.vermilion, PALETTE.goldBright, PALETTE.ink]
            : [PALETTE.ink, PALETTE.vermilion, PALETTE.gold],
          speedMax: c.isEmber ? 210 : 170,
          sizeMax: c.isEmber ? 6 : 5,
          shape: c.isEmber ? 'ember' : 'diamond',
        });
        this.homingCranes.splice(i, 1);
      }
    }
  }

  /**
   * 渲染宣纸底层持久水墨晕染、印泥残痕、哥窑冰裂与「墨池留韵」残阵（在角色/敌魅下方）
   */
  renderPaperLayer(ctx) {
    const mandala = assets.get('mandalaSeal');

    // 1. 宣纸洇墨晕染痕（自然水墨渗开再徐徐褪去）
    for (let i = 0; i < this.inkStains.length; i++) {
      const st = this.inkStains[i];
      const t = st.life / st.duration;
      const spread = t < 0.08 ? 0.55 + 0.45 * (t / 0.08) : 1 + t * 0.14;
      const alpha = (t < 0.08 ? t / 0.08 : Math.pow(1 - (t - 0.08) / 0.92, 1.35)) * 0.16;
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.scale(spread, spread);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = st.color;
      for (let j = 0; j < st.lobes.length; j++) {
        const lb = st.lobes[j];
        ctx.beginPath();
        ctx.arc(lb.ox, lb.oy, lb.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. 朱砂印泥残痕
    for (let i = 0; i < this.stampImprints.length; i++) {
      const imp = this.stampImprints[i];
      const t = imp.life / imp.duration;
      const alpha = Math.pow(1 - t, 1.4) * 0.17;
      ctx.save();
      ctx.translate(imp.x, imp.y);
      ctx.rotate(imp.rot);
      ctx.globalAlpha = alpha;
      const w = imp.text.length >= 2 ? 62 : 42;
      const h = 38;
      ctx.strokeStyle = imp.color;
      ctx.lineWidth = 2.0;
      this.roundRect(ctx, -w / 2, -h / 2, w, h, 4);
      ctx.stroke();
      ctx.font = `700 18px ${FONTS.serif}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = imp.color;
      ctx.fillText(imp.text, 0, 1);
      ctx.restore();
    }

    // 3. 「墨池留韵」水墨残阵 / 「冰川墨卷」哥窑寒池
    for (let i = 0; i < this.inkPools.length; i++) {
      const pool = this.inkPools[i];
      const t = pool.life / pool.duration;
      const fade = t < 0.1 ? t / 0.1 : t > 0.78 ? (1 - t) / 0.22 : 1;
      const poly = pool.polygon;
      if (!poly || poly.length < 3) continue;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(poly[0].x, poly[0].y);
      for (let k = 1; k < poly.length; k++) {
        ctx.lineTo(poly[k].x, poly[k].y);
      }
      ctx.closePath();

      const g = ctx.createRadialGradient(
        pool.centroid.x,
        pool.centroid.y,
        8,
        pool.centroid.x,
        pool.centroid.y,
        pool.radius * 1.15
      );
      if (pool.isGlacier) {
        g.addColorStop(0, `rgba(36, 102, 116, ${0.28 * fade})`);
        g.addColorStop(0.7, `rgba(37, 107, 99, ${0.18 * fade})`);
        g.addColorStop(1, `rgba(26, 36, 43, ${0.10 * fade})`);
      } else {
        g.addColorStop(0, `rgba(26, 36, 43, ${0.24 * fade})`);
        g.addColorStop(0.7, `rgba(37, 107, 99, ${0.14 * fade})`);
        g.addColorStop(1, `rgba(182, 132, 45, ${0.08 * fade})`);
      }
      ctx.fillStyle = g;
      ctx.fill();

      ctx.save();
      ctx.clip();
      if (mandala) {
        ctx.translate(pool.centroid.x, pool.centroid.y);
        ctx.rotate(pool.rot + pool.life * (pool.isGlacier ? 0.5 : 0.3));
        ctx.globalAlpha = 0.26 * fade;
        const md = pool.radius * 2.1;
        ctx.drawImage(mandala, -md * 0.5, -md * 0.5, md, md);
      }
      ctx.restore();

      ctx.strokeStyle = pool.isGlacier
        ? `rgba(36, 102, 116, ${0.65 * fade})`
        : `rgba(26, 36, 43, ${0.46 * fade})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 4. 宋代「哥窑开片」金丝铁线冰裂纹
    for (let i = 0; i < this.crackleNets.length; i++) {
      const cn = this.crackleNets[i];
      const t = cn.life / cn.duration;
      const grow = Math.min(1, t / 0.14);
      const fade = t > 0.65 ? (1 - t) / 0.35 : 1;
      ctx.save();
      ctx.translate(cn.x, cn.y);
      ctx.scale(grow, grow);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // 铁线（徽墨细裂纹）
      ctx.globalAlpha = 0.58 * fade;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.6;
      for (let b = 0; b < cn.branches.length; b++) {
        this.strokePoints(ctx, cn.branches[b]);
      }

      // 金丝（宋瓷哥窑哑光泥金暗纹）
      if (cn.goldThreaded) {
        ctx.globalAlpha = 0.72 * fade;
        ctx.strokeStyle = PALETTE.goldBright;
        ctx.lineWidth = 0.85;
        ctx.translate(0.7, 0.7);
        for (let b = 0; b < cn.branches.length; b += 2) {
          this.strokePoints(ctx, cn.branches[b]);
        }
      }
      ctx.restore();
    }
  }

  render(ctx) {
    const lotusImg = assets.get('fxLotusBurst');
    const mandalaImg = assets.get('mandalaSeal');
    const heroImg = assets.get('heroCrane');

    // 0. 宋画工笔莲华与木刻星仪绽放
    for (let i = 0; i < this.lotusBursts.length; i++) {
      const lb = this.lotusBursts[i];
      const t = lb.life / lb.duration;
      const ease = easeOutCubic(t);
      const alpha = Math.pow(1 - t, 1.35);
      const sz = lb.maxSize * (0.35 + ease * 0.8);
      ctx.save();
      ctx.translate(lb.x, lb.y);
      if (lotusImg) {
        ctx.save();
        ctx.rotate(t * 1.1);
        ctx.globalAlpha = alpha * 0.82;
        ctx.drawImage(lotusImg, -sz * 0.5, -sz * 0.5, sz, sz);
        ctx.restore();
      }
      if (lb.withMandala && mandalaImg) {
        ctx.save();
        ctx.rotate(-t * 1.4);
        ctx.globalAlpha = alpha * 0.65;
        const ms = sz * 1.08;
        ctx.drawImage(mandalaImg, -ms * 0.5, -ms * 0.5, ms, ms);
        ctx.restore();
      }
      ctx.restore();
    }

    // 1. 墨朱金三叠冲击波
    for (let i = 0; i < this.shockwaves.length; i++) {
      const sw = this.shockwaves[i];
      const t = sw.life / sw.duration;
      ctx.save();
      ctx.globalAlpha = Math.pow(1 - t, 1.5);
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = sw.lineWidth * (1 - t * 0.58);
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 1b. 「五音震弦」双线雅乐墨波环
    for (let i = 0; i < this.sonicRings.length; i++) {
      const sr = this.sonicRings[i];
      const t = sr.life / sr.duration;
      const alpha = Math.pow(1 - t, 1.35);
      ctx.save();
      ctx.globalAlpha = alpha * 0.86;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3.0 * (1 - t * 0.5);
      ctx.setLineDash([12, 5]);
      ctx.beginPath();
      ctx.arc(sr.x, sr.y, sr.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = sr.color;
      ctx.lineWidth = 1.6 * (1 - t * 0.4);
      ctx.beginPath();
      ctx.arc(sr.x, sr.y, sr.r * 0.86, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 2. 书法飞白枯笔斩痕
    for (let i = 0; i < this.slashCuts.length; i++) {
      const sc = this.slashCuts[i];
      const t = sc.life / sc.duration;
      const half = sc.length * (0.72 + t * 0.52);
      ctx.save();
      ctx.translate(sc.x, sc.y);
      ctx.rotate(sc.angle);
      ctx.globalAlpha = (1 - t) * 0.88;
      ctx.fillStyle = sc.color || PALETTE.ink;
      ctx.beginPath();
      ctx.moveTo(half, 0);
      ctx.quadraticCurveTo(0, -4.4 * (1 - t), -half, 0);
      ctx.quadraticCurveTo(0, 4.4 * (1 - t), half, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 1.4 * (1 - t);
      ctx.beginPath();
      ctx.moveTo(-half * 0.8, 0);
      ctx.lineTo(half * 0.8, 0);
      ctx.stroke();
      ctx.restore();
    }

    // 3. 墨韵月牙剑气（静态）与飞驰月牙墨刃波（「回风折翼」/「流光破镜」）
    for (let i = 0; i < this.slashArcs.length; i++) {
      const sa = this.slashArcs[i];
      const t = sa.life / sa.duration;
      ctx.save();
      ctx.translate(sa.x, sa.y);
      ctx.rotate(sa.angle);
      ctx.globalAlpha = (1 - t) * 0.82;
      ctx.strokeStyle = sa.color;
      ctx.lineWidth = 5.2 * (1 - t);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, sa.radius * (0.85 + t * 0.36), -0.95, 0.95);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = 0; i < this.crescentWaves.length; i++) {
      const w = this.crescentWaves[i];
      const t = w.life / w.maxLife;
      const alpha = Math.pow(1 - t, 0.7);
      const r = w.radius * (0.85 + t * 0.35);
      ctx.save();
      ctx.translate(w.x, w.y);
      ctx.rotate(w.angle);
      ctx.globalAlpha = alpha * 0.9;

      // 浓墨剑刃主体
      ctx.fillStyle = w.canDeflect ? PALETTE.cobalt : PALETTE.ink;
      ctx.beginPath();
      ctx.arc(0, 0, r, -0.92, 0.92);
      ctx.arc(-10, 0, r * 0.84, 0.84, -0.84, true);
      ctx.closePath();
      ctx.fill();

      // 泥金/石绿锋刃线
      ctx.strokeStyle = w.canDeflect ? PALETTE.goldBright : PALETTE.celadonBright;
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(2, 0, r * 0.96, -0.82, 0.82);
      ctx.stroke();
      ctx.restore();
    }

    // 3b. 「双鹤映月」淡墨影鹤
    for (let i = 0; i < this.shadowCranes.length; i++) {
      const sc = this.shadowCranes[i];
      const t = sc.life / sc.maxLife;
      const alpha = (1 - t * 0.75) * 0.62;
      ctx.save();
      if (sc.trail.length > 1) {
        ctx.strokeStyle = `rgba(37, 107, 99, ${alpha * 0.55})`;
        ctx.lineWidth = 4.2;
        ctx.lineCap = 'round';
        this.strokePoints(ctx, sc.trail);
      }
      ctx.translate(sc.x, sc.y);
      ctx.rotate(sc.angle + Math.PI * 0.5);
      ctx.globalAlpha = alpha;
      if (heroImg) {
        const sz = 46;
        ctx.drawImage(heroImg, -sz * 0.5, -sz * 0.5, sz, sz);
      }
      // 淡青墨晕轮廓圈，区分于本体瑞鹤
      ctx.strokeStyle = PALETTE.celadon;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(0, 0, 21, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 4. 惊蛰青墨电弧
    for (let i = 0; i < this.lightnings.length; i++) {
      const ln = this.lightnings[i];
      const alpha = 1 - ln.life / ln.duration;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = alpha * 0.85;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 4.6;
      this.strokePoints(ctx, ln.pts);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = ln.color;
      ctx.lineWidth = 2.4;
      this.strokePoints(ctx, ln.pts);
      ctx.restore();
    }

    // 5. 磁吸灵萃宝珠（带弧线细尾迹）
    for (let i = 0; i < this.essenceOrbs.length; i++) {
      const o = this.essenceOrbs[i];
      ctx.save();
      if (o.trail && o.trail.length > 1) {
        ctx.strokeStyle = o.warm ? 'rgba(182, 132, 45, 0.36)' : 'rgba(37, 107, 99, 0.38)';
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        this.strokePoints(ctx, o.trail);
      }
      ctx.fillStyle = o.warm ? PALETTE.goldBright : PALETTE.celadonBright;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(o.x, o.y, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = PALETTE.ivory;
      ctx.beginPath();
      ctx.arc(o.x - 1, o.y - 1, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. 追敌折纸小鹤（支持「火鹤燎原」朱砂火鹤形态）
    for (let i = 0; i < this.homingCranes.length; i++) {
      const c = this.homingCranes[i];
      ctx.save();
      if (c.trail.length > 1) {
        ctx.strokeStyle = c.isEmber
          ? 'rgba(199, 59, 43, 0.62)'
          : 'rgba(199, 59, 43, 0.40)';
        ctx.lineWidth = c.isEmber ? 2.5 : 1.8;
        this.strokePoints(ctx, c.trail);
      }
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      const wing = 6.5 + Math.sin(c.wingPhase) * 4.2;
      ctx.fillStyle = c.isEmber ? '#FCE9DC' : PALETTE.paperLight;
      ctx.strokeStyle = c.isEmber ? PALETTE.vermilionDeep : PALETTE.ink;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(11, 0);
      ctx.lineTo(-4, -wing);
      ctx.lineTo(-1, 0);
      ctx.lineTo(-4, wing);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = c.isEmber ? PALETTE.goldBright : PALETTE.vermilion;
      ctx.beginPath();
      ctx.arc(3, 0, c.isEmber ? 2.4 : 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6b. 飘落工笔鹤羽
    for (let i = 0; i < this.feathers.length; i++) {
      const f = this.feathers[i];
      const t = f.life / f.maxLife;
      ctx.save();
      ctx.globalAlpha = (1 - t) * 0.85;
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      const s = f.size;
      ctx.fillStyle = PALETTE.paperLight;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(s, 0);
      ctx.quadraticCurveTo(0, -s * 0.34, -s * 0.85, 0);
      ctx.quadraticCurveTo(0, s * 0.34, s, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // 墨色羽尖
      ctx.fillStyle = PALETTE.ink;
      ctx.beginPath();
      ctx.moveTo(-s * 0.25, -s * 0.16);
      ctx.lineTo(-s * 0.85, 0);
      ctx.lineTo(-s * 0.25, s * 0.16);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 7. 飞墨滴、青花碎瓷片、灯纸余烬与哑光金箔
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const t = p.life / p.maxLife;
      const alpha = 1 - t * t;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      const s = p.size * (1 - t * 0.42);
      if (p.shape === 'ink') {
        ctx.beginPath();
        ctx.arc(0, 0, s, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'shard') {
        ctx.beginPath();
        ctx.moveTo(s * 1.45, 0);
        ctx.lineTo(-s * 0.7, -s * 0.85);
        ctx.lineTo(-s * 0.4, s * 0.92);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = PALETTE.goldBright;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      } else if (p.shape === 'ember') {
        ctx.beginPath();
        ctx.moveTo(0, -s * 1.3);
        ctx.quadraticCurveTo(s * 0.7, 0, 0, s * 0.9);
        ctx.quadraticCurveTo(-s * 0.7, 0, 0, -s * 1.3);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -s * 1.2);
        ctx.lineTo(s * 0.75, 0);
        ctx.lineTo(0, s * 1.2);
        ctx.lineTo(-s * 0.75, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 8. 传统朱砂木刻方印
    for (let i = 0; i < this.stamps.length; i++) {
      this.drawSealStamp(ctx, this.stamps[i]);
    }

    // 9. 高对比宣纸水墨浮动得分
    for (let i = 0; i < this.floatingTexts.length; i++) {
      const ft = this.floatingTexts[i];
      const t = ft.life / ft.duration;
      const alpha = t < 0.2 ? t / 0.2 : Math.pow(1 - (t - 0.2) / 0.8, 1.4);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `700 ${ft.size}px ${FONTS.num}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = 'rgba(248, 243, 232, 0.92)';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  strokePoints(ctx, pts) {
    if (pts.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.stroke();
  }

  drawSealStamp(ctx, st) {
    const t = st.life / st.duration;
    const dropScale = t < 0.14 ? 1.56 - 0.56 * easeOutBack(t / 0.14) : 1.0;
    const alpha = t < 0.12 ? t / 0.12 : t > 0.72 ? (1 - t) / 0.28 : 1;

    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.rotate(st.rot);
    ctx.scale(dropScale, dropScale);
    ctx.globalAlpha = Math.max(0, alpha);

    const w = st.text.length >= 2 ? 68 : 46;
    const h = 42;

    // 印泥方印主体
    ctx.fillStyle = st.color;
    this.roundRect(ctx, -w / 2, -h / 2, w, h, 4);
    ctx.fill();

    ctx.strokeStyle = 'rgba(250, 245, 233, 0.88)';
    ctx.lineWidth = 1.4;
    this.roundRect(ctx, -w / 2 + 3.5, -h / 2 + 3.5, w - 7, h - 7, 2.5);
    ctx.stroke();

    // 雕版印泥微斑驳宣纸透底质感
    if (st.speckles) {
      ctx.fillStyle = 'rgba(248, 243, 232, 0.32)';
      for (let i = 0; i < st.speckles.length; i++) {
        const sp = st.speckles[i];
        ctx.beginPath();
        ctx.arc(sp.dx, sp.dy, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `700 20px ${FONTS.serif}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(st.text, 0, 1);

    if (st.subText) {
      ctx.font = `700 11.5px ${FONTS.sans}`;
      const tw = ctx.measureText(st.subText).width;
      const pw = tw + 16;
      const ph = 20;
      const sy = h / 2 + 15;
      ctx.fillStyle = PALETTE.ink;
      this.roundRect(ctx, -pw / 2, sy - ph / 2, pw, ph, 10);
      ctx.fill();
      ctx.strokeStyle = PALETTE.goldBright;
      ctx.lineWidth = 0.9;
      this.roundRect(ctx, -pw / 2, sy - ph / 2, pw, ph, 10);
      ctx.stroke();

      ctx.fillStyle = PALETTE.ivory;
      ctx.fillText(st.subText, 0, sy + 0.5);
    }

    ctx.restore();
  }

  roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}

module.exports = { EffectsSystem };

},
"./src/game/enemies.js": function(require, module, exports) {
/**
 * 宋韵工笔水墨敌魅与双头目渲染管理器（零光污染典藏版）
 * 全程禁用加色荧光，采用高清工笔版画精灵 + 宣纸柔和落影 + 墨线/石绿/朱砂清晰交互标示
 */
const { PALETTE } = require('../config/palette');
const { normalize, clamp } = require('../engine/math');
const { assets } = require('../engine/assets');

let nextEnemyId = 1;

function createEnemy(type, x, y, wave = 1, extra = {}) {
  const scaleHp = 1 + (wave - 1) * 0.14 + Math.max(0, wave - 5) * 0.08;
  const base = {
    id: nextEnemyId++,
    type,
    wave,
    x,
    y,
    vx: 0,
    vy: 0,
    angle: extra.angle != null ? extra.angle : Math.random() * Math.PI * 2,
    phase: Math.random() * Math.PI * 2,
    spawnTimer: extra.spawnTimer != null ? extra.spawnTimer : 0.62,
    hitFlash: 0,
    stunTimer: 0,
    ccImmuneTimer: 0,
    frostTimer: 0,
    frostLevel: 0,
    isChainFrost: false,
    poolSlowTimer: 0,
    poolFrostCd: 0,
    thunderWebCd: 0,
    burnTimer: 0,
    dead: false,
    score: 100,
    radius: 16,
    hp: 4,
    maxHp: 4,
    ...extra,
  };

  if (type === 'moth') {
    base.radius = 15;
    base.hp = Math.round(4 * scaleHp);
    base.maxHp = base.hp;
    base.speed = 88 + Math.min(78, wave * 5.2);
    base.score = 100;
  } else if (type === 'porcelain') {
    base.radius = 19;
    base.hp = Math.round(9 * scaleHp);
    base.maxHp = base.hp;
    base.speed = 58 + Math.min(42, wave * 2.8);
    base.score = 220;
    base.shieldArc = 1.32;
    base.lungeCooldown = 2.4 + Math.random() * 1.1;
    base.lungeCharge = 0;
    base.lungeTimer = 0;
    base.lungeDirX = 0;
    base.lungeDirY = 0;
  } else if (type === 'lantern') {
    base.radius = 17;
    base.hp = Math.round(6 * scaleHp);
    base.maxHp = base.hp;
    base.speed = 52 + Math.min(38, wave * 2.6);
    base.score = 180;
    base.fireCooldown = 1.15 + Math.random() * 0.75;
    base.chargeTimer = 0;
  } else if (type === 'kite') {
    base.radius = extra.isHead ? 16 : 13;
    base.hp = Math.round((extra.isHead ? 7 : 4) * scaleHp);
    base.maxHp = base.hp;
    base.speed = 112 + Math.min(68, wave * 4.5);
    base.score = extra.isHead ? 160 : 90;
    base.followId = extra.followId || null;
    base.isHead = !!extra.isHead;
  } else if (type === 'bonus_lantern') {
    base.radius = 18;
    base.hp = 3;
    base.maxHp = 3;
    base.speed = 94;
    base.score = 600;
    base.lifeTimer = 6.8;
    base.isBonus = true;
    base.spawnTimer = 0.35;
  } else if (type === 'boss') {
    const isMirrorBoss = wave >= 10 && Math.floor(wave / 5) % 2 === 0;
    base.bossVariant = isMirrorBoss ? 'mirror' : 'bell';
    base.radius = isMirrorBoss ? 38 : 36;
    base.hp = Math.round(55 + wave * 14 + Math.max(0, wave - 5) * 8);
    base.maxHp = base.hp;
    base.speed = isMirrorBoss ? 78 : 66;
    base.score = isMirrorBoss ? 2400 : 1600;
    base.name = isMirrorBoss ? '九曜星枢镜' : '玄瓷镇魂钟';
    base.actionState = 'orbit';
    base.actionTimer = 1.55;
    base.chargeDirX = 0;
    base.chargeDirY = 0;
    base.chargeChainLeft = 0;
    base.secondVolleyTimer = 0;
    base.secondVolleyAng = 0;
    base.trailDropTimer = 0;
    base.ringAngle = 0;
    base.enraged = false;
  }

  return base;
}

function createProjectile(x, y, vx, vy, purified = false) {
  return {
    x,
    y,
    vx,
    vy,
    radius: purified ? 7.5 : 6.5,
    purified,
    grazed: false,
    life: 0,
    maxLife: purified ? 2.4 : 4.8,
    damage: purified ? 2 : 1,
    trail: [],
  };
}

class EnemyManager {
  constructor() {
    this.enemies = [];
    this.projectiles = [];
  }

  reset() {
    this.enemies = [];
    this.projectiles = [];
  }

  getActiveBoss() {
    for (let i = 0; i < this.enemies.length; i++) {
      if (this.enemies[i].type === 'boss' && !this.enemies[i].dead) {
        return this.enemies[i];
      }
    }
    return null;
  }

  countRequiredEnemies() {
    let c = 0;
    for (let i = 0; i < this.enemies.length; i++) {
      if (!this.enemies[i].dead && !this.enemies[i].isBonus) c++;
    }
    return c;
  }

  spawnEnemy(type, x, y, wave, extra) {
    const e = createEnemy(type, x, y, wave, extra);
    this.enemies.push(e);
    return e;
  }

  spawnKiteChain(x, y, wave, count = 4, arena = null) {
    const head = this.spawnEnemy('kite', x, y, wave, { isHead: true });
    let prevId = head.id;
    for (let i = 1; i < count; i++) {
      let sx = x - i * 24;
      let sy = y;
      if (arena) {
        sx = clamp(sx, arena.left + 26, arena.right - 26);
        sy = clamp(sy, arena.top + 26, arena.bottom - 26);
      }
      const seg = this.spawnEnemy('kite', sx, sy, wave, {
        isHead: false,
        followId: prevId,
        spawnTimer: 0.62 + i * 0.06,
      });
      prevId = seg.id;
    }
  }

  isFrontShieldBlocked(enemy, playerX, playerY) {
    if (enemy.type !== 'porcelain' || enemy.stunTimer > 0) return false;
    const toPlayerAngle = Math.atan2(playerY - enemy.y, playerX - enemy.x);
    let diff = toPlayerAngle - enemy.angle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    return Math.abs(diff) < enemy.shieldArc;
  }

  update(dt, player, arena, silkSystem, stats, callbacks, timeStopActive = false, bulletFreeze = false) {
    const mapById = {};
    for (let i = 0; i < this.enemies.length; i++) {
      mapById[this.enemies[i].id] = this.enemies[i];
    }

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.dead) {
        this.enemies.splice(i, 1);
        continue;
      }

      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
      if (e.thunderWebCd > 0) e.thunderWebCd = Math.max(0, e.thunderWebCd - dt);
      if (e.poolSlowTimer > 0) e.poolSlowTimer = Math.max(0, e.poolSlowTimer - dt);
      if (e.poolFrostCd > 0) e.poolFrostCd = Math.max(0, e.poolFrostCd - dt);
      if (e.ccImmuneTimer > 0) e.ccImmuneTimer = Math.max(0, e.ccImmuneTimer - dt);

      // 「太虚墨停」期间敌魅彻底凝滞（仅受击闪动，不移动不发弹）
      if (timeStopActive) {
        continue;
      }

      e.phase += dt * 4.5;
      if (e.stunTimer > 0) e.stunTimer = Math.max(0, e.stunTimer - dt);

      if (e.frostTimer > 0) {
        e.frostTimer -= dt;
        if (e.frostTimer <= 0) {
          e.frostTimer = 0;
          if (callbacks && callbacks.onFrostShatter) {
            callbacks.onFrostShatter(e);
          }
          if (e.dead) {
            this.enemies.splice(i, 1);
            continue;
          }
        }
      }

      if (e.spawnTimer > 0) {
        e.spawnTimer = Math.max(0, e.spawnTimer - dt);
        continue;
      }

      if (e.type === 'bonus_lantern') {
        e.lifeTimer -= dt;
        if (e.lifeTimer <= 0) {
          this.enemies.splice(i, 1);
          continue;
        }
        e.x += Math.cos(e.angle) * e.speed * dt;
        e.y += (Math.sin(e.angle) * e.speed + Math.sin(e.phase * 1.2) * 28) * dt;
        const pad = e.radius + 10;
        if (e.x < arena.left + pad || e.x > arena.right - pad) {
          e.angle = Math.PI - e.angle;
          e.x = clamp(e.x, arena.left + pad, arena.right - pad);
        }
        if (e.y < arena.top + pad || e.y > arena.bottom - pad) {
          e.angle = -e.angle;
          e.y = clamp(e.y, arena.top + pad, arena.bottom - pad);
        }
        continue;
      }

      const isBoss = e.type === 'boss';
      let speedMul = e.stunTimer > 0 ? (isBoss ? 0.25 : 0.14) : 1.0;
      if (e.frostTimer > 0) speedMul *= isBoss ? 0.78 : 0.45;
      if (e.poolSlowTimer > 0) speedMul *= isBoss ? 0.84 : 0.68;

      if (silkSystem) {
        const touch = silkSystem.checkEnemyTouch(e, dt, stats.silkBurnLevel || 0);
        if (touch.touched) {
          speedMul *= stats.silkBurnLevel > 0 ? (isBoss ? 0.82 : 0.62) : (isBoss ? 0.90 : 0.80);
          if (touch.pluckedLen > 0 && callbacks && callbacks.onStringPluck) {
            callbacks.onStringPluck(touch.pluckedLen, touch.midX, touch.midY);
          }
          if (
            stats.synergies &&
            stats.synergies.thunder_web &&
            e.thunderWebCd <= 0 &&
            callbacks &&
            callbacks.onThunderWebStrike
          ) {
            e.thunderWebCd = 1.25;
            callbacks.onThunderWebStrike(e, touch.hitX, touch.hitY);
          }
          if (touch.burnDps > 0) {
            e.burnTimer += dt;
            if (e.burnTimer >= 0.5) {
              e.burnTimer = 0;
              if (callbacks && callbacks.onBurnTick) {
                callbacks.onBurnTick(e, 1 + (stats.silkBurnLevel || 1));
              }
            }
          }
        }
      }

      const dx = player.x - e.x;
      const dy = player.y - e.y;
      const d = Math.hypot(dx, dy) || 1;
      const dirX = dx / d;
      const dirY = dy / d;

      if (e.type === 'moth') {
        const perpX = -dirY;
        const perpY = dirX;
        const sway = Math.sin(e.phase * 0.9) * 0.52;
        const closeBoost = d < 135 && e.wave >= 3 ? 1.18 : 1.0;
        const targetVx = (dirX + perpX * sway) * e.speed * speedMul * closeBoost;
        const targetVy = (dirY + perpY * sway) * e.speed * speedMul * closeBoost;
        e.vx += (targetVx - e.vx) * Math.min(1, dt * 4.5);
        e.vy += (targetVy - e.vy) * Math.min(1, dt * 4.5);
        e.angle = Math.atan2(e.vy, e.vx);
      } else if (e.type === 'porcelain') {
        const targetAng = Math.atan2(dy, dx);
        let diff = targetAng - e.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;

        if (e.stunTimer > 0) {
          e.lungeCharge = 0;
          e.lungeTimer = 0;
        }

        if (e.lungeTimer > 0) {
          e.lungeTimer = Math.max(0, e.lungeTimer - dt);
          e.vx = e.lungeDirX * 235 * speedMul;
          e.vy = e.lungeDirY * 235 * speedMul;
        } else if (e.lungeCharge > 0) {
          e.lungeCharge -= dt;
          e.angle += diff * Math.min(1, dt * 4.5);
          e.vx *= Math.exp(-8 * dt);
          e.vy *= Math.exp(-8 * dt);
          if (e.lungeCharge <= 0) {
            e.lungeCharge = 0;
            e.lungeTimer = 0.36;
            e.lungeCooldown = 2.8 + Math.random() * 0.9;
            e.lungeDirX = Math.cos(e.angle);
            e.lungeDirY = Math.sin(e.angle);
          }
        } else {
          e.angle += diff * Math.min(1, dt * (e.stunTimer > 0 ? 0.7 : 3.8));
          e.vx = Math.cos(e.angle) * e.speed * speedMul;
          e.vy = Math.sin(e.angle) * e.speed * speedMul;
          if (e.wave >= 5 && e.stunTimer <= 0 && e.frostTimer <= 0) {
            e.lungeCooldown -= dt;
            if (e.lungeCooldown <= 0 && d < 195 && d > 52 && Math.abs(diff) < 0.75) {
              e.lungeCharge = 0.55;
            }
          }
        }
      } else if (e.type === 'lantern') {
        const idealDist = 165;
        const moveFactor = d > idealDist + 24 ? 1 : d < idealDist - 28 ? -0.75 : 0;
        const orbitX = -dirY * 0.65;
        const orbitY = dirX * 0.65;
        e.vx = (dirX * moveFactor + orbitX) * e.speed * speedMul;
        e.vy = (dirY * moveFactor + orbitY) * e.speed * speedMul;

        if (e.stunTimer <= 0) {
          e.fireCooldown -= dt * (e.frostTimer > 0 ? 0.55 : 1.0);
          if (e.fireCooldown <= 0.68 && e.fireCooldown > 0) {
            e.chargeTimer = 1 - e.fireCooldown / 0.68;
          } else if (e.fireCooldown <= 0) {
            e.chargeTimer = 0;
            e.fireCooldown = Math.max(1.45, 2.35 - e.wave * 0.07) + Math.random() * 0.45;
            const pSpeed = 195 + Math.min(85, e.wave * 6);
            const baseAng = Math.atan2(dirY, dirX);
            if (e.wave >= 8) {
              const offsets = [-0.24, 0, 0.24];
              for (let k = 0; k < offsets.length; k++) {
                const a = baseAng + offsets[k];
                this.projectiles.push(createProjectile(e.x, e.y, Math.cos(a) * pSpeed, Math.sin(a) * pSpeed, false));
              }
            } else if (e.wave >= 5) {
              const offsets = [-0.16, 0.16];
              for (let k = 0; k < offsets.length; k++) {
                const a = baseAng + offsets[k];
                this.projectiles.push(createProjectile(e.x, e.y, Math.cos(a) * pSpeed, Math.sin(a) * pSpeed, false));
              }
            } else {
              this.projectiles.push(createProjectile(e.x, e.y, dirX * pSpeed, dirY * pSpeed, false));
            }
          }
        }
      } else if (e.type === 'kite') {
        const leader = e.followId ? mapById[e.followId] : null;
        if (leader && !leader.dead) {
          const lx = leader.x - e.x;
          const ly = leader.y - e.y;
          const ld = Math.hypot(lx, ly) || 1;
          const gap = 26;
          if (ld > gap) {
            const pull = (ld - gap) * 6.2;
            e.vx = (lx / ld) * Math.min(e.speed * 1.45, pull) * speedMul;
            e.vy = (ly / ld) * Math.min(e.speed * 1.45, pull) * speedMul;
          } else {
            e.vx *= 0.85;
            e.vy *= 0.85;
          }
          e.angle = Math.atan2(ly, lx);
        } else {
          e.isHead = true;
          const targetAng = Math.atan2(dy, dx) + Math.sin(e.phase * 0.7) * 0.65;
          let diff = targetAng - e.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          e.angle += diff * Math.min(1, dt * 2.8);
          e.vx = Math.cos(e.angle) * e.speed * speedMul;
          e.vy = Math.sin(e.angle) * e.speed * speedMul;
        }
      } else if (e.type === 'boss') {
        this.updateBoss(e, dt, player, arena, speedMul, callbacks);
      }

      e.x += e.vx * dt;
      e.y += e.vy * dt;

      const pad = e.radius + 8;
      if (e.x < arena.left + pad) {
        e.x = arena.left + pad;
        e.vx = Math.abs(e.vx);
      } else if (e.x > arena.right - pad) {
        e.x = arena.right - pad;
        e.vx = -Math.abs(e.vx);
      }
      if (e.y < arena.top + pad) {
        e.y = arena.top + pad;
        e.vy = Math.abs(e.vy);
      } else if (e.y > arena.bottom - pad) {
        e.y = arena.bottom - pad;
        e.vy = -Math.abs(e.vy);
      }
    }

    for (let i = 0; i < this.enemies.length; i++) {
      const a = this.enemies[i];
      if (a.spawnTimer > 0 || a.type === 'kite' || a.isBonus) continue;
      for (let j = i + 1; j < this.enemies.length; j++) {
        const b = this.enemies[j];
        if (b.spawnTimer > 0 || b.type === 'kite' || b.isBonus) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const minD = a.radius + b.radius + 4;
        const dSq = dx * dx + dy * dy;
        if (dSq > 0.01 && dSq < minD * minD) {
          const d = Math.sqrt(dSq);
          const push = (minD - d) * 0.35;
          const nx = dx / d;
          const ny = dy / d;
          if (a.type !== 'boss') {
            a.x -= nx * push;
            a.y -= ny * push;
          }
          if (b.type !== 'boss') {
            b.x += nx * push;
            b.y += ny * push;
          }
        }
      }
    }

    this.updateProjectiles(dt, player, arena, silkSystem, stats, callbacks, timeStopActive, bulletFreeze);
  }

  updateBoss(boss, dt, player, arena, speedMul, callbacks) {
    if (!boss.enraged && boss.hp <= boss.maxHp * 0.5) {
      boss.enraged = true;
      if (callbacks && callbacks.onBossEnrage) {
        callbacks.onBossEnrage(boss);
      }
    }

    boss.ringAngle += dt * (boss.enraged ? 1.85 : 1.05);
    if (boss.stunTimer > 0) {
      boss.vx *= Math.exp(-6 * dt);
      boss.vy *= Math.exp(-6 * dt);
      return;
    }

    const isMirror = boss.bossVariant === 'mirror';

    // 交错第二波弹幕延迟发射（九曜星枢镜常驻 / 玄瓷镇魂钟狂澜态启用）
    if (boss.secondVolleyTimer > 0) {
      boss.secondVolleyTimer -= dt;
      if (boss.secondVolleyTimer <= 0) {
        const count = isMirror ? (boss.enraged ? 12 : 10) : 8;
        const offset = Math.PI / count;
        const spd = isMirror ? (boss.enraged ? 225 : 208) : 196;
        for (let k = 0; k < count; k++) {
          const ang = boss.secondVolleyAng + offset + (k / count) * Math.PI * 2;
          this.projectiles.push(createProjectile(boss.x, boss.y, Math.cos(ang) * spd, Math.sin(ang) * spd, false));
        }
        if (callbacks && callbacks.onBossPulse) {
          callbacks.onBossPulse(boss.x, boss.y);
        }
      }
    }

    boss.actionTimer -= dt;
    const dx = player.x - boss.x;
    const dy = player.y - boss.y;
    const d = Math.hypot(dx, dy) || 1;

    if (boss.actionState === 'orbit') {
      const cx = (arena.left + arena.right) * 0.5;
      const cy = (arena.top + arena.bottom) * 0.5 - 35;
      const tx = cx + Math.cos(boss.phase * 0.42) * 104;
      const ty = cy + Math.sin(boss.phase * 0.56) * 72;
      boss.vx = (tx - boss.x) * 1.85 * speedMul;
      boss.vy = (ty - boss.y) * 1.85 * speedMul;

      if (boss.actionTimer <= 0) {
        const baseAng = Math.atan2(dy, dx);
        const count = isMirror ? (boss.enraged ? 12 : 10) : boss.enraged ? 10 : 8;
        const ringSpd = isMirror ? 176 : boss.enraged ? 198 : 185;
        for (let k = 0; k < count; k++) {
          const ang = baseAng + (k / count) * Math.PI * 2;
          const spd = isMirror && k % 2 === 1 ? ringSpd * 0.85 : ringSpd;
          this.projectiles.push(createProjectile(boss.x, boss.y, Math.cos(ang) * spd, Math.sin(ang) * spd, false));
        }
        // 玄瓷镇魂钟与狂澜星枢镜额外点射 3 枚高速狙击墨珠
        if (!isMirror || boss.enraged) {
          const snipeSpd = boss.enraged ? 245 : 225;
          const fan = [-0.18, 0, 0.18];
          for (let k = 0; k < fan.length; k++) {
            const a = baseAng + fan[k];
            this.projectiles.push(createProjectile(boss.x, boss.y, Math.cos(a) * snipeSpd, Math.sin(a) * snipeSpd, false));
          }
        }
        if (isMirror || boss.enraged) {
          boss.secondVolleyTimer = 0.34;
          boss.secondVolleyAng = baseAng;
        }
        if (callbacks && callbacks.onBossPulse) {
          callbacks.onBossPulse(boss.x, boss.y);
        }
        boss.actionState = 'telegraph_charge';
        boss.actionTimer = isMirror ? (boss.enraged ? 0.62 : 0.72) : boss.enraged ? 0.68 : 0.85;
        boss.chargeChainLeft = boss.enraged ? 2 : 1;
        boss.chargeDirX = dx / d;
        boss.chargeDirY = dy / d;
      }
    } else if (boss.actionState === 'telegraph_charge') {
      boss.vx *= Math.exp(-8 * dt);
      boss.vy *= Math.exp(-8 * dt);
      const n = normalize(dx, dy);
      boss.chargeDirX += (n.x - boss.chargeDirX) * Math.min(1, dt * 4.2);
      boss.chargeDirY += (n.y - boss.chargeDirY) * Math.min(1, dt * 4.2);
      const rn = normalize(boss.chargeDirX, boss.chargeDirY);
      boss.chargeDirX = rn.x;
      boss.chargeDirY = rn.y;

      if (boss.actionTimer <= 0) {
        boss.actionState = 'charging';
        boss.actionTimer = boss.enraged ? 0.72 : 0.68;
        boss.trailDropTimer = 0.14;
        const spd = isMirror ? (boss.enraged ? 495 : 455) : boss.enraged ? 465 : 420;
        boss.vx = boss.chargeDirX * spd;
        boss.vy = boss.chargeDirY * spd;
      }
    } else if (boss.actionState === 'charging') {
      // 九曜星枢镜疾冲沿途播撒滞留星珠
      if (isMirror) {
        boss.trailDropTimer -= dt;
        if (boss.trailDropTimer <= 0) {
          boss.trailDropTimer = 0.16;
          const perpX = -boss.chargeDirY;
          const perpY = boss.chargeDirX;
          const sign = Math.random() > 0.5 ? 1 : -1;
          this.projectiles.push(
            createProjectile(
              boss.x - boss.chargeDirX * 20,
              boss.y - boss.chargeDirY * 20,
              perpX * sign * 72,
              perpY * sign * 72,
              false
            )
          );
        }
      }

      if (boss.actionTimer <= 0) {
        boss.chargeChainLeft = Math.max(0, (boss.chargeChainLeft || 1) - 1);
        // 冲锋落定震出 6 珠余震环
        const slamBase = Math.atan2(dy, dx);
        for (let k = 0; k < 6; k++) {
          const ang = slamBase + (k / 6) * Math.PI * 2;
          const spd = 168;
          this.projectiles.push(createProjectile(boss.x, boss.y, Math.cos(ang) * spd, Math.sin(ang) * spd, false));
        }
        if (callbacks && callbacks.onBossPulse) {
          callbacks.onBossPulse(boss.x, boss.y);
        }

        if (boss.chargeChainLeft > 0) {
          boss.actionState = 'telegraph_charge';
          boss.actionTimer = 0.54;
          boss.chargeDirX = dx / d;
          boss.chargeDirY = dy / d;
        } else {
          boss.actionState = 'orbit';
          boss.actionTimer = boss.enraged ? 1.35 : 1.72;
          if (this.enemies.length < 7 && callbacks && callbacks.onBossSummon) {
            callbacks.onBossSummon(boss.x, boss.y, boss.enraged);
          }
        }
      }
    }
  }

  updateProjectiles(dt, player, arena, silkSystem, stats, callbacks, timeStopActive = false, bulletFreeze = false) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      const pDt = !p.purified && timeStopActive ? 0 : !p.purified && bulletFreeze ? dt * 0.35 : dt;
      p.life += pDt;
      if (p.life >= p.maxLife) {
        this.projectiles.splice(i, 1);
        continue;
      }

      if (pDt > 0) {
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 6) p.trail.shift();
      }

      if (p.purified) {
        let best = null;
        let bestD = 280;
        for (let j = 0; j < this.enemies.length; j++) {
          const e = this.enemies[j];
          if (e.dead || e.spawnTimer > 0) continue;
          const d = Math.hypot(e.x - p.x, e.y - p.y);
          if (d < bestD) {
            bestD = d;
            best = e;
          }
        }
        if (best) {
          const spd = Math.hypot(p.vx, p.vy) || 245;
          const desired = normalize(best.x - p.x, best.y - p.y);
          const cur = normalize(p.vx, p.vy);
          const nx = cur.x + (desired.x - cur.x) * Math.min(1, dt * 6.5);
          const ny = cur.y + (desired.y - cur.y) * Math.min(1, dt * 6.5);
          const nn = normalize(nx, ny);
          p.vx = nn.x * spd;
          p.vy = nn.y * spd;
        }
      }

      p.x += p.vx * pDt;
      p.y += p.vy * pDt;

      if (
        p.x < arena.left - 8 ||
        p.x > arena.right + 8 ||
        p.y < arena.top - 8 ||
        p.y > arena.bottom + 8
      ) {
        this.projectiles.splice(i, 1);
        continue;
      }

      if (!p.purified && silkSystem) {
        const res = silkSystem.checkProjectileDeflect(p);
        if (res.deflected) {
          p.purified = true;
          p.life = 0;
          p.maxLife = 2.4;
          p.radius = 7.5;
          p.damage = 2;

          const split = (stats.reflectSplit || 1) - 1;
          for (let s = 0; s < split; s++) {
            const spread = (s % 2 === 0 ? 1 : -1) * 0.28 * (Math.floor(s / 2) + 1);
            const cos = Math.cos(spread);
            const sin = Math.sin(spread);
            this.projectiles.push(
              createProjectile(p.x, p.y, p.vx * cos - p.vy * sin, p.vx * sin + p.vy * cos, true)
            );
          }

          if (callbacks && callbacks.onProjectileDeflected) {
            callbacks.onProjectileDeflected(res.hitX, res.hitY, res.segLen, res.midX, res.midY);
          }
          continue;
        }
      }

      if (p.purified) {
        let hit = false;
        for (let j = 0; j < this.enemies.length; j++) {
          const e = this.enemies[j];
          if (e.dead || e.spawnTimer > 0) continue;
          if (Math.hypot(e.x - p.x, e.y - p.y) <= e.radius + p.radius + 3) {
            if (callbacks && callbacks.onPurifiedHit) {
              callbacks.onPurifiedHit(e, p);
            }
            hit = true;
            break;
          }
        }
        if (hit) {
          this.projectiles.splice(i, 1);
          continue;
        }
      } else {
        const distP = Math.hypot(player.x - p.x, player.y - p.y);
        // 冲刺期间采用紧凑核心受击判定：不可硬吃敌弹免费反杀，但高速擦弹可触发「穿针」!
        const hitR = player.isDashing
          ? player.radius * 0.62 + p.radius * 0.78
          : player.radius * 0.85 + p.radius * 0.85;
        if (distP <= hitR) {
          this.projectiles.splice(i, 1);
          if (callbacks && callbacks.onPlayerHit) {
            callbacks.onPlayerHit(p.x, p.y);
          }
        } else if (!p.grazed && player.isDashing && distP <= player.radius + p.radius + 20) {
          p.grazed = true;
          if (callbacks && callbacks.onGraze) {
            callbacks.onGraze(player.x, player.y);
          }
        }
      }
    }
  }

  render(ctx) {
    // 龙头风筝体节连线（斩断龙头时呈现「断线风筝」视觉）
    const mapById = {};
    for (let i = 0; i < this.enemies.length; i++) {
      mapById[this.enemies[i].id] = this.enemies[i];
    }
    ctx.save();
    ctx.strokeStyle = 'rgba(26, 36, 43, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (e.type === 'kite' && e.followId && e.spawnTimer <= 0) {
        const leader = mapById[e.followId];
        if (leader && !leader.dead && leader.spawnTimer <= 0) {
          ctx.beginPath();
          ctx.moveTo(e.x, e.y);
          ctx.lineTo(leader.x, leader.y);
          ctx.stroke();
        }
      }
    }
    ctx.setLineDash([]);
    ctx.restore();

    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (e.spawnTimer > 0) {
        this.drawSpawnTelegraph(ctx, e);
      } else {
        this.drawEnemy(ctx, e);
      }
    }
    for (let i = 0; i < this.projectiles.length; i++) {
      this.drawProjectile(ctx, this.projectiles[i]);
    }
  }

  /**
   * 宣纸墨韵出场阵纹预警（清晰墨圈 + 朱砂阵点）
   */
  drawSpawnTelegraph(ctx, e) {
    const t = 1 - clamp(e.spawnTimer / 0.62, 0, 1);
    ctx.save();
    ctx.translate(e.x, e.y);

    const r = e.radius * (2.05 - t * 1.0);
    ctx.strokeStyle =
      e.type === 'boss' ? PALETTE.vermilion : e.isBonus ? PALETTE.celadon : PALETTE.ink;
    ctx.globalAlpha = 0.25 + t * 0.62;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.rotate(t * Math.PI * 0.5);
    const s = e.radius * 0.45 * (0.4 + t * 0.6);
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(-s, -s, s * 2, s * 2);

    ctx.fillStyle = PALETTE.vermilion;
    ctx.beginPath();
    ctx.arc(0, 0, 2.5 + t * 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawEnemy(ctx, e) {
    ctx.save();
    ctx.translate(e.x, e.y);

    // 柔和的宣纸纸雕浮起投影
    ctx.fillStyle = 'rgba(26, 36, 43, 0.16)';
    ctx.beginPath();
    ctx.arc(3.5, 5.5, e.radius * 0.88, 0, Math.PI * 2);
    ctx.fill();

    if (e.type === 'moth') {
      this.drawSpriteEnemy(ctx, e, 'enemyMoth', 48, true, true);
    } else if (e.type === 'porcelain') {
      this.drawPorcelain(ctx, e);
    } else if (e.type === 'lantern') {
      this.drawLantern(ctx, e);
    } else if (e.type === 'bonus_lantern') {
      this.drawBonusLantern(ctx, e);
    } else if (e.type === 'kite') {
      this.drawSpriteEnemy(ctx, e, e.isHead ? 'enemyKiteHead' : 'enemyKiteBody', e.isHead ? 54 : 38, true, false);
    } else if (e.type === 'boss') {
      this.drawBoss(ctx, e);
    }

    // 哥窑开片「霜瓷冻结」覆面冰裂纹
    if (e.frostTimer > 0) {
      ctx.save();
      ctx.strokeStyle = '#246674';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius + 5.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = PALETTE.goldBright;
      ctx.lineWidth = 1.0;
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI * 0.5 + 0.4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (e.radius * 0.4), Math.sin(a) * (e.radius * 0.4));
        ctx.lineTo(Math.cos(a + 0.25) * (e.radius + 5), Math.sin(a + 0.25) * (e.radius + 5));
        ctx.stroke();
      }
      ctx.restore();
    }

    // 受伤微闪朱砂震环（替代刺眼白闪）
    if (e.hitFlash > 0) {
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius + 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 清晰高对比墨框朱砂血条
    if (e.type !== 'boss' && !e.isBonus && e.hp < e.maxHp && e.hp > 0) {
      const w = e.radius * 1.8;
      const h = 4.5;
      const yBar = -e.radius - 12;
      const ratio = clamp(e.hp / e.maxHp, 0, 1);
      ctx.fillStyle = PALETTE.paperLight;
      ctx.fillRect(-w / 2, yBar, w, h);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fillRect(-w / 2 + 0.5, yBar + 0.5, (w - 1) * ratio, h - 1);
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 0.85;
      ctx.strokeRect(-w / 2, yBar, w, h);
    }

    ctx.restore();
  }

  drawSpriteEnemy(ctx, e, assetKey, sz, rotateToHeading, flutter) {
    const img = assets.get(assetKey);
    ctx.save();
    if (rotateToHeading) ctx.rotate(e.angle + Math.PI * 0.5);
    if (flutter) {
      const fx = 1.0 + Math.sin(e.phase * 2.6) * 0.13;
      ctx.scale(fx, 1.0 - Math.sin(e.phase * 2.6) * 0.04);
    }
    if (e.hitFlash > 0) ctx.scale(1.12, 1.12);
    if (img) {
      ctx.drawImage(img, -sz * 0.5, -sz * 0.5, sz, sz);
    } else {
      ctx.fillStyle = PALETTE.ink;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawPorcelain(ctx, e) {
    this.drawSpriteEnemy(ctx, e, 'enemyPorcelain', 54, true, false);

    // 清晰优雅的石绿泥金实体护盾弧（零刺眼发光！）
    if (e.stunTimer <= 0) {
      ctx.save();
      ctx.rotate(e.angle);
      ctx.lineCap = 'round';
      const r = e.radius;

      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 6.2;
      ctx.beginPath();
      ctx.arc(0, 0, r + 5.5, -e.shieldArc * 0.85, e.shieldArc * 0.85);
      ctx.stroke();

      ctx.strokeStyle = e.lungeCharge > 0 || e.lungeTimer > 0 ? PALETTE.vermilion : PALETTE.celadon;
      ctx.lineWidth = e.lungeCharge > 0 || e.lungeTimer > 0 ? 4.4 : 3.8;
      ctx.beginPath();
      ctx.arc(0, 0, r + 5.5, -e.shieldArc * 0.85, e.shieldArc * 0.85);
      ctx.stroke();

      ctx.strokeStyle = PALETTE.goldBright;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, r + 7.2, -e.shieldArc * 0.72, e.shieldArc * 0.72);
      ctx.stroke();

      // 正前盾锋指向菱标
      ctx.fillStyle = PALETTE.vermilion;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(r + 12, 0);
      ctx.lineTo(r + 6, -3.8);
      ctx.lineTo(r + 7.8, 0);
      ctx.lineTo(r + 6, 3.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  drawLantern(ctx, e) {
    ctx.save();
    const bob = Math.sin(e.phase) * 2.6;
    ctx.translate(0, bob);
    this.drawSpriteEnemy(ctx, e, 'enemyLantern', 50, false, false);

    // 蓄力发弹朱砂缩圈预警
    if (e.chargeTimer > 0) {
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius + 16 * (1 - e.chargeTimer) + 3, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawBonusLantern(ctx, e) {
    ctx.save();
    const bob = Math.sin(e.phase * 1.4) * 3.0;
    ctx.translate(0, bob);

    const rPulse = e.radius + 8 + Math.sin(e.phase * 2.2) * 3;
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, rPulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.rotate(Math.sin(e.phase * 0.8) * 0.14);
    this.drawSpriteEnemy(ctx, e, 'enemyBonus', 50, false, false);
    ctx.restore();
  }

  drawBoss(ctx, e) {
    const isMirror = e.bossVariant === 'mirror';
    const bossImg = assets.get(isMirror ? 'bossMirror' : 'bossBell');
    const mandala = assets.get('mandalaSeal');
    const r = e.radius;

    ctx.save();

    // 冲锋霸体警示环（提示玩家必须闪避而非硬穿！）
    if (e.actionState === 'charging') {
      ctx.save();
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(0, 0, r + 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.goldBright;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, r + 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 冲锋朱砂墨线预警
    if (e.actionState === 'telegraph_charge') {
      ctx.save();
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 2.8;
      ctx.setLineDash([10, 6]);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(e.chargeDirX * 290, e.chargeDirY * 290);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 背后木刻星仪大阵（零光污染，古朴威严！）
    if (mandala) {
      ctx.save();
      ctx.rotate(e.ringAngle);
      ctx.globalAlpha = e.enraged ? 0.65 : 0.42;
      const md = (r + 22) * 2;
      ctx.drawImage(mandala, -md * 0.5, -md * 0.5, md, md);
      ctx.restore();
    }

    // 二阶段「狂澜」朱砂双圈警戒纹
    if (e.enraged) {
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([10, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, r + 14 + Math.sin(e.phase * 3) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 旋转工笔头目本体
    ctx.save();
    ctx.rotate(-e.ringAngle * 0.40);
    const sz = r * 2.38;
    if (bossImg) {
      ctx.drawImage(bossImg, -sz * 0.5, -sz * 0.5, sz, sz);
    }
    ctx.restore();

    if (e.stunTimer > 0) {
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r + 8, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * 宣纸弹珠：敌弹为「浓墨朱砂煞珠」，净化弹为「石绿泥金玉珠」（极高辨识度，零光晕！）
   */
  drawProjectile(ctx, p) {
    ctx.save();

    if (p.trail.length > 1) {
      ctx.strokeStyle = p.purified
        ? 'rgba(37, 107, 99, 0.50)'
        : 'rgba(26, 36, 43, 0.42)';
      ctx.lineWidth = p.radius * 1.15;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.trail[0].x, p.trail[0].y);
      for (let i = 1; i < p.trail.length; i++) {
        ctx.lineTo(p.trail[i].x, p.trail[i].y);
      }
      ctx.stroke();
    }

    // 阴影
    ctx.fillStyle = 'rgba(26, 36, 43, 0.18)';
    ctx.beginPath();
    ctx.arc(p.x + 2, p.y + 3, p.radius, 0, Math.PI * 2);
    ctx.fill();

    // 珠体
    ctx.fillStyle = p.purified ? PALETTE.celadon : PALETTE.ink;
    ctx.strokeStyle = p.purified ? PALETTE.goldBright : PALETTE.vermilion;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 珠心高光点
    ctx.fillStyle = p.purified ? PALETTE.ivory : PALETTE.vermilionBright;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius * 0.42, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

module.exports = { EnemyManager };

},
"./src/game/player.js": function(require, module, exports) {
/**
 * 玩家角色：宋徽宗《瑞鹤图》工笔丹顶白鹤「灵梭」（零光污染高雅版）
 * 特性：
 * - 工笔瑞鹤高清精灵 + 纸面柔和投影 + 水墨枯笔冲刺拖尾与淡墨残影
 * - 朱砂与泥金双翼飘带 + 环绕石绿玉珠血量提示
 * - 拉弦缓时炭墨折返预演 + 水彩金/石绿「可合阵 · 锁敌 ×N」高亮区
 */
const { PALETTE, FONTS } = require('../config/palette');
const { assets } = require('../engine/assets');
const {
  clamp,
  normalize,
  traceArenaTrajectory,
  segmentIntersection,
  pointInPolygon,
  polygonCentroid,
} = require('../engine/math');

const MIN_DRAG = 16;
const MAX_DRAG = 135;
const BASE_DASH_SPEED = 875;
const DASH_DURATION = 0.56;

class Player {
  constructor(x, y) {
    this.reset(x, y, 3);
  }

  reset(x, y, maxHp = 3) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.angle = -Math.PI / 2;
    this.radius = 15;
    this.hp = maxHp;
    this.maxHp = maxHp;

    this.isDashing = false;
    this.dashTimer = 0;
    this.dashPower = 0;
    this.bouncesThisDash = 0;
    this.invulnTimer = 0;
    this.hitFlash = 0;

    this.isAiming = false;
    this.aimDirX = 0;
    this.aimDirY = -1;
    this.aimStrength = 0;
    this.aimValid = false;
    this.focusLeft = 1.85;
    this.focusMax = 1.85;

    this.wingPhase = 0;
    this.orbitPhase = 0;
    this.featherTimer = 0;
    this.trail = [];
    this.ribbonL = [];
    this.ribbonR = [];
    this.lastLockedCount = -1;

    for (let i = 0; i < 8; i++) {
      this.ribbonL.push({ x, y });
      this.ribbonR.push({ x, y });
    }
  }

  startAim(stats) {
    this.isAiming = true;
    this.aimStrength = 0;
    this.aimValid = false;
    this.lastLockedCount = -1;
    this.focusMax = stats.maxFocusTime;
    this.focusLeft = Math.min(this.focusLeft, this.focusMax);
  }

  updateAim(dx, dy) {
    if (!this.isAiming) return;
    const pullDist = Math.hypot(dx, dy);
    if (pullDist < MIN_DRAG) {
      this.aimValid = false;
      this.aimStrength = 0;
      this.lastLockedCount = -1;
      return;
    }
    const n = normalize(-dx, -dy);
    this.aimDirX = n.x;
    this.aimDirY = n.y;
    this.aimStrength = clamp((pullDist - MIN_DRAG) / (MAX_DRAG - MIN_DRAG), 0.15, 1.0);
    this.aimValid = true;
    this.angle = Math.atan2(this.aimDirY, this.aimDirX);
  }

  releaseAim(cancelled = false) {
    const launched = this.isAiming && this.aimValid && !cancelled;
    this.isAiming = false;
    this.lastLockedCount = -1;
    if (!launched) {
      this.aimStrength = 0;
      this.aimValid = false;
      return null;
    }

    const power = 0.58 + this.aimStrength * 0.42;
    const speed = BASE_DASH_SPEED * power;
    this.vx = this.aimDirX * speed;
    this.vy = this.aimDirY * speed;
    this.angle = Math.atan2(this.vy, this.vx);
    this.isDashing = true;
    this.dashTimer = DASH_DURATION * (0.78 + this.aimStrength * 0.34);
    this.dashPower = power;
    this.bouncesThisDash = 0;
    this.aimStrength = 0;
    this.aimValid = false;
    return {
      power,
      dirX: this.aimDirX,
      dirY: this.aimDirY,
    };
  }

  takeDamage(bonusInvuln = 0) {
    if (this.invulnTimer > 0) return false;
    this.hp = Math.max(0, this.hp - 1);
    this.invulnTimer = 1.15 + bonusInvuln;
    this.hitFlash = 0.36;
    return true;
  }

  updateFocus(dtReal, stats) {
    this.focusMax = stats.maxFocusTime;
    this.orbitPhase += dtReal * 1.8;
    if (this.isAiming && this.aimValid) {
      this.focusLeft = Math.max(0, this.focusLeft - dtReal);
    } else {
      this.focusLeft = Math.min(this.focusMax, this.focusLeft + dtReal * 0.9);
    }
  }

  isBulletTimeActive() {
    return this.isAiming && this.aimValid && this.focusLeft > 0.05;
  }

  updateRibbons(dt) {
    const cos = Math.cos(this.angle);
    const sin = Math.sin(this.angle);
    const wingBack = -7;
    const wingSpan = this.isDashing ? 10 : 13;
    const lx = this.x + cos * wingBack - sin * -wingSpan;
    const ly = this.y + sin * wingBack + cos * -wingSpan;
    const rx = this.x + cos * wingBack - sin * wingSpan;
    const ry = this.y + sin * wingBack + cos * wingSpan;

    this.stepRibbon(this.ribbonL, lx, ly, dt, 1);
    this.stepRibbon(this.ribbonR, rx, ry, dt, -1);
  }

  stepRibbon(nodes, ax, ay, dt, side) {
    if (!nodes || nodes.length === 0) return;
    nodes[0].x = ax;
    nodes[0].y = ay;
    const segLen = this.isDashing ? 6.8 : 5.0;
    const backX = -Math.cos(this.angle);
    const backY = -Math.sin(this.angle);
    const perpX = -backY;
    const perpY = backX;

    for (let i = 1; i < nodes.length; i++) {
      const prev = nodes[i - 1];
      const curr = nodes[i];
      const flutter = Math.sin(this.wingPhase * 0.9 - i * 0.75 + side) * (this.isDashing ? 0.5 : 1.2);
      curr.x += (backX * 22 + perpX * flutter * 8) * dt;
      curr.y += (backY * 22 + perpY * flutter * 8) * dt;

      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      const d = Math.hypot(dx, dy) || 1;
      curr.x = prev.x + (dx / d) * segLen;
      curr.y = prev.y + (dy / d) * segLen;
    }
  }

  updatePhysics(dt, arena, stats, callbacks) {
    this.wingPhase += dt * (this.isDashing ? 18 : 5.4);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt);

    const speed = Math.hypot(this.vx, this.vy);
    const totalMove = speed * dt;
    const steps = Math.max(1, Math.ceil(totalMove / 10));
    const subDt = dt / steps;
    const margin = this.radius + 4;

    for (let s = 0; s < steps; s++) {
      const prevX = this.x;
      const prevY = this.y;

      this.x += this.vx * subDt;
      this.y += this.vy * subDt;

      let bounced = false;
      let hitX = this.x;
      let hitY = this.y;

      if (this.x < arena.left + margin) {
        this.x = arena.left + margin;
        this.vx = Math.abs(this.vx);
        bounced = true;
        hitX = arena.left + 4;
        hitY = this.y;
      } else if (this.x > arena.right - margin) {
        this.x = arena.right - margin;
        this.vx = -Math.abs(this.vx);
        bounced = true;
        hitX = arena.right - 4;
        hitY = this.y;
      }

      if (this.y < arena.top + margin) {
        this.y = arena.top + margin;
        this.vy = Math.abs(this.vy);
        bounced = true;
        hitX = this.x;
        hitY = arena.top + 4;
      } else if (this.y > arena.bottom - margin) {
        this.y = arena.bottom - margin;
        this.vy = -Math.abs(this.vy);
        bounced = true;
        hitX = this.x;
        hitY = arena.bottom - 4;
      }

      if (bounced && this.isDashing) {
        this.bouncesThisDash += 1;
        this.angle = Math.atan2(this.vy, this.vx);
        const boost = 1 + (stats.ricochetBoost || 0) * 0.35;
        const curSpd = Math.min(1180, Math.hypot(this.vx, this.vy) * boost);
        const n = normalize(this.vx, this.vy);
        this.vx = n.x * curSpd;
        this.vy = n.y * curSpd;
        this.dashTimer = Math.min(0.64, this.dashTimer + 0.085);
        if (callbacks && callbacks.onRicochet) {
          callbacks.onRicochet(this.x, this.y, hitX, hitY, this.bouncesThisDash);
        }
      } else if (bounced) {
        this.vx *= 0.6;
        this.vy *= 0.6;
      }

      if (callbacks && callbacks.onSubStep) {
        callbacks.onSubStep(prevX, prevY, this.x, this.y);
      }
    }

    if (this.isDashing) {
      this.dashTimer -= dt;
      this.featherTimer -= dt;
      if (this.featherTimer <= 0) {
        this.featherTimer = 0.085;
        if (callbacks && callbacks.onDashTrailStep) {
          callbacks.onDashTrailStep(this.x, this.y, this.angle);
        }
      }
      const drag = this.dashTimer < 0.14 ? 6.4 : 1.32;
      const factor = Math.exp(-drag * dt);
      this.vx *= factor;
      this.vy *= factor;

      if (this.dashTimer <= 0 || Math.hypot(this.vx, this.vy) < 135) {
        this.isDashing = false;
        this.dashTimer = 0;
        if (callbacks && callbacks.onDashEnd) {
          callbacks.onDashEnd(this.x, this.y);
        }
      }
    } else {
      const hoverDrag = Math.exp(-7.5 * dt);
      this.vx *= hoverDrag;
      this.vy *= hoverDrag;
    }

    this.trail.push({ x: this.x, y: this.y, angle: this.angle, dashing: this.isDashing });
    if (this.trail.length > 14) {
      this.trail.shift();
    }
    this.updateRibbons(dt);
  }

  /**
   * 宣纸拉弦瞄准与炭墨折返预演（清晰雅致，零刺眼光晕）
   */
  renderAimGuide(ctx, arena, stats, silkSystem, enemies, onLoopLockChange) {
    if (!this.isAiming || !this.aimValid) return;

    const margin = this.radius + 4;
    const innerBounds = {
      left: arena.left + margin,
      right: arena.right - margin,
      top: arena.top + margin,
      bottom: arena.bottom - margin,
    };

    const previewLen = 230 + this.aimStrength * 310;
    const pts = traceArenaTrajectory(
      this.x,
      this.y,
      this.aimDirX,
      this.aimDirY,
      innerBounds,
      previewLen,
      stats.previewBounces || 1
    );

    ctx.save();

    // 1. 「太虚缓时」石绿灵力弧
    const focusRatio = clamp(this.focusLeft / Math.max(0.1, this.focusMax), 0, 1);
    ctx.strokeStyle = 'rgba(26, 36, 43, 0.14)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 30, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = focusRatio > 0.25 ? PALETTE.celadon : PALETTE.vermilion;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * focusRatio);
    ctx.stroke();

    // 2. 向后拉开的朱砂丝弓弦
    const pullBack = 18 + this.aimStrength * 44;
    const bx = this.x - this.aimDirX * pullBack;
    const by = this.y - this.aimDirY * pullBack;
    const perpX = -this.aimDirY;
    const perpY = this.aimDirX;
    const bowSpan = 24 + this.aimStrength * 8;

    ctx.strokeStyle = 'rgba(199, 59, 43, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(this.x + perpX * bowSpan, this.y + perpY * bowSpan);
    ctx.lineTo(bx, by);
    ctx.lineTo(this.x - perpX * bowSpan, this.y - perpY * bowSpan);
    ctx.stroke();

    ctx.fillStyle = PALETTE.vermilion;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(bx, by - 5);
    ctx.lineTo(bx + 5, by);
    ctx.lineTo(bx, by + 5);
    ctx.lineTo(bx - 5, by);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3. 实时检测是否与既有红金丝交叉构成「合阵」
    let predictedHit = null;
    let predictedPoly = null;
    const lockedEnemies = [];

    if (silkSystem && silkSystem.segments.length >= 2) {
      const segs = silkSystem.segments;
      outer: for (let p = 0; p < pts.length - 1; p++) {
        for (let i = segs.length - 2; i >= 0; i--) {
          if (segs[i].chainId !== silkSystem.chainId) break;
          const hit = segmentIntersection(
            pts[p].x,
            pts[p].y,
            pts[p + 1].x,
            pts[p + 1].y,
            segs[i].x1,
            segs[i].y1,
            segs[i].x2,
            segs[i].y2,
            -0.01
          );
          if (hit) {
            predictedHit = hit;
            const poly = [{ x: hit.x, y: hit.y }];
            for (let k = i; k < segs.length; k++) {
              poly.push({ x: segs[k].x2, y: segs[k].y2 });
            }
            for (let b = 1; b <= p; b++) {
              poly.push({ x: pts[b].x, y: pts[b].y });
            }
            predictedPoly = poly;
            break outer;
          }
        }
      }
    }

    if (predictedPoly && predictedPoly.length >= 3) {
      if (enemies) {
        for (let i = 0; i < enemies.length; i++) {
          const e = enemies[i];
          if (e.dead || e.spawnTimer > 0) continue;
          if (pointInPolygon(e.x, e.y, predictedPoly, e.radius * 0.85)) {
            lockedEnemies.push(e);
          }
        }
      }

      const hasTargets = lockedEnemies.length > 0;
      const pulseA = 0.20 + 0.07 * Math.sin(Date.now() * 0.01);

      // 水彩泥金 / 淡石绿预演阵域（高雅通透，绝不刺眼！）
      ctx.fillStyle = hasTargets
        ? `rgba(212, 165, 72, ${pulseA + 0.08})`
        : `rgba(37, 107, 99, ${pulseA})`;
      ctx.beginPath();
      ctx.moveTo(predictedPoly[0].x, predictedPoly[0].y);
      for (let i = 1; i < predictedPoly.length; i++) {
        ctx.lineTo(predictedPoly[i].x, predictedPoly[i].y);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = hasTargets ? PALETTE.vermilion : PALETTE.celadon;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // 阵内敌魅朱砂旋转菱形锁敌框
      const rot = Date.now() * 0.004;
      for (let i = 0; i < lockedEnemies.length; i++) {
        const e = lockedEnemies[i];
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(rot);
        ctx.strokeStyle = PALETTE.vermilion;
        ctx.lineWidth = 2.0;
        const lr = e.radius + 9;
        ctx.strokeRect(-lr * 0.72, -lr * 0.72, lr * 1.44, lr * 1.44);
        ctx.restore();
      }

      if (hasTargets) {
        const c = polygonCentroid(predictedPoly);
        ctx.fillStyle = PALETTE.vermilionSeal;
        ctx.fillRect(c.x - 36, c.y - 10, 72, 20);
        ctx.strokeStyle = PALETTE.ivory;
        ctx.lineWidth = 0.9;
        ctx.strokeRect(c.x - 34, c.y - 8, 68, 16);
        ctx.font = `700 11.5px ${FONTS.sans}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = PALETTE.ivory;
        ctx.fillText(`合阵 ×${lockedEnemies.length}`, c.x, c.y + 0.5);
      }

      if (lockedEnemies.length !== this.lastLockedCount) {
        if (this.lastLockedCount < 0 || lockedEnemies.length > this.lastLockedCount) {
          if (onLoopLockChange) onLoopLockChange(lockedEnemies.length);
        }
        this.lastLockedCount = lockedEnemies.length;
      }
    } else {
      this.lastLockedCount = -1;
    }

    // 4. 炭墨折返弹道虚线
    ctx.strokeStyle = predictedHit ? PALETTE.vermilion : 'rgba(26, 36, 43, 0.72)';
    ctx.lineWidth = 2.0;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    for (let i = 1; i < pts.length; i++) {
      if (pts[i].isBounce) {
        ctx.fillStyle = PALETTE.vermilion;
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pts[i].x, pts[i].y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 5. 交点合阵印标（醒目朱砂/石绿双圈 + 徽墨白字微标）
    if (predictedHit) {
      const hasTargets = lockedEnemies.length > 0;
      const pulse = 9 + Math.sin(Date.now() * 0.012) * 2.5;
      ctx.strokeStyle = hasTargets ? PALETTE.vermilion : PALETTE.celadon;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(predictedHit.x, predictedHit.y, pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = hasTargets ? PALETTE.vermilion : PALETTE.celadon;
      ctx.beginPath();
      ctx.arc(predictedHit.x, predictedHit.y, 3.8, 0, Math.PI * 2);
      ctx.fill();

      const label = hasTargets ? '可合阵!' : '清波阵';
      const ly = Math.max(arena.top + 18, predictedHit.y - 24);
      const lx = clamp(predictedHit.x, arena.left + 32, arena.right - 32);
      const pw = hasTargets ? 52 : 46;
      ctx.fillStyle = PALETTE.ink;
      ctx.fillRect(lx - pw / 2, ly - 9, pw, 18);
      ctx.strokeStyle = hasTargets ? PALETTE.goldBright : PALETTE.celadonBright;
      ctx.lineWidth = 0.9;
      ctx.strokeRect(lx - pw / 2, ly - 9, pw, 18);

      ctx.font = `700 11px ${FONTS.sans}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillText(label, lx, ly + 0.5);
    }

    ctx.restore();
  }

  /**
   * 渲染宋徽宗《瑞鹤图》工笔瑞鹤 + 水墨冲刺残影 + 朱砂泥金飘带
   */
  render(ctx, flowIntensity = 0, showOrbitHp = true) {
    const heroImg = assets.get('heroCrane');

    // 1. 狼毫枯笔「飞白」剑意拖尾 + 淡墨残影幻象（零光污染国画质感！）
    if (this.trail.length > 2) {
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 1; i < this.trail.length; i++) {
        const prev = this.trail[i - 1];
        const curr = this.trail[i];
        const t = i / this.trail.length;
        // 两头收尖、中段浑实的毛笔锋腰曲线
        const taper = Math.sin(t * Math.PI * 0.85 + 0.15);

        if (curr.dashing) {
          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          const segL = Math.hypot(dx, dy) || 1;
          const nx = -dy / segL;
          const ny = dx / segL;

          // 主墨锋
          ctx.strokeStyle = `rgba(26, 36, 43, ${t * 0.36})`;
          ctx.lineWidth = 11.5 * taper;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();

          // 左右双缕枯笔飞白细丝（真狼毫笔触质感！）
          const offset = 4.6 * taper;
          ctx.strokeStyle = `rgba(26, 36, 43, ${t * 0.24})`;
          ctx.lineWidth = 1.6 * taper;
          ctx.beginPath();
          ctx.moveTo(prev.x + nx * offset, prev.y + ny * offset);
          ctx.lineTo(curr.x + nx * offset, curr.y + ny * offset);
          ctx.stroke();

          ctx.strokeStyle = `rgba(199, 59, 43, ${t * 0.28})`;
          ctx.lineWidth = 1.3 * taper;
          ctx.beginPath();
          ctx.moveTo(prev.x - nx * offset * 0.9, prev.y - ny * offset * 0.9);
          ctx.lineTo(curr.x - nx * offset * 0.9, curr.y - ny * offset * 0.9);
          ctx.stroke();
        } else {
          ctx.strokeStyle = `rgba(37, 107, 99, ${t * 0.16})`;
          ctx.lineWidth = 4 * t;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }

        if (heroImg && curr.dashing && i % 3 === 0 && i < this.trail.length - 1) {
          ctx.save();
          ctx.translate(curr.x, curr.y);
          ctx.rotate((curr.angle != null ? curr.angle : this.angle) + Math.PI * 0.5);
          ctx.globalAlpha = t * 0.28;
          const sz = 48 * (0.82 + t * 0.18);
          ctx.drawImage(heroImg, -sz * 0.5, -sz * 0.5, sz, sz);
          ctx.restore();
        }
      }
      ctx.restore();
    }

    // 2. 双翼尖朱砂泥金丝绸飘带
    this.drawSilkRibbon(ctx, this.ribbonL, flowIntensity);
    this.drawSilkRibbon(ctx, this.ribbonR, flowIntensity);

    ctx.save();
    ctx.translate(this.x, this.y);

    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 18) % 2 === 0) {
      ctx.globalAlpha = 0.42;
    }

    // 3. 环绕周身的精巧石绿玉珠血量提示
    if (showOrbitHp && this.hp > 0) {
      const orbitR = 26;
      for (let i = 0; i < this.hp; i++) {
        const a = this.orbitPhase + (i / this.hp) * Math.PI * 2;
        const ox = Math.cos(a) * orbitR;
        const oy = Math.sin(a) * orbitR;
        ctx.fillStyle = PALETTE.celadon;
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(ox, oy, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 4. 冲刺/受击时的克制细环提示（零模糊光污染）
    if (this.hitFlash > 0) {
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.stroke();
    } else if (this.isDashing) {
      ctx.strokeStyle = 'rgba(199, 59, 43, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 25, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 5. 工笔瑞鹤本体 + 真实纸面柔和投影
    if (heroImg) {
      const flapX = this.isDashing ? 0.90 : 1.0 + Math.sin(this.wingPhase) * 0.08;
      const stretchY = this.isDashing ? 1.12 : 1.0 - Math.sin(this.wingPhase) * 0.03;
      const spriteSize = 54;

      // 纸面柔和炭墨投影
      ctx.save();
      ctx.translate(4, 6.5);
      ctx.rotate(this.angle + Math.PI * 0.5);
      ctx.scale(flapX * 0.92, stretchY * 0.92);
      ctx.fillStyle = 'rgba(26, 36, 43, 0.16)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 19, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.rotate(this.angle + Math.PI * 0.5);
      ctx.scale(flapX, stretchY);
      ctx.drawImage(heroImg, -spriteSize * 0.5, -spriteSize * 0.5, spriteSize, spriteSize);
      ctx.restore();
    }

    ctx.restore();
  }

  drawSilkRibbon(ctx, nodes, flowIntensity) {
    if (!nodes || nodes.length < 3) return;
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 1; i < nodes.length; i++) {
      const t = 1 - i / nodes.length;
      ctx.strokeStyle =
        this.isDashing || flowIntensity > 0.5
          ? `rgba(199, 59, 43, ${t * 0.65})`
          : `rgba(182, 132, 45, ${t * 0.52})`;
      ctx.lineWidth = 2.2 * t + 0.5;
      ctx.beginPath();
      ctx.moveTo(nodes[i - 1].x, nodes[i - 1].y);
      ctx.lineTo(nodes[i].x, nodes[i].y);
      ctx.stroke();
    }
    ctx.restore();
  }
}

module.exports = { Player };

},
"./src/game/silk.js": function(require, module, exports) {
/**
 * 核心创新机制引擎：「朱砂泥金丝弦 & 闭环水墨结界」（属性可视化 + 散丝化墨升级版）
 * 视觉语言：
 * - 在温润宣纸上绷紧的朱砂红线 × 泥金细丝（配真实纸面落影）
 * - 构筑属性直接化入丝弦：焚心朱砂飘余烬、惊蛰/天罗雷网跃青雷、金缮流金扫弦、临消散丝化墨
 * - 闭合结界三段演出：收弦金连 → 水彩石绿/泥金晕染与旋转木刻星仪 → 墨朱双线笔锋
 */
const { PALETTE } = require('../config/palette');
const { assets } = require('../engine/assets');
const {
  segmentIntersection,
  pointToSegment,
  polygonArea,
  polygonCentroid,
  dist,
  normalize,
} = require('../engine/math');

const BASE_SILK_LIFE = 4.8;
const MIN_SEG_LEN = 18;
const MIN_LOOP_AREA = 1450;

class SilkSystem {
  constructor() {
    this.segments = [];
    this.activeAnchor = null;
    this.activeEnd = null;
    this.chainId = 1;
    this.seals = [];
  }

  reset(startX, startY) {
    this.segments = [];
    this.activeAnchor = { x: startX, y: startY };
    this.activeEnd = { x: startX, y: startY };
    this.chainId = 1;
    this.seals = [];
  }

  commitActiveSegment(endX, endY, stats, lifeBoost = 1) {
    if (!this.activeAnchor) {
      this.activeAnchor = { x: endX, y: endY };
      this.activeEnd = { x: endX, y: endY };
      return null;
    }
    const len = dist(this.activeAnchor.x, this.activeAnchor.y, endX, endY);
    if (len < MIN_SEG_LEN) {
      return null;
    }
    const maxLife = BASE_SILK_LIFE * (stats ? stats.silkLifeMul : 1) * lifeBoost;
    const seg = {
      x1: this.activeAnchor.x,
      y1: this.activeAnchor.y,
      x2: endX,
      y2: endY,
      life: maxLife,
      maxLife,
      len,
      amp: 0,
      vel: (Math.random() > 0.5 ? 1 : -1) * 62,
      phase: 0,
      chainId: this.chainId,
      glintT: 0, // 金缮流光扫弦进度 (0 = 无, 0..1 = 扫过)
      fxTimer: Math.random() * 0.4,
    };
    this.segments.push(seg);
    this.enforceMaxSegments(stats ? stats.maxSilkSegments : 5);
    this.activeAnchor = { x: endX, y: endY };
    this.activeEnd = { x: endX, y: endY };
    return seg;
  }

  enforceMaxSegments(maxSegs) {
    while (this.segments.length > maxSegs) {
      this.segments.shift();
    }
  }

  advanceAndCheckLoop(prevX, prevY, currX, currY, stats) {
    if (!this.activeAnchor) {
      this.activeAnchor = { x: prevX, y: prevY };
    }
    this.activeEnd = { x: currX, y: currY };

    const n = this.segments.length;
    if (n < 2) return null;

    for (let i = n - 2; i >= 0; i--) {
      const seg = this.segments[i];
      if (seg.chainId !== this.chainId) break;

      const hit = segmentIntersection(prevX, prevY, currX, currY, seg.x1, seg.y1, seg.x2, seg.y2, -0.015);
      if (!hit) continue;

      const poly = [{ x: hit.x, y: hit.y }];
      for (let k = i; k < n; k++) {
        poly.push({ x: this.segments[k].x2, y: this.segments[k].y2 });
      }

      const area = polygonArea(poly);
      if (area < MIN_LOOP_AREA) continue;

      const centroid = polygonCentroid(poly);
      const edgeCount = poly.length;

      this.segments.splice(i);
      this.chainId += 1;
      this.activeAnchor = { x: currX, y: currY };
      this.activeEnd = { x: currX, y: currY };

      return {
        polygon: poly,
        area,
        centroid,
        edgeCount,
        intersection: { x: hit.x, y: hit.y },
      };
    }

    return null;
  }

  trySnapCloseLoop(currX, currY, snapRadius = 28) {
    const n = this.segments.length;
    if (n < 2) return null;

    for (let i = n - 2; i >= 0; i--) {
      const seg = this.segments[i];
      if (seg.chainId !== this.chainId) break;

      const res = pointToSegment(currX, currY, seg.x1, seg.y1, seg.x2, seg.y2);
      if (res.dist > snapRadius) continue;

      const poly = [{ x: res.cx, y: res.cy }];
      for (let k = i; k < n; k++) {
        poly.push({ x: this.segments[k].x2, y: this.segments[k].y2 });
      }
      if (dist(currX, currY, res.cx, res.cy) > 6) {
        poly.push({ x: currX, y: currY });
      }

      const area = polygonArea(poly);
      if (area < MIN_LOOP_AREA) continue;

      const centroid = polygonCentroid(poly);
      const edgeCount = poly.length;

      this.segments.splice(i);
      this.chainId += 1;
      this.activeAnchor = { x: currX, y: currY };
      this.activeEnd = { x: currX, y: currY };

      return {
        polygon: poly,
        area,
        centroid,
        edgeCount,
        intersection: { x: res.cx, y: res.cy },
      };
    }

    return null;
  }

  addSealEffect(polygon, centroid, killCount, isEmpty = false) {
    this.seals.push({
      polygon,
      centroid,
      killCount,
      isEmpty,
      life: 0,
      duration: isEmpty ? 0.6 : 1.12,
    });
  }

  pluckSegment(seg, impulse = 165) {
    seg.vel += (seg.vel >= 0 ? 1 : -1) * impulse;
    seg.glintT = 0.01;
    return seg.len;
  }

  pluckAll(impulse = 140) {
    for (let i = 0; i < this.segments.length; i++) {
      this.pluckSegment(this.segments[i], impulse);
    }
  }

  refreshLife(bonusSec = 2.5) {
    for (let i = 0; i < this.segments.length; i++) {
      const s = this.segments[i];
      s.maxLife = Math.max(s.maxLife, s.life + bonusSec);
      s.life = Math.min(s.maxLife, s.life + bonusSec);
      this.pluckSegment(s, 110);
    }
  }

  checkProjectileDeflect(proj) {
    for (let i = 0; i < this.segments.length; i++) {
      const seg = this.segments[i];
      const res = pointToSegment(proj.x, proj.y, seg.x1, seg.y1, seg.x2, seg.y2);
      if (res.dist <= proj.radius + 7.5) {
        const dx = seg.x2 - seg.x1;
        const dy = seg.y2 - seg.y1;
        const n = normalize(-dy, dx);
        const dot = proj.vx * n.x + proj.vy * n.y;
        proj.vx = (proj.vx - 2 * dot * n.x) * 1.48;
        proj.vy = (proj.vy - 2 * dot * n.y) * 1.48;
        const pushSign = dot > 0 ? -1 : 1;
        proj.x = res.cx + n.x * pushSign * (proj.radius + 9);
        proj.y = res.cy + n.y * pushSign * (proj.radius + 9);

        this.pluckSegment(seg, 230);
        return {
          deflected: true,
          segLen: seg.len,
          hitX: res.cx,
          hitY: res.cy,
          midX: (seg.x1 + seg.x2) * 0.5,
          midY: (seg.y1 + seg.y2) * 0.5,
        };
      }
    }
    return { deflected: false };
  }

  checkEnemyTouch(enemy, dt, burnLevel) {
    let touched = false;
    let pluckedLen = 0;
    let hitX = enemy.x;
    let hitY = enemy.y;
    let midX = enemy.x;
    let midY = enemy.y;
    for (let i = 0; i < this.segments.length; i++) {
      const seg = this.segments[i];
      const res = pointToSegment(enemy.x, enemy.y, seg.x1, seg.y1, seg.x2, seg.y2);
      if (res.dist <= enemy.radius + 5.5) {
        touched = true;
        hitX = res.cx;
        hitY = res.cy;
        midX = (seg.x1 + seg.x2) * 0.5;
        midY = (seg.y1 + seg.y2) * 0.5;
        if (Math.abs(seg.amp) < 3.5 && Math.abs(seg.vel) < 42) {
          pluckedLen = this.pluckSegment(seg, 95);
        }
        break;
      }
    }
    return {
      touched,
      pluckedLen,
      hitX,
      hitY,
      midX,
      midY,
      burnDps: touched && burnLevel > 0 ? burnLevel * 1.45 : 0,
    };
  }

  update(dt, overdriveActive = false, fx = null, stats = null, timeStopActive = false) {
    const decayRate = timeStopActive ? 0.0 : overdriveActive ? 0.45 : 1.0;
    const hasBurn = stats && stats.silkBurnLevel > 0;
    const hasThunderWeb = stats && stats.synergies && stats.synergies.thunder_web;

    for (let i = this.segments.length - 1; i >= 0; i--) {
      const s = this.segments[i];
      s.life -= dt * decayRate;
      if (s.life <= 0) {
        if (fx) {
          const mx = (s.x1 + s.x2) * 0.5;
          const my = (s.y1 + s.y2) * 0.5;
          fx.spawnBurst(mx, my, 4, {
            colors: [PALETTE.ink, PALETTE.gold, PALETTE.vermilion],
            speedMin: 12,
            speedMax: 45,
            sizeMin: 1.5,
            sizeMax: 3.2,
            lifeMin: 0.25,
            lifeMax: 0.5,
            shape: 'ink',
          });
        }
        this.segments.splice(i, 1);
        continue;
      }

      const k = 420;
      const damp = 9.2;
      const acc = -k * s.amp - damp * s.vel;
      s.vel += acc * dt;
      s.amp += s.vel * dt;
      if (Math.abs(s.amp) > 19) s.amp = Math.sign(s.amp) * 19;
      s.phase += dt * 16;

      if (s.glintT > 0) {
        s.glintT += dt * 2.4;
        if (s.glintT >= 1) s.glintT = 0;
      }

      // 属性可视化粒子：焚心朱砂余烬 / 临消散丝化墨
      if (fx) {
        s.fxTimer -= dt;
        const lifeRatio = s.life / s.maxLife;
        if (s.fxTimer <= 0) {
          s.fxTimer = lifeRatio < 0.24 ? 0.14 : hasBurn || hasThunderWeb ? 0.28 : 0.65;
          const u = 0.12 + Math.random() * 0.76;
          const px = s.x1 + (s.x2 - s.x1) * u;
          const py = s.y1 + (s.y2 - s.y1) * u;
          if (lifeRatio < 0.24) {
            fx.spawnBurst(px, py, 1, {
              colors: [PALETTE.ink, PALETTE.gold],
              speedMin: 8,
              speedMax: 28,
              sizeMin: 1.4,
              sizeMax: 2.6,
              lifeMin: 0.25,
              lifeMax: 0.45,
              shape: 'ink',
            });
          } else if (hasBurn) {
            fx.spawnBurst(px, py, 1, {
              colors: [PALETTE.vermilion, PALETTE.goldBright],
              speedMin: 8,
              speedMax: 26,
              sizeMin: 1.8,
              sizeMax: 3.2,
              lifeMin: 0.35,
              lifeMax: 0.65,
              shape: 'ember',
            });
          }
        }
      }
    }

    for (let i = this.seals.length - 1; i >= 0; i--) {
      const seal = this.seals[i];
      seal.life += dt;
      if (seal.life >= seal.duration) {
        this.seals.splice(i, 1);
      }
    }
  }

  render(ctx, player, stats, flowIntensity = 0, overdriveActive = false, timeStopActive = false) {
    for (let i = 0; i < this.seals.length; i++) {
      this.drawSealPolygon(ctx, this.seals[i]);
    }

    const burn = stats && stats.silkBurnLevel > 0;
    const thunder = stats && (stats.sealLightningCount > 0 || (stats.synergies && stats.synergies.thunder_web));
    const thunderWeb = !!(stats && stats.synergies && stats.synergies.thunder_web);
    const isFlow = overdriveActive || flowIntensity > 0.5;

    for (let i = 0; i < this.segments.length; i++) {
      const seg = this.segments[i];
      const lifeRatio = Math.max(0, seg.life / seg.maxLife);
      // 柔和散墨衰减（替代生硬高频闪烁）
      const alpha = lifeRatio < 0.24 ? (lifeRatio / 0.24) * 0.82 : Math.min(1, lifeRatio * 2.2);
      this.drawSilkCord(
        ctx,
        seg.x1,
        seg.y1,
        seg.x2,
        seg.y2,
        seg.amp,
        alpha,
        burn,
        isFlow,
        false,
        {
          glintT: seg.glintT,
          thunder,
          thunderWeb,
          phase: seg.phase,
          timeStopActive,
        }
      );
    }

    if (this.activeAnchor && player) {
      const d = dist(this.activeAnchor.x, this.activeAnchor.y, player.x, player.y);
      if (d > 6) {
        const activeAlpha = player.isDashing ? 0.96 : 0.45;
        this.drawSilkCord(
          ctx,
          this.activeAnchor.x,
          this.activeAnchor.y,
          player.x,
          player.y,
          0,
          activeAlpha,
          burn,
          isFlow,
          true,
          { thunder: false, thunderWeb: false, timeStopActive }
        );
      }
    }

    // 精工盘长朱砂金结节点
    ctx.save();
    for (let i = 0; i < this.segments.length; i++) {
      const seg = this.segments[i];
      const alpha = Math.min(1, (seg.life / seg.maxLife) * 2.2);
      this.drawKnot(ctx, seg.x1, seg.y1, alpha * 0.9, 13);
      if (i === this.segments.length - 1) {
        this.drawKnot(ctx, seg.x2, seg.y2, alpha, 15);
      }
    }
    ctx.restore();
  }

  /**
   * 实体感朱砂泥金丝绳（宣纸落影 + 墨线勾边 + 矿彩丝身 + 泥金芯线 + 金缮流光/雷弦微弧）
   */
  drawSilkCord(ctx, x1, y1, x2, y2, amp, alpha, burn, isFlow, isLive = false, fxOpts = {}) {
    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const cx = mx + nx * amp;
    const cy = my + ny * amp;

    ctx.save();
    ctx.lineCap = 'round';

    // 1. 宣纸上的柔和实体悬浮阴影
    ctx.globalAlpha = alpha * 0.22;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = isLive ? 4.2 : 3.4;
    ctx.beginPath();
    ctx.moveTo(x1 + 3, y1 + 4.5);
    ctx.quadraticCurveTo(cx + 3, cy + 4.5, x2 + 3, y2 + 4.5);
    ctx.stroke();

    // 2. 极细徽墨外勾边
    ctx.globalAlpha = alpha * 0.72;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = isLive ? 5.2 : 4.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();

    // 3. 矿物颜料丝弦主体
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = fxOpts.timeStopActive
      ? PALETTE.cobalt
      : fxOpts.thunderWeb
      ? '#1D6B63'
      : burn
      ? '#A62417'
      : isFlow
      ? PALETTE.celadon
      : PALETTE.vermilion;
    ctx.lineWidth = isLive ? 3.4 : 2.8;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();

    // 4. 捻入其中的泥金细丝
    ctx.globalAlpha = alpha * 0.92;
    ctx.strokeStyle = '#E6C16C';
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();

    // 5. 「金缮共振」/ 拨弦流金扫弦高光
    if (fxOpts.glintT > 0 && fxOpts.glintT < 1) {
      const t = fxOpts.glintT;
      const omt = 1 - t;
      const gx = omt * omt * x1 + 2 * omt * t * cx + t * t * x2;
      const gy = omt * omt * y1 + 2 * omt * t * cy + t * t * y2;
      ctx.globalAlpha = alpha * (1 - Math.abs(t - 0.5) * 1.6);
      ctx.fillStyle = PALETTE.ivory;
      ctx.strokeStyle = PALETTE.goldBright;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(gx, gy, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 6. 「惊蛰雷弦」/「天罗雷网」丝弦青墨微雷弧
    if ((fxOpts.thunderWeb || fxOpts.thunder) && !isLive && len > 42) {
      const sparkGate = Math.sin((fxOpts.phase || 0) * 1.3 + x1 * 0.05);
      if (fxOpts.thunderWeb || sparkGate > 0.72) {
        const steps = 4;
        ctx.globalAlpha = alpha * (fxOpts.thunderWeb ? 0.78 : 0.45);
        ctx.strokeStyle = PALETTE.celadonBright;
        ctx.lineWidth = fxOpts.thunderWeb ? 1.5 : 1.1;
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const omt = 1 - u;
          const bx = omt * omt * x1 + 2 * omt * u * cx + u * u * x2;
          const by = omt * omt * y1 + 2 * omt * u * cy + u * u * y2;
          const zig = s === 0 || s === steps ? 0 : Math.sin((fxOpts.phase || 0) * 3.1 + s * 2.7) * (fxOpts.thunderWeb ? 6.5 : 4.2);
          if (s === 0) ctx.moveTo(bx, by);
          else ctx.lineTo(bx + nx * zig, by + ny * zig);
        }
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  drawKnot(ctx, x, y, alpha, size) {
    const knotImg = assets.get('fxFlare');
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    if (knotImg) {
      ctx.fillStyle = 'rgba(26, 36, 43, 0.20)';
      ctx.beginPath();
      ctx.arc(1.5, 2.5, size * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(knotImg, -size * 0.5, -size * 0.5, size, size);
    } else {
      ctx.fillStyle = PALETTE.vermilion;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(5, 0);
      ctx.lineTo(0, 5);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * 闭环结界三段演出：收弦金连 → 水彩石绿/泥金晕染 + 裁切旋转星仪莲华 → 墨朱双线笔锋
   */
  drawSealPolygon(ctx, seal) {
    const t = seal.life / seal.duration;
    const poly = seal.polygon;
    if (!poly || poly.length < 3) return;

    const mandala = assets.get('mandalaSeal');
    const lotus = assets.get('fxLotusBurst');
    const knot = assets.get('fxFlare');

    let maxRad = 70;
    for (let i = 0; i < poly.length; i++) {
      const d = Math.hypot(poly[i].x - seal.centroid.x, poly[i].y - seal.centroid.y);
      if (d > maxRad) maxRad = d;
    }

    ctx.save();
    // 第 1 拍 (0~0.14)：微微收紧聚势，随后舒展爆开
    const scale = t < 0.14 ? 1.03 - (t / 0.14) * 0.05 : 0.98 + ((t - 0.14) / 0.86) * 0.07;
    ctx.translate(seal.centroid.x, seal.centroid.y);
    ctx.scale(scale, scale);
    ctx.translate(-seal.centroid.x, -seal.centroid.y);

    const fade = Math.pow(1 - t, 1.45);

    ctx.beginPath();
    ctx.moveTo(poly[0].x, poly[0].y);
    for (let i = 1; i < poly.length; i++) {
      ctx.lineTo(poly[i].x, poly[i].y);
    }
    ctx.closePath();

    // 1. 矿物水彩底色晕染
    if (seal.isEmpty) {
      ctx.fillStyle = `rgba(37, 107, 99, ${0.22 * fade})`;
    } else {
      const g = ctx.createRadialGradient(
        seal.centroid.x,
        seal.centroid.y,
        6,
        seal.centroid.x,
        seal.centroid.y,
        maxRad * 1.1
      );
      g.addColorStop(0, `rgba(216, 173, 84, ${0.46 * fade})`);
      g.addColorStop(0.65, `rgba(199, 59, 43, ${0.20 * fade})`);
      g.addColorStop(1, `rgba(37, 107, 99, ${0.22 * fade})`);
      ctx.fillStyle = g;
    }
    ctx.fill();

    // 2. 阵内裁切旋转木刻星仪法阵 + 工笔勾金莲华
    ctx.save();
    ctx.clip();
    ctx.translate(seal.centroid.x, seal.centroid.y);
    if (mandala) {
      ctx.save();
      ctx.rotate(t * 1.65);
      ctx.globalAlpha = (seal.isEmpty ? 0.50 : 0.80) * fade;
      const md = maxRad * 2.05;
      ctx.drawImage(mandala, -md * 0.5, -md * 0.5, md, md);
      ctx.restore();
    }
    if (lotus && !seal.isEmpty) {
      ctx.save();
      ctx.rotate(-t * 1.25);
      ctx.globalAlpha = 0.74 * fade;
      const ld = maxRad * (1.15 + t * 0.42);
      ctx.drawImage(lotus, -ld * 0.5, -ld * 0.5, ld, ld);
      ctx.restore();
    }
    ctx.restore();

    // 3. 收弦首拍金线向阵心牵引丝芒
    if (t < 0.24 && !seal.isEmpty) {
      const rayAlpha = (1 - t / 0.24) * 0.78;
      ctx.save();
      ctx.strokeStyle = `rgba(212, 165, 72, ${rayAlpha})`;
      ctx.lineWidth = 1.6;
      for (let i = 0; i < poly.length; i++) {
        ctx.beginPath();
        ctx.moveTo(poly[i].x, poly[i].y);
        ctx.lineTo(seal.centroid.x, seal.centroid.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. 浓墨外框 + 朱砂泥金内线
    ctx.strokeStyle = `rgba(26, 36, 43, ${0.78 * fade})`;
    ctx.lineWidth = 4.4 * (1 - t * 0.38);
    ctx.stroke();

    ctx.strokeStyle = seal.isEmpty
      ? `rgba(37, 107, 99, ${0.95 * fade})`
      : `rgba(199, 59, 43, ${0.95 * fade})`;
    ctx.lineWidth = 2.2 * (1 - t * 0.38);
    ctx.stroke();

    if (knot) {
      ctx.globalAlpha = fade;
      const ks = t < 0.18 ? 20 : 16;
      for (let i = 0; i < poly.length; i++) {
        ctx.drawImage(knot, poly[i].x - ks * 0.5, poly[i].y - ks * 0.5, ks, ks);
      }
    }

    ctx.restore();
  }
}

module.exports = { SilkSystem };

},
"./src/game/ui.js": function(require, module, exports) {
/**
 * 故宫宋韵宣纸画卷编辑排版 UI 渲染系统（技能扩展 × 双纹合鸣 × 三系奥义全量版）
 * - 温润古宣纸底卷 + 徽墨炭黑仪式感宋体 + 朱砂印泥 + 哑光泥金装裱线
 * - 严格避让微信右上角胶囊安全区（浅底微信规范）
 * - 零刺眼荧光、零过曝白闪、极高可读性与留白美学！
 */
const { PALETTE, FONTS } = require('../config/palette');
const {
  UPGRADES,
  ULTIMATES,
  getPotentialSynergy,
} = require('../config/upgrades');
const { clamp, easeOutBack } = require('../engine/math');
const { assets } = require('../engine/assets');

const UPGRADE_MAP = {};
for (let i = 0; i < UPGRADES.length; i++) {
  UPGRADE_MAP[UPGRADES[i].id] = UPGRADES[i];
}

class UIRenderer {
  constructor(metrics) {
    this.metrics = metrics;
    this.hitZones = [];
    this.animTime = 0;
  }

  handleTap(x, y) {
    for (let i = this.hitZones.length - 1; i >= 0; i--) {
      const z = this.hitZones[i];
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) {
        if (z.onTap) z.onTap();
        return true;
      }
    }
    return false;
  }

  addZone(id, x, y, w, h, onTap) {
    this.hitZones.push({ id, x, y, w, h, onTap });
  }

  render(ctx, world, dtReal) {
    this.animTime += dtReal;
    this.hitZones = [];

    if (world.state === 'title') {
      this.renderTitle(ctx, world);
    } else if (world.state === 'guide') {
      this.renderGuide(ctx, world);
    } else {
      this.renderHud(ctx, world);
      if (world.state === 'upgrade') {
        this.renderUpgradePicker(ctx, world);
      } else if (world.state === 'paused') {
        this.renderPauseOverlay(ctx, world);
      } else if (world.state === 'gameover') {
        this.renderGameOver(ctx, world);
      }
    }
  }

  /**
   * 1. 宋画卷轴主界面（含三系终极奥义择阵条 & 双模式切换）
   */
  renderTitle(ctx, world) {
    const { width } = this.metrics;
    const cx = width * 0.5;

    ctx.save();

    // 顶部雅致眉标
    const eyebrowY = world.arena.top + 32;
    ctx.font = `600 10.5px ${FONTS.sans}`;
    ctx.fillStyle = PALETTE.goldDeep;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('S O N G   I N K   ·   青 冥 织 阵 卷', cx, eyebrowY);

    ctx.strokeStyle = 'rgba(182, 132, 45, 0.55)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(cx - 108, eyebrowY + 13);
    ctx.lineTo(cx + 108, eyebrowY + 13);
    ctx.stroke();

    // 主标题背后的淡墨工笔圣莲水印
    const titleY = eyebrowY + 50;
    const lotusBg = assets.get('fxLotusBurst');
    if (lotusBg) {
      ctx.save();
      ctx.translate(cx, titleY - 2);
      ctx.rotate(this.animTime * 0.05);
      ctx.globalAlpha = 0.20;
      ctx.drawImage(lotusBg, -70, -70, 140, 140);
      ctx.restore();
    }

    // 主标题：徽墨大字「织弦·青冥」
    ctx.font = `700 44px ${FONTS.serif}`;
    const titleWidth = ctx.measureText('织弦·青冥').width;
    ctx.fillStyle = 'rgba(248, 243, 232, 0.85)';
    ctx.fillText('织弦·青冥', cx + 1.5, titleY + 1.5);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('织弦·青冥', cx, titleY);

    // 标题右上角朱砂方印「阵」
    this.drawMiniCinnabarSeal(ctx, cx + titleWidth * 0.5 + 25, titleY - 13, '阵');

    ctx.font = `600 11px ${FONTS.num}`;
    ctx.fillStyle = PALETTE.celadon;
    ctx.fillText('S I L K   &   S H A R D', cx, titleY + 33);

    ctx.font = `500 12px ${FONTS.sans}`;
    ctx.fillStyle = PALETTE.inkMid;
    ctx.fillText('拉弦缓时 · 织丝合阵 · 十二秘纹与双纹合鸣', cx, titleY + 54);

    // 底部控制栈：纪录卡 → 三系终极奥义择选 → 双模式切换条 → 主按钮 → 次级按钮行
    const bottomAnchor = world.arena.bottom - 14;
    const btnW = Math.min(276, width - 54);
    const subH = 36;
    const subY = bottomAnchor - subH;
    const btnH = 48;
    const playBtnY = subY - btnH - 10;
    const modeH = 34;
    const modeY = playBtnY - modeH - 10;
    const ultH = 48;
    const ultY = modeY - ultH - 10;

    const isDaily = world.mode === 'daily';
    const showStatBar = isDaily || world.saveData.bestScore > 0;
    if (showStatBar) {
      const statH = 40;
      const statY = ultY - statH - 10;
      const statW = Math.min(296, width - 46);
      this.drawPaperPanel(ctx, cx - statW / 2, statY, statW, statH, 8, PALETTE.paperCard);
      ctx.font = `500 9.5px ${FONTS.sans}`;
      ctx.fillStyle = PALETTE.inkSoft;

      if (isDaily) {
        ctx.fillText('今日阵局种子', cx - statW * 0.30, statY + 13);
        ctx.fillText('今日最佳', cx + statW * 0.04, statY + 13);
        ctx.fillText('今日最远', cx + statW * 0.34, statY + 13);

        ctx.font = `700 13px ${FONTS.num}`;
        ctx.fillStyle = PALETTE.celadon;
        ctx.fillText(world.todayInfo.label, cx - statW * 0.30, statY + 29);
        ctx.fillStyle = PALETTE.ink;
        ctx.fillText(`${world.saveData.dailyBestScore}`, cx + statW * 0.04, statY + 29);
        ctx.fillStyle = PALETTE.vermilion;
        ctx.fillText(`第${world.saveData.dailyBestWave}重`, cx + statW * 0.34, statY + 29);
      } else {
        ctx.fillText('最高积分', cx - statW * 0.31, statY + 13);
        ctx.fillText('最远重天', cx, statY + 13);
        ctx.fillText('单阵围斩', cx + statW * 0.31, statY + 13);

        ctx.font = `700 13.5px ${FONTS.num}`;
        ctx.fillStyle = PALETTE.ink;
        ctx.fillText(`${world.saveData.bestScore}`, cx - statW * 0.31, statY + 29);
        ctx.fillStyle = PALETTE.celadon;
        ctx.fillText(`第${world.saveData.bestWave}重`, cx, statY + 29);
        ctx.fillStyle = PALETTE.vermilion;
        ctx.fillText(`×${world.saveData.bestSealKills}`, cx + statW * 0.31, statY + 29);
      }
    }

    // 三系终极奥义择阵栏（万弦归宗 / 乾坤收卷 / 太虚墨停）
    const mx = cx - btnW / 2;
    const activeUlt = world.getUltimateInfo();
    this.drawPaperPanel(ctx, mx, ultY, btnW, ultH, 8, PALETTE.paperCard);
    const ultTabW = (btnW - 10) / ULTIMATES.length;
    for (let i = 0; i < ULTIMATES.length; i++) {
      const u = ULTIMATES[i];
      const tx = mx + 5 + i * ultTabW;
      const selected = u.id === activeUlt.id;
      if (selected) {
        ctx.fillStyle = u.accent;
        this.roundRect(ctx, tx, ultY + 4, ultTabW - 2, 22, 5);
        ctx.fill();
      }
      ctx.font = `700 11.5px ${FONTS.serif}`;
      ctx.fillStyle = selected ? PALETTE.ivory : PALETTE.inkMid;
      ctx.fillText(u.name, tx + (ultTabW - 2) * 0.5, ultY + 15.5);

      this.addZone(`ult_${u.id}`, tx, ultY, ultTabW, ultH, () => {
        world.sound.unlock();
        world.setUltimate(u.id);
      });
    }
    ctx.font = `500 10px ${FONTS.sans}`;
    ctx.fillStyle = activeUlt.accent;
    ctx.fillText(`奥义 · ${activeUlt.desc}`, cx, ultY + 37.5);

    // 双模式切换条
    this.drawPaperPanel(ctx, mx, modeY, btnW, modeH, 8, PALETTE.paperCard);
    const tabW = (btnW - 8) / 2;
    const activeX = isDaily ? mx + 4 + tabW : mx + 4;
    ctx.fillStyle = isDaily ? PALETTE.celadon : PALETTE.ink;
    this.roundRect(ctx, activeX, modeY + 4, tabW, modeH - 8, 5);
    ctx.fill();

    ctx.font = `600 12px ${FONTS.sans}`;
    ctx.fillStyle = !isDaily ? PALETTE.ivory : PALETTE.inkMid;
    ctx.fillText('无尽青冥 · 经典', mx + 4 + tabW / 2, modeY + modeH / 2 + 0.5);
    ctx.fillStyle = isDaily ? PALETTE.ivory : PALETTE.inkMid;
    ctx.fillText('今日阵局 · 每日', mx + 4 + tabW * 1.5, modeY + modeH / 2 + 0.5);

    this.addZone('mode_endless', mx, modeY, btnW / 2, modeH, () => {
      world.sound.unlock();
      world.setMode('endless');
    });
    this.addZone('mode_daily', mx + btnW / 2, modeY, btnW / 2, modeH, () => {
      world.sound.unlock();
      world.setMode('daily');
    });

    // 主按钮
    const ctaText = isDaily ? '破 阵 试 炼  ·  启 阵' : '启 阵  ·  开 始';
    this.drawPrimaryButton(ctx, mx, playBtnY, btnW, btnH, ctaText, isDaily ? PALETTE.vermilion : PALETTE.ink);
    this.addZone('start', mx, playBtnY, btnW, btnH, () => {
      world.startNewRun();
    });

    // 次级按钮行
    const halfW = (btnW - 12) / 2;
    this.drawSecondaryButton(ctx, mx, subY, halfW, subH, '阵法图鉴');
    this.addZone('guide', mx, subY, halfW, subH, () => {
      world.sound.unlock();
      world.sound.playUiTap();
      world.state = 'guide';
    });

    const soundLabel = world.sound.muted ? '雅乐：静音' : '雅乐：开启';
    this.drawSecondaryButton(ctx, mx + halfW + 12, subY, halfW, subH, soundLabel);
    this.addZone('mute_title', mx + halfW + 12, subY, halfW, subH, () => {
      world.sound.unlock();
      world.sound.toggleMute();
      if (!world.sound.muted) world.sound.playUiTap();
    });

    ctx.restore();
  }

  /**
   * 2. 阵法图鉴卷宗
   */
  renderGuide(ctx, world) {
    const { width, height } = this.metrics;
    const cx = width * 0.5;

    ctx.save();
    ctx.fillStyle = 'rgba(22, 30, 36, 0.58)';
    ctx.fillRect(0, 0, width, height);

    const pw = Math.min(344, width - 26);
    const ph = Math.min(540, height - 86);
    const px = cx - pw / 2;
    const py = (height - ph) * 0.5;

    this.drawPaperPanel(ctx, px, py, pw, ph, 12, PALETTE.panelBg);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 22px ${FONTS.serif}`;
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('青冥织阵 · 卷宗', cx, py + 34);

    ctx.font = `600 10px ${FONTS.num}`;
    ctx.fillStyle = PALETTE.goldDeep;
    ctx.fillText('HOW TO WEAVE · SYNERGIES & ULTIMATES', cx, py + 53);

    const items = [
      {
        icon: 'loom',
        title: '一 · 单指拉弦，织丝合阵',
        body: '任意处向后拖拽进入缓时预演，松手破空织丝；划破自身丝弦即爆乾坤结界，无视瓷盾全灭阵内敌魅。',
        accent: PALETTE.vermilion,
      },
      {
        icon: 'crackle',
        title: '二 · 十二秘纹与双纹合鸣',
        body: '涵盖哥窑开片、墨池留韵、双鹤映月、五音震弦等 12 大流派；成对搭配即可觉醒「天工合鸣」绝学！',
        accent: PALETTE.celadon,
      },
      {
        icon: 'bell',
        title: '三 · 拨弦弹反，三系奥义',
        body: '敌弹撞击丝弦可反杀敌人并积蓄灵华；蓄满右下玉章可施展「万弦归宗 / 乾坤收卷 / 太虚墨停」。',
        accent: PALETTE.goldDeep,
      },
    ];

    const innerPad = 15;
    const cardW = pw - innerPad * 2;
    const cardH = 110;
    const gap = 11;
    const textOffsetX = 66;
    const maxTextW = cardW - textOffsetX - 14;
    let curY = py + 76;

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const cxCard = px + innerPad;
      this.drawPaperPanel(ctx, cxCard, curY, cardW, cardH, 8, PALETTE.paperLight);

      ctx.fillStyle = PALETTE.paperMuted;
      ctx.beginPath();
      ctx.arc(cxCard + 34, curY + cardH * 0.5, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = it.accent;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      this.drawUpgradeIcon(ctx, cxCard + 34, curY + cardH * 0.5, it.icon, it.accent, 14);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.font = `700 13.5px ${FONTS.sans}`;
      ctx.fillStyle = it.accent;
      ctx.fillText(it.title, cxCard + textOffsetX, curY + 13);

      ctx.font = `400 11.5px ${FONTS.sans}`;
      ctx.fillStyle = PALETTE.inkMid;
      this.drawWrappedText(ctx, it.body, cxCard + textOffsetX, curY + 35, maxTextW, 17.5);

      curY += cardH + gap;
    }

    const closeW = 164;
    const closeH = 44;
    const closeY = py + ph - 58;
    this.drawPrimaryButton(ctx, cx - closeW / 2, closeY, closeW, closeH, '了 然 · 返 回', PALETTE.ink);
    this.addZone('close_guide', cx - closeW / 2, closeY, closeW, closeH, () => {
      world.sound.playUiTap();
      world.state = 'title';
    });

    ctx.restore();
  }

  /**
   * 3. 战斗安全区 HUD
   */
  renderHud(ctx, world) {
    const { width, menuRect } = this.metrics;
    const arena = world.arena;
    const topCenterY = (menuRect.top + menuRect.bottom) * 0.5;
    const leftSafe = 16;
    const rightBound = menuRect.left - 10;

    ctx.save();

    // 顶部宣纸微底衬条
    const hudPillW = rightBound - leftSafe + 4;
    ctx.fillStyle = 'rgba(248, 243, 232, 0.84)';
    this.roundRect(ctx, leftSafe - 6, topCenterY - 19, hudPillW, 38, 19);
    ctx.fill();
    ctx.strokeStyle = 'rgba(182, 132, 45, 0.42)';
    ctx.lineWidth = 0.9;
    this.roundRect(ctx, leftSafe - 6, topCenterY - 19, hudPillW, 38, 19);
    ctx.stroke();

    // 左上：徽墨得分 + 石绿重天
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `700 20px ${FONTS.num}`;
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(`${world.displayScore}`, leftSafe + 4, topCenterY - 5);

    ctx.font = `600 10.5px ${FONTS.sans}`;
    ctx.fillStyle = PALETTE.celadon;
    const waveTag = world.mode === 'daily' ? `第 ${world.wave} 重 · 每日` : `第 ${world.wave} 重`;
    ctx.fillText(waveTag, leftSafe + 4, topCenterY + 11);

    // 石绿玉莲护心命格
    const maxSlots = Math.min(6, world.player.maxHp);
    const hpStep = maxSlots >= 5 ? 18 : 21;
    const hpStartX = Math.min(leftSafe + 114, rightBound - maxSlots * hpStep - 38);
    for (let i = 0; i < world.player.maxHp; i++) {
      this.drawLotusHpIcon(ctx, hpStartX + i * hpStep, topCenterY + 1, i < world.player.hp);
    }

    // 胶囊左侧：圆形暂停按钮
    if (world.state === 'playing') {
      const pauseSize = 28;
      const pauseX = rightBound - pauseSize - 4;
      const pauseY = topCenterY - pauseSize / 2;

      ctx.fillStyle = PALETTE.paperLight;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(pauseX + pauseSize / 2, pauseY + pauseSize / 2, pauseSize / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = PALETTE.ink;
      ctx.fillRect(pauseX + 9.5, pauseY + 8, 3, 12);
      ctx.fillRect(pauseX + 15.5, pauseY + 8, 3, 12);

      this.addZone('pause_btn', pauseX - 6, pauseY - 6, pauseSize + 12, pauseSize + 12, () => {
        world.sound.playUiTap();
        world.player.isAiming = false;
        world.state = 'paused';
      });
    }

    // Boss 血条
    const boss = world.enemies.getActiveBoss();
    if (boss) {
      const barW = Math.min(252, arena.width - 48);
      const barX = (arena.left + arena.right - barW) * 0.5;
      const barY = arena.top + 14;
      const hpRatio = clamp(boss.hp / boss.maxHp, 0, 1);

      ctx.textAlign = 'center';
      ctx.font = `700 12.5px ${FONTS.serif}`;
      ctx.fillStyle = boss.enraged ? PALETTE.vermilion : PALETTE.ink;
      ctx.fillText(
        boss.enraged ? `头目 · ${boss.name}（狂澜）` : `头目 · ${boss.name}`,
        (arena.left + arena.right) * 0.5,
        barY + 2
      );

      ctx.fillStyle = PALETTE.paperLight;
      this.roundRect(ctx, barX, barY + 12, barW, 8, 4);
      ctx.fill();

      ctx.fillStyle = boss.enraged ? PALETTE.vermilion : PALETTE.celadon;
      this.roundRect(ctx, barX, barY + 12, barW * hpRatio, 8, 4);
      ctx.fill();

      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.1;
      this.roundRect(ctx, barX, barY + 12, barW, 8, 4);
      ctx.stroke();
    }

    // 右上内角：水墨连斩圆印
    if (world.combo >= 2 && world.state === 'playing') {
      const cx = arena.right - 44;
      const cy = arena.top + (boss ? 58 : 34);
      const ratio = clamp(world.comboTimer / (world.comboMaxDuration * world.stats.comboDurationMul), 0, 1);
      const isFlow = world.combo >= 5 || world.overdriveTimer > 0;

      ctx.fillStyle = 'rgba(248, 243, 232, 0.88)';
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(26, 36, 43, 0.14)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = isFlow ? PALETTE.vermilion : PALETTE.celadon;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = `700 16px ${FONTS.num}`;
      ctx.fillStyle = isFlow ? PALETTE.vermilion : PALETTE.ink;
      ctx.fillText(`×${world.combo}`, cx, cy - 2);

      ctx.font = `600 9px ${FONTS.sans}`;
      ctx.fillStyle = isFlow ? PALETTE.goldDeep : PALETTE.celadon;
      ctx.fillText(isFlow ? '入神' : '连斩', cx, cy + 11.5);
    }

    // 波次水墨横幅
    if (world.waveBannerTimer > 0 && world.state === 'playing') {
      const t = world.waveBannerTimer / 2.0;
      const alpha = t > 0.85 ? (1 - t) / 0.15 : t < 0.25 ? t / 0.25 : 1;
      const by = arena.top + (boss ? 86 : 64);
      const cx = width * 0.5;

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      const grad = ctx.createLinearGradient(cx - 145, by, cx + 145, by);
      grad.addColorStop(0, 'rgba(248, 243, 232, 0)');
      grad.addColorStop(0.2, 'rgba(248, 243, 232, 0.90)');
      grad.addColorStop(0.8, 'rgba(248, 243, 232, 0.90)');
      grad.addColorStop(1, 'rgba(248, 243, 232, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 150, by - 22, 300, 44);

      ctx.strokeStyle = 'rgba(182, 132, 45, 0.5)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(cx - 110, by - 21);
      ctx.lineTo(cx + 110, by - 21);
      ctx.moveTo(cx - 110, by + 21);
      ctx.lineTo(cx + 110, by + 21);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = `700 19px ${FONTS.serif}`;
      ctx.fillStyle = PALETTE.ink;
      ctx.fillText(world.waveBannerText, cx, by - 4);

      ctx.font = `600 10px ${FONTS.num}`;
      ctx.fillStyle = PALETTE.goldDeep;
      ctx.fillText(world.waveBannerSub, cx, by + 13);
      ctx.restore();
    }

    // 「天工合鸣」羁绊觉醒宣纸卷轴横幅
    if (world.fx.synergyBanners.length > 0 && world.state === 'playing') {
      const sb = world.fx.synergyBanners[world.fx.synergyBanners.length - 1];
      const t = sb.life / sb.duration;
      const alpha = t < 0.14 ? t / 0.14 : t > 0.8 ? (1 - t) / 0.2 : 1;
      const sy = arena.top + (boss ? 136 : 114);
      const bw = Math.min(286, arena.width - 36);
      const bx = (arena.left + arena.right - bw) * 0.5;

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      this.drawPaperPanel(ctx, bx, sy - 24, bw, 48, 9, PALETTE.panelBgLight, sb.accent);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 14.5px ${FONTS.serif}`;
      ctx.fillStyle = sb.accent;
      ctx.fillText(`✦ 天工合鸣 · 【${sb.name}】 ✦`, bx + bw * 0.5, sy - 7);

      ctx.font = `500 10.5px ${FONTS.sans}`;
      ctx.fillStyle = PALETTE.inkMid;
      ctx.fillText(sb.desc, bx + bw * 0.5, sy + 11);
      ctx.restore();
    }

    // 左下角：已获「天工秘纹」双行紧凑徽章条 + 已觉醒「合鸣」印标
    if (world.upgradeOrder.length > 0 && world.state === 'playing') {
      const startX = arena.left + 18;
      const baseY = arena.bottom - 22;
      const perRow = 6;
      const count = Math.min(12, world.upgradeOrder.length);
      for (let i = 0; i < count; i++) {
        const uid = world.upgradeOrder[i];
        const upg = UPGRADE_MAP[uid];
        if (!upg) continue;
        const lvl = world.upgradeLevels[uid] || 1;
        const col = i % perRow;
        const row = Math.floor(i / perRow);
        const rx = startX + col * 26;
        const ry = baseY - row * 28;

        ctx.fillStyle = PALETTE.paperCard;
        ctx.beginPath();
        ctx.arc(rx, ry, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = upg.accent;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        this.drawUpgradeIcon(ctx, rx, ry, upg.icon, upg.accent, 7.2);

        for (let p = 0; p < lvl; p++) {
          const px = rx - (lvl - 1) * 2.4 + p * 4.8;
          ctx.fillStyle = PALETTE.vermilion;
          ctx.beginPath();
          ctx.arc(px, ry + 13, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 已激活合鸣小金印（紧贴徽章条上方）
      if (world.activeSynergies && world.activeSynergies.length > 0) {
        const synY = baseY - (count > perRow ? 56 : 28);
        let sx = arena.left + 8;
        for (let i = 0; i < world.activeSynergies.length; i++) {
          const syn = world.activeSynergies[i];
          const label = `✦${syn.name}`;
          ctx.font = `700 9.5px ${FONTS.sans}`;
          const tw = ctx.measureText(label).width + 10;
          ctx.fillStyle = syn.accent;
          this.roundRect(ctx, sx, synY - 8, tw, 16, 8);
          ctx.fill();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = PALETTE.ivory;
          ctx.fillText(label, sx + tw * 0.5, synY + 0.5);
          sx += tw + 5;
        }
      }
    }

    // 右下角：三系终极奥义玉莲古钱徽章
    if (world.state === 'playing') {
      this.renderUltimateMedallion(ctx, world);
    }

    // 极简情境新手轻提示
    if (world.state === 'playing' && world.wave <= 2 && world.sealsTriggered === 0) {
      const hintText =
        world.dashCount === 0
          ? '按住任意处向后拉弦 · 松手破空穿刺'
          : '划破自身丝弦 · 瞬间触发「闭环合阵」';
      const hy = arena.bottom - 26;
      const hw = Math.min(256, arena.width - 96);
      const hx = arena.left + 12;

      ctx.save();
      this.drawPaperPanel(ctx, hx, hy - 15, hw, 30, 15, PALETTE.paperCard);
      ctx.textAlign = 'center';
      ctx.font = `600 11.5px ${FONTS.sans}`;
      ctx.fillStyle = world.dashCount === 0 ? PALETTE.ink : PALETTE.vermilion;
      ctx.fillText(hintText, hx + hw * 0.5, hy + 0.5);
      ctx.restore();
    }

    ctx.restore();
  }

  renderUltimateMedallion(ctx, world) {
    const arena = world.arena;
    const ult = world.getUltimateInfo();
    const r = 24;
    const cx = arena.right - 34;
    const cy = arena.bottom - 34;
    const ratio = clamp(world.resonance / 100, 0, 1);
    const ready = world.resonance >= 100;
    const timeStopped = world.timeStopTimer > 0;
    const active = world.overdriveTimer > 0 || timeStopped;

    ctx.save();

    if (ready || active) {
      const lotusImg = assets.get('fxLotusBurst');
      if (lotusImg) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.animTime * 0.9);
        ctx.globalAlpha = 0.65;
        const ls = r * 2.85;
        ctx.drawImage(lotusImg, -ls * 0.5, -ls * 0.5, ls, ls);
        ctx.restore();
      }
      ctx.strokeStyle = timeStopped ? PALETTE.cobalt : ult.accent;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 4 + Math.sin(this.animTime * 5) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = ready
      ? ult.accent
      : timeStopped
      ? PALETTE.cobalt
      : active
      ? PALETTE.celadon
      : PALETTE.paperCard;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(26, 36, 43, 0.16)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
    ctx.stroke();

    const arcVal = timeStopped
      ? clamp(world.timeStopTimer / (world.timeStopMax || 3.0), 0, 1)
      : active
      ? clamp(world.overdriveTimer / (world.overdriveMax || 4.2), 0, 1)
      : ratio;
    if (arcVal > 0.01) {
      ctx.strokeStyle = ready || active ? PALETTE.goldBright : ult.accent;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * arcVal);
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (ready) {
      ctx.font = `700 13px ${FONTS.serif}`;
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillText(ult.short, cx, cy - 3);
      ctx.font = `600 8.5px ${FONTS.sans}`;
      ctx.fillStyle = PALETTE.goldBright;
      ctx.fillText('触释', cx, cy + 10);
    } else if (timeStopped) {
      ctx.font = `700 12px ${FONTS.serif}`;
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillText('墨停', cx, cy + 1);
    } else if (active) {
      ctx.font = `700 12px ${FONTS.serif}`;
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillText('极境', cx, cy + 1);
    } else {
      this.drawLotusHpIcon(ctx, cx, cy - 3, false);
      ctx.font = `700 9px ${FONTS.num}`;
      ctx.fillStyle = PALETTE.inkMid;
      ctx.fillText(`${Math.floor(world.resonance)}%`, cx, cy + 11);
    }

    if (ready) {
      this.addZone('ultimate_btn', cx - r - 8, cy - r - 8, (r + 8) * 2, (r + 8) * 2, () => {
        world.triggerUltimate();
      });
    }

    ctx.restore();
  }

  /**
   * 4. 「天工秘纹」三选一古卷卡片（带「✦ 可成合鸣」朱砂羁绊提示！）
   */
  renderUpgradePicker(ctx, world) {
    const { width, height } = this.metrics;
    const cx = width * 0.5;

    ctx.save();
    ctx.fillStyle = 'rgba(22, 30, 36, 0.62)';
    ctx.fillRect(0, 0, width, height);

    const headerY = world.arena.top + 44;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    this.drawPaperPanel(ctx, cx - 128, headerY - 24, 256, 68, 10, PALETTE.panelBg);
    ctx.font = `700 26px ${FONTS.serif}`;
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('天工秘纹', cx, headerY);

    ctx.font = `600 10.5px ${FONTS.num}`;
    ctx.fillStyle = PALETTE.celadon;
    ctx.fillText('SELECT A BLESSING · 择一秘术加持', cx, headerY + 24);

    const choices = world.upgradeChoices;
    const cardW = Math.min(334, width - 32);
    const cardH = 108;
    const gap = 13;
    const totalH = choices.length * cardH + (choices.length - 1) * gap;
    const startY = Math.max(headerY + 62, (height - totalH) * 0.56);

    for (let i = 0; i < choices.length; i++) {
      const u = choices[i];
      const curLvl = world.upgradeLevels[u.id] || 0;
      const syn = getPotentialSynergy(u.id, world.upgradeLevels);
      const enterT = clamp((world.upgradeAnimTime - i * 0.075) / 0.34, 0, 1);
      const slideY = (1 - easeOutBack(enterT)) * 26;
      const x = cx - cardW / 2;
      const y = startY + i * (cardH + gap) + slideY;

      ctx.save();
      ctx.globalAlpha = clamp(enterT * 1.4, 0, 1);

      this.drawPaperPanel(
        ctx,
        x,
        y,
        cardW,
        cardH,
        10,
        PALETTE.panelBgLight,
        syn ? PALETTE.vermilion : u.accent
      );

      // 左侧印章圆徽
      ctx.fillStyle = PALETTE.paperMuted;
      ctx.beginPath();
      ctx.arc(x + 42, y + cardH * 0.5, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = u.accent;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      this.drawUpgradeIcon(ctx, x + 42, y + cardH * 0.5, u.icon, u.accent, 16);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `700 17px ${FONTS.serif}`;
      ctx.fillStyle = PALETTE.ink;
      ctx.fillText(u.name, x + 80, y + 27);

      // 右上角：若可激活「天工合鸣」显示醒目朱砂羁绊标签，否则显示阶数进度点
      if (syn) {
        const tag = `✦ 合鸣 · ${syn.name}`;
        ctx.font = `700 10px ${FONTS.sans}`;
        const tw = ctx.measureText(tag).width + 14;
        const tx = x + cardW - tw - 10;
        const ty = y + 14;
        ctx.fillStyle = PALETTE.vermilionSeal;
        this.roundRect(ctx, tx, ty, tw, 19, 9.5);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = PALETTE.ivory;
        ctx.fillText(tag, tx + tw * 0.5, ty + 10);
        ctx.textAlign = 'left';
      } else {
        for (let p = 0; p < u.maxLevel; p++) {
          const dotX = x + cardW - 18 - (u.maxLevel - 1 - p) * 10;
          const dotY = y + 24;
          ctx.beginPath();
          ctx.arc(dotX, dotY, 3.2, 0, Math.PI * 2);
          if (p < curLvl) {
            ctx.fillStyle = u.accent;
            ctx.fill();
          } else if (p === curLvl) {
            ctx.fillStyle = PALETTE.vermilion;
            ctx.fill();
          } else {
            ctx.strokeStyle = 'rgba(26, 36, 43, 0.25)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      const lvlTag = curLvl === 0 ? '初阶' : curLvl === 1 ? '进阶 · 贰' : '化境 · 叁';
      ctx.font = `600 10px ${FONTS.sans}`;
      ctx.fillStyle = u.accent;
      ctx.fillText(`${u.en}  ·  ${lvlTag}`, x + 80, y + 46);

      ctx.font = `400 12.2px ${FONTS.sans}`;
      ctx.fillStyle = PALETTE.inkMid;
      this.drawWrappedText(ctx, u.desc(curLvl), x + 80, y + 66, cardW - 94, 17);

      ctx.restore();

      if (enterT > 0.4) {
        this.addZone(`upgrade_${i}`, x, startY + i * (cardH + gap), cardW, cardH, () => {
          world.selectUpgrade(i);
        });
      }
    }

    ctx.restore();
  }

  /**
   * 5. 暂停宣纸弹窗（含当前已获秘纹与合鸣构筑明细！）
   */
  renderPauseOverlay(ctx, world) {
    const { width, height } = this.metrics;
    const cx = width * 0.5;
    const hasBuild = world.upgradeOrder.length > 0;
    const hasSyn = world.activeSynergies && world.activeSynergies.length > 0;
    const pw = Math.min(300, width - 40);
    const buildBlockH = hasBuild ? (hasSyn ? 82 : 54) : 0;
    const ph = 258 + buildBlockH;
    const px = cx - pw / 2;
    const py = (height - ph) * 0.5;

    ctx.save();
    ctx.fillStyle = 'rgba(22, 30, 36, 0.58)';
    ctx.fillRect(0, 0, width, height);

    this.drawPaperPanel(ctx, px, py, pw, ph, 12, PALETTE.panelBg);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 24px ${FONTS.serif}`;
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('暂 歇 · PAUSED', cx, py + 38);

    let cursorY = py + 66;

    // 当前构筑与合鸣速览
    if (hasBuild) {
      const boxW = pw - 36;
      const bxBuild = cx - boxW / 2;
      this.drawPaperPanel(ctx, bxBuild, cursorY, boxW, buildBlockH - 8, 8, PALETTE.paperLight);
      ctx.font = `600 10px ${FONTS.sans}`;
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.fillText('本局已修秘纹', cx, cursorY + 12);

      const maxShow = Math.min(8, world.upgradeOrder.length);
      const step = Math.min(29, (boxW - 24) / Math.max(1, maxShow));
      const startRx = cx - ((maxShow - 1) * step) * 0.5;
      for (let i = 0; i < maxShow; i++) {
        const uid = world.upgradeOrder[i];
        const upg = UPGRADE_MAP[uid];
        if (!upg) continue;
        const rx = startRx + i * step;
        const ry = cursorY + 31;
        ctx.fillStyle = PALETTE.paperMuted;
        ctx.beginPath();
        ctx.arc(rx, ry, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = upg.accent;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        this.drawUpgradeIcon(ctx, rx, ry, upg.icon, upg.accent, 7);
      }

      if (hasSyn) {
        const synText = world.activeSynergies.map((s) => `✦${s.name}`).join('  ');
        ctx.font = `700 10.5px ${FONTS.serif}`;
        ctx.fillStyle = PALETTE.vermilion;
        ctx.fillText(synText, cx, cursorY + 58);
      }
      cursorY += buildBlockH;
    }

    const bw = pw - 44;
    const bx = cx - bw / 2;

    this.drawPrimaryButton(ctx, bx, cursorY + 4, bw, 46, '继 续 织 阵', PALETTE.ink);
    this.addZone('resume', bx, cursorY + 4, bw, 46, () => {
      world.sound.playUiTap();
      world.state = 'playing';
    });

    const soundTxt = world.sound.muted ? '雅乐音效：已静音' : '雅乐音效：已开启';
    this.drawSecondaryButton(ctx, bx, cursorY + 62, bw, 40, soundTxt);
    this.addZone('pause_mute', bx, cursorY + 62, bw, 40, () => {
      world.sound.toggleMute();
      if (!world.sound.muted) world.sound.playUiTap();
    });

    const half = (bw - 10) / 2;
    this.drawSecondaryButton(ctx, bx, cursorY + 114, half, 40, '重开此局');
    this.addZone('pause_restart', bx, cursorY + 114, half, 40, () => {
      world.startNewRun();
    });

    this.drawSecondaryButton(ctx, bx + half + 10, cursorY + 114, half, 40, '返回主页');
    this.addZone('pause_home', bx + half + 10, cursorY + 114, half, 40, () => {
      world.sound.playUiTap();
      world.state = 'title';
    });

    ctx.restore();
  }

  /**
   * 6. 战局终章卷轴（含品阶印章、秘纹与天工合鸣展示）
   */
  renderGameOver(ctx, world) {
    const { width, height } = this.metrics;
    const cx = width * 0.5;
    const hasRelics = world.upgradeOrder.length > 0;
    const hasSyn = world.activeSynergies && world.activeSynergies.length > 0;
    const pw = Math.min(328, width - 34);
    const ph = hasRelics ? (hasSyn ? 492 : 464) : 422;
    const px = cx - pw / 2;
    const py = (height - ph) * 0.5;
    const rank = world.getRankInfo();

    ctx.save();
    ctx.fillStyle = 'rgba(22, 30, 36, 0.62)';
    ctx.fillRect(0, 0, width, height);

    this.drawPaperPanel(ctx, px, py, pw, ph, 12, PALETTE.panelBg);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 10.5px ${FONTS.num}`;
    ctx.fillStyle = PALETTE.goldDeep;
    ctx.fillText(
      world.mode === 'daily' ? `DAILY TRIAL · ${world.todayInfo.label}` : 'A R R A Y   C O N C L U D E D',
      cx,
      py + 28
    );

    ctx.font = `700 26px ${FONTS.serif}`;
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('灵 弦 归 寂', cx, py + 56);

    const badgeW = 140;
    ctx.fillStyle = PALETTE.paperMuted;
    this.roundRect(ctx, cx - badgeW / 2, py + 76, badgeW, 24, 12);
    ctx.fill();
    ctx.strokeStyle = rank.color;
    ctx.lineWidth = 1.1;
    this.roundRect(ctx, cx - badgeW / 2, py + 76, badgeW, 24, 12);
    ctx.stroke();

    ctx.font = `700 12px ${FONTS.serif}`;
    ctx.fillStyle = rank.color;
    ctx.fillText(`品阶 · ${rank.title}`, cx, py + 88.5);

    ctx.font = `700 42px ${FONTS.num}`;
    const scoreStr = `${world.score}`;
    const scoreW = ctx.measureText(scoreStr).width;
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(scoreStr, cx, py + 132);

    if (world.isNewRecord && world.score > 0) {
      this.drawMiniCinnabarSeal(ctx, cx + scoreW * 0.5 + 24, py + 122, '新');
    }

    const gridY = py + 168;
    const cellW = (pw - 44) / 2;
    const statsList = [
      { label: '抵达重天', val: `第 ${world.wave} 重`, color: PALETTE.celadon },
      { label: '合阵次数', val: `${world.sealsTriggered} 次`, color: PALETTE.vermilion },
      { label: '斩灭敌魅', val: `${world.totalKills} 只`, color: PALETTE.ink },
      { label: '单阵最多围斩', val: `×${world.maxSealKills}`, color: PALETTE.goldDeep },
    ];

    for (let i = 0; i < statsList.length; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const sx = px + 18 + col * (cellW + 8);
      const sy = gridY + row * 52;
      this.drawPaperPanel(ctx, sx, sy, cellW, 44, 7, PALETTE.paperLight);
      ctx.font = `500 10.5px ${FONTS.sans}`;
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.fillText(statsList[i].label, sx + cellW / 2, sy + 14);
      ctx.font = `700 15.5px ${FONTS.num}`;
      ctx.fillStyle = statsList[i].color;
      ctx.fillText(statsList[i].val, sx + cellW / 2, sy + 32);
    }

    let btnTopY = py + 292;
    if (hasRelics) {
      const relicY = py + 294;
      const count = Math.min(8, world.upgradeOrder.length);
      const step = count > 6 ? 30 : 34;
      const span = (count - 1) * step;
      const startRx = cx - span * 0.5;

      ctx.font = `500 10px ${FONTS.sans}`;
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.fillText('本局天工构筑', cx, relicY - 14);

      for (let i = 0; i < count; i++) {
        const uid = world.upgradeOrder[i];
        const upg = UPGRADE_MAP[uid];
        if (!upg) continue;
        const rx = startRx + i * step;
        ctx.fillStyle = PALETTE.paperLight;
        ctx.beginPath();
        ctx.arc(rx, relicY + 8, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = upg.accent;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        this.drawUpgradeIcon(ctx, rx, relicY + 8, upg.icon, upg.accent, 8);
      }

      if (hasSyn) {
        const synLine = world.activeSynergies.map((s) => `✦ ${s.name}`).join('   ');
        ctx.font = `700 11px ${FONTS.serif}`;
        ctx.fillStyle = PALETTE.vermilion;
        ctx.fillText(synLine, cx, relicY + 34);
        btnTopY = py + 364;
      } else {
        btnTopY = py + 338;
      }
    }

    const bw = pw - 40;
    const bx = cx - bw / 2;

    this.drawPrimaryButton(ctx, bx, btnTopY, bw, 46, '再 启 灵 阵', PALETTE.ink);
    this.addZone('retry', bx, btnTopY, bw, 46, () => {
      world.startNewRun();
    });

    const half = (bw - 10) / 2;
    this.drawSecondaryButton(ctx, bx, btnTopY + 56, half, 40, '炫耀战绩');
    this.addZone('share', bx, btnTopY + 56, half, 40, () => {
      world.shareScore();
    });

    this.drawSecondaryButton(ctx, bx + half + 10, btnTopY + 56, half, 40, '返回主页');
    this.addZone('go_home', bx + half + 10, btnTopY + 56, half, 40, () => {
      world.sound.playUiTap();
      world.state = 'title';
    });

    ctx.restore();
  }

  /* ==================== 宋画宣纸装裱组件 ==================== */

  drawPaperPanel(ctx, x, y, w, h, r, bgColor, accentBorder = null) {
    ctx.save();
    ctx.fillStyle = 'rgba(26, 36, 43, 0.10)';
    this.roundRect(ctx, x + 2, y + 3, w, h, r);
    ctx.fill();

    ctx.fillStyle = bgColor || PALETTE.panelBg;
    this.roundRect(ctx, x, y, w, h, r);
    ctx.fill();

    ctx.strokeStyle = accentBorder || PALETTE.panelBorder;
    ctx.lineWidth = 1.25;
    this.roundRect(ctx, x, y, w, h, r);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(26, 36, 43, 0.12)';
    ctx.lineWidth = 0.7;
    this.roundRect(ctx, x + 3, y + 3, w - 6, h - 6, Math.max(2, r - 2));
    ctx.stroke();
    ctx.restore();
  }

  drawPrimaryButton(ctx, x, y, w, h, label, fillColor = PALETTE.ink) {
    ctx.save();
    ctx.fillStyle = 'rgba(26, 36, 43, 0.18)';
    this.roundRect(ctx, x + 2, y + 3.5, w, h, 8);
    ctx.fill();

    ctx.fillStyle = fillColor;
    this.roundRect(ctx, x, y, w, h, 8);
    ctx.fill();

    ctx.strokeStyle = PALETTE.goldBright;
    ctx.lineWidth = 1.2;
    this.roundRect(ctx, x + 3.5, y + 3.5, w - 7, h - 7, 5);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 17px ${FONTS.serif}`;
    ctx.fillStyle = PALETTE.ivory;
    ctx.fillText(label, x + w / 2, y + h / 2 + 1);
    ctx.restore();
  }

  drawSecondaryButton(ctx, x, y, w, h, label) {
    ctx.save();
    ctx.fillStyle = PALETTE.paperCard;
    this.roundRect(ctx, x, y, w, h, 8);
    ctx.fill();

    ctx.strokeStyle = 'rgba(26, 36, 43, 0.42)';
    ctx.lineWidth = 1.1;
    this.roundRect(ctx, x, y, w, h, 8);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 13px ${FONTS.sans}`;
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(label, x + w / 2, y + h / 2 + 0.5);
    ctx.restore();
  }

  drawMiniCinnabarSeal(ctx, x, y, char) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(0.08);
    ctx.fillStyle = PALETTE.vermilionSeal;
    this.roundRect(ctx, -13, -13, 26, 26, 3.5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(250, 245, 233, 0.85)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, -10.5, -10.5, 21, 21, 2);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 14px ${FONTS.serif}`;
    ctx.fillStyle = PALETTE.ivory;
    ctx.fillText(char, 0, 1);
    ctx.restore();
  }

  drawLotusHpIcon(ctx, x, y, alive) {
    ctx.save();
    ctx.translate(x, y);
    const strokeCol = alive ? PALETTE.ink : 'rgba(26, 36, 43, 0.25)';
    ctx.fillStyle = alive ? PALETTE.celadon : 'transparent';
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 1.1;

    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.quadraticCurveTo(4.5, -2, 0, 6);
    ctx.quadraticCurveTo(-4.5, -2, 0, -8);
    ctx.closePath();
    if (alive) ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.quadraticCurveTo(-9, 1, -7, -5);
    ctx.quadraticCurveTo(-3, -2, 0, 5);
    ctx.moveTo(0, 5);
    ctx.quadraticCurveTo(9, 1, 7, -5);
    ctx.quadraticCurveTo(3, -2, 0, 5);
    if (alive) {
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fill();
    }
    ctx.stroke();
    ctx.restore();
  }

  drawUpgradeIcon(ctx, cx, cy, type, color, r = 16) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(1.3, r * 0.12);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (type === 'loom') {
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.85);
      ctx.lineTo(r * 0.85, r * 0.65);
      ctx.lineTo(-r * 0.85, r * 0.65);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 1.5, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'lightning') {
      ctx.beginPath();
      ctx.moveTo(r * 0.18, -r * 0.9);
      ctx.lineTo(-r * 0.38, r * 0.06);
      ctx.lineTo(r * 0.06, r * 0.06);
      ctx.lineTo(-r * 0.18, r * 0.9);
      ctx.lineTo(r * 0.42, -r * 0.12);
      ctx.lineTo(0, -r * 0.12);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'crescent') {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.78, -1.1, 1.3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-r * 0.22, 0, r * 0.52, -0.9, 1.0);
      ctx.stroke();
    } else if (type === 'crane') {
      ctx.beginPath();
      ctx.moveTo(r * 0.9, 0);
      ctx.lineTo(-r * 0.4, -r * 0.75);
      ctx.lineTo(-r * 0.1, 0);
      ctx.lineTo(-r * 0.4, r * 0.75);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'ember') {
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.9);
      ctx.quadraticCurveTo(r * 0.85, 0, 0, r * 0.85);
      ctx.quadraticCurveTo(-r * 0.85, 0, 0, -r * 0.9);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, r * 0.12, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'hourglass') {
      ctx.beginPath();
      ctx.moveTo(-r * 0.6, -r * 0.75);
      ctx.lineTo(r * 0.6, -r * 0.75);
      ctx.lineTo(-r * 0.6, r * 0.75);
      ctx.lineTo(r * 0.6, r * 0.75);
      ctx.closePath();
      ctx.stroke();
    } else if (type === 'lotus') {
      ctx.scale(r / 11, r / 11);
      this.drawLotusHpIcon(ctx, 0, 1, true);
    } else if (type === 'crackle') {
      // 哥窑开片：六角瓷面与冰裂三叉纹
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 - Math.PI / 6;
        const px = Math.cos(a) * r * 0.82;
        const py = Math.sin(a) * r * 0.82;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r * 0.76);
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.68, r * 0.36);
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.62, r * 0.42);
      ctx.stroke();
    } else if (type === 'inkpool') {
      // 墨池留韵：外圈水波与实心浓墨滴
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-r * 0.12, r * 0.08, r * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(r * 0.34, -r * 0.32, r * 0.16, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'mirror_crane') {
      // 双鹤映月：上下对称掠影双翼
      ctx.beginPath();
      ctx.moveTo(r * 0.8, -r * 0.35);
      ctx.lineTo(-r * 0.35, -r * 0.85);
      ctx.lineTo(-r * 0.1, -r * 0.35);
      ctx.lineTo(-r * 0.35, r * 0.05);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-r * 0.8, r * 0.35);
      ctx.lineTo(r * 0.35, r * 0.85);
      ctx.lineTo(r * 0.1, r * 0.35);
      ctx.lineTo(r * 0.35, -r * 0.05);
      ctx.closePath();
      ctx.stroke();
    } else if (type === 'soundwave') {
      // 五音震弦：直弦与双侧对称声波弧
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.82);
      ctx.lineTo(0, r * 0.82);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.48, -0.8, 0.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.48, Math.PI - 0.8, Math.PI + 0.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.82, -0.65, 0.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.82, Math.PI - 0.65, Math.PI + 0.65);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
    let line = '';
    let curY = y;
    for (let i = 0; i < text.length; i++) {
      const test = line + text[i];
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, curY);
        line = text[i];
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
  }

  roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}

module.exports = { UIRenderer };

},
"./src/game/world.js": function(require, module, exports) {
/**
 * 核心游戏世界控制器（技能构筑 × 双纹合鸣 × 三系奥义 × 宋韵水墨演出全量升级版）
 */
const { PALETTE } = require('../config/palette');
const {
  UPGRADES,
  ULTIMATES,
  getActiveSynergies,
  getUltimateById,
  createInitialStats,
} = require('../config/upgrades');
const {
  clamp,
  pointInPolygon,
  dist,
  normalize,
  createSeededRandom,
  getTodaySeed,
} = require('../engine/math');
const { vibrate, getStorage, setStorage, triggerShare } = require('../engine/platform');
const { PondBackground } = require('./background');
const { SilkSystem } = require('./silk');
const { EffectsSystem } = require('./effects');
const { Player } = require('./player');
const { EnemyManager } = require('./enemies');

const STORAGE_KEY = 'silk_and_shard_save_v2';

class GameWorld {
  constructor(metrics, sound) {
    this.metrics = metrics;
    this.sound = sound;

    const topBar = Math.max(metrics.menuRect.bottom + 14, metrics.safeTop + 56);
    const bottomPad = Math.max(metrics.safeBottom + 18, 28);
    const sidePad = 14;
    this.arena = {
      left: sidePad,
      right: metrics.width - sidePad,
      top: topBar,
      bottom: metrics.height - bottomPad,
      width: metrics.width - sidePad * 2,
      height: metrics.height - topBar - bottomPad,
    };

    this.bg = new PondBackground(metrics, this.arena);
    this.silk = new SilkSystem();
    this.fx = new EffectsSystem();
    this.player = new Player(
      (this.arena.left + this.arena.right) * 0.5,
      (this.arena.top + this.arena.bottom) * 0.56
    );
    this.enemies = new EnemyManager();

    this.state = 'title'; // 'title' | 'guide' | 'playing' | 'upgrade' | 'paused' | 'gameover'
    this.mode = 'endless'; // 'endless' | 'daily'
    this.todayInfo = getTodaySeed();
    this.rng = Math.random;

    this.stats = createInitialStats();
    this.upgradeLevels = {};
    this.upgradeOrder = [];
    this.activeSynergies = [];
    this.upgradeChoices = [];
    this.upgradeAnimTime = 0;

    // 战局实时数据
    this.score = 0;
    this.displayScore = 0;
    this.wave = 1;
    this.combo = 0;
    this.comboTimer = 0;
    this.comboMaxDuration = 3.2;
    this.flowIntensity = 0;
    this.bulletTimeAlpha = 0;

    // 三系终极奥义状态
    this.resonance = 0; // 0..100
    this.overdriveTimer = 0;
    this.overdriveMax = 4.2;
    this.overdriveCraneCd = 0;
    this.timeStopTimer = 0;
    this.timeStopMax = 3.0;
    this.timeStopAlpha = 0;
    this.sonicWaveCooldown = 0;

    this.sealsTriggered = 0;
    this.maxSealKills = 0;
    this.totalKills = 0;
    this.dashCount = 0;
    this.waveBannerTimer = 0;
    this.waveBannerText = '';
    this.waveBannerSub = '';
    this.waveClearDelay = 0;
    this.slashedThisDash = {};
    this.bonusSpawnedThisWave = false;
    this.willSpawnBonusThisWave = false;
    this.pendingReinforcements = [];
    this.reinforcementTriggered = false;
    this.waveElapsed = 0;

    this.saveData = this.loadSaveData();
    this.ultimateId = this.saveData.ultimateId || 'lotus_overdrive';
    this.isNewRecord = false;

    // 标题画卷动态织丝示范
    this.titleTime = 0;
    this.titleSilkPath = [];
    this.titlePulseTimer = 0;
  }

  loadSaveData() {
    const data = getStorage(STORAGE_KEY, null);
    const today = this.todayInfo.label;
    if (data && typeof data === 'object') {
      const sameDay = data.dailyDate === today;
      return {
        bestScore: data.bestScore || 0,
        bestWave: data.bestWave || 1,
        bestSealKills: data.bestSealKills || 0,
        runs: data.runs || 0,
        dailyDate: today,
        dailyBestScore: sameDay ? data.dailyBestScore || 0 : 0,
        dailyBestWave: sameDay ? data.dailyBestWave || 1 : 1,
        ultimateId: data.ultimateId || 'lotus_overdrive',
      };
    }
    return {
      bestScore: 0,
      bestWave: 1,
      bestSealKills: 0,
      runs: 0,
      dailyDate: today,
      dailyBestScore: 0,
      dailyBestWave: 1,
      ultimateId: 'lotus_overdrive',
    };
  }

  persistRecords() {
    let changed = false;
    if (this.mode === 'daily') {
      this.saveData.dailyDate = this.todayInfo.label;
      if (this.score > this.saveData.dailyBestScore) {
        this.saveData.dailyBestScore = this.score;
        this.isNewRecord = true;
        changed = true;
      }
      if (this.wave > this.saveData.dailyBestWave) {
        this.saveData.dailyBestWave = this.wave;
        changed = true;
      }
    }
    if (this.score > this.saveData.bestScore) {
      this.saveData.bestScore = this.score;
      this.isNewRecord = true;
      changed = true;
    }
    if (this.wave > this.saveData.bestWave) {
      this.saveData.bestWave = this.wave;
      changed = true;
    }
    if (this.maxSealKills > this.saveData.bestSealKills) {
      this.saveData.bestSealKills = this.maxSealKills;
      changed = true;
    }
    if (changed) {
      setStorage(STORAGE_KEY, this.saveData);
    }
  }

  setMode(mode) {
    if (mode !== 'endless' && mode !== 'daily') return;
    this.mode = mode;
    this.sound.playUiTap();
  }

  setUltimate(id) {
    const info = getUltimateById(id);
    this.ultimateId = info.id;
    this.saveData.ultimateId = info.id;
    setStorage(STORAGE_KEY, this.saveData);
    this.sound.playUiTap();
  }

  cycleUltimate() {
    let idx = 0;
    for (let i = 0; i < ULTIMATES.length; i++) {
      if (ULTIMATES[i].id === this.ultimateId) {
        idx = i;
        break;
      }
    }
    const next = ULTIMATES[(idx + 1) % ULTIMATES.length];
    this.setUltimate(next.id);
  }

  getUltimateInfo() {
    return getUltimateById(this.ultimateId);
  }

  getRankInfo() {
    if (this.score >= 20000 || this.wave >= 12) {
      return { title: '无双阵圣', en: 'GRAND ASTRAL SOVEREIGN', color: PALETTE.vermilion };
    }
    if (this.score >= 11000 || this.wave >= 8) {
      return { title: '青冥宗师', en: 'CELESTIAL MASTER', color: PALETTE.celadon };
    }
    if (this.score >= 5500 || this.wave >= 5) {
      return { title: '巧夺天工', en: 'MASTER WEAVER', color: PALETTE.goldDeep };
    }
    if (this.score >= 2000 || this.wave >= 3) {
      return { title: '织丝成韵', en: 'SILK ADEPT', color: PALETTE.cobalt };
    }
    return { title: '初窥门径', en: 'INITIATE WEAVER', color: PALETTE.inkMid };
  }

  startNewRun() {
    this.sound.unlock();
    this.sound.playUpgradeSelect();
    vibrate('light');

    this.todayInfo = getTodaySeed();
    this.rng = this.mode === 'daily' ? createSeededRandom(this.todayInfo.seed) : Math.random;

    this.stats = createInitialStats();
    this.upgradeLevels = {};
    this.upgradeOrder = [];
    this.activeSynergies = [];
    this.upgradeChoices = [];
    this.upgradeAnimTime = 0;

    const cx = (this.arena.left + this.arena.right) * 0.5;
    const cy = (this.arena.top + this.arena.bottom) * 0.62;
    this.player.reset(cx, cy, this.stats.maxHp);
    this.silk.reset(cx, cy);
    this.enemies.reset();
    this.fx.reset();

    this.score = 0;
    this.displayScore = 0;
    this.wave = 1;
    this.combo = 0;
    this.comboTimer = 0;
    this.flowIntensity = 0;
    this.resonance = 0;
    this.overdriveTimer = 0;
    this.overdriveCraneCd = 0;
    this.timeStopTimer = 0;
    this.timeStopAlpha = 0;
    this.sonicWaveCooldown = 0;
    this.sealsTriggered = 0;
    this.maxSealKills = 0;
    this.totalKills = 0;
    this.dashCount = 0;
    this.isNewRecord = false;
    this.waveClearDelay = 0;
    this.slashedThisDash = {};
    this.pendingReinforcements = [];
    this.reinforcementTriggered = false;

    this.saveData.runs += 1;
    setStorage(STORAGE_KEY, this.saveData);

    this.state = 'playing';
    this.bg.spawnRipple(cx, cy, 130, 'rgba(37, 107, 99, 0.36)', 1.8);
    this.startWave(1);
  }

  startWave(waveNum) {
    this.wave = waveNum;
    this.waveElapsed = 0;
    this.bonusSpawnedThisWave = false;
    this.willSpawnBonusThisWave = waveNum >= 4 && waveNum % 2 === 0 && this.rng() < 0.55;
    this.pendingReinforcements = [];
    this.reinforcementTriggered = false;
    const isBossWave = waveNum % 5 === 0;
    const chineseNum = this.toChineseWave(waveNum);
    const isMirrorBoss = waveNum >= 10 && Math.floor(waveNum / 5) % 2 === 0;

    this.waveBannerText = isBossWave
      ? `第${chineseNum}重 · ${isMirrorBoss ? '九曜星枢' : '玄瓷镇魂'}`
      : `第${chineseNum}重 · 青冥织阵`;
    this.waveBannerSub = isBossWave
      ? 'BOSS APPROACHING · 闭环合阵破其金身'
      : this.mode === 'daily'
      ? `DAILY TRIAL ${this.todayInfo.label} · WAVE ${waveNum}`
      : `WAVE ${waveNum}`;
    this.waveBannerTimer = 2.0;

    if (isBossWave) {
      this.sound.playBossArrival();
      this.fx.addShake(7);
      const bx = (this.arena.left + this.arena.right) * 0.5;
      const by = this.arena.top + this.arena.height * 0.25;
      this.enemies.spawnEnemy('boss', bx, by, waveNum);
      this.bg.spawnRipple(bx, by, 175, 'rgba(199, 59, 43, 0.42)', 2.2);
      this.bg.disturbKoi(bx, by, 220, 1.3);
      this.spawnAtSafePoint('moth', waveNum);
      this.spawnAtSafePoint('moth', waveNum);
      this.spawnAtSafePoint('lantern', waveNum);
      if (waveNum >= 10) {
        this.spawnAtSafePoint('porcelain', waveNum);
      }
      return;
    }

    if (waveNum === 1) {
      const cx = (this.arena.left + this.arena.right) * 0.5;
      const cy = this.arena.top + this.arena.height * 0.34;
      this.enemies.spawnEnemy('moth', cx, cy - 38, 1);
      this.enemies.spawnEnemy('moth', cx - 64, cy + 20, 1);
      this.enemies.spawnEnemy('moth', cx + 64, cy + 20, 1);
      this.enemies.spawnEnemy('moth', cx, cy + 56, 1);
      return;
    }

    if (waveNum === 2) {
      for (let i = 0; i < 4; i++) this.spawnAtSafePoint('moth', 2);
      this.spawnAtSafePoint('lantern', 2);
      this.spawnAtSafePoint('lantern', 2);
      return;
    }

    // 第 3 重起：初阵 + 中段增援小队，保证曲线平滑递增且杜绝同屏过度拥挤
    const mothCount = Math.min(5, 2 + Math.floor(waveNum * 0.35));
    for (let i = 0; i < mothCount; i++) {
      this.spawnAtSafePoint('moth', waveNum);
    }

    const lanternCount = Math.min(2, 1 + Math.floor(waveNum / 5));
    for (let i = 0; i < lanternCount; i++) {
      this.spawnAtSafePoint('lantern', waveNum);
    }

    const porcCount = Math.min(2, 1 + Math.floor((waveNum - 3) / 5));
    for (let i = 0; i < porcCount; i++) {
      this.spawnAtSafePoint('porcelain', waveNum);
    }

    if (waveNum >= 4 && waveNum % 2 === 0) {
      const pt = this.pickSafeSpawnPoint();
      this.enemies.spawnKiteChain(pt.x, pt.y, waveNum, Math.min(5, 4 + Math.floor(waveNum / 8)), this.arena);
    }

    // 配置中段增援小队（奇数高波以龙鸢侧翼突袭替代初阵龙鸢，平滑承压）
    const reinfMoths = Math.min(3, 2 + Math.floor(waveNum / 7));
    for (let i = 0; i < reinfMoths; i++) {
      this.pendingReinforcements.push({ type: 'moth' });
    }
    const reinfLanterns = waveNum >= 8 ? 2 : 1;
    for (let i = 0; i < reinfLanterns; i++) {
      this.pendingReinforcements.push({ type: 'lantern' });
    }
    if (waveNum >= 4) {
      const reinfPorc = waveNum >= 11 ? 2 : 1;
      for (let i = 0; i < reinfPorc; i++) {
        this.pendingReinforcements.push({ type: 'porcelain' });
      }
    }
    if (waveNum >= 7 && waveNum % 2 === 1) {
      this.pendingReinforcements.push({
        type: 'kite_chain',
        count: Math.min(5, 4 + Math.floor(waveNum / 8)),
      });
    }
  }

  spawnReinforcements() {
    if (this.pendingReinforcements.length === 0) return;
    this.reinforcementTriggered = true;
    const batch = this.pendingReinforcements.slice();
    this.pendingReinforcements = [];

    for (let i = 0; i < batch.length; i++) {
      const item = batch[i];
      if (item.type === 'kite_chain') {
        const pt = this.pickSafeSpawnPoint();
        this.enemies.spawnKiteChain(pt.x, pt.y, this.wave, item.count || 4, this.arena);
      } else {
        const pt = this.pickSafeSpawnPoint();
        this.enemies.spawnEnemy(item.type, pt.x, pt.y, this.wave, { spawnTimer: 0.78 });
      }
    }

    this.fx.spawnFloatingText(
      (this.arena.left + this.arena.right) * 0.5,
      this.arena.top + 52,
      '✦ 敌阵增援来袭 ✦',
      PALETTE.vermilion,
      13.5
    );
    this.bg.spawnRipple(
      (this.arena.left + this.arena.right) * 0.5,
      (this.arena.top + this.arena.bottom) * 0.5,
      120,
      'rgba(199, 59, 43, 0.30)',
      1.6
    );
  }

  applyStun(enemy, duration, forceInterruptBoss = false) {
    if (!enemy || enemy.dead) return false;
    if (enemy.type === 'boss') {
      if (forceInterruptBoss && enemy.actionState === 'telegraph_charge') {
        enemy.actionState = 'orbit';
        enemy.actionTimer = 1.15;
        enemy.chargeChainLeft = 0;
        enemy.stunTimer = Math.max(enemy.stunTimer, 0.7);
        enemy.ccImmuneTimer = 2.8;
        this.fx.spawnFloatingText(enemy.x, enemy.y - 46, '合阵破势!', PALETTE.vermilion, 14);
        return true;
      }
      if (enemy.ccImmuneTimer > 0) return false;
      enemy.stunTimer = Math.max(enemy.stunTimer, duration * 0.45);
      enemy.ccImmuneTimer = 2.8;
      return true;
    }
    enemy.stunTimer = Math.max(enemy.stunTimer, duration);
    return true;
  }

  pickSafeSpawnPoint() {
    const pad = 42;
    let best = { x: this.arena.left + this.arena.width * 0.5, y: this.arena.top + 82 };
    for (let tries = 0; tries < 14; tries++) {
      const x = this.arena.left + pad + this.rng() * (this.arena.width - pad * 2);
      const y = this.arena.top + pad + this.rng() * (this.arena.height - pad * 2);
      if (dist(x, y, this.player.x, this.player.y) > 125) {
        best = { x, y };
        break;
      }
    }
    return best;
  }

  spawnAtSafePoint(type, waveNum) {
    const pt = this.pickSafeSpawnPoint();
    return this.enemies.spawnEnemy(type, pt.x, pt.y, waveNum);
  }

  /**
   * 释放所选终极奥义：万弦归宗 / 乾坤收卷 / 太虚墨停
   */
  triggerUltimate() {
    if (this.state !== 'playing' || this.resonance < 100) return false;
    this.resonance = 0;
    this.player.isAiming = false;
    this.player.focusLeft = this.player.focusMax;

    const cx = this.player.x;
    const cy = this.player.y;
    const arenaCx = (this.arena.left + this.arena.right) * 0.5;
    const arenaCy = (this.arena.top + this.arena.bottom) * 0.5;
    const isEmberCrane = !!(this.stats.synergies && this.stats.synergies.ember_cranes);

    if (this.ultimateId === 'qiankun_vortex') {
      // 【乾坤收卷】：聚拢全场敌魅，于画心瞬结巨型八卦绝杀阵！
      this.sound.playUltimateBurst();
      vibrate('heavy');
      this.fx.addHitstop(0.085);
      this.fx.addShake(13);
      this.fx.addSumiePulse(0.09);
      this.fx.spawnPrismWave(arenaCx, arenaCy, Math.max(this.arena.width, this.arena.height) * 0.85);
      this.fx.spawnLotusBurst(arenaCx, arenaCy, 320, 1.05, true);
      this.bg.spawnRipple(arenaCx, arenaCy, 260, 'rgba(37, 107, 99, 0.48)', 2.4);
      this.bg.disturbKoi(arenaCx, arenaCy, 280, 1.6);

      // 清除全部敌弹（避免反弹全屏弹幕直接秒杀头目）
      for (let i = this.enemies.projectiles.length - 1; i >= 0; i--) {
        const p = this.enemies.projectiles[i];
        if (!p.purified) {
          this.fx.spawnBurst(p.x, p.y, 3, {
            colors: [PALETTE.celadon, PALETTE.goldBright],
            speedMax: 90,
            sizeMax: 3.2,
          });
          this.enemies.projectiles.splice(i, 1);
        }
      }

      // 将全场敌魅向画心聚拢
      const gatherR = Math.min(this.arena.width, this.arena.height) * 0.32;
      for (let i = 0; i < this.enemies.enemies.length; i++) {
        const e = this.enemies.enemies[i];
        if (e.dead || e.spawnTimer > 0) continue;
        const dx = arenaCx - e.x;
        const dy = arenaCy - e.y;
        const d = Math.hypot(dx, dy) || 1;
        const pullFrac = e.type === 'boss' ? 0.22 : 0.60;
        if (d > gatherR * 0.45) {
          this.fx.spawnSlashCut((e.x + arenaCx) * 0.5, (e.y + arenaCy) * 0.5, Math.atan2(dy, dx), Math.min(90, d * 0.6), PALETTE.celadon);
          e.x += dx * pullFrac;
          e.y += dy * pullFrac;
        }
        this.applyStun(e, 0.85, true);
      }

      // 构造八卦巨阵直接引爆（标记源自奥义，避免自我无限返还灵华）
      const poly = [];
      const polyR = Math.min(this.arena.width, this.arena.height) * 0.36;
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 - Math.PI / 8;
        poly.push({
          x: arenaCx + Math.cos(a) * polyR,
          y: arenaCy + Math.sin(a) * polyR,
        });
      }
      this.spawnSafeStamp(arenaCx, arenaCy - 54, '收卷', '乾坤聚阵');
      this.triggerClosedLoopSeal(
        {
          polygon: poly,
          area: Math.PI * polyR * polyR * 0.9,
          centroid: { x: arenaCx, y: arenaCy },
          edgeCount: 8,
          intersection: { x: arenaCx, y: arenaCy },
        },
        { fromUltimate: true }
      );
      return true;
    }

    if (this.ultimateId === 'taixu_stop') {
      // 【太虚墨停】：凝滞时间 3.0 秒，丝弦不朽，任意织网并在解冻时齐鸣！
      this.timeStopTimer = this.timeStopMax;
      this.sound.playTimeStop(false);
      vibrate('heavy');
      this.fx.addHitstop(0.06);
      this.fx.addShake(8);
      this.fx.addSumiePulse(0.08);
      this.fx.spawnShockwave(cx, cy, Math.max(this.arena.width, this.arena.height) * 0.85, PALETTE.cobalt, 3.6);
      this.fx.spawnLotusBurst(cx, cy, 260, 0.9, true);
      this.bg.spawnRipple(cx, cy, 240, 'rgba(32, 73, 112, 0.45)', 2.2);
      this.silk.refreshLife(3.2);
      this.spawnSafeStamp(cx, cy - 38, '墨停', '太虚凝滞');
      return true;
    }

    // 默认【万弦归宗】：金莲清弹 + 追敌灵鹤 + 4.2 秒极境连织
    this.overdriveTimer = this.overdriveMax;
    this.sound.playUltimateBurst();
    vibrate('heavy');
    this.fx.addHitstop(0.08);
    this.fx.addShake(12);
    this.fx.addSumiePulse(0.085);
    this.fx.addScreenFlash(0.32, PALETTE.goldBright);

    this.fx.spawnPrismWave(cx, cy, Math.max(this.arena.width, this.arena.height) * 0.88);
    this.fx.spawnLotusBurst(cx, cy, 320, 1.05, true);
    this.bg.spawnRipple(cx, cy, 250, 'rgba(182, 132, 45, 0.45)', 2.4);
    this.bg.disturbKoi(cx, cy, 260, 1.5);
    this.spawnSafeStamp(cx, cy - 38, '万弦', '归宗极境');

    this.silk.refreshLife(3.2);

    // 清弹：湮灭敌方墨珠，不再全屏反射秒杀头目
    for (let i = this.enemies.projectiles.length - 1; i >= 0; i--) {
      const p = this.enemies.projectiles[i];
      if (!p.purified) {
        this.fx.spawnBurst(p.x, p.y, 3, {
          colors: [PALETTE.goldBright, PALETTE.celadonBright],
          speedMax: 100,
          sizeMax: 3.5,
        });
        this.enemies.projectiles.splice(i, 1);
      }
    }

    for (let i = 0; i < this.enemies.enemies.length; i++) {
      const e = this.enemies.enemies[i];
      if (e.dead || e.spawnTimer > 0) continue;
      this.applyStun(e, 1.0, true);
      this.damageEnemy(e, e.type === 'boss' ? 6 : 4, 'ultimate');
    }

    for (let k = 0; k < 4; k++) {
      this.fx.spawnHomingCrane(cx, cy, (k / 4) * Math.PI * 2 + 0.35, 3, isEmberCrane);
    }

    this.fx.spawnBurst(cx, cy, 34, {
      colors: [PALETTE.goldBright, PALETTE.celadonBright, PALETTE.vermilion],
      speedMin: 90,
      speedMax: 340,
      sizeMax: 7,
    });
    return true;
  }

  openUpgradePicker() {
    const pool = UPGRADES.filter((u) => (this.upgradeLevels[u.id] || 0) < u.maxLevel);
    if (pool.length === 0) {
      this.player.hp = this.player.maxHp;
      this.addScore(800, this.player.x, this.player.y - 30);
      this.startWave(this.wave + 1);
      return;
    }

    const shuffled = pool.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      const tmp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = tmp;
    }
    this.upgradeChoices = shuffled.slice(0, 3);
    this.upgradeAnimTime = 0;
    this.fx.stamps = [];
    this.state = 'upgrade';
    this.player.isAiming = false;
    this.sound.playUiTap();
  }

  selectUpgrade(index) {
    const choice = this.upgradeChoices[index];
    if (!choice) return;
    const curLvl = this.upgradeLevels[choice.id] || 0;
    choice.apply(this.stats, this.player);
    this.upgradeLevels[choice.id] = curLvl + 1;
    if (!this.upgradeOrder.includes(choice.id)) {
      this.upgradeOrder.push(choice.id);
    }

    // 检测是否新觉醒「天工合鸣」双秘纹羁绊！
    const activeList = getActiveSynergies(this.upgradeLevels);
    this.activeSynergies = activeList;
    let newlyAwakened = null;
    for (let i = 0; i < activeList.length; i++) {
      const syn = activeList[i];
      if (!this.stats.synergies[syn.id]) {
        this.stats.synergies[syn.id] = true;
        newlyAwakened = syn;
      }
    }

    if (newlyAwakened) {
      this.sound.playSynergyAwaken();
      vibrate('heavy');
      this.fx.spawnSynergyBanner(newlyAwakened.name, newlyAwakened.desc, newlyAwakened.accent);
      this.fx.spawnLotusBurst(this.player.x, this.player.y, 260, 0.95, true);
      this.fx.spawnPrismWave(this.player.x, this.player.y, 210);
      this.spawnSafeStamp(this.player.x, this.player.y - 46, newlyAwakened.name.slice(0, 2), '天工合鸣');
    } else {
      this.sound.playUpgradeSelect();
      vibrate('medium');
      this.spawnSafeStamp(this.player.x, this.player.y - 44, choice.name.slice(0, 2), '秘纹加持');
    }

    this.fx.spawnBurst(this.player.x, this.player.y, 18, {
      colors: [choice.accent, PALETTE.goldBright, PALETTE.ivory],
      speedMax: 240,
      sizeMax: 6,
    });

    this.state = 'playing';
    this.upgradeChoices = [];
    this.startWave(this.wave + 1);
  }

  onPlayPointerDown() {
    if (this.state !== 'playing') return;
    this.sound.unlock();
    this.sound.playAimStart();
    this.player.startAim(this.stats);
  }

  onPlayPointerMove(dx, dy) {
    if (this.state !== 'playing') return;
    this.player.updateAim(dx, dy);
  }

  onPlayPointerUp(cancelled) {
    if (this.state !== 'playing') return;
    const launch = this.player.releaseAim(cancelled);
    if (!launch) return;

    this.dashCount += 1;
    this.slashedThisDash = {};
    this.silk.commitActiveSegment(this.player.x, this.player.y, this.stats, this.overdriveTimer > 0 ? 1.8 : 1);

    this.sound.playDash(launch.power);
    vibrate('light');
    this.bg.spawnRipple(this.player.x, this.player.y, 64, 'rgba(199, 59, 43, 0.30)', 1.4);
    this.bg.disturbKoi(this.player.x, this.player.y, 130, 0.9);
    this.fx.spawnFeather(this.player.x, this.player.y, this.player.angle, 2);
    this.fx.spawnBurst(this.player.x, this.player.y, 8, {
      colors: [PALETTE.ink, PALETTE.vermilion, PALETTE.gold],
      speedMin: 40,
      speedMax: 130,
      sizeMax: 4,
      dirAngle: Math.atan2(-launch.dirY, -launch.dirX),
      spread: 1.1,
    });

    // 「双鹤映月」：冲刺时唤出水中映月对称淡墨影鹤掠击敌魅！
    if (this.stats.shadowCraneLevel > 0) {
      const lvl = this.stats.shadowCraneLevel;
      const arenaCx = (this.arena.left + this.arena.right) * 0.5;
      const arenaCy = (this.arena.top + this.arena.bottom) * 0.5;
      let sx = arenaCx * 2 - this.player.x;
      let sy = arenaCy * 2 - this.player.y;
      let svx = -this.player.vx * 0.92;
      let svy = -this.player.vy * 0.92;
      // 若本体紧贴画心，则改为侧翼并行掠阵
      if (dist(sx, sy, this.player.x, this.player.y) < 52) {
        const perpX = -launch.dirY;
        const perpY = launch.dirX;
        sx = clamp(this.player.x + perpX * 48, this.arena.left + 20, this.arena.right - 20);
        sy = clamp(this.player.y + perpY * 48, this.arena.top + 20, this.arena.bottom - 20);
        svx = this.player.vx * 0.94;
        svy = this.player.vy * 0.94;
      }
      this.fx.spawnShadowCrane(
        sx,
        sy,
        svx,
        svy,
        0.48 + lvl * 0.10,
        1 + lvl,
        20 + lvl * 3,
        lvl >= 2
      );
      this.bg.spawnRipple(sx, sy, 48, 'rgba(37, 107, 99, 0.28)', 1.2);
    }
  }

  update(dtReal) {
    if (this.displayScore < this.score) {
      this.displayScore = Math.min(
        this.score,
        this.displayScore + Math.max(12, Math.ceil((this.score - this.displayScore) * dtReal * 10))
      );
    }

    if (this.state === 'upgrade') {
      this.upgradeAnimTime += dtReal;
      this.bg.update(dtReal * 0.35, this.flowIntensity * 0.5);
      return;
    }

    // 标题画卷：灵梭按解析切向优雅八字盘旋
    if (this.state === 'title' || this.state === 'guide') {
      this.titleTime += dtReal;
      this.titlePulseTimer += dtReal;
      this.bg.update(dtReal, 0.22);
      const cx = (this.arena.left + this.arena.right) * 0.5;
      const cy = this.arena.top + this.arena.height * 0.45;
      const rx = Math.min(112, this.arena.width * 0.31);
      const ry = 46;
      const nx = cx + Math.sin(this.titleTime * 0.85) * rx;
      const ny = cy + Math.sin(this.titleTime * 1.7) * ry;
      const dvx = Math.cos(this.titleTime * 0.85) * 0.85 * rx;
      const dvy = Math.cos(this.titleTime * 1.7) * 1.7 * ry;
      this.player.angle = Math.atan2(dvy, dvx);
      this.player.x = nx;
      this.player.y = ny;
      this.player.wingPhase += dtReal * 6;
      this.player.trail.push({ x: nx, y: ny, angle: this.player.angle, dashing: false });
      if (this.player.trail.length > 15) this.player.trail.shift();
      this.player.updateRibbons(dtReal);

      this.titleSilkPath.push({ x: nx, y: ny });
      if (this.titleSilkPath.length > 96) this.titleSilkPath.shift();
      if (this.titlePulseTimer >= 3.65) {
        this.titlePulseTimer = 0;
        this.bg.spawnRipple(cx, cy, 92, 'rgba(199, 59, 43, 0.24)', 1.2);
      }
      return;
    }

    if (this.state !== 'playing') {
      this.bg.update(dtReal * 0.35, this.flowIntensity * 0.5);
      return;
    }

    if (this.fx.hitstopTimer > 0) {
      this.fx.hitstopTimer = Math.max(0, this.fx.hitstopTimer - dtReal);
      this.fx.update(dtReal * 0.15, null, null, null, this.arena);
      return;
    }

    this.player.updateFocus(dtReal, this.stats);
    const bulletActive = this.player.isBulletTimeActive();
    const targetBulletAlpha = bulletActive ? 1 : 0;
    this.bulletTimeAlpha += (targetBulletAlpha - this.bulletTimeAlpha) * Math.min(1, dtReal * 12);

    // 「太虚墨停」时间凝滞计时与解冻齐鸣
    const wasTimeStopped = this.timeStopTimer > 0;
    if (this.timeStopTimer > 0) {
      this.timeStopTimer = Math.max(0, this.timeStopTimer - dtReal);
      if (this.timeStopTimer === 0 && wasTimeStopped) {
        this.onTimeStopRelease();
      }
    }
    const timeStopActive = this.timeStopTimer > 0;
    const targetStopAlpha = timeStopActive ? 1 : 0;
    this.timeStopAlpha += (targetStopAlpha - this.timeStopAlpha) * Math.min(1, dtReal * 10);

    const timeScale = bulletActive ? this.stats.bulletTimeScale : 1.0;
    const dt = dtReal * timeScale;

    if (this.sonicWaveCooldown > 0) {
      this.sonicWaveCooldown = Math.max(0, this.sonicWaveCooldown - dtReal);
    }
    if (this.overdriveCraneCd > 0) {
      this.overdriveCraneCd = Math.max(0, this.overdriveCraneCd - dtReal);
    }
    if (this.waveBannerTimer > 0) {
      this.waveBannerTimer = Math.max(0, this.waveBannerTimer - dtReal);
    }
    if (this.overdriveTimer > 0) {
      this.overdriveTimer = Math.max(0, this.overdriveTimer - dtReal);
    }

    // 波次中段增援触发
    this.waveElapsed += timeStopActive ? 0 : dt;
    if (
      !this.reinforcementTriggered &&
      this.pendingReinforcements.length > 0 &&
      (this.enemies.countRequiredEnemies() <= 3 || this.waveElapsed >= 8.5)
    ) {
      this.spawnReinforcements();
    }

    // 奇遇：第 4 重起偶数波次中段按概率降临「祥瑞金灯」
    if (
      this.willSpawnBonusThisWave &&
      !this.bonusSpawnedThisWave &&
      this.waveElapsed >= 4.2 &&
      this.enemies.countRequiredEnemies() > 0
    ) {
      this.bonusSpawnedThisWave = true;
      const fromLeft = this.rng() > 0.5;
      const bx = fromLeft ? this.arena.left + 26 : this.arena.right - 26;
      const by = this.arena.top + 80 + this.rng() * (this.arena.height - 180);
      this.enemies.spawnEnemy('bonus_lantern', bx, by, this.wave, {
        angle: fromLeft ? 0.15 : Math.PI - 0.15,
      });
      this.fx.spawnFloatingText(
        (this.arena.left + this.arena.right) * 0.5,
        this.arena.top + 48,
        '✦ 祥瑞金灯现世 · 斩破赐福 ✦',
        PALETTE.vermilion,
        13
      );
      this.bg.spawnRipple(bx, by, 85, 'rgba(182, 132, 45, 0.42)', 1.6);
    }

    if (this.combo > 0 && !timeStopActive) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.combo = 0;
        this.comboTimer = 0;
      }
    }
    const targetFlow = this.combo >= 5 ? 1 : this.combo >= 3 ? 0.5 : 0;
    this.flowIntensity += (targetFlow - this.flowIntensity) * Math.min(1, dtReal * 3.5);

    this.bg.update(timeStopActive ? dt * 0.12 : dt, this.flowIntensity);
    this.silk.update(dt, this.overdriveTimer > 0, this.fx, this.stats, timeStopActive);

    // 玩家在「太虚墨停」期间保持畅快满速飞行！
    const playerDt = timeStopActive ? dtReal : dt;

    this.player.updatePhysics(playerDt, this.arena, this.stats, {
      onDashTrailStep: (px, py, ang) => {
        this.fx.spawnFeather(px, py, ang, 1);
        this.bg.disturbKoi(px, py, 95, 0.65);
      },
      onRicochet: (px, py, hitX, hitY, bounceCount) => {
        this.silk.commitActiveSegment(px, py, this.stats, this.overdriveTimer > 0 ? 1.8 : 1);
        this.sound.playRicochet();
        vibrate('light');
        this.bg.spawnRipple(hitX, hitY, 76, 'rgba(37, 107, 99, 0.38)', 1.6);
        this.bg.disturbKoi(hitX, hitY, 125, 0.9);
        this.fx.spawnBurst(hitX, hitY, 11, {
          colors: [PALETTE.ink, PALETTE.gold, PALETTE.vermilion],
          speedMax: 190,
          sizeMax: 4.6,
        });
        this.fx.spawnFeather(px, py, this.player.angle, 1);

        if (bounceCount >= 2) {
          this.addScore(120, px, py - 20);
          this.fx.spawnFloatingText(px, py - 34, '折返巧技', PALETTE.celadon, 12.5);
          this.resonance = Math.min(100, this.resonance + 3);
        }

        // 极境强化：撞壁折返放飞一只追敌折纸鹤（带短暂内置冷却防连刷）
        if (this.overdriveTimer > 0 && this.overdriveCraneCd <= 0) {
          this.overdriveCraneCd = 0.35;
          const isEmber = !!(this.stats.synergies && this.stats.synergies.ember_cranes);
          this.fx.spawnHomingCrane(px, py, this.player.angle, 2, isEmber);
        }

        // 「五音震弦」进阶：撞壁同步激荡五声墨波
        if (this.stats.sonicStringLevel >= 2) {
          this.triggerSonicStringWave(px, py, 160);
        }

        // 「回风折翼」与【流光破镜】：向前挥出飞驰月牙墨刃波！
        if (this.stats.ricochetWaveLevel > 0) {
          const arcR = (38 + this.stats.ricochetWaveLevel * 5) * this.stats.slashRadiusMul;
          const canDeflect = !!(this.stats.synergies && this.stats.synergies.crescent_mirror);
          this.fx.spawnCrescentWave(
            px,
            py,
            this.player.angle,
            2 + this.stats.ricochetWaveLevel,
            arcR,
            canDeflect
          );
          this.fx.spawnSlashArc(px, py, this.player.angle, arcR * 0.9, canDeflect ? PALETTE.cobalt : PALETTE.ink);
        }
      },
      onSubStep: (prevX, prevY, currX, currY) => {
        if (this.player.isDashing) {
          const loop = this.silk.advanceAndCheckLoop(prevX, prevY, currX, currY, this.stats);
          if (loop) {
            this.triggerClosedLoopSeal(loop);
          }
          this.checkPlayerDashSlashes();
        }
      },
      onDashEnd: (px, py) => {
        // 极境期间磁吸合阵容错半径适度放宽（34px vs 22px）
        const snapR = this.overdriveTimer > 0 ? 34 : 22;
        const snapped = this.silk.trySnapCloseLoop(px, py, snapR);
        if (snapped) {
          this.triggerClosedLoopSeal(snapped);
        } else {
          this.silk.commitActiveSegment(px, py, this.stats, this.overdriveTimer > 0 ? 1.5 : 1);
        }
      },
    });

    if (!this.player.isDashing && !timeStopActive) {
      this.checkNonDashPlayerCollision();
    }

    // 更新「墨池留韵」水墨残阵 / 【冰川墨卷】哥窑寒池
    this.updateInkPools(timeStopActive ? dt * 0.25 : dt);

    const bulletFreeze = bulletActive && !!this.stats.chronoFreezeBullets;

    this.enemies.update(
      dt,
      this.player,
      this.arena,
      this.silk,
      this.stats,
      {
        onStringPluck: (segLen, midX, midY) => {
          this.sound.playStringPluck(segLen);
          if (this.stats.sonicStringLevel > 0) {
            this.triggerSonicStringWave(midX, midY, segLen);
          }
        },
        onThunderWebStrike: (enemy, hx, hy) => {
          this.fx.spawnLightning(hx, hy, enemy.x, enemy.y, PALETTE.celadonBright);
          this.sound.playStringPluck(95);
          this.applyStun(enemy, 0.25);
          this.damageEnemy(enemy, 2, 'lightning');
        },
        onFrostShatter: (enemy) => {
          this.triggerFrostShatter(enemy);
        },
        onBurnTick: (enemy, dmg) => {
          this.damageEnemy(enemy, dmg, 'burn');
          this.fx.spawnBurst(enemy.x, enemy.y, 4, {
            colors: [PALETTE.vermilion, PALETTE.gold],
            speedMax: 90,
            sizeMax: 3.5,
            shape: 'ember',
          });
        },
        onProjectileDeflected: (hx, hy, segLen, midX, midY) => {
          this.sound.playStringPluck(segLen);
          vibrate('light');
          this.resonance = Math.min(100, this.resonance + 4);
          this.bg.spawnRipple(hx, hy, 52, 'rgba(37, 107, 99, 0.42)', 1.5);
          this.fx.spawnBurst(hx, hy, 9, {
            colors: [PALETTE.celadon, PALETTE.gold, PALETTE.ink],
            speedMax: 165,
            sizeMax: 4,
          });
          this.fx.spawnFloatingText(hx, hy - 14, '弹反!', PALETTE.celadon, 13.5);
          if (this.stats.sonicStringLevel > 0) {
            this.triggerSonicStringWave(midX != null ? midX : hx, midY != null ? midY : hy, segLen);
          }
        },
        onPurifiedHit: (enemy, proj) => {
          this.damageEnemy(enemy, proj.damage, 'reflect');
          this.fx.spawnBurst(proj.x, proj.y, 10, {
            colors: [PALETTE.celadon, PALETTE.gold, PALETTE.ink],
            speedMax: 170,
          });
        },
        onBossPulse: (bx, by) => {
          this.bg.spawnRipple(bx, by, 145, 'rgba(199, 59, 43, 0.36)', 1.8);
        },
        onBossEnrage: (boss) => {
          this.sound.playBossArrival();
          this.fx.addShake(9);
          this.fx.addSumiePulse(0.08);
          this.fx.addScreenFlash(0.14, PALETTE.vermilion);
          this.spawnSafeStamp(boss.x, boss.y - 46, '狂澜', '头目二阶段');
        },
        onBossSummon: (bx, by, enraged) => {
          this.spawnAtSafePoint('moth', this.wave);
          if (enraged) {
            this.spawnAtSafePoint(this.rng() > 0.45 ? 'lantern' : 'porcelain', this.wave);
          } else {
            this.spawnAtSafePoint('moth', this.wave);
          }
        },
        onGraze: (gx, gy) => {
          this.sound.playOrbPickup();
          this.addScore(150, gx, gy - 18);
          this.fx.spawnFloatingText(gx, gy - 32, '穿针!', PALETTE.celadon, 13.5);
          this.resonance = Math.min(100, this.resonance + 6);
        },
        onPlayerHit: (hx, hy) => {
          this.handlePlayerDamaged(hx, hy);
        },
      },
      timeStopActive,
      bulletFreeze
    );

    this.fx.update(
      playerDt,
      this.enemies.enemies,
      {
        onCraneHit: (target, crane) => {
          this.damageEnemy(target, crane.damage, 'crane');
          this.sound.playSlash(Math.max(1, this.combo));
          // 【火鹤燎原】：朱砂火鹤命中引爆灼热墨火环
          if (crane.isEmber) {
            this.fx.spawnShockwave(crane.x, crane.y, 56, PALETTE.vermilion, 2.6);
            this.fx.spawnInkStain(crane.x, crane.y, 24, PALETTE.vermilion, 3.0);
            this.damageEnemiesInRadius(crane.x, crane.y, 56, 2, 'ember_crane', target.id);
          }
        },
        onOrbPickup: (orbVal) => {
          this.sound.playOrbPickup();
          this.resonance = Math.min(100, this.resonance + orbVal);
        },
        onWaveHit: (target, wave) => {
          this.fx.spawnSlashCut(target.x, target.y, wave.angle, 48, wave.canDeflect ? PALETTE.cobalt : PALETTE.ink);
          this.damageEnemy(target, wave.damage, 'ricochet');
        },
        onWaveDeflect: (wave) => {
          // 【流光破镜】：月牙墨刃波沿途斩净敌弹反手化作追敌青玉！
          for (let j = 0; j < this.enemies.projectiles.length; j++) {
            const p = this.enemies.projectiles[j];
            if (p.purified) continue;
            if (dist(p.x, p.y, wave.x, wave.y) <= wave.radius * 0.85 + p.radius) {
              p.purified = true;
              p.vx = Math.cos(wave.angle) * 310;
              p.vy = Math.sin(wave.angle) * 310;
              p.life = 0;
              p.damage = 2;
              this.sound.playOrbPickup();
              this.fx.spawnBurst(p.x, p.y, 6, {
                colors: [PALETTE.celadon, PALETTE.goldBright],
                speedMax: 130,
                sizeMax: 3.8,
              });
            }
          }
        },
        onShadowHit: (target, sc) => {
          this.fx.spawnSlashCut(target.x, target.y, sc.angle, 46, PALETTE.celadon);
          this.damageEnemy(target, sc.damage, 'shadow');
        },
      },
      this.player,
      this.arena
    );

    if (
      this.enemies.countRequiredEnemies() === 0 &&
      this.pendingReinforcements.length === 0 &&
      this.state === 'playing'
    ) {
      this.waveClearDelay += dtReal;
      if (this.waveClearDelay >= 0.78) {
        this.waveClearDelay = 0;
        if (this.wave % 2 === 0 || this.wave % 5 === 0) {
          if (this.wave % 5 === 0 && this.player.hp < this.player.maxHp) {
            this.player.hp += 1;
          }
          this.openUpgradePicker();
        } else {
          this.startWave(this.wave + 1);
        }
      }
    } else {
      this.waveClearDelay = 0;
    }
  }

  onTimeStopRelease() {
    this.sound.playTimeStop(true);
    this.silk.pluckAll(220);
    this.fx.addShake(7);
    const cx = (this.arena.left + this.arena.right) * 0.5;
    const cy = (this.arena.top + this.arena.bottom) * 0.5;
    this.fx.spawnPrismWave(cx, cy, Math.max(this.arena.width, this.arena.height) * 0.72);
    // 解冻齐鸣：每段绷紧的丝弦向周遭震出清音余波
    for (let i = 0; i < this.silk.segments.length; i++) {
      const s = this.silk.segments[i];
      const mx = (s.x1 + s.x2) * 0.5;
      const my = (s.y1 + s.y2) * 0.5;
      this.fx.spawnSonicRing(mx, my, 78, PALETTE.cobalt);
      this.damageEnemiesInRadius(mx, my, 78, 2, 'sonic');
    }
  }

  updateInkPools(dt) {
    for (let i = this.fx.inkPools.length - 1; i >= 0; i--) {
      const pool = this.fx.inkPools[i];
      pool.life += dt;
      if (pool.life >= pool.duration) {
        this.fx.inkPools.splice(i, 1);
        continue;
      }

      pool.tickTimer -= dt;
      pool.pulseTimer -= dt;

      // 持续减速与 2 阶以上微弱牵引
      for (let j = 0; j < this.enemies.enemies.length; j++) {
        const e = this.enemies.enemies[j];
        if (e.dead || e.spawnTimer > 0) continue;
        if (pointInPolygon(e.x, e.y, pool.polygon, e.radius * 0.5)) {
          e.poolSlowTimer = 0.25;
        } else if (pool.level >= 2 && e.type !== 'boss') {
          const d = dist(e.x, e.y, pool.centroid.x, pool.centroid.y);
          if (d < pool.radius + 40 && d > 12) {
            const pull = (pool.isGlacier ? 34 : 24) * dt;
            e.x += ((pool.centroid.x - e.x) / d) * pull;
            e.y += ((pool.centroid.y - e.y) / d) * pull;
          }
        }
      }

      // 周期性墨蚀 & 冰川冻结（带冷却防无限连冻）& 消解敌弹
      if (pool.tickTimer <= 0) {
        pool.tickTimer = 0.78;
        for (let j = 0; j < this.enemies.enemies.length; j++) {
          const e = this.enemies.enemies[j];
          if (e.dead || e.spawnTimer > 0) continue;
          if (pointInPolygon(e.x, e.y, pool.polygon, e.radius * 0.6)) {
            this.damageEnemy(e, pool.level, 'ink_pool');
            if (pool.isGlacier && e.frostTimer <= 0 && e.poolFrostCd <= 0) {
              e.poolFrostCd = 2.2;
              this.applyFrostCrackle(e, Math.max(1, this.stats.frostCrackLevel));
            }
          }
        }
        for (let pIdx = this.enemies.projectiles.length - 1; pIdx >= 0; pIdx--) {
          const p = this.enemies.projectiles[pIdx];
          if (!p.purified && pointInPolygon(p.x, p.y, pool.polygon, 6)) {
            this.fx.spawnBurst(p.x, p.y, 2, {
              colors: [PALETTE.ink, PALETTE.celadon],
              speedMax: 60,
              sizeMax: 2.5,
              shape: 'ink',
            });
            this.enemies.projectiles.splice(pIdx, 1);
          }
        }
      }

      if (pool.pulseTimer <= 0) {
        pool.pulseTimer = 1.1;
        this.bg.spawnRipple(
          pool.centroid.x,
          pool.centroid.y,
          pool.radius * 0.9,
          pool.isGlacier ? 'rgba(36, 102, 116, 0.28)' : 'rgba(26, 36, 43, 0.20)',
          1.2
        );
      }
    }
  }

  triggerSonicStringWave(x, y, segLen = 140) {
    if (this.sonicWaveCooldown > 0) return;
    this.sonicWaveCooldown = 0.42;
    const lvl = this.stats.sonicStringLevel || 1;
    const r = 68 + lvl * 16 + Math.min(20, segLen * 0.08);
    const dmg = lvl;
    this.sound.playSonicWave(segLen);
    this.fx.spawnSonicRing(x, y, r, PALETTE.goldBright);
    this.bg.spawnRipple(x, y, r * 0.9, 'rgba(182, 132, 45, 0.34)', 1.5);
    this.bg.disturbKoi(x, y, r, 0.8);

    for (let i = 0; i < this.enemies.enemies.length; i++) {
      const e = this.enemies.enemies[i];
      if (e.dead || e.spawnTimer > 0) continue;
      const d = dist(e.x, e.y, x, y);
      if (d <= r + e.radius) {
        if (e.type !== 'boss' && d > 1) {
          const n = normalize(e.x - x, e.y - y);
          e.vx += n.x * 135;
          e.vy += n.y * 135;
        }
        this.damageEnemy(e, dmg, 'sonic');
      }
    }
  }

  applyFrostCrackle(enemy, level = 1, isChain = false) {
    if (!enemy || enemy.dead) return;
    if (enemy.type === 'boss') {
      if (enemy.ccImmuneTimer > 0) return;
      enemy.frostTimer = Math.max(enemy.frostTimer, 0.55);
      enemy.frostLevel = Math.max(enemy.frostLevel || 0, level);
      enemy.ccImmuneTimer = 2.8;
    } else {
      enemy.frostTimer = Math.max(enemy.frostTimer, 1.0);
      enemy.frostLevel = Math.max(enemy.frostLevel || 0, level);
      enemy.isChainFrost = isChain;
    }
    this.fx.spawnCrackleNet(enemy.x, enemy.y, 34 + level * 10, true, 1.5);
  }

  triggerFrostShatter(enemy) {
    const lvl = Math.max(1, enemy.frostLevel || this.stats.frostCrackLevel || 1);
    const shatterR = 62 + lvl * 12;
    const primaryDmg = 2 + lvl;
    const splashDmg = 1 + lvl;
    const wasChain = !!enemy.isChainFrost;
    enemy.frostTimer = 0;
    enemy.isChainFrost = false;

    this.sound.playCrackleShatter();
    this.fx.spawnCrackleNet(enemy.x, enemy.y, shatterR, true, 2.2);
    this.fx.spawnShockwave(enemy.x, enemy.y, shatterR, '#246674', 2.4);
    this.fx.spawnBurst(enemy.x, enemy.y, 12, {
      colors: ['#246674', PALETTE.celadonBright, PALETTE.goldBright, PALETTE.paperLight],
      speedMin: 70,
      speedMax: 220,
      sizeMax: 5.5,
      shape: 'shard',
    });

    for (let i = 0; i < this.enemies.enemies.length; i++) {
      const other = this.enemies.enemies[i];
      if (other.dead || other.spawnTimer > 0) continue;
      if (dist(other.x, other.y, enemy.x, enemy.y) <= shatterR + other.radius) {
        this.damageEnemy(other, other.id === enemy.id ? primaryDmg : splashDmg, 'frost');
        if (!wasChain && lvl >= 2 && other.id !== enemy.id && !other.dead && other.frostTimer <= 0) {
          this.applyFrostCrackle(other, 1, true);
        }
      }
    }
  }

  checkPlayerDashSlashes() {
    const slashBonus = 10 * this.stats.slashRadiusMul;
    for (let i = 0; i < this.enemies.enemies.length; i++) {
      const e = this.enemies.enemies[i];
      if (e.dead || e.spawnTimer > 0) continue;
      if (this.slashedThisDash[e.id]) continue;

      const d = dist(this.player.x, this.player.y, e.x, e.y);
      if (d <= this.player.radius + e.radius + slashBonus) {
        // 头目霸体冲锋期间不可硬穿白嫖，强撞将直接受伤击退！
        if (e.type === 'boss' && e.actionState === 'charging') {
          this.slashedThisDash[e.id] = true;
          this.fx.spawnFloatingText(e.x, e.y - 32, '霸体冲锋 · 避其锋芒!', PALETTE.vermilion, 13);
          this.handlePlayerDamaged(e.x, e.y);
          break;
        }

        this.slashedThisDash[e.id] = true;

        if (this.enemies.isFrontShieldBlocked(e, this.player.x, this.player.y)) {
          const n = normalize(this.player.x - e.x, this.player.y - e.y);
          const spd = Math.max(360, Math.hypot(this.player.vx, this.player.vy) * 0.78);
          this.player.vx = n.x * spd;
          this.player.vy = n.y * spd;
          this.player.angle = Math.atan2(this.player.vy, this.player.vx);
          this.silk.commitActiveSegment(this.player.x, this.player.y, this.stats);

          this.sound.playArmorClang();
          vibrate('medium');
          this.fx.addShake(5);
          this.fx.spawnBurst((this.player.x + e.x) * 0.5, (this.player.y + e.y) * 0.5, 10, {
            colors: [PALETTE.celadon, PALETTE.cobalt, PALETTE.gold],
            speedMax: 210,
            shape: 'shard',
          });
          this.fx.spawnFloatingText(e.x, e.y - 24, '瓷盾格挡 · 织阵可破', PALETTE.celadon, 12.5);
          continue;
        }

        this.fx.spawnSlashArc(e.x, e.y, this.player.angle, 38 * this.stats.slashRadiusMul, PALETTE.ink);
        this.fx.spawnSlashCut(e.x, e.y, this.player.angle, 56, PALETTE.ink);
        this.damageEnemy(e, this.stats.slashDamage, 'slash');
      }
    }
  }

  checkNonDashPlayerCollision() {
    if (this.player.invulnTimer > 0) return;
    for (let i = 0; i < this.enemies.enemies.length; i++) {
      const e = this.enemies.enemies[i];
      if (e.dead || e.spawnTimer > 0 || e.isBonus) continue;
      if (dist(this.player.x, this.player.y, e.x, e.y) <= this.player.radius + e.radius - 4) {
        this.handlePlayerDamaged(e.x, e.y);
        break;
      }
    }
  }

  handlePlayerDamaged(sourceX, sourceY) {
    const bonusInvuln = this.stats.lotusTaken > 1 ? (this.stats.lotusTaken - 1) * 0.18 : 0;
    if (!this.player.takeDamage(bonusInvuln)) return;
    this.player.isDashing = false;
    this.player.dashTimer = 0;
    this.sound.playDamage();
    vibrate('heavy');
    this.fx.addHitstop(0.065);
    this.fx.addShake(11);
    this.fx.addScreenFlash(0.28, PALETTE.vermilion);
    this.combo = 0;
    this.comboTimer = 0;

    const pushR = 92 + (this.stats.lotusTaken || 0) * 25;
    this.fx.spawnShockwave(this.player.x, this.player.y, pushR, PALETTE.celadonBright, 3.6);
    this.bg.spawnRipple(this.player.x, this.player.y, pushR + 30, 'rgba(228, 87, 53, 0.5)', 2.2);

    for (let i = this.enemies.projectiles.length - 1; i >= 0; i--) {
      const p = this.enemies.projectiles[i];
      if (!p.purified && dist(p.x, p.y, this.player.x, this.player.y) <= pushR) {
        this.enemies.projectiles.splice(i, 1);
      }
    }
    for (let i = 0; i < this.enemies.enemies.length; i++) {
      const e = this.enemies.enemies[i];
      const d = dist(e.x, e.y, this.player.x, this.player.y);
      if (d > 1 && d <= pushR && e.type !== 'boss') {
        const n = normalize(e.x - this.player.x, e.y - this.player.y);
        e.vx += n.x * 200;
        e.vy += n.y * 200;
        this.applyStun(e, 0.45);
      }
    }

    const away = normalize(this.player.x - sourceX, this.player.y - sourceY);
    this.player.vx = away.x * 220;
    this.player.vy = away.y * 220;

    if (this.player.hp <= 0) {
      this.persistRecords();
      this.state = 'gameover';
      this.player.isAiming = false;
    }
  }

  triggerClosedLoopSeal(loop, options = {}) {
    const fromUltimate = !!(options && options.fromUltimate);
    const { polygon, area, centroid, edgeCount } = loop;
    const trapped = [];
    const outside = [];

    for (let i = 0; i < this.enemies.enemies.length; i++) {
      const e = this.enemies.enemies[i];
      if (e.dead || e.spawnTimer > 0) continue;
      if (pointInPolygon(e.x, e.y, polygon, e.radius * 0.8)) {
        trapped.push(e);
      } else if (e.type !== 'boss' && pointInPolygon(e.x, e.y, polygon, e.radius + 8)) {
        // 适度边缘磁吸容错（避免过分吸怪）
        const pull = normalize(centroid.x - e.x, centroid.y - e.y);
        e.x += pull.x * 10;
        e.y += pull.y * 10;
        trapped.push(e);
      } else {
        outside.push(e);
      }
    }

    let clearedProjectiles = 0;
    for (let i = this.enemies.projectiles.length - 1; i >= 0; i--) {
      const p = this.enemies.projectiles[i];
      if (!p.purified && pointInPolygon(p.x, p.y, polygon, 12)) {
        p.purified = true;
        p.vx = -p.vx * 1.35;
        p.vy = -p.vy * 1.35;
        p.life = 0;
        p.damage = 2;
        clearedProjectiles++;
      }
    }

    const isEmpty = trapped.length === 0;
    const estRad = clamp(Math.sqrt(area / Math.PI), 48, 155);
    this.silk.addSealEffect(polygon, centroid, trapped.length, isEmpty);
    this.sound.playSealDetonate(trapped.length);
    this.bg.spawnRipple(
      centroid.x,
      centroid.y,
      clamp(Math.sqrt(area) * 1.1, 110, 260),
      isEmpty ? 'rgba(37, 107, 99, 0.42)' : 'rgba(199, 59, 43, 0.45)',
      2.2
    );
    this.bg.disturbKoi(centroid.x, centroid.y, 210, isEmpty ? 0.9 : 1.45);
    this.fx.spawnInkStain(
      centroid.x,
      centroid.y,
      clamp(estRad * 0.62, 32, 78),
      isEmpty ? PALETTE.celadon : PALETTE.ink,
      4.8
    );

    // 「墨池留韵」/【冰川墨卷】：在宣纸面留下水墨残阵
    if (this.stats.inkPoolLevel > 0) {
      this.fx.spawnInkPool(
        polygon,
        centroid,
        estRad,
        2.8 + this.stats.inkPoolLevel * 0.7,
        this.stats.inkPoolLevel,
        !!(this.stats.synergies && this.stats.synergies.glacier_scroll)
      );
    }

    if (isEmpty) {
      if (!fromUltimate) {
        this.resonance = Math.min(100, this.resonance + 3 + clearedProjectiles * 2);
      }
      this.fx.spawnFloatingText(
        centroid.x,
        centroid.y,
        clearedProjectiles > 0 ? `空阵清波 +${clearedProjectiles * 80}` : '空阵清波',
        PALETTE.celadon,
        14
      );
      if (clearedProjectiles > 0) {
        this.addScore(clearedProjectiles * 80, centroid.x, centroid.y - 18);
      }
      return;
    }

    this.sealsTriggered += 1;
    if (trapped.length > this.maxSealKills) {
      this.maxSealKills = trapped.length;
    }
    if (!fromUltimate) {
      this.resonance = Math.min(100, this.resonance + 5 + trapped.length * 2.5);
    }

    vibrate('heavy');
    this.fx.addHitstop(trapped.length >= 3 ? 0.075 : 0.048);
    this.fx.addShake(Math.min(14, 5 + trapped.length * 2.2));
    this.fx.addScreenFlash(trapped.length >= 3 ? 0.16 : 0.10, PALETTE.gold);
    if (trapped.length >= 3) {
      this.fx.addSumiePulse(0.085); // 「水墨留白一瞬」版画高光定格
    }

    if (trapped.length >= 2) {
      this.fx.spawnPrismWave(centroid.x, centroid.y, 145 + trapped.length * 24);
      this.fx.spawnLotusBurst(centroid.x, centroid.y, 185 + trapped.length * 26, 0.88, trapped.length >= 3);
    } else {
      this.fx.spawnShockwave(centroid.x, centroid.y, 130, PALETTE.vermilion, 3.0);
    }

    // 第 1 拍：每只被困敌魅身上同时落下「交叉枯笔斩」
    const edgeBonus = Math.min(fromUltimate ? 2 : 4, Math.max(0, edgeCount - 3)) * 0.14;
    const sealDmg = Math.round(8 * this.stats.sealDamageMul * (1 + edgeBonus));
    const dmgSource = fromUltimate ? 'ultimate' : 'seal';
    for (let i = 0; i < trapped.length; i++) {
      const e = trapped[i];
      this.fx.spawnCrossCut(e.x, e.y, 56);
      if (e.type === 'boss') {
        this.applyStun(e, 0.75, true);
      }
      this.damageEnemy(e, e.type === 'boss' ? Math.round(sealDmg * 1.15) : sealDmg, dmgSource);
      if (!e.dead && this.stats.frostCrackLevel > 0) {
        this.applyFrostCrackle(e, this.stats.frostCrackLevel);
      }
    }

    // 「哥窑开片」：在阵心与阵缘蔓生金丝铁线冰裂纹，冻结附近外圈敌魅
    if (this.stats.frostCrackLevel > 0) {
      const frostR = estRad + 46 + this.stats.frostCrackLevel * 14;
      this.fx.spawnCrackleNet(centroid.x, centroid.y, frostR * 0.85, true, 2.4);
      this.sound.playCrackleShatter();
      for (let i = 0; i < outside.length; i++) {
        const oe = outside[i];
        if (!oe.dead && dist(oe.x, oe.y, centroid.x, centroid.y) <= frostR) {
          this.applyFrostCrackle(oe, this.stats.frostCrackLevel);
        }
      }
    }

    const loopBonus = Math.round(
      (160 * trapped.length * trapped.length + Math.min(400, area * 0.012)) * this.stats.scoreMul
    );
    this.addScore(loopBonus, centroid.x, centroid.y + 30);

    const stampTitle =
      trapped.length >= 5
        ? '无双'
        : trapped.length >= 3
        ? '乾坤'
        : edgeCount >= 5
        ? '天工'
        : '合阵';
    this.spawnSafeStamp(centroid.x, centroid.y - 4, stampTitle, `围斩 ×${trapped.length}`);

    this.fx.spawnBurst(centroid.x, centroid.y, 16 + trapped.length * 5, {
      colors: [PALETTE.ink, PALETTE.vermilion, PALETTE.gold, PALETTE.celadon],
      speedMin: 80,
      speedMax: 290,
      sizeMax: 6.5,
      shape: 'diamond',
    });

    if (this.stats.sealLightningCount > 0 && outside.length > 0) {
      const sorted = outside
        .slice()
        .sort((a, b) => dist(a.x, a.y, centroid.x, centroid.y) - dist(b.x, b.y, centroid.x, centroid.y));
      const strikeCount = Math.min(this.stats.sealLightningCount, sorted.length);
      const lightningDmg = 2 + (this.stats.thunderLevel || 1);
      let fromX = centroid.x;
      let fromY = centroid.y;
      for (let k = 0; k < strikeCount; k++) {
        const target = sorted[k];
        this.fx.spawnLightning(fromX, fromY, target.x, target.y, PALETTE.celadonBright);
        this.applyStun(target, 0.35);
        this.damageEnemy(target, lightningDmg, fromUltimate ? 'ultimate' : 'lightning');
        fromX = target.x;
        fromY = target.y;
      }
    }

    if (this.stats.sealCranes > 0) {
      const isEmber = !!(this.stats.synergies && this.stats.synergies.ember_cranes);
      const craneDmg = 2 + (this.stats.craneLevel || 1);
      for (let k = 0; k < this.stats.sealCranes; k++) {
        const ang = (k / this.stats.sealCranes) * Math.PI * 2 + Math.random() * 0.4;
        this.fx.spawnHomingCrane(centroid.x, centroid.y, ang, craneDmg, isEmber);
      }
    }

    this.player.focusLeft = Math.min(this.player.focusMax, this.player.focusLeft + 0.45);
  }

  damageEnemiesInRadius(x, y, radius, damage, source, skipId = null) {
    for (let i = 0; i < this.enemies.enemies.length; i++) {
      const e = this.enemies.enemies[i];
      if (e.dead || e.spawnTimer > 0 || e.id === skipId) continue;
      if (dist(x, y, e.x, e.y) <= radius + e.radius) {
        this.damageEnemy(e, damage, source);
      }
    }
  }

  damageEnemy(e, amount, source = 'slash') {
    if (e.dead) return false;
    e.hp -= amount;
    e.hitFlash = 0.14;

    if (e.hp > 0) {
      if (source === 'slash') {
        this.sound.playSlash(Math.max(1, this.combo + 1));
        vibrate('light');
        this.fx.spawnBurst(e.x, e.y, 7, {
          colors: [PALETTE.goldBright, PALETTE.ivory],
          speedMax: 160,
          shape: 'shard',
        });
      }
      return false;
    }

    e.dead = true;
    this.totalKills += 1;
    this.combo += 1;
    this.comboTimer = this.comboMaxDuration * this.stats.comboDurationMul;

    if (this.stats.chronoRefillOnKill) {
      this.player.focusLeft = Math.min(this.player.focusMax, this.player.focusLeft + 0.35);
    }

    const comboMul = 1 + Math.min(3.5, (this.combo - 1) * 0.22);
    const flowMul = this.flowIntensity >= 0.8 || this.overdriveTimer > 0 ? 1.5 : 1.0;
    const pts = Math.round(e.score * comboMul * flowMul * this.stats.scoreMul);
    this.addScore(pts, e.x, e.y - 12);

    if (source !== 'seal' && source !== 'ultimate') {
      this.sound.playSlash(this.combo);
      vibrate(e.type === 'boss' ? 'heavy' : 'light');
      this.fx.addHitstop(e.type === 'boss' ? 0.09 : 0.025);
      this.fx.addShake(e.type === 'boss' ? 14 : 3.5);
    }

    // 1. 宣纸底层洇墨晕染痕（随敌魅类型着色）
    const stainColor =
      e.type === 'porcelain'
        ? PALETTE.cobalt
        : e.type === 'lantern'
        ? PALETTE.vermilion
        : e.isBonus
        ? PALETTE.gold
        : PALETTE.ink;
    this.fx.spawnInkStain(e.x, e.y, e.type === 'boss' ? 68 : e.radius * 1.45, stainColor, e.type === 'boss' ? 6.0 : 4.2);

    // 2. 敌魅专属差异化击破演出
    const burstColors =
      e.type === 'porcelain'
        ? [PALETTE.paperLight, PALETTE.cobalt, PALETTE.goldBright]
        : e.type === 'lantern'
        ? [PALETTE.vermilion, PALETTE.goldBright, PALETTE.ink]
        : e.isBonus
        ? [PALETTE.gold, PALETTE.celadon, PALETTE.vermilion]
        : e.type === 'boss'
        ? [PALETTE.ink, PALETTE.vermilion, PALETTE.gold, PALETTE.celadon]
        : [PALETTE.ink, PALETTE.inkMid, PALETTE.vermilion];

    const deathShape =
      e.type === 'porcelain'
        ? 'shard'
        : e.type === 'lantern'
        ? 'ember'
        : e.type === 'boss'
        ? 'shard'
        : 'ink';

    this.fx.spawnBurst(e.x, e.y, e.type === 'boss' ? 46 : e.isBonus ? 22 : 14, {
      colors: burstColors,
      speedMin: 70,
      speedMax: e.type === 'boss' ? 320 : 215,
      sizeMax: e.type === 'boss' ? 8.5 : 5.6,
      shape: deathShape,
    });

    // 龙头风筝斩断龙头 -> 「断线风筝」扯断丝线火花！
    if (e.type === 'kite' && e.isHead) {
      for (let j = 0; j < this.enemies.enemies.length; j++) {
        const seg = this.enemies.enemies[j];
        if (!seg.dead && seg.followId === e.id) {
          this.fx.spawnSlashCut((e.x + seg.x) * 0.5, (e.y + seg.y) * 0.5, Math.atan2(seg.y - e.y, seg.x - e.x), 38, PALETTE.vermilion);
          this.fx.spawnFloatingText(e.x, e.y - 24, '断线!', PALETTE.vermilion, 12.5);
          seg.stunTimer = Math.max(seg.stunTimer, 0.45);
          break;
        }
      }
    }

    // 哥窑开片：带霜瓷冻结的敌魅阵亡时立即引爆连锁开片！
    if (e.frostTimer > 0 && source !== 'frost') {
      this.triggerFrostShatter(e);
    }

    if (source !== 'ultimate') {
      const orbCount = e.type === 'boss' ? 6 : e.isBonus ? 4 : source === 'seal' ? 2 : 1;
      const orbVal = e.type === 'boss' ? 4 : e.isBonus ? 5 : 3;
      this.fx.spawnEssenceOrbs(e.x, e.y, orbCount, orbVal);
    }
    this.bg.spawnRipple(e.x, e.y, e.type === 'boss' ? 200 : 58, 'rgba(26, 36, 43, 0.24)', 1.3);

    // 安全区方印（修复边界裁切微瑕）
    if (e.isBonus) {
      if (this.player.hp < this.player.maxHp) {
        this.player.hp += 1;
        this.spawnSafeStamp(e.x, e.y, '赐福', '护心莲 +1');
      } else {
        this.addScore(500, e.x, e.y - 46);
        this.spawnSafeStamp(e.x, e.y + 8, '祥瑞', '灵萃大丰');
      }
      this.sound.playUpgradeSelect();
    }

    if (e.type === 'boss') {
      this.fx.addSumiePulse(0.11);
      this.fx.spawnPrismWave(e.x, e.y, 290);
      this.fx.spawnLotusBurst(e.x, e.y, 320, 1.1, true);
      this.fx.spawnCrackleNet(e.x, e.y, 130, true, 3.2);
      this.spawnSafeStamp(e.x, e.y, '破厄', `${e.name}伏诛`);
      this.fx.addScreenFlash(0.38, PALETTE.goldBright);
      this.bg.disturbKoi(e.x, e.y, 300, 1.8);
    }
    return true;
  }

  spawnSafeStamp(x, y, text, subText) {
    const hasBoss = !!this.enemies.getActiveBoss();
    const minY = this.arena.top + (hasBoss ? 96 : 62);
    const maxY = this.arena.bottom - 72;
    const minX = this.arena.left + 64;
    const maxX = this.arena.right - 64;
    this.fx.spawnSealStamp(clamp(x, minX, maxX), clamp(y, minY, maxY), text, subText);
  }

  addScore(amount, x, y) {
    this.score += amount;
    if (x != null && y != null && amount >= 80) {
      this.fx.spawnFloatingText(
        x,
        y,
        `+${amount}`,
        amount >= 400 ? PALETTE.vermilion : PALETTE.ink,
        amount >= 400 ? 17 : 13.5
      );
    }
    if (this.score > (this.mode === 'daily' ? this.saveData.dailyBestScore : this.saveData.bestScore)) {
      this.isNewRecord = true;
    }
  }

  shareScore() {
    this.sound.playUiTap();
    const rank = this.getRankInfo();
    const title =
      this.mode === 'daily'
        ? `我在《织弦·青冥》今日阵局(${this.todayInfo.label})获评「${rank.title}」，斩获 ${this.score} 分！同局来战！`
        : `我在《织弦·青冥》获评「${rank.title}」，闯至第 ${this.wave} 重斩获 ${this.score} 分！来破我的阵！`;
    return triggerShare(this.score, this.wave, title);
  }

  toChineseWave(n) {
    const digits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
    if (n <= 9) return digits[n];
    if (n < 20) return '十' + (n % 10 === 0 ? '' : digits[n % 10]);
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    return digits[tens] + '十' + (ones === 0 ? '' : digits[ones]);
  }

  render(ctx) {
    const activeBoss = this.enemies.getActiveBoss();
    ctx.save();
    if (this.state === 'playing' && (this.fx.shakeX !== 0 || this.fx.shakeY !== 0)) {
      ctx.translate(this.fx.shakeX, this.fx.shakeY);
    }

    this.bg.render(
      ctx,
      this.flowIntensity,
      this.bulletTimeAlpha,
      this.overdriveTimer > 0 ? 1 : 0,
      {
        timeStopAlpha: this.timeStopAlpha,
        bossEnraged: !!(activeBoss && activeBoss.enraged),
      }
    );

    // 宣纸底层（洇墨晕染、印泥残痕、哥窑冰裂、水墨残阵）
    if (this.state !== 'title' && this.state !== 'guide') {
      this.fx.renderPaperLayer(ctx);
    }

    // 标题画卷：灵梭自织的朱砂泥金八字示范红丝
    if ((this.state === 'title' || this.state === 'guide') && this.titleSilkPath.length > 3) {
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 1; i < this.titleSilkPath.length; i++) {
        const t = i / this.titleSilkPath.length;
        ctx.strokeStyle = `rgba(199, 59, 43, ${t * 0.45})`;
        ctx.lineWidth = 2.6 * t + 0.8;
        ctx.beginPath();
        ctx.moveTo(this.titleSilkPath[i - 1].x, this.titleSilkPath[i - 1].y);
        ctx.lineTo(this.titleSilkPath[i].x, this.titleSilkPath[i].y);
        ctx.stroke();

        ctx.strokeStyle = `rgba(216, 173, 84, ${t * 0.65})`;
        ctx.lineWidth = 0.9 * t + 0.3;
        ctx.stroke();
      }
      ctx.restore();
    }

    if (this.state !== 'title' && this.state !== 'guide') {
      this.silk.render(
        ctx,
        this.player,
        this.stats,
        this.flowIntensity,
        this.overdriveTimer > 0,
        this.timeStopTimer > 0
      );
    }

    if (this.state !== 'title' && this.state !== 'guide') {
      this.enemies.render(ctx);
    }

    if (this.state === 'playing') {
      this.player.renderAimGuide(ctx, this.arena, this.stats, this.silk, this.enemies.enemies, (cnt) => {
        this.sound.playLoopLockTick(cnt);
      });
    }

    this.player.render(ctx, this.flowIntensity, this.state !== 'title' && this.state !== 'guide');

    if (this.state !== 'title' && this.state !== 'guide') {
      this.fx.render(ctx);
    }

    ctx.restore();

    // 「水墨留白一瞬」克制版画高光定格（绝不刺眼！）
    if (this.fx.sumiePulse > 0.005) {
      const a = clamp(this.fx.sumiePulse / 0.09, 0, 1);
      ctx.save();
      ctx.fillStyle = `rgba(248, 243, 232, ${a * 0.24})`;
      ctx.fillRect(0, 0, this.metrics.width, this.metrics.height);
      ctx.strokeStyle = `rgba(26, 36, 43, ${a * 0.55})`;
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, this.metrics.width - 6, this.metrics.height - 6);
      ctx.restore();
    }

    if (this.fx.screenFlash > 0.01) {
      ctx.save();
      ctx.globalAlpha = this.fx.screenFlash;
      ctx.fillStyle = this.fx.screenFlashColor;
      ctx.fillRect(0, 0, this.metrics.width, this.metrics.height);
      ctx.restore();
    }
  }
}

module.exports = { GameWorld };

},
"./src/main.js": function(require, module, exports) {
/**
 * 《织弦·青冥》(SILK & SHARD) 游戏主引导与帧循环
 */
const {
  getWindowMetrics,
  createMainCanvas,
  setupShare,
  requestFrame,
  nowMs,
} = require('./engine/platform');
const { SoundEngine } = require('./engine/audio');
const { InputManager } = require('./engine/input');
const { assets } = require('./engine/assets');
const { GameWorld } = require('./game/world');
const { UIRenderer } = require('./game/ui');

function startGame() {
  // 立即并发预加载全部 13 套高清 3D PBR 美术素材
  assets.preloadAll();

  const metrics = getWindowMetrics();
  const canvas = createMainCanvas(metrics);
  const ctx = canvas.getContext('2d');

  const sound = new SoundEngine();
  const world = new GameWorld(metrics, sound);
  const ui = new UIRenderer(metrics);

  // 配置微信原生转发分享
  setupShare(() => ({
    title:
      world.score > 0
        ? `我在《织弦·青冥》闯至第 ${world.wave} 重，斩获 ${world.score} 分！来破我的阵！`
        : '《织弦·青冥》— 拉弦织丝成阵，一笔破千军！',
  }));

  let pointerDownOnUi = false;

  new InputManager(canvas, metrics, {
    onPointerDown: (x, y) => {
      sound.unlock();
      // 非战斗状态直接由 UI 接管点击；战斗中先判断顶部暂停等 UI 按钮
      if (world.state !== 'playing') {
        pointerDownOnUi = true;
        ui.handleTap(x, y);
        return;
      }
      if (ui.handleTap(x, y)) {
        pointerDownOnUi = true;
        return;
      }
      pointerDownOnUi = false;
      world.onPlayPointerDown(x, y);
    },
    onPointerMove: (x, y, dx, dy) => {
      if (pointerDownOnUi) return;
      world.onPlayPointerMove(dx, dy);
    },
    onPointerUp: (x, y, dx, dy, cancelled) => {
      if (pointerDownOnUi) {
        pointerDownOnUi = false;
        return;
      }
      world.onPlayPointerUp(cancelled);
    },
  });

  // 桌面预览快捷热键（Space 释放「万弦归宗」，P/Esc 暂停；不影响微信真机）
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.__SILK_GAME__ = { world, ui, sound, metrics };
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && world.state === 'playing') {
        e.preventDefault();
        world.triggerUltimate();
      } else if (e.code === 'Escape' || e.code === 'KeyP') {
        if (world.state === 'playing') {
          world.player.isAiming = false;
          world.state = 'paused';
        } else if (world.state === 'paused') {
          world.state = 'playing';
        }
      }
    });
  }

  let lastTime = nowMs();

  function loop(ts) {
    const now = typeof ts === 'number' && ts > 0 ? ts : nowMs();
    const dtReal = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    world.update(dtReal);

    ctx.save();
    ctx.setTransform(metrics.dpr, 0, 0, metrics.dpr, 0, 0);
    world.render(ctx);
    ui.render(ctx, world, dtReal);
    ctx.restore();

    requestFrame(loop);
  }

  requestFrame(loop);
}

module.exports = { startGame };

}
};
  var cache = {};
  function normalizePath(fromId, req) {
    if (!req.startsWith('.')) return req;
    var parts = fromId.split('/').slice(0, -1);
    var reqParts = req.split('/');
    for (var i = 0; i < reqParts.length; i++) {
      var p = reqParts[i];
      if (!p || p === '.') continue;
      if (p === '..') parts.pop();
      else parts.push(p);
    }
    var joined = parts.join('/');
    if (!joined.startsWith('./')) joined = './' + joined;
    if (modules[joined]) return joined;
    if (modules[joined + '.js']) return joined + '.js';
    if (modules[joined + '/index.js']) return joined + '/index.js';
    return joined;
  }
  function makeRequire(fromId) {
    return function(req) {
      var resolved = normalizePath(fromId, req);
      if (cache[resolved]) return cache[resolved].exports;
      var fn = modules[resolved];
      if (!fn) throw new Error('Module not found: ' + req + ' (from ' + fromId + ', resolved: ' + resolved + ')');
      var mod = { exports: {} };
      cache[resolved] = mod;
      fn(makeRequire(resolved), mod, mod.exports);
      return mod.exports;
    };
  }
  makeRequire('./index.js')('./game.js');
})();