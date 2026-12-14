import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, Smartphone } from "lucide-react";
import PageSEO from "@/components/PageSEO";
import {
  LEGAL_CONSTANTS,
  LegalBlock,
  LegalDocument,
  LegalSection,
  RichTextSegment,
} from "@/data/legal/constants";
import { LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

const inlineLinkClass =
  "font-medium text-teal-700 underline underline-offset-4 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded-sm transition-colors";

const renderSegments = (segments: RichTextSegment[]) =>
  segments.map((seg, idx) => {
    if (typeof seg === "string") {
      return <span key={idx}>{seg}</span>;
    }
    if (seg.type === "strong") {
      return (
        <strong key={idx} className="font-semibold text-ink-900">
          {seg.text}
        </strong>
      );
    }
    if (seg.type === "link") {
      return (
        <Link key={idx} to={seg.to} className={inlineLinkClass}>
          {seg.label}
        </Link>
      );
    }
    return (
      <a key={idx} href={seg.href} className={inlineLinkClass}>
        {seg.label}
      </a>
    );
  });

const renderBlock = (block: LegalBlock, idx: number) => {
  switch (block.type) {
    case "subheading":
      return (
        <h3
          key={idx}
          className="font-body text-base sm:text-[17px] font-semibold text-ink-900 mt-6 mb-2.5 first:mt-0"
        >
          {block.text}
        </h3>
      );

    case "paragraph":
      return (
        <p key={idx} className="mt-3.5 first:mt-0 leading-[1.7] text-ink-700">
          {renderSegments(block.segments)}
        </p>
      );

    case "list":
      if (block.ordered) {
        return (
          <ol key={idx} className="mt-3.5 space-y-2.5 first:mt-0">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-3 text-ink-700">
                <span className="font-semibold text-teal-700 tabular-nums shrink-0 w-5">
                  {itemIdx + 1}.
                </span>
                <span>{renderSegments(item)}</span>
              </li>
            ))}
          </ol>
        );
      }

      return (
        <ul key={idx} className="mt-3 space-y-2 first:mt-0">
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx} className="flex items-start gap-3 text-ink-700">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-[0.68em] shrink-0"
              />
              <span>{renderSegments(item)}</span>
            </li>
          ))}
        </ul>
      );

    case "contact":
      return (
        <div key={idx} className="space-y-1.5 text-ink-700">
          <p className="leading-[1.7]">
            {LEGAL_CONSTANTS.companyName}, {LEGAL_CONSTANTS.location}
          </p>
          <p className="leading-[1.7]">
            Email:{" "}
            <a href={LEGAL_CONSTANTS.emailHref} className={inlineLinkClass}>
              {LEGAL_CONSTANTS.email}
            </a>
          </p>
          <p className="leading-[1.7]">
            Phone:{" "}
            <a href={LEGAL_CONSTANTS.phoneHref} className={inlineLinkClass}>
              {LEGAL_CONSTANTS.phoneDisplay}
            </a>
          </p>
        </div>
      );

    case "deleteActions":
      return (
        <div key={idx} className="flex flex-col sm:flex-row gap-3 pt-5">
          <a
            href={LEGAL_CONSTANTS.deleteEmailHref}
            className="btn-primary w-full sm:w-auto text-sm sm:text-base"
          >
            <Mail size={17} />
            <span>Email {LEGAL_CONSTANTS.email}</span>
          </a>
          <a
            href={LEGAL_CONSTANTS.phoneHref}
            className="btn-secondary w-full sm:w-auto text-sm sm:text-base"
          >
            <Phone size={17} />
            <span>Call {LEGAL_CONSTANTS.phoneDisplay}</span>
          </a>
        </div>
      );
  }
};

