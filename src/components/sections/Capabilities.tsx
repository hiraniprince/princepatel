import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES, PROFILE } from '@/data/profile';
import type { OrbitTarget } from '@/components/scene/PortfolioScene';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TechLogo } from '@/components/ui/TechLogo';
import { HairlineStackFigure } from '@/components/ui/HairlineStackFigure';
import { cn } from '@/lib/utils';

interface CapabilitiesProps {
  onOrbitChange: (orbit: OrbitTarget | null) => void;
}

export function Capabilities({ onOrbitChange }: CapabilitiesProps) {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const activeGroup = CAPABILITIES.find((g) => g.id === activeId) ?? CAPABILITIES[0];

  const handleSelect = (id: string, orbit: OrbitTarget) => {
    setActiveId(id);
    onOrbitChange(orbit);
  };

  return (
    <section
      id="capabilities"
      onMouseLeave={() => onOrbitChange(null)}
      className="relative z-10 py-24 md:py-36 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          index="03"
          label="Capabilities"
          heading="Tools &"
          accentWord="disciplines"
          description="Practical full-stack capabilities built on years of shipping client websites — without arbitrary skill percentages."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Interactive index selector */}
          <div
            role="tablist"
            aria-label="Capability categories"
            className="lg:col-span-5 border-t border-rule"
          >
            {CAPABILITIES.map((group) => {
              const isActive = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${group.id}`}
                  onClick={() => handleSelect(group.id, group.orbitPreset)}
                  onMouseEnter={() => handleSelect(group.id, group.orbitPreset)}
                  className={cn(
                    'w-full text-left py-6 md:py-7 border-b border-rule flex items-center justify-between gap-4 group transition-colors duration-300',
                    isActive ? 'text-bone' : 'text-bone-dim hover:text-bone-muted',
                  )}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={cn(
                        'font-mono text-[11px] tracking-[0.2em] transition-colors',
                        isActive ? 'text-copper' : 'text-bone-dim group-hover:text-copper/70',
                      )}
                    >
                      {group.index}
                    </span>
                    <div>
                      <span className="block text-2xl sm:text-3xl font-medium tracking-[-0.025em]">
                        {group.title}
                      </span>
                      <span className="block mt-1 font-mono text-[10.5px] tracking-[0.12em] uppercase text-bone-dim">
                        {group.items.length} Core Areas
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={cn(
                      'w-5 h-5 shrink-0 transition-[transform,opacity,color] duration-300',
                      isActive
                        ? 'text-copper translate-x-0 opacity-100'
                        : 'text-bone-dim -translate-x-2 opacity-0 group-hover:opacity-70 group-hover:translate-x-0',
                    )}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Animated editorial detail surface */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.id}
                id={`panel-${activeGroup.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="bg-surface/80 backdrop-blur-md border border-rule p-7 sm:p-10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
                  <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-copper">
                    {activeGroup.index} / {activeGroup.title}
                  </span>
                  <span className="font-serif italic text-lg text-bone-muted">
                    {activeGroup.subtitle}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] leading-[1.7] text-bone-muted max-w-xl mb-8">
                  {activeGroup.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-rule">
                  {activeGroup.items.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, delay: idx * 0.04 }}
                      className="py-4 border-b border-rule flex items-start gap-3.5 group/skill"
                    >
                      <span className="mt-0.5 w-8 h-8 border border-rule bg-obsidian/70 flex items-center justify-center shrink-0 text-copper-light group-hover/skill:border-copper transition-colors">
                        <TechLogo name={skill.techKey} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-base sm:text-[17px] font-medium tracking-[-0.015em] text-bone">
                          {skill.name}
                        </span>
                        {skill.context && (
                          <span className="block mt-0.5 font-mono text-[10.5px] tracking-[0.06em] text-bone-dim">
                            {skill.context}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Primary subject interests note + interactive Hairline plate figure */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center border-t border-rule pt-6">
              <div className="sm:col-span-8 flex flex-wrap items-center gap-x-5 gap-y-2 px-1">
                <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-bone-dim">
                  Core Interests:
                </span>
                {PROFILE.subjectInterests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 font-serif italic text-lg text-bone-muted hover:text-copper-light transition-colors"
                  >
                    <TechLogo name={interest} className="w-3.5 h-3.5 text-copper/80" />
                    <span>{interest}</span>
                  </span>
                ))}
              </div>
              <div className="sm:col-span-4 max-w-[170px] sm:justify-self-end w-full">
                <HairlineStackFigure variant="copper" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
