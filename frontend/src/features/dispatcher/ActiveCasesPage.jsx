import { DispatcherLayout } from '../../layouts/DispatcherLayout.jsx';
import { ActiveCasesList } from './ActiveCasesList.jsx';

export function ActiveCasesPage() {
  return (
    <DispatcherLayout
      title="Active Emergency Cases"
      subtitle="Monitor simulated active dispatches, routes, and pending hospital coordination"
    >
      <ActiveCasesList />
    </DispatcherLayout>
  );
}
