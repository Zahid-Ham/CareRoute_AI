import { motion } from 'motion/react';
import {
  Ambulance,
  BarChart3,
  Building2,
  Headphones,
  ShieldCheck,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';

const INTENDED_BENEFITS = [
  {
    id: 'faster-decisions',
    title: 'Faster decisions',
    description: 'Matches patients to the right care, not just the nearest hospital.',
    Icon: Zap,
  },
  {
    id: 'better-resource-use',
    title: 'Better resource use',
    description: 'Balances load across hospitals and reduces unnecessary transfers.',
    Icon: Target,
  },
  {
    id: 'coordinated-response',
    title: 'Coordinated response',
    description: 'Keeps all teams aligned in real time from dispatch to handover.',
    Icon: Users,
  },
  {
    id: 'patient-centric-care',
    title: 'Patient-centric care',
    description: 'Appropriate treatment, sooner and with greater confidence.',
    Icon: ShieldCheck,
  },
];

function DispatcherMockPreview() {
  return (
    <div
      aria-label="Illustrative dispatcher command centre preview using synthetic data"
      className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] p-2.5 shadow-xs"
    >
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-1.5 text-[10px]">
        <span className="font-semibold text-[var(--color-text)]">
          CareRoute <span className="text-[var(--color-primary)]">AI</span>
        </span>
        <span className="rounded bg-[var(--color-surface-secondary)] px-1.5 py-0.5 text-[var(--color-text-muted)]">
          Illustrative · Synthetic
        </span>
      </div>
      <div className="mt-2 grid grid-cols-12 gap-2">
        <div className="col-span-3 space-y-1 text-[9px] text-[var(--color-text-secondary)]">
          <div className="rounded bg-[var(--color-primary)] px-1.5 py-1 font-medium text-[var(--color-on-primary)]">
            Command
          </div>
          <div className="px-1.5 py-0.5">Live Cases</div>
          <div className="px-1.5 py-0.5">Ambulances</div>
          <div className="px-1.5 py-0.5">Hospitals</div>
        </div>
        <div className="col-span-5 rounded border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-1.5">
          <svg viewBox="0 0 120 76" className="h-20 w-full" aria-hidden="true">
            <path
              d="M16 62 L44 48 L72 34 L102 22"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="16" cy="62" r="4.5" fill="var(--color-critical)" />
            <circle cx="102" cy="22" r="5" fill="var(--color-primary)" />
          </svg>
        </div>
        <div className="col-span-4 rounded border border-[var(--color-border)] bg-[var(--color-surface)] p-2 text-[9px]">
          <p className="font-bold text-[var(--color-text)]">ER-1042</p>
          <p className="text-[var(--color-critical)]">Chest pain · High</p>
          <p className="mt-1.5 text-[var(--color-text-muted)]">Recommended</p>
          <p className="font-semibold text-[var(--color-text)]">Hospital B</p>
          <p className="mt-1 font-bold text-[var(--color-primary)]">ETA 20 min</p>
        </div>
      </div>
    </div>
  );
}

function AmbulanceMockPreview() {
  return (
    <div
      aria-label="Illustrative mobile ambulance interface preview using synthetic data"
      className="mx-auto max-w-[210px] rounded-[14px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-2.5 shadow-xs"
    >
      <div className="flex items-center justify-between text-[9px] text-[var(--color-text-muted)]">
        <span>10:24</span>
        <span className="font-semibold text-[var(--color-text)]">
          CareRoute <span className="text-[var(--color-primary)]">AI</span>
        </span>
        <span>Demo</span>
      </div>
      <div className="mt-2 rounded-[var(--radius-sm)] bg-[var(--color-primary)] px-2.5 py-2 text-[var(--color-on-primary)]">
        <p className="text-[10px] font-bold">ER-1042</p>
        <p className="text-[9px] opacity-90">En route to Hospital B</p>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5 text-center">
        <div className="rounded bg-[var(--color-surface-secondary)] p-1.5">
          <p className="text-[8px] text-[var(--color-text-muted)]">ETA</p>
          <p className="text-[11px] font-bold text-[var(--color-text)]">20 min</p>
        </div>
        <div className="rounded bg-[var(--color-surface-secondary)] p-1.5">
          <p className="text-[8px] text-[var(--color-text-muted)]">Distance</p>
          <p className="text-[11px] font-bold text-[var(--color-text)]">8.4 km</p>
        </div>
      </div>
      <div className="mt-2 rounded bg-[var(--color-surface-secondary)] p-1.5">
        <svg viewBox="0 0 120 34" className="h-7 w-full" aria-hidden="true">
          <path
            d="M12 28 L46 22 L76 12 L108 6"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="46" cy="22" r="4" fill="var(--color-info)" />
        </svg>
      </div>
    </div>
  );
}

