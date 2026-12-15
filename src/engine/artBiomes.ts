import { ell, fillEll, mkCanvas, rr, starPath } from './artPrimitives';
import { BIOMES } from './biomes';
import { mulberry32 } from './timeline';
import type { BiomeId, BoxLayout, CrateStyle, StageLayout } from './types';

export function kraftPattern(): HTMLCanvasElement {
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

export function buildBoxSprite(
  box: BoxLayout,
  pattern: HTMLCanvasElement,
  style: CrateStyle
) {
  const pad = 24;
  const w = box.w + box.skew + pad * 2;
  const h = box.h + box.depth + pad * 2;
  const c = mkCanvas(w, h);
  const g = c.getContext('2d')!;
  const x = pad, y = pad + box.depth, bw = box.w, bh = box.h, sk = box.skew, dp = box.depth;

  const palettes: Record<CrateStyle, { side1: string; side2: string; top1: string; top2: string; front1: string; front2: string; stroke: string; tape: string }> = {
    kraft: { side1: '#B08048', side2: '#9A6E3C', top1: '#E8C08A', top2: '#D9AC72', front1: '#DCAE72', front2: '#C2905A', stroke: 'rgba(110,75,40,.65)', tape: 'rgba(246,231,200,.6)' },
    moss: { side1: '#6D4C32', side2: '#563B26', top1: '#A1744F', top2: '#8B6240', front1: '#9A6B45', front2: '#7D5434', stroke: 'rgba(60,38,20,.7)', tape: '#4ADE80' },
    coral: { side1: '#0E7490', side2: '#155E75', top1: '#38BDF8', top2: '#0EA5E9', front1: '#22D3EE', front2: '#0891B2', stroke: 'rgba(12,74,110,.6)', tape: '#FDE047' },
    safari: { side1: '#B45309', side2: '#92400E', top1: '#FBBF24', top2: '#F59E0B', front1: '#E69F45', front2: '#C77D28', stroke: 'rgba(120,53,15,.65)', tape: '#FEF3C7' },
    haunted: { side1: '#4C1D95', side2: '#3B0764', top1: '#9333EA', top2: '#7E22CE', front1: '#7E22CE', front2: '#581C87', stroke: 'rgba(30,10,60,.85)', tape: '#F97316' },
    cyber: { side1: '#1E293B', side2: '#0F172A', top1: '#475569', top2: '#334155', front1: '#334155', front2: '#1E293B', stroke: 'rgba(34,211,238,.7)', tape: '#22D3EE' },
    bamboo: { side1: '#65A30D', side2: '#4D7C0F', top1: '#BEF264', top2: '#A3E635', front1: '#84CC16', front2: '#65A30D', stroke: 'rgba(63,98,18,.7)', tape: '#FEF08A' },
    ice: { side1: '#0284C7', side2: '#0369A1', top1: '#E0F2FE', top2: '#BAE6FD', front1: '#7DD3FC', front2: '#38BDF8', stroke: 'rgba(12,74,110,.55)', tape: '#FFFFFF' },
    sand: { side1: '#CA8A04', side2: '#A16207', top1: '#FDE68A', top2: '#FCD34D', front1: '#FBBF24', front2: '#D97706', stroke: 'rgba(120,53,15,.6)', tape: '#FEF3C7' },
    glass: { side1: '#0891B2', side2: '#0E7490', top1: '#A5F3FC', top2: '#67E8F9', front1: '#67E8F9', front2: '#22D3EE', stroke: 'rgba(255,255,255,.8)', tape: '#FFFFFF' },
    garden: { side1: '#DB2777', side2: '#BE185D', top1: '#FBCFE8', top2: '#F9A8D4', front1: '#F472B6', front2: '#EC4899', stroke: 'rgba(131,24,67,.55)', tape: '#86EFAC' },
    outback: { side1: '#9A3412', side2: '#7C2D12', top1: '#FDBA74', top2: '#FB923C', front1: '#EA580C', front2: '#C2410C', stroke: 'rgba(124,45,18,.65)', tape: '#FEF3C7' },
    circus: { side1: '#B91C1C', side2: '#991B1B', top1: '#FEF08A', top2: '#FDE047', front1: '#EF4444', front2: '#DC2626', stroke: 'rgba(127,29,29,.7)', tape: '#FFFFFF' },
    space: { side1: '#312E81', side2: '#1E1B4B', top1: '#818CF8', top2: '#6366F1', front1: '#4338CA', front2: '#312E81', stroke: 'rgba(165,180,252,.75)', tape: '#22D3EE' },
    stone: { side1: '#57534E', side2: '#44403C', top1: '#A8A29E', top2: '#78716C', front1: '#78716C', front2: '#57534E', stroke: 'rgba(41,37,36,.75)', tape: '#84CC16' },
    candy: { side1: '#DB2777', side2: '#BE185D', top1: '#FDF2F8', top2: '#FCE7F3', front1: '#F9A8D4', front2: '#F472B6', stroke: 'rgba(157,23,77,.55)', tape: '#38BDF8' },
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

  // Inner cavity
  const inset = 17;
  g.beginPath(); g.moveTo(x + inset, y - 5); g.lineTo(x + sk + inset * 0.7, y - dp + 6); g.lineTo(x + bw + sk - inset * 0.7, y - dp + 6); g.lineTo(x + bw - inset, y - 5); g.closePath();
  const og = g.createLinearGradient(0, y - dp, 0, y); og.addColorStop(0, '#050302'); og.addColorStop(0.75, '#1A0F08'); og.addColorStop(1, '#2E1B0E');
  g.fillStyle = og; g.fill();

  // Front face
  const fg = g.createLinearGradient(0, y, 0, y + bh); fg.addColorStop(0, pal.front1); fg.addColorStop(1, pal.front2);
  g.fillStyle = fg; g.fillRect(x, y, bw, bh);
  const pat = g.createPattern(pattern, 'repeat');
  if (pat) {
    g.save(); g.globalAlpha = style === 'cyber' || style === 'space' ? 0.14 : 0.35; g.fillStyle = pat; g.fillRect(x, y, bw, bh); g.restore();
  }
  g.strokeStyle = pal.stroke; g.lineWidth = 2.5; g.strokeRect(x, y, bw, bh);

  // Crate style embellishments
  if (style === 'moss' || style === 'stone') {
    for (let mx = x + 16; mx < x + bw - 16; mx += 28) fillEll(g, mx, y + 6, 18, 9, style === 'moss' ? '#22C55E' : '#84CC16');
  } else if (style === 'bamboo') {
    g.strokeStyle = 'rgba(63,98,18,0.45)'; g.lineWidth = 3;
    for (let bx = x + 28; bx < x + bw - 12; bx += 32) {
      g.beginPath(); g.moveTo(bx, y); g.lineTo(bx, y + bh); g.stroke();
    }
  } else if (style === 'ice') {
    fillEll(g, x + bw * 0.25, y + 18, 18, 6, 'rgba(255,255,255,0.65)', -0.3);
    fillEll(g, x + bw * 0.72, y + 26, 12, 5, 'rgba(255,255,255,0.5)', -0.3);
  } else if (style === 'circus') {
    g.save();
    g.beginPath(); g.rect(x, y, bw, bh); g.clip();
    g.fillStyle = '#FFFFFF';
    for (let sx = x + 22; sx < x + bw; sx += 44) g.fillRect(sx, y, 22, bh);
    g.restore();
  } else if (style === 'candy') {
    g.fillStyle = '#FFFFFF';
    for (let cx = x + 16; cx < x + bw - 10; cx += 28) fillEll(g, cx, y + 8, 16, 10, '#FFFFFF');
  } else if (style === 'space') {
    starPath(g, x + bw / 2, y + 20, 12, 0.2); g.fillStyle = '#FDE047'; g.fill();
  } else if (style === 'garden') {
    fillEll(g, x + 24, y + 18, 8, 8, '#FDE047');
    fillEll(g, x + bw - 24, y + 18, 8, 8, '#FDE047');
  } else if (style === 'coral' || style === 'glass') {
    fillEll(g, x + 28, y + 26, 7, 7, 'rgba(255,255,255,.45)');
    starPath(g, x + bw / 2, y + 14, 12, 0.2); g.fillStyle = '#FDE047'; g.fill();
  } else if (style === 'haunted') {
    g.strokeStyle = 'rgba(233,213,255,0.45)'; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 34, y + 34); g.stroke();
    fillEll(g, x + bw / 2, y + 22, 14, 11, '#F97316');
  } else if (style === 'cyber') {
    rr(g, x + 24, y + 14, bw - 48, 8, 4); g.fillStyle = '#22D3EE'; g.fill();
  } else {
    g.save(); g.translate(x + bw / 2, y + 13); g.rotate(0.035);
    g.fillStyle = pal.tape; g.fillRect(-38, -12, 76, 25);
    g.strokeStyle = 'rgba(180,150,110,.4)'; g.lineWidth = 1.4; g.strokeRect(-38, -12, 76, 25); g.restore();
  }

  return { canvas: c, pad };
}

export function buildStaticBiomeBg(lay: StageLayout, biome: BiomeId, pattern: HTMLCanvasElement): HTMLCanvasElement {
  const c = mkCanvas(lay.W, lay.H);
  const g = c.getContext('2d')!;
  const def = BIOMES[biome];
  const horizonY = lay.format === '9:16' ? lay.H * 0.64 : lay.H * 0.66;

  const sky = g.createLinearGradient(0, 0, 0, horizonY);
  sky.addColorStop(0, def.skyTop);
  sky.addColorStop(1, def.skyBottom);
  g.fillStyle = sky;
  g.fillRect(0, 0, lay.W, lay.H);

  const pat = g.createPattern(pattern, 'repeat');
  if (pat) {
    g.save();
    g.globalAlpha = biome === 'fazenda' ? 0.35 : 0.12;
    g.fillStyle = pat;
    g.fillRect(0, 0, lay.W, lay.H);
    g.restore();
  }

  if (biome === 'fazenda') {
    g.beginPath();
    g.moveTo(0, horizonY);
    g.quadraticCurveTo(lay.W * 0.25, horizonY - 85, lay.W * 0.55, horizonY - 18);
    g.quadraticCurveTo(lay.W * 0.82, horizonY + 30, lay.W, horizonY - 40);
    g.lineTo(lay.W, lay.H); g.lineTo(0, lay.H); g.closePath();
    g.fillStyle = '#E8F3D6'; g.fill();
  } else if (biome === 'pantanal') {
    // Tranquil shimmering wetland lagoon band + tropical buriti palms
    g.fillStyle = '#38BDF8';
    g.fillRect(0, horizonY - 68, lay.W, 74);
    fillEll(g, lay.W * 0.14, horizonY - 26, 62, 14, '#22C55E');
    fillEll(g, lay.W * 0.86, horizonY - 22, 68, 14, '#16A34A');
    [0.06, 0.94].forEach((px) => {
      const x = lay.W * px;
      g.strokeStyle = '#78350F'; g.lineWidth = 14; g.beginPath(); g.moveTo(x, horizonY); g.lineTo(x + (px < 0.5 ? 16 : -16), horizonY - 190); g.stroke();
      for (let i = -2; i <= 2; i++) fillEll(g, x + (px < 0.5 ? 16 : -16) + i * 24, horizonY - 200, 34, 12, '#16A34A', i * 0.35);
    });
  } else if (biome === 'amazonia') {
    // Lush rainforest canopy domes & giant trees
    g.fillStyle = '#15803D';
    for (let i = 0; i <= 5; i++) fillEll(g, lay.W * (i / 5), horizonY - 30, 180, 120, i % 2 === 0 ? '#16A34A' : '#15803D');
    [0.08, 0.92].forEach((px) => {
      g.fillStyle = '#78350F'; g.fillRect(lay.W * px - 16, horizonY - 200, 32, 210);
      fillEll(g, lay.W * px, horizonY - 220, 88, 56, '#22C55E');
    });
  } else if (biome === 'cerrado') {
    // Iconic golden Ipê tree & warm savanna hills
    g.fillStyle = '#F59E0B';
    g.beginPath(); g.moveTo(0, horizonY); g.quadraticCurveTo(lay.W * 0.35, horizonY - 90, lay.W * 0.7, horizonY - 25); g.lineTo(lay.W, horizonY - 60); g.lineTo(lay.W, lay.H); g.lineTo(0, lay.H); g.closePath(); g.fill();
    const ix = lay.W * 0.12, iy = horizonY - 10;
    g.strokeStyle = '#78350F'; g.lineWidth = 16; g.beginPath(); g.moveTo(ix, iy); g.quadraticCurveTo(ix - 12, iy - 90, ix + 14, iy - 160); g.stroke();
    fillEll(g, ix + 10, iy - 170, 92, 54, '#FACC15');
    fillEll(g, ix - 34, iy - 150, 56, 38, '#FDE047');
  } else if (biome === 'floresta') {
    g.fillStyle = '#86EFAC';
    g.beginPath(); g.moveTo(0, horizonY); g.quadraticCurveTo(lay.W * 0.3, horizonY - 120, lay.W * 0.6, horizonY - 50);
    g.quadraticCurveTo(lay.W * 0.85, horizonY - 110, lay.W, horizonY - 30); g.lineTo(lay.W, lay.H); g.lineTo(0, lay.H); g.closePath(); g.fill();
    [0.06, 0.14, 0.86, 0.94].forEach((px, idx) => {
      const tx = lay.W * px, ty = horizonY - (idx % 2 === 0 ? 40 : 15);
      g.fillStyle = '#78350F'; g.fillRect(tx - 14, ty - 140, 28, 170);
      g.fillStyle = idx % 2 === 0 ? '#16A34A' : '#15803D';
      for (let tier = 0; tier < 3; tier++) {
        g.beginPath(); g.moveTo(tx, ty - 290 + tier * 55); g.lineTo(tx - 78 + tier * 8, ty - 160 + tier * 55); g.lineTo(tx + 78 - tier * 8, ty - 160 + tier * 55); g.closePath(); g.fill();
      }
    });
  } else if (biome === 'mar' || biome === 'aquario') {
    const sea = g.createLinearGradient(0, 0, 0, lay.H);
    sea.addColorStop(0, biome === 'aquario' ? '#A5F3FC' : '#7DD3FC');
    sea.addColorStop(0.55, biome === 'aquario' ? '#06B6D4' : '#0EA5E9');
    sea.addColorStop(1, biome === 'aquario' ? '#0E7490' : '#0369A1');
    g.fillStyle = sea; g.fillRect(0, 0, lay.W, lay.H);
    g.fillStyle = 'rgba(12, 74, 110, 0.22)';
    g.beginPath(); g.moveTo(0, horizonY + 20); g.quadraticCurveTo(lay.W * 0.25, horizonY - 80, lay.W * 0.55, horizonY - 12); g.quadraticCurveTo(lay.W * 0.8, horizonY - 90, lay.W, horizonY - 20); g.lineTo(lay.W, lay.H); g.lineTo(0, lay.H); g.closePath(); g.fill();
  } else if (biome === 'savana') {
    fillEll(g, lay.W * 0.78, lay.H * 0.26, 95, 95, 'rgba(255, 251, 235, 0.55)');
    fillEll(g, lay.W * 0.78, lay.H * 0.26, 70, 70, '#FEF08A');
    const ax = lay.W * 0.14, ay = horizonY - 20;
    g.strokeStyle = '#92400E'; g.lineWidth = 14; g.lineCap = 'round';
    g.beginPath(); g.moveTo(ax, ay + 30); g.quadraticCurveTo(ax - 10, ay - 80, ax + 18, ay - 150); g.stroke();
    fillEll(g, ax + 12, ay - 160, 120, 26, '#65A30D');
    fillEll(g, ax - 36, ay - 140, 70, 20, '#84CC16');
  } else if (biome === 'halloween') {
    g.fillStyle = '#3B1D6A';
    g.beginPath(); g.moveTo(0, horizonY); g.quadraticCurveTo(lay.W * 0.28, horizonY - 95, lay.W * 0.54, horizonY - 24); g.quadraticCurveTo(lay.W * 0.82, horizonY - 88, lay.W, horizonY - 20); g.lineTo(lay.W, lay.H); g.lineTo(0, lay.H); g.closePath(); g.fill();
    fillEll(g, lay.W * 0.84, lay.H * 0.2, 92, 92, 'rgba(254, 240, 138, 0.22)');
    fillEll(g, lay.W * 0.84, lay.H * 0.2, 62, 62, '#FEF08A');
  } else if (biome === 'robo') {
    g.strokeStyle = 'rgba(34, 211, 238, 0.12)'; g.lineWidth = 2;
    for (let gx = 0; gx <= lay.W; gx += 64) { g.beginPath(); g.moveTo(gx, 0); g.lineTo(gx, horizonY); g.stroke(); }
    for (let gy = 0; gy <= horizonY; gy += 64) { g.beginPath(); g.moveTo(0, gy); g.lineTo(lay.W, gy); g.stroke(); }
    fillEll(g, lay.W * 0.12, horizonY + 10, 110, 88, '#1E293B');
    fillEll(g, lay.W * 0.88, horizonY + 10, 120, 96, '#1E293B');
  } else if (biome === 'polonorte') {
    // Icy mountain peaks & cozy igloo
    g.fillStyle = '#E0F2FE';
    g.beginPath(); g.moveTo(0, horizonY); g.lineTo(lay.W * 0.2, horizonY - 140); g.lineTo(lay.W * 0.42, horizonY); g.lineTo(lay.W * 0.65, horizonY - 165); g.lineTo(lay.W * 0.9, horizonY - 40); g.lineTo(lay.W, horizonY - 90); g.lineTo(lay.W, horizonY + 10); g.lineTo(0, horizonY + 10); g.closePath(); g.fill();
    // Cozy igloo on left
    fillEll(g, lay.W * 0.1, horizonY + 8, 72, 64, '#FFFFFF');
    rr(g, lay.W * 0.1 - 18, horizonY - 30, 36, 42, 16); g.fillStyle = '#0369A1'; g.fill();
  } else if (biome === 'deserto') {
    // Rolling golden sand dunes & pyramids
    g.fillStyle = '#F59E0B';
    g.beginPath(); g.moveTo(lay.W * 0.72, horizonY); g.lineTo(lay.W * 0.84, horizonY - 140); g.lineTo(lay.W * 0.96, horizonY); g.closePath(); g.fill();
    fillEll(g, lay.W * 0.88, lay.H * 0.22, 62, 62, '#FEF08A');
    // Saguaro cactus on left
    const cx = lay.W * 0.1, cy = horizonY;
    rr(g, cx - 14, cy - 135, 28, 145, 14); g.fillStyle = '#16A34A'; g.fill();
    rr(g, cx - 44, cy - 95, 36, 18, 9); g.fill();
    rr(g, cx - 44, cy - 120, 18, 42, 9); g.fill();
  } else if (biome === 'jardim') {
    // Pastel rainbow & picket hills
    [0.08, 0.92].forEach((fx) => {
      const x = lay.W * fx;
      g.strokeStyle = '#16A34A'; g.lineWidth = 8; g.beginPath(); g.moveTo(x, horizonY); g.lineTo(x, horizonY - 110); g.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        fillEll(g, x + Math.cos(a) * 20, horizonY - 115 + Math.sin(a) * 20, 14, 14, fx < 0.5 ? '#F472B6' : '#A855F7');
      }
      fillEll(g, x, horizonY - 115, 13, 13, '#FDE047');
    });
  } else if (biome === 'australia') {
    // Uluru red sandstone monolith in Outback
    fillEll(g, lay.W * 0.78, horizonY + 12, 160, 92, '#C2410C');
    fillEll(g, lay.W * 0.18, lay.H * 0.22, 68, 68, '#FEF08A');
  } else if (biome === 'circo') {
    // Big top striped tent canopy peeking from top/sides
    const sw = lay.W / 10;
    for (let i = 0; i < 10; i++) {
      g.fillStyle = i % 2 === 0 ? '#EF4444' : '#FFFDF6';
      g.beginPath(); g.moveTo(i * sw, 0); g.lineTo((i + 1) * sw, 0); g.lineTo((i + 0.5) * sw, 52); g.closePath(); g.fill();
      fillEll(g, (i + 0.5) * sw, 52, sw * 0.5, 16, i % 2 === 0 ? '#EF4444' : '#FFFDF6');
    }
  } else if (biome === 'espaco') {
    // Glowing ringed Saturn planet + nebula clouds
    fillEll(g, lay.W * 0.16, lay.H * 0.26, 62, 62, '#F59E0B');
    g.strokeStyle = '#FDE047'; g.lineWidth = 10;
    ell(g, lay.W * 0.16, lay.H * 0.26, 112, 22, -0.22); g.stroke();
    fillEll(g, lay.W * 0.85, lay.H * 0.24, 48, 48, '#38BDF8');
  } else if (biome === 'dinossauros') {
    // Friendly volcano on right & giant ferns
    g.fillStyle = '#78716C';
    g.beginPath(); g.moveTo(lay.W * 0.72, horizonY); g.lineTo(lay.W * 0.81, horizonY - 148); g.lineTo(lay.W * 0.88, horizonY - 148); g.lineTo(lay.W * 0.96, horizonY); g.closePath(); g.fill();
    fillEll(g, lay.W * 0.845, horizonY - 146, 28, 10, '#F97316');
  } else if (biome === 'doces') {
    // Lollipop trees & cotton-candy hills!
    [0.09, 0.91].forEach((lx, i) => {
      const x = lay.W * lx;
      rr(g, x - 6, horizonY - 125, 12, 130, 6); g.fillStyle = '#FFFFFF'; g.fill();
      fillEll(g, x, horizonY - 145, 42, 42, i === 0 ? '#F472B6' : '#38BDF8');
      ell(g, x, horizonY - 145, 24, 24); g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.stroke();
    });
  }

  // Ground plane
  const grd = g.createLinearGradient(0, horizonY, 0, lay.H);
  grd.addColorStop(0, def.groundTop);
  grd.addColorStop(1, def.groundBottom);
  g.fillStyle = grd;
  g.beginPath();
  g.moveTo(0, horizonY);
  g.quadraticCurveTo(lay.W * 0.5, horizonY - 24, lay.W, horizonY);
  g.lineTo(lay.W, lay.H); g.lineTo(0, lay.H); g.closePath();
  g.fill();

  return c;
}

