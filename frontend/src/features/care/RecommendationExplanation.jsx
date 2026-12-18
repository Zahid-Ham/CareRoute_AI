import { CheckCircle2, Sparkles } from 'lucide-react';
import { Input } from '../../components/ui/Input.jsx';

export function RecommendationExplanation({
  candidate,
  isRecommended,
  manualOverrideReason,
  onOverrideReasonChange,
}) {
  if (!candidate) return null;

  return (
    <section
      aria-label="Recommendation explanation"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles size={17} aria-hidden="true" className="text-[var(--color-primary)]" />
          <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
            Why {candidate.hospital.name}?
          </h3>
        </div>
        <span className="text-[11px] font-medium text-[var(--color-text-muted)]">
          Rule-based · Human approval required
        </span>
      </div>

      <ul className="space-y-2">
        {candidate.explanations.map((line) => (
          <li
            key={line}
            className="flex items-start gap-2 text-[length:var(--text-caption)] text-[var(--color-text-secondary)]"
          >
            <CheckCircle2
              size={14}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[var(--color-success)]"
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      {!isRecommended && (
        <div className="pt-2 border-t border-[var(--color-border)]">
          <Input
            label="Manual Selection Reason (Optional)"
            placeholder="e.g. Closer to patient's treating cardiologist"
            value={manualOverrideReason}
            onChange={(e) => onOverrideReasonChange(e.target.value)}
          />
        </div>
      )}
    </section>
  );
}
