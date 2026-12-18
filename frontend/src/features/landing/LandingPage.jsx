import { PublicLayout } from '../../layouts/PublicLayout.jsx';
import { HeroSection } from './HeroSection.jsx';
import { CapabilityHighlights } from './CapabilityHighlights.jsx';
import { ProblemSection } from './ProblemSection.jsx';
import { SolutionSection } from './SolutionSection.jsx';
import { WorkflowSection } from './WorkflowSection.jsx';
import { CareEngineSection } from './CareEngineSection.jsx';
import { DemoSection } from './DemoSection.jsx';
import { FinalCTA } from './FinalCTA.jsx';

export function LandingPage() {
  return (
    <PublicLayout>
      <HeroSection />
      <CapabilityHighlights />
      <ProblemSection />
      <SolutionSection />
      <WorkflowSection />
      <CareEngineSection />
      <DemoSection />
      <FinalCTA />
    </PublicLayout>
  );
}
