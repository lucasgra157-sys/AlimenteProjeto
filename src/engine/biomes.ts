import type { AnimalDef, BiomeDef, BiomeId, FeedMode, FoodDef, ReactionConfig, SceneRoute } from './types';

export const FOODS: Record<string, FoodDef> = {
  // Pantanal
  aguape: { id: 'aguape', name: 'AGUAPÉ', plural: 'aguapés', color: '#4ADE80', spin: 0.6 },
  lambari: { id: 'lambari', name: 'LAMBARI', plural: 'lambaris', color: '#38BDF8', spin: 0.5, animatedFrames: 8 },
  carne: { id: 'carne', name: 'PETISCO', plural: 'petiscos', color: '#F97316', spin: 1.3 },
  tilapia: { id: 'tilapia', name: 'TILÁPIA', plural: 'tilápias', color: '#60A5FA', spin: 0.55, animatedFrames: 8 },
  formiga: { id: 'formiga', name: 'FORMIGA', plural: 'formiguinhas', color: '#FB7185', spin: 0.4, animatedFrames: 8 },

  // Amazônia
  castanha: { id: 'castanha', name: 'CASTANHA', plural: 'castanhas', color: '#D97706', spin: 1.3 },
  tambaqui: { id: 'tambaqui', name: 'TAMBAQUI', plural: 'tambaquis', color: '#3B82F6', spin: 0.55, animatedFrames: 8 },
  embauba: { id: 'embauba', name: 'EMBAÚBA', plural: 'folhas frescas', color: '#22C55E', spin: 0.7 },
  acai: { id: 'acai', name: 'AÇAÍ', plural: 'tigelas de açaí', color: '#9333EA', spin: 0.5 },
  cupuacu: { id: 'cupuacu', name: 'CUPUAÇU', plural: 'cupuaçus', color: '#FBBF24', spin: 1.1 },

  // Cerrado
  lobeira: { id: 'lobeira', name: 'LOBEIRA', plural: 'frutas-do-lobo', color: '#84CC16', spin: 1.0 },
  frutacerrado: { id: 'frutacerrado', name: 'PEQUI', plural: 'pequis dourados', color: '#FACC15', spin: 1.1 },
  manga: { id: 'manga', name: 'MANGA', plural: 'mangas doces', color: '#FB923C', spin: 1.2 },
  goiaba: { id: 'goiaba', name: 'GOIABA', plural: 'goiabas', color: '#F43F5E', spin: 1.1 },
  milho: { id: 'milho', name: 'MILHO', plural: 'espigas de milho', color: '#FDE047', spin: 1.25 },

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

  // Polo Norte
  arenque: { id: 'arenque', name: 'PEIXINHO', plural: 'peixinhos gelados', color: '#38BDF8', spin: 0.55, animatedFrames: 8 },
  salmao: { id: 'salmao', name: 'SALMÃO', plural: 'salmões', color: '#FB7185', spin: 0.6, animatedFrames: 8 },
  lula: { id: 'lula', name: 'LULINHA', plural: 'lulinhas', color: '#F472B6', spin: 0.5, animatedFrames: 8 },
  biscoito: { id: 'biscoito', name: 'BISCOITO', plural: 'biscoitinhos', color: '#D97706', spin: 1.2 },
  mirtilo: { id: 'mirtilo', name: 'MIRTILO', plural: 'mirtilos', color: '#6366F1', spin: 0.9 },

  // Deserto
  tamara: { id: 'tamara', name: 'TÂMARA', plural: 'tâmaras doces', color: '#B45309', spin: 1.1 },
  besouro: { id: 'besouro', name: 'BESOURO', plural: 'besourinhos', color: '#10B981', spin: 0.5, animatedFrames: 8 },
  uva: { id: 'uva', name: 'UVA', plural: 'cachos de uva', color: '#A855F7', spin: 0.85 },
  ovo: { id: 'ovo', name: 'OVINHO', plural: 'ovinhos', color: '#FEF3C7', spin: 1.1 },
  cacto: { id: 'cacto', name: 'FIGO CACTO', plural: 'frutas de cacto', color: '#EC4899', spin: 0.95 },

  // Aquário
  coraldoce: { id: 'coraldoce', name: 'ALGA DOCE', plural: 'algas brilhantes', color: '#2DD4BF', spin: 0.5 },
  estrelinha: { id: 'estrelinha', name: 'ESTRELINHA', plural: 'estrelinhas', color: '#FDE047', spin: 1.4 },
  ostra: { id: 'ostra', name: 'PÉROLA', plural: 'ostrinhas', color: '#FBCFE8', spin: 0.8 },
  atum: { id: 'atum', name: 'ATUM', plural: 'atuns', color: '#2563EB', spin: 0.55, animatedFrames: 8 },
  mexilhao: { id: 'mexilhao', name: 'MEXILHÃO', plural: 'mexilhões', color: '#64748B', spin: 1.0 },

  // Jardim
  nectar: { id: 'nectar', name: 'NÉCTAR', plural: 'gotas de néctar', color: '#FBBF24', spin: 0.5, animatedFrames: 8 },
  flor: { id: 'flor', name: 'FLORZINHA', plural: 'florzinhas', color: '#F472B6', spin: 1.2 },
  orvalho: { id: 'orvalho', name: 'ORVALHO', plural: 'gotinhas', color: '#7DD3FC', spin: 0.5, animatedFrames: 8 },
  alface: { id: 'alface', name: 'ALFACE', plural: 'folhas de alface', color: '#4ADE80', spin: 0.7 },
  semente: { id: 'semente', name: 'SEMENTE', plural: 'sementinhas', color: '#FDE047', spin: 1.2 },

  // Austrália
  eucalipto: { id: 'eucalipto', name: 'EUCALIPTO', plural: 'folhas de eucalipto', color: '#10B981', spin: 0.7 },
  trigo: { id: 'trigo', name: 'TRIGO', plural: 'ramos de trigo', color: '#FBBF24', spin: 0.85 },
  lagostim: { id: 'lagostim', name: 'LAGOSTIM', plural: 'lagostins', color: '#EF4444', spin: 0.6, animatedFrames: 8 },
  raiz: { id: 'raiz', name: 'RAIZ DOCE', plural: 'raízes doces', color: '#D97706', spin: 1.2 },
  figo: { id: 'figo', name: 'FIGO', plural: 'figos', color: '#A855F7', spin: 1.0 },

  // Circo
  pipoca: { id: 'pipoca', name: 'PIPOCA', plural: 'pipocas', color: '#FDE047', spin: 0.7 },
  bolapeixe: { id: 'bolapeixe', name: 'PEIXE FEST', plural: 'peixinhos', color: '#38BDF8', spin: 0.7 },
  algodaodoce: { id: 'algodaodoce', name: 'ALGODÃO', plural: 'algodões-doces', color: '#F9A8D4', spin: 0.65 },
  cenouramagica: { id: 'cenouramagica', name: 'CENOURA', plural: 'cenouras mágicas', color: '#FB923C', spin: 1.3 },
  macacaramelo: { id: 'macacaramelo', name: 'MAÇÃ CARAM', plural: 'maçãs carameladas', color: '#EF4444', spin: 0.85 },

  // Espaço
  queijolua: { id: 'queijolua', name: 'QUEIJO LUA', plural: 'queijos lunares', color: '#FDE047', spin: 1.1 },
  estreladoce: { id: 'estreladoce', name: 'ESTRELA', plural: 'biscoitos estelares', color: '#FBBF24', spin: 1.4, animatedFrames: 8 },
  cristal: { id: 'cristal', name: 'CRISTAL', plural: 'cristais cósmicos', color: '#22D3EE', spin: 1.2, animatedFrames: 8 },
  leitegalaxia: { id: 'leitegalaxia', name: 'LEITE LUA', plural: 'leites estelares', color: '#E0F2FE', spin: 0.6 },
  meteoro: { id: 'meteoro', name: 'METEORO', plural: 'doces meteoros', color: '#C084FC', spin: 1.1 },

  // Dinossauros
  coxinha: { id: 'coxinha', name: 'PETISCO', plural: 'petiscos jurássicos', color: '#F97316', spin: 1.2 },
  samambaia: { id: 'samambaia', name: 'SAMAMBAIA', plural: 'samambaias', color: '#22C55E', spin: 0.75 },
  folhaalta: { id: 'folhaalta', name: 'BROTO', plural: 'brotos gigantes', color: '#84CC16', spin: 0.8 },
  abacaxipre: { id: 'abacaxipre', name: 'ABACAXI', plural: 'abacaxis', color: '#FACC15', spin: 0.9 },
  peixejurassico: { id: 'peixejurassico', name: 'PEIXÃO', plural: 'peixes pré-históricos', color: '#38BDF8', spin: 0.6, animatedFrames: 8 },

  // Reino dos Doces
  donut: { id: 'donut', name: 'ROSQUINHA', plural: 'rosquinhas', color: '#F472B6', spin: 1.4 },
  sorvete: { id: 'sorvete', name: 'SORVETE', plural: 'sorvetes', color: '#38BDF8', spin: 0.6 },
  chocolate: { id: 'chocolate', name: 'CHOCOLATE', plural: 'chocolates', color: '#92400E', spin: 1.1 },
  morango: { id: 'morango', name: 'MORANGO', plural: 'morangos', color: '#EF4444', spin: 0.9 },
  marshmallow: { id: 'marshmallow', name: 'MARSHMALLOW', plural: 'marshmallows', color: '#FBCFE8', spin: 0.8 },

  // Special Mode Foods
  mamadeira: { id: 'mamadeira', name: 'MAMADEIRA', plural: 'mamadeiras quentinhas', color: '#BAE6FD', spin: 0.35, animatedFrames: 8 },
  boloaniversario: { id: 'boloaniversario', name: 'BOLO DE FESTA', plural: 'bolos de aniversário', color: '#FF7BAC', spin: 0.45, animatedFrames: 8 },
};

