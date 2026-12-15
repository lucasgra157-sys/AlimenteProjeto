import { BIOMES, getAnimalById, getAnimalIndexInBiome } from './biomes';
import { backOut, clamp, easeInOut, lerp, mouthRy, mouthWorld, mulberry32 } from './timeline';
import type {
  AnimalDef,
  AnimalPose,
  BannerState,
  BiomeId,
  BoxLayout,
  FoodPose,
  Particle,
  SceneState,
  StageLayout,
} from './types';

export const FACE_W = 380;
export const FACE_H = 420;
export const OX = 190;
export const OY = 215;

function mkCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function ell(g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot = 0) {
  g.beginPath();
  g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2);
}

export function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

export function fillEll(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  col: string | CanvasGradient,
  rot = 0
) {
  ell(g, x, y, rx, ry, rot);
  g.fillStyle = col;
  g.fill();
}

export function starPath(g: CanvasRenderingContext2D, x: number, y: number, r: number, rot = 0) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = rot + (i * Math.PI) / 5 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.closePath();
}

export function heartPath(g: CanvasRenderingContext2D, x: number, y: number, s: number) {
  g.beginPath();
  g.moveTo(x, y + s * 0.62);
  g.bezierCurveTo(x - s, y - s * 0.15, x - s * 0.5, y - s * 0.85, x, y - s * 0.28);
  g.bezierCurveTo(x + s * 0.5, y - s * 0.85, x + s, y - s * 0.15, x, y + s * 0.62);
  g.closePath();
}

function eye(g: CanvasRenderingContext2D, x: number, y: number, r: number, p: AnimalPose, lash = false) {
  if (p.happy > 0.5) {
    g.strokeStyle = '#33221A';
    g.lineWidth = 5.5;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(x, y + 3, r * 0.75, Math.PI * 1.12, Math.PI * 1.88);
    g.stroke();
    return;
  }
  const sy = Math.max(0.06, 1 - p.blink * 0.94);
  fillEll(g, x, y, r, r * sy, '#FFFFFF');
  ell(g, x, y, r, r * sy);
  g.strokeStyle = 'rgba(51,34,26,.35)';
  g.lineWidth = 2;
  g.stroke();
  if (sy > 0.25) {
    const px = x + p.pupilX * r * 0.32;
    const py = y + p.pupilY * r * 0.3 * sy;
    fillEll(g, px, py, r * 0.46, r * 0.46 * sy, '#33221A');
    fillEll(g, px - r * 0.14, py - r * 0.16 * sy, r * 0.15, r * 0.15 * sy, '#FFFFFF');
  }
  if (p.blink > 0.8) {
    g.strokeStyle = '#33221A';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x - r * 0.8, y);
    g.lineTo(x + r * 0.8, y);
    g.stroke();
  }
  if (lash) {
    g.strokeStyle = '#33221A';
    g.lineWidth = 2.6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x - r * 0.75, y - r * 0.75);
    g.lineTo(x - r * 1.05, y - r * 1.05);
    g.stroke();
    g.beginPath();
    g.moveTo(x - r * 0.3, y - r * 0.95);
    g.lineTo(x - r * 0.42, y - r * 1.3);
    g.stroke();
  }
}

function mouthHole(g: CanvasRenderingContext2D, id: string, p: AnimalPose) {
  const ml = getAnimalById(id).mouth;
  const my = ml.y + (id === 'galinha' ? 8 * p.mouth : 0);
  const ry = mouthRy(ml, p.mouth);
  ell(g, ml.x, my, ml.rx, ry);
  const grad = g.createRadialGradient(ml.x, my - ry * 0.4, 2, ml.x, my, Math.max(ml.rx, ry) * 1.2);
  grad.addColorStop(0, '#3A1414');
  grad.addColorStop(1, '#0D0505');
  g.fillStyle = grad;
  g.fill();
  if (id !== 'galinha' && p.mouth > 0.34) {
    g.save();
    ell(g, ml.x, my, ml.rx, ry);
    g.clip();
    fillEll(g, ml.x, my + ry * 0.72 + (p.jaw || 0), ml.rx * 0.62, ry * 0.5, '#F26D8D');
    g.restore();
  }
  return { my, ry };
}

// ==========================================
// 20 ANIMAL FACES
// ==========================================

function faceGato(g: CanvasRenderingContext2D, p: AnimalPose) {
  const earW = Math.sin(p.ear * 9) * 0.14 * p.ear;
  g.save(); g.translate(-62, -72); g.rotate(-0.18 - earW);
  g.beginPath(); g.moveTo(-26, 26); g.lineTo(0, -52); g.lineTo(28, 20); g.closePath(); g.fillStyle = '#F49B3F'; g.fill();
  g.beginPath(); g.moveTo(-13, 16); g.lineTo(0, -28); g.lineTo(15, 12); g.closePath(); g.fillStyle = '#FFC1D8'; g.fill(); g.restore();
  g.save(); g.translate(62, -72); g.rotate(0.18 + earW);
  g.beginPath(); g.moveTo(-28, 20); g.lineTo(0, -52); g.lineTo(26, 26); g.closePath(); g.fillStyle = '#F49B3F'; g.fill();
  g.beginPath(); g.moveTo(-15, 12); g.lineTo(0, -28); g.lineTo(13, 16); g.closePath(); g.fillStyle = '#FFC1D8'; g.fill(); g.restore();
  fillEll(g, 0, 0, 98, 92, '#FFA64D');
  fillEll(g, 0, 14, 86, 74, 'rgba(255,220,170,.35)');
  g.fillStyle = '#E8842B'; rr(g, -34, -84, 13, 30, 6); g.fill(); rr(g, -6, -92, 13, 36, 6); g.fill(); rr(g, 22, -84, 13, 30, 6); g.fill();
  eye(g, -38, -12, 20, p, false); eye(g, 38, -12, 20, p, false);
  fillEll(g, -58, 30, 15, 11, 'rgba(255,123,172,' + (0.5 + 0.25 * p.happy) + ')');
  fillEll(g, 58, 30, 15, 11, 'rgba(255,123,172,' + (0.5 + 0.25 * p.happy) + ')');
  g.beginPath(); g.moveTo(-9, 24); g.lineTo(9, 24); g.lineTo(0, 35); g.closePath(); g.fillStyle = '#F26D8D'; g.fill();
  g.strokeStyle = 'rgba(51,34,26,.55)'; g.lineWidth = 2.4; g.lineCap = 'round';
  [-1, 1].forEach((s) => {
    g.beginPath(); g.moveTo(s * 30, 32); g.lineTo(s * 86, 24); g.stroke();
    g.beginPath(); g.moveTo(s * 32, 40); g.lineTo(s * 88, 42); g.stroke();
    g.beginPath(); g.moveTo(s * 30, 48); g.lineTo(s * 84, 58); g.stroke();
  });
  mouthHole(g, 'gato', p);
}

function faceCachorro(g: CanvasRenderingContext2D, p: AnimalPose) {
  const swing = Math.sin(p.ear * 11) * 0.3 * p.ear;
  g.save(); g.translate(-76, -52); g.rotate(0.12 + swing);
  rr(g, -24, -14, 44, 102, 22); g.fillStyle = '#A9713C'; g.fill();
  rr(g, -16, -6, 28, 84, 14); g.fillStyle = 'rgba(143,92,42,.5)'; g.fill(); g.restore();
  g.save(); g.translate(76, -52); g.rotate(-0.12 - swing);
  rr(g, -20, -14, 44, 102, 22); g.fillStyle = '#A9713C'; g.fill();
  rr(g, -12, -6, 28, 84, 14); g.fillStyle = 'rgba(143,92,42,.5)'; g.fill(); g.restore();
  fillEll(g, 0, 0, 96, 90, '#CE9A5F');
  fillEll(g, 44, -38, 30, 26, 'rgba(169,113,60,.65)', 0.4);
  fillEll(g, 0, 42, 54, 42, '#F2DDBB');
  eye(g, -36, -24, 18, p, false); eye(g, 36, -24, 18, p, false);
  fillEll(g, -42, -52, 7, 5, '#8F5C2A'); fillEll(g, 42, -52, 7, 5, '#8F5C2A');
  rr(g, -13, 14, 26, 17, 8); g.fillStyle = '#33221A'; g.fill();
  fillEll(g, -4, 18, 4, 3, 'rgba(255,255,255,.4)');
  mouthHole(g, 'cachorro', p);
  if (p.mouth > 0.5) {
    g.save(); g.translate(0, 82 + (p.jaw || 0)); g.rotate(Math.sin(p.ear * 10) * 0.1);
    rr(g, -11, -8, 22, 26, 11); g.fillStyle = '#F26D8D'; g.fill();
    g.strokeStyle = 'rgba(200,60,90,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -4); g.lineTo(0, 12); g.stroke(); g.restore();
  }
  fillEll(g, -64, 18, 13, 9, 'rgba(255,123,172,.35)'); fillEll(g, 64, 18, 13, 9, 'rgba(255,123,172,.35)');
}

function faceCoelho(g: CanvasRenderingContext2D, p: AnimalPose) {
  const bounce = Math.sin(p.ear * 10) * 0.16 * p.ear - 0.14 * p.happy;
  g.save(); g.translate(-34, -76); g.rotate(-0.1 - bounce);
  rr(g, -17, -112, 34, 126, 17); g.fillStyle = '#FF9FBE'; g.fill();
  rr(g, -9, -100, 18, 100, 9); g.fillStyle = '#FFC7D8'; g.fill(); g.restore();
  g.save(); g.translate(34, -76); g.rotate(0.1 + bounce);
  rr(g, -17, -112, 34, 126, 17); g.fillStyle = '#FF9FBE'; g.fill();
  rr(g, -9, -100, 18, 100, 9); g.fillStyle = '#FFC7D8'; g.fill(); g.restore();
  fillEll(g, 0, 0, 90, 88, '#FFAFC9');
  fillEll(g, 0, 16, 78, 66, 'rgba(255,225,235,.4)');
  eye(g, -34, -8, 19, p, true); eye(g, 34, -8, 19, p, true);
  fillEll(g, -56, 26, 14, 10, 'rgba(255,93,140,' + (0.4 + 0.3 * p.happy) + ')');
  fillEll(g, 56, 26, 14, 10, 'rgba(255,93,140,' + (0.4 + 0.3 * p.happy) + ')');
  g.beginPath(); g.moveTo(-8, 24); g.lineTo(8, 24); g.lineTo(0, 33); g.closePath(); g.fillStyle = '#E04E86'; g.fill();
  g.strokeStyle = 'rgba(51,34,26,.5)'; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 33); g.lineTo(0, 42); g.stroke();
  rr(g, -13, 40, 12, 15, 3); g.fillStyle = '#FFFFFF'; g.fill(); g.strokeStyle = 'rgba(51,34,26,.35)'; g.lineWidth = 1.6; g.stroke();
  rr(g, 1, 40, 12, 15, 3); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
  mouthHole(g, 'coelho', p);
}

function faceVaca(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 8) * 0.2 * p.ear;
  g.save(); g.translate(-92, -26); g.rotate(-0.35 - wig);
  fillEll(g, 0, 0, 26, 15, '#FFF8F0'); fillEll(g, 2, 0, 17, 9, '#F8A8C0'); g.restore();
  g.save(); g.translate(92, -26); g.rotate(0.35 + wig);
  fillEll(g, 0, 0, 26, 15, '#FFF8F0'); fillEll(g, -2, 0, 17, 9, '#F8A8C0'); g.restore();
  g.save(); g.translate(-50, -84); g.rotate(-0.25);
  g.beginPath(); g.moveTo(-8, 10); g.quadraticCurveTo(-4, -22, 10, -24); g.quadraticCurveTo(10, -4, 8, 10); g.closePath(); g.fillStyle = '#F2DDBB'; g.fill(); g.restore();
  g.save(); g.translate(50, -84); g.rotate(0.25);
  g.beginPath(); g.moveTo(8, 10); g.quadraticCurveTo(4, -22, -10, -24); g.quadraticCurveTo(-10, -4, -8, 10); g.closePath(); g.fillStyle = '#F2DDBB'; g.fill(); g.restore();
  fillEll(g, 0, 0, 98, 90, '#FFF8F0');
  g.save(); ell(g, 0, 0, 98, 90); g.clip(); g.fillStyle = '#3A3230';
  g.beginPath(); g.moveTo(-98, -30); g.bezierCurveTo(-60, -72, -24, -58, -30, -24); g.bezierCurveTo(-36, 4, -80, 10, -98, -8); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(98, -58); g.bezierCurveTo(58, -70, 40, -40, 58, -20); g.bezierCurveTo(74, -4, 98, -16, 98, -30); g.closePath(); g.fill(); g.restore();
  eye(g, -38, -18, 17, p, true); eye(g, 38, -18, 17, p, true);
  fillEll(g, 0, 52, 62, 44, '#F8A8C0');
  ell(g, 0, 52, 62, 44); g.strokeStyle = 'rgba(214,67,126,.35)'; g.lineWidth = 2.5; g.stroke();
  fillEll(g, -24, 40, 8, 11, '#C9557E'); fillEll(g, 24, 40, 8, 11, '#C9557E');
  mouthHole(g, 'vaca', p);
  fillEll(g, -70, 10, 12, 8, 'rgba(255,123,172,.3)'); fillEll(g, 70, 10, 12, 8, 'rgba(255,123,172,.3)');
}

