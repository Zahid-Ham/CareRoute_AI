import { motion } from 'motion/react';
import { GitBranch, Layers, Route, Target, Zap } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';
import { WorkflowStep } from './WorkflowStep.jsx';

function AlertIllustration() {
  return (
    <svg viewBox="0 0 120 80" className="h-20 w-auto" aria-hidden="true">
      <rect
        x="42"
        y="8"
        width="36"
        height="64"
        rx="6"
        fill="var(--color-surface)"
        stroke="var(--color-text)"
        strokeWidth="2"
      />
      <circle cx="60" cy="40" r="14" fill="var(--color-critical-soft)" />
      <path d="M54 44h12l-1.5-9a4.5 4.5 0 0 0-9 0L54 44Z" fill="var(--color-critical)" />
      <rect x="52" y="45" width="16" height="3" rx="1.5" fill="var(--color-text)" />
    </svg>
  );
}

function CareAnalysisIllustration() {
  return (
    <svg viewBox="0 0 140 80" className="h-20 w-auto" aria-hidden="true">
      <rect x="16" y="22" width="36" height="36" rx="7" fill="var(--color-primary)" />
      <path
        d="M23 40h6l3-7 4 13 3-6h6"
        fill="none"
        stroke="var(--color-on-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M54 40h16 M64 22l6 0 M64 58l6 0" stroke="var(--color-primary)" strokeWidth="1.6" />
      <rect
        x="72"
        y="14"
        width="56"
        height="14"
        rx="7"
        fill="var(--color-surface)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="100"
        y="24"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="600"
        fill="var(--color-text)"
      >
        Condition
      </text>
      <rect
        x="72"
        y="33"
        width="56"
        height="14"
        rx="7"
        fill="var(--color-surface)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="100"
        y="43"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="600"
        fill="var(--color-text)"
      >
        Eligibility
      </text>
      <rect
        x="72"
        y="52"
        width="56"
        height="14"
        rx="7"
        fill="var(--color-surface)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="100"
        y="62"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="600"
        fill="var(--color-text)"
      >
        Readiness
      </text>
    </svg>
  );
}

function AllocationIllustration() {
  return (
    <svg viewBox="0 0 120 80" className="h-20 w-auto" aria-hidden="true">
      <path
        d="M22 58 C42 56, 52 38, 72 34 C84 31, 90 24, 96 20"
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx="22"
        cy="58"
        r="7"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <circle cx="22" cy="58" r="2.5" fill="var(--color-critical)" />
      <circle cx="96" cy="20" r="9" fill="var(--color-primary)" />
      <text
        x="96"
        y="23.5"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="var(--color-on-primary)"
      >
        H
      </text>
    </svg>
  );
}

function CoordinatedResponseIllustration() {
  return (
    <svg viewBox="0 0 130 80" className="h-20 w-auto" aria-hidden="true">
      <path
        d="M12 36h14 M8 44h18 M14 52h12"
        stroke="var(--color-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <rect
        x="32"
        y="26"
        width="48"
        height="30"
        rx="4"
        fill="var(--color-surface)"
        stroke="var(--color-text)"
        strokeWidth="2"
      />
      <path
        d="M80 34h16l10 10v12H80V34Z"
        fill="var(--color-surface-secondary)"
        stroke="var(--color-text)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M56 34v14M49 41h14"
        stroke="var(--color-critical)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="48" cy="58" r="6" fill="var(--color-text)" />
      <circle cx="92" cy="58" r="6" fill="var(--color-text)" />
    </svg>
  );
}

