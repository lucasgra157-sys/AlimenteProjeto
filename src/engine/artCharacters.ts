import { ell, eye, fillEll, mouthHole, rr, starPath } from './artPrimitives';
import type { AnimalDef, AnimalPose, BoxLayout } from './types';

// ==========================================
// 30 ORIGINAL ANIMAL FACES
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
  if (p.mouth > 0.5 && (p.gross || 0) < 0.35) {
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

function drawBirdBeak(g: CanvasRenderingContext2D, mh: { my: number; ry: number }, colTop: string, colBot: string, width = 26, len = 16) {
  const upY = mh.my - mh.ry * 0.55;
  const loY = mh.my + mh.ry * 0.55;
  g.beginPath();
  g.moveTo(-width, upY - len);
  g.quadraticCurveTo(0, upY - len - 14, width, upY - len);
  g.quadraticCurveTo(width * 0.55, upY + 2, 0, upY + 3);
  g.quadraticCurveTo(-width * 0.55, upY + 2, -width, upY - len);
  g.closePath();
  g.fillStyle = colTop; g.fill();
  g.strokeStyle = 'rgba(120,60,15,.45)'; g.lineWidth = 2; g.stroke();

  g.beginPath();
  g.moveTo(-width * 0.72, loY - 1);
  g.quadraticCurveTo(0, loY + 15, width * 0.72, loY - 1);
  g.quadraticCurveTo(0, loY + 5, -width * 0.72, loY - 1);
  g.closePath();
  g.fillStyle = colBot; g.fill();
  g.stroke();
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
  const mh = mouthHole(g, 'galinha', p);
  drawBirdBeak(g, mh, '#FFC93C', '#F5A623');
  const loY = mh.my + mh.ry * 0.55;
  fillEll(g, -9, loY + 18, 7, 9, '#FF5D5D'); fillEll(g, 9, loY + 18, 7, 9, '#FF5D5D');
}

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
  g.beginPath(); g.moveTo(-98, 12); g.quadraticCurveTo(-50, 12, 0, 44); g.quadraticCurveTo(50, 12, 98, 12);
  g.quadraticCurveTo(96, 86, 0, 90); g.quadraticCurveTo(-96, 86, -98, 12); g.closePath();
  g.fillStyle = '#FFF7ED'; g.fill();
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
  g.save(); g.translate(92, 10); g.rotate(0.25 + Math.sin(p.ear * 7) * 0.1);
  fillEll(g, 18, -10, 34, 58, '#B45309');
  fillEll(g, 20, -14, 20, 42, '#D97736'); g.restore();
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 54, -76); g.rotate(s * 0.18);
    fillEll(g, 0, -12, 18, 30, '#D97736');
    fillEll(g, 0, -10, 10, 18, '#FDE68A');
    g.restore();
  });
  fillEll(g, 0, 6, 92, 84, '#D97736');
  fillEll(g, -34, 34, 40, 32, '#FEF3C7');
  fillEll(g, 34, 34, 40, 32, '#FEF3C7');
  eye(g, -32, -14, 18, p, true); eye(g, 32, -14, 18, p, true);
  fillEll(g, 0, 18, 11, 8, '#3B2314');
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
  g.beginPath(); g.moveTo(-12, -82); g.quadraticCurveTo(0, -112, 18, -82); g.closePath();
  g.fillStyle = '#824220'; g.fill();
  fillEll(g, 0, 0, 94, 88, '#A95C33');
  fillEll(g, -28, -14, 40, 38, '#FCD5B5');
  fillEll(g, 28, -14, 40, 38, '#FCD5B5');
  fillEll(g, 0, 36, 70, 48, '#FCD5B5');
  eye(g, -30, -14, 17, p, false); eye(g, 30, -14, 17, p, false);
  fillEll(g, -54, 24, 13, 9, 'rgba(244,63,94,.42)');
  fillEll(g, 54, 24, 13, 9, 'rgba(244,63,94,.42)');
  fillEll(g, -9, 14, 4, 5, '#783E1E'); fillEll(g, 9, 14, 4, 5, '#783E1E');
  mouthHole(g, 'macaco', p);
}

function faceBaleia(g: CanvasRenderingContext2D, p: AnimalPose) {
  const spout = (p.happy * 0.6 + 0.4) * Math.sin(p.ear * 8) * 6;
  g.save(); g.translate(0, -96);
  g.strokeStyle = '#BAE6FD'; g.lineWidth = 8; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, 12); g.quadraticCurveTo(-18, -22 + spout, -34, -12 + spout); g.stroke();
  g.beginPath(); g.moveTo(0, 12); g.quadraticCurveTo(18, -22 - spout, 34, -12 - spout); g.stroke();
  fillEll(g, -36, -10 + spout, 7, 7, '#E0F2FE');
  fillEll(g, 36, -10 - spout, 7, 7, '#E0F2FE');
  g.restore();
  const flap = Math.sin(p.ear * 7) * 0.2 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 100, 38); g.rotate(s * (0.35 + flap));
    fillEll(g, 0, 0, 28, 16, '#2563EB'); g.restore();
  });
  fillEll(g, 0, 4, 108, 86, '#3B82F6');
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
  fillEll(g, 0, 26, 98, 72, '#047857');
  fillEll(g, 0, 2, 90, 82, '#10B981');
  fillEll(g, 0, 38, 68, 42, '#A7F3D0');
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
  g.save(); g.translate(0, -82);
  g.beginPath(); g.moveTo(-22, 16); g.quadraticCurveTo(6, -36, 26, -24); g.quadraticCurveTo(16, 4, 22, 16); g.closePath();
  g.fillStyle = '#0284C7'; g.fill(); g.restore();
  const flap = Math.sin(p.ear * 8) * 0.2 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 98, 36); g.rotate(s * (0.4 + flap));
    fillEll(g, 0, 0, 26, 14, '#0284C7'); g.restore();
  });
  fillEll(g, 0, 2, 98, 88, '#38BDF8');
  fillEll(g, 0, 44, 72, 42, '#E0F2FE');
  fillEll(g, -34, -52, 22, 10, 'rgba(255,255,255,.45)', -0.35);
  eye(g, -38, -12, 18, p, false); eye(g, 38, -12, 18, p, false);
  fillEll(g, -62, 18, 13, 9, 'rgba(244,114,182,.45)');
  fillEll(g, 62, 18, 13, 9, 'rgba(244,114,182,.45)');
  mouthHole(g, 'golfinho', p);
}

function faceCavaloMarinho(g: CanvasRenderingContext2D, p: AnimalPose) {
  const crown = Math.sin(p.ear * 9) * 0.1 * p.ear;
  g.save(); g.translate(0, -82); g.rotate(crown);
  [-24, 0, 24].forEach((cx, i) => fillEll(g, cx, i === 1 ? -14 : -4, 14, 20, '#F43F5E'));
  g.restore();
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
  fillEll(g, -54, -44, 14, 11, '#D97706', 0.3);
  fillEll(g, 52, -38, 12, 10, '#D97706', -0.4);
  fillEll(g, 0, -68, 15, 9, '#D97706');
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
  fillEll(g, 0, 36, 94, 54, '#C4B5FD');
  eye(g, -38, -28, 17, p, false); eye(g, 38, -28, 17, p, false);
  fillEll(g, -30, 16, 9, 11, '#5B21B6'); fillEll(g, 30, 16, 9, 11, '#5B21B6');
  fillEll(g, -64, 10, 12, 8, 'rgba(244,114,182,.45)');
  fillEll(g, 64, 10, 12, 8, 'rgba(244,114,182,.45)');
  mouthHole(g, 'hipopotamo', p);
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
  g.fillStyle = '#1E293B';
  rr(g, -10, -102, 20, 30, 6); g.fill();
  fillEll(g, 0, 0, 88, 90, '#F8FAFC');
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

function faceFantasminha(g: CanvasRenderingContext2D, p: AnimalPose) {
  const floatWig = Math.sin(p.ear * 10) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 82, 10); g.rotate(s * (0.25 + floatWig));
    fillEll(g, s * 10, 0, 26, 18, '#F5F3FF');
    g.restore();
  });
  g.save(); g.translate(0, -90); g.rotate(floatWig);
  g.beginPath(); g.moveTo(-18, 12); g.quadraticCurveTo(0, -26, 22, -16); g.quadraticCurveTo(8, 2, 16, 14); g.closePath();
  g.fillStyle = '#F5F3FF'; g.fill();
  g.restore();
  fillEll(g, 0, 0, 88, 92, '#FFFFFF');
  fillEll(g, 0, 12, 82, 76, 'rgba(233, 213, 255, 0.35)');
  [-52, -18, 18, 52].forEach((sx) => fillEll(g, sx, 74, 24, 20, '#FFFFFF'));
  eye(g, -34, -14, 19, p, true); eye(g, 34, -14, 19, p, true);
  fillEll(g, -56, 20, 14, 10, 'rgba(236, 72, 153, 0.45)');
  fillEll(g, 56, 20, 14, 10, 'rgba(236, 72, 153, 0.45)');
  mouthHole(g, 'fantasminha', p);
}

function faceMorcego(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.45 + Math.sin(p.ear * 8) * 0.15 * p.ear;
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
  g.beginPath(); g.moveTo(-8, 14); g.lineTo(8, 14); g.lineTo(0, 24); g.closePath();
  g.fillStyle = '#F472B6'; g.fill();
  mouthHole(g, 'morcego', p);
  if (p.mouth > 0.45) {
    g.fillStyle = '#FFFFFF';
    g.beginPath(); g.moveTo(-18, 38); g.lineTo(-12, 52); g.lineTo(-6, 38); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(6, 38); g.lineTo(12, 52); g.lineTo(18, 38); g.closePath(); g.fill();
  }
}

