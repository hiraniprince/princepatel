import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  index: string;
  label: string;
  heading: string;
  accentWord?: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  heading,
  accentWord,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-14 md:mb-20', className)}>
      <div className="flex items-center gap-4 mb-6">
        <span className="font-mono text-[11px] tracking-[0.22em] text-copper uppercase">
          {index}
        </span>
        <span className="h-px w-10 bg-copper/60" aria-hidden="true" />
        <span className="font-mono text-[11px] tracking-[0.22em] text-bone-muted uppercase">
          {label}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] leading-[0.98] text-bone"
        >
          {heading}{' '}
          {accentWord && (
            <span className="font-serif italic font-normal text-copper-light tracking-[-0.01em]">
              {accentWord}
            </span>
          )}
        </motion.h2>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-sm sm:text-[15px] leading-relaxed text-bone-muted max-w-md lg:justify-self-end"
          >
            {description}
          </motion.p>
        )}
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="mt-8 h-px w-full bg-rule"
      />
    </div>
  );
}
