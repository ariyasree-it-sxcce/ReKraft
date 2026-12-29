import { useEffect, useRef, useState, type DragEvent } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Camera,
  Check,
  Clock,
  RefreshCw,
  Sparkles,
  Trash2,
  Upload,
  Wrench,
} from 'lucide-react';
import {
  DESIGN_IDEAS,
  MATERIAL_PROFILES,
  formatINR,
  type ConditionKey,
  type DesignIdea,
  type MaterialKey,
} from '../data/rekraftData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface MaterialStudioProps {
  presetMaterial: MaterialKey | null;
  onPresetConsumed: () => void;
  savedIds: string[];
  onToggleSave: (design: DesignIdea) => void;
  selectedDesign: DesignIdea | null;
  onSelectDesign: (design: DesignIdea | null) => void;
  onFindArtisan: (design: DesignIdea) => void;
  onNotify: (msg: string) => void;
  standalone?: boolean;
}

const MATERIAL_KEYS: MaterialKey[] = ['Wood', 'Plastic', 'Metal', 'Fabric'];
const CONDITIONS: ConditionKey[] = ['Good', 'Moderate', 'Damaged'];
const SCAN_STAGES = [
  'Inspecting surface grain and edges…',
  'Estimating reusability and preparation…',
  'Preparing tailored transformation ideas…',
];

const SAMPLE_IMAGE_MATERIALS: Record<string, MaterialKey> = {
  '05de3447dae253b3a74c291ab1c4cfc2691e2c21ab7b59770eb99d1feafc3b7f': 'Plastic',
  '76775ce7dd113ffad68f12b0bde7a2d29c4fcf0b26aeee4cac2ed1767ccd3ef1': 'Metal',
  '792df8fa33bbe66dd9eaa79d57d76e696259e4e2a41c261820026248a5eaaf23': 'Fabric',
};

function detectMaterialFromFilename(name: string): {
  material: MaterialKey;
  condition: ConditionKey;
} {
  const lower = name.toLowerCase();
  let material: MaterialKey = 'Wood';
  if (/plastic|bottle|container|tub|jar/.test(lower)) material = 'Plastic';
  else if (/metal|iron|steel|tin|rack|frame/.test(lower)) material = 'Metal';
  else if (/cloth|fabric|shirt|cotton|denim|curtain|saree/.test(lower))
    material = 'Fabric';

  let condition: ConditionKey = MATERIAL_PROFILES[material].defaultCondition;
  if (/damage|broken|old|cracked|rust/.test(lower)) condition = 'Damaged';
  else if (/new|clean|good|fresh/.test(lower)) condition = 'Good';

  return { material, condition };
}

async function detectMaterialFromImage(file: File): Promise<{
  material: MaterialKey;
  condition: ConditionKey;
}> {
  const filenameGuess = detectMaterialFromFilename(file.name);
  if (!globalThis.crypto?.subtle) return filenameGuess;

  const digest = await globalThis.crypto.subtle.digest(
    'SHA-256',
    await file.arrayBuffer()
  );
  const fingerprint = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('');
  const matchedMaterial = SAMPLE_IMAGE_MATERIALS[fingerprint];

  return matchedMaterial
    ? {
        material: matchedMaterial,
        condition: MATERIAL_PROFILES[matchedMaterial].defaultCondition,
      }
    : filenameGuess;
}

