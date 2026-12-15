import { ALL_ANIMALS, BIOMES, getAnimalById, getAnimalIndexInBiome, getEffectiveFoodKind, getRouteBiomes } from './biomes';
import type {
  AnimalPose,
  AudioTrigger,
  BannerState,
  BiomeId,
  BoxLayout,
  FeedMode,
  FoodPose,
  Particle,
  PhaseMarker,
  SceneState,
  StageLayout,
  StudioConfig,
  TimelineData,
  TimelineSeg,
  TransitionState,
  VideoFormat,
} from './types';

export function clamp(v: number, a: number, b: number): number {
  return v < a ? a : v > b ? b : v;
}

export function lerp(a: number, b: number, u: number): number {
  return a + (b - a) * u;
}

export function easeOut(u: number): number {
  return 1 - Math.pow(1 - u, 3);
}

export function easeIn(u: number): number {
  return u * u;
}

export function easeInOut(u: number): number {
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

export function backOut(u: number): number {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
}

export function backIn(u: number): number {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return c3 * u * u * u - c1 * u * u;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function bez3(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  u: number
): { x: number; y: number } {
  const v = 1 - u;
  return {
    x: v * v * v * p0.x + 3 * v * v * u * p1.x + 3 * v * u * u * p2.x + u * u * u * p3.x,
    y: v * v * v * p0.y + 3 * v * v * u * p1.y + 3 * v * u * u * p2.y + u * u * u * p3.y,
  };
}

export function mouthRy(ml: { ry: number }, open: number): number {
  return ml.ry * (0.45 + open * 0.9);
}

export function mouthStatic(id: string, box: BoxLayout) {
  const def = getAnimalById(id);
  const ml = def.mouth;
  const s = box.fs;
  const my = ml.y + (id === 'galinha' ? 8.8 : 0);
  return {
    x: box.cx + ml.x * s,
    y: box.faceY + my * s,
    rx: ml.rx * s,
    ry: mouthRy(ml, 1.1) * s,
  };
}

export function mouthWorld(id: string, box: BoxLayout, p: AnimalPose) {
  const def = getAnimalById(id);
  const ml = def.mouth;
  const s = box.fs * (p.pop || 1);
  const T = (p.tilt || 0) + (p.shake || 0);
  const cos = Math.cos(T);
  const sin = Math.sin(T);
  const my = ml.y + (id === 'galinha' ? 8 * p.mouth : 0);
  const fx = box.cx;
  const fy = box.faceY + (p.bob || 0);
  return {
    x: fx + (ml.x * cos - my * sin) * s,
    y: fy + (ml.x * sin + my * cos) * s,
    rx: ml.rx * s,
    ry: mouthRy(ml, p.mouth) * s,
    rot: T,
  };
}

export function computeLayout(
  format: VideoFormat,
  biome: BiomeId,
  counts: Record<string, number>,
  feedMode: FeedMode = 'normal'
): StageLayout {
  const biomeAnimals = BIOMES[biome].animals;
  const lay: StageLayout = {
    format,
    W: format === '9:16' ? 1080 : 1920,
    H: format === '9:16' ? 1920 : 1080,
    foodScale: format === '9:16' ? 0.52 : 0.62,
    titleY: format === '9:16' ? 118 : 86,
    bannerY: format === '9:16' ? 250 : 214,
    boxes: [],
    slots: {},
    mats: [],
  };

  if (format === '9:16') {
    const bw = 272, bh = 236, dep = 56, sk = 26;
    const pos = [[186, 660], [540, 660], [894, 660], [363, 1120], [717, 1120]];
    for (let i = 0; i < 5; i++) {
      const a = biomeAnimals[i];
      lay.boxes.push({
        id: a.id, i, cx: pos[i][0], baseY: pos[i][1], frontTop: pos[i][1] - bh,
        w: bw, h: bh, depth: dep, skew: sk, faceY: pos[i][1] - bh + 104, fs: 0.9,
      });
    }
    const trayTop = 1420;
    for (let i = 0; i < 5; i++) {
      const a = biomeAnimals[i];
      const n = clamp(counts[a.id] || 3, 1, 8);
      const cx = 108 + i * 216, cols = 2, spX = 74, spY = 76;
      const rows = Math.ceil(n / cols);
      const slots: { x: number; y: number }[] = [];
      for (let k = 0; k < n; k++) {
        const r = Math.floor(k / cols), c = k % cols, rc = Math.min(cols, n - r * cols);
        slots.push({ x: cx - ((rc - 1) * spX) / 2 + c * spX, y: trayTop + r * spY });
      }
      lay.slots[a.id] = slots;
      lay.mats.push({
        x: cx - 92,
        y: trayTop - 52,
        w: 184,
        h: (rows - 1) * spY + 104,
        color: a.color,
        kind: getEffectiveFoodKind(a.id, feedMode),
      });
    }
  } else {
    const bw = 300, bh = 258, dep = 62, sk = 30, margin = 90;
    const gapX = (1920 - 2 * margin - 5 * bw) / 4;
    for (let i = 0; i < 5; i++) {
      const a = biomeAnimals[i];
      const cx = margin + bw / 2 + i * (bw + gapX);
      lay.boxes.push({
        id: a.id, i, cx, baseY: 706, frontTop: 706 - bh,
        w: bw, h: bh, depth: dep, skew: sk, faceY: 706 - bh + 114, fs: 1,
      });
    }
    const trayTop = 880;
    for (let i = 0; i < 5; i++) {
      const a = biomeAnimals[i];
      const n = clamp(counts[a.id] || 3, 1, 8);
      const cols = n <= 4 ? n : 4, spX = 88, spY = 86;
      const rows = Math.ceil(n / cols);
      const slots: { x: number; y: number }[] = [];
      for (let k = 0; k < n; k++) {
        const r = Math.floor(k / cols), c = k % cols, rc = Math.min(cols, n - r * cols);
        slots.push({ x: lay.boxes[i].cx - ((rc - 1) * spX) / 2 + c * spX, y: trayTop + r * spY });
      }
      lay.slots[a.id] = slots;
      const mw = Math.max(cols, 1) * spX + 34;
      lay.mats.push({
        x: lay.boxes[i].cx - mw / 2,
        y: trayTop - 56,
        w: mw,
        h: (rows - 1) * spY + 112,
        color: a.color,
        kind: getEffectiveFoodKind(a.id, feedMode),
      });
    }
  }

  return lay;
}

export function buildTimeline(cfg: StudioConfig): TimelineData {
  const feedMode: FeedMode = cfg.feedMode || 'normal';
  const baseSpeed = clamp(cfg.speed || 1, 0.25, 3);
  const effectiveSpeed = feedMode === 'turbo' ? baseSpeed * 1.65 : baseSpeed;
  const gap = clamp(cfg.gap == null ? 0.6 : cfg.gap, 0, 4) * (feedMode === 'turbo' ? 0.5 : 1);
  const transDur = clamp(cfg.transitionDur == null ? 3.2 : cfg.transitionDur, 1.5, 5.5);
  const INTRO = feedMode === 'turbo' ? 3.8 : 5.6;
  const FINALE = 6.5;
  const BANNER = feedMode === 'turbo' ? 1.15 : 1.65;
  const RESTOCK = 2.2;
  const feedDur = (feedMode === 'fome-grande' ? 3.5 : 4.2) / effectiveSpeed;
  const wrongDur = 2.65 / effectiveSpeed;
  const quizDur = 1.65 / effectiveSpeed;

  const biomesSequence = getRouteBiomes(cfg.route);
  const counts: Record<string, number> = {};
  let totalFoods = 0;
  ALL_ANIMALS.forEach((a) => {
    counts[a.id] = clamp(Math.round((cfg.counts && cfg.counts[a.id]) || 3), 1, 8);
    if (biomesSequence.includes(a.biome)) {
      totalFoods += counts[a.id];
    }
  });

  const seed = (cfg.seed >>> 0) || 1;
  const rng = mulberry32(seed);

  function roundOrder(round: number, biome: BiomeId): string[] {
    const r = mulberry32(seed + round * 7919 + biome.length * 97 + 13);
    const biomeAnimals = BIOMES[biome].animals;
    const order: string[] = [];

    if (cfg.order === 'intercalado') {
      const rem: Record<string, number> = {};
      biomeAnimals.forEach((a) => (rem[a.id] = counts[a.id]));
      let pool = biomeAnimals.map((a) => a.id);
      while (pool.length) {
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(r() * (i + 1));
          const t = pool[i];
          pool[i] = pool[j];
          pool[j] = t;
        }
        for (let i = 0; i < pool.length; i++) {
          if (rem[pool[i]] > 0) {
            order.push(pool[i]);
            rem[pool[i]]--;
          }
        }
        pool = pool.filter((id) => rem[id] > 0);
      }
    } else {
      const ids = biomeAnimals.map((a) => a.id);
      if (round > 0) {
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(r() * (i + 1));
          const t = ids[i];
          ids[i] = ids[j];
          ids[j] = t;
        }
      }
      for (let i = 0; i < ids.length; i++) {
        for (let j = 0; j < counts[ids[i]]; j++) {
          order.push(ids[i]);
        }
      }
    }
    return order;
  }

  type RawSeg = Omit<TimelineSeg, 'i' | 't0' | 't1'>;

  function genBiomePass(round: number, biome: BiomeId, fromBiome?: BiomeId): RawSeg[] {
    const out: RawSeg[] = [];
    if (fromBiome) {
      out.push({
        type: 'transition',
        dur: transDur,
        round,
        biome,
        fromBiome,
        toBiome: biome,
      });
    } else if (round > 0) {
      out.push({ type: 'restock', dur: RESTOCK, round, biome });
    }

    const order = roundOrder(round, biome);
    const biomeAnimals = BIOMES[biome].animals;
    const idxc: Record<string, number> = {};
    biomeAnimals.forEach((a) => (idxc[a.id] = 0));
    let last: string | null = null;
    let feedStep = 0;

    order.forEach((id) => {
      if (cfg.order === 'intercalado') {
        if (last === null && feedMode !== 'quem-come') {
          out.push({ type: 'banner', dur: BANNER, round, biome, mixed: true });
        }
      } else if (id !== last && feedMode !== 'quem-come') {
        out.push({ type: 'banner', dur: BANNER, round, biome, animal: id });
      }

      const idx = idxc[id]++;

      // Quem Come? Visual quiz prompt before each animal's first bite
      if (feedMode === 'quem-come' && (idx === 0 || cfg.order === 'intercalado')) {
        out.push({
          type: 'quiz',
          dur: quizDur,
          round,
          biome,
          animal: id,
          seed: Math.floor(rng() * 1e9),
        });
      }

      // Comida Errada? Funny wrong food spit gag every 2nd animal's first feed
      if (feedMode === 'comida-errada' && idx === 0 && feedStep % 2 === 0) {
        const curIdx = getAnimalIndexInBiome(id, biome);
        const other = biomeAnimals[(curIdx + 2) % biomeAnimals.length];
        out.push({
          type: 'wrong-feed',
          dur: wrongDur,
          round,
          biome,
          animal: id,
          wrongFoodKind: other.food,
          seed: Math.floor(rng() * 1e9),
        });
      }

      out.push({
        type: 'feed',
        dur: feedDur,
        round,
        biome,
        animal: id,
        idx,
        seed: Math.floor(rng() * 1e9),
      });
      out.push({ type: 'gap', dur: gap, round, biome, animal: id });
      last = id;
      feedStep++;
    });
    return out;
  }

  function genFullCycle(round: number): RawSeg[] {
    let out: RawSeg[] = [];
    for (let bIdx = 0; bIdx < biomesSequence.length; bIdx++) {
      const b = biomesSequence[bIdx];
      const prevB = bIdx > 0 ? biomesSequence[bIdx - 1] : round > 0 ? biomesSequence[biomesSequence.length - 1] : undefined;
      out = out.concat(genBiomePass(round, b, prevB));
    }
    return out;
  }

  const firstBiome = biomesSequence[0];
  const lastBiome = biomesSequence[biomesSequence.length - 1];
  const target = cfg.target || 0;
  let list: RawSeg[] = [{ type: 'intro', dur: INTRO, round: 0, biome: firstBiome }];
  let rounds = 1;
  let scale = 1;

  const r0 = genFullCycle(0);
  const roundDur = r0.reduce((s, x) => s + x.dur, 0);
  const natural = INTRO + roundDur + FINALE;

  if (target > 0 && target <= natural) {
    list = list.concat(r0);
    scale = target / natural;
  } else if (target > 0) {
    let remaining = target - INTRO - FINALE;
    let round = 0;
    const placed: RawSeg[] = [];
    while (round < 120) {
      const rs = genFullCycle(round);
      let fed = 0;
      for (let i = 0; i < rs.length; i++) {
        const s = rs[i];
        if (s.type === 'feed') {
          if (s.dur > remaining) break;
        } else if (s.type === 'banner' || s.type === 'restock' || s.type === 'transition' || s.type === 'wrong-feed' || s.type === 'quiz') {
          if (s.dur + feedDur > remaining) break;
        } else if (s.type === 'gap') {
          if (remaining <= 0.001) break;
          s.dur = Math.min(s.dur, remaining);
        }
        placed.push(s);
        remaining -= s.dur;
        if (s.type === 'feed') fed++;
        if (remaining <= 0.001) break;
      }
      if (!fed) break;
      round++;
      if (remaining < feedDur * 1.02) break;
    }
    rounds = Math.max(1, round);
    if (remaining > 0.001) {
      const gaps = placed.filter((x) => x.type === 'gap');
      if (gaps.length) {
        const add = remaining / gaps.length;
        gaps.forEach((x) => (x.dur += add));
      } else {
        placed.push({ type: 'idle', dur: remaining, round: rounds - 1, biome: lastBiome });
      }
    }
    list = list.concat(placed);
  } else {
    list = list.concat(r0);
  }

  const finalBiome = list.length ? list[list.length - 1].biome : lastBiome;
  list.push({ type: 'finale', dur: FINALE, round: rounds - 1, biome: finalBiome });

  let t = 0;
  const segs: TimelineSeg[] = list.map((s, i) => {
    const seg: TimelineSeg = {
      ...s,
      i,
      t0: t * scale,
      t1: (t + s.dur) * scale,
      dur: s.dur * scale,
    };
    t += s.dur;
    return seg;
  });

  const duration = t * scale;
  const introEnd = INTRO * scale;
  const finaleStart = duration - FINALE * scale;
  const events = segs.filter((s) => s.type === 'feed');
  const wrongEvents = segs.filter((s) => s.type === 'wrong-feed');
  const eventMap: Record<string, TimelineSeg> = {};
  const restockT: Record<string, number> = {};
  const perms: Record<string, number[]> = {};

  segs.forEach((s) => {
    const key = `${s.round}_${s.biome}`;
    if (s.type === 'restock') {
      restockT[key] = s.t0;
    } else if (s.type === 'transition') {
      restockT[key] = s.t0 + s.dur * 0.52;
    } else if (s.round === 0 && s.biome === firstBiome && restockT[key] == null) {
      restockT[key] = 0;
    }
  });

  events.forEach((ev) => {
    const ai = getAnimalIndexInBiome(ev.animal!, ev.biome);
    const pk = `${ev.round}_${ev.biome}_${ev.animal}`;
    if (!perms[pk]) {
      const pr = mulberry32(seed + ev.round * 131 + ai * 17 + 7);
      const arr: number[] = [];
      for (let q = 0; q < counts[ev.animal!]; q++) arr.push(q);
      for (let q2 = arr.length - 1; q2 > 0; q2--) {
        const j2 = Math.floor(pr() * (q2 + 1));
        const tmp = arr[q2];
        arr[q2] = arr[j2];
        arr[j2] = tmp;
      }
      perms[pk] = arr;
    }
    const er = mulberry32(ev.seed || 1);
    ev.slot = perms[pk][ev.idx!];
    ev.arcH = 170 + er() * 130;
    ev.side = (er() - 0.5) * 180;
    const foodId = getEffectiveFoodKind(ev.animal!, feedMode);
    const baseSpin =
      foodId === 'libelula' || foodId === 'minhoca' || foodId === 'plancton' || foodId === 'pocao' || foodId === 'mamadeira' || foodId === 'boloaniversario'
        ? 0.45
        : foodId === 'bateria' || foodId === 'chip'
          ? 0.6
          : 1.15;
    ev.spins = baseSpin * (0.8 + er() * 0.5);
    ev.rot0 = (er() - 0.5) * 0.6;
    ev.phase = er() * Math.PI * 2;
    eventMap[`${ev.round}_${ev.animal}_${ev.idx}`] = ev;
  });

  const byAnimal: Record<string, TimelineSeg[]> = {};
  ALL_ANIMALS.forEach((a) => {
    byAnimal[a.id] = events.filter((e) => e.animal === a.id);
  });

  const phases: PhaseMarker[] = [
    { t0: 0, t1: introEnd, label: 'ABERTURA', color: BIOMES[firstBiome].accent, kind: 'intro', biome: firstBiome },
  ];
  let cur: PhaseMarker | null = null;
  for (let idx = 0; idx < segs.length; idx++) {
    const s = segs[idx];
    if (s.type === 'transition') {
      if (cur) {
        cur.t1 = s.t0;
        phases.push(cur);
      }
      phases.push({
        t0: s.t0,
        t1: s.t1,
        label:
          s.toBiome === 'mar' || s.toBiome === 'aquario'
            ? `MERGULHO → ${BIOMES[s.toBiome].shortName.toUpperCase()}`
            : `→ ${BIOMES[s.toBiome!].shortName.toUpperCase()}`,
        color: BIOMES[s.toBiome!].accent,
        kind: 'transition',
        biome: s.toBiome!,
      });
      cur = null;
    } else if (s.type === 'restock') {
      if (cur) {
        cur.t1 = s.t0;
        phases.push(cur);
      }
      cur = { t0: s.t0, t1: s.t1, label: 'MAIS COMIDA', color: '#FFB03A', kind: 'restock', biome: s.biome };
    } else if (s.type === 'banner' || (s.type === 'quiz' && (!cur || cur.biome !== s.biome))) {
      const lbl = s.mixed
        ? `${BIOMES[s.biome].shortName.toUpperCase()} · R${s.round + 1}`
        : `${getAnimalById(s.animal!).name}${rounds > 1 ? ` · R${s.round + 1}` : ''}`;
      const col = s.mixed ? BIOMES[s.biome].accent : getAnimalById(s.animal!).color;
      if (cur && cur.kind === 'restock') {
        cur.label = lbl;
        cur.color = col;
        cur.t1 = s.t1;
        cur.kind = 'group';
      } else {
        if (cur) {
          cur.t1 = s.t0;
          phases.push(cur);
        }
        cur = { t0: s.t0, t1: s.t1, label: lbl, color: col, kind: 'group', biome: s.biome };
      }
    } else if (s.type === 'feed' || s.type === 'wrong-feed' || s.type === 'quiz' || s.type === 'gap' || s.type === 'idle') {
      if (cur) cur.t1 = s.t1;
    }
  }
  if (cur) {
    cur.t1 = finaleStart;
    phases.push(cur);
  }
  phases.push({ t0: finaleStart, t1: duration, label: 'FINAL', color: '#FF7BAC', kind: 'finale', biome: finalBiome });

  const isBaby = feedMode === 'bebe-mamadeira';
  const triggers: AudioTrigger[] = [];
  BIOMES[firstBiome].animals.forEach((a, i) => {
    triggers.push({ t: (0.5 + i * 0.45) * scale + 0.08, k: 'pop' });
    triggers.push({ t: (0.5 + i * 0.45) * scale + 0.2, k: 'voice', animal: a.id, g: 0.5, baby: isBaby });
  });
  triggers.push({ t: introEnd - 0.8 * scale, k: 'pop', g: 0.7 });

  segs.forEach((s) => {
    if (s.type === 'banner') {
      triggers.push({ t: s.t0 + 0.06, k: feedMode === 'aniversario' ? 'party' : 'pop', g: 0.65 });
    } else if (s.type === 'restock') {
      triggers.push({ t: s.t0 + 0.3, k: 'pop' });
    } else if (s.type === 'quiz') {
      triggers.push({ t: s.t0 + 0.08, k: 'pop', g: 0.55 });
      triggers.push({ t: s.t0 + s.dur * 0.88, k: 'chime', g: 0.75 });
    } else if (s.type === 'wrong-feed') {
      const d = s.dur;
      triggers.push({ t: s.t0 + 0.04, k: 'pop', g: 0.7 });
      triggers.push({ t: s.t0 + d * 0.14, k: 'whoosh' });
      triggers.push({ t: s.t0 + d * 0.44, k: 'spit', animal: s.animal, g: 0.9 });
    } else if (s.type === 'transition') {
      if (s.toBiome === 'mar' || s.toBiome === 'aquario') {
        triggers.push({ t: s.t0 + s.dur * 0.12, k: 'dive', biome: s.toBiome });
      } else {
        triggers.push({ t: s.t0 + s.dur * 0.12, k: 'emerge', biome: s.toBiome });
      }
      BIOMES[s.toBiome!].animals.forEach((a, i) => {
        triggers.push({ t: s.t0 + s.dur * (0.58 + i * 0.06), k: 'pop', g: 0.65 });
      });
    } else if (s.type === 'feed') {
      const d = s.dur;
      triggers.push({ t: s.t0 + 0.03, k: 'pop', g: 0.8 });
      triggers.push({ t: s.t0 + d * 0.16, k: 'whoosh' });
      triggers.push({ t: s.t0 + d * 0.755, k: 'gulp' });
      triggers.push({ t: s.t0 + d * 0.8, k: 'chew', animal: s.animal });
      triggers.push({ t: s.t0 + d * 0.945, k: 'voice', animal: s.animal, baby: isBaby });
      triggers.push({ t: s.t0 + d * 0.985, k: 'bell', g: 0.5 });
    }
  });

  // Sleepy yawn trigger after last feeding in round if sleep mode or sleepFull reaction active
  if (feedMode === 'sono-noturno' || cfg.reactions?.sleepFull) {
    events.forEach((ev) => {
      const listA = (byAnimal[ev.animal!] || []).filter((x) => x.round === ev.round);
      if (listA.length && listA[listA.length - 1].i === ev.i) {
        const yt = ev.t1 + 0.85;
        if (yt < finaleStart - 0.5) {
          triggers.push({ t: yt, k: 'yawn', animal: ev.animal, g: 0.45 });
        }
      }
    });
  }

  triggers.push({ t: finaleStart + 0.12, k: feedMode === 'aniversario' ? 'party' : 'fanfare' });
  triggers.push({ t: finaleStart + 1.0, k: 'bell' });
  triggers.sort((x, y) => x.t - y.t);

  return {
    segs,
    events,
    wrongEvents,
    eventMap,
    byAnimal,
    restockT,
    phases,
    triggers,
    duration,
    introEnd,
    finaleStart,
    rounds,
    biomesSequence,
    counts,
    totalFoods,
    natural,
    seed,
    feedMode,
  };
}