function faceGalinha(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.55;
  g.save(); g.translate(-106, 52); g.rotate(-0.2 - flap);
  g.beginPath(); g.moveTo(0, -16); g.quadraticCurveTo(-44, -6, -40, 26); g.quadraticCurveTo(-20, 40, 0, 26); g.closePath(); g.fillStyle = '#F6EFE4'; g.fill();
  g.strokeStyle = 'rgba(51,34,26,.2)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-30, 8); g.quadraticCurveTo(-18, 16, -4, 14); g.stroke(); g.restore();
  g.save(); g.translate(106, 52); g.rotate(0.2 + flap);
  g.beginPath(); g.moveTo(0, -16); g.quadraticCurveTo(44, -6, 40, 26); g.quadraticCurveTo(20, 40, 0, 26); g.closePath(); g.fillStyle = '#F6EFE4'; g.fill();
  g.strokeStyle = 'rgba(51,34,26,.2)'; g.lineWidth = 2; g.beginPath(); g.moveTo(30, 8); g.quadraticCurveTo(18, 16, 4, 14); g.stroke(); g.restore();
  const wob = Math.sin(p.ear * 9) * 0.08 * p.ear;
  g.save(); g.translate(0, -80); g.rotate(wob);
  fillEll(g, -24, -6, 15, 17, '#FF5D5D'); fillEll(g, 0, -16, 17, 20, '#FF5D5D'); fillEll(g, 24, -6, 15, 17, '#FF5D5D'); g.restore();
  fillEll(g, 0, 0, 88, 86, '#FFFDF6');
  fillEll(g, 0, 18, 74, 62, 'rgba(246,239,228,.7)');
  eye(g, -32, -16, 17, p, false); eye(g, 32, -16, 17, p, false);
  fillEll(g, -54, 18, 13, 9, 'rgba(255,123,172,' + (0.45 + 0.25 * p.happy) + ')');
  fillEll(g, 54, 18, 13, 9, 'rgba(255,123,172,' + (0.45 + 0.25 * p.happy) + ')');
  const mh = mouthHole(g, 'galinha', p), upY = mh.my - mh.ry * 0.55, loY = mh.my + mh.ry * 0.55;
  g.beginPath(); g.moveTo(-26, upY - 16); g.quadraticCurveTo(0, upY - 30, 26, upY - 16); g.quadraticCurveTo(14, upY + 2, 0, upY + 3); g.quadraticCurveTo(-14, upY + 2, -26, upY - 16); g.closePath();
  g.fillStyle = '#FFC93C'; g.fill(); g.strokeStyle = 'rgba(217,130,30,.55)'; g.lineWidth = 2; g.stroke();
  g.beginPath(); g.moveTo(-18, loY - 1); g.quadraticCurveTo(0, loY + 16, 18, loY - 1); g.quadraticCurveTo(0, loY + 5, -18, loY - 1); g.closePath();
  g.fillStyle = '#F5A623'; g.fill(); g.strokeStyle = 'rgba(217,130,30,.55)'; g.lineWidth = 2; g.stroke();
  fillEll(g, -9, loY + 18, 7, 9, '#FF5D5D'); fillEll(g, 9, loY + 18, 7, 9, '#FF5D5D');
}

// --- FLORESTA ANIMALS ---
function faceRaposa(g: CanvasRenderingContext2D, p: AnimalPose) {
  const earW = Math.sin(p.ear * 9) * 0.12 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 64, -74); g.rotate(s * (0.22 + earW));
    g.beginPath(); g.moveTo(-28, 24); g.lineTo(0, -56); g.lineTo(28, 24); g.closePath(); g.fillStyle = '#F97316'; g.fill();
    g.beginPath(); g.moveTo(-12, -24); g.lineTo(0, -56); g.lineTo(12, -24); g.closePath(); g.fillStyle = '#292524'; g.fill();
    g.beginPath(); g.moveTo(-14, 16); g.lineTo(0, -24); g.lineTo(14, 16); g.closePath(); g.fillStyle = '#FFF7ED'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 4, 102, 86, '#F97316');
  // White cheek fur mask
  g.beginPath(); g.moveTo(-98, 12); g.quadraticCurveTo(-50, 12, 0, 44); g.quadraticCurveTo(50, 12, 98, 12);
  g.quadraticCurveTo(96, 86, 0, 90); g.quadraticCurveTo(-96, 86, -98, 12); g.closePath();
  g.fillStyle = '#FFF7ED'; g.fill();
  // Cute forehead tuft
  fillEll(g, 0, -68, 18, 12, '#FB923C');
  eye(g, -36, -12, 18, p, true); eye(g, 36, -12, 18, p, true);
  fillEll(g, -60, 26, 13, 9, 'rgba(244,63,94,.45)');
  fillEll(g, 60, 26, 13, 9, 'rgba(244,63,94,.45)');
  fillEll(g, 0, 24, 13, 10, '#292524');
  fillEll(g, -3, 21, 4, 2.5, 'rgba(255,255,255,.45)');
  mouthHole(g, 'raposa', p);
}

function faceUrso(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 8) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 72, -74); g.rotate(s * wig);
    fillEll(g, 0, 0, 32, 32, '#925430');
    fillEll(g, 0, 2, 18, 18, '#E6B89C');
    g.restore();
  });
  fillEll(g, 0, 2, 102, 94, '#A1623B');
  fillEll(g, 0, 38, 56, 44, '#F5DEC9');
  eye(g, -38, -16, 17, p, false); eye(g, 38, -16, 17, p, false);
  fillEll(g, -62, 18, 14, 10, 'rgba(255,123,172,.38)');
  fillEll(g, 62, 18, 14, 10, 'rgba(255,123,172,.38)');
  fillEll(g, 0, 18, 18, 13, '#3B2314');
  fillEll(g, -5, 14, 5, 3, 'rgba(255,255,255,.4)');
  mouthHole(g, 'urso', p);
}

function faceSapo(g: CanvasRenderingContext2D, p: AnimalPose) {
  const hop = Math.sin(p.ear * 10) * 4 * p.ear;
  // Bulging eye bumps on top
  fillEll(g, -46, -64 + hop, 34, 34, '#4ADE80');
  fillEll(g, 46, -64 + hop, 34, 34, '#4ADE80');
  fillEll(g, 0, 10, 104, 78, '#4ADE80');
  fillEll(g, 0, 48, 76, 36, '#BBF7D0');
  eye(g, -46, -64 + hop, 24, p, false);
  eye(g, 46, -64 + hop, 24, p, false);
  fillEll(g, -68, 22, 18, 12, 'rgba(251,113,133,.55)');
  fillEll(g, 68, 22, 18, 12, 'rgba(251,113,133,.55)');
  fillEll(g, -12, 10, 4, 4, '#15803D');
  fillEll(g, 12, 10, 4, 4, '#15803D');
  mouthHole(g, 'sapo', p);
}

function faceEsquilo(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Fluffy bushy tail peeking on right
  g.save(); g.translate(92, 10); g.rotate(0.25 + Math.sin(p.ear * 7) * 0.1);
  fillEll(g, 18, -10, 34, 58, '#B45309');
  fillEll(g, 20, -14, 20, 42, '#D97736'); g.restore();
  // Pointy ears with tufts
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 54, -76); g.rotate(s * 0.18);
    fillEll(g, 0, -12, 18, 30, '#D97736');
    fillEll(g, 0, -10, 10, 18, '#FDE68A');
    g.restore();
  });
  fillEll(g, 0, 6, 92, 84, '#D97736');
  // Puffy cream cheeks
  fillEll(g, -34, 34, 40, 32, '#FEF3C7');
  fillEll(g, 34, 34, 40, 32, '#FEF3C7');
  eye(g, -32, -14, 18, p, true); eye(g, 32, -14, 18, p, true);
  fillEll(g, 0, 18, 11, 8, '#3B2314');
  // Cute squirrel buck teeth
  rr(g, -10, 34, 9, 12, 3); g.fillStyle = '#FFFFFF'; g.fill();
  rr(g, 1, 34, 9, 12, 3); g.fillStyle = '#FFFFFF'; g.fill();
  mouthHole(g, 'esquilo', p);
}

function faceMacaco(g: CanvasRenderingContext2D, p: AnimalPose) {
  const earW = Math.sin(p.ear * 10) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 94, -10); g.rotate(s * earW);
    fillEll(g, 0, 0, 28, 32, '#9A542E');
    fillEll(g, -s * 2, 2, 18, 22, '#FCD5B5');
    g.restore();
  });
  // Hair tuft
  g.beginPath(); g.moveTo(-12, -82); g.quadraticCurveTo(0, -112, 18, -82); g.closePath();
  g.fillStyle = '#824220'; g.fill();
  fillEll(g, 0, 0, 94, 88, '#A95C33');
  // Heart-shaped tan face mask
  fillEll(g, -28, -14, 40, 38, '#FCD5B5');
  fillEll(g, 28, -14, 40, 38, '#FCD5B5');
  fillEll(g, 0, 36, 70, 48, '#FCD5B5');
  eye(g, -30, -14, 17, p, false); eye(g, 30, -14, 17, p, false);
  fillEll(g, -54, 24, 13, 9, 'rgba(244,63,94,.42)');
  fillEll(g, 54, 24, 13, 9, 'rgba(244,63,94,.42)');
  fillEll(g, -9, 14, 4, 5, '#783E1E'); fillEll(g, 9, 14, 4, 5, '#783E1E');
  mouthHole(g, 'macaco', p);
}

// --- FUNDO DO MAR ANIMALS ---
function faceBaleia(g: CanvasRenderingContext2D, p: AnimalPose) {
  const spout = (p.happy * 0.6 + 0.4) * Math.sin(p.ear * 8) * 6;
  // Water spout mist on top
  g.save(); g.translate(0, -96);
  g.strokeStyle = '#BAE6FD'; g.lineWidth = 8; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, 12); g.quadraticCurveTo(-18, -22 + spout, -34, -12 + spout); g.stroke();
  g.beginPath(); g.moveTo(0, 12); g.quadraticCurveTo(18, -22 - spout, 34, -12 - spout); g.stroke();
  fillEll(g, -36, -10 + spout, 7, 7, '#E0F2FE');
  fillEll(g, 36, -10 - spout, 7, 7, '#E0F2FE');
  g.restore();
  // Cute side fins
  const flap = Math.sin(p.ear * 7) * 0.2 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 100, 38); g.rotate(s * (0.35 + flap));
    fillEll(g, 0, 0, 28, 16, '#2563EB'); g.restore();
  });
  fillEll(g, 0, 4, 108, 86, '#3B82F6');
  // Light cream belly
  g.save(); ell(g, 0, 4, 108, 86); g.clip();
  fillEll(g, 0, 68, 92, 46, '#E0F2FE');
  g.strokeStyle = 'rgba(59,130,246,.3)'; g.lineWidth = 3;
  [-30, 0, 30].forEach((bx) => {
    g.beginPath(); g.moveTo(bx, 34); g.lineTo(bx, 88); g.stroke();
  });
  g.restore();
  eye(g, -54, -10, 17, p, true); eye(g, 54, -10, 17, p, true);
  fillEll(g, -74, 18, 13, 9, 'rgba(244,114,182,.5)');
  fillEll(g, 74, 18, 13, 9, 'rgba(244,114,182,.5)');
  mouthHole(g, 'baleia', p);
}

function faceTartaruga(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = Math.sin(p.ear * 7) * 0.25 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 96, 46); g.rotate(s * (-0.3 - flap));
    fillEll(g, 0, 0, 32, 16, '#059669'); g.restore();
  });
  // Patterned turtle shell rim behind head
  fillEll(g, 0, 26, 98, 72, '#047857');
  fillEll(g, 0, 2, 90, 82, '#10B981');
  fillEll(g, 0, 38, 68, 42, '#A7F3D0');
  // Cute spots on head
  fillEll(g, -58, -42, 10, 7, '#059669', -0.4);
  fillEll(g, 58, -42, 10, 7, '#059669', 0.4);
  eye(g, -36, -16, 19, p, true); eye(g, 36, -16, 19, p, true);
  fillEll(g, -60, 18, 13, 9, 'rgba(251,113,133,.45)');
  fillEll(g, 60, 18, 13, 9, 'rgba(251,113,133,.45)');
  fillEll(g, -8, 16, 3.5, 3.5, '#065F46'); fillEll(g, 8, 16, 3.5, 3.5, '#065F46');
  mouthHole(g, 'tartaruga', p);
}

function facePolvo(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 9) * 8 * p.ear;
  // 6 cute tentacles around bottom
  [-78, -46, -16, 16, 46, 78].forEach((tx, idx) => {
    const off = idx % 2 === 0 ? wig : -wig;
    g.save(); g.translate(tx, 76); g.rotate((tx / 100) * 0.4 + off * 0.02);
    rr(g, -13, -12, 26, 48, 13); g.fillStyle = '#A855F7'; g.fill();
    fillEll(g, 0, 22, 6, 6, '#F3E8FF');
    g.restore();
  });
  fillEll(g, 0, -4, 96, 86, '#C084FC');
  fillEll(g, -48, -44, 14, 10, '#E9D5FF', -0.5);
  fillEll(g, -62, -24, 8, 8, '#E9D5FF');
  eye(g, -36, -6, 20, p, true); eye(g, 36, -6, 20, p, true);
  fillEll(g, -58, 24, 14, 10, 'rgba(244,63,94,.45)');
  fillEll(g, 58, 24, 14, 10, 'rgba(244,63,94,.45)');
  mouthHole(g, 'polvo', p);
}

function faceGolfinho(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Dorsal fin peeking on top
  g.save(); g.translate(0, -82);
  g.beginPath(); g.moveTo(-22, 16); g.quadraticCurveTo(6, -36, 26, -24); g.quadraticCurveTo(16, 4, 22, 16); g.closePath();
  g.fillStyle = '#0284C7'; g.fill(); g.restore();
  // Side flippers
  const flap = Math.sin(p.ear * 8) * 0.2 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 98, 36); g.rotate(s * (0.4 + flap));
    fillEll(g, 0, 0, 26, 14, '#0284C7'); g.restore();
  });
  fillEll(g, 0, 2, 98, 88, '#38BDF8');
  fillEll(g, 0, 44, 72, 42, '#E0F2FE');
  // Shine highlight
  fillEll(g, -34, -52, 22, 10, 'rgba(255,255,255,.45)', -0.35);
  eye(g, -38, -12, 18, p, false); eye(g, 38, -12, 18, p, false);
  fillEll(g, -62, 18, 13, 9, 'rgba(244,114,182,.45)');
  fillEll(g, 62, 18, 13, 9, 'rgba(244,114,182,.45)');
  mouthHole(g, 'golfinho', p);
}

function faceCavaloMarinho(g: CanvasRenderingContext2D, p: AnimalPose) {
  const crown = Math.sin(p.ear * 9) * 0.1 * p.ear;
  // Coral crest on top
  g.save(); g.translate(0, -82); g.rotate(crown);
  [-24, 0, 24].forEach((cx, i) => {
    fillEll(g, cx, i === 1 ? -14 : -4, 14, 20, '#F43F5E');
  });
  g.restore();
  // Wing fins on sides
  const flap = Math.sin(p.ear * 12) * 0.35;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 90, 22); g.rotate(s * flap);
    fillEll(g, 0, 0, 24, 32, '#FDA4AF'); g.restore();
  });
  fillEll(g, 0, 0, 88, 86, '#FB7185');
  fillEll(g, 0, 32, 54, 46, '#FFE4E6');
  eye(g, -34, -14, 18, p, true); eye(g, 34, -14, 18, p, true);
  fillEll(g, -54, 18, 12, 9, 'rgba(244,63,94,.45)');
  fillEll(g, 54, 18, 12, 9, 'rgba(244,63,94,.45)');
  mouthHole(g, 'cavalomarinho', p);
}

