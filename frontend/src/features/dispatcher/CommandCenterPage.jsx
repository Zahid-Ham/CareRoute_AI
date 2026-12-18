import { Suspense, lazy } from 'react';
import { DispatcherLayout } from '../../layouts/DispatcherLayout.jsx';
import { Skeleton } from '../../components/ui/Skeleton.jsx';
import { KpiGrid } from './KpiGrid.jsx';
import { ActiveEmergenciesPanel } from './ActiveEmergenciesPanel.jsx';
import { HospitalReadinessPanel } from './HospitalReadinessPanel.jsx';
import { CaseTimeline } from './CaseTimeline.jsx';

const EmergencyMap = lazy(() =>
  import('./EmergencyMap.jsx').then((mod) => ({ default: mod.EmergencyMap }))
);

export function CommandCenterPage() {
  return (
    <DispatcherLayout>
      <KpiGrid />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <Suspense
            fallback={
              <div className="h-[420px] sm:h-[480px] xl:h-[520px] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-full w-full" />
              </div>
            }
          >
            <EmergencyMap />
          </Suspense>
        </div>

        <div className="xl:col-span-4 space-y-5">
          <ActiveEmergenciesPanel />
          <HospitalReadinessPanel />
        </div>
      </div>

      <CaseTimeline />
    </DispatcherLayout>
  );
}