export function findSeg(segs: TimelineSeg[], t: number): TimelineSeg {
  let lo = 0;
  let hi = segs.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (segs[mid].t0 <= t) lo = mid;
    else hi = mid - 1;
  }
  return segs[lo];
}

function pendingCountInRound(tl: TimelineData, id: string, round: number, t: number): number {
  const evs = tl.byAnimal[id] || [];
  let c = 0;
  for (let i = 0; i < evs.length; i++) {
    if (evs[i].round === round && evs[i].t0 > t) c++;
  }
  return c;
}

function doneCountInRound(tl: TimelineData, id: string, round: number, t: number): number {
  const evs = tl.byAnimal[id] || [];
  let c = 0;
  for (let i = 0; i < evs.length; i++) {
    if (evs[i].round === round && evs[i].t1 <= t) c++;
  }
  return c;
}

function lastEventEnd(tl: TimelineData, id: string, t: number): number | null {
  const evs = tl.byAnimal[id] || [];
  let lo = 0;
  let hi = evs.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (evs[mid].t1 <= t) lo = mid + 1;
    else hi = mid;
  }
  return lo > 0 ? evs[lo - 1].t1 : null;
}

export function wrongFlightPose(
  ev: TimelineSeg,
  from: { x: number; y: number },
  mouth: { x: number; y: number; rx: number; ry: number },
  box: BoxLayout,
  u: number,
  lay: StageLayout
): FoodPose | null {
  const kind = ev.wrongFoodKind || 'osso';
  const fs = lay.foodScale;
  const p0 = { x: from.x, y: from.y - 30 };
  const p3 = { x: mouth.x, y: mouth.y + 4 };
  const frame = Math.floor(u * ev.dur * 8) % 8;

  if (u < 0.42) {
    const v = easeInOut(u / 0.42);
    const arcY = Math.sin(v * Math.PI) * 140;
    return {
      kind,
      animal: ev.animal || box.id,
      x: lerp(p0.x, p3.x, v),
      y: lerp(p0.y, p3.y, v) - arcY,
      rot: v * 2.5,
      scale: fs * 1.05,
      alpha: 1,
      enter: false,
      shadow: { x: lerp(p0.x, p3.x, v), y: box.baseY + 8, s: 0.7, a: 0.14 },
      frame,
      id: null,
    };
  } else if (u < 0.94) {
    const v = easeOut((u - 0.42) / 0.52);
    const bounceY = Math.sin(v * Math.PI) * 150;
    return {
      kind,
      animal: ev.animal || box.id,
      x: lerp(p3.x, from.x + 30, v),
      y: lerp(p3.y, from.y, v) - bounceY,
      rot: -v * 6.2,
      scale: fs * (1.05 - 0.2 * v),
      alpha: 1 - Math.max(0, (v - 0.75) / 0.25),
      enter: false,
      shadow: null,
      frame,
      id: null,
      spitOut: true,
    };
  }
  return null;
}

