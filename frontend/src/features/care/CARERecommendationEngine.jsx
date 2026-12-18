import { Suspense, lazy, useState } from 'react';
import { ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Skeleton } from '../../components/ui/Skeleton.jsx';
import { RecommendationCaseSummary } from './RecommendationCaseSummary.jsx';
import { HospitalRankingList } from './HospitalRankingList.jsx';
import { ExcludedHospitalsPanel } from './ExcludedHospitalsPanel.jsx';
import { RecommendationExplanation } from './RecommendationExplanation.jsx';
import { TimeToCareChart } from './TimeToCareChart.jsx';
import { RecommendationCriteriaDialog } from './RecommendationCriteriaDialog.jsx';

const RouteComparisonMap = lazy(() =>
  import('./RouteComparisonMap.jsx').then((mod) => ({ default: mod.RouteComparisonMap }))
);

export function CARERecommendationEngine({ onBack, onConfirmStep }) {
  const {
    draftCase,
    updateDraft,
    ambulances,
    recommendationCriteria,
    setRecommendationCriteria,
    resetRecommendationCriteria,
    recommendationResult,
    activeDraftHospitalId,
  } = useSimulation();

  const [criteriaOpen, setCriteriaOpen] = useState(false);

  const selectedAmbulance = ambulances.find((a) => a.id === draftCase.selectedAmbulanceId);
  const activeCandidate =
    recommendationResult.eligible.find((c) => c.hospital.id === activeDraftHospitalId) || null;
  const isRecommended = activeDraftHospitalId === recommendationResult.recommendedHospitalId;

  const handleSelectHospital = (hospitalId) => {
    updateDraft({ selectedHospitalId: hospitalId });
  };

  return (
    <div className="space-y-5">
      <RecommendationCaseSummary
        draftCase={draftCase}
        selectedAmbulance={selectedAmbulance}
        activeCandidate={activeCandidate}
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Left Column: Ranked Hospitals & Excluded Hospitals */}
        <div className="xl:col-span-6 space-y-4">
          <HospitalRankingList
            eligible={recommendationResult.eligible}
            recommendedHospitalId={recommendationResult.recommendedHospitalId}
            selectedHospitalId={activeDraftHospitalId}
            onSelectHospital={handleSelectHospital}
            onEscalate={() =>
              toast.warning(
                'Escalated to dispatcher supervisor review (simulated — no eligible hospital).'
              )
            }
          />
          <ExcludedHospitalsPanel excluded={recommendationResult.excluded} />
        </div>

        {/* Right Column: Route Map, Explanation & Time-to-Care Chart */}
        <div className="xl:col-span-6 space-y-4">
          <Suspense
            fallback={
              <div className="h-64 sm:h-72 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 space-y-3">
                <Skeleton className="h-6 w-44" />
                <Skeleton className="h-48 w-full" />
              </div>
            }
          >
            <RouteComparisonMap
              incidentLocation={draftCase.location}
              selectedAmbulance={selectedAmbulance}
              eligible={recommendationResult.eligible}
              selectedHospitalId={activeDraftHospitalId}
              onSelectHospital={handleSelectHospital}
            />
          </Suspense>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <RecommendationExplanation
              candidate={activeCandidate}
              isRecommended={isRecommended}
              manualOverrideReason={draftCase.manualOverrideReason || ''}
              onOverrideReasonChange={(manualOverrideReason) =>
                updateDraft({ manualOverrideReason })
              }
            />
            <TimeToCareChart
              eligible={recommendationResult.eligible}
              selectedHospitalId={activeDraftHospitalId}
              nearestBaselineMin={recommendationResult.nearestBaselineMin}
            />
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 sm:px-5 shadow-[var(--shadow-sm)]">
        <Button variant="secondary" size="md" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back</span>
        </Button>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="secondary" size="md" onClick={() => setCriteriaOpen(true)}>
            <RefreshCw size={15} aria-hidden="true" />
            <span>Re-run with Different Criteria</span>
          </Button>

          <Button
            variant="primary"
            size="md"
            disabled={!activeCandidate}
            onClick={() => {
              updateDraft({ selectedHospitalId: activeDraftHospitalId });
              onConfirmStep?.();
            }}
          >
            <span>Confirm Hospital &amp; Dispatch</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>

      <RecommendationCriteriaDialog
        open={criteriaOpen}
        onClose={() => setCriteriaOpen(false)}
        criteria={recommendationCriteria}
        onApply={(next) => {
          setRecommendationCriteria(next);
          toast.success('CARE recommendations recalculated with updated criteria.');
        }}
        onReset={() => {
          resetRecommendationCriteria();
          toast.info('CARE criteria reset to prototype defaults.');
        }}
      />
    </div>
  );
}
