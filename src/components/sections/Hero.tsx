import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/data/profile';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-8 md:pt-28 md:pb-10 px-5 sm:px-8 lg:px-12"
    >
      {/* Top micro metadata bar */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 font-mono text-[10.5px] sm:text-[11px] tracking-[0.18em] uppercase text-bone-muted"
        >
          <span className="h-px w-6 bg-copper" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block font-mono text-[10.5px] tracking-[0.18em] uppercase text-bone-dim"
        >
          {PROFILE.coordinates}
        </motion.div>
      </div>

      {/* Main editorial focal composition */}
      <div className="max-w-[1440px] w-full mx-auto my-auto py-10 md:py-16 z-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase text-copper-light mb-5"
          >
            {PROFILE.shortRole}
          </motion.p>

          {/* Masked monumental kinetic title */}
          <h1 className="leading-[0.88] tracking-[-0.045em] select-none">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="block text-[clamp(3.6rem,11.2vw,9.4rem)] font-semibold text-bone uppercase"
              >
                {PROFILE.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.95, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="block font-serif italic font-normal text-[clamp(4rem,12.2vw,10.2rem)] text-copper-light tracking-[-0.02em] pl-[0.04em]"
              >
                {PROFILE.lastName}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 md:mt-9 max-w-xl text-[15px] sm:text-base md:text-[17px] leading-[1.65] text-bone-muted font-light"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Primary & secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 bg-bone text-obsidian px-6 py-3.5 text-sm font-medium tracking-[-0.01em] hover:bg-copper-light transition-colors duration-300"
            >
              <span>Explore Work</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 border border-rule-strong bg-obsidian/50 backdrop-blur-sm text-bone px-6 py-3.5 text-sm font-medium tracking-[-0.01em] hover:border-copper hover:text-copper-light transition-colors duration-300"
            >
              <span>Contact Me</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom HUD strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.72 }}
        className="max-w-[1440px] w-full mx-auto pt-6 border-t border-rule flex flex-wrap items-center justify-between gap-4 z-10"
      >
        <a
          href="#about"
          className="group inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.18em] uppercase text-bone-muted hover:text-bone transition-colors"
        >
          <ArrowDown
            className="w-3.5 h-3.5 text-copper transition-transform duration-300 group-hover:translate-y-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>Scroll to explore</span>
        </a>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[10.5px] tracking-[0.16em] uppercase text-bone-dim">
          <span>{PROFILE.degreeShort}</span>
          <span className="hidden md:inline text-copper/60">/</span>
          <span className="hidden md:inline">Move pointer to shift sculpture</span>
        </div>
      </motion.div>
    </section>
  );
}
