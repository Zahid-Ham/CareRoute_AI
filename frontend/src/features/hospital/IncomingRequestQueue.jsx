import { Ambulance, ChevronRight, Clock, HeartPulse, MapPin, ShieldAlert } from 'lucide-react';

const SEVERITY_ORDER = { Critical: 0, High: 1, Moderate: 2 };

function formatWaitMinutes(isoDate) {
  if (!isoDate) return 'Just now';
  const diffMin = Math.max(0, Math.round((Date.now() - new Date(isoDate).getTime()) / 60000));
  if (diffMin < 1) return 'Just now';
  return `${diffMin} min ago`;
}

function formatTime(isoDate) {
  if (!isoDate) return '—';
  return new Date(isoDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function IncomingRequestQueue({ requests, cases, selectedRequestId, onSelectRequest }) {
  const enriched = requests
    .map((req) => ({
      req,
      emergencyCase: cases.find((c) => c.id === req.caseId),
    }))
    .filter((item) => Boolean(item.emergencyCase))
    .sort((a, b) => {
      const sevA = SEVERITY_ORDER[a.emergencyCase.severity] ?? 3;
      const sevB = SEVERITY_ORDER[b.emergencyCase.severity] ?? 3;
      if (sevA !== sevB) return sevA - sevB;
      return new Date(a.req.createdAt).getTime() - new Date(b.req.createdAt).getTime();
    });

  return (
    <section className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs">
      <div className="mb-3">
        <h2 className="text-sm font-bold text-[var(--color-text)]">Incoming Emergency Requests</h2>
        <p className="text-xs text-[var(--color-text-secondary)]">
          Review and respond to patient assignment requests (sorted by severity &amp; wait).
        </p>
      </div>

      {enriched.length === 0 ? (
        <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--color-border)] bg-[var(--color-surface-secondary)]/40 p-6 text-center">
          <p className="text-xs font-semibold text-[var(--color-text)]">
            No pending requests for this hospital
          </p>
          <p className="mt-1 text-[11px] text-[var(--color-text-muted)]">
            Dispatch a new emergency or switch hospitals above to inspect other queues.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {enriched.map(({ req, emergencyCase }) => {
            const isSelected = req.id === selectedRequestId;
            const isCritical = emergencyCase.severity === 'Critical';
            return (
              <button
                key={req.id}
                type="button"
                onClick={() => onSelectRequest(req.id)}
                className={`w-full rounded-[var(--radius-md)] border p-3 text-left transition ${
                  isSelected
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]/50 ring-1 ring-[var(--color-primary)]/30'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-primary)]/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        isCritical
                          ? 'bg-[var(--color-critical-soft)] text-[var(--color-critical)]'
                          : 'bg-[var(--color-warning-soft)] text-[var(--color-warning)]'
                      }`}
                    >
                      {isCritical ? (
                        <HeartPulse size={18} aria-hidden="true" />
                      ) : (
                        <ShieldAlert size={18} aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-[var(--color-text)]">
                          Case #{emergencyCase.id}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            isCritical
                              ? 'bg-[var(--color-critical)] text-white'
                              : 'bg-[var(--color-warning)] text-white'
                          }`}
                        >
                          {emergencyCase.severity}
                        </span>
                      </div>
                      <p className="truncate text-[11px] font-medium text-[var(--color-text-secondary)]">
                        {emergencyCase.title} • {emergencyCase.summary}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[var(--color-text-muted)]"
                  />
                </div>

                <div className="mt-2.5 space-y-1 border-t border-[var(--color-border)]/70 pt-2 text-[11px] text-[var(--color-text-secondary)]">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-[var(--color-primary)]" aria-hidden="true" />
                    <span className="truncate">{emergencyCase.locationLabel}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Ambulance
                      size={12}
                      className="text-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>{req.ambulanceId}</strong> • ETA to Hospital:{' '}
                      <strong>{emergencyCase.etaMinutes} min</strong>
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[var(--color-text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} aria-hidden="true" />
                      Requested: {formatTime(req.createdAt)} ({formatWaitMinutes(req.createdAt)})
                    </span>
                    {req.infoRequestStatus === 'Awaiting Dispatcher' && (
                      <span className="rounded bg-[var(--color-warning-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--color-warning)]">
                        Info Sent
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
