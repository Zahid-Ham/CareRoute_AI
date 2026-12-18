import { haversineKm } from '../care/careEngine.js';
import { TRAFFIC_MULTIPLIERS } from '../care/careScoringConfig.js';

function buildCurvedPolyline(start, end, offsetLng, offsetLat) {
  const mid1 = [
    start[0] + (end[0] - start[0]) * 0.33 + offsetLng,
    start[1] + (end[1] - start[1]) * 0.33 + offsetLat,
  ];
  const mid2 = [
    start[0] + (end[0] - start[0]) * 0.67 + offsetLng * 0.7,
    start[1] + (end[1] - start[1]) * 0.67 + offsetLat * 0.7,
  ];
  return [start, mid1, mid2, end];
}

/**
 * Generate illustrative Mumbai/MMR route alternatives between incident and hospital.
 * All routes and travel estimates are simulated for demonstration only.
 */
export function generateRouteAlternatives(
  incidentCoords,
  hospitalCoords,
  baseTimeBreakdown,
  trafficCondition = 'normal'
) {
  if (!incidentCoords || !hospitalCoords || !baseTimeBreakdown) return [];

  const directKm = Math.max(1.2, haversineKm(incidentCoords, hospitalCoords));
  const trafficCfg = TRAFFIC_MULTIPLIERS[trafficCondition] || TRAFFIC_MULTIPLIERS.normal;
  const overhead =
    baseTimeBreakdown.ambulanceToIncidentMin +
    baseTimeBreakdown.pickupStabilizationMin +
    baseTimeBreakdown.prepHandoverDelayMin;

  const primaryDist = Number((directKm * 1.12).toFixed(1));
  const primaryTravel = baseTimeBreakdown.incidentToHospitalMin;

  const bypassDist = Number((directKm * 1.28).toFixed(1));
  const bypassTravel = Math.max(primaryTravel + 2, Math.round(primaryTravel * 1.14));

  const arterialDist = Number((directKm * 1.4).toFixed(1));
  const arterialTravel = Math.max(primaryTravel + 4, Math.round(primaryTravel * 1.28));

  return [
    {
      id: 'route-primary',
      name: 'Primary Corridor (Simulated)',
      distanceKm: primaryDist,
      travelMinutes: primaryTravel,
      trafficCondition: trafficCfg.label,
      reliabilityScore: Math.max(72, Math.round(95 - primaryDist * 1.4)),
      totalTimeToCareMin: overhead + primaryTravel,
      coordinates: buildCurvedPolyline(incidentCoords, hospitalCoords, 0.002, -0.0015),
    },
    {
      id: 'route-bypass',
      name: 'Coastal / Express Link (Simulated)',
      distanceKm: bypassDist,
      travelMinutes: bypassTravel,
      trafficCondition: trafficCfg.label,
      reliabilityScore: Math.max(68, Math.round(92 - bypassDist * 1.5)),
      totalTimeToCareMin: overhead + bypassTravel,
      coordinates: buildCurvedPolyline(incidentCoords, hospitalCoords, -0.005, 0.003),
    },
    {
      id: 'route-arterial',
      name: 'Secondary Arterial (Simulated)',
      distanceKm: arterialDist,
      travelMinutes: arterialTravel,
      trafficCondition: trafficCfg.label,
      reliabilityScore: Math.max(62, Math.round(88 - arterialDist * 1.6)),
      totalTimeToCareMin: overhead + arterialTravel,
      coordinates: buildCurvedPolyline(incidentCoords, hospitalCoords, 0.006, 0.0045),
    },
  ];
}