const SectionBody = ({ section }: { section: LegalSection }) => {
  const headingId = `${section.id}-heading`;

  if (section.cardIcon) {
    const Icon = section.cardIcon === "app" ? Smartphone : Mail;
    return (
      <div className="bg-card border border-line rounded-2xl p-6 sm:p-8 shadow-card">
        <div className="flex items-start gap-3.5 pb-3.5 mb-4 border-b border-teal-500">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center shrink-0 mt-0.5"
          >
            <Icon size={20} strokeWidth={1.75} />
          </div>
          <h2
            id={headingId}
            className="font-display text-xl sm:text-2xl font-semibold text-ink-900 leading-snug"
          >
            {section.heading}
          </h2>
        </div>
        <div>{section.blocks.map(renderBlock)}</div>
      </div>
    );
  }

  return (
    <>
      <h2
        id={headingId}
        className="font-display text-xl sm:text-2xl font-semibold text-ink-900 pb-2.5 mb-5 border-b border-teal-500"
      >
        {section.heading}
      </h2>
      <div>{section.blocks.map(renderBlock)}</div>
    </>
  );
};

interface LegalLayoutProps {
  document: LegalDocument;
  canonicalPath: string;
}

const LegalLayout = ({ document: doc, canonicalPath }: LegalLayoutProps) => {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState(doc.sections[0]?.id ?? "");

  useEffect(() => {
    const ids = doc.sections.map((s) => s.id);
    if (ids.length === 0) return;

    const updateActive = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        window.document.documentElement.scrollHeight - 36;
      if (nearBottom) {
        setActiveId(ids[ids.length - 1]);
        return;
      }

      const threshold = 180;
      let current = ids[0];
      for (const id of ids) {
        const el = window.document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [doc]);

  const scrollToSection = (id: string) => {
    const el = window.document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="bg-background">
      <PageSEO
        title={doc.seoTitle}
        description={doc.seoDescription}
        canonicalPath={canonicalPath}
      />

      {/* Header Band (solid navbar sits cleanly above) */}
      <header className="pt-28 sm:pt-32 pb-10 sm:pb-14 bg-surface-soft border-b border-line px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0.15 : 0.5, ease: LUXURY_EASE }}
          className="container mx-auto max-w-6xl lg:grid lg:grid-cols-[220px_minmax(0,720px)] lg:gap-12 lg:justify-center"
        >
          <div className="lg:col-start-2 max-w-[720px]">
            <span className="eyebrow-label mb-3">{LEGAL_CONSTANTS.eyebrow}</span>
            <h1 className="font-display font-medium text-ink-900 mb-3">
              {doc.title}
            </h1>
            <p className="text-ink-500 text-base leading-relaxed">
              {doc.metaLine}
            </p>
          </div>
        </motion.div>
      </header>

      {/* Body + Desktop Sticky Index */}
      <div className="py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl lg:grid lg:grid-cols-[220px_minmax(0,720px)] lg:gap-12 lg:justify-center items-start">
          {/* Desktop Sticky On-This-Page Index */}
          <aside className="hidden lg:block sticky top-28 self-start">
            <nav aria-label="On this page">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500 mb-3.5">
                On this page
              </p>
              <ul className="border-l border-line space-y-1">
                {doc.sections.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(section.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`w-full text-left pl-4 py-1.5 text-sm leading-snug -ml-px border-l-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded-r-sm ${
                          isActive
                            ? "border-teal-500 text-teal-700 font-semibold"
                            : "border-transparent text-ink-500 hover:text-ink-900"
                        }`}
                      >
                        {section.heading}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Main Single-Column Editorial Content */}
          <article className="max-w-[720px] text-base sm:text-[17px] leading-[1.7] text-ink-700">
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0.15 : 0.5, ease: LUXURY_EASE }}
              className="space-y-4 mb-10 sm:mb-12"
            >
              {doc.intro.map((segments, idx) => (
                <p key={idx} className="leading-[1.7] text-ink-700">
                  {renderSegments(segments)}
                </p>
              ))}
            </motion.div>

            <div className="space-y-10 sm:space-y-12">
              {doc.sections.map((section) => (
                <motion.section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: prefersReduced ? 0.15 : 0.5,
                    ease: LUXURY_EASE,
                  }}
                  className="scroll-mt-28"
                >
                  <SectionBody section={section} />
                </motion.section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default LegalLayout;
