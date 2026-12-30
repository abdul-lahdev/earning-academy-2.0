import Hero from "@/components/Home/Hero";
import AcademyBucket from "@/components/Home/AcademyBucket";
import SinceSection from "@/components/Home/SinceSection";
import IntroSection from "@/components/Home/IntroSection";
import LearningModelSection from "@/components/Home/LearningModelSection";
import TracksSection from "@/components/Home/TracksSection";
import PoweredBySection from "@/components/Home/PoweredBySection";
import OnSiteSection from "@/components/Home/OnSiteSection";
import StructureSection from "@/components/Home/StructureSection";
import PathwaysSection from "@/components/Home/PathwaysSection";
import AudienceSection from "@/components/Home/AudienceSection";
import NextChapterSection from "@/components/Home/NextChapterSection";
import PathSection from "@/components/Home/PathSection";
import FactsSection from "@/components/Home/FactsSection";
import TrainingsPreview from "@/components/Home/TrainingsPreview";
import WhyUs from "@/components/Home/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <AcademyBucket />
      <SinceSection />
      <IntroSection />
      <LearningModelSection />
      <TracksSection />
      <PoweredBySection />
      <OnSiteSection />
      <StructureSection />
      <PathwaysSection />
      <AudienceSection />
      <NextChapterSection />
      {/* <PathSection /> */}
      {/* <FactsSection /> */}
      {/* <TrainingsPreview /> */}
      {/* <WhyUs /> */}
    </>
  );
}
