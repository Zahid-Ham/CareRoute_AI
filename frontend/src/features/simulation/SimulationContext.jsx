import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_AMBULANCES,
  INITIAL_CASES,
  INITIAL_HOSPITALS,
  MUMBAI_LOCATIONS,
} from './mockData.js';
import { DEFAULT_CARE_CRITERIA } from '../care/careScoringConfig.js';
import { evaluateHospitalRecommendations } from '../care/careEngine.js';

const DRAFT_STORAGE_KEY = 'careroute-intake-draft-v1';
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
  const [hospitals] = useState(INITIAL_HOSPITALS);
  const [cases] = useState(INITIAL_CASES);
  const [selectedCaseId, setSelectedCaseId] = useState(INITIAL_CASES[0].id);
  const [simStep, setSimStep] = useState(0);
  const [draftCase, setDraftCase] = useState(() => loadStoredDraft());
  const [recommendationCriteria, setRecommendationCriteria] = useState(DEFAULT_CARE_CRITERIA);

  // Persist intake draft in localStorage without mutating active cases or ambulance counts
  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftCase));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [draftCase]);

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
    return INITIAL_AMBULANCES.map((amb) => {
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
  }, [cases, simStep]);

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
    }),
    [
      hospitals,
      ambulances,
      cases,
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