export const BIOMES: Record<BiomeId, BiomeDef> = {
  pantanal: {
    id: 'pantanal',
    name: 'Pantanal Brasileiro',
    shortName: 'Pantanal',
    subtitle: 'Vitórias-régias, águas tranquilas e capivaras fofas',
    accent: '#22C55E',
    skyTop: '#D1FAE5',
    skyBottom: '#A7F3D0',
    groundTop: '#84CC16',
    groundBottom: '#4D7C0F',
    crateStyle: 'moss',
    transitionTitle: 'CHEGANDO AO PANTANAL!',
    animals: [
      {
        id: 'capivara', biome: 'pantanal', name: 'CAPIVARA', article: 'A', food: 'aguape',
        color: '#B45309', dark: '#78350F',
        mouth: { x: 0, y: 60, rx: 32, ry: 22 },
        burstTypes: ['leaf', 'heart', 'star', 'dot'],
        burstColors: ['#4ADE80', '#FDE047', '#FBBF24', '#FF7BAC'],
      },
      {
        id: 'tuiuiu', biome: 'pantanal', name: 'TUIUIÚ', article: 'O', food: 'lambari',
        color: '#F8FAFC', dark: '#1E293B',
        mouth: { x: 0, y: 54, rx: 24, ry: 18 },
        burstTypes: ['bubble', 'star', 'confetti', 'dot'],
        burstColors: ['#38BDF8', '#EF4444', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'onca', biome: 'pantanal', name: 'ONÇA-PINTADA', article: 'A', food: 'carne',
        color: '#F59E0B', dark: '#92400E',
        mouth: { x: 0, y: 58, rx: 32, ry: 24 },
        burstTypes: ['star', 'sparkle', 'heart', 'dot'],
        burstColors: ['#FBBF24', '#F97316', '#FEF08A', '#4ADE80'],
      },
      {
        id: 'jacare', biome: 'pantanal', name: 'JACARÉ', article: 'O', food: 'tilapia',
        color: '#16A34A', dark: '#14532D',
        mouth: { x: 0, y: 56, rx: 40, ry: 22 },
        burstTypes: ['bubble', 'leaf', 'star', 'dot'],
        burstColors: ['#4ADE80', '#38BDF8', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'tamandua', biome: 'pantanal', name: 'TAMANDUÁ', article: 'O', food: 'formiga',
        color: '#9A6B45', dark: '#451A03',
        mouth: { x: 0, y: 62, rx: 22, ry: 18 },
        burstTypes: ['star', 'confetti', 'heart', 'dot'],
        burstColors: ['#FBBF24', '#FB7185', '#4ADE80', '#FFFBEB'],
      },
    ],
  },

  amazonia: {
    id: 'amazonia',
    name: 'Amazônia Encantada',
    shortName: 'Amazônia',
    subtitle: 'Araras coloridas, boto-cor-de-rosa e floresta viva',
    accent: '#10B981',
    skyTop: '#CCFBF1',
    skyBottom: '#6EE7B7',
    groundTop: '#22C55E',
    groundBottom: '#15803D',
    crateStyle: 'bamboo',
    transitionTitle: 'ENTRANDO NA AMAZÔNIA!',
    animals: [
      {
        id: 'arara', biome: 'amazonia', name: 'ARARA-AZUL', article: 'A', food: 'castanha',
        color: '#2563EB', dark: '#1E3A8A',
        mouth: { x: 0, y: 52, rx: 24, ry: 18 },
        burstTypes: ['star', 'confetti', 'heart', 'dot'],
        burstColors: ['#3B82F6', '#FDE047', '#EF4444', '#4ADE80'],
      },
      {
        id: 'boto', biome: 'amazonia', name: 'BOTO-ROSA', article: 'O', food: 'tambaqui',
        color: '#F472B6', dark: '#BE185D',
        mouth: { x: 0, y: 56, rx: 34, ry: 20 },
        burstTypes: ['bubble', 'heart', 'sparkle', 'star'],
        burstColors: ['#F9A8D4', '#38BDF8', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'preguica', biome: 'amazonia', name: 'PREGUIÇA', article: 'A', food: 'embauba',
        color: '#A8A29E', dark: '#57534E',
        mouth: { x: 0, y: 58, rx: 26, ry: 20 },
        burstTypes: ['leaf', 'heart', 'star', 'dot'],
        burstColors: ['#4ADE80', '#84CC16', '#FEF08A', '#F472B6'],
      },
      {
        id: 'tucano', biome: 'amazonia', name: 'TUCANO', article: 'O', food: 'acai',
        color: '#F97316', dark: '#1E293B',
        mouth: { x: 0, y: 52, rx: 26, ry: 18 },
        burstTypes: ['confetti', 'star', 'sparkle', 'dot'],
        burstColors: ['#FB923C', '#9333EA', '#FDE047', '#4ADE80'],
      },
      {
        id: 'mico', biome: 'amazonia', name: 'MICO-LEÃO', article: 'O', food: 'cupuacu',
        color: '#EA580C', dark: '#9A3412',
        mouth: { x: 0, y: 58, rx: 28, ry: 22 },
        burstTypes: ['star', 'heart', 'leaf', 'confetti'],
        burstColors: ['#FB923C', '#FDE047', '#4ADE80', '#FF7BAC'],
      },
    ],
  },

  cerrado: {
    id: 'cerrado',
    name: 'Cerrado Brasileiro',
    shortName: 'Cerrado',
    subtitle: 'Ipês dourados, lobo-guará e frutos do Brasil',
    accent: '#EAB308',
    skyTop: '#FEF9C3',
    skyBottom: '#FDE047',
    groundTop: '#D97706',
    groundBottom: '#92400E',
    crateStyle: 'safari',
    transitionTitle: 'EXPLORANDO O CERRADO!',
    animals: [
      {
        id: 'loboguara', biome: 'cerrado', name: 'LOBO-GUARÁ', article: 'O', food: 'lobeira',
        color: '#EA580C', dark: '#7C2D12',
        mouth: { x: 0, y: 58, rx: 28, ry: 22 },
        burstTypes: ['leaf', 'star', 'heart', 'dot'],
        burstColors: ['#EA580C', '#84CC16', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'tatu', biome: 'cerrado', name: 'TATU-BOLA', article: 'O', food: 'frutacerrado',
        color: '#A16207', dark: '#713F12',
        mouth: { x: 0, y: 58, rx: 24, ry: 20 },
        burstTypes: ['star', 'confetti', 'dot', 'heart'],
        burstColors: ['#FACC15', '#D97706', '#4ADE80', '#FFFBEB'],
      },
      {
        id: 'sagui', biome: 'cerrado', name: 'SAGUI', article: 'O', food: 'manga',
        color: '#94A3B8', dark: '#475569',
        mouth: { x: 0, y: 58, rx: 26, ry: 20 },
        burstTypes: ['star', 'heart', 'confetti', 'dot'],
        burstColors: ['#FB923C', '#FDE047', '#4ADE80', '#F472B6'],
      },
      {
        id: 'quati', biome: 'cerrado', name: 'QUATI', article: 'O', food: 'goiaba',
        color: '#B45309', dark: '#78350F',
        mouth: { x: 0, y: 60, rx: 26, ry: 20 },
        burstTypes: ['heart', 'star', 'leaf', 'dot'],
        burstColors: ['#F43F5E', '#4ADE80', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'papagaio', biome: 'cerrado', name: 'PAPAGAIO', article: 'O', food: 'milho',
        color: '#22C55E', dark: '#15803D',
        mouth: { x: 0, y: 52, rx: 24, ry: 18 },
        burstTypes: ['confetti', 'star', 'leaf', 'dot'],
        burstColors: ['#22C55E', '#FDE047', '#3B82F6', '#EF4444'],
      },
    ],
  },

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

  polonorte: {
    id: 'polonorte',
    name: 'Polo Norte & Neve',
    shortName: 'Polo Norte',
    subtitle: 'Aurora boreal, flocos de neve e iglus gelados',
    accent: '#7DD3FC',
    skyTop: '#0C4A6E',
    skyBottom: '#38BDF8',
    groundTop: '#F0F9FF',
    groundBottom: '#BAE6FD',
    crateStyle: 'ice',
    transitionTitle: 'CHEGANDO AO POLO NORTE!',
    animals: [
      {
        id: 'pinguim', biome: 'polonorte', name: 'PINGUIM', article: 'O', food: 'arenque',
        color: '#38BDF8', dark: '#0369A1',
        mouth: { x: 0, y: 52, rx: 24, ry: 18 },
        burstTypes: ['sparkle', 'bubble', 'star', 'dot'],
        burstColors: ['#7DD3FC', '#FFFFFF', '#FDE047', '#38BDF8'],
      },
      {
        id: 'ursopolar', biome: 'polonorte', name: 'URSO POLAR', article: 'O', food: 'salmao',
        color: '#38BDF8', dark: '#1E293B',
        mouth: { x: 0, y: 62, rx: 34, ry: 24 },
        burstTypes: ['sparkle', 'heart', 'star', 'bubble'],
        burstColors: ['#FFFFFF', '#BAE6FD', '#FB7185', '#FDE047'],
      },
      {
        id: 'foca', biome: 'polonorte', name: 'FOCA', article: 'A', food: 'lula',
        color: '#94A3B8', dark: '#334155',
        mouth: { x: 0, y: 58, rx: 30, ry: 22 },
        burstTypes: ['bubble', 'star', 'heart', 'dot'],
        burstColors: ['#F472B6', '#BAE6FD', '#FFFFFF', '#FDE047'],
      },
      {
        id: 'rena', biome: 'polonorte', name: 'RENA', article: 'A', food: 'biscoito',
        color: '#B45309', dark: '#78350F',
        mouth: { x: 0, y: 60, rx: 28, ry: 20 },
        burstTypes: ['star', 'confetti', 'heart', 'sparkle'],
        burstColors: ['#EF4444', '#4ADE80', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'raposaneve', biome: 'polonorte', name: 'RAPOSA ÁRTICA', article: 'A', food: 'mirtilo',
        color: '#6366F1', dark: '#3730A3',
        mouth: { x: 0, y: 58, rx: 26, ry: 20 },
        burstTypes: ['sparkle', 'heart', 'star', 'dot'],
        burstColors: ['#A5B4FC', '#FFFFFF', '#38BDF8', '#F472B6'],
      },
    ],
  },

  deserto: {
    id: 'deserto',
    name: 'Deserto Dourado',
    shortName: 'Deserto',
    subtitle: 'Dunas ensolaradas, oásis e pirâmides',
    accent: '#F59E0B',
    skyTop: '#FEF3C7',
    skyBottom: '#FCD34D',
    groundTop: '#FBBF24',
    groundBottom: '#D97706',
    crateStyle: 'sand',
    transitionTitle: 'ATRAVESSANDO O DESERTO!',
    animals: [
      {
        id: 'camelo', biome: 'deserto', name: 'CAMELO', article: 'O', food: 'tamara',
        color: '#D97706', dark: '#92400E',
        mouth: { x: 0, y: 60, rx: 32, ry: 22 },
        burstTypes: ['star', 'sparkle', 'heart', 'dot'],
        burstColors: ['#FBBF24', '#F59E0B', '#FEF08A', '#4ADE80'],
      },
      {
        id: 'suricato', biome: 'deserto', name: 'SURICATO', article: 'O', food: 'besouro',
        color: '#B45309', dark: '#78350F',
        mouth: { x: 0, y: 56, rx: 24, ry: 18 },
        burstTypes: ['star', 'confetti', 'dot', 'heart'],
        burstColors: ['#10B981', '#FBBF24', '#FB923C', '#FFFFFF'],
      },
      {
        id: 'feneco', biome: 'deserto', name: 'FENECO', article: 'O', food: 'uva',
        color: '#F59E0B', dark: '#B45309',
        mouth: { x: 0, y: 58, rx: 26, ry: 20 },
        burstTypes: ['heart', 'star', 'sparkle', 'dot'],
        burstColors: ['#A855F7', '#FDE047', '#F472B6', '#FFFFFF'],
      },
      {
        id: 'cobra', biome: 'deserto', name: 'COBRINHA', article: 'A', food: 'ovo',
        color: '#22C55E', dark: '#15803D',
        mouth: { x: 0, y: 54, rx: 28, ry: 20 },
        burstTypes: ['star', 'confetti', 'dot', 'sparkle'],
        burstColors: ['#4ADE80', '#FDE047', '#FEF3C7', '#F97316'],
      },
      {
        id: 'escorpiao', biome: 'deserto', name: 'ESCORPIÃO', article: 'O', food: 'cacto',
        color: '#EC4899', dark: '#9D174D',
        mouth: { x: 0, y: 56, rx: 26, ry: 18 },
        burstTypes: ['star', 'heart', 'confetti', 'dot'],
        burstColors: ['#EC4899', '#4ADE80', '#FDE047', '#FFFFFF'],
      },
    ],
  },

  aquario: {
    id: 'aquario',
    name: 'Aquário Colorido',
    shortName: 'Aquário',
    subtitle: 'Vidro cristalino, luzes neon e peixinhos amigos',
    accent: '#06B6D4',
    skyTop: '#A5F3FC',
    skyBottom: '#06B6D4',
    groundTop: '#FDE68A',
    groundBottom: '#F59E0B',
    crateStyle: 'glass',
    transitionTitle: 'ENTRANDO NO AQUÁRIO!',
    animals: [
      {
        id: 'peixepalhaco', biome: 'aquario', name: 'PEIXE-PALHAÇO', article: 'O', food: 'coraldoce',
        color: '#F97316', dark: '#C2410C',
        mouth: { x: 0, y: 56, rx: 26, ry: 20 },
        burstTypes: ['bubble', 'star', 'heart', 'bubble'],
        burstColors: ['#FB923C', '#2DD4BF', '#FFFFFF', '#FDE047'],
      },
      {
        id: 'aguaviva', biome: 'aquario', name: 'ÁGUA-VIVA', article: 'A', food: 'estrelinha',
        color: '#E879F9', dark: '#A21CAF',
        mouth: { x: 0, y: 54, rx: 26, ry: 20 },
        burstTypes: ['sparkle', 'bubble', 'star', 'heart'],
        burstColors: ['#F0ABFC', '#FDE047', '#22D3EE', '#FFFFFF'],
      },
      {
        id: 'estrela', biome: 'aquario', name: 'ESTRELA-MAR', article: 'A', food: 'ostra',
        color: '#FB7185', dark: '#BE123C',
        mouth: { x: 0, y: 56, rx: 24, ry: 18 },
        burstTypes: ['sparkle', 'bubble', 'heart', 'star'],
        burstColors: ['#FBCFE8', '#FB7185', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'tubaraobebe', biome: 'aquario', name: 'TUBARÃO BEBÊ', article: 'O', food: 'atum',
        color: '#3B82F6', dark: '#1D4ED8',
        mouth: { x: 0, y: 58, rx: 36, ry: 22 },
        burstTypes: ['bubble', 'star', 'confetti', 'bubble'],
        burstColors: ['#60A5FA', '#BAE6FD', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'caranguejo', biome: 'aquario', name: 'CARANGUEJO', article: 'O', food: 'mexilhao',
        color: '#EF4444', dark: '#B91C1C',
        mouth: { x: 0, y: 56, rx: 30, ry: 20 },
        burstTypes: ['bubble', 'confetti', 'star', 'dot'],
        burstColors: ['#EF4444', '#FDE047', '#38BDF8', '#FFFFFF'],
      },
    ],
  },

  jardim: {
    id: 'jardim',
    name: 'Jardim das Flores',
    shortName: 'Jardim',
    subtitle: 'Flores gigantes, abelhas felizes e borboletas',
    accent: '#EC4899',
    skyTop: '#FCE7F3',
    skyBottom: '#FBCFE8',
    groundTop: '#86EFAC',
    groundBottom: '#4ADE80',
    crateStyle: 'garden',
    transitionTitle: 'VOANDO PARA O JARDIM!',
    animals: [
      {
        id: 'abelha', biome: 'jardim', name: 'ABELHINHA', article: 'A', food: 'nectar',
        color: '#FBBF24', dark: '#78350F',
        mouth: { x: 0, y: 54, rx: 24, ry: 18 },
        burstTypes: ['sparkle', 'heart', 'star', 'dot'],
        burstColors: ['#FDE047', '#FBBF24', '#FFFFFF', '#F472B6'],
      },
      {
        id: 'borboleta', biome: 'jardim', name: 'BORBOLETA', article: 'A', food: 'flor',
        color: '#EC4899', dark: '#9D174D',
        mouth: { x: 0, y: 54, rx: 24, ry: 18 },
        burstTypes: ['heart', 'sparkle', 'confetti', 'star'],
        burstColors: ['#F472B6', '#C084FC', '#FDE047', '#38BDF8'],
      },
      {
        id: 'joaninha', biome: 'jardim', name: 'JOANINHA', article: 'A', food: 'orvalho',
        color: '#EF4444', dark: '#991B1B',
        mouth: { x: 0, y: 54, rx: 24, ry: 18 },
        burstTypes: ['bubble', 'heart', 'star', 'dot'],
        burstColors: ['#EF4444', '#7DD3FC', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'caracol', biome: 'jardim', name: 'CARACOL', article: 'O', food: 'alface',
        color: '#A855F7', dark: '#6B21A8',
        mouth: { x: 0, y: 58, rx: 26, ry: 20 },
        burstTypes: ['leaf', 'bubble', 'star', 'dot'],
        burstColors: ['#4ADE80', '#C084FC', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'passarinho', biome: 'jardim', name: 'PASSARINHO', article: 'O', food: 'semente',
        color: '#38BDF8', dark: '#0369A1',
        mouth: { x: 0, y: 52, rx: 22, ry: 16 },
        burstTypes: ['star', 'confetti', 'heart', 'dot'],
        burstColors: ['#38BDF8', '#FDE047', '#F472B6', '#4ADE80'],
      },
    ],
  },

  australia: {
    id: 'australia',
    name: 'Austrália & Outback',
    shortName: 'Austrália',
    subtitle: 'Coalinha no eucalipto, canguru e pedras vermelhas',
    accent: '#EA580C',
    skyTop: '#FFEDD5',
    skyBottom: '#FDBA74',
    groundTop: '#EA580C',
    groundBottom: '#9A3412',
    crateStyle: 'outback',
    transitionTitle: 'VIAJANDO À AUSTRÁLIA!',
    animals: [
      {
        id: 'coala', biome: 'australia', name: 'COALA', article: 'O', food: 'eucalipto',
        color: '#94A3B8', dark: '#475569',
        mouth: { x: 0, y: 58, rx: 26, ry: 20 },
        burstTypes: ['leaf', 'heart', 'star', 'dot'],
        burstColors: ['#10B981', '#4ADE80', '#CBD5E1', '#FDE047'],
      },
      {
        id: 'canguru', biome: 'australia', name: 'CANGURU', article: 'O', food: 'trigo',
        color: '#D97706', dark: '#78350F',
        mouth: { x: 0, y: 58, rx: 28, ry: 20 },
        burstTypes: ['star', 'confetti', 'heart', 'dot'],
        burstColors: ['#FBBF24', '#EA580C', '#4ADE80', '#FFFBEB'],
      },
      {
        id: 'ornitorrinco', biome: 'australia', name: 'ORNITORRINCO', article: 'O', food: 'lagostim',
        color: '#0D9488', dark: '#115E59',
        mouth: { x: 0, y: 56, rx: 32, ry: 18 },
        burstTypes: ['bubble', 'star', 'confetti', 'dot'],
        burstColors: ['#2DD4BF', '#EF4444', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'vombate', biome: 'australia', name: 'VOMBATE', article: 'O', food: 'raiz',
        color: '#A1623B', dark: '#6E3F22',
        mouth: { x: 0, y: 60, rx: 28, ry: 20 },
        burstTypes: ['leaf', 'star', 'heart', 'dot'],
        burstColors: ['#D97706', '#84CC16', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'emu', biome: 'australia', name: 'EMU', article: 'O', food: 'figo',
        color: '#78716C', dark: '#44403C',
        mouth: { x: 0, y: 52, rx: 24, ry: 18 },
        burstTypes: ['star', 'confetti', 'dot', 'heart'],
        burstColors: ['#A855F7', '#FBBF24', '#4ADE80', '#FFFFFF'],
      },
    ],
  },

  circo: {
    id: 'circo',
    name: 'Grande Circo Mágico',
    shortName: 'Circo',
    subtitle: 'Picadeiro colorido, pipoca e show de acrobacias',
    accent: '#EF4444',
    skyTop: '#FEE2E2',
    skyBottom: '#FECACA',
    groundTop: '#FBBF24',
    groundBottom: '#D97706',
    crateStyle: 'circus',
    transitionTitle: 'ABRINDO AS CORTINAS DO CIRCO!',
    animals: [
      {
        id: 'palhaco', biome: 'circo', name: 'URSO PALHAÇO', article: 'O', food: 'pipoca',
        color: '#EF4444', dark: '#991B1B',
        mouth: { x: 0, y: 60, rx: 32, ry: 24 },
        burstTypes: ['confetti', 'star', 'heart', 'sparkle'],
        burstColors: ['#EF4444', '#FDE047', '#38BDF8', '#FF7BAC'],
      },
      {
        id: 'focacirco', biome: 'circo', name: 'FOCA ARTISTA', article: 'A', food: 'bolapeixe',
        color: '#38BDF8', dark: '#0369A1',
        mouth: { x: 0, y: 58, rx: 30, ry: 22 },
        burstTypes: ['bubble', 'confetti', 'star', 'sparkle'],
        burstColors: ['#38BDF8', '#EF4444', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'elefantecirco', biome: 'circo', name: 'DUMBO CIRCO', article: 'O', food: 'algodaodoce',
        color: '#A78BFA', dark: '#5B21B6',
        mouth: { x: 0, y: 62, rx: 30, ry: 22 },
        burstTypes: ['heart', 'confetti', 'star', 'sparkle'],
        burstColors: ['#F9A8D4', '#A78BFA', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'coelhocartola', biome: 'circo', name: 'COELHO MÁGICO', article: 'O', food: 'cenouramagica',
        color: '#EC4899', dark: '#9D174D',
        mouth: { x: 0, y: 60, rx: 26, ry: 22 },
        burstTypes: ['sparkle', 'star', 'confetti', 'heart'],
        burstColors: ['#FDE047', '#FB923C', '#EC4899', '#38BDF8'],
      },
      {
        id: 'leaocirco', biome: 'circo', name: 'LEÃO ACROBATA', article: 'O', food: 'macacaramelo',
        color: '#F59E0B', dark: '#B45309',
        mouth: { x: 0, y: 58, rx: 32, ry: 24 },
        burstTypes: ['star', 'confetti', 'sparkle', 'heart'],
        burstColors: ['#EF4444', '#FBBF24', '#FFFFFF', '#38BDF8'],
      },
    ],
  },

  espaco: {
    id: 'espaco',
    name: 'Viagem Espacial',
    shortName: 'Espaço',
    subtitle: 'Planetas com anéis, estrelas cadentes e alienígenas',
    accent: '#818CF8',
    skyTop: '#0F172A',
    skyBottom: '#312E81',
    groundTop: '#475569',
    groundBottom: '#1E293B',
    crateStyle: 'space',
    transitionTitle: 'DECOLANDO PARA O ESPAÇO!',
    animals: [
      {
        id: 'alien', biome: 'espaco', name: 'ALIENÍGENA', article: 'O', food: 'queijolua',
        color: '#4ADE80', dark: '#15803D',
        mouth: { x: 0, y: 58, rx: 30, ry: 22 },
        burstTypes: ['sparkle', 'star', 'bubble', 'dot'],
        burstColors: ['#4ADE80', '#FDE047', '#22D3EE', '#FFFFFF'],
      },
      {
        id: 'astronauta', biome: 'espaco', name: 'CÃO ASTRONAUTA', article: 'O', food: 'estreladoce',
        color: '#38BDF8', dark: '#0369A1',
        mouth: { x: 0, y: 60, rx: 30, ry: 22 },
        burstTypes: ['star', 'sparkle', 'heart', 'confetti'],
        burstColors: ['#FBBF24', '#38BDF8', '#FFFFFF', '#F472B6'],
      },
      {
        id: 'foguete', biome: 'espaco', name: 'FOGUETINHO', article: 'O', food: 'cristal',
        color: '#EF4444', dark: '#991B1B',
        mouth: { x: 0, y: 58, rx: 28, ry: 20 },
        burstTypes: ['sparkle', 'star', 'confetti', 'dot'],
        burstColors: ['#22D3EE', '#F97316', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'cometa', biome: 'espaco', name: 'GATO COMETA', article: 'O', food: 'leitegalaxia',
        color: '#C084FC', dark: '#6B21A8',
        mouth: { x: 0, y: 58, rx: 28, ry: 22 },
        burstTypes: ['heart', 'sparkle', 'star', 'bubble'],
        burstColors: ['#E879F9', '#BAE6FD', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'monstrinholua', biome: 'espaco', name: 'MONSTRO LUNAR', article: 'O', food: 'meteoro',
        color: '#F472B6', dark: '#BE185D',
        mouth: { x: 0, y: 58, rx: 34, ry: 24 },
        burstTypes: ['star', 'sparkle', 'confetti', 'dot'],
        burstColors: ['#C084FC', '#F472B6', '#FDE047', '#22D3EE'],
      },
    ],
  },

  dinossauros: {
    id: 'dinossauros',
    name: 'Vale dos Dinossauros',
    shortName: 'Dinossauros',
    subtitle: 'Vulcão amigável, samambaias e dinos bebês',
    accent: '#84CC16',
    skyTop: '#ECFCCB',
    skyBottom: '#BEF264',
    groundTop: '#65A30D',
    groundBottom: '#3F6212',
    crateStyle: 'stone',
    transitionTitle: 'VOLTANDO AOS DINOSSAUROS!',
    animals: [
      {
        id: 'trex', biome: 'dinossauros', name: 'T-REX FOFO', article: 'O', food: 'coxinha',
        color: '#22C55E', dark: '#15803D',
        mouth: { x: 0, y: 58, rx: 38, ry: 24 },
        burstTypes: ['star', 'confetti', 'heart', 'dot'],
        burstColors: ['#4ADE80', '#F97316', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'triceratops', biome: 'dinossauros', name: 'TRICERATOPS', article: 'O', food: 'samambaia',
        color: '#38BDF8', dark: '#0369A1',
        mouth: { x: 0, y: 58, rx: 28, ry: 20 },
        burstTypes: ['leaf', 'star', 'heart', 'dot'],
        burstColors: ['#22C55E', '#38BDF8', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'braquio', biome: 'dinossauros', name: 'BRAQUIOSSAURO', article: 'O', food: 'folhaalta',
        color: '#A855F7', dark: '#6B21A8',
        mouth: { x: 0, y: 58, rx: 28, ry: 20 },
        burstTypes: ['leaf', 'heart', 'star', 'dot'],
        burstColors: ['#84CC16', '#C084FC', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'estego', biome: 'dinossauros', name: 'ESTEGOSSAURO', article: 'O', food: 'abacaxipre',
        color: '#F59E0B', dark: '#B45309',
        mouth: { x: 0, y: 58, rx: 28, ry: 20 },
        burstTypes: ['star', 'confetti', 'sparkle', 'dot'],
        burstColors: ['#FACC15', '#F97316', '#4ADE80', '#FFFFFF'],
      },
      {
        id: 'pterodactilo', biome: 'dinossauros', name: 'PTERODÁCTILO', article: 'O', food: 'peixejurassico',
        color: '#FB7185', dark: '#BE123C',
        mouth: { x: 0, y: 54, rx: 30, ry: 18 },
        burstTypes: ['bubble', 'star', 'confetti', 'dot'],
        burstColors: ['#38BDF8', '#FB7185', '#FDE047', '#FFFFFF'],
      },
    ],
  },

  doces: {
    id: 'doces',
    name: 'Reino dos Doces',
    shortName: 'Doces',
    subtitle: 'Árvores de pirulito, nuvens de algodão e sorvetes',
    accent: '#F472B6',
    skyTop: '#FDF2F8',
    skyBottom: '#FBCFE8',
    groundTop: '#F9A8D4',
    groundBottom: '#EC4899',
    crateStyle: 'candy',
    transitionTitle: 'ENTRANDO NO REINO DOS DOCES!',
    animals: [
      {
        id: 'ursogoma', biome: 'doces', name: 'URSO DE GOMA', article: 'O', food: 'donut',
        color: '#F472B6', dark: '#BE185D',
        mouth: { x: 0, y: 60, rx: 32, ry: 24 },
        burstTypes: ['heart', 'confetti', 'star', 'sparkle'],
        burstColors: ['#F472B6', '#FDE047', '#38BDF8', '#FFFFFF'],
      },
      {
        id: 'gatocupcake', biome: 'doces', name: 'GATO SORVETE', article: 'O', food: 'sorvete',
        color: '#38BDF8', dark: '#0369A1',
        mouth: { x: 0, y: 58, rx: 28, ry: 22 },
        burstTypes: ['heart', 'sparkle', 'star', 'bubble'],
        burstColors: ['#7DD3FC', '#F9A8D4', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'coelhodoces', biome: 'doces', name: 'COELHO CHOCO', article: 'O', food: 'chocolate',
        color: '#92400E', dark: '#451A03',
        mouth: { x: 0, y: 60, rx: 26, ry: 22 },
        burstTypes: ['confetti', 'heart', 'star', 'dot'],
        burstColors: ['#D97706', '#F472B6', '#FDE047', '#FFFFFF'],
      },
      {
        id: 'sapopudim', biome: 'doces', name: 'SAPO PUDIM', article: 'O', food: 'morango',
        color: '#FBBF24', dark: '#B45309',
        mouth: { x: 0, y: 52, rx: 36, ry: 22 },
        burstTypes: ['heart', 'star', 'bubble', 'dot'],
        burstColors: ['#EF4444', '#FDE047', '#4ADE80', '#FFFFFF'],
      },
      {
        id: 'nuvemdoce', biome: 'doces', name: 'OVELHA DOCE', article: 'A', food: 'marshmallow',
        color: '#C084FC', dark: '#7E22CE',
        mouth: { x: 0, y: 58, rx: 26, ry: 20 },
        burstTypes: ['sparkle', 'heart', 'confetti', 'star'],
        burstColors: ['#FBCFE8', '#C084FC', '#FFFFFF', '#FDE047'],
      },
    ],
  },
};

export const BIOME_ORDER: BiomeId[] = [
  'pantanal',
  'amazonia',
  'cerrado',
  'polonorte',
  'deserto',
  'aquario',
  'jardim',
  'australia',
  'circo',
  'espaco',
  'dinossauros',
  'doces',
  'fazenda',
  'floresta',
  'mar',
  'savana',
  'halloween',
  'robo',
];

export const ALL_ANIMALS: AnimalDef[] = BIOME_ORDER.flatMap((b) => BIOMES[b].animals);

export const ANIMAL_MAP: Record<string, AnimalDef> = Object.fromEntries(
  ALL_ANIMALS.map((a) => [a.id, a])
);

export const FEED_MODE_OPTIONS: { id: FeedMode; label: string; desc: string }[] = [
  { id: 'normal', label: 'Clássico', desc: 'Alimentação tradicional com celebração' },
  { id: 'comida-errada', label: 'Comida Errada', desc: 'Animal cospe comida errada com careta engraçada!' },
  { id: 'fome-grande', label: 'Fome Grande', desc: 'Contador regressivo e bocão gigante faminto' },
  { id: 'bebe-mamadeira', label: 'Bebê Mamadeira', desc: 'Versão bebê fofinha tomando mamadeira quentinha' },
  { id: 'quem-come', label: 'Quem Come?', desc: 'Quiz visual com pergunta antes de revelar a resposta' },
  { id: 'chuva-comida', label: 'Chuva de Comida', desc: 'Alimentos caem do céu com paraquedas coloridos' },
  { id: 'aniversario', label: 'Aniversário', desc: 'Chapéu de festa, bandeirinhas e bolo com vela' },
  { id: 'turbo', label: 'Festa Turbo', desc: 'Ritmo super acelerado e combo de estrelas' },
  { id: 'surpresa', label: 'Caixa Surpresa', desc: 'Presentes misteriosos revelam o alimento' },
  { id: 'sono-noturno', label: 'Hora da Soneca', desc: 'Depois de comer tudo, dorme de barriga cheia' },
];

export const DEFAULT_REACTIONS: ReactionConfig = {
  belly: true,
  heartEyes: true,
  foodDance: true,
  sleepFull: true,
  grossSpit: true,
  starEyes: true,
  blushGlow: true,
  hungryRumble: true,
};

export const REACTION_OPTIONS: { key: keyof ReactionConfig; label: string }[] = [
  { key: 'belly', label: 'Barriga Crescendo' },
  { key: 'heartEyes', label: 'Olhos de Coração' },
  { key: 'foodDance', label: 'Dança da Comida' },
  { key: 'sleepFull', label: 'Dormindo Cheio' },
  { key: 'grossSpit', label: 'Careta ao Cuspir' },
  { key: 'starEyes', label: 'Olhos de Estrela' },
  { key: 'blushGlow', label: 'Bochechas Coradas' },
  { key: 'hungryRumble', label: 'Tremor de Fome' },
];

export function getRouteBiomes(route: SceneRoute): BiomeId[] {
  if (route === 'brasil-selvagem') return ['pantanal', 'amazonia', 'cerrado'];
  if (route === 'floresta-mar') return ['floresta', 'mar'];
  if (route === 'halloween-robo') return ['halloween', 'robo'];
  if (route === 'gelo-deserto') return ['polonorte', 'deserto'];
  if (route === 'tour-completo') return ['pantanal', 'amazonia', 'polonorte', 'deserto', 'circo', 'espaco'];
  return [route];
}

export function getAnimalById(id: string): AnimalDef {
  return ANIMAL_MAP[id] || ALL_ANIMALS[0];
}

export function getAnimalIndexInBiome(id: string, biome: BiomeId): number {
  const idx = BIOMES[biome].animals.findIndex((a) => a.id === id);
  return idx >= 0 ? idx : 0;
}

export function getEffectiveFoodKind(animalId: string, mode: FeedMode): string {
  if (mode === 'bebe-mamadeira') return 'mamadeira';
  if (mode === 'aniversario') return 'boloaniversario';
  return getAnimalById(animalId).food;
}
