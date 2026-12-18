import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Modal } from '../../components/ui/Modal.jsx';

export function InformationRequestDialog({ isOpen, onClose, onSubmit, caseId }) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSubmit(message.trim());
    setMessage('');
    onClose();
  };

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title={`Request More Information — Case #${caseId}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/50 p-3 text-xs text-[var(--color-text-secondary)]">
          <MessageSquare
            size={15}
            className="mt-0.5 shrink-0 text-[var(--color-primary)]"
            aria-hidden="true"
          />
          <p>
            Send a simulated coordination question to the dispatcher. It will appear in the
            dispatcher notification panel and case communication thread.
          </p>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[var(--color-text)]">
            Question for Dispatcher *
          </label>
          <textarea
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g., Please confirm 12-lead ECG availability and patient blood pressure trend."
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs text-[var(--color-text)]"
          />
        </div>

        <div className="flex justify-end gap-2 border-t border-[var(--color-border)] pt-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={!message.trim()}>
            Send Request
          </Button>
        </div>
      </form>
    </Modal>
  );
}
