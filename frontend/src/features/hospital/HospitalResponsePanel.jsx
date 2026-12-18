import { useState } from 'react';
import { Building2, Check, Info, MessageSquare, X } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Modal } from '../../components/ui/Modal.jsx';
import { HospitalCapacityGrid } from './HospitalCapacityGrid.jsx';
import { RESOURCE_LABELS, validateHospitalAcceptance } from './capacityCommitmentService.js';

export function HospitalResponsePanel({
  hospital,
  request,
  emergencyCase,
  reservations,
  onAccept,
  onOpenDecline,
  onOpenInfoRequest,
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!hospital) return null;

  const validation =
    request && emergencyCase
      ? validateHospitalAcceptance(hospital, emergencyCase, reservations)
      : { valid: false, errors: ['Select a pending request to respond.'], requiredResources: {} };

  return (
    <section className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs space-y-4">
      <div>
        <h2 className="text-sm font-bold text-[var(--color-text)]">Hospital Response</h2>
        <p className="text-xs text-[var(--color-text-secondary)]">
          Confirm capacity and accept or decline the request.
        </p>
      </div>

      {/* Hospital Card */}
      <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/30 p-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[#1D4ED8] text-white">
            <Building2 size={18} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[var(--color-text)]">{hospital.name}</p>
            <p className="truncate text-[11px] text-[var(--color-text-secondary)]">
              {hospital.area} • 24×7 Emergency
            </p>
          </div>
        </div>
        <div className="rounded-[var(--radius-md)] bg-[var(--color-success-soft)] px-2.5 py-1 text-center">
          <p className="text-sm font-bold text-[var(--color-success)]">
            {hospital.readinessScore}%
          </p>
          <p className="text-[10px] font-semibold text-[var(--color-success)]">Readiness</p>
        </div>
      </div>

      {/* Capacity Grid */}
      <div>
        <p className="mb-2 text-xs font-bold text-[var(--color-text)]">
          Real-time Capacity (Simulated)
        </p>
        <HospitalCapacityGrid resources={hospital.resources} />
      </div>

      {/* Validation Warning if insufficient */}
      {request && !validation.valid && (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-critical)]/30 bg-[var(--color-critical-soft)]/40 p-2.5 text-xs text-[var(--color-critical)]">
          {validation.errors.map((err) => (
            <p key={err}>{err}</p>
          ))}
        </div>
      )}

      {/* Response Actions */}
      <div className="space-y-2 pt-1">
        <p className="text-xs font-bold text-[var(--color-text)]">Response Action</p>

        <Button
          fullWidth
          disabled={!request || !validation.valid}
          leftIcon={<Check size={16} aria-hidden="true" />}
          onClick={() => setConfirmOpen(true)}
        >
          Accept &amp; Prepare
        </Button>

        <Button
          fullWidth
          variant="secondary"
          disabled={!request}
          leftIcon={<X size={16} className="text-[var(--color-critical)]" aria-hidden="true" />}
          onClick={onOpenDecline}
        >
          Decline Request
        </Button>

        <Button
          fullWidth
          variant="secondary"
          disabled={!request}
          leftIcon={<MessageSquare size={15} aria-hidden="true" />}
          onClick={onOpenInfoRequest}
        >
          Request More Information
        </Button>
      </div>

      <div className="flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/40 p-2.5 text-[11px] text-[var(--color-text-secondary)]">
        <Info
          size={14}
          className="mt-0.5 shrink-0 text-[var(--color-primary)]"
          aria-hidden="true"
        />
        <p>
          On acceptance, required hospital capacity is temporarily reserved for this case ID and the
          care team is notified (simulated).
        </p>
      </div>

      {/* Accept & Reserve Confirmation Dialog */}
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={`Confirm Acceptance — Case #${emergencyCase?.id || ''}`}
      >
        <div className="space-y-4">
          <p className="text-xs text-[var(--color-text-secondary)]">
            Accepting this request at <strong>{hospital.name}</strong> will reserve the following
            simulated resources for Case #{emergencyCase?.id}:
          </p>

          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/40 p-3">
            <ul className="space-y-1.5 text-xs">
              {Object.entries(validation.requiredResources).map(([key, qty]) => (
                <li key={key} className="flex items-center justify-between">
                  <span className="text-[var(--color-text-secondary)]">
                    {RESOURCE_LABELS[key] || key}
                  </span>
                  <span className="font-bold text-[var(--color-primary)]">Reserve {qty}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end gap-2 border-t border-[var(--color-border)] pt-3">
            <Button type="button" variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => {
                setConfirmOpen(false);
                onAccept();
              }}
            >
              Confirm Acceptance &amp; Reserve
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
