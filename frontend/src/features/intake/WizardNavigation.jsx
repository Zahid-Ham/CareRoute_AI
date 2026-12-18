import { ArrowLeft, ArrowRight, Save } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';

export function WizardNavigation({
  currentStep,
  nextLabel,
  onCancel,
  onPrevious,
  onSaveDraft,
  onNext,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 sm:px-5 rounded-[var(--radius-lg)] border shadow-[var(--shadow-sm)]">
      <div className="flex items-center gap-2.5">
        <Button variant="secondary" size="md" onClick={onCancel}>
          Cancel
        </Button>
        {currentStep > 1 && (
          <Button variant="secondary" size="md" onClick={onPrevious}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Previous</span>
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Button
          variant="ghost"
          size="md"
          onClick={onSaveDraft}
          className="bg-[var(--color-primary-soft)] text-[var(--color-primary)] hover:opacity-90"
        >
          <Save size={16} aria-hidden="true" />
          <span>Save as Draft</span>
        </Button>

        {currentStep < 5 && (
          <Button variant="primary" size="md" onClick={onNext}>
            <span>{nextLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
