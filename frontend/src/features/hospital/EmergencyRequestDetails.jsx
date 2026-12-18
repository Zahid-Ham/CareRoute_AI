import { lazy, Suspense, useState } from 'react';
import {
  Ambulance,
  CheckCircle2,
  ClipboardList,
  Clock,
  Map as MapIcon,
  MessageSquare,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Modal } from '../../components/ui/Modal.jsx';
import {
  buildPreparationChecklist,
  RESOURCE_LABELS,
  getRequiredResourcesForCase,
} from './capacityCommitmentService.js';

const RouteDispatchMap = lazy(() =>
  import('../dispatch/RouteDispatchMap.jsx').then((m) => ({ default: m.RouteDispatchMap }))
);

export function EmergencyRequestDetails({
  request,
  emergencyCase,
  hospital,
  ambulance,
  onDispatcherReply,
}) {
  const [subTab, setSubTab] = useState('clinical');
  const [mapOpen, setMapOpen] = useState(false);
  const [replyText, setReplyText] = useState('');

  if (!request || !emergencyCase) {
    return (
      <section className="flex min-h-[380px] items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-center">
        <div>
          <p className="text-sm font-bold text-[var(--color-text)]">No Request Selected</p>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Select an incoming emergency request from the queue to inspect clinical and dispatch
            details.
          </p>
        </div>
      </section>
    );
  }

  const isCritical = emergencyCase.severity === 'Critical';
  const patient = emergencyCase.patient || {};
  const previewChecklist =
    request.prepChecklist?.length > 0
      ? request.prepChecklist
      : buildPreparationChecklist(emergencyCase, hospital?.name);
  const requiredResources = getRequiredResourcesForCase(emergencyCase);

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onDispatcherReply?.(request.id, replyText);
    setReplyText('');
  };

  return (
    <section className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
        <div>
          <h2 className="text-base font-bold text-[var(--color-text)]">
            Request Details – Case #{emergencyCase.id}
          </h2>
          <p className="text-xs text-[var(--color-text-secondary)]">
            {emergencyCase.title} • Simulated patient &amp; dispatch summary
          </p>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
            isCritical
              ? 'bg-[var(--color-critical)] text-white'
              : 'bg-[var(--color-warning)] text-white'
          }`}
        >
          {emergencyCase.severity}
        </span>
      </div>

      {/* Sub-tabs */}
      <div className="mt-3 flex flex-wrap gap-2">
        {[
          { id: 'clinical', label: 'Clinical & Dispatch' },
          { id: 'requirements', label: 'Requirements' },
          { id: 'timeline', label: 'Timeline' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`rounded-[var(--radius-md)] px-3 py-1.5 text-xs font-semibold transition ${
              subTab === t.id
                ? 'bg-[#0F766E] text-white'
                : 'border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/50 text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'clinical' && (
        <div className="mt-4 space-y-4">
          {/* Patient Summary */}
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/30 p-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[var(--color-text)]">
              <User size={14} className="text-[var(--color-primary)]" aria-hidden="true" />
              <span>Patient Summary</span>
            </div>
            <dl className="grid grid-cols-1 gap-y-1.5 text-xs sm:grid-cols-3">
              <dt className="text-[var(--color-text-secondary)]">Age / Gender</dt>
              <dd className="font-semibold text-[var(--color-text)] sm:col-span-2">
                {patient.age ? `${patient.age} years` : '—'} / {patient.gender || '—'}
              </dd>
              <dt className="text-[var(--color-text-secondary)]">Consciousness</dt>
              <dd className="font-semibold text-[var(--color-text)] sm:col-span-2">
                {patient.consciousness || 'Conscious'}
              </dd>
              <dt className="text-[var(--color-text-secondary)]">Primary Symptoms</dt>
              <dd className="font-semibold text-[var(--color-text)] sm:col-span-2">
                {patient.symptoms || emergencyCase.summary}
              </dd>
              <dt className="text-[var(--color-text-secondary)]">Severity</dt>
              <dd className="sm:col-span-2">
                <span
                  className={`inline-block rounded px-2 py-0.5 text-[11px] font-bold ${
                    isCritical
                      ? 'bg-[var(--color-critical)] text-white'
                      : 'bg-[var(--color-warning)] text-white'
                  }`}
                >
                  {emergencyCase.severity}
                </span>
              </dd>
            </dl>
          </div>

          {/* Dispatch & Route */}
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/30 p-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[var(--color-text)]">
              <Ambulance size={14} className="text-[var(--color-primary)]" aria-hidden="true" />
              <span>Dispatch &amp; Route</span>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <dl className="grid grid-cols-1 gap-y-1.5 text-xs sm:grid-cols-2 sm:gap-x-6">
                <div>
                  <dt className="text-[var(--color-text-secondary)]">Assigned Ambulance</dt>
                  <dd className="font-semibold text-[var(--color-text)]">
                    {request.ambulanceId}{' '}
                    {ambulance?.equipment?.length ? `(${ambulance.equipment[0]} Equipped)` : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-secondary)]">Incident Location</dt>
                  <dd className="font-semibold text-[var(--color-text)]">
                    {emergencyCase.locationLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-secondary)]">ETA to Hospital</dt>
                  <dd className="font-semibold text-[var(--color-primary)]">
                    {emergencyCase.etaMinutes} min
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-secondary)]">Route Distance</dt>
                  <dd className="font-semibold text-[var(--color-text)]">
                    {emergencyCase.distanceKm} km
                  </dd>
                </div>
              </dl>

              <Button
                variant="secondary"
                size="sm"
                leftIcon={<MapIcon size={14} aria-hidden="true" />}
                onClick={() => setMapOpen(true)}
              >
                View Route on Map
              </Button>
            </div>
          </div>

          {/* Recommended Preparation */}
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/30 p-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[var(--color-text)]">
              <ClipboardList size={14} className="text-[var(--color-primary)]" aria-hidden="true" />
              <span>Recommended Preparation (Operational Preview)</span>
            </div>
            <ul className="space-y-1.5">
              {previewChecklist.slice(0, 4).map((task) => (
                <li
                  key={task.id}
                  className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]"
                >
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <span>{task.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {subTab === 'requirements' && (
        <div className="mt-4 space-y-3">
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/30 p-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[var(--color-text)]">
              <ShieldCheck size={14} className="text-[var(--color-primary)]" aria-hidden="true" />
              <span>Required Clinical Capabilities</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(emergencyCase.requiredCapabilities || ['Emergency Care']).map((cap) => (
                <span
                  key={cap}
                  className="rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-primary)]"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/30 p-3">
            <p className="mb-2 text-xs font-bold text-[var(--color-text)]">
              Simulated Resource Commitment on Acceptance
            </p>
            <ul className="space-y-1 text-xs text-[var(--color-text-secondary)]">
              {Object.entries(requiredResources).map(([key, qty]) => (
                <li key={key} className="flex items-center justify-between">
                  <span>{RESOURCE_LABELS[key] || key}</span>
                  <span className="font-semibold text-[var(--color-text)]">{qty} unit</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {subTab === 'timeline' && (
        <div className="mt-4 space-y-2">
          {(emergencyCase.timeline || []).map((item, idx) => (
            <div
              key={`${item.stage}-${idx}`}
              className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-2 text-xs"
            >
              <span className="inline-flex items-center gap-2 font-semibold text-[var(--color-text)]">
                <Clock
                  size={13}
                  className={
                    item.completed
                      ? 'text-[var(--color-success)]'
                      : 'text-[var(--color-text-muted)]'
                  }
                  aria-hidden="true"
                />
                {item.stage}
              </span>
              <span className="text-[var(--color-text-secondary)]">{item.time}</span>
            </div>
          ))}
        </div>
      )}

      {/* Communication / Info Request History */}
      {request.communicationHistory?.length > 0 && (
        <div className="mt-4 rounded-[var(--radius-md)] border border-[var(--color-warning)]/30 bg-[var(--color-warning-soft)]/30 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-text)]">
              <MessageSquare size={13} aria-hidden="true" />
              Dispatcher Communication ({request.infoRequestStatus || 'Active'})
            </span>
          </div>
          <div className="space-y-1.5 max-h-36 overflow-y-auto">
            {request.communicationHistory.map((msg) => (
              <div
                key={msg.id}
                className="rounded-[var(--radius-sm)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs"
              >
                <span className="font-bold text-[var(--color-primary)]">{msg.sender}: </span>
                <span className="text-[var(--color-text)]">{msg.text}</span>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendReply} className="mt-2 flex gap-2">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Simulate dispatcher reply..."
              className="flex-1 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-xs text-[var(--color-text)]"
            />
            <Button type="submit" size="sm" leftIcon={<Send size={12} aria-hidden="true" />}>
              Reply
            </Button>
          </form>
        </div>
      )}

      <Modal
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        title={`Simulated Route — Case #${emergencyCase.id} to ${hospital?.name || 'Hospital'}`}
      >
        <div className="space-y-3">
          <Suspense
            fallback={
              <div className="flex h-72 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)]">
                Loading route map...
              </div>
            }
          >
            <RouteDispatchMap
              incidentCoords={emergencyCase.coordinates}
              ambulanceCoords={ambulance?.coordinates || emergencyCase.coordinates}
              hospital={hospital}
              routes={[
                {
                  id: 'route-active',
                  name: 'Active Dispatch Route',
                  coordinates: emergencyCase.routeCoords || [
                    emergencyCase.coordinates,
                    hospital?.coordinates || emergencyCase.coordinates,
                  ],
                },
              ]}
              selectedRouteId="route-active"
            />
          </Suspense>
          <p className="text-xs text-[var(--color-text-muted)]">
            Simulated Mumbai/MMR corridor for demonstration only. ETA: {emergencyCase.etaMinutes}{' '}
            min • Distance: {emergencyCase.distanceKm} km.
          </p>
        </div>
      </Modal>
    </section>
  );
}
