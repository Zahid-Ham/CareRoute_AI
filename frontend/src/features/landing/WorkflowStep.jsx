import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';

export function WorkflowStep({ number, title, description, illustration, index, isLast }) {
  return (
    <div className="relative flex flex-col lg:flex-row lg:items-stretch">
      {/* Mobile vertical timeline connector */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="lg:hidden absolute left-6 top-full h-4 w-0.5 bg-[var(--color-primary)]/30"
        />
      )}

      <motion.article
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        whileHover={{ y: -2 }}
        transition={{
          duration: MOTION_DURATION.component,
          delay: index * 0.07,
          ease: MOTION_EASE.standard,
        }}
        className="flex flex-1 flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5 shadow-[var(--shadow-sm)]"
      >
        <div>
          <span className="inline-flex items-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-[length:var(--text-caption)] font-bold text-[var(--color-primary)]">
            {number}
          </span>
          <div className="my-4 flex h-24 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-surface-secondary)]/60 p-2">
            {illustration}
          </div>
        </div>

        <div>
          <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
            {title}
          </h3>
          <p className="mt-1.5 text-[length:var(--text-small)] leading-relaxed text-[var(--color-text-secondary)]">
            {description}
          </p>
        </div>
      </motion.article>

      {/* Desktop horizontal connector */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center px-1.5 text-[var(--color-primary)]"
        >
          <motion.div
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xs"
          >
            <ChevronRight size={15} />
          </motion.div>
        </div>
      )}
    </div>
  );
}
