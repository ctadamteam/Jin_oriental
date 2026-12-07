import type { Metadata } from 'next';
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

export const metadata: Metadata = {
  title: '자율신경실조증 | 면역·보약클리닉 | 진한의원',
  description:
    '교감신경과 부교감신경의 균형이 무너지며 나타나는 자율신경실조증의 이상신호, 유형, HRV 검사, 수승화강 및 맞춤 한방 관리를 안내합니다.',
};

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
