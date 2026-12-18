import { motion } from 'motion/react';
import { Ambulance, Building2, PlayCircle, Sliders } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';
import { DemoPreview } from './DemoPreview.jsx';

const DEMO_HIGHLIGHTS = [
  {
    id: 'end-to-end-flow',
    title: 'End-to-End Case Flow',
    description: 'From emergency alert to hospital preparation.',
    Icon: Ambulance,
  },
  {
    id: 'scenario-inputs',
    title: 'Change Scenario Inputs',
    description: 'Modify location, severity and resource availability.',
    Icon: Sliders,
  },
  {
    id: 'explainable-recs',
    title: 'Explainable Hospital Recommendations',
    description: 'Understand why a hospital is suggested with the CARE Engine.',
    Icon: Building2,
  },
];

export function DemoSection() {
  return (
    <section
      id="demo-preview"
      aria-labelledby="demo-heading"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/50 pt-12 pb-6 sm:pt-14 sm:pb-8"
    >
      <div className="cr-container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE.standard }}
          className="max-w-2xl space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
            <PlayCircle size={14} aria-hidden="true" className="shrink-0" />
            <span>Interactive Demo</span>
          </div>

          <h2
            id="demo-heading"
            className="text-[clamp(1.625rem,2.8vw,2.25rem)] font-bold leading-[1.18] tracking-tight text-[var(--color-text)]"
          >
            See CareRoute AI in action
          </h2>

          <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
            Experience how an emergency case is analysed, the right hospital is recommended and the
            response is coordinated — in a guided, interactive demo with simulated data.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE.standard }}
            className="lg:col-span-7"
          >
            <DemoPreview />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: MOTION_DURATION.component,
              delay: 0.08,
              ease: MOTION_EASE.standard,
            }}
            className="lg:col-span-5 space-y-5"
          >
            <h3 className="text-[length:var(--text-section-title)] font-semibold text-[var(--color-text)]">
              What you can explore
            </h3>

            <ul className="space-y-4">
              {DEMO_HIGHLIGHTS.map(({ id, title, description, Icon }) => (
                <li key={id} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
                      {title}
                    </h4>
                    <p className="mt-0.5 text-[length:var(--text-small)] leading-relaxed text-[var(--color-text-secondary)]">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
