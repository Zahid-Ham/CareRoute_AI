import { motion } from 'motion/react';
import { CheckCircle2, Clock, Cpu, Route, ShieldCheck } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';
import { CareEngineDiagram } from './CareEngineDiagram.jsx';
import { HospitalComparison } from './HospitalComparison.jsx';

const PROCESS_STEPS = [
  {
    step: '1',
    title: 'Analyze',
    description: 'Capture crew-entered clinical requirements and severity.',
  },
  {
    step: '2',
    title: 'Evaluate',
    description: 'Filter clinical eligibility and forecast arrival-time readiness.',
  },
  {
    step: '3',
    title: 'Recommend',
    description: 'Rank eligible hospitals by estimated time-to-treatment for human approval.',
  },
];

const CARE_PILLARS = [
  {
    code: 'C',
    title: 'Clinical Eligibility',
    description: 'Hard-constraint matching against crew-assessed clinical requirements.',
    Icon: CheckCircle2,
  },
  {
    code: 'A',
    title: 'Arrival-Time Readiness',
    description: 'Forecasts resource availability at estimated time of arrival.',
    Icon: Clock,
  },
  {
    code: 'R',
    title: 'Route & Resource Optimization',
    description: 'Combines road-network travel estimates, wait times and capacity.',
    Icon: Route,
  },
  {
    code: 'E',
    title: 'Emergency Execution',
    description: 'Coordinates acceptance, capacity commitment and pre-arrival prep.',
    Icon: ShieldCheck,
  },
];

export function CareEngineSection() {
  return (
    <section
      id="care-engine"
      aria-labelledby="care-engine-heading"
      className="border-t border-[var(--color-border)] py-12 sm:py-16"
    >
      <div className="cr-container space-y-8">
        {/* Top Row: Heading + Engine Diagram */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE.standard }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
              <Cpu size={14} aria-hidden="true" className="shrink-0" />
              <span>The CARE Engine</span>
            </div>

            <h2
              id="care-engine-heading"
              className="text-[clamp(1.625rem,2.8vw,2.25rem)] font-bold leading-[1.18] tracking-tight text-[var(--color-text)]"
            >
              AI-driven intelligence for
              <span className="block text-[var(--color-primary)]">
                the right care, at the right time
              </span>
            </h2>

            <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
              The CARE (Clinical Eligibility, Arrival-Time Readiness, Route &amp; Resource
              Optimization, Emergency Execution) Engine evaluates patient needs and hospital
              readiness to recommend the earliest appropriate care.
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
            <CareEngineDiagram />
          </motion.div>
        </div>

        {/* Middle Row: Analyze -> Evaluate -> Recommend + Interactive Comparison */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)]">
            <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
              How it evaluates
            </h3>
            <ol className="mt-4 space-y-4">
              {PROCESS_STEPS.map(({ step, title, description }) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[length:var(--text-caption)] font-bold text-[var(--color-primary)]">
                    {step}
                  </span>
                  <div>
                    <p className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                      {title}
                    </p>
                    <p className="mt-0.5 text-[length:var(--text-caption)] leading-relaxed text-[var(--color-text-secondary)]">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-8">
            <HospitalComparison />
          </div>
        </div>

        {/* Bottom 4 CARE Pillars */}
        <div
          aria-label="CARE Engine pillars"
          className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]"
        >
          <div className="grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x divide-[var(--color-border)]">
            {CARE_PILLARS.map(({ code, title, description, Icon }) => (
              <div key={code} className="flex items-start gap-3 p-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                  <Icon size={18} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                    <span className="text-[var(--color-primary)]">{code}</span> — {title}
                  </h3>
                  <p className="mt-1 text-[length:var(--text-caption)] leading-relaxed text-[var(--color-text-secondary)]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
