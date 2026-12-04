import { getPageMetadata } from '@/lib/seo';
import { MainHeroSection } from '@/components/home/MainHeroSection';
import { DoctorProfileSection } from '@/components/home/DoctorProfileSection';
import { ReviewSection } from '@/components/home/ReviewSection';
import { MedicineIntroSection } from '@/components/home/MedicineIntroSection';
import { TreatmentPhilosophySection } from '@/components/home/TreatmentPhilosophySection';
import { FiveOrganBalanceSection } from '@/components/home/FiveOrganBalanceSection';
import { BeforeAfterSection } from '@/components/home/BeforeAfterSection';
import { InbodyCasesSection } from '@/components/home/InbodyCasesSection';
import { JinStorySection } from '@/components/home/JinStorySection';
import { EventMenuSection } from '@/components/home/EventMenuSection';
import { PrescriptionCheckSection } from '@/components/home/PrescriptionCheckSection';
import { InformationSection } from '@/components/home/InformationSection';
import MainPopup from '@/components/common/MainPopup';
import { HomeColorScope } from '@/components/home/HomeColorScope';
import { ClinicQuestionsSection } from '@/components/home/ClinicQuestionsSection';

export const metadata = getPageMetadata('/');

export default function Home() {
  return (
    <HomeColorScope>
      <MainPopup />
      <MainHeroSection />
      {/* <DoctorProfileSection /> */}
      <MedicineIntroSection />
      <TreatmentPhilosophySection />
      <FiveOrganBalanceSection />
      <ReviewSection />
      <InbodyCasesSection />
      {/* <BeforeAfterSection /> */}
      <JinStorySection />
      <InformationSection />
      <ClinicQuestionsSection />
      {/* <EventMenuSection /> */}
      {/* <PrescriptionCheckSection /> */}
    </HomeColorScope>
  );
}
