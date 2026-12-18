import { Link } from 'react-router-dom';
import { Ambulance, ArrowRight, Check, Clock, HeartPulse, MapPin } from 'lucide-react';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { Button } from '../../components/ui/Button.jsx';

export function CaseTimeline() {
  const { selectedCase, selectedHospital } = useSimulation();

  if (!selectedCase) return null;

  return (
    <section
      aria-label="Ongoing emergency case timeline"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)]"
    >
      <div className="grid grid-cols-1 items-center gap-4 xl:grid-cols-12">
        {/* Left: Case Title & 5-Stage Progress */}
        <div className="xl:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <HeartPulse size={18} aria-hidden="true" className="text-[var(--color-critical)]" />
            <h2 className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
              Ongoing Case:{' '}
              <span className="text-[var(--color-critical)]">{selectedCase.title}</span>
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-critical)] px-2 py-0.5 text-[10px] font-bold text-white">
              Simulated · {selectedCase.id}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {selectedCase.timeline.map((step) => (
              <div
                key={step.stage}
                className="flex flex-col items-start sm:items-center sm:text-center"
              >
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold ${
                    step.completed
                      ? 'border-[#16A34A] bg-[#16A34A] text-white'
                      : step.active
                        ? 'border-[#0F766E] bg-[#0F766E] text-white ring-4 ring-[var(--color-primary-soft)]'
                        : 'border-[var(--color-border-strong)] bg-[var(--color-surface-secondary)] text-[var(--color-text-muted)]'
                  }`}
                >
                  {step.completed ? (
                    <Check size={14} aria-hidden="true" />
                  ) : step.active ? (
                    <Ambulance size={14} aria-hidden="true" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-current" />
                  )}
                </div>
                <p className="mt-1.5 text-[11px] font-semibold leading-tight text-[var(--color-text)]">
                  {step.stage}
                </p>
                <p
                  className={`text-[10px] ${
                    step.active
                      ? 'font-semibold text-[var(--color-primary)]'
                      : 'text-[var(--color-text-muted)]'
                  }`}
                >
                  {step.time}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Selected Hospital, Distance, ETA & View Details */}
        <div className="xl:col-span-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t xl:border-t-0 xl:border-l border-[var(--color-border)] pt-3 xl:pt-0 xl:pl-5">
          <div className="space-y-2">
            <div>
              <p className="text-[11px] text-[var(--color-text-muted)]">Selected Hospital</p>
              <p className="mt-0.5 flex items-center gap-2 text-[length:var(--text-small)] font-bold text-[var(--color-text)]">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-info-soft)] text-[10px] font-bold text-[var(--color-info)]">
                  H
                </span>
                <span>{selectedHospital?.name}</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[length:var(--text-caption)]">
              <span className="inline-flex items-center gap-1 text-[var(--color-text-secondary)]">
                <MapPin size={13} aria-hidden="true" className="text-[var(--color-primary)]" />
                <span>
                  Distance:{' '}
                  <strong className="text-[var(--color-text)]">{selectedCase.distanceKm} km</strong>
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[var(--color-text-secondary)]">
                <Clock size={13} aria-hidden="true" className="text-[var(--color-primary)]" />
                <span>
                  ETA:{' '}
                  <strong className="text-[var(--color-text)]">
                    {selectedCase.etaMinutes} min
                  </strong>
                </span>
              </span>
            </div>
          </div>

          <Link to={`/app/active-cases?case=${selectedCase.id}`} className="shrink-0">
            <Button variant="secondary" size="sm" className="w-full sm:w-auto">
              <span>View Details</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
