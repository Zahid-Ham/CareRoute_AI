/**
 * CareRoute AI — Illustrative CARE Scoring Configuration
 *
 * NOTE: These weights and simulation multipliers are illustrative prototype
 * parameters for decision-support demonstration, not clinically validated rules.
 */

export const DEFAULT_CARE_CRITERIA = Object.freeze({
  weights: {
    capability: 35,
    timeToCare: 30,
    readiness: 20,
    capacity: 10,
    reliability: 5,
  },
  trafficCondition: 'normal', // 'normal' | 'moderate' | 'monsoon'
  readinessShift: 0, // -25 to +25
  capacityMultiplier: 1.0, // 0.5 to 1.5
});

export const TRAFFIC_MULTIPLIERS = Object.freeze({
  normal: { label: 'Normal Mumbai Traffic (1.0x)', multiplier: 1.0 },
  moderate: { label: 'Moderate Congestion (1.25x)', multiplier: 1.25 },
  monsoon: { label: 'Heavy Monsoon Disruption (1.6x)', multiplier: 1.6 },
});

export const CARE_FACTOR_LABELS = Object.freeze({
  capability: 'Medical Capability Suitability',
  timeToCare: 'Estimated Time to Care',
  readiness: 'Simulated Hospital Readiness',
  capacity: 'Available Capacity',
  reliability: 'Route Reliability',
});
