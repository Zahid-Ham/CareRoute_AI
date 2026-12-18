import { CheckCircle2, Route } from 'lucide-react';

export function RouteComparisonPanel({ routes = [], selectedRouteId, onSelectRoute }) {
  return (
    <div className="space-y-2">
      <p className="text-[length:var(--text-caption)] font-semibold text-[var(--color-text)]">
        Simulated Route Alternatives (Select to compare)
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {routes.map((route) => {
          const isSel = route.id === selectedRouteId;
          return (
            <button
              key={route.id}
              type="button"
              onClick={() => onSelectRoute(route.id)}
              aria-pressed={isSel}
              className={`rounded-[var(--radius-md)] border p-2.5 text-left transition-colors cursor-pointer ${
                isSel
                  ? 'border-[#0F766E] bg-[var(--color-primary-soft)]/70'
                  : 'border-[var(--color-border)] bg-[var(--color-bg)] hover:bg-[var(--color-surface-secondary)]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-text)] truncate">
                  <Route
                    size={12}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--color-primary)]"
                  />
                  <span className="truncate">{route.name.replace(' (Simulated)', '')}</span>
                </span>
                {isSel && (
                  <CheckCircle2
                    size={13}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--color-success)]"
                  />
                )}
              </div>
              <p className="mt-1 text-[11px] font-bold text-[var(--color-text)]">
                {route.distanceKm} km · {route.travelMinutes} min
              </p>
              <p className="text-[10px] text-[var(--color-text-muted)]">
                Reliability: {route.reliabilityScore}% · Care ≈ {route.totalTimeToCareMin}m
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
