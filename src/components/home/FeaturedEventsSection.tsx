import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, PanInfo, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import EventLightbox from "@/components/EventLightbox";
import { featuredEventsData } from "@/data/events";
import { homeCopy } from "@/data/homeCopy";
import { LUXURY_EASE } from "@/lib/motion";

const filterTabs = ["All", "Corporate", "Weddings", "Exhibitions"] as const;
const AUTOPLAY_INTERVAL_MS = 4500;
const SWIPE_RESUME_DELAY_MS = 6000;

const EventPhoto = ({
  src,
  alt,
  isActive,
  shouldKenBurns,
  eager,
}: {
  src: string;
  alt: string;
  isActive: boolean;
  shouldKenBurns: boolean;
  eager: boolean;
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-full bg-surface-soft overflow-hidden">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-teal-50 animate-pulse"
        />
      )}
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        width={800}
        height={1000}
        onLoad={() => setLoaded(true)}
        initial={false}
        animate={
          isActive && shouldKenBurns
            ? { scale: [1, 1.06], x: ["0%", "-1.2%"] }
            : { scale: 1, x: "0%" }
        }
        transition={
          isActive && shouldKenBurns
            ? { duration: 4.5, ease: "linear" }
            : { duration: 0.5, ease: LUXURY_EASE }
        }
        className={`w-full h-full object-cover select-none transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${isActive && shouldKenBurns ? "will-change-transform" : ""}`}
        draggable={false}
      />
    </div>
  );
};