function HospitalMockPreview() {
  return (
    <div
      aria-label="Illustrative hospital portal preview using synthetic data"
      className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] p-2.5 shadow-xs"
    >
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-1.5 text-[10px]">
        <span className="font-semibold text-[var(--color-text)]">
          CareRoute <span className="text-[var(--color-primary)]">AI</span>
        </span>
        <span className="rounded bg-[var(--color-surface-secondary)] px-1.5 py-0.5 text-[var(--color-text-muted)]">
          Illustrative · Synthetic
        </span>
      </div>
      <div className="mt-2 grid grid-cols-12 gap-2">
        <div className="col-span-3 space-y-1 text-[9px] text-[var(--color-text-secondary)]">
          <div className="rounded bg-[var(--color-primary)] px-1.5 py-1 font-medium text-[var(--color-on-primary)]">
            Hospital
          </div>
          <div className="px-1.5 py-0.5">Incoming</div>
          <div className="px-1.5 py-0.5">Capacity</div>
          <div className="px-1.5 py-0.5">Resources</div>
        </div>
        <div className="col-span-9 space-y-2">
          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
              <p className="text-[8px] text-[var(--color-text-muted)]">Avail. Beds</p>
              <p className="text-xs font-bold text-[var(--color-text)]">24</p>
            </div>
            <div className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
              <p className="text-[8px] text-[var(--color-text-muted)]">ICU Beds</p>
              <p className="text-xs font-bold text-[var(--color-text)]">6</p>
            </div>
            <div className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
              <p className="text-[8px] text-[var(--color-text-muted)]">ED Load</p>
              <p className="text-[10px] font-semibold text-[var(--color-warning)]">Moderate</p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1.5 text-[9px]">
            <div>
              <p className="font-semibold text-[var(--color-text)]">ER-1042 · ETA 20 min</p>
              <p className="text-[var(--color-critical)]">Chest pain · High priority</p>
            </div>
            <span className="rounded bg-[var(--color-primary)] px-2 py-0.5 font-medium text-[var(--color-on-primary)]">
              Prepare
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const PREVIEW_CARDS = [
  {
    id: 'dispatcher-preview',
    title: 'Dispatcher Command Centre',
    description: 'Real-time emergency management with intelligent hospital allocation.',
    Icon: Headphones,
    Mock: DispatcherMockPreview,
  },
  {
    id: 'ambulance-preview',
    title: 'Ambulance Interface',
    description: 'Mobile-first workflow with optimized navigation and live coordination.',
    Icon: Ambulance,
    Mock: AmbulanceMockPreview,
  },
  {
    id: 'hospital-preview',
    title: 'Hospital Portal',
    description: 'Real-time readiness, capacity visibility and pre-arrival preparation.',
    Icon: Building2,
    Mock: HospitalMockPreview,
  },
];

export function PlatformCapabilities() {
  return (
    <div className="mt-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
          <BarChart3 size={14} aria-hidden="true" className="shrink-0" />
          <span>Platform capabilities</span>
        </div>
        <span className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
          Illustrative interface previews · Synthetic demonstration data
        </span>
      </div>

      {/* Three Interface Preview Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {PREVIEW_CARDS.map(({ id, title, description, Icon, Mock }, index) => (
          <motion.article
            key={id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={{ y: -2 }}
            transition={{
              duration: MOTION_DURATION.component,
              delay: index * 0.08,
              ease: MOTION_EASE.standard,
            }}
            className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5 shadow-[var(--shadow-sm)]"
          >
            <div className="mb-4">
              <Mock />
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
                  {title}
                </h3>
                <p className="mt-1 text-[length:var(--text-small)] leading-relaxed text-[var(--color-text-secondary)]">
                  {description}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom Intended Benefits Strip */}
      <div
        aria-label="Intended platform benefits"
        className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]"
      >
        <div className="grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x divide-[var(--color-border)]">
          {INTENDED_BENEFITS.map(({ id, title, description, Icon }) => (
            <div key={id} className="flex items-start gap-3 p-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <Icon size={18} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                  {title}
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
  );
}
