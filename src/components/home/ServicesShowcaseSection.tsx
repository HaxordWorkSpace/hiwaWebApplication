import { ArrowRight, Compass, Settings, Sparkles, Users } from "lucide-react";
import { useRequestStaff } from "@/context/RequestStaffContext";
import { homeServiceShowcaseCards } from "@/data/services";
import { homeCopy } from "@/data/homeCopy";
import AnimatedSection from "@/components/AnimatedSection";

const showcaseIcons = { users: Users, sparkles: Sparkles, compass: Compass, settings: Settings };

const ServicesShowcaseSection = () => {
  const { openModal } = useRequestStaff();
  const [featured, ...supporting] = homeServiceShowcaseCards;
  const FeaturedIcon = showcaseIcons[featured.iconName];

  return (
    <section className="section-padding bg-surface-soft border-y border-line">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10 lg:mb-14">
          <AnimatedSection className="lg:col-span-5">
            <span className="eyebrow-label mb-3">{homeCopy.services.eyebrow}</span>
            <h2 className="font-display font-medium leading-tight text-ink-900 mb-4">
              {homeCopy.services.heading}
            </h2>
            <p className="text-ink-700 text-base leading-relaxed mb-7 max-w-md">
              {homeCopy.services.subline}
            </p>
            <button
              type="button"
              onClick={() => openModal("Full Event Manpower Package")}
              className="btn-primary"
            >
              <span>{homeCopy.services.cta}</span>
              <ArrowRight size={17} />
            </button>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="lg:col-span-7">
            <article className="group relative rounded-2xl overflow-hidden border border-line bg-card">
              <div className="aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.alt}
                  loading="lazy"
                  width={960}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-background/95 border border-line flex items-center justify-center text-teal-600">
                <FeaturedIcon size={20} strokeWidth={1.75} />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink-900 mb-1.5">
                  {featured.title}
                </h3>
                <p className="text-ink-700 text-base leading-relaxed max-w-lg">
                  {featured.description}
                </p>
              </div>
            </article>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {supporting.map((card, i) => {
            const Icon = showcaseIcons[card.iconName];
            return (
              <AnimatedSection key={card.id} delay={0.06 + i * 0.06}>
                <article className="group h-full rounded-2xl overflow-hidden border border-line bg-card hover:border-teal-400 transition-colors">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.alt}
                      loading="lazy"
                      width={600}
                      height={450}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 mb-3">
                      <Icon size={17} strokeWidth={1.75} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-ink-900 mb-1.5">
                      {card.title}
                    </h3>
                    <p className="text-ink-700 text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcaseSection;
