import { ClipboardList } from 'lucide-react';

const SEVERITY_STYLE = {
  Critical: 'bg-[var(--color-critical)] text-white',
  High: 'bg-[var(--color-warning)] text-white',
  Moderate: 'bg-[var(--color-success)] text-white',
};

export function IncidentSummary({ draft, ambulances = [] }) {
  const selectedAmb = ambulances.find((a) => a.id === draft.selectedAmbulanceId);
  const ageText = draft.patient?.age ? `${draft.patient.age} years` : 'Age pending';
  const patientText = `${ageText} · ${draft.patient?.gender || '—'} · ${
    draft.patient?.consciousness || '—'
  }`;

  return (
    <section
      aria-label="Real-time incident summary"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)]"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-2">
          <ClipboardList size={17} aria-hidden="true" className="text-[var(--color-primary)]" />
          <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
            Incident Summary
          </h3>
        </div>
        <span className="text-[11px] font-mono text-[var(--color-text-muted)]">{draft.id}</span>
      </div>

      <dl className="mt-3 space-y-2.5 text-[length:var(--text-small)]">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-[var(--color-text-muted)]">Type</dt>
          <dd className="rounded-[var(--radius-sm)] bg-[var(--color-critical-soft)] px-2.5 py-0.5 text-[length:var(--text-caption)] font-semibold text-[var(--color-critical)]">
            {draft.emergencyType} Emergency
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="text-[var(--color-text-muted)]">Patient</dt>
          <dd className="font-medium text-right text-[var(--color-text)]">{patientText}</dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="text-[var(--color-text-muted)]">Location</dt>
          <dd className="font-medium text-right text-[var(--color-text)] truncate max-w-[210px]">
            {draft.location?.area || draft.location?.label || 'Not selected'}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="text-[var(--color-text-muted)]">Severity</dt>
          <dd>
            <span
              className={`inline-block rounded-[var(--radius-sm)] px-2.5 py-0.5 text-[length:var(--text-caption)] font-semibold ${
                SEVERITY_STYLE[draft.severity] || SEVERITY_STYLE.High
              }`}
            >
              {draft.severity}
            </span>
          </dd>
        </div>

        {draft.requiredCapabilities?.length > 0 && (
          <div className="flex items-start justify-between gap-3 pt-1">
            <dt className="text-[var(--color-text-muted)]">Capabilities</dt>
            <dd className="flex flex-wrap justify-end gap-1">
              {draft.requiredCapabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded bg-[var(--color-primary-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-primary)]"
                >
                  {cap}
                </span>
              ))}
            </dd>
          </div>
        )}

        {selectedAmb && (
          <div className="flex items-center justify-between gap-3 pt-1 border-t border-[var(--color-border)]">
            <dt className="text-[var(--color-text-muted)]">Ambulance</dt>
            <dd className="font-semibold text-[var(--color-primary)]">{selectedAmb.label}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}
