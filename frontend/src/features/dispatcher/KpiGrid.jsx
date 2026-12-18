import { Ambulance, Building2, Siren, Zap } from 'lucide-react';
import { useSimulation } from '../simulation/SimulationContext.jsx';

export function KpiGrid() {
  const { kpis } = useSimulation();

  const cards = [
    {
      id: 'kpi-emergencies',
      value: kpis.activeEmergencies,
      label: 'Active Emergencies',
      subtext: 'Simulated active cases',
      subtextTone: 'text-[var(--color-critical)]',
      iconTone: 'bg-[var(--color-critical-soft)] text-[var(--color-critical)]',
      Icon: Siren,
    },
    {
      id: 'kpi-ambulances',
      value: kpis.ambulancesOnDuty,
      label: 'Ambulances On Duty',
      subtext: `${kpis.availableAmbulances} Available`,
      subtextTone: 'text-[var(--color-success)]',
      iconTone: 'bg-[var(--color-success-soft)] text-[var(--color-success)]',
      Icon: Ambulance,
    },
    {
      id: 'kpi-hospitals',
      value: kpis.partnerHospitals,
      label: 'Partner Hospitals',
      subtext: 'All Responsive (Simulated)',
      subtextTone: 'text-[var(--color-success)]',
      iconTone: 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]',
      Icon: Building2,
    },
    {
      id: 'kpi-avg-time',
      value: `${kpis.avgTimeToCareMinutes} min`,
      label: 'Avg. Time to Care',
      subtext: 'Derived from active ETAs',
      subtextTone: 'text-[var(--color-primary)]',
      iconTone: 'bg-[var(--color-warning-soft)] text-[var(--color-warning)]',
      Icon: Zap,
    },
  ];

  return (
    <section
      aria-label="Operational summary metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map(({ id, value, label, subtext, subtextTone, iconTone, Icon }) => (
        <article
          key={id}
          className="flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)]"
        >
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconTone}`}
          >
            <Icon size={22} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[length:var(--text-metric)] font-bold leading-tight text-[var(--color-text)]">
              {value}
            </p>
            <p className="text-[length:var(--text-small)] font-medium text-[var(--color-text-secondary)]">
              {label}
            </p>
            <p className={`mt-0.5 text-[length:var(--text-caption)] font-medium ${subtextTone}`}>
              {subtext}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
