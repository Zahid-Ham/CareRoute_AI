import { Minus, Plus, ShieldCheck, Sliders } from 'lucide-react';
import { RESOURCE_LABELS } from './capacityCommitmentService.js';

export function HospitalReadinessPanel({ hospital, reservations, onAdjustHospital }) {
  if (!hospital) return null;

  const hospitalReservations = Object.values(reservations || {}).filter(
    (r) => r.hospitalId === hospital.id
  );

  const adjustCapacity = (key, delta) => {
    onAdjustHospital(hospital.id, {
      capacityDeltas: {
        [key]: delta,
      },
    });
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left: Capacity Table */}
      <div className="lg:col-span-8 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[var(--color-text)]">
              {hospital.name} — Resource Utilization (Simulated)
            </h2>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Available = Total − Occupied − Temporarily Reserved. Changes affect CARE Engine
              recommendations immediately.
            </p>
          </div>
          <span className="rounded-full bg-[var(--color-success-soft)] px-3 py-1 text-xs font-bold text-[var(--color-success)]">
            Readiness: {hospital.readinessScore}%
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-[var(--color-text-secondary)]">
                <th className="py-2 pr-3 font-semibold">Resource</th>
                <th className="px-3 py-2 font-semibold">Total</th>
                <th className="px-3 py-2 font-semibold">Occupied</th>
                <th className="px-3 py-2 font-semibold">Reserved</th>
                <th className="px-3 py-2 font-semibold">Available</th>
                <th className="pl-3 py-2 font-semibold">Demo Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]/70">
              {Object.entries(hospital.resources || {}).map(([key, pool]) => (
                <tr key={key}>
                  <td className="py-2.5 pr-3 font-semibold text-[var(--color-text)]">
                    {RESOURCE_LABELS[key] || key}
                  </td>
                  <td className="px-3 py-2.5 text-[var(--color-text-secondary)]">{pool.total}</td>
                  <td className="px-3 py-2.5 text-[var(--color-text-secondary)]">
                    {pool.occupied}
                  </td>
                  <td className="px-3 py-2.5 font-semibold text-[var(--color-warning)]">
                    {pool.reserved}
                  </td>
                  <td className="px-3 py-2.5 font-bold text-[var(--color-primary)]">
                    {pool.available}
                  </td>
                  <td className="pl-3 py-2.5">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Decrease ${RESOURCE_LABELS[key]} total`}
                        onClick={() =>
                          adjustCapacity(key, Math.max(-pool.total, pool.total > 0 ? -1 : 0))
                        }
                        className="rounded border border-[var(--color-border)] p-1 hover:bg-[var(--color-surface-secondary)]"
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Increase ${RESOURCE_LABELS[key]} total`}
                        onClick={() => adjustCapacity(key, 1)}
                        className="rounded border border-[var(--color-border)] p-1 hover:bg-[var(--color-surface-secondary)]"
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right: Operational Controls & Active Reservations */}
      <div className="lg:col-span-4 space-y-4">
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--color-text)]">
            <Sliders size={14} className="text-[var(--color-primary)]" aria-hidden="true" />
            <span>Simulated Operational Controls</span>
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-2 text-xs">
            <span className="font-medium text-[var(--color-text)]">Accepting Emergency Cases</span>
            <input
              type="checkbox"
              checked={hospital.acceptingEmergency !== false}
              onChange={(e) =>
                onAdjustHospital(hospital.id, { acceptingEmergency: e.target.checked })
              }
            />
          </label>

          <div>
            <p className="mb-1.5 text-xs font-semibold text-[var(--color-text)]">
              Verified Capabilities
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(hospital.capabilities || []).map((cap) => (
                <span
                  key={cap}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-primary)]"
                >
                  <ShieldCheck size={11} aria-hidden="true" />
                  {cap}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs space-y-2.5">
          <h3 className="text-xs font-bold text-[var(--color-text)]">
            Active Case Reservations ({hospitalReservations.length})
          </h3>
          {hospitalReservations.length === 0 ? (
            <p className="text-xs text-[var(--color-text-muted)]">
              No temporary reservations currently held at {hospital.name}.
            </p>
          ) : (
            <div className="space-y-2">
              {hospitalReservations.map((res) => (
                <div
                  key={res.caseId}
                  className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/40 p-2.5 text-xs"
                >
                  <p className="font-bold text-[var(--color-text)]">Case #{res.caseId}</p>
                  <p className="mt-0.5 text-[11px] text-[var(--color-text-secondary)]">
                    {Object.entries(res.resources || {})
                      .map(([k, v]) => `${v}× ${RESOURCE_LABELS[k] || k}`)
                      .join(', ')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
