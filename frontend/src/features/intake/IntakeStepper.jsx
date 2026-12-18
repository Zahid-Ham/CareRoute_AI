import { Check } from 'lucide-react';

const STEPS = [
  { number: 1, label: 'Case Details' },
  { number: 2, label: 'Patient Assessment' },
  { number: 3, label: 'Location & Dispatch' },
  { number: 4, label: 'Hospital Recommendation' },
  { number: 5, label: 'Confirm & Assign' },
];

export function IntakeStepper({ currentStep, onStepClick }) {
  return (
    <nav aria-label="Emergency intake progress" className="w-full overflow-x-auto pb-1">
      <ol className="flex min-w-[600px] items-center justify-between gap-2">
        {STEPS.map((step, index) => {
          const isCompleted = step.number < currentStep;
          const isActive = step.number === currentStep;
          const isClickable = step.number <= currentStep;

          return (
            <li key={step.number} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => isClickable && onStepClick?.(step.number)}
                aria-current={isActive ? 'step' : undefined}
                className={`flex items-center gap-2 rounded-[var(--radius-md)] px-2 py-1.5 text-left transition-colors ${
                  isClickable ? 'cursor-pointer' : 'cursor-default opacity-65'
                } ${isActive ? 'border-b-2 border-[#0F766E]' : ''}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isCompleted
                      ? 'bg-[#16A34A] text-white'
                      : isActive
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-[var(--color-border-strong)] bg-[var(--color-surface-secondary)] text-[var(--color-text-muted)]'
                  }`}
                >
                  {isCompleted ? <Check size={14} aria-hidden="true" /> : step.number}
                </span>
                <span
                  className={`whitespace-nowrap text-[length:var(--text-small)] ${
                    isActive
                      ? 'font-semibold text-[var(--color-text)]'
                      : 'font-medium text-[var(--color-text-secondary)]'
                  }`}
                >
                  {step.label}
                </span>
              </button>

              {index < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`h-0.5 flex-1 rounded-full ${
                    isCompleted ? 'bg-[#16A34A]' : 'bg-[var(--color-border)]'
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