export function flightPose(
  ev: { seed?: number; arcH?: number; side?: number; spins?: number; rot0?: number; phase?: number; dur: number; animal?: string },
  from: { x: number; y: number },
  mouth: { x: number; y: number; rx: number; ry: number },
  box: BoxLayout,
  u: number,
  lay: StageLayout,
  feedMode: FeedMode = 'normal'
): FoodPose | null {
  const fs = lay.foodScale;
  const aid = ev.animal || box.id;
  const kind = getEffectiveFoodKind(aid, feedMode);
  const frame = Math.floor((ev.phase || 0) + u * ev.dur * 8) % 8;

  // Chuva de Comida: float down gracefully from sky on a parachute!
  if (feedMode === 'chuva-comida') {
    const startX = mouth.x + (ev.side || 0) * 0.45;
    const startY = -120;
    const targetY = mouth.y - mouth.ry - 24;
    if (u < 0.62) {
      const v = easeInOut(u / 0.62);
      const swayX = Math.sin(u * 14 + (ev.phase || 0)) * 28 * (1 - v);
      const x = lerp(startX, mouth.x, v) + swayX;
      const y = lerp(startY, targetY, v);
      return {
        kind,
        animal: aid,
        x,
        y,
        rot: Math.sin(u * 10) * 0.16,
        scale: fs * 1.05,
        alpha: 1,
        enter: false,
        shadow: { x, y: box.baseY + 8, s: 0.45 + v * 0.3, a: 0.12 * v },
        frame,
        id: null,
        parachute: true,
      };
    } else if (u < 0.78) {
      const v3 = easeIn((u - 0.62) / 0.16);
      return {
        kind,
        animal: aid,
        x: mouth.x,
        y: lerp(targetY, mouth.y + 6, v3),
        rot: 0,
        scale: fs * (1.05 - 0.52 * v3),
        alpha: v3 < 0.7 ? 1 : 1 - (v3 - 0.7) / 0.3,
        enter: true,
        shadow: null,
        frame,
        id: null,
      };
    }
    return null;
  }

  const liftH = 46;
  const p0 = { x: from.x, y: from.y - liftH };
  const p3 = { x: mouth.x, y: mouth.y - mouth.ry - 26 };
  const side = ev.side || 0;
  const arcH = ev.arcH || 180;
  const p1 = { x: p0.x + (p3.x - p0.x) * 0.2 + side, y: p0.y - arcH };
  const p2 = { x: p3.x - (p3.x - p0.x) * 0.12, y: p3.y - arcH * 0.7 };

  let x = from.x;
  let y = from.y;
  let rot = 0;
  let scale = fs;
  let alpha = 1;
  let enter = false;
  const sh = { x: from.x, y: from.y + 30, s: 1, a: 0.16 };

  if (u < 0.16) {
    const v = easeOut(u / 0.16);
    x = from.x;
    y = from.y - liftH * v;
    rot = (ev.rot0 || 0) * 0.3 + v * 0.15;
    scale = fs * (1 + 0.08 * v);
    sh.s = 1 - 0.4 * v;
    sh.a = 0.16 * (1 - 0.5 * v);
  } else if (u < 0.6) {
    const v2 = easeInOut((u - 0.16) / 0.44);
    const b = bez3(p0, p1, p2, p3, v2);
    x = b.x;
    y = b.y;
    rot = (ev.rot0 || 0) + (ev.spins || 0.8) * Math.PI * 2 * v2;
    if (kind === 'minhoca' || kind === 'libelula' || kind === 'sardinha' || kind === 'mamadeira' || kind === 'boloaniversario') {
      rot = Math.sin(u * 18) * 0.22;
    }
    scale = fs * (1.08 + 0.14 * Math.sin(v2 * Math.PI));
    sh.x = x;
    sh.y = lerp(from.y + 30, box.baseY + 10, v2);
    sh.s = 1 - 0.55 * v2;
    sh.a = 0.16 * (1 - 0.75 * v2);
  } else if (u < 0.78) {
    const v3 = easeIn((u - 0.6) / 0.18);
    x = lerp(p3.x, mouth.x, v3);
    y = lerp(p3.y, mouth.y + 6, v3);
    scale = fs * (1.08 - 0.55 * v3);
    rot = lerp((ev.rot0 || 0) + (ev.spins || 0.8) * Math.PI * 2, 0.1, v3);
    alpha = v3 < 0.7 ? 1 : 1 - (v3 - 0.7) / 0.3;
    enter = true;
    sh.a = 0;
  } else {
    return null;
  }

  return { kind, animal: aid, x, y, rot, scale, alpha, enter, shadow: sh, frame, id: null };
}

