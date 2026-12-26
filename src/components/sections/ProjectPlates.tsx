import { useState } from 'react';
import { Sliders, Layers, LayoutGrid, Eye, Wrench } from 'lucide-react';
import type { ProjectItem } from '@/data/profile';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Interactive Concept Preview for Just Chaps Sizing Calculator       */
/* ------------------------------------------------------------------ */
export function SizingCalculatorConcept({ compact = false }: { compact?: boolean }) {
  const [calfCm, setCalfCm] = useState(38);
  const [heightCm, setHeightCm] = useState(42);
  const [fit, setFit] = useState<'standard' | 'relaxed'>('standard');

  const calfPct = ((calfCm - 30) / (50 - 30)) * 100;
  const heightPct = ((heightCm - 35) / (49 - 35)) * 100;
  const widthBand = calfCm < 35 ? 'Narrow' : calfCm <= 40 ? 'Regular' : calfCm <= 45 ? 'Wide' : 'Extra Wide';
  const lengthBand = heightCm < 39 ? 'Short' : heightCm <= 44 ? 'Regular' : 'Tall';
  const recommendedSize =
    fit === 'relaxed' && calfCm >= 40 ? `${lengthBand} / ${widthBand}+` : `${lengthBand} / ${widthBand}`;

  return (
    <div
      className={cn(
        'w-full h-full bg-[#0d0d10] border border-rule flex flex-col justify-between relative overflow-hidden',
        compact ? 'p-5 sm:p-7' : 'p-6 sm:p-8',
      )}
    >
      <div
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(212,124,62,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,124,62,0.28) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-rule pb-3">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-copper-light">
          <Sliders className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>Interactive Logic Concept</span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-bone-dim">
          E-Commerce Module
        </span>
      </div>

      <div className="relative z-10 py-5 space-y-5 my-auto">
        {/* Visual measurement blueprint gauge */}
        <div className="grid grid-cols-2 gap-3 pb-1">
          <div className="border border-rule bg-surface/65 p-2.5">
            <div className="flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim mb-2">
              <span>Width Span</span>
              <span className="text-copper-light">{Math.round(calfPct)}%</span>
            </div>
            <div className="h-1.5 bg-rule relative overflow-hidden">
              <div
                className="h-full bg-copper transition-[width] duration-150"
                style={{ width: `${calfPct}%` }}
              />
            </div>
          </div>
          <div className="border border-rule bg-surface/65 p-2.5">
            <div className="flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim mb-2">
              <span>Height Span</span>
              <span className="text-copper-light">{Math.round(heightPct)}%</span>
            </div>
            <div className="h-1.5 bg-rule relative overflow-hidden">
              <div
                className="h-full bg-bone/80 transition-[width] duration-150"
                style={{ width: `${heightPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <label htmlFor={compact ? 'calf-c' : 'calf-m'} className="text-bone-muted uppercase tracking-[0.12em]">
              Calf Circumference
            </label>
            <span className="text-bone tabular-nums">{calfCm} cm</span>
          </div>
          <input
            id={compact ? 'calf-c' : 'calf-m'}
            type="range"
            min={30}
            max={50}
            value={calfCm}
            onChange={(e) => setCalfCm(Number(e.target.value))}
            onClick={(e) => e.stopPropagation()}
            className="w-full accent-[#d47c3e] h-1 bg-rule rounded-none cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <label htmlFor={compact ? 'height-c' : 'height-m'} className="text-bone-muted uppercase tracking-[0.12em]">
              Leg Height
            </label>
            <span className="text-bone tabular-nums">{heightCm} cm</span>
          </div>
          <input
            id={compact ? 'height-c' : 'height-m'}
            type="range"
            min={35}
            max={49}
            value={heightCm}
            onChange={(e) => setHeightCm(Number(e.target.value))}
            onClick={(e) => e.stopPropagation()}
            className="w-full accent-[#d47c3e] h-1 bg-rule rounded-none cursor-pointer"
          />
        </div>

        <div className="flex items-center gap-2 pt-1">
          {(['standard', 'relaxed'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFit(option);
              }}
              className={cn(
                'font-mono text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 border transition-colors',
                fit === option
                  ? 'border-copper bg-copper/15 text-copper-light'
                  : 'border-rule text-bone-dim hover:text-bone',
              )}
            >
              {option} Fit
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 border-t border-rule pt-4 flex items-end justify-between gap-4">
        <div>
          <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-bone-dim">
            Suggested Band (Demo)
          </span>
          <span className="block font-serif italic text-2xl sm:text-3xl text-bone mt-0.5">
            {recommendedSize}
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-copper">
          Illustrative Only
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Interactive Figma Wireframe ↔ Styled Theme Comparison Slider       */
/* ------------------------------------------------------------------ */
function ThemeArchitecturePlate({ compact = false }: { compact?: boolean }) {
  const [split, setSplit] = useState(52);

  return (
    <div className="w-full h-full bg-[#0d0d10] border border-rule p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
      <div className="relative z-10 flex items-center justify-between border-b border-rule pb-3 gap-2">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-copper-light">
          <Layers className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>Figma ↔ WordPress Theme</span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-bone-dim">
          Drag Split · {split}%
        </span>
      </div>

      {/* Clipped comparison stage */}
      <div className="relative z-10 my-5 flex-1 min-h-[210px] border border-rule overflow-hidden select-none">
        {/* Base Layer: Styled Production Theme Blueprint */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#141317] via-[#0f0f13] to-[#1a1310] p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-copper" />
              <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-bone">
                Cogent Theme
              </span>
            </div>
            <div className="flex gap-3 font-mono text-[8px] uppercase text-bone-muted">
              <span>Services</span>
              <span>Work</span>
              <span>Contact</span>
            </div>
          </div>

          <div className="space-y-2.5 max-w-[78%]">
            <p className="font-serif italic text-2xl sm:text-3xl leading-[1.05] text-bone">
              Commerce <span className="text-copper-light">engineered</span> cleanly.
            </p>
            <p className="text-[10px] leading-relaxed text-bone-muted">
              Custom WordPress templates built from Figma layout tokens.
            </p>
            <span className="inline-block bg-copper text-obsidian font-mono text-[8px] uppercase tracking-[0.16em] px-2.5 py-1">
              Explore Theme
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {['WP Core', 'Responsive', 'Clean CSS'].map((tag) => (
              <div key={tag} className="border border-copper/35 bg-copper/[0.08] px-2 py-1.5 font-mono text-[8px] uppercase text-copper-light">
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Overlay Layer: Raw Figma Wireframe Specs clipped to split */}
        <div
          className="absolute inset-0 bg-[#0b0b0e] p-4 sm:p-5 flex flex-col justify-between border-r border-copper"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(240,236,228,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,236,228,0.16) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="relative z-10 flex items-center justify-between border border-dashed border-bone/30 px-2.5 py-1.5">
            <span className="font-mono text-[8px] text-bone-dim uppercase">NAV · 72px</span>
            <span className="font-mono text-[8px] text-bone-dim uppercase">header.php</span>
          </div>

          <div className="relative z-10 space-y-2 max-w-[78%] border border-dashed border-bone/25 p-3">
            <div className="h-4 w-4/5 border border-bone/35" />
            <div className="h-4 w-3/5 border border-bone/25" />
            <div className="h-2.5 w-full border border-bone/15 mt-2" />
            <div className="h-5 w-20 border border-copper/60 mt-2" />
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-2">
            {['COL-01', 'COL-02', 'COL-03'].map((col) => (
              <div key={col} className="border border-dashed border-bone/25 px-2 py-1.5 font-mono text-[8px] text-bone-dim">
                {col}
              </div>
            ))}
          </div>
        </div>

        {/* Hairline drag handle indicator */}
        <div
          className="absolute top-0 bottom-0 w-px bg-copper-light pointer-events-none"
          style={{ left: `${split}%` }}
          aria-hidden="true"
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-8 bg-obsidian border border-copper-light flex items-center justify-center">
            <span className="w-[2px] h-3 bg-copper-light" />
          </div>
        </div>
      </div>

      <div className="relative z-10 space-y-2.5">
        <label htmlFor={compact ? 'figma-split-c' : 'figma-split-m'} className="sr-only">
          Compare wireframe and theme view
        </label>
        <input
          id={compact ? 'figma-split-c' : 'figma-split-m'}
          type="range"
          min={10}
          max={90}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          onClick={(e) => e.stopPropagation()}
          className="w-full accent-[#d47c3e] h-1 bg-rule rounded-none cursor-ew-resize"
        />
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-bone-dim">
          <span>Figma Spec</span>
          <span className="text-copper">WordPress Build</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Interactive Builder vs Live View Toggle for Coachmitulpatel        */
/* ------------------------------------------------------------------ */
function LandingSystemPlate() {
  const [mode, setMode] = useState<'builder' | 'published'>('builder');

  const blocks = [
    { id: 'hero', label: 'Hero Value Proposition', widget: 'ELEMENTOR · CONTAINER', height: 'py-4' },
    { id: 'program', label: 'Coaching Program Modules', widget: 'WPBAKERY · 2-COL GRID', height: 'py-3.5' },
    { id: 'outcomes', label: 'Trainer Bio & Outcomes', widget: 'ELEMENTOR · SPLIT ROW', height: 'py-3.5' },
    { id: 'cta', label: 'Session Booking CTA', widget: 'CONVERT · FULL-WIDTH', height: 'py-3' },
  ];

  return (
    <div className="w-full h-full bg-[#0d0d10] border border-rule p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
      <div className="relative z-10 flex items-center justify-between border-b border-rule pb-3 gap-2 flex-wrap">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-copper-light">
          <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>Modular Landing System</span>
        </div>

        <div className="inline-flex border border-rule">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMode('builder');
            }}
            className={cn(
              'inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] px-2.5 py-1 transition-colors',
              mode === 'builder' ? 'bg-copper text-obsidian' : 'text-bone-dim hover:text-bone',
            )}
          >
            <Wrench className="w-2.5 h-2.5" aria-hidden="true" />
            Builder
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMode('published');
            }}
            className={cn(
              'inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] px-2.5 py-1 transition-colors',
              mode === 'published' ? 'bg-bone text-obsidian' : 'text-bone-dim hover:text-bone',
            )}
          >
            <Eye className="w-2.5 h-2.5" aria-hidden="true" />
            Live
          </button>
        </div>
      </div>

      <div className="relative z-10 my-5 flex-1 min-h-[210px] flex flex-col gap-2.5 justify-center">
        {blocks.map((block, idx) => (
          <div
            key={block.id}
            className={cn(
              'px-4 transition-colors duration-300',
              block.height,
              mode === 'builder'
                ? 'border border-dashed border-copper/50 bg-copper/[0.05]'
                : idx === 0 || idx === 3
                  ? 'border border-bone/25 bg-surface/90'
                  : 'border border-rule bg-surface/55',
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={cn(
                  mode === 'builder'
                    ? 'font-mono text-[10px] uppercase tracking-[0.14em] text-copper-light'
                    : idx === 0
                      ? 'font-serif italic text-xl text-bone'
                      : 'text-sm font-medium text-bone/90',
                )}
              >
                {block.label}
              </span>
              {mode === 'builder' ? (
                <span className="font-mono text-[8.5px] tracking-[0.12em] uppercase text-bone-dim hidden sm:inline">
                  {block.widget}
                </span>
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-copper/80 shrink-0" aria-hidden="true" />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 border-t border-rule pt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-bone-dim">
        <span>{mode === 'builder' ? 'Editable Block View' : 'Clean Reader Flow'}</span>
        <span className="text-copper">Schematic Study</span>
      </div>
    </div>
  );
}

export function ProjectPlate({
  type,
  compact = true,
}: {
  type: ProjectItem['plateType'];
  compact?: boolean;
}) {
  if (type === 'sizing-calculator') {
    return <SizingCalculatorConcept compact={compact} />;
  }
  if (type === 'theme-architecture') {
    return <ThemeArchitecturePlate compact={compact} />;
  }
  return <LandingSystemPlate />;
}
