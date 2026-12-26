import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const visibleRef = useRef(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.45 });

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, input, textarea, [data-cursor]',
      ) as HTMLElement | null;

      if (target) {
        setHovered(true);
        setLabel(target.getAttribute('data-cursor'));
      } else {
        setHovered(false);
        setLabel(null);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer lagging studio reticle */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: label ? 76 : hovered ? 46 : 30,
          height: label ? 76 : hovered ? 46 : 30,
          scale: pressed ? 0.84 : 1,
          backgroundColor: label
            ? 'rgba(212, 124, 62, 0.92)'
            : hovered
              ? 'rgba(212, 124, 62, 0.1)'
              : 'rgba(212, 124, 62, 0)',
          borderColor: label
            ? 'rgba(231, 158, 102, 0.95)'
            : hovered
              ? 'rgba(231, 158, 102, 0.72)'
              : 'rgba(240, 236, 228, 0.34)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 z-[70] pointer-events-none rounded-full border flex items-center justify-center backdrop-blur-[1px]"
        aria-hidden="true"
      >
        {label && (
          <span className="font-mono text-[9px] tracking-[0.18em] font-medium uppercase text-obsidian">
            {label}
          </span>
        )}
      </motion.div>

      {/* Center precision copper dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !label ? 1 : 0,
          scale: pressed ? 0.5 : hovered ? 0.65 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 z-[71] pointer-events-none w-1.5 h-1.5 rounded-full bg-copper-light"
        aria-hidden="true"
      />
    </>
  );
}
