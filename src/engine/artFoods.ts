import { ell, fillEll, mkCanvas, rr, starPath, stickerize } from './artPrimitives';

// ==========================================
// ORIGINAL 30 FOODS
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
  rr(g, -26, -34, 52, 16, 8); g.fillStyle = '#92400E'; g.fill();
  g.fillStyle = '#FEF08A';
  rr(g, -26, -18, 52, 14, 6); g.fill();
  fillEll(g, -14, -4, 7, 14, '#FEF08A');
  fillEll(g, 12, -2, 6, 11, '#FEF08A');
  rr(g, -18, 8, 36, 20, 6); g.fillStyle = '#FFFBEB'; g.fill();
  fillEll(g, 0, 18, 6, 6, '#F59E0B');
  g.restore();
}

function drawLibelula(g: CanvasRenderingContext2D, frame: number) {
  const fl = Math.sin((frame / 8) * Math.PI * 2) * 0.35;
  g.save(); g.rotate(-0.15);
  [-1, 1].forEach((s) => {
    g.save(); g.translate(-4, -4); g.rotate(s * (0.45 + fl));
    fillEll(g, 0, -26 * s, 12, 28, 'rgba(186,230,253,.88)'); g.restore();
    g.save(); g.translate(10, -2); g.rotate(s * (0.75 - fl));
    fillEll(g, 0, -22 * s, 9, 22, 'rgba(125,211,252,.82)'); g.restore();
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
  g.beginPath(); g.moveTo(-32, -6); g.quadraticCurveTo(0, -40, 32, -6); g.quadraticCurveTo(0, 4, -32, -6); g.closePath();
  g.fillStyle = '#78350F'; g.fill();
  rr(g, -4, -44, 8, 16, 4); g.fillStyle = '#78350F'; g.fill();
  g.restore();
}

function drawBanana(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.2);
  g.beginPath();
  g.moveTo(-40, -18); g.quadraticCurveTo(-4, 48, 44, -14); g.quadraticCurveTo(10, 12, -40, -18); g.closePath();
  g.fillStyle = '#FACC15'; g.fill();
  g.beginPath();
  g.moveTo(-38, -20); g.quadraticCurveTo(-2, 32, 42, -16); g.quadraticCurveTo(4, 18, -38, -20); g.closePath();
  g.fillStyle = '#FEF08A'; g.fill();
  fillEll(g, 42, -16, 6, 4, '#78350F', 0.4);
  fillEll(g, -40, -18, 5, 4, '#78350F', -0.4);
  g.restore();
}

function drawCamarao(g: CanvasRenderingContext2D, frame: number) {
  const wag = Math.sin((frame / 8) * Math.PI * 2) * 0.14;
  g.save(); g.rotate(wag);
  [[-10, -18, 18], [8, -14, 16], [24, -4, 14], [32, 12, 12]].forEach(([x, y, r]) => fillEll(g, x, y, r, r * 0.85, '#FF785A'));
  fillEll(g, -22, -10, 20, 16, '#FF6040');
  g.beginPath(); g.moveTo(30, 14); g.lineTo(48, 28); g.lineTo(26, 32); g.closePath(); g.fillStyle = '#FB923C'; g.fill();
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

function drawBala(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.32);
  g.beginPath(); g.moveTo(-24, 0); g.lineTo(-48, -18); g.lineTo(-44, 18); g.closePath();
  g.fillStyle = '#A855F7'; g.fill();
  g.beginPath(); g.moveTo(24, 0); g.lineTo(48, -18); g.lineTo(44, 18); g.closePath();
  g.fillStyle = '#A855F7'; g.fill();
  fillEll(g, 0, 0, 28, 22, '#EC4899');
  g.strokeStyle = '#FEF08A'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-10, -18); g.lineTo(-10, 18); g.stroke();
  g.beginPath(); g.moveTo(10, -18); g.lineTo(10, 18); g.stroke();
  fillEll(g, -8, -8, 10, 4, 'rgba(255,255,255,0.55)', -0.2);
  g.restore();
}

