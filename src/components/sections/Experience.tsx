import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { EXPERIENCE } from '@/data/profile';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TechLogo } from '@/components/ui/TechLogo';

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative z-10 py-24 md:py-36 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          index="02"
          label="Experience"
          heading="Career"
          accentWord="trajectory"
          description="Over six years of hands-on production web engineering across WordPress, e-commerce, and frontend delivery."
        />

        <div ref={containerRef} className="relative pl-7 md:pl-12">
          {/* Background vertical rail */}
          <div
            className="absolute left-[7px] md:left-[11px] top-3 bottom-3 w-px bg-rule"
            aria-hidden="true"
          />
          {/* Scroll-driven copper fill rail */}
          <motion.div
            style={{ scaleY: railScaleY, transformOrigin: 'top center' }}
            className="absolute left-[7px] md:left-[11px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-copper-light via-copper to-copper/40"
            aria-hidden="true"
          />

          <div className="space-y-16 md:space-y-24">
            {EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.72,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative group"
              >
                {/* Node dot on timeline rail */}
                <span
                  className="absolute -left-7 md:-left-12 top-2.5 flex items-center justify-center w-[15px] h-[15px] md:w-[23px] md:h-[23px] rounded-full border border-copper bg-obsidian"
                  aria-hidden="true"
                >
                  <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-copper transition-transform duration-300 group-hover:scale-125" />
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 border-b border-rule pb-12 md:pb-16">
                  {/* Left: Duration & index */}
                  <div className="lg:col-span-4 space-y-2">
                    <span className="font-mono text-[11px] tracking-[0.22em] text-copper uppercase">
                      {item.index} · {item.duration}
                    </span>
                    <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-bone-dim">
                      {item.periodNote}
                    </p>
                    <p className="flex items-start gap-1.5 pt-2 text-xs text-bone-muted leading-relaxed">
                      <MapPin
                        className="w-3.5 h-3.5 text-copper/80 shrink-0 mt-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{item.location}</span>
                    </p>
                  </div>

                  {/* Right: Role, company & contributions */}
                  <div className="lg:col-span-8 space-y-6">
                    <div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-bone leading-tight">
                        {item.company}
                      </h3>
                      <p className="mt-1.5 font-serif italic text-xl sm:text-2xl text-copper-light">
                        {item.role}
                      </p>
                    </div>

                    <p className="text-[15px] sm:text-base leading-[1.7] text-bone-muted max-w-2xl">
                      {item.summary}
                    </p>

                    <ul className="space-y-2.5 max-w-2xl">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-bone/85"
                        >
                          <span
                            className="mt-2 h-px w-3 bg-copper shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase px-2.5 py-1.5 border border-rule text-bone-muted bg-surface/60 hover:border-copper/50 hover:text-bone transition-colors"
                        >
                          <TechLogo name={tech} className="w-3.5 h-3.5 text-copper-light" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
