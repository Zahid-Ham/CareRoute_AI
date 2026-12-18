import { Building2, UserCheck } from 'lucide-react';

export function HospitalSelector({
  hospitals,
  selectedHospitalId,
  onSelectHospital,
  pendingCounts = {},
  activeRole,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-xs">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-text-secondary)]">
          <Building2 size={16} className="text-[var(--color-primary)]" aria-hidden="true" />
          <span>Active Hospital View:</span>
        </div>

        <select
          aria-label="Select participating hospital"
          value={selectedHospitalId}
          onChange={(e) => onSelectHospital(e.target.value)}
          className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/60 px-3 py-1.5 text-sm font-semibold text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
        >
          {hospitals.map((h) => {
            const count = pendingCounts[h.id] || 0;
            return (
              <option key={h.id} value={h.id}>
                {h.name} — {h.area} {count > 0 ? `(${count} pending)` : ''}
              </option>
            );
          })}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-info)]/30 bg-[var(--color-info-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-info)]">
          <UserCheck size={12} aria-hidden="true" />
          <span>
            {activeRole === 'hospital_coordinator'
              ? 'Hospital Coordinator View (Simulated)'
              : 'Coordinator Preview (Dispatcher Demo)'}
          </span>
        </span>
      </div>
    </div>
  );
}
