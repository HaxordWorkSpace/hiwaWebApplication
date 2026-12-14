import { useEffect, useState } from "react";
import { motion, useReducedMotion, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { teamShowcaseData } from "@/data/team";
import { homeCopy } from "@/data/homeCopy";
import { LUXURY_EASE } from "@/lib/motion";

const TeamSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  const total = teamShowcaseData.length;

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(timer);
  }, [prefersReduced, paused, total]);

  const handleNext = () => setActiveIdx((prev) => (prev + 1) % total);
  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45) {
      handleNext();
    } else if (info.offset.x > 45) {
      handlePrev();
    }
  };

  return (
    <section
      className="section-padding bg-surface-soft border-b border-line overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
            <div>
              <span className="eyebrow-label mb-2.5">
                {homeCopy.team.eyebrow}
              </span>
              <h2 className="font-display font-medium text-ink-900 mb-2">
                {homeCopy.team.heading}
              </h2>
              <p className="text-ink-700 text-base max-w-xl">
                {homeCopy.team.subline}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous team card"
                className="min-w-[44px] min-h-[44px] rounded-full bg-background border border-line hover:bg-teal-50 hover:border-teal-500 text-ink-900 flex items-center justify-center active:scale-[0.98] transition-[background-color,border-color,transform] duration-150"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next team card"
                className="min-w-[44px] min-h-[44px] rounded-full bg-background border border-line hover:bg-teal-50 hover:border-teal-500 text-ink-900 flex items-center justify-center active:scale-[0.98] transition-[background-color,border-color,transform] duration-150"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Overlapping Interactive Card Deck */}
          <div className="lg:col-span-7 relative h-[380px] sm:h-[430px] md:h-[460px]">
            {teamShowcaseData.map((member, idx) => {
              const offset = (idx - activeIdx + total) % total;
              const isFront = offset === 0;
              const isSecond = offset === 1;

              const xOffset = isFront ? 0 : isSecond ? 18 : 34;
              const scale = isFront ? 1 : isSecond ? 0.95 : 0.9;
              const zIndex = isFront ? 30 : isSecond ? 20 : 10;
              const opacity = 1;

              return (
                <motion.div
                  key={member.id}
                  drag={isFront && !prefersReduced ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={isFront ? handleDragEnd : undefined}
                  onClick={() => !isFront && setActiveIdx(idx)}
                  animate={{
                    x: prefersReduced ? 0 : xOffset,
                    scale: prefersReduced ? 1 : scale,
                    zIndex,
                    opacity,
                  }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  className={`absolute inset-y-0 left-0 right-6 sm:right-12 rounded-2xl overflow-hidden border bg-card shadow-card flex flex-col ${
                    isFront
                      ? "border-teal-500 cursor-grab active:cursor-grabbing"
                      : "border-line cursor-pointer"
                  }`}
                >
                  <div className="flex-1 min-h-0 overflow-hidden bg-surface-soft">
                    <img
                      src={member.image}
                      alt={member.title}
                      loading="lazy"
                      width={720}
                      height={540}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Solid White Caption Card */}
                  <div className="p-4 sm:p-5 bg-card border-t border-line shrink-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-teal-50 text-teal-700 mb-1.5">
                      {member.roleTag}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-900">
                      {member.title}
                    </h3>
                    <p className="text-sm sm:text-base text-ink-700 mt-1 max-w-md">
                      {member.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* White Selector Cards */}
          <div className="lg:col-span-5 space-y-3">
            {teamShowcaseData.map((member, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full min-h-[44px] text-left p-4 sm:p-5 rounded-2xl border bg-card shadow-card transition-colors duration-200 ${
                    active
                      ? "border-teal-500 bg-teal-50/40"
                      : "border-line hover:border-teal-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                      {member.roleTag}
                    </span>
                    <span className="text-xs font-medium text-ink-500">0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink-900">
                    {member.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-700 mt-1 leading-relaxed">
                    {member.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
