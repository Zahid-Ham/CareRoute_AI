import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Ambulance, Play } from 'lucide-react';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';
import { Button } from '../../components/ui/Button.jsx';

export function FinalCTA() {
  const handleExplorePlatform = () => {
    const target = document.querySelector('#platform');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section aria-label="Interactive demo call to action" className="pt-4 pb-10 sm:pt-6 sm:pb-12">
      <div className="cr-container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE.standard }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 rounded-[var(--radius-lg)] bg-[#0F766E] px-6 py-7 sm:px-8 sm:py-8 text-white shadow-[var(--shadow-md)]"
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-white/15 text-white">
              <Ambulance size={24} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-[clamp(1.25rem,2.2vw,1.625rem)] font-bold leading-snug text-white">
                Ready to experience smarter emergency care?
              </h2>
              <p className="mt-1 text-[length:var(--text-small)] text-teal-50/90">
                Explore the interactive demo and see CareRoute AI in action.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            <Link to="/app/command-center" className="w-full sm:w-auto">
              <Button variant="inverse" size="lg" className="w-full sm:w-auto">
                <Play size={15} aria-hidden="true" className="fill-current" />
                <span>Launch Interactive Demo</span>
              </Button>
            </Link>
            <Button
              variant="outlineLight"
              size="lg"
              onClick={handleExplorePlatform}
              className="w-full sm:w-auto"
            >
              Explore Platform
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
