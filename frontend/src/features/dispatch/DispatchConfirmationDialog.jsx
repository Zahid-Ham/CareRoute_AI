import { Button } from '../../components/ui/Button.jsx';
import { Modal } from '../../components/ui/Modal.jsx';

export function DispatchConfirmationDialog({
  open,
  onClose,
  onConfirm,
  draftCase,
  ambulance,
  hospital,
  selectedRoute,
  submitting,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Confirm Emergency Dispatch (Simulation)"
      description="Review the assigned ambulance, receiving hospital, and simulated route before activating this emergency case."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={submitting}>
            Review Plan
          </Button>
          <Button variant="primary" onClick={onConfirm} loading={submitting}>
            Confirm Dispatch
          </Button>
        </>
      }
    >
      <dl className="space-y-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5 text-[length:var(--text-small)]">
        <div className="flex justify-between gap-2">
          <dt className="text-[var(--color-text-muted)]">Case ID</dt>
          <dd className="font-bold text-[var(--color-text)]">{draftCase?.id}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-[var(--color-text-muted)]">Ambulance</dt>
          <dd className="font-semibold text-[var(--color-text)]">{ambulance?.label}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-[var(--color-text-muted)]">Hospital (Pending Acceptance)</dt>
          <dd className="font-semibold text-[var(--color-text)]">{hospital?.name}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-[var(--color-text-muted)]">Selected Route</dt>
          <dd className="font-medium text-[var(--color-text)]">
            {selectedRoute?.name} ({selectedRoute?.distanceKm} km · ≈{' '}
            {selectedRoute?.totalTimeToCareMin} min)
          </dd>
        </div>
      </dl>
    </Modal>
  );
}
