import {
  UtensilsCrossed,
  UserCheck,
  Sparkles,
  Crown,
  Compass,
  Users,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import PageSEO from "@/components/PageSEO";
import AnimatedSection from "@/components/AnimatedSection";
import { useRequestStaff } from "@/context/RequestStaffContext";
import { detailedServicesData, homeServicePillars } from "@/data/services";
import { siteConfig } from "@/data/site";

const iconMap = {
  utensils: UtensilsCrossed,
  "user-check": UserCheck,
  sparkles: Sparkles,
  crown: Crown,
  compass: Compass,
  users: Users,
};

const Services = () => {
  const { openModal } = useRequestStaff();

  return (
    <div className="pt-28 sm:pt-32 bg-background">
      <PageSEO
        title="Services | Hiwa – Manpower Solutions"
        description="Catering staff, hosts and hostesses, event captains, and floor coordination for weddings, corporate galas, and gatherings across Kerala."
      />

      {/* Header */}
      <section className="section-padding pt-6 pb-10">
        <div className="container mx-auto max-w-4xl text-center">
          <AnimatedSection>
            <span className="eyebrow-label mb-3">What We Offer</span>
            <h1 className="font-display font-medium text-ink-900 mb-4">
              Our <span className="text-teal-600">Services</span>
            </h1>
            <p className="text-ink-700 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              Trained, uniformed event manpower from Vengara, Malappuram—built around smooth dining
              service, attentive hosting, and calm floor coordination.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Detailed Role Cards */}
      <section className="section-padding pt-0">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {detailedServicesData.map((service, i) => {
              const Icon = iconMap[service.iconName];
              return (
                <AnimatedSection key={service.id} delay={i * 0.05}>
                  <div className="surface-card p-6 sm:p-7 h-full flex flex-col justify-between hover:border-teal-400 transition-colors">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center">
                          <Icon size={24} strokeWidth={1.5} />
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-teal-50 text-teal-700">
                          {service.category}
                        </span>
                      </div>

                      <h2 className="font-display text-[22px] font-semibold text-ink-900 mb-2">
                        {service.name}
                      </h2>
                      <p className="text-base text-ink-700 leading-relaxed mb-4">
                        {service.desc}
                      </p>
                      <p className="text-sm text-ink-500 mb-5">
                        <span className="text-teal-700 font-semibold">Ideal for:</span>{" "}
                        {service.idealFor}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openModal(service.name)}
                      className="btn-secondary w-full"
                    >
                      <span>Request Staff</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Execution Pillars */}
      <section className="section-padding bg-surface-soft border-t border-line">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-display font-medium text-ink-900 mb-3">
                How We Execute Every Gathering
              </h2>
              <p className="text-ink-700 text-base">
                Structured preparation and captain-led oversight before your guests arrive.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            {homeServicePillars.map((pillar, i) => (
              <AnimatedSection key={pillar.id} delay={i * 0.05}>
                <div className="surface-card p-6 sm:p-7 h-full hover:border-teal-400 transition-colors">
                  <h3 className="font-display text-xl font-semibold text-ink-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-base text-ink-700 leading-relaxed">{pillar.summary}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button
              type="button"
              onClick={() => openModal("Full Event Manpower Package")}
              className="btn-primary"
            >
              <span>Request Custom Team</span>
              <ArrowRight size={17} />
            </button>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle size={18} className="text-whatsapp-deep" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