function PreparedCareIllustration() {
  return (
    <svg viewBox="0 0 130 80" className="h-20 w-auto" aria-hidden="true">
      <rect
        x="24"
        y="24"
        width="82"
        height="46"
        rx="4"
        fill="var(--color-surface)"
        stroke="var(--color-border-strong)"
        strokeWidth="2"
      />
      <rect x="55" y="12" width="20" height="16" rx="2" fill="var(--color-critical)" />
      <path d="M65 15v10M60 20h10" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <text
        x="65"
        y="42"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fill="var(--color-primary)"
      >
        HOSPITAL
      </text>
      <rect
        x="57"
        y="50"
        width="16"
        height="20"
        rx="2"
        fill="var(--color-primary-soft)"
        stroke="var(--color-primary)"
      />
    </svg>
  );
}

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Emergency Alert',
    description: 'Capture emergency details, location and crew-assessed clinical requirements.',
    illustration: <AlertIllustration />,
  },
  {
    number: '02',
    title: 'CARE Analysis',
    description: 'Evaluate clinical eligibility and predicted hospital readiness.',
    illustration: <CareAnalysisIllustration />,
  },
  {
    number: '03',
    title: 'Intelligent Allocation',
    description:
      'Recommend an appropriate hospital based on estimated time-to-treatment, subject to human approval.',
    illustration: <AllocationIllustration />,
  },
  {
    number: '04',
    title: 'Coordinated Response',
    description: 'Share navigation, case details and synchronized updates.',
    illustration: <CoordinatedResponseIllustration />,
  },
  {
    number: '05',
    title: 'Prepared Care',
    description: 'Hospital accepts the case, commits resources and prepares before arrival.',
    illustration: <PreparedCareIllustration />,
  },
];

const WORKFLOW_BENEFITS = [
  {
    id: 'wf-faster-decisions',
    title: 'Faster Decisions',
    description: 'Quick, transparent decision support.',
    Icon: Zap,
  },
  {
    id: 'wf-appropriate-matching',
    title: 'Appropriate Hospital Matching',
    description: 'Matches crew-assessed needs with hospital readiness.',
    Icon: Target,
  },
  {
    id: 'wf-optimized-routing',
    title: 'Optimized Routing',
    description: 'Considers road-network estimates and response time.',
    Icon: Route,
  },
  {
    id: 'wf-real-time-coordination',
    title: 'Real-Time Coordination',
    description: 'Keeps all stakeholders synchronized.',
    Icon: Layers,
  },
];

export function WorkflowSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="workflow-heading"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/50 py-12 sm:py-16"
    >
      <div className="cr-container">
        {/* Top Heading + Subtle Mumbai Skyline Vector */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE.standard }}
            className="max-w-2xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
              <GitBranch size={14} aria-hidden="true" className="shrink-0" />
              <span>How it works</span>
            </div>

            <h2
              id="workflow-heading"
              className="text-[clamp(1.625rem,2.8vw,2.25rem)] font-bold leading-[1.18] tracking-tight text-[var(--color-text)]"
            >
              End-to-end emergency coordination
              <span className="block text-[var(--color-primary)]">
                from alert to appropriate care
              </span>
            </h2>

            <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
              A streamlined workflow that connects crews, dispatchers and hospitals in real time to
              recommend faster and more appropriate treatment.
            </p>
          </motion.div>

          {/* Subtle Mumbai Gateway Skyline Accent */}
          <div aria-hidden="true" className="hidden md:block shrink-0 opacity-30">
            <svg width="240" height="84" viewBox="0 0 240 84" fill="none">
              <path
                d="M0 78h240M18 78V54h14v24M38 78V42h16v36M62 78V58h12v20M182 78V50h14v28M204 78V40h18v38"
                stroke="var(--color-primary)"
                strokeWidth="1.5"
              />
              {/* Gateway Arch Silhouette */}
              <path
                d="M96 78V34h48v44M106 34v-8h28v8M112 78V54a8 8 0 0 1 16 0v24"
                stroke="var(--color-primary)"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        {/* 5-Step Workflow Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-5 lg:gap-0">
          {WORKFLOW_STEPS.map((step, index) => (
            <WorkflowStep
              key={step.number}
              {...step}
              index={index}
              isLast={index === WORKFLOW_STEPS.length - 1}
            />
          ))}
        </div>

        {/* Bottom Benefits Strip */}
        <div
          aria-label="Workflow benefits"
          className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]"
        >
          <div className="grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x divide-[var(--color-border)]">
            {WORKFLOW_BENEFITS.map(({ id, title, description, Icon }) => (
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
    </section>
  );
}
