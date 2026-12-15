import { getAnimalById } from './biomes';
import { mouthRy } from './timeline';
import type { AnimalPose } from './types';

export const FACE_W = 380;
export const FACE_H = 420;
export const OX = 190;
export const OY = 215;

export function mkCanvas(w: number, h: number): HTMLCanvasElement {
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

export function stickerize(src: HTMLCanvasElement, dst: HTMLCanvasElement, r: number) {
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

export function eye(g: CanvasRenderingContext2D, x: number, y: number, r: number, p: AnimalPose, lash = false) {
  // 1. Sleeping peacefully
  if ((p.sleep || 0) > 0.5) {
    g.strokeStyle = '#33221A';
    g.lineWidth = 4.6;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(x, y - 1, r * 0.72, Math.PI * 0.15, Math.PI * 0.85);
    g.stroke();
    // Cute eyelashes downward
    g.lineWidth = 2.4;
    [-0.5, 0, 0.5].forEach((offset) => {
      g.beginPath();
      g.moveTo(x + offset * r * 0.7, y + r * 0.62);
      g.lineTo(x + offset * r * 0.9, y + r * 0.9);
      g.stroke();
    });
    return;
  }

  // 2. Gross / disgusted >< squint
  if ((p.gross || 0) > 0.45) {
    const isLeft = x < 0;
    g.strokeStyle = '#33221A';
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    if (isLeft) {
      g.moveTo(x - r * 0.6, y - r * 0.5);
      g.lineTo(x + r * 0.45, y);
      g.lineTo(x - r * 0.6, y + r * 0.5);
    } else {
      g.moveTo(x + r * 0.6, y - r * 0.5);
      g.lineTo(x - r * 0.45, y);
      g.lineTo(x + r * 0.6, y + r * 0.5);
    }
    g.stroke();
    return;
  }

  // 3. Heart eyes reaction
  if ((p.heartEyes || 0) > 0.45) {
    const pulse = 1 + 0.12 * p.heartEyes;
    g.save();
    g.translate(x, y);
    g.scale(pulse, pulse);
    heartPath(g, 0, 0, r * 1.05);
    g.fillStyle = '#FF4D79';
    g.fill();
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 2.4;
    g.stroke();
    fillEll(g, -r * 0.35, -r * 0.28, r * 0.18, r * 0.14, 'rgba(255,255,255,.75)', -0.4);
    g.restore();
    return;
  }

  // 4. Happy curved eyes
  if (p.happy > 0.5) {
    g.strokeStyle = '#33221A';
    g.lineWidth = 5.5;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(x, y + 3, r * 0.75, Math.PI * 1.12, Math.PI * 1.88);
    g.stroke();
    return;
  }

  // 5. Normal / Baby / Star eyes
  const er = (p.baby || 0) > 0.5 ? r * 1.16 : r;
  const sy = Math.max(0.06, 1 - p.blink * 0.94);
  fillEll(g, x, y, er, er * sy, '#FFFFFF');
  ell(g, x, y, er, er * sy);
  g.strokeStyle = 'rgba(51,34,26,.35)';
  g.lineWidth = 2;
  g.stroke();
  if (sy > 0.25) {
    const px = x + p.pupilX * er * 0.32;
    const py = y + p.pupilY * er * 0.3 * sy;
    if ((p.starEyes || 0) > 0.45) {
      fillEll(g, px, py, er * 0.52, er * 0.52 * sy, '#33221A');
      g.save();
      g.translate(px, py);
      g.scale(1, sy);
      starPath(g, 0, 0, er * 0.42, p.ear * 1.2);
      g.fillStyle = '#FDE047';
      g.fill();
      g.restore();
    } else {
      const pr = (p.baby || 0) > 0.5 ? er * 0.54 : er * 0.46;
      fillEll(g, px, py, pr, pr * sy, '#33221A');
      fillEll(g, px - er * 0.15, py - er * 0.17 * sy, er * 0.17, er * 0.17 * sy, '#FFFFFF');
      if ((p.baby || 0) > 0.5) {
        fillEll(g, px + er * 0.14, py + er * 0.12 * sy, er * 0.09, er * 0.09 * sy, '#FFFFFF');
      }
    }
  }
  if (p.blink > 0.8) {
    g.strokeStyle = '#33221A';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x - er * 0.8, y);
    g.lineTo(x + er * 0.8, y);
    g.stroke();
  }
  if (lash) {
    g.strokeStyle = '#33221A';
    g.lineWidth = 2.6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x - er * 0.75, y - er * 0.75);
    g.lineTo(x - er * 1.05, y - er * 1.05);
    g.stroke();
    g.beginPath();
    g.moveTo(x - er * 0.3, y - er * 0.95);
    g.lineTo(x - er * 0.42, y - er * 1.3);
    g.stroke();
  }
}

