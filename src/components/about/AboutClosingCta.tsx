import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { useRequestStaff } from "@/context/RequestStaffContext";
import { siteConfig } from "@/data/site";

const AboutClosingCta = () => {
  const { openModal } = useRequestStaff();

  return (
    <section className="section-padding bg-teal-950 text-primary-foreground border-y border-teal-800">
      <div className="container mx-auto max-w-4xl text-center">
        <AnimatedSection>
          <h2 className="font-display font-medium leading-tight text-primary-foreground mb-4">
            Let&apos;s Build Better Events Together
          </h2>
          <p className="text-teal-100 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Looking for dependable event manpower and professional hospitality support? Connect
            with {siteConfig.legalName} and let our team understand your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => openModal("")}
              className="min-h-[44px] px-6 py-3 rounded-xl bg-teal-600 text-primary-foreground font-semibold text-base hover:bg-teal-500 active:scale-[0.98] transition-[background-color,transform] duration-150 inline-flex items-center justify-center gap-2.5"
            >
              <span>Request Manpower</span>
              <ArrowRight size={17} />
            </button>
            <Link
              to="/contact"
              className="min-h-[44px] px-6 py-3 rounded-xl border border-teal-700 bg-teal-900 text-primary-foreground font-semibold text-base hover:bg-teal-800 active:scale-[0.98] transition-[background-color,transform] duration-150 inline-flex items-center justify-center gap-2.5"
            >
              <MessageSquare size={17} className="text-teal-300" />
              <span>Contact Our Team</span>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutClosingCta;
