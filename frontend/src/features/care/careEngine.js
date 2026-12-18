import {
  CARE_FACTOR_LABELS,
  DEFAULT_CARE_CRITERIA,
  TRAFFIC_MULTIPLIERS,
} from './careScoringConfig.js';

export function haversineKm(coordA, coordB) {
  if (!coordA || !coordB) return 5.0;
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

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Evaluate mandatory clinical and operational eligibility filters.
 * Ineligible hospitals must never be recommended regardless of distance or score.
 */
export function evaluateHospitalEligibility(hospital, draftCase, criteria = DEFAULT_CARE_CRITERIA) {
  const reasons = [];
  const capMult = criteria.capacityMultiplier ?? 1.0;
  const effectiveBeds = Math.floor((hospital.availableBeds ?? 0) * capMult);
  const effectiveIcu = Math.floor((hospital.icuBeds ?? 0) * capMult);

  if (draftCase?.excludedHospitalIds?.includes(hospital.id)) {
    reasons.push('Excluded for this case after hospital decline (re-evaluation required).');
  }
  if (hospital.acceptingEmergency === false) {
    reasons.push('Not currently accepting emergency arrivals (simulated).');
  }
  if (hospital.operational === false || hospital.reachable === false) {
    reasons.push('Hospital marked non-operational or unreachable in scenario.');
  }
  if (effectiveBeds <= 0) {
    reasons.push('No simulated general/ED beds available.');
  }

  const requiredCaps = draftCase?.requiredCapabilities || [];
  const hospitalCaps = hospital.capabilities || [];
  const missingCaps = requiredCaps.filter((req) => !hospitalCaps.includes(req));
  if (missingCaps.length > 0) {
    reasons.push(`Missing required capabilities: ${missingCaps.join(', ')}.`);
  }

  if ((requiredCaps.includes('ICU') || draftCase?.severity === 'Critical') && effectiveIcu <= 0) {
    reasons.push('No simulated ICU beds available for critical/ICU requirement.');
  }

  return {
    eligible: reasons.length === 0,
    exclusionReasons: reasons,
    effectiveBeds,
    effectiveIcu,
  };
}

/**
 * Compute simulated estimated time-to-care breakdown in minutes.
 */
export function estimateTimeToCare(hospital, draftCase, selectedAmbulance, criteria) {
  const trafficMult =
    TRAFFIC_MULTIPLIERS[criteria?.trafficCondition || 'normal']?.multiplier ?? 1.0;
  const incidentCoords = draftCase?.location?.coordinates;
  const ambCoords = selectedAmbulance?.coordinates || incidentCoords;

  const ambToIncidentKm = haversineKm(ambCoords, incidentCoords);
  const incidentToHospitalKm = haversineKm(incidentCoords, hospital.coordinates);

  // Illustrative Mumbai road speed ~22 km/h base
  const ambulanceToIncidentMin = Math.max(2, Math.round(ambToIncidentKm * 2.4 * trafficMult));
  const pickupStabilizationMin = draftCase?.severity === 'Critical' ? 4 : 3;
  const incidentToHospitalMin = Math.max(4, Math.round(incidentToHospitalKm * 2.6 * trafficMult));

  const adjustedReadiness = clamp(
    (hospital.readinessScore ?? 60) + (criteria?.readinessShift ?? 0),
    10,
    100
  );
  const prepHandoverDelayMin = Math.max(2, Math.round((100 - adjustedReadiness) / 10));

  const totalTimeToCareMin =
    ambulanceToIncidentMin + pickupStabilizationMin + incidentToHospitalMin + prepHandoverDelayMin;

  return {
    distanceKm: Number(incidentToHospitalKm.toFixed(1)),
    ambulanceDistanceKm: Number(ambToIncidentKm.toFixed(1)),
    ambulanceToIncidentMin,
    pickupStabilizationMin,
    incidentToHospitalMin,
    prepHandoverDelayMin,
    totalTimeToCareMin,
    adjustedReadiness,
  };
}

function buildExplanations(candidate, allCandidates, nearestEligible) {
  const bullets = [];
  if (candidate.matchedCapabilities.length > 0) {
    bullets.push(
      `Meets all mandatory medical capabilities (${candidate.matchedCapabilities.join(', ')}).`
    );
  } else {
    bullets.push('Meets baseline emergency intake eligibility criteria.');
  }

  const minTime = Math.min(...allCandidates.map((c) => c.timeBreakdown.totalTimeToCareMin));
  if (candidate.timeBreakdown.totalTimeToCareMin === minTime) {
    bullets.push(
      `Lowest estimated time to care (≈ ${candidate.timeBreakdown.totalTimeToCareMin} min) among eligible hospitals.`
    );
  } else {
    const diff = candidate.timeBreakdown.totalTimeToCareMin - minTime;
    bullets.push(
      `Estimated time to care is ≈ ${candidate.timeBreakdown.totalTimeToCareMin} min (+${diff} min vs fastest eligible).`
    );
  }

  bullets.push(
    `Simulated ED readiness at ${candidate.timeBreakdown.adjustedReadiness}% with ${candidate.effectiveBeds} general and ${candidate.effectiveIcu} ICU beds.`
  );
  bullets.push(
    `Estimated hospital preparation/handover delay of ${candidate.timeBreakdown.prepHandoverDelayMin} min.`
  );

  if (nearestEligible && nearestEligible.hospital.id !== candidate.hospital.id) {
    const saved =
      nearestEligible.timeBreakdown.totalTimeToCareMin - candidate.timeBreakdown.totalTimeToCareMin;
    if (saved > 0) {
      bullets.push(
        `Saves ≈ ${saved} min total time-to-care compared to nearest eligible (${nearestEligible.hospital.name}).`
      );
    }
  }

  return bullets;
}

/**
 * Run deterministic CARE Engine ranking across all hospitals.
 */
export function evaluateHospitalRecommendations(
  draftCase,
  hospitals = [],
  ambulances = [],
  criteriaInput = DEFAULT_CARE_CRITERIA
) {
  const criteria = {
    ...DEFAULT_CARE_CRITERIA,
    ...criteriaInput,
    weights: { ...DEFAULT_CARE_CRITERIA.weights, ...(criteriaInput?.weights || {}) },
  };

  const selectedAmbulance =
    ambulances.find((a) => a.id === draftCase?.selectedAmbulanceId) ||
    ambulances.find((a) => a.status === 'available') ||
    ambulances[0];

  const eligibleRaw = [];
  const excluded = [];

  for (const hospital of hospitals) {
    const eligibility = evaluateHospitalEligibility(hospital, draftCase, criteria);
    if (!eligibility.eligible) {
      excluded.push({
        hospital,
        reasons: eligibility.exclusionReasons,
      });
      continue;
    }

    const timeBreakdown = estimateTimeToCare(hospital, draftCase, selectedAmbulance, criteria);
    const requiredCaps = draftCase?.requiredCapabilities || [];
    const matchedCapabilities =
      requiredCaps.length > 0 ? requiredCaps : hospital.capabilities.slice(0, 3);

    eligibleRaw.push({
      hospital,
      ...eligibility,
      timeBreakdown,
      matchedCapabilities,
    });
  }

  if (eligibleRaw.length === 0) {
    return {
      eligible: [],
      excluded,
      recommendedHospitalId: null,
      nearestEligibleHospitalId: null,
      nearestBaselineMin: null,
      timestamp: new Date().toISOString(),
      criteria,
    };
  }

  const times = eligibleRaw.map((c) => c.timeBreakdown.totalTimeToCareMin);
  const minTime = Math.min(...times);
  const maxTime = Math.max(...times);
  const maxBeds = Math.max(...eligibleRaw.map((c) => c.effectiveBeds), 1);
  const weights = criteria.weights;
  const totalWeight = Object.values(weights).reduce((acc, w) => acc + Number(w || 0), 0) || 100;

  const scored = eligibleRaw.map((item) => {
    const requiredCount = (draftCase?.requiredCapabilities || []).length;
    const bonusCaps = Math.min(20, (item.hospital.capabilities?.length || 0) * 4);
    const capabilityScore =
      requiredCount > 0 ? Math.min(100, 80 + bonusCaps) : Math.min(100, 75 + bonusCaps);

    const timeScore =
      maxTime === minTime
        ? 100
        : Math.round(
            100 - ((item.timeBreakdown.totalTimeToCareMin - minTime) / (maxTime - minTime)) * 55
          );

    const readinessScore = item.timeBreakdown.adjustedReadiness;
    const capacityScore = Math.round((item.effectiveBeds / maxBeds) * 100);
    const reliabilityScore = clamp(Math.round(96 - item.timeBreakdown.distanceKm * 1.8), 60, 98);

    const factors = [
      {
        key: 'capability',
        label: CARE_FACTOR_LABELS.capability,
        score: capabilityScore,
        weight: weights.capability,
      },
      {
        key: 'timeToCare',
        label: CARE_FACTOR_LABELS.timeToCare,
        score: timeScore,
        weight: weights.timeToCare,
      },
      {
        key: 'readiness',
        label: CARE_FACTOR_LABELS.readiness,
        score: readinessScore,
        weight: weights.readiness,
      },
      {
        key: 'capacity',
        label: CARE_FACTOR_LABELS.capacity,
        score: capacityScore,
        weight: weights.capacity,
      },
      {
        key: 'reliability',
        label: CARE_FACTOR_LABELS.reliability,
        score: reliabilityScore,
        weight: weights.reliability,
      },
    ].map((f) => ({
      ...f,
      contribution: Number(((f.score * f.weight) / totalWeight).toFixed(1)),
    }));

    const suitabilityScore = Math.round(factors.reduce((sum, f) => sum + f.contribution, 0));

    return {
      ...item,
      suitabilityScore,
      factors,
    };
  });

  // Deterministic sort: highest suitability score -> lowest time to care -> stable ID
  scored.sort(
    (a, b) =>
      b.suitabilityScore - a.suitabilityScore ||
      a.timeBreakdown.totalTimeToCareMin - b.timeBreakdown.totalTimeToCareMin ||
      a.hospital.id.localeCompare(b.hospital.id)
  );

  // Nearest eligible baseline by physical distance
  const nearestEligible = [...scored].sort(
    (a, b) => a.timeBreakdown.distanceKm - b.timeBreakdown.distanceKm
  )[0];

  const ranked = scored.map((item, idx) => ({
    ...item,
    rank: idx + 1,
    explanations: buildExplanations(item, scored, nearestEligible),
  }));

  return {
    eligible: ranked,
    excluded,
    recommendedHospitalId: ranked[0].hospital.id,
    nearestEligibleHospitalId: nearestEligible.hospital.id,
    nearestBaselineMin: nearestEligible.timeBreakdown.totalTimeToCareMin,
    timestamp: new Date().toISOString(),
    criteria,
  };
}
