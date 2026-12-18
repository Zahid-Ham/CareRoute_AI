import {
  Activity,
  Brain,
  CarFront,
  Check,
  HeartPulse,
  MoreHorizontal,
  Stethoscope,
} from 'lucide-react';

const EMERGENCY_TYPES = [
  { id: 'Cardiac', label: 'Cardiac', Icon: HeartPulse },
  { id: 'Trauma', label: 'Trauma', Icon: Activity },
  { id: 'Accident', label: 'Accident', Icon: CarFront },
  { id: 'Stroke', label: 'Stroke', Icon: Brain },
  { id: 'Respiratory', label: 'Respiratory', Icon: Stethoscope },
  { id: 'Other', label: 'Other', Icon: MoreHorizontal },
];

export function EmergencyTypeSelector({ value, onChange, error }) {
  return (
    <div>
      <p className="text-[length:var(--text-small)] font-medium text-[var(--color-text)]">
        Emergency Type <span className="text-[var(--color-critical)]">*</span>
      </p>
      <div
        role="radiogroup"
        aria-label="Emergency Type"
        className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
      >
        {EMERGENCY_TYPES.map(({ id, label, Icon }) => {
          const selected = value === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(id)}
              className={`relative flex flex-col items-center justify-center gap-1.5 rounded-[var(--radius-md)] border p-3 text-center transition-all duration-150 cursor-pointer ${
                selected
                  ? 'border-[#0F766E] bg-[var(--color-primary-soft)] text-[var(--color-primary)] shadow-xs'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-secondary)]'
              }`}
            >
              {selected && (
                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0F766E] text-white">
                  <Check size={10} aria-hidden="true" />
                </span>
              )}
              <Icon size={20} aria-hidden="true" />
              <span className="text-[length:var(--text-caption)] font-semibold">{label}</span>
            </button>
          );
        })}
      </div>
      {error && (
        <p
          role="alert"
          className="mt-1.5 text-[length:var(--text-caption)] text-[var(--color-critical)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}
