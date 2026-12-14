import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import SplitHeadline from "@/components/SplitHeadline";
import { useRequestStaff } from "@/context/RequestStaffContext";
import { siteConfig } from "@/data/site";
import { homeCopy } from "@/data/homeCopy";
import { HERO_POSTER_SRC, HERO_VIDEO_SRC } from "@/data/media";
import { LUXURY_EASE } from "@/lib/motion";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();
  const { openModal } = useRequestStaff();

  const [saveData, setSaveData] = useState(false);
  const [mountVideo, setMountVideo] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) {
      setSaveData(true);
      return;
    }

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(() => setMountVideo(true), { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setMountVideo(true), 800);
    return () => window.clearTimeout(timer);
  }, []);

  const shouldShowVideo = mountVideo && !prefersReduced && !saveData && !videoError;

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || !shouldShowVideo) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldShowVideo]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-24 bg-teal-950"
    >
      {/* Full-Bleed Poster + Background Video with teal-950 Scrims */}
      <div aria-hidden="true" className="absolute inset-0 bg-teal-950">
        <img
          src={HERO_POSTER_SRC}
          alt=""
          width={1280}
          height={698}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />

        {shouldShowVideo && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_POSTER_SRC}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={HERO_VIDEO_SRC} type="video/mp4" />
          </video>
        )}

        {/* Localized Edge Scrims for text AA contrast without full-frame washout */}
        <div className="absolute inset-0 bg-teal-950/35 lg:bg-teal-950/25" />
        <div className="hidden lg:block absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-teal-950/80 via-teal-950/40 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-teal-950/80 via-teal-950/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-teal-950 via-teal-950/65 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex items-center py-8 sm:py-12">
        <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-300/35 backdrop-blur-md mb-5"
          >
            <span className="text-xs sm:text-sm font-medium text-teal-200 tracking-wide">
              {homeCopy.hero.badge}
            </span>
          </motion.div>

          <SplitHeadline
            tokens={homeCopy.hero.headlineTokens.map((t) => ({
              text: t.text,
              highlight: "highlight" in t ? t.highlight : false,
            }))}
            className="font-display font-medium leading-[1.07] tracking-tight text-primary-foreground mb-5"
            highlightClassName="text-teal-300"
            delay={0.08}
          />

          <motion.p
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: LUXURY_EASE }}
            className="text-base sm:text-lg text-teal-100 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7"
          >
            {homeCopy.hero.subtitle}
          </motion.p>

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: LUXURY_EASE }}
            className="grid grid-cols-2 sm:flex sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3"
          >
            <button
              type="button"
              onClick={() => openModal("")}
              className="btn-primary w-full sm:w-auto px-3 sm:px-7 py-3.5 text-sm sm:text-base whitespace-nowrap"
            >
              <span>{homeCopy.hero.primaryCta}</span>
              <ArrowRight size={17} />
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-3 sm:px-7 py-3.5 rounded-xl border border-teal-300/45 bg-teal-950/50 text-primary-foreground font-semibold text-sm sm:text-base whitespace-nowrap hover:bg-teal-900/75 active:scale-[0.98] transition-[background-color,transform] duration-150"
            >
              <span>{homeCopy.hero.secondaryCta}</span>
              <ArrowRight size={16} className="text-teal-300" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Cue + Teal-950 Marquee Strip */}
      <div className="relative z-10">
        <div className="flex justify-center pb-3 sm:pb-4">
          <a
            href="#why-hiwa"
            aria-label="Scroll to Why Hiwa section"
            className="inline-flex flex-col items-center justify-center min-w-[44px] min-h-[44px] gap-1 text-xs uppercase tracking-[0.2em] text-teal-100 hover:text-teal-300 transition-colors"
          >
            <span>{homeCopy.hero.scrollLabel}</span>
            <ChevronDown size={16} className="text-teal-300" />
          </a>
        </div>

        <div className="border-y border-teal-800 bg-teal-950 py-2.5 sm:py-3.5 overflow-hidden marquee-group">
          <div className="animate-marquee flex items-center gap-6 sm:gap-8 [--marquee-duration:48s] sm:[--marquee-duration:36s]">
            {[0, 1, 2, 3].map((dup) => (
              <div key={dup} className="flex items-center gap-6 sm:gap-8 shrink-0 pr-6 sm:pr-8">
                {siteConfig.marqueeItems.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="inline-flex items-center gap-3 sm:gap-4 text-[11px] sm:text-sm font-medium uppercase tracking-[0.16em] text-teal-100 whitespace-nowrap"
                  >
                    <span>{item}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
