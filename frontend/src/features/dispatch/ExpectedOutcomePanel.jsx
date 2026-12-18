import { Target } from 'lucide-react';

export function ExpectedOutcomePanel({ candidate, selectedRoute, nearestBaselineMin }) {
  if (!candidate || !selectedRoute) return null;

  const totalMin = selectedRoute.totalTimeToCareMin;
  const baseline = nearestBaselineMin ?? totalMin;
  const diffMin = baseline - totalMin;
  const diffPct = baseline > 0 ? Math.round((Math.abs(diffMin) / baseline) * 100) : 0;

  let summaryText = `Estimated total time to care is ≈ ${totalMin} minutes (matches nearest eligible hospital baseline).`;
  if (diffMin > 0) {
    summaryText = `Estimated time to care is ≈ ${totalMin} minutes (≈ ${diffMin} min / ${diffPct}% faster than nearest eligible baseline of ${baseline} min).`;
  } else if (diffMin < 0) {
    summaryText = `Estimated time to care is ≈ ${totalMin} minutes (${Math.abs(
      diffMin
    )} min longer than nearest eligible baseline, selected for capability/readiness fit).`;
  }

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-primary)]/25 bg-[var(--color-primary-soft)]/70 p-3.5 space-y-1.5">
      <div className="flex items-center gap-2 text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
        <Target size={16} aria-hidden="true" className="text-[var(--color-primary)]" />
        <span>Expected Outcome (Simulated)</span>
      </div>
      <p className="text-[length:var(--text-caption)] leading-relaxed text-[var(--color-text-secondary)]">
        {summaryText}
      </p>
      <p className="text-[11px] font-medium text-[var(--color-text-muted)]">
        {candidate.hospital.name} readiness: {candidate.timeBreakdown.adjustedReadiness}% ·{' '}
        {candidate.effectiveBeds} general / {candidate.effectiveIcu} ICU beds (simulated).
      </p>
    </div>
  );
}
