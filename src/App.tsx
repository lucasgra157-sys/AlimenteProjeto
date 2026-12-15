import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Compass,
  Dices,
  Download,
  Film,
  Grid,
  Hand,
  Image as ImageIcon,
  Music,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Shuffle,
  SkipForward,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
  Waves,
  X,
} from 'lucide-react';
import { SeoThumbnailStudio } from './components/SeoThumbnailStudio';
import { makeRenderer, OX, OY, type StudioRenderer } from './engine/art';
import { StudioAudio } from './engine/audio';
import {
  ALL_ANIMALS,
  BIOME_ORDER,
  BIOMES,
  DEFAULT_REACTIONS,
  FEED_MODE_OPTIONS,
  FOODS,
  getAnimalById,
  getAnimalIndexInBiome,
  getEffectiveFoodKind,
  getRouteBiomes,
  REACTION_OPTIONS,
} from './engine/biomes';
import {
  applyFeed,
  clamp,
  computeLayout,
  computeScene,
  easeInOut,
  findSeg,
  flightPose,
  lerp,
  mouthStatic,
  pushBurst,
  buildTimeline,
} from './engine/timeline';
import type {
  AnimalPose,
  BannerState,
  BiomeId,
  FeedMode,
  Particle,
  ReactionConfig,
  SceneRoute,
  SceneState,
  StageLayout,
  StudioConfig,
  TimelineData,
  TransitionState,
} from './engine/types';

const NEUTRAL_POSE: AnimalPose = {
  pop: 1,
  bob: 0,
  tilt: 0,
  blink: 0,
  mouth: 0.3,
  happy: 0,
  chew: -1,
  ear: 0,
  jaw: 0,
  wing: 0,
  pupilX: 0,
  pupilY: 0.1,
  bubble: 0,
  shake: 0,
  glow: 0,
  belly: 0,
  heartEyes: 0,
  starEyes: 0,
  gross: 0,
  sleep: 0,
  dance: 0,
  rumble: 0,
  blush: 0,
  baby: 0,
  partyHat: 0,
};

const ROUTE_OPTIONS: { id: SceneRoute; label: string; desc: string }[] = [
  { id: 'brasil-selvagem', label: 'Brasil Selvagem', desc: 'Pantanal ↔ Amazônia ↔ Cerrado: 15 animais brasileiros!' },
  { id: 'pantanal', label: 'Pantanal', desc: 'Capivara, Tuiuiú, Onça-Pintada, Jacaré e Tamanduá' },
  { id: 'amazonia', label: 'Amazônia', desc: 'Arara-Azul, Boto-Rosa, Preguiça, Tucano e Mico-Leão' },
  { id: 'cerrado', label: 'Cerrado', desc: 'Lobo-Guará, Tatu-Bola, Sagui, Quati e Papagaio' },
  { id: 'gelo-deserto', label: 'Gelo ↔ Deserto', desc: 'Do Polo Norte gelado às Dunas do Deserto' },
  { id: 'floresta-mar', label: 'Floresta ↔ Mar', desc: 'Viagem fluida entre mata e oceano' },
  { id: 'halloween-robo', label: 'Halloween ↔ Robôs', desc: 'Portal mágico do Halloween para a Oficina dos Robôs' },
  { id: 'tour-completo', label: 'Viagem 6 Mundos', desc: 'Pantanal, Amazônia, Polo Norte, Deserto, Circo e Espaço' },
  { id: 'polonorte', label: 'Polo Norte', desc: 'Pinguim, Urso Polar, Foca, Rena e Raposa Ártica' },
  { id: 'deserto', label: 'Deserto', desc: 'Camelo, Suricato, Feneco, Cobrinha e Escorpião' },
  { id: 'aquario', label: 'Aquário', desc: 'Peixe-Palhaço, Água-Viva, Estrela-Mar, Tubarão Bebê e Caranguejo' },
  { id: 'jardim', label: 'Jardim', desc: 'Abelhinha, Borboleta, Joaninha, Caracol e Passarinho' },
  { id: 'australia', label: 'Austrália', desc: 'Coala, Canguru, Ornitorrinco, Vombate e Emu' },
  { id: 'circo', label: 'Circo Mágico', desc: 'Urso Palhaço, Foca Artista, Dumbo, Coelho Mágico e Leão' },
  { id: 'espaco', label: 'Espaço', desc: 'Alienígena, Cão Astronauta, Foguetinho, Gato Cometa e Monstro Lunar' },
  { id: 'dinossauros', label: 'Dinossauros', desc: 'T-Rex Fofo, Triceratops, Braquiossauro, Estegossauro e Pterodáctilo' },
  { id: 'doces', label: 'Reino dos Doces', desc: 'Urso de Goma, Gato Sorvete, Coelho Choco, Sapo Pudim e Ovelha' },
  { id: 'fazenda', label: 'Fazenda', desc: 'Gato, Cachorro, Coelho, Vaca e Galinha' },
  { id: 'floresta', label: 'Floresta', desc: 'Raposa, Urso, Sapo, Esquilo e Macaco' },
  { id: 'mar', label: 'Fundo do Mar', desc: 'Baleia, Tartaruga, Polvo, Golfinho e Cavalo-Marinho' },
  { id: 'savana', label: 'Savana', desc: 'Leão, Elefante, Girafa, Hipopótamo e Zebra' },
  { id: 'halloween', label: 'Halloween', desc: 'Fantasminha, Morcego, Gato Bruxo, Abóbora e Múmia' },
  { id: 'robo', label: 'Oficina Robôs', desc: 'Robô-Rex, Mecha-Gato, Aero-Bot, Robô-Cão e Astro-Bot' },
];

function fmtTime(s: number): string {
  const sec = Math.max(0, Math.round(s));
  const m = Math.floor(sec / 60);
  return `${m < 10 ? '0' : ''}${m}:${sec % 60 < 10 ? '0' : ''}${sec % 60}`;
}

function randSeed(): number {
  return Math.floor(Math.random() * 900000) + 100000;
}

function createDefaultConfig(): StudioConfig {
  const counts: Record<string, number> = {};
  ALL_ANIMALS.forEach((a) => {
    counts[a.id] = 3;
  });
  return {
    route: 'brasil-selvagem',
    feedMode: 'normal',
    reactions: { ...DEFAULT_REACTIONS },
    counts,
    speed: 1,
    gap: 0.6,
    transitionDur: 3.2,
    target: 0,
    order: 'grouped',
    format: '16:9',
    fps: 30,
    musicOn: true,
    musicVol: 70,
    sfxOn: true,
    sfxVol: 85,
    master: true,
    loop: false,
    focus: 'all',
    seed: randSeed(),
  };
}

function loadConfig(): StudioConfig {
  const def = createDefaultConfig();
  try {
    const raw = localStorage.getItem('alimente-cfg-v3') || localStorage.getItem('alimente-cfg-v2');
    if (!raw) return def;
    const sv = JSON.parse(raw);
    if (sv.route && ROUTE_OPTIONS.some((r) => r.id === sv.route)) def.route = sv.route;
    if (sv.feedMode && FEED_MODE_OPTIONS.some((m) => m.id === sv.feedMode)) def.feedMode = sv.feedMode;
    if (sv.reactions && typeof sv.reactions === 'object') {
      (Object.keys(DEFAULT_REACTIONS) as (keyof ReactionConfig)[]).forEach((k) => {
        if (typeof sv.reactions[k] === 'boolean') def.reactions[k] = sv.reactions[k];
      });
    }
    (['speed', 'gap', 'transitionDur', 'target', 'fps', 'musicVol', 'sfxVol', 'seed'] as const).forEach((k) => {
      if (typeof sv[k] === 'number' && isFinite(sv[k])) {
        (def as unknown as Record<string, number>)[k] = sv[k];
      }
    });
    (['musicOn', 'sfxOn', 'master', 'loop'] as const).forEach((k) => {
      if (typeof sv[k] === 'boolean') {
        (def as unknown as Record<string, boolean>)[k] = sv[k];
      }
    });
    if (sv.order === 'grouped' || sv.order === 'intercalado') def.order = sv.order;
    if (sv.format === '16:9' || sv.format === '9:16') def.format = sv.format;
    if (sv.counts) {
      ALL_ANIMALS.forEach((a) => {
        const v = Math.round(sv.counts[a.id]);
        if (v >= 1 && v <= 8) def.counts[a.id] = v;
      });
    }
  } catch {
    // ignore storage errors
  }
  return def;
}

interface MiniPortraitProps {
  animalId: string;
  renderer: StudioRenderer | null;
  size?: number;
}

const MiniPortrait: React.FC<MiniPortraitProps> = React.memo(({ animalId, renderer, size = 32 }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || !renderer) return;
    cv.width = 64;
    cv.height = 64;
    const g = cv.getContext('2d');
    if (!g) return;
    g.clearRect(0, 0, 64, 64);
    const fc = renderer.renderFace(animalId, NEUTRAL_POSE);
    g.drawImage(fc, OX - 150, OY - 165, 300, 300, 0, 0, 64, 64);
  }, [animalId, renderer]);
  return <canvas ref={ref} style={{ width: size, height: size }} className="shrink-0" aria-hidden="true" />;
});

interface MiniFoodProps {
  foodId: string;
  renderer: StudioRenderer | null;
  size?: number;
}

const MiniFood: React.FC<MiniFoodProps> = React.memo(({ foodId, renderer, size = 40 }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || !renderer) return;
    cv.width = 64;
    cv.height = 64;
    const g = cv.getContext('2d');
    if (!g) return;
    g.clearRect(0, 0, 64, 64);
    const sp = renderer.sprites[foodId];
    const spr = Array.isArray(sp) ? sp[0] : sp;
    if (spr) g.drawImage(spr, 0, 0, 160, 160, 2, 2, 60, 60);
  }, [foodId, renderer]);
  return <canvas ref={ref} style={{ width: size, height: size }} className="shrink-0" aria-hidden="true" />;
});

interface SandboxFood {
  id: string;
  animal: string;
  kind: string;
  slot: number;
  hx: number;
  hy: number;
  x: number;
  y: number;
  rot: number;
  scale: number;
  alpha: number;
  state: 'rest' | 'drag' | 'fly' | 'return' | 'eaten';
  enter: boolean;
  frame: number;
  phase: number;
  mystery?: boolean;
  parachute?: boolean;
  dropY?: number;
  shadow?: { x: number; y: number; s: number; a: number } | null;
}

interface SandboxFlight {
  food: SandboxFood;
  from: { x: number; y: number };
  target: string | null;
  correct: boolean;
  t0: number;
  dur: number;
  ev?: { seed: number; arcH: number; side: number; spins: number; rot0: number; phase: number; dur: number; animal: string };
  gulp?: boolean;
  chew?: boolean;
  burst?: boolean;
}

interface SandboxState {
  biome: BiomeId;
  time: number;
  foods: SandboxFood[];
  flights: SandboxFlight[];
  particles: Particle[];
  eaten: Record<string, number>;
  anim: Record<string, { shakeUntil: number; happyUntil: number; hintUntil: number; grossUntil: number }>;
  celebrate: number;
  drag: { food: SandboxFood; dx: number; dy: number } | null;
  hover: string | null;
  confettiAcc: number;
  quizTarget: string | null;
  zzzAcc: number;
}

interface ExportModalState {
  open: boolean;
  status: 'running' | 'done' | 'error';
  res: string;
  fps: string;
  dur: string;
  isMp4: boolean;
  codecTxt: string;
  pct: number;
  elapsed: string;
  remain: string;
  doneSize: string;
  videoUrl: string;
  downloadName: string;
  errorMsg: string;
}