function drawCupcake(g: CanvasRenderingContext2D) {
  g.save();
  g.beginPath(); g.moveTo(-28, 6); g.lineTo(28, 6); g.lineTo(20, 40); g.lineTo(-20, 40); g.closePath();
  g.fillStyle = '#7E22CE'; g.fill();
  g.strokeStyle = '#A855F7'; g.lineWidth = 3;
  [-10, 0, 10].forEach((lx) => {
    g.beginPath(); g.moveTo(lx, 8); g.lineTo(lx * 0.7, 38); g.stroke();
  });
  fillEll(g, 0, 0, 32, 16, '#FB923C');
  fillEll(g, 0, -14, 24, 14, '#F97316');
  fillEll(g, 0, -26, 12, 11, '#FDBA74');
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
  fillEll(g, 0, -8, 24, 10, '#F59E0B');
  fillEll(g, -14, -4, 5, 11, 'rgba(255,255,255,0.55)', 0.25);
  g.restore();
}

function drawPocao(g: CanvasRenderingContext2D, frame: number) {
  const ph = (frame / 8) * Math.PI * 2;
  g.save();
  rr(g, -9, -46, 18, 16, 4); g.fillStyle = '#D97706'; g.fill();
  rr(g, -14, -32, 28, 12, 5); g.fillStyle = '#E0F2FE'; g.fill();
  fillEll(g, 0, 12, 32, 30, 'rgba(186, 230, 253, 0.45)');
  g.save(); ell(g, 0, 12, 27, 25); g.clip();
  g.fillStyle = '#84CC16';
  g.fillRect(-30, 4 + Math.sin(ph) * 4, 60, 40);
  fillEll(g, -10, 16 + Math.cos(ph) * 4, 5, 5, '#D9F99D');
  fillEll(g, 10, 10 + Math.sin(ph + 1) * 5, 6, 6, '#ECFCCB');
  g.restore();
  ell(g, 0, 12, 32, 30); g.strokeStyle = '#BAE6FD'; g.lineWidth = 3; g.stroke();
  fillEll(g, 8, -42 + Math.sin(ph) * 5, 6, 6, '#A3E635');
  g.restore();
}

function drawParafuso(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.35);
  rr(g, -12, -4, 24, 46, 6); g.fillStyle = '#94A3B8'; g.fill();
  g.strokeStyle = '#475569'; g.lineWidth = 3;
  [6, 16, 26, 36].forEach((ty) => {
    g.beginPath(); g.moveTo(-12, ty); g.lineTo(12, ty + 4); g.stroke();
  });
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

// ==========================================
// 62 NEW BIOME & SPECIAL MODE FOODS
// ==========================================

function drawColorFish(c1: string, c2: string) {
  return (g: CanvasRenderingContext2D, frame: number) => {
    const wag = Math.sin((frame / 8) * Math.PI * 2) * 0.14;
    g.save(); g.rotate(wag - 0.08);
    g.beginPath(); g.moveTo(28, 0); g.lineTo(54, -20); g.quadraticCurveTo(46, 0, 54, 20); g.closePath();
    g.fillStyle = c2; g.fill();
    fillEll(g, -4, 0, 38, 22, c1);
    g.beginPath(); g.moveTo(-6, -20); g.quadraticCurveTo(6, -34, 16, -20); g.closePath();
    g.fillStyle = c2; g.fill();
    fillEll(g, -26, -5, 6, 6, '#FFFFFF');
    fillEll(g, -27, -5, 3.2, 3.2, '#1E293B');
    g.restore();
  };
}

function drawAguape(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 8, 38, 24, '#22C55E');
  g.beginPath(); g.moveTo(0, 8); g.lineTo(36, -6); g.lineTo(38, 14); g.closePath();
  g.fillStyle = '#86EFAC'; g.fill();
  // Blooming lotus flower on lily pad
  fillEll(g, -10, -10, 12, 16, '#F472B6', -0.3);
  fillEll(g, 10, -10, 12, 16, '#F472B6', 0.3);
  fillEll(g, 0, -16, 12, 18, '#F9A8D4');
  fillEll(g, 0, -12, 6, 6, '#FDE047');
}

