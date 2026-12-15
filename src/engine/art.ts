import { buildBoxSprite, buildStaticBiomeBg, drawDynamicBiomeDetails, kraftPattern } from './artBiomes';
import { drawReactionOverlays, FACE_FNS } from './artCharacters';
import { buildFoodSprites } from './artFoods';
import { ell, FACE_H, FACE_W, fillEll, mkCanvas, OX, OY, rr, starPath, heartPath } from './artPrimitives';
export { FACE_H, FACE_W, OX, OY, fillEll, rr, starPath, heartPath };
import { BIOME_ORDER, BIOMES, getAnimalById, getAnimalIndexInBiome, getEffectiveFoodKind } from './biomes';
import { backOut, clamp, easeInOut, lerp, mouthWorld, mulberry32 } from './timeline';
import type {
  AnimalDef,
  AnimalPose,
  BannerState,
  BiomeId,
  BoxLayout,
  CrateStyle,
  FoodPose,
  Particle,
  SceneState,
  StageLayout,
} from './types';

function drawFoodMats(
  g: CanvasRenderingContext2D,
  lay: StageLayout,
  sprites: Record<string, HTMLCanvasElement | HTMLCanvasElement[]>,
  alpha = 1
) {
  if (alpha <= 0.01) return;
  g.save();
  g.globalAlpha = alpha;
  lay.mats.forEach((m) => {
    g.save();
    rr(g, m.x, m.y, m.w, m.h, 20);
    g.fillStyle = 'rgba(255,252,245,.92)';
    g.fill();
    g.setLineDash([9, 7]);
    g.strokeStyle = m.color + '88';
    g.lineWidth = 3;
    rr(g, m.x + 5, m.y + 5, m.w - 10, m.h - 10, 15);
    g.stroke();
    g.setLineDash([]);
    g.globalAlpha = 0.16 * alpha;
    const sp = sprites[m.kind];
    const spr = Array.isArray(sp) ? sp[0] : sp;
    if (spr) g.drawImage(spr, m.x + 8, m.y + 8, 44, 44);
    g.restore();
  });
  g.restore();
}

