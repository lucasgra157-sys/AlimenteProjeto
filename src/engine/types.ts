export type BiomeId = 'fazenda' | 'floresta' | 'mar' | 'savana' | 'halloween' | 'robo';

export type SceneRoute = BiomeId | 'floresta-mar' | 'halloween-robo' | 'tour-completo';

export type VideoFormat = '16:9' | '9:16';

export type OrderMode = 'grouped' | 'intercalado';

export type ParticleType = 'star' | 'heart' | 'confetti' | 'leaf' | 'dot' | 'bubble' | 'sparkle';

export interface AnimalDef {
  id: string;
  biome: BiomeId;
  name: string;
  article: 'O' | 'A';
  food: string;
  color: string;
  dark: string;
  mouth: { x: number; y: number; rx: number; ry: number };
  burstTypes: ParticleType[];
  burstColors: string[];
}

export interface FoodDef {
  id: string;
  name: string;
  plural: string;
  color: string;
  spin: number;
  animatedFrames?: number;
}

export interface BiomeDef {
  id: BiomeId;
  name: string;
  shortName: string;
  subtitle: string;
  accent: string;
  skyTop: string;
  skyBottom: string;
  groundTop: string;
  groundBottom: string;
  crateStyle: 'kraft' | 'moss' | 'coral' | 'safari' | 'haunted' | 'cyber';
  transitionTitle: string;
  animals: AnimalDef[];
}

export interface BoxLayout {
  id: string;
  i: number;
  cx: number;
  baseY: number;
  frontTop: number;
  w: number;
  h: number;
  depth: number;
  skew: number;
  faceY: number;
  fs: number;
}

export interface MatLayout {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  kind: string;
}

export interface StageLayout {
  format: VideoFormat;
  W: number;
  H: number;
  foodScale: number;
  titleY: number;
  bannerY: number;
  boxes: BoxLayout[];
  slots: Record<string, { x: number; y: number }[]>;
  mats: MatLayout[];
}

export interface TimelineSeg {
  i: number;
  type: 'intro' | 'banner' | 'feed' | 'gap' | 'restock' | 'transition' | 'idle' | 'finale';
  t0: number;
  t1: number;
  dur: number;
  round: number;
  biome: BiomeId;
  fromBiome?: BiomeId;
  toBiome?: BiomeId;
  animal?: string;
  mixed?: boolean;
  idx?: number;
  seed?: number;
  slot?: number;
  arcH?: number;
  side?: number;
  spins?: number;
  rot0?: number;
  phase?: number;
}

export interface PhaseMarker {
  t0: number;
  t1: number;
  label: string;
  color: string;
  kind: 'intro' | 'group' | 'restock' | 'transition' | 'finale';
  biome: BiomeId;
}

export interface AudioTrigger {
  t: number;
  k: 'pop' | 'whoosh' | 'gulp' | 'chew' | 'bell' | 'voice' | 'fanfare' | 'dive' | 'emerge';
  animal?: string;
  biome?: BiomeId;
  g?: number;
}

export interface TimelineData {
  segs: TimelineSeg[];
  events: TimelineSeg[];
  eventMap: Record<string, TimelineSeg>;
  byAnimal: Record<string, TimelineSeg[]>;
  restockT: Record<string, number>;
  phases: PhaseMarker[];
  triggers: AudioTrigger[];
  duration: number;
  introEnd: number;
  finaleStart: number;
  rounds: number;
  biomesSequence: BiomeId[];
  counts: Record<string, number>;
  totalFoods: number;
  natural: number;
  seed: number;
}

export interface AnimalPose {
  pop: number;
  bob: number;
  tilt: number;
  blink: number;
  mouth: number;
  happy: number;
  chew: number;
  ear: number;
  jaw: number;
  wing: number;
  pupilX: number;
  pupilY: number;
  bubble: number;
  shake: number;
  glow: number;
}

export interface FoodPose {
  kind: string;
  animal: string;
  x: number;
  y: number;
  rot: number;
  scale: number;
  alpha: number;
  enter: boolean;
  shadow: { x: number; y: number; s: number; a: number } | null;
  frame: number;
  id: string | null;
  rest?: boolean;
}

export interface Particle {
  x0: number;
  y0: number;
  vx: number;
  vy: number;
  g: number;
  age: number;
  life: number;
  type: ParticleType;
  color: string;
  size: number;
  rot0: number;
  vr: number;
  sway: number;
  ph: number;
}

export interface BannerState {
  kind: 'group' | 'restock' | 'transition' | 'finale';
  animal?: string;
  mixed?: boolean;
  fromBiome?: BiomeId;
  toBiome?: BiomeId;
  u: number;
}

export interface TransitionState {
  active: boolean;
  fromBiome: BiomeId;
  toBiome: BiomeId;
  u: number; // 0..1
}

export interface SceneState {
  t: number;
  biome: BiomeId;
  transition: TransitionState | null;
  activeAnimals: AnimalDef[];
  animals: Record<string, AnimalPose>;
  foods: FoodPose[];
  particles: Particle[];
  banners: BannerState[];
  title: { u: number; t: number };
  finale: number;
  focus: string;
  hoverId: string | null;
}

export interface StudioConfig {
  route: SceneRoute;
  counts: Record<string, number>;
  speed: number;
  gap: number;
  transitionDur: number;
  target: number;
  order: OrderMode;
  format: VideoFormat;
  fps: 30 | 60;
  musicOn: boolean;
  musicVol: number;
  sfxOn: boolean;
  sfxVol: number;
  master: boolean;
  loop: boolean;
  focus: string;
  seed: number;
}