function drawFormiga(g: CanvasRenderingContext2D, frame: number) {
  const bob = Math.sin((frame / 8) * Math.PI * 2) * 4;
  g.save(); g.translate(0, bob);
  g.strokeStyle = '#9F1239'; g.lineWidth = 3.5; g.lineCap = 'round';
  [-14, 0, 16].forEach((lx) => {
    g.beginPath(); g.moveTo(lx, 6); g.lineTo(lx - 8, 22); g.stroke();
    g.beginPath(); g.moveTo(lx, 6); g.lineTo(lx + 8, 22); g.stroke();
  });
  fillEll(g, 20, 2, 16, 13, '#F43F5E');
  fillEll(g, 0, 0, 11, 10, '#E11D48');
  fillEll(g, -18, -4, 13, 12, '#FB7185');
  fillEll(g, -23, -8, 4, 4, '#FFFFFF'); fillEll(g, -24, -8, 2, 2, '#1E293B');
  g.restore();
}

function drawCastanha(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.2);
  g.beginPath(); g.moveTo(-26, 20); g.quadraticCurveTo(-30, -26, 0, -36); g.quadraticCurveTo(30, -26, 26, 20); g.quadraticCurveTo(0, 38, -26, 20); g.closePath();
  g.fillStyle = '#B45309'; g.fill();
  fillEll(g, 0, 16, 18, 12, '#FEF3C7');
  fillEll(g, -8, -14, 7, 10, 'rgba(255,255,255,0.35)', -0.3);
  g.restore();
}

function drawEmbauba(g: CanvasRenderingContext2D) {
  g.save();
  for (let i = -2; i <= 2; i++) {
    g.save(); g.rotate(i * 0.42);
    fillEll(g, 0, -22, 11, 28, i % 2 === 0 ? '#22C55E' : '#4ADE80');
    g.restore();
  }
  rr(g, -3, 6, 6, 30, 3); g.fillStyle = '#15803D'; g.fill();
  g.restore();
}

function drawAcai(g: CanvasRenderingContext2D) {
  // Purple acai bowl with banana & granola
  g.beginPath(); g.arc(0, 6, 38, 0, Math.PI); g.closePath();
  g.fillStyle = '#F97316'; g.fill();
  fillEll(g, 0, 6, 38, 14, '#7E22CE');
  fillEll(g, -14, 2, 10, 7, '#FDE047');
  fillEll(g, 12, 4, 9, 6, '#FDE047');
  fillEll(g, 0, -4, 9, 9, '#EF4444');
}

function drawCupuacu(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.25);
  fillEll(g, 0, 2, 34, 26, '#D97706');
  fillEll(g, -10, -8, 12, 7, '#FDE68A', -0.3);
  rr(g, -38, -4, 12, 8, 4); g.fillStyle = '#78350F'; g.fill();
  g.restore();
}

function drawLobeira(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 4, 32, 32, '#84CC16');
  fillEll(g, -10, -8, 8, 8, 'rgba(255,255,255,0.4)');
  fillEll(g, 0, -28, 16, 9, '#15803D');
  rr(g, -3, -38, 6, 12, 3); g.fillStyle = '#78350F'; g.fill();
}

function drawPequi(g: CanvasRenderingContext2D) {
  fillEll(g, -10, 4, 22, 24, '#22C55E');
  fillEll(g, 12, 6, 22, 24, '#4ADE80');
  fillEll(g, 12, 6, 12, 12, '#FACC15');
}

function drawManga(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.28);
  const grad = g.createLinearGradient(-24, -30, 24, 30);
  grad.addColorStop(0, '#EF4444'); grad.addColorStop(0.5, '#F97316'); grad.addColorStop(1, '#FACC15');
  fillEll(g, 0, 4, 26, 36, grad);
  fillEll(g, 12, -30, 12, 6, '#22C55E', -0.4);
  g.restore();
}

function drawGoiaba(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 4, 32, 32, '#4ADE80');
  fillEll(g, 4, 6, 20, 20, '#FB7185');
  [[-2, 4], [8, 8], [2, 14]].forEach(([x, y]) => fillEll(g, x, y, 2.5, 2.5, '#FEF08A'));
}

function drawMilho(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.25);
  fillEll(g, 0, 0, 18, 38, '#FACC15');
  g.strokeStyle = '#CA8A04'; g.lineWidth = 2;
  [-18, -6, 6, 18].forEach((y) => {
    g.beginPath(); g.moveTo(-14, y); g.lineTo(14, y); g.stroke();
  });
  fillEll(g, -16, 18, 12, 24, '#22C55E', -0.4);
  fillEll(g, 16, 18, 12, 24, '#16A34A', 0.4);
  g.restore();
}

