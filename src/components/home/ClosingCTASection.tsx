import { MessageCircle, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { useRequestStaff } from "@/context/RequestStaffContext";
import { siteConfig } from "@/data/site";
import { homeCopy } from "@/data/homeCopy";

const ClosingCTASection = () => {
  const { openModal } = useRequestStaff();

  return (
    <section className="section-padding bg-surface-soft">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection>
          <div className="bg-teal-950 text-primary-foreground rounded-3xl border border-teal-800 p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
                  {homeCopy.closingCta.eyebrow}
                </span>

                <h2 className="font-display font-medium leading-tight text-primary-foreground">
                  {homeCopy.closingCta.heading}
                </h2>

                <p className="text-teal-100 text-base sm:text-lg max-w-xl leading-relaxed">
                  {homeCopy.closingCta.subline}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-6 py-3 rounded-xl bg-whatsapp-deep text-primary-foreground font-semibold text-base hover:bg-teal-800 active:scale-[0.98] transition-[background-color,transform] duration-150 inline-flex items-center justify-center gap-2.5"
                  >
                    <MessageCircle size={18} />
                    <span>{homeCopy.closingCta.whatsappLabel}</span>
                  </a>

                  <a
                    href={siteConfig.contact.phoneHref}
                    className="btn-primary"
                  >
                    <Phone size={17} />
                    <span>Call {siteConfig.contact.phoneDisplay}</span>
                  </a>

                  <a
                    href={siteConfig.contact.emailHref}
                    className="min-h-[44px] px-6 py-3 rounded-xl border border-teal-700 bg-teal-900 text-primary-foreground font-semibold text-base hover:bg-teal-800 active:scale-[0.98] transition-[background-color,transform] duration-150 inline-flex items-center justify-center gap-2"
                  >
                    <Mail size={17} className="text-teal-300" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-teal-100">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <MapPin size={16} className="text-teal-300 flex-shrink-0" />
                    {siteConfig.contact.shortLocation}
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal("")}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-teal-300 hover:text-primary-foreground hover:underline font-medium transition-colors"
                  >
                    <span>{homeCopy.closingCta.requestLabel}</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-teal-800 bg-teal-900 aspect-[4/3]">
                  <iframe
                    src={siteConfig.contact.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Hiwa Manpower Solutions — Vengara, Malappuram Map"
                  />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ClosingCTASection;
