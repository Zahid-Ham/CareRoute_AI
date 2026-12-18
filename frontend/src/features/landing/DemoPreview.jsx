import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Activity,
  BarChart3,
  Building2,
  CheckCircle2,
  HeartPulse,
  ListChecks,
  Play,
  Plus,
} from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';

export function DemoPreview() {
  return (
    <div
      aria-label="Illustrative interactive demo preview using synthetic data"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 sm:p-4 shadow-[var(--shadow-md)]"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[length:var(--text-caption)]">
        <span className="font-semibold text-[var(--color-text)]">
          Emergency Command Centre Preview
        </span>
        <span className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)] px-2 py-0.5 text-[var(--color-text-muted)]">
          Illustrative · Synthetic data
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
        {/* Mini Sidebar Navigation */}
        <div className="hidden sm:flex sm:col-span-3 flex-col gap-1 border-r border-[var(--color-border)] pr-2.5 text-[11px]">
          <div className="mb-2 flex items-center gap-1.5 font-semibold text-[var(--color-text)]">
            <Activity
              size={13}
              className="text-[var(--color-primary)] shrink-0"
              aria-hidden="true"
            />
            <span>CareRoute AI</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#0F766E] px-2.5 py-1.5 font-semibold text-white shadow-xs">
            <Plus size={12} aria-hidden="true" className="shrink-0" />
            <span>New Emergency</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[var(--color-text-secondary)]">
            <ListChecks size={12} aria-hidden="true" className="shrink-0" />
            <span>Live Cases</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[var(--color-text-secondary)]">
            <Building2 size={12} aria-hidden="true" className="shrink-0" />
            <span>Hospitals</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[var(--color-text-secondary)]">
            <BarChart3 size={12} aria-hidden="true" className="shrink-0" />
            <span>Analytics</span>
          </div>
        </div>

        {/* Realistic Lightweight Mumbai SVG Map Illustration */}
        <div className="relative sm:col-span-5 h-52 sm:h-auto min-h-[210px] overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[#E6F2F4] dark:bg-[#0F1E2E]">
          <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 px-2 py-0.5 text-[10px] font-semibold text-[var(--color-text)] shadow-xs">
            Mumbai
          </span>
          <svg
            viewBox="0 0 240 200"
            className="h-full w-full"
            aria-label="Illustrative Mumbai ambulance route to Hospital B"
          >
            {/* Mumbai Peninsula Landmass */}
            <path
              d="M72 0 L240 0 L240 200 L68 200 L56 174 L48 152 L54 128 L42 104 L52 78 L46 52 L60 28 Z"
              fill="var(--color-surface)"
              opacity="0.9"
            />
            {/* Mahim Creek & Parks */}
            <path
              d="M110 74 Q146 80 184 68"
              fill="none"
              stroke="#CBE6EA"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.6"
            />
            <circle cx="152" cy="112" r="14" fill="var(--color-primary-soft)" opacity="0.7" />
            {/* Arterial Road Network */}
            <path
              d="M66 28 L104 68 L138 118 L188 176 M48 118 L224 94 M84 166 L212 38 M124 8 L118 192"
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <text x="166" y="148" fontSize="7.5" fontWeight="600" fill="var(--color-text-muted)">
              Worli
            </text>
            <text x="126" y="54" fontSize="7.5" fontWeight="600" fill="var(--color-text-muted)">
              Dadar
            </text>

            {/* Secondary dashed route to Hospital A */}
            <path
              d="M74 146 L110 112 L120 72 L134 38"
              fill="none"
              stroke="var(--color-text-muted)"
              strokeWidth="1.8"
              strokeDasharray="3 3"
              opacity="0.65"
            />

            {/* Recommended Route to Hospital B */}
            <motion.path
              d="M74 146 C96 134, 114 108, 142 96 C162 88, 174 70, 188 52"
              fill="none"
              stroke="#0F766E"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={{ pathLength: 0.25 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />

            {/* Hospital A Pin */}
            <circle cx="134" cy="36" r="7" fill="var(--color-critical)" />
            <text x="134" y="39" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">
              H
            </text>

            {/* Hospital B Recommended Pin */}
            <circle cx="188" cy="52" r="11" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
            <text
              x="188"
              y="55.5"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#FFFFFF"
            >
              H
            </text>

            {/* Ambulance Marker with subtle movement */}
            <motion.g
              initial={{ x: 0, y: 0 }}
              animate={{ x: [0, 14, 0], y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect
                x="56"
                y="134"
                width="30"
                height="20"
                rx="5"
                fill="#FFFFFF"
                stroke="#0F766E"
                strokeWidth="1.8"
              />
              <path d="M66 139v8M62 143h8" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
              <circle cx="64" cy="154" r="2.2" fill="#0F172A" />
              <circle cx="78" cy="154" r="2.2" fill="#0F172A" />
            </motion.g>
          </svg>
        </div>

        {/* Case & Recommendation Panel */}
        <div className="sm:col-span-4 flex flex-col justify-between gap-2.5">
          <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5">
            <div className="flex items-start gap-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-critical-soft)] text-[var(--color-critical)]">
                <HeartPulse size={14} aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[var(--color-text)]">
                  Case: Chest Pain
                </p>
                <span className="mt-0.5 inline-block rounded bg-[var(--color-critical-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--color-critical)]">
                  High Priority
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-[var(--radius-sm)] border border-[var(--color-primary)]/30 bg-[var(--color-primary-soft)] p-2.5">
            <p className="text-[10px] text-[var(--color-text-secondary)]">Recommended Hospital</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-[var(--color-text)]">
              <CheckCircle2
                size={14}
                className="text-[var(--color-success)] shrink-0"
                aria-hidden="true"
              />
              <span>Hospital B</span>
            </p>
          </div>

          <div className="space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5">
              <span className="text-[var(--color-text-secondary)]">Hospital A</span>
              <span className="font-bold text-[var(--color-text)]">33 min</span>
            </div>
            <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-primary)]/30 bg-[var(--color-primary-soft)] px-2.5 py-1.5">
              <span className="font-medium text-[var(--color-text)]">Hospital B</span>
              <span className="font-bold text-[var(--color-primary)]">20 min</span>
            </div>
          </div>

          <Link to="/app/command-center" className="block">
            <Button variant="primary" size="md" className="w-full">
              <Play size={14} aria-hidden="true" className="fill-current" />
              <span>Run Demo</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
