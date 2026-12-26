import { cn } from '@/lib/utils';

interface BrandLogoProps {
  variant?: 'copper' | 'titanium' | 'mono';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZES = {
  sm: 'w-7 h-7',
  md: 'w-8 h-8',
  lg: 'w-11 h-11',
};

/**
 * Custom geometric PH monogram mark inside an architectural chamfered octagon.
 * Unifies Prince N. Hirani's electronics engineering roots with modular web craft.
 */
export function BrandLogo({
  variant = 'copper',
  showWordmark = false,
  size = 'md',
  className,
}: BrandLogoProps) {
  const accent =
    variant === 'titanium'
      ? '#34D399'
      : variant === 'mono'
        ? 'currentColor'
        : '#D47C3E';
  const primary =
    variant === 'titanium'
      ? '#EEF2F6'
      : variant === 'mono'
        ? 'currentColor'
        : '#F0ECE4';
  const bg =
    variant === 'titanium'
      ? '#06080D'
      : variant === 'mono'
        ? 'transparent'
        : '#09090B';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)} translate="no">
      <svg
        viewBox="0 0 64 64"
        width={size === 'lg' ? 44 : size === 'sm' ? 28 : 32}
        height={size === 'lg' ? 44 : size === 'sm' ? 28 : 32}
        className={cn(SIZES[size], 'shrink-0')}
        aria-hidden="true"
      >
        <polygon
          points="18,4 46,4 60,18 60,46 46,60 18,60 4,46 4,18"
          fill={bg}
          stroke={accent}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Crisp P glyph */}
        <path
          d="M16.5 44V20h10.2c5 0 8.3 3 8.3 7.6s-3.3 7.6-8.3 7.6H22V44h-5.5Zm5.5-13.4h4.2c1.9 0 3.1-1.1 3.1-2.8 0-1.6-1.2-2.7-3.1-2.7H22v5.5Z"
          fill={primary}
        />
        {/* Interlocking precision H glyph */}
        <rect x="37" y="20" width="4.2" height="24" fill={accent} />
        <rect x="44.8" y="20" width="4.2" height="24" fill={primary} />
        <rect x="37" y="29.9" width="12" height="4.2" fill={accent} />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="text-sm font-semibold tracking-[-0.025em]"
            style={{ color: primary }}
          >
            Prince Hirani
          </span>
          <span
            className="font-mono text-[9px] uppercase tracking-[0.18em] mt-0.5"
            style={{ color: accent }}
          >
            Web · CMS
          </span>
        </span>
      )}
    </span>
  );
}
