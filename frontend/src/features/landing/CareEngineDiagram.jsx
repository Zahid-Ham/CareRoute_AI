import { motion } from 'motion/react';
import { Activity, Building2, Compass, ShieldCheck, Sliders } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';

const LEFT_NODES = [
  {
    id: 'clinical-needs',
    title: 'Clinical Needs',
    subtitle: 'Crew-assessed requirements',
    Icon: Activity,
  },
  {
    id: 'hospital-readiness',
    title: 'Hospital Readiness',
    subtitle: 'Beds, specialists, equipment',
    Icon: Building2,
  },
];

const RIGHT_NODES = [
  {
    id: 'route-context',
    title: 'Route Context',
    subtitle: 'Road-network ETA & scenarios',
    Icon: Compass,
  },
  {
    id: 'operational-rules',
    title: 'Operational Rules',
    subtitle: 'Eligibility & freshness constraints',
    Icon: Sliders,
  },
];

function InputNode({ title, subtitle, Icon }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.standard }}
      className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 shadow-[var(--shadow-sm)]"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
        <Icon size={16} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-[length:var(--text-small)] font-semibold leading-tight text-[var(--color-text)]">
          {title}
        </p>
        <p className="text-[length:var(--text-caption)] leading-tight text-[var(--color-text-secondary)]">
          {subtitle}
        </p>
      </div>
    </motion.div>
  );
}

export function CareEngineDiagram() {
  return (
    <div
      aria-label="CARE Engine architecture diagram"
      className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12 sm:gap-2"
    >
      {/* Left Input Nodes */}
      <div className="sm:col-span-4 space-y-3">
        {LEFT_NODES.map((node) => (
          <InputNode key={node.id} {...node} />
        ))}
      </div>

      {/* Center CARE Engine Chip */}
      <div className="sm:col-span-4 flex items-center justify-center py-2">
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -left-8 h-0.5 w-8 bg-[var(--color-primary)]/40"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -right-8 h-0.5 w-8 bg-[var(--color-primary)]/40"
          />
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.standard }}
            className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-[var(--radius-lg)] border-4 border-[var(--color-primary-soft)] bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-[var(--shadow-md)]"
          >
            <ShieldCheck size={24} aria-hidden="true" />
            <span className="mt-1.5 text-[length:var(--text-small)] font-bold leading-tight">
              CARE
            </span>
            <span className="text-[length:var(--text-caption)] opacity-90">Engine</span>
          </motion.div>
        </div>
      </div>

      {/* Right Input Nodes */}
      <div className="sm:col-span-4 space-y-3">
        {RIGHT_NODES.map((node) => (
          <InputNode key={node.id} {...node} />
        ))}
      </div>
    </div>
  );
}
