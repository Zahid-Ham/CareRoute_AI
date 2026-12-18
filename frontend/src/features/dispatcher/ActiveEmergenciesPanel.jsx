import { Link } from 'react-router-dom';
import {
  Activity,
  Ambulance,
  ArrowRight,
  ChevronRight,
  HeartPulse,
  Plus,
  ShieldAlert,
} from 'lucide-react';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { Button } from '../../components/ui/Button.jsx';

const SEVERITY_BADGE = {
  Critical:
    'bg-[var(--color-critical-soft)] text-[var(--color-critical)] border-[var(--color-critical)]/25',
  High: 'bg-[var(--color-warning-soft)] text-[var(--color-warning)] border-[var(--color-warning)]/25',
};

function CaseIcon({ title }) {
  if (title.toLowerCase().includes('cardiac')) {
    return <HeartPulse size={18} aria-hidden="true" className="text-[var(--color-critical)]" />;
  }
  if (title.toLowerCase().includes('accident')) {
    return <ShieldAlert size={18} aria-hidden="true" className="text-[var(--color-warning)]" />;
  }
  return <Activity size={18} aria-hidden="true" className="text-[var(--color-critical)]" />;
}

export function ActiveEmergenciesPanel() {
  const { cases, selectedCaseId, setSelectedCaseId } = useSimulation();

  return (
    <div className="space-y-4">
      <Link to="/app/new-emergency" className="block">
        <Button variant="primary" size="lg" className="w-full justify-between">
          <span className="inline-flex items-center gap-2">
            <Plus size={18} aria-hidden="true" />
            <span>Report New Emergency</span>
          </span>
          <ChevronRight size={18} aria-hidden="true" />
        </Button>
      </Link>

      <section
        aria-labelledby="active-emergencies-heading"
        className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)]"
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--color-border)]">
          <h2
            id="active-emergencies-heading"
            className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]"
          >
            Active Emergencies ({cases.length})
          </h2>
          <Link
            to="/app/active-cases"
            className="inline-flex items-center gap-1 text-[length:var(--text-caption)] font-semibold text-[var(--color-primary)] hover:underline"
          >
            <span>View All</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-3 space-y-2.5">
          {cases.map((c) => {
            const isSelected = c.id === selectedCaseId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCaseId(c.id)}
                aria-pressed={isSelected}
                className={`w-full text-left rounded-[var(--radius-md)] border p-3 transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]/70 shadow-xs'
                    : 'border-[var(--color-border)] bg-[var(--color-bg)] hover:bg-[var(--color-surface-secondary)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <CaseIcon title={c.title} />
                    <span className="truncate text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                      {c.title}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 rounded-[var(--radius-sm)] border px-2 py-0.5 text-[11px] font-semibold ${
                      SEVERITY_BADGE[c.severity] || SEVERITY_BADGE.High
                    }`}
                  >
                    {c.severity}
                  </span>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[length:var(--text-caption)]">
                  <span className="truncate text-[var(--color-text-secondary)]">
                    {c.locationLabel} · {c.summary}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-success)]">
                    <Ambulance size={12} aria-hidden="true" />
                    <span>
                      {c.status} · {c.etaMinutes} min
                    </span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
