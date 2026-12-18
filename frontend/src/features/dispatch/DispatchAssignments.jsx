import { Ambulance, Building2 } from 'lucide-react';

export function DispatchAssignments({ ambulance, hospital }) {
  return (
    <section
      aria-label="Dispatch assignments"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] space-y-3"
    >
      <h2 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
        Dispatch Assignments (Simulated)
      </h2>

      <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Ambulance size={16} aria-hidden="true" className="text-[var(--color-primary)]" />
            <span className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
              Ambulance: {ambulance?.id || 'Unassigned'}
            </span>
          </div>
          <span className="rounded bg-[var(--color-success-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-success)]">
            {ambulance ? 'Staged' : 'Missing'}
          </span>
        </div>
        <p className="mt-1 text-[11px] text-[var(--color-text-secondary)]">
          {ambulance?.equipment?.join(' · ') || 'No equipment data'}
        </p>
      </div>

      <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Building2 size={16} aria-hidden="true" className="text-[var(--color-info)]" />
            <span className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
              Hospital: {hospital?.name || 'Unselected'}
            </span>
          </div>
          <span className="rounded bg-[var(--color-warning-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-warning)]">
            Acceptance Pending
          </span>
        </div>
        <p className="mt-1 text-[11px] text-[var(--color-text-secondary)]">
          {hospital?.capabilities?.join(' · ') || 'No capability data'}
        </p>
      </div>
    </section>
  );
}