export function applyFeed(p: AnimalPose, u: number, pose: { x: number } | null, box: BoxLayout, aid: string) {
  const freq = aid === 'vaca' || aid === 'hipopotamo' || aid === 'baleia' || aid === 'capivara' ? 2 : 3;
  if (u < 0.16) {
    p.mouth = 0.22 + 0.3 * easeIn(u / 0.16);
  } else if (u < 0.6) {
    const v = (u - 0.16) / 0.44;
    p.mouth = 0.5 + 0.65 * easeIn(clamp((v - 0.4) / 0.6, 0, 1));
    if (pose) {
      p.pupilX = clamp((pose.x - box.cx) / 300, -1, 1);
      p.pupilY = -0.3;
      p.tilt += clamp((pose.x - box.cx) / 1600, -0.07, 0.07);
    }
  } else if (u < 0.78) {
    p.mouth = 1.25;
    p.pupilY = 0.35;
    p.pupilX = 0;
  } else if (u < 0.94) {
    const c = (u - 0.78) / 0.16;
    p.chew = c;
    p.mouth = 0.3 + 0.7 * Math.abs(Math.sin(c * Math.PI * freq));
    p.jaw = Math.sin(c * Math.PI * freq * 2) * 3;
    p.tilt += Math.sin(c * Math.PI * freq * 2) * 0.04;
    p.ear = Math.max(p.ear, 0.6);
    p.blink = 0;
  } else {
    const r = (u - 0.94) / 0.06;
    p.happy = Math.sin(Math.min(1, r) * (Math.PI / 2));
    p.ear = 1;
    p.mouth = 0.45 + 0.2 * Math.sin(r * Math.PI * 4);
    p.wing = Math.abs(Math.sin(r * Math.PI * 5));
    p.bubble = 0;
  }
  if (u >= 0.5) p.bubble = 0;
}

