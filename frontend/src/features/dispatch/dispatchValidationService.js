import { evaluateHospitalEligibility } from '../care/careEngine.js';

/**
 * Validate all mandatory clinical, equipment, capacity, and routing invariants
 * prior to confirming emergency dispatch.
 */
export function validateDispatchPlan({ draftCase, ambulance, hospital, selectedRoute, criteria }) {
  const checks = [];

  // 1. Mandatory case details
  const hasAge =
    draftCase?.patient?.age !== '' &&
    draftCase?.patient?.age !== undefined &&
    Number.isFinite(Number(draftCase.patient.age));
  const hasCaseDetails =
    Boolean(draftCase?.emergencyType) &&
    hasAge &&
    Boolean(draftCase?.patient?.symptoms?.trim()) &&
    Boolean(draftCase?.severity) &&
    Boolean(draftCase?.location?.coordinates?.length === 2);

  checks.push({
    id: 'case-details',
    label: 'Mandatory emergency & patient details complete',
    passed: hasCaseDetails,
    reason: hasCaseDetails ? null : 'Missing required patient age, symptoms, or location.',
    fixStep: 1,
  });

  // 2. Selected ambulance available
  const ambAvailable = Boolean(ambulance && ambulance.status === 'available');
  checks.push({
    id: 'ambulance-available',
    label: 'Selected ambulance is available in fleet',
    passed: ambAvailable,
    reason: ambAvailable
      ? null
      : ambulance
        ? `${ambulance.label} is currently ${ambulance.status}.`
        : 'No ambulance selected.',
    fixStep: 3,
  });

  // 3. Ambulance equipment suitability
  const needsAls =
    draftCase?.severity === 'Critical' ||
    ['Cardiac', 'Stroke', 'Trauma'].includes(draftCase?.emergencyType);
  const ambHasEquipment = Boolean(ambulance && (!needsAls || ambulance.equipment?.includes('ALS')));
  checks.push({
    id: 'ambulance-equipment',
    label: 'Ambulance satisfies required equipment capabilities',
    passed: ambHasEquipment,
    reason: ambHasEquipment
      ? null
      : 'Critical/Cardiac/Stroke/Trauma case requires an ALS-equipped unit.',
    fixStep: 3,
  });

  // 4 & 5. Hospital eligibility & simulated capacity
  const eligibility = hospital
    ? evaluateHospitalEligibility(hospital, draftCase, criteria)
    : { eligible: false, exclusionReasons: ['No hospital selected.'] };

  checks.push({
    id: 'hospital-eligible',
    label: 'Selected hospital meets all required capabilities & capacity',
    passed: eligibility.eligible,
    reason: eligibility.eligible ? null : eligibility.exclusionReasons.join(' '),
    fixStep: 4,
  });

  // 6 & 7. Route & valid time to care
  const routeValid = Boolean(
    selectedRoute && selectedRoute.coordinates?.length >= 2 && selectedRoute.totalTimeToCareMin > 0
  );
  checks.push({
    id: 'route-valid',
    label: `Simulated route selected (${selectedRoute ? `${selectedRoute.distanceKm} km` : 'none'})`,
    passed: routeValid,
    reason: routeValid ? null : 'Select a valid simulated route.',
    fixStep: 5,
  });

  return {
    isValid: checks.every((c) => c.passed),
    checks,
  };
}
