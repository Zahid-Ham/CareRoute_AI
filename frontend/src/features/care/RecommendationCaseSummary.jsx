import { Ambulance, Clock, HeartPulse, MapPin } from 'lucide-react';

export function RecommendationCaseSummary({ draftCase, selectedAmbulance, activeCandidate }) {
  const ageText = draftCase.patient?.age ? `${draftCase.patient.age} yrs` : 'Age —';
  const distanceKm = activeCandidate?.timeBreakdown?.ambulanceDistanceKm ?? '—';
  const ambEta = activeCandidate?.timeBreakdown?.ambulanceToIncidentMin ?? '—';

  return (
    <section
      aria-label="Emergency case summary"
      className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 shadow-[var(--shadow-sm)]"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-critical-soft)] text-[var(--color-critical)]">
          <HeartPulse size={20} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[length:var(--text-small)] font-bold text-[var(--color-text)]">
              Case #{draftCase.id}
            </span>
            <span className="rounded-[var(--radius-sm)] bg-[var(--color-critical)] px-2 py-0.5 text-[11px] font-semibold text-white">
              {draftCase.severity}
            </span>
          </div>
          <p className="truncate text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
            {draftCase.emergencyType} Emergency · {ageText} ·{' '}
            {draftCase.location?.area || draftCase.location?.label}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 text-[length:var(--text-caption)]">
        <div className="flex items-center gap-2">
          <Ambulance size={16} aria-hidden="true" className="text-[var(--color-primary)]" />
          <div>
            <p className="text-[var(--color-text-muted)]">Ambulance</p>
            <p className="font-semibold text-[var(--color-text)]">
              {selectedAmbulance?.id || 'Unassigned'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={16} aria-hidden="true" className="text-[var(--color-primary)]" />
          <div>
            <p className="text-[var(--color-text-muted)]">Amb. Distance</p>
            <p className="font-semibold text-[var(--color-text)]">{distanceKm} km</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Clock size={16} aria-hidden="true" className="text-[var(--color-success)]" />
          <div>
            <p className="text-[var(--color-text-muted)]">ETA (Ambulance)</p>
            <p className="font-semibold text-[var(--color-success)]">{ambEta} min</p>
          </div>
        </div>
      </div>
    </section>
  );
}
