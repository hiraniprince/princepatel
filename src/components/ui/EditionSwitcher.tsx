import { Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

export type PortfolioEdition = 'v1' | 'v2';

interface EditionSwitcherProps {
  edition: PortfolioEdition;
  onChange: (next: PortfolioEdition) => void;
}

export function EditionSwitcher({ edition, onChange }: EditionSwitcherProps) {
  return (
    <div
      className={cn(
        'fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[65] inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0a0b0e]/92 backdrop-blur-xl p-1',
        edition === 'v2' ? 'border-beam-titanium' : 'border-beam-copper',
      )}
      role="group"
      aria-label="Compare dark mode portfolio editions"
    >
      <span className="hidden sm:inline-flex items-center gap-1.5 pl-2.5 pr-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
        <Layers className="w-3 h-3" aria-hidden="true" />
        Edition
      </span>
      <button
        type="button"
        onClick={() => onChange('v1')}
        className={cn(
          'rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors',
          edition === 'v1'
            ? 'bg-[#d47c3e] text-[#09090b] font-semibold'
            : 'text-slate-300 hover:text-white',
        )}
        aria-pressed={edition === 'v1'}
      >
        V1 Copper
      </button>
      <button
        type="button"
        onClick={() => onChange('v2')}
        className={cn(
          'rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors',
          edition === 'v2'
            ? 'bg-emerald-300 text-[#06080d] font-semibold'
            : 'text-slate-300 hover:text-white',
        )}
        aria-pressed={edition === 'v2'}
      >
        V2 Titanium
      </button>
    </div>
  );
}
