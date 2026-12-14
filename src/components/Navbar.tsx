import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { useRequestStaff } from "@/context/RequestStaffContext";
import { siteConfig } from "@/data/site";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { openModal } = useRequestStaff();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Over the dark-scrimmed hero video at scroll top on Home, stay transparent with white text.
  // After scrolling (or on light inner pages), use crisp white surface with ink-900 text & 1px line border.
  const isOverHero = location.pathname === "/" && !scrolled;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto mx-auto transition-[max-width,padding,background-color,border-color] duration-200 rounded-full border ${
            isOverHero
              ? "max-w-6xl bg-teal-950/35 backdrop-blur-md border-teal-100/20 px-4 sm:px-6 py-2.5"
              : scrolled
                ? "max-w-4xl bg-background/95 backdrop-blur-md border-line shadow-card px-4 sm:px-5 py-2"
                : "max-w-6xl bg-background/95 backdrop-blur-md border-line shadow-card px-4 sm:px-6 py-2.5"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <Link
              to="/"
              className="rounded-full min-h-[44px] flex items-center"
            >
              <BrandMark size={scrolled ? "sm" : "md"} variant={isOverHero ? "dark" : "light"} />
            </Link>

            {/* Static Active State Desktop Links (no layoutId, no sliding) */}
            <div
              className={`hidden md:flex items-center gap-1 rounded-full p-1 border ${
                isOverHero
                  ? "bg-teal-950/40 border-teal-100/15"
                  : "bg-surface-soft border-line"
              }`}
            >
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    aria-current={isActive ? "page" : undefined}
                    className={`min-h-[40px] px-4 py-1.5 rounded-full text-sm font-medium inline-flex items-center transition-[color,background-color] duration-150 ${
                      isOverHero
                        ? isActive
                          ? "bg-teal-100/20 text-primary-foreground"
                          : "text-teal-100 hover:text-primary-foreground hover:bg-teal-100/10"
                        : isActive
                          ? "bg-teal-50 text-teal-700"
                          : "text-ink-700 hover:text-ink-900 hover:bg-background"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Flat Right CTA & Mobile Menu Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openModal("")}
                className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-4 lg:px-5 py-2 rounded-full bg-teal-600 text-primary-foreground text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-teal-700 active:scale-[0.98] transition-[background-color,transform] duration-150"
              >
                <span>Get Quote</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                className={`md:hidden min-w-[44px] min-h-[44px] rounded-full border active:scale-[0.98] transition-[background-color,color,transform] duration-150 flex items-center justify-center ${
                  isOverHero
                    ? "bg-teal-950/60 border-teal-100/25 text-primary-foreground hover:bg-teal-900"
                    : "bg-surface-soft border-line text-ink-900 hover:bg-teal-50"
                }`}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Light Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[60] md:hidden bg-background flex flex-col justify-between p-6 pt-24 pb-8"
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="fixed top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-surface-soft border border-line text-ink-900 flex items-center justify-center active:scale-[0.98] transition-transform"
            >
              <X size={22} />
            </button>

            <div className="space-y-1">
              <p className="eyebrow-label mb-3">Navigation</p>
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between min-h-[52px] py-3 px-3 rounded-xl border-b border-line font-display text-2xl font-semibold transition-colors duration-150 ${
                      isActive
                        ? "text-teal-700 bg-teal-50"
                        : "text-ink-900 hover:bg-surface-soft"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={20}
                      className={isActive ? "text-teal-700" : "text-ink-500"}
                    />
                  </Link>
                );
              })}
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openModal("");
                }}
                className="btn-primary w-full"
              >
                Request Staff / Get Quote
              </button>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] rounded-xl bg-whatsapp-deep text-primary-foreground font-semibold text-base flex items-center justify-center gap-2 hover:bg-teal-800 active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="btn-secondary"
                >
                  <Phone size={18} />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
