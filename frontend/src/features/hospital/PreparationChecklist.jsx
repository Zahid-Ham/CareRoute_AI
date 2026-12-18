import { CheckCircle2, Circle } from 'lucide-react';

export function PreparationChecklist({ tasks = [], onToggleTask, readOnly = false }) {
  const completedCount = tasks.filter((t) => t.completed).length;
  const pct = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[var(--color-text)]">
          Pre-Arrival Preparation ({completedCount}/{tasks.length})
        </span>
        <span className="font-bold text-[var(--color-primary)]">{pct}%</span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-secondary)]">
        <div
          className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="space-y-1.5">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            disabled={readOnly}
            onClick={() => !readOnly && onToggleTask?.(task.id)}
            className={`flex w-full items-center gap-2 rounded-[var(--radius-sm)] border px-2.5 py-2 text-left text-xs transition ${
              task.completed
                ? 'border-[var(--color-success)]/30 bg-[var(--color-success-soft)]/50 text-[var(--color-text)]'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]/40'
            } ${readOnly ? 'cursor-default' : 'cursor-pointer'}`}
          >
            {task.completed ? (
              <CheckCircle2
                size={15}
                className="shrink-0 text-[var(--color-success)]"
                aria-hidden="true"
              />
            ) : (
              <Circle
                size={15}
                className="shrink-0 text-[var(--color-text-muted)]"
                aria-hidden="true"
              />
            )}
            <span className={task.completed ? 'line-through opacity-80' : ''}>{task.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
