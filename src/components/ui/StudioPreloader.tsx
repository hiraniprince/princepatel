import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '@/data/profile';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function StudioPreloader({ reducedMotion }: { reducedMotion: boolean }) {
  const [visible, setVisible] = useState(() => {
    if (reducedMotion) return false;
    try {
      return sessionStorage.getItem('ph-intro-seen') !== '1';
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = 'hidden';

    let current = 0;
    const step = () => {
      current = Math.min(100, current + Math.floor(Math.random() * 14 + 9));
      setProgress(current);
      if (current >= 100) {
        try {
          sessionStorage.setItem('ph-intro-seen', '1');
        } catch {
          // ignore storage restrictions
        }
        window.setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = '';
        }, 220);
      } else {
        timer = window.setTimeout(step, 46);
      }
    };
    let timer = window.setTimeout(step, 55);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-obsidian flex flex-col justify-between p-6 sm:p-10 lg:p-12 border-b border-copper/35"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.22em] uppercase text-bone-dim">
            <BrandLogo variant="copper" size="sm" />
            <span>Ahmedabad · IN</span>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-copper mb-3">
                Loading Portfolio…
              </p>
              <p className="font-serif italic text-4xl sm:text-6xl text-bone leading-none">
                {PROFILE.firstName}{' '}
                <span className="text-copper-light">{PROFILE.lastName}</span>
              </p>
            </div>
            <span className="font-display font-semibold tabular-nums text-5xl sm:text-7xl md:text-8xl tracking-[-0.04em] text-bone leading-none">
              {String(progress).padStart(2, '0')}
            </span>
          </div>

          <div className="h-[1.5px] w-full bg-rule overflow-hidden">
            <motion.div
              className="h-full bg-copper-light origin-left"
              style={{ scaleX: progress / 100 }}
              transition={{ duration: 0.12 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
