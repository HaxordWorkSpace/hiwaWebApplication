import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { testimonialsData } from "@/data/testimonials";

/**
 * Renders verified client testimonials when `src/data/testimonials.ts` has entries.
 * Automatically stays hidden while empty.
 */
const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);

  if (testimonialsData.length === 0) {
    return null;
  }

  const current = testimonialsData[idx];

  return (
    <section className="section-padding bg-surface-soft">
      <div className="container mx-auto max-w-3xl">
        <AnimatedSection>
          <div className="text-center mb-10">
            <span className="eyebrow-label mb-3">Testimonials</span>
            <h2 className="font-display font-medium text-ink-900">
              What Hosts <span className="text-teal-700">Say About Us</span>
            </h2>
          </div>

          <div className="surface-card p-8 md:p-10 relative">
            <Quote size={28} className="text-teal-500 mb-4" />
            <p className="text-lg md:text-xl leading-relaxed text-ink-900 mb-6">
              &ldquo;{current.text}&rdquo;
            </p>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-ink-900">{current.name}</p>
                <p className="text-sm text-ink-500">{current.role}</p>
              </div>
              {testimonialsData.length > 1 && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setIdx((idx - 1 + testimonialsData.length) % testimonialsData.length)
                    }
                    className="min-w-[44px] min-h-[44px] rounded-xl bg-surface-soft border border-line text-ink-900 hover:bg-teal-50 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() => setIdx((idx + 1) % testimonialsData.length)}
                    className="min-w-[44px] min-h-[44px] rounded-xl bg-surface-soft border border-line text-ink-900 hover:bg-teal-50 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TestimonialsSection;
