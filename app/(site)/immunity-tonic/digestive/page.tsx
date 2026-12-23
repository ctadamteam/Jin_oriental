import type { Metadata } from 'next';
import './digestive-page.css';
import { DigestiveHeroAndOverview } from '@/components/immunity-tonic/digestive/DigestiveHeroAndOverview';
import { AbdominalExamSections } from '@/components/immunity-tonic/digestive/AbdominalExamSections';
import { Type01RefluxSection } from '@/components/immunity-tonic/digestive/Type01RefluxSection';
import { Type02DyspepsiaSection } from '@/components/immunity-tonic/digestive/Type02DyspepsiaSection';
import { Type03IbsSection } from '@/components/immunity-tonic/digestive/Type03IbsSection';
import { Type04ConstipationSection } from '@/components/immunity-tonic/digestive/Type04ConstipationSection';

export const metadata: Metadata = {
  title: '담적병(식도염, 소화불량을 비롯한 위장질환) | 면역·보약클리닉 | 진한의원',
  description:
    '담적병의 발생 원인과 복부진찰법, 역류성 식도염·기능성 소화불량증·과민성대장증후군·변비의 증상과 맞춤 한약 처방을 안내합니다.',
};

export default function ImmunityDigestivePage() {
  return (
    <div className="dg-page">
      <div className="dg-page__content">
        <DigestiveHeroAndOverview />
        <AbdominalExamSections />
        <Type01RefluxSection />
        <Type02DyspepsiaSection />
        <Type03IbsSection />
        <Type04ConstipationSection />
      </div>
    </div>
  );
}
