import { Ambulance, Building2, Clock, HeartPulse } from 'lucide-react';

export function EstimatedIncidentTimeline({ timeBreakdown, selectedRoute }) {
  if (!timeBreakdown || !selectedRoute) return null;

  const t1 = timeBreakdown.ambulanceToIncidentMin;
  const t2 = t1 + timeBreakdown.pickupStabilizationMin;
  const t3 = t2 + selectedRoute.travelMinutes;
  const t4 = selectedRoute.totalTimeToCareMin;

  const stages = [
    { label: 'Emergency Reported', meta: 'Planned (T+0m)', state: 'ready', Icon: Clock },
    { label: 'Ambulance Dispatch', meta: 'On Confirm', state: 'ready', Icon: Ambulance },
    { label: 'Arrival at Incident', meta: `Est. +${t1}m`, state: 'estimated', Icon: Ambulance },
    { label: 'Pickup & Stabilization', meta: `Est. +${t2}m`, state: 'estimated', Icon: HeartPulse },
    { label: 'Transport to Hospital', meta: `Est. +${t3}m`, state: 'estimated', Icon: Clock },
    { label: 'Arrival & Handover', meta: `Est. +${t4}m`, state: 'estimated', Icon: Building2 },
  ];

  return (
    <div className="space-y-2.5 border-t border-[var(--color-border)] pt-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
          Estimated Incident Timeline (Pre-Dispatch Plan)
        </h3>
        <span className="text-[10px] font-medium text-[var(--color-text-muted)]">
          Future milestones are simulated estimates
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {stages.map(({ label, meta, state, Icon }) => (
          <div
            key={label}
            className="flex flex-col items-start rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-bg)] p-2"
          >
            <div
              className={`flex h-6 w-6 items-center justify-center rounded-full ${
                state === 'ready'
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-[var(--color-surface-secondary)] text-[var(--color-text-muted)]'
              }`}
            >
              <Icon size={12} aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-[10px] font-semibold leading-tight text-[var(--color-text)]">
              {label}
            </p>
            <p className="mt-0.5 text-[10px] text-[var(--color-primary)] font-medium">{meta}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
