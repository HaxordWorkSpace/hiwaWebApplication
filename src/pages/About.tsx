import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageSEO from "@/components/PageSEO";
import AnimatedSection from "@/components/AnimatedSection";
import FounderProfile from "@/components/FounderProfile";
import AboutStandards from "@/components/about/AboutStandards";
import AboutClosingCta from "@/components/about/AboutClosingCta";
import StatsSection from "@/components/home/StatsSection";
import { siteConfig } from "@/data/site";
import aboutHero from "@/assets/event-team-formal.png";

const About = () => (
  <div className="pt-28 sm:pt-32 bg-background">
    <PageSEO
      title="About Us | Hiwa – Manpower Solutions"
      description="Founded 5 years ago by Mohammed Shafeeque in Vengara, Malappuram, Hiwa Events Manpower Solution delivers dependable event staffing across Kerala."
    />

    <FounderProfile isFirstSection />

    {/* Hero */}
    <section className="section-padding pb-10">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <AnimatedSection className="lg:col-span-6">
            <span className="eyebrow-label mb-3">About Hiwa</span>
            <h1 className="font-display font-medium text-ink-900 mb-4 text-4xl sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl leading-[1.1] tracking-tight">
              People Behind Every{" "}
              <span className="text-teal-600">Exceptional Event</span>
            </h1>
            <p className="text-ink-700 text-base sm:text-lg leading-relaxed mb-7 max-w-xl">
              At {siteConfig.legalName}, we believe exceptional events begin with exceptional
              people. We bring together dependable manpower, professional hospitality, and
              organized event coordination to support event organizers in delivering seamless
              and memorable experiences.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/services" className="btn-primary">
                <span>Explore Our Services</span>
                <ArrowRight size={17} />
              </Link>
              <a href="#founder" className="btn-secondary">
                <span>Meet Our Team</span>
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-line aspect-[4/3] lg:aspect-[5/4] mb-4">
              <img
                src={aboutHero}
                alt="Hiwa's uniformed event manpower and hospitality crew"
                loading="lazy"
                width={800}
                height={640}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm text-ink-500 border-l-2 border-teal-500 pl-3">
              A disciplined, uniformed team briefed and ready before every event.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Mission & Vision — split editorial band */}
    <section className="section-padding pt-2">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-line">
          <AnimatedSection delay={0.04}>
            <div className="h-full bg-teal-950 text-primary-foreground p-8 sm:p-10 lg:p-12">
              <span className="font-display text-sm text-teal-300 tracking-widest">01</span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-primary-foreground mt-2 mb-4">
                Our Mission
              </h2>
              <p className="text-teal-100 text-base sm:text-lg leading-relaxed max-w-md">
                To deliver dependable event manpower and hospitality services through
                professional teams, effective coordination, and a commitment to quality service.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="h-full bg-surface-soft p-8 sm:p-10 lg:p-12">
              <span className="font-display text-sm text-teal-700 tracking-widest">02</span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-900 mt-2 mb-4">
                Our Vision
              </h2>
              <p className="text-ink-700 text-base sm:text-lg leading-relaxed max-w-md">
                To become a trusted event manpower and hospitality partner, recognized for
                reliability, professionalism, and exceptional event support.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    <AboutStandards />
    <StatsSection />
    <AboutClosingCta />
  </div>
);

export default About;
