import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { whyData } from "@/data/why";
import { homeCopy } from "@/data/homeCopy";
import { LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

const WhyHiwaSection = () => {
  const [openId, setOpenId] = useState<string | null>(whyData[0]?.id ?? null);
  const prefersReduced = useReducedMotion();
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = whyData.length;
    let nextIndex: number | null = null;

    if (e.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (e.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="why-hiwa" className="section-padding bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Editorial Header (Desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.span
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: prefersReduced ? 0.2 : 0.6, ease: LUXURY_EASE }}
              className="eyebrow-label mb-3"
            >
              {homeCopy.whyHiwa.eyebrow}
            </motion.span>

            <div className="overflow-hidden mb-3">
              <motion.h2
                initial={prefersReduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                whileInView={prefersReduced ? { opacity: 1 } : { y: "0%", opacity: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: prefersReduced ? 0.2 : 0.75, ease: LUXURY_EASE }}
                className="font-display font-medium leading-tight text-ink-900"
              >
                {homeCopy.whyHiwa.heading}
              </motion.h2>
            </div>

            <div className="overflow-hidden">
              <motion.p
                initial={prefersReduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                whileInView={prefersReduced ? { opacity: 1 } : { y: "0%", opacity: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: prefersReduced ? 0.2 : 0.75,
                  delay: prefersReduced ? 0 : 0.08,
                  ease: LUXURY_EASE,
                }}
                className="text-ink-700 text-base leading-relaxed max-w-md"
              >
                {homeCopy.whyHiwa.subline}
              </motion.p>
            </div>
          </div>

          {/* Right Hairline FAQ Accordion */}
          <div className="lg:col-span-7 border-t border-line">
            {whyData.map((item, idx) => {
              const isOpen = openId === item.id;
              const triggerId = `why-trigger-${item.id}`;
              const panelId = `why-panel-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: prefersReduced ? 0.2 : 0.65,
                    delay: prefersReduced ? 0 : idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                  className={`border-b transition-colors duration-500 ${
                    isOpen ? "border-teal-700" : "border-line"
                  }`}
                >
                  <h3>
                    <button
                      ref={(el) => {
                        buttonRefs.current[idx] = el;
                      }}
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className="w-full min-h-[64px] py-5 px-1 flex items-center justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                        <span className="font-display text-base font-semibold tracking-widest text-teal-600 shrink-0 w-7">
                          {item.numeral}
                        </span>
                        <span className="font-display text-lg sm:text-xl font-medium text-ink-900 group-hover:text-teal-700 transition-colors duration-300">
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`shrink-0 w-8 h-8 flex items-center justify-center text-teal-600 transition-transform ${
                          prefersReduced
                            ? "duration-100"
                            : "duration-500 ease-luxury"
                        } ${isOpen ? "rotate-45" : "rotate-0"}`}
                      >
                        <Plus size={18} strokeWidth={1.7} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className={`grid ${
                      prefersReduced
                        ? "transition-none"
                        : "transition-[grid-template-rows] duration-500 ease-luxury"
                    } ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] pointer-events-none"}`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`pl-11 sm:pl-[3.25rem] pr-4 pb-6 pt-0.5 ${
                          prefersReduced
                            ? "transition-opacity duration-150"
                            : "transition-[opacity,transform] duration-500 ease-luxury"
                        } ${
                          isOpen
                            ? "opacity-100 translate-y-0"
                            : prefersReduced
                              ? "opacity-0"
                              : "opacity-0 translate-y-2"
                        }`}
                      >
                        <p className="text-base text-ink-700 leading-relaxed max-w-xl">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyHiwaSection;
