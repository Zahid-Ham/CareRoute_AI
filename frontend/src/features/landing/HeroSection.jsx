import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Building2, Info, Play } from 'lucide-react';
import { pageVariants } from '../../utils/motion.js';
import { Button } from '../../components/ui/Button.jsx';
import { Skeleton } from '../../components/ui/Skeleton.jsx';

const SimulationPreview = lazy(() =>
  import('./SimulationPreview.jsx').then((mod) => ({ default: mod.SimulationPreview }))
);

export function HeroSection() {
  const handleExploreClick = () => {
    const target = document.querySelector('#capabilities');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" aria-labelledby="hero-heading" className="pt-8 pb-8 sm:pt-12 sm:pb-10">
      <div className="cr-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            className="lg:col-span-5 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
              <Building2 size={14} aria-hidden="true" className="shrink-0" />
              <span>Mumbai · Emergency Care Orchestration</span>
            </div>

            <h1
              id="hero-heading"
              className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.14] tracking-tight text-[var(--color-text)]"
            >
              Not the nearest hospital.
              <span className="block text-[var(--color-primary)]">
                The earliest appropriate care.
              </span>
            </h1>

            <p className="max-w-xl text-[length:var(--text-body)] sm:text-[1.0625rem] leading-relaxed text-[var(--color-text-secondary)]">
              Predictive emergency coordination connecting ambulance crews, hospitals and
              dispatchers to reduce estimated time to appropriate treatment.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <Link to="/app/command-center" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  <Play size={15} aria-hidden="true" className="fill-current" />
                  <span>Launch interactive demo</span>
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleExploreClick}
                className="w-full sm:w-auto"
              >
                Explore platform
              </Button>
            </div>

            <p className="inline-flex items-center gap-1.5 text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
              <Info size={14} aria-hidden="true" className="shrink-0" />
              <span>Hackathon prototype · Simulated emergency data</span>
            </p>
          </motion.div>

          {/* Right Simulation Preview */}
          <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            className="lg:col-span-7"
          >
            <Suspense
              fallback={
                <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-md)] space-y-3">
                  <Skeleton className="h-6 w-40" />
                  <Skeleton className="h-64 w-full" />
                </div>
              }
            >
              <SimulationPreview />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