// --- SAVANA ANIMALS ---
function faceLeao(g: CanvasRenderingContext2D, p: AnimalPose) {
  const maneRot = Math.sin(p.ear * 6) * 0.05 * p.ear;
  g.save(); g.rotate(maneRot);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    fillEll(g, Math.cos(a) * 88, Math.sin(a) * 86, 32, 32, '#D97706');
  }
  g.restore();
  [-1, 1].forEach((s) => {
    fillEll(g, s * 66, -72, 22, 22, '#FBBF24');
    fillEll(g, s * 66, -72, 12, 12, '#FEF3C7');
  });
  fillEll(g, 0, 2, 86, 82, '#FCD34D');
  fillEll(g, 0, 36, 48, 36, '#FEF3C7');
  eye(g, -32, -16, 17, p, false); eye(g, 32, -16, 17, p, false);
  g.beginPath(); g.moveTo(-14, 14); g.lineTo(14, 14); g.lineTo(0, 30); g.closePath(); g.fillStyle = '#78350F'; g.fill();
  fillEll(g, -54, 18, 12, 8, 'rgba(244,63,94,.38)');
  fillEll(g, 54, 18, 12, 8, 'rgba(244,63,94,.38)');
  mouthHole(g, 'leao', p);
}

function faceElefante(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = Math.sin(p.ear * 7) * 0.18 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 82, -10); g.rotate(s * flap);
    fillEll(g, s * 24, 0, 48, 66, '#94A3B8');
    fillEll(g, s * 22, 4, 30, 46, '#FBCFE8');
    g.restore();
  });
  fillEll(g, 0, 0, 92, 88, '#CBD5E1');
  eye(g, -36, -18, 18, p, true); eye(g, 36, -18, 18, p, true);
  fillEll(g, -56, 18, 13, 9, 'rgba(244,114,182,.45)');
  fillEll(g, 56, 18, 13, 9, 'rgba(244,114,182,.45)');
  mouthHole(g, 'elefante', p);
  // Cute curled trunk arching over the top of the mouth
  const tw = Math.sin(p.ear * 8) * 8;
  g.save();
  g.strokeStyle = '#94A3B8'; g.lineWidth = 26; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, 12); g.quadraticCurveTo(22 + tw, 28, 36 + tw, 6); g.stroke();
  g.strokeStyle = '#CBD5E1'; g.lineWidth = 20;
  g.beginPath(); g.moveTo(0, 12); g.quadraticCurveTo(22 + tw, 28, 36 + tw, 6); g.stroke();
  fillEll(g, 36 + tw, 6, 9, 9, '#FBCFE8');
  g.restore();
}

function faceGirafa(g: CanvasRenderingContext2D, p: AnimalPose) {
  const bob = Math.sin(p.ear * 9) * 0.12 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 30, -82); g.rotate(s * (0.15 + bob));
    rr(g, -7, -34, 14, 38, 7); g.fillStyle = '#F59E0B'; g.fill();
    fillEll(g, 0, -34, 13, 13, '#92400E');
    g.restore();
    g.save(); g.translate(s * 72, -52); g.rotate(s * 0.45);
    fillEll(g, 0, 0, 26, 13, '#FBBF24'); fillEll(g, 0, 0, 15, 7, '#FEF3C7'); g.restore();
  });
  fillEll(g, 0, 0, 86, 90, '#FDE047');
  // Giraffe spots
  fillEll(g, -54, -44, 14, 11, '#D97706', 0.3);
  fillEll(g, 52, -38, 12, 10, '#D97706', -0.4);
  fillEll(g, 0, -68, 15, 9, '#D97706');
  // Warm muzzle
  fillEll(g, 0, 46, 56, 38, '#FEF3C7');
  eye(g, -34, -14, 18, p, true); eye(g, 34, -14, 18, p, true);
  fillEll(g, -16, 30, 5, 8, '#92400E'); fillEll(g, 16, 30, 5, 8, '#92400E');
  mouthHole(g, 'girafa', p);
}

function faceHipopotamo(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 10) * 0.16 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 62, -74); g.rotate(s * (0.3 + wig));
    fillEll(g, 0, 0, 18, 22, '#8B5CF6'); fillEll(g, 0, 2, 10, 13, '#FBCFE8'); g.restore();
  });
  fillEll(g, 0, -10, 86, 76, '#A78BFA');
  // Big wide rounded snout
  fillEll(g, 0, 36, 94, 54, '#C4B5FD');
  eye(g, -38, -28, 17, p, false); eye(g, 38, -28, 17, p, false);
  fillEll(g, -30, 16, 9, 11, '#5B21B6'); fillEll(g, 30, 16, 9, 11, '#5B21B6');
  fillEll(g, -64, 10, 12, 8, 'rgba(244,114,182,.45)');
  fillEll(g, 64, 10, 12, 8, 'rgba(244,114,182,.45)');
  mouthHole(g, 'hipopotamo', p);
  // Cute hippo teeth
  if (p.mouth > 0.35) {
    rr(g, -28, 44, 12, 13, 4); g.fillStyle = '#FFFFFF'; g.fill();
    rr(g, 16, 44, 12, 13, 4); g.fillStyle = '#FFFFFF'; g.fill();
  }
}

function faceZebra(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 54, -78); g.rotate(s * 0.25);
    fillEll(g, 0, -10, 16, 28, '#FFFFFF'); fillEll(g, 0, -8, 9, 16, '#FBCFE8'); g.restore();
  });
  // Spiky zebra mane tuft
  g.fillStyle = '#1E293B';
  rr(g, -10, -102, 20, 30, 6); g.fill();
  fillEll(g, 0, 0, 88, 90, '#F8FAFC');
  // Crisp stripes clipped inside head
  g.save(); ell(g, 0, 0, 88, 90); g.clip();
  g.fillStyle = '#1E293B';
  [-55, -25].forEach((sy) => {
    g.beginPath(); g.moveTo(-90, sy); g.quadraticCurveTo(-40, sy + 14, -18, sy + 6); g.lineTo(-18, sy + 18); g.quadraticCurveTo(-40, sy + 26, -90, sy + 12); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(90, sy); g.quadraticCurveTo(40, sy + 14, 18, sy + 6); g.lineTo(18, sy + 18); g.quadraticCurveTo(40, sy + 26, 90, sy + 12); g.closePath(); g.fill();
  });
  g.restore();
  fillEll(g, 0, 44, 62, 38, '#CBD5E1');
  eye(g, -34, -14, 18, p, true); eye(g, 34, -14, 18, p, true);
  fillEll(g, -18, 30, 6, 8, '#334155'); fillEll(g, 18, 30, 6, 8, '#334155');
  mouthHole(g, 'zebra', p);
}

// --- HALLOWEEN CHARACTERS ---
function faceFantasminha(g: CanvasRenderingContext2D, p: AnimalPose) {
  const floatWig = Math.sin(p.ear * 10) * 0.14 * p.ear;
  // Little wispy ghost arms/ears
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 82, 10); g.rotate(s * (0.25 + floatWig));
    fillEll(g, s * 10, 0, 26, 18, '#F5F3FF');
    g.restore();
  });
  // Top cute curl
  g.save(); g.translate(0, -90); g.rotate(floatWig);
  g.beginPath(); g.moveTo(-18, 12); g.quadraticCurveTo(0, -26, 22, -16); g.quadraticCurveTo(8, 2, 16, 14); g.closePath();
  g.fillStyle = '#F5F3FF'; g.fill();
  g.restore();
  // Main soft ghostly head
  fillEll(g, 0, 0, 88, 92, '#FFFFFF');
  fillEll(g, 0, 12, 82, 76, 'rgba(233, 213, 255, 0.35)');
  // Scalloped ghostly lower rim
  [-52, -18, 18, 52].forEach((sx) => {
    fillEll(g, sx, 74, 24, 20, '#FFFFFF');
  });
  eye(g, -34, -14, 19, p, true); eye(g, 34, -14, 19, p, true);
  fillEll(g, -56, 20, 14, 10, 'rgba(236, 72, 153, 0.45)');
  fillEll(g, 56, 20, 14, 10, 'rgba(236, 72, 153, 0.45)');
  mouthHole(g, 'fantasminha', p);
}

function faceMorcego(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.45 + Math.sin(p.ear * 8) * 0.15 * p.ear;
  // Cute scalloped bat wings
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 82, 18); g.rotate(s * (-0.15 + flap));
    g.beginPath();
    g.moveTo(0, -20);
    g.quadraticCurveTo(s * 46, -34, s * 52, 8);
    g.quadraticCurveTo(s * 34, 4, s * 28, 28);
    g.quadraticCurveTo(s * 14, 14, 0, 26);
    g.closePath();
    g.fillStyle = '#6B21A8'; g.fill();
    g.restore();
  });
  // Large pointed bat ears
  const ew = Math.sin(p.ear * 9) * 0.12 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 54, -72); g.rotate(s * (0.28 + ew));
    g.beginPath(); g.moveTo(-22, 24); g.lineTo(0, -54); g.lineTo(22, 24); g.closePath();
    g.fillStyle = '#7E22CE'; g.fill();
    g.beginPath(); g.moveTo(-11, 16); g.lineTo(0, -32); g.lineTo(11, 16); g.closePath();
    g.fillStyle = '#F472B6'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 0, 88, 84, '#9333EA');
  fillEll(g, 0, 24, 62, 50, '#A855F7');
  eye(g, -34, -14, 18, p, false); eye(g, 34, -14, 18, p, false);
  fillEll(g, -54, 18, 12, 9, 'rgba(244, 114, 182, 0.5)');
  fillEll(g, 54, 18, 12, 9, 'rgba(244, 114, 182, 0.5)');
  // Cute tiny bat nose
  g.beginPath(); g.moveTo(-8, 14); g.lineTo(8, 14); g.lineTo(0, 24); g.closePath();
  g.fillStyle = '#F472B6'; g.fill();
  mouthHole(g, 'morcego', p);
  if (p.mouth > 0.45) {
    // Cute tiny rounded fangs
    g.fillStyle = '#FFFFFF';
    g.beginPath(); g.moveTo(-18, 38); g.lineTo(-12, 52); g.lineTo(-6, 38); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(6, 38); g.lineTo(12, 52); g.lineTo(18, 38); g.closePath(); g.fill();
  }
}

function faceGatoPreto(g: CanvasRenderingContext2D, p: AnimalPose) {
  const earW = Math.sin(p.ear * 9) * 0.14 * p.ear;
  // Cat ears behind witch hat
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 60, -68); g.rotate(s * (0.22 + earW));
    g.beginPath(); g.moveTo(-24, 24); g.lineTo(0, -50); g.lineTo(24, 24); g.closePath();
    g.fillStyle = '#1E1B4B'; g.fill();
    g.beginPath(); g.moveTo(-12, 16); g.lineTo(0, -28); g.lineTo(12, 16); g.closePath();
    g.fillStyle = '#C084FC'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 4, 92, 86, '#2E2647');
  fillEll(g, 0, 22, 74, 60, '#3B305C');
  // Witch hat perched on top
  g.save(); g.translate(0, -78); g.rotate(-0.08 + earW * 0.5);
  fillEll(g, 0, 12, 78, 14, '#7E22CE');
  g.beginPath(); g.moveTo(-40, 10); g.quadraticCurveTo(-8, -72, 18, -76); g.lineTo(38, 10); g.closePath();
  g.fillStyle = '#6B21A8'; g.fill();
  rr(g, -40, -2, 78, 12, 5); g.fillStyle = '#F59E0B'; g.fill();
  starPath(g, 0, 4, 9, 0.2); g.fillStyle = '#FEF08A'; g.fill();
  g.restore();
  // Bright green-gold glowing eyes
  if (p.happy <= 0.5) {
    fillEll(g, -36, -10, 22, 22, '#BEF264');
    fillEll(g, 36, -10, 22, 22, '#BEF264');
  }
  eye(g, -36, -10, 19, p, true); eye(g, 36, -10, 19, p, true);
  fillEll(g, -58, 24, 13, 9, 'rgba(232, 121, 249, 0.45)');
  fillEll(g, 58, 24, 13, 9, 'rgba(232, 121, 249, 0.45)');
  g.beginPath(); g.moveTo(-8, 22); g.lineTo(8, 22); g.lineTo(0, 32); g.closePath();
  g.fillStyle = '#F472B6'; g.fill();
  g.strokeStyle = 'rgba(233,213,255,0.6)'; g.lineWidth = 2.2; g.lineCap = 'round';
  [-1, 1].forEach((s) => {
    g.beginPath(); g.moveTo(s * 30, 28); g.lineTo(s * 82, 20); g.stroke();
    g.beginPath(); g.moveTo(s * 30, 38); g.lineTo(s * 84, 40); g.stroke();
  });
  mouthHole(g, 'gatopreto', p);
}

function faceAbobora(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wob = Math.sin(p.ear * 8) * 0.1 * p.ear;
  // Stem & curly green vine on top
  g.save(); g.translate(0, -86); g.rotate(wob);
  rr(g, -12, -26, 24, 34, 8); g.fillStyle = '#65A30D'; g.fill();
  fillEll(g, 24, -10, 20, 11, '#22C55E', -0.35);
  g.strokeStyle = '#4ADE80'; g.lineWidth = 4; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-10, -10); g.quadraticCurveTo(-34, -28, -26, -6); g.stroke();
  g.restore();
  // Ribbed plump pumpkin head
  fillEll(g, -46, 4, 52, 80, '#EA580C');
  fillEll(g, 46, 4, 52, 80, '#EA580C');
  fillEll(g, -24, 4, 48, 86, '#F97316');
  fillEll(g, 24, 4, 48, 86, '#F97316');
  fillEll(g, 0, 4, 38, 88, '#FB923C');
  // Warm glow eyes
  eye(g, -34, -14, 18, p, false); eye(g, 34, -14, 18, p, false);
  // Friendly carved triangle nose
  g.beginPath(); g.moveTo(-10, 14); g.lineTo(10, 14); g.lineTo(0, 2); g.closePath();
  g.fillStyle = '#FEF08A'; g.fill();
  fillEll(g, -56, 20, 12, 8, 'rgba(253, 224, 71, 0.45)');
  fillEll(g, 56, 20, 12, 8, 'rgba(253, 224, 71, 0.45)');
  mouthHole(g, 'abobora', p);
  // Cute single pumpkin tooth
  if (p.mouth > 0.3) {
    rr(g, -18, 36, 14, 12, 3); g.fillStyle = '#FB923C'; g.fill();
    rr(g, 10, 36, 12, 12, 3); g.fillStyle = '#FB923C'; g.fill();
  }
}

