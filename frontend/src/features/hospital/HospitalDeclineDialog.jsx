import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Modal } from '../../components/ui/Modal.jsx';

const DECLINE_REASONS = [
  'Required capacity unavailable',
  'Required specialist unavailable',
  'Equipment unavailable',
  'Temporary operational disruption',
  'Other reason',
];

export function HospitalDeclineDialog({ isOpen, onClose, onConfirmDecline, caseId, hospitalName }) {
  const [selectedReason, setSelectedReason] = useState(DECLINE_REASONS[0]);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalReason =
      selectedReason === 'Other reason' && notes.trim()
        ? notes.trim()
        : notes.trim()
          ? `${selectedReason} — ${notes.trim()}`
          : selectedReason;
    onConfirmDecline(finalReason);
    setNotes('');
  };

  return (
    <Modal open={isOpen} onClose={onClose} title={`Decline Request — Case #${caseId}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--color-critical)]/30 bg-[var(--color-critical-soft)]/50 p-3 text-xs text-[var(--color-text)]">
          <AlertTriangle
            size={16}
            className="mt-0.5 shrink-0 text-[var(--color-critical)]"
            aria-hidden="true"
          />
          <p>
            Declining will notify the dispatcher, release any temporary reservation at{' '}
            <strong>{hospitalName}</strong>, and flag Case #{caseId} for CARE Engine destination
            reassessment.
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold text-[var(--color-text)]">
            Reason for Declining *
          </label>
          {DECLINE_REASONS.map((reason) => (
            <label
              key={reason}
              className={`flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-md)] border px-3 py-2 text-xs transition ${
                selectedReason === reason
                  ? 'border-[var(--color-critical)] bg-[var(--color-critical-soft)]/30 font-semibold text-[var(--color-text)]'
                  : 'border-[var(--color-border)] text-[var(--color-text-secondary)]'
              }`}
            >
              <input
                type="radio"
                name="decline-reason"
                value={reason}
                checked={selectedReason === reason}
                onChange={() => setSelectedReason(reason)}
              />
              <span>{reason}</span>
            </label>
          ))}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--color-text)]">
            Additional Coordinator Notes (Optional)
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Cath lab maintenance until 04:00 PM..."
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs text-[var(--color-text)]"
          />
        </div>

        <div className="flex justify-end gap-2 border-t border-[var(--color-border)] pt-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="danger">
            Confirm Decline
          </Button>
        </div>
      </form>
    </Modal>
  );
}