function faceGatoPreto(g: CanvasRenderingContext2D, p: AnimalPose) {
  const earW = Math.sin(p.ear * 9) * 0.14 * p.ear;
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
  g.save(); g.translate(0, -78); g.rotate(-0.08 + earW * 0.5);
  fillEll(g, 0, 12, 78, 14, '#7E22CE');
  g.beginPath(); g.moveTo(-40, 10); g.quadraticCurveTo(-8, -72, 18, -76); g.lineTo(38, 10); g.closePath();
  g.fillStyle = '#6B21A8'; g.fill();
  rr(g, -40, -2, 78, 12, 5); g.fillStyle = '#F59E0B'; g.fill();
  starPath(g, 0, 4, 9, 0.2); g.fillStyle = '#FEF08A'; g.fill();
  g.restore();
  if (p.happy <= 0.5 && (p.sleep || 0) <= 0.5 && (p.heartEyes || 0) <= 0.45 && (p.gross || 0) <= 0.45) {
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
  g.save(); g.translate(0, -86); g.rotate(wob);
  rr(g, -12, -26, 24, 34, 8); g.fillStyle = '#65A30D'; g.fill();
  fillEll(g, 24, -10, 20, 11, '#22C55E', -0.35);
  g.strokeStyle = '#4ADE80'; g.lineWidth = 4; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-10, -10); g.quadraticCurveTo(-34, -28, -26, -6); g.stroke();
  g.restore();
  fillEll(g, -46, 4, 52, 80, '#EA580C');
  fillEll(g, 46, 4, 52, 80, '#EA580C');
  fillEll(g, -24, 4, 48, 86, '#F97316');
  fillEll(g, 24, 4, 48, 86, '#F97316');
  fillEll(g, 0, 4, 38, 88, '#FB923C');
  eye(g, -34, -14, 18, p, false); eye(g, 34, -14, 18, p, false);
  g.beginPath(); g.moveTo(-10, 14); g.lineTo(10, 14); g.lineTo(0, 2); g.closePath();
  g.fillStyle = '#FEF08A'; g.fill();
  fillEll(g, -56, 20, 12, 8, 'rgba(253, 224, 71, 0.45)');
  fillEll(g, 56, 20, 12, 8, 'rgba(253, 224, 71, 0.45)');
  mouthHole(g, 'abobora', p);
  if (p.mouth > 0.3) {
    rr(g, -18, 36, 14, 12, 3); g.fillStyle = '#FB923C'; g.fill();
    rr(g, 10, 36, 12, 12, 3); g.fillStyle = '#FB923C'; g.fill();
  }
}

function faceMumia(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 9) * 0.14 * p.ear;
  g.save(); g.translate(58, -68); g.rotate(0.4 + wig);
  rr(g, 0, -8, 44, 16, 6); g.fillStyle = '#FEF9C3'; g.fill();
  g.strokeStyle = '#D97706'; g.lineWidth = 2; g.stroke();
  g.restore();
  fillEll(g, 0, 0, 88, 90, '#4C1D95');
  g.save(); ell(g, 0, 0, 90, 92); g.clip();
  [
    { y: -74, rot: -0.08, col: '#FEF9C3' },
    { y: -48, rot: 0.06, col: '#FDE68A' },
    { y: 12, rot: -0.05, col: '#FEF9C3' },
    { y: 36, rot: 0.07, col: '#FDE68A' },
    { y: 66, rot: -0.04, col: '#FEF9C3' },
  ].forEach((st) => {
    g.save(); g.translate(0, st.y); g.rotate(st.rot);
    rr(g, -105, -15, 210, 28, 8); g.fillStyle = st.col; g.fill();
    g.strokeStyle = 'rgba(180, 120, 40, 0.35)'; g.lineWidth = 2; g.stroke();
    g.restore();
  });
  g.restore();
  if (p.happy <= 0.5 && (p.sleep || 0) <= 0.5 && (p.heartEyes || 0) <= 0.45 && (p.gross || 0) <= 0.45) {
    fillEll(g, -34, -16, 21, 21, '#FEF08A');
    fillEll(g, 34, -16, 21, 21, '#FEF08A');
  }
  eye(g, -34, -16, 17, p, true); eye(g, 34, -16, 17, p, true);
  fillEll(g, 0, -56, 10, 12, '#F59E0B');
  fillEll(g, 0, -56, 5, 7, '#38BDF8');
  mouthHole(g, 'mumia', p);
}

function faceRoborex(g: CanvasRenderingContext2D, p: AnimalPose) {
  const gearSpin = p.ear * 4;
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
  [-28, 0, 28].forEach((cx, i) => {
    g.beginPath(); g.moveTo(cx - 14, -76); g.lineTo(cx, i === 1 ? -112 : -100); g.lineTo(cx + 14, -76); g.closePath();
    g.fillStyle = '#FBBF24'; g.fill();
  });
  rr(g, -90, -84, 180, 168, 42); g.fillStyle = '#38BDF8'; g.fill();
  rr(g, -78, -72, 156, 144, 34); g.fillStyle = '#7DD3FC'; g.fill();
  rr(g, -70, -40, 140, 50, 22); g.fillStyle = '#0F172A'; g.fill();
  eye(g, -34, -15, 17, p, false); eye(g, 34, -15, 17, p, false);
  fillEll(g, -58, 22, 11, 7, 'rgba(34, 211, 238, 0.7)');
  fillEll(g, 58, 22, 11, 7, 'rgba(34, 211, 238, 0.7)');
  mouthHole(g, 'roborex', p);
  if (p.mouth > 0.35) {
    g.fillStyle = '#E0F2FE';
    [-18, 0, 18].forEach((tx) => {
      g.beginPath(); g.moveTo(tx - 7, 38); g.lineTo(tx, 48); g.lineTo(tx + 7, 38); g.closePath(); g.fill();
    });
  }
}

function faceMechaGato(g: CanvasRenderingContext2D, p: AnimalPose) {
  const ant = Math.sin(p.ear * 10) * 0.16 * p.ear;
  g.save(); g.translate(0, -86); g.rotate(ant);
  g.strokeStyle = '#94A3B8'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, 8); g.lineTo(0, -24); g.stroke();
  fillEll(g, 0, -28, 10, 10, '#22D3EE');
  g.restore();
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 58, -70); g.rotate(s * (0.2 + ant * 0.5));
    g.beginPath(); g.moveTo(-24, 24); g.lineTo(0, -48); g.lineTo(24, 24); g.closePath();
    g.fillStyle = '#F472B6'; g.fill();
    g.beginPath(); g.moveTo(-12, 14); g.lineTo(0, -26); g.lineTo(12, 14); g.closePath();
    g.fillStyle = '#22D3EE'; g.fill();
    g.restore();
  });
  rr(g, -92, -82, 184, 166, 56); g.fillStyle = '#F9A8D4'; g.fill();
  rr(g, -78, -66, 156, 134, 46); g.fillStyle = '#FDF2F8'; g.fill();
  eye(g, -36, -14, 19, p, true); eye(g, 36, -14, 19, p, true);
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
  g.save(); g.translate(0, -90);
  rr(g, -6, -16, 12, 22, 4); g.fillStyle = '#64748B'; g.fill();
  fillEll(g, -28 * Math.abs(spin), -18, Math.max(8, 34 * Math.abs(spin)), 9, '#FDE047');
  fillEll(g, 28 * Math.abs(spin), -18, Math.max(8, 34 * Math.abs(spin)), 9, '#FDE047');
  fillEll(g, 0, -18, 10, 10, '#0EA5E9');
  g.restore();
  const flap = (p.wing || 0) * 0.35;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 94, 6); g.rotate(s * flap);
    rr(g, s > 0 ? -6 : -32, -16, 38, 32, 12); g.fillStyle = '#22C55E'; g.fill();
    fillEll(g, s * 14, 0, 8, 8, '#38BDF8');
    g.restore();
  });
  fillEll(g, 0, 0, 88, 84, '#4ADE80');
  rr(g, -66, -42, 132, 54, 24); g.fillStyle = '#0F172A'; g.fill();
  eye(g, -32, -15, 17, p, false); eye(g, 32, -15, 17, p, false);
  fillEll(g, -54, 22, 10, 7, 'rgba(56, 189, 248, 0.7)');
  fillEll(g, 54, 22, 10, 7, 'rgba(56, 189, 248, 0.7)');
  mouthHole(g, 'aerobot', p);
}

function faceRobocao(g: CanvasRenderingContext2D, p: AnimalPose) {
  const swing = Math.sin(p.ear * 10) * 0.25 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 80, -48); g.rotate(s * (-0.12 - swing));
    rr(g, -18, -10, 36, 92, 14); g.fillStyle = '#D97706'; g.fill();
    fillEll(g, 0, 0, 9, 9, '#94A3B8');
    g.restore();
  });
  rr(g, -90, -82, 180, 168, 44); g.fillStyle = '#FBBF24'; g.fill();
  rr(g, -54, 14, 108, 72, 30); g.fillStyle = '#FEF3C7'; g.fill();
  eye(g, -34, -22, 18, p, false); eye(g, 34, -22, 18, p, false);
  rr(g, -14, 12, 28, 18, 8); g.fillStyle = '#334155'; g.fill();
  fillEll(g, -4, 16, 4, 3, '#38BDF8');
  fillEll(g, -66, 20, 5, 5, '#B45309'); fillEll(g, 66, 20, 5, 5, '#B45309');
  mouthHole(g, 'robocao', p);
}

function faceAstrobot(g: CanvasRenderingContext2D, p: AnimalPose) {
  const ant = Math.sin(p.ear * 9) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 42, -84); g.rotate(s * (0.2 + ant));
    g.strokeStyle = '#CBD5E1'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, 8); g.lineTo(0, -24); g.stroke();
    fillEll(g, 0, -28, 10, 10, '#FDE047');
    g.restore();
  });
  [-1, 1].forEach((s) => {
    rr(g, s * 78 - 14, -24, 28, 48, 12); g.fillStyle = '#7C3AED'; g.fill();
    fillEll(g, s * 84, 0, 6, 12, '#38BDF8');
  });
  fillEll(g, 0, 0, 88, 88, '#E2E8F0');
  rr(g, -68, -46, 136, 62, 28); g.fillStyle = '#1E1B4B'; g.fill();
  eye(g, -32, -15, 17, p, false); eye(g, 32, -15, 17, p, false);
  fillEll(g, -44, -34, 18, 5, 'rgba(186, 230, 253, 0.45)', -0.25);
  fillEll(g, -54, 26, 11, 7, 'rgba(167, 139, 250, 0.55)');
  fillEll(g, 54, 26, 11, 7, 'rgba(167, 139, 250, 0.55)');
  mouthHole(g, 'astrobot', p);
}

// ==========================================
// 12 NEW BIOMES — 60 NEW ANIMAL FACES
// ==========================================

