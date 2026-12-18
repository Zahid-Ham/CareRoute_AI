import {
  Ambulance,
  Building2,
  ClipboardList,
  Clock,
  HeartPulse,
  MapPin,
  Route,
} from 'lucide-react';

export function DispatchSummary({ draftCase, ambulance, hospital, selectedRoute }) {
  const ageText = draftCase.patient?.age ? `${draftCase.patient.age} years` : 'Age —';
  const patientText = `${draftCase.emergencyType} Emergency · ${ageText} · ${
    draftCase.patient?.gender || '—'
  }`;

  return (
    <section
      aria-label="Dispatch summary"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] space-y-3"
    >
      <div className="flex items-start gap-2.5 border-b border-[var(--color-border)] pb-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <ClipboardList size={16} aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
            Dispatch Summary
          </h2>
          <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
            Complete overview of the simulated emergency plan.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-critical-soft)] text-[var(--color-critical)]">
          <HeartPulse size={18} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[length:var(--text-small)] font-bold text-[var(--color-text)]">
              Case #{draftCase.id}
            </span>
            <span className="rounded-[var(--radius-sm)] bg-[var(--color-critical)] px-2 py-0.5 text-[10px] font-semibold text-white">
              {draftCase.severity}
            </span>
          </div>
          <p className="mt-0.5 text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
            {patientText}
          </p>
        </div>
      </div>

      <dl className="space-y-2.5 text-[length:var(--text-small)]">
        <div className="flex items-center justify-between gap-2">
          <dt className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
            <MapPin size={14} aria-hidden="true" className="text-[var(--color-primary)]" />
            <span>Incident Location</span>
          </dt>
          <dd className="font-medium text-right text-[var(--color-text)] truncate max-w-[170px]">
            {draftCase.location?.area || draftCase.location?.label}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
            <Ambulance size={14} aria-hidden="true" className="text-[var(--color-primary)]" />
            <span>Assigned Ambulance</span>
          </dt>
          <dd className="font-semibold text-[var(--color-text)]">{ambulance?.id || 'None'}</dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
            <Building2 size={14} aria-hidden="true" className="text-[var(--color-primary)]" />
            <span>Selected Hospital</span>
          </dt>
          <dd className="font-semibold text-[var(--color-text)]">{hospital?.name || 'None'}</dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
            <Route size={14} aria-hidden="true" className="text-[var(--color-primary)]" />
            <span>Route Distance</span>
          </dt>
          <dd className="font-semibold text-[var(--color-text)]">
            {selectedRoute ? `${selectedRoute.distanceKm} km` : '—'}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-[var(--color-border)]">
          <dt className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
            <Clock size={14} aria-hidden="true" className="text-[var(--color-success)]" />
            <span>Est. Time to Care</span>
          </dt>
          <dd className="rounded bg-[var(--color-success-soft)] px-2 py-0.5 font-bold text-[var(--color-success)]">
            {selectedRoute ? `≈ ${selectedRoute.totalTimeToCareMin} min` : '—'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
