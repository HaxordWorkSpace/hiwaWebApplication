import AnimatedCounter from "@/components/AnimatedCounter";
import { statsData } from "@/data/stats";

const StatsSection = () => {
  return (
    <section className="section-padding bg-teal-950 text-primary-foreground border-y border-teal-800">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {statsData.map((stat) => (
            <AnimatedCounter
              key={stat.id}
              end={stat.end}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