// --- PANTANAL ---
function faceCapivara(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 8) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 68, -68); g.rotate(s * (0.28 + wig));
    fillEll(g, 0, 0, 20, 22, '#92400E');
    fillEll(g, 0, 2, 11, 12, '#D97706');
    g.restore();
  });
  // Chunky squared-oval cozy capybara face
  rr(g, -96, -80, 192, 168, 62); g.fillStyle = '#B45309'; g.fill();
  // Lighter broad snout muzzle
  fillEll(g, 0, 32, 68, 48, '#D97706');
  // Iconic chill capybara eyes (or expressive reactions)
  eye(g, -38, -22, 16, p, false); eye(g, 38, -22, 16, p, false);
  if (p.happy <= 0.5 && (p.sleep || 0) <= 0.5 && (p.heartEyes || 0) <= 0.45 && (p.gross || 0) <= 0.45 && p.mouth < 0.45) {
    // Chill capybara half-lids
    g.fillStyle = '#B45309';
    g.fillRect(-56, -40, 36, 11);
    g.fillRect(20, -40, 36, 11);
  }
  fillEll(g, -18, 12, 6, 9, '#451A03'); fillEll(g, 18, 12, 6, 9, '#451A03');
  fillEll(g, -64, 16, 14, 10, 'rgba(251, 113, 133, 0.42)');
  fillEll(g, 64, 16, 14, 10, 'rgba(251, 113, 133, 0.42)');
  mouthHole(g, 'capivara', p);
  // Cute little tangerine perched on capybara head!
  g.save(); g.translate(0, -88);
  fillEll(g, 0, 0, 20, 17, '#F97316');
  fillEll(g, -6, -6, 6, 4, 'rgba(255,255,255,0.45)');
  fillEll(g, 6, -15, 10, 5, '#22C55E', -0.4);
  g.restore();
}

function faceTuiuiu(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.45;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 96, 44); g.rotate(s * (-0.18 - flap));
    fillEll(g, 0, 0, 28, 18, '#F8FAFC');
    ell(g, 0, 0, 28, 18); g.strokeStyle = '#CBD5E1'; g.lineWidth = 2; g.stroke();
    g.restore();
  });
  // White lower neck collar + bright red band + black upper head (classic Jabiru / Tuiuiú)
  fillEll(g, 0, 36, 86, 56, '#F8FAFC');
  rr(g, -82, -2, 164, 34, 16); g.fillStyle = '#EF4444'; g.fill();
  fillEll(g, 0, -24, 84, 68, '#1E293B');
  eye(g, -34, -28, 17, p, false); eye(g, 34, -28, 17, p, false);
  fillEll(g, -54, -2, 12, 8, 'rgba(244, 114, 182, 0.4)');
  fillEll(g, 54, -2, 12, 8, 'rgba(244, 114, 182, 0.4)');
  const mh = mouthHole(g, 'tuiuiu', p);
  drawBirdBeak(g, mh, '#334155', '#0F172A', 28, 14);
}

function faceOnca(g: CanvasRenderingContext2D, p: AnimalPose) {
  const earW = Math.sin(p.ear * 9) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 64, -72); g.rotate(s * (0.2 + earW));
    fillEll(g, 0, 0, 24, 24, '#F59E0B');
    fillEll(g, 0, 2, 13, 13, '#451A03');
    g.restore();
  });
  fillEll(g, 0, 2, 96, 88, '#FBBF24');
  // Jaguar black rosettes
  [[-56, -42], [56, -42], [-66, -4], [66, -4], [0, -64]].forEach(([rx, ry]) => {
    ell(g, rx, ry, 12, 10); g.strokeStyle = '#451A03'; g.lineWidth = 4; g.stroke();
    fillEll(g, rx, ry, 4, 4, '#D97706');
  });
  fillEll(g, 0, 40, 52, 38, '#FEF3C7');
  eye(g, -34, -14, 18, p, true); eye(g, 34, -14, 18, p, true);
  g.beginPath(); g.moveTo(-11, 18); g.lineTo(11, 18); g.lineTo(0, 30); g.closePath();
  g.fillStyle = '#F472B6'; g.fill();
  g.strokeStyle = 'rgba(69,26,3,0.55)'; g.lineWidth = 2.2; g.lineCap = 'round';
  [-1, 1].forEach((s) => {
    g.beginPath(); g.moveTo(s * 34, 26); g.lineTo(s * 80, 20); g.stroke();
    g.beginPath(); g.moveTo(s * 34, 36); g.lineTo(s * 80, 38); g.stroke();
  });
  mouthHole(g, 'onca', p);
}

function faceJacare(g: CanvasRenderingContext2D, p: AnimalPose) {
  const hop = Math.sin(p.ear * 9) * 3 * p.ear;
  // Raised croc eye ridges
  fillEll(g, -42, -60 + hop, 28, 28, '#16A34A');
  fillEll(g, 42, -60 + hop, 28, 28, '#16A34A');
  fillEll(g, 0, 8, 102, 78, '#22C55E');
  fillEll(g, 0, 44, 84, 40, '#BBF7D0');
  eye(g, -42, -56 + hop, 20, p, false);
  eye(g, 42, -56 + hop, 20, p, false);
  fillEll(g, -18, 6, 6, 6, '#14532D'); fillEll(g, 18, 6, 6, 6, '#14532D');
  mouthHole(g, 'jacare', p);
  // Friendly rounded teeth
  if (p.mouth > 0.3 && (p.gross || 0) < 0.35) {
    [-26, -10, 10, 26].forEach((tx) => {
      g.beginPath(); g.moveTo(tx - 6, 36); g.lineTo(tx, 48); g.lineTo(tx + 6, 36); g.closePath();
      g.fillStyle = '#FFFFFF'; g.fill();
    });
  }
}

function faceTamandua(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 9) * 0.16 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 68, -62); g.rotate(s * (0.25 + wig));
    fillEll(g, 0, 0, 18, 18, '#78350F');
    g.restore();
  });
  fillEll(g, 0, -4, 92, 82, '#B45309');
  // Signature black vest stripe
  g.save(); ell(g, 0, -4, 92, 82); g.clip();
  g.fillStyle = '#292524';
  g.beginPath(); g.moveTo(-95, -10); g.lineTo(-42, 40); g.lineTo(-95, 80); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(95, -10); g.lineTo(42, 40); g.lineTo(95, 80); g.closePath(); g.fill();
  g.restore();
  eye(g, -34, -22, 16, p, true); eye(g, 34, -22, 16, p, true);
  // Long cute tapered anteater snout
  g.beginPath(); g.moveTo(-26, 2); g.lineTo(26, 2); g.lineTo(14, 48); g.lineTo(-14, 48); g.closePath();
  g.fillStyle = '#D97706'; g.fill();
  fillEll(g, 0, 46, 12, 8, '#292524');
  mouthHole(g, 'tamandua', p);
}

// --- AMAZÔNIA ---
function faceArara(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.45;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 96, 40); g.rotate(s * (-0.25 - flap));
    fillEll(g, 0, 0, 26, 16, '#1D4ED8'); g.restore();
  });
  // Crest feathers
  [-12, 0, 12].forEach((cx, i) => fillEll(g, cx, -88 - (i === 1 ? 8 : 0), 10, 18, '#3B82F6'));
  fillEll(g, 0, 0, 90, 88, '#2563EB');
  // Bright yellow/cream macaw eye masks
  fillEll(g, -38, -12, 30, 24, '#FEF08A', -0.2);
  fillEll(g, 38, -12, 30, 24, '#FEF08A', 0.2);
  eye(g, -34, -14, 17, p, true); eye(g, 34, -14, 17, p, true);
  const mh = mouthHole(g, 'arara', p);
  drawBirdBeak(g, mh, '#334155', '#1E293B', 24, 14);
}

function faceBoto(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = Math.sin(p.ear * 8) * 0.2 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 98, 36); g.rotate(s * (0.4 + flap));
    fillEll(g, 0, 0, 26, 14, '#EC4899'); g.restore();
  });
  fillEll(g, 0, 0, 96, 88, '#F9A8D4');
  fillEll(g, 0, -24, 52, 40, '#F472B6'); // Melon forehead
  fillEll(g, 0, 44, 68, 38, '#FDF2F8');
  fillEll(g, -30, -54, 18, 8, 'rgba(255,255,255,0.5)', -0.3);
  eye(g, -36, -12, 17, p, true); eye(g, 36, -12, 17, p, true);
  fillEll(g, -58, 18, 12, 9, 'rgba(236, 72, 153, 0.5)');
  fillEll(g, 58, 18, 12, 9, 'rgba(236, 72, 153, 0.5)');
  mouthHole(g, 'boto', p);
}

function facePreguica(g: CanvasRenderingContext2D, p: AnimalPose) {
  fillEll(g, 0, 2, 96, 88, '#A8A29E');
  fillEll(g, 0, 6, 76, 70, '#FEF3C7');
  // Iconic dark sloth eye masks
  fillEll(g, -36, -8, 28, 20, '#57534E', -0.28);
  fillEll(g, 36, -8, 28, 20, '#57534E', 0.28);
  eye(g, -34, -10, 16, p, true); eye(g, 34, -10, 16, p, true);
  fillEll(g, 0, 14, 13, 9, '#292524');
  fillEll(g, -54, 24, 13, 9, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 54, 24, 13, 9, 'rgba(244, 114, 182, 0.45)');
  mouthHole(g, 'preguica', p);
}

function faceTucano(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.45;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 94, 42); g.rotate(s * (-0.2 - flap));
    fillEll(g, 0, 0, 24, 15, '#0F172A'); g.restore();
  });
  fillEll(g, 0, 0, 88, 86, '#1E293B');
  // Bright yellow toucan chest bib
  fillEll(g, 0, 32, 62, 50, '#FDE047');
  // Blue eye rings
  fillEll(g, -34, -14, 24, 24, '#38BDF8');
  fillEll(g, 34, -14, 24, 24, '#38BDF8');
  eye(g, -34, -14, 17, p, false); eye(g, 34, -14, 17, p, false);
  const mh = mouthHole(g, 'tucano', p);
  // Iconic vibrant orange-red toucan beak
  drawBirdBeak(g, mh, '#F97316', '#EA580C', 32, 18);
  fillEll(g, 0, mh.my - mh.ry * 0.55 - 16, 12, 6, '#EF4444');
}

