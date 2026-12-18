import { Suspense, lazy, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit3, Rocket, Save } from 'lucide-react';
import { toast } from 'sonner';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { generateRouteAlternatives } from './routeSimulationService.js';
import { validateDispatchPlan } from './dispatchValidationService.js';
import { Button } from '../../components/ui/Button.jsx';
import { Skeleton } from '../../components/ui/Skeleton.jsx';
import { DispatchSummary } from './DispatchSummary.jsx';
import { DispatchAssignments } from './DispatchAssignments.jsx';
import { RouteComparisonPanel } from './RouteComparisonPanel.jsx';
import { EstimatedIncidentTimeline } from './EstimatedIncidentTimeline.jsx';
import { DispatchValidationChecklist } from './DispatchValidationChecklist.jsx';
import { ExpectedOutcomePanel } from './ExpectedOutcomePanel.jsx';
import { DispatchConfirmationDialog } from './DispatchConfirmationDialog.jsx';

const RouteDispatchMap = lazy(() =>
  import('./RouteDispatchMap.jsx').then((mod) => ({ default: mod.RouteDispatchMap }))
);

export function DispatchConfirmation({ onBack, onJumpToStep }) {
  const navigate = useNavigate();
  const {
    draftCase,
    updateDraft,
    ambulances,
    recommendationCriteria,
    recommendationResult,
    activeDraftHospitalId,
    confirmAndDispatchEmergency,
  } = useSimulation();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const selectedAmbulance = ambulances.find((a) => a.id === draftCase.selectedAmbulanceId);
  const candidate =
    recommendationResult.eligible.find((c) => c.hospital.id === activeDraftHospitalId) || null;
  const hospital = candidate?.hospital || null;
  const incidentCoords = draftCase.location?.coordinates;
  const hospitalCoords = hospital?.coordinates;
  const timeBreakdown = candidate?.timeBreakdown;

  const routes = useMemo(() => {
    if (!incidentCoords || !hospitalCoords || !timeBreakdown) {
      return [];
    }
    return generateRouteAlternatives(
      incidentCoords,
      hospitalCoords,
      timeBreakdown,
      recommendationCriteria.trafficCondition
    );
  }, [incidentCoords, hospitalCoords, timeBreakdown, recommendationCriteria.trafficCondition]);

  const selectedRoute = routes.find((r) => r.id === draftCase.selectedRouteId) || routes[0] || null;

  const validation = useMemo(
    () =>
      validateDispatchPlan({
        draftCase,
        ambulance: selectedAmbulance,
        hospital,
        selectedRoute,
        criteria: recommendationCriteria,
      }),
    [draftCase, hospital, recommendationCriteria, selectedAmbulance, selectedRoute]
  );

  const handleConfirmDispatch = () => {
    if (submitting || !validation.isValid) return;
    setSubmitting(true);
    const result = confirmAndDispatchEmergency({ selectedRoute, candidate });
    setSubmitting(false);
    setConfirmOpen(false);

    if (!result.ok) {
      toast.error(result.error || 'Unable to confirm dispatch.');
      return;
    }

    toast.success(
      `Emergency ${result.caseId} dispatched to ${hospital?.name} (Pending acceptance).`
    );
    navigate(`/app/active-cases?case=${result.caseId}`);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Left Column: Summary & Assignments */}
        <div className="xl:col-span-3 space-y-4">
          <DispatchSummary
            draftCase={draftCase}
            ambulance={selectedAmbulance}
            hospital={hospital}
            selectedRoute={selectedRoute}
          />
          <DispatchAssignments ambulance={selectedAmbulance} hospital={hospital} />
        </div>

        {/* Center Column: Map, Route Comparison & Estimated Timeline */}
        <div className="xl:col-span-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] space-y-4">
          <div>
            <h2 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
              Route &amp; Dispatch Plan
            </h2>
            <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
              Simulated route alternatives from incident to {hospital?.name || 'selected hospital'}.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="h-56 sm:h-64 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-4">
                <Skeleton className="h-full w-full" />
              </div>
            }
          >
            <RouteDispatchMap
              incidentCoords={draftCase.location?.coordinates}
              ambulance={selectedAmbulance}
              hospital={hospital}
              routes={routes}
              selectedRouteId={selectedRoute?.id}
            />
          </Suspense>

          <RouteComparisonPanel
            routes={routes}
            selectedRouteId={selectedRoute?.id}
            onSelectRoute={(selectedRouteId) => updateDraft({ selectedRouteId })}
          />

          <EstimatedIncidentTimeline
            timeBreakdown={candidate?.timeBreakdown}
            selectedRoute={selectedRoute}
          />
        </div>

        {/* Right Column: Validation Checklist, Expected Outcome & Actions */}
        <div className="xl:col-span-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <DispatchValidationChecklist validation={validation} onJumpToStep={onJumpToStep} />
            <ExpectedOutcomePanel
              candidate={candidate}
              selectedRoute={selectedRoute}
              nearestBaselineMin={recommendationResult.nearestBaselineMin}
            />
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[var(--color-border)]">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              disabled={!validation.isValid || submitting}
              onClick={() => setConfirmOpen(true)}
            >
              <Rocket size={16} aria-hidden="true" />
              <span>Confirm &amp; Dispatch Emergency</span>
            </Button>

            <Button
              variant="secondary"
              size="md"
              className="w-full"
              onClick={() => onJumpToStep?.(4)}
            >
              <Edit3 size={15} aria-hidden="true" />
              <span>Modify Plan</span>
            </Button>

            <Button
              variant="ghost"
              size="md"
              className="w-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
              onClick={() => {
                updateDraft({});
                toast.success(`Dispatch plan draft ${draftCase.id} saved locally.`);
              }}
            >
              <Save size={15} aria-hidden="true" />
              <span>Save as Draft</span>
            </Button>
          </div>
        </div>
      </div>

      <div>
        <Button variant="secondary" size="md" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back</span>
        </Button>
      </div>

      <DispatchConfirmationDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDispatch}
        draftCase={draftCase}
        ambulance={selectedAmbulance}
        hospital={hospital}
        selectedRoute={selectedRoute}
        submitting={submitting}
      />
    </div>
  );
}
