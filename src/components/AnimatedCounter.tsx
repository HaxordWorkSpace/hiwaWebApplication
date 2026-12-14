import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/motion";

interface Props {
  end: number;
  suffix?: string;
  label: string;
}

const AnimatedCounter = ({ end, suffix = "", label }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? end : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setCount(end);
      return;
    }

    let rafId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCount(Math.round(eased * end));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, end, prefersReduced]);

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.55, ease: LUXURY_EASE }}
      className="bg-teal-900/50 border border-teal-800 rounded-2xl p-5 sm:p-6 text-center"
    >
      <div className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-teal-300 tracking-tight tabular-nums">
        {count}
        {suffix}
      </div>
      <p className="text-teal-100 font-medium text-sm sm:text-base mt-2">{label}</p>
    </motion.div>
  );
};

export default AnimatedCounter;