export function pushBurst(
  arr: Particle[],
  ev: { seed?: number; animal: string },
  age: number,
  mouth: { x: number; y: number },
  life = 1.15
) {
  const r = mulberry32((ev.seed || 1) + 5);
  const def = getAnimalById(ev.animal);
  const types = def.burstTypes;
  const cols = def.burstColors;
  for (let i = 0; i < 12; i++) {
    arr.push({
      x0: mouth.x + (r() - 0.5) * 28,
      y0: mouth.y - 12,
      vx: (r() - 0.5) * 250,
      vy: -135 - r() * 195,
      g: def.biome === 'mar' || def.biome === 'aquario' ? 140 : 320,
      age,
      life,
      type: types[Math.floor(r() * types.length)],
      color: cols[Math.floor(r() * cols.length)],
      size: 11 + r() * 11,
      rot0: r() * 6.28,
      vr: (r() - 0.5) * 7,
      sway: def.biome === 'mar' || def.biome === 'aquario' ? 24 : 0,
      ph: r() * 6.28,
    });
  }
}

function pushCrumbs(arr: Particle[], ev: { seed?: number; animal?: string }, ca: number, mouth: { x: number; y: number }) {
  const r = mulberry32((ev.seed || 1) + 9);
  const def = getAnimalById(ev.animal!);
  const col = def.burstColors[0];
  for (let k = 0; k < 6; k++) {
    const age = ca - k * 0.05;
    if (age > 0 && age < 0.45) {
      arr.push({
        x0: mouth.x + (r() - 0.5) * 30,
        y0: mouth.y + 8,
        vx: (r() - 0.5) * 120,
        vy: 30 + r() * 50,
        g: def.biome === 'mar' || def.biome === 'aquario' ? 180 : 520,
        age,
        life: 0.45,
        type: def.biome === 'mar' || def.biome === 'aquario' ? 'bubble' : 'dot',
        color: col,
        size: 3.5 + r() * 3,
        rot0: 0,
        vr: 0,
        sway: 0,
        ph: 0,
      });
    }
  }
}

