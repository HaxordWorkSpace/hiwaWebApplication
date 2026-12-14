import { useReducedMotion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { ClientItem, clientsData } from "@/data/clients";
import { homeCopy } from "@/data/homeCopy";

const ClientCard = ({ client }: { client: ClientItem }) => (
  <div className="surface-card px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center gap-3 sm:gap-3.5 min-w-[205px] sm:min-w-[250px] hover:border-teal-400 transition-colors">
    {client.image ? (
      <img
        src={client.image}
        alt={client.name}
        loading="lazy"
        width={44}
        height={44}
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-teal-500 flex-shrink-0"
      />
    ) : (
      <div
        aria-hidden="true"
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-teal-50 ring-2 ring-teal-500 flex items-center justify-center flex-shrink-0 font-display text-xs sm:text-sm font-semibold text-teal-700"
      >
        {client.initials}
      </div>
    )}

    <div className="min-w-0">
      <p className="font-display text-sm sm:text-base font-semibold text-ink-900 truncate">
        {client.name}
      </p>
      <span className="inline-block text-[11px] sm:text-xs uppercase tracking-wider text-teal-700 font-semibold">
        {client.category}
      </span>
    </div>
  </div>
);

const ClientsSection = () => {
  const prefersReduced = useReducedMotion();
  const rowOne = clientsData.slice(0, 6);
  const rowTwo = clientsData.slice(6);

  return (
    <section className="section-padding bg-background border-b border-line overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
            <span className="eyebrow-label mb-2.5">
              {homeCopy.clients.eyebrow}
            </span>
            <h2 className="font-display font-medium text-ink-900 mb-2.5">
              {homeCopy.clients.heading}
            </h2>
            <p className="text-ink-700 text-base">
              {homeCopy.clients.subline}
            </p>
          </div>
        </AnimatedSection>
      </div>

      {!prefersReduced ? (
        <div className="space-y-3.5 sm:space-y-4 marquee-group -mx-4 sm:-mx-6 lg:-mx-8">
          <div className="relative overflow-hidden py-1">
            <div className="animate-marquee flex [--marquee-duration:34s] sm:[--marquee-duration:40s]">
              {[0, 1, 2, 3].map((dup) => (
                <div key={dup} className="flex gap-3 sm:gap-4 shrink-0 pr-3 sm:pr-4">
                  {rowOne.map((client) => (
                    <ClientCard key={`r1-${dup}-${client.id}`} client={client} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden py-1">
            <div className="animate-marquee-reverse flex [--marquee-duration:38s] sm:[--marquee-duration:44s]">
              {[0, 1, 2, 3].map((dup) => (
                <div key={dup} className="flex gap-3 sm:gap-4 shrink-0 pr-3 sm:pr-4">
                  {rowTwo.map((client) => (
                    <ClientCard key={`r2-${dup}-${client.id}`} client={client} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {clientsData.map((client) => (
              <ClientCard key={`grid-${client.id}`} client={client} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ClientsSection;
