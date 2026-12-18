import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';
import { EcosystemDiagram } from './EcosystemDiagram.jsx';
import { PlatformCapabilities } from './PlatformCapabilities.jsx';

export function SolutionSection() {
  return (
    <section
      id="platform"
      aria-labelledby="solution-heading"
      className="border-t border-[var(--color-border)] py-12 sm:py-16"
    >
      <div className="cr-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE.standard }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
              <Layers size={14} aria-hidden="true" className="shrink-0" />
              <span>The solution</span>
            </div>

            <h2
              id="solution-heading"
              className="text-[clamp(1.625rem,2.8vw,2.25rem)] font-bold leading-[1.18] tracking-tight text-[var(--color-text)]"
            >
              A connected emergency care platform
              <span className="block text-[var(--color-primary)]">
                for faster, more appropriate treatment
              </span>
            </h2>

            <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
              CareRoute AI unifies dispatchers, ambulance crews and hospitals with real-time data
              and the CARE Engine to recommend the earliest appropriate care for every emergency.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: MOTION_DURATION.component,
              delay: 0.08,
              ease: MOTION_EASE.standard,
            }}
            className="lg:col-span-7"
          >
            <EcosystemDiagram />
          </motion.div>
        </div>

        <PlatformCapabilities />
      </div>
    </section>
  );
}
