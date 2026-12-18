import { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldX } from 'lucide-react';

export function ExcludedHospitalsPanel({ excluded = [] }) {
  const [open, setOpen] = useState(false);

  if (excluded.length === 0) return null;

  return (
    <section
      aria-label="Excluded hospitals"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)]"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <ShieldX size={17} aria-hidden="true" className="text-[var(--color-critical)]" />
          <span className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
            Excluded Hospitals ({excluded.length})
          </span>
          <span className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
            Filtered out by mandatory clinical/capacity rules
          </span>
        </div>
        {open ? (
          <ChevronUp size={16} aria-hidden="true" className="text-[var(--color-text-muted)]" />
        ) : (
          <ChevronDown size={16} aria-hidden="true" className="text-[var(--color-text-muted)]" />
        )}
      </button>

      {open && (
        <ul className="mt-3 space-y-2 border-t border-[var(--color-border)] pt-3">
          {excluded.map(({ hospital, reasons }) => (
            <li
              key={hospital.id}
              className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/50 p-2.5 text-[length:var(--text-caption)]"
            >
              <p className="font-semibold text-[var(--color-text)]">
                {hospital.name} ({hospital.area})
              </p>
              <ul className="mt-1 list-disc pl-4 text-[var(--color-critical)]">
                {reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
