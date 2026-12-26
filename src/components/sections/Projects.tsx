import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '@/data/profile';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TechLogo } from '@/components/ui/TechLogo';
import { TiltFrame } from '@/components/ui/TiltFrame';
import { ProjectPlate, SizingCalculatorConcept } from './ProjectPlates';

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="work"
      className="relative z-10 py-24 md:py-36 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          index="04"
          label="Selected Work"
          heading="Documented"
          accentWord="projects"
          description="Authentic builds from my professional record — presented with honest architectural studies and interactive logic previews."
        />

        <div className="space-y-16 md:space-y-24">
          {PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch border-b border-rule pb-16 md:pb-24"
              >
                {/* Visual plate with tactile 3D tilt & warm sheen */}
                <div
                  className={`lg:col-span-6 min-h-[360px] sm:min-h-[400px] ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <TiltFrame intensity={4}>
                    <ProjectPlate type={project.plateType} compact />
                  </TiltFrame>
                </div>

                {/* Editorial narrative */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-between gap-8 ${
                    reversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-copper">
                        {project.index} / {project.category}
                      </span>
                      <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-bone-dim">
                        Role: {project.role}
                      </span>
                    </div>

                    <h3 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-bone leading-[1.02]">
                      {project.title}
                    </h3>

                    <p className="text-[15px] sm:text-base leading-[1.72] text-bone-muted max-w-xl">
                      {project.summary}
                    </p>

                    <ul className="space-y-2.5 pt-2 max-w-xl">
                      {project.contribution.map((line, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm leading-relaxed text-bone/85"
                        >
                          <span
                            className="mt-2 h-px w-3 bg-copper shrink-0"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5 pt-4 border-t border-rule">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase px-2.5 py-1.5 border border-rule text-bone-muted bg-surface/50"
                        >
                          <TechLogo name={tech} className="w-3.5 h-3.5 text-copper-light" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-6">
                        <button
                          type="button"
                          data-cursor="INSPECT"
                          onClick={() => setSelected(project)}
                          className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-bone hover:text-copper-light transition-colors"
                        >
                          <span className="border-b border-rule-strong group-hover:border-copper pb-0.5 transition-colors">
                            Inspect Breakdown
                          </span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 text-copper transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="VISIT"
                            className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.15em] uppercase text-bone-muted hover:text-copper-light transition-colors"
                          >
                            <span>{project.liveLabel ?? 'Live Site'}</span>
                            <ExternalLink
                              className="w-3.5 h-3.5 text-copper/80"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>

                      <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-bone-dim">
                        {project.plateCaption}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
        {/* Additional documented project experience domains from DOCX resume */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="mt-16 pt-10 border-t border-rule"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-copper">
              Broader Delivery Experience
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-bone-dim">
              Documented Project Types
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-rule">
            {PROFILE.deliveryDomains.map((domain, idx) => (
              <div
                key={domain}
                className="border-r border-b border-rule px-5 py-4 flex items-center justify-between gap-3 bg-surface/40 hover:bg-surface/80 transition-colors"
              >
                <span className="text-sm text-bone/90">{domain}</span>
                <span className="font-mono text-[10px] text-copper/80">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Editorial Breakdown Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-obsidian/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-surface border border-rule-strong p-6 sm:p-10 my-auto max-h-[90svh] overflow-y-auto overscroll-contain"
            >
              <div className="flex items-start justify-between gap-4 border-b border-rule pb-5 mb-6">
                <div>
                  <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-copper">
                    {selected.index} · {selected.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-bone"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center justify-center w-10 h-10 border border-rule text-bone-muted hover:text-bone hover:border-copper transition-colors shrink-0"
                  aria-label="Close project breakdown"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="space-y-6">
                <p className="text-[15px] sm:text-base leading-[1.72] text-bone-muted">
                  {selected.summary}
                </p>

                {selected.plateType === 'sizing-calculator' ? (
                  <div className="min-h-[300px]">
                    <SizingCalculatorConcept />
                  </div>
                ) : (
                  <div className="min-h-[280px]">
                    <ProjectPlate type={selected.plateType} compact={false} />
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-dim mb-3">
                    Documented Responsibilities
                  </h4>
                  <ul className="space-y-2.5">
                    {selected.contribution.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-bone/90"
                      >
                        <span
                          className="mt-2 h-px w-3 bg-copper shrink-0"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase px-2.5 py-1.5 border border-rule text-bone-muted"
                    >
                      <TechLogo name={tech} className="w-3.5 h-3.5 text-copper-light" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <p className="border-t border-rule pt-4 font-mono text-[10.5px] leading-relaxed text-bone-dim">
                  Note: {selected.conceptNote}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
