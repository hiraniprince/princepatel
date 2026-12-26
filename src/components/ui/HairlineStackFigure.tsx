import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface HairlineStackFigureProps {
  variant?: 'copper' | 'titanium';
  className?: string;
}

/**
 * Isometric architectural plate-stack figure inspired by @lucasmarkes/hairline rules:
 * - Single hairline stroke (0.9px), solid plate fills that occlude geometry behind
 * - Zero text/labels inside the drawing
 * - Answers pointer elevation smoothly against rest pose; calm static rest under reduced motion
 */
export function HairlineStackFigure({
  variant = 'copper',
  className,
}: HairlineStackFigureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lift, setLift] = useState(0); // 0 = rest, 1 = expanded
  const [tilt, setTilt] = useState(0); // -1..1 horizontal pan

  const plate = variant === 'titanium' ? '#0c1018' : '#0f0f12';
  const hi = variant === 'titanium' ? '#34d399' : '#e79e66';
  const edge = variant === 'titanium' ? '#cbd5e1' : '#a6a19a';
  const mid = variant === 'titanium' ? '#64748b' : '#57534e';
  const lo = variant === 'titanium' ? '#1e293b' : '#262422';

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt((nx - 0.5) * 2);
    setLift(Math.max(0, Math.min(1, 1 - ny)));
  };

  const handleLeave = () => {
    setLift(0);
    setTilt(0);
  };

  // Three stacked isometric slabs representing: Backend/CMS -> Theme Engine -> UI Surface
  const layers = [
    { id: 'base', baseY: 98, w: 68, h: 31, stroke: lo, activeStroke: mid, depth: 9 },
    { id: 'mid', baseY: 82, w: 58, h: 26.5, stroke: mid, activeStroke: edge, depth: 8 },
    { id: 'top', baseY: 66, w: 48, h: 22, stroke: edge, activeStroke: hi, depth: 7 },
  ];

  const isActive = lift > 0.08;

  return (
    <div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onFocus={() => setLift(0.85)}
      onBlur={handleLeave}
      tabIndex={0}
      role="img"
      aria-label="Interactive isometric architecture diagram showing layered CMS, theme, and interface planes"
      className={cn(
        'relative w-full aspect-[5/4] select-none flex items-center justify-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-copper-light/70',
        className,
      )}
    >
      <svg
        viewBox="0 0 180 140"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle ground datum lines */}
        <line x1="20" y1="114" x2="160" y2="114" stroke={lo} strokeWidth="0.75" strokeDasharray="2 4" />
        <line x1="90" y1="18" x2="90" y2="122" stroke={lo} strokeWidth="0.75" />

        {layers.map((layer, idx) => {
          const cx = 90 + tilt * (idx - 1) * 4.5;
          const spread = (idx - 0.5) * lift * 13;
          const cy = layer.baseY - spread - lift * 6;
          const topPts = `${cx},${cy - layer.h} ${cx + layer.w},${cy} ${cx},${cy + layer.h} ${cx - layer.w},${cy}`;
          const leftSide = `${cx - layer.w},${cy} ${cx},${cy + layer.h} ${cx},${cy + layer.h + layer.depth} ${cx - layer.w},${cy + layer.depth}`;
          const rightSide = `${cx},${cy + layer.h} ${cx + layer.w},${cy} ${cx + layer.w},${cy + layer.depth} ${cx},${cy + layer.h + layer.depth}`;
          const strokeCol = isActive ? layer.activeStroke : layer.stroke;

          return (
            <g
              key={layer.id}
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            >
              {/* Side faces fill with plate color to occlude rear geometry */}
              <polygon
                points={leftSide}
                fill={plate}
                stroke={strokeCol}
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <polygon
                points={rightSide}
                fill={plate}
                stroke={strokeCol}
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              {/* Top face */}
              <polygon
                points={topPts}
                fill={plate}
                stroke={strokeCol}
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              {/* Inner precision crease on top plate */}
              {idx === 2 && (
                <polygon
                  points={`${cx},${cy - layer.h * 0.56} ${cx + layer.w * 0.56},${cy} ${cx},${cy + layer.h * 0.56} ${cx - layer.w * 0.56},${cy}`}
                  fill="none"
                  stroke={isActive ? hi : mid}
                  strokeWidth="0.8"
                  strokeLinejoin="round"
                />
              )}
              {idx === 1 && (
                <line
                  x1={cx - layer.w * 0.48}
                  y1={cy}
                  x2={cx + layer.w * 0.48}
                  y2={cy}
                  stroke={lo}
                  strokeWidth="0.85"
                />
              )}
            </g>
          );
        })}

        {/* Single vertical pin dot crowning top plane */}
        <circle
          cx={90 + tilt * 4.5}
          cy={66 - 1.5 * lift * 13 - lift * 6}
          r={isActive ? 2.4 : 1.7}
          fill={isActive ? hi : edge}
        />
      </svg>
    </div>
  );
}