function faceMumia(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 9) * 0.14 * p.ear;
  // Loose bandage ribbon fluttering on top-right
  g.save(); g.translate(58, -68); g.rotate(0.4 + wig);
  rr(g, 0, -8, 44, 16, 6); g.fillStyle = '#FEF9C3'; g.fill();
  g.strokeStyle = '#D97706'; g.lineWidth = 2; g.stroke();
  g.restore();
  // Dark cozy inner face base
  fillEll(g, 0, 0, 88, 90, '#4C1D95');
  // Bandage wraps clipped inside silhouette
  g.save(); ell(g, 0, 0, 90, 92); g.clip();
  const strips = [
    { y: -74, rot: -0.08, col: '#FEF9C3' },
    { y: -48, rot: 0.06, col: '#FDE68A' },
    { y: 12, rot: -0.05, col: '#FEF9C3' },
    { y: 36, rot: 0.07, col: '#FDE68A' },
    { y: 66, rot: -0.04, col: '#FEF9C3' },
  ];
  strips.forEach((st) => {
    g.save(); g.translate(0, st.y); g.rotate(st.rot);
    rr(g, -105, -15, 210, 28, 8); g.fillStyle = st.col; g.fill();
    g.strokeStyle = 'rgba(180, 120, 40, 0.35)'; g.lineWidth = 2; g.stroke();
    g.restore();
  });
  g.restore();
  // Cute glowing golden eyes peeking between wraps
  if (p.happy <= 0.5) {
    fillEll(g, -34, -16, 21, 21, '#FEF08A');
    fillEll(g, 34, -16, 21, 21, '#FEF08A');
  }
  eye(g, -34, -16, 17, p, true); eye(g, 34, -16, 17, p, true);
  // Gold scarab gem on forehead
  fillEll(g, 0, -56, 10, 12, '#F59E0B');
  fillEll(g, 0, -56, 5, 7, '#38BDF8');
  mouthHole(g, 'mumia', p);
}

// --- ROBOT WORKSHOP CHARACTERS ---
function faceRoborex(g: CanvasRenderingContext2D, p: AnimalPose) {
  const gearSpin = p.ear * 4;
  // Rotating side gear bolts
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 94, 0); g.rotate(s * gearSpin);
    for (let k = 0; k < 6; k++) {
      g.save(); g.rotate((k * Math.PI) / 3);
      rr(g, -6, -18, 12, 36, 3); g.fillStyle = '#FBBF24'; g.fill();
      g.restore();
    }
    fillEll(g, 0, 0, 12, 12, '#0284C7');
    g.restore();
  });
  // Dino crest plates on top
  [-28, 0, 28].forEach((cx, i) => {
    g.beginPath(); g.moveTo(cx - 14, -76); g.lineTo(cx, i === 1 ? -112 : -100); g.lineTo(cx + 14, -76); g.closePath();
    g.fillStyle = '#FBBF24'; g.fill();
  });
  // Metallic rounded dino bot head
  rr(g, -90, -84, 180, 168, 42); g.fillStyle = '#38BDF8'; g.fill();
  rr(g, -78, -72, 156, 144, 34); g.fillStyle = '#7DD3FC'; g.fill();
  // Dark visor bar behind eyes
  rr(g, -70, -40, 140, 50, 22); g.fillStyle = '#0F172A'; g.fill();
  eye(g, -34, -15, 17, p, false); eye(g, 34, -15, 17, p, false);
  // Cute LED blush pixels
  fillEll(g, -58, 22, 11, 7, 'rgba(34, 211, 238, 0.7)');
  fillEll(g, 58, 22, 11, 7, 'rgba(34, 211, 238, 0.7)');
  mouthHole(g, 'roborex', p);
  // Metallic jagged smile teeth
  if (p.mouth > 0.35) {
    g.fillStyle = '#E0F2FE';
    [-18, 0, 18].forEach((tx) => {
      g.beginPath(); g.moveTo(tx - 7, 38); g.lineTo(tx, 48); g.lineTo(tx + 7, 38); g.closePath(); g.fill();
    });
  }
}

function faceMechaGato(g: CanvasRenderingContext2D, p: AnimalPose) {
  const ant = Math.sin(p.ear * 10) * 0.16 * p.ear;
  // Antenna with glowing cyan tip
  g.save(); g.translate(0, -86); g.rotate(ant);
  g.strokeStyle = '#94A3B8'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, 8); g.lineTo(0, -24); g.stroke();
  fillEll(g, 0, -28, 10, 10, '#22D3EE');
  g.restore();
  // Cyber cat ears
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 58, -70); g.rotate(s * (0.2 + ant * 0.5));
    g.beginPath(); g.moveTo(-24, 24); g.lineTo(0, -48); g.lineTo(24, 24); g.closePath();
    g.fillStyle = '#F472B6'; g.fill();
    g.beginPath(); g.moveTo(-12, 14); g.lineTo(0, -26); g.lineTo(12, 14); g.closePath();
    g.fillStyle = '#22D3EE'; g.fill();
    g.restore();
  });
  // Sleek cyber cat chassis
  rr(g, -92, -82, 184, 166, 56); g.fillStyle = '#F9A8D4'; g.fill();
  rr(g, -78, -66, 156, 134, 46); g.fillStyle = '#FDF2F8'; g.fill();
  eye(g, -36, -14, 19, p, true); eye(g, 36, -14, 19, p, true);
  // LED Whiskers
  g.strokeStyle = '#22D3EE'; g.lineWidth = 3.5; g.lineCap = 'round';
  [-1, 1].forEach((s) => {
    g.beginPath(); g.moveTo(s * 42, 20); g.lineTo(s * 76, 14); g.stroke();
    g.beginPath(); g.moveTo(s * 42, 32); g.lineTo(s * 76, 36); g.stroke();
  });
  g.beginPath(); g.moveTo(-9, 18); g.lineTo(9, 18); g.lineTo(0, 28); g.closePath();
  g.fillStyle = '#EC4899'; g.fill();
  mouthHole(g, 'mechagato', p);
}

function faceAerobot(g: CanvasRenderingContext2D, p: AnimalPose) {
  const spin = Math.cos((p.wing || 0) * 6 + p.ear * 12);
  // Top spinning propeller rotor
  g.save(); g.translate(0, -90);
  rr(g, -6, -16, 12, 22, 4); g.fillStyle = '#64748B'; g.fill();
  fillEll(g, -28 * Math.abs(spin), -18, Math.max(8, 34 * Math.abs(spin)), 9, '#FDE047');
  fillEll(g, 28 * Math.abs(spin), -18, Math.max(8, 34 * Math.abs(spin)), 9, '#FDE047');
  fillEll(g, 0, -18, 10, 10, '#0EA5E9');
  g.restore();
  // Wing thrusters
  const flap = (p.wing || 0) * 0.35;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 94, 6); g.rotate(s * flap);
    rr(g, s > 0 ? -6 : -32, -16, 38, 32, 12); g.fillStyle = '#22C55E'; g.fill();
    fillEll(g, s * 14, 0, 8, 8, '#38BDF8');
    g.restore();
  });
  // Aero dome chassis
  fillEll(g, 0, 0, 88, 84, '#4ADE80');
  rr(g, -66, -42, 132, 54, 24); g.fillStyle = '#0F172A'; g.fill();
  eye(g, -32, -15, 17, p, false); eye(g, 32, -15, 17, p, false);
  fillEll(g, -54, 22, 10, 7, 'rgba(56, 189, 248, 0.7)');
  fillEll(g, 54, 22, 10, 7, 'rgba(56, 189, 248, 0.7)');
  mouthHole(g, 'aerobot', p);
}

function faceRobocao(g: CanvasRenderingContext2D, p: AnimalPose) {
  const swing = Math.sin(p.ear * 10) * 0.25 * p.ear;
  // Hinged metallic floppy puppy ears
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 80, -48); g.rotate(s * (-0.12 - swing));
    rr(g, -18, -10, 36, 92, 14); g.fillStyle = '#D97706'; g.fill();
    fillEll(g, 0, 0, 9, 9, '#94A3B8');
    g.restore();
  });
  rr(g, -90, -82, 180, 168, 44); g.fillStyle = '#FBBF24'; g.fill();
  rr(g, -54, 14, 108, 72, 30); g.fillStyle = '#FEF3C7'; g.fill();
  eye(g, -34, -22, 18, p, false); eye(g, 34, -22, 18, p, false);
  // Metallic bolt nose
  rr(g, -14, 12, 28, 18, 8); g.fillStyle = '#334155'; g.fill();
  fillEll(g, -4, 16, 4, 3, '#38BDF8');
  // Rivets on cheeks
  fillEll(g, -66, 20, 5, 5, '#B45309'); fillEll(g, 66, 20, 5, 5, '#B45309');
  mouthHole(g, 'robocao', p);
}

function faceAstrobot(g: CanvasRenderingContext2D, p: AnimalPose) {
  const ant = Math.sin(p.ear * 9) * 0.14 * p.ear;
  // Twin glowing space antennas
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 42, -84); g.rotate(s * (0.2 + ant));
    g.strokeStyle = '#CBD5E1'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, 8); g.lineTo(0, -24); g.stroke();
    fillEll(g, 0, -28, 10, 10, '#FDE047');
    g.restore();
  });
  // Side ear pods
  [-1, 1].forEach((s) => {
    rr(g, s * 78 - 14, -24, 28, 48, 12); g.fillStyle = '#7C3AED'; g.fill();
    fillEll(g, s * 84, 0, 6, 12, '#38BDF8');
  });
  // Astronaut helmet shell
  fillEll(g, 0, 0, 88, 88, '#E2E8F0');
  rr(g, -68, -46, 136, 62, 28); g.fillStyle = '#1E1B4B'; g.fill();
  eye(g, -32, -15, 17, p, false); eye(g, 32, -15, 17, p, false);
  // Visor shine streak
  fillEll(g, -44, -34, 18, 5, 'rgba(186, 230, 253, 0.45)', -0.25);
  fillEll(g, -54, 26, 11, 7, 'rgba(167, 139, 250, 0.55)');
  fillEll(g, 54, 26, 11, 7, 'rgba(167, 139, 250, 0.55)');
  mouthHole(g, 'astrobot', p);
}

const FACE_FNS: Record<string, (g: CanvasRenderingContext2D, p: AnimalPose) => void> = {
  gato: faceGato, cachorro: faceCachorro, coelho: faceCoelho, vaca: faceVaca, galinha: faceGalinha,
  raposa: faceRaposa, urso: faceUrso, sapo: faceSapo, esquilo: faceEsquilo, macaco: faceMacaco,
  baleia: faceBaleia, tartaruga: faceTartaruga, polvo: facePolvo, golfinho: faceGolfinho, cavalomarinho: faceCavaloMarinho,
  leao: faceLeao, elefante: faceElefante, girafa: faceGirafa, hipopotamo: faceHipopotamo, zebra: faceZebra,
  fantasminha: faceFantasminha, morcego: faceMorcego, gatopreto: faceGatoPreto, abobora: faceAbobora, mumia: faceMumia,
  roborex: faceRoborex, mechagato: faceMechaGato, aerobot: faceAerobot, robocao: faceRobocao, astrobot: faceAstrobot,
};

// ==========================================
// 30 FOOD SPRITES
// ==========================================

function drawPeixe(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.12);
  g.beginPath(); g.moveTo(30, 0); g.lineTo(58, -22); g.quadraticCurveTo(50, 0, 58, 22); g.closePath(); g.fillStyle = '#3D9BE9'; g.fill();
  const grad = g.createLinearGradient(0, -26, 0, 26); grad.addColorStop(0, '#6FC8FF'); grad.addColorStop(1, '#3D9BE9');
  ell(g, -6, 0, 42, 25); g.fillStyle = grad; g.fill();
  g.beginPath(); g.moveTo(-8, -22); g.quadraticCurveTo(4, -40, 16, -22); g.closePath(); g.fillStyle = '#3D9BE9'; g.fill();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2.6; g.lineCap = 'round';
  g.beginPath(); g.arc(2, 0, 15, -0.9, 0.9); g.stroke(); g.beginPath(); g.arc(14, 0, 13, -0.8, 0.8); g.stroke();
  fillEll(g, -30, -6, 7, 7, '#FFFFFF'); fillEll(g, -31, -6, 3.6, 3.6, '#33221A'); fillEll(g, -33, -8, 1.4, 1.4, '#FFFFFF');
  g.restore();
}

function drawOsso(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.35);
  const grad = g.createLinearGradient(0, -16, 0, 16); grad.addColorStop(0, '#FFFBF2'); grad.addColorStop(1, '#EDDCC0');
  g.fillStyle = grad; rr(g, -32, -9, 64, 18, 9); g.fill();
  [[-34, -10], [-34, 10], [34, -10], [34, 10]].forEach((pt) => fillEll(g, pt[0], pt[1], 14, 14, grad));
  fillEll(g, -8, -3, 7, 3, 'rgba(255,255,255,.8)'); g.restore();
}

function drawCenoura(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.5);
  g.strokeStyle = '#4CAF50'; g.lineWidth = 7; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-2, -34); g.quadraticCurveTo(-14, -52, -20, -56); g.stroke();
  g.beginPath(); g.moveTo(0, -36); g.quadraticCurveTo(0, -56, 2, -60); g.stroke();
  g.beginPath(); g.moveTo(2, -34); g.quadraticCurveTo(14, -50, 20, -54); g.stroke();
  const grad = g.createLinearGradient(-18, 0, 18, 0); grad.addColorStop(0, '#FFA45C'); grad.addColorStop(0.5, '#FF8A3D'); grad.addColorStop(1, '#F07020');
  g.beginPath(); g.moveTo(-17, -32); g.quadraticCurveTo(0, -42, 17, -32); g.quadraticCurveTo(14, 10, 3, 44); g.quadraticCurveTo(0, 50, -3, 44); g.quadraticCurveTo(-14, 10, -17, -32); g.closePath();
  g.fillStyle = grad; g.fill();
  g.strokeStyle = 'rgba(200,90,20,.5)'; g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(-11, -16); g.lineTo(9, -13); g.stroke();
  g.beginPath(); g.moveTo(-9, 2); g.lineTo(7, 5); g.stroke(); g.restore();
}

