import { motion, useReducedMotion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/motion";

interface HeadlineToken {
  text: string;
  highlight?: boolean;
}

interface SplitHeadlineProps {
  tokens: HeadlineToken[];
  className?: string;
  highlightClassName?: string;
  delay?: number;
}

const SplitHeadline = ({
  tokens,
  className = "",
  highlightClassName = "text-teal-600",
  delay = 0.15,
}: SplitHeadlineProps) => {
  const prefersReduced = useReducedMotion();

  return (
    <h1 className={className}>
      {tokens.map((token, idx) => (
        <span
          key={`${token.text}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]"
        >
          <motion.span
            className={`inline-block ${token.highlight ? highlightClassName : ""}`}
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { y: "110%", opacity: 1 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { y: "0%", opacity: 1 }
            }
            transition={{
              duration: prefersReduced ? 0.25 : 0.75,
              delay: prefersReduced ? 0 : delay + idx * 0.065,
              ease: LUXURY_EASE,
            }}
          >
            {token.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
};

export default SplitHeadline;
