import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_AMBULANCES,
  INITIAL_CASES,
  INITIAL_COORDINATION_REQUESTS,
  INITIAL_HOSPITALS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RESERVATIONS,
  MUMBAI_LOCATIONS,
} from './mockData.js';
import { DEFAULT_CARE_CRITERIA } from '../care/careScoringConfig.js';
import { evaluateHospitalRecommendations } from '../care/careEngine.js';
import {
  buildPreparationChecklist,
  enrichHospitalWithResources,
  validateHospitalAcceptance,
} from '../hospital/capacityCommitmentService.js';

const DRAFT_STORAGE_KEY = 'careroute-intake-draft-v1';
const SIM_STATE_STORAGE_KEY = 'careroute-sim-state-v1';
const SimulationContext = createContext(null);

function createEmptyDraft() {
  const now = new Date().toISOString();
  const defaultLoc = MUMBAI_LOCATIONS[0];
  return {
    id: `ER-${Math.floor(1045 + Math.random() * 900)}`,
    step: 1,
    status: 'draft',
    createdAt: now,
    updatedAt: now,
    emergencyType: 'Cardiac',
    patient: {
      age: '',
      gender: 'Male',
      consciousness: 'Conscious',
      symptoms: '',
      condition: '',
      medicalHistory: '',
      vitals: {
        heartRate: '',
        bloodPressure: '',
        spo2: '',
        respiratoryRate: '',
      },
      notes: '',
    },
    severity: 'Critical',
    location: {
      label: defaultLoc.label,
      area: defaultLoc.area,
      coordinates: [...defaultLoc.coordinates],
    },
    requiredCapabilities: ['Cardiac Care'],
    selectedAmbulanceId: null,
    selectedHospitalId: null,
    selectedRouteId: 'route-primary',
    manualOverrideReason: '',
  };
}

function loadStoredDraft() {
  if (typeof window === 'undefined') return createEmptyDraft();
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return createEmptyDraft();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.id) return createEmptyDraft();
    return parsed;
  } catch {
    return createEmptyDraft();
  }
}

function loadStoredSimState() {
  const fallback = {
    cases: INITIAL_CASES,
    ambulanceOverrides: {},
    coordinationRequests: INITIAL_COORDINATION_REQUESTS,
    reservations: INITIAL_RESERVATIONS,
    hospitalAdjustments: {},
    notifications: INITIAL_NOTIFICATIONS,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(SIM_STATE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.cases)) return fallback;
    return {
      cases: parsed.cases,
      ambulanceOverrides: parsed.ambulanceOverrides || {},
      coordinationRequests:
        Array.isArray(parsed.coordinationRequests) && parsed.coordinationRequests.length > 0
          ? parsed.coordinationRequests
          : INITIAL_COORDINATION_REQUESTS,
      reservations: parsed.reservations || INITIAL_RESERVATIONS,
      hospitalAdjustments: parsed.hospitalAdjustments || {},
      notifications: parsed.notifications || INITIAL_NOTIFICATIONS,
    };
  } catch {
    return fallback;
  }
}

function interpolateLine(coords, progress) {
  if (!coords || coords.length === 0) return [72.8777, 19.076];
  if (coords.length === 1 || progress <= 0) return coords[0];
  if (progress >= 1) return coords[coords.length - 1];

  const totalSegments = coords.length - 1;
  const scaled = progress * totalSegments;
  const idx = Math.min(Math.floor(scaled), totalSegments - 1);
  const localT = scaled - idx;
  const start = coords[idx];
  const end = coords[idx + 1];

  return [start[0] + (end[0] - start[0]) * localT, start[1] + (end[1] - start[1]) * localT];
}

