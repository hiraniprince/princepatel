import { lazy, Suspense, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import type { OrbitTarget } from '@/components/scene/PortfolioScene';
import { Navbar } from '@/components/ui/Navbar';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { StudioPreloader } from '@/components/ui/StudioPreloader';
import { EditionSwitcher, type PortfolioEdition } from '@/components/ui/EditionSwitcher';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Capabilities } from '@/components/sections/Capabilities';
import { Projects } from '@/components/sections/Projects';
import { Credentials } from '@/components/sections/Credentials';
import { Contact } from '@/components/sections/Contact';
import {
  useIsMobile,
  usePrefersReducedMotion,
  useScrollRef,
} from '@/hooks/usePortfolioHooks';

const PortfolioScene = lazy(() =>
  import('@/components/scene/PortfolioScene').then((mod) => ({
    default: mod.PortfolioScene,
  })),
);

const V2Portfolio = lazy(() =>
  import('@/components/v2/V2Portfolio').then((mod) => ({
    default: mod.V2Portfolio,
  })),
);

function getInitialEdition(): PortfolioEdition {
  try {
    const param = new URLSearchParams(window.location.search).get('edition');
    if (param === 'v1' || param === 'v2') return param;
    const saved = localStorage.getItem('ph-edition');
    if (saved === 'v1' || saved === 'v2') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'v1';
}

export function App() {
  const scrollRef = useScrollRef();
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const [activeOrbit, setActiveOrbit] = useState<OrbitTarget | null>(null);
  const [edition, setEdition] = useState<PortfolioEdition>(getInitialEdition);

  const handleEditionChange = (next: PortfolioEdition) => {
    setEdition(next);
    try {
      localStorage.setItem('ph-edition', next);
      const url = new URL(window.location.href);
      url.searchParams.set('edition', next);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', next === 'v2' ? '#06080D' : '#09090B');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', edition === 'v2' ? '#06080D' : '#09090B');
    }
  }, [edition]);

  // Smooth inertial scrolling via Lenis (disabled automatically for reduced-motion users)
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.4,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: hash === '#top' || hash === '#v2-top' ? 0 : -40 });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, [reducedMotion, edition]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Persistent V1 ↔ V2 Dark Edition Switcher */}
      <EditionSwitcher edition={edition} onChange={handleEditionChange} />

      {edition === 'v2' ? (
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#06080d] flex items-center justify-center font-mono text-xs text-slate-400">
              Loading V2 Titanium Edition...
            </div>
          }
        >
          <V2Portfolio
            scrollRef={scrollRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Suspense>
      ) : (
        <div className="relative min-h-screen bg-obsidian text-bone architectural-grid">
          <a
            href="#about"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-bone focus:text-obsidian focus:px-4 focus:py-2 focus:font-mono focus:text-xs"
          >
            Skip to content
          </a>

          <div className="studio-grain" aria-hidden="true" />
          <StudioPreloader reducedMotion={reducedMotion} />
          <CustomCursor />

          <Suspense fallback={null}>
            <PortfolioScene
              scrollRef={scrollRef}
              activeOrbit={activeOrbit}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
            />
          </Suspense>

          <Navbar />

          <main className="relative z-10">
            <Hero />
            <About reducedMotion={reducedMotion} />
            <Experience />
            <Capabilities onOrbitChange={setActiveOrbit} />
            <Projects />
            <Credentials />
          </main>

          <Contact />
        </div>
      )}
    </MotionConfig>
  );
}

export default App;