function drawLula(g: CanvasRenderingContext2D, frame: number) {
  const bob = Math.sin((frame / 8) * Math.PI * 2) * 4;
  g.save(); g.translate(0, bob);
  [-14, 0, 14].forEach((tx) => {
    rr(g, tx - 4, 10, 8, 26, 4); g.fillStyle = '#F472B6'; g.fill();
  });
  g.beginPath(); g.moveTo(-22, 12); g.lineTo(0, -34); g.lineTo(22, 12); g.closePath();
  g.fillStyle = '#F9A8D4'; g.fill();
  fillEll(g, -8, -4, 4.5, 4.5, '#1E293B'); fillEll(g, 8, -4, 4.5, 4.5, '#1E293B');
  g.restore();
}

function drawBiscoito(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 0, 32, 32, '#D97706');
  [[-12, -10], [10, -8], [-8, 12], [12, 10], [0, 0]].forEach(([x, y]) => fillEll(g, x, y, 5, 5, '#451A03'));
}

function drawMirtilo(g: CanvasRenderingContext2D) {
  fillEll(g, -14, 10, 18, 18, '#4F46E5');
  fillEll(g, 14, 12, 17, 17, '#6366F1');
  fillEll(g, 0, -10, 18, 18, '#4338CA');
  fillEll(g, 14, -22, 12, 6, '#22C55E', -0.4);
}

function drawTamara(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.3);
  fillEll(g, -10, 0, 20, 14, '#92400E');
  fillEll(g, 12, 10, 19, 13, '#B45309');
  fillEll(g, -14, -5, 6, 3, 'rgba(255,255,255,0.35)');
  g.restore();
}

function drawBesouro(g: CanvasRenderingContext2D, frame: number) {
  const wiggle = Math.sin((frame / 8) * Math.PI * 2) * 0.14;
  g.save(); g.rotate(wiggle);
  fillEll(g, 0, 4, 24, 30, '#10B981');
  fillEll(g, 0, -24, 14, 12, '#047857');
  g.strokeStyle = '#065F46'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(0, -14); g.lineTo(0, 32); g.stroke();
  fillEll(g, -8, -2, 6, 12, 'rgba(255,255,255,0.4)', -0.2);
  g.restore();
}

function drawUva(g: CanvasRenderingContext2D) {
  rr(g, -3, -38, 6, 16, 3); g.fillStyle = '#78350F'; g.fill();
  [[-16, -12], [0, -14], [16, -12], [-10, 4], [10, 4], [0, 20]].forEach(([x, y]) => {
    fillEll(g, x, y, 13, 13, '#9333EA');
    fillEll(g, x - 4, y - 4, 4, 4, 'rgba(255,255,255,0.4)');
  });
}

function drawOvo(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 4, 26, 34, '#FEF3C7');
  fillEll(g, -8, -8, 7, 12, 'rgba(255,255,255,0.65)', -0.25);
}

function drawCacto(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 4, 28, 32, '#EC4899');
  fillEll(g, -10, -8, 6, 10, 'rgba(255,255,255,0.45)', -0.3);
  [[-8, 6], [8, 2], [0, 18]].forEach(([x, y]) => fillEll(g, x, y, 3, 3, '#FEF08A'));
}

function drawEstrelinha(g: CanvasRenderingContext2D) {
  starPath(g, 0, 0, 36, 0.15); g.fillStyle = '#FACC15'; g.fill();
  fillEll(g, -8, -4, 4, 4, '#33221A'); fillEll(g, 8, -4, 4, 4, '#33221A');
  fillEll(g, 0, 4, 5, 4, '#F472B6');
}

function drawOstra(g: CanvasRenderingContext2D) {
  fillEll(g, 0, -8, 34, 20, '#F472B6');
  fillEll(g, 0, 12, 34, 20, '#EC4899');
  fillEll(g, 0, 2, 13, 13, '#FFFFFF');
  fillEll(g, -4, -2, 4, 4, '#E0F2FE');
}

function drawMexilhao(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.2);
  fillEll(g, 0, 0, 22, 34, '#334155');
  fillEll(g, -6, -8, 8, 16, '#64748B', -0.2);
  g.restore();
}