export function pushFinale(arr: Particle[], tl: TimelineData, lay: StageLayout, biome: BiomeId, t: number) {
  const fAge = t - tl.finaleStart;
  const r = mulberry32(tl.seed + 777);
  const cols =
    biome === 'mar' || biome === 'aquario'
      ? ['#38BDF8', '#5EEAD4', '#FDE047', '#F472B6', '#BAE6FD', '#FFFFFF']
      : ['#FF5D5D', '#FFB03A', '#FFD34D', '#5FC46E', '#4FB8FF', '#FF7BAC'];
  const types: Particle['type'][] =
    biome === 'mar' || biome === 'aquario'
      ? ['bubble', 'star', 'confetti', 'bubble', 'sparkle', 'heart']
      : ['confetti', 'star', 'confetti', 'dot', 'confetti', 'heart'];

  for (let i = 0; i < 85; i++) {
    const born = r() * 2.4;
    const x0 = r() * lay.W;
    const vy = 150 + r() * 170;
    const ph = r() * 6.28;
    const col = cols[Math.floor(r() * cols.length)];
    const tp = types[Math.floor(r() * types.length)];
    const sz = 9 + r() * 12;
    const rot0 = r() * 6.28;
    const vr = (r() - 0.5) * 8;
    const age = fAge - born;
    if (age <= 0) continue;
    const life = (lay.H + 80) / vy;
    if (age > life) continue;
    arr.push({
      x0,
      y0: -30,
      vx: 0,
      vy,
      g: 0,
      age,
      life: life + 1,
      type: tp,
      color: col,
      size: sz,
      rot0,
      vr,
      sway: 46,
      ph,
    });
  }
  BIOMES[biome].animals.forEach((a, ai) => {
    const age2 = fAge - 0.3 - ai * 0.12;
    if (age2 > 0 && age2 < 1.4) {
      pushBurst(arr, { seed: tl.seed + ai * 31, animal: a.id }, age2, mouthStatic(a.id, lay.boxes[ai]), 1.4);
    }
  });
}