function drawGrama(g: CanvasRenderingContext2D) {
  g.save(); g.translate(0, 6);
  [[-30, -38, '#4CAF50'], [-18, -52, '#66BB6A'], [-6, -60, '#8BC34A'], [6, -56, '#66BB6A'], [18, -46, '#4CAF50'], [28, -34, '#8BC34A'], [0, -44, '#5FC46E']].forEach((b) => {
    g.beginPath(); g.moveTo((b[0] as number) * 0.35, 30); g.quadraticCurveTo((b[0] as number) * 0.8, (b[1] as number) * 0.4, b[0] as number, b[1] as number);
    g.quadraticCurveTo((b[0] as number) * 0.9 + 5, (b[1] as number) * 0.45, (b[0] as number) * 0.35 + 7, 30); g.closePath();
    g.fillStyle = b[2] as string; g.fill();
  });
  fillEll(g, 0, 30, 26, 9, '#8F5C2A'); fillEll(g, 0, 27, 26, 7, '#A9713C'); g.restore();
}

function drawMinhoca(g: CanvasRenderingContext2D, frame: number) {
  const ph = (frame / 8) * Math.PI * 2;
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    pts.push({ x: -46 + u * 92, y: Math.sin(u * Math.PI * 2.2 + ph) * 13 });
  }
  g.save(); g.strokeStyle = '#F48FB1'; g.lineWidth = 17; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i <= 10; i++) g.lineTo(pts[i].x, pts[i].y);
  g.stroke();
  const hd = pts[10];
  fillEll(g, hd.x, hd.y, 11, 11, '#F8A8C0');
  fillEll(g, hd.x + 2, hd.y - 4, 3.4, 3.4, '#FFFFFF'); fillEll(g, hd.x + 3, hd.y - 4, 1.7, 1.7, '#33221A');
  g.restore();
}

function drawFramboesa(g: CanvasRenderingContext2D) {
  g.save();
  g.strokeStyle = '#22C55E'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(-18, -46, -26, -42); g.stroke();
  g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(18, -46, 26, -42); g.stroke();
  const drupes = [[-16, -8], [16, -8], [0, -14], [-22, 10], [22, 10], [0, 8], [-12, 26], [12, 26], [0, 32]];
  drupes.forEach(([x, y]) => {
    fillEll(g, x, y, 14, 14, '#E11D48');
    fillEll(g, x - 4, y - 4, 4, 4, 'rgba(255,255,255,.45)');
  });
  g.restore();
}

function drawMel(g: CanvasRenderingContext2D) {
  g.save();
  rr(g, -30, -22, 60, 62, 18); g.fillStyle = '#F59E0B'; g.fill();
  rr(g, -24, -16, 48, 50, 14); g.fillStyle = '#FBBF24'; g.fill();
  // Dripping golden honey cap
  rr(g, -26, -34, 52, 16, 8); g.fillStyle = '#92400E'; g.fill();
  g.fillStyle = '#FEF08A';
  rr(g, -26, -18, 52, 14, 6); g.fill();
  fillEll(g, -14, -4, 7, 14, '#FEF08A');
  fillEll(g, 12, -2, 6, 11, '#FEF08A');
  // Cute label
  rr(g, -18, 8, 36, 20, 6); g.fillStyle = '#FFFBEB'; g.fill();
  fillEll(g, 0, 18, 6, 6, '#F59E0B');
  g.restore();
}

function drawLibelula(g: CanvasRenderingContext2D, frame: number) {
  const fl = Math.sin((frame / 8) * Math.PI * 2) * 0.35;
  g.save(); g.rotate(-0.15);
  // Iridescent wings
  [-1, 1].forEach((s) => {
    g.save(); g.translate(-4, -4); g.rotate(s * (0.45 + fl));
    fillEll(g, 0, -26 * s, 12, 28, 'rgba(186,230,253,.88)');
    g.restore();
    g.save(); g.translate(10, -2); g.rotate(s * (0.75 - fl));
    fillEll(g, 0, -22 * s, 9, 22, 'rgba(125,211,252,.82)');
    g.restore();
  });
  rr(g, -38, -5, 68, 10, 5); g.fillStyle = '#0284C7'; g.fill();
  fillEll(g, -32, 0, 12, 11, '#38BDF8');
  fillEll(g, -36, -5, 4.5, 4.5, '#FFFFFF'); fillEll(g, -37, -5, 2, 2, '#1E293B');
  g.restore();
}

function drawAvela(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.25);
  g.beginPath(); g.moveTo(-26, -6); g.quadraticCurveTo(-28, 36, 0, 44); g.quadraticCurveTo(28, 36, 26, -6); g.closePath();
  g.fillStyle = '#D97706'; g.fill();
  fillEll(g, -8, 12, 6, 14, 'rgba(255,255,255,.35)', -0.2);
  // Textured acorn cap
  g.beginPath(); g.moveTo(-32, -6); g.quadraticCurveTo(0, -40, 32, -6); g.quadraticCurveTo(0, 4, -32, -6); g.closePath();
  g.fillStyle = '#78350F'; g.fill();
  rr(g, -4, -44, 8, 16, 4); g.fillStyle = '#78350F'; g.fill();
  g.restore();
}

function drawBanana(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.2);
  g.beginPath();
  g.moveTo(-40, -18);
  g.quadraticCurveTo(-4, 48, 44, -14);
  g.quadraticCurveTo(10, 12, -40, -18);
  g.closePath();
  g.fillStyle = '#FACC15'; g.fill();
  g.beginPath();
  g.moveTo(-38, -20);
  g.quadraticCurveTo(-2, 32, 42, -16);
  g.quadraticCurveTo(4, 18, -38, -20);
  g.closePath();
  g.fillStyle = '#FEF08A'; g.fill();
  fillEll(g, 42, -16, 6, 4, '#78350F', 0.4);
  fillEll(g, -40, -18, 5, 4, '#78350F', -0.4);
  g.restore();
}

function drawCamarao(g: CanvasRenderingContext2D, frame: number) {
  const wag = Math.sin((frame / 8) * Math.PI * 2) * 0.14;
  g.save(); g.rotate(wag);
  [[-10, -18, 18], [8, -14, 16], [24, -4, 14], [32, 12, 12]].forEach(([x, y, r]) => {
    fillEll(g, x, y, r, r * 0.85, '#FF785A');
  });
  fillEll(g, -22, -10, 20, 16, '#FF6040');
  // Tail fan
  g.beginPath(); g.moveTo(30, 14); g.lineTo(48, 28); g.lineTo(26, 32); g.closePath(); g.fillStyle = '#FB923C'; g.fill();
  // Antennae
  g.strokeStyle = '#FDBA74'; g.lineWidth = 2.5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-38, -12); g.quadraticCurveTo(-56, -28, -50, -40); g.stroke();
  fillEll(g, -28, -14, 4.5, 4.5, '#1E293B'); fillEll(g, -29, -15, 1.5, 1.5, '#FFFFFF');
  g.restore();
}

function drawAlga(g: CanvasRenderingContext2D) {
  g.save(); g.translate(0, 8);
  [[-18, -50, '#10B981'], [0, -60, '#34D399'], [18, -46, '#059669']].forEach(([x, h, col]) => {
    g.beginPath();
    g.moveTo((x as number) - 8, 30);
    g.bezierCurveTo((x as number) - 18, 0, (x as number) + 14, (h as number) * 0.5, x as number, h as number);
    g.bezierCurveTo((x as number) + 18, (h as number) * 0.5, (x as number) + 2, 0, (x as number) + 8, 30);
    g.closePath();
    g.fillStyle = col as string; g.fill();
  });
  g.restore();
}

function drawConcha(g: CanvasRenderingContext2D) {
  g.save();
  g.beginPath(); g.moveTo(-38, 12); g.quadraticCurveTo(0, -48, 38, 12); g.quadraticCurveTo(0, 38, -38, 12); g.closePath();
  g.fillStyle = '#F9A8D4'; g.fill();
  g.strokeStyle = '#F472B6'; g.lineWidth = 3;
  [-20, 0, 20].forEach((rx) => {
    g.beginPath(); g.moveTo(0, 26); g.lineTo(rx, -14); g.stroke();
  });
  fillEll(g, 0, 4, 12, 12, '#FFF1F2');
  fillEll(g, -3, 1, 4, 4, '#FFFFFF');
  g.restore();
}

function drawSardinha(g: CanvasRenderingContext2D, frame: number) {
  const wag = Math.sin((frame / 8) * Math.PI * 2) * 0.16;
  g.save(); g.rotate(wag);
  g.beginPath(); g.moveTo(28, 0); g.lineTo(52, -16); g.lineTo(46, 0); g.lineTo(52, 16); g.closePath(); g.fillStyle = '#3B82F6'; g.fill();
  const grad = g.createLinearGradient(0, -18, 0, 18); grad.addColorStop(0, '#60A5FA'); grad.addColorStop(1, '#E0F2FE');
  fillEll(g, -4, 0, 38, 18, grad);
  fillEll(g, -26, -4, 5.5, 5.5, '#FFFFFF'); fillEll(g, -27, -4, 3, 3, '#1E293B');
  g.restore();
}

function drawPlancton(g: CanvasRenderingContext2D, frame: number) {
  const bob = Math.sin((frame / 8) * Math.PI * 2) * 5;
  g.save(); g.translate(0, bob);
  fillEll(g, 0, 0, 28, 28, 'rgba(94,234,212,.35)');
  fillEll(g, 0, 0, 18, 22, '#2DD4BF');
  fillEll(g, -6, -6, 6, 6, '#CCFBF1');
  g.strokeStyle = '#5EEAD4'; g.lineWidth = 3; g.lineCap = 'round';
  [-12, 0, 12].forEach((ax) => {
    g.beginPath(); g.moveTo(ax, 18); g.quadraticCurveTo(ax + 4, 32, ax - 2, 38); g.stroke();
  });
  fillEll(g, -5, -4, 3.5, 3.5, '#134E4A'); fillEll(g, 5, -4, 3.5, 3.5, '#134E4A');
  g.restore();
}

function drawPetisco(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.3);
  rr(g, -30, -16, 52, 32, 14); g.fillStyle = '#E07A5F'; g.fill();
  fillEll(g, 20, 0, 14, 14, '#FFF8F0');
  fillEll(g, 20, 0, 6, 6, '#C2410C');
  fillEll(g, -10, -5, 8, 4, 'rgba(255,255,255,.35)');
  g.restore();
}

function drawAmendoim(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.4);
  fillEll(g, -16, 0, 24, 19, '#DDA15E');
  fillEll(g, 16, 0, 22, 17, '#DDA15E');
  g.strokeStyle = '#BC6C25'; g.lineWidth = 2.5;
  [-20, -6, 8, 20].forEach((x) => {
    g.beginPath(); g.moveTo(x, -12); g.lineTo(x, 12); g.stroke();
  });
  g.restore();
}

function drawFolha(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.2);
  g.strokeStyle = '#65A30D'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-36, 26); g.quadraticCurveTo(0, -6, 36, -24); g.stroke();
  [[-18, 8], [-4, -4], [12, -14], [26, -22]].forEach(([x, y]) => {
    fillEll(g, x, y - 10, 14, 8, '#84CC16', -0.5);
    fillEll(g, x + 6, y + 8, 13, 7, '#65A30D', 0.5);
  });
  g.restore();
}

function drawMelancia(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.15);
  g.beginPath(); g.arc(0, -10, 42, 0.1, Math.PI - 0.1); g.closePath();
  g.fillStyle = '#16A34A'; g.fill();
  g.beginPath(); g.arc(0, -10, 34, 0.12, Math.PI - 0.12); g.closePath();
  g.fillStyle = '#F43F5E'; g.fill();
  [[-14, 6], [0, 12], [14, 6], [-6, 2]].forEach(([sx, sy]) => fillEll(g, sx, sy, 2.5, 4, '#1E293B'));
  g.restore();
}

function drawMaca(g: CanvasRenderingContext2D) {
  g.save();
  g.strokeStyle = '#78350F'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, -24); g.lineTo(4, -40); g.stroke();
  fillEll(g, 14, -34, 12, 6, '#22C55E', -0.4);
  fillEll(g, -12, 4, 24, 30, '#EF4444');
  fillEll(g, 12, 4, 24, 30, '#EF4444');
  fillEll(g, -16, -8, 6, 12, 'rgba(255,255,255,.45)', 0.25);
  g.restore();
}

// --- HALLOWEEN FOODS ---
function drawBala(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.32);
  // Twisted wrapper ends
  g.beginPath(); g.moveTo(-24, 0); g.lineTo(-48, -18); g.lineTo(-44, 18); g.closePath();
  g.fillStyle = '#A855F7'; g.fill();
  g.beginPath(); g.moveTo(24, 0); g.lineTo(48, -18); g.lineTo(44, 18); g.closePath();
  g.fillStyle = '#A855F7'; g.fill();
  fillEll(g, 0, 0, 28, 22, '#EC4899');
  // Candy stripes
  g.strokeStyle = '#FEF08A'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-10, -18); g.lineTo(-10, 18); g.stroke();
  g.beginPath(); g.moveTo(10, -18); g.lineTo(10, 18); g.stroke();
  fillEll(g, -8, -8, 10, 4, 'rgba(255,255,255,0.55)', -0.2);
  g.restore();
}

function drawCupcake(g: CanvasRenderingContext2D) {
  g.save();
  // Spooky wrapper cup
  g.beginPath(); g.moveTo(-28, 6); g.lineTo(28, 6); g.lineTo(20, 40); g.lineTo(-20, 40); g.closePath();
  g.fillStyle = '#7E22CE'; g.fill();
  g.strokeStyle = '#A855F7'; g.lineWidth = 3;
  [-10, 0, 10].forEach((lx) => {
    g.beginPath(); g.moveTo(lx, 8); g.lineTo(lx * 0.7, 38); g.stroke();
  });
  // Orange frosting swirl
  fillEll(g, 0, 0, 32, 16, '#FB923C');
  fillEll(g, 0, -14, 24, 14, '#F97316');
  fillEll(g, 0, -26, 12, 11, '#FDBA74');
  // Star sprinkle on top
  starPath(g, 0, -34, 10, 0.2); g.fillStyle = '#FEF08A'; g.fill();
  fillEll(g, -14, -4, 4, 4, '#A3E635');
  fillEll(g, 14, -6, 4, 4, '#EC4899');
  g.restore();
}

