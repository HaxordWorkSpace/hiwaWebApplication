import AnimatedSection from "@/components/AnimatedSection";
import { siteConfig } from "@/data/site";
import founderPhoto from "@/assets/founder.jpg";

interface FounderProfileProps {
  isFirstSection?: boolean;
}

const FounderProfile = ({ isFirstSection = false }: FounderProfileProps) => (
  <section
    id="founder"
    className={
      isFirstSection
        ? "pt-6 pb-14 md:pb-24 px-4 sm:px-6 lg:px-8 bg-background border-b border-line scroll-mt-24"
        : "section-padding bg-background border-y border-line scroll-mt-24"
    }
    aria-labelledby="founder-heading"
  >
    <div className="container mx-auto max-w-6xl">
      <AnimatedSection className="mb-10 lg:mb-14 max-w-2xl">
        <span className="eyebrow-label mb-3">Meet the Founder</span>
        <h2 id="founder-heading" className="font-display font-medium text-ink-900">
          Leadership Behind the Service
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 lg:items-stretch">
        <AnimatedSection className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-line aspect-[4/5] lg:aspect-auto lg:h-full">
            <img
              src={founderPhoto}
              alt={`${siteConfig.founder.name}, Founder of ${siteConfig.legalName}`}
              loading="lazy"
              width={600}
              height={750}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </AnimatedSection>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <AnimatedSection delay={0.08}>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900 mb-1.5">
              {siteConfig.founder.name}
            </h3>
            <p className="text-base font-semibold text-teal-700 mb-1">
              Founder &ndash; {siteConfig.legalName}
            </p>
            <p className="text-sm text-ink-500 mb-6">
              {siteConfig.founder.yearsLegacy}-Year Legacy &middot; {siteConfig.founder.location}
            </p>

            <p className="text-base sm:text-lg text-ink-700 leading-relaxed mb-8 max-w-2xl">
              Leading {siteConfig.legalName} with a strong focus on professional event manpower,
              hospitality excellence, and reliable event operations, {siteConfig.founder.name} is
              committed to building a service-driven team that understands the importance of the
              people behind every successful event.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.16}>
            <blockquote className="border-l-2 border-teal-500 pl-5 sm:pl-6">
              <p className="font-display text-lg sm:text-xl italic text-ink-900 leading-snug mb-2">
                &ldquo;Leadership means building a dependable team, holding to professional
                standards, and understanding what every event organizer needs so that every
                event we support runs smoothly.&rdquo;
              </p>
              <footer className="text-sm font-semibold text-ink-500">
                {siteConfig.founder.name}, Founder
              </footer>
            </blockquote>
          </AnimatedSection>
        </div>
      </div>
    </div>
  </section>
);

export default FounderProfile;