function drawNectar(g: CanvasRenderingContext2D, frame: number) {
  const bob = Math.sin((frame / 8) * Math.PI * 2) * 3;
  g.save(); g.translate(0, bob);
  g.beginPath(); g.moveTo(0, -36); g.quadraticCurveTo(32, 6, 0, 34); g.quadraticCurveTo(-32, 6, 0, -36); g.closePath();
  g.fillStyle = '#FBBF24'; g.fill();
  fillEll(g, -8, 6, 6, 12, 'rgba(255,255,255,0.55)', -0.2);
  g.restore();
}

function drawFlor(g: CanvasRenderingContext2D) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    fillEll(g, Math.cos(a) * 18, Math.sin(a) * 18, 14, 14, '#F472B6');
  }
  fillEll(g, 0, 0, 14, 14, '#FDE047');
}

function drawOrvalho(g: CanvasRenderingContext2D, frame: number) {
  const bob = Math.sin((frame / 8) * Math.PI * 2) * 3;
  g.save(); g.translate(0, bob);
  g.beginPath(); g.moveTo(0, -34); g.quadraticCurveTo(30, 8, 0, 34); g.quadraticCurveTo(-30, 8, 0, -34); g.closePath();
  g.fillStyle = '#38BDF8'; g.fill();
  fillEll(g, -8, 8, 6, 11, '#E0F2FE', -0.2);
  g.restore();
}

function drawAlface(g: CanvasRenderingContext2D) {
  fillEll(g, -12, 0, 22, 26, '#22C55E', -0.3);
  fillEll(g, 12, 0, 22, 26, '#4ADE80', 0.3);
  fillEll(g, 0, 6, 22, 22, '#86EFAC');
}

function drawSemente(g: CanvasRenderingContext2D) {
  [[-14, 8], [12, 10], [0, -12]].forEach(([x, y]) => {
    fillEll(g, x, y, 11, 16, '#FACC15', 0.2);
    fillEll(g, x - 3, y - 4, 3, 5, '#FEF9C3');
  });
}

function drawEucalipto(g: CanvasRenderingContext2D) {
  g.strokeStyle = '#15803D'; g.lineWidth = 4; g.beginPath(); g.moveTo(-26, 28); g.lineTo(26, -28); g.stroke();
  [[-12, 12], [0, 0], [14, -14]].forEach(([x, y]) => {
    fillEll(g, x - 10, y - 8, 12, 16, '#10B981', -0.5);
    fillEll(g, x + 12, y + 6, 12, 16, '#34D399', 0.5);
  });
}

function drawTrigo(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.25);
  g.strokeStyle = '#CA8A04'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 36); g.lineTo(0, -28); g.stroke();
  [-18, -4, 10].forEach((y) => {
    fillEll(g, -10, y, 8, 13, '#FBBF24', -0.4);
    fillEll(g, 10, y, 8, 13, '#FDE047', 0.4);
  });
  g.restore();
}

function drawRaiz(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.3);
  fillEll(g, 0, 4, 20, 34, '#B45309');
  fillEll(g, -4, -10, 12, 10, '#D97706');
  fillEll(g, 0, -32, 14, 8, '#22C55E');
  g.restore();
}

function drawFigo(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 6, 26, 28, '#9333EA');
  fillEll(g, 0, -16, 12, 14, '#A855F7');
  fillEll(g, 8, -28, 10, 5, '#22C55E', -0.3);
}

function drawPipoca(g: CanvasRenderingContext2D) {
  g.beginPath(); g.moveTo(-26, -4); g.lineTo(26, -4); g.lineTo(18, 36); g.lineTo(-18, 36); g.closePath();
  g.fillStyle = '#EF4444'; g.fill();
  rr(g, -8, -4, 16, 40, 2); g.fillStyle = '#FFFFFF'; g.fill();
  [[-14, -14], [0, -20], [14, -12], [-6, -8], [8, -6]].forEach(([x, y]) => {
    fillEll(g, x, y, 11, 11, '#FEF08A');
    fillEll(g, x - 3, y - 3, 6, 6, '#FFFFFF');
  });
}

function drawBolaPeixe(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 0, 32, 32, '#EF4444');
  fillEll(g, 0, 0, 14, 32, '#FDE047');
  ell(g, 0, 0, 32, 32); g.strokeStyle = '#38BDF8'; g.lineWidth = 4; g.stroke();
}