function drawPirulito(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.24);
  rr(g, -4, 14, 8, 42, 4); g.fillStyle = '#FFFDF6'; g.fill();
  fillEll(g, 0, -10, 32, 32, '#F97316');
  g.strokeStyle = '#FFFBEB'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.arc(0, -10, 21, 0, Math.PI * 1.4); g.stroke();
  g.beginPath(); g.arc(0, -10, 10, Math.PI * 0.3, Math.PI * 1.8); g.stroke();
  fillEll(g, -12, -22, 6, 4, 'rgba(255,255,255,0.6)', -0.5);
  g.restore();
}

function drawMacaAmor(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.18);
  rr(g, -4, -52, 8, 34, 4); g.fillStyle = '#D97706'; g.fill();
  fillEll(g, -10, 8, 22, 28, '#DC2626');
  fillEll(g, 10, 8, 22, 28, '#DC2626');
  // Golden caramel drip glaze on bottom
  fillEll(g, 0, -8, 24, 10, '#F59E0B');
  fillEll(g, -14, -4, 5, 11, 'rgba(255,255,255,0.55)', 0.25);
  g.restore();
}

function drawPocao(g: CanvasRenderingContext2D, frame: number) {
  const ph = (frame / 8) * Math.PI * 2;
  g.save();
  // Cork stopper
  rr(g, -9, -46, 18, 16, 4); g.fillStyle = '#D97706'; g.fill();
  rr(g, -14, -32, 28, 12, 5); g.fillStyle = '#E0F2FE'; g.fill();
  // Round glass potion flask
  fillEll(g, 0, 12, 32, 30, 'rgba(186, 230, 253, 0.45)');
  // Bubbling lime magic potion inside
  g.save(); ell(g, 0, 12, 27, 25); g.clip();
  g.fillStyle = '#84CC16';
  g.fillRect(-30, 4 + Math.sin(ph) * 4, 60, 40);
  fillEll(g, -10, 16 + Math.cos(ph) * 4, 5, 5, '#D9F99D');
  fillEll(g, 10, 10 + Math.sin(ph + 1) * 5, 6, 6, '#ECFCCB');
  g.restore();
  ell(g, 0, 12, 32, 30); g.strokeStyle = '#BAE6FD'; g.lineWidth = 3; g.stroke();
  // Floating glowing bubble above neck
  fillEll(g, 8, -42 + Math.sin(ph) * 5, 6, 6, '#A3E635');
  g.restore();
}

// --- ROBOT FOODS ---
function drawParafuso(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.35);
  // Bolt threads
  rr(g, -12, -4, 24, 46, 6); g.fillStyle = '#94A3B8'; g.fill();
  g.strokeStyle = '#475569'; g.lineWidth = 3;
  [6, 16, 26, 36].forEach((ty) => {
    g.beginPath(); g.moveTo(-12, ty); g.lineTo(12, ty + 4); g.stroke();
  });
  // Chunky golden hex bolt head
  rr(g, -28, -32, 56, 28, 8); g.fillStyle = '#FBBF24'; g.fill();
  g.strokeStyle = '#B45309'; g.lineWidth = 3; g.stroke();
  rr(g, -14, -25, 28, 8, 4); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fill();
  g.restore();
}

function drawEngrenagem(g: CanvasRenderingContext2D) {
  g.save();
  for (let i = 0; i < 8; i++) {
    g.save(); g.rotate((i * Math.PI) / 4);
    rr(g, -9, -42, 18, 84, 5); g.fillStyle = '#F59E0B'; g.fill();
    g.restore();
  }
  fillEll(g, 0, 0, 29, 29, '#FBBF24');
  fillEll(g, 0, 0, 12, 12, '#334155');
  fillEll(g, -10, -10, 6, 4, 'rgba(255,255,255,0.45)', -0.4);
  g.restore();
}

function drawLataEnergia(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.18);
  rr(g, -22, -32, 44, 68, 12); g.fillStyle = '#0284C7'; g.fill();
  rr(g, -18, -36, 36, 10, 4); g.fillStyle = '#E2E8F0'; g.fill();
  rr(g, -18, 28, 36, 8, 4); g.fillStyle = '#94A3B8'; g.fill();
  // Lightning emblem
  g.beginPath(); g.moveTo(4, -18); g.lineTo(-10, 2); g.lineTo(0, 2); g.lineTo(-4, 20); g.lineTo(12, -2); g.lineTo(2, -2); g.closePath();
  g.fillStyle = '#FDE047'; g.fill();
  g.restore();
}

function drawBateria(g: CanvasRenderingContext2D, frame: number) {
  const pulse = (frame % 4) + 1;
  g.save(); g.rotate(-0.18);
  rr(g, -10, -40, 20, 10, 4); g.fillStyle = '#FBBF24'; g.fill();
  rr(g, -24, -30, 48, 66, 12); g.fillStyle = '#1E293B'; g.fill();
  g.strokeStyle = '#38BDF8'; g.lineWidth = 3.5; g.stroke();
  // Animated charge bars
  for (let b = 0; b < 3; b++) {
    const active = b < pulse;
    rr(g, -15, 12 - b * 16, 30, 11, 3);
    g.fillStyle = active ? '#22D3EE' : '#334155';
    g.fill();
  }
  g.restore();
}

function drawChip(g: CanvasRenderingContext2D, frame: number) {
  const glow = 0.6 + 0.4 * Math.sin((frame / 8) * Math.PI * 2);
  g.save(); g.rotate(0.15);
  // Gold pins
  g.fillStyle = '#FBBF24';
  [-18, 0, 18].forEach((p) => {
    rr(g, p - 4, -40, 8, 80, 3); g.fill();
    rr(g, -40, p - 4, 80, 8, 3); g.fill();
  });
  rr(g, -28, -28, 56, 56, 10); g.fillStyle = '#15803D'; g.fill();
  g.strokeStyle = '#4ADE80'; g.lineWidth = 3; g.stroke();
  rr(g, -14, -14, 28, 28, 6); g.fillStyle = `rgba(74, 222, 128, ${glow})`; g.fill();
  fillEll(g, 0, 0, 6, 6, '#FEF08A');
  g.restore();
}

function stickerize(src: HTMLCanvasElement, dst: HTMLCanvasElement, r: number) {
  const g = dst.getContext('2d')!;
  const sc = mkCanvas(src.width, src.height);
  const sg = sc.getContext('2d')!;
  sg.drawImage(src, 0, 0);
  sg.globalCompositeOperation = 'source-in';
  sg.fillStyle = '#FFFFFF';
  sg.fillRect(0, 0, sc.width, sc.height);
  sg.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, dst.width, dst.height);
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    g.drawImage(sc, Math.cos(a) * r, Math.sin(a) * r);
  }
  g.drawImage(src, 0, 0);
}

function buildFoodSprites(): Record<string, HTMLCanvasElement | HTMLCanvasElement[]> {
  const sprites: Record<string, HTMLCanvasElement | HTMLCanvasElement[]> = {};
  const staticDrawers: Record<string, (g: CanvasRenderingContext2D) => void> = {
    peixe: drawPeixe, osso: drawOsso, cenoura: drawCenoura, grama: drawGrama,
    framboesa: drawFramboesa, mel: drawMel, avela: drawAvela, banana: drawBanana,
    alga: drawAlga, concha: drawConcha,
    petisco: drawPetisco, amendoim: drawAmendoim, folha: drawFolha, melancia: drawMelancia, maca: drawMaca,
    bala: drawBala, cupcake: drawCupcake, pirulito: drawPirulito, macaamor: drawMacaAmor,
    parafuso: drawParafuso, engrenagem: drawEngrenagem, lataenergia: drawLataEnergia,
  };
  Object.keys(staticDrawers).forEach((kind) => {
    const src = mkCanvas(160, 160);
    const g = src.getContext('2d')!;
    g.translate(80, 80);
    staticDrawers[kind](g);
    const fin = mkCanvas(160, 160);
    stickerize(src, fin, 7);
    sprites[kind] = fin;
  });

  const animDrawers: Record<string, (g: CanvasRenderingContext2D, f: number) => void> = {
    minhoca: drawMinhoca,
    libelula: drawLibelula,
    camarao: drawCamarao,
    sardinha: drawSardinha,
    plancton: drawPlancton,
    pocao: drawPocao,
    bateria: drawBateria,
    chip: drawChip,
  };
  Object.keys(animDrawers).forEach((kind) => {
    const frames: HTMLCanvasElement[] = [];
    for (let f = 0; f < 8; f++) {
      const src = mkCanvas(160, 160);
      const g = src.getContext('2d')!;
      g.translate(80, 80);
      animDrawers[kind](g, f);
      const fin = mkCanvas(160, 160);
      stickerize(src, fin, 7);
      frames.push(fin);
    }
    sprites[kind] = frames;
  });

  return sprites;
}

function kraftPattern(): HTMLCanvasElement {
  const c = mkCanvas(128, 128);
  const g = c.getContext('2d')!;
  const r = mulberry32(42);
  for (let i = 0; i < 240; i++) {
    const x = r() * 128, y = r() * 128, l = 2 + r() * 7, a = r() * Math.PI;
    g.strokeStyle = r() > 0.5 ? 'rgba(90,60,30,.10)' : 'rgba(255,240,210,.10)';
    g.lineWidth = 0.8 + r();
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  return c;
}

function buildBoxSprite(
  box: BoxLayout,
  pattern: HTMLCanvasElement,
  style: 'kraft' | 'moss' | 'coral' | 'safari' | 'haunted' | 'cyber'
) {
  const pad = 24;
  const w = box.w + box.skew + pad * 2;
  const h = box.h + box.depth + pad * 2;
  const c = mkCanvas(w, h);
  const g = c.getContext('2d')!;
  const x = pad, y = pad + box.depth, bw = box.w, bh = box.h, sk = box.skew, dp = box.depth;

  const palettes = {
    kraft: { side1: '#B08048', side2: '#9A6E3C', top1: '#E8C08A', top2: '#D9AC72', front1: '#DCAE72', front2: '#C2905A', stroke: 'rgba(110,75,40,.65)', tape: 'rgba(246,231,200,.6)' },
    moss: { side1: '#6D4C32', side2: '#563B26', top1: '#A1744F', top2: '#8B6240', front1: '#9A6B45', front2: '#7D5434', stroke: 'rgba(60,38,20,.7)', tape: '#4ADE80' },
    coral: { side1: '#0E7490', side2: '#155E75', top1: '#38BDF8', top2: '#0EA5E9', front1: '#22D3EE', front2: '#0891B2', stroke: 'rgba(12,74,110,.6)', tape: '#FDE047' },
    safari: { side1: '#B45309', side2: '#92400E', top1: '#FBBF24', top2: '#F59E0B', front1: '#E69F45', front2: '#C77D28', stroke: 'rgba(120,53,15,.65)', tape: '#FEF3C7' },
    haunted: { side1: '#4C1D95', side2: '#3B0764', top1: '#9333EA', top2: '#7E22CE', front1: '#7E22CE', front2: '#581C87', stroke: 'rgba(30,10,60,.85)', tape: '#F97316' },
    cyber: { side1: '#1E293B', side2: '#0F172A', top1: '#475569', top2: '#334155', front1: '#334155', front2: '#1E293B', stroke: 'rgba(34,211,238,.7)', tape: '#22D3EE' },
  };
  const pal = palettes[style];

  // Side face
  g.beginPath(); g.moveTo(x + bw, y); g.lineTo(x + bw + sk, y - dp); g.lineTo(x + bw + sk, y - dp + bh); g.lineTo(x + bw, y + bh); g.closePath();
  const sg = g.createLinearGradient(x + bw, 0, x + bw + sk, 0); sg.addColorStop(0, pal.side1); sg.addColorStop(1, pal.side2);
  g.fillStyle = sg; g.fill(); g.strokeStyle = pal.stroke; g.lineWidth = 2; g.stroke();

  // Top face
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + sk, y - dp); g.lineTo(x + bw + sk, y - dp); g.lineTo(x + bw, y); g.closePath();
  const tg = g.createLinearGradient(0, y - dp, 0, y); tg.addColorStop(0, pal.top1); tg.addColorStop(1, pal.top2);
  g.fillStyle = tg; g.fill(); g.strokeStyle = pal.stroke; g.lineWidth = 2; g.stroke();

  // Inner dark cavity
  const inset = 17;
  g.beginPath(); g.moveTo(x + inset, y - 5); g.lineTo(x + sk + inset * 0.7, y - dp + 6); g.lineTo(x + bw + sk - inset * 0.7, y - dp + 6); g.lineTo(x + bw - inset, y - 5); g.closePath();
  const og = g.createLinearGradient(0, y - dp, 0, y); og.addColorStop(0, '#050302'); og.addColorStop(0.75, '#1A0F08'); og.addColorStop(1, '#2E1B0E');
  g.fillStyle = og; g.fill();

  // Front face
  const fg = g.createLinearGradient(0, y, 0, y + bh); fg.addColorStop(0, pal.front1); fg.addColorStop(1, pal.front2);
  g.fillStyle = fg; g.fillRect(x, y, bw, bh);
  const pat = g.createPattern(pattern, 'repeat');
  if (pat) {
    g.save(); g.globalAlpha = style === 'cyber' ? 0.16 : 0.45; g.fillStyle = pat; g.fillRect(x, y, bw, bh); g.restore();
  }
  g.strokeStyle = pal.stroke; g.lineWidth = 2.5; g.strokeRect(x, y, bw, bh);

  // Biome-specific crate embellishments
  if (style === 'moss') {
    g.fillStyle = '#4ADE80';
    for (let mx = x + 16; mx < x + bw - 16; mx += 28) {
      fillEll(g, mx, y + 6, 18, 9, '#22C55E');
    }
    fillEll(g, x + 26, y + bh - 18, 9, 6, '#EF4444');
  } else if (style === 'coral') {
    fillEll(g, x + 28, y + 26, 7, 7, 'rgba(255,255,255,.4)');
    fillEll(g, x + bw - 26, y + 32, 9, 9, 'rgba(255,255,255,.3)');
    starPath(g, x + bw / 2, y + 14, 12, 0.2); g.fillStyle = '#FDE047'; g.fill();
  } else if (style === 'safari') {
    g.strokeStyle = 'rgba(120,53,15,.35)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x, y + bh * 0.45); g.lineTo(x + bw, y + bh * 0.45); g.stroke();
  } else if (style === 'haunted') {
    // Cozy corner cobweb lines + miniature pumpkin badge
    g.strokeStyle = 'rgba(233,213,255,0.45)'; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 34, y + 34); g.stroke();
    g.beginPath(); g.moveTo(x + 28, y); g.quadraticCurveTo(x + 16, y + 20, x, y + 28); g.stroke();
    fillEll(g, x + bw / 2, y + 22, 14, 11, '#F97316');
    rr(g, x + bw / 2 - 3, y + 8, 6, 6, 2); g.fillStyle = '#84CC16'; g.fill();
  } else if (style === 'cyber') {
    // Metallic corner rivets + glowing cyan LED strip
    [
      [x + 12, y + 12],
      [x + bw - 12, y + 12],
      [x + 12, y + bh - 12],
      [x + bw - 12, y + bh - 12],
    ].forEach(([rx, ry]) => fillEll(g, rx, ry, 4.5, 4.5, '#94A3B8'));
    rr(g, x + 24, y + 14, bw - 48, 8, 4);
    g.fillStyle = '#22D3EE';
    g.fill();
  } else {
    g.save(); g.translate(x + bw / 2, y + 13); g.rotate(0.035);
    g.fillStyle = pal.tape; g.fillRect(-38, -12, 76, 25);
    g.strokeStyle = 'rgba(180,150,110,.4)'; g.lineWidth = 1.4; g.strokeRect(-38, -12, 76, 25); g.restore();
  }

  return { canvas: c, pad };
}

