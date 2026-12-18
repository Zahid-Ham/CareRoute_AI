import { motion } from 'motion/react';
import { AlertCircle, Building2, CarFront, Clock, Layers, Timer, Users } from 'lucide-react';
import mumbaiGatewayImg from '../../assets/images/mumbai-gateway.webp';
import { MOTION_DURATION, MOTION_EASE } from '../../utils/motion.js';

const CHALLENGES = [
  {
    id: 'treatment-delays',
    title: 'Treatment delays',
    description:
      'Ambulances often reach hospitals that are not immediately ready for the required care.',
    Icon: Clock,
  },
  {
    id: 'fragmented-information',
    title: 'Fragmented information',
    description:
      'Limited real-time visibility of hospital capacity, specialist availability and bed status.',
    Icon: Layers,
  },
  {
    id: 'traffic-resource-strain',
    title: 'Traffic and resource strain',
    description: 'Congestion and uncoordinated routing increase response and handover time.',
    Icon: CarFront,
  },
];

const QUALITATIVE_INDICATORS = [
  {
    id: 'indicator-delays',
    title: 'Treatment Delays',
    subtitle: 'Higher time-to-treatment in critical cases',
    Icon: Timer,
    toneClass: 'text-[var(--color-primary)] bg-[var(--color-primary-soft)]',
  },
  {
    id: 'indicator-transfers',
    title: 'Avoidable Transfers',
    subtitle: 'Secondary transfers when care is unavailable',
    Icon: Building2,
    toneClass: 'text-[var(--color-critical)] bg-[var(--color-critical-soft)]',
  },
  {
    id: 'indicator-pressure',
    title: 'Resource Pressure',
    subtitle: 'High load on key emergency hospitals in Mumbai',
    Icon: Users,
    toneClass: 'text-[var(--color-primary)] bg-[var(--color-primary-soft)]',
  },
];

const sectionReveal = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.component, ease: MOTION_EASE.standard },
  },
};

export function ProblemSection() {
  return (
    <section
      id="challenge"
      aria-labelledby="problem-heading"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/50 py-12 sm:py-16"
    >
      <div className="cr-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative & 3 Challenges */}
          <motion.div
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
                <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
                <span>The challenge</span>
              </div>

              <h2
                id="problem-heading"
                className="text-[clamp(1.625rem,2.8vw,2.25rem)] font-bold leading-[1.18] tracking-tight text-[var(--color-text)]"
              >
                Why emergency care
                <span className="block text-[var(--color-primary)]">needs a smarter approach</span>
              </h2>

              <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
                In a dense, high-pressure city like Mumbai, emergency patients often face treatment
                delays and avoidable transfers due to fragmented information, unpredictable traffic
                and uneven hospital readiness.
              </p>
            </div>

            <ul className="space-y-4 pt-1">
              {CHALLENGES.map(({ id, title, description, Icon }, index) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: MOTION_DURATION.standard,
                    delay: index * 0.08,
                    ease: MOTION_EASE.standard,
                  }}
                  className="flex items-start gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-critical)]/20 bg-[var(--color-critical-soft)] text-[var(--color-critical)]">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-[length:var(--text-small)] leading-relaxed text-[var(--color-text-secondary)]">
                      {description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Mumbai Visual + 3 Qualitative Indicator Cards */}
          <motion.div
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]">
              {/* Overlay Indicator Cards */}
              <div className="relative z-10 grid grid-cols-1 gap-2.5 p-3.5 sm:absolute sm:inset-x-0 sm:top-0 sm:grid-cols-3 sm:gap-3 sm:p-5">
                {QUALITATIVE_INDICATORS.map(({ id, title, subtitle, Icon, toneClass }) => (
                  <motion.article
                    key={id}
                    whileHover={{ y: -2 }}
                    transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.standard }}
                    className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 p-3.5 shadow-[var(--shadow-sm)] backdrop-blur-xs"
                  >
                    <div
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] ${toneClass}`}
                    >
                      <Icon size={16} aria-hidden="true" />
                    </div>
                    <h3 className="mt-2 text-[length:var(--text-small)] font-bold leading-snug text-[var(--color-text)]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[length:var(--text-caption)] leading-snug text-[var(--color-text-secondary)]">
                      {subtitle}
                    </p>
                  </motion.article>
                ))}
              </div>

              {/* Mumbai Gateway of India Backdrop */}
              <div className="relative aspect-[16/9] w-full bg-[var(--color-surface-secondary)]">
                <img
                  src={mumbaiGatewayImg}
                  alt="Gateway of India on the Mumbai waterfront"
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-bottom"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden sm:block bg-gradient-to-b from-[var(--color-surface)]/85 via-[var(--color-surface)]/25 to-transparent"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
