import { AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button.jsx';

export function ErrorState({
  title = 'Unable to load data',
  description,
  onRetry,
  retryLabel = 'Retry',
  className = '',
}) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--color-critical)]/30 bg-[var(--color-critical-soft)] p-4 ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle
          size={18}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-[var(--color-critical)]"
        />
        <div>
          <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
            {title}
          </h3>
          {description && (
            <p className="mt-1 text-[length:var(--text-small)] text-[var(--color-text-secondary)]">
              {description}
            </p>
          )}
        </div>
      </div>
      {typeof onRetry === 'function' && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