function buildStaticBiomeBg(lay: StageLayout, biome: BiomeId, pattern: HTMLCanvasElement): HTMLCanvasElement {
  const c = mkCanvas(lay.W, lay.H);
  const g = c.getContext('2d')!;
  const def = BIOMES[biome];
  const horizonY = lay.format === '9:16' ? lay.H * 0.64 : lay.H * 0.66;

  // Sky / Water gradient
  const sky = g.createLinearGradient(0, 0, 0, horizonY);
  sky.addColorStop(0, def.skyTop);
  sky.addColorStop(1, def.skyBottom);
  g.fillStyle = sky;
  g.fillRect(0, 0, lay.W, lay.H);

  // Subtle kraft/organic texture overlay
  const pat = g.createPattern(pattern, 'repeat');
  if (pat) {
    g.save();
    g.globalAlpha = biome === 'fazenda' ? 0.35 : 0.14;
    g.fillStyle = pat;
    g.fillRect(0, 0, lay.W, lay.H);
    g.restore();
  }

  if (biome === 'fazenda') {
    // Soft rolling hills
    g.beginPath();
    g.moveTo(0, horizonY);
    g.quadraticCurveTo(lay.W * 0.25, horizonY - 85, lay.W * 0.55, horizonY - 18);
    g.quadraticCurveTo(lay.W * 0.82, horizonY + 30, lay.W, horizonY - 40);
    g.lineTo(lay.W, lay.H);
    g.lineTo(0, lay.H);
    g.closePath();
    g.fillStyle = '#E8F3D6';
    g.fill();
  } else if (biome === 'floresta') {
    // Distant misty woodland hills & pine tree silhouettes
    g.fillStyle = '#86EFAC';
    g.beginPath(); g.moveTo(0, horizonY); g.quadraticCurveTo(lay.W * 0.3, horizonY - 120, lay.W * 0.6, horizonY - 50);
    g.quadraticCurveTo(lay.W * 0.85, horizonY - 110, lay.W, horizonY - 30); g.lineTo(lay.W, lay.H); g.lineTo(0, lay.H); g.closePath(); g.fill();
    // Stylized pine trees along edges
    const trees = [0.06, 0.14, 0.86, 0.94];
    trees.forEach((px, idx) => {
      const tx = lay.W * px;
      const ty = horizonY - (idx % 2 === 0 ? 40 : 15);
      g.fillStyle = '#78350F';
      g.fillRect(tx - 14, ty - 140, 28, 170);
      g.fillStyle = idx % 2 === 0 ? '#16A34A' : '#15803D';
      for (let tier = 0; tier < 3; tier++) {
        g.beginPath();
        g.moveTo(tx, ty - 290 + tier * 55);
        g.lineTo(tx - 78 + tier * 8, ty - 160 + tier * 55);
        g.lineTo(tx + 78 - tier * 8, ty - 160 + tier * 55);
        g.closePath();
        g.fill();
      }
    });
  } else if (biome === 'mar') {
    // Deeper ocean gradient + distant coral arches
    const sea = g.createLinearGradient(0, 0, 0, lay.H);
    sea.addColorStop(0, '#7DD3FC');
    sea.addColorStop(0.55, '#0EA5E9');
    sea.addColorStop(1, '#0369A1');
    g.fillStyle = sea;
    g.fillRect(0, 0, lay.W, lay.H);

    // Distant coral silhouettes
    g.fillStyle = 'rgba(12, 74, 110, 0.25)';
    g.beginPath(); g.moveTo(0, horizonY + 20);
    g.quadraticCurveTo(lay.W * 0.2, horizonY - 70, lay.W * 0.45, horizonY - 10);
    g.quadraticCurveTo(lay.W * 0.72, horizonY - 90, lay.W, horizonY - 15);
    g.lineTo(lay.W, lay.H); g.lineTo(0, lay.H); g.closePath(); g.fill();
  } else if (biome === 'savana') {
    // Warm golden sunset sun
    fillEll(g, lay.W * 0.78, lay.H * 0.26, 95, 95, 'rgba(255, 251, 235, 0.55)');
    fillEll(g, lay.W * 0.78, lay.H * 0.26, 70, 70, '#FEF08A');
    // Acacia silhouette
    const ax = lay.W * 0.14, ay = horizonY - 20;
    g.strokeStyle = '#92400E'; g.lineWidth = 14; g.lineCap = 'round';
    g.beginPath(); g.moveTo(ax, ay + 30); g.quadraticCurveTo(ax - 10, ay - 80, ax + 18, ay - 150); g.stroke();
    fillEll(g, ax + 12, ay - 160, 120, 26, '#65A30D');
    fillEll(g, ax - 36, ay - 140, 70, 20, '#84CC16');
  } else if (biome === 'halloween') {
    // Mystic purple hills & cozy haunted castle silhouette
    g.fillStyle = '#3B1D6A';
    g.beginPath(); g.moveTo(0, horizonY);
    g.quadraticCurveTo(lay.W * 0.28, horizonY - 95, lay.W * 0.54, horizonY - 24);
    g.quadraticCurveTo(lay.W * 0.82, horizonY - 88, lay.W, horizonY - 20);
    g.lineTo(lay.W, lay.H); g.lineTo(0, lay.H); g.closePath(); g.fill();
    // Cute cartoon turret silhouette on left
    const cx = lay.W * 0.08, cy = horizonY - 12;
    g.fillStyle = '#2A124D';
    g.fillRect(cx - 32, cy - 110, 64, 120);
    g.beginPath(); g.moveTo(cx - 42, cy - 110); g.lineTo(cx, cy - 172); g.lineTo(cx + 42, cy - 110); g.closePath(); g.fill();
    rr(g, cx - 10, cy - 82, 20, 28, 8); g.fillStyle = '#FBBF24'; g.fill();
    // Big glowing full moon on upper right
    fillEll(g, lay.W * 0.84, lay.H * 0.2, 92, 92, 'rgba(254, 240, 138, 0.22)');
    fillEll(g, lay.W * 0.84, lay.H * 0.2, 62, 62, '#FEF08A');
    fillEll(g, lay.W * 0.84 - 16, lay.H * 0.2 - 12, 12, 9, 'rgba(234, 179, 8, 0.35)');
    fillEll(g, lay.W * 0.84 + 18, lay.H * 0.2 + 14, 15, 11, 'rgba(234, 179, 8, 0.3)');
  } else if (biome === 'robo') {
    // Cyber tech blueprint grid
    g.save();
    g.strokeStyle = 'rgba(34, 211, 238, 0.12)';
    g.lineWidth = 2;
    const step = 64;
    for (let gx = 0; gx <= lay.W; gx += step) {
      g.beginPath(); g.moveTo(gx, 0); g.lineTo(gx, horizonY); g.stroke();
    }
    for (let gy = 0; gy <= horizonY; gy += step) {
      g.beginPath(); g.moveTo(0, gy); g.lineTo(lay.W, gy); g.stroke();
    }
    g.restore();
    // Distant cyber workshop domes & antennas
    g.fillStyle = '#1E293B';
    fillEll(g, lay.W * 0.12, horizonY + 10, 110, 88, '#1E293B');
    fillEll(g, lay.W * 0.88, horizonY + 10, 120, 96, '#1E293B');
    g.strokeStyle = '#38BDF8'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(lay.W * 0.12, horizonY - 76); g.lineTo(lay.W * 0.12, horizonY - 122); g.stroke();
    fillEll(g, lay.W * 0.12, horizonY - 126, 8, 8, '#22D3EE');
    g.beginPath(); g.moveTo(lay.W * 0.88, horizonY - 84); g.lineTo(lay.W * 0.88, horizonY - 134); g.stroke();
    fillEll(g, lay.W * 0.88, horizonY - 138, 8, 8, '#4ADE80');
  }

  // Ground / Seabed plane
  const grd = g.createLinearGradient(0, horizonY, 0, lay.H);
  grd.addColorStop(0, def.groundTop);
  grd.addColorStop(1, def.groundBottom);
  g.fillStyle = grd;
  g.beginPath();
  g.moveTo(0, horizonY);
  g.quadraticCurveTo(lay.W * 0.5, horizonY - 24, lay.W, horizonY);
  g.lineTo(lay.W, lay.H);
  g.lineTo(0, lay.H);
  g.closePath();
  g.fill();

  return c;
}