function drawAlgodaoDoce(g: CanvasRenderingContext2D) {
  rr(g, -4, 6, 8, 36, 4); g.fillStyle = '#FFFDF6'; g.fill();
  fillEll(g, -14, -10, 22, 22, '#F9A8D4');
  fillEll(g, 14, -10, 22, 22, '#F472B6');
  fillEll(g, 0, -22, 24, 22, '#FBCFE8');
}

function drawQueijoLua(g: CanvasRenderingContext2D) {
  g.beginPath(); g.moveTo(-34, 20); g.lineTo(34, 20); g.lineTo(12, -26); g.closePath();
  g.fillStyle = '#FACC15'; g.fill();
  [[-10, 8], [10, 10], [4, -6]].forEach(([x, y]) => fillEll(g, x, y, 5, 5, '#CA8A04'));
}

function drawEstrelaDoce(g: CanvasRenderingContext2D, frame: number) {
  const sc = 1 + 0.08 * Math.sin((frame / 8) * Math.PI * 2);
  g.save(); g.scale(sc, sc);
  starPath(g, 0, 0, 34, 0.2); g.fillStyle = '#FDE047'; g.fill();
  starPath(g, 0, 0, 20, 0.2); g.fillStyle = '#FBBF24'; g.fill();
  g.restore();
}

function drawCristal(g: CanvasRenderingContext2D, frame: number) {
  const glow = 0.65 + 0.35 * Math.sin((frame / 8) * Math.PI * 2);
  g.beginPath(); g.moveTo(0, -38); g.lineTo(24, 0); g.lineTo(0, 38); g.lineTo(-24, 0); g.closePath();
  g.fillStyle = `rgba(34, 211, 238, ${glow})`; g.fill();
  g.strokeStyle = '#E0F2FE'; g.lineWidth = 3; g.stroke();
}

function drawLeiteGalaxia(g: CanvasRenderingContext2D) {
  rr(g, -22, -26, 44, 62, 10); g.fillStyle = '#E0F2FE'; g.fill();
  rr(g, -18, -36, 36, 12, 4); g.fillStyle = '#C084FC'; g.fill();
  starPath(g, 0, 6, 12, 0.2); g.fillStyle = '#A855F7'; g.fill();
}

function drawMeteoro(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 0, 30, 28, '#9333EA');
  [[-10, -8], [10, 6], [-4, 12]].forEach(([x, y]) => fillEll(g, x, y, 6, 6, '#C084FC'));
}

function drawCoxinha(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.35);
  rr(g, 4, -8, 30, 16, 8); g.fillStyle = '#FFFDF6'; g.fill();
  fillEll(g, -12, 0, 26, 20, '#EA580C');
  g.restore();
}

function drawSamambaia(g: CanvasRenderingContext2D) {
  g.strokeStyle = '#15803D'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 34); g.quadraticCurveTo(-8, 0, 10, -34); g.stroke();
  [-18, -4, 10, 22].forEach((y, i) => {
    fillEll(g, -12 + i * 2, y, 14, 6, '#22C55E', -0.3);
    fillEll(g, 14 + i * 2, y - 2, 14, 6, '#4ADE80', 0.3);
  });
}

function drawAbacaxiPre(g: CanvasRenderingContext2D) {
  fillEll(g, -10, -30, 8, 18, '#22C55E', -0.3);
  fillEll(g, 0, -34, 8, 22, '#16A34A');
  fillEll(g, 10, -30, 8, 18, '#22C55E', 0.3);
  fillEll(g, 0, 8, 26, 30, '#FACC15');
  g.strokeStyle = '#CA8A04'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(-16, -6); g.lineTo(16, 20); g.moveTo(16, -6); g.lineTo(-16, 20); g.stroke();
}

function drawDonut(g: CanvasRenderingContext2D) {
  fillEll(g, 0, 0, 34, 34, '#D97706');
  fillEll(g, 0, -2, 32, 30, '#F472B6');
  fillEll(g, 0, 0, 11, 11, '#FFFDF6');
  [[-16, -12], [14, -10], [-14, 12], [14, 14]].forEach(([x, y], i) => {
    rr(g, x - 3, y - 2, 7, 4, 2); g.fillStyle = i % 2 === 0 ? '#FDE047' : '#38BDF8'; g.fill();
  });
}