function drawFluidBiomeBackdrop(
  g: CanvasRenderingContext2D,
  lay: StageLayout,
  scene: SceneState,
  bgs: Record<BiomeId, HTMLCanvasElement>,
  sprites: Record<string, HTMLCanvasElement | HTMLCanvasElement[]>
) {
  const tr = scene.transition;
  if (!tr || !tr.active) {
    g.drawImage(bgs[scene.biome], 0, 0);
    drawDynamicBiomeDetails(g, lay, scene.biome, scene.t, 1);
    drawFoodMats(g, lay, sprites, 1);
    return;
  }

  const u = clamp(tr.u, 0, 1);
  const smoothU = easeInOut(u);
  const { fromBiome, toBiome } = tr;
  const isAquaticTo = toBiome === 'mar' || toBiome === 'aquario';
  const isAquaticFrom = fromBiome === 'mar' || fromBiome === 'aquario';

  if (isAquaticTo) {
    g.drawImage(bgs[fromBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, fromBiome, scene.t, 1 - smoothU * 0.85);
    drawFoodMats(g, lay, sprites, clamp(1 - u * 2.4, 0, 1));

    const waterY = lerp(lay.H + 90, -140, smoothU);
    g.save();
    g.beginPath();
    g.moveTo(0, lay.H);
    g.lineTo(0, waterY);
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const px = (i / steps) * lay.W;
      const w1 = Math.sin((i / steps) * Math.PI * 3 + scene.t * 4.5) * 34;
      const w2 = Math.cos((i / steps) * Math.PI * 5 - scene.t * 3.2) * 16;
      g.lineTo(px, waterY + w1 + w2);
    }
    g.lineTo(lay.W, lay.H);
    g.closePath();
    g.clip();
    g.drawImage(bgs[toBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, toBiome, scene.t, 1);
    drawFoodMats(g, lay, sprites, clamp((u - 0.52) * 2.5, 0, 1));
    g.restore();

    if (u > 0.02 && u < 0.96) {
      g.save();
      g.beginPath();
      for (let i = 0; i <= steps; i++) {
        const px = (i / steps) * lay.W;
        const w1 = Math.sin((i / steps) * Math.PI * 3 + scene.t * 4.5) * 34;
        const w2 = Math.cos((i / steps) * Math.PI * 5 - scene.t * 3.2) * 16;
        const py = waterY + w1 + w2;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.strokeStyle = 'rgba(224, 242, 254, 0.92)';
      g.lineWidth = 24;
      g.lineCap = 'round';
      g.stroke();
      g.strokeStyle = '#FFFFFF';
      g.lineWidth = 10;
      g.stroke();
      g.restore();
    }
  } else if (isAquaticFrom) {
    g.drawImage(bgs[toBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, toBiome, scene.t, smoothU);
    drawFoodMats(g, lay, sprites, clamp((u - 0.52) * 2.5, 0, 1));

    const waterY = lerp(-120, lay.H + 100, smoothU);
    g.save();
    g.beginPath();
    g.moveTo(0, lay.H);
    g.lineTo(0, waterY);
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const px = (i / steps) * lay.W;
      const w1 = Math.sin((i / steps) * Math.PI * 3 - scene.t * 4.2) * 30;
      const w2 = Math.cos((i / steps) * Math.PI * 5 + scene.t * 3.0) * 14;
      g.lineTo(px, waterY + w1 + w2);
    }
    g.lineTo(lay.W, lay.H);
    g.closePath();
    g.clip();
    g.drawImage(bgs[fromBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, fromBiome, scene.t, 1 - smoothU * 0.4);
    drawFoodMats(g, lay, sprites, clamp(1 - u * 2.4, 0, 1));
    g.restore();
  } else if (toBiome === 'robo' || toBiome === 'halloween' || toBiome === 'espaco' || toBiome === 'polonorte') {
    g.drawImage(bgs[fromBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, fromBiome, scene.t, 1 - smoothU * 0.7);
    drawFoodMats(g, lay, sprites, clamp(1 - u * 2.4, 0, 1));

    const sweepX = lerp(-80, lay.W + 80, smoothU);
    g.save();
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(sweepX, 0);
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const py = (i / steps) * lay.H;
      const wave =
        toBiome === 'robo'
          ? Math.sin((i / steps) * Math.PI * 6 + scene.t * 7) * 20
          : Math.sin((i / steps) * Math.PI * 3 + scene.t * 4.5) * 36;
      g.lineTo(sweepX + wave, py);
    }
    g.lineTo(0, lay.H);
    g.closePath();
    g.clip();

    g.drawImage(bgs[toBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, toBiome, scene.t, 1);
    drawFoodMats(g, lay, sprites, clamp((u - 0.52) * 2.5, 0, 1));
    g.restore();

    if (u > 0.02 && u < 0.97) {
      g.save();
      g.beginPath();
      for (let i = 0; i <= steps; i++) {
        const py = (i / steps) * lay.H;
        const wave =
          toBiome === 'robo'
            ? Math.sin((i / steps) * Math.PI * 6 + scene.t * 7) * 20
            : Math.sin((i / steps) * Math.PI * 3 + scene.t * 4.5) * 36;
        const px = sweepX + wave;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.strokeStyle =
        toBiome === 'robo'
          ? 'rgba(34, 211, 238, 0.85)'
          : toBiome === 'polonorte'
            ? 'rgba(186, 230, 253, 0.9)'
            : toBiome === 'espaco'
              ? 'rgba(129, 140, 248, 0.85)'
              : 'rgba(216, 180, 254, 0.85)';
      g.lineWidth = 22;
      g.lineCap = 'round';
      g.stroke();
      g.strokeStyle = '#FFFFFF';
      g.lineWidth = 7;
      g.stroke();
      g.restore();
    }
  } else {
    g.drawImage(bgs[fromBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, fromBiome, scene.t, 1 - smoothU);
    drawFoodMats(g, lay, sprites, clamp(1 - u * 2.4, 0, 1));

    g.save();
    g.globalAlpha = smoothU;
    g.drawImage(bgs[toBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, toBiome, scene.t, smoothU);
    g.restore();
    drawFoodMats(g, lay, sprites, clamp((u - 0.52) * 2.5, 0, 1));

    const veilAlpha = Math.sin(u * Math.PI);
    if (veilAlpha > 0.05) {
      const rng = mulberry32(808);
      g.save();
      g.globalAlpha = veilAlpha * 0.85;
      const cols = ['#4ADE80', '#FBBF24', '#FF7BAC', '#FDE047'];
      for (let k = 0; k < 26; k++) {
        const lx = lerp(-120, lay.W + 120, clamp(u * 1.4 - rng() * 0.4, 0, 1));
        const ly = rng() * lay.H + Math.sin(u * 8 + k) * 40;
        g.save();
        g.translate(lx, ly);
        g.rotate(u * 6 + k);
        fillEll(g, 0, 0, 16, 8, cols[k % cols.length]);
        g.restore();
      }
      g.restore();
    }
  }
}

function buildVignette(lay: StageLayout): HTMLCanvasElement {
  const c = mkCanvas(lay.W, lay.H);
  const g = c.getContext('2d')!;
  const vg = g.createRadialGradient(lay.W / 2, lay.H * 0.45, lay.H * 0.35, lay.W / 2, lay.H * 0.5, lay.W * 0.78);
  vg.addColorStop(0, 'rgba(90,60,30,0)');
  vg.addColorStop(1, 'rgba(30,20,10,.16)');
  g.fillStyle = vg;
  g.fillRect(0, 0, lay.W, lay.H);
  return c;
}

export interface StudioRenderer {
  rebuild: (lay: StageLayout) => void;
  draw: (scene: SceneState, lay: StageLayout) => void;
  renderFace: (id: string, p: AnimalPose) => HTMLCanvasElement;
  sprites: Record<string, HTMLCanvasElement | HTMLCanvasElement[]>;
}

const ALL_CRATE_STYLES: CrateStyle[] = [
  'kraft', 'moss', 'coral', 'safari', 'haunted', 'cyber', 'bamboo',
  'ice', 'sand', 'glass', 'garden', 'outback', 'circus', 'space', 'stone', 'candy',
];

export function makeRenderer(canvas: HTMLCanvasElement): StudioRenderer {
  const ctx = canvas.getContext('2d')!;
  const faceCache: Record<string, HTMLCanvasElement> = {};
  const faceScratch = mkCanvas(FACE_W, FACE_H);
  const sprites = buildFoodSprites();
  const pattern = kraftPattern();

  const bgs: Partial<Record<BiomeId, HTMLCanvasElement>> = {};
  const boxes: Partial<Record<CrateStyle, { canvas: HTMLCanvasElement; pad: number }>> = {};
  let vig: HTMLCanvasElement | null = null;
  let cachedW = 0;
  let cachedH = 0;

  function ensureCache(lay: StageLayout) {
    if (cachedW === lay.W && cachedH === lay.H && vig) return;
    cachedW = lay.W;
    cachedH = lay.H;
    BIOME_ORDER.forEach((b) => {
      bgs[b] = buildStaticBiomeBg(lay, b, pattern);
    });
    ALL_CRATE_STYLES.forEach((st) => {
      boxes[st] = buildBoxSprite(lay.boxes[0], pattern, st);
    });
    vig = buildVignette(lay);
  }

  function renderFace(id: string, p: AnimalPose): HTMLCanvasElement {
    if (!faceCache[id]) faceCache[id] = mkCanvas(FACE_W, FACE_H);
    const c = faceCache[id];
    const g = c.getContext('2d')!;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, FACE_W, FACE_H);
    g.translate(OX, OY);
    const fn = FACE_FNS[id] || FACE_FNS.gato;
    fn(g, p);

    // Universal expressive cheek tinting overlays
    if ((p.gross || 0) > 0.35) {
      g.save();
      g.globalAlpha = Math.min(0.65, (p.gross || 0) * 0.65);
      fillEll(g, -54, 18, 20, 14, '#84CC16');
      fillEll(g, 54, 18, 20, 14, '#84CC16');
      g.restore();
    } else if ((p.blush || 0) > 0.25 && (p.happy > 0.1 || (p.heartEyes || 0) > 0.2)) {
      g.save();
      g.globalAlpha = Math.min(0.45, (p.blush || 0) * 0.45);
      fillEll(g, -56, 20, 16, 11, '#FF4D79');
      fillEll(g, 56, 20, 16, 11, '#FF4D79');
      g.restore();
    }
    return c;
  }

  function drawFaceAt(g: CanvasRenderingContext2D, id: string, p: AnimalPose, box: BoxLayout, t: number) {
    if (p.pop <= 0.001) return;
    const fc = renderFace(id, p);
    const sg = faceScratch.getContext('2d')!;
    sg.setTransform(1, 0, 0, 1, 0, 0);
    sg.clearRect(0, 0, FACE_W, FACE_H);
    sg.drawImage(fc, 0, 0);
    sg.globalCompositeOperation = 'source-in';
    sg.fillStyle = '#FFFFFF';
    sg.fillRect(0, 0, FACE_W, FACE_H);
    sg.globalCompositeOperation = 'source-over';

    // Expressive dance shimmy & hungry rumble offsets
    const danceX = (p.dance || 0) * Math.sin(t * 11 + box.i) * 9;
    const danceY = (p.dance || 0) * -Math.abs(Math.sin(t * 5.5 + box.i)) * 10;
    const rumbleX = (p.rumble || 0) * Math.sin(t * 28 + box.i) * 3.5;

    g.save();
    g.translate(box.cx + danceX + rumbleX, box.faceY + p.bob + danceY);
    g.rotate(p.tilt + (p.shake || 0) + (p.dance || 0) * Math.sin(t * 9) * 0.08);
    const stretch = 1 + (p.belly || 0) * 0.08;
    g.scale(box.fs * p.pop * stretch, box.fs * p.pop);
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      g.drawImage(faceScratch, -OX + Math.cos(a) * 7, -OY + Math.sin(a) * 7);
    }
    g.drawImage(fc, -OX, -OY);
    g.restore();
  }

  const TITLE = 'ALIMENTE OS ANIMAIS!';
  const TITLE_COLS = ['#FF5D5D', '#FF9838', '#FFB03A', '#5FC46E', '#4FB8FF', '#FF7BAC'];

  function drawTitle(g: CanvasRenderingContext2D, lay: StageLayout, title: { u: number; t: number }, biome: BiomeId) {
    if (title.u <= 0.001) return;
    const fs = lay.format === '9:16' ? 50 : 56;
    g.save();
    g.font = `800 ${fs}px "Baloo 2", sans-serif`;
    const widths: number[] = [];
    let total = 0;
    for (let i = 0; i < TITLE.length; i++) {
      const w = g.measureText(TITLE[i]).width;
      widths.push(w);
      total += w;
    }
    const pad = 34, h = fs + 34;
    g.translate(lay.W / 2, lay.titleY);
    g.scale(title.u, title.u);
    g.rotate(-0.015);
    g.save();
    g.shadowColor = 'rgba(40,25,10,.25)';
    g.shadowBlur = 16;
    g.shadowOffsetY = 7;
    rr(g, -total / 2 - pad, -h / 2, total + pad * 2, h, 22);
    g.fillStyle = '#FFFDF6';
    g.fill();
    g.restore();
    rr(g, -total / 2 - pad, -h / 2, total + pad * 2, h, 22);
    g.strokeStyle = BIOMES[biome].accent;
    g.lineWidth = 4;
    g.stroke();

    let x = -total / 2;
    for (let i = 0; i < TITLE.length; i++) {
      const ch = TITLE[i];
      g.save();
      g.translate(x + widths[i] / 2, Math.sin(title.t * 2 + i * 0.7) * 2.4);
      g.rotate(Math.sin(title.t * 1.5 + i) * 0.03);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = ch === ' ' ? 'rgba(0,0,0,0)' : TITLE_COLS[i % TITLE_COLS.length];
      g.fillText(ch, 0, 3);
      g.restore();
      x += widths[i];
    }

    const sub = BIOMES[biome].name.toUpperCase();
    g.font = `800 ${lay.format === '9:16' ? 15 : 16}px Nunito, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const isDarkSky =
      biome === 'mar' ||
      biome === 'aquario' ||
      biome === 'halloween' ||
      biome === 'robo' ||
      biome === 'polonorte' ||
      biome === 'espaco';
    g.fillStyle = isDarkSky ? '#E0F2FE' : '#8F5C2A';
    g.fillText(sub, 0, h / 2 + 18);
    g.restore();
  }

  function drawBirthdayBunting(g: CanvasRenderingContext2D, lay: StageLayout, t: number) {
    const cols = ['#EF4444', '#FBBF24', '#22C55E', '#38BDF8', '#EC4899', '#A855F7'];
    g.save();
    g.strokeStyle = '#FFFDF6';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(0, 16);
    g.quadraticCurveTo(lay.W * 0.5, 58, lay.W, 16);
    g.stroke();
    const count = 16;
    for (let i = 1; i < count; i++) {
      const u = i / count;
      const x = u * lay.W;
      const y = (1 - u) * (1 - u) * 16 + 2 * (1 - u) * u * 58 + u * u * 16;
      const sway = Math.sin(t * 3 + i) * 0.08;
      g.save();
      g.translate(x, y);
      g.rotate(sway);
      g.beginPath();
      g.moveTo(-18, 0);
      g.lineTo(18, 0);
      g.lineTo(0, 36);
      g.closePath();
      g.fillStyle = cols[i % cols.length];
      g.fill();
      g.strokeStyle = '#FFFFFF';
      g.lineWidth = 2;
      g.stroke();
      g.restore();
    }
    g.restore();
  }

  function drawPlate(g: CanvasRenderingContext2D, box: BoxLayout, a: AnimalDef, pop: number) {
    if (pop <= 0.2) return;
    g.save();
    const fs = a.name.length > 10 ? 18 : 23;
    g.font = `800 ${fs}px "Baloo 2", sans-serif`;
    const w = g.measureText(a.name).width + 32;
    g.translate(box.cx, box.baseY - 22);
    g.scale(pop, pop);
    g.rotate((box.i % 2 === 0 ? -1 : 1) * 0.025);
    g.shadowColor = 'rgba(50,30,15,.22)';
    g.shadowBlur = 8;
    g.shadowOffsetY = 4;
    rr(g, -w / 2, -19, w, 38, 12);
    g.fillStyle = '#FFFDF6';
    g.fill();
    g.shadowColor = 'rgba(0,0,0,0)';
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;
    g.strokeStyle = a.color;
    g.lineWidth = 3;
    g.stroke();
    g.fillStyle = a.dark;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(a.name, 0, 2);
    g.restore();
  }

  function drawBubble(g: CanvasRenderingContext2D, box: BoxLayout, kind: string, alpha: number, t: number) {
    if (alpha <= 0.02) return;
    const bx = box.cx + box.w * 0.36;
    const by = box.frontTop - box.depth - 42;
    const pulse = 1 + 0.05 * Math.sin(t * 3 + box.i);
    g.save();
    g.globalAlpha = Math.min(1, alpha);
    g.translate(bx, by);
    g.scale(pulse, pulse);
    fillEll(g, -26, 42, 7, 7, '#FFFDF6');
    fillEll(g, -18, 30, 10, 10, '#FFFDF6');
    g.shadowColor = 'rgba(50,30,15,.2)';
    g.shadowBlur = 8;
    g.shadowOffsetY = 3;
    rr(g, -38, -34, 76, 64, 17);
    g.fillStyle = '#FFFDF6';
    g.fill();
    g.shadowColor = 'rgba(0,0,0,0)';
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;
    g.strokeStyle = '#E0C9A4';
    g.lineWidth = 3;
    rr(g, -38, -34, 76, 64, 17);
    g.stroke();
    const sp = sprites[kind];
    const spr = Array.isArray(sp) ? sp[Math.floor(t * 6) % sp.length] : sp;
    if (spr) g.drawImage(spr, -26, -28, 52, 52);
    g.restore();
  }

  function drawFoodSprite(g: CanvasRenderingContext2D, f: FoodPose, hover: boolean) {
    const key = f.mystery ? 'caixamisterio' : f.kind;
    const sp = sprites[key];
    const spr = Array.isArray(sp) ? sp[(f.frame || 0) % sp.length] : sp;
    if (!spr) return;
    if (f.shadow && f.shadow.a > 0.01) {
      g.save();
      g.globalAlpha = f.shadow.a;
      fillEll(g, f.shadow.x, f.shadow.y, 44 * f.shadow.s, 11 * f.shadow.s, '#3A2417');
      g.restore();
    }
    const sc = f.scale * (hover ? 1.1 : 1);
    g.save();
    g.globalAlpha = f.alpha != null ? f.alpha : 1;
    g.translate(f.x, f.y);

    // Draw colorful parachute canopy above food in chuva-comida mode
    if (f.parachute) {
      g.save();
      g.translate(0, -64 * sc);
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(-36 * sc, 0); g.lineTo(-8 * sc, 46 * sc); g.stroke();
      g.beginPath(); g.moveTo(36 * sc, 0); g.lineTo(8 * sc, 46 * sc); g.stroke();
      g.beginPath(); g.moveTo(0, -4 * sc); g.lineTo(0, 46 * sc); g.stroke();
      g.beginPath();
      g.arc(0, 0, 42 * sc, Math.PI, 0);
      g.closePath();
      g.fillStyle = '#FF5D8F';
      g.fill();
      g.strokeStyle = '#FFFFFF';
      g.lineWidth = 3;
      g.stroke();
      g.restore();
    }

    g.rotate(f.rot || 0);
    if (hover) {
      g.save();
      g.setLineDash([7, 6]);
      g.strokeStyle = '#FFB03A';
      g.lineWidth = 3.5;
      ell(g, 0, 0, 66 * f.scale, 66 * f.scale);
      g.stroke();
      g.restore();
    }
    g.drawImage(spr, -80 * sc, -80 * sc, 160 * sc, 160 * sc);
    g.restore();
  }

  function drawParticle(g: CanvasRenderingContext2D, p: Particle) {
    const u = p.age / p.life;
    if (u < 0 || u > 1) return;
    const x = p.x0 + p.vx * p.age + (p.sway ? Math.sin(p.age * 2 + p.ph) * p.sway : 0);
    const y = p.y0 + p.vy * p.age + 0.5 * p.g * p.age * p.age;
    g.save();
    g.globalAlpha = u < 0.75 ? 1 : 1 - (u - 0.75) / 0.25;
    g.translate(x, y);
    g.rotate(p.rot0 + p.vr * p.age);
    g.fillStyle = p.color;
    const s = p.size;
    if (p.type === 'star' || p.type === 'sparkle') {
      starPath(g, 0, 0, s, 0);
      g.fill();
    } else if (p.type === 'heart') {
      heartPath(g, 0, 0, s * 0.8);
      g.fill();
    } else if (p.type === 'confetti') {
      g.fillRect(-s / 2, -s / 3, s, s * 0.66);
    } else if (p.type === 'leaf') {
      ell(g, 0, 0, s * 0.75, s * 0.4);
      g.fill();
    } else if (p.type === 'zzz') {
      g.font = `800 ${Math.round(s * 1.4)}px "Baloo 2", sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('Z', 0, 0);
    } else if (p.type === 'bubble') {
      ell(g, 0, 0, s * 0.55, s * 0.55);
      g.fillStyle = 'rgba(255,255,255,.35)';
      g.fill();
      g.strokeStyle = p.color;
      g.lineWidth = 2;
      g.stroke();
    } else {
      ell(g, 0, 0, s * 0.5, s * 0.5);
      g.fill();
    }
    g.restore();
  }

  function drawQuizCard(
    g: CanvasRenderingContext2D,
    lay: StageLayout,
    quiz: { animalId: string; foodKind: string; revealed: boolean },
    t: number
  ) {
    const a = getAnimalById(quiz.animalId);
    const pulse = 1 + 0.03 * Math.sin(t * 5);
    g.save();
    g.translate(lay.W / 2, lay.bannerY + 8);
    g.scale(pulse, pulse);
    const W = 450;
    const H = 84;
    g.shadowColor = 'rgba(30,20,10,0.28)';
    g.shadowBlur = 14;
    g.shadowOffsetY = 6;
    rr(g, -W / 2, -H / 2, W, H, 22);
    g.fillStyle = '#FFFDF6';
    g.fill();
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;
    g.strokeStyle = quiz.revealed ? a.color : '#F59E0B';
    g.lineWidth = 4.5;
    g.stroke();

    const sp = sprites[quiz.foodKind];
    const spr = Array.isArray(sp) ? sp[Math.floor(t * 6) % sp.length] : sp;
    if (spr) g.drawImage(spr, -W / 2 + 16, -28, 56, 56);

    g.font = '800 30px "Baloo 2", sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = '#3A2417';
    const label = quiz.revealed ? `É ${a.article} ${a.name}!` : 'QUEM COME ISSO?';
    g.fillText(label, -W / 2 + 86, 2);
    g.restore();
  }

  function drawBanner(g: CanvasRenderingContext2D, lay: StageLayout, b: BannerState, feedMode: SceneState['feedMode']) {
    const pop = backOut(Math.min(1, b.u / 0.14));
    const out = b.u > 0.86 ? (b.u - 0.86) / 0.14 : 0;
    if (pop <= 0.001 || out >= 1) return;

    g.save();
    g.globalAlpha = 1 - out;
    g.translate(lay.W / 2, lay.bannerY - out * 26);
    g.scale(pop, pop);
    g.rotate(-0.014);
    const fs = lay.format === '9:16' ? 30 : 38;
    g.font = `800 ${fs}px "Baloo 2", sans-serif`;

    let kind: string | null = null;
    let txt1 = '';
    let txt2 = '';
    let col = '#FFB03A';

    if (b.kind === 'transition' && b.toBiome) {
      const targetDef = BIOMES[b.toBiome];
      txt1 = 'CHEGANDO À ';
      if (b.toBiome === 'mar' || b.toBiome === 'aquario' || b.toBiome === 'pantanal' || b.toBiome === 'deserto' || b.toBiome === 'jardim' || b.toBiome === 'circo' || b.toBiome === 'espaco') {
        txt1 = 'CHEGANDO NO ';
      }
      txt2 = `${targetDef.shortName.toUpperCase()}!`;
      col = targetDef.accent;
    } else if (b.kind === 'wrong') {
      txt1 = 'ECAA! ';
      txt2 = 'COMIDA ERRADA!';
      col = '#84CC16';
      kind = b.wrongFoodKind || null;
    } else if (b.kind === 'birthday') {
      txt1 = 'PARABÉNS ';
      txt2 = b.animal ? `${getAnimalById(b.animal).name}!` : 'AMIGUINHOS!';
      col = '#EC4899';
      kind = 'boloaniversario';
    } else if (b.kind === 'restock') {
      txt1 = 'MAIS ';
      txt2 = 'COMIDINHA!';
      col = '#FFB03A';
    } else if (b.mixed) {
      txt1 = 'HORA DE ';
      txt2 = 'COMER!';
      col = '#FFB03A';
    } else if (b.animal) {
      const a = getAnimalById(b.animal);
      txt1 = a.article === 'A' ? 'HORA DA ' : 'HORA DO ';
      txt2 = `${a.name}!`;
      col = a.color;
      kind = getEffectiveFoodKind(a.id, feedMode);
    }

    const w1 = g.measureText(txt1).width;
    const w2 = g.measureText(txt2).width;
    const iconW = kind ? 64 : 58;
    const W = w1 + w2 + iconW + 64;
    const H = fs + 38;

    g.shadowColor = 'rgba(40,25,10,.28)';
    g.shadowBlur = 16;
    g.shadowOffsetY = 7;
    rr(g, -W / 2, -H / 2, W, H, 20);
    g.fillStyle = '#FFFDF6';
    g.fill();
    g.shadowColor = 'rgba(0,0,0,0)';
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;
    rr(g, -W / 2, -H / 2, W, H, 20);
    g.strokeStyle = col;
    g.lineWidth = 5;
    g.stroke();

    const ix = -W / 2 + 30;
    if (kind) {
      const sp = sprites[kind];
      const spr = Array.isArray(sp) ? sp[0] : sp;
      if (spr) g.drawImage(spr, ix - 6, -28, 56, 56);
    } else {
      starPath(g, ix + 20, 0, 22, 0.3);
      g.fillStyle = col;
      g.fill();
    }

    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = '#3A2417';
    g.fillText(txt1, ix + iconW, 3);
    g.fillStyle = col;
    g.fillText(txt2, ix + iconW + w1, 3);
    g.restore();
  }

  function drawFinaleBanner(g: CanvasRenderingContext2D, lay: StageLayout, u: number) {
    const pop = backOut(Math.min(1, u / 0.12));
    if (pop <= 0.001) return;
    g.save();
    g.translate(lay.W / 2, lay.H * 0.42);
    g.scale(pop, pop);
    const W = Math.min(lay.W * 0.88, 1180);
    const H = lay.format === '9:16' ? 230 : 252;
    g.shadowColor = 'rgba(40,25,10,.35)';
    g.shadowBlur = 26;
    g.shadowOffsetY = 10;
    rr(g, -W / 2, -H / 2, W, H, 30);
    g.fillStyle = '#FFFDF6';
    g.fill();
    g.shadowColor = 'rgba(0,0,0,0)';
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;
    rr(g, -W / 2, -H / 2, W, H, 30);
    g.strokeStyle = '#FFB03A';
    g.lineWidth = 7;
    g.stroke();
    g.setLineDash([12, 9]);
    rr(g, -W / 2 + 13, -H / 2 + 13, W - 26, H - 26, 20);
    g.strokeStyle = '#FF7BAC';
    g.lineWidth = 3;
    g.stroke();
    g.setLineDash([]);

    [[-W / 2 + 8, -H / 2 + 8, '#FF5D5D'], [W / 2 - 8, -H / 2 + 8, '#4FB8FF'], [-W / 2 + 8, H / 2 - 8, '#5FC46E'], [W / 2 - 8, H / 2 - 8, '#FFD34D']].forEach((cn, i) => {
      starPath(g, cn[0] as number, cn[1] as number, 24, u * 2 + i);
      g.fillStyle = cn[2] as string;
      g.fill();
      g.strokeStyle = '#FFFDF6';
      g.lineWidth = 4;
      g.stroke();
    });

    const f1 = lay.format === '9:16' ? 76 : 94;
    g.font = `800 ${f1}px "Baloo 2", sans-serif`;
    const line1 = 'MUITO BEM!';
    const tw = g.measureText(line1).width;
    let x = -tw / 2;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    for (let i2 = 0; i2 < line1.length; i2++) {
      const ch = line1[i2];
      const cw = g.measureText(ch).width;
      g.save();
      g.translate(x + cw / 2, -H * 0.18 + Math.sin(u * 8 + i2) * 3);
      g.rotate(Math.sin(u * 5 + i2) * 0.05);
      g.fillStyle = ch === ' ' ? 'rgba(0,0,0,0)' : TITLE_COLS[i2 % TITLE_COLS.length];
      g.textAlign = 'center';
      g.fillText(ch, 0, 0);
      g.restore();
      x += cw;
    }
    g.font = `800 ${lay.format === '9:16' ? 37 : 46}px "Baloo 2", sans-serif`;
    g.textAlign = 'center';
    g.fillStyle = '#3A2417';
    g.fillText('TODOS ESTÃO ALIMENTADOS!', 0, H * 0.24);
    g.restore();
  }

  function rebuild(lay: StageLayout) {
    cachedW = 0;
    ensureCache(lay);
  }

  function draw(scene: SceneState, lay: StageLayout) {
    ensureCache(lay);
    const g = ctx;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, lay.W, lay.H);

    // 1. Background + Dynamic Living Environment + Fluid Transition Curtain
    drawFluidBiomeBackdrop(g, lay, scene, bgs as Record<BiomeId, HTMLCanvasElement>, sprites);

    if (scene.feedMode === 'aniversario') {
      drawBirthdayBunting(g, lay, scene.t);
    }

    // 2. Active Biome Animal Crates, Faces & Overlays
    const crateStyle = BIOMES[scene.biome].crateStyle;
    const boxSprite = boxes[crateStyle]!;
    scene.activeAnimals.forEach((a, ai) => {
      const box = lay.boxes[ai];
      const p = scene.animals[a.id];
      if (!p || p.pop <= 0.001) return;

      g.save();
      g.globalAlpha = 0.2 * p.pop;
      fillEll(g, box.cx + box.skew * 0.45, box.baseY + 12, box.w * 0.62 * p.pop, 16 * p.pop, '#2E1B0E');
      g.restore();

      const popX = 1 + (1 - p.pop) * 0.22;
      g.save();
      g.translate(box.cx, box.baseY);
      g.scale(popX, p.pop);
      g.drawImage(boxSprite.canvas, -box.w / 2 - boxSprite.pad, -box.h - box.depth - boxSprite.pad);
      g.restore();

      if (p.glow > 0) {
        g.save();
        g.setLineDash([11, 8]);
        g.lineDashOffset = -scene.t * 40;
        g.strokeStyle = a.color;
        g.lineWidth = 3.5;
        g.globalAlpha = 0.9;
        rr(g, box.cx - box.w / 2 - 13, box.frontTop - box.depth - 13, box.w + box.skew + 26, box.h + box.depth + 26, 18);
        g.stroke();
        g.setLineDash([]);
        const ay = box.frontTop - box.depth - 34 + Math.sin(scene.t * 4) * 6;
        g.beginPath(); g.moveTo(box.cx - 13, ay - 16); g.lineTo(box.cx + 13, ay - 16); g.lineTo(box.cx, ay); g.closePath();
        g.fillStyle = a.color; g.fill();
        g.restore();
      }

      drawFaceAt(g, a.id, p, box, scene.t);
      drawReactionOverlays(g, p, box, a, scene.t);
      drawPlate(g, box, a, p.pop);
    });

    // 3. Thought bubbles (hidden during quiz question)
    scene.activeAnimals.forEach((a, ai) => {
      const p = scene.animals[a.id];
      if (p && p.pop > 0.9 && !p.quizQuestion) {
        drawBubble(g, lay.boxes[ai], getEffectiveFoodKind(a.id, scene.feedMode), p.bubble, scene.t);
      }
    });

    // 4. Foods on mat & mid-flight
    scene.foods.forEach((f) => {
      if (!f.enter) drawFoodSprite(g, f, scene.hoverId != null && scene.hoverId === f.id);
    });

    // 5. Foods entering mouths (clipped inside mouth geometry)
    scene.foods.forEach((f) => {
      if (!f.enter) return;
      const ai = getAnimalIndexInBiome(f.animal, scene.biome);
      const box = lay.boxes[ai];
      const pose = scene.animals[f.animal];
      if (!box || !pose) return;
      const mw = mouthWorld(f.animal, box, pose);
      g.save();
      ell(g, mw.x, mw.y, mw.rx * 1.06, mw.ry * 1.06, mw.rot);
      g.clip();
      drawFoodSprite(g, f, false);
      const ig = g.createLinearGradient(0, mw.y - mw.ry, 0, mw.y + mw.ry * 0.3);
      ig.addColorStop(0, 'rgba(5,2,2,.55)');
      ig.addColorStop(1, 'rgba(5,2,2,0)');
      g.fillStyle = ig;
      g.fillRect(mw.x - mw.rx * 1.2, mw.y - mw.ry * 1.2, mw.rx * 2.4, mw.ry * 1.6);
      g.restore();
    });

    // 6. Particles
    scene.particles.forEach((p) => drawParticle(g, p));

    // 7. Title, Quiz Card & Banners
    drawTitle(g, lay, scene.title, scene.biome);
    if (scene.quizPrompt) {
      drawQuizCard(g, lay, scene.quizPrompt, scene.t);
    }
    scene.banners.forEach((b) => {
      if (b.kind === 'finale') drawFinaleBanner(g, lay, b.u);
      else drawBanner(g, lay, b, scene.feedMode);
    });

    if (vig) g.drawImage(vig, 0, 0);
  }

  return { rebuild, draw, renderFace, sprites };
}
