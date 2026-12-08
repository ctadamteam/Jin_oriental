import { getPageMetadata } from '@/lib/seo';
import './autonomic-page.css';
import { AutonomicHero } from '@/components/immunity-tonic/autonomic/AutonomicHero';
import { NervousSystemComparison } from '@/components/immunity-tonic/autonomic/NervousSystemComparison';
import { BodySymptomGrid } from '@/components/immunity-tonic/autonomic/BodySymptomGrid';
import { VulnerableTypes } from '@/components/immunity-tonic/autonomic/VulnerableTypes';
import { AutonomicProcessSteps } from '@/components/immunity-tonic/autonomic/AutonomicProcessSteps';
import { HrvTestSection } from '@/components/immunity-tonic/autonomic/HrvTestSection';
import { AutonomicSymptomsSection } from '@/components/immunity-tonic/autonomic/AutonomicSymptomsSection';
import { WaterFireBalanceSection } from '@/components/immunity-tonic/autonomic/WaterFireBalanceSection';
import { AutonomicTreatmentSection } from '@/components/immunity-tonic/autonomic/AutonomicTreatmentSection';

export const metadata = getPageMetadata('/immunity-tonic/autonomic');

export default function ImmunityAutonomicPage() {
  return (
    <div className="an-page">
      <div className="an-page__content">
        <AutonomicHero />
        <NervousSystemComparison />
        <BodySymptomGrid />
        <VulnerableTypes />
        <AutonomicProcessSteps />
        <HrvTestSection />
        <AutonomicSymptomsSection />
        <WaterFireBalanceSection />
        <AutonomicTreatmentSection />
      </div>
    </div>
  );
}