function drawSorvete(g: CanvasRenderingContext2D) {
  g.beginPath(); g.moveTo(-20, 2); g.lineTo(20, 2); g.lineTo(0, 42); g.closePath();
  g.fillStyle = '#F59E0B'; g.fill();
  fillEll(g, 0, -10, 24, 22, '#38BDF8');
  fillEll(g, 0, -26, 18, 16, '#F472B6');
  fillEll(g, 0, -40, 7, 7, '#EF4444');
}

function drawChocolate(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(-0.15);
  rr(g, -26, -34, 52, 68, 8); g.fillStyle = '#78350F'; g.fill();
  rr(g, -28, 4, 56, 32, 6); g.fillStyle = '#EC4899'; g.fill();
  rr(g, -18, -26, 14, 14, 3); g.fillStyle = '#92400E'; g.fill();
  rr(g, 4, -26, 14, 14, 3); g.fill();
  g.restore();
}

function drawMorango(g: CanvasRenderingContext2D) {
  g.beginPath(); g.moveTo(-26, -14); g.quadraticCurveTo(0, -24, 26, -14); g.quadraticCurveTo(24, 24, 0, 36); g.quadraticCurveTo(-24, 24, -26, -14); g.closePath();
  g.fillStyle = '#EF4444'; g.fill();
  fillEll(g, 0, -20, 18, 8, '#22C55E');
  [[-10, 0], [10, 0], [0, 14], [-6, 22]].forEach(([x, y]) => fillEll(g, x, y, 2.5, 3.5, '#FEF08A'));
}

function drawMarshmallow(g: CanvasRenderingContext2D) {
  g.save(); g.rotate(0.2);
  rr(g, -22, -26, 44, 52, 14); g.fillStyle = '#FBCFE8'; g.fill();
  rr(g, -22, -26, 44, 22, 12); g.fillStyle = '#FFFFFF'; g.fill();
  g.restore();
}

// ==========================================
// SPECIAL MODE SPRITES (Mamadeira, Bolo, Caixa Surpresa)
// ==========================================

function drawMamadeira(g: CanvasRenderingContext2D, frame: number) {
  const slosh = Math.sin((frame / 8) * Math.PI * 2) * 3;
  g.save(); g.rotate(-0.2);
  // Warm milk inside bottle
  rr(g, -22, -16, 44, 56, 14); g.fillStyle = '#E0F2FE'; g.fill();
  rr(g, -18, -4 + slosh, 36, 40 - slosh, 10); g.fillStyle = '#FFFDF6'; g.fill();
  // Measurement ticks
  g.strokeStyle = '#38BDF8'; g.lineWidth = 2.5;
  [-2, 10, 22].forEach((ty) => {
    g.beginPath(); g.moveTo(-12, ty); g.lineTo(-4, ty); g.stroke();
  });
  // Cap collar & silicone nipple
  rr(g, -24, -26, 48, 12, 5); g.fillStyle = '#38BDF8'; g.fill();
  fillEll(g, 0, -36, 12, 14, '#FDE68A');
  g.restore();
}

function drawBoloAniversario(g: CanvasRenderingContext2D, frame: number) {
  const flicker = Math.sin((frame / 8) * Math.PI * 2) * 2;
  g.save();
  // Cake base + colorful frosting
  rr(g, -30, -4, 60, 40, 10); g.fillStyle = '#F472B6'; g.fill();
  rr(g, -30, -10, 60, 18, 8); g.fillStyle = '#FFFDF6'; g.fill();
  fillEll(g, -16, 8, 7, 10, '#FFFDF6');
  fillEll(g, 0, 10, 7, 12, '#FFFDF6');
  fillEll(g, 16, 8, 7, 10, '#FFFDF6');
  // Lit birthday candle!
  rr(g, -5, -34, 10, 26, 4); g.fillStyle = '#38BDF8'; g.fill();
  fillEll(g, 0 + flicker * 0.4, -44, 7, 11, '#F97316');
  fillEll(g, 0 + flicker * 0.4, -42, 4, 7, '#FEF08A');
  g.restore();
}

