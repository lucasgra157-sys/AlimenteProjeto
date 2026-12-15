import type { AudioTrigger, BiomeId, StudioConfig } from './types';

interface ToneOpts {
  t0?: number;
  type?: OscillatorType;
  f: number;
  f2?: number;
  glide?: number;
  dur: number;
  attack?: number;
  g?: number;
  filter?: number;
  fType?: BiquadFilterType;
  vib?: number;
  vibD?: number;
  dest?: AudioNode;
}

interface NoiseOpts {
  t0?: number;
  dur: number;
  attack?: number;
  g?: number;
  filter?: number;
  fType?: BiquadFilterType;
  q?: number;
  dest?: AudioNode;
}

const MEL = [
  76, 79, 84, 79, 81, 79, 76, 72,
  69, 72, 76, 72, 81, 76, 72, 69,
  77, 81, 84, 81, 79, 77, 76, 74,
  74, 79, 83, 79, 84, 83, 79, 76,
];
const BASS = [48, 45, 41, 43];
const CHORDS = [
  [60, 64, 67],
  [57, 60, 64],
  [53, 57, 60],
  [55, 59, 62],
];
const STEPD = 60 / 116 / 2;

function n2f(m: number): number {
  return 440 * Math.pow(2, (m - 69) / 12);
}

export class StudioAudio {
  ctx: AudioContext | null = null;
  master: GainNode | null = null;
  musicGain: GainNode | null = null;
  musicFade: GainNode | null = null;
  sfxGain: GainNode | null = null;
  mediaDest: MediaStreamAudioDestinationNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private musicTimer: ReturnType<typeof setInterval> | null = null;
  private mStep = 0;
  private mNext = 0;
  private mLoop = 0;
  private lastFade = -1;
  private currentBiome: BiomeId = 'fazenda';
  private cfg: StudioConfig;

  constructor(cfg: StudioConfig) {
    this.cfg = cfg;
  }

  updateConfig(cfg: StudioConfig, biome?: BiomeId) {
    this.cfg = cfg;
    if (biome) this.currentBiome = biome;
    this.applyVolumes();
  }

  setBiome(biome: BiomeId) {
    this.currentBiome = biome;
  }

  ensure(): boolean {
    if (this.ctx) return true;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    const c = new AC();
    const master = c.createGain();
    const comp = c.createDynamicsCompressor();
    const musicGain = c.createGain();
    const musicFade = c.createGain();
    const sfxGain = c.createGain();

    comp.threshold.value = -14;
    comp.ratio.value = 3;
    master.connect(comp);
    comp.connect(c.destination);
    musicGain.connect(musicFade);
    musicFade.connect(master);
    sfxGain.connect(master);
    musicFade.gain.value = 0.0001;

    const mediaDest = c.createMediaStreamDestination();
    master.connect(mediaDest);

    const buf = c.createBuffer(1, Math.floor(c.sampleRate * 0.8), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    this.ctx = c;
    this.master = master;
    this.musicGain = musicGain;
    this.musicFade = musicFade;
    this.sfxGain = sfxGain;
    this.mediaDest = mediaDest;
    this.noiseBuf = buf;
    this.applyVolumes();
    return true;
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  suspend() {
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  applyVolumes() {
    if (!this.ctx || !this.master || !this.musicGain || !this.sfxGain) return;
    const n = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.cfg.master ? 0.9 : 0.0001, n, 0.04);
    this.musicGain.gain.setTargetAtTime((this.cfg.musicVol / 100) * 0.8, n, 0.04);
    this.sfxGain.gain.setTargetAtTime((this.cfg.sfxOn ? this.cfg.sfxVol / 100 : 0) * 0.95, n, 0.04);
  }

  private tone(o: ToneOpts) {
    if (!this.ctx || !this.sfxGain) return;
    const c = this.ctx;
    const t0 = o.t0 != null ? o.t0 : c.currentTime;
    const osc = c.createOscillator();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(Math.max(1, o.f), t0);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(1, o.f2), t0 + (o.glide || o.dur));

    const gn = c.createGain();
    const a = o.attack || 0.008;
    const g = Math.max(0.0002, o.g || 0.2);
    gn.gain.setValueAtTime(0.0001, t0);
    gn.gain.exponentialRampToValueAtTime(g, t0 + a);
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);

    let node: AudioNode = osc;
    if (o.filter) {
      const fl = c.createBiquadFilter();
      fl.type = o.fType || 'lowpass';
      fl.frequency.value = o.filter;
      node.connect(fl);
      node = fl;
    }
    node.connect(gn);
    gn.connect(o.dest || this.sfxGain);

    if (o.vib) {
      const vo = c.createOscillator();
      const vg = c.createGain();
      vo.frequency.value = o.vib;
      vg.gain.value = o.vibD || 20;
      vo.connect(vg);
      vg.connect(osc.frequency);
      vo.start(t0);
      vo.stop(t0 + o.dur + 0.05);
    }

    osc.start(t0);
    osc.stop(t0 + o.dur + 0.06);
  }

