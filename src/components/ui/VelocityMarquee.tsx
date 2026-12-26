import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

import { TechLogo } from './TechLogo';

interface MarqueeItem {
  label: string;
  tech: string;
}

interface VelocityMarqueeProps {
  items: MarqueeItem[];
  reducedMotion: boolean;
}

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

export function VelocityMarquee({ items, reducedMotion }: VelocityMarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 48,
    stiffness: 360,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.2], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1400, 1400], [-6, 6]);
  const smoothSkew = useSpring(skewX, { stiffness: 260, damping: 32 });
  const directionRef = useRef(1);
  const pausedRef = useRef(false);

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || pausedRef.current) return;
    let moveBy = directionRef.current * -1.85 * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionRef.current = -1;
    else if (vf > 0) directionRef.current = 1;
    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 4.5);
    baseX.set(baseX.get() + moveBy);
  });

  if (reducedMotion) {
    return (
      <div
        className="relative z-10 border-y border-rule bg-obsidian/70 backdrop-blur-sm py-5 md:py-6 px-5 flex flex-wrap justify-center gap-x-8 gap-y-3"
        aria-label="Core technical disciplines"
      >
        {items.map((item, idx) => (
          <span
            key={item.label}
            className={
              idx % 2 === 0
                ? 'inline-flex items-center gap-2.5 text-xl sm:text-2xl font-display font-medium text-bone/85'
                : 'inline-flex items-center gap-2.5 text-xl sm:text-2xl font-serif italic text-copper-light/90'
            }
          >
            <TechLogo name={item.tech} className="w-5 h-5 text-copper/90" />
            <span>{item.label}</span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className="relative z-10 border-y border-rule bg-obsidian/75 backdrop-blur-sm py-5 md:py-7 overflow-hidden select-none"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      aria-label="Core technical disciplines"
    >
      <motion.div
        style={{ x, skewX: smoothSkew }}
        className="flex w-max items-center will-change-transform"
      >
        {[...items, ...items].map((item, idx) => (
          <div key={`${item.label}-${idx}`} className="flex items-center shrink-0">
            <span
              className={
                idx % 2 === 0
                  ? 'inline-flex items-center gap-3 text-2xl sm:text-3xl md:text-5xl font-display font-medium tracking-[-0.03em] text-bone/85 px-6 md:px-10'
                  : 'inline-flex items-center gap-3 text-2xl sm:text-3xl md:text-5xl font-serif italic tracking-[-0.01em] text-copper-light/90 px-6 md:px-10'
              }
            >
              <TechLogo name={item.tech} className="w-6 h-6 md:w-7 md:h-7 text-copper/90" />
              <span>{item.label}</span>
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-copper/60 shrink-0" aria-hidden="true" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