function drawCaixaMisterio(g: CanvasRenderingContext2D, frame: number) {
  const pulse = 1 + 0.05 * Math.sin((frame / 8) * Math.PI * 2);
  g.save(); g.scale(pulse, pulse);
  rr(g, -30, -24, 60, 56, 12); g.fillStyle = '#F59E0B'; g.fill();
  rr(g, -34, -32, 68, 18, 8); g.fillStyle = '#FBBF24'; g.fill();
  // Ribbon bow
  rr(g, -7, -32, 14, 64, 3); g.fillStyle = '#EF4444'; g.fill();
  fillEll(g, -12, -38, 12, 8, '#EF4444', -0.3);
  fillEll(g, 12, -38, 12, 8, '#EF4444', 0.3);
  // Crisp '?' symbol
  g.font = '800 32px "Baloo 2", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 5;
  g.strokeStyle = '#FFFFFF';
  g.strokeText('?', 0, 8);
  g.fillStyle = '#78350F';
  g.fillText('?', 0, 8);
  g.restore();
}

export function buildFoodSprites(): Record<string, HTMLCanvasElement | HTMLCanvasElement[]> {
  const sprites: Record<string, HTMLCanvasElement | HTMLCanvasElement[]> = {};
  const staticDrawers: Record<string, (g: CanvasRenderingContext2D) => void> = {
    peixe: drawPeixe, osso: drawOsso, cenoura: drawCenoura, grama: drawGrama,
    framboesa: drawFramboesa, mel: drawMel, avela: drawAvela, banana: drawBanana,
    alga: drawAlga, concha: drawConcha,
    petisco: drawPetisco, amendoim: drawAmendoim, folha: drawFolha, melancia: drawMelancia, maca: drawMaca,
    bala: drawBala, cupcake: drawCupcake, pirulito: drawPirulito, macaamor: drawMacaAmor,
    parafuso: drawParafuso, engrenagem: drawEngrenagem, lataenergia: drawLataEnergia,
    // New static foods
    aguape: drawAguape, carne: drawPetisco,
    castanha: drawCastanha, embauba: drawEmbauba, acai: drawAcai, cupuacu: drawCupuacu,
    lobeira: drawLobeira, frutacerrado: drawPequi, manga: drawManga, goiaba: drawGoiaba, milho: drawMilho,
    biscoito: drawBiscoito, mirtilo: drawMirtilo,
    tamara: drawTamara, uva: drawUva, ovo: drawOvo, cacto: drawCacto,
    coraldoce: drawAlga, estrelinha: drawEstrelinha, ostra: drawOstra, mexilhao: drawMexilhao,
    flor: drawFlor, alface: drawAlface, semente: drawSemente,
    eucalipto: drawEucalipto, trigo: drawTrigo, raiz: drawRaiz, figo: drawFigo,
    pipoca: drawPipoca, bolapeixe: drawBolaPeixe, algodaodoce: drawAlgodaoDoce,
    cenouramagica: drawCenoura, macacaramelo: drawMacaAmor,
    queijolua: drawQueijoLua, leitegalaxia: drawLeiteGalaxia, meteoro: drawMeteoro,
    coxinha: drawCoxinha, samambaia: drawSamambaia, folhaalta: drawFolha, abacaxipre: drawAbacaxiPre,
    donut: drawDonut, sorvete: drawSorvete, chocolate: drawChocolate, morango: drawMorango, marshmallow: drawMarshmallow,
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
    // New animated foods
    lambari: drawColorFish('#38BDF8', '#0284C7'),
    tilapia: drawColorFish('#60A5FA', '#2563EB'),
    formiga: drawFormiga,
    tambaqui: drawColorFish('#3B82F6', '#1E40AF'),
    arenque: drawColorFish('#7DD3FC', '#0369A1'),
    salmao: drawColorFish('#FB7185', '#E11D48'),
    lula: drawLula,
    besouro: drawBesouro,
    atum: drawColorFish('#2563EB', '#1E3A8A'),
    nectar: drawNectar,
    orvalho: drawOrvalho,
    lagostim: drawCamarao,
    estreladoce: drawEstrelaDoce,
    cristal: drawCristal,
    peixejurassico: drawColorFish('#38BDF8', '#0EA5E9'),
    mamadeira: drawMamadeira,
    boloaniversario: drawBoloAniversario,
    caixamisterio: drawCaixaMisterio,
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
