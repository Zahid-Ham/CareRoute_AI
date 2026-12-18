import { User } from 'lucide-react';
import { Input } from '../../components/ui/Input.jsx';
import { Select } from '../../components/ui/Select.jsx';

const MAX_SYMPTOMS_LEN = 200;

export function PatientInformationForm({ patient, onChange, errors = {} }) {
  const symptomsLen = (patient.symptoms || '').length;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <User size={17} aria-hidden="true" className="text-[var(--color-primary)]" />
        <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
          Patient Information (Simulated)
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Input
          label="Age *"
          type="number"
          min={0}
          max={120}
          placeholder="e.g. 62"
          value={patient.age}
          error={errors.age}
          onChange={(e) => onChange({ age: e.target.value })}
        />
        <Select
          label="Gender *"
          value={patient.gender}
          error={errors.gender}
          onChange={(e) => onChange({ gender: e.target.value })}
          options={[
            { value: 'Male', label: 'Male' },
            { value: 'Female', label: 'Female' },
            { value: 'Other', label: 'Other' },
          ]}
        />
        <Select
          label="Consciousness *"
          value={patient.consciousness}
          error={errors.consciousness}
          onChange={(e) => onChange({ consciousness: e.target.value })}
          options={[
            { value: 'Conscious', label: 'Conscious' },
            { value: 'Altered', label: 'Altered / Confused' },
            { value: 'Unresponsive', label: 'Unresponsive' },
          ]}
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="intake-symptoms"
            className="text-[length:var(--text-small)] font-medium text-[var(--color-text)]"
          >
            Primary Symptoms <span className="text-[var(--color-critical)]">*</span>
          </label>
          <span className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
            {symptomsLen} / {MAX_SYMPTOMS_LEN}
          </span>
        </div>
        <textarea
          id="intake-symptoms"
          rows={3}
          maxLength={MAX_SYMPTOMS_LEN}
          placeholder="e.g. Severe chest pain, shortness of breath, sweating"
          value={patient.symptoms}
          aria-invalid={Boolean(errors.symptoms) || undefined}
          onChange={(e) => onChange({ symptoms: e.target.value })}
          className={`mt-1.5 w-full rounded-[var(--radius-md)] border bg-[var(--color-surface)] px-3 py-2 text-[length:var(--text-body)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-colors ${
            errors.symptoms
              ? 'border-[var(--color-critical)]'
              : 'border-[var(--color-border-strong)] hover:border-[var(--color-text-muted)]'
          }`}
        />
        {errors.symptoms && (
          <p
            role="alert"
            className="mt-1 text-[length:var(--text-caption)] text-[var(--color-critical)]"
          >
            {errors.symptoms}
          </p>
        )}
      </div>
    </div>
  );
}
