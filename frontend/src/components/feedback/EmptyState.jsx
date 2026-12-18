import { Inbox } from 'lucide-react';

export function EmptyState({ title, description, action, icon: Icon = Inbox, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-8 text-center ${className}`}
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-surface-secondary)] text-[var(--color-text-muted)]">
        <Icon size={20} aria-hidden="true" />
      </div>
      <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
        {title}
      </h3>
      {description && (
        <p className="mt-1 max-w-sm text-[length:var(--text-small)] text-[var(--color-text-secondary)]">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