export function mouthHole(g: CanvasRenderingContext2D, id: string, p: AnimalPose) {
  const ml = getAnimalById(id).mouth;
  const beaked =
    id === 'galinha' ||
    id === 'tuiuiu' ||
    id === 'arara' ||
    id === 'tucano' ||
    id === 'papagaio' ||
    id === 'pinguim' ||
    id === 'passarinho' ||
    id === 'emu' ||
    id === 'ornitorrinco' ||
    id === 'pterodactilo';
  const my = ml.y + (beaked ? 7 * p.mouth : 0);

  // Gross grimace when spitting wrong food
  if ((p.gross || 0) > 0.35) {
    const ry = mouthRy(ml, Math.max(0.35, p.mouth * 0.7));
    g.save();
    g.beginPath();
    g.moveTo(ml.x - ml.rx * 0.9, my);
    g.quadraticCurveTo(ml.x - ml.rx * 0.45, my - 10, ml.x, my);
    g.quadraticCurveTo(ml.x + ml.rx * 0.45, my + 10, ml.x + ml.rx * 0.9, my);
    g.quadraticCurveTo(ml.x + ml.rx * 0.5, my + ry * 0.9, ml.x, my + ry * 0.7);
    g.quadraticCurveTo(ml.x - ml.rx * 0.5, my + ry * 0.9, ml.x - ml.rx * 0.9, my);
    g.closePath();
    g.fillStyle = '#365314';
    g.fill();
    g.strokeStyle = '#1E293B';
    g.lineWidth = 2.6;
    g.stroke();
    // Wiggly sticking-out tongue
    g.beginPath();
    g.moveTo(ml.x - 10, my + 4);
    g.quadraticCurveTo(ml.x - 12, my + 26, ml.x + 2, my + 28);
    g.quadraticCurveTo(ml.x + 14, my + 24, ml.x + 10, my + 4);
    g.closePath();
    g.fillStyle = '#F472B6';
    g.fill();
    g.restore();
    return { my, ry };
  }

  // Peaceful slight smile while sleeping
  if ((p.sleep || 0) > 0.5) {
    g.strokeStyle = '#33221A';
    g.lineWidth = 3.5;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(ml.x, my - 4, ml.rx * 0.45, 0.25, Math.PI - 0.25);
    g.stroke();
    return { my, ry: ml.ry * 0.35 };
  }

  const ry = mouthRy(ml, p.mouth);
  ell(g, ml.x, my, ml.rx, ry);
  const grad = g.createRadialGradient(ml.x, my - ry * 0.4, 2, ml.x, my, Math.max(ml.rx, ry) * 1.2);
  grad.addColorStop(0, '#3A1414');
  grad.addColorStop(1, '#0D0505');
  g.fillStyle = grad;
  g.fill();
  if (!beaked && p.mouth > 0.34) {
    g.save();
    ell(g, ml.x, my, ml.rx, ry);
    g.clip();
    fillEll(g, ml.x, my + ry * 0.72 + (p.jaw || 0), ml.rx * 0.62, ry * 0.5, '#F26D8D');
    g.restore();
  }
  return { my, ry };
}