function faceMico(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Fiery golden lion mane
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    fillEll(g, Math.cos(a) * 86, Math.sin(a) * 84, 28, 28, i % 2 === 0 ? '#F97316' : '#FBBF24');
  }
  fillEll(g, 0, 4, 72, 68, '#FCD5B5');
  eye(g, -28, -12, 16, p, true); eye(g, 28, -12, 16, p, true);
  fillEll(g, -46, 20, 11, 8, 'rgba(244, 63, 94, 0.45)');
  fillEll(g, 46, 20, 11, 8, 'rgba(244, 63, 94, 0.45)');
  fillEll(g, -7, 14, 3.5, 4, '#7C2D12'); fillEll(g, 7, 14, 3.5, 4, '#7C2D12');
  mouthHole(g, 'mico', p);
}

// --- CERRADO ---
function faceLoboGuara(g: CanvasRenderingContext2D, p: AnimalPose) {
  const ew = Math.sin(p.ear * 9) * 0.12 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 60, -78); g.rotate(s * (0.2 + ew));
    g.beginPath(); g.moveTo(-24, 22); g.lineTo(0, -64); g.lineTo(24, 22); g.closePath();
    g.fillStyle = '#EA580C'; g.fill();
    g.beginPath(); g.moveTo(-12, 14); g.lineTo(0, -40); g.lineTo(12, 14); g.closePath();
    g.fillStyle = '#FEF3C7'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 2, 92, 86, '#EA580C');
  // Black mane strip & white chin
  rr(g, -16, -92, 32, 36, 8); g.fillStyle = '#292524'; g.fill();
  fillEll(g, 0, 46, 50, 38, '#FFFFFF');
  eye(g, -34, -14, 17, p, false); eye(g, 34, -14, 17, p, false);
  fillEll(g, 0, 20, 13, 10, '#1C1917');
  mouthHole(g, 'loboguara', p);
}

function faceTatu(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => {
    fillEll(g, s * 62, -68, 16, 26, '#D97706', s * 0.25);
  });
  fillEll(g, 0, 4, 94, 86, '#B45309');
  // Segmented armadillo plates across top dome
  g.save(); ell(g, 0, 4, 94, 86); g.clip();
  g.strokeStyle = '#78350F'; g.lineWidth = 4;
  [-52, -36].forEach((ay) => {
    g.beginPath(); g.arc(0, ay + 60, 84, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  });
  fillEll(g, 0, 34, 72, 54, '#FEF3C7');
  g.restore();
  eye(g, -32, -10, 17, p, true); eye(g, 32, -10, 17, p, true);
  fillEll(g, -54, 22, 12, 8, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 54, 22, 12, 8, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 0, 18, 10, 8, '#78350F');
  mouthHole(g, 'tatu', p);
}

function faceSagui(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Iconic white fluffy ear tufts of the marmoset!
  const ew = Math.sin(p.ear * 10) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 86, -24); g.rotate(s * ew);
    fillEll(g, 0, -14, 26, 22, '#FFFFFF');
    fillEll(g, s * 10, 4, 22, 18, '#F8FAFC');
    g.restore();
  });
  fillEll(g, 0, 2, 88, 84, '#64748B');
  fillEll(g, 0, 18, 66, 60, '#F1F5F9');
  fillEll(g, 0, -48, 18, 12, '#FFFFFF');
  eye(g, -30, -12, 17, p, true); eye(g, 30, -12, 17, p, true);
  fillEll(g, -50, 20, 12, 8, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 50, 20, 12, 8, 'rgba(244, 114, 182, 0.45)');
  mouthHole(g, 'sagui', p);
}

function faceQuati(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => {
    fillEll(g, s * 64, -70, 20, 20, '#78350F');
    fillEll(g, s * 64, -70, 10, 10, '#FEF3C7');
  });
  fillEll(g, 0, 0, 94, 86, '#B45309');
  // Dark raccoon-like eye band + long cream nose stripe
  rr(g, -66, -32, 132, 34, 16); g.fillStyle = '#451A03'; g.fill();
  fillEll(g, 0, 24, 34, 48, '#FEF3C7');
  eye(g, -34, -14, 17, p, false); eye(g, 34, -14, 17, p, false);
  fillEll(g, 0, 14, 13, 10, '#1C1917');
  mouthHole(g, 'quati', p);
}

function facePapagaio(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.45;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 96, 42); g.rotate(s * (-0.2 - flap));
    fillEll(g, 0, 0, 26, 16, '#16A34A'); g.restore();
  });
  fillEll(g, 0, 0, 90, 86, '#22C55E');
  // Blue-yellow Brazilian parrot forehead
  fillEll(g, 0, -54, 44, 24, '#3B82F6');
  fillEll(g, 0, -14, 62, 42, '#FDE047');
  eye(g, -32, -14, 17, p, true); eye(g, 32, -14, 17, p, true);
  const mh = mouthHole(g, 'papagaio', p);
  drawBirdBeak(g, mh, '#D97706', '#92400E', 24, 14);
}

// --- POLO NORTE ---
function facePinguim(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.45;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 94, 42); g.rotate(s * (-0.25 - flap));
    fillEll(g, 0, 0, 24, 14, '#0F172A'); g.restore();
  });
  fillEll(g, 0, 0, 90, 88, '#1E293B');
  fillEll(g, -26, -6, 36, 40, '#FFFFFF');
  fillEll(g, 26, -6, 36, 40, '#FFFFFF');
  fillEll(g, 0, 34, 64, 48, '#FFFFFF');
  eye(g, -30, -14, 17, p, false); eye(g, 30, -14, 17, p, false);
  fillEll(g, -54, 18, 12, 8, 'rgba(244, 114, 182, 0.5)');
  fillEll(g, 54, 18, 12, 8, 'rgba(244, 114, 182, 0.5)');
  const mh = mouthHole(g, 'pinguim', p);
  drawBirdBeak(g, mh, '#F59E0B', '#D97706', 24, 14);
}

function faceUrsoPolar(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 8) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 70, -72); g.rotate(s * wig);
    fillEll(g, 0, 0, 28, 28, '#FFFFFF');
    fillEll(g, 0, 2, 16, 16, '#BAE6FD');
    g.restore();
  });
  fillEll(g, 0, 2, 100, 92, '#F8FAFC');
  fillEll(g, 0, 38, 56, 44, '#E0F2FE');
  eye(g, -36, -16, 17, p, false); eye(g, 36, -16, 17, p, false);
  fillEll(g, -60, 18, 14, 10, 'rgba(251, 113, 133, 0.4)');
  fillEll(g, 60, 18, 14, 10, 'rgba(251, 113, 133, 0.4)');
  fillEll(g, 0, 18, 18, 13, '#1E293B');
  mouthHole(g, 'ursopolar', p);
}

function faceFoca(g: CanvasRenderingContext2D, p: AnimalPose) {
  fillEll(g, 0, 4, 96, 86, '#CBD5E1');
  fillEll(g, -24, 24, 30, 24, '#F8FAFC');
  fillEll(g, 24, 24, 30, 24, '#F8FAFC');
  eye(g, -34, -14, 18, p, true); eye(g, 34, -14, 18, p, true);
  fillEll(g, 0, 14, 14, 10, '#1E293B');
  g.strokeStyle = '#64748B'; g.lineWidth = 2.4; g.lineCap = 'round';
  [-1, 1].forEach((s) => {
    g.beginPath(); g.moveTo(s * 28, 24); g.lineTo(s * 74, 18); g.stroke();
    g.beginPath(); g.moveTo(s * 28, 34); g.lineTo(s * 76, 36); g.stroke();
  });
  mouthHole(g, 'foca', p);
}

function faceRena(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Antlers
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 42, -74);
    g.strokeStyle = '#78350F'; g.lineWidth = 10; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, 8); g.lineTo(s * 24, -40); g.stroke();
    g.beginPath(); g.moveTo(s * 12, -16); g.lineTo(s * 34, -22); g.stroke();
    g.beginPath(); g.moveTo(s * 16, -24); g.lineTo(s * 4, -44); g.stroke();
    g.restore();
    fillEll(g, s * 76, -54, 22, 13, '#B45309', s * 0.35);
  });
  fillEll(g, 0, 2, 92, 86, '#B45309');
  fillEll(g, 0, 40, 56, 38, '#FEF3C7');
  eye(g, -34, -14, 17, p, true); eye(g, 34, -14, 17, p, true);
  // Bright Rudolph red nose!
  fillEll(g, 0, 18, 17, 15, '#EF4444');
  fillEll(g, -5, 13, 5, 4, 'rgba(255,255,255,0.65)');
  mouthHole(g, 'rena', p);
}

function faceRaposaNeve(g: CanvasRenderingContext2D, p: AnimalPose) {
  const ew = Math.sin(p.ear * 9) * 0.12 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 62, -72); g.rotate(s * (0.22 + ew));
    g.beginPath(); g.moveTo(-26, 22); g.lineTo(0, -52); g.lineTo(26, 22); g.closePath();
    g.fillStyle = '#FFFFFF'; g.fill();
    g.beginPath(); g.moveTo(-14, 14); g.lineTo(0, -28); g.lineTo(14, 14); g.closePath();
    g.fillStyle = '#A5B4FC'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 4, 98, 84, '#FFFFFF');
  fillEll(g, 0, 20, 82, 62, '#E0E7FF');
  eye(g, -36, -12, 18, p, true); eye(g, 36, -12, 18, p, true);
  fillEll(g, -58, 22, 13, 9, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 58, 22, 13, 9, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 0, 22, 12, 9, '#312E81');
  mouthHole(g, 'raposaneve', p);
}

// --- DESERTO ---
function faceCamelo(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => fillEll(g, s * 66, -68, 18, 22, '#B45309', s * 0.3));
  fillEll(g, 0, 2, 92, 88, '#F59E0B');
  fillEll(g, 0, 42, 62, 42, '#FDE68A');
  eye(g, -36, -18, 18, p, true); eye(g, 36, -18, 18, p, true);
  fillEll(g, -18, 26, 6, 8, '#78350F'); fillEll(g, 18, 26, 6, 8, '#78350F');
  mouthHole(g, 'camelo', p);
}

