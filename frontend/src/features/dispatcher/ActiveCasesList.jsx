import { Link, useSearchParams } from 'react-router-dom';
import { Ambulance, Building2, Clock, HeartPulse, MapPin, Plus } from 'lucide-react';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { Button } from '../../components/ui/Button.jsx';

export function ActiveCasesList() {
  const [searchParams] = useSearchParams();
  const { cases, hospitals, coordinationRequests, selectedCaseId, setSelectedCaseId } =
    useSimulation();

  const queryCaseId = searchParams.get('case');
  const activeId = queryCaseId || selectedCaseId || cases[0]?.id;
  const inspectedCase = cases.find((c) => c.id === activeId) || cases[0];
  const inspectedHospital = hospitals.find((h) => h.id === inspectedCase?.selectedHospitalId);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[length:var(--text-section-title)] font-semibold text-[var(--color-text)]">
            Active Emergency Cases ({cases.length})
          </h2>
          <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
            Simulated active dispatches and pending hospital coordination requests.
          </p>
        </div>
        <Link to="/app/new-emergency">
          <Button variant="primary" size="md">
            <Plus size={16} aria-hidden="true" />
            <span>Report New Emergency</span>
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-2.5">
          {cases.map((c) => {
            const isSel = c.id === inspectedCase?.id;
            const hosp = hospitals.find((h) => h.id === c.selectedHospitalId);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCaseId(c.id)}
                aria-pressed={isSel}
                className={`w-full text-left rounded-[var(--radius-lg)] border p-4 transition-colors cursor-pointer ${
                  isSel
                    ? 'border-[#0F766E] bg-[var(--color-primary-soft)]/60 shadow-[var(--shadow-sm)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-secondary)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[length:var(--text-small)] text-[var(--color-text)]">
                    {c.id} · {c.title}
                  </span>
                  <span className="rounded bg-[var(--color-critical-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-critical)]">
                    {c.severity}
                  </span>
                </div>
                <p className="mt-1 text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                  {c.locationLabel} · {c.summary}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-medium text-[var(--color-primary)]">
                    {hosp?.name || 'Pending Hospital'}
                  </span>
                  <span className="font-semibold text-[var(--color-text-muted)]">
                    {c.status} · ETA {c.etaMinutes} min
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 space-y-4">
          {inspectedCase && (
            <section
              aria-label="Selected emergency case details"
              className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
                <div className="flex items-center gap-2.5">
                  <HeartPulse
                    size={20}
                    aria-hidden="true"
                    className="text-[var(--color-critical)]"
                  />
                  <div>
                    <h3 className="text-[length:var(--text-component-title)] font-bold text-[var(--color-text)]">
                      {inspectedCase.id} — {inspectedCase.title}
                    </h3>
                    <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                      {inspectedCase.summary}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[var(--color-warning-soft)] border border-[var(--color-warning)]/30 px-3 py-1 text-[11px] font-semibold text-[var(--color-warning)]">
                  Hospital Acceptance: {inspectedCase.hospitalAcceptanceStatus || 'Pending'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-[length:var(--text-caption)]">
                <div className="rounded-[var(--radius-md)] bg-[var(--color-bg)] p-3 border border-[var(--color-border)]">
                  <p className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
                    <Ambulance size={14} aria-hidden="true" />
                    <span>Assigned Ambulance</span>
                  </p>
                  <p className="mt-1 font-bold text-[var(--color-text)]">
                    {inspectedCase.assignedAmbulanceId}
                  </p>
                </div>

                <div className="rounded-[var(--radius-md)] bg-[var(--color-bg)] p-3 border border-[var(--color-border)]">
                  <p className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
                    <Building2 size={14} aria-hidden="true" />
                    <span>Destination Hospital</span>
                  </p>
                  <p className="mt-1 font-bold text-[var(--color-text)]">
                    {inspectedHospital?.name || '—'}
                  </p>
                </div>

                <div className="rounded-[var(--radius-md)] bg-[var(--color-bg)] p-3 border border-[var(--color-border)]">
                  <p className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
                    <Clock size={14} aria-hidden="true" />
                    <span>Distance &amp; ETA</span>
                  </p>
                  <p className="mt-1 font-bold text-[var(--color-text)]">
                    {inspectedCase.distanceKm} km · {inspectedCase.etaMinutes} min
                  </p>
                </div>
              </div>

              {inspectedCase.selectedRoute && (
                <p className="flex items-center gap-1.5 text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                  <MapPin size={14} aria-hidden="true" className="text-[var(--color-primary)]" />
                  <span>
                    Route: <strong>{inspectedCase.selectedRoute.name}</strong> (CARE Score:{' '}
                    {inspectedCase.recommendationScore}%)
                  </span>
                </p>
              )}

              <div>
                <p className="text-[length:var(--text-caption)] font-semibold text-[var(--color-text)]">
                  Case Timeline
                </p>
                <ul className="mt-2 space-y-1.5 text-[length:var(--text-caption)]">
                  {inspectedCase.timeline.map((t) => (
                    <li key={t.stage} className="flex items-center justify-between">
                      <span className="text-[var(--color-text-secondary)]">{t.stage}</span>
                      <span className="font-mono text-[var(--color-text)]">{t.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {coordinationRequests.length > 0 && (
            <section
              aria-label="Pending hospital coordination requests"
              className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)]"
            >
              <h3 className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                Pending Hospital Coordination Requests ({coordinationRequests.length})
              </h3>
              <ul className="mt-2 space-y-2 text-[length:var(--text-caption)]">
                {coordinationRequests.map((req) => (
                  <li
                    key={req.id}
                    className="flex items-center justify-between rounded bg-[var(--color-bg)] px-3 py-2 border border-[var(--color-border)]"
                  >
                    <span>
                      <strong>{req.caseId}</strong> → {req.hospitalName} ({req.ambulanceId})
                    </span>
                    <span className="font-semibold text-[var(--color-warning)]">{req.status}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
