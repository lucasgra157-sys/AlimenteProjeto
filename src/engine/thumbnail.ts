import { FACE_H, FACE_W, OX, OY, fillEll, rr, starPath, type StudioRenderer } from './art';
import { BIOMES, FOODS, getAnimalById } from './biomes';
import type { AnimalPose, BiomeId, SceneRoute, TimelineData, VideoFormat } from './types';

export type ThumbnailBgMode = 'split-floresta-mar' | 'split-halloween-robo' | BiomeId;

export interface ThumbnailConfig {
  format: VideoFormat;
  bgMode: ThumbnailBgMode;
  animalIds: string[];
  title: string;
  subtitle: string;
  stamp: string;
  expression: 'hungry' | 'happy';
  showRays: boolean;
  showArrows: boolean;
  showFoods: boolean;
}

function fmtTimestamp(s: number): string {
  const sec = Math.max(0, Math.floor(s));
  const m = Math.floor(sec / 60);
  const r = sec % 60;
  return `${m < 10 ? '0' : ''}${m}:${r < 10 ? '0' : ''}${r}`;
}

function drawBiomeBackdrop(
  g: CanvasRenderingContext2D,
  W: number,
  H: number,
  biome: BiomeId
) {
  const def = BIOMES[biome];
  const grad = g.createLinearGradient(0, 0, 0, H);
  if (biome === 'mar') {
    grad.addColorStop(0, '#7DD3FC');
    grad.addColorStop(0.55, '#0EA5E9');
    grad.addColorStop(1, '#0369A1');
  } else if (biome === 'floresta') {
    grad.addColorStop(0, '#DCFCE7');
    grad.addColorStop(0.65, '#86EFAC');
    grad.addColorStop(1, '#22C55E');
  } else if (biome === 'savana') {
    grad.addColorStop(0, '#FEF0C7');
    grad.addColorStop(0.65, '#FCD34D');
    grad.addColorStop(1, '#D97706');
  } else if (biome === 'halloween') {
    grad.addColorStop(0, '#241046');
    grad.addColorStop(0.55, '#5B21B6');
    grad.addColorStop(1, '#7E22CE');
  } else if (biome === 'robo') {
    grad.addColorStop(0, '#0F172A');
    grad.addColorStop(0.55, '#1E3A5F');
    grad.addColorStop(1, '#0284C7');
  } else {
    grad.addColorStop(0, '#FFFBEB');
    grad.addColorStop(0.65, '#FDE68A');
    grad.addColorStop(1, '#EAB308');
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  if (biome === 'robo') {
    g.save();
    g.strokeStyle = 'rgba(34, 211, 238, 0.14)';
    g.lineWidth = 2;
    for (let gx = 0; gx <= W; gx += 72) {
      g.beginPath(); g.moveTo(gx, 0); g.lineTo(gx, H); g.stroke();
    }
    for (let gy = 0; gy <= H; gy += 72) {
      g.beginPath(); g.moveTo(0, gy); g.lineTo(W, gy); g.stroke();
    }
    g.restore();
  }

  // Decorative foreground ground curve
  g.beginPath();
  g.moveTo(0, H * 0.78);
  g.quadraticCurveTo(W * 0.5, H * 0.72, W, H * 0.78);
  g.lineTo(W, H);
  g.lineTo(0, H);
  g.closePath();
  g.fillStyle = def.groundBottom;
  g.globalAlpha = 0.55;
  g.fill();
  g.globalAlpha = 1;

  if (biome === 'mar') {
    // Stylized bubbles
    [[0.12, 0.25, 16], [0.85, 0.22, 22], [0.76, 0.55, 12], [0.22, 0.62, 14], [0.92, 0.68, 18]].forEach(
      ([rx, ry, r]) => {
        fillEll(g, W * rx, H * ry, r, r, 'rgba(255,255,255,0.32)');
        g.strokeStyle = 'rgba(255,255,255,0.8)';
        g.lineWidth = 2.5;
        g.stroke();
      }
    );
  } else if (biome === 'floresta') {
    // Warm sunlit dots & stylized leaf accents
    [[0.1, 0.22, 14], [0.86, 0.28, 18], [0.18, 0.66, 12], [0.8, 0.6, 16]].forEach(([rx, ry, r]) => {
      fillEll(g, W * rx, H * ry, r, r, 'rgba(254,240,138,0.55)');
    });
  } else if (biome === 'halloween') {
    // Full moon & glowing stars
    fillEll(g, W * 0.86, H * 0.22, 64, 64, 'rgba(254, 240, 138, 0.22)');
    fillEll(g, W * 0.86, H * 0.22, 42, 42, '#FEF08A');
    [[0.1, 0.22, 12], [0.24, 0.34, 9], [0.74, 0.32, 10], [0.9, 0.58, 12]].forEach(([rx, ry, r]) => {
      starPath(g, W * rx, H * ry, r, 0.2);
      g.fillStyle = '#E879F9';
      g.fill();
    });
  } else if (biome === 'robo') {
    // Glowing cyber bokeh nodes
    [[0.12, 0.24, 14], [0.88, 0.26, 16], [0.18, 0.62, 11], [0.82, 0.64, 15]].forEach(([rx, ry, r], i) => {
      fillEll(g, W * rx, H * ry, r, r, i % 2 === 0 ? 'rgba(34,211,238,0.45)' : 'rgba(74,222,128,0.45)');
    });
  }
}

function drawSunburstRays(g: CanvasRenderingContext2D, cx: number, cy: number, radius: number) {
  g.save();
  g.translate(cx, cy);
  const count = 18;
  for (let i = 0; i < count; i++) {
    const a0 = (i / count) * Math.PI * 2;
    const a1 = a0 + Math.PI / count;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(Math.cos(a0) * radius, Math.sin(a0) * radius);
    g.lineTo(Math.cos(a1) * radius, Math.sin(a1) * radius);
    g.closePath();
    g.fillStyle = 'rgba(255, 255, 255, 0.16)';
    g.fill();
  }
  g.restore();
}

function drawCurvedArrow(
  g: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  col: string
) {
  const cx = (x0 + x1) / 2;
  const cy = Math.min(y0, y1) - 65;
  g.save();
  g.lineCap = 'round';
  g.lineJoin = 'round';

  // White sticker outline
  g.strokeStyle = '#FFFFFF';
  g.lineWidth = 16;
  g.beginPath();
  g.moveTo(x0, y0);
  g.quadraticCurveTo(cx, cy, x1, y1);
  g.stroke();

  g.strokeStyle = col;
  g.lineWidth = 9;
  g.beginPath();
  g.moveTo(x0, y0);
  g.quadraticCurveTo(cx, cy, x1, y1);
  g.stroke();

  // Arrowhead
  const angle = Math.atan2(y1 - cy, x1 - cx);
  g.translate(x1, y1);
  g.rotate(angle);
  g.beginPath();
  g.moveTo(14, 0);
  g.lineTo(-14, -14);
  g.lineTo(-14, 14);
  g.closePath();
  g.fillStyle = col;
  g.strokeStyle = '#FFFFFF';
  g.lineWidth = 5;
  g.stroke();
  g.fill();
  g.restore();
}

export function renderThumbnail(
  canvas: HTMLCanvasElement,
  renderer: StudioRenderer,
  cfg: ThumbnailConfig
) {
  const W = cfg.format === '9:16' ? 1080 : 1280;
  const H = cfg.format === '9:16' ? 1920 : 720;
  if (canvas.width !== W || canvas.height !== H) {
    canvas.width = W;
    canvas.height = H;
  }

  const g = canvas.getContext('2d');
  if (!g) return;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, W, H);

  // 1. Background
  if (cfg.bgMode === 'split-floresta-mar' || cfg.bgMode === 'split-halloween-robo') {
    const leftBiome: BiomeId = cfg.bgMode === 'split-halloween-robo' ? 'halloween' : 'floresta';
    const rightBiome: BiomeId = cfg.bgMode === 'split-halloween-robo' ? 'robo' : 'mar';
    drawBiomeBackdrop(g, W, H, leftBiome);
    g.save();
    g.beginPath();
    if (cfg.format === '9:16') {
      g.moveTo(0, H * 0.52);
      g.bezierCurveTo(W * 0.35, H * 0.45, W * 0.65, H * 0.58, W, H * 0.49);
      g.lineTo(W, H);
      g.lineTo(0, H);
    } else {
      g.moveTo(W * 0.54, 0);
      g.bezierCurveTo(W * 0.46, H * 0.35, W * 0.58, H * 0.65, W * 0.48, H);
      g.lineTo(W, H);
      g.lineTo(W, 0);
    }
    g.closePath();
    g.clip();
    drawBiomeBackdrop(g, W, H, rightBiome);
    g.restore();

    // Glowing divider line
    g.save();
    g.beginPath();
    if (cfg.format === '9:16') {
      g.moveTo(0, H * 0.52);
      g.bezierCurveTo(W * 0.35, H * 0.45, W * 0.65, H * 0.58, W, H * 0.49);
    } else {
      g.moveTo(W * 0.54, 0);
      g.bezierCurveTo(W * 0.46, H * 0.35, W * 0.58, H * 0.65, W * 0.48, H);
    }
    g.strokeStyle =
      cfg.bgMode === 'split-halloween-robo' ? 'rgba(34,211,238,0.65)' : 'rgba(224,242,254,0.65)';
    g.lineWidth = 24;
    g.stroke();
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 9;
    g.stroke();
    g.restore();
  } else {
    drawBiomeBackdrop(g, W, H, cfg.bgMode);
  }

  if (cfg.showRays) {
    drawSunburstRays(g, W * 0.5, H * 0.52, Math.max(W, H));
  }

  // Soft radial vignette for high contrast
  const vg = g.createRadialGradient(W / 2, H * 0.5, H * 0.28, W / 2, H * 0.5, W * 0.8);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(20,12,6,0.28)');
  g.fillStyle = vg;
  g.fillRect(0, 0, W, H);

  // 2. Hero Animals & Sticker Outlines
  const ids = cfg.animalIds.slice(0, 3);
  const count = ids.length || 1;

  const faceScratch = document.createElement('canvas');
  faceScratch.width = FACE_W;
  faceScratch.height = FACE_H;
  const sg = faceScratch.getContext('2d')!;

  const pose: AnimalPose = {
    pop: 1,
    bob: 0,
    tilt: 0,
    blink: 0,
    mouth: cfg.expression === 'hungry' ? 1.15 : 0.45,
    happy: cfg.expression === 'happy' ? 1 : 0,
    chew: -1,
    ear: 0.7,
    jaw: 0,
    wing: 0.6,
    pupilX: 0,
    pupilY: 0,
    bubble: 0,
    shake: 0,
    glow: 0,
  };

  const placements: { ax: number; ay: number; scale: number; fx: number; fy: number; fScale: number }[] = [];
  if (cfg.format === '9:16') {
    if (count === 1) {
      placements.push({ ax: W * 0.5, ay: H * 0.56, scale: 2.35, fx: W * 0.5, fy: H * 0.81, fScale: 1.55 });
    } else if (count === 2) {
      placements.push({ ax: W * 0.5, ay: H * 0.36, scale: 1.75, fx: W * 0.22, fy: H * 0.46, fScale: 1.05 });
      placements.push({ ax: W * 0.5, ay: H * 0.71, scale: 1.75, fx: W * 0.78, fy: H * 0.81, fScale: 1.05 });
    } else {
      placements.push({ ax: W * 0.28, ay: H * 0.42, scale: 1.38, fx: W * 0.22, fy: H * 0.6, fScale: 0.85 });
      placements.push({ ax: W * 0.72, ay: H * 0.42, scale: 1.38, fx: W * 0.78, fy: H * 0.6, fScale: 0.85 });
      placements.push({ ax: W * 0.5, ay: H * 0.74, scale: 1.52, fx: W * 0.78, fy: H * 0.84, fScale: 0.95 });
    }
  } else {
    if (count === 1) {
      placements.push({ ax: W * 0.46, ay: H * 0.59, scale: 1.85, fx: W * 0.75, fy: H * 0.62, fScale: 1.35 });
    } else if (count === 2) {
      placements.push({ ax: W * 0.27, ay: H * 0.59, scale: 1.55, fx: W * 0.42, fy: H * 0.77, fScale: 1.05 });
      placements.push({ ax: W * 0.73, ay: H * 0.59, scale: 1.55, fx: W * 0.58, fy: H * 0.77, fScale: 1.05 });
    } else {
      placements.push({ ax: W * 0.21, ay: H * 0.61, scale: 1.3, fx: W * 0.21, fy: H * 0.83, fScale: 0.9 });
      placements.push({ ax: W * 0.5, ay: H * 0.57, scale: 1.4, fx: W * 0.5, fy: H * 0.83, fScale: 0.95 });
      placements.push({ ax: W * 0.79, ay: H * 0.61, scale: 1.3, fx: W * 0.79, fy: H * 0.83, fScale: 0.9 });
    }
  }

  ids.forEach((aid, idx) => {
    const def = getAnimalById(aid);
    const pl = placements[idx];
    const fc = renderer.renderFace(aid, { ...pose, tilt: idx % 2 === 0 ? -0.05 : 0.05 });

    sg.setTransform(1, 0, 0, 1, 0, 0);
    sg.clearRect(0, 0, FACE_W, FACE_H);
    sg.drawImage(fc, 0, 0);
    sg.globalCompositeOperation = 'source-in';
    sg.fillStyle = '#FFFFFF';
    sg.fillRect(0, 0, FACE_W, FACE_H);
    sg.globalCompositeOperation = 'source-over';

    g.save();
    g.translate(pl.ax, pl.ay);
    g.scale(pl.scale, pl.scale);
    g.shadowColor = 'rgba(25, 15, 5, 0.35)';
    g.shadowBlur = 22;
    g.shadowOffsetY = 12;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      g.drawImage(faceScratch, -OX + Math.cos(a) * 10, -OY + Math.sin(a) * 10);
    }
    g.shadowColor = 'rgba(0,0,0,0)';
    g.drawImage(fc, -OX, -OY);
    g.restore();

    // Floating food sprite & comic arrow
    if (cfg.showFoods) {
      const sp = renderer.sprites[def.food];
      const spr = Array.isArray(sp) ? sp[0] : sp;
      if (cfg.showArrows) {
        const mouthTargetY = pl.ay + def.mouth.y * pl.scale * 0.85;
        drawCurvedArrow(g, pl.fx, pl.fy - 30, pl.ax + (pl.fx < pl.ax ? -35 : 35), mouthTargetY, '#FF5D5D');
      }
      if (spr) {
        g.save();
        g.translate(pl.fx, pl.fy);
        g.rotate(idx % 2 === 0 ? -0.14 : 0.14);
        g.shadowColor = 'rgba(20,12,6,0.35)';
        g.shadowBlur = 14;
        g.shadowOffsetY = 8;
        g.drawImage(spr, -80 * pl.fScale, -80 * pl.fScale, 160 * pl.fScale, 160 * pl.fScale);
        g.restore();
      }
    }
  });

  // 3. Bold Top Headline Banner
  const titleTxt = (cfg.title || 'ALIMENTE OS ANIMAIS!').toUpperCase();
  const subTxt = (cfg.subtitle || '').toUpperCase();
  const titleFontSize = cfg.format === '9:16' ? 76 : 74;
  const titleY = cfg.format === '9:16' ? 190 : 96;

  g.save();
  g.font = `800 ${titleFontSize}px "Baloo 2", sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  // Thick dark backing stroke + bright white inner stroke + vivid gradient fill
  g.shadowColor = 'rgba(20, 10, 4, 0.55)';
  g.shadowBlur = 16;
  g.shadowOffsetY = 8;
  g.strokeStyle = '#2B180E';
  g.lineWidth = 22;
  g.strokeText(titleTxt, W / 2, titleY, W * 0.9);
  g.shadowColor = 'rgba(0,0,0,0)';

  g.strokeStyle = '#FFFFFF';
  g.lineWidth = 11;
  g.strokeText(titleTxt, W / 2, titleY, W * 0.9);

  const tGrad = g.createLinearGradient(0, titleY - 36, 0, titleY + 36);
  tGrad.addColorStop(0, '#FFE45E');
  tGrad.addColorStop(1, '#FF8A00');
  g.fillStyle = tGrad;
  g.fillText(titleTxt, W / 2, titleY, W * 0.9);

  if (subTxt) {
    const subY = titleY + (cfg.format === '9:16' ? 72 : 66);
    const subFs = cfg.format === '9:16' ? 32 : 28;
    g.font = `800 ${subFs}px "Baloo 2", sans-serif`;
    const sw = Math.min(W * 0.78, g.measureText(subTxt).width + 48);
    rr(g, W / 2 - sw / 2, subY - 22, sw, 44, 14);
    g.fillStyle = '#FFFDF6';
    g.fill();
    g.strokeStyle = '#2B180E';
    g.lineWidth = 4;
    g.stroke();
    g.fillStyle = '#2B180E';
    g.fillText(subTxt, W / 2, subY + 2, sw - 24);
  }
  g.restore();

  // 4. Optional Corner Stamp (Safe Zone: top-left)
  if (cfg.stamp.trim()) {
    const stampTxt = cfg.stamp.trim().toUpperCase();
    g.save();
    g.translate(cfg.format === '9:16' ? 150 : 120, cfg.format === '9:16' ? 330 : 175);
    g.rotate(-0.14);
    starPath(g, 0, 0, 56, 0.2);
    g.fillStyle = '#FF3B5C';
    g.fill();
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 6;
    g.stroke();
    g.font = '800 22px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#FFFFFF';
    g.fillText(stampTxt, 0, 2, 86);
    g.restore();
  }
}

export interface SeoSuggestions {
  titles: string[];
  description: string;
  tags: string[];
}

export function generateSeoSuggestions(
  route: SceneRoute,
  tl: TimelineData
): SeoSuggestions {
  const biomes = tl.biomesSequence;
  const biomeNames = biomes.map((b) => BIOMES[b].shortName);
  const animalNames = biomes.flatMap((b) => BIOMES[b].animals.map((a) => a.name.toLowerCase()));
  const sampleAnimals = biomes
    .flatMap((b) => BIOMES[b].animals.slice(0, 2).map((a) => a.name.charAt(0) + a.name.slice(1).toLowerCase()))
    .join(', ');

  const titles: string[] =
    route === 'floresta-mar'
      ? [
          'Alimente os Animais! Da Floresta ao Fundo do Mar · Desenho Infantil Educativo',
          'Quem Come o Quê? Animais da Floresta e do Mar | Animação Infantil',
          'Raposa, Urso, Baleia e Polvo Comendo! Vídeo Educativo para Crianças',
        ]
      : route === 'halloween-robo'
        ? [
            'Alimente os Personagens! Noite de Halloween & Oficina dos Robôs · Animação Infantil',
            'Fantasminha, Abóbora e Robôs Amigos Comendo! Desenho Divertido para Crianças',
            'Doces de Halloween ou Baterias de Robô? Vídeo Educativo Infantil',
          ]
        : route === 'halloween'
          ? [
              'Alimente os Monstrinhos do Halloween! Fantasminha, Morcego e Abóbora',
              'Doces ou Poções Mágicas? Especial Halloween Infantil · Desenho Educativo',
              'Noite de Halloween Divertida para Crianças | Alimente os Personagens',
            ]
          : route === 'robo'
            ? [
                'Alimente os Robôs! Robô-Rex, Mecha-Gato e Astro-Bot na Oficina Neon',
                'Parafusos, Baterias e Chips! Desenho Infantil de Robôs Educativo',
                'Oficina dos Robôs Amigos · Quem Come o Quê? Animação para Crianças',
              ]
            : route === 'tour-completo'
              ? [
                  'Alimente os Animais e Robôs! 6 Mundos: Fazenda, Floresta, Mar, Savana, Halloween e Robôs',
                  '30 Personagens e Suas Comidas Favoritas · Animação Infantil Completa',
                  'Super Viagem dos 6 Mundos: Quem Come o Quê? | Vídeo Educativo Infantil',
                ]
              : [
                  `Alimente os Animais da ${biomeNames[0]}! (${sampleAnimals}) · Desenho Infantil`,
                  `Quem Come o Quê na ${biomeNames[0]}? Animação Educativa para Crianças`,
                  `Hora de Comer na ${biomeNames[0]}! Aprenda os Personagens e Alimentos`,
                ];

  const chapters = tl.phases
    .map((p) => `${fmtTimestamp(p.t0)} ${p.label}`)
    .join('\n');

  const foodList = biomes
    .flatMap((b) =>
      BIOMES[b].animals.map(
        (a) => `• ${a.name.charAt(0) + a.name.slice(1).toLowerCase()} → ${FOODS[a.food].name.toLowerCase()}`
      )
    )
    .join('\n');

  const description = [
    `Venha se divertir e aprender em "${titles[0]}"!`,
    `Neste vídeo educativo infantil, as crianças descobrem o alimento favorito de cada personagem em cenários coloridos (${biomeNames.join(', ')}) com transições fluidas e efeitos sonoros originais.`,
    '',
    'Personagens e comidas deste episódio:',
    foodList,
    '',
    'Capítulos do vídeo:',
    chapters,
    '',
    '#alimenteosanimais #desenhoinfantil #animacao #educacaoinfantil #halloween #robos',
  ].join('\n');

  const baseTags = [
    'alimente os animais',
    'desenho infantil',
    'animação educativa',
    'vídeo para crianças',
    'aprender brincando',
    'quem come o quê',
    ...biomeNames.map((n) => `personagens ${n.toLowerCase()}`),
    ...animalNames.slice(0, 8),
  ];

  if (biomes.includes('mar')) {
    baseTags.push('fundo do mar infantil', 'animais marinhos');
  }
  if (biomes.includes('floresta')) {
    baseTags.push('animais da floresta', 'floresta encantada');
  }
  if (biomes.includes('halloween')) {
    baseTags.push('halloween infantil', 'desenho de halloween', 'fantasminha fofo', 'abóbora halloween');
  }
  if (biomes.includes('robo')) {
    baseTags.push('desenho de robôs', 'oficina dos robôs', 'robôs para crianças', 'robô rex');
  }

  return {
    titles,
    description,
    tags: Array.from(new Set(baseTags)),
  };
}
