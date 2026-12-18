import { Ambulance, Clock, Stethoscope } from 'lucide-react';

const CAPABILITIES = [
  {
    id: 'clinical-eligibility',
    title: 'Clinical eligibility',
    description: 'Matches patient needs with hospital capabilities.',
    Icon: Stethoscope,
  },
  {
    id: 'arrival-readiness',
    title: 'Arrival-time readiness',
    description: 'Forecasts hospital readiness at the time of arrival.',
    Icon: Clock,
  },
  {
    id: 'coordinated-response',
    title: 'Coordinated response',
    description: 'Aligns ambulances, hospitals and dispatchers for faster, appropriate care.',
    Icon: Ambulance,
  },
];

export function CapabilityHighlights() {
  return (
    <section id="capabilities" aria-label="Core capabilities" className="pb-12 pt-2">
      <div className="cr-container">
        <div className="grid grid-cols-1 divide-y md:grid-cols-3 md:divide-y-0 md:divide-x divide-[var(--color-border)] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]">
          {CAPABILITIES.map(({ id, title, description, Icon }) => (
            <div key={id} className="flex items-start gap-3.5 p-5 sm:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
                  {title}
                </h2>
                <p className="mt-1 text-[length:var(--text-small)] leading-relaxed text-[var(--color-text-secondary)]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
