import { AlertTriangle, Info } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { HospitalRecommendationCard } from './HospitalRecommendationCard.jsx';

export function HospitalRankingList({
  eligible = [],
  recommendedHospitalId,
  selectedHospitalId,
  onSelectHospital,
  onEscalate,
}) {
  return (
    <section
      aria-labelledby="care-ranking-heading"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2
            id="care-ranking-heading"
            className="flex items-center gap-1.5 text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]"
          >
            <span>Recommended Hospitals by CARE Intelligence</span>
            <Info
              size={15}
              aria-hidden="true"
              className="text-[var(--color-text-muted)]"
              title="Simulated rule-based ranking; human approval required"
            />
          </h2>
          <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
            Ranked by suitability score using capability match, readiness, capacity, and estimated
            time to care.
          </p>
        </div>
      </div>

      {eligible.length === 0 ? (
        <div
          role="alert"
          className="rounded-[var(--radius-md)] border border-[var(--color-critical)]/30 bg-[var(--color-critical-soft)] p-4 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[var(--color-critical)]"
            />
            <div>
              <h3 className="text-[length:var(--text-small)] font-bold text-[var(--color-critical)]">
                No eligible hospital found
              </h3>
              <p className="mt-1 text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                No partner hospital satisfies all mandatory clinical capability and simulated
                capacity filters. CARE never fabricates eligibility.
              </p>
            </div>
          </div>
          <Button variant="danger" size="sm" onClick={onEscalate}>
            Escalate to Dispatcher Review (Simulated)
          </Button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {eligible.map((candidate) => (
            <HospitalRecommendationCard
              key={candidate.hospital.id}
              candidate={candidate}
              isRecommended={candidate.hospital.id === recommendedHospitalId}
              isSelected={candidate.hospital.id === selectedHospitalId}
              onSelect={onSelectHospital}
            />
          ))}
        </div>
      )}
    </section>
  );
}
