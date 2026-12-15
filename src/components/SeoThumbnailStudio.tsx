import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  Globe,
  Hash,
  Image as ImageIcon,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Tag,
  Type,
  X,
} from 'lucide-react';
import type { StudioRenderer } from '../engine/art';
import { ALL_ANIMALS, BIOME_ORDER, BIOMES } from '../engine/biomes';
import {
  generateSeoSuggestions,
  renderThumbnail,
  type ThumbnailBgMode,
  type ThumbnailConfig,
} from '../engine/thumbnail';
import type { SceneRoute, TimelineData, VideoFormat } from '../engine/types';

interface SeoThumbnailStudioProps {
  renderer: StudioRenderer | null;
  route: SceneRoute;
  format: VideoFormat;
  tl: TimelineData;
  onToast: (msg: string, kind?: 'ok' | 'warn' | 'info') => void;
}

const BG_OPTIONS: { id: ThumbnailBgMode; label: string }[] = [
  { id: 'split-brasil', label: 'Pantanal ↔ Amazônia' },
  { id: 'pantanal', label: 'Pantanal' },
  { id: 'amazonia', label: 'Amazônia' },
  { id: 'cerrado', label: 'Cerrado' },
  { id: 'split-gelo-deserto', label: 'Polo Norte ↔ Deserto' },
  { id: 'split-floresta-mar', label: 'Floresta ↔ Mar' },
  { id: 'split-halloween-robo', label: 'Halloween ↔ Robôs' },
  ...BIOME_ORDER.filter((b) => b !== 'pantanal' && b !== 'amazonia' && b !== 'cerrado').map((b) => ({
    id: b as ThumbnailBgMode,
    label: BIOMES[b].shortName,
  })),
];

const STAMP_PRESETS = ['NOVO!', 'BRASIL', '12 ANIMAIS', 'QUIZ!', 'ANIVERSÁRIO', 'FOME 3X', 'HALLOWEEN', 'ROBÔS', 'HD', ''];

function fmtDur(s: number): string {
  const sec = Math.max(0, Math.round(s));
  const m = Math.floor(sec / 60);
  return `${m < 10 ? '0' : ''}${m}:${sec % 60 < 10 ? '0' : ''}${sec % 60}`;
}

function getRouteDefaults(route: SceneRoute): { bgMode: ThumbnailBgMode; animalIds: string[]; title: string } {
  if (route === 'brasil-selvagem') {
    return { bgMode: 'split-brasil', animalIds: ['capivara', 'arara', 'boto'], title: 'ANIMAIS DO BRASIL!' };
  }
  if (route === 'gelo-deserto') {
    return { bgMode: 'split-gelo-deserto', animalIds: ['pinguim', 'camelo'], title: 'GELO VS DESERTO!' };
  }
  if (route === 'floresta-mar') {
    return { bgMode: 'split-floresta-mar', animalIds: ['raposa', 'baleia'], title: 'FLORESTA VS MAR!' };
  }
  if (route === 'halloween-robo') {
    return { bgMode: 'split-halloween-robo', animalIds: ['fantasminha', 'roborex'], title: 'HALLOWEEN VS ROBÔS!' };
  }
  if (route === 'tour-completo') {
    return { bgMode: 'split-brasil', animalIds: ['capivara', 'pinguim', 'alien'], title: 'VIAGEM DOS BICHINHOS!' };
  }
  const b = BIOMES[route];
  return {
    bgMode: route,
    animalIds: b.animals.slice(0, 2).map((a) => a.id),
    title: `${b.shortName.toUpperCase()}!`,
  };
}