export function drawDynamicBiomeDetails(
  g: CanvasRenderingContext2D,
  lay: StageLayout,
  biome: BiomeId,
  t: number,
  alpha = 1
) {
  if (alpha <= 0.01) return;
  g.save();
  g.globalAlpha = alpha;

  if (biome === 'fazenda' || biome === 'cerrado' || biome === 'australia' || biome === 'deserto') {
    const sx = lay.format === '9:16' ? 86 : 114;
    const sy = lay.format === '9:16' ? 118 : 112;
    g.save();
    g.translate(sx, sy);
    g.save(); g.rotate(t * 0.25);
    g.strokeStyle = '#FFD34D'; g.lineWidth = 8; g.lineCap = 'round';
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      g.beginPath(); g.moveTo(Math.cos(a) * 48, Math.sin(a) * 48); g.lineTo(Math.cos(a) * 64, Math.sin(a) * 64); g.stroke();
    }
    g.restore();
    fillEll(g, 0, 0, 42, 42, '#FFD34D');
    g.restore();
  }

  if (biome === 'pantanal' || biome === 'amazonia' || biome === 'floresta' || biome === 'jardim') {
    const rng = mulberry32(91);
    for (let i = 0; i < 18; i++) {
      const px = rng() * lay.W + Math.sin(t * 0.8 + i) * 30;
      const py = rng() * (lay.H * 0.68) + Math.cos(t * 0.7 + i * 2) * 20;
      const glow = 0.45 + 0.55 * Math.sin(t * 3 + i * 1.7);
      const col = biome === 'jardim' ? (i % 2 === 0 ? '#F472B6' : '#FDE047') : '#FDE047';
      fillEll(g, px, py, 9, 9, `rgba(253, 224, 71, ${0.2 * glow})`);
      fillEll(g, px, py, 4, 4, col);
    }
  } else if (biome === 'mar' || biome === 'aquario') {
    const rng = mulberry32(303);
    for (let b = 0; b < 22; b++) {
      const bx = rng() * lay.W + Math.sin(t * 2 + b) * 14;
      const by = lay.H - ((t * (45 + rng() * 55) + rng() * lay.H) % (lay.H + 40));
      const br = 5 + rng() * 10;
      ell(g, bx, by, br, br);
      g.fillStyle = 'rgba(224, 242, 254, 0.28)'; g.fill();
      g.strokeStyle = 'rgba(255, 255, 255, 0.65)'; g.lineWidth = 1.8; g.stroke();
    }
  } else if (biome === 'polonorte') {
    // Falling snowflakes + aurora shimmer
    const rng = mulberry32(777);
    for (let s = 0; s < 28; s++) {
      const sx = (rng() * lay.W + Math.sin(t * 1.3 + s) * 22) % lay.W;
      const sy = (t * (32 + rng() * 30) + rng() * lay.H) % (lay.H * 0.72);
      fillEll(g, sx, sy, 4 + rng() * 3, 4 + rng() * 3, 'rgba(255,255,255,0.85)');
    }
  } else if (biome === 'espaco' || biome === 'halloween') {
    const rng = mulberry32(666);
    for (let i = 0; i < 26; i++) {
      const sx = rng() * lay.W;
      const sy = rng() * (lay.H * 0.56);
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.2 + i * 1.4));
      g.save(); g.globalAlpha = alpha * tw;
      starPath(g, sx, sy, 4 + rng() * 5, t * 0.4 + i);
      g.fillStyle = biome === 'espaco' ? '#FFFFFF' : i % 3 === 0 ? '#E879F9' : '#FEF08A';
      g.fill(); g.restore();
    }
  } else if (biome === 'robo') {
    [
      [0.14, 0.2, 46, 0.35, 'rgba(34, 211, 238, 0.22)'],
      [0.86, 0.24, 54, -0.28, 'rgba(74, 222, 128, 0.2)'],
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
  } else if (biome === 'circo' || biome === 'doces') {
    const rng = mulberry32(818);
    const cols = ['#FF5D8F', '#38BDF8', '#FDE047', '#4ADE80'];
    for (let i = 0; i < 18; i++) {
      const cx = rng() * lay.W + Math.sin(t + i) * 18;
      const cy = (t * (25 + rng() * 25) + rng() * lay.H) % (lay.H * 0.65);
      starPath(g, cx, cy, 7, t + i); g.fillStyle = cols[i % cols.length]; g.fill();
    }
  }

  g.restore();
}
