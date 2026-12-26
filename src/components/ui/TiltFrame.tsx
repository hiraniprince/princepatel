import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TiltFrameProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export function TiltFrame({ children, className, intensity = 5 }: TiltFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const sx = useSpring(mx, { stiffness: 180, damping: 22 });
  const sy = useSpring(my, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [intensity, -intensity]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-intensity, intensity]);
  const glareBg = useTransform(
    [gx, gy],
    ([x, y]) =>
      `radial-gradient(360px circle at ${x}% ${y}%, rgba(231, 158, 102, 0.13), transparent 62%)`,
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mx.set(nx - 0.5);
    my.set(ny - 0.5);
    gx.set(nx * 100);
    gy.set(ny * 100);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    gx.set(50);
    gy.set(50);
  };

  return (
    <div style={{ perspective: '1100px' }} className={cn('h-full', className)}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full will-change-transform group/tilt"
      >
        {children}
        <motion.div
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300 z-20"
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
}