export const SeoThumbnailStudio: React.FC<SeoThumbnailStudioProps> = ({
  renderer,
  route,
  format,
  tl,
  onToast,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [thumbDataUrl, setThumbDataUrl] = useState<string>('');
  const [showSafeZone, setShowSafeZone] = useState(true);
  const [animalFilter, setAnimalFilter] = useState('');

  const [thumbCfg, setThumbCfg] = useState<ThumbnailConfig>(() => {
    const def = getRouteDefaults(route);
    return {
      format,
      bgMode: def.bgMode,
      animalIds: def.animalIds,
      title: def.title,
      subtitle: 'QUEM COME O QUÊ?',
      stamp: 'NOVO!',
      expression: 'hungry',
      showRays: true,
      showArrows: true,
      showFoods: true,
    };
  });

  const suggestions = useMemo(() => generateSeoSuggestions(route, tl), [route, tl]);
  const [seoTitle, setSeoTitle] = useState(suggestions.titles[0]);
  const [seoDesc, setSeoDesc] = useState(suggestions.description);
  const [seoTags, setSeoTags] = useState<string[]>(suggestions.tags);
  const [newTagInput, setNewTagInput] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Sync SEO fields when route/mode updates
  useEffect(() => {
    setSeoTitle(suggestions.titles[0]);
    setSeoDesc(suggestions.description);
    setSeoTags(suggestions.tags);
  }, [suggestions]);

  useEffect(() => {
    const def = getRouteDefaults(route);
    setThumbCfg((prev) => ({ ...prev, bgMode: def.bgMode, animalIds: def.animalIds, title: def.title }));
  }, [route]);

  // Sync format when changed externally
  useEffect(() => {
    setThumbCfg((prev) => ({ ...prev, format }));
  }, [format]);

  // Render Thumbnail onto canvas whenever config or renderer updates
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || !renderer) return;
    renderThumbnail(cv, renderer, thumbCfg);
    try {
      setThumbDataUrl(cv.toDataURL('image/jpeg', 0.85));
    } catch {
      // ignore if canvas tainted
    }
  }, [renderer, thumbCfg]);

  const copyText = useCallback(
    async (text: string, label: string, key: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedField(key);
        setTimeout(() => setCopiedField((cur) => (cur === key ? null : cur)), 1600);
        onToast(`${label} copiado!`, 'ok');
      } catch {
        onToast('Não foi possível copiar automaticamente.', 'warn');
      }
    },
    [onToast]
  );

  const downloadThumbnail = (ext: 'png' | 'jpg') => {
    const cv = canvasRef.current;
    if (!cv) return;
    const mime = ext === 'png' ? 'image/png' : 'image/jpeg';
    const url = cv.toDataURL(mime, 0.92);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thumbnail-alimente-os-animais-${cv.width}x${cv.height}.${ext}`;
    a.click();
    onToast(`Thumbnail ${ext.toUpperCase()} baixada (${cv.width}×${cv.height})!`, 'ok');
  };

  const applySeoToPage = () => {
    document.title = seoTitle;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    const shortDesc = seoDesc.split('\n')[0].slice(0, 158);
    setMeta('meta[name="description"]', shortDesc);
    setMeta('meta[property="og:title"]', seoTitle);
    setMeta('meta[property="og:description"]', shortDesc);
    setMeta('meta[name="twitter:title"]', seoTitle);
    setMeta('meta[name="twitter:description"]', shortDesc);

    if (thumbDataUrl) {
      const ensureMeta = (attr: 'property' | 'name', key: string, val: string) => {
        let el = document.querySelector(`meta[${attr}="${key}"]`);
        if (!el) {
          el = document.createElement('meta');
          el.setAttribute(attr, key);
          document.head.appendChild(el);
        }
        el.setAttribute('content', val);
      };
      ensureMeta('property', 'og:image', thumbDataUrl);
      ensureMeta('name', 'twitter:image', thumbDataUrl);
    }
    onToast('Metadados SEO e capa aplicados à página!', 'ok');
  };

  const toggleHeroAnimal = (id: string) => {
    setThumbCfg((prev) => {
      const exists = prev.animalIds.includes(id);
      if (exists) {
        if (prev.animalIds.length <= 1) return prev;
        return { ...prev, animalIds: prev.animalIds.filter((x) => x !== id) };
      }
      const next = prev.animalIds.length >= 3 ? [...prev.animalIds.slice(1), id] : [...prev.animalIds, id];
      return { ...prev, animalIds: next };
    });
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newTagInput.trim().toLowerCase();
    if (!cleaned) return;
    if (!seoTags.includes(cleaned)) {
      setSeoTags((prev) => [...prev, cleaned]);
    }
    setNewTagInput('');
  };

  const titleLen = seoTitle.trim().length;
  const titleHealth =
    titleLen >= 30 && titleLen <= 70
      ? { label: 'Tamanho ideal para SEO', ok: true }
      : titleLen < 30
        ? { label: 'Título curto (ideal: 30–70 car.)', ok: false }
        : { label: 'Pode cortar na busca (> 70 car.)', ok: false };

  return (
    <div className="w-full max-w-[1720px] mx-auto p-4 lg:p-5 grid grid-cols-1 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-5 items-start">
      {/* LEFT COLUMN: Thumbnail Builder & Live Canvas */}
      <section className="space-y-4 min-w-0">
        {/* Live Thumbnail Stage */}
        <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-extrabold text-lg text-[#FFF5E6] flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-[#FFB03A]" />
                Criador de Thumbnail
              </h2>
              <p className="text-xs font-bold text-[#EAD7BC]/70 tabular-nums">
                Resolução final: {thumbCfg.format === '9:16' ? '1080 × 1920 (Shorts)' : '1280 × 720 (YouTube HD)'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSafeZone((v) => !v)}
                className={`px-3 py-1.5 rounded-xl font-display font-bold text-xs border flex items-center gap-1.5 cursor-pointer transition-colors ${
                  showSafeZone
                    ? 'bg-[#FFF5E6] text-[#332014] border-[#FFB03A]'
                    : 'bg-[#170F0B] text-[#EAD7BC]/80 border-[#4F3A28]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Prévia Tempo
              </button>
              <button
                type="button"
                onClick={() => downloadThumbnail('png')}
                className="px-3.5 py-2 rounded-xl font-display font-bold text-xs bg-gradient-to-b from-[#7CE08B] to-[#3FAE5C] text-[#103219] border border-[#2E8A46] hover:brightness-105 flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Baixar PNG
              </button>
              <button
                type="button"
                onClick={() => downloadThumbnail('jpg')}
                className="px-3.5 py-2 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-[#FF6B5D] to-[#FFB03A] text-[#33140A] border border-[#E0503F] hover:brightness-105 flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Baixar JPG
              </button>
            </div>
          </div>

          <div className="relative bg-[#170F0B] border-2 border-[#4F3A28] rounded-xl p-3 flex items-center justify-center overflow-hidden">
            <canvas
              ref={canvasRef}
              width={1280}
              height={720}
              className={`block max-w-full w-auto h-auto rounded-lg shadow-2xl ${
                thumbCfg.format === '9:16' ? 'max-h-[56vh]' : 'max-h-[48vh]'
              }`}
              aria-label="Prévia da thumbnail"
            />
            {showSafeZone && (
              <div className="absolute bottom-5 right-6 pointer-events-none px-2 py-0.5 rounded bg-black/85 text-white font-mono text-xs font-bold tabular-nums">
                {fmtDur(tl.duration)}
              </div>
            )}
          </div>
        </div>

        {/* Thumbnail Customizer Controls */}
        <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Format & Background */}
            <div className="space-y-3">
              <div>
                <span className="block text-xs font-bold text-[#EAD7BC]/75 mb-1.5">Formato da capa</span>
                <div className="grid grid-cols-2 gap-1.5 bg-[#170F0B] p-1 rounded-xl border border-[#4F3A28]">
                  {(['16:9', '9:16'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setThumbCfg((prev) => ({ ...prev, format: f }))}
                      className={`py-1.5 rounded-lg font-display font-bold text-xs cursor-pointer ${
                        thumbCfg.format === f ? 'bg-[#D9A05B] text-[#2B1E16]' : 'text-[#EAD7BC]/75 hover:text-[#FFF5E6]'
                      }`}
                    >
                      {f === '16:9' ? '16:9 · YouTube' : '9:16 · Shorts'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold text-[#EAD7BC]/75 mb-1.5">Cenário de fundo ({BG_OPTIONS.length})</span>
                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                  {BG_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setThumbCfg((prev) => ({ ...prev, bgMode: opt.id }))}
                      className={`px-2.5 py-1 rounded-xl font-display font-bold text-[11px] border cursor-pointer ${
                        thumbCfg.bgMode === opt.id
                          ? 'bg-[#FFF5E6] text-[#332014] border-[#FFB03A]'
                          : 'bg-[#170F0B] text-[#EAD7BC]/80 border-[#4F3A28] hover:border-[#D9A05B]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Text & Expression */}
            <div className="space-y-2.5">
              <div>
                <label htmlFor="thumbTitle" className="flex items-center gap-1.5 text-xs font-bold text-[#EAD7BC]/75 mb-1">
                  <Type className="w-3.5 h-3.5 text-[#FFB03A]" />
                  Título na capa
                </label>
                <input
                  id="thumbTitle"
                  type="text"
                  maxLength={32}
                  value={thumbCfg.title}
                  onChange={(e) => setThumbCfg((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full bg-[#170F0B] border-2 border-[#4F3A28] rounded-xl px-3 py-1.5 text-xs font-bold text-[#FFF5E6] focus:border-[#D9A05B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="thumbSub" className="block text-xs font-bold text-[#EAD7BC]/75 mb-1">
                    Subtítulo
                  </label>
                  <input
                    id="thumbSub"
                    type="text"
                    maxLength={28}
                    value={thumbCfg.subtitle}
                    onChange={(e) => setThumbCfg((prev) => ({ ...prev, subtitle: e.target.value }))}
                    className="w-full bg-[#170F0B] border-2 border-[#4F3A28] rounded-xl px-3 py-1.5 text-xs font-bold text-[#FFF5E6] focus:border-[#D9A05B] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="thumbStamp" className="block text-xs font-bold text-[#EAD7BC]/75 mb-1">
                    Selo de destaque
                  </label>
                  <select
                    id="thumbStamp"
                    value={thumbCfg.stamp}
                    onChange={(e) => setThumbCfg((prev) => ({ ...prev, stamp: e.target.value }))}
                    className="w-full bg-[#170F0B] border-2 border-[#4F3A28] rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#FFF5E6] focus:border-[#D9A05B] focus:outline-none"
                  >
                    {STAMP_PRESETS.map((s) => (
                      <option key={s || 'none'} value={s}>
                        {s || 'Sem selo'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Toggles & Expression */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#4F3A28]">
            <div className="flex items-center gap-1 bg-[#170F0B] p-1 rounded-xl border border-[#4F3A28]">
              <button
                type="button"
                onClick={() => setThumbCfg((prev) => ({ ...prev, expression: 'hungry' }))}
                className={`px-2.5 py-1 rounded-lg font-display font-bold text-xs cursor-pointer ${
                  thumbCfg.expression === 'hungry' ? 'bg-[#D9A05B] text-[#2B1E16]' : 'text-[#EAD7BC]/75'
                }`}
              >
                Boca Aberta
              </button>
              <button
                type="button"
                onClick={() => setThumbCfg((prev) => ({ ...prev, expression: 'happy' }))}
                className={`px-2.5 py-1 rounded-lg font-display font-bold text-xs cursor-pointer ${
                  thumbCfg.expression === 'happy' ? 'bg-[#D9A05B] text-[#2B1E16]' : 'text-[#EAD7BC]/75'
                }`}
              >
                Muito Feliz
              </button>
            </div>

            <label className="flex items-center gap-1.5 text-xs font-bold text-[#EAD7BC] cursor-pointer">
              <input
                type="checkbox"
                checked={thumbCfg.showRays}
                onChange={(e) => setThumbCfg((prev) => ({ ...prev, showRays: e.target.checked }))}
                className="accent-[#FFB03A] cursor-pointer"
              />
              Raios de luz
            </label>
            <label className="flex items-center gap-1.5 text-xs font-bold text-[#EAD7BC] cursor-pointer">
              <input
                type="checkbox"
                checked={thumbCfg.showFoods}
                onChange={(e) => setThumbCfg((prev) => ({ ...prev, showFoods: e.target.checked }))}
                className="accent-[#FFB03A] cursor-pointer"
              />
              Alimentos
            </label>
            <label className="flex items-center gap-1.5 text-xs font-bold text-[#EAD7BC] cursor-pointer">
              <input
                type="checkbox"
                checked={thumbCfg.showArrows}
                onChange={(e) => setThumbCfg((prev) => ({ ...prev, showArrows: e.target.checked }))}
                className="accent-[#FFB03A] cursor-pointer"
              />
              Setas
            </label>
          </div>

          {/* Featured Animals Selector (1 to 3 characters from all 90) */}
          <div className="space-y-2 pt-2 border-t border-[#4F3A28]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#EAD7BC]/80">
              <span>Personagens em destaque (1 a 3 de {ALL_ANIMALS.length})</span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Filtrar animal ou bioma…"
                  value={animalFilter}
                  onChange={(e) => setAnimalFilter(e.target.value)}
                  className="bg-[#170F0B] border border-[#4F3A28] rounded-lg px-2 py-1 text-[11px] font-bold text-[#FFF5E6] focus:border-[#D9A05B] focus:outline-none w-44"
                />
                <span className="tabular-nums text-[#FFB03A]">{thumbCfg.animalIds.length}/3</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
              {BIOME_ORDER.filter((bId) => {
                const q = animalFilter.trim().toLowerCase();
                if (!q) return true;
                return (
                  BIOMES[bId].shortName.toLowerCase().includes(q) ||
                  BIOMES[bId].animals.some((a) => a.name.toLowerCase().includes(q))
                );
              }).map((bId) => (
                <div key={bId} className="bg-[#170F0B] border border-[#4F3A28] rounded-xl p-2">
                  <span className="block text-[11px] font-bold text-[#D9A05B] mb-1.5">{BIOMES[bId].shortName}</span>
                  <div className="flex flex-wrap gap-1">
                    {BIOMES[bId].animals.map((a) => {
                      const active = thumbCfg.animalIds.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => toggleHeroAnimal(a.id)}
                          className={`px-2 py-1 rounded-lg font-display font-bold text-[11px] border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#FFF5E6] text-[#332014] border-[#FFB03A]'
                              : 'bg-[#2B1E16] text-[#EAD7BC]/75 border-[#4F3A28] hover:text-[#FFF5E6]'
                          }`}
                        >
                          {a.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT COLUMN: Video SEO & Search Preview */}
      <section className="space-y-4 min-w-0">
        {/* Google / YouTube Search Result Live Preview */}
        <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
              <Search className="w-4 h-4 text-[#FFB03A]" />
              Prévia nos Resultados de Busca
            </h3>
            <button
              type="button"
              onClick={applySeoToPage}
              className="px-3 py-1.5 rounded-xl font-display font-bold text-xs bg-[#36261C] border border-[#664C35] hover:border-[#D9A05B] text-[#FFF5E6] flex items-center gap-1.5 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#4ADE80]" />
              Aplicar SEO na Página
            </button>
          </div>

          <div className="bg-[#170F0B] border border-[#4F3A28] rounded-xl p-3 flex flex-col sm:flex-row gap-3 items-start">
            <div className="relative w-full sm:w-44 aspect-video rounded-lg overflow-hidden bg-black shrink-0 border border-[#4F3A28]">
              {thumbDataUrl && (
                <img
                  src={thumbDataUrl}
                  alt="Prévia da thumbnail nos resultados"
                  className="w-full h-full object-cover"
                />
              )}
              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-white text-[10px] font-mono font-bold tabular-nums">
                {fmtDur(tl.duration)}
              </span>
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-display font-bold text-sm text-[#6FC8FF] leading-snug line-clamp-2">
                {seoTitle || 'Alimente os Animais!'}
              </p>
              <div className="text-[11px] font-bold text-[#EAD7BC]/60 flex items-center gap-1.5">
                <span>Estúdio Infantil</span>
                <span aria-hidden="true">·</span>
                <span>Novo vídeo</span>
                <span aria-hidden="true">·</span>
                <span>HD</span>
              </div>
              <p className="text-xs text-[#EAD7BC]/75 line-clamp-2 leading-relaxed">
                {seoDesc.split('\n')[0]}
              </p>
            </div>
          </div>
        </div>

        {/* SEO Title Editor */}
        <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FFB03A]" />
              Título Otimizado (SEO)
            </h3>
            <button
              type="button"
              onClick={() => copyText(seoTitle, 'Título SEO', 'title')}
              className="px-2.5 py-1 rounded-lg font-display font-bold text-xs bg-[#36261C] border border-[#664C35] hover:border-[#D9A05B] flex items-center gap-1.5 cursor-pointer"
            >
              {copiedField === 'title' ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
              Copiar
            </button>
          </div>

          <input
            type="text"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            className="w-full bg-[#170F0B] border-2 border-[#4F3A28] rounded-xl px-3 py-2 text-xs font-bold text-[#FFF5E6] focus:border-[#D9A05B] focus:outline-none"
          />

          <div className="flex items-center justify-between text-xs font-bold">
            <span className={titleHealth.ok ? 'text-[#4ADE80]' : 'text-[#FFB03A]'}>
              {titleHealth.label}
            </span>
            <span className="tabular-nums text-[#EAD7BC]/70">{titleLen} / 100</span>
          </div>

          <div className="space-y-1.5">
            <span className="block text-[11px] font-bold text-[#EAD7BC]/60">Sugestões para este roteiro:</span>
            {suggestions.titles.map((sug, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSeoTitle(sug)}
                className="w-full text-left px-3 py-1.5 rounded-xl bg-[#170F0B] border border-[#4F3A28] hover:border-[#D9A05B] text-xs font-semibold text-[#EAD7BC] transition-colors cursor-pointer"
              >
                {sug}
              </button>
            ))}
          </div>
        </div>

        {/* Description & Auto Chapters */}
        <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
              <Hash className="w-4 h-4 text-[#FFB03A]" />
              Descrição & Capítulos Automáticos
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSeoDesc(suggestions.description);
                  onToast('Capítulos sincronizados com a linha do tempo!', 'ok');
                }}
                className="px-2.5 py-1 rounded-lg font-display font-bold text-xs bg-[#170F0B] border border-[#4F3A28] hover:border-[#D9A05B] flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                Sincronizar
              </button>
              <button
                type="button"
                onClick={() => copyText(seoDesc, 'Descrição com capítulos', 'desc')}
                className="px-2.5 py-1 rounded-lg font-display font-bold text-xs bg-[#36261C] border border-[#664C35] hover:border-[#D9A05B] flex items-center gap-1.5 cursor-pointer"
              >
                {copiedField === 'desc' ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
                Copiar
              </button>
            </div>
          </div>

          <textarea
            rows={8}
            value={seoDesc}
            onChange={(e) => setSeoDesc(e.target.value)}
            className="w-full bg-[#170F0B] border-2 border-[#4F3A28] rounded-xl p-3 text-xs font-semibold text-[#FFF5E6] leading-relaxed focus:border-[#D9A05B] focus:outline-none resize-y"
          />
        </div>

        {/* SEO Tags Manager */}
        <div className="bg-[#2B1E16] border-2 border-[#4F3A28] rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-extrabold text-sm text-[#D9A05B] flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#FFB03A]" />
              Tags de Busca ({seoTags.length})
            </h3>
            <button
              type="button"
              onClick={() => copyText(seoTags.join(', '), 'Lista de tags', 'tags')}
              className="px-2.5 py-1 rounded-lg font-display font-bold text-xs bg-[#36261C] border border-[#664C35] hover:border-[#D9A05B] flex items-center gap-1.5 cursor-pointer"
            >
              {copiedField === 'tags' ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
              Copiar Tags
            </button>
          </div>

          <form onSubmit={handleAddTag} className="flex gap-2">
            <input
              type="text"
              placeholder="Adicionar palavra-chave…"
              value={newTagInput}
              onChange={(e) => setNewTagInput(e.target.value)}
              className="flex-1 bg-[#170F0B] border-2 border-[#4F3A28] rounded-xl px-3 py-1.5 text-xs font-bold text-[#FFF5E6] focus:border-[#D9A05B] focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-xl font-display font-bold text-xs bg-[#D9A05B] text-[#2B1E16] flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Incluir
            </button>
          </form>

          <div className="flex flex-wrap gap-1.5">
            {seoTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 bg-[#170F0B] border border-[#4F3A28] rounded-lg px-2.5 py-1 text-xs font-semibold text-[#EAD7BC]"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => setSeoTags((prev) => prev.filter((t) => t !== tag))}
                  aria-label={`Remover tag ${tag}`}
                  className="text-[#EAD7BC]/50 hover:text-[#FF6B5D] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <p className="text-[11px] text-[#EAD7BC]/55">
            Total de {ALL_ANIMALS.length} animais catalogados · Tags separadas por vírgula prontas para YouTube Studio.
          </p>
        </div>
      </section>
    </div>
  );
};
