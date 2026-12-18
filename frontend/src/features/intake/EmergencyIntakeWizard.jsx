import { Suspense, lazy, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { FileText, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { pageVariants } from '../../utils/motion.js';
import { Button } from '../../components/ui/Button.jsx';
import { Modal } from '../../components/ui/Modal.jsx';
import { Skeleton } from '../../components/ui/Skeleton.jsx';
import { IntakeStepper } from './IntakeStepper.jsx';
import { EmergencyTypeSelector } from './EmergencyTypeSelector.jsx';
import { PatientInformationForm } from './PatientInformationForm.jsx';
import { SeveritySelector } from './SeveritySelector.jsx';
import { IncidentSummary } from './IncidentSummary.jsx';
import { PatientAssessmentForm } from './PatientAssessmentForm.jsx';
import { AmbulanceSelector } from './AmbulanceSelector.jsx';
import { WizardNavigation } from './WizardNavigation.jsx';
import { CARERecommendationEngine } from '../care/CARERecommendationEngine.jsx';

const IncidentLocationMap = lazy(() =>
  import('./IncidentLocationMap.jsx').then((mod) => ({ default: mod.IncidentLocationMap }))
);

const NEXT_LABELS = {
  1: 'Next: Patient Assessment',
  2: 'Next: Location & Dispatch',
  3: 'Next: Hospital Recommendation',
  4: 'Next: Confirm & Assign',
};

export function EmergencyIntakeWizard() {
  const navigate = useNavigate();
  const { draftCase, updateDraft, setDraftStep, discardDraft, loadSampleScenario, ambulances } =
    useSimulation();

  const [errors, setErrors] = useState({});
  const [discardModalOpen, setDiscardModalOpen] = useState(false);

  const currentStep = draftCase.step || 1;
  const selectedAmb = ambulances.find((a) => a.id === draftCase.selectedAmbulanceId);

  const validateStep1 = () => {
    const nextErrors = {};
    if (!draftCase.emergencyType) nextErrors.emergencyType = 'Select an emergency type.';
    const ageNum = Number(draftCase.patient?.age);
    if (!draftCase.patient?.age || !Number.isFinite(ageNum) || ageNum < 0 || ageNum > 120) {
      nextErrors.age = 'Enter a valid age (0–120).';
    }
    if (!draftCase.patient?.gender) nextErrors.gender = 'Select gender.';
    if (!draftCase.patient?.consciousness) nextErrors.consciousness = 'Select consciousness.';
    if (!draftCase.patient?.symptoms?.trim()) {
      nextErrors.symptoms = 'Enter primary symptoms.';
    }
    if (!draftCase.severity) nextErrors.severity = 'Select a severity level.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep3 = () => {
    if (!draftCase.selectedAmbulanceId) {
      setErrors({ ambulance: 'Select an available ambulance to stage dispatch.' });
      return false;
    }
    setErrors({});
    return true;
  };

  const handleNext = () => {
    if (currentStep === 1 && !validateStep1()) return;
    if (currentStep === 3 && !validateStep3()) return;
    setErrors({});
    setDraftStep(currentStep + 1);
  };

  const handlePrevious = () => {
    setErrors({});
    setDraftStep(currentStep - 1);
  };

  const handleSaveDraft = () => {
    updateDraft({});
    toast.success(`Draft ${draftCase.id} saved locally in browser storage.`);
  };

  const handleCancelClick = () => {
    const hasEdits =
      Boolean(draftCase.patient?.age) ||
      Boolean(draftCase.patient?.symptoms?.trim()) ||
      Boolean(draftCase.selectedAmbulanceId);
    if (hasEdits) {
      setDiscardModalOpen(true);
    } else {
      navigate('/app/command-center');
    }
  };

  const handleConfirmDiscard = () => {
    discardDraft();
    setDiscardModalOpen(false);
    toast.info('Unsaved emergency intake draft discarded.');
    navigate('/app/command-center');
  };

  return (
    <div className="space-y-5">
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-sm)]">
        <IntakeStepper
          currentStep={currentStep}
          onStepClick={(step) => {
            if (step <= currentStep) {
              setErrors({});
              setDraftStep(step);
            }
          }}
        />
      </div>

      {currentStep === 4 ? (
        <motion.div key={4} variants={pageVariants} initial="initial" animate="animate">
          <CARERecommendationEngine onBack={handlePrevious} onConfirmStep={() => setDraftStep(5)} />
        </motion.div>
      ) : (
        <>
          <motion.div
            key={currentStep}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 gap-5 xl:grid-cols-12"
          >
            {/* Left Main Form / Step Content */}
            <div className="xl:col-span-7 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)] space-y-6">
              {currentStep === 1 && (
                <>
                  <div className="flex items-start gap-2.5 border-b border-[var(--color-border)] pb-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                      <FileText size={16} aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
                        Case Details
                      </h2>
                      <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                        Provide basic simulated information about the emergency.
                      </p>
                    </div>
                  </div>

                  <EmergencyTypeSelector
                    value={draftCase.emergencyType}
                    error={errors.emergencyType}
                    onChange={(emergencyType) => {
                      setErrors((prev) => ({ ...prev, emergencyType: undefined }));
                      updateDraft({ emergencyType });
                    }}
                  />

                  <PatientInformationForm
                    patient={draftCase.patient}
                    errors={errors}
                    onChange={(patientPatch) => {
                      setErrors((prev) => ({
                        ...prev,
                        age: undefined,
                        symptoms: undefined,
                      }));
                      updateDraft({ patient: patientPatch });
                    }}
                  />

                  <SeveritySelector
                    value={draftCase.severity}
                    error={errors.severity}
                    onChange={(severity) => {
                      setErrors((prev) => ({ ...prev, severity: undefined }));
                      updateDraft({ severity });
                    }}
                  />
                </>
              )}

              {currentStep === 2 && (
                <PatientAssessmentForm
                  patient={draftCase.patient}
                  requiredCapabilities={draftCase.requiredCapabilities}
                  onPatientChange={(patientPatch) => updateDraft({ patient: patientPatch })}
                  onCapabilitiesChange={(requiredCapabilities) =>
                    updateDraft({ requiredCapabilities })
                  }
                  onLoadSample={() => {
                    loadSampleScenario();
                    toast.success('Sample cardiac scenario loaded.');
                  }}
                />
              )}

              {currentStep === 3 && (
                <AmbulanceSelector
                  ambulances={ambulances}
                  incidentCoordinates={draftCase.location?.coordinates}
                  emergencyType={draftCase.emergencyType}
                  selectedAmbulanceId={draftCase.selectedAmbulanceId}
                  error={errors.ambulance}
                  onSelect={(selectedAmbulanceId) => {
                    setErrors({});
                    updateDraft({ selectedAmbulanceId });
                  }}
                />
              )}

              {currentStep === 5 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-success-soft)] text-[var(--color-success)]">
                      <ShieldCheck size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
                        Confirm &amp; Assign (Upcoming Frame)
                      </h2>
                      <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                        Final human approval and atomic capacity commitment for{' '}
                        <strong>{draftCase.selectedHospitalId || 'selected hospital'}</strong> and{' '}
                        <strong>{selectedAmb?.label || 'staged ambulance'}</strong> will be enabled
                        in the next frame.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Location Map & Real-Time Incident Summary */}
            <div className="xl:col-span-5 space-y-5">
              <Suspense
                fallback={
                  <div className="h-72 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 space-y-3">
                    <Skeleton className="h-6 w-40" />
                    <Skeleton className="h-52 w-full" />
                  </div>
                }
              >
                <IncidentLocationMap
                  location={draftCase.location}
                  interactiveSelection={currentStep === 3}
                  ambulanceCoords={currentStep === 3 ? selectedAmb?.coordinates : null}
                  onLocationChange={(location) => updateDraft({ location })}
                />
              </Suspense>

              <IncidentSummary draft={draftCase} ambulances={ambulances} />
            </div>
          </motion.div>

          <WizardNavigation
            currentStep={currentStep}
            nextLabel={NEXT_LABELS[currentStep]}
            onCancel={handleCancelClick}
            onPrevious={handlePrevious}
            onSaveDraft={handleSaveDraft}
            onNext={handleNext}
          />
        </>
      )}

      <Modal
        open={discardModalOpen}
        onClose={() => setDiscardModalOpen(false)}
        title="Discard unsaved emergency draft?"
        description="This will clear your simulated intake draft from local storage and return to the Command Center."
        footer={
          <>
            <Button variant="secondary" onClick={() => setDiscardModalOpen(false)}>
              Keep Editing
            </Button>
            <Button variant="danger" onClick={handleConfirmDiscard}>
              Discard Draft
            </Button>
          </>
        }
      >
        <p className="text-[length:var(--text-small)] text-[var(--color-text-secondary)]">
          Draft <strong>{draftCase.id}</strong> has not been submitted as an active emergency.
        </p>
      </Modal>
    </div>
  );
}
