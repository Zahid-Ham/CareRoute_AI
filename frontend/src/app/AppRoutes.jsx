import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { env } from '../config/env.js';
import { FoundationPage } from './FoundationPage.jsx';
import { LandingPage } from '../features/landing/LandingPage.jsx';
import { UpcomingSliceNotice } from '../features/landing/UpcomingSliceNotice.jsx';
import { SimulationProvider } from '../features/simulation/SimulationContext.jsx';
import { CommandCenterPage } from '../features/dispatcher/CommandCenterPage.jsx';
import { NewEmergencyPage } from '../features/intake/NewEmergencyPage.jsx';
import { AppSectionPlaceholder } from '../features/dispatcher/AppSectionPlaceholder.jsx';

function DispatcherShellRoutes() {
  return (
    <SimulationProvider>
      <Outlet />
    </SimulationProvider>
  );
}

export function AppRoutes() {
  const isDevEnvironment = env.appMode !== 'production';

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/login"
        element={
          <UpcomingSliceNotice
            title="Role-Based Sign In (Coming Next)"
            description="Authentication and role-protected dispatcher, ambulance crew, and hospital interfaces will be implemented in the upcoming authentication slice."
          />
        }
      />
      <Route path="/demo" element={<Navigate to="/app/command-center" replace />} />

      <Route path="/app" element={<DispatcherShellRoutes />}>
        <Route index element={<Navigate to="/app/command-center" replace />} />
        <Route path="command-center" element={<CommandCenterPage />} />
        <Route path="new-emergency" element={<NewEmergencyPage />} />
        <Route
          path="active-cases"
          element={
            <AppSectionPlaceholder
              title="Active Emergency Cases"
              description="Full case list, status transitions, commitment tracking, and handover controls will be implemented in upcoming frames."
            />
          }
        />
        <Route
          path="hospitals"
          element={
            <AppSectionPlaceholder
              title="Partner Hospitals & Readiness"
              description="Detailed hospital capabilities, simulated readiness scores, and resource release estimates will be implemented in upcoming frames."
            />
          }
        />
        <Route
          path="ambulances"
          element={
            <AppSectionPlaceholder
              title="Ambulance Fleet"
              description="Fleet status, crew assignments, and simulated route telemetry will be implemented in upcoming frames."
            />
          }
        />
        <Route
          path="digital-twin"
          element={
            <AppSectionPlaceholder
              title="Emergency Digital Twin"
              description="Reproducible Mumbai scenarios, disruption injection, and baseline comparisons will be implemented in upcoming frames."
            />
          }
        />
        <Route
          path="analytics"
          element={
            <AppSectionPlaceholder
              title="Operations Analytics"
              description="Simulated time-to-treatment comparisons and audit trail metrics will be implemented in upcoming frames."
            />
          }
        />
        <Route
          path="how-it-works"
          element={
            <AppSectionPlaceholder
              title="How CareRoute AI Works"
              description="Interactive CARE Engine reference and workflow guide inside the dispatcher workspace."
            />
          }
        />
        <Route
          path="settings"
          element={
            <AppSectionPlaceholder
              title="Simulation & System Settings"
              description="Simulation speed, theme preferences, and demo reset controls will be implemented in upcoming frames."
            />
          }
        />
      </Route>

      {isDevEnvironment && <Route path="/__dev/foundation" element={<FoundationPage />} />}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