  private noise(o: NoiseOpts) {
    if (!this.ctx || !this.noiseBuf || !this.sfxGain) return;
    const c = this.ctx;
    const t0 = o.t0 != null ? o.t0 : c.currentTime;
    const src = c.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;

    const fl = c.createBiquadFilter();
    fl.type = o.fType || 'bandpass';
    fl.frequency.value = o.filter || 900;
    fl.Q.value = o.q || 1;

    const gn = c.createGain();
    const a = o.attack || 0.01;
    const g = Math.max(0.0002, o.g || 0.15);
    gn.gain.setValueAtTime(0.0001, t0);
    gn.gain.exponentialRampToValueAtTime(g, t0 + a);
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);

    src.connect(fl);
    fl.connect(gn);
    gn.connect(o.dest || this.sfxGain);
    src.start(t0);
    src.stop(t0 + o.dur + 0.05);
  }

  sPop(g = 1) {
    if (!this.cfg.sfxOn) return;
    this.tone({ f: 320, f2: 660, dur: 0.1, g: 0.22 * g });
    this.noise({ dur: 0.05, g: 0.05 * g, filter: 2200, fType: 'highpass' });
  }

  sWhoosh() {
    if (!this.cfg.sfxOn) return;
    this.noise({ dur: 0.38, g: 0.16, filter: 950, attack: 0.13, q: 1.4 });
  }

  sGulp() {
    if (!this.cfg.sfxOn || !this.ctx) return;
    this.tone({ f: 480, f2: 150, dur: 0.14, g: 0.24 });
    this.tone({ f: 110, dur: 0.1, g: 0.18, t0: this.ctx.currentTime + 0.05 });
  }

  sChew(aid?: string) {
    if (!this.cfg.sfxOn || !this.ctx) return;
    const n = this.ctx.currentTime;
    const sp =
      aid === 'vaca' ||
      aid === 'hipopotamo' ||
      aid === 'baleia' ||
      aid === 'roborex' ||
      aid === 'capivara' ||
      aid === 'ursopolar' ||
      aid === 'braquio' ||
      aid === 'elefantecirco' ||
      aid === 'camelo'
        ? 0.22
        : 0.16;
    const isRobo =
      aid === 'roborex' ||
      aid === 'mechagato' ||
      aid === 'aerobot' ||
      aid === 'robocao' ||
      aid === 'astrobot' ||
      aid === 'foguete';
    for (let k = 0; k < 3; k++) {
      if (isRobo) {
        this.tone({ t0: n + k * sp, f: 520 + k * 140, f2: 340, type: 'square', dur: 0.06, g: 0.12, filter: 1600 });
      } else {
        this.noise({ t0: n + k * sp, dur: 0.06, g: 0.2, filter: 650 + k * 120, fType: 'lowpass', q: 0.8 });
      }
    }
  }

  sBell(g = 1) {
    if (!this.cfg.sfxOn) return;
    this.tone({ f: 1318, dur: 0.7, g: 0.2 * g });
    this.tone({ f: 2637, dur: 0.35, g: 0.07 * g });
  }

  sOops() {
    if (!this.cfg.sfxOn) return;
    this.tone({ f: 340, f2: 230, dur: 0.3, g: 0.16, vib: 6, vibD: 12 });
  }

  sSpit() {
    if (!this.cfg.sfxOn || !this.ctx) return;
    const n = this.ctx.currentTime;
    // Comical disgusted spit + rubbery boing!
    this.noise({ t0: n, dur: 0.16, g: 0.22, filter: 1100, fType: 'bandpass', q: 1.4 });
    this.tone({ t0: n, f: 420, f2: 140, type: 'sawtooth', dur: 0.2, g: 0.18, filter: 1200, vib: 14, vibD: 28 });
    this.tone({ t0: n + 0.14, f: 220, f2: 520, type: 'triangle', dur: 0.18, g: 0.16 });
  }

  sYawn() {
    if (!this.cfg.sfxOn || !this.ctx) return;
    const n = this.ctx.currentTime;
    this.tone({ t0: n, f: 480, f2: 240, type: 'sine', dur: 0.55, g: 0.14, attack: 0.08, vib: 4, vibD: 8 });
  }

  sParty() {
    if (!this.cfg.sfxOn || !this.ctx) return;
    const n = this.ctx.currentTime;
    // Cheerful party horn & sparkle arpeggio
    [60, 64, 67, 72, 76].forEach((m, idx) => {
      this.tone({ t0: n + idx * 0.055, f: n2f(m), type: 'triangle', dur: 0.24, g: 0.16 });
    });
    this.tone({ t0: n + 0.24, f: 1568, type: 'sine', dur: 0.45, g: 0.12 });
    this.noise({ t0: n + 0.22, dur: 0.25, g: 0.06, filter: 4800, fType: 'highpass' });
  }

  sChime() {
    if (!this.cfg.sfxOn || !this.ctx) return;
    const n = this.ctx.currentTime;
    this.tone({ t0: n, f: 987.77, type: 'sine', dur: 0.22, g: 0.16 });
    this.tone({ t0: n + 0.11, f: 1318.51, type: 'sine', dur: 0.38, g: 0.18 });
  }

  sDive() {
    if (!this.cfg.sfxOn || !this.ctx) return;
    const n = this.ctx.currentTime;
    // Soft water rush + playful rising bubbles
    this.noise({ t0: n, dur: 0.75, g: 0.18, filter: 650, fType: 'bandpass', attack: 0.12, q: 1.8 });
    [0.08, 0.18, 0.3, 0.42, 0.56].forEach((dt, idx) => {
      const f = 380 + idx * 140;
      this.tone({ t0: n + dt, f, f2: f * 1.45, dur: 0.12, g: 0.16 });
    });
  }

  sEmerge(toBiome?: BiomeId) {
    if (!this.cfg.sfxOn || !this.ctx) return;
    const n = this.ctx.currentTime;
    if (toBiome === 'robo' || toBiome === 'espaco') {
      // Cyber/space power-up sweep & futuristic data arpeggio
      this.tone({ t0: n, f: 260, f2: 1040, type: 'sawtooth', dur: 0.45, g: 0.13, filter: 1800 });
      [72, 79, 84, 91].forEach((m, idx) => {
        this.tone({ t0: n + 0.1 + idx * 0.08, f: n2f(m), type: toBiome === 'espaco' ? 'sine' : 'square', dur: 0.16, g: 0.09, filter: 2200 });
      });
      return;
    }
    if (toBiome === 'halloween') {
      // Spooky-cute mystical twilight chime
      this.noise({ t0: n, dur: 0.5, g: 0.1, filter: 900, fType: 'bandpass', attack: 0.12, q: 1.4 });
      [76, 79, 83, 88].forEach((m, idx) => {
        this.tone({ t0: n + idx * 0.1, f: n2f(m), type: 'sine', dur: 0.34, g: 0.15, vib: 6, vibD: 10 });
      });
      return;
    }
    if (toBiome === 'polonorte' || toBiome === 'doces') {
      // Crystal ice / sweet bell glissando
      [84, 88, 91, 96].forEach((m, idx) => {
        this.tone({ t0: n + idx * 0.08, f: n2f(m), type: 'sine', dur: 0.32, g: 0.13 });
      });
      return;
    }
    // Breezy woodland/Brazilian chime + gentle sparkle
    this.noise({ t0: n, dur: 0.55, g: 0.12, filter: 1400, fType: 'bandpass', attack: 0.1, q: 1.2 });
    [72, 76, 79, 84].forEach((m, idx) => {
      this.tone({ t0: n + idx * 0.09, f: n2f(m), type: 'triangle', dur: 0.26, g: 0.14 });
    });
  }

  sFanfare() {
    if (!this.cfg.sfxOn || !this.ctx) return;
    const n = this.ctx.currentTime;
    const ns = [72, 76, 79, 84];
    ns.forEach((m, i) => {
      this.tone({ f: n2f(m), type: 'triangle', t0: n + i * 0.12, dur: 0.3, g: 0.2 });
    });
    ns.forEach((m) => {
      this.tone({ f: n2f(m), type: 'triangle', t0: n + 0.55, dur: 1.0, g: 0.1 });
    });
    this.tone({ f: 1318, t0: n + 0.6, dur: 0.9, g: 0.18 });
    this.noise({ t0: n + 0.55, dur: 0.5, g: 0.05, filter: 6000, fType: 'highpass' });
  }

  sVoice(aid?: string, g = 1, baby = false) {
    if (!this.cfg.sfxOn || !this.ctx || !aid) return;
    const n = this.ctx.currentTime;
    const v = g;
    const pf = baby ? 1.42 : 1;
    const tv = (o: ToneOpts) =>
      this.tone({
        ...o,
        f: o.f * pf,
        f2: o.f2 ? o.f2 * pf : undefined,
      });

    switch (aid) {
      case 'gato':
      case 'gatocupcake':
      case 'cometa':
        tv({ f: 560, f2: 900, type: 'sawtooth', dur: 0.22, g: 0.14 * v, filter: 1600, vib: 7, vibD: 25 });
        tv({ f: 850, f2: 430, type: 'sawtooth', t0: n + 0.2, dur: 0.3, g: 0.13 * v, filter: 1500, vib: 7, vibD: 20 });
        break;
      case 'cachorro':
      case 'astronauta':
        [0, 0.15].forEach((dt) => {
          tv({ f: 260, f2: 130, type: 'square', t0: n + dt, dur: 0.09, g: 0.2 * v, filter: 900 });
          this.noise({ t0: n + dt, dur: 0.07, g: 0.09 * v, filter: 500, fType: 'highpass' });
        });
        break;
      case 'coelho':
      case 'esquilo':
      case 'coelhocartola':
      case 'coelhodoces':
      case 'feneco':
      case 'suricato':
        tv({ f: 950, f2: 1500, dur: 0.11, g: 0.11 * v });
        tv({ f: 1500, f2: 1100, t0: n + 0.1, dur: 0.11, g: 0.09 * v });
        break;
      case 'vaca':
        tv({ f: 130, f2: 195, type: 'sawtooth', dur: 0.45, g: 0.2 * v, filter: 520, vib: 5, vibD: 8 });
        tv({ f: 195, f2: 110, type: 'sawtooth', t0: n + 0.42, dur: 0.42, g: 0.18 * v, filter: 480, vib: 5, vibD: 7 });
        break;
      case 'galinha':
      case 'emu':
        [0, 0.09, 0.18].forEach((dt, i) => {
          tv({ f: 620 + i * 90, type: 'square', t0: n + dt, dur: 0.05, g: 0.12 * v, filter: 1800 });
        });
        tv({ f: 900, f2: 680, type: 'square', t0: n + 0.28, dur: 0.13, g: 0.13 * v, filter: 2000 });
        break;
      case 'raposa':
      case 'raposaneve':
        tv({ f: 740, f2: 1220, type: 'triangle', dur: 0.14, g: 0.16 * v });
        tv({ f: 880, f2: 1360, type: 'triangle', t0: n + 0.15, dur: 0.16, g: 0.14 * v });
        break;
      case 'urso':
      case 'ursopolar':
      case 'ursogoma':
        tv({ f: 115, f2: 88, type: 'sawtooth', dur: 0.35, g: 0.2 * v, filter: 420, vib: 9, vibD: 12 });
        break;
      case 'sapo':
      case 'sapopudim':
        tv({ f: 210, f2: 410, type: 'triangle', dur: 0.11, g: 0.22 * v });
        tv({ f: 220, f2: 460, type: 'triangle', t0: n + 0.14, dur: 0.14, g: 0.22 * v });
        break;
      case 'macaco':
      case 'mico':
      case 'sagui':
        [0, 0.12, 0.24].forEach((dt) => {
          tv({ f: 540, f2: 920, type: 'triangle', t0: n + dt, dur: 0.09, g: 0.16 * v });
        });
        break;
      case 'capivara':
      case 'preguica':
      case 'coala':
      case 'vombate':
        // Gentle cozy chirp-squeak
        tv({ f: 420, f2: 640, type: 'sine', dur: 0.16, g: 0.18 * v });
        tv({ f: 520, f2: 390, type: 'sine', t0: n + 0.16, dur: 0.18, g: 0.15 * v });
        break;
      case 'tuiuiu':
      case 'tucano':
      case 'ornitorrinco':
        // Playful beak clack + cheerful whistle
        this.noise({ t0: n, dur: 0.04, g: 0.18 * v, filter: 1600 });
        this.noise({ t0: n + 0.08, dur: 0.04, g: 0.16 * v, filter: 1800 });
        tv({ f: 680, f2: 1020, type: 'triangle', t0: n + 0.14, dur: 0.16, g: 0.15 * v });
        break;
      case 'arara':
      case 'papagaio':
      case 'passarinho':
      case 'pterodactilo':
        tv({ f: 960, f2: 1520, type: 'triangle', dur: 0.12, g: 0.16 * v });
        tv({ f: 1120, f2: 860, type: 'triangle', t0: n + 0.13, dur: 0.14, g: 0.14 * v });
        break;
      case 'onca':
      case 'leao':
      case 'leaocirco':
      case 'trex':
        tv({ f: 150, f2: 92, type: 'sawtooth', dur: 0.4, g: 0.2 * v, filter: 640, vib: 12, vibD: 15 });
        break;
      case 'jacare':
      case 'caranguejo':
      case 'escorpiao':
        // Snappy snap + splashy chirp
        this.noise({ t0: n, dur: 0.05, g: 0.2 * v, filter: 1200 });
        tv({ f: 320, f2: 180, type: 'square', t0: n + 0.04, dur: 0.1, g: 0.13 * v, filter: 900 });
        break;
      case 'tamandua':
      case 'quati':
      case 'tatu':
        tv({ f: 380, f2: 680, type: 'triangle', dur: 0.14, g: 0.16 * v });
        break;
      case 'loboguara':
        tv({ f: 340, f2: 620, type: 'sine', dur: 0.28, g: 0.18 * v, vib: 5, vibD: 12 });
        tv({ f: 620, f2: 420, type: 'sine', t0: n + 0.26, dur: 0.24, g: 0.15 * v });
        break;
      case 'baleia':
      case 'braquio':
        tv({ f: 240, f2: 390, type: 'sine', dur: 0.45, g: 0.22 * v, vib: 4, vibD: 14 });
        tv({ f: 390, f2: 190, type: 'sine', t0: n + 0.42, dur: 0.45, g: 0.18 * v });
        break;
      case 'tartaruga':
      case 'polvo':
      case 'cavalomarinho':
      case 'peixepalhaco':
      case 'aguaviva':
      case 'estrela':
      case 'tubaraobebe':
      case 'caracol':
        // Playful underwater bloop-bloop!
        tv({ f: 340, f2: 680, type: 'sine', dur: 0.12, g: 0.18 * v });
        tv({ f: 480, f2: 880, type: 'sine', t0: n + 0.12, dur: 0.14, g: 0.16 * v });
        break;
      case 'golfinho':
      case 'boto':
        [0, 0.09, 0.18].forEach((dt, i) => {
          tv({ f: 1120 + i * 180, f2: 1680, type: 'sine', t0: n + dt, dur: 0.07, g: 0.15 * v });
        });
        break;
      case 'pinguim':
      case 'foca':
      case 'focacirco':
        [0, 0.14].forEach((dt) => {
          tv({ f: 360, f2: 520, type: 'triangle', t0: n + dt, dur: 0.11, g: 0.18 * v });
        });
        break;
      case 'rena':
      case 'nuvemdoce':
        tv({ f: 440, f2: 520, type: 'triangle', dur: 0.18, g: 0.16 * v, vib: 10, vibD: 18 });
        tv({ f: 1560, type: 'sine', t0: n + 0.1, dur: 0.25, g: 0.08 * v });
        break;
      case 'abelha':
      case 'borboleta':
      case 'joaninha':
        tv({ f: 310, f2: 430, type: 'sawtooth', dur: 0.24, g: 0.1 * v, filter: 950, vib: 18, vibD: 22 });
        break;
      case 'canguru':
      case 'palhaco':
        // Springy boing / clown horn!
        tv({ f: 240, f2: 720, type: 'triangle', dur: 0.22, g: 0.2 * v });
        tv({ f: 360, f2: 880, type: 'triangle', t0: n + 0.14, dur: 0.18, g: 0.16 * v });
        break;
      case 'elefante':
      case 'elefantecirco':
        tv({ f: 320, f2: 620, type: 'sawtooth', dur: 0.26, g: 0.16 * v, filter: 1400 });
        tv({ f: 620, f2: 460, type: 'sawtooth', t0: n + 0.24, dur: 0.25, g: 0.14 * v, filter: 1200 });
        break;
      case 'girafa':
      case 'zebra':
      case 'camelo':
        tv({ f: 420, f2: 590, type: 'triangle', dur: 0.18, g: 0.16 * v, vib: 8, vibD: 18 });
        break;
      case 'hipopotamo':
      case 'triceratops':
      case 'estego':
        tv({ f: 125, f2: 90, type: 'triangle', dur: 0.34, g: 0.24 * v });
        break;
      case 'cobra':
        this.noise({ t0: n, dur: 0.32, g: 0.16 * v, filter: 3600, fType: 'highpass' });
        break;
      case 'fantasminha':
        tv({ f: 420, f2: 720, type: 'sine', dur: 0.24, g: 0.18 * v, vib: 7, vibD: 22 });
        tv({ f: 720, f2: 460, type: 'sine', t0: n + 0.22, dur: 0.3, g: 0.16 * v, vib: 7, vibD: 18 });
        break;
      case 'morcego':
        [0, 0.11, 0.22].forEach((dt) => {
          tv({ f: 1180, f2: 1850, type: 'sine', t0: n + dt, dur: 0.08, g: 0.14 * v });
        });
        break;
      case 'gatopreto':
        tv({ f: 620, f2: 960, type: 'triangle', dur: 0.2, g: 0.16 * v, vib: 6, vibD: 20 });
        tv({ f: 1320, type: 'sine', t0: n + 0.14, dur: 0.28, g: 0.1 * v });
        break;
      case 'abobora':
        tv({ f: 260, f2: 420, type: 'triangle', dur: 0.16, g: 0.2 * v });
        tv({ f: 340, f2: 520, type: 'triangle', t0: n + 0.14, dur: 0.18, g: 0.18 * v });
        break;
      case 'mumia':
        tv({ f: 310, f2: 390, type: 'sine', dur: 0.26, g: 0.18 * v, vib: 5, vibD: 12 });
        tv({ f: 390, f2: 290, type: 'sine', t0: n + 0.24, dur: 0.24, g: 0.15 * v });
        break;
      case 'roborex':
        tv({ f: 190, f2: 110, type: 'square', dur: 0.28, g: 0.14 * v, filter: 950, vib: 14, vibD: 18 });
        tv({ f: 680, f2: 920, type: 'square', t0: n + 0.22, dur: 0.1, g: 0.1 * v, filter: 1800 });
        break;
      case 'mechagato':
        tv({ f: 680, f2: 1080, type: 'square', dur: 0.15, g: 0.1 * v, filter: 1900 });
        tv({ f: 1020, f2: 540, type: 'triangle', t0: n + 0.14, dur: 0.2, g: 0.14 * v });
        break;
      case 'aerobot':
        [0, 0.08, 0.16].forEach((dt, idx) => {
          tv({ f: 740 + idx * 210, f2: 920 + idx * 210, type: 'triangle', t0: n + dt, dur: 0.07, g: 0.15 * v });
        });
        break;
      case 'robocao':
        [0, 0.15].forEach((dt) => {
          tv({ f: 320, f2: 180, type: 'square', t0: n + dt, dur: 0.09, g: 0.14 * v, filter: 1200 });
        });
        break;
      case 'astrobot':
        [880, 1175, 1397, 1760].forEach((freq, idx) => {
          tv({ f: freq, type: 'sine', t0: n + idx * 0.07, dur: 0.09, g: 0.14 * v });
        });
        break;
      case 'alien':
      case 'monstrinholua':
        tv({ f: 520, f2: 1180, type: 'sine', dur: 0.26, g: 0.17 * v, vib: 14, vibD: 45 });
        break;
      case 'foguete':
        this.noise({ t0: n, dur: 0.26, g: 0.15 * v, filter: 900, fType: 'bandpass' });
        tv({ f: 280, f2: 920, type: 'triangle', dur: 0.26, g: 0.15 * v });
        break;
      default:
        tv({ f: 480, f2: 720, type: 'triangle', dur: 0.16, g: 0.16 * v });
    }
  }

  fireSfx(tr: AudioTrigger) {
    if (!this.ctx || !this.cfg.sfxOn) return;
    if (tr.k === 'pop') this.sPop(tr.g);
    else if (tr.k === 'whoosh') this.sWhoosh();
    else if (tr.k === 'gulp') this.sGulp();
    else if (tr.k === 'chew') this.sChew(tr.animal);
    else if (tr.k === 'bell') this.sBell(tr.g);
    else if (tr.k === 'voice') this.sVoice(tr.animal, tr.g, !!tr.baby);
    else if (tr.k === 'fanfare') this.sFanfare();
    else if (tr.k === 'dive') this.sDive();
    else if (tr.k === 'emerge') this.sEmerge(tr.biome);
    else if (tr.k === 'spit') this.sSpit();
    else if (tr.k === 'yawn') this.sYawn();
    else if (tr.k === 'party') this.sParty();
    else if (tr.k === 'chime') this.sChime();
  }

  private scheduleMusic = () => {
    const c = this.ctx;
    const mGain = this.musicGain;
    if (!c || !mGain) return;
    while (this.mNext < c.currentTime + 0.32) {
      const s = this.mStep % 32;
      const bar = Math.floor(s / 8);
      const m = MEL[s] + (this.mLoop % 2 === 1 && s >= 28 ? 12 : 0);
      const b = this.currentBiome;
      const isWater = b === 'mar' || b === 'aquario';
      const isNight = b === 'halloween' || b === 'espaco';
      const isRobo = b === 'robo';
      const isBell = b === 'polonorte' || b === 'doces';
      const leadType: OscillatorType = isWater || isNight || isBell ? 'sine' : isRobo ? 'square' : 'triangle';

      this.tone({
        f: n2f(b === 'halloween' ? m - 12 : isBell ? m + 12 : m),
        type: leadType,
        t0: this.mNext,
        dur: isWater || isNight || isBell ? 0.28 : 0.22,
        g: isRobo ? 0.075 : isWater ? 0.14 : 0.13,
        filter: isRobo ? 1900 : undefined,
        dest: mGain,
        attack: 0.012,
      });

      if (s % 4 === 2) {
        CHORDS[bar].forEach((mm) => {
          this.tone({ f: n2f(mm), t0: this.mNext, dur: 0.18, g: 0.045, dest: mGain });
        });
      }
      if (s % 8 === 0) {
        this.tone({ f: n2f(BASS[bar]), type: 'triangle', t0: this.mNext, dur: 0.4, g: 0.15, dest: mGain });
      }
      if (s % 8 === 4) {
        this.tone({ f: n2f(BASS[bar] + 7), type: 'triangle', t0: this.mNext, dur: 0.3, g: 0.11, dest: mGain });
      }
      this.noise({
        t0: this.mNext,
        dur: 0.03,
        g: s % 2 ? 0.016 : 0.03,
        filter: isWater ? 4500 : 7000,
        fType: 'highpass',
        dest: mGain,
      });

      this.mNext += STEPD;
      this.mStep++;
      if (this.mStep % 32 === 0) this.mLoop++;
    }
  };

  startMusic() {
    if (!this.ctx || !this.musicFade || !this.cfg.musicOn || this.musicTimer) return;
    this.resume();
    this.musicFade.gain.setTargetAtTime(1, this.ctx.currentTime, 0.12);
    this.mStep = 0;
    this.mLoop = 0;
    this.mNext = this.ctx.currentTime + 0.08;
    this.lastFade = 1;
    this.musicTimer = setInterval(this.scheduleMusic, 90);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.ctx && this.musicFade) {
      this.musicFade.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
    }
    this.lastFade = -1;
  }

  setMusicFade(v: number) {
    if (!this.ctx || !this.musicFade || !this.musicTimer) return;
    if (Math.abs(v - this.lastFade) < 0.03) return;
    this.lastFade = v;
    this.musicFade.gain.setTargetAtTime(Math.max(0.0001, v), this.ctx.currentTime, 0.1);
  }
}