export function computeScene(
  t: number,
  tl: TimelineData,
  cfg: StudioConfig,
  manualTrans: TransitionState | null
): { scene: SceneState; lay: StageLayout } {
  const seg = findSeg(tl.segs, t);
  const round = seg.round != null ? seg.round : 0;
  const finale = seg.type === 'finale';
  const fu = finale ? (t - seg.t0) / seg.dur : 0;
  const feedMode: FeedMode = cfg.feedMode || tl.feedMode || 'normal';
  const reactions = cfg.reactions || {
    belly: true,
    heartEyes: true,
    foodDance: true,
    sleepFull: true,
    grossSpit: true,
    starEyes: true,
    blushGlow: true,
    hungryRumble: true,
  };

  let activeBiome: BiomeId = seg.biome;
  let transition: TransitionState | null = null;

  if (seg.type === 'transition' && seg.fromBiome && seg.toBiome) {
    const u = clamp((t - seg.t0) / seg.dur, 0, 1);
    activeBiome = u < 0.5 ? seg.fromBiome : seg.toBiome;
    transition = { active: true, fromBiome: seg.fromBiome, toBiome: seg.toBiome, u };
  } else if (manualTrans && manualTrans.active) {
    transition = manualTrans;
    activeBiome = manualTrans.u < 0.5 ? manualTrans.fromBiome : manualTrans.toBiome;
  }

  const lay = computeLayout(cfg.format, activeBiome, tl.counts, feedMode);
  const activeAnimals = BIOMES[activeBiome].animals;

  const activeFeed = seg.type === 'feed' ? seg : null;
  const feedU = activeFeed ? (t - activeFeed.t0) / activeFeed.dur : 0;
  let activePose: FoodPose | null = null;
  if (activeFeed && activeFeed.animal) {
    const ai0 = getAnimalIndexInBiome(activeFeed.animal, activeBiome);
    const slot = lay.slots[activeFeed.animal]?.[activeFeed.slot || 0];
    if (slot) {
      activePose = flightPose(activeFeed, slot, mouthStatic(activeFeed.animal, lay.boxes[ai0]), lay.boxes[ai0], feedU, lay, feedMode);
    }
  }

  const activeWrong = seg.type === 'wrong-feed' ? seg : null;
  const wrongU = activeWrong ? (t - activeWrong.t0) / activeWrong.dur : 0;
  let wrongPose: FoodPose | null = null;
  if (activeWrong && activeWrong.animal) {
    const ai0 = getAnimalIndexInBiome(activeWrong.animal, activeBiome);
    const slots = lay.slots[activeWrong.animal];
    const slot = slots?.[0];
    if (slot) {
      wrongPose = wrongFlightPose(activeWrong, slot, mouthStatic(activeWrong.animal, lay.boxes[ai0]), lay.boxes[ai0], wrongU, lay);
    }
  }

  const animals: Record<string, AnimalPose> = {};
  activeAnimals.forEach((a, ai) => {
    const box = lay.boxes[ai];
    const p: AnimalPose = {
      pop: 1,
      bob: 0,
      tilt: 0,
      blink: 0,
      mouth: feedMode === 'fome-grande' ? 0.42 : 0.22,
      happy: 0,
      chew: -1,
      ear: 0.15,
      jaw: 0,
      wing: 0,
      pupilX: Math.sin(t * 0.5 + ai * 2) * 0.3,
      pupilY: 0.1,
      bubble: 0,
      shake: 0,
      glow: 0,
      belly: 0,
      heartEyes: 0,
      starEyes: 0,
      gross: 0,
      sleep: 0,
      dance: 0,
      rumble: 0,
      blush: reactions.blushGlow ? 1 : 0,
      baby: feedMode === 'bebe-mamadeira' ? 1 : 0,
      partyHat: feedMode === 'aniversario' ? 1 : 0,
      countBadge: null,
      quizQuestion: feedMode === 'quem-come' && seg.type === 'quiz',
    };

    if (seg.type === 'intro') {
      const st = (0.5 + ai * 0.45) * (tl.introEnd / 5.6);
      p.pop = backOut(clamp((t - st) / (0.68 * (tl.introEnd / 5.6)), 0, 1));
    } else if (transition && transition.active) {
      const u = transition.u;
      if (u < 0.5) {
        const stagger = ai * 0.045;
        const outU = clamp((u - stagger) / (0.42 - stagger * 0.4), 0, 1);
        p.pop = Math.max(0, 1 - backIn(outU));
      } else {
        const stagger = ai * 0.05;
        const inU = clamp((u - 0.5 - stagger) / 0.36, 0, 1);
        p.pop = backOut(inU);
      }
    }

    const isAqua = activeBiome === 'mar' || activeBiome === 'aquario';
    const marineBuoyancy = isAqua ? 5.5 : 3;
    p.bob = Math.sin(t * (isAqua ? 1.5 : 1.1) + ai * 1.7) * marineBuoyancy * p.pop;
    p.tilt = Math.sin(t * 0.7 + ai * 2.3) * 0.035;
    const cyc = (t * 0.31 + ai * 0.37) % 1;
    p.blink = cyc < 0.055 ? Math.sin((cyc / 0.055) * Math.PI) : 0;

    const pending = pendingCountInRound(tl, a.id, round, t);
    const doneCount = doneCountInRound(tl, a.id, round, t);
    const totalCount = tl.counts[a.id] || 3;

    if (reactions.belly) {
      p.belly = clamp(doneCount / Math.max(1, totalCount), 0, 1);
    }

    if (feedMode === 'fome-grande') {
      p.countBadge = { done: doneCount, total: totalCount };
    }

    if (!transition && pending > 0 && t > tl.introEnd + 0.1 && !finale) {
      p.bubble = 0.75 + 0.25 * Math.sin(t * 2.2 + ai);
      if (reactions.hungryRumble && (feedMode === 'fome-grande' || (activeFeed?.animal === a.id && feedU < 0.35))) {
        p.rumble = 1;
      }
    }

    const last = lastEventEnd(tl, a.id, t);
    if (last != null && t >= last && t - last < 0.9) {
      p.happy = Math.max(p.happy, 1 - (t - last) / 0.9);
      p.ear = Math.max(p.ear, p.happy);
    }

    if (activeFeed && activeFeed.animal === a.id) {
      applyFeed(p, feedU, activePose, box, a.id);
    }

    if (activeWrong && activeWrong.animal === a.id) {
      if (wrongU < 0.42) {
        p.mouth = 0.7;
        p.pupilY = -0.25;
      } else if (wrongU < 0.9) {
        p.gross = reactions.grossSpit || feedMode === 'comida-errada' ? 1 : 0;
        p.shake = Math.sin(wrongU * 36) * 0.14;
        p.mouth = 0.65;
        p.bubble = 0;
      }
    }

    if (seg.type === 'quiz' && seg.animal === a.id) {
      p.ear = 0.85;
      p.tilt = Math.sin(t * 6) * 0.08;
    }

    if (seg.type === 'idle') {
      const ir = mulberry32(tl.seed + seg.i * 3);
      if (Math.floor(ir() * 5) === ai) {
        p.tilt += Math.sin(t * 3.2) * 0.09;
        p.bob += Math.sin(t * 4.1) * 4;
        p.ear = 0.8;
      }
    }

    // Expressive reaction states
    if (reactions.heartEyes && p.happy > 0.25) {
      p.heartEyes = p.happy;
    }
    if (reactions.starEyes && p.mouth > 0.65 && p.gross < 0.3) {
      p.starEyes = clamp((p.mouth - 0.65) / 0.5, 0, 1);
    }
    if (reactions.foodDance && (p.happy > 0.2 || (activeFeed?.animal === a.id && feedU < 0.2))) {
      p.dance = 1;
    }

    // Sleeping peacefully when full
    if ((feedMode === 'sono-noturno' || reactions.sleepFull) && pending === 0 && last != null && t - last > 0.95 && !finale && !transition) {
      p.sleep = 1;
      p.happy = 0;
      p.heartEyes = 0;
      p.starEyes = 0;
      p.dance = 0;
      p.bubble = 0;
      p.mouth = 0.14;
      p.bob = Math.sin(t * 1.4 + ai) * 2.5;
    }

    if (finale) {
      p.sleep = 0;
      p.happy = 1;
      p.heartEyes = reactions.heartEyes ? 1 : 0;
      p.dance = reactions.foodDance ? 1 : 0;
      p.bob = Math.sin(t * 4 + ai * 1.3) * 7;
      p.tilt = Math.sin(t * 3 + ai * 2) * 0.08;
      p.ear = 1;
      p.mouth = 0.5 + 0.25 * Math.sin(t * 5 + ai);
      p.wing = Math.abs(Math.sin(t * 6 + ai));
      p.bubble = 0;
    }

    if (cfg.focus === a.id) p.glow = 1;
    animals[a.id] = p;
  });

  const foods: FoodPose[] = [];
  if (!finale && !(transition && transition.active && transition.u < 0.52)) {
    const restockTime = tl.restockT[`${round}_${activeBiome}`] ?? tl.introEnd - 0.9;
    activeAnimals.forEach((a, ai) => {
      const n = tl.counts[a.id] || 3;
      const effKind = getEffectiveFoodKind(a.id, feedMode);
      for (let idx = 0; idx < n; idx++) {
        const ev = tl.eventMap[`${round}_${a.id}_${idx}`];
        if (!ev) continue;
        const slot = lay.slots[a.id]?.[ev.slot || 0];
        if (!slot) continue;
        if (t < ev.t0) {
          const appearBase = round === 0 && activeBiome === tl.biomesSequence[0] ? tl.introEnd - 0.95 : restockTime + 0.15;
          const appear = appearBase + ai * 0.1 + idx * 0.06;
          const pop =
            transition && transition.active
              ? backOut(clamp((transition.u - 0.55 - ai * 0.04) / 0.3, 0, 1))
              : backOut(clamp((t - appear) / 0.45, 0, 1));
          if (pop <= 0.001) continue;
          const isAqua = activeBiome === 'mar' || activeBiome === 'aquario';
          const swayY = isAqua ? Math.sin(t * 1.8 + (ev.phase || 0)) * 6 : Math.sin(t * 1.4 + (ev.phase || 0)) * 4;
          foods.push({
            kind: effKind,
            animal: a.id,
            x: slot.x,
            y: slot.y + swayY,
            rot: (ev.rot0 || 0) * 0.3 + Math.sin(t * 1.1 + (ev.phase || 0)) * 0.07,
            scale: pop * lay.foodScale,
            alpha: 1,
            enter: false,
            shadow: { x: slot.x, y: slot.y + 30, s: pop, a: isAqua ? 0.1 : 0.16 },
            frame: Math.floor(t * 6 + (ev.phase || 0)) % 8,
            id: `${round}_${a.id}_${idx}`,
            rest: true,
            mystery: feedMode === 'surpresa',
          });
        } else if (t < ev.t1) {
          const pose = flightPose(ev, slot, mouthStatic(a.id, lay.boxes[ai]), lay.boxes[ai], (t - ev.t0) / ev.dur, lay, feedMode);
          if (pose) {
            pose.id = `${round}_${a.id}_${idx}`;
            pose.rest = false;
            foods.push(pose);
          }
        }
      }
    });
  }

  if (wrongPose) {
    foods.push(wrongPose);
  }

  const particles: Particle[] = [];
  tl.events.forEach((ev) => {
    if (ev.biome !== activeBiome) return;
    const rt = ev.t0 + ev.dur * 0.94;
    const age = t - rt;
    if (age >= 0 && age < 1.15) {
      const ai = getAnimalIndexInBiome(ev.animal!, activeBiome);
      pushBurst(particles, { seed: ev.seed, animal: ev.animal! }, age, mouthStatic(ev.animal!, lay.boxes[ai]), 1.15);
    }
    const ct = ev.t0 + ev.dur * 0.8;
    const ca = t - ct;
    if (ca >= 0 && ca < ev.dur * 0.16) {
      const ai = getAnimalIndexInBiome(ev.animal!, activeBiome);
      pushCrumbs(particles, ev, ca, mouthStatic(ev.animal!, lay.boxes[ai]));
    }
  });

  if (finale) {
    pushFinale(particles, tl, lay, activeBiome, t);
  }

  const banners: BannerState[] = [];
  if (seg.type === 'banner') {
    banners.push({
      kind: feedMode === 'aniversario' ? 'birthday' : 'group',
      animal: seg.animal,
      mixed: !!seg.mixed,
      u: (t - seg.t0) / seg.dur,
    });
  } else if (seg.type === 'wrong-feed' && wrongU > 0.42 && wrongU < 0.94) {
    banners.push({
      kind: 'wrong',
      animal: seg.animal,
      wrongFoodKind: seg.wrongFoodKind,
      u: (wrongU - 0.42) / 0.52,
    });
  } else if (seg.type === 'restock') {
    banners.push({ kind: 'restock', u: (t - seg.t0) / seg.dur });
  } else if (seg.type === 'transition' && seg.fromBiome && seg.toBiome) {
    banners.push({ kind: 'transition', fromBiome: seg.fromBiome, toBiome: seg.toBiome, u: (t - seg.t0) / seg.dur });
  } else if (manualTrans && manualTrans.active) {
    banners.push({ kind: 'transition', fromBiome: manualTrans.fromBiome, toBiome: manualTrans.toBiome, u: manualTrans.u });
  } else if (finale) {
    banners.push({ kind: 'finale', u: fu });
  }

  const quizPrompt =
    seg.type === 'quiz' && seg.animal
      ? {
          animalId: seg.animal,
          foodKind: getEffectiveFoodKind(seg.animal, feedMode),
          revealed: (t - seg.t0) / seg.dur > 0.72,
        }
      : null;

  const titleU = seg.type === 'intro' ? backOut(clamp((t - 0.15) / 0.6, 0, 1)) : 1;

  return {
    lay,
    scene: {
      t,
      biome: activeBiome,
      feedMode,
      transition,
      activeAnimals,
      animals,
      foods,
      particles,
      banners,
      title: { u: titleU, t },
      finale: finale ? fu : 0,
      focus: cfg.focus || 'all',
      hoverId: null,
      quizPrompt,
    },
  };
}