function faceSuricato(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => fillEll(g, s * 76, -34, 16, 20, '#451A03'));
  fillEll(g, 0, 0, 88, 86, '#D97706');
  fillEll(g, 0, 20, 68, 56, '#FEF3C7');
  fillEll(g, -34, -14, 24, 20, '#451A03');
  fillEll(g, 34, -14, 24, 20, '#451A03');
  eye(g, -34, -14, 16, p, false); eye(g, 34, -14, 16, p, false);
  fillEll(g, 0, 16, 12, 9, '#1C1917');
  mouthHole(g, 'suricato', p);
}

function faceFeneco(g: CanvasRenderingContext2D, p: AnimalPose) {
  const ew = Math.sin(p.ear * 10) * 0.14 * p.ear;
  // Huge adorable fennec fox ears!
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 60, -68); g.rotate(s * (0.45 + ew));
    g.beginPath(); g.moveTo(-34, 24); g.lineTo(0, -86); g.lineTo(34, 24); g.closePath();
    g.fillStyle = '#FCD34D'; g.fill();
    g.beginPath(); g.moveTo(-20, 16); g.lineTo(0, -64); g.lineTo(20, 16); g.closePath();
    g.fillStyle = '#FBCFE8'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 6, 88, 80, '#FDE68A');
  fillEll(g, 0, 26, 68, 48, '#FFFBEB');
  eye(g, -32, -10, 19, p, true); eye(g, 32, -10, 19, p, true);
  fillEll(g, -54, 20, 13, 9, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 54, 20, 13, 9, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 0, 20, 10, 8, '#1C1917');
  mouthHole(g, 'feneco', p);
}

function faceCobra(g: CanvasRenderingContext2D, p: AnimalPose) {
  fillEll(g, 0, 6, 100, 76, '#4ADE80');
  fillEll(g, -46, -24, 12, 8, '#16A34A');
  fillEll(g, 46, -24, 12, 8, '#16A34A');
  fillEll(g, 0, 40, 76, 38, '#FEF08A');
  eye(g, -38, -14, 19, p, true); eye(g, 38, -14, 19, p, true);
  fillEll(g, -12, 12, 4, 5, '#15803D'); fillEll(g, 12, 12, 4, 5, '#15803D');
  mouthHole(g, 'cobra', p);
  // Forked tongue flick
  if (p.mouth < 0.35 && (p.sleep || 0) < 0.5) {
    g.strokeStyle = '#F43F5E'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, 62); g.lineTo(0, 82); g.lineTo(-8, 92);
    g.moveTo(0, 82); g.lineTo(8, 92); g.stroke();
  }
}

function faceEscorpiao(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Cute friendly pink desert scorpion pincers on sides
  const snap = Math.sin(p.ear * 10) * 0.2 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 96, 10); g.rotate(s * snap);
    fillEll(g, 0, 0, 24, 20, '#DB2777');
    g.restore();
  });
  fillEll(g, 0, 0, 88, 84, '#EC4899');
  fillEll(g, 0, 26, 62, 48, '#FBCFE8');
  eye(g, -30, -14, 18, p, true); eye(g, 30, -14, 18, p, true);
  fillEll(g, -54, 18, 12, 9, 'rgba(244, 63, 94, 0.4)');
  fillEll(g, 54, 18, 12, 9, 'rgba(244, 63, 94, 0.4)');
  mouthHole(g, 'escorpiao', p);
}

// --- AQUÁRIO ---
function facePeixePalhaco(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = Math.sin(p.ear * 9) * 0.28 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 96, 26); g.rotate(s * flap);
    fillEll(g, 0, 0, 22, 14, '#FFFFFF');
    ell(g, 0, 0, 22, 14); g.strokeStyle = '#1E293B'; g.lineWidth = 3; g.stroke();
    g.restore();
  });
  fillEll(g, 0, 0, 92, 86, '#F97316');
  // White clownfish stripes with crisp dark rim
  g.save(); ell(g, 0, 0, 92, 86); g.clip();
  rr(g, -68, -90, 22, 180, 8); g.fillStyle = '#FFFFFF'; g.fill(); g.strokeStyle = '#1E293B'; g.lineWidth = 4; g.stroke();
  rr(g, 46, -90, 22, 180, 8); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
  g.restore();
  eye(g, -30, -14, 18, p, true); eye(g, 30, -14, 18, p, true);
  mouthHole(g, 'peixepalhaco', p);
}

function faceAguaViva(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wig = Math.sin(p.ear * 8) * 6 * p.ear;
  [-58, -28, 0, 28, 58].forEach((tx, i) => {
    rr(g, tx - 8, 66 + (i % 2 === 0 ? wig : -wig), 16, 42, 8);
    g.fillStyle = i % 2 === 0 ? '#F0ABFC' : '#E879F9'; g.fill();
  });
  fillEll(g, 0, -4, 96, 84, '#E879F9');
  fillEll(g, -36, -42, 20, 12, '#FAE8FF', -0.4);
  eye(g, -34, -8, 18, p, true); eye(g, 34, -8, 18, p, true);
  fillEll(g, -54, 22, 13, 9, 'rgba(244, 63, 94, 0.45)');
  fillEll(g, 54, 22, 13, 9, 'rgba(244, 63, 94, 0.45)');
  mouthHole(g, 'aguaviva', p);
}

function faceEstrela(g: CanvasRenderingContext2D, p: AnimalPose) {
  starPath(g, 0, -2, 114, Math.sin(p.ear * 5) * 0.06);
  g.fillStyle = '#FB7185'; g.fill();
  g.strokeStyle = '#E11D48'; g.lineWidth = 4; g.stroke();
  [[-42, -32], [44, -28], [-22, 46], [30, 44]].forEach(([dx, dy]) => fillEll(g, dx, dy, 6, 6, '#FECDD3'));
  eye(g, -30, -12, 17, p, true); eye(g, 30, -12, 17, p, true);
  fillEll(g, -50, 18, 12, 8, 'rgba(225, 29, 72, 0.4)');
  fillEll(g, 50, 18, 12, 8, 'rgba(225, 29, 72, 0.4)');
  mouthHole(g, 'estrela', p);
}

function faceTubaraoBebe(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Dorsal fin
  g.beginPath(); g.moveTo(-22, -74); g.quadraticCurveTo(0, -120, 22, -74); g.closePath();
  g.fillStyle = '#2563EB'; g.fill();
  fillEll(g, 0, 2, 98, 86, '#3B82F6');
  fillEll(g, 0, 40, 78, 46, '#FFFFFF');
  eye(g, -38, -14, 18, p, false); eye(g, 38, -14, 18, p, false);
  fillEll(g, -62, 18, 12, 8, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 62, 18, 12, 8, 'rgba(244, 114, 182, 0.45)');
  mouthHole(g, 'tubaraobebe', p);
  if (p.mouth > 0.35 && (p.gross || 0) < 0.35) {
    g.fillStyle = '#FFFFFF';
    [-22, -7, 8, 22].forEach((tx) => {
      g.beginPath(); g.moveTo(tx - 6, 36); g.lineTo(tx, 46); g.lineTo(tx + 6, 36); g.closePath(); g.fill();
    });
  }
}

function faceCaranguejo(g: CanvasRenderingContext2D, p: AnimalPose) {
  const snap = Math.sin(p.ear * 10) * 0.22 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 92, -16); g.rotate(s * snap);
    fillEll(g, 0, 0, 26, 22, '#DC2626');
    g.restore();
    rr(g, s * 30 - 6, -92, 12, 34, 6); g.fillStyle = '#EF4444'; g.fill();
    fillEll(g, s * 30, -96, 22, 22, '#EF4444');
  });
  fillEll(g, 0, 10, 96, 76, '#EF4444');
  eye(g, -30, -96, 17, p, false); eye(g, 30, -96, 17, p, false);
  fillEll(g, -54, 24, 14, 9, 'rgba(254, 202, 202, 0.55)');
  fillEll(g, 54, 24, 14, 9, 'rgba(254, 202, 202, 0.55)');
  mouthHole(g, 'caranguejo', p);
}

// --- JARDIM ---
function faceAbelha(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = Math.sin(p.ear * 16) * 0.35;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 76, -54); g.rotate(s * (0.35 + flap));
    fillEll(g, s * 20, -10, 32, 20, 'rgba(224,242,254,0.88)');
    g.restore();
    g.strokeStyle = '#78350F'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(s * 24, -82); g.quadraticCurveTo(s * 36, -106, s * 46, -102); g.stroke();
    fillEll(g, s * 46, -102, 7, 7, '#FBBF24');
  });
  fillEll(g, 0, 2, 92, 86, '#FACC15');
  g.save(); ell(g, 0, 2, 92, 86); g.clip();
  rr(g, -100, -76, 200, 24, 6); g.fillStyle = '#451A03'; g.fill();
  g.restore();
  eye(g, -34, -12, 18, p, true); eye(g, 34, -12, 18, p, true);
  fillEll(g, -56, 22, 14, 10, 'rgba(244, 63, 94, 0.45)');
  fillEll(g, 56, 22, 14, 10, 'rgba(244, 63, 94, 0.45)');
  mouthHole(g, 'abelha', p);
}

function faceBorboleta(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = Math.sin(p.ear * 12) * 0.25;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 72, -10); g.rotate(s * flap);
    fillEll(g, s * 32, -22, 42, 34, '#EC4899');
    fillEll(g, s * 28, 22, 32, 26, '#F472B6');
    fillEll(g, s * 34, -22, 14, 14, '#FDE047');
    g.restore();
    g.strokeStyle = '#831843'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(s * 18, -80); g.quadraticCurveTo(s * 30, -108, s * 42, -104); g.stroke();
    fillEll(g, s * 42, -104, 7, 7, '#F472B6');
  });
  fillEll(g, 0, 2, 84, 84, '#FBCFE8');
  eye(g, -32, -12, 18, p, true); eye(g, 32, -12, 18, p, true);
  fillEll(g, -52, 22, 12, 8, 'rgba(236, 72, 153, 0.45)');
  fillEll(g, 52, 22, 12, 8, 'rgba(236, 72, 153, 0.45)');
  mouthHole(g, 'borboleta', p);
}

