import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSimulation } from '../simulation/SimulationContext.jsx';

function getReadinessBarColor(score) {
  if (score >= 70) return 'bg-[#16A34A]';
  if (score >= 55) return 'bg-[#0F766E]';
  return 'bg-[#D97706]';
}

export function HospitalReadinessPanel() {
  const { hospitals } = useSimulation();
  const topHospitals = hospitals.slice(0, 4);

  return (
    <section
      aria-labelledby="hospital-readiness-heading"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)]"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--color-border)]">
        <div>
          <h2
            id="hospital-readiness-heading"
            className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]"
          >
            Hospital Readiness
          </h2>
          <p className="text-[11px] text-[var(--color-text-muted)]">Simulated readiness scores</p>
        </div>
        <Link
          to="/app/hospitals"
          className="inline-flex items-center gap-1 text-[length:var(--text-caption)] font-semibold text-[var(--color-primary)] hover:underline"
        >
          <span>View All</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>

      <ul className="mt-3 space-y-3">
        {topHospitals.map((h) => (
          <li key={h.id} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-info-soft)] text-xs font-bold text-[var(--color-info)]">
                  H
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                    {h.name}
                  </p>
                  <p className="truncate text-[11px] text-[var(--color-text-muted)]">
                    {h.capabilities.join(' · ')}
                  </p>
                </div>
              </div>
              <span className="text-[length:var(--text-small)] font-bold text-[var(--color-text)]">
                {h.readinessScore}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-valuenow={h.readinessScore}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${h.name} simulated readiness ${h.readinessScore}%`}
              className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-secondary)]"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${getReadinessBarColor(
                  h.readinessScore
                )}`}
                style={{ width: `${h.readinessScore}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
