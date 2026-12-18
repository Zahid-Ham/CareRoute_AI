import { motion } from 'motion/react';
import { Ambulance, Building2, Headphones } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';

function ConnectorLine({ className = '' }) {
  return (
    <div aria-hidden="true" className={`hidden sm:flex items-center justify-center ${className}`}>
      <div className="relative h-0.5 w-6 lg:w-8 bg-[var(--color-primary)]/35 rounded-full">
        <motion.span
          className="absolute top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[var(--color-primary)]"
          animate={{ x: [0, 16, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}

function EcosystemNode({ icon: Icon, title, subtitle }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.standard }}
      className="flex flex-col items-center text-center rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-4 shadow-[var(--shadow-sm)]"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
        <Icon size={20} aria-hidden="true" />
      </div>
      <h3 className="mt-2.5 text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
        {title}
      </h3>
      <p className="mt-0.5 text-[length:var(--text-caption)] leading-snug text-[var(--color-text-secondary)]">
        {subtitle}
      </p>
    </motion.div>
  );
}

export function EcosystemDiagram() {
  return (
    <div
      aria-label="CareRoute AI connected ecosystem diagram"
      className="grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-3 sm:gap-2"
    >
      <div className="sm:w-32">
        <EcosystemNode icon={Headphones} title="Dispatchers" subtitle="Coordinate and allocate" />
      </div>

      <ConnectorLine />

      {/* Central CareRoute AI Hub */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.standard }}
        className="col-span-2 sm:col-span-1 order-first sm:order-none flex items-center justify-center"
      >
        <div className="flex h-28 w-28 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full border-4 border-[var(--color-primary-soft)] bg-[var(--color-surface)] shadow-[var(--shadow-md)] ring-1 ring-[var(--color-primary)]/25">
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M16 3C10.477 3 6 7.477 6 13c0 6.84 7.77 13.73 9.4 15.1a.93.93 0 0 0 1.2 0C18.23 26.73 26 19.84 26 13c0-5.523-4.477-10-10-10Z"
              stroke="var(--color-primary)"
              strokeWidth="2.2"
              fill="var(--color-primary-soft)"
            />
            <path
              d="M9.5 13.5h3.2l1.6-3.2 2.4 6.2 1.8-3.8 1.2.8h2.8"
              stroke="var(--color-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="mt-1.5 text-[length:var(--text-small)] font-bold tracking-tight text-[var(--color-text)]">
            CareRoute
          </span>
          <span className="text-[length:var(--text-caption)] font-semibold text-[var(--color-primary)]">
            AI
          </span>
        </div>
      </motion.div>

      <ConnectorLine />

      <div className="sm:w-32">
        <EcosystemNode icon={Ambulance} title="Ambulance Crews" subtitle="Respond and navigate" />
      </div>

      <ConnectorLine />

      <div className="col-span-2 sm:col-span-1 sm:w-32">
        <EcosystemNode icon={Building2} title="Hospitals" subtitle="Prepare and receive" />
      </div>
    </div>
  );
}
