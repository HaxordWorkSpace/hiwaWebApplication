import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageSEO from "@/components/PageSEO";
import AnimatedSection from "@/components/AnimatedSection";
import EventLightbox from "@/components/EventLightbox";
import { eventGalleryData } from "@/data/events";

const categories = ["All", "Corporate", "Weddings", "Exhibitions", "Our Team"] as const;

const Gallery = () => {
  const [filter, setFilter] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    filter === "All"
      ? eventGalleryData
      : eventGalleryData.filter((item) => item.category === filter);

  return (
    <div className="pt-28 sm:pt-32 bg-background">
      <PageSEO
        title="Event Gallery | Hiwa – Manpower Solutions"
        description="Explore weddings, corporate galas, exhibitions, and on-floor crew highlights by Hiwa Events Manpower Solution in Kerala."
      />

      <section className="section-padding pt-6 pb-6">
        <div className="container mx-auto max-w-5xl text-center">
          <AnimatedSection>
            <span className="eyebrow-label mb-3">Portfolio</span>
            <h1 className="font-display font-medium text-ink-900 mb-4">
              Event <span className="text-teal-600">Gallery</span>
            </h1>
            <p className="text-ink-700 max-w-xl mx-auto mb-6 text-base">
              Moments from weddings, corporate functions, exhibitions, and pre-event team briefings.
            </p>
          </AnimatedSection>

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-nowrap sm:flex-wrap sm:justify-center overflow-x-auto snap-x snap-mandatory gap-2 no-scrollbar pb-2"
          >
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`snap-start shrink-0 min-h-[44px] px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap active:scale-[0.98] transition-[background-color,color,border-color,transform] duration-150 ${
                    active
                      ? "bg-teal-600 text-primary-foreground"
                      : "bg-background text-ink-700 hover:bg-surface-soft border border-line"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding pt-4">
        <div className="container mx-auto max-w-6xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((item, idx) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setLightboxIdx(idx)}
                  className="group surface-card overflow-hidden text-left hover:border-teal-400 active:scale-[0.99] transition-[border-color,transform] duration-150 flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-surface-soft">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      width={640}
                      height={480}
                      className="w-full h-full object-cover md:transition-transform md:duration-500 md:group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 sm:p-5 bg-card border-t border-line flex-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-teal-50 text-teal-700 mb-2">
                      {item.category}
                    </span>
                    <h2 className="font-display text-lg font-semibold text-ink-900 mb-1">
                      {item.title}
                    </h2>
                    <p className="text-sm sm:text-base text-ink-700 line-clamp-2">
                      {item.detail}
                    </p>
                  </div>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <EventLightbox
        items={filtered}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </div>
  );
};

export default Gallery;
