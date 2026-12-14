import { lazy, Suspense } from "react";
import PageSEO from "@/components/PageSEO";
import HeroSection from "@/components/home/HeroSection";
import WhyHiwaSection from "@/components/home/WhyHiwaSection";

const ServicesShowcaseSection = lazy(() => import("@/components/home/ServicesShowcaseSection"));
const FeaturedEventsSection = lazy(() => import("@/components/home/FeaturedEventsSection"));
const FounderProfile = lazy(() => import("@/components/FounderProfile"));
const TeamSection = lazy(() => import("@/components/home/TeamSection"));
const StatsSection = lazy(() => import("@/components/home/StatsSection"));
const ClientsSection = lazy(() => import("@/components/home/ClientsSection"));
const TestimonialsSection = lazy(() => import("@/components/home/TestimonialsSection"));
const ClosingCTASection = lazy(() => import("@/components/home/ClosingCTASection"));

const Home = () => {
  return (
    <>
      <PageSEO
        title="Hiwa – Manpower Solutions | Event Staffing in Vengara, Malappuram, Kerala"
        description="Hiwa Events Manpower Solution in Vengara, Malappuram, Kerala. Trained catering staff, hosts & hostesses, event captains, and floor coordination. Trust the service, no tension."
      />
      <HeroSection />
      <WhyHiwaSection />
      <Suspense fallback={<div className="min-h-[80svh] bg-surface-soft" aria-hidden="true" />}>
        <ServicesShowcaseSection />
        <FeaturedEventsSection />
        <FounderProfile />
        <TeamSection />
        <StatsSection />
        <ClientsSection />
        <TestimonialsSection />
        <ClosingCTASection />
      </Suspense>
    </>
  );
};

export default Home;
