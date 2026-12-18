import { Activity, BedDouble, HeartPulse, Stethoscope } from 'lucide-react';

const GRID_ITEMS = [
  { key: 'icuBeds', label: 'ICU Beds', icon: BedDouble },
  { key: 'cardiacBeds', label: 'Cardiac Beds', icon: HeartPulse },
  { key: 'cathLab', label: 'Cath Lab', icon: Activity },
  { key: 'operatingTheatre', label: 'OT (Emergency)', icon: Stethoscope },
];

export function HospitalCapacityGrid({ resources }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
      {GRID_ITEMS.map(({ key, label, icon: Icon }) => {
        const pool = resources?.[key] || { available: 0, total: 0, reserved: 0 };
        const isEmpty = pool.available <= 0;
        return (
          <div
            key={key}
            className={`rounded-[var(--radius-md)] border p-2.5 text-center ${
              isEmpty
                ? 'border-[var(--color-border)] bg-[var(--color-surface-secondary)]/50'
                : 'border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)]/50'
            }`}
          >
            <Icon
              size={16}
              aria-hidden="true"
              className={`mx-auto ${isEmpty ? 'text-[var(--color-text-muted)]' : 'text-[var(--color-primary)]'}`}
            />
            <p className="mt-1 text-[11px] font-medium text-[var(--color-text-secondary)]">
              {label}
            </p>
            <p className="mt-0.5 text-sm font-bold text-[var(--color-text)]">
              {pool.available} / {pool.total}
            </p>
            {pool.reserved > 0 && (
              <p className="text-[10px] font-medium text-[var(--color-warning)]">
                {pool.reserved} reserved
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
