import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Building2, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';
import { Button } from '../../components/ui/Button.jsx';

const DEFAULT_SCENARIO = {
  A: { id: 'A', name: 'Hospital A', travel: 8, wait: 25, eligible: true },
  B: { id: 'B', name: 'Hospital B', travel: 15, wait: 5, eligible: true },
};

function clampMinutes(value, min, max) {
  const num = Number.parseInt(value, 10);
  if (!Number.isFinite(num)) return min;
  return Math.max(min, Math.min(max, num));
}

export function HospitalComparison() {
  const [hospitals, setHospitals] = useState(DEFAULT_SCENARIO);

  const evaluated = useMemo(() => {
    const list = [hospitals.A, hospitals.B].map((h) => ({
      ...h,
      total: h.eligible ? h.travel + h.wait : null,
    }));

    const eligibleList = list.filter((h) => h.eligible && h.total !== null);
    let recommendedId = null;
    if (eligibleList.length > 0) {
      eligibleList.sort((a, b) => a.total - b.total || a.id.localeCompare(b.id));
      recommendedId = eligibleList[0].id;
    }

    return { list, recommendedId };
  }, [hospitals]);

  const updateHospital = (key, field, value) => {
    setHospitals((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  };

  const handleReset = () => {
    setHospitals(DEFAULT_SCENARIO);
  };

  return (
    <div
      aria-label="Interactive synthetic hospital recommendation comparison"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5 shadow-[var(--shadow-sm)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
            <Building2 size={16} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
              Illustrative: Hospital Recommendation
            </h3>
            <p className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
              Synthetic, simplified demonstration · Human approval required
            </p>
          </div>
        </div>

        <Button variant="ghost" size="sm" onClick={handleReset}>
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset</span>
        </Button>
      </div>

      {/* No Eligible Hospital Escalation Alert */}
      {!evaluated.recommendedId && (
        <div
          role="status"
          className="mt-3 flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--color-critical)]/30 bg-[var(--color-critical-soft)] p-3 text-[length:var(--text-small)] text-[var(--color-text)]"
        >
          <AlertTriangle
            size={18}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[var(--color-critical)]"
          />
          <div>
            <p className="font-semibold text-[var(--color-critical)]">
              No eligible hospital available
            </p>
            <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
              Escalate to dispatcher review — CARE never fabricates clinical eligibility.
            </p>
          </div>
        </div>
      )}

      {/* Desktop Comparison Table */}
      <div className="mt-4 hidden md:block cr-table-wrap">
        <table className="w-full text-left border-collapse text-[length:var(--text-small)]">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
              <th className="py-2 pr-3 font-medium">Hospital</th>
              <th className="py-2 px-3 font-medium">Eligibility</th>
              <th className="py-2 px-3 font-medium">Travel (min)</th>
              <th className="py-2 px-3 font-medium">Wait (min)</th>
              <th className="py-2 px-3 font-medium">Est. Treatment</th>
              <th className="py-2 pl-3 font-medium text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {evaluated.list.map((h) => {
              const isRec = evaluated.recommendedId === h.id;
              return (
                <tr key={h.id} className={isRec ? 'bg-[var(--color-primary-soft)]/70' : ''}>
                  <td className="py-3 pr-3 font-semibold text-[var(--color-text)]">{h.name}</td>
                  <td className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => updateHospital(h.id, 'eligible', !h.eligible)}
                      aria-pressed={h.eligible}
                      className={`inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 py-1 text-[length:var(--text-caption)] font-medium cursor-pointer transition-colors ${
                        h.eligible
                          ? 'border-[var(--color-success)]/30 bg-[var(--color-success-soft)] text-[var(--color-success)]'
                          : 'border-[var(--color-critical)]/30 bg-[var(--color-critical-soft)] text-[var(--color-critical)]'
                      }`}
                    >
                      {h.eligible ? (
                        <CheckCircle2 size={13} aria-hidden="true" />
                      ) : (
                        <XCircle size={13} aria-hidden="true" />
                      )}
                      <span>{h.eligible ? 'Eligible' : 'Ineligible'}</span>
                    </button>
                  </td>
                  <td className="py-3 px-3">
                    <input
                      type="number"
                      min={1}
                      max={90}
                      aria-label={`${h.name} travel minutes`}
                      value={h.travel}
                      onChange={(e) =>
                        updateHospital(h.id, 'travel', clampMinutes(e.target.value, 1, 90))
                      }
                      className="w-16 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2 py-1 text-center font-medium text-[var(--color-text)]"
                    />
                  </td>
                  <td className="py-3 px-3">
                    <input
                      type="number"
                      min={0}
                      max={120}
                      aria-label={`${h.name} remaining wait minutes`}
                      value={h.wait}
                      onChange={(e) =>
                        updateHospital(h.id, 'wait', clampMinutes(e.target.value, 0, 120))
                      }
                      className="w-16 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2 py-1 text-center font-medium text-[var(--color-text)]"
                    />
                  </td>
                  <td className="py-3 px-3 font-bold text-[var(--color-text)]">
                    {h.eligible ? `${h.total} min` : 'Excluded'}
                  </td>
                  <td className="py-3 pl-3 text-right">
                    {isRec ? (
                      <motion.span
                        layout
                        transition={{
                          duration: MOTION_DURATION.standard,
                          ease: MOTION_EASE.standard,
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--color-success-soft)] border border-[var(--color-success)]/30 px-2.5 py-0.5 text-[length:var(--text-caption)] font-semibold text-[var(--color-success)]"
                      >
                        <CheckCircle2 size={13} aria-hidden="true" />
                        <span>Recommended</span>
                      </motion.span>
                    ) : (
                      <span className="text-[var(--color-text-muted)]">
                        {h.eligible ? 'Alternative' : 'Ineligible'}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Comparison Cards */}
      <div className="mt-4 space-y-3 md:hidden">
        {evaluated.list.map((h) => {
          const isRec = evaluated.recommendedId === h.id;
          return (
            <article
              key={h.id}
              className={`rounded-[var(--radius-md)] border p-3.5 ${
                isRec
                  ? 'border-[var(--color-primary)]/40 bg-[var(--color-primary-soft)]/60'
                  : 'border-[var(--color-border)] bg-[var(--color-surface-secondary)]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                  {h.name}
                </h4>
                {isRec ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-success-soft)] border border-[var(--color-success)]/30 px-2.5 py-0.5 text-[length:var(--text-caption)] font-semibold text-[var(--color-success)]">
                    <CheckCircle2 size={12} aria-hidden="true" />
                    <span>Recommended</span>
                  </span>
                ) : (
                  <span className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
                    {h.eligible ? 'Alternative' : 'Ineligible'}
                  </span>
                )}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-[length:var(--text-caption)]">
                <label className="flex flex-col gap-1">
                  <span className="text-[var(--color-text-muted)]">Travel (m)</span>
                  <input
                    type="number"
                    min={1}
                    max={90}
                    aria-label={`${h.name} mobile travel minutes`}
                    value={h.travel}
                    onChange={(e) =>
                      updateHospital(h.id, 'travel', clampMinutes(e.target.value, 1, 90))
                    }
                    className="min-h-9 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2 text-center font-medium text-[var(--color-text)]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[var(--color-text-muted)]">Wait (m)</span>
                  <input
                    type="number"
                    min={0}
                    max={120}
                    aria-label={`${h.name} mobile wait minutes`}
                    value={h.wait}
                    onChange={(e) =>
                      updateHospital(h.id, 'wait', clampMinutes(e.target.value, 0, 120))
                    }
                    className="min-h-9 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2 text-center font-medium text-[var(--color-text)]"
                  />
                </label>
                <div className="flex flex-col justify-between">
                  <span className="text-[var(--color-text-muted)]">Total</span>
                  <span className="text-[length:var(--text-small)] font-bold text-[var(--color-text)] pb-1.5">
                    {h.eligible ? `${h.total} min` : 'Excluded'}
                  </span>
                </div>
              </div>

              <div className="mt-2.5">
                <button
                  type="button"
                  onClick={() => updateHospital(h.id, 'eligible', !h.eligible)}
                  aria-pressed={h.eligible}
                  className={`inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 py-1 text-[length:var(--text-caption)] font-medium cursor-pointer ${
                    h.eligible
                      ? 'border-[var(--color-success)]/30 bg-[var(--color-success-soft)] text-[var(--color-success)]'
                      : 'border-[var(--color-critical)]/30 bg-[var(--color-critical-soft)] text-[var(--color-critical)]'
                  }`}
                >
                  {h.eligible ? 'Eligible' : 'Ineligible'} (tap to toggle)
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
