/**
 * CareRoute AI — Capacity Commitment & Resource Reservation Service (Simulated)
 *
 * Tracks total, occupied, temporarily reserved, and available hospital resources
 * using unique emergency case IDs. Prevents negative capacity, overbooking, and
 * duplicate reservations.
 */

export const RESOURCE_LABELS = {
  emergencyBeds: 'Emergency Beds',
  icuBeds: 'ICU Beds',
  cardiacBeds: 'Cardiac Beds',
  cathLab: 'Cath Lab',
  operatingTheatre: 'OT (Emergency)',
  specialists: 'On-Call Specialists',
};

/**
 * Derive default structured resource pools from a hospital's base mock record.
 */
export function buildBaseResourcePools(hospital) {
  const emergencyAvail = Math.max(0, hospital.availableBeds ?? 10);
  const emergencyTotal = Math.max(emergencyAvail + 4, 14);
  const icuAvail = Math.max(0, hospital.icuBeds ?? 2);
  const icuTotal = Math.max(icuAvail + 2, 4);

  const hasCardiac = hospital.capabilities?.includes('Cardiac Care');
  const hasSurgery =
    hospital.capabilities?.includes('Emergency Surgery') ||
    hospital.capabilities?.includes('Trauma Care');

  const cardiacAvail = hasCardiac ? Math.max(1, Math.min(6, Math.ceil(emergencyAvail / 3))) : 0;
  const cardiacTotal = hasCardiac ? Math.max(cardiacAvail + 2, 6) : 0;

  const cathAvail = hasCardiac ? (hospital.readinessScore >= 60 ? 2 : 1) : 0;
  const cathTotal = hasCardiac ? 2 : 0;

  const otAvail = hasSurgery ? (hospital.readinessScore >= 65 ? 3 : 2) : 1;
  const otTotal = hasSurgery ? 4 : 2;

  const specAvail = hospital.readinessScore >= 70 ? 4 : 3;
  const specTotal = 5;

  return {
    emergencyBeds: {
      total: emergencyTotal,
      occupied: emergencyTotal - emergencyAvail,
    },
    icuBeds: {
      total: icuTotal,
      occupied: icuTotal - icuAvail,
    },
    cardiacBeds: {
      total: cardiacTotal,
      occupied: cardiacTotal - cardiacAvail,
    },
    cathLab: {
      total: cathTotal,
      occupied: cathTotal - cathAvail,
    },
    operatingTheatre: {
      total: otTotal,
      occupied: otTotal - otAvail,
    },
    specialists: {
      total: specTotal,
      occupied: specTotal - specAvail,
    },
  };
}

/**
 * Determine which simulated hospital resources an emergency case requires.
 */
export function getRequiredResourcesForCase(emergencyCase) {
  const caps = emergencyCase?.requiredCapabilities || [];
  const title = (emergencyCase?.title || '').toLowerCase();
  const isCritical = emergencyCase?.severity === 'Critical';

  const required = {
    emergencyBeds: 1,
    specialists: 1,
  };

  if (isCritical || caps.includes('ICU')) {
    required.icuBeds = 1;
  }

  if (caps.includes('Cardiac Care') || title.includes('cardiac')) {
    required.cardiacBeds = 1;
    if (isCritical) {
      required.cathLab = 1;
    }
  }

  if (
    caps.includes('Emergency Surgery') ||
    caps.includes('Trauma Care') ||
    title.includes('trauma') ||
    title.includes('accident')
  ) {
    required.operatingTheatre = 1;
  }

  return required;
}

/**
 * Compute live resource breakdown (total, occupied, reserved, available)
 * for a hospital given active reservations and optional simulation adjustments.
 */
export function computeHospitalResources(baseHospital, reservations = {}, adjustment = null) {
  const basePools = baseHospital.resources || buildBaseResourcePools(baseHospital);
  const hospitalReservations = Object.values(reservations).filter(
    (res) => res && res.hospitalId === baseHospital.id
  );

  const deltas = adjustment?.capacityDeltas || {};
  const computed = {};

  for (const key of Object.keys(RESOURCE_LABELS)) {
    const pool = basePools[key] || { total: 0, occupied: 0 };
    const delta = deltas[key] || 0;
    const total = Math.max(0, pool.total + delta);
    const occupied = Math.min(total, Math.max(0, pool.occupied));

    const reserved = hospitalReservations.reduce(
      (sum, res) => sum + (res.resources?.[key] || 0),
      0
    );

    const available = Math.max(0, total - occupied - reserved);
    computed[key] = { total, occupied, reserved, available };
  }

  return computed;
}