function faceJoaninha(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => {
    g.strokeStyle = '#1E293B'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(s * 20, -82); g.quadraticCurveTo(s * 32, -106, s * 42, -102); g.stroke();
    fillEll(g, s * 42, -102, 7, 7, '#EF4444');
  });
  fillEll(g, 0, 2, 90, 86, '#EF4444');
  fillEll(g, -58, -42, 12, 12, '#1E293B');
  fillEll(g, 58, -42, 12, 12, '#1E293B');
  fillEll(g, 0, -64, 10, 10, '#1E293B');
  fillEll(g, 0, 12, 66, 62, '#FFE4E6');
  eye(g, -32, -12, 18, p, true); eye(g, 32, -12, 18, p, true);
  mouthHole(g, 'joaninha', p);
}

function faceCaracol(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Swirled shell peeking behind
  fillEll(g, 66, -18, 48, 48, '#F59E0B');
  ell(g, 66, -18, 30, 30); g.strokeStyle = '#B45309'; g.lineWidth = 5; g.stroke();
  // Cute eyestalks
  [-1, 1].forEach((s) => {
    rr(g, s * 34 - 7, -96, 14, 40, 7); g.fillStyle = '#C084FC'; g.fill();
    fillEll(g, s * 34, -98, 22, 22, '#C084FC');
  });
  fillEll(g, 0, 10, 88, 76, '#A855F7');
  eye(g, -34, -98, 17, p, false); eye(g, 34, -98, 17, p, false);
  fillEll(g, -52, 24, 12, 8, 'rgba(244, 114, 182, 0.5)');
  fillEll(g, 52, 24, 12, 8, 'rgba(244, 114, 182, 0.5)');
  mouthHole(g, 'caracol', p);
}

function facePassarinho(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.5;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 92, 36); g.rotate(s * (-0.2 - flap));
    fillEll(g, 0, 0, 26, 15, '#0284C7'); g.restore();
  });
  fillEll(g, 0, -90, 12, 18, '#38BDF8');
  fillEll(g, 0, 0, 86, 84, '#38BDF8');
  fillEll(g, 0, 34, 62, 46, '#E0F2FE');
  eye(g, -32, -14, 18, p, true); eye(g, 32, -14, 18, p, true);
  fillEll(g, -54, 18, 12, 8, 'rgba(244, 114, 182, 0.5)');
  fillEll(g, 54, 18, 12, 8, 'rgba(244, 114, 182, 0.5)');
  const mh = mouthHole(g, 'passarinho', p);
  drawBirdBeak(g, mh, '#FACC15', '#EAB308', 22, 13);
}

// --- AUSTRÁLIA ---
function faceCoala(g: CanvasRenderingContext2D, p: AnimalPose) {
  const ew = Math.sin(p.ear * 9) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 88, -28); g.rotate(s * ew);
    fillEll(g, 0, 0, 38, 38, '#94A3B8');
    fillEll(g, 0, 2, 24, 24, '#F1F5F9');
    g.restore();
  });
  fillEll(g, 0, 2, 92, 84, '#CBD5E1');
  eye(g, -36, -14, 17, p, true); eye(g, 36, -14, 17, p, true);
  // Big signature oval koala nose
  fillEll(g, 0, 16, 17, 24, '#334155');
  fillEll(g, -5, 8, 5, 7, 'rgba(255,255,255,0.35)');
  fillEll(g, -56, 22, 12, 8, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 56, 22, 12, 8, 'rgba(244, 114, 182, 0.45)');
  mouthHole(g, 'coala', p);
}

function faceCanguru(g: CanvasRenderingContext2D, p: AnimalPose) {
  const ew = Math.sin(p.ear * 9) * 0.15 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 50, -76); g.rotate(s * (0.18 + ew));
    rr(g, -15, -62, 30, 74, 15); g.fillStyle = '#D97706'; g.fill();
    rr(g, -8, -50, 16, 52, 8); g.fillStyle = '#FDE68A'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 4, 92, 86, '#F59E0B');
  fillEll(g, 0, 36, 56, 44, '#FEF3C7');
  eye(g, -34, -16, 18, p, true); eye(g, 34, -16, 18, p, true);
  fillEll(g, 0, 18, 13, 10, '#451A03');
  mouthHole(g, 'canguru', p);
}

function faceOrnitorrinco(g: CanvasRenderingContext2D, p: AnimalPose) {
  fillEll(g, 0, 0, 92, 86, '#0D9488');
  fillEll(g, 0, 26, 68, 48, '#2DD4BF');
  eye(g, -34, -16, 18, p, false); eye(g, 34, -16, 18, p, false);
  fillEll(g, -56, 18, 12, 8, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 56, 18, 12, 8, 'rgba(244, 114, 182, 0.45)');
  const mh = mouthHole(g, 'ornitorrinco', p);
  // Broad flat duck-like platypus bill
  drawBirdBeak(g, mh, '#F59E0B', '#D97706', 38, 14);
}

function faceVombate(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => fillEll(g, s * 68, -68, 22, 22, '#78350F'));
  rr(g, -96, -78, 192, 166, 58); g.fillStyle = '#A1623B'; g.fill();
  fillEll(g, 0, 32, 60, 44, '#F5DEC9');
  eye(g, -36, -16, 17, p, false); eye(g, 36, -16, 17, p, false);
  fillEll(g, 0, 18, 18, 14, '#292524');
  mouthHole(g, 'vombate', p);
}

function faceEmu(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Fluffy crazy hairdo
  for (let i = -3; i <= 3; i++) {
    fillEll(g, i * 16, -82 - Math.abs(i) * -2, 14, 24, '#44403C', i * 0.12);
  }
  fillEll(g, 0, 4, 86, 84, '#78716C');
  fillEll(g, 0, 12, 62, 56, '#A8A29E');
  eye(g, -32, -16, 18, p, true); eye(g, 32, -16, 18, p, true);
  const mh = mouthHole(g, 'emu', p);
  drawBirdBeak(g, mh, '#334155', '#1E293B', 24, 13);
}

// --- CIRCO ---
function facePalhaco(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => fillEll(g, s * 72, -72, 28, 28, '#B45309'));
  fillEll(g, 0, 4, 96, 88, '#FCD34D');
  // Little tilted circus party cap
  g.save(); g.translate(0, -86); g.rotate(0.12);
  g.beginPath(); g.moveTo(-26, 8); g.lineTo(0, -48); g.lineTo(26, 8); g.closePath();
  g.fillStyle = '#EF4444'; g.fill();
  fillEll(g, 0, -48, 11, 11, '#38BDF8');
  g.restore();
  fillEll(g, 0, 38, 56, 42, '#FFFBEB');
  eye(g, -36, -16, 18, p, false); eye(g, 36, -16, 18, p, false);
  // Big shiny red clown nose!
  fillEll(g, 0, 14, 18, 18, '#EF4444');
  fillEll(g, -6, 8, 6, 5, 'rgba(255,255,255,0.65)');
  mouthHole(g, 'palhaco', p);
}

function faceFocaCirco(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Colorful circus ball balanced on top!
  g.save(); g.translate(0, -96);
  fillEll(g, 0, 0, 28, 28, '#EF4444');
  fillEll(g, 0, 0, 14, 28, '#FDE047');
  ell(g, 0, 0, 28, 28); g.strokeStyle = '#FFFFFF'; g.lineWidth = 2.5; g.stroke();
  g.restore();
  fillEll(g, 0, 4, 94, 84, '#7DD3FC');
  fillEll(g, 0, 32, 62, 42, '#F0F9FF');
  eye(g, -34, -14, 18, p, true); eye(g, 34, -14, 18, p, true);
  fillEll(g, 0, 16, 13, 10, '#0F172A');
  mouthHole(g, 'focacirco', p);
}

function faceElefanteCirco(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = Math.sin(p.ear * 7) * 0.18 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 82, -10); g.rotate(s * flap);
    fillEll(g, s * 24, 0, 46, 62, '#A78BFA');
    fillEll(g, s * 22, 4, 28, 42, '#FBCFE8');
    g.restore();
  });
  // Gold circus crown feather
  fillEll(g, 0, -90, 18, 24, '#F472B6');
  rr(g, -22, -82, 44, 16, 6); g.fillStyle = '#FBBF24'; g.fill();
  fillEll(g, 0, 0, 90, 86, '#C4B5FD');
  eye(g, -36, -18, 18, p, true); eye(g, 36, -18, 18, p, true);
  mouthHole(g, 'elefantecirco', p);
  const tw = Math.sin(p.ear * 8) * 8;
  g.strokeStyle = '#A78BFA'; g.lineWidth = 24; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, 12); g.quadraticCurveTo(22 + tw, 28, 36 + tw, 6); g.stroke();
}

function faceCoelhoCartola(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Bunny ears peeking from behind magic top hat!
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 34, -78); g.rotate(s * 0.14);
    rr(g, -15, -100, 30, 108, 15); g.fillStyle = '#FFFFFF'; g.fill();
    rr(g, -8, -88, 16, 82, 8); g.fillStyle = '#F9A8D4'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 4, 88, 84, '#FFFFFF');
  // Star bow tie & monocle sparkle
  eye(g, -34, -10, 18, p, true); eye(g, 34, -10, 18, p, true);
  fillEll(g, -54, 24, 13, 9, 'rgba(236, 72, 153, 0.45)');
  fillEll(g, 54, 24, 13, 9, 'rgba(236, 72, 153, 0.45)');
  fillEll(g, 0, 22, 10, 8, '#EC4899');
  mouthHole(g, 'coelhocartola', p);
}

function faceLeaoCirco(g: CanvasRenderingContext2D, p: AnimalPose) {
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    fillEll(g, Math.cos(a) * 88, Math.sin(a) * 86, 30, 30, i % 2 === 0 ? '#EF4444' : '#F59E0B');
  }
  fillEll(g, 0, 2, 84, 80, '#FDE047');
  fillEll(g, 0, 36, 48, 34, '#FEF9C3');
  eye(g, -32, -16, 17, p, false); eye(g, 32, -16, 17, p, false);
  fillEll(g, 0, 18, 12, 9, '#991B1B');
  mouthHole(g, 'leaocirco', p);
}

