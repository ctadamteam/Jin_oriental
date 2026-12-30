import { getPageMetadata } from '@/lib/seo';
import './digestive-page.css';
import { DigestiveHeroAndOverview } from '@/components/immunity-tonic/digestive/DigestiveHeroAndOverview';
import { AbdominalExamSections } from '@/components/immunity-tonic/digestive/AbdominalExamSections';
import { Type01RefluxSection } from '@/components/immunity-tonic/digestive/Type01RefluxSection';
import { Type02DyspepsiaSection } from '@/components/immunity-tonic/digestive/Type02DyspepsiaSection';
import { Type03IbsSection } from '@/components/immunity-tonic/digestive/Type03IbsSection';
import { Type04ConstipationSection } from '@/components/immunity-tonic/digestive/Type04ConstipationSection';

export const metadata = getPageMetadata('/immunity-tonic/digestive');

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
