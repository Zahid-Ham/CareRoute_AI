import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  CARE_FACTOR_LABELS,
  DEFAULT_CARE_CRITERIA,
  TRAFFIC_MULTIPLIERS,
} from './careScoringConfig.js';
import { Button } from '../../components/ui/Button.jsx';
import { Modal } from '../../components/ui/Modal.jsx';
import { Select } from '../../components/ui/Select.jsx';

export function RecommendationCriteriaDialog({ open, onClose, criteria, onApply, onReset }) {
  const [localCriteria, setLocalCriteria] = useState(criteria);

  const handleWeightChange = (key, val) => {
    const num = Math.max(0, Math.min(100, Number.parseInt(val, 10) || 0));
    setLocalCriteria((prev) => ({
      ...prev,
      weights: {
        ...prev.weights,
        [key]: num,
      },
    }));
  };

  const handleReset = () => {
    setLocalCriteria(DEFAULT_CARE_CRITERIA);
    onReset?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply(localCriteria);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Re-run CARE with Different Criteria"
      description="Adjust illustrative scoring priorities and simulated scenario conditions. Mandatory clinical eligibility filters remain enforced."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Simulated Traffic Condition"
          value={localCriteria.trafficCondition}
          onChange={(e) =>
            setLocalCriteria((prev) => ({ ...prev, trafficCondition: e.target.value }))
          }
          options={Object.entries(TRAFFIC_MULTIPLIERS).map(([key, cfg]) => ({
            value: key,
            label: cfg.label,
          }))}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-[length:var(--text-caption)]">
            <span className="font-medium text-[var(--color-text)]">
              Readiness Shift ({localCriteria.readinessShift >= 0 ? '+' : ''}
              {localCriteria.readinessShift}%)
            </span>
            <input
              type="range"
              min={-25}
              max={25}
              step={5}
              value={localCriteria.readinessShift}
              onChange={(e) =>
                setLocalCriteria((prev) => ({
                  ...prev,
                  readinessShift: Number(e.target.value),
                }))
              }
            />
          </label>

          <label className="flex flex-col gap-1 text-[length:var(--text-caption)]">
            <span className="font-medium text-[var(--color-text)]">
              Capacity Multiplier ({localCriteria.capacityMultiplier.toFixed(1)}x)
            </span>
            <input
              type="range"
              min={0.5}
              max={1.5}
              step={0.25}
              value={localCriteria.capacityMultiplier}
              onChange={(e) =>
                setLocalCriteria((prev) => ({
                  ...prev,
                  capacityMultiplier: Number(e.target.value),
                }))
              }
            />
          </label>
        </div>

        <div className="space-y-2 border-t border-[var(--color-border)] pt-3">
          <p className="text-[length:var(--text-caption)] font-semibold text-[var(--color-text)]">
            Illustrative Scoring Weights (Prototype Parameters)
          </p>
          {Object.entries(CARE_FACTOR_LABELS).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between gap-3">
              <label
                htmlFor={`weight-${key}`}
                className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]"
              >
                {label}
              </label>
              <input
                id={`weight-${key}`}
                type="number"
                min={0}
                max={100}
                value={localCriteria.weights[key]}
                onChange={(e) => handleWeightChange(key, e.target.value)}
                className="w-16 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2 py-1 text-center text-[length:var(--text-caption)] font-semibold text-[var(--color-text)]"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--color-border)]">
          <Button type="button" variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset Defaults</span>
          </Button>
          <div className="flex items-center gap-2">
            <Button type="button" variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Recalculate Rankings
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
