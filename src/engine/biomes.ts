import type { AnimalDef, BiomeDef, BiomeId, FoodDef, SceneRoute } from './types';

export const FOODS: Record<string, FoodDef> = {
  // Fazenda
  peixe: { id: 'peixe', name: 'PEIXE', plural: 'peixinhos', color: '#4FB8FF', spin: 0.55 },
  osso: { id: 'osso', name: 'OSSO', plural: 'ossinhos', color: '#E8D5B8', spin: 1.6 },
  cenoura: { id: 'cenoura', name: 'CENOURA', plural: 'cenouras', color: '#FF8A3D', spin: 1.3 },
  grama: { id: 'grama', name: 'GRAMA', plural: 'tufos de grama', color: '#66BB6A', spin: 0.8 },
  minhoca: { id: 'minhoca', name: 'MINHOCA', plural: 'minhocas', color: '#F48FB1', spin: 0.35, animatedFrames: 8 },

  // Floresta
  framboesa: { id: 'framboesa', name: 'FRUTINHAS', plural: 'frutinhas', color: '#E83F6F', spin: 0.9 },
  mel: { id: 'mel', name: 'MEL', plural: 'potes de mel', color: '#FFB703', spin: 0.45 },
  libelula: { id: 'libelula', name: 'LIBÉLULA', plural: 'libélulas', color: '#38BDF8', spin: 0.25, animatedFrames: 8 },
  avela: { id: 'avela', name: 'AVELÃ', plural: 'avelãs', color: '#B0723C', spin: 1.4 },
  banana: { id: 'banana', name: 'BANANA', plural: 'bananas', color: '#FFE047', spin: 1.35 },

  // Fundo do Mar
  camarao: { id: 'camarao', name: 'CAMARÃO', plural: 'camarões', color: '#FF785A', spin: 0.65, animatedFrames: 8 },
  alga: { id: 'alga', name: 'ALGA', plural: 'algas frescas', color: '#34D399', spin: 0.4 },
  concha: { id: 'concha', name: 'CONCHINHA', plural: 'conchinhas', color: '#FBCFE8', spin: 1.1 },
  sardinha: { id: 'sardinha', name: 'SARDINHA', plural: 'sardinhas', color: '#60A5FA', spin: 0.5, animatedFrames: 8 },
  plancton: { id: 'plancton', name: 'PLÂNCTON', plural: 'plânctons', color: '#5EEAD4', spin: 0.7, animatedFrames: 8 },

  // Savana
  petisco: { id: 'petisco', name: 'PETISCO', plural: 'petiscos', color: '#E07A5F', spin: 1.5 },
  amendoim: { id: 'amendoim', name: 'AMENDOIM', plural: 'amendoins', color: '#DDA15E', spin: 1.25 },
  folha: { id: 'folha', name: 'FOLHA', plural: 'folhas de acácia', color: '#84CC16', spin: 0.75 },
  melancia: { id: 'melancia', name: 'MELANCIA', plural: 'melancias', color: '#F43F5E', spin: 1.0 },
  maca: { id: 'maca', name: 'MAÇÃ', plural: 'maçãs', color: '#EF4444', spin: 1.15 },

  // Halloween
  bala: { id: 'bala', name: 'BALA DOCE', plural: 'balinhas doces', color: '#EC4899', spin: 1.2 },
  cupcake: { id: 'cupcake', name: 'CUPCAKE', plural: 'cupcakes', color: '#FB923C', spin: 0.7 },
  pocao: { id: 'pocao', name: 'POÇÃO', plural: 'poções mágicas', color: '#A3E635', spin: 0.5, animatedFrames: 8 },
  pirulito: { id: 'pirulito', name: 'PIRULITO', plural: 'pirulitos', color: '#F97316', spin: 1.4 },
  macaamor: { id: 'macaamor', name: 'MAÇÃ DOCE', plural: 'maçãs do amor', color: '#EF4444', spin: 0.85 },

  // Oficina dos Robôs
  parafuso: { id: 'parafuso', name: 'PARAFUSO', plural: 'parafusos', color: '#FBBF24', spin: 1.6 },
  bateria: { id: 'bateria', name: 'BATERIA', plural: 'baterias', color: '#22D3EE', spin: 0.65, animatedFrames: 8 },
  chip: { id: 'chip', name: 'CHIP', plural: 'microchips', color: '#4ADE80', spin: 0.8, animatedFrames: 8 },
  engrenagem: { id: 'engrenagem', name: 'ENGRENAGEM', plural: 'engrenagens', color: '#F59E0B', spin: 1.8 },
  lataenergia: { id: 'lataenergia', name: 'ENERGIA', plural: 'latas de energia', color: '#38BDF8', spin: 0.9 },
};

