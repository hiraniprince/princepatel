import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { useLocalTime } from '@/hooks/usePortfolioHooks';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Experience', href: '#experience', index: '02' },
  { label: 'Capabilities', href: '#capabilities', index: '03' },
  { label: 'Work', href: '#work', index: '04' },
  { label: 'Credentials', href: '#credentials', index: '05' },
  { label: 'Contact', href: '#contact', index: '06' },
];

export function Navbar() {
  const time = useLocalTime(PROFILE.timeZone);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled
            ? 'bg-obsidian/82 backdrop-blur-md border-b border-rule'
            : 'bg-transparent border-b border-transparent',
        )}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-6">
          {/* Left: Brand Monogram & Live Ahmedabad Clock */}
          <div className="flex items-center gap-5 min-w-0">
            <a
              href="#top"
              className="hover:opacity-90 transition-opacity whitespace-nowrap"
              aria-label="Prince Hirani Home"
            >
              <BrandLogo variant="copper" size="md" showWordmark />
            </a>

            <span className="hidden sm:block h-3.5 w-px bg-rule-strong" aria-hidden="true" />

            <div className="hidden sm:flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] uppercase text-bone-muted whitespace-nowrap">
              <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                <span className="inline-flex h-2 w-2 rounded-full border border-copper/50" />
                <span className="absolute h-1 w-1 rounded-full bg-copper" />
              </span>
              <span className="tabular-nums">AMD · {time || '--:--'} IST</span>
            </div>
          </div>

          {/* Center/Right: Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.slice(0, 5).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative font-mono text-[11px] tracking-[0.14em] uppercase text-bone-muted hover:text-bone transition-colors py-1"
              >
                <span>{item.label}</span>
                <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-copper scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </a>
            ))}
          </nav>

          {/* Right: Contact CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase px-4 py-2 border border-rule-strong text-bone hover:border-copper hover:text-copper-light transition-colors"
            >
              <span>Let’s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-rule text-bone hover:border-copper transition-colors"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Hairline copper scroll progress bar */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-[1.5px] w-full bg-gradient-to-r from-copper/60 via-copper-light to-copper"
          aria-hidden="true"
        />
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 lg:hidden bg-obsidian/98 backdrop-blur-xl pt-24 px-6 pb-10 flex flex-col justify-between overscroll-contain overflow-y-auto"
          >
            <nav aria-label="Mobile" className="flex flex-col border-t border-rule">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-baseline justify-between py-5 border-b border-rule group"
                >
                  <span className="text-3xl font-medium tracking-[-0.03em] text-bone group-active:text-copper-light">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-copper tracking-[0.2em]">
                    {item.index}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-2 pt-8">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-bone-dim">
                {PROFILE.location}
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="block text-sm text-bone-muted hover:text-copper-light transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
