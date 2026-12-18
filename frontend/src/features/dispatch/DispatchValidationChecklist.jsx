import { AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';

export function DispatchValidationChecklist({ validation, onJumpToStep }) {
  return (
    <div className="space-y-3">
      <div className="flex items-start gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <ShieldCheck size={16} aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
            Final Confirmation Checklist
          </h2>
          <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
            Hospital acceptance remains Pending until hospital confirmation.
          </p>
        </div>
      </div>

      <ul className="space-y-2">
        {validation.checks.map((check) => (
          <li
            key={check.id}
            className="flex items-start justify-between gap-2 text-[length:var(--text-caption)]"
          >
            <div className="flex items-start gap-2">
              {check.passed ? (
                <CheckCircle2
                  size={15}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-success)]"
                />
              ) : (
                <AlertCircle
                  size={15}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-critical)]"
                />
              )}
              <div>
                <p
                  className={
                    check.passed
                      ? 'font-medium text-[var(--color-text)]'
                      : 'font-semibold text-[var(--color-critical)]'
                  }
                >
                  {check.label}
                </p>
                {!check.passed && check.reason && (
                  <p className="text-[11px] text-[var(--color-critical)]">{check.reason}</p>
                )}
              </div>
            </div>

            {!check.passed && check.fixStep < 5 && (
              <Button variant="secondary" size="sm" onClick={() => onJumpToStep?.(check.fixStep)}>
                Fix
              </Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