export const BIOMES: Record<BiomeId, BiomeDef> = {
  fazenda: {
    id: 'fazenda',
    name: 'Fazenda & Ateliê',
    shortName: 'Fazenda',
    subtitle: 'Caixinhas de papel kraft ao ar livre',
    accent: '#FFB03A',
    skyTop: '#FBF3E4',
    skyBottom: '#F5E4C8',
    groundTop: '#EAD3B3',
    groundBottom: '#DEC096',
    crateStyle: 'kraft',
    transitionTitle: 'VOLTANDO PARA A FAZENDA!',
    animals: [
      {
        id: 'gato', biome: 'fazenda', name: 'GATO', article: 'O', food: 'peixe',
        color: '#FF9838', dark: '#C96A15',
        mouth: { x: 0, y: 58, rx: 30, ry: 24 },
        burstTypes: ['heart', 'star', 'heart', 'dot'],
        burstColors: ['#FF7BAC', '#FFD34D', '#FF9838', '#FF5D5D'],
      },
      {
        id: 'cachorro', biome: 'fazenda', name: 'CACHORRO', article: 'O', food: 'osso',
        color: '#C89058', dark: '#8F5C2A',
        mouth: { x: 0, y: 62, rx: 32, ry: 26 },
        burstTypes: ['star', 'dot', 'star', 'heart'],
        burstColors: ['#4FB8FF', '#FFD34D', '#FFB03A', '#FFF4E2'],
      },
      {
        id: 'coelho', biome: 'fazenda', name: 'COELHO', article: 'O', food: 'cenoura',
        color: '#FF7BAC', dark: '#D6437E',
        mouth: { x: 0, y: 62, rx: 26, ry: 22 },
        burstTypes: ['confetti', 'dot', 'star', 'confetti'],
        burstColors: ['#FF7BAC', '#5FC46E', '#4FB8FF', '#FFD34D'],
      },
      {
        id: 'vaca', biome: 'fazenda', name: 'VACA', article: 'A', food: 'grama',
        color: '#5FC46E', dark: '#33883F',
        mouth: { x: 0, y: 66, rx: 34, ry: 22 },
        burstTypes: ['leaf', 'star', 'dot', 'leaf'],
        burstColors: ['#5FC46E', '#8BC34A', '#FFD34D', '#FFF4E2'],
      },
      {
        id: 'galinha', biome: 'fazenda', name: 'GALINHA', article: 'A', food: 'minhoca',
        color: '#FF5D5D', dark: '#C93434',
        mouth: { x: 0, y: 52, rx: 24, ry: 16 },
        burstTypes: ['star', 'confetti', 'dot', 'star'],
        burstColors: ['#FFD34D', '#FF5D5D', '#FF7BAC', '#4FB8FF'],
      },
    ],
  },

  floresta: {
    id: 'floresta',
    name: 'Floresta Encantada',
    shortName: 'Floresta',
    subtitle: 'Raios de sol, musgo e vaga-lumes dourados',
    accent: '#4ADE80',
    skyTop: '#DDF7E3',
    skyBottom: '#BCE8C8',
    groundTop: '#7EC876',
    groundBottom: '#579E52',
    crateStyle: 'moss',
    transitionTitle: 'ENTRANDO NA FLORESTA!',
    animals: [
      {
        id: 'raposa', biome: 'floresta', name: 'RAPOSA', article: 'A', food: 'framboesa',
        color: '#F97316', dark: '#C2410C',
        mouth: { x: 0, y: 60, rx: 26, ry: 22 },
        burstTypes: ['leaf', 'heart', 'star', 'dot'],
        burstColors: ['#F97316', '#E83F6F', '#FDE047', '#4ADE80'],
      },
      {
        id: 'urso', biome: 'floresta', name: 'URSO', article: 'O', food: 'mel',
        color: '#A1623B', dark: '#6E3F22',
        mouth: { x: 0, y: 62, rx: 34, ry: 26 },
        burstTypes: ['star', 'sparkle', 'heart', 'dot'],
        burstColors: ['#FFB703', '#FDE047', '#FB923C', '#FFFBEB'],
      },
      {
        id: 'sapo', biome: 'floresta', name: 'SAPO', article: 'O', food: 'libelula',
        color: '#4ADE80', dark: '#15803D',
        mouth: { x: 0, y: 50, rx: 40, ry: 22 },
        burstTypes: ['bubble', 'star', 'leaf', 'dot'],
        burstColors: ['#4ADE80', '#38BDF8', '#A3E635', '#FDE047'],
      },
      {
        id: 'esquilo', biome: 'floresta', name: 'ESQUILO', article: 'O', food: 'avela',
        color: '#D97736', dark: '#9A4816',
        mouth: { x: 0, y: 58, rx: 25, ry: 21 },
        burstTypes: ['leaf', 'star', 'confetti', 'dot'],
        burstColors: ['#F59E0B', '#84CC16', '#FBBF24', '#FFFBEB'],
      },
      {
        id: 'macaco', biome: 'floresta', name: 'MACACO', article: 'O', food: 'banana',
        color: '#B4693E', dark: '#783E1E',
        mouth: { x: 0, y: 60, rx: 34, ry: 22 },
        burstTypes: ['star', 'confetti', 'heart', 'dot'],
        burstColors: ['#FFE047', '#4ADE80', '#FB923C', '#F472B6'],
      },
    ],
  },

  mar: {
    id: 'mar',
    name: 'Fundo do Mar',
    shortName: 'Fundo do Mar',
    subtitle: 'Corais coloridos, bolhas e algas dançantes',
    accent: '#38BDF8',
    skyTop: '#BAE6FD',
    skyBottom: '#38BDF8',
    groundTop: '#F7DFB3',
    groundBottom: '#E6C287',
    crateStyle: 'coral',
    transitionTitle: 'MERGULHANDO NO MAR!',
    animals: [
      {
        id: 'baleia', biome: 'mar', name: 'BALEIA', article: 'A', food: 'camarao',
        color: '#3B82F6', dark: '#1D4ED8',
        mouth: { x: 0, y: 60, rx: 42, ry: 24 },
        burstTypes: ['bubble', 'star', 'heart', 'bubble'],
        burstColors: ['#7DD3FC', '#38BDF8', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'tartaruga', biome: 'mar', name: 'TARTARUGA', article: 'A', food: 'alga',
        color: '#10B981', dark: '#047857',
        mouth: { x: 0, y: 58, rx: 28, ry: 20 },
        burstTypes: ['bubble', 'leaf', 'star', 'dot'],
        burstColors: ['#34D399', '#6EE7B7', '#38BDF8', '#FDE047'],
      },
      {
        id: 'polvo', biome: 'mar', name: 'POLVO', article: 'O', food: 'concha',
        color: '#C084FC', dark: '#7E22CE',
        mouth: { x: 0, y: 52, rx: 26, ry: 22 },
        burstTypes: ['bubble', 'sparkle', 'heart', 'star'],
        burstColors: ['#E879F9', '#FBCFE8', '#38BDF8', '#FDE047'],
      },
      {
        id: 'golfinho', biome: 'mar', name: 'GOLFINHO', article: 'O', food: 'sardinha',
        color: '#38BDF8', dark: '#0369A1',
        mouth: { x: 0, y: 56, rx: 32, ry: 20 },
        burstTypes: ['bubble', 'star', 'sparkle', 'bubble'],
        burstColors: ['#BAE6FD', '#60A5FA', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'cavalomarinho', biome: 'mar', name: 'CAVALO-MARINHO', article: 'O', food: 'plancton',
        color: '#FB7185', dark: '#BE123C',
        mouth: { x: 0, y: 54, rx: 22, ry: 18 },
        burstTypes: ['sparkle', 'bubble', 'heart', 'star'],
        burstColors: ['#5EEAD4', '#FDA4AF', '#FDE047', '#FFFFFF'],
      },
    ],
  },

  savana: {
    id: 'savana',
    name: 'Savana Dourada',
    shortName: 'Savana',
    subtitle: 'Pôr do sol dourado e acácias da África',
    accent: '#F59E0B',
    skyTop: '#FEF0C7',
    skyBottom: '#FDE08D',
    groundTop: '#E5B26B',
    groundBottom: '#C98F47',
    crateStyle: 'safari',
    transitionTitle: 'EXPLORANDO A SAVANA!',
    animals: [
      {
        id: 'leao', biome: 'savana', name: 'LEÃO', article: 'O', food: 'petisco',
        color: '#F59E0B', dark: '#B45309',
        mouth: { x: 0, y: 58, rx: 32, ry: 24 },
        burstTypes: ['star', 'sparkle', 'heart', 'dot'],
        burstColors: ['#FBBF24', '#F97316', '#EF4444', '#FFFBEB'],
      },
      {
        id: 'elefante', biome: 'savana', name: 'ELEFANTE', article: 'O', food: 'amendoim',
        color: '#94A3B8', dark: '#475569',
        mouth: { x: 0, y: 64, rx: 30, ry: 22 },
        burstTypes: ['bubble', 'star', 'confetti', 'dot'],
        burstColors: ['#CBD5E1', '#38BDF8', '#FBBF24', '#F472B6'],
      },
      {
        id: 'girafa', biome: 'savana', name: 'GIRAFA', article: 'A', food: 'folha',
        color: '#FBBF24', dark: '#B45309',
        mouth: { x: 0, y: 62, rx: 28, ry: 20 },
        burstTypes: ['leaf', 'star', 'heart', 'dot'],
        burstColors: ['#84CC16', '#FBBF24', '#FDE047', '#FFFBEB'],
      },
      {
        id: 'hipopotamo', biome: 'savana', name: 'HIPOPÓTAMO', article: 'O', food: 'melancia',
        color: '#A78BFA', dark: '#6D28D9',
        mouth: { x: 0, y: 60, rx: 42, ry: 26 },
        burstTypes: ['bubble', 'confetti', 'star', 'dot'],
        burstColors: ['#F43F5E', '#4ADE80', '#A78BFA', '#FDE047'],
      },
      {
        id: 'zebra', biome: 'savana', name: 'ZEBRA', article: 'A', food: 'maca',
        color: '#64748B', dark: '#1E293B',
        mouth: { x: 0, y: 62, rx: 30, ry: 22 },
        burstTypes: ['star', 'confetti', 'heart', 'dot'],
        burstColors: ['#EF4444', '#FDE047', '#38BDF8', '#FFFFFF'],
      },
    ],
  },

  halloween: {
    id: 'halloween',
    name: 'Noite de Halloween',
    shortName: 'Halloween',
    subtitle: 'Lua cheia mágica, doces e monstrinhos fofos',
    accent: '#A855F7',
    skyTop: '#311B5C',
    skyBottom: '#5B21B6',
    groundTop: '#6D439E',
    groundBottom: '#4A2B73',
    crateStyle: 'haunted',
    transitionTitle: 'CHEGANDO AO HALLOWEEN!',
    animals: [
      {
        id: 'fantasminha', biome: 'halloween', name: 'FANTASMINHA', article: 'O', food: 'bala',
        color: '#E879F9', dark: '#A21CAF',
        mouth: { x: 0, y: 56, rx: 28, ry: 24 },
        burstTypes: ['sparkle', 'star', 'heart', 'dot'],
        burstColors: ['#F0ABFC', '#EC4899', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'morcego', biome: 'halloween', name: 'MORCEGO', article: 'O', food: 'cupcake',
        color: '#A855F7', dark: '#6B21A8',
        mouth: { x: 0, y: 58, rx: 30, ry: 22 },
        burstTypes: ['star', 'confetti', 'sparkle', 'dot'],
        burstColors: ['#C084FC', '#FB923C', '#FDE047', '#F472B6'],
      },
      {
        id: 'gatopreto', biome: 'halloween', name: 'GATO BRUXO', article: 'O', food: 'pocao',
        color: '#A3E635', dark: '#4D7C0F',
        mouth: { x: 0, y: 58, rx: 28, ry: 22 },
        burstTypes: ['sparkle', 'bubble', 'star', 'heart'],
        burstColors: ['#A3E635', '#C084FC', '#FDE047', '#4ADE80'],
      },
      {
        id: 'abobora', biome: 'halloween', name: 'ABÓBORA', article: 'A', food: 'pirulito',
        color: '#F97316', dark: '#C2410C',
        mouth: { x: 0, y: 58, rx: 38, ry: 24 },
        burstTypes: ['star', 'confetti', 'sparkle', 'dot'],
        burstColors: ['#FB923C', '#FDE047', '#EC4899', '#A855F7'],
      },
      {
        id: 'mumia', biome: 'halloween', name: 'MÚMIA', article: 'A', food: 'macaamor',
        color: '#FDE047', dark: '#A16207',
        mouth: { x: 0, y: 58, rx: 28, ry: 20 },
        burstTypes: ['heart', 'star', 'confetti', 'dot'],
        burstColors: ['#FDE047', '#EF4444', '#C084FC', '#FFFFFF'],
      },
    ],
  },

  robo: {
    id: 'robo',
    name: 'Oficina dos Robôs',
    shortName: 'Robôs',
    subtitle: 'Engrenagens neon, baterias e robôs amigos',
    accent: '#22D3EE',
    skyTop: '#0F172A',
    skyBottom: '#1E3A5F',
    groundTop: '#334155',
    groundBottom: '#1E293B',
    crateStyle: 'cyber',
    transitionTitle: 'ENTRANDO NA OFICINA ROBÔ!',
    animals: [
      {
        id: 'roborex', biome: 'robo', name: 'ROBÔ-REX', article: 'O', food: 'parafuso',
        color: '#38BDF8', dark: '#0369A1',
        mouth: { x: 0, y: 58, rx: 36, ry: 22 },
        burstTypes: ['sparkle', 'star', 'confetti', 'dot'],
        burstColors: ['#38BDF8', '#FBBF24', '#22D3EE', '#FFFFFF'],
      },
      {
        id: 'mechagato', biome: 'robo', name: 'MECHA-GATO', article: 'O', food: 'bateria',
        color: '#F472B6', dark: '#BE185D',
        mouth: { x: 0, y: 58, rx: 28, ry: 22 },
        burstTypes: ['sparkle', 'heart', 'star', 'dot'],
        burstColors: ['#22D3EE', '#F472B6', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'aerobot', biome: 'robo', name: 'AERO-BOT', article: 'O', food: 'chip',
        color: '#4ADE80', dark: '#15803D',
        mouth: { x: 0, y: 56, rx: 32, ry: 20 },
        burstTypes: ['sparkle', 'star', 'bubble', 'dot'],
        burstColors: ['#4ADE80', '#22D3EE', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'robocao', biome: 'robo', name: 'ROBÔ-CÃO', article: 'O', food: 'engrenagem',
        color: '#FBBF24', dark: '#B45309',
        mouth: { x: 0, y: 60, rx: 32, ry: 24 },
        burstTypes: ['star', 'sparkle', 'confetti', 'dot'],
        burstColors: ['#FBBF24', '#38BDF8', '#FB923C', '#FFFFFF'],
      },
      {
        id: 'astrobot', biome: 'robo', name: 'ASTRO-BOT', article: 'O', food: 'lataenergia',
        color: '#A78BFA', dark: '#6D28D9',
        mouth: { x: 0, y: 58, rx: 30, ry: 20 },
        burstTypes: ['star', 'sparkle', 'heart', 'bubble'],
        burstColors: ['#38BDF8', '#A78BFA', '#FDE047', '#FFFFFF'],
      },
    ],
  },
};

export const BIOME_ORDER: BiomeId[] = ['fazenda', 'floresta', 'mar', 'savana', 'halloween', 'robo'];

export const ALL_ANIMALS: AnimalDef[] = BIOME_ORDER.flatMap((b) => BIOMES[b].animals);

export const ANIMAL_MAP: Record<string, AnimalDef> = Object.fromEntries(
  ALL_ANIMALS.map((a) => [a.id, a])
);

export function getRouteBiomes(route: SceneRoute): BiomeId[] {
  if (route === 'floresta-mar') return ['floresta', 'mar'];
  if (route === 'halloween-robo') return ['halloween', 'robo'];
  if (route === 'tour-completo') return ['fazenda', 'floresta', 'mar', 'savana', 'halloween', 'robo'];
  return [route];
}

export function getAnimalById(id: string): AnimalDef {
  return ANIMAL_MAP[id] || ALL_ANIMALS[0];
}

export function getAnimalIndexInBiome(id: string, biome: BiomeId): number {
  const idx = BIOMES[biome].animals.findIndex((a) => a.id === id);
  return idx >= 0 ? idx : 0;
}
