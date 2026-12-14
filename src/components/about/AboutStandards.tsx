import AnimatedSection from "@/components/AnimatedSection";

const standards = [
  {
    title: "Professional & Courteous Teams",
    detail: "Trained, uniformed, and courteous event hospitality crew.",
  },
  {
    title: "Structured Event Coordination",
    detail: "On-time team arrival and structured pre-event floor briefings.",
  },
  {
    title: "Flexible Staffing Solutions",
    detail: "Flexible staffing scaled from intimate family functions to 1,000+ guest gatherings.",
  },
  {
    title: "Dedicated Event Supervision",
    detail: "Hands-on founder oversight for seamless execution.",
  },
  {
    title: "Consistent Service Standards",
    detail: "Consistent grooming, discipline, and respectful guest interaction.",
  },
  {
    title: "Guest-Focused Hospitality",
    detail: "Dedicated event captains overseeing dining and guest flow.",
  },
];

const AboutStandards = () => (
  <section className="section-padding bg-surface-soft" aria-labelledby="standards-heading">
    <div className="container mx-auto max-w-5xl">
      <AnimatedSection className="max-w-2xl mb-10 lg:mb-14">
        <span className="eyebrow-label mb-3">Our Standards</span>
        <h2 id="standards-heading" className="font-display font-medium text-ink-900 mb-3">
          Why Event Organizers Trust{" "}
          <span className="text-teal-600">Hiwa</span>
        </h2>
        <p className="text-ink-700 text-base leading-relaxed">
          Our approach is built around professionalism, dependable manpower, effective
          coordination, and attention to every event detail.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
        {standards.map((item, i) => (
          <AnimatedSection key={item.title} delay={i * 0.04}>
            <div className="flex gap-5 py-5 border-t border-line">
              <span className="font-display text-2xl text-teal-600/70 tabular-nums shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-ink-700 text-sm leading-relaxed">{item.detail}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default AboutStandards;
