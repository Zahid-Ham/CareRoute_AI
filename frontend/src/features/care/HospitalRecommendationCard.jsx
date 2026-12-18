import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';
import { HospitalScoreBreakdown } from './HospitalScoreBreakdown.jsx';

export function HospitalRecommendationCard({ candidate, isRecommended, isSelected, onSelect }) {
  const [expanded, setExpanded] = useState(false);
  const {
    hospital,
    rank,
    suitabilityScore,
    timeBreakdown,
    matchedCapabilities,
    effectiveBeds,
    effectiveIcu,
  } = candidate;

  return (
    <motion.article
      layout
      transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.standard }}
      className={`rounded-[var(--radius-lg)] border p-3.5 transition-colors ${
        isSelected
          ? 'border-[#0F766E] bg-[var(--color-primary-soft)]/60 shadow-[var(--shadow-sm)]'
          : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Rank + Hospital Identity */}
        <button
          type="button"
          onClick={() => onSelect(hospital.id)}
          aria-pressed={isSelected}
          className="flex flex-1 items-start gap-3 text-left cursor-pointer min-w-0"
        >
          <div
            className={`flex shrink-0 flex-col items-center justify-center rounded-[var(--radius-md)] px-2.5 py-2 text-center ${
              isRecommended
                ? 'bg-[#0F766E] text-white'
                : 'bg-[var(--color-surface-secondary)] text-[var(--color-text)]'
            }`}
          >
            <span className="text-[length:var(--text-small)] font-bold">#{rank}</span>
            {isRecommended && <span className="text-[10px] font-semibold">Recommended</span>}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[var(--color-info-soft)] text-[11px] font-bold text-[var(--color-info)]">
                H
              </span>
              <h3 className="truncate text-[length:var(--text-small)] font-bold text-[var(--color-text)]">
                {hospital.name}
              </h3>
              {isSelected && !isRecommended && (
                <span className="rounded-full bg-[var(--color-info-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-info)]">
                  Manually Selected
                </span>
              )}
            </div>

            <p className="mt-0.5 text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
              {hospital.area} · {timeBreakdown.distanceKm} km · ED {timeBreakdown.adjustedReadiness}
              % · {effectiveBeds} beds ({effectiveIcu} ICU)
            </p>

            <div className="mt-2 flex flex-wrap gap-1.5">
              {matchedCapabilities.map((cap) => (
                <span
                  key={cap}
                  className="inline-flex items-center gap-1 rounded bg-[var(--color-surface-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text)]"
                >
                  <span>{cap}</span>
                  <Check size={11} aria-hidden="true" className="text-[var(--color-success)]" />
                </span>
              ))}
            </div>
          </div>
        </button>

        {/* Right: Suitability Score + Time to Care + Expand */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="rounded-[var(--radius-md)] bg-[var(--color-success-soft)] px-2.5 py-1.5 text-center">
            <p className="text-[length:var(--text-small)] font-bold text-[var(--color-success)]">
              {suitabilityScore}%
            </p>
            <p className="text-[10px] font-medium text-[var(--color-text-secondary)]">
              Suitability
            </p>
          </div>

          <div className="text-right">
            <p className="flex items-center justify-end gap-1 text-[11px] text-[var(--color-text-muted)]">
              <Clock size={12} aria-hidden="true" />
              <span>Est. Care</span>
            </p>
            <p className="text-[length:var(--text-small)] font-bold text-[var(--color-text)]">
              ≈ {timeBreakdown.totalTimeToCareMin} min
            </p>
            <p className="text-[10px] text-[var(--color-text-muted)]">
              Travel: {timeBreakdown.incidentToHospitalMin} min
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={`Toggle score breakdown for ${hospital.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
          >
            {expanded ? (
              <ChevronUp size={16} aria-hidden="true" />
            ) : (
              <ChevronDown size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {expanded && <HospitalScoreBreakdown candidate={candidate} />}
    </motion.article>
  );
}
