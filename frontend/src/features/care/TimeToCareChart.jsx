import { Clock } from 'lucide-react';

export function TimeToCareChart({ eligible = [], selectedHospitalId, nearestBaselineMin }) {
  if (eligible.length === 0) return null;

  const maxMin = Math.max(...eligible.map((c) => c.timeBreakdown.totalTimeToCareMin), 1);
  const selected = eligible.find((c) => c.hospital.id === selectedHospitalId);
  const timeSaved =
    selected && nearestBaselineMin
      ? nearestBaselineMin - selected.timeBreakdown.totalTimeToCareMin
      : 0;

  return (
    <section
      aria-label="Estimated time to care comparison"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock size={17} aria-hidden="true" className="text-[var(--color-primary)]" />
          <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
            Time to Care (Estimated)
          </h3>
        </div>
        {timeSaved > 0 && (
          <span className="rounded-full bg-[var(--color-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-success)]">
            Saves ≈ {timeSaved} min vs nearest
          </span>
        )}
      </div>

      <div className="space-y-2.5">
        {eligible.slice(0, 5).map((item) => {
          const isSel = item.hospital.id === selectedHospitalId;
          const total = item.timeBreakdown.totalTimeToCareMin;
          const widthPct = Math.max(18, Math.round((total / maxMin) * 100));

          return (
            <div
              key={item.hospital.id}
              className="grid grid-cols-12 items-center gap-2 text-[length:var(--text-caption)]"
            >
              <span
                className={`col-span-4 truncate ${
                  isSel
                    ? 'font-bold text-[var(--color-text)]'
                    : 'text-[var(--color-text-secondary)]'
                }`}
              >
                {item.hospital.name}
              </span>
              <div className="col-span-6 h-3 overflow-hidden rounded-full bg-[var(--color-surface-secondary)]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isSel ? 'bg-[#0F766E]' : 'bg-[#99F6E4] dark:bg-[#115E59]'
                  }`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
              <span
                className={`col-span-2 text-right font-mono ${
                  isSel
                    ? 'font-bold text-[var(--color-primary)]'
                    : 'text-[var(--color-text-secondary)]'
                }`}
              >
                ≈ {total}m
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
