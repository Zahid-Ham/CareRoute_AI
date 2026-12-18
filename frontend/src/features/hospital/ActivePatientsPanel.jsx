import { Ambulance, BedDouble, Clock } from 'lucide-react';
import { PreparationChecklist } from './PreparationChecklist.jsx';
import { RESOURCE_LABELS } from './capacityCommitmentService.js';

export function ActivePatientsPanel({ requests, cases, reservations, onToggleTask }) {
  if (requests.length === 0) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
        <p className="text-sm font-bold text-[var(--color-text)]">No Active Accepted Patients</p>
        <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
          Accept an incoming emergency request to begin pre-arrival preparation.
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
            className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[var(--color-text)]">Case #{c.id}</span>
                  <span className="rounded-full bg-[var(--color-primary-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-primary)]">
                    Accepted
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {c.title} • {c.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-[var(--color-surface-secondary)] px-2.5 py-1 text-xs font-bold text-[var(--color-text)]">
                <Clock size={13} className="text-[var(--color-primary)]" aria-hidden="true" />
                ETA: {c.etaMinutes} min
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--color-text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Ambulance size={14} className="text-[var(--color-primary)]" aria-hidden="true" />
                <strong>{req.ambulanceId}</strong>
              </span>
              {res?.resources && (
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble size={14} className="text-[var(--color-primary)]" aria-hidden="true" />
                  Reserved:{' '}
                  {Object.entries(res.resources)
                    .map(([k, v]) => `${v}× ${RESOURCE_LABELS[k] || k}`)
                    .join(', ')}
                </span>
              )}
            </div>

            <PreparationChecklist
              tasks={req.prepChecklist || []}
              onToggleTask={(taskId) => onToggleTask(req.id, taskId)}
            />
          </div>
        );
      })}
    </div>
  );
}