/**
 * Compute updated hospital object with live resource pools, availableBeds,
 * icuBeds, and readinessScore so Command Center & CARE Engine stay in sync.
 */
export function enrichHospitalWithResources(baseHospital, reservations = {}, adjustment = null) {
  const resources = computeHospitalResources(baseHospital, reservations, adjustment);
  const totalReservedCount = Object.values(resources).reduce((sum, r) => sum + r.reserved, 0);

  const baseReadiness = baseHospital.readinessScore ?? 70;
  const readinessOffset = adjustment?.readinessOffset ?? 0;
  const reservationImpact = totalReservedCount * 2;
  const readinessScore = Math.max(
    15,
    Math.min(99, baseReadiness + readinessOffset - reservationImpact)
  );

  return {
    ...baseHospital,
    acceptingEmergency: adjustment?.acceptingEmergency ?? baseHospital.acceptingEmergency,
    operational: adjustment?.operational ?? baseHospital.operational,
    resources,
    availableBeds: resources.emergencyBeds.available,
    icuBeds: resources.icuBeds.available,
    readinessScore,
  };
}

/**
 * Validate whether a hospital can accept and reserve resources for an emergency case.
 * Prevents duplicate reservations, missing capabilities, and overbooking.
 */
export function validateHospitalAcceptance(hospital, emergencyCase, reservations = {}) {
  const errors = [];

  if (!hospital) {
    return { valid: false, errors: ['Selected hospital not found.'], requiredResources: {} };
  }
  if (!emergencyCase) {
    return { valid: false, errors: ['Emergency case not found.'], requiredResources: {} };
  }

  if (reservations[emergencyCase.id]) {
    errors.push(`Resources are already reserved for case ${emergencyCase.id}.`);
  }

  if (hospital.acceptingEmergency === false || hospital.operational === false) {
    errors.push(`${hospital.name} is not currently accepting emergency arrivals.`);
  }

  const requiredCaps = emergencyCase.requiredCapabilities || [];
  const missingCaps = requiredCaps.filter((cap) => !hospital.capabilities?.includes(cap));
  if (missingCaps.length > 0) {
    errors.push(`Missing required clinical capabilities: ${missingCaps.join(', ')}.`);
  }

  const requiredResources = getRequiredResourcesForCase(emergencyCase);
  const resources = hospital.resources || computeHospitalResources(hospital, reservations);

  for (const [key, qty] of Object.entries(requiredResources)) {
    const avail = resources[key]?.available ?? 0;
    if (avail < qty) {
      errors.push(
        `Insufficient ${RESOURCE_LABELS[key] || key}: ${avail} available, ${qty} required.`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    requiredResources,
  };
}

/**
 * Generate operational pre-arrival preparation tasks based on case requirements.
 */
export function buildPreparationChecklist(emergencyCase, hospitalName) {
  const caps = emergencyCase?.requiredCapabilities || [];
  const tasks = [
    {
      id: 'prep-team',
      label: 'Confirm emergency department receiving team',
      completed: false,
    },
    {
      id: 'prep-bed',
      label:
        emergencyCase?.severity === 'Critical' || caps.includes('ICU')
          ? 'Reserve & ready ICU / Emergency bed'
          : 'Reserve & ready Emergency Department bay',
      completed: false,
    },
  ];

  if (
    caps.includes('Cardiac Care') ||
    (emergencyCase?.title || '').toLowerCase().includes('cardiac')
  ) {
    tasks.push({
      id: 'prep-cath',
      label: 'Place Cath Lab & cardiac monitoring team on standby',
      completed: false,
    });
  }

  if (
    caps.includes('Emergency Surgery') ||
    caps.includes('Trauma Care') ||
    (emergencyCase?.title || '').toLowerCase().includes('trauma')
  ) {
    tasks.push({
      id: 'prep-ot',
      label: 'Confirm Emergency OT & trauma bay availability',
      completed: false,
    });
  }

  tasks.push(
    {
      id: 'prep-specialist',
      label: `Notify on-call specialist at ${hospitalName || 'receiving hospital'}`,
      completed: false,
    },
    {
      id: 'prep-handover',
      label: 'Review incoming patient summary & prepare handover log',
      completed: false,
    }
  );

  return tasks;
}
