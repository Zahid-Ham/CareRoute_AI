import { Activity, AlertTriangle, PlusCircle } from 'lucide-react';

const SEVERITIES = [
  {
    id: 'Critical',
    title: 'Critical',
    subtitle: 'Life-threatening, immediate care',
    Icon: AlertTriangle,
    activeClass:
      'border-[var(--color-critical)] bg-[var(--color-critical-soft)] text-[var(--color-critical)]',
    iconClass: 'text-[var(--color-critical)]',
  },
  {
    id: 'High',
    title: 'High',
    subtitle: 'Urgent care (within 15 min)',
    Icon: Activity,
    activeClass:
      'border-[var(--color-warning)] bg-[var(--color-warning-soft)] text-[var(--color-warning)]',
    iconClass: 'text-[var(--color-warning)]',
  },
  {
    id: 'Moderate',
    title: 'Moderate',
    subtitle: 'Stable, timely care (within 30 min)',
    Icon: PlusCircle,
    activeClass:
      'border-[var(--color-success)] bg-[var(--color-success-soft)] text-[var(--color-success)]',
    iconClass: 'text-[var(--color-success)]',
  },
];

export function SeveritySelector({ value, onChange, error }) {
  return (
    <div>
      <p className="text-[length:var(--text-small)] font-medium text-[var(--color-text)]">
        Severity Level (Dispatcher Selected) <span className="text-[var(--color-critical)]">*</span>
      </p>
      <div
        role="radiogroup"
        aria-label="Severity Level"
        className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
      >
        {SEVERITIES.map(({ id, title, subtitle, Icon, activeClass, iconClass }) => {
          const selected = value === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(id)}
              className={`flex items-start gap-2.5 rounded-[var(--radius-md)] border p-3 text-left transition-colors cursor-pointer ${
                selected
                  ? activeClass
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-secondary)]'
              }`}
            >
              <Icon size={18} aria-hidden="true" className={`mt-0.5 shrink-0 ${iconClass}`} />
              <div>
                <p className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                  {title}
                </p>
                <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                  {subtitle}
                </p>
              </div>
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
