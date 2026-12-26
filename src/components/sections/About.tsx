import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { MARQUEE_ITEMS, PROFILE } from '@/data/profile';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltFrame } from '@/components/ui/TiltFrame';
import { VelocityMarquee } from '@/components/ui/VelocityMarquee';
import avatar3dImg from '@/assets/prince-avatar-3d.webp';

export function About({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      <section
        id="about"
        className="relative z-10 py-24 md:py-36 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-[1440px] mx-auto">
          <SectionHeader
            index="01"
            label="About"
            heading="Engineering with"
            accentWord="craft"
            description="Based in Ahmedabad, Gujarat — bridging electronics engineering discipline with modern web platforms."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left column: Real Editorial Portrait Plate + Quote */}
            <div className="lg:col-span-5 space-y-8">
              <motion.figure
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[360px]"
              >
                <TiltFrame intensity={5.5}>
                  <div
                    data-cursor="PORTRAIT"
                    className="relative border border-rule-strong bg-surface p-2.5 group/portrait border-beam-copper"
                  >
                    {/* Corner registration ticks */}
                    <span className="absolute -top-px -left-px w-3 h-px bg-copper" aria-hidden="true" />
                    <span className="absolute -top-px -left-px w-px h-3 bg-copper" aria-hidden="true" />
                    <span className="absolute -top-px -right-px w-3 h-px bg-copper" aria-hidden="true" />
                    <span className="absolute -top-px -right-px w-px h-3 bg-copper" aria-hidden="true" />
                    <span className="absolute -bottom-px -left-px w-3 h-px bg-copper" aria-hidden="true" />
                    <span className="absolute -bottom-px -left-px w-px h-3 bg-copper" aria-hidden="true" />
                    <span className="absolute -bottom-px -right-px w-3 h-px bg-copper" aria-hidden="true" />
                    <span className="absolute -bottom-px -right-px w-px h-3 bg-copper" aria-hidden="true" />

                    {/* Solo 3D Studio Avatar */}
                    <div className="relative aspect-square overflow-hidden bg-obsidian">
                      <img
                        src={avatar3dImg}
                        alt="3D Avatar of Prince N. Hirani"
                        width={768}
                        height={768}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/portrait:scale-[1.04]"
                      />
                      {/* Subtle moody bottom fade for crisp caption legibility */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(9,9,11,0.06) 0%, transparent 55%, rgba(9,9,11,0.82) 100%)',
                        }}
                        aria-hidden="true"
                      />
                      {/* Subtle bottom-left overlay badge */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.18em] uppercase text-bone/95">
                        <span>{PROFILE.fullName}</span>
                        <span className="text-copper-light">3D · 2026</span>
                      </div>
                    </div>
                  </div>
                </TiltFrame>
                <figcaption className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-bone-dim">
                  <span>Fig. 01 — 3D Studio Avatar</span>
                  <span>Ahmedabad, IN</span>
                </figcaption>
              </motion.figure>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif italic text-3xl sm:text-4xl leading-[1.14] tracking-[-0.01em] text-bone"
              >
                “{PROFILE.aboutLead}”
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="border-t border-rule pt-6 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-sm text-bone">
                  <MapPin className="w-4 h-4 text-copper shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-bone-dim pl-6">
                  Hometown · {PROFILE.hometown}
                </p>
              </motion.div>
            </div>

            {/* Right column: Authentic narrative + factual strip */}
            <div className="lg:col-span-7 space-y-12 lg:pt-4">
              <div className="space-y-5 max-w-2xl">
                {PROFILE.aboutParagraphs.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 * i,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-[15px] sm:text-base leading-[1.78] text-bone-muted"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Factual architectural KPI row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-b border-rule">
                {PROFILE.quickFacts.map((fact, idx) => (
                  <motion.div
                    key={fact.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.55, delay: 0.06 * idx }}
                    className="py-6 pr-4 sm:px-5 first:sm:pl-0 border-r border-rule last:border-r-0 even:border-r-0 sm:even:border-r"
                  >
                    <p className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-bone">
                      {fact.value}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-bone-dim">
                      {fact.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Core Strengths & Working Principles from formal resume */}
              <div className="space-y-4">
                <p className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-copper">
                  Core Strengths & Delivery Approach
                </p>
                <div className="border-t border-rule">
                  {PROFILE.strengths.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.45, delay: idx * 0.05 }}
                      className="py-3.5 border-b border-rule grid grid-cols-12 gap-3 items-baseline"
                    >
                      <span className="col-span-2 sm:col-span-1 font-mono text-[10px] tracking-[0.16em] text-copper/80">
                        {item.index}
                      </span>
                      <span className="col-span-10 sm:col-span-4 text-sm font-medium text-bone">
                        {item.title}
                      </span>
                      <span className="col-span-10 col-start-3 sm:col-span-7 sm:col-start-6 text-xs sm:text-[13px] leading-relaxed text-bone-muted">
                        {item.detail}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-velocity reactive typographic marquee */}
      <VelocityMarquee items={MARQUEE_ITEMS} reducedMotion={reducedMotion} />
    </>
  );
}
