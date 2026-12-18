import { useId } from 'react';

export function Input({ label, error, helperText, id, className = '', ...props }) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-[length:var(--text-small)] font-medium text-[var(--color-text)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : helperText ? helperId : undefined}
        className={`min-h-[var(--touch-target-min)] w-full rounded-[var(--radius-md)] border bg-[var(--color-surface)] px-3 py-2 text-[length:var(--text-body)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed ${
          error
            ? 'border-[var(--color-critical)]'
            : 'border-[var(--color-border-strong)] hover:border-[var(--color-text-muted)]'
        }`}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-[length:var(--text-caption)] text-[var(--color-critical)]"
        >
          {error}
        </p>
      ) : helperText ? (
        <p
          id={helperId}
          className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