export function SimulationProvider({ children }) {
  const [simState, setSimState] = useState(() => loadStoredSimState());
  const [selectedCaseId, setSelectedCaseId] = useState(
    () => loadStoredSimState().cases[0]?.id || INITIAL_CASES[0].id
  );
  const [selectedHospitalViewId, setSelectedHospitalViewId] = useState(INITIAL_HOSPITALS[0].id);
  const [activeRole, setActiveRole] = useState('dispatcher');
  const [simStep, setSimStep] = useState(0);
  const [draftCase, setDraftCase] = useState(() => loadStoredDraft());
  const [recommendationCriteria, setRecommendationCriteria] = useState(DEFAULT_CARE_CRITERIA);

  const cases = simState.cases;
  const coordinationRequests = simState.coordinationRequests;
  const reservations = useMemo(() => simState.reservations || {}, [simState.reservations]);
  const hospitalAdjustments = useMemo(
    () => simState.hospitalAdjustments || {},
    [simState.hospitalAdjustments]
  );
  const notifications = useMemo(() => simState.notifications || [], [simState.notifications]);

  const hospitals = useMemo(
    () =>
      INITIAL_HOSPITALS.map((baseHosp) =>
        enrichHospitalWithResources(baseHosp, reservations, hospitalAdjustments[baseHosp.id])
      ),
    [hospitalAdjustments, reservations]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftCase));
    } catch {
      // Ignore storage errors
    }
  }, [draftCase]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SIM_STATE_STORAGE_KEY, JSON.stringify(simState));
    } catch {
      // Ignore storage errors
    }
  }, [simState]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setSimStep((prev) => (prev + 1) % 40);
    }, 1200);

    return () => window.clearInterval(timer);
  }, []);

  const updateDraft = useCallback((patch) => {
    setDraftCase((prev) => ({
      ...prev,
      ...patch,
      patient: patch.patient ? { ...prev.patient, ...patch.patient } : prev.patient,
      location: patch.location ? { ...prev.location, ...patch.location } : prev.location,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const setDraftStep = useCallback((step) => {
    setDraftCase((prev) => ({
      ...prev,
      step: Math.max(1, Math.min(5, step)),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const discardDraft = useCallback(() => {
    const fresh = createEmptyDraft();
    setDraftCase(fresh);
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  }, []);

  const loadSampleScenario = useCallback(() => {
    const bandra = MUMBAI_LOCATIONS[0];
    setDraftCase((prev) => ({
      ...prev,
      emergencyType: 'Cardiac',
      severity: 'Critical',
      location: {
        label: bandra.label,
        area: bandra.area,
        coordinates: [...bandra.coordinates],
      },
      patient: {
        ...prev.patient,
        age: '62',
        gender: 'Male',
        consciousness: 'Conscious',
        symptoms: 'Severe chest pain, shortness of breath, sweating',
        condition: 'Suspected acute coronary syndrome (synthetic demo case)',
        medicalHistory: 'Hypertension, Type 2 diabetes (simulated)',
        vitals: {
          heartRate: '112',
          bloodPressure: '158/94',
          spo2: '93',
          respiratoryRate: '22',
        },
        notes: 'Synthetic judge demo scenario: requires cardiac cath-lab readiness.',
      },
      requiredCapabilities: ['Cardiac Care', 'ICU'],
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const ambulances = useMemo(() => {
    const progress = (simStep % 40) / 40;
    return INITIAL_AMBULANCES.map((baseAmb) => {
      const override = simState.ambulanceOverrides[baseAmb.id];
      const amb = override ? { ...baseAmb, ...override } : baseAmb;
      if (!amb.assignedCaseId) return amb;
      const matchedCase = cases.find((c) => c.id === amb.assignedCaseId);
      if (!matchedCase) return amb;
      return {
        ...amb,
        coordinates: interpolateLine(
          matchedCase.routeCoords,
          Math.min(0.85, 0.15 + progress * 0.7)
        ),
      };
    });
  }, [cases, simState.ambulanceOverrides, simStep]);

  const selectedCase = useMemo(
    () => cases.find((c) => c.id === selectedCaseId) || cases[0],
    [cases, selectedCaseId]
  );

  const selectedHospital = useMemo(
    () => hospitals.find((h) => h.id === selectedCase?.selectedHospitalId) || hospitals[0],
    [hospitals, selectedCase]
  );

  const recommendationResult = useMemo(
    () => evaluateHospitalRecommendations(draftCase, hospitals, ambulances, recommendationCriteria),
    [ambulances, draftCase, hospitals, recommendationCriteria]
  );

  const activeDraftHospitalId = useMemo(() => {
    const isStillEligible = recommendationResult.eligible.some(
      (c) => c.hospital.id === draftCase.selectedHospitalId
    );
    if (draftCase.selectedHospitalId && isStillEligible) {
      return draftCase.selectedHospitalId;
    }
    return recommendationResult.recommendedHospitalId;
  }, [draftCase.selectedHospitalId, recommendationResult]);

  const resetRecommendationCriteria = useCallback(() => {
    setRecommendationCriteria(DEFAULT_CARE_CRITERIA);
  }, []);

  /**
   * Centralized atomic dispatch confirmation transition.
   * Converts draft into an active emergency, dispatches ambulance, and creates a
   * pending hospital coordination request without prematurely committing hospital beds.
   */
  const confirmAndDispatchEmergency = useCallback(
    ({ selectedRoute, candidate }) => {
      if (!candidate || !selectedRoute || !draftCase.selectedAmbulanceId) {
        return { ok: false, error: 'Missing required dispatch resources.' };
      }

      const alreadyExists = simState.cases.some((c) => c.id === draftCase.id);
      if (alreadyExists) {
        return { ok: false, error: `Case ${draftCase.id} has already been dispatched.` };
      }

      const now = new Date();
      const timeLabel = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      const newCaseId = draftCase.id;

      const newCase = {
        id: newCaseId,
        title: `${draftCase.emergencyType} Emergency`,
        severity: draftCase.severity,
        locationLabel: draftCase.location?.area || draftCase.location?.label || 'Mumbai',
        summary: `${draftCase.patient?.age || '—'}-year-old, ${
          draftCase.patient?.symptoms || 'emergency'
        }`,
        patient: { ...draftCase.patient },
        requiredCapabilities: [...(draftCase.requiredCapabilities || [])],
        coordinates: [...(draftCase.location?.coordinates || [72.8335, 19.0585])],
        status: 'Dispatched',
        hospitalAcceptanceStatus: 'Pending',
        assignedAmbulanceId: draftCase.selectedAmbulanceId,
        selectedHospitalId: candidate.hospital.id,
        selectedRoute,
        recommendationScore: candidate.suitabilityScore,
        distanceKm: selectedRoute.distanceKm,
        etaMinutes: selectedRoute.totalTimeToCareMin,
        routeCoords: selectedRoute.coordinates,
        dispatchedAt: now.toISOString(),
        activeStageIndex: 1,
        timeline: [
          { stage: 'Reported', time: timeLabel, completed: true },
          { stage: 'Ambulance Assigned', time: timeLabel, completed: true },
          {
            stage: 'En Route',
            time: `ETA: ${selectedRoute.totalTimeToCareMin} min`,
            completed: false,
            active: true,
          },
          { stage: 'Arriving', time: 'Estimated', completed: false },
          { stage: 'At Hospital', time: 'Estimated', completed: false },
        ],
      };

      const newRequest = {
        id: `REQ-${newCaseId}`,
        caseId: newCaseId,
        hospitalId: candidate.hospital.id,
        hospitalName: candidate.hospital.name,
        ambulanceId: draftCase.selectedAmbulanceId,
        status: 'Pending',
        createdAt: now.toISOString(),
        communicationHistory: [],
        prepChecklist: [],
      };

      const newNotification = {
        id: `notif-${Date.now()}`,
        type: 'info',
        title: `New Request: ${newCaseId}`,
        message: `${draftCase.selectedAmbulanceId} dispatched to ${candidate.hospital.name}. Awaiting acceptance.`,
        caseId: newCaseId,
        hospitalId: candidate.hospital.id,
        createdAt: now.toISOString(),
        read: false,
      };

      setSimState((prev) => ({
        ...prev,
        cases: [newCase, ...prev.cases],
        ambulanceOverrides: {
          ...prev.ambulanceOverrides,
          [draftCase.selectedAmbulanceId]: {
            status: 'dispatched',
            assignedCaseId: newCaseId,
          },
        },
        coordinationRequests: [newRequest, ...prev.coordinationRequests],
        notifications: [newNotification, ...(prev.notifications || [])],
      }));

      setSelectedCaseId(newCaseId);
      discardDraft();

      return { ok: true, caseId: newCaseId };
    },
    [discardDraft, draftCase, simState.cases]
  );

  const acceptAndPrepareRequest = useCallback(
    (requestId) => {
      const request = simState.coordinationRequests.find((r) => r.id === requestId);
      if (!request) return { ok: false, error: 'Coordination request not found.' };
      if (request.status === 'Accepted' || request.status === 'Prepared') {
        return { ok: false, error: `Request ${request.caseId} has already been accepted.` };
      }

      const emergencyCase = simState.cases.find((c) => c.id === request.caseId);
      const hospital = hospitals.find((h) => h.id === request.hospitalId);
      const validation = validateHospitalAcceptance(
        hospital,
        emergencyCase,
        simState.reservations || {}
      );
      if (!validation.valid) {
        return { ok: false, error: validation.errors.join(' ') };
      }

      const now = new Date();
      const timeLabel = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      const checklist = buildPreparationChecklist(emergencyCase, hospital.name);

      setSimState((prev) => ({
        ...prev,
        reservations: {
          ...(prev.reservations || {}),
          [emergencyCase.id]: {
            caseId: emergencyCase.id,
            hospitalId: hospital.id,
            resources: validation.requiredResources,
            createdAt: now.toISOString(),
          },
        },
        coordinationRequests: prev.coordinationRequests.map((r) =>
          r.id === requestId
            ? {
                ...r,
                status: 'Accepted',
                acceptedAt: now.toISOString(),
                prepChecklist: checklist,
              }
            : r
        ),
        cases: prev.cases.map((c) =>
          c.id === emergencyCase.id
            ? {
                ...c,
                hospitalAcceptanceStatus: 'Accepted',
                requiresDestinationReassessment: false,
                timeline: [
                  ...(c.timeline || []),
                  { stage: `Accepted by ${hospital.name}`, time: timeLabel, completed: true },
                ],
              }
            : c
        ),
        notifications: [
          {
            id: `notif-${Date.now()}`,
            type: 'success',
            title: `Hospital Accepted: ${emergencyCase.id}`,
            message: `${hospital.name} accepted ${emergencyCase.id} and reserved simulated capacity.`,
            caseId: emergencyCase.id,
            hospitalId: hospital.id,
            createdAt: now.toISOString(),
            read: false,
          },
          ...(prev.notifications || []),
        ],
      }));

      return { ok: true };
    },
    [hospitals, simState.cases, simState.coordinationRequests, simState.reservations]
  );

  const declineHospitalRequest = useCallback(
    (requestId, reason) => {
      const request = simState.coordinationRequests.find((r) => r.id === requestId);
      if (!request) return { ok: false, error: 'Request not found.' };
      if (!reason?.trim()) return { ok: false, error: 'Decline reason is required.' };

      const now = new Date();
      const timeLabel = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      setSimState((prev) => {
        const nextReservations = { ...(prev.reservations || {}) };
        delete nextReservations[request.caseId];

        return {
          ...prev,
          reservations: nextReservations,
          coordinationRequests: prev.coordinationRequests.map((r) =>
            r.id === requestId
              ? {
                  ...r,
                  status: 'Declined',
                  declineReason: reason.trim(),
                  declinedAt: now.toISOString(),
                }
              : r
          ),
          cases: prev.cases.map((c) =>
            c.id === request.caseId
              ? {
                  ...c,
                  hospitalAcceptanceStatus: 'Declined',
                  requiresDestinationReassessment: true,
                  excludedHospitalIds: Array.from(
                    new Set([...(c.excludedHospitalIds || []), request.hospitalId])
                  ),
                  timeline: [
                    ...(c.timeline || []),
                    {
                      stage: `Declined by ${request.hospitalName}`,
                      time: `${timeLabel} (${reason.trim()})`,
                      completed: true,
                    },
                  ],
                }
              : c
          ),
          notifications: [
            {
              id: `notif-${Date.now()}`,
              type: 'critical',
              title: `Destination Reassessment: ${request.caseId}`,
              message: `${request.hospitalName} declined (${reason.trim()}). Re-evaluate destination with CARE Engine.`,
              caseId: request.caseId,
              hospitalId: request.hospitalId,
              createdAt: now.toISOString(),
              read: false,
            },
            ...(prev.notifications || []),
          ],
        };
      });

      return { ok: true };
    },
    [simState.coordinationRequests]
  );

  const requestMoreInfoFromDispatcher = useCallback((requestId, message) => {
    if (!message?.trim()) return;
    const now = new Date();
    setSimState((prev) => {
      const req = prev.coordinationRequests.find((r) => r.id === requestId);
      if (!req) return prev;
      return {
        ...prev,
        coordinationRequests: prev.coordinationRequests.map((r) =>
          r.id === requestId
            ? {
                ...r,
                infoRequestStatus: 'Awaiting Dispatcher',
                communicationHistory: [
                  ...(r.communicationHistory || []),
                  {
                    id: `msg-${Date.now()}`,
                    sender: 'Hospital Coordinator',
                    text: message.trim(),
                    timestamp: now.toISOString(),
                  },
                ],
              }
            : r
        ),
        notifications: [
          {
            id: `notif-${Date.now()}`,
            type: 'warning',
            title: `Info Requested: ${req.caseId}`,
            message: `${req.hospitalName}: "${message.trim()}"`,
            caseId: req.caseId,
            hospitalId: req.hospitalId,
            createdAt: now.toISOString(),
            read: false,
          },
          ...(prev.notifications || []),
        ],
      };
    });
  }, []);

  const respondToInfoRequest = useCallback((requestId, replyText) => {
    if (!replyText?.trim()) return;
    const now = new Date();
    setSimState((prev) => {
      const req = prev.coordinationRequests.find((r) => r.id === requestId);
      if (!req) return prev;
      return {
        ...prev,
        coordinationRequests: prev.coordinationRequests.map((r) =>
          r.id === requestId
            ? {
                ...r,
                infoRequestStatus: 'Responded',
                communicationHistory: [
                  ...(r.communicationHistory || []),
                  {
                    id: `msg-${Date.now()}`,
                    sender: 'Dispatcher (Simulated)',
                    text: replyText.trim(),
                    timestamp: now.toISOString(),
                  },
                ],
              }
            : r
        ),
      };
    });
  }, []);

  const togglePreparationTask = useCallback((requestId, taskId) => {
    const now = new Date();
    const timeLabel = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setSimState((prev) => {
      const req = prev.coordinationRequests.find((r) => r.id === requestId);
      if (!req) return prev;
      const updatedTasks = (req.prepChecklist || []).map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      const allCompleted = updatedTasks.length > 0 && updatedTasks.every((t) => t.completed);
      const nextStatus = allCompleted ? 'Prepared' : 'Accepted';

      return {
        ...prev,
        coordinationRequests: prev.coordinationRequests.map((r) =>
          r.id === requestId
            ? {
                ...r,
                status: nextStatus,
                preparedAt: allCompleted ? now.toISOString() : r.preparedAt,
                prepChecklist: updatedTasks,
              }
            : r
        ),
        cases: allCompleted
          ? prev.cases.map((c) =>
              c.id === req.caseId
                ? {
                    ...c,
                    hospitalAcceptanceStatus: 'Prepared',
                    timeline: [
                      ...(c.timeline || []),
                      {
                        stage: `${req.hospitalName} Prepared`,
                        time: timeLabel,
                        completed: true,
                      },
                    ],
                  }
                : c
            )
          : prev.cases,
        notifications: allCompleted
          ? [
              {
                id: `notif-${Date.now()}`,
                type: 'success',
                title: `Hospital Prepared: ${req.caseId}`,
                message: `${req.hospitalName} completed all pre-arrival preparation tasks.`,
                caseId: req.caseId,
                hospitalId: req.hospitalId,
                createdAt: now.toISOString(),
                read: false,
              },
              ...(prev.notifications || []),
            ]
          : prev.notifications,
      };
    });
  }, []);

  const adjustHospitalSimulation = useCallback((hospitalId, patch) => {
    setSimState((prev) => ({
      ...prev,
      hospitalAdjustments: {
        ...(prev.hospitalAdjustments || {}),
        [hospitalId]: {
          ...(prev.hospitalAdjustments?.[hospitalId] || {}),
          ...patch,
          capacityDeltas: patch.capacityDeltas
            ? {
                ...(prev.hospitalAdjustments?.[hospitalId]?.capacityDeltas || {}),
                ...patch.capacityDeltas,
              }
            : prev.hospitalAdjustments?.[hospitalId]?.capacityDeltas,
        },
      },
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setSimState((prev) => ({
      ...prev,
      notifications: (prev.notifications || []).map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const reEvaluateDeclinedCase = useCallback(
    (caseId) => {
      const target = simState.cases.find((c) => c.id === caseId);
      if (!target) return;
      setDraftCase({
        ...createEmptyDraft(),
        id: target.id,
        step: 4,
        emergencyType: target.title.replace(' Emergency', '').replace(' Case', '') || 'Cardiac',
        severity: target.severity,
        patient: target.patient || createEmptyDraft().patient,
        location: {
          label: target.locationLabel,
          area: target.locationLabel,
          coordinates: target.coordinates,
        },
        requiredCapabilities: target.requiredCapabilities || ['Cardiac Care'],
        selectedAmbulanceId: target.assignedAmbulanceId,
        excludedHospitalIds: target.excludedHospitalIds || [],
      });
    },
    [simState.cases]
  );

  const kpis = useMemo(() => {
    const availableAmbulances = ambulances.filter((a) => a.status === 'available').length;
    const totalEta = cases.reduce((sum, item) => sum + item.etaMinutes, 0);
    const avgTimeToCare = cases.length ? (totalEta / cases.length).toFixed(1) : '0.0';
    return {
      activeEmergencies: cases.length,
      ambulancesOnDuty: ambulances.length,
      availableAmbulances,
      partnerHospitals: hospitals.length,
      avgTimeToCareMinutes: avgTimeToCare,
    };
  }, [ambulances, cases, hospitals]);

  const value = useMemo(
    () => ({
      hospitals,
      ambulances,
      cases,
      coordinationRequests,
      reservations,
      notifications,
      activeRole,
      setActiveRole,
      selectedHospitalViewId,
      setSelectedHospitalViewId,
      selectedCaseId,
      setSelectedCaseId,
      selectedCase,
      selectedHospital,
      kpis,
      draftCase,
      updateDraft,
      setDraftStep,
      discardDraft,
      loadSampleScenario,
      recommendationCriteria,
      setRecommendationCriteria,
      resetRecommendationCriteria,
      recommendationResult,
      activeDraftHospitalId,
      confirmAndDispatchEmergency,
      acceptAndPrepareRequest,
      declineHospitalRequest,
      requestMoreInfoFromDispatcher,
      respondToInfoRequest,
      togglePreparationTask,
      adjustHospitalSimulation,
      markAllNotificationsRead,
      reEvaluateDeclinedCase,
    }),
    [
      hospitals,
      ambulances,
      cases,
      coordinationRequests,
      reservations,
      notifications,
      activeRole,
      selectedHospitalViewId,
      selectedCaseId,
      selectedCase,
      selectedHospital,
      kpis,
      draftCase,
      updateDraft,
      setDraftStep,
      discardDraft,
      loadSampleScenario,
      recommendationCriteria,
      resetRecommendationCriteria,
      recommendationResult,
      activeDraftHospitalId,
      confirmAndDispatchEmergency,
      acceptAndPrepareRequest,
      declineHospitalRequest,
      requestMoreInfoFromDispatcher,
      respondToInfoRequest,
      togglePreparationTask,
      adjustHospitalSimulation,
      markAllNotificationsRead,
      reEvaluateDeclinedCase,
    ]
  );

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSimulation() {
  const ctx = useContext(SimulationContext);
  if (!ctx) {
    throw new Error('useSimulation must be used within a SimulationProvider.');
  }
  return ctx;
}
