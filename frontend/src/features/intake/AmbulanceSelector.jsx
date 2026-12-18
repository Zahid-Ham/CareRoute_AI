import { useMemo } from 'react';
import { Ambulance, CheckCircle2, Clock, MapPin } from 'lucide-react';

function haversineKm(coordA, coordB) {
  if (!coordA || !coordB) return 4.0;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const [lon1, lat1] = coordA;
  const [lon2, lat2] = coordB;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function AmbulanceSelector({
  ambulances = [],
  incidentCoordinates,
  emergencyType,
  selectedAmbulanceId,
  onSelect,
  error,
}) {
  const rankedAmbulances = useMemo(() => {
    const needsAls =
      emergencyType === 'Cardiac' || emergencyType === 'Stroke' || emergencyType === 'Trauma';

    const available = ambulances
      .filter((amb) => amb.status === 'available')
      .map((amb) => {
        const distKm = Number(haversineKm(amb.coordinates, incidentCoordinates).toFixed(1));
        const etaMin = Math.max(3, Math.round(distKm * 2.4));
        const hasAls = amb.equipment?.includes('ALS');
        return {
          ...amb,
          distKm,
          etaMin,
          eligibleMatch: !needsAls || hasAls,
        };
      })
      .sort((a, b) => {
        if (a.eligibleMatch !== b.eligibleMatch) return a.eligibleMatch ? -1 : 1;
        return a.etaMin - b.etaMin || a.id.localeCompare(b.id);
      });

    return available;
  }, [ambulances, emergencyType, incidentCoordinates]);

  const recommendedId = rankedAmbulances[0]?.id || null;
  const selectedUnit = rankedAmbulances.find((a) => a.id === selectedAmbulanceId);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
            Nearby Available Ambulances ({rankedAmbulances.length})
          </h3>
          <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
            Ranked by transparent simulated proximity and ALS/BLS equipment rules. Manual selection
            required.
          </p>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-[length:var(--text-caption)] text-[var(--color-critical)]">
          {error}
        </p>
      )}

      <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
        {rankedAmbulances.map((amb) => {
          const isSelected = amb.id === selectedAmbulanceId;
          const isRecommended = amb.id === recommendedId;

          return (
            <button
              key={amb.id}
              type="button"
              onClick={() => onSelect(amb.id)}
              aria-pressed={isSelected}
              className={`w-full text-left rounded-[var(--radius-md)] border p-3.5 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#0F766E] bg-[var(--color-primary-soft)]/70 shadow-xs'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-secondary)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-success-soft)] text-[var(--color-success)]">
                    <Ambulance size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                      {amb.label}
                    </p>
                    <p className="text-[11px] text-[var(--color-text-muted)]">
                      {amb.equipment?.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isRecommended && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-success-soft)] border border-[var(--color-success)]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-success)]">
                      <CheckCircle2 size={12} aria-hidden="true" />
                      <span>Recommended</span>
                    </span>
                  )}
                  <span className="text-[length:var(--text-caption)] font-bold text-[var(--color-primary)]">
                    {isSelected ? 'Selected' : 'Select'}
                  </span>
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} aria-hidden="true" />
                  <span>{amb.distKm} km away</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} aria-hidden="true" />
                  <span>Est. pickup: {amb.etaMin} min (simulated)</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {selectedUnit && (
        <div className="rounded-[var(--radius-md)] border border-[#0F766E]/30 bg-[var(--color-primary-soft)] p-3 text-[length:var(--text-caption)] text-[var(--color-text)]">
          <strong>Dispatch Preview:</strong> {selectedUnit.label} (
          {selectedUnit.equipment?.join(', ')}) will be staged for {selectedUnit.distKm} km (~
          {selectedUnit.etaMin} min simulated pickup). Final assignment occurs in Step 05.
        </div>
      )}
    </div>
  );
}