function drawDynamicBiomeDetails(
  g: CanvasRenderingContext2D,
  lay: StageLayout,
  biome: BiomeId,
  t: number,
  alpha = 1
) {
  if (alpha <= 0.01) return;
  g.save();
  g.globalAlpha = alpha;

  if (biome === 'fazenda') {
    // Rotating smiling sun
    const sx = lay.format === '9:16' ? 86 : 114;
    const sy = lay.format === '9:16' ? 118 : 112;
    g.save();
    g.translate(sx, sy);
    g.save();
    g.rotate(t * 0.25);
    g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.lineCap = 'round';
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      g.beginPath(); g.moveTo(Math.cos(a) * 54, Math.sin(a) * 54); g.lineTo(Math.cos(a) * 70, Math.sin(a) * 70); g.stroke();
    }
    g.strokeStyle = '#FFD34D'; g.lineWidth = 8;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      g.beginPath(); g.moveTo(Math.cos(a) * 54, Math.sin(a) * 54); g.lineTo(Math.cos(a) * 70, Math.sin(a) * 70); g.stroke();
    }
    g.restore();
    fillEll(g, 0, 0, 48, 48, '#FFFFFF');
    fillEll(g, 0, 0, 42, 42, '#FFD34D');
    fillEll(g, -12, -5, 4, 5.5, '#C98A1E');
    fillEll(g, 12, -5, 4, 5.5, '#C98A1E');
    g.strokeStyle = '#C98A1E'; g.lineWidth = 3.2; g.lineCap = 'round';
    g.beginPath(); g.arc(0, 8, 12, 0.35, Math.PI - 0.35); g.stroke();
    g.restore();

    // Soft drifting clouds
    [0.24, 0.78].forEach((cx, i) => {
      const x = ((lay.W * cx + t * (14 + i * 6)) % (lay.W + 240)) - 120;
      const y = 90 + i * 52;
      g.fillStyle = 'rgba(255, 255, 255, 0.78)';
      fillEll(g, x, y, 48, 26, 'rgba(255, 255, 255, 0.78)');
      fillEll(g, x - 34, y + 6, 32, 20, 'rgba(255, 255, 255, 0.78)');
      fillEll(g, x + 34, y + 6, 32, 20, 'rgba(255, 255, 255, 0.78)');
    });
  } else if (biome === 'floresta') {
    // Diagonal sunlit god-rays swaying gently
    g.save();
    for (let r = 0; r < 4; r++) {
      const rx = lay.W * (0.18 + r * 0.22) + Math.sin(t * 0.5 + r) * 28;
      const grad = g.createLinearGradient(rx, 0, rx + 180, lay.H * 0.75);
      grad.addColorStop(0, 'rgba(254, 249, 195, 0.35)');
      grad.addColorStop(1, 'rgba(254, 249, 195, 0)');
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(rx - 45, 0);
      g.lineTo(rx + 65, 0);
      g.lineTo(rx + 260, lay.H * 0.75);
      g.lineTo(rx + 90, lay.H * 0.75);
      g.closePath();
      g.fill();
    }
    g.restore();

    // Floating golden fireflies & drifting forest leaves
    const rng = mulberry32(91);
    for (let i = 0; i < 22; i++) {
      const bx = rng() * lay.W;
      const by = rng() * (lay.H * 0.7);
      const px = bx + Math.sin(t * (0.7 + rng() * 0.6) + i) * 35;
      const py = by + Math.cos(t * (0.5 + rng() * 0.5) + i * 2) * 22;
      const glow = 0.45 + 0.55 * Math.sin(t * 3 + i * 1.7);
      fillEll(g, px, py, 10, 10, `rgba(253, 224, 71, ${0.22 * glow})`);
      fillEll(g, px, py, 4, 4, `rgba(254, 240, 138, ${0.85 * glow})`);
    }
    // Swaying ferns along bottom corners
    [0.04, 0.96].forEach((fx, idx) => {
      g.save();
      g.translate(lay.W * fx, lay.H * 0.68);
      g.rotate(Math.sin(t * 1.6 + idx * 2) * 0.08);
      fillEll(g, idx === 0 ? 30 : -30, -25, 65, 22, '#22C55E', idx === 0 ? -0.4 : 0.4);
      fillEll(g, idx === 0 ? 45 : -45, 10, 55, 18, '#16A34A', idx === 0 ? -0.15 : 0.15);
      g.restore();
    });
  } else if (biome === 'mar') {
    // Shimmering underwater caustic light rays from the surface
    for (let r = 0; r < 5; r++) {
      const rx = lay.W * (0.1 + r * 0.2) + Math.sin(t * 0.9 + r) * 32;
      const grad = g.createLinearGradient(rx, 0, rx + 70, lay.H * 0.78);
      grad.addColorStop(0, 'rgba(224, 242, 254, 0.32)');
      grad.addColorStop(1, 'rgba(224, 242, 254, 0)');
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(rx - 35, 0);
      g.lineTo(rx + 45, 0);
      g.lineTo(rx + 150, lay.H * 0.78);
      g.lineTo(rx + 15, lay.H * 0.78);
      g.closePath();
      g.fill();
    }

    // Swaying kelp ribbons
    const kelps = [0.05, 0.1, 0.9, 0.95];
    kelps.forEach((kx, idx) => {
      const x = lay.W * kx;
      const baseY = lay.H * 0.72;
      const sway = Math.sin(t * 1.8 + idx * 1.4) * 26;
      g.strokeStyle = idx % 2 === 0 ? '#10B981' : '#34D399';
      g.lineWidth = 18;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, baseY);
      g.bezierCurveTo(x - sway, baseY - 120, x + sway, baseY - 220, x + sway * 0.6, baseY - 310);
      g.stroke();
    });

    // Coral decorations on seabed
    fillEll(g, lay.W * 0.08, lay.H * 0.71, 34, 28, '#FB7185');
    fillEll(g, lay.W * 0.92, lay.H * 0.71, 38, 26, '#F472B6');

    // Tiny background fish swimming gently
    for (let f = 0; f < 4; f++) {
      const dir = f % 2 === 0 ? 1 : -1;
      const fx = dir > 0
        ? ((t * (42 + f * 12) + f * 410) % (lay.W + 180)) - 90
        : lay.W + 90 - ((t * (38 + f * 10) + f * 350) % (lay.W + 180));
      const fy = 160 + f * 75 + Math.sin(t * 2 + f) * 14;
      g.save();
      g.translate(fx, fy);
      g.scale(dir * 0.45, 0.45);
      fillEll(g, 0, 0, 26, 14, f % 2 === 0 ? '#FDE047' : '#FDA4AF');
      g.beginPath(); g.moveTo(-22, 0); g.lineTo(-38, -12); g.lineTo(-38, 12); g.closePath();
      g.fillStyle = f % 2 === 0 ? '#FACC15' : '#FB7185'; g.fill();
      g.restore();
    }

    // Rising translucent bubbles
    const rng = mulberry32(303);
    for (let b = 0; b < 24; b++) {
      const bx = rng() * lay.W + Math.sin(t * 2 + b) * 14;
      const speed = 45 + rng() * 55;
      const by = lay.H - ((t * speed + rng() * lay.H) % (lay.H + 40));
      const br = 5 + rng() * 11;
      ell(g, bx, by, br, br);
      g.fillStyle = 'rgba(224, 242, 254, 0.28)';
      g.fill();
      g.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      g.lineWidth = 1.8;
      g.stroke();
      fillEll(g, bx - br * 0.32, by - br * 0.32, br * 0.25, br * 0.25, 'rgba(255,255,255,.8)');
    }
  } else if (biome === 'savana') {
    // Warm golden dust motes
    const rng = mulberry32(55);
    for (let i = 0; i < 18; i++) {
      const px = ((rng() * lay.W + t * 18) % lay.W);
      const py = rng() * (lay.H * 0.68) + Math.sin(t + i) * 12;
      fillEll(g, px, py, 5, 5, 'rgba(254, 240, 138, 0.45)');
    }
  } else if (biome === 'halloween') {
    // Twinkling stars & floating mystic purple/lime fireflies
    const rng = mulberry32(666);
    for (let i = 0; i < 24; i++) {
      const sx = rng() * lay.W;
      const sy = rng() * (lay.H * 0.52);
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.2 + i * 1.4));
      g.save();
      g.globalAlpha = alpha * tw;
      starPath(g, sx, sy, 4 + rng() * 5, t * 0.4 + i);
      g.fillStyle = i % 3 === 0 ? '#E879F9' : '#FEF08A';
      g.fill();
      g.restore();
    }
    // Floating friendly firefly wisps
    for (let j = 0; j < 14; j++) {
      const bx = rng() * lay.W + Math.sin(t * 0.8 + j) * 32;
      const by = lay.H * 0.25 + rng() * (lay.H * 0.42) + Math.cos(t * 0.7 + j * 1.5) * 18;
      const col = j % 2 === 0 ? 'rgba(163, 230, 53, 0.7)' : 'rgba(232, 121, 249, 0.7)';
      fillEll(g, bx, by, 10, 10, j % 2 === 0 ? 'rgba(163,230,53,0.18)' : 'rgba(232,121,249,0.18)');
      fillEll(g, bx, by, 4, 4, col);
    }
  } else if (biome === 'robo') {
    // Rotating translucent neon gears in sky
    [
      [0.14, 0.2, 46, 0.35, 'rgba(34, 211, 238, 0.22)'],
      [0.86, 0.24, 54, -0.28, 'rgba(74, 222, 128, 0.2)'],
      [0.5, 0.14, 34, 0.5, 'rgba(251, 191, 36, 0.2)'],
    ].forEach(([rx, ry, rad, spd, col]) => {
      g.save();
      g.translate(lay.W * (rx as number), lay.H * (ry as number));
      g.rotate(t * (spd as number));
      g.fillStyle = col as string;
      for (let k = 0; k < 8; k++) {
        g.save(); g.rotate((k * Math.PI) / 4);
        rr(g, -7, -(rad as number), 14, (rad as number) * 2, 4); g.fill();
        g.restore();
      }
      fillEll(g, 0, 0, (rad as number) * 0.68, (rad as number) * 0.68, col as string);
      g.restore();
    });
    // Floating digital sparks
    const rng = mulberry32(909);
    for (let s = 0; s < 18; s++) {
      const sx = rng() * lay.W + Math.sin(t * 1.1 + s) * 20;
      const sy = lay.H - ((t * (34 + rng() * 40) + rng() * lay.H) % (lay.H * 0.78));
      const c = s % 3 === 0 ? '#22D3EE' : s % 3 === 1 ? '#4ADE80' : '#FBBF24';
      rr(g, sx, sy, 7, 7, 2); g.fillStyle = c; g.fill();
    }
  }

  g.restore();
}

function drawFoodMats(g: CanvasRenderingContext2D, lay: StageLayout, sprites: Record<string, HTMLCanvasElement | HTMLCanvasElement[]>, alpha = 1) {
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

// ==========================================
// FLUID BIOME TRANSITION CURTAIN (Wave / Canopy Morph)
// ==========================================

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
  const isDivingIntoSea = toBiome === 'mar';
  const isEmergingFromSea = fromBiome === 'mar';

  if (isDivingIntoSea) {
    // 1. Draw outgoing biome (e.g., Floresta) smoothly receding/zooming slightly
    g.save();
    g.drawImage(bgs[fromBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, fromBiome, scene.t, 1 - smoothU * 0.85);
    drawFoodMats(g, lay, sprites, clamp(1 - u * 2.4, 0, 1));
    g.restore();

    // 2. Rising ocean wave surface sweeping gracefully from bottom to top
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

    // Draw incoming Fundo do Mar inside the rising water body
    g.drawImage(bgs[toBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, toBiome, scene.t, 1);
    drawFoodMats(g, lay, sprites, clamp((u - 0.52) * 2.5, 0, 1));
    g.restore();

    // 3. Glowing white & aqua foam crest along the water line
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

      // Effervescent splash droplets & bubbles along the wave crest
      const rng = mulberry32(404);
      for (let k = 0; k < 28; k++) {
        const bx = rng() * lay.W;
        const w1 = Math.sin((bx / lay.W) * Math.PI * 3 + scene.t * 4.5) * 34;
        const by = waterY + w1 + (rng() - 0.5) * 90;
        const br = 6 + rng() * 14;
        fillEll(g, bx, by, br, br, 'rgba(255, 255, 255, 0.72)');
      }
      g.restore();
    }
  } else if (isEmergingFromSea) {
    // 1. Draw incoming biome (e.g., Floresta) blooming behind receding water
    g.drawImage(bgs[toBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, toBiome, scene.t, smoothU);
    drawFoodMats(g, lay, sprites, clamp((u - 0.52) * 2.5, 0, 1));

    // 2. Receding ocean wave sinking smoothly downward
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

    // 3. Sparkling foam crest + floating leaves/fireflies rising into the forest air
    if (u > 0.02 && u < 0.96) {
      g.save();
      g.beginPath();
      for (let i = 0; i <= steps; i++) {
        const px = (i / steps) * lay.W;
        const w1 = Math.sin((i / steps) * Math.PI * 3 - scene.t * 4.2) * 30;
        const w2 = Math.cos((i / steps) * Math.PI * 5 + scene.t * 3.0) * 14;
        const py = waterY + w1 + w2;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.strokeStyle = 'rgba(224, 242, 254, 0.9)';
      g.lineWidth = 22;
      g.stroke();
      g.strokeStyle = '#FFFFFF';
      g.lineWidth = 9;
      g.stroke();
      g.restore();
    }
  } else if (toBiome === 'robo' || toBiome === 'halloween') {
    // Portal / Cyber neon horizontal wave sweep for Halloween <-> Robôs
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
      g.strokeStyle = toBiome === 'robo' ? 'rgba(34, 211, 238, 0.85)' : 'rgba(216, 180, 254, 0.85)';
      g.lineWidth = 22;
      g.lineCap = 'round';
      g.stroke();
      g.strokeStyle = '#FFFFFF';
      g.lineWidth = 7;
      g.stroke();
      g.restore();
    }
  } else {
    // Organic breeze / curtain dissolve for Fazenda <-> Floresta <-> Savana
    g.drawImage(bgs[fromBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, fromBiome, scene.t, 1 - smoothU);
    drawFoodMats(g, lay, sprites, clamp(1 - u * 2.4, 0, 1));

    g.save();
    g.globalAlpha = smoothU;
    g.drawImage(bgs[toBiome], 0, 0);
    drawDynamicBiomeDetails(g, lay, toBiome, scene.t, smoothU);
    g.restore();
    drawFoodMats(g, lay, sprites, clamp((u - 0.52) * 2.5, 0, 1));

    // Sweeping leaf/petal breeze veil during mid-transition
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

export function makeRenderer(canvas: HTMLCanvasElement): StudioRenderer {
  const ctx = canvas.getContext('2d')!;
  const faceCache: Record<string, HTMLCanvasElement> = {};
  const faceScratch = mkCanvas(FACE_W, FACE_H);
  const sprites = buildFoodSprites();
  const pattern = kraftPattern();

  const bgs: Partial<Record<BiomeId, HTMLCanvasElement>> = {};
  const boxes: Partial<
    Record<'kraft' | 'moss' | 'coral' | 'safari' | 'haunted' | 'cyber', { canvas: HTMLCanvasElement; pad: number }>
  > = {};
  let vig: HTMLCanvasElement | null = null;
  let cachedW = 0;
  let cachedH = 0;

  function ensureCache(lay: StageLayout) {
    if (cachedW === lay.W && cachedH === lay.H && vig) return;
    cachedW = lay.W;
    cachedH = lay.H;
    (['fazenda', 'floresta', 'mar', 'savana', 'halloween', 'robo'] as BiomeId[]).forEach((b) => {
      bgs[b] = buildStaticBiomeBg(lay, b, pattern);
    });
    (['kraft', 'moss', 'coral', 'safari', 'haunted', 'cyber'] as const).forEach((st) => {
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
    const fn = FACE_FNS[id] || faceGato;
    fn(g, p);
    return c;
  }

  function drawFaceAt(g: CanvasRenderingContext2D, id: string, p: AnimalPose, box: BoxLayout) {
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

    g.save();
    g.translate(box.cx, box.faceY + p.bob);
    g.rotate(p.tilt + (p.shake || 0));
    g.scale(box.fs * p.pop, box.fs * p.pop);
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
    g.fillStyle =
      biome === 'mar'
        ? '#E0F2FE'
        : biome === 'halloween'
          ? '#E9D5FF'
          : biome === 'robo'
            ? '#BAE6FD'
            : '#8F5C2A';
    g.fillText(sub, 0, h / 2 + 18);
    g.restore();
  }

  function drawPlate(g: CanvasRenderingContext2D, box: BoxLayout, a: AnimalDef, pop: number) {
    if (pop <= 0.2) return;
    g.save();
    const fs = a.name.length > 10 ? 19 : 24;
    g.font = `800 ${fs}px "Baloo 2", sans-serif`;
    const w = g.measureText(a.name).width + 34;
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
    const sp = sprites[f.kind];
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

  function drawBanner(g: CanvasRenderingContext2D, lay: StageLayout, b: BannerState) {
    const pop = backOut(Math.min(1, b.u / 0.14));
    const out = b.u > 0.86 ? (b.u - 0.86) / 0.14 : 0;
    if (pop <= 0.001 || out >= 1) return;

    g.save();
    g.globalAlpha = 1 - out;
    g.translate(lay.W / 2, lay.bannerY - out * 26);
    g.scale(pop, pop);
    g.rotate(-0.014);
    const fs = lay.format === '9:16' ? 32 : 40;
    g.font = `800 ${fs}px "Baloo 2", sans-serif`;

    let kind: string | null = null;
    let txt1 = '';
    let txt2 = '';
    let col = '#FFB03A';

    if (b.kind === 'transition' && b.toBiome) {
      const targetDef = BIOMES[b.toBiome];
      txt1 =
        b.toBiome === 'mar'
          ? 'MERGULHANDO NO '
          : b.toBiome === 'halloween'
            ? 'ENTRANDO NO '
            : b.toBiome === 'robo'
              ? 'LIGANDO OS '
              : 'CHEGANDO À ';
      txt2 = `${targetDef.shortName.toUpperCase()}!`;
      col = targetDef.accent;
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
      kind = a.food;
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

    // 2. Active Biome Animal Crates & Faces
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

      drawFaceAt(g, a.id, p, box);
      drawPlate(g, box, a, p.pop);
    });

    // 3. Thought bubbles
    scene.activeAnimals.forEach((a, ai) => {
      const p = scene.animals[a.id];
      if (p && p.pop > 0.9) {
        drawBubble(g, lay.boxes[ai], a.food, p.bubble, scene.t);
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

    // 7. Title & Banners
    drawTitle(g, lay, scene.title, scene.biome);
    scene.banners.forEach((b) => {
      if (b.kind === 'finale') drawFinaleBanner(g, lay, b.u);
      else drawBanner(g, lay, b);
    });

    if (vig) g.drawImage(vig, 0, 0);
  }

  return { rebuild, draw, renderFace, sprites };
}