export default function App() {
  const [cfg, setCfg] = useState<StudioConfig>(loadConfig);
  const [mode, setMode] = useState<'studio' | 'sandbox' | 'seo'>('studio');
  const [sandboxBiome, setSandboxBiome] = useState<BiomeId>('pantanal');
  const [playing, setPlaying] = useState(false);
  const [autoFlag, setAutoFlag] = useState(false);
  const [pristine, setPristine] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeBiome, setActiveBiome] = useState<BiomeId>(() => getRouteBiomes(loadConfig().route)[0]);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [rendererReady, setRendererReady] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; msg: string; kind: 'ok' | 'warn' | 'info' }[]>([]);
  const [sandboxFinished, setSandboxFinished] = useState(false);
  const [sbProgress, setSbProgress] = useState<{ done: number; total: number; counts: Record<string, number> }>({
    done: 0,
    total: 15,
    counts: {},
  });
  const [exportState, setExportState] = useState<ExportModalState>({
    open: false,
    status: 'running',
    res: '1920 × 1080',
    fps: '30 FPS',
    dur: '00:00',
    isMp4: true,
    codecTxt: 'MP4 · H.264 + AAC',
    pct: 0,
    elapsed: '00:00',
    remain: '00:00',
    doneSize: '',
    videoUrl: '',
    downloadName: '',
    errorMsg: '',
  });

  const stageRef = useRef<HTMLCanvasElement | null>(null);
  const tlCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const tlWrapRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<StudioRenderer | null>(null);
  const audioRef = useRef<StudioAudio | null>(null);

  const cfgRef = useRef(cfg);
  cfgRef.current = cfg;

  const tl = useMemo(() => buildTimeline(cfg), [cfg]);
  const tlRef = useRef<TimelineData>(tl);
  tlRef.current = tl;

  // Mutable animation loop refs for 60fps Canvas rendering without React re-render overhead
  const tRef = useRef(0);
  const playingRef = useRef(false);
  const autoFlagRef = useRef(false);
  const modeRef = useRef<'studio' | 'sandbox' | 'seo'>('studio');
  const previewStopRef = useRef<number | null>(null);
  const trigIdxRef = useRef(0);
  const hoverIdRef = useRef<string | null>(null);
  const lastSceneRef = useRef<{ scene: SceneState; lay: StageLayout } | null>(null);
  const lastBiomeRef = useRef<BiomeId>(activeBiome);
  const manualTransRef = useRef<{
    active: boolean;
    fromBiome: BiomeId;
    toBiome: BiomeId;
    startTs: number;
    dur: number;
  } | null>(null);

  const sbRef = useRef<SandboxState | null>(null);
  const expRef = useRef<{
    rec: MediaRecorder;
    chunks: Blob[];
    mime: string;
    ext: string;
    start: number;
    cancelled: boolean;
    hiddenPaused: boolean;
    tracks: MediaStreamTrack[];
    finishing: boolean;
  } | null>(null);

  const lastUrlRef = useRef<string | null>(null);

  const toast = useCallback((msg: string, kind: 'ok' | 'warn' | 'info' = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, msg, kind }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2600);
  }, []);

  // Persist config
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem('alimente-cfg-v3', JSON.stringify(cfg));
      } catch {
        // ignore
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [cfg]);

  // Initialize Renderer, Audio, and dynamic canonical/og:url once
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;
    let ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;

    const stage = stageRef.current;
    if (!stage) return;
    const renderer = makeRenderer(stage);
    rendererRef.current = renderer;
    audioRef.current = new StudioAudio(cfgRef.current);
    setRendererReady(true);
  }, []);

  // Keep Audio config synced
  useEffect(() => {
    audioRef.current?.updateConfig(cfg, activeBiome);
  }, [cfg, activeBiome]);

  const resetTriggers = useCallback((timeVal: number) => {
    const triggers = tlRef.current.triggers;
    let idx = 0;
    while (idx < triggers.length && triggers[idx].t <= timeVal) idx++;
    trigIdxRef.current = idx;
  }, []);

  // Trigger fluid manual transition when route changes to a single biome or sandbox biome changes
  const triggerBiomeTransition = useCallback((fromBiome: BiomeId, toBiome: BiomeId, dur = 2.4) => {
    if (fromBiome === toBiome) return;
    manualTransRef.current = {
      active: true,
      fromBiome,
      toBiome,
      startTs: performance.now(),
      dur,
    };
    const audio = audioRef.current;
    if (audio && audio.ensure()) {
      audio.resume();
      if (toBiome === 'mar' || toBiome === 'aquario') audio.sDive();
      else audio.sEmerge(toBiome);
    }
  }, []);

  // Draw timeline bar canvas
  const drawTimelineBar = useCallback(() => {
    const wrap = tlWrapRef.current;
    const cv = tlCanvasRef.current;
    if (!wrap || !cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = wrap.clientWidth || 600;
    const h = wrap.clientHeight || 54;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    const g = cv.getContext('2d');
    if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);

    tl.segs.forEach((s) => {
      const x = (s.t0 / tl.duration) * w;
      const x2 = (s.t1 / tl.duration) * w;
      const ww = Math.max(0.5, x2 - x - 0.5);
      let col = BIOMES[s.biome].accent;
      if (s.type === 'intro') col = '#D9A05B';
      else if (s.type === 'restock') col = '#FFB03A';
      else if (s.type === 'idle') col = '#8A6A45';
      else if (s.type === 'wrong-feed') col = '#A3E635';
      else if (s.type === 'quiz') col = '#FACC15';
      else if (s.type === 'transition') col = s.toBiome === 'mar' || s.toBiome === 'aquario' ? '#38BDF8' : '#4ADE80';
      else if (s.animal) col = getAnimalById(s.animal).color;

      if (s.type === 'finale') {
        const gr = g.createLinearGradient(x, 0, x2, 0);
        gr.addColorStop(0, '#FF7BAC');
        gr.addColorStop(1, '#FFB03A');
        g.fillStyle = gr;
      } else {
        g.fillStyle = col;
      }
      g.globalAlpha = s.type === 'gap' ? 0.28 : 1;
      g.fillRect(x, 4, ww, h - 8);
      g.globalAlpha = 1;

      if (s.type === 'feed' && (s.idx || 0) % 2 === 1) {
        g.fillStyle = 'rgba(255,255,255,.16)';
        g.fillRect(x, 4, ww, h - 8);
      }
      if (s.type === 'transition') {
        g.fillStyle = 'rgba(255,255,255,.35)';
        g.fillRect(x, 4, ww, 6);
        g.fillRect(x, h - 10, ww, 6);
      }
      if (s.type === 'banner') {
        g.fillStyle = 'rgba(0,0,0,.28)';
        g.fillRect(x, 4, ww, h - 8);
        g.fillStyle = 'rgba(255,255,255,.85)';
        g.fillRect(x + 1, h / 2 - 2, Math.max(1, ww - 2), 4);
      }
    });
  }, [tl]);

  useEffect(() => {
    drawTimelineBar();
    const onResize = () => drawTimelineBar();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [drawTimelineBar]);

  // Rebuild stage dimensions when format or timeline changes
  useEffect(() => {
    const stage = stageRef.current;
    const renderer = rendererRef.current;
    if (!stage || !renderer) return;
    const firstB = tl.biomesSequence[0];
    const lay = computeLayout(cfg.format, firstB, tl.counts, cfg.feedMode);
    if (stage.width !== lay.W || stage.height !== lay.H) {
      stage.width = lay.W;
      stage.height = lay.H;
    }
    renderer.rebuild(lay);
    if (tRef.current > tl.duration) {
      tRef.current = tl.duration;
      setCurrentTime(tl.duration);
    }
    resetTriggers(tRef.current);
  }, [cfg.format, cfg.feedMode, tl, resetTriggers]);

  // Sandbox initialization
  const initSandbox = useCallback(
    (targetBiome: BiomeId) => {
      const fm = cfgRef.current.feedMode;
      const lay = computeLayout(cfgRef.current.format, targetBiome, cfgRef.current.counts, fm);
      const bAnimals = BIOMES[targetBiome].animals;
      const eaten: Record<string, number> = {};
      const anim: Record<string, { shakeUntil: number; happyUntil: number; hintUntil: number; grossUntil: number }> = {};
      const foods: SandboxFood[] = [];
      let total = 0;

      bAnimals.forEach((a, ai) => {
        const count = cfgRef.current.counts[a.id] || 3;
        total += count;
        eaten[a.id] = 0;
        anim[a.id] = { shakeUntil: 0, happyUntil: 0, hintUntil: 0, grossUntil: 0 };
        const effectiveKind = getEffectiveFoodKind(a.id, fm);
        for (let i = 0; i < count; i++) {
          const slot = lay.slots[a.id][i];
          foods.push({
            id: `${a.id}_${i}`,
            animal: a.id,
            kind: effectiveKind,
            slot: i,
            hx: slot.x,
            hy: slot.y,
            x: slot.x,
            y: slot.y,
            rot: 0,
            scale: lay.foodScale,
            alpha: 1,
            state: 'rest',
            enter: false,
            frame: 0,
            phase: ai * 1.3 + i * 0.8,
            mystery: fm === 'surpresa',
            parachute: fm === 'chuva-comida',
            dropY: fm === 'chuva-comida' ? 180 + ai * 90 + i * 45 : 0,
          });
        }
      });

      sbRef.current = {
        biome: targetBiome,
        time: 0,
        foods,
        flights: [],
        particles: [],
        eaten,
        anim,
        celebrate: -1,
        drag: null,
        hover: null,
        confettiAcc: 0,
        quizTarget: fm === 'quem-come' ? bAnimals[0].id : null,
        zzzAcc: 0,
      };
      setSandboxFinished(false);
      setSbProgress({ done: 0, total, counts: { ...eaten } });
    },
    []
  );

  // Sync Sandbox layout on format, counts or feedMode change while in sandbox mode
  useEffect(() => {
    if (mode === 'sandbox') {
      initSandbox(sandboxBiome);
    }
  }, [mode, sandboxBiome, cfg.format, cfg.counts, cfg.feedMode, initSandbox]);

  const seek = useCallback(
    (nt: number) => {
      const clamped = clamp(nt, 0, tlRef.current.duration);
      tRef.current = clamped;
      setCurrentTime(clamped);
      setPristine(false);
      resetTriggers(clamped);
    },
    [resetTriggers]
  );

  const play = useCallback(() => {
    if (modeRef.current !== 'studio' || expRef.current) return;
    const audio = audioRef.current;
    if (audio) {
      audio.ensure();
      audio.resume();
    }
    setPristine(false);
    if (tRef.current >= tlRef.current.duration - 0.001) {
      tRef.current = 0;
      resetTriggers(0);
    }
    playingRef.current = true;
    setPlaying(true);
    audio?.startMusic();
  }, [resetTriggers]);

  const pause = useCallback(() => {
    playingRef.current = false;
    autoFlagRef.current = false;
    previewStopRef.current = null;
    setPlaying(false);
    setAutoFlag(false);
    audioRef.current?.stopMusic();
  }, []);

  const restart = useCallback(() => {
    seek(0);
  }, [seek]);

  const nextStep = useCallback(() => {
    const phases = tlRef.current.phases;
    for (let i = 0; i < phases.length; i++) {
      if (phases[i].t0 > tRef.current + 0.05) {
        seek(phases[i].t0);
        return;
      }
    }
    seek(0);
  }, [seek]);

  const startAutoPlay = useCallback(() => {
    if (modeRef.current !== 'studio' || expRef.current) return;
    const audio = audioRef.current;
    if (audio) {
      audio.ensure();
      audio.resume();
    }
    tRef.current = 0;
    resetTriggers(0);
    setCurrentTime(0);
    setPristine(false);
    playingRef.current = true;
    autoFlagRef.current = true;
    setPlaying(true);
    setAutoFlag(true);
    audio?.startMusic();
  }, [resetTriggers]);

  // Preview the fluid Pantanal <-> Amazônia transition immediately!
  const previewBrazilTransition = useCallback(() => {
    if (modeRef.current === 'sandbox') {
      const nextB: BiomeId = sandboxBiome === 'pantanal' ? 'amazonia' : 'pantanal';
      triggerBiomeTransition(sandboxBiome, nextB, 2.8);
      setSandboxBiome(nextB);
      toast(
        nextB === 'amazonia' ? 'Voando do Pantanal para a Amazônia!' : 'Voltando para o Pantanal Brasileiro!',
        'ok'
      );
      return;
    }

    if (cfgRef.current.route !== 'brasil-selvagem' && cfgRef.current.route !== 'tour-completo') {
      const nextRoute: SceneRoute = 'brasil-selvagem';
      const nextCfg = { ...cfgRef.current, route: nextRoute, focus: 'all' };
      const nextTl = buildTimeline(nextCfg);
      setCfg(nextCfg);
      tlRef.current = nextTl;
      const transSeg = nextTl.segs.find((s) => s.type === 'transition');
      if (transSeg) {
        tRef.current = Math.max(0, transSeg.t0 - 0.15);
        setCurrentTime(tRef.current);
        resetTriggers(tRef.current);
        previewStopRef.current = transSeg.t1 + 0.8;
        play();
        toast('Prévia da transição Pantanal → Amazônia!', 'ok');
      }
    } else {
      const transSeg = tlRef.current.segs.find(
        (s) => s.type === 'transition' && (s.toBiome === 'amazonia' || s.toBiome === 'cerrado')
      );
      if (transSeg) {
        seek(Math.max(0, transSeg.t0 - 0.15));
        previewStopRef.current = transSeg.t1 + 0.8;
        play();
        toast('Prévia da transição Brasil Selvagem!', 'ok');
      }
    }
  }, [sandboxBiome, triggerBiomeTransition, play, seek, resetTriggers, toast]);

  // Preview the fluid Floresta <-> Mar transition immediately!
  const previewForestSeaTransition = useCallback(() => {
    if (modeRef.current === 'sandbox') {
      const nextB: BiomeId = sandboxBiome === 'mar' ? 'floresta' : 'mar';
      triggerBiomeTransition(sandboxBiome, nextB, 2.8);
      setSandboxBiome(nextB);
      toast(
        nextB === 'mar' ? 'Mergulhando da Floresta para o Fundo do Mar!' : 'Emergindo do Mar para a Floresta!',
        'ok'
      );
      return;
    }

    if (cfgRef.current.route !== 'floresta-mar') {
      const nextRoute: SceneRoute = 'floresta-mar';
      const nextCfg = { ...cfgRef.current, route: nextRoute, focus: 'all' };
      const nextTl = buildTimeline(nextCfg);
      setCfg(nextCfg);
      tlRef.current = nextTl;
      const transSeg = nextTl.segs.find((s) => s.type === 'transition');
      if (transSeg) {
        tRef.current = Math.max(0, transSeg.t0 - 0.15);
        setCurrentTime(tRef.current);
        resetTriggers(tRef.current);
        previewStopRef.current = transSeg.t1 + 0.8;
        play();
        toast('Prévia da transição fluida Floresta → Fundo do Mar!', 'ok');
      }
    } else {
      const transSeg = tlRef.current.segs.find((s) => s.type === 'transition' && (s.toBiome === 'mar' || s.fromBiome === 'mar'));
      if (transSeg) {
        seek(Math.max(0, transSeg.t0 - 0.15));
        previewStopRef.current = transSeg.t1 + 0.8;
        play();
        toast('Prévia da transição fluida Floresta ↔ Mar!', 'ok');
      }
    }
  }, [sandboxBiome, triggerBiomeTransition, play, seek, resetTriggers, toast]);

  // Preview the fluid Halloween <-> Robôs transition immediately!
  const previewHalloweenRoboTransition = useCallback(() => {
    if (modeRef.current === 'sandbox') {
      const nextB: BiomeId = sandboxBiome === 'robo' ? 'halloween' : 'robo';
      triggerBiomeTransition(sandboxBiome, nextB, 2.8);
      setSandboxBiome(nextB);
      toast(
        nextB === 'robo'
          ? 'Ativando Oficina dos Robôs!'
          : 'Abrindo portal para Noite de Halloween!',
        'ok'
      );
      return;
    }

    if (cfgRef.current.route !== 'halloween-robo') {
      const nextRoute: SceneRoute = 'halloween-robo';
      const nextCfg = { ...cfgRef.current, route: nextRoute, focus: 'all' };
      const nextTl = buildTimeline(nextCfg);
      setCfg(nextCfg);
      tlRef.current = nextTl;
      const transSeg = nextTl.segs.find((s) => s.type === 'transition');
      if (transSeg) {
        tRef.current = Math.max(0, transSeg.t0 - 0.15);
        setCurrentTime(tRef.current);
        resetTriggers(tRef.current);
        previewStopRef.current = transSeg.t1 + 0.8;
        play();
        toast('Prévia da transição Halloween → Robôs!', 'ok');
      }
    } else {
      const transSeg = tlRef.current.segs.find(
        (s) => s.type === 'transition' && (s.toBiome === 'robo' || s.toBiome === 'halloween')
      );
      if (transSeg) {
        seek(Math.max(0, transSeg.t0 - 0.15));
        previewStopRef.current = transSeg.t1 + 0.8;
        play();
        toast('Prévia da transição Halloween ↔ Robôs!', 'ok');
      }
    }
  }, [sandboxBiome, triggerBiomeTransition, play, seek, resetTriggers, toast]);

  // Switch Mode
  const handleModeSwitch = useCallback(
    (m: 'studio' | 'sandbox' | 'seo') => {
      if (expRef.current) return;
      modeRef.current = m;
      setMode(m);
      if (m === 'sandbox') {
        playingRef.current = false;
        autoFlagRef.current = false;
        setPlaying(false);
        setAutoFlag(false);
        audioRef.current?.stopMusic();
        const startB = BIOME_ORDER.includes(activeBiome) ? activeBiome : 'floresta';
        setSandboxBiome(startB);
        initSandbox(startB);
        const audio = audioRef.current;
        if (audio) {
          audio.ensure();
          audio.resume();
          audio.startMusic();
        }
      } else {
        if (m === 'seo') {
          playingRef.current = false;
          autoFlagRef.current = false;
          setPlaying(false);
          setAutoFlag(false);
        }
        audioRef.current?.stopMusic();
        sbRef.current = null;
      }
    },
    [activeBiome, initSandbox]
  );

  // Sandbox flight starter
  const sbStartFlight = useCallback((food: SandboxFood, target: string | null, correct: boolean) => {
    const sb = sbRef.current;
    const audio = audioRef.current;
    if (!sb) return;
    const T = sb.time;
    const fm = cfgRef.current.feedMode;
    const durScale = fm === 'turbo' ? 0.65 : 1;
    food.mystery = false;
    food.parachute = false;
    food.dropY = 0;

    if (correct && target) {
      const ev = {
        seed: Math.floor(Math.random() * 1e9),
        arcH: 150,
        side: (Math.random() - 0.5) * 120,
        spins: 1.0,
        rot0: 0,
        phase: Math.random() * 6,
        dur: 2.3 * durScale,
        animal: target,
      };
      sb.flights.push({ food, from: { x: food.x, y: food.y }, target, correct: true, t0: T, dur: 2.3 * durScale, ev });
      food.state = 'fly';
      audio?.sPop(0.8);
      audio?.sWhoosh();
    } else {
      sb.flights.push({ food, from: { x: food.x, y: food.y }, target, correct: false, t0: T, dur: 0.78 });
      food.state = 'return';
      if (target && sb.anim[target]) {
        sb.anim[target].shakeUntil = T + 0.75;
        if (fm === 'comida-errada' || cfgRef.current.reactions.grossSpit) {
          sb.anim[target].grossUntil = T + 1.05;
          audio?.sSpit();
          const a = getAnimalById(target);
          toast(`${a.name} cuspiu! Eca, essa comida é d${getAnimalById(food.animal).article === 'A' ? 'a' : 'o'} ${getAnimalById(food.animal).name}!`, 'warn');
        } else {
          audio?.sOops();
        }
      } else {
        audio?.sOops();
      }
      if (sb.anim[food.animal]) sb.anim[food.animal].hintUntil = T + 2.2;
    }
  }, [toast]);

  // Main Animation Loop
  useEffect(() => {
    let rafId = 0;
    let lastTs = 0;
    let hudSyncCounter = 0;

    const tick = (ts: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.1, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      const renderer = rendererRef.current;
      const stage = stageRef.current;
      if (!renderer || !stage) return;

      // Update manual transition state if active
      let activeManualTrans: TransitionState | null = null;
      if (manualTransRef.current && manualTransRef.current.active) {
        const mt = manualTransRef.current;
        const u = (ts - mt.startTs) / (mt.dur * 1000);
        if (u >= 1) {
          manualTransRef.current = null;
        } else {
          activeManualTrans = { active: true, fromBiome: mt.fromBiome, toBiome: mt.toBiome, u };
        }
      }

      if (modeRef.current === 'studio') {
        const curTl = tlRef.current;
        const curCfg = cfgRef.current;

        if (playingRef.current) {
          const prev = tRef.current;
          tRef.current = Math.min(tRef.current + dt, curTl.duration);

          if (tRef.current - prev < 0.6) {
            while (trigIdxRef.current < curTl.triggers.length && curTl.triggers[trigIdxRef.current].t <= tRef.current) {
              const tr = curTl.triggers[trigIdxRef.current];
              if (tr.t > prev) audioRef.current?.fireSfx(tr);
              trigIdxRef.current++;
            }
          } else {
            resetTriggers(tRef.current);
          }

          if (previewStopRef.current != null && tRef.current >= previewStopRef.current) {
            pause();
          }

          const seg = findSeg(curTl.segs, tRef.current);
          if (seg.type === 'finale') {
            audioRef.current?.setMusicFade(clamp((seg.t1 - tRef.current) / 2.2, 0, 1));
          } else {
            audioRef.current?.setMusicFade(1);
          }

          if (tRef.current >= curTl.duration - 0.0001) {
            if (expRef.current) {
              if (!expRef.current.finishing) {
                expRef.current.finishing = true;
                playingRef.current = false;
                setPlaying(false);
                audioRef.current?.stopMusic();
                setTimeout(() => {
                  if (expRef.current && expRef.current.rec.state !== 'inactive') {
                    try {
                      expRef.current.rec.stop();
                    } catch {
                      // ignore
                    }
                  }
                }, 350);
              }
            } else if (curCfg.loop) {
              tRef.current = 0;
              resetTriggers(0);
            } else {
              pause();
            }
          }
        }

        const { scene, lay } = computeScene(tRef.current, curTl, curCfg, activeManualTrans);
        scene.hoverId = hoverIdRef.current;
        lastSceneRef.current = { scene, lay };

        if (stage.width !== lay.W || stage.height !== lay.H) {
          stage.width = lay.W;
          stage.height = lay.H;
        }
        renderer.draw(scene, lay);

        // Sync audio biome & lightweight UI state at ~15fps or on biome/phase change
        hudSyncCounter++;
        const biomeChanged = lastBiomeRef.current !== scene.biome;
        if (biomeChanged) {
          lastBiomeRef.current = scene.biome;
          setActiveBiome(scene.biome);
          audioRef.current?.setBiome(scene.biome);
        }

        if (playingRef.current || biomeChanged || hudSyncCounter % 6 === 0) {
          setCurrentTime(tRef.current);
          let pi = 0;
          for (let i = curTl.phases.length - 1; i >= 0; i--) {
            if (tRef.current >= curTl.phases[i].t0) {
              pi = i;
              break;
            }
          }
          setPhaseIdx(pi);
        }

        if (expRef.current) {
          const e = expRef.current;
          const p = clamp(tRef.current / curTl.duration, 0, 1);
          const el = (performance.now() - e.start) / 1000;
          setExportState((prev) => ({
            ...prev,
            pct: Math.round(p * 100),
            elapsed: fmtTime(el),
            remain: p > 0.02 ? fmtTime((el * (1 - p)) / p) : fmtTime(curTl.duration),
          }));
        }
      } else if (sbRef.current) {
        // SANDBOX LOOP
        const sb = sbRef.current;
        const audio = audioRef.current;
        const fm = cfgRef.current.feedMode;
        const rx = cfgRef.current.reactions;
        const lay = computeLayout(cfgRef.current.format, sb.biome, cfgRef.current.counts, fm);
        sb.time += dt;
        const T = sb.time;
        const bAnimals = BIOMES[sb.biome].animals;

        // Parachute descent in chuva-comida mode
        sb.foods.forEach((sf) => {
          if (sf.state === 'rest' && sf.dropY && sf.dropY > 0) {
            sf.dropY = Math.max(0, sf.dropY - dt * 115);
            if (sf.dropY <= 2) sf.parachute = false;
          }
        });

        for (let i = sb.flights.length - 1; i >= 0; i--) {
          const f = sb.flights[i];
          const u = (T - f.t0) / f.dur;
          const food = f.food;
          if (!f.correct) {
            if (u >= 1) {
              food.state = 'rest';
              food.x = food.hx;
              food.y = food.hy;
              food.enter = false;
              food.alpha = 1;
              food.scale = lay.foodScale;
              sb.flights.splice(i, 1);
              continue;
            }
            const v = easeInOut(u);
            food.x = lerp(f.from.x, food.hx, v);
            food.y = lerp(f.from.y, food.hy, v) - Math.sin(v * Math.PI) * 70;
            food.rot = Math.sin(v * Math.PI * 2) * 0.3;
            food.enter = false;
            food.alpha = 1;
            food.scale = lay.foodScale;
            food.shadow = { x: food.x, y: food.hy + 30, s: 0.8, a: 0.1 };
            continue;
          }

          if (f.target && f.ev) {
            const ai = getAnimalIndexInBiome(f.target, sb.biome);
            const box = lay.boxes[ai];
            const mouth = mouthStatic(f.target, box);
            const pose = flightPose(f.ev, f.from, mouth, box, Math.min(u, 0.999), lay, fm);
            if (pose) {
              food.x = pose.x;
              food.y = pose.y;
              food.rot = pose.rot;
              food.scale = pose.scale;
              food.alpha = pose.alpha;
              food.enter = pose.enter;
              food.shadow = pose.shadow;
              food.frame = pose.frame;
            }
            if (!f.gulp && u >= 0.755) {
              f.gulp = true;
              audio?.sGulp();
            }
            if (!f.chew && u >= 0.8) {
              f.chew = true;
              audio?.sChew(f.target);
            }
            if (u >= 0.78 && food.state !== 'eaten') {
              food.state = 'eaten';
              sb.eaten[f.target]++;
              let total = 0;
              let done = 0;
              bAnimals.forEach((a) => {
                total += cfgRef.current.counts[a.id] || 3;
                done += sb.eaten[a.id] || 0;
              });
              setSbProgress({ done, total, counts: { ...sb.eaten } });
            }
            if (!f.burst && u >= 0.94) {
              f.burst = true;
              audio?.sVoice(f.target, 1, fm === 'bebe-mamadeira');
              if (fm === 'quem-come') audio?.sChime();
              else if (fm === 'aniversario') audio?.sParty();
              else audio?.sBell(0.6);
              pushBurst(sb.particles, { seed: f.ev.seed, animal: f.target }, 0, mouth, 1.15);
            }
            if (u >= 1) {
              sb.flights.splice(i, 1);
              sb.anim[f.target].happyUntil = T + 1.2;
              const remTarget = (cfgRef.current.counts[f.target] || 3) - (sb.eaten[f.target] || 0);
              if (remTarget <= 0 && (fm === 'sono-noturno' || rx.sleepFull)) {
                audio?.sYawn();
              }
              if (fm === 'quem-come') {
                const nextQ = bAnimals.find((a) => (sb.eaten[a.id] || 0) < (cfgRef.current.counts[a.id] || 3));
                sb.quizTarget = nextQ ? nextQ.id : null;
              }
              const allDone = bAnimals.every((a) => (sb.eaten[a.id] || 0) >= (cfgRef.current.counts[a.id] || 3));
              if (allDone && sb.celebrate < 0) {
                sb.celebrate = T;
                if (fm === 'aniversario') audio?.sParty();
                audio?.sFanfare();
                setSandboxFinished(true);
              }
            }
          }
        }

        // Sleep Zzz puffs for full sleeping animals
        sb.zzzAcc += dt;
        if ((fm === 'sono-noturno' || rx.sleepFull) && sb.zzzAcc > 0.75) {
          sb.zzzAcc = 0;
          bAnimals.forEach((a, ai) => {
            const rem = (cfgRef.current.counts[a.id] || 3) - (sb.eaten[a.id] || 0);
            const rt = sb.anim[a.id];
            if (rem <= 0 && sb.celebrate < 0 && (!rt || rt.happyUntil <= T)) {
              const box = lay.boxes[ai];
              sb.particles.push({
                x0: box.cx + 34 * box.fs,
                y0: box.faceY - 46 * box.fs,
                vx: 16,
                vy: -42,
                g: 0,
                age: 0,
                life: 1.5,
                type: 'zzz',
                color: '#A5F3FC',
                size: 16,
                rot0: -0.1,
                vr: 0.12,
                sway: 10,
                ph: ai,
              });
            }
          });
        }

        for (let i = sb.particles.length - 1; i >= 0; i--) {
          sb.particles[i].age += dt;
          if (sb.particles[i].age > sb.particles[i].life) sb.particles.splice(i, 1);
        }

        if (sb.celebrate >= 0 && T - sb.celebrate < 3) {
          sb.confettiAcc += dt * 26;
          while (sb.confettiAcc > 1) {
            sb.confettiAcc--;
            const cols = ['#FF5D5D', '#FFB03A', '#FFD34D', '#5FC46E', '#4FB8FF', '#FF7BAC'];
            sb.particles.push({
              x0: Math.random() * lay.W,
              y0: -30,
              vx: 0,
              vy: 150 + Math.random() * 170,
              g: 0,
              age: 0,
              life: 8,
              type: Math.random() < 0.3 ? 'star' : 'confetti',
              color: cols[Math.floor(Math.random() * 6)],
              size: 9 + Math.random() * 12,
              rot0: Math.random() * 6,
              vr: (Math.random() - 0.5) * 8,
              sway: 46,
              ph: Math.random() * 6,
            });
          }
        }

        if (sb.celebrate >= 0) {
          audio?.setMusicFade(clamp(1 - (T - sb.celebrate - 3) / 2, 0, 1));
          if (T - sb.celebrate > 5) audio?.stopMusic();
        }

        const animalsPose: Record<string, AnimalPose> = {};
        bAnimals.forEach((a, ai) => {
          const box = lay.boxes[ai];
          const rt = sb.anim[a.id] || { shakeUntil: 0, happyUntil: 0, hintUntil: 0, grossUntil: 0 };
          const maxC = cfgRef.current.counts[a.id] || 3;
          const eatenC = sb.eaten[a.id] || 0;
          const remaining = maxC - eatenC;
          const isWater = sb.biome === 'mar' || sb.biome === 'aquario';

          const p: AnimalPose = {
            pop: activeManualTrans
              ? activeManualTrans.u < 0.5
                ? Math.max(0, 1 - activeManualTrans.u * 2)
                : Math.min(1, (activeManualTrans.u - 0.5) * 2)
              : 1,
            bob: Math.sin(T * 1.1 + ai * 1.7) * (isWater ? 5 : 3),
            tilt: Math.sin(T * 0.7 + ai * 2.3) * 0.03,
            blink: 0,
            mouth: fm === 'fome-grande' && remaining > 0 ? 0.55 : 0.22,
            happy: 0,
            chew: -1,
            ear: 0.15,
            jaw: 0,
            wing: 0,
            pupilX: Math.sin(T * 0.5 + ai * 2) * 0.3,
            pupilY: 0.1,
            bubble: 0,
            shake: 0,
            glow: 0,
            belly: rx.belly ? clamp(eatenC / Math.max(1, maxC), 0, 1) : 0,
            heartEyes: 0,
            starEyes: 0,
            gross: 0,
            sleep: 0,
            dance: 0,
            rumble: 0,
            blush: rx.blushGlow ? 0.45 : 0,
            baby: fm === 'bebe-mamadeira' ? 1 : 0,
            partyHat: fm === 'aniversario' ? 1 : 0,
            countBadge: fm === 'fome-grande' ? { done: eatenC, total: maxC } : null,
            quizQuestion: fm === 'quem-come' && sb.quizTarget === a.id,
          };

          const cyc = (T * 0.31 + ai * 0.37) % 1;
          p.blink = cyc < 0.055 ? Math.sin((cyc / 0.055) * Math.PI) : 0;
          let eating = false;
          sb.flights.forEach((f) => {
            if (f.correct && f.target === a.id) {
              eating = true;
              const u = (T - f.t0) / f.dur;
              applyFeed(p, Math.min(u, 0.999), { x: f.food.x }, box, a.id);
              if (fm === 'fome-grande' && u >= 0.4 && u < 0.8) p.mouth = Math.max(p.mouth, 1.45);
              if (rx.starEyes && u >= 0.28 && u < 0.78) p.starEyes = Math.sin(((u - 0.28) / 0.5) * Math.PI);
              if (rx.heartEyes && u >= 0.88) p.heartEyes = 1;
              if (rx.foodDance && u >= 0.9) p.dance = 1;
              if (rx.blushGlow && u >= 0.8) p.blush = 1;
            }
          });

          if (!eating && remaining > 0 && sb.celebrate < 0 && !activeManualTrans) {
            p.bubble = rt.hintUntil > T ? 1 : 0.7 + 0.2 * Math.sin(T * 2.2 + ai);
            if (rx.hungryRumble && (fm === 'fome-grande' || rt.hintUntil > T)) {
              p.rumble = 0.65 + 0.35 * Math.sin(T * 8 + ai);
              p.shake += Math.sin(T * 26 + ai * 2) * 0.025;
            }
          }
          if (!eating && rt.happyUntil > T) {
            p.happy = Math.max(p.happy, (rt.happyUntil - T) / 1.2);
            if (rx.heartEyes) p.heartEyes = Math.max(p.heartEyes, p.happy);
            if (rx.foodDance) {
              p.dance = 1;
              p.bob += Math.sin(T * 7 + ai) * 6;
              p.tilt += Math.sin(T * 5.5 + ai) * 0.07;
            }
          }
          if (rt.grossUntil > T) {
            const gU = (rt.grossUntil - T) / 1.05;
            p.gross = rx.grossSpit || fm === 'comida-errada' ? Math.min(1, gU * 1.4) : 0;
            p.happy = 0;
            p.heartEyes = 0;
          }
          if (rt.shakeUntil > T) p.shake += Math.sin(T * 42) * 0.1 * ((rt.shakeUntil - T) / 0.75);

          if (!eating && remaining <= 0 && sb.celebrate < 0 && rt.happyUntil <= T && (fm === 'sono-noturno' || rx.sleepFull)) {
            p.sleep = 1;
            p.bob = Math.sin(T * 1.3 + ai) * 2.5;
            p.tilt = 0.05 * Math.sin(T * 0.7 + ai);
            p.bubble = 0;
            p.mouth = 0.14;
          }

          if (sb.celebrate >= 0) {
            p.happy = 1;
            p.bob = Math.sin(T * 4 + ai * 1.3) * 7;
            p.tilt = Math.sin(T * 3 + ai * 2) * 0.08;
            p.ear = 1;
            p.mouth = 0.5 + 0.25 * Math.sin(T * 5 + ai);
            p.wing = Math.abs(Math.sin(T * 6 + ai));
            p.bubble = 0;
            if (rx.heartEyes) p.heartEyes = 0.9;
            if (rx.foodDance) p.dance = 1;
          }
          animalsPose[a.id] = p;
        });

        const foodsOut = sb.foods
          .filter((f) => f.state !== 'eaten')
          .map((f) => {
            if (f.state === 'rest') {
              const dropOffset = f.dropY || 0;
              return {
                kind: f.kind,
                animal: f.animal,
                x: f.hx,
                y: f.hy - dropOffset + Math.sin(T * 1.4 + f.phase) * 4,
                rot: Math.sin(T * 1.1 + f.phase) * 0.07,
                scale: lay.foodScale,
                alpha: 1,
                enter: false,
                frame: Math.floor(T * 6 + f.phase) % 8,
                id: f.id,
                shadow: { x: f.hx, y: f.hy + 30, s: dropOffset > 5 ? 0.65 : 1, a: 0.16 },
                rest: true,
                mystery: !!f.mystery,
                parachute: !!f.parachute && dropOffset > 4,
              };
            }
            if (f.state === 'drag') {
              return {
                kind: f.kind,
                animal: f.animal,
                x: f.x,
                y: f.y,
                rot: f.rot,
                scale: lay.foodScale * 1.15,
                alpha: 1,
                enter: false,
                frame: Math.floor(T * 8) % 8,
                id: f.id,
                shadow: { x: f.x, y: f.y + 52, s: 1.05, a: 0.12 },
              };
            }
            return {
              kind: f.kind,
              animal: f.animal,
              x: f.x,
              y: f.y,
              rot: f.rot,
              scale: f.scale,
              alpha: f.alpha,
              enter: f.enter,
              frame: f.frame,
              id: f.id,
              shadow: f.shadow || null,
            };
          });

        const banners: BannerState[] = sb.celebrate >= 0 ? [{ kind: 'finale', u: Math.min(1, (T - sb.celebrate) / 6) }] : [];
        if (activeManualTrans) {
          banners.push({
            kind: 'transition',
            fromBiome: activeManualTrans.fromBiome,
            toBiome: activeManualTrans.toBiome,
            u: activeManualTrans.u,
          });
        }

        const scene: SceneState = {
          t: T,
          biome: sb.biome,
          feedMode: fm,
          transition: activeManualTrans,
          activeAnimals: bAnimals,
          animals: animalsPose,
          foods: foodsOut,
          particles: sb.particles,
          banners,
          title: { u: 1, t: T },
          finale: 0,
          focus: 'all',
          hoverId: sb.hover,
          quizPrompt:
            fm === 'quem-come' && sb.quizTarget
              ? { animalId: sb.quizTarget, foodKind: getEffectiveFoodKind(sb.quizTarget, fm), revealed: false }
              : null,
        };
        if (stage.width !== lay.W || stage.height !== lay.H) {
          stage.width = lay.W;
          stage.height = lay.H;
        }
        renderer.draw(scene, lay);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [pause, resetTriggers]);

  // Stage pointer handlers (drag-and-drop in Sandbox, click-to-preview in Studio)
  const pDownRef = useRef<{ pt: { x: number; y: number }; food: unknown; moved: boolean } | null>(null);

  const getCanvasPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cv = stageRef.current;
    if (!cv) return { x: 0, y: 0 };
    const r = cv.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * cv.width) / r.width, y: ((e.clientY - r.top) * cv.height) / r.height };
  };

  const hitFood = (pt: { x: number; y: number }) => {
    const layScale = cfg.format === '9:16' ? 0.52 : 0.62;
    const hitR = 58 * (layScale / 0.62);
    if (mode === 'sandbox' && sbRef.current) {
      const foods = sbRef.current.foods;
      for (let i = foods.length - 1; i >= 0; i--) {
        const f = foods[i];
        if (f.state !== 'rest') continue;
        if (Math.hypot(pt.x - f.hx, pt.y - f.hy) < hitR) return f;
      }
      return null;
    }
    if (lastSceneRef.current) {
      const foods = lastSceneRef.current.scene.foods;
      for (let j = foods.length - 1; j >= 0; j--) {
        const ff = foods[j];
        if (!ff.rest) continue;
        if (Math.hypot(pt.x - ff.x, pt.y - ff.y) < hitR) return ff;
      }
    }
    return null;
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (expRef.current) return;
    audioRef.current?.ensure();
    audioRef.current?.resume();
    const pt = getCanvasPos(e);
    const f = hitFood(pt);
    pDownRef.current = { pt, food: f, moved: false };
    if (mode === 'sandbox' && sbRef.current && f && 'hx' in f) {
      const sf = f as SandboxFood;
      sbRef.current.drag = { food: sf, dx: pt.x - sf.hx, dy: pt.y - sf.hy };
      sf.state = 'drag';
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (expRef.current) return;
    const pt = getCanvasPos(e);
    if (pDownRef.current && Math.hypot(pt.x - pDownRef.current.pt.x, pt.y - pDownRef.current.pt.y) > 8) {
      pDownRef.current.moved = true;
    }
    if (mode === 'sandbox' && sbRef.current) {
      const sb = sbRef.current;
      if (sb.drag) {
        sb.drag.food.x = pt.x - sb.drag.dx;
        sb.drag.food.y = pt.y - sb.drag.dy;
        e.currentTarget.style.cursor = 'grabbing';
        return;
      }
      const hf = hitFood(pt) as SandboxFood | null;
      sb.hover = hf ? hf.id : null;
      e.currentTarget.style.cursor = hf ? 'grab' : 'default';
      return;
    }
    if (!playingRef.current) {
      const h = hitFood(pt) as { id?: string } | null;
      hoverIdRef.current = h?.id || null;
      e.currentTarget.style.cursor = h ? 'pointer' : 'default';
    } else {
      hoverIdRef.current = null;
      e.currentTarget.style.cursor = 'default';
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (expRef.current) {
      pDownRef.current = null;
      return;
    }
    const pt = getCanvasPos(e);
    if (mode === 'sandbox' && sbRef.current) {
      const sb = sbRef.current;
      if (sb.drag) {
        const food = sb.drag.food;
        sb.drag = null;
        e.currentTarget.style.cursor = 'default';
        const lay = computeLayout(cfgRef.current.format, sb.biome, cfgRef.current.counts, cfgRef.current.feedMode);
        let target: string | null = null;
        let best = 1e9;
        BIOMES[sb.biome].animals.forEach((a, ai) => {
          const m = mouthStatic(a.id, lay.boxes[ai]);
          const d = Math.hypot(pt.x - m.x, pt.y - m.y);
          if (d < best) {
            best = d;
            target = a.id;
          }
        });
        if (!pDownRef.current || !pDownRef.current.moved) {
          sbStartFlight(food, food.animal, true);
        } else if (best < 150) {
          sbStartFlight(food, target, target === food.animal);
        } else {
          sbStartFlight(food, null, false);
        }
      }
      pDownRef.current = null;
      return;
    }

    if (pDownRef.current && pDownRef.current.food && !pDownRef.current.moved && !playingRef.current) {
      const ff = pDownRef.current.food as { id?: string };
      if (ff.id) {
        const ev = tlRef.current.eventMap[ff.id];
        if (ev && ev.animal) {
          seek(ev.t0);
          play();
          previewStopRef.current = ev.t1 + 0.02;
          const a = getAnimalById(ev.animal);
          toast(`Prévia: ${a.name} come ${FOODS[a.food].name}!`);
        }
      }
    }
    pDownRef.current = null;
  };

  // Video Export
  const pickMime = () => {
    if (!window.MediaRecorder) return null;
    const list = [
      'video/mp4;codecs="avc1.42E01E,mp4a.40.2"',
      'video/mp4;codecs="avc1.4D401E,mp4a.40.2"',
      'video/mp4',
      'video/webm;codecs="vp9,opus"',
      'video/webm;codecs="vp8,opus"',
      'video/webm',
    ];
    for (const m of list) {
      try {
        if (MediaRecorder.isTypeSupported(m)) return m;
      } catch {
        // ignore
      }
    }
    return null;
  };

  const startExport = () => {
    if (expRef.current) return;
    if (mode !== 'studio') handleModeSwitch('studio');
    const audio = audioRef.current;
    const stage = stageRef.current;
    if (!audio || !stage) return;
    audio.ensure();
    audio.resume();

    const lay = computeLayout(cfg.format, tl.biomesSequence[0], tl.counts, cfg.feedMode);
    const mime = pickMime();
    if (!mime || !stage.captureStream || !audio.mediaDest) {
      setExportState((prev) => ({
        ...prev,
        open: true,
        status: 'error',
        errorMsg: 'Este navegador não suporta gravação de vídeo (MediaRecorder). Use Chrome, Edge ou Safari atualizados.',
      }));
      return;
    }

    const isMp4 = mime.includes('mp4');
    setExportState({
      open: true,
      status: 'running',
      res: `${lay.W} × ${lay.H}`,
      fps: `${cfg.fps} FPS`,
      dur: fmtTime(tl.duration),
      isMp4,
      codecTxt: isMp4 ? 'MP4 · H.264 + AAC · sem marca d\'água' : 'WebM · VP9 + Opus',
      pct: 0,
      elapsed: '00:00',
      remain: fmtTime(tl.duration),
      doneSize: '',
      videoUrl: '',
      downloadName: '',
      errorMsg: '',
    });

    try {
      const vs = stage.captureStream(cfg.fps);
      const tracks = vs.getVideoTracks ? vs.getVideoTracks() : [];
      const at = audio.mediaDest.stream.getAudioTracks();
      const stream = new MediaStream(tracks.concat(at));
      const rec = new MediaRecorder(stream, {
        mimeType: mime,
        videoBitsPerSecond: 12000000,
        audioBitsPerSecond: 192000,
      });

      const expObj = {
        rec,
        chunks: [] as Blob[],
        mime,
        ext: isMp4 ? 'mp4' : 'webm',
        start: performance.now(),
        cancelled: false,
        hiddenPaused: false,
        tracks,
        finishing: false,
      };
      expRef.current = expObj;

      rec.ondataavailable = (ev) => {
        if (expRef.current && ev.data && ev.data.size) expRef.current.chunks.push(ev.data);
      };

      rec.onstop = () => {
        const e = expRef.current;
        if (!e) return;
        expRef.current = null;
        e.tracks.forEach((tr) => {
          try {
            tr.stop();
          } catch {
            // ignore
          }
        });
        playingRef.current = false;
        setPlaying(false);
        audio.stopMusic();

        if (e.cancelled) {
          setExportState((prev) => ({ ...prev, open: false }));
          seek(0);
          toast('Exportação cancelada.', 'warn');
          return;
        }

        const blob = new Blob(e.chunks, { type: e.mime });
        if (!blob.size) {
          setExportState((prev) => ({
            ...prev,
            status: 'error',
            errorMsg: 'A gravação terminou vazia. Tente novamente mantendo a aba visível.',
          }));
          return;
        }
        if (lastUrlRef.current) URL.revokeObjectURL(lastUrlRef.current);
        const url = URL.createObjectURL(blob);
        lastUrlRef.current = url;
        setExportState((prev) => ({
          ...prev,
          status: 'done',
          videoUrl: url,
          downloadName: `alimente-os-animais_${lay.W}x${lay.H}_${cfg.fps}fps.${e.ext}`,
          doneSize: `${(blob.size / 1048576).toFixed(1)} MB · ${fmtTime(tl.duration)} · ${e.ext.toUpperCase()}`,
        }));
        toast('Vídeo pronto para download!', 'ok');
      };

      tRef.current = 0;
      resetTriggers(0);
      setCurrentTime(0);
      setPristine(false);
      playingRef.current = true;
      autoFlagRef.current = false;
      setPlaying(true);
      setAutoFlag(false);
      audio.startMusic();
      rec.start(1000);
    } catch (err) {
      expRef.current = null;
      setExportState((prev) => ({
        ...prev,
        open: true,
        status: 'error',
        errorMsg: `Não foi possível iniciar a gravação: ${err instanceof Error ? err.message : 'erro desconhecido'}.`,
      }));
    }
  };

  const cancelExport = () => {
    if (!expRef.current) return;
    expRef.current.cancelled = true;
    try {
      if (expRef.current.rec.state !== 'inactive') expRef.current.rec.stop();
    } catch {
      // ignore
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName || '';
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (expRef.current) return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (modeRef.current === 'studio') {
          if (playingRef.current) pause();
          else play();
        }
      } else if (e.key === 'r' || e.key === 'R') {
        if (modeRef.current === 'studio') restart();
        else {
          initSandbox(sandboxBiome);
          audioRef.current?.stopMusic();
          audioRef.current?.startMusic();
        }
      } else if (e.key === 'n' || e.key === 'N') {
        if (modeRef.current === 'studio') nextStep();
      } else if (e.key === 'ArrowLeft' && modeRef.current === 'studio') {
        seek(tRef.current - 5);
      } else if (e.key === 'ArrowRight' && modeRef.current === 'studio') {
        seek(tRef.current + 5);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [play, pause, restart, nextStep, seek, initSandbox, sandboxBiome]);

  // Scrubbing timeline
  const scrubRef = useRef({ active: false, wasPlaying: false });
  const scrubTo = (e: React.PointerEvent<HTMLDivElement>) => {
    const wrap = tlWrapRef.current;
    if (!wrap) return;
    const r = wrap.getBoundingClientRect();
    seek(clamp((e.clientX - r.left) / r.width, 0, 1) * tlRef.current.duration);
  };

  const currentPhase = tl.phases[phaseIdx] || tl.phases[0];
  const visibleAnimals = BIOMES[activeBiome].animals;
  const focusedAnimal = cfg.focus !== 'all' ? getAnimalById(cfg.focus) : visibleAnimals[0];
  const currentLayDims = cfg.format === '9:16' ? '1080×1920' : '1920×1080';

  const handleSelectRoute = (newRoute: SceneRoute) => {
    const prevBiome = activeBiome;
    const nextFirstBiome = getRouteBiomes(newRoute)[0];
    if (prevBiome !== nextFirstBiome) {
      triggerBiomeTransition(prevBiome, nextFirstBiome, 2.0);
    }
    setCfg((prev) => ({ ...prev, route: newRoute, focus: 'all' }));
    tRef.current = 0;
    setCurrentTime(0);
    setPristine(true);
    toast(`Cenário atualizado: ${ROUTE_OPTIONS.find((r) => r.id === newRoute)?.label}`, 'ok');
  };

  const handleSandboxBiomeSelect = (b: BiomeId) => {
    if (b === sandboxBiome) return;
    triggerBiomeTransition(sandboxBiome, b, 2.2);
    setSandboxBiome(b);
  };

  const pctPlayed = tl.duration > 0 ? clamp((currentTime / tl.duration) * 100, 0, 100) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#1F1510] text-[#FFF5E6]">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-6 px-4 lg:px-6 py-3 bg-[#170F0B]/90 backdrop-blur-md border-b-2 border-[#4F3A28]">
        <div className="flex items-center gap-3 shrink-0">
          {rendererReady && <MiniPortrait animalId={visibleAnimals[0].id} renderer={rendererRef.current} size={38} />}
          <span className="font-display font-extrabold text-xl tracking-tight text-[#FFF5E6] whitespace-nowrap">
            Alimente os Animais!
          </span>
        </div>

        <nav className="flex items-center gap-1 p-1 bg-[#2B1E16] border border-[#4F3A28] rounded-xl shrink-0" aria-label="Modo de uso">
          <button
            type="button"
            onClick={() => handleModeSwitch('studio')}
            className={`px-3.5 py-1.5 rounded-lg font-display font-bold text-sm flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'studio' ? 'bg-[#FFF5E6] text-[#332014] shadow-sm' : 'text-[#EAD7BC]/75 hover:text-[#FFF5E6]'
            }`}
          >
            <Film className="w-4 h-4" />
            Estúdio
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch('sandbox')}
            className={`px-3.5 py-1.5 rounded-lg font-display font-bold text-sm flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'sandbox' ? 'bg-[#FFF5E6] text-[#332014] shadow-sm' : 'text-[#EAD7BC]/75 hover:text-[#FFF5E6]'
            }`}
          >
            <Hand className="w-4 h-4" />
            Brincadeira
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch('seo')}
            className={`px-3.5 py-1.5 rounded-lg font-display font-bold text-sm flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'seo' ? 'bg-[#FFF5E6] text-[#332014] shadow-sm' : 'text-[#EAD7BC]/75 hover:text-[#FFF5E6]'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            SEO & Thumbnail
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden md:inline text-xs font-bold text-[#EAD7BC]/70 tabular-nums whitespace-nowrap">
            {cfg.format} · {currentLayDims} · {cfg.fps} FPS
          </span>
          <button
            type="button"
            onClick={() => {
              audioRef.current?.ensure();
              audioRef.current?.resume();
              setCfg((prev) => ({ ...prev, master: !prev.master }));
            }}
            aria-label={cfg.master ? 'Desativar som' : 'Ativar som'}
            className={`w-10 h-10 rounded-xl border border-[#664C35] bg-[#2B1E16] flex items-center justify-center transition-colors cursor-pointer ${
              cfg.master ? 'text-[#4ADE80] hover:border-[#D9A05B]' : 'text-[#FF6B5D] hover:border-[#FF6B5D]'
            }`}
          >
            {cfg.master ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={startExport}
            disabled={mode !== 'studio' || exportState.open}
            className="px-4 py-2 rounded-xl font-display font-bold text-sm bg-gradient-to-r from-[#FF6B5D] to-[#FFB03A] text-[#33140A] border border-[#E0503F] shadow-md hover:brightness-105 active:translate-y-0.5 transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            Exportar Vídeo
          </button>
        </div>
      </header>

      {mode === 'seo' && (
        <SeoThumbnailStudio
          renderer={rendererRef.current}
          route={cfg.route}
          format={cfg.format}
          tl={tl}
          onToast={toast}
        />
      )}

      {/* Main Studio Grid */}
      <main
        className={`flex-1 w-full max-w-[1720px] mx-auto p-4 lg:p-5 grid-cols-1 xl:grid-cols-[minmax(0,1fr)_365px] gap-5 items-start ${
          mode === 'seo' ? 'hidden' : 'grid'
        }`}
      >
        {/* Stage Column */}
        <section className="flex flex-col gap-3.5 min-w-0">
          {/* Canvas Viewport */}
          <div className="relative bg-[#170F0B] border-2 border-[#4F3A28] rounded-2xl p-3 lg:p-4 flex items-center justify-center shadow-xl overflow-hidden">
            <canvas
              ref={stageRef}
              width={1920}
              height={1080}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerLeave={() => {
                hoverIdRef.current = null;
                if (sbRef.current) sbRef.current.hover = null;
              }}
              className={`block max-w-full w-auto h-auto rounded-xl shadow-2xl touch-none bg-[#FBF3E4] ${
                cfg.format === '9:16' ? 'max-h-[68vh]' : 'max-h-[60vh]'
              }`}
              aria-label="Palco da animação infantil"
            />

            {/* Clean overlay caption bar */}
            <div className="absolute top-5 left-6 z-10 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#170F0B]/85 border border-[#4F3A28] text-xs font-bold text-[#FFF5E6]">
              {exportState.open && exportState.status === 'running' ? (
                <span className="text-[#FF6B5D]">Gravando vídeo em tempo real</span>
              ) : mode === 'sandbox' ? (
                <span>{BIOMES[sandboxBiome].name} · Arraste o alimento até a boca certa</span>
              ) : (
                <span>
                  {BIOMES[activeBiome].name} · {playing ? currentPhase?.label : pristine ? 'Pronto para reproduzir' : `Pausado · ${currentPhase?.label}`}
                </span>
              )}
            </div>

            {autoFlag && playing && (
              <div className="absolute top-5 right-6 z-10 pointer-events-none px-3 py-1.5 rounded-lg bg-[#FFB03A] text-[#332014] font-display font-bold text-xs flex items-center gap-1.5 shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                Modo Automático
              </div>
            )}

            {mode === 'sandbox' && sandboxFinished && (
              <div className="absolute inset-0 z-20 flex items-end justify-center pb-10 pointer-events-none">
                <button
                  type="button"
                  onClick={() => {
                    initSandbox(sandboxBiome);
                    audioRef.current?.stopMusic();
                    audioRef.current?.startMusic();
                  }}
                  className="pointer-events-auto px-6 py-3 rounded-2xl font-display font-extrabold text-lg bg-gradient-to-r from-[#FF7BAC] to-[#FFB03A] text-[#3D1426] border-2 border-[#FFF5E6] shadow-2xl hover:scale-105 transition-transform flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" />
                  Jogar de Novo
                </button>
              </div>
            )}
          </div>

          {/* Transport Controls */}
          {mode === 'studio' ? (
            <>
              <div className="flex flex-wrap items-center gap-2.5 bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-3 shadow-lg">
                <button
                  type="button"
                  onClick={play}
                  disabled={playing}
                  className="px-4 py-2.5 rounded-xl font-display font-bold text-sm bg-gradient-to-b from-[#7CE08B] to-[#3FAE5C] text-[#103219] border border-[#2E8A46] shadow-sm hover:brightness-105 disabled:opacity-45 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Reproduzir
                </button>
                <button
                  type="button"
                  onClick={pause}
                  disabled={!playing}
                  className="px-4 py-2.5 rounded-xl font-display font-bold text-sm bg-gradient-to-b from-[#FFD061] to-[#FFA43A] text-[#452B06] border border-[#D9821E] shadow-sm hover:brightness-105 disabled:opacity-45 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Pause className="w-4 h-4 fill-current" />
                  Pausar
                </button>
                <button
                  type="button"
                  onClick={restart}
                  className="px-3.5 py-2.5 rounded-xl font-display font-bold text-sm bg-[#36261C] text-[#FFF5E6] border border-[#664C35] hover:border-[#D9A05B] flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reiniciar
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-3.5 py-2.5 rounded-xl font-display font-bold text-sm bg-gradient-to-b from-[#6FC8FF] to-[#3D9BE9] text-[#0E2A47] border border-[#2C7CC4] hover:brightness-105 flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <SkipForward className="w-4 h-4 fill-current" />
                  Próxima Etapa
                </button>
                <button
                  type="button"
                  onClick={startAutoPlay}
                  className="px-4 py-2.5 rounded-xl font-display font-bold text-sm bg-gradient-to-r from-[#FF7BAC] to-[#FFB03A] text-[#45142B] border border-[#E0679A] hover:brightness-105 flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Animação Completa
                </button>

                <div className="ml-auto flex items-center gap-4 px-3 py-1.5 rounded-xl bg-[#170F0B] border border-[#4F3A28]">
                  <span className="text-xs font-bold text-[#EAD7BC]" style={{ color: currentPhase?.color }}>
                    {currentPhase?.label}
                  </span>
                  <span className="text-[#4F3A28]" aria-hidden="true">·</span>
                  <div className="font-display font-bold tabular-nums text-base">
                    <span className="text-[#FFB03A]">{fmtTime(currentTime)}</span>
                    <span className="text-[#EAD7BC]/60 text-sm"> / {fmtTime(tl.duration)}</span>
                  </div>
                </div>
              </div>

              {/* Timeline Scrubber */}
              <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-3.5 shadow-lg">
                <div className="flex items-center justify-between mb-2.5 text-xs font-bold text-[#EAD7BC]/75">
                  <span className="font-display text-sm text-[#D9A05B] flex items-center gap-2">
                    <Film className="w-4 h-4" />
                    Linha do Tempo
                  </span>
                  <span className="tabular-nums">
                    Duração total: <strong className="text-[#FFB03A] font-display text-sm">{fmtTime(tl.duration)}</strong>
                  </span>
                </div>

                <div
                  ref={tlWrapRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="Posição da animação"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(tl.duration)}
                  aria-valuenow={Math.round(currentTime)}
                  onPointerDown={(e) => {
                    if (expRef.current) return;
                    scrubRef.current = { active: true, wasPlaying: playingRef.current };
                    if (playingRef.current) pause();
                    scrubTo(e);
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (scrubRef.current.active && !expRef.current) scrubTo(e);
                  }}
                  onPointerUp={() => {
                    if (scrubRef.current.active) {
                      scrubRef.current.active = false;
                      if (scrubRef.current.wasPlaying) play();
                    }
                  }}
                  className="relative h-[54px] rounded-xl bg-[#170F0B] border-2 border-[#4F3A28] cursor-pointer select-none"
                >
                  <canvas ref={tlCanvasRef} className="absolute inset-0 w-full h-full rounded-lg block" />
                  <div
                    className="absolute left-0 top-0 bottom-0 bg-[#FFF5E6]/15 rounded-l-lg pointer-events-none"
                    style={{ width: `${pctPlayed}%` }}
                  />
                  <div
                    className="absolute -top-1.5 -bottom-1.5 w-0.5 bg-[#FFF5E6] rounded pointer-events-none shadow"
                    style={{ left: `calc(${pctPlayed}% - 1px)` }}
                  >
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#FFF5E6] border-2 border-[#B97F3E]" />
                  </div>
                </div>

                <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                  {tl.phases.map((p, i) => (
                    <button
                      key={`${p.label}-${i}`}
                      type="button"
                      onClick={() => seek(p.t0)}
                      className={`shrink-0 px-3 py-1 rounded-lg font-display font-bold text-xs border transition-colors whitespace-nowrap cursor-pointer ${
                        phaseIdx === i
                          ? 'bg-[#FFF5E6] text-[#332014] border-[#FFF5E6]'
                          : 'bg-[#170F0B] text-[#EAD7BC]/75 border-[#4F3A28] hover:text-[#FFF5E6] hover:border-[#D9A05B]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Sandbox Progress Panel */
            <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Hand className="w-5 h-5 text-[#FF7BAC]" />
                  <h2 className="font-display font-extrabold text-base text-[#FFF5E6]">
                    Arraste cada alimento até a boca do animal certo
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display font-extrabold text-base text-[#FFB03A] tabular-nums">
                    {sbProgress.done} / {sbProgress.total}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      initSandbox(sandboxBiome);
                      audioRef.current?.stopMusic();
                      audioRef.current?.startMusic();
                      toast('Brincadeira reiniciada!', 'ok');
                    }}
                    className="px-3 py-1.5 rounded-xl font-display font-bold text-xs bg-[#36261C] border border-[#664C35] hover:border-[#D9A05B] flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reiniciar
                  </button>
                </div>
              </div>

              {/* Quick biome switcher inside Play mode with fluid wave transition */}
              <div className="flex flex-wrap items-center gap-1.5 max-h-28 overflow-y-auto pr-1">
                {BIOME_ORDER.map((bId) => (
                  <button
                    key={bId}
                    type="button"
                    onClick={() => handleSandboxBiomeSelect(bId)}
                    className={`px-2.5 py-1 rounded-xl font-display font-bold text-xs border transition-colors cursor-pointer ${
                      sandboxBiome === bId
                        ? 'bg-[#FFF5E6] text-[#332014] border-[#FFB03A]'
                        : 'bg-[#170F0B] text-[#EAD7BC]/80 border-[#4F3A28] hover:border-[#D9A05B]'
                    }`}
                  >
                    {BIOMES[bId].shortName}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {BIOMES[sandboxBiome].animals.map((a) => {
                  const eaten = sbProgress.counts[a.id] || 0;
                  const max = cfg.counts[a.id] || 3;
                  const pct = (eaten / max) * 100;
                  return (
                    <div
                      key={a.id}
                      className="flex items-center gap-2.5 bg-[#170F0B] border border-[#4F3A28] rounded-xl px-3 py-2"
                    >
                      {rendererReady && <MiniPortrait animalId={a.id} renderer={rendererRef.current} size={32} />}
                      <span className="font-display font-bold text-xs w-24 truncate">{a.name}</span>
                      <div className="flex-1 h-2 bg-[#2B1E16] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: a.color }}
                        />
                      </div>
                      <span className="text-xs font-bold text-[#EAD7BC]/75 tabular-nums">
                        {eaten}/{max}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Sidebar Controls */}
        <aside className="xl:sticky xl:top-20 xl:max-h-[calc(100vh-100px)] xl:overflow-y-auto space-y-3.5 pr-0.5">
          {/* Card 1: Ambientes & Transições (18 Biomas) */}
          <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#FFB03A]" />
                Ambientes & Transições
              </h3>
              <span className="text-[11px] font-bold text-[#EAD7BC]/60">18 biomas</span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-1">
              {ROUTE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectRoute(opt.id)}
                  title={opt.desc}
                  className={`px-2.5 py-2 rounded-xl font-display font-bold text-xs text-left border transition-colors cursor-pointer ${
                    cfg.route === opt.id
                      ? 'bg-[#FFF5E6] text-[#332014] border-[#FFB03A] shadow-sm'
                      : 'bg-[#170F0B] text-[#EAD7BC]/80 border-[#4F3A28] hover:text-[#FFF5E6] hover:border-[#D9A05B]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={previewBrazilTransition}
              className="w-full py-2 px-3 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-[#22C55E] via-[#FACC15] to-[#10B981] text-[#052E16] border border-[#86EFAC]/60 hover:brightness-105 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Testar Pantanal ↔ Amazônia</span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={previewHalloweenRoboTransition}
                className="w-full py-2 px-3 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-[#9333EA] via-[#6366F1] to-[#22D3EE] text-[#FFFDF6] border border-[#C084FC]/50 hover:brightness-110 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Halloween ↔ Robôs</span>
              </button>

              <button
                type="button"
                onClick={previewForestSeaTransition}
                className="w-full py-2 px-3 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-[#22C55E] via-[#0EA5E9] to-[#38BDF8] text-[#082F49] border border-[#7DD3FC]/50 hover:brightness-105 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Waves className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Floresta ↔ Mar</span>
              </button>
            </div>

            <div className="pt-1">
              <div className="flex items-center justify-between text-xs font-bold text-[#EAD7BC]/75 mb-1">
                <span>Duração da transição</span>
                <span className="font-display text-sm text-[#FFB03A] tabular-nums">
                  {cfg.transitionDur.toFixed(1).replace('.', ',')} s
                </span>
              </div>
              <input
                type="range"
                min={1.5}
                max={5.5}
                step={0.1}
                value={cfg.transitionDur}
                onChange={(e) => setCfg((prev) => ({ ...prev, transitionDur: parseFloat(e.target.value) }))}
              />
            </div>
          </div>

          {/* Card 1B: 10 Modos de Alimentação */}
          <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF7BAC]" />
                Modo de Alimentação
              </h3>
              <span className="text-[11px] font-bold text-[#EAD7BC]/60">10 modos</span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {FEED_MODE_OPTIONS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  title={m.desc}
                  onClick={() => {
                    setCfg((prev) => ({ ...prev, feedMode: m.id as FeedMode }));
                    tRef.current = 0;
                    setCurrentTime(0);
                    toast(`Modo ativado: ${m.label}`, 'ok');
                  }}
                  className={`px-2.5 py-1.5 rounded-xl font-display font-bold text-[11px] text-left border transition-colors cursor-pointer ${
                    cfg.feedMode === m.id
                      ? 'bg-[#FFF5E6] text-[#332014] border-[#FF7BAC] shadow-sm'
                      : 'bg-[#170F0B] text-[#EAD7BC]/80 border-[#4F3A28] hover:text-[#FFF5E6] hover:border-[#D9A05B]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] font-semibold text-[#EAD7BC]/75 leading-snug bg-[#170F0B] border border-[#4F3A28] rounded-xl px-2.5 py-1.5">
              {FEED_MODE_OPTIONS.find((m) => m.id === cfg.feedMode)?.desc}
            </p>
          </div>

          {/* Card 1C: 8 Reações Expressivas */}
          <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#4ADE80]" />
                Reações dos Bichinhos
              </h3>
              <button
                type="button"
                onClick={() => {
                  const allOn = Object.values(cfg.reactions).every(Boolean);
                  const nextVal = !allOn;
                  setCfg((prev) => ({
                    ...prev,
                    reactions: {
                      belly: nextVal,
                      heartEyes: nextVal,
                      foodDance: nextVal,
                      sleepFull: nextVal,
                      grossSpit: nextVal,
                      starEyes: nextVal,
                      blushGlow: nextVal,
                      hungryRumble: nextVal,
                    },
                  }));
                }}
                className="text-[11px] font-bold text-[#FFB03A] hover:underline cursor-pointer"
              >
                {Object.values(cfg.reactions).every(Boolean) ? 'Desmarcar' : 'Ativar todas'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {REACTION_OPTIONS.map((opt) => (
                <label
                  key={opt.key}
                  className="flex items-center gap-1.5 bg-[#170F0B] border border-[#4F3A28] hover:border-[#D9A05B] rounded-xl px-2 py-1.5 text-[11px] font-bold text-[#EAD7BC] cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={cfg.reactions[opt.key]}
                    onChange={(e) =>
                      setCfg((prev) => ({
                        ...prev,
                        reactions: { ...prev.reactions, [opt.key]: e.target.checked },
                      }))
                    }
                    className="accent-[#4ADE80] cursor-pointer shrink-0"
                  />
                  <span className="truncate">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Card 2: Elenco & Alimentos */}
          <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FFB03A]" />
                Elenco ({BIOMES[activeBiome].shortName})
              </h3>
              <span className="text-xs font-bold text-[#EAD7BC]/60">5 animais</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCfg((prev) => ({ ...prev, focus: 'all' }))}
                className={`px-3 py-1.5 rounded-xl font-display font-bold text-xs border transition-colors cursor-pointer ${
                  cfg.focus === 'all'
                    ? 'bg-[#FFF5E6] text-[#332014] border-[#FFB03A]'
                    : 'bg-[#170F0B] text-[#EAD7BC]/75 border-[#4F3A28] hover:text-[#FFF5E6]'
                }`}
              >
                Todos
              </button>
              {visibleAnimals.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setCfg((prev) => ({ ...prev, focus: a.id }))}
                  className={`pl-1.5 pr-2.5 py-1 rounded-xl font-display font-bold text-xs border flex items-center gap-1.5 transition-colors cursor-pointer ${
                    cfg.focus === a.id
                      ? 'bg-[#FFF5E6] text-[#332014] border-[#FFB03A]'
                      : 'bg-[#170F0B] text-[#EAD7BC]/80 border-[#4F3A28] hover:text-[#FFF5E6]'
                  }`}
                >
                  {rendererReady && <MiniPortrait animalId={a.id} renderer={rendererRef.current} size={24} />}
                  <span>{a.name}</span>
                </button>
              ))}
            </div>

            {/* Highlighted food preview */}
            {(() => {
              const effKind = getEffectiveFoodKind(focusedAnimal.id, cfg.feedMode);
              return (
                <div className="flex items-center gap-3 bg-[#170F0B] border border-dashed border-[#664C35] rounded-xl p-2.5">
                  {rendererReady && <MiniFood foodId={effKind} renderer={rendererRef.current} size={38} />}
                  <p className="text-xs font-bold text-[#EAD7BC] flex-1">
                    {focusedAnimal.article} <strong className="text-[#FFB03A]">{focusedAnimal.name}</strong> adora{' '}
                    <strong className="text-[#FFB03A]">{FOODS[effKind]?.name || FOODS[focusedAnimal.food].name}</strong>!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (mode !== 'studio') handleModeSwitch('studio');
                      const evs = tl.byAnimal[focusedAnimal.id] || [];
                      const ev = evs.find((item) => item.t0 > tRef.current + 0.05) || evs[0];
                      if (ev) {
                        seek(ev.t0);
                        play();
                        previewStopRef.current = ev.t1 + 0.02;
                      }
                    }}
                    className="px-2.5 py-1.5 rounded-lg font-display font-bold text-xs bg-[#3D9BE9] text-[#0E2A47] hover:brightness-105 cursor-pointer shrink-0"
                  >
                    Testar
                  </button>
                </div>
              );
            })()}

            {/* Global quantity slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#EAD7BC]/75 mb-1">
                <span>Alimentos por animal</span>
                <span className="font-display text-sm text-[#FFB03A] tabular-nums">{cfg.counts[visibleAnimals[0].id] || 3}</span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                step={1}
                value={cfg.counts[visibleAnimals[0].id] || 3}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  setCfg((prev) => {
                    const nextCounts = { ...prev.counts };
                    ALL_ANIMALS.forEach((a) => {
                      nextCounts[a.id] = v;
                    });
                    return { ...prev, counts: nextCounts };
                  });
                }}
              />
            </div>

            {/* Individual steppers for active biome */}
            <div className="space-y-1.5">
              {visibleAnimals.map((a) => {
                const val = cfg.counts[a.id] || 3;
                return (
                  <div
                    key={a.id}
                    className="flex items-center gap-2.5 bg-[#170F0B] border border-[#4F3A28] rounded-xl px-2.5 py-1.5"
                  >
                    {rendererReady && <MiniPortrait animalId={a.id} renderer={rendererRef.current} size={26} />}
                    <span className="font-display font-bold text-xs flex-1 text-[#EAD7BC] truncate">{a.name}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={val <= 1}
                        onClick={() =>
                          setCfg((prev) => ({
                            ...prev,
                            counts: { ...prev.counts, [a.id]: clamp(val - 1, 1, 8) },
                          }))
                        }
                        className="w-6 h-6 rounded-md bg-[#2B1E16] border border-[#664C35] font-display font-bold text-sm disabled:opacity-35 cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-display font-bold text-sm text-[#FFB03A] tabular-nums">{val}</span>
                      <button
                        type="button"
                        disabled={val >= 8}
                        onClick={() =>
                          setCfg((prev) => ({
                            ...prev,
                            counts: { ...prev.counts, [a.id]: clamp(val + 1, 1, 8) },
                          }))
                        }
                        className="w-6 h-6 rounded-md bg-[#2B1E16] border border-[#664C35] font-display font-bold text-sm disabled:opacity-35 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card 3: Ritmo & Duração */}
          <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3">
            <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#FFB03A]" />
              Ritmo & Duração
            </h3>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#EAD7BC]/75 mb-1">
                <span>Velocidade</span>
                <span className="font-display text-sm text-[#FFB03A] tabular-nums">
                  {cfg.speed.toFixed(2).replace('.', ',')}×
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2}
                step={0.05}
                value={cfg.speed}
                onChange={(e) => setCfg((prev) => ({ ...prev, speed: parseFloat(e.target.value) }))}
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#EAD7BC]/75 mb-1">
                <span>Espera entre alimentos</span>
                <span className="font-display text-sm text-[#FFB03A] tabular-nums">
                  {cfg.gap.toFixed(1).replace('.', ',')} s
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={3}
                step={0.1}
                value={cfg.gap}
                onChange={(e) => setCfg((prev) => ({ ...prev, gap: parseFloat(e.target.value) }))}
              />
            </div>

            <div>
              <label htmlFor="targetDur" className="block text-xs font-bold text-[#EAD7BC]/75 mb-1.5">
                Duração alvo do vídeo
              </label>
              <select
                id="targetDur"
                value={cfg.target}
                onChange={(e) => setCfg((prev) => ({ ...prev, target: parseInt(e.target.value, 10) }))}
                className="w-full bg-[#170F0B] border-2 border-[#4F3A28] rounded-xl px-3 py-2 text-xs font-bold text-[#FFF5E6] focus:border-[#D9A05B] focus:outline-none"
              >
                <option value={0}>Livre (sequência natural)</option>
                <option value={60}>1 minuto</option>
                <option value={180}>3 minutos</option>
                <option value={300}>5 minutos</option>
              </select>
            </div>

            <label className="flex items-center justify-between py-1 cursor-pointer">
              <span className="flex items-center gap-2 text-xs font-bold text-[#EAD7BC]">
                <Repeat className="w-4 h-4 text-[#D9A05B]" />
                Repetir ao terminar
              </span>
              <input
                type="checkbox"
                checked={cfg.loop}
                onChange={(e) => setCfg((prev) => ({ ...prev, loop: e.target.checked }))}
                className="w-4 h-4 accent-[#3FAE5C] cursor-pointer"
              />
            </label>

            <div className="flex items-center justify-between bg-[#170F0B] border border-[#4F3A28] rounded-xl px-3 py-2">
              <span className="text-xs font-bold text-[#EAD7BC]/70">Duração calculada</span>
              <strong className="font-display font-extrabold text-lg text-[#FFB03A] tabular-nums">
                {fmtTime(tl.duration)}
              </strong>
            </div>
          </div>

          {/* Card 4: Áudio */}
          <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3">
            <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
              <Music className="w-4 h-4 text-[#FFB03A]" />
              Áudio & Vozes
            </h3>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-bold text-[#EAD7BC]">Música infantil</span>
              <input
                type="checkbox"
                checked={cfg.musicOn}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setCfg((prev) => ({ ...prev, musicOn: checked }));
                  if (checked && (playing || mode === 'sandbox')) audioRef.current?.startMusic();
                  else if (!checked) audioRef.current?.stopMusic();
                }}
                className="w-4 h-4 accent-[#3FAE5C] cursor-pointer"
              />
            </label>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#EAD7BC]/75 mb-1">
                <span>Volume da música</span>
                <span className="font-display text-sm text-[#FFB03A] tabular-nums">{cfg.musicVol}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={cfg.musicVol}
                onChange={(e) => setCfg((prev) => ({ ...prev, musicVol: parseInt(e.target.value, 10) }))}
              />
            </div>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-bold text-[#EAD7BC]">Efeitos e vozes dos animais</span>
              <input
                type="checkbox"
                checked={cfg.sfxOn}
                onChange={(e) => setCfg((prev) => ({ ...prev, sfxOn: e.target.checked }))}
                className="w-4 h-4 accent-[#3FAE5C] cursor-pointer"
              />
            </label>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#EAD7BC]/75 mb-1">
                <span>Volume dos efeitos</span>
                <span className="font-display text-sm text-[#FFB03A] tabular-nums">{cfg.sfxVol}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={cfg.sfxVol}
                onChange={(e) => setCfg((prev) => ({ ...prev, sfxVol: parseInt(e.target.value, 10) }))}
              />
            </div>
          </div>

          {/* Card 5: Formato & Sequência */}
          <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3">
            <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
              <Grid className="w-4 h-4 text-[#FFB03A]" />
              Formato & Sequência
            </h3>

            <div className="grid grid-cols-2 gap-1.5 bg-[#170F0B] p-1 rounded-xl border border-[#4F3A28]">
              {(['16:9', '9:16'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setCfg((prev) => ({ ...prev, format: f }));
                    toast(`Formato ${f} ativado!`, 'ok');
                  }}
                  className={`py-1.5 rounded-lg font-display font-bold text-xs cursor-pointer transition-colors ${
                    cfg.format === f ? 'bg-[#D9A05B] text-[#2B1E16]' : 'text-[#EAD7BC]/75 hover:text-[#FFF5E6]'
                  }`}
                >
                  {f === '16:9' ? '16:9 · HD' : '9:16 · Shorts'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5 bg-[#170F0B] p-1 rounded-xl border border-[#4F3A28]">
              {([30, 60] as const).map((fpsVal) => (
                <button
                  key={fpsVal}
                  type="button"
                  onClick={() => setCfg((prev) => ({ ...prev, fps: fpsVal }))}
                  className={`py-1.5 rounded-lg font-display font-bold text-xs cursor-pointer transition-colors ${
                    cfg.fps === fpsVal ? 'bg-[#D9A05B] text-[#2B1E16]' : 'text-[#EAD7BC]/75 hover:text-[#FFF5E6]'
                  }`}
                >
                  {fpsVal} FPS
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5 bg-[#170F0B] p-1 rounded-xl border border-[#4F3A28]">
              {(['grouped', 'intercalado'] as const).map((ord) => (
                <button
                  key={ord}
                  type="button"
                  onClick={() => {
                    setCfg((prev) => ({ ...prev, order: ord }));
                    seek(0);
                  }}
                  className={`py-1.5 rounded-lg font-display font-bold text-xs cursor-pointer transition-colors ${
                    cfg.order === ord ? 'bg-[#D9A05B] text-[#2B1E16]' : 'text-[#EAD7BC]/75 hover:text-[#FFF5E6]'
                  }`}
                >
                  {ord === 'grouped' ? 'Por Animal' : 'Intercalado'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setCfg((prev) => ({ ...prev, order: 'intercalado', seed: randSeed() }));
                  seek(0);
                  toast('Alimentos embaralhados!', 'ok');
                }}
                className="py-2 px-2.5 rounded-xl font-display font-bold text-xs bg-[#36261C] border border-[#664C35] hover:border-[#D9A05B] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Embaralhar
              </button>
              <button
                type="button"
                onClick={() => {
                  setCfg((prev) => ({ ...prev, seed: randSeed() }));
                  seek(0);
                  toast('Nova sequência gerada!', 'ok');
                }}
                className="py-2 px-2.5 rounded-xl font-display font-bold text-xs bg-[#36261C] border border-[#664C35] hover:border-[#D9A05B] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Dices className="w-3.5 h-3.5" />
                Nova Ordem
              </button>
            </div>
          </div>
        </aside>
      </main>

      {/* Export Modal */}
      {exportState.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Exportação de vídeo"
        >
          <div className="w-full max-w-lg bg-[#2B1E16] border-2 border-[#664C35] rounded-3xl p-6 shadow-2xl space-y-4">
            {exportState.status === 'running' && (
              <>
                <div className="flex items-center gap-3">
                  <Film className="w-6 h-6 text-[#FFB03A]" />
                  <div>
                    <h2 className="font-display font-extrabold text-xl">Exportando vídeo…</h2>
                    <p className="text-xs text-[#EAD7BC]/75">Renderizando animação, transições e áudio em tempo real.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-[#170F0B] border border-[#4F3A28] rounded-xl p-2.5">
                    <span className="text-[#EAD7BC]/60 block">Resolução</span>
                    <strong className="font-display text-sm">{exportState.res}</strong>
                  </div>
                  <div className="bg-[#170F0B] border border-[#4F3A28] rounded-xl p-2.5">
                    <span className="text-[#EAD7BC]/60 block">Quadros · Duração</span>
                    <strong className="font-display text-sm">
                      {exportState.fps} · {exportState.dur}
                    </strong>
                  </div>
                </div>

                <div className="text-xs font-bold px-3 py-2 rounded-xl bg-[#4ADE80]/10 border border-[#4ADE80]/30 text-[#A7F3D0] flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{exportState.codecTxt}</span>
                </div>

                <div className="h-4 bg-[#170F0B] border border-[#4F3A28] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#D9A05B] via-[#FFB03A] to-[#4ADE80] transition-all duration-200"
                    style={{ width: `${exportState.pct}%` }}
                  />
                </div>

                <div className="flex items-baseline justify-between">
                  <strong className="font-display font-extrabold text-3xl text-[#FFB03A] tabular-nums">
                    {exportState.pct}%
                  </strong>
                  <span className="text-xs font-bold text-[#EAD7BC]/75 tabular-nums">
                    {exportState.elapsed} · resta {exportState.remain}
                  </span>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={cancelExport}
                    className="px-4 py-2 rounded-xl font-display font-bold text-sm bg-[#E04B3E] text-white hover:brightness-110 flex items-center gap-2 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    Cancelar
                  </button>
                </div>
              </>
            )}

            {exportState.status === 'done' && (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#4ADE80] text-[#103219] flex items-center justify-center shrink-0">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl">Vídeo pronto!</h3>
                    <p className="text-xs text-[#EAD7BC]/75 tabular-nums">{exportState.doneSize}</p>
                  </div>
                </div>
                <video src={exportState.videoUrl} controls playsInline loop className="w-full rounded-xl bg-black max-h-60" />
                <div className="flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setExportState((prev) => ({ ...prev, open: false }))}
                    className="px-4 py-2 rounded-xl font-display font-bold text-sm bg-[#36261C] border border-[#664C35] cursor-pointer"
                  >
                    Fechar
                  </button>
                  <a
                    href={exportState.videoUrl}
                    download={exportState.downloadName}
                    className="px-4 py-2 rounded-xl font-display font-bold text-sm bg-gradient-to-r from-[#FF6B5D] to-[#FFB03A] text-[#33140A] flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Baixar Vídeo
                  </a>
                </div>
              </>
            )}

            {exportState.status === 'error' && (
              <>
                <div className="flex items-center gap-3 text-[#FF6B5D]">
                  <AlertTriangle className="w-7 h-7" />
                  <h3 className="font-display font-extrabold text-lg text-[#FFF5E6]">Não foi possível exportar</h3>
                </div>
                <p className="text-sm text-[#EAD7BC]/80">{exportState.errorMsg}</p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setExportState((prev) => ({ ...prev, open: false }))}
                    className="px-4 py-2 rounded-xl font-display font-bold text-sm bg-[#36261C] border border-[#664C35] cursor-pointer"
                  >
                    Fechar
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Toasts */}
      <div className="fixed left-4 bottom-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-2 bg-[#FFF5E6] text-[#332014] font-bold text-xs px-3.5 py-2.5 rounded-xl border-2 border-[#D9A05B] shadow-xl max-w-xs"
          >
            <Sparkles className="w-4 h-4 text-[#B97F3E] shrink-0" />
            <span>{item.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