// --- ESPAÇO ---
function faceAlien(g: CanvasRenderingContext2D, p: AnimalPose) {
  const wob = Math.sin(p.ear * 10) * 0.16 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 36, -80); g.rotate(s * (0.2 + wob));
    g.strokeStyle = '#22C55E'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, 6); g.lineTo(0, -28); g.stroke();
    fillEll(g, 0, -32, 11, 11, '#FDE047');
    g.restore();
  });
  fillEll(g, 0, 0, 94, 86, '#4ADE80');
  // 3 cute alien eyes!
  eye(g, -38, -10, 16, p, false);
  eye(g, 0, -36, 14, p, false);
  eye(g, 38, -10, 16, p, false);
  fillEll(g, -58, 22, 12, 8, 'rgba(34, 211, 238, 0.5)');
  fillEll(g, 58, 22, 12, 8, 'rgba(34, 211, 238, 0.5)');
  mouthHole(g, 'alien', p);
}

function faceAstronauta(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Space helmet bubble around puppy face!
  fillEll(g, 0, -2, 102, 98, 'rgba(186, 230, 253, 0.45)');
  ell(g, 0, -2, 102, 98); g.strokeStyle = '#38BDF8'; g.lineWidth = 5; g.stroke();
  fillEll(g, 0, 4, 80, 76, '#F59E0B');
  fillEll(g, 0, 32, 48, 34, '#FEF3C7');
  eye(g, -30, -14, 16, p, false); eye(g, 30, -14, 16, p, false);
  fillEll(g, 0, 14, 12, 9, '#1E293B');
  mouthHole(g, 'astronauta', p);
  fillEll(g, -54, -46, 22, 8, 'rgba(255,255,255,0.45)', -0.5);
}

function faceFoguete(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => {
    g.beginPath(); g.moveTo(s * 76, 10); g.lineTo(s * 108, 66); g.lineTo(s * 74, 66); g.closePath();
    g.fillStyle = '#38BDF8'; g.fill();
  });
  g.beginPath(); g.moveTo(-48, -68); g.quadraticCurveTo(0, -118, 48, -68); g.closePath();
  g.fillStyle = '#EF4444'; g.fill();
  rr(g, -82, -74, 164, 158, 56); g.fillStyle = '#F8FAFC'; g.fill();
  rr(g, -56, -42, 112, 54, 26); g.fillStyle = '#0F172A'; g.fill();
  eye(g, -30, -15, 16, p, false); eye(g, 30, -15, 16, p, false);
  mouthHole(g, 'foguete', p);
}

function faceCometa(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 58, -70); g.rotate(s * 0.2);
    g.beginPath(); g.moveTo(-22, 22); g.lineTo(0, -48); g.lineTo(22, 22); g.closePath();
    g.fillStyle = '#A855F7'; g.fill();
    g.beginPath(); g.moveTo(-10, 14); g.lineTo(0, -26); g.lineTo(10, 14); g.closePath();
    g.fillStyle = '#FDE047'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 2, 92, 86, '#C084FC');
  starPath(g, 0, -44, 14, 0.2); g.fillStyle = '#FDE047'; g.fill();
  eye(g, -34, -12, 18, p, true); eye(g, 34, -12, 18, p, true);
  fillEll(g, -54, 20, 12, 8, 'rgba(244, 114, 182, 0.5)');
  fillEll(g, 54, 20, 12, 8, 'rgba(244, 114, 182, 0.5)');
  mouthHole(g, 'cometa', p);
}

function faceMonstrinhoLua(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => {
    g.beginPath(); g.moveTo(s * 42, -74); g.lineTo(s * 62, -110); g.lineTo(s * 72, -68); g.closePath();
    g.fillStyle = '#FDE047'; g.fill();
  });
  fillEll(g, 0, 4, 96, 86, '#F472B6');
  fillEll(g, -56, -42, 14, 10, '#EC4899');
  fillEll(g, 56, -38, 12, 12, '#EC4899');
  eye(g, -34, -14, 19, p, true); eye(g, 34, -14, 19, p, true);
  mouthHole(g, 'monstrinholua', p);
}

// --- DINOSSAUROS ---
function faceTrex(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-28, 0, 28].forEach((cx, i) => {
    g.beginPath(); g.moveTo(cx - 14, -76); g.lineTo(cx, i === 1 ? -108 : -96); g.lineTo(cx + 14, -76); g.closePath();
    g.fillStyle = '#84CC16'; g.fill();
  });
  fillEll(g, 0, 2, 98, 86, '#22C55E');
  fillEll(g, 0, 38, 74, 46, '#BBF7D0');
  eye(g, -36, -16, 18, p, false); eye(g, 36, -16, 18, p, false);
  fillEll(g, -58, 18, 12, 8, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 58, 18, 12, 8, 'rgba(244, 114, 182, 0.45)');
  mouthHole(g, 'trex', p);
  if (p.mouth > 0.35 && (p.gross || 0) < 0.35) {
    g.fillStyle = '#FFFFFF';
    [-22, -6, 10, 24].forEach((tx) => {
      g.beginPath(); g.moveTo(tx - 6, 36); g.lineTo(tx, 46); g.lineTo(tx + 6, 36); g.closePath(); g.fill();
    });
  }
}

function faceTriceratops(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Scalloped dino frill behind head
  for (let i = -3; i <= 3; i++) {
    fillEll(g, i * 26, -54 + Math.abs(i) * 8, 22, 24, '#0284C7');
  }
  fillEll(g, 0, 4, 92, 84, '#38BDF8');
  // 3 cute creamy horns
  [-48, 0, 48].forEach((hx, i) => {
    g.beginPath(); g.moveTo(hx - 10, i === 1 ? 16 : -44); g.lineTo(hx, i === 1 ? -14 : -84); g.lineTo(hx + 10, i === 1 ? 16 : -44); g.closePath();
    g.fillStyle = '#FEF9C3'; g.fill();
  });
  eye(g, -36, -12, 17, p, true); eye(g, 36, -12, 17, p, true);
  mouthHole(g, 'triceratops', p);
}

function faceBraquio(g: CanvasRenderingContext2D, p: AnimalPose) {
  fillEll(g, 0, 2, 90, 88, '#A855F7');
  fillEll(g, -46, -42, 14, 12, '#C084FC');
  fillEll(g, 50, -34, 16, 12, '#C084FC');
  fillEll(g, 0, 38, 66, 42, '#F3E8FF');
  eye(g, -34, -14, 18, p, true); eye(g, 34, -14, 18, p, true);
  fillEll(g, -54, 18, 12, 8, 'rgba(244, 114, 182, 0.45)');
  fillEll(g, 54, 18, 12, 8, 'rgba(244, 114, 182, 0.45)');
  mouthHole(g, 'braquio', p);
}

function faceEstego(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-38, 0, 38].forEach((px, i) => {
    g.beginPath(); g.moveTo(px - 18, -68); g.lineTo(px, i === 1 ? -112 : -98); g.lineTo(px + 18, -68); g.closePath();
    g.fillStyle = '#EF4444'; g.fill();
  });
  fillEll(g, 0, 4, 94, 84, '#F59E0B');
  fillEll(g, 0, 34, 66, 42, '#FEF3C7');
  eye(g, -34, -14, 18, p, false); eye(g, 34, -14, 18, p, false);
  mouthHole(g, 'estego', p);
}

function facePterodactilo(g: CanvasRenderingContext2D, p: AnimalPose) {
  const flap = (p.wing || 0) * 0.45;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 96, 40); g.rotate(s * (-0.25 - flap));
    g.beginPath(); g.moveTo(0, -14); g.lineTo(s * 42, 0); g.lineTo(s * 24, 28); g.closePath();
    g.fillStyle = '#E11D48'; g.fill(); g.restore();
  });
  g.beginPath(); g.moveTo(-16, -72); g.lineTo(0, -112); g.lineTo(18, -72); g.closePath();
  g.fillStyle = '#E11D48'; g.fill();
  fillEll(g, 0, 2, 88, 84, '#FB7185');
  eye(g, -32, -16, 17, p, false); eye(g, 32, -16, 17, p, false);
  const mh = mouthHole(g, 'pterodactilo', p);
  drawBirdBeak(g, mh, '#FACC15', '#EAB308', 28, 14);
}

// --- REINO DOS DOCES ---
function faceUrsoGoma(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => fillEll(g, s * 68, -70, 28, 28, '#EC4899'));
  fillEll(g, 0, 2, 96, 88, '#F472B6');
  fillEll(g, -34, -42, 18, 8, 'rgba(255,255,255,0.45)', -0.35);
  fillEll(g, 0, 36, 52, 38, '#FBCFE8');
  eye(g, -34, -14, 18, p, true); eye(g, 34, -14, 18, p, true);
  fillEll(g, 0, 18, 14, 11, '#BE185D');
  mouthHole(g, 'ursogoma', p);
}

function faceGatoCupcake(g: CanvasRenderingContext2D, p: AnimalPose) {
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 60, -68); g.rotate(s * 0.2);
    g.beginPath(); g.moveTo(-22, 22); g.lineTo(0, -48); g.lineTo(22, 22); g.closePath();
    g.fillStyle = '#38BDF8'; g.fill();
    g.beginPath(); g.moveTo(-11, 14); g.lineTo(0, -24); g.lineTo(11, 14); g.closePath();
    g.fillStyle = '#F9A8D4'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 4, 92, 86, '#7DD3FC');
  // Pink frosting & sprinkles on top!
  fillEll(g, 0, -62, 62, 24, '#F472B6');
  fillEll(g, 0, -84, 12, 12, '#EF4444'); // Cherry!
  eye(g, -36, -10, 18, p, true); eye(g, 36, -10, 18, p, true);
  mouthHole(g, 'gatocupcake', p);
}

function faceCoelhoDoces(g: CanvasRenderingContext2D, p: AnimalPose) {
  const bounce = Math.sin(p.ear * 10) * 0.14 * p.ear;
  [-1, 1].forEach((s) => {
    g.save(); g.translate(s * 34, -76); g.rotate(s * (0.1 + bounce));
    rr(g, -16, -106, 32, 118, 16); g.fillStyle = '#92400E'; g.fill();
    rr(g, -8, -94, 16, 92, 8); g.fillStyle = '#FDE68A'; g.fill();
    g.restore();
  });
  fillEll(g, 0, 2, 90, 86, '#B45309');
  fillEll(g, 0, 32, 58, 42, '#FDE68A');
  eye(g, -34, -10, 18, p, true); eye(g, 34, -10, 18, p, true);
  fillEll(g, 0, 20, 11, 8, '#F472B6');
  mouthHole(g, 'coelhodoces', p);
}

