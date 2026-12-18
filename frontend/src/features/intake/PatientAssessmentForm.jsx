import { Check, ClipboardCheck, HeartPulse, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';

const CAPABILITY_OPTIONS = [
  'Cardiac Care',
  'Trauma Care',
  'ICU',
  'Stroke Care',
  'Emergency Surgery',
  'Respiratory Support',
];

export function PatientAssessmentForm({
  patient,
  requiredCapabilities = [],
  onPatientChange,
  onCapabilitiesChange,
  onLoadSample,
}) {
  const vitals = patient.vitals || {};

  const updateVital = (key, val) => {
    onPatientChange({
      vitals: {
        ...vitals,
        [key]: val,
      },
    });
  };

  const toggleCapability = (cap) => {
    const exists = requiredCapabilities.includes(cap);
    const next = exists
      ? requiredCapabilities.filter((c) => c !== cap)
      : [...requiredCapabilities, cap];
    onCapabilitiesChange(next);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-primary-soft)]/60 p-3.5">
        <div className="flex items-center gap-2.5">
          <HeartPulse
            size={18}
            aria-hidden="true"
            className="text-[var(--color-primary)] shrink-0"
          />
          <div>
            <p className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
              Simulated Patient Assessment
            </p>
            <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
              All vitals and clinical requirements are synthetic demonstration inputs.
            </p>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={onLoadSample}>
          <Sparkles size={14} aria-hidden="true" />
          <span>Load Sample Scenario</span>
        </Button>
      </div>

      {/* Optional Simulated Vital Signs */}
      <div className="space-y-3">
        <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
          Simulated Vital Signs (Optional)
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Heart Rate (bpm)"
            type="number"
            min={20}
            max={240}
            placeholder="e.g. 112"
            value={vitals.heartRate || ''}
            onChange={(e) => updateVital('heartRate', e.target.value)}
          />
          <Input
            label="Blood Pressure (mmHg)"
            type="text"
            placeholder="e.g. 158/94"
            value={vitals.bloodPressure || ''}
            onChange={(e) => updateVital('bloodPressure', e.target.value)}
          />
          <Input
            label="Oxygen Sat. SpO₂ (%)"
            type="number"
            min={40}
            max={100}
            placeholder="e.g. 93"
            value={vitals.spo2 || ''}
            onChange={(e) => updateVital('spo2', e.target.value)}
          />
          <Input
            label="Resp. Rate (/min)"
            type="number"
            min={4}
            max={60}
            placeholder="e.g. 22"
            value={vitals.respiratoryRate || ''}
            onChange={(e) => updateVital('respiratoryRate', e.target.value)}
          />
        </div>
      </div>

      {/* Condition & History */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Patient Condition (Simulated)"
          placeholder="e.g. Suspected acute coronary syndrome"
          value={patient.condition || ''}
          onChange={(e) => onPatientChange({ condition: e.target.value })}
        />
        <Input
          label="Relevant Medical History"
          placeholder="e.g. Hypertension, Type 2 diabetes"
          value={patient.medicalHistory || ''}
          onChange={(e) => onPatientChange({ medicalHistory: e.target.value })}
        />
      </div>

      {/* Required Medical Capabilities */}
      <div>
        <p className="text-[length:var(--text-small)] font-medium text-[var(--color-text)]">
          Required Medical Capabilities
        </p>
        <p className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
          Used as hard constraints by the CARE Engine in Step 04.
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {CAPABILITY_OPTIONS.map((cap) => {
            const active = requiredCapabilities.includes(cap);
            return (
              <button
                key={cap}
                type="button"
                aria-pressed={active}
                onClick={() => toggleCapability(cap)}
                className={`inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border px-3 py-2 text-[length:var(--text-caption)] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                    : 'border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)]'
                }`}
              >
                {active && <Check size={13} aria-hidden="true" />}
                <span>{cap}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dispatcher Notes */}
      <div>
        <label
          htmlFor="dispatcher-notes"
          className="text-[length:var(--text-small)] font-medium text-[var(--color-text)]"
        >
          Additional Dispatcher Notes
        </label>
        <textarea
          id="dispatcher-notes"
          rows={2}
          placeholder="e.g. Access via main gate, family briefed..."
          value={patient.notes || ''}
          onChange={(e) => onPatientChange({ notes: e.target.value })}
          className="mt-1.5 w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-2 text-[length:var(--text-body)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
        />
      </div>

      {/* Dynamic Assessment Summary */}
      <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/60 p-3.5">
        <div className="flex items-center gap-2 text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
          <ClipboardCheck size={16} aria-hidden="true" className="text-[var(--color-primary)]" />
          <span>Dynamic Assessment Summary</span>
        </div>
        <p className="mt-1.5 text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
          Vitals:{' '}
          {vitals.heartRate || vitals.bloodPressure || vitals.spo2 || vitals.respiratoryRate
            ? `HR ${vitals.heartRate || '—'} bpm · BP ${vitals.bloodPressure || '—'} · SpO₂ ${
                vitals.spo2 || '—'
              }% · RR ${vitals.respiratoryRate || '—'}/min`
            : 'No simulated vitals entered yet.'}
        </p>
        <p className="mt-1 text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
          Required Capabilities:{' '}
          {requiredCapabilities.length > 0 ? requiredCapabilities.join(', ') : 'None selected'}
        </p>
      </div>
    </div>
  );
}
