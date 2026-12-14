import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import BrandMark from "@/components/BrandMark";
import { siteConfig } from "@/data/site";

const serviceLinks = [
  "Catering Staff",
  "Hosts & Hostesses",
  "Event Captains",
  "Floor Coordination",
];

const companyLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About Us", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const legalLinks = [
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms of Service", path: "/terms-of-service" },
  { name: "Delete Account", path: "/delete-account" },
];

const Footer = () => {
  const prefersReduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer className="bg-teal-950 text-primary-foreground border-t border-teal-800 pb-[calc(2.5rem+env(safe-area-inset-bottom))] md:pb-10">
      <div className="container mx-auto max-w-6xl pt-10 sm:pt-14 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link to="/" className="inline-flex items-center min-h-[44px]">
              <BrandMark size="md" variant="dark" />
            </Link>
            <p className="text-teal-100 text-base leading-relaxed max-w-sm">
              Trained event manpower for weddings, corporate galas, and gatherings across Kerala.
            </p>
          </div>

          {/* Services & Company */}
          <div className="md:col-span-2 md:order-3 lg:col-span-4 lg:order-2 grid grid-cols-2 gap-6 sm:gap-8">
            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-teal-300 mb-3">
                Services
              </h2>
              <ul className="space-y-0.5 text-base text-teal-100">
                {serviceLinks.map((s) => (
                  <li key={s}>
                    <Link
                      to="/services"
                      className="inline-flex items-center min-h-[44px] hover:text-primary-foreground transition-colors"
                    >
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-teal-300 mb-3">
                Company
              </h2>
              <ul className="space-y-0.5 text-base text-teal-100">
                {companyLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="inline-flex items-center min-h-[44px] hover:text-primary-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="md:order-2 lg:col-span-4 lg:order-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-teal-300 mb-3">
              Contact
            </h2>
            <ul className="space-y-2 text-base text-teal-100">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 min-h-[44px] px-3.5 py-2 rounded-xl bg-teal-900/60 border border-teal-800 hover:border-teal-500 hover:text-primary-foreground transition-colors"
                >
                  <Phone size={17} className="text-teal-300 flex-shrink-0" />
                  <span className="font-medium text-primary-foreground">{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-3 min-h-[44px] px-3.5 py-2 rounded-xl bg-teal-900/60 border border-teal-800 hover:border-teal-500 hover:text-primary-foreground transition-colors min-w-0"
                >
                  <Mail size={17} className="text-teal-300 flex-shrink-0" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 px-3.5 py-2.5 rounded-xl bg-teal-900/40 border border-teal-800">
                <MapPin size={17} className="text-teal-300 mt-0.5 flex-shrink-0" />
                <span>{siteConfig.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex justify-center sm:justify-end md:pr-16 lg:pr-40">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-teal-900 border border-teal-700 text-sm font-medium text-primary-foreground hover:bg-teal-800 active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <ArrowUp size={15} />
            <span>Back to Top</span>
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-teal-800 mt-6 pt-6 flex flex-col-reverse md:flex-row items-center justify-between gap-4 text-sm text-teal-100 md:pr-20 lg:pr-44">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>

          <nav
            aria-label="Legal navigation"
            className="flex flex-col sm:flex-row items-center gap-1 sm:gap-6"
          >
            {legalLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="inline-flex items-center justify-center min-h-[44px] px-2 text-teal-100 hover:text-primary-foreground underline underline-offset-4 decoration-teal-700 hover:decoration-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 rounded-md"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
