import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout.jsx';
import { Button } from '../../components/ui/Button.jsx';

export function UpcomingSliceNotice({ title, description }) {
  return (
    <PublicLayout>
      <div className="cr-container py-16 flex justify-center">
        <div className="w-full max-w-lg rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)]">
          <div className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] px-2.5 py-1 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
            <Info size={14} aria-hidden="true" />
            <span>Upcoming Vertical Slice</span>
          </div>
          <h1 className="mt-3 text-[length:var(--text-page-title)] font-semibold text-[var(--color-text)]">
            {title}
          </h1>
          <p className="mt-2 text-[length:var(--text-small)] leading-relaxed text-[var(--color-text-secondary)]">
            {description}
          </p>
          <div className="mt-6">
            <Link to="/">
              <Button variant="secondary">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to landing page</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