const FeaturedEventsSection = () => {
  const prefersReduced = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [pos, setPos] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(
    typeof document !== "undefined" ? document.hidden : false
  );
  const [isInteracting, setIsInteracting] = useState(false);
  const [swipeCoolingDown, setSwipeCoolingDown] = useState(false);

  const [stageWidth, setStageWidth] = useState(390);
  const [isAnimatingSlide, setIsAnimatingSlide] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cooldownTimerRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const items = useMemo(
    () =>
      activeCategory === "All"
        ? featuredEventsData
        : featuredEventsData.filter((e) => e.category === activeCategory),
    [activeCategory]
  );

  const count = items.length;
  const realIdx = count > 0 ? ((pos % count) + count) % count : 0;
  const activeItem = items[realIdx];

  const isAutoplayActive =
    !prefersReduced &&
    count > 1 &&
    inView &&
    !tabHidden &&
    lightboxIdx === null &&
    !isInteracting &&
    !swipeCoolingDown;

  const handleFilterChange = (tab: string) => {
    setActiveCategory(tab);
    setPos(0);
  };

  useEffect(() => {
    const updateSize = () => {
      if (stageRef.current) {
        setStageWidth(stageRef.current.clientWidth);
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (count <= 1) return;
    const nextItem = items[(realIdx + 1) % count];
    if (!nextItem) return;
    const img = new Image();
    img.src = nextItem.image;
  }, [items, realIdx, count]);

  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current !== null) {
        window.clearTimeout(cooldownTimerRef.current);
      }
    };
  }, []);

  const triggerSwipeCooldown = useCallback(() => {
    setSwipeCoolingDown(true);
    if (cooldownTimerRef.current !== null) {
      window.clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = window.setTimeout(() => {
      setSwipeCoolingDown(false);
    }, SWIPE_RESUME_DELAY_MS);
  }, []);

  const stepSlide = useCallback(
    (delta: number, fromUser = false) => {
      if (count <= 1) return;
      setIsAnimatingSlide(true);
      setPos((p) => p + delta);
      if (fromUser) {
        triggerSwipeCooldown();
      }
    },
    [count, triggerSwipeCooldown]
  );

  useEffect(() => {
    if (!isAutoplayActive) return;
    const timer = window.setInterval(() => {
      stepSlide(1, false);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoplayActive, stepSlide]);

  const isDesktopFocus = stageWidth >= 720;
  const cardWidth = isDesktopFocus
    ? Math.min(400, Math.round(stageWidth * 0.37))
    : Math.min(340, Math.round(stageWidth * 0.78));
  const stride = isDesktopFocus ? cardWidth + 24 : cardWidth + 14;
  const cardImageHeight = Math.round(cardWidth * 1.15);

  const visibleOffsets = count === 1 ? [0] : [-2, -1, 0, 1, 2];

  const handleDragStart = () => {
    isDraggingRef.current = true;
    setIsInteracting(true);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsInteracting(false);
    const swiped = Math.abs(info.offset.x) > 45 || Math.abs(info.velocity.x) > 300;
    if (swiped) {
      if (info.offset.x < 0 || info.velocity.x < -300) {
        stepSlide(1, true);
      } else {
        stepSlide(-1, true);
      }
    }
    window.setTimeout(() => {
      isDraggingRef.current = false;
    }, 80);
  };

  const goToDot = (targetIdx: number) => {
    const diff = targetIdx - realIdx;
    if (diff === 0) return;
    stepSlide(diff, true);
  };

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-background overflow-x-clip"
      aria-roledescription="carousel"
      aria-label="Featured Events"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-2xl mb-5">
          <span className="eyebrow-label mb-2.5">
            {homeCopy.featuredEvents.eyebrow}
          </span>
          <h2 className="font-display font-medium text-ink-900 mb-2">
            {homeCopy.featuredEvents.heading}
          </h2>
          <p className="text-ink-700 text-base">
            {homeCopy.featuredEvents.subline}
          </p>
        </div>

        {/* Sticky Flat Filter Chips */}
        <div className="sticky top-[74px] sm:top-[82px] z-20 bg-background/95 backdrop-blur-md -mx-4 px-4 sm:mx-0 sm:px-0 py-2.5 mb-5 border-b border-line md:border-none md:static md:bg-transparent md:backdrop-blur-none md:py-0 md:mb-7">
          <div
            role="tablist"
            aria-label="Filter featured events by category"
            className="flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-2 no-scrollbar"
          >
            {filterTabs.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab)}
                  className={`snap-start shrink-0 min-h-[44px] px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap active:scale-[0.98] transition-[background-color,color,border-color,transform] duration-150 ${
                    active
                      ? "bg-teal-600 text-primary-foreground"
                      : "bg-background text-ink-700 hover:bg-surface-soft border border-line"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Showcase Crossfade (300ms) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              ref={stageRef}
              onMouseEnter={() => isDesktopFocus && setIsInteracting(true)}
              onMouseLeave={() => isDesktopFocus && setIsInteracting(false)}
              onFocus={(e) => {
                if (e.target.matches(":focus-visible")) {
                  setIsInteracting(true);
                }
              }}
              onBlur={() => setIsInteracting(false)}
              className="relative overflow-hidden -mx-4 sm:mx-0"
            >
              <motion.div
                drag={count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                style={{
                  touchAction: "pan-y",
                  height: `${cardImageHeight}px`,
                }}
                className="relative w-full flex items-center justify-center cursor-grab active:cursor-grabbing"
              >
                {visibleOffsets.map((slotOffset) => {
                  const virtualSlot = pos + slotOffset;
                  const itemIdx = ((virtualSlot % count) + count) % count;
                  const event = items[itemIdx];
                  const isCenter = slotOffset === 0;
                  const isEdge = Math.abs(slotOffset) === 2;

                  const targetX = slotOffset * stride;
                  const targetScale = isCenter
                    ? 1
                    : isDesktopFocus
                      ? 0.88
                      : 0.94;
                  const targetOpacity = isEdge ? 0 : 1;

                  return (
                    <motion.div
                      key={virtualSlot}
                      initial={false}
                      animate={{
                        x: targetX,
                        scale: targetScale,
                        opacity: targetOpacity,
                      }}
                      transition={
                        prefersReduced
                          ? { duration: 0.15 }
                          : { duration: 0.9, ease: LUXURY_EASE }
                      }
                      onAnimationComplete={() => {
                        if (isCenter) setIsAnimatingSlide(false);
                      }}
                      style={{
                        width: `${cardWidth}px`,
                        height: `${cardImageHeight}px`,
                        zIndex: isCenter ? 20 : 10 - Math.abs(slotOffset),
                      }}
                      className={`absolute rounded-2xl overflow-hidden shadow-card ${
                        isAnimatingSlide ? "will-change-transform" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (isDraggingRef.current) return;
                          if (isCenter) {
                            setLightboxIdx(itemIdx);
                          } else {
                            stepSlide(slotOffset, true);
                          }
                        }}
                        aria-label={
                          isCenter
                            ? `Open ${event.title} in lightbox`
                            : `Focus ${event.title}`
                        }
                        className="w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-inset"
                      >
                        <EventPhoto
                          src={event.image}
                          alt={event.title}
                          isActive={isCenter}
                          shouldKenBurns={!prefersReduced && isAutoplayActive}
                          eager={isCenter || slotOffset === 1}
                        />
                      </button>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Desktop Arrow Controls */}
              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepSlide(-1, true)}
                    aria-label="Previous event"
                    className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-30 min-w-[44px] min-h-[44px] rounded-full bg-background/95 border border-line shadow-card text-ink-900 hover:bg-teal-50 hover:border-teal-500 items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1, true)}
                    aria-label="Next event"
                    className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-30 min-w-[44px] min-h-[44px] rounded-full bg-background/95 border border-line shadow-card text-ink-900 hover:bg-teal-50 hover:border-teal-500 items-center justify-center transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {/* Solid White Caption Card BELOW Image */}
            {activeItem && (
              <div className="max-w-xl mx-auto mt-5 bg-card border border-line shadow-card rounded-2xl p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-teal-50 text-teal-700 mb-2">
                      {activeItem.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-[22px] font-semibold text-ink-900 mb-1.5">
                      {activeItem.title}
                    </h3>
                    <p className="text-base text-ink-700 leading-relaxed">
                      {activeItem.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {/* Dots + Counter */}
            {count > 1 && (
              <div className="max-w-xl mx-auto mt-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1">
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToDot(idx)}
                      aria-label={`View event ${idx + 1} of ${count}`}
                      className="min-w-[26px] min-h-[44px] flex items-center justify-center"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          realIdx === idx ? "w-6 bg-teal-600" : "w-2 bg-line"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <span className="font-display text-sm font-medium text-ink-500 tabular-nums tracking-wider">
                  {realIdx + 1} / {count}
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* View All Photos CTA */}
        <div className="mt-8 text-center">
          <Link to="/gallery" className="btn-secondary">
            <span>{homeCopy.featuredEvents.viewAllCta}</span>
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      <EventLightbox
        items={items}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </section>
  );
};

export default FeaturedEventsSection;
