export function HospitalScoreBreakdown({ candidate }) {
  const { timeBreakdown, factors } = candidate;

  return (
    <div className="mt-3 space-y-3 border-t border-[var(--color-border)] pt-3 text-[length:var(--text-caption)]">
      <div>
        <p className="font-semibold text-[var(--color-text)]">
          Estimated Time-to-Care Breakdown (Simulated)
        </p>
        <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded bg-[var(--color-surface-secondary)] px-2.5 py-1.5">
            <span className="block text-[10px] text-[var(--color-text-muted)]">Amb → Incident</span>
            <strong className="text-[var(--color-text)]">
              {timeBreakdown.ambulanceToIncidentMin} min
            </strong>
          </div>
          <div className="rounded bg-[var(--color-surface-secondary)] px-2.5 py-1.5">
            <span className="block text-[10px] text-[var(--color-text-muted)]">Stabilization</span>
            <strong className="text-[var(--color-text)]">
              {timeBreakdown.pickupStabilizationMin} min
            </strong>
          </div>
          <div className="rounded bg-[var(--color-surface-secondary)] px-2.5 py-1.5">
            <span className="block text-[10px] text-[var(--color-text-muted)]">
              Incident → Hosp
            </span>
            <strong className="text-[var(--color-text)]">
              {timeBreakdown.incidentToHospitalMin} min
            </strong>
          </div>
          <div className="rounded bg-[var(--color-surface-secondary)] px-2.5 py-1.5">
            <span className="block text-[10px] text-[var(--color-text-muted)]">
              Prep / Handover
            </span>
            <strong className="text-[var(--color-text)]">
              {timeBreakdown.prepHandoverDelayMin} min
            </strong>
          </div>
        </div>
      </div>

      <div>
        <p className="font-semibold text-[var(--color-text)]">
          Weighted Suitability Breakdown (Illustrative Prototype Weights)
        </p>
        <div className="mt-1.5 space-y-1">
          {factors.map((f) => (
            <div key={f.key} className="flex items-center justify-between gap-2">
              <span className="text-[var(--color-text-secondary)]">
                {f.label} ({f.weight}%)
              </span>
              <span className="font-mono text-[var(--color-text)]">
                {f.score}/100 → <strong>+{f.contribution}</strong>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
