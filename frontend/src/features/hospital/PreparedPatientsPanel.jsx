import { Ambulance, CheckCircle2, ShieldCheck } from 'lucide-react';
import { RESOURCE_LABELS } from './capacityCommitmentService.js';

export function PreparedPatientsPanel({ requests, cases, reservations }) {
  if (requests.length === 0) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
        <p className="text-sm font-bold text-[var(--color-text)]">No Prepared Cases Yet</p>
        <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
          Complete all pre-arrival preparation tasks for an accepted patient to mark them Prepared.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {requests.map((req) => {
        const c = cases.find((item) => item.id === req.caseId);
        const res = reservations?.[req.caseId];
        if (!c) return null;

        return (
          <div
            key={req.id}
            className="rounded-[var(--radius-lg)] border border-[var(--color-success)]/40 bg-[var(--color-surface)] p-4 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[var(--color-text)]">Case #{c.id}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-success-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-success)]">
                    <CheckCircle2 size={12} aria-hidden="true" />
                    Prepared for Arrival
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {c.title} • {c.summary}
                </p>
              </div>
              <span className="text-xs font-bold text-[var(--color-primary)]">
                ETA: {c.etaMinutes} min
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--color-text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Ambulance size={14} className="text-[var(--color-primary)]" aria-hidden="true" />
                <strong>{req.ambulanceId}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[var(--color-success)]" aria-hidden="true" />
                All {(req.prepChecklist || []).length} preparation tasks verified
              </span>
            </div>

            {res?.resources && (
              <div className="rounded-[var(--radius-md)] bg-[var(--color-success-soft)]/40 px-3 py-2 text-xs text-[var(--color-text)]">
                <span className="font-semibold">Committed Resources: </span>
                {Object.entries(res.resources)
                  .map(([k, v]) => `${v}× ${RESOURCE_LABELS[k] || k}`)
                  .join(' • ')}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