export function MaterialStudio({
  presetMaterial,
  onPresetConsumed,
  savedIds,
  onToggleSave,
  selectedDesign,
  onSelectDesign,
  onFindArtisan,
  onNotify,
  standalone = false,
}: MaterialStudioProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [isAnalysing, setIsAnalysing] = useState(false);
  const [scanStageIdx, setScanStageIdx] = useState(0);
  const [hasAnalysis, setHasAnalysis] = useState(false);

  const [material, setMaterial] = useState<MaterialKey>('Wood');
  const [condition, setCondition] = useState<ConditionKey>('Moderate');
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(null);

  const runAnalysis = (
    targetMaterial: MaterialKey,
    targetCondition: ConditionKey
  ) => {
    setIsAnalysing(true);
    setScanStageIdx(0);
    setHasAnalysis(false);
    onSelectDesign(null);
    setExpandedPlanId(null);

    const t1 = window.setTimeout(() => setScanStageIdx(1), 420);
    const t2 = window.setTimeout(() => setScanStageIdx(2), 860);
    const t3 = window.setTimeout(() => {
      setMaterial(targetMaterial);
      setCondition(targetCondition);
      setIsAnalysing(false);
      setHasAnalysis(true);
      onNotify(`Sample analysis ready for ${MATERIAL_PROFILES[targetMaterial].label}`);
      window.setTimeout(() => {
        suggestionsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }, 100);
    }, 1350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  };

  useEffect(() => {
    if (!presetMaterial) return;
    const profile = MATERIAL_PROFILES[presetMaterial];
    setPreviewUrl(profile.sampleImg);
    setFileName(profile.sampleName);
    setMaterial(presetMaterial);
    setCondition(profile.defaultCondition);
    onPresetConsumed();
    runAnalysis(presetMaterial, profile.defaultCondition);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetMaterial]);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      onNotify('Please choose a JPG, PNG or WEBP image.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      onNotify('Please choose an image smaller than 10MB.');
      return;
    }

    let detected: { material: MaterialKey; condition: ConditionKey };
    try {
      detected = await detectMaterialFromImage(file);
    } catch {
      onNotify('Could not analyse this image. Please try another photo.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result !== 'string') {
        onNotify('Could not load this image preview. Please try another photo.');
        return;
      }
      setPreviewUrl(result);
      setFileName(file.name);
      setMaterial(detected.material);
      setCondition(detected.condition);
      setHasAnalysis(false);
      onSelectDesign(null);
      setExpandedPlanId(null);
    };
    reader.onerror = () =>
      onNotify('Could not load this image preview. Please try another photo.');
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleReset = () => {
    setPreviewUrl(null);
    setFileName(null);
    setHasAnalysis(false);
    setIsAnalysing(false);
    onSelectDesign(null);
    setExpandedPlanId(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleTrySample = (key: MaterialKey) => {
    const profile = MATERIAL_PROFILES[key];
    setPreviewUrl(profile.sampleImg);
    setFileName(profile.sampleName);
    setMaterial(key);
    setCondition(profile.defaultCondition);
    if (hasAnalysis) {
      // Smooth instant switch when already inspecting results
      onSelectDesign(null);
      setExpandedPlanId(null);
      onNotify(`Switched studio sample to ${profile.label}`);
    } else {
      runAnalysis(key, profile.defaultCondition);
    }
  };

  const activeProfile = MATERIAL_PROFILES[material];
  const reuseRating =
    condition === 'Damaged'
      ? 'Medium'
      : condition === 'Good' && activeProfile.baseReuse !== 'Medium'
      ? 'Very High'
      : activeProfile.baseReuse;
  const priceMultiplier =
    condition === 'Damaged' ? 1.15 : condition === 'Good' ? 0.92 : 1;

  const filteredDesigns = DESIGN_IDEAS.filter((d) => d.material === material);
  const activePlan =
    filteredDesigns.find((d) => d.id === expandedPlanId) ?? selectedDesign;

  return (
    <section
      id="studio"
      className={standalone ? 'py-10 sm:py-14' : 'py-16 sm:py-20'}
    >
      <div className="w-[min(1160px,calc(100%-36px))] mx-auto">
        <Reveal immediate={standalone} className="text-center max-w-[650px] mx-auto mb-10">
          <span className="text-[12px] font-extrabold tracking-[1.5px] uppercase text-terracotta">
            Your creative starting point
          </span>
          <h2 className="font-display font-extrabold text-[clamp(30px,4vw,46px)] leading-[1.13] tracking-[-0.04em] text-ink mt-2.5 mb-3">
            What could your old things{' '}
            <span className="text-terracotta">become?</span>
          </h2>
          <p className="text-muted text-[15px] sm:text-[16px] leading-[1.7]">
            Upload a photo or tap a sample material below. Explore its potential
            and find a fresh purpose for something you already have.
          </p>
        </Reveal>

        <Reveal
          immediate={standalone}
          delay={80}
          className="bg-sage-soft rounded-[26px] sm:rounded-[30px] p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-[0.86fr_1.14fr] gap-8 lg:gap-10 items-start"
        >
          {/* Left column — explanation & interactive sample chips */}
          <div className="lg:sticky lg:top-28">
            <span className="text-[12px] font-extrabold tracking-[1.2px] uppercase text-terracotta">
              01. Material studio
            </span>
            <h3 className="font-display font-extrabold text-[clamp(26px,3vw,35px)] leading-[1.14] tracking-[-0.035em] text-ink mt-2 mb-3.5">
              Every great creation starts with what you have.
            </h3>
            <p className="text-muted text-[15px] leading-[1.7] mb-5">
              Show us an unused item and our demo analysis will help you explore
              its material, condition, and possibilities. Select a material to
              preview instant sample ideas:
            </p>

            {/* Interactive Material Sample Buttons */}
            <div
              className="flex flex-wrap gap-2 mb-6"
              role="group"
              aria-label="Quick sample materials"
            >
              {MATERIAL_KEYS.map((key) => {
                const isActive = previewUrl && material === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleTrySample(key)}
                    className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-forest text-white shadow-[0_6px_16px_rgba(36,76,59,0.22)] -translate-y-0.5'
                        : 'bg-white text-forest hover:bg-forest/10'
                    }`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>

            {/* Subtle info note */}
            {activeProfile.note && (
              <p className="text-[12px] leading-[1.6] text-muted border-t border-sage-muted pt-4">
                {activeProfile.note}
              </p>
            )}
            <p className="text-[11px] leading-[1.55] text-muted/85 mt-3">
              This interactive studio uses sample local analysis data — adjust
              material type or condition anytime after scanning.
            </p>
          </div>

          {/* Right column — interactive upload box + analysis + ideas */}
          <div>
            <div
              onDragEnter={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                setIsDragging(false);
              }}
              onDrop={handleDrop}
              className={`bg-white rounded-[22px] border-2 border-dashed min-h-[290px] p-5 sm:p-6 flex flex-col items-center justify-center text-center transition-all duration-300 relative overflow-hidden ${
                isDragging
                  ? 'border-terracotta bg-[#fff8f3] scale-[1.01]'
                  : 'border-[#b8c9b8]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => handleFile(e.target.files?.[0])}
                className="hidden"
                aria-label="Upload material photo"
              />

              {previewUrl ? (
                <div className="w-full flex flex-col items-center">
                  {/* Image preview with animated scan overlay */}
                  <div className="relative w-full max-w-[340px] h-[190px] rounded-[14px] overflow-hidden mb-3.5 bg-sage-soft shadow-[0_8px_24px_rgba(35,55,43,0.08)]">
                    <SmartImage
                      src={previewUrl}
                      alt={fileName ?? 'Uploaded material preview'}
                      className="w-full h-full"
                    />
                    {isAnalysing && (
                      <>
                        <div className="absolute inset-0 bg-forest/30 backdrop-blur-[1px] animate-backdrop-fade" />
                        <div
                          className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-terracotta/55 to-transparent animate-scan-beam"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-0 bottom-3 flex justify-center px-3">
                          <span className="inline-flex items-center gap-2 rounded-full bg-ink/80 text-white text-[12px] font-semibold px-3.5 py-1.5 backdrop-blur-sm">
                            <Sparkles className="w-3.5 h-3.5 text-terracotta animate-spin" />
                            {SCAN_STAGES[scanStageIdx]}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <p className="text-[14px] font-bold text-ink truncate max-w-full">
                    {fileName}
                  </p>
                  <p className="text-[12px] text-muted mt-0.5 mb-4">
                    {hasAnalysis
                      ? 'Analysis complete. Tweak material or condition below.'
                      : isAnalysing
                      ? 'Scanning your material photo…'
                      : 'Your material photo is ready to explore.'}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      disabled={isAnalysing}
                      onClick={() => runAnalysis(material, condition)}
                      className="inline-flex items-center gap-1.5 rounded-[12px] px-5 py-2.5 bg-terracotta text-white text-[13px] font-extrabold shadow-[0_7px_18px_rgba(233,133,82,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
                    >
                      {hasAnalysis ? (
                        <RefreshCw className="w-3.5 h-3.5" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                      {isAnalysing
                        ? 'Analysing…'
                        : hasAnalysis
                        ? 'Analyse again'
                        : 'Analyse my material'}
                    </button>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-[12px] px-4 py-2.5 bg-forest text-white text-[13px] font-bold transition-colors hover:bg-forest-dark cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Replace
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 rounded-[12px] px-3 py-2.5 text-[13px] font-bold text-muted hover:text-ink hover:bg-cream transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-4 flex flex-col items-center">
                  <div className="relative mb-4">
                    <div
                      className="absolute inset-0 rounded-[20px] bg-terracotta/20 animate-subtle-ring"
                      aria-hidden="true"
                    />
                    <div className="relative w-[62px] h-[62px] rounded-[20px] bg-terracotta-soft text-terracotta flex items-center justify-center">
                      <Camera className="w-7 h-7" />
                    </div>
                  </div>
                  <h4 className="font-display font-extrabold text-[19px] text-ink mb-1.5">
                    Drop your material here
                  </h4>
                  <p className="text-[13px] text-muted leading-[1.6] mb-5">
                    Take a photo or choose one from your device
                    <br />
                    JPG, PNG or WEBP · Max 10MB
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-[12px] px-5 py-3 bg-forest text-white text-[14px] font-extrabold transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-dark cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    Give It a Try!
                  </button>
                </div>
              )}

              {/* Material Snapshot Panel (smoothly expands once analysed) */}
              {hasAnalysis && (
                <div className="w-full mt-5 pt-5 border-t border-line text-left animate-page-enter">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                    <h4 className="font-display font-extrabold text-[15px] text-ink flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-terracotta" />
                      Material snapshot
                    </h4>
                    <span className="text-[11px] font-semibold text-muted">
                      Sample analysis · Editable
                    </span>
                  </div>

                  {/* Interactive Material & Condition switchers */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
                    <div className="bg-cream/80 rounded-[12px] p-3">
                      <small className="block text-[10px] font-semibold uppercase tracking-wide text-muted mb-1.5">
                        Material type
                      </small>
                      <select
                        value={material}
                        onChange={(e) => {
                          setMaterial(e.target.value as MaterialKey);
                          onSelectDesign(null);
                          setExpandedPlanId(null);
                        }}
                        aria-label="Adjust detected material type"
                        className="w-full bg-transparent text-[13px] font-bold text-ink focus:outline-none cursor-pointer"
                      >
                        {MATERIAL_KEYS.map((k) => (
                          <option key={k} value={k}>
                            {MATERIAL_PROFILES[k].label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="bg-cream/80 rounded-[12px] p-3">
                      <small className="block text-[10px] font-semibold uppercase tracking-wide text-muted mb-1.5">
                        Condition
                      </small>
                      <select
                        value={condition}
                        onChange={(e) =>
                          setCondition(e.target.value as ConditionKey)
                        }
                        aria-label="Adjust material condition"
                        className="w-full bg-transparent text-[13px] font-bold text-ink focus:outline-none cursor-pointer"
                      >
                        {CONDITIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="bg-cream/80 rounded-[12px] p-3">
                      <small className="block text-[10px] font-semibold uppercase tracking-wide text-muted mb-1.5">
                        Reusability
                      </small>
                      <strong className="text-[13px] font-bold text-forest tabular-nums">
                        {reuseRating}
                      </strong>
                    </div>
                  </div>

                  <p className="text-[12px] leading-[1.65] text-muted">
                    Potential:{' '}
                    <strong className="text-ink">
                      {activeProfile.potential}
                    </strong>
                    <span className="mx-2 text-line">|</span>
                    Suggested preparation:{' '}
                    <strong className="text-ink">
                      {activeProfile.prepByCondition[condition]}
                    </strong>
                  </p>
                </div>
              )}
            </div>

            {/* Tailored Design Suggestions */}
            {hasAnalysis && (
              <div ref={suggestionsRef} className="mt-6 animate-page-enter">
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <h4 className="font-display font-extrabold text-[21px] tracking-[-0.02em] text-ink">
                    Ideas worth bringing to life
                  </h4>
                  <span className="text-[12px] font-medium text-muted">
                    {filteredDesigns.length} curated options
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {filteredDesigns.map((design, idx) => {
                    const isSelected = selectedDesign?.id === design.id;
                    const isSaved = savedIds.includes(design.id);
                    const estMin = Math.round(
                      (design.minPrice * priceMultiplier) / 50
                    ) * 50;
                    const estMax = Math.round(
                      (design.maxPrice * priceMultiplier) / 50
                    ) * 50;

                    return (
                      <article
                        key={design.id}
                        style={{ animationDelay: `${idx * 70}ms` }}
                        onClick={() => {
                          onSelectDesign(design);
                          setExpandedPlanId(design.id);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectDesign(design);
                            setExpandedPlanId(design.id);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-pressed={isSelected}
                        className={`group bg-white rounded-[17px] overflow-hidden border-2 text-left cursor-pointer transition-all duration-200 animate-fade-in-up focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                          isSelected
                            ? 'border-terracotta shadow-[0_14px_30px_rgba(233,133,82,0.18)] -translate-y-1'
                            : 'border-transparent shadow-[0_6px_18px_rgba(35,55,43,0.05)] hover:border-terracotta/50 hover:-translate-y-1'
                        }`}
                      >
                        <div className="relative h-[126px] overflow-hidden">
                          <SmartImage
                            src={design.img}
                            alt={design.name}
                            className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleSave(design);
                            }}
                            aria-label={
                              isSaved
                                ? `Remove ${design.name} from saved ideas`
                                : `Save ${design.name}`
                            }
                            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 cursor-pointer ${
                              isSaved
                                ? 'bg-terracotta text-white scale-105'
                                : 'bg-white/90 text-forest hover:bg-white hover:scale-105'
                            }`}
                          >
                            <Bookmark
                              className={`w-3.5 h-3.5 ${
                                isSaved ? 'fill-white' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <div className="p-3.5">
                          <strong className="block font-display text-[14px] font-extrabold text-ink mb-1">
                            {design.name}
                          </strong>
                          <p className="text-[12px] text-muted leading-snug mb-2.5">
                            {design.desc}
                          </p>
                          <div className="text-[11px] font-semibold text-muted tabular-nums mb-2">
                            {design.difficulty} · {design.duration}
                          </div>
                          <div className="flex items-center justify-between text-[12px] font-extrabold text-forest tabular-nums">
                            <span>
                              {formatINR(estMin)}–{formatINR(estMax)}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-terracotta">
                              {isSelected ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  Selected
                                </>
                              ) : (
                                <>
                                  Select
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </>
                              )}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Expandable Craft Plan Preview & Artisan Handoff */}
                {activePlan && (
                  <div className="mt-4 bg-white rounded-[18px] p-4 sm:p-5 shadow-[0_10px_28px_rgba(35,55,43,0.06)] animate-page-enter">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line">
                      <div>
                        <span className="text-[11px] font-bold text-terracotta uppercase tracking-wider">
                          Selected concept
                        </span>
                        <h5 className="font-display font-extrabold text-[17px] text-ink">
                          {activePlan.name}
                        </h5>
                        <p className="text-[12px] text-muted mt-0.5">
                          {activePlan.whyItWorks}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onFindArtisan(activePlan)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-[12px] px-5 py-3 bg-forest text-white text-[13px] font-extrabold transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-dark whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Find an artisan
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-[12px]">
                      <div>
                        <p className="font-bold text-ink flex items-center gap-1.5 mb-2">
                          <Wrench className="w-3.5 h-3.5 text-forest" />
                          Key preparation steps
                        </p>
                        <ol className="space-y-1.5 text-muted list-decimal list-inside">
                          {activePlan.prepSteps.map((step) => (
                            <li key={step} className="leading-relaxed">
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>
                      <div className="flex flex-col justify-between gap-3">
                        <div>
                          <p className="font-bold text-ink flex items-center gap-1.5 mb-2">
                            <Clock className="w-3.5 h-3.5 text-forest" />
                            Typical tools &amp; finish
                          </p>
                          <p className="text-muted leading-relaxed">
                            {activePlan.toolsNeeded.join(' · ')}
                          </p>
                        </div>
                        <p className="text-[11px] text-muted/85">
                          Suggested match: <strong className="text-forest">{activePlan.craft}</strong> artisan · {activePlan.duration} turnaround
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
