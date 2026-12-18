import { DispatcherLayout } from '../../layouts/DispatcherLayout.jsx';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { EmergencyIntakeWizard } from './EmergencyIntakeWizard.jsx';

export function NewEmergencyPage() {
  const { draftCase } = useSimulation();
  const step = draftCase?.step || 1;

  const title =
    step === 4
      ? 'CARE Intelligence Engine'
      : step === 5
        ? 'Confirm & Assign Dispatch'
        : 'Report New Emergency';

  const subtitle =
    step === 4
      ? 'Simulated rule-based hospital recommendation based on severity, capabilities, readiness and time to care'
      : step === 5
        ? 'Review the complete plan, confirm hospital and ambulance assignment, and dispatch the emergency'
        : 'Capture simulated emergency details, assess severity and stage an ambulance';

  return (
    <DispatcherLayout title={title} subtitle={subtitle}>
      <EmergencyIntakeWizard />
    </DispatcherLayout>
  );
}
