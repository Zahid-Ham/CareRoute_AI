import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, BarChart3, BedDouble, CheckSquare, Mail, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { DispatcherLayout } from '../../layouts/DispatcherLayout.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { HospitalSelector } from './HospitalSelector.jsx';
import { IncomingRequestQueue } from './IncomingRequestQueue.jsx';
import { EmergencyRequestDetails } from './EmergencyRequestDetails.jsx';
import { HospitalResponsePanel } from './HospitalResponsePanel.jsx';
import { HospitalDeclineDialog } from './HospitalDeclineDialog.jsx';
import { InformationRequestDialog } from './InformationRequestDialog.jsx';
import { ActivePatientsPanel } from './ActivePatientsPanel.jsx';
import { PreparedPatientsPanel } from './PreparedPatientsPanel.jsx';
import { HospitalReadinessPanel } from './HospitalReadinessPanel.jsx';

export function HospitalCoordinationPage() {
  const navigate = useNavigate();
  const {
    hospitals,
    ambulances,
    cases,
    coordinationRequests,
    reservations,
    activeRole,
    selectedHospitalViewId,
    setSelectedHospitalViewId,
    acceptAndPrepareRequest,
    declineHospitalRequest,
    requestMoreInfoFromDispatcher,
    respondToInfoRequest,
    togglePreparationTask,
    adjustHospitalSimulation,
    reEvaluateDeclinedCase,
  } = useSimulation();

  const [activeTab, setActiveTab] = useState('incoming');
  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [declineOpen, setDeclineOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const selectedHospital = useMemo(
    () => hospitals.find((h) => h.id === selectedHospitalViewId) || hospitals[0],
    [hospitals, selectedHospitalViewId]
  );

  const pendingCountsByHospital = useMemo(() => {
    const counts = {};
    for (const r of coordinationRequests) {
      if (r.status === 'Pending') {
        counts[r.hospitalId] = (counts[r.hospitalId] || 0) + 1;
      }
    }
    return counts;
  }, [coordinationRequests]);

  const hospitalRequests = useMemo(
    () => coordinationRequests.filter((r) => r.hospitalId === selectedHospital?.id),
    [coordinationRequests, selectedHospital]
  );

  const incomingRequests = useMemo(
    () => hospitalRequests.filter((r) => r.status === 'Pending'),
    [hospitalRequests]
  );

  const activePatients = useMemo(
    () => hospitalRequests.filter((r) => r.status === 'Accepted'),
    [hospitalRequests]
  );

  const preparedPatients = useMemo(
    () => hospitalRequests.filter((r) => r.status === 'Prepared'),
    [hospitalRequests]
  );

  const declinedCasesRequiringReassessment = useMemo(
    () => cases.filter((c) => c.requiresDestinationReassessment),
    [cases]
  );

  const activeRequest = useMemo(
    () => incomingRequests.find((r) => r.id === selectedRequestId) || incomingRequests[0] || null,
    [incomingRequests, selectedRequestId]
  );

  const activeCase = useMemo(
    () => (activeRequest ? cases.find((c) => c.id === activeRequest.caseId) || null : null),
    [activeRequest, cases]
  );

  const activeAmbulance = useMemo(
    () =>
      activeRequest ? ambulances.find((a) => a.id === activeRequest.ambulanceId) || null : null,
    [activeRequest, ambulances]
  );

  const handleAccept = () => {
    if (!activeRequest) return;
    const result = acceptAndPrepareRequest(activeRequest.id);
    if (!result.ok) {
      toast.error(result.error || 'Could not accept request.');
      return;
    }
    toast.success(
      `Case #${activeRequest.caseId} accepted by ${selectedHospital.name}. Capacity reserved (simulated).`
    );
    setActiveTab('active');
  };

  const handleConfirmDecline = (reason) => {
    if (!activeRequest) return;
    const result = declineHospitalRequest(activeRequest.id, reason);
    setDeclineOpen(false);
    if (!result.ok) {
      toast.error(result.error || 'Could not decline request.');
      return;
    }
    toast.warning(
      `Case #${activeRequest.caseId} declined. Dispatcher notified for CARE Engine reassessment.`
    );
  };

  const handleInfoSubmit = (message) => {
    if (!activeRequest) return;
    requestMoreInfoFromDispatcher(activeRequest.id, message);
    toast.info(`Information request sent to dispatcher for Case #${activeRequest.caseId}.`);
  };

  const handleReEvaluate = (caseId) => {
    reEvaluateDeclinedCase(caseId);
    navigate('/app/new-emergency');
  };

  const tabs = [
    { id: 'incoming', label: `Incoming Requests (${incomingRequests.length})`, icon: Mail },
    { id: 'active', label: `Active Patients (${activePatients.length})`, icon: BedDouble },
    { id: 'prepared', label: `Prepared (${preparedPatients.length})`, icon: CheckSquare },
    { id: 'readiness', label: 'Hospital Readiness', icon: BarChart3 },
  ];

  return (
    <DispatcherLayout
      title="Hospital Coordination & Acceptance"
      subtitle="Manage incoming emergency requests, confirm simulated capacity and prepare for patient arrival."
    >
      <div className="space-y-4">
        <HospitalSelector
          hospitals={hospitals}
          selectedHospitalId={selectedHospital?.id}
          onSelectHospital={(id) => {
            setSelectedHospitalViewId(id);
            setSelectedRequestId(null);
          }}
          pendingCounts={pendingCountsByHospital}
          activeRole={activeRole}
        />

        {/* Declined Case Reassessment Banner */}
        {declinedCasesRequiringReassessment.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-critical)]/40 bg-[var(--color-critical-soft)]/40 px-4 py-3">
            <div className="flex items-center gap-2.5 text-xs text-[var(--color-text)]">
              <AlertTriangle
                size={16}
                className="shrink-0 text-[var(--color-critical)]"
                aria-hidden="true"
              />
              <span>
                <strong>Destination Reassessment Required:</strong>{' '}
                {declinedCasesRequiringReassessment.map((c) => c.id).join(', ')} declined by
                receiving hospital. Ambulance destination awaits dispatcher approval.
              </span>
            </div>
            <Button
              size="sm"
              leftIcon={<RefreshCw size={13} aria-hidden="true" />}
              onClick={() => handleReEvaluate(declinedCasesRequiringReassessment[0].id)}
            >
              Re-evaluate Hospitals
            </Button>
          </div>
        )}

        {/* 4 Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Hospital coordination sections"
          className="grid grid-cols-2 gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 sm:grid-cols-4"
        >
          {tabs.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] px-3 py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#0F766E] text-white shadow-xs'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] hover:text-[var(--color-text)]'
                }`}
              >
                <Icon size={15} aria-hidden="true" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        {activeTab === 'incoming' && (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="xl:col-span-4">
              <IncomingRequestQueue
                requests={incomingRequests}
                cases={cases}
                selectedRequestId={activeRequest?.id}
                onSelectRequest={setSelectedRequestId}
              />
            </div>

            <div className="xl:col-span-5">
              <EmergencyRequestDetails
                request={activeRequest}
                emergencyCase={activeCase}
                hospital={selectedHospital}
                ambulance={activeAmbulance}
                onDispatcherReply={respondToInfoRequest}
              />
            </div>

            <div className="xl:col-span-3">
              <HospitalResponsePanel
                hospital={selectedHospital}
                request={activeRequest}
                emergencyCase={activeCase}
                reservations={reservations}
                onAccept={handleAccept}
                onOpenDecline={() => setDeclineOpen(true)}
                onOpenInfoRequest={() => setInfoOpen(true)}
              />
            </div>
          </div>
        )}

        {activeTab === 'active' && (
          <ActivePatientsPanel
            requests={activePatients}
            cases={cases}
            reservations={reservations}
            onToggleTask={togglePreparationTask}
          />
        )}

        {activeTab === 'prepared' && (
          <PreparedPatientsPanel
            requests={preparedPatients}
            cases={cases}
            reservations={reservations}
          />
        )}

        {activeTab === 'readiness' && (
          <HospitalReadinessPanel
            hospital={selectedHospital}
            reservations={reservations}
            onAdjustHospital={adjustHospitalSimulation}
          />
        )}
      </div>

      <HospitalDeclineDialog
        isOpen={declineOpen}
        onClose={() => setDeclineOpen(false)}
        onConfirmDecline={handleConfirmDecline}
        caseId={activeCase?.id}
        hospitalName={selectedHospital?.name}
      />

      <InformationRequestDialog
        isOpen={infoOpen}
        onClose={() => setInfoOpen(false)}
        onSubmit={handleInfoSubmit}
        caseId={activeCase?.id}
      />
    </DispatcherLayout>
  );
}
