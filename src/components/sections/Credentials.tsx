import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '@/data/profile';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function Credentials() {
  return (
    <section
      id="credentials"
      className="relative z-10 py-24 md:py-36 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          index="05"
          label="Credentials"
          heading="Education &"
          accentWord="certification"
          description="Academic foundation in Electronics & Communication Engineering paired with continuous modern AI certification."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Education Ledger */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-bone-dim mb-6">
              <GraduationCap className="w-4 h-4 text-copper" strokeWidth={1.5} aria-hidden="true" />
              <span>Academic Background</span>
            </div>

            <div className="border-t border-rule">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="py-7 border-b border-rule grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="sm:col-span-3 font-mono text-[11px] tracking-[0.16em] uppercase text-copper">
                    {edu.year}
                  </div>
                  <div className="sm:col-span-6 space-y-1">
                    <h3 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-bone">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-bone-muted">{edu.institution}</p>
                    <p className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-bone-dim">
                      {edu.board}
                    </p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right font-mono text-xs text-bone/90">
                    {edu.score}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certification Highlight */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-bone-dim mb-6">
              <Award className="w-4 h-4 text-copper" strokeWidth={1.5} aria-hidden="true" />
              <span>Certification</span>
            </div>

            {CERTIFICATIONS.map((cert) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65 }}
                className="border border-rule-strong bg-surface/80 backdrop-blur-md p-7 sm:p-8 space-y-4"
              >
                <span className="inline-block font-mono text-[10px] tracking-[0.2em] uppercase text-copper border border-copper/40 px-2.5 py-1">
                  {cert.issuer}
                </span>
                <h3 className="font-serif italic text-3xl sm:text-4xl text-bone">
                  {cert.title}
                </h3>
                <p className="text-sm leading-[1.7] text-bone-muted">
                  {cert.description}
                </p>
                <p className="pt-3 border-t border-rule font-mono text-[10.5px] tracking-[0.14em] uppercase text-bone-dim">
                  {cert.source}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
