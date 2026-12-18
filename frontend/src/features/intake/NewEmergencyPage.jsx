import { DispatcherLayout } from '../../layouts/DispatcherLayout.jsx';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { EmergencyIntakeWizard } from './EmergencyIntakeWizard.jsx';

export function NewEmergencyPage() {
  const { draftCase } = useSimulation();
  const isCareStep = draftCase?.step === 4;

  return (
    <DispatcherLayout
      title={isCareStep ? 'CARE Intelligence Engine' : 'Report New Emergency'}
      subtitle={
        isCareStep
          ? 'Simulated rule-based hospital recommendation based on severity, capabilities, readiness and time to care'
          : 'Capture simulated emergency details, assess severity and stage an ambulance'
      }
    >
      <EmergencyIntakeWizard />
    </DispatcherLayout>
  );
}