function faceSapoPudim(g: CanvasRenderingContext2D, p: AnimalPose) {
  const hop = Math.sin(p.ear * 10) * 4 * p.ear;
  fillEll(g, -44, -62 + hop, 32, 32, '#FBBF24');
  fillEll(g, 44, -62 + hop, 32, 32, '#FBBF24');
  fillEll(g, 0, 10, 100, 76, '#FDE047');
  // Caramel sauce drip on top!
  fillEll(g, 0, -48, 58, 18, '#B45309');
  eye(g, -44, -62 + hop, 22, p, false);
  eye(g, 44, -62 + hop, 22, p, false);
  fillEll(g, -64, 22, 16, 10, 'rgba(244, 63, 94, 0.5)');
  fillEll(g, 64, 22, 16, 10, 'rgba(244, 63, 94, 0.5)');
  mouthHole(g, 'sapopudim', p);
}

function faceNuvemDoce(g: CanvasRenderingContext2D, p: AnimalPose) {
  // Fluffy cotton-candy cloud sheep wool puffs!
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    fillEll(g, Math.cos(a) * 82, Math.sin(a) * 78, 30, 30, i % 2 === 0 ? '#FFFFFF' : '#FBCFE8');
  }
  fillEll(g, 0, 4, 78, 74, '#F3E8FF');
  eye(g, -32, -12, 18, p, true); eye(g, 32, -12, 18, p, true);
  fillEll(g, -52, 20, 13, 9, 'rgba(236, 72, 153, 0.45)');
  fillEll(g, 52, 20, 13, 9, 'rgba(236, 72, 153, 0.45)');
  fillEll(g, 0, 18, 10, 8, '#A855F7');
  mouthHole(g, 'nuvemdoce', p);
}

export const FACE_FNS: Record<string, (g: CanvasRenderingContext2D, p: AnimalPose) => void> = {
  // Pantanal
  capivara: faceCapivara, tuiuiu: faceTuiuiu, onca: faceOnca, jacare: faceJacare, tamandua: faceTamandua,
  // Amazônia
  arara: faceArara, boto: faceBoto, preguica: facePreguica, tucano: faceTucano, mico: faceMico,
  // Cerrado
  loboguara: faceLoboGuara, tatu: faceTatu, sagui: faceSagui, quati: faceQuati, papagaio: facePapagaio,
  // Fazenda
  gato: faceGato, cachorro: faceCachorro, coelho: faceCoelho, vaca: faceVaca, galinha: faceGalinha,
  // Floresta
  raposa: faceRaposa, urso: faceUrso, sapo: faceSapo, esquilo: faceEsquilo, macaco: faceMacaco,
  // Mar
  baleia: faceBaleia, tartaruga: faceTartaruga, polvo: facePolvo, golfinho: faceGolfinho, cavalomarinho: faceCavaloMarinho,
  // Savana
  leao: faceLeao, elefante: faceElefante, girafa: faceGirafa, hipopotamo: faceHipopotamo, zebra: faceZebra,
  // Halloween
  fantasminha: faceFantasminha, morcego: faceMorcego, gatopreto: faceGatoPreto, abobora: faceAbobora, mumia: faceMumia,
  // Robôs
  roborex: faceRoborex, mechagato: faceMechaGato, aerobot: faceAerobot, robocao: faceRobocao, astrobot: faceAstrobot,
  // Polo Norte
  pinguim: facePinguim, ursopolar: faceUrsoPolar, foca: faceFoca, rena: faceRena, raposaneve: faceRaposaNeve,
  // Deserto
  camelo: faceCamelo, suricato: faceSuricato, feneco: faceFeneco, cobra: faceCobra, escorpiao: faceEscorpiao,
  // Aquário
  peixepalhaco: facePeixePalhaco, aguaviva: faceAguaViva, estrela: faceEstrela, tubaraobebe: faceTubaraoBebe, caranguejo: faceCaranguejo,
  // Jardim
  abelha: faceAbelha, borboleta: faceBorboleta, joaninha: faceJoaninha, caracol: faceCaracol, passarinho: facePassarinho,
  // Austrália
  coala: faceCoala, canguru: faceCanguru, ornitorrinco: faceOrnitorrinco, vombate: faceVombate, emu: faceEmu,
  // Circo
  palhaco: facePalhaco, focacirco: faceFocaCirco, elefantecirco: faceElefanteCirco, coelhocartola: faceCoelhoCartola, leaocirco: faceLeaoCirco,
  // Espaço
  alien: faceAlien, astronauta: faceAstronauta, foguete: faceFoguete, cometa: faceCometa, monstrinholua: faceMonstrinhoLua,
  // Dinossauros
  trex: faceTrex, triceratops: faceTriceratops, braquio: faceBraquio, estego: faceEstego, pterodactilo: facePterodactilo,
  // Reino dos Doces
  ursogoma: faceUrsoGoma, gatocupcake: faceGatoCupcake, coelhodoces: faceCoelhoDoces, sapopudim: faceSapoPudim, nuvemdoce: faceNuvemDoce,
};

// ==========================================
// WORLD-SPACE REACTION & MODE OVERLAYS
// ==========================================

export function drawReactionOverlays(
  g: CanvasRenderingContext2D,
  p: AnimalPose,
  box: BoxLayout,
  a: AnimalDef,
  t: number
) {
  if (p.pop <= 0.25) return;

  // 1. Growing round tummy bulging over front crate rim!
  if ((p.belly || 0) > 0.08) {
    const scaleB = p.belly * p.pop;
    const rx = box.w * 0.35 * (0.55 + 0.55 * scaleB);
    const ry = box.h * 0.34 * (0.45 + 0.65 * scaleB);
    const by = box.frontTop + 14 + ry * 0.25;
    g.save();
    g.translate(box.cx, by);
    // Cute round belly bulge with white sticker rim & soft highlight
    fillEll(g, 0, 0, rx + 5, ry + 5, '#FFFFFF');
    fillEll(g, 0, 0, rx, ry, a.color);
    fillEll(g, 0, 4, rx * 0.68, ry * 0.66, 'rgba(255, 250, 240, 0.72)');
    fillEll(g, -rx * 0.25, -ry * 0.25, rx * 0.18, ry * 0.14, 'rgba(255,255,255,0.45)', -0.35);
    g.restore();
  }

  // 2. Baby bib on crate front (Bebê Mamadeira mode)
  if ((p.baby || 0) > 0.4) {
    g.save();
    g.translate(box.cx, box.frontTop + 26);
    g.scale(p.pop, p.pop);
    g.beginPath();
    g.moveTo(-34, -10);
    g.quadraticCurveTo(0, 4, 34, -10);
    g.quadraticCurveTo(38, 34, 0, 40);
    g.quadraticCurveTo(-38, 34, -34, -10);
    g.closePath();
    g.fillStyle = '#FFFDF6';
    g.fill();
    g.strokeStyle = '#7DD3FC';
    g.lineWidth = 4;
    g.stroke();
    starPath(g, 0, 16, 11, 0);
    g.fillStyle = '#FBBF24';
    g.fill();
    g.restore();
  }

  // 3. Striped birthday party hat above head (Aniversário mode)
  if ((p.partyHat || 0) > 0.4) {
    g.save();
    g.translate(box.cx + 12 * box.fs, box.faceY + p.bob - 98 * box.fs * p.pop);
    g.rotate(0.18 + (p.tilt || 0));
    g.scale(box.fs * p.pop, box.fs * p.pop);
    g.beginPath();
    g.moveTo(-34, 16);
    g.lineTo(0, -68);
    g.lineTo(34, 16);
    g.closePath();
    g.fillStyle = '#FF5D8F';
    g.fill();
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 5;
    g.stroke();
    // Diagonal party stripes clipped inside cone
    g.save();
    g.clip();
    g.strokeStyle = '#FDE047';
    g.lineWidth = 10;
    g.beginPath(); g.moveTo(-40, -10); g.lineTo(40, -28); g.stroke();
    g.beginPath(); g.moveTo(-40, -38); g.lineTo(40, -56); g.stroke();
    g.restore();
    fillEll(g, 0, -70, 13, 13, '#38BDF8');
    g.restore();
  }

  // 4. Floating Zzz symbols when sleeping with full belly
  if ((p.sleep || 0) > 0.5) {
    g.save();
    g.font = '800 28px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (let z = 0; z < 3; z++) {
      const cyc = ((t * 0.45 + z * 0.33) % 1);
      const zx = box.cx + 46 * box.fs + cyc * 24 + Math.sin(t * 2 + z) * 6;
      const zy = box.faceY - 76 * box.fs - cyc * 54;
      g.globalAlpha = cyc < 0.7 ? 1 : 1 - (cyc - 0.7) / 0.3;
      const sc = 0.75 + cyc * 0.45;
      g.save();
      g.translate(zx, zy);
      g.scale(sc, sc);
      g.lineWidth = 5;
      g.strokeStyle = '#FFFFFF';
      g.strokeText('Z', 0, 0);
      g.fillStyle = '#6366F1';
      g.fillText('Z', 0, 0);
      g.restore();
    }
    g.restore();
  }

  // 5. Fome Grande countdown counter pill badge above crate
  if (p.countBadge && p.pop > 0.85) {
    const rem = Math.max(0, p.countBadge.total - p.countBadge.done);
    const bx = box.cx - box.w * 0.34;
    const by = box.frontTop - box.depth - 34;
    g.save();
    g.translate(bx, by);
    rr(g, -26, -18, 52, 34, 14);
    g.fillStyle = rem === 0 ? '#22C55E' : '#EF4444';
    g.fill();
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 3;
    g.stroke();
    g.font = '800 17px "Baloo 2", sans-serif';
    g.fillStyle = '#FFFFFF';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(rem === 0 ? 'OK!' : `${rem}x`, 0, 1);
    g.restore();
  }

  // 6. Quiz question badge (?)
  if (p.quizQuestion && p.pop > 0.85) {
    const bx = box.cx + box.w * 0.36;
    const by = box.frontTop - box.depth - 44 + Math.sin(t * 5 + box.i) * 5;
    g.save();
    g.translate(bx, by);
    rr(g, -28, -28, 56, 56, 18);
    g.fillStyle = '#F59E0B';
    g.fill();
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 4;
    g.stroke();
    g.font = '800 32px "Baloo 2", sans-serif';
    g.fillStyle = '#FFFFFF';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('?', 0, 2);
    g.restore();
  }
}
